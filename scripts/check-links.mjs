import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataPath = path.join(root, "src", "data", "portfolio.json");
const distIndex = path.join(root, "dist", "index.html");

const checkRemote = process.argv.includes("--remote");
let failures = 0;

function fail(msg) {
  console.error(`✗ ${msg}`);
  failures += 1;
}

// 1. Validate single source-of-truth JSON integrity & factual constraints
if (!fs.existsSync(dataPath)) {
  fail("Missing src/data/portfolio.json");
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
const featured = data.projects.filter((p) => p.featured);
if (featured.length !== 6) {
  fail(`Expected exactly 6 featured projects, found ${featured.length}`);
}

for (const p of data.projects) {
  for (const field of ["id", "title", "area", "problem", "solution", "result", "repoUrl"]) {
    if (!p[field] || typeof p[field] !== "string" || p[field].trim().length < 3) {
      fail(`Project "${p.id || "?"}" has missing/empty required field: ${field}`);
    }
  }
}

// Factual guard: B.Sc. Data Science must NEVER be marked completed
for (const edu of data.education) {
  if (/ci[êe]ncia de dados/i.test(edu.course) && edu.completed !== false) {
    fail(`Factual check failed: "${edu.course}" must have completed: false`);
  }
}

// 2. Validate built dist/ internal asset links
if (!fs.existsSync(distIndex)) {
  fail("dist/index.html not found — run `npm run build` before `check-links.mjs`");
} else {
  const html = fs.readFileSync(distIndex, "utf-8");
  const assetRefs = [...html.matchAll(/(?:src|href)="\.\/([^"#?]+)"/g)].map((m) => m[1]);
  for (const rel of assetRefs) {
    const target = path.join(root, "dist", rel);
    if (!fs.existsSync(target)) {
      fail(`Broken local asset in dist/index.html: ./${rel}`);
    }
  }
  for (const requiredFile of ["avatar.webp", "favicon.svg", "sitemap.xml", "robots.txt"]) {
    if (!fs.existsSync(path.join(root, "dist", requiredFile))) {
      fail(`Missing expected public file in dist/: ${requiredFile}`);
    }
  }
}

// 3. Collect all URLs from portfolio.json and validate URL syntax (+ optional remote HTTP check)
const urls = new Set();
const collectUrls = (obj) => {
  if (!obj || typeof obj !== "object") return;
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === "string" && /url$/i.test(k) && v.trim()) {
      urls.add(v.trim());
    } else if (typeof v === "object") {
      collectUrls(v);
    }
  }
};
collectUrls(data);

for (const u of urls) {
  try {
    const parsed = new URL(u);
    if (!["https:", "http:"].includes(parsed.protocol)) {
      fail(`Disallowed URL protocol: ${u}`);
    }
  } catch {
    fail(`Invalid URL syntax in portfolio.json: ${u}`);
  }
}

if (checkRemote) {
  console.log(`Checking ${urls.size} external URLs...`);
  for (const u of urls) {
    // Skip bot-walled / datacenter-tarpitted third-party portals in automated CI probes
    if (/linkedin\.com|wa\.me|credly\.com|rapidapi\.com/i.test(u)) continue;
    try {
      const res = await fetch(u, {
        method: "GET",
        redirect: "manual",
        headers: { "User-Agent": "PortfolioLinkChecker/1.0" },
        signal: AbortSignal.timeout(10000),
      });
      if (res.status >= 400 && res.status !== 403 && res.status !== 429) {
        fail(`HTTP ${res.status} on ${u}`);
      }
    } catch (err) {
      fail(`Network error on ${u}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
}

if (failures > 0) {
  console.error(`\nLink & integrity check failed with ${failures} issue(s).`);
  process.exit(1);
}

console.log(`✓ Validated 6 featured projects, ${data.projects.length} total projects, dist/ assets, and ${urls.size} URLs.`);
