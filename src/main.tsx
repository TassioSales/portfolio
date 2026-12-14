import {
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Moon,
  Search,
  Server,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { StrictMode, Suspense, lazy, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { initPrivacyAnalytics } from "./analytics";
import portfolioData from "./data/portfolio.json";
import "./index.css";

const ApiStatusWidget = lazy(() =>
  import("./ApiStatusWidget").then((m) => ({ default: m.ApiStatusWidget }))
);
const ContactSection = lazy(() =>
  import("./ContactSection").then((m) => ({ default: m.ContactSection }))
);

type ProjectItem = (typeof portfolioData.projects)[number];

const AREAS = ["Todas", "Dados & BI", "SQL & Bancos", "APIs & Automação", "Sistemas & Open Source"] as const;
type AreaFilter = (typeof AREAS)[number];

const AREA_META: Record<
  Exclude<AreaFilter, "Todas">,
  { topBar: string; pill: string; Icon: typeof BarChart3 }
> = {
  "Dados & BI": {
    topBar: "border-t-accent",
    pill: "bg-accent/12 text-accent",
    Icon: BarChart3,
  },
  "SQL & Bancos": {
    topBar: "border-t-ok",
    pill: "bg-ok/12 text-ok",
    Icon: Database,
  },
  "APIs & Automação": {
    topBar: "border-t-purple",
    pill: "bg-purple/12 text-purple",
    Icon: Server,
  },
  "Sistemas & Open Source": {
    topBar: "border-t-warn",
    pill: "bg-warn/12 text-warn",
    Icon: Layers,
  },
};

function App() {
  const [light, setLight] = useState<boolean>(() => {
    try {
      return localStorage.getItem("tassio_theme") === "light";
    } catch {
      return false;
    }
  });
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [area, setArea] = useState<AreaFilter>("Todas");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    if (light) {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
    try {
      localStorage.setItem("tassio_theme", light ? "light" : "dark");
    } catch {
      /* ignore */
    }
  }, [light]);

  useEffect(() => {
    initPrivacyAnalytics(portfolioData.profile.analyticsGoatCounterCode);
  }, []);

  const { profile, stack, liveApis, projects, experience, education, certifications } = portfolioData;

  const featuredProjects = useMemo(() => projects.filter((p) => p.featured).slice(0, 6), [projects]);

  const extraCount = projects.length - featuredProjects.length;

  const areaCounts = useMemo(() => {
    const counts: Record<AreaFilter, number> = {
      Todas: projects.length,
      "Dados & BI": 0,
      "SQL & Bancos": 0,
      "APIs & Automação": 0,
      "Sistemas & Open Source": 0,
    };
    for (const p of projects) {
      if (p.area in counts) counts[p.area as AreaFilter] += 1;
    }
    return counts;
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (!showAllProjects) return featuredProjects;
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (area !== "Todas" && p.area !== area) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.problem.toLowerCase().includes(q) ||
        p.solution.toLowerCase().includes(q) ||
        p.result.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [area, featuredProjects, projects, query, showAllProjects]);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      {/* FIXED ACCESSIBLE NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-line bg-bg/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#topo" className="font-display text-lg font-extrabold tracking-tight text-ink">
            {profile.name}
          </a>

          <nav aria-label="Navegação principal" className="flex items-center gap-1 sm:gap-2">
            {[
              ["Sobre", "#sobre"],
              ["Stack", "#stack"],
              ["Destaques", "#destaques"],
              ["Experiência", "#experiencia"],
              ["Formação", "#formacao"],
              ["Contato", "#contato"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="hidden rounded-md px-2.5 py-1.5 text-sm font-medium text-mute transition-colors hover:bg-surface hover:text-ink lg:inline-block"
              >
                {label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => setLight((v) => !v)}
              aria-pressed={light}
              aria-label={light ? "Ativar tema escuro" : "Ativar tema claro"}
              className="inline-flex items-center justify-center rounded-lg border border-line bg-surface p-2 text-ink transition-colors hover:border-accent"
            >
              {light ? <Moon className="size-4" aria-hidden="true" /> : <Sun className="size-4" aria-hidden="true" />}
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-bold text-accent-ink transition-opacity hover:opacity-90 sm:text-sm"
            >
              <FileText className="size-3.5" aria-hidden="true" />
              Currículo
            </a>
          </nav>
        </div>

        {/* Compact mobile quick-jump strip */}
        <div className="border-t border-line/70 lg:hidden">
          <div className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2 text-xs font-semibold sm:px-6">
            {[
              ["Sobre", "#sobre"],
              ["Stack", "#stack"],
              ["Destaques", "#destaques"],
              ["Experiência", "#experiencia"],
              ["Formação", "#formacao"],
              ["Contato", "#contato"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="shrink-0 rounded-full border border-line bg-surface px-3 py-1 text-mute hover:border-accent hover:text-ink"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main id="conteudo-principal" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 1. SHORT HERO: Name, Role, 1 Impact Sentence, 4 Required CTAs */}
        <section id="topo" aria-labelledby="hero-title" className="py-12 sm:py-16">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs font-semibold text-mute">
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                {profile.location}
              </p>

              <h1 id="hero-title" className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {profile.name}
              </h1>

              <p className="mt-2 font-display text-xl font-bold text-accent sm:text-2xl">
                {profile.role} <span className="font-normal text-mute">· {profile.roleStack}</span>
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">{profile.headline}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-accent-ink transition-opacity hover:opacity-90"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  Baixar CV (PDF)
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
                >
                  <UserRound className="size-4 text-accent" aria-hidden="true" />
                  LinkedIn
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
                >
                  <GitBranch className="size-4 text-accent" aria-hidden="true" />
                  GitHub
                </a>

                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
                >
                  <Mail className="size-4 text-accent" aria-hidden="true" />
                  Contato
                </a>
              </div>
            </div>

            <div className="mx-auto md:mx-0">
              <img
                src="./avatar.webp"
                alt="Foto de perfil de Tássio Sales, Analista de Dados Pleno"
                width={200}
                height={200}
                fetchPriority="high"
                className="size-40 rounded-2xl border-2 border-line bg-surface object-cover shadow-md sm:size-48"
              />
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-line bg-surface/90 px-4 py-3">
              <dt className="font-mono text-[11px] font-semibold tracking-wider text-mute uppercase">Experiência</dt>
              <dd className="mt-1 font-display text-lg font-extrabold text-ink">2019 – 2026</dd>
            </div>
            <div className="rounded-xl border border-line bg-surface/90 px-4 py-3">
              <dt className="font-mono text-[11px] font-semibold tracking-wider text-mute uppercase">Destaques</dt>
              <dd className="mt-1 font-display text-lg font-extrabold text-ink">
                {featuredProjects.length} <span className="text-xs font-medium text-mute">de {projects.length} projetos</span>
              </dd>
            </div>
            <div className="rounded-xl border border-line bg-surface/90 px-4 py-3">
              <dt className="font-mono text-[11px] font-semibold tracking-wider text-mute uppercase">APIs no ar</dt>
              <dd className="mt-1 font-display text-lg font-extrabold text-ink">
                {liveApis.length} <span className="text-xs font-medium text-mute">FastAPI · Vercel</span>
              </dd>
            </div>
            <div className="rounded-xl border border-line bg-surface/90 px-4 py-3">
              <dt className="font-mono text-[11px] font-semibold tracking-wider text-mute uppercase">Certificações</dt>
              <dd className="mt-1 font-display text-lg font-extrabold text-ink">
                {certifications.length} <span className="text-xs font-medium text-mute">SAS &amp; Alura</span>
              </dd>
            </div>
          </dl>
        </section>

        {/* 2. SOBRE */}
        <section id="sobre" aria-labelledby="heading-sobre" className="scroll-mt-20 border-t border-line py-14">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Sobre</p>
          <h2 id="heading-sobre" className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Atuação técnica conectada à operação e ao negócio
          </h2>
          <div className="mt-5 grid gap-4 text-base leading-relaxed text-mute md:grid-cols-3">
            {profile.about.map((paragraph) => (
              <p key={paragraph} className="rounded-xl border border-line bg-surface p-5">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* 3. STACK */}
        <section id="stack" aria-labelledby="heading-stack" className="scroll-mt-20 border-t border-line py-14">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Stack</p>
          <h2 id="heading-stack" className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Ferramentas e competências técnicas
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {stack.map((group) => (
              <div key={group.group} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-display text-base font-bold text-ink">{group.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. DESTAQUES & PROJETOS (6 FEATURED DATA/BI FIRST + EXPANDABLE FULL CATALOG) */}
        <section id="destaques" aria-labelledby="heading-projetos" className="scroll-mt-20 border-t border-line py-14">
          <span id="projetos" className="scroll-mt-20" aria-hidden="true" />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Destaques &amp; Portfólio Técnico
              </p>
              <h2 id="heading-projetos" className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {showAllProjects
                  ? `Catálogo completo (${projects.length} projetos)`
                  : "6 projetos em destaque (Dados & BI primeiro)"}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-mute">
                Cada entrega organizada em <span className="font-semibold text-ink">Problema → Solução → Resultado verificável</span> no repositório ou em produção.
              </p>
            </div>

            <div
              role="group"
              aria-label="Modo de exibição dos projetos"
              className="inline-flex rounded-xl border border-line bg-surface p-1 shadow-xs"
            >
              <button
                type="button"
                aria-pressed={!showAllProjects}
                onClick={() => {
                  setShowAllProjects(false);
                  setArea("Todas");
                  setQuery("");
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                  !showAllProjects ? "bg-accent text-accent-ink" : "text-mute hover:text-ink"
                }`}
              >
                6 Destaques
              </button>
              <button
                type="button"
                aria-pressed={showAllProjects}
                onClick={() => setShowAllProjects(true)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                  showAllProjects ? "bg-accent text-accent-ink" : "text-mute hover:text-ink"
                }`}
              >
                Ver todos (+{extraCount})
              </button>
            </div>
          </div>

          {showAllProjects && (
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface/95 p-4 shadow-xs lg:flex-row lg:items-center">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos por área">
                {AREAS.map((a) => {
                  const active = area === a;
                  return (
                    <button
                      key={a}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setArea(a)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-accent bg-accent text-accent-ink"
                          : "border-line bg-surface-2 text-mute hover:border-accent/50 hover:text-ink"
                      }`}
                    >
                      <span>{a}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          active ? "bg-accent-ink/15 text-accent-ink" : "bg-surface text-mute"
                        }`}
                      >
                        {areaCounts[a]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <label htmlFor="project-search" className="sr-only">
                  Buscar projetos por título ou tecnologia
                </label>
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-mute" aria-hidden="true" />
                <input
                  id="project-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filtrar por Python, DuckDB, SAS..."
                  className="w-full rounded-lg border border-line bg-surface-2 py-2 pr-9 pl-9 text-sm text-ink placeholder:text-mute/75"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Limpar busca"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-mute hover:text-ink"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {visibleProjects.length === 0 ? (
            <p className="mt-8 rounded-2xl border border-line bg-surface p-8 text-center text-sm text-mute">
              Nenhum projeto encontrado para esse filtro.
            </p>
          ) : (
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {visibleProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}

          {/* LIVE API HEALTH-CHECK WIDGET (DIFFERENTIAL IN PRODUCTION) */}
          <Suspense fallback={<div className="mt-12 h-36 rounded-2xl border border-line bg-surface p-5" />}>
            <ApiStatusWidget apis={liveApis} />
          </Suspense>
        </section>

        {/* 5. EXPERIÊNCIA PROFISSIONAL */}
        <section id="experiencia" aria-labelledby="heading-experiencia" className="scroll-mt-20 border-t border-line py-14">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Experiência</p>
          <h2 id="heading-experiencia" className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Trajetória profissional (2019 – 2026)
          </h2>

          <ol className="relative mt-7 space-y-5 before:absolute before:top-4 before:bottom-4 before:left-3 before:hidden before:w-px before:bg-line sm:pl-9 sm:before:block">
            {experience.map((job, idx) => (
              <li key={job.company} className="relative rounded-2xl border border-line bg-surface/95 p-5 shadow-xs sm:p-6">
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[30px] hidden size-3 rounded-full border-2 border-bg sm:block ${
                    idx === 0 ? "bg-accent" : "bg-line"
                  }`}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Briefcase className="size-4 shrink-0 text-accent" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-ink">{job.company}</h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-accent">{job.period}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-mute">
                  {job.role} · {job.location}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-mute">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* 6. FORMAÇÃO & CERTIFICAÇÕES (STRICT FACTUAL ACCURACY) */}
        <section id="formacao" aria-labelledby="heading-formacao" className="scroll-mt-20 border-t border-line py-14">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Formação &amp; Certificações</p>
          <h2 id="heading-formacao" className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Graduação e certificações verificáveis
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {education.map((edu) => (
              <article key={edu.course} className="rounded-xl border border-line bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="size-5 shrink-0 text-accent" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-ink">{edu.course}</h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      edu.completed ? "bg-ok/15 text-ok" : "bg-surface-2 text-mute"
                    }`}
                  >
                    {edu.completed ? "Concluído" : "Não concluído"}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-mute">
                  {edu.institution} · <span className="font-mono text-xs">{edu.period}</span>
                </p>
                <p className="mt-1 text-xs font-semibold text-ink">{edu.status}</p>
                <p className="mt-3 text-sm leading-relaxed text-mute">{edu.details}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Award className="size-5 text-accent" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-ink">
                Certificações técnicas com credencial pública ({certifications.length})
              </h3>
            </div>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => (
                <li key={cert.url} className="rounded-lg border border-line bg-surface-2 p-3.5">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-2 text-sm font-semibold text-ink hover:text-accent"
                  >
                    <span>{cert.title}</span>
                    <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-mute group-hover:text-accent" aria-hidden="true" />
                  </a>
                  <p className="mt-1 font-mono text-xs text-mute">
                    {cert.issuer} · {cert.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. CONTATO */}
        <Suspense fallback={<section id="contato" className="min-h-64 border-t border-line py-14" />}>
          <ContactSection
            email={profile.email}
            phoneDisplay={profile.phoneDisplay}
            whatsappUrl={profile.whatsappUrl}
            linkedinUrl={profile.linkedinUrl}
            githubUrl={profile.githubUrl}
          />
        </Suspense>
      </main>

      <footer className="border-t border-line bg-surface py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 font-mono text-xs text-mute sm:px-6">
          <span>
            {profile.fullName} · {profile.role} · Brasília, DF
          </span>
          <span>Código aberto em React, TypeScript &amp; Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const demoUrl = "demoUrl" in project ? project.demoUrl : undefined;
  const meta =
    AREA_META[project.area as keyof typeof AREA_META] ?? AREA_META["Dados & BI"];
  const AreaIcon = meta.Icon;
  const numLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`group flex flex-col rounded-2xl border border-line border-t-[3px] ${meta.topBar} bg-surface/95 p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-md sm:p-6`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-mute">{numLabel}</span>
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${meta.pill}`}>
            <AreaIcon className="size-3.5" aria-hidden="true" />
            {project.area}
          </span>
        </div>

        {demoUrl && (
          <span className="rounded-full bg-ok/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ok">
            Online
          </span>
        )}
      </div>

      <h3 className="mt-3.5 font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
        {project.title}
      </h3>

      <dl className="mt-4 space-y-3 text-sm leading-relaxed">
        <div className="border-l-2 border-line pl-3">
          <dt className="font-mono text-[11px] font-bold tracking-wider text-mute uppercase">Problema</dt>
          <dd className="mt-0.5 text-mute">{project.problem}</dd>
        </div>

        <div className="border-l-2 border-accent/50 pl-3">
          <dt className="font-mono text-[11px] font-bold tracking-wider text-accent uppercase">Solução</dt>
          <dd className="mt-0.5 text-ink/90">{project.solution}</dd>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-ok/25 bg-ok/8 p-3.5">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
          <div>
            <dt className="font-mono text-[11px] font-bold tracking-wider text-ok uppercase">
              Resultado verificável
            </dt>
            <dd className="mt-0.5 text-sm font-medium text-ink">{project.result}</dd>
          </div>
        </div>
      </dl>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias utilizadas">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-medium text-mute"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-line/70 pt-4 text-xs font-bold">
        {demoUrl && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent/14 px-3 py-1.5 text-accent transition-colors hover:bg-accent/22"
          >
            <ExternalLink className="size-3.5" aria-hidden="true" />
            Demo / Docs ao vivo
          </a>
        )}
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <GitBranch className="size-3.5" aria-hidden="true" />
          Código no GitHub
        </a>
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
