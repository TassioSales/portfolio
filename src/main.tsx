import clsx from "clsx";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Command,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  Mail,
  MessageCircle,
  Moon,
  Play,
  Search,
  Shield,
  Sparkles,
  Sun,
  Terminal,
  UserRound,
  X,
} from "lucide-react";
import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Art } from "./Art";
import { AuroraCanvas } from "./AuroraCanvas";
import { CommandPalette } from "./CommandPalette";
import {
  catalogItems,
  educationList,
  experienceList,
  featuredShowcase,
  links,
  stackGroups,
  type CatalogCategory,
  type CatalogItem,
  type Lang,
} from "./data";
import "./index.css";
import { projects as systemsProjects, repo as systemRepo, totals as systemsTotals, type Project as SystemProject } from "./projects";

type TrajectoryTab = "story" | "experience" | "education" | "stack" | "opensource" | "today";

const PORTFOLIO_URL = "https://tassiosales.github.io/portfolio/";

const copy = {
  pt: {
    nav: {
      showcase: "Destaques",
      catalog: "Projetos",
      trajectory: "Trajetória",
      contact: "Contato",
      cv: "Baixar CV",
    },
    hero: {
      available: "Disponível · Remoto Brasil & Global · Brasília, DF",
      subtitle: "Engenharia de Dados · BI · Python, Go & Rust · APIs & Agentes de IA",
      headlineA: "Dados, APIs e sistemas construídos",
      headlineGold: "para rodar em produção",
      lead: "Desde 2019 transformando dados complexos e processos manuais em APIs monetizadas, pipelines analíticos, agentes de IA e sistemas escritos do zero — com testes automatizados, números medidos e impacto real.",
      ctaPrimary: "Explorar projetos",
      ctaSecondary: "Baixar currículo (PDF)",
      banner: [
        { k: "STACK CORE", v: "Python · SQL · FastAPI · Go · Rust · TypeScript · Power BI · DuckDB" },
        { k: "EM PRODUÇÃO", v: "APIs no RapidAPI · 9 Apify Actors · 7 AI Skills · 3 Kits Gumroad" },
        { k: "IMPACTO MEDIDO", v: "7+ anos em Dados/TI · 130+ PRs Open Source · 260 testes do zero" },
      ],
      kpis: [
        { v: "7+", l: "Anos em Dados & TI" },
        { v: "31", l: "Projetos documentados" },
        { v: "130+", l: "PRs Open Source" },
        { v: String(systemsTotals.tests), l: "Testes do zero" },
        { v: "9", l: "Apify Actors no ar" },
        { v: "7", l: "AI Skills na Agensi" },
      ],
    },
    showcase: {
      eyebrow: "ECOSSISTEMA EM PRODUÇÃO",
      title: "Produtos, APIs & Agentes no Ar",
      subtitle: "Soluções reais publicadas em marketplaces globais e rodando 24/7 — clique nos itens à esquerda ou teste o /health ao vivo.",
      openLive: "Abrir no ar",
      viewCode: "Ver código",
      testLive: "Testar /health ao vivo",
      testing: "Consultando Vercel...",
      copyCode: "Copiar",
      copiedCode: "Copiado!",
    },
    catalog: {
      eyebrow: "PORTFÓLIO COMPLETO",
      title: "Todos os Principais Projetos",
      subtitle: "Filtre por área, pesquise por tecnologia ou pressione Ctrl+K para navegar instantaneamente.",
      searchPlaceholder: "Buscar por projeto ou stack...",
      tabs: [
        { id: "all" as CatalogCategory, label: "Todos" },
        { id: "products" as CatalogCategory, label: "APIs & Produtos" },
        { id: "data-ai" as CatalogCategory, label: "Dados, BI & IA" },
        { id: "systems" as CatalogCategory, label: "Sistemas do Zero (10)" },
        { id: "opensource" as CatalogCategory, label: "Open Source (130+ PRs)" },
      ],
      systemsNote: "10 sistemas escritos à mão em Go e TypeScript — 260 testes automatizados, 54 mil linhas e 1 comando para rodar cada um.",
      runLabel: "Como rodar",
      codeLabel: "Código",
      liveLabel: "Abrir",
      detailsLabel: "Detalhes",
      empty: "Nenhum projeto encontrado para esse filtro.",
    },
    trajectory: {
      eyebrow: "TRAJETÓRIA & ARQUITETURA",
      title: "Experiência, Formação & Método",
      tabs: [
        { id: "story" as TrajectoryTab, label: "Minha história" },
        { id: "experience" as TrajectoryTab, label: "Experiência (2019–2026)" },
        { id: "education" as TrajectoryTab, label: "Formação (2× IESB)" },
        { id: "stack" as TrajectoryTab, label: "Stack & Ferramentas" },
        { id: "opensource" as TrajectoryTab, label: "Open Source & CVEs" },
        { id: "today" as TrajectoryTab, label: "Hoje & Disponibilidade" },
      ],
    },
    contact: {
      badge: "Disponível para vagas remotas & projetos",
      title: "Vamos construir algo de alto impacto?",
      subtitle: "Aberto para oportunidades como Analista/Engenheiro de Dados, BI, Python/Backend ou projetos sob demanda de automação, APIs e IA.",
      copyEmail: "Copiar e-mail",
      copied: "E-mail copiado!",
      copyLink: "Copiar link do portfólio",
      copiedLink: "Link copiado!",
      whatsapp: "Chamar no WhatsApp",
      footer: "Tássio Sales · Brasília, DF · Remoto Brasil & Global · React, TypeScript & Tailwind",
    },
  },
  en: {
    nav: {
      showcase: "Featured",
      catalog: "Projects",
      trajectory: "Journey",
      contact: "Contact",
      cv: "Resume PDF",
    },
    hero: {
      available: "Available · Remote (Brazil & Global) · Brasília, BR",
      subtitle: "Data Engineering · BI · Python, Go & Rust · Production APIs & AI Agents",
      headlineA: "Data, APIs & systems built",
      headlineGold: "to ship in production",
      lead: "Since 2019 turning complex datasets and manual workflows into monetized APIs, analytics pipelines, AI agent tools, and from-scratch systems — backed by automated tests and measured benchmarks.",
      ctaPrimary: "Explore projects",
      ctaSecondary: "Download Resume (PDF)",
      banner: [
        { k: "CORE STACK", v: "Python · SQL · FastAPI · Go · Rust · TypeScript · Power BI · DuckDB" },
        { k: "LIVE IN MARKETPLACES", v: "RapidAPI Hub · 9 Apify Actors · 7 AI Skills · 3 Gumroad Kits" },
        { k: "PROVEN IMPACT", v: "7+ yrs Data/IT · 130+ Open Source PRs · 260 from-scratch tests" },
      ],
      kpis: [
        { v: "7+", l: "Years in Data & IT" },
        { v: "31", l: "Documented projects" },
        { v: "130+", l: "Open Source PRs" },
        { v: String(systemsTotals.tests), l: "From-scratch tests" },
        { v: "9", l: "Live Apify Actors" },
        { v: "7", l: "Agensi AI Skills" },
      ],
    },
    showcase: {
      eyebrow: "LIVE PRODUCTION ECOSYSTEM",
      title: "Live Products, APIs & AI Agents",
      subtitle: "Real software shipped to global marketplaces and running 24/7 — pick any item or ping /health live.",
      openLive: "Open Live",
      viewCode: "Source Code",
      testLive: "Ping live /health",
      testing: "Pinging Vercel...",
      copyCode: "Copy",
      copiedCode: "Copied!",
    },
    catalog: {
      eyebrow: "FULL PORTFOLIO",
      title: "All Flagship Projects",
      subtitle: "Filter by domain, search by tech stack, or press Ctrl+K to jump anywhere instantly.",
      searchPlaceholder: "Search project or stack...",
      tabs: [
        { id: "all" as CatalogCategory, label: "All" },
        { id: "products" as CatalogCategory, label: "APIs & Products" },
        { id: "data-ai" as CatalogCategory, label: "Data, BI & AI" },
        { id: "systems" as CatalogCategory, label: "Systems From Scratch (10)" },
        { id: "opensource" as CatalogCategory, label: "Open Source (130+ PRs)" },
      ],
      systemsNote: "10 systems built from scratch in Go & TypeScript — 260 automated tests, 54k lines, 1 command to run each.",
      runLabel: "How to run",
      codeLabel: "Code",
      liveLabel: "Live",
      detailsLabel: "Details",
      empty: "No projects match that filter.",
    },
    trajectory: {
      eyebrow: "JOURNEY & ARCHITECTURE",
      title: "Experience, Education & Craft",
      tabs: [
        { id: "story" as TrajectoryTab, label: "My Story" },
        { id: "experience" as TrajectoryTab, label: "Experience (2019–2026)" },
        { id: "education" as TrajectoryTab, label: "Education (2× IESB)" },
        { id: "stack" as TrajectoryTab, label: "Tech Stack" },
        { id: "opensource" as TrajectoryTab, label: "Open Source & CVEs" },
        { id: "today" as TrajectoryTab, label: "Today & Availability" },
      ],
    },
    contact: {
      badge: "Available for remote roles & consulting",
      title: "Let’s build something high-impact.",
      subtitle: "Open to Data / BI / Python / Backend roles or custom automation, API, and AI agent engineering projects.",
      copyEmail: "Copy email",
      copied: "Email copied!",
      copyLink: "Copy portfolio link",
      copiedLink: "Link copied!",
      whatsapp: "WhatsApp Direct",
      footer: "Tássio Sales · Brasília, Brazil · Remote · React, TypeScript & Tailwind",
    },
  },
} as const;

function App() {
  const [lang, setLang] = useState<Lang>("pt");
  const [light, setLight] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [activeShowcaseId, setActiveShowcaseId] = useState(featuredShowcase[0]!.id);
  const [category, setCategory] = useState<CatalogCategory>("all");
  const [query, setQuery] = useState("");
  const [trajTab, setTrajTab] = useState<TrajectoryTab>("experience");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPortfolio, setCopiedPortfolio] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [healthState, setHealthState] = useState<{ status: "idle" | "loading" | "ok" | "err"; text: string }>({
    status: "idle",
    text: "",
  });

  useEffect(() => {
    const root = document.documentElement;
    if (light) {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
  }, [light]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === "Escape" && selectedItem) {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedItem]);

  const t = copy[lang];
  const activeShowcase = featuredShowcase.find((x) => x.id === activeShowcaseId) ?? featuredShowcase[0]!;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  const handleCopyPortfolio = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_URL);
      setCopiedPortfolio(true);
      setTimeout(() => setCopiedPortfolio(false), 2600);
    } catch {
      /* ignore */
    }
  };

  const handleCopySnippet = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handlePingHealth = async (url: string) => {
    setHealthState({ status: "loading", text: "" });
    const start = performance.now();
    try {
      const res = await fetch(url);
      const ms = Math.round(performance.now() - start);
      const data = await res.json();
      setHealthState({
        status: "ok",
        text: `HTTP ${res.status} (${ms} ms) · ${JSON.stringify(data)}`,
      });
    } catch {
      setHealthState({
        status: "err",
        text: "CORS / offline — abra /docs diretamente no RapidAPI ou Vercel.",
      });
    }
  };

  const q = query.trim().toLowerCase();

  const filteredCatalog = useMemo(() => {
    if (category === "systems") return [];
    return catalogItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary[lang].toLowerCase().includes(q) ||
        item.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, q, lang]);

  const filteredSystems = useMemo(() => {
    if (category !== "all" && category !== "systems") return [];
    return systemsProjects.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.about.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, q]);

  const totalMatches = filteredCatalog.length + filteredSystems.length;

  return (
    <div className="relative min-h-screen text-ink">
      {!light && <AuroraCanvas />}

      {/* STICKY EDITORIAL NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#topo" className="group flex items-center gap-3">
            <span className="relative grid size-9 place-items-center rounded-full border border-gold/50 bg-bg2/90">
              <svg viewBox="0 0 32 32" className="size-5 text-gold transition-transform duration-500 group-hover:rotate-90" fill="none">
                <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
                <polygon points="16,7 24,21 8,21" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </span>
            <span className="font-serif text-lg font-semibold tracking-tight text-ink">Tássio Sales</span>
          </a>

          <nav className="flex items-center gap-1 sm:gap-1.5">
            <a href="#destaques" className="hidden rounded-lg px-2.5 py-1.5 text-sm text-mute transition-colors hover:text-gold2 md:inline-block">
              {t.nav.showcase}
            </a>
            <a href="#projetos" className="hidden rounded-lg px-2.5 py-1.5 text-sm text-mute transition-colors hover:text-gold2 md:inline-block">
              {t.nav.catalog}
            </a>
            <a href="#trajetoria" className="hidden rounded-lg px-2.5 py-1.5 text-sm text-mute transition-colors hover:text-gold2 md:inline-block">
              {t.nav.trajectory}
            </a>
            <a href="#contato" className="hidden rounded-lg px-2.5 py-1.5 text-sm text-mute transition-colors hover:text-gold2 sm:inline-block">
              {t.nav.contact}
            </a>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              title="Ctrl+K"
              className="btn-ghost ml-1 hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs sm:inline-flex"
            >
              <Command className="size-3.5 text-gold" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={() => setLight((v) => !v)}
              aria-label="Toggle theme"
              className="btn-ghost inline-flex items-center justify-center rounded-lg p-1.5"
            >
              {light ? <Moon className="size-4 text-gold" /> : <Sun className="size-4 text-gold" />}
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === "pt" ? "en" : "pt")}
              aria-label="Toggle language"
              className="btn-ghost inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium"
            >
              <Globe className="size-3.5 text-gold" />
              {lang.toUpperCase()}
            </button>

            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold sm:text-sm"
            >
              <FileText className="size-3.5" />
              {t.nav.cv}
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* HERO SECTION */}
        <section id="topo" className="flex min-h-[calc(100svh-68px)] flex-col justify-between pt-10 pb-8 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.85fr]">
            <div className="rise">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2/80 px-3.5 py-1.5 text-xs font-medium text-mute backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pulse opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-pulse" />
                </span>
                {t.hero.available}
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[64px]">
                {t.hero.headlineA}{" "}
                <span className="bg-gradient-to-r from-gold2 via-gold to-gold2 bg-clip-text text-transparent">
                  {t.hero.headlineGold}
                </span>
                .
              </h1>

              <p className="mt-4 font-mono text-xs font-medium tracking-wider text-gold uppercase sm:text-sm">
                {t.hero.subtitle}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-[17px]">
                {t.hero.lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#destaques"
                  className="btn-gold inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold"
                >
                  {t.hero.ctaPrimary}
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href={links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold"
                >
                  <FileText className="size-4 text-gold" />
                  {t.hero.ctaSecondary}
                </a>
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-flex items-center gap-2 rounded-[10px] px-4 py-3 text-sm font-medium"
                >
                  <MessageCircle className="size-4 text-pulse" />
                  WhatsApp
                </a>
              </div>

              {/* Quick Ecosystem Links */}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-mute">
                {[
                  ["GitHub", links.github],
                  ["LinkedIn", links.linkedin],
                  ["X (@tassiosalesdev)", links.x],
                  ["RapidAPI Hub", links.rapidapi],
                  ["Apify Store (9)", links.apify],
                  ["Agensi.io (7)", links.agensi],
                  ["Gumroad (3)", links.gumroad],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-gold2"
                  >
                    {label}
                    <ArrowUpRight className="size-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>

            {/* RIGHT GEOMETRIC FRAMED PORTRAIT */}
            <div className="rise relative mx-auto flex w-full max-w-[360px] items-center justify-center lg:max-w-[400px]">
              <div className="relative aspect-square w-full">
                <svg
                  viewBox="0 0 400 400"
                  className="spin-slow pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="200" cy="200" r="186" stroke="#c9a45c" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="4 8" />
                  <circle cx="200" cy="200" r="168" stroke="#c9a45c" strokeOpacity="0.18" strokeWidth="1" />
                  <circle cx="200" cy="14" r="3.5" fill="#c9a45c" />
                  <circle cx="386" cy="200" r="2.5" fill="#5ae63c" />
                </svg>

                <svg
                  viewBox="0 0 400 400"
                  className="spin-slow-reverse pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <polygon
                    points="200,28 349,286 51,286"
                    stroke="#c9a45c"
                    strokeOpacity="0.24"
                    strokeWidth="1"
                  />
                </svg>

                <div className="absolute inset-[13%] overflow-hidden rounded-full border border-gold/45 bg-bg2 shadow-[0_0_60px_rgba(201,164,92,0.16)]">
                  <img
                    src="./avatar.png"
                    alt="Tássio Sales"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="glass-strong absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-[11px] text-gold2 shadow-xl">
                  130+ PRs · {systemsTotals.tests} Testes · 9 Actors · 7 AI Skills
                </div>
              </div>
            </div>
          </div>

          {/* 3-COLUMN FROSTED GLASS BANNER */}
          <div className="glass mt-12 grid overflow-hidden rounded-2xl md:grid-cols-3 md:divide-x md:divide-line">
            {t.hero.banner.map((cell) => (
              <div key={cell.k} className="banner-cell border-b border-line p-5 last:border-b-0 md:border-b-0">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-gold">{cell.k}</div>
                <div className="mt-1.5 text-sm leading-snug text-ink/90">{cell.v}</div>
              </div>
            ))}
          </div>

          {/* 6-KPI IMPACT STRIP */}
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {t.hero.kpis.map((k) => (
              <div key={k.l} className="glass rounded-xl px-4 py-3 text-center">
                <dd className="font-display text-2xl leading-none font-bold text-gold2">{k.v}</dd>
                <dt className="mt-1.5 text-[11.5px] leading-tight text-mute">{k.l}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex justify-center">
            <a
              href="#destaques"
              aria-label="Scroll to featured projects"
              className="inline-flex size-9 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-gold/60 hover:text-gold2"
            >
              <ArrowDown className="size-4" />
            </a>
          </div>
        </section>

        {/* FEATURED LIVE ECOSYSTEM SHOWCASE (MACOS WINDOW + INTERACTIVE SELECTOR) */}
        <section id="destaques" className="scroll-mt-20 border-t border-line/80 py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-gold">{t.showcase.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{t.showcase.title}</h2>
            <p className="mt-3 text-base text-mute">{t.showcase.subtitle}</p>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="flex flex-col gap-2">
              {featuredShowcase.map((item, idx) => {
                const active = item.id === activeShowcase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveShowcaseId(item.id);
                      setHealthState({ status: "idle", text: "" });
                      setCopiedCode(false);
                    }}
                    className={clsx(
                      "group flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-300",
                      active
                        ? "glass translate-x-2 border-gold/60 text-ink shadow-[0_0_28px_rgba(201,164,92,0.12)]"
                        : "border-transparent bg-transparent text-mute hover:border-line hover:bg-bg2/50 hover:text-ink"
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className={clsx("font-mono text-xs", active ? "text-gold" : "text-mute/60")}>
                          0{idx + 1}
                        </span>
                        <span className="font-serif text-lg font-medium">{item.title}</span>
                      </div>
                      <p className="mt-0.5 pl-6 text-xs text-mute line-clamp-1">{item.badge[lang]}</p>
                    </div>
                    <ArrowUpRight
                      className={clsx(
                        "size-4 shrink-0 transition-transform",
                        active ? "text-gold translate-x-0.5 -translate-y-0.5" : "opacity-30 group-hover:opacity-80"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div key={activeShowcase.id} className="glass rise overflow-hidden rounded-2xl shadow-2xl">
              <div className="flex items-center justify-between border-b border-line bg-bg2/90 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f56]/80" />
                  <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
                  <span className="size-2.5 rounded-full bg-[#27c93f]/80" />
                </div>
                <span className="truncate px-3 font-mono text-[11px] text-mute">{activeShowcase.urlLabel}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(activeShowcase.codePreview)}
                    className="inline-flex items-center gap-1 rounded border border-line px-2 py-0.5 font-mono text-[10px] text-mute hover:border-gold/50 hover:text-gold2"
                  >
                    {copiedCode ? <Check className="size-3 text-pulse" /> : <Copy className="size-3" />}
                    {copiedCode ? t.showcase.copiedCode : t.showcase.copyCode}
                  </button>
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-gold2">
                    LIVE
                  </span>
                </div>
              </div>

              <div className="term-surface relative border-b border-line p-5">
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed sm:text-[13px]">
                  <code>{activeShowcase.codePreview}</code>
                </pre>

                {activeShowcase.liveHealthUrl && (
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() => handlePingHealth(activeShowcase.liveHealthUrl!)}
                      disabled={healthState.status === "loading"}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-gold/60"
                    >
                      <Play className="size-3.5 text-pulse" />
                      {healthState.status === "loading" ? t.showcase.testing : t.showcase.testLive}
                    </button>
                    {healthState.text && (
                      <span
                        className={clsx(
                          "font-mono text-[11px]",
                          healthState.status === "ok" ? "text-pulse" : "text-[#e3c98f]"
                        )}
                      >
                        {healthState.text}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ink">{activeShowcase.title}</h3>
                    <p className="mt-1 text-sm text-gold2/90">{activeShowcase.subtitle[lang]}</p>
                  </div>
                  <div className="rounded-xl border border-gold/30 bg-gold/10 px-3.5 py-2 text-right">
                    <div className="font-display text-2xl leading-none font-bold text-gold2">
                      {activeShowcase.metric.value}
                    </div>
                    <div className="mt-1 text-[11px] text-mute">{activeShowcase.metric.label[lang]}</div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-mute">{activeShowcase.description[lang]}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {activeShowcase.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-gold/25 bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-gold2"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {activeShowcase.liveUrl && (
                    <a
                      href={activeShowcase.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm"
                    >
                      <ExternalLink className="size-3.5" />
                      {t.showcase.openLive}
                    </a>
                  )}
                  {activeShowcase.codeUrl && (
                    <a
                      href={activeShowcase.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm"
                    >
                      <GitBranch className="size-3.5 text-gold" />
                      {t.showcase.viewCode}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FULL FILTERABLE CATALOG */}
        <section id="projetos" className="scroll-mt-20 border-t border-line/80 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-gold">{t.catalog.eyebrow}</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{t.catalog.title}</h2>
              <p className="mt-3 text-base text-mute">{t.catalog.subtitle}</p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-mute" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="w-full rounded-xl border border-line bg-bg2/85 py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-mute/70 focus:border-gold/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist">
            {t.catalog.tabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={clsx(
                    "rounded-xl border px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                    active
                      ? "border-gold bg-gold/18 text-gold2 shadow-[0_0_20px_rgba(201,164,92,0.12)]"
                      : "border-line bg-bg2/60 text-mute hover:border-gold/40 hover:text-ink"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {totalMatches === 0 && (
            <div className="glass mt-10 rounded-2xl p-10 text-center text-sm text-mute">{t.catalog.empty}</div>
          )}

          {filteredCatalog.length > 0 && (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredCatalog.map((item) => (
                <article
                  key={item.id}
                  className="glass group flex flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/45"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-gold">{item.tag[lang]}</span>
                    {item.metric && (
                      <span className="rounded-full border border-line bg-bg/70 px-2.5 py-0.5 font-mono text-[10px] text-ink/85">
                        {item.metric}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-semibold text-ink transition-colors group-hover:text-gold2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{item.summary[lang]}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-line bg-bg/60 px-2 py-0.5 font-mono text-[10.5px] text-mute"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <div className="flex items-center gap-3">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold2 hover:underline"
                        >
                          <ExternalLink className="size-3.5" />
                          {t.catalog.liveLabel}
                        </a>
                      )}
                      {item.codeUrl && (
                        <a
                          href={item.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-mute hover:text-ink"
                        >
                          <GitBranch className="size-3.5" />
                          {t.catalog.codeLabel}
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="font-mono text-[11px] text-mute transition-colors hover:text-gold2"
                    >
                      {t.catalog.detailsLabel} →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filteredSystems.length > 0 && (
            <div className="mt-12">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-4">
                <div className="flex items-center gap-2.5">
                  <Cpu className="size-5 text-gold" />
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {lang === "pt" ? "Sistemas Construídos do Zero" : "Systems Built From Scratch"}
                  </h3>
                </div>
                <p className="font-mono text-xs text-mute">{t.catalog.systemsNote}</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {filteredSystems.map((proj) => (
                  <SystemCard key={proj.slug} project={proj} runLabel={t.catalog.runLabel} codeLabel={t.catalog.codeLabel} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* TRAJETÓRIA / STUDIO TABBED VIEWER */}
        <section id="trajetoria" className="scroll-mt-20 border-t border-line/80 py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-gold">{t.trajectory.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{t.trajectory.title}</h2>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {t.trajectory.tabs.map((tab, i) => {
                const active = trajTab === tab.id;
                const icons = [Sparkles, Briefcase, GraduationCap, Layers, Shield, Activity] as const;
                const Icon = icons[i] ?? Sparkles;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTrajTab(tab.id)}
                    className={clsx(
                      "flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all",
                      active
                        ? "glass border-gold/60 text-gold2 shadow-[0_0_24px_rgba(201,164,92,0.1)]"
                        : "border-line/70 bg-bg2/45 text-mute hover:border-gold/30 hover:text-ink"
                    )}
                  >
                    <Icon className={clsx("size-4 shrink-0", active ? "text-gold" : "text-mute")} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div key={trajTab} className="glass rise min-h-[380px] rounded-2xl p-6 sm:p-8">
              {trajTab === "story" && (
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl font-semibold text-gold2">
                    {lang === "pt" ? "Ensino máquinas a fazer o trabalho chato." : "I teach machines to do the boring work."}
                  </h3>
                  <p className="text-[15.5px] leading-relaxed text-ink/90">
                    {lang === "pt"
                      ? "Trabalho com dados, BI e automação desde 2019 — passando pelo setor público (PGFN), consultorias de grande porte (iBlue, K2, BRQ) e hoje na Bio Mundo (ASM Master Franqueadora), onde integro ERP, e-commerce, Data Warehouse e rotinas críticas em Python e SQL."
                      : "I’ve worked in Data, BI, and automation since 2019 — across public sector (PGFN), major consultancies (iBlue, K2, BRQ), and today at Bio Mundo, integrating ERP, e-commerce, Data Warehouse, and critical Python/SQL workflows."}
                  </p>
                  <p className="text-[15.5px] leading-relaxed text-mute">
                    {lang === "pt"
                      ? "Além da entrega corporativa, construo sistemas do zero em Go e TypeScript (LSM-tree, CRDTs, Raft, motor de busca BM25), contribuo no núcleo de projetos globais como ProjectDiscovery (Nuclei/Katana), CapSoftware (Rust) e cal.com, e publico APIs e agentes de IA em produção no RapidAPI, Apify, Agensi.io e Gumroad."
                      : "Beyond corporate delivery, I build systems from scratch in Go and TypeScript (LSM-tree, CRDTs, Raft, BM25 search), contribute to global core codebases like ProjectDiscovery (Nuclei/Katana), CapSoftware (Rust), and cal.com, and ship live APIs and AI agent tools on RapidAPI, Apify, Agensi.io, and Gumroad."}
                  </p>
                  <div className="grid gap-3 pt-3 sm:grid-cols-3">
                    {[
                      ["2019–2026", lang === "pt" ? "7+ anos em produção" : "7+ years in production"],
                      ["130+ PRs", lang === "pt" ? "Open Source global" : "Global Open Source"],
                      ["2× IESB", lang === "pt" ? "Big Data & Ciência de Dados" : "Big Data & Data Science"],
                    ].map(([v, l]) => (
                      <div key={v} className="rounded-xl border border-line bg-bg/65 p-4">
                        <div className="font-display text-2xl font-bold text-gold2">{v}</div>
                        <div className="mt-1 text-xs text-mute">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {trajTab === "experience" && (
                <ol className="relative space-y-6 border-l border-gold/30 pl-6">
                  {experienceList.map((exp, idx) => (
                    <li key={exp.company} className="relative">
                      <span
                        className={clsx(
                          "absolute -left-[30px] top-1.5 size-3 rounded-full border-2 border-gold",
                          idx === 0 ? "bg-gold shadow-[0_0_12px_#c9a45c]" : "bg-bg"
                        )}
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-lg font-semibold text-ink">{exp.company}</h3>
                        <span className="font-mono text-xs text-gold">{exp.period[lang]}</span>
                      </div>
                      <div className="text-xs font-medium text-mute">
                        {exp.role[lang]} · {exp.location}
                      </div>
                      <ul className="mt-2 space-y-1.5 text-sm text-ink/85">
                        {exp.highlights[lang].map((h) => (
                          <li key={h} className="flex gap-2">
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              )}

              {trajTab === "education" && (
                <div className="space-y-6">
                  {educationList.map((edu) => (
                    <div key={edu.period} className="rounded-xl border border-line bg-bg/60 p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-xl font-semibold text-gold2">{edu.degree[lang]}</h3>
                        <span className="font-mono text-xs text-gold">{edu.period}</span>
                      </div>
                      <div className="mt-1 text-xs font-medium text-mute">{edu.school}</div>
                      <p className="mt-3 text-sm leading-relaxed text-ink/85">{edu.detail[lang]}</p>
                    </div>
                  ))}
                  <div className="rounded-xl border border-line bg-bg/60 p-5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-gold">
                      <Award className="size-4" />
                      {lang === "pt" ? "CERTIFICAÇÕES TÉCNICAS" : "TECHNICAL CERTIFICATIONS"}
                    </div>
                    <p className="mt-2 text-sm text-mute">
                      {lang === "pt"
                        ? "6 certificações em Python (Data Science, POO, automação) + 6 certificações oficiais em SAS (SAS Programming 1–3, SAS SQL 1, SAS Real-Time Decision Manager)."
                        : "6 Python certifications (Data Science, OOP, automation) + 6 official SAS certifications (SAS Programming 1–3, SAS SQL 1, SAS Real-Time Decision Manager)."}
                    </p>
                  </div>
                </div>
              )}

              {trajTab === "stack" && (
                <div className="grid gap-5">
                  {stackGroups.map((g) => (
                    <div key={g.title.en} className="rounded-xl border border-line bg-bg/55 p-5">
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-gold uppercase">{g.title[lang]}</h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {g.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-gold/25 bg-bg2/90 px-3 py-1.5 font-mono text-xs text-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {trajTab === "opensource" && (
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl font-semibold text-gold2">
                    {lang === "pt" ? "130+ Pull Requests em Projetos Globais" : "130+ Pull Requests in Global Codebases"}
                  </h3>
                  <p className="text-sm leading-relaxed text-mute">
                    {lang === "pt"
                      ? "Contribuições com testes automatizados, eliminação de data races e revisões aprovadas por mantenedores em ferramentas usadas por milhares de engenheiros:"
                      : "Contributions with automated tests, race-condition fixes, and maintainer approvals in tools used by thousands of engineers worldwide:"}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ["ProjectDiscovery", "35+ PRs em Go (Nuclei, Katana, Subfinder, Dnsx) + CVE-2026-22777 (CVSS 9.8)"],
                      ["CapSoftware / Cap", "Rust + GPUI desktop engine (Win32 click-through & multi-display)"],
                      ["cal.com (48k+ ★)", "16 PRs (HMAC timing attack mitigation, 153 test cases)"],
                      ["BasedHardware / Omi", "Python AsyncIO CI shard recalibration & privacy log tests"],
                    ].map(([name, desc]) => (
                      <div key={name} className="rounded-xl border border-line bg-bg/60 p-4">
                        <div className="font-semibold text-ink">{name}</div>
                        <p className="mt-1 text-xs leading-relaxed text-mute">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {trajTab === "today" && (
                <dl className="divide-y divide-line">
                  {[
                    [lang === "pt" ? "Foco atual" : "Current focus", lang === "pt" ? "Engenharia de Dados, BI, Python/FastAPI, Automação & Agentes de IA" : "Data Engineering, BI, Python/FastAPI, Automation & AI Agents"],
                    [lang === "pt" ? "Modalidade" : "Work mode", lang === "pt" ? "100% Remoto (Brasil ou Global) · ou Híbrido em Brasília, DF" : "100% Remote (Brazil or Global) · or Hybrid in Brasília, BR"],
                    [lang === "pt" ? "Idiomas" : "Languages", lang === "pt" ? "Português (Nativo) · Inglês (Técnico — leitura e escrita)" : "Portuguese (Native) · English (Technical reading & writing)"],
                    [lang === "pt" ? "Disponibilidade" : "Availability", lang === "pt" ? "Imediata para CLT, PJ ou projetos sob demanda" : "Immediate for full-time or contract projects"],
                  ].map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr]">
                      <dt className="font-mono text-xs font-semibold tracking-wider text-gold uppercase">{k}</dt>
                      <dd className="text-sm text-ink/90">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>

        {/* FULL-IMPACT CENTERED CONTACT SECTION */}
        <section id="contato" className="scroll-mt-20 border-t border-line/80 py-24 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2/80 px-4 py-1.5 text-xs font-medium text-ink">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pulse opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-pulse" />
              </span>
              {t.contact.badge}
            </div>

            <h2 className="mt-6 font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-ink sm:text-6xl">
              {t.contact.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-mute">{t.contact.subtitle}</p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2 rounded-[10px] px-6 py-3 text-sm font-semibold"
              >
                <FileText className="size-4" />
                {t.hero.ctaSecondary}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-ghost inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold"
              >
                {copiedEmail ? <Check className="size-4 text-pulse" /> : <Copy className="size-4 text-gold" />}
                {copiedEmail ? t.contact.copied : t.contact.copyEmail}
              </button>

              <button
                type="button"
                onClick={handleCopyPortfolio}
                className="btn-ghost inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold"
              >
                {copiedPortfolio ? <Check className="size-4 text-pulse" /> : <Link2 className="size-4 text-gold" />}
                {copiedPortfolio ? t.contact.copiedLink : t.contact.copyLink}
              </button>

              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold"
              >
                <MessageCircle className="size-4 text-pulse" />
                {t.contact.whatsapp}
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-mute">
              {[
                { label: links.email, href: `mailto:${links.email}`, icon: Mail },
                { label: "LinkedIn", href: links.linkedin, icon: UserRound },
                { label: "GitHub", href: links.github, icon: Code2 },
                { label: "X (@tassiosalesdev)", href: links.x, icon: ExternalLink },
                { label: "Apify Store", href: links.apify, icon: Database },
                { label: "RapidAPI Hub", href: links.rapidapi, icon: Activity },
                { label: "Agensi.io", href: links.agensi, icon: Sparkles },
                { label: "Gumroad", href: links.gumroad, icon: ExternalLink },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 transition-colors hover:border-gold hover:text-gold2"
                >
                  <Icon className="size-3.5 text-gold/80" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-line/80 bg-bg/90 py-6">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-2 px-5 font-mono text-xs text-mute sm:px-8">
          <span>{t.contact.footer}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>

      {/* COMMAND PALETTE (Ctrl+K) */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        onToggleLang={() => setLang(lang === "pt" ? "en" : "pt")}
        light={light}
        onToggleTheme={() => setLight((v) => !v)}
        onCopyEmail={handleCopyEmail}
        onCopyPortfolio={handleCopyPortfolio}
      />

      {/* PROJECT DETAIL MODAL */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="glass-strong rise w-full max-w-lg rounded-2xl p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-medium text-gold">{selectedItem.tag[lang]}</span>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close details"
                className="rounded-lg p-1.5 text-mute hover:text-ink"
              >
                <X className="size-4" />
              </button>
            </div>

            {selectedItem.metric && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/10 px-3 py-1.5 font-mono text-xs text-gold2">
                <Sparkles className="size-3.5" />
                {selectedItem.metric}
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-ink/90">{selectedItem.summary[lang]}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedItem.stack.map((s) => (
                <span key={s} className="rounded border border-line bg-bg/70 px-2.5 py-1 font-mono text-xs text-mute">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
              {selectedItem.liveUrl && (
                <a
                  href={selectedItem.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm"
                >
                  <ExternalLink className="size-3.5" />
                  {t.showcase.openLive}
                </a>
              )}
              {selectedItem.codeUrl && (
                <a
                  href={selectedItem.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm"
                >
                  <GitBranch className="size-3.5 text-gold" />
                  {t.showcase.viewCode}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SystemCard({ project: p, runLabel, codeLabel }: { project: SystemProject; runLabel: string; codeLabel: string }) {
  const [open, setOpen] = useState(false);
  const { bg, ink } = p.palette;

  return (
    <article className="glass flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-gold/45">
      <a
        href={systemRepo(p)}
        target="_blank"
        rel="noopener noreferrer"
        className="group block border-b border-line"
        style={{ background: bg }}
        aria-label={`${p.name} on GitHub`}
      >
        <div className="flex items-center justify-between px-4 pt-3" style={{ color: ink }}>
          <span className="font-display text-xl font-extrabold tracking-tight">{p.name}</span>
          <ArrowUpRight className="size-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </div>
        <div className="h-36 px-2 pb-2">
          <Art project={p} />
        </div>
      </a>

      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-serif text-lg leading-snug font-semibold text-ink">{p.tagline}</h4>
        <p className="mt-2 text-sm leading-relaxed text-mute">{p.about}</p>

        <div className="mt-4 flex items-center gap-3.5 border-y border-line/70 py-3">
          <span className="shrink-0 font-display text-2xl leading-none font-bold text-gold2">{p.metric.value}</span>
          <span className="text-xs leading-snug text-mute">{p.metric.label}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded border border-line bg-bg/60 px-2 py-0.5 font-mono text-[10.5px] text-mute">
              {s}
            </span>
          ))}
          <span className="rounded border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-[10.5px] text-gold2">
            {p.tests} testes
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <a
            href={systemRepo(p)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
          >
            <GitBranch className="size-3.5 text-gold" />
            {codeLabel}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-mute hover:text-gold2"
          >
            <Terminal className="size-3.5" />
            {runLabel}
          </button>
        </div>

        {open && (
          <pre className="term-surface rise mt-3 overflow-x-auto rounded-lg border border-line p-3 font-mono text-[11.5px] leading-relaxed text-[#e3c98f]">
            {`git clone ${systemRepo(p)}.git\ncd ${p.slug}\n${p.run}\n# http://127.0.0.1:${p.port}`}
          </pre>
        )}
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
