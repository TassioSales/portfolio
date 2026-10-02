import clsx from "clsx";
import { ArrowUpRight, FileText, GitBranch as Github, Mail, Terminal, UserRound as Linkedin } from "lucide-react";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Art } from "./Art";
import "./index.css";
import { profile, projects, repo, themes, totals, type Project, type Theme } from "./projects";

const contact = {
  email: "tassiolucian.ljs@gmail.com",
  linkedin: "https://www.linkedin.com/in/tassio-sales-141826386/",
  resume: "https://drive.google.com/file/d/1H0TI_uiyEgywgleO0LcV580DmFwRguwb/view?usp=sharing",
};

const principles = [
  ["Do zero", "O miolo de cada projeto foi escrito à mão: o CRDT, o índice de busca, a árvore LSM, o protocolo de sincronização. Bibliotecas ficam nas bordas."],
  ["Testado onde dói", "Os testes miram o que quebra: quedas no meio de uma escrita, mensagens fora de ordem, dois usuários editando o mesmo trecho, resultados atrasados."],
  ["Números medidos", "Toda afirmação de desempenho vem de um benchmark que roda com um comando, e o README diz em que máquina e em que condições."],
  ["Limites por escrito", "Cada README termina com o que o projeto não faz e onde ele falharia. Saber o limite faz parte de entender o sistema."],
];

const experience = [
  ["Bio Mundo (ASM Master Franqueadora)", "Analista de TI", "nov/2025 – atual"],
  ["BRQ Digital Solutions", "Analista de BI Pleno · Cientista de Dados · Programador Python", "nov/2023 – jun/2024"],
  ["K2 Partners", "Analista de Desenvolvimento de Sistemas · Cientista de Dados", "jan/2023 – set/2023"],
  ["iBlue Consulting", "Analista de Desenvolvimento de Sistemas", "abr/2021 – dez/2022"],
  ["Procuradoria-Geral da Fazenda Nacional", "Estágio em Ciência de Dados", "fev/2019 – abr/2021"],
];

function App() {
  const [theme, setTheme] = useState<Theme | null>(null);
  const shown = projects.filter((p) => !theme || p.themes.includes(theme));

  return (
    <div className="mx-auto max-w-6xl px-5">
      <header className="flex items-center justify-between gap-4 py-5">
        <a href="#topo" className="font-display text-xl font-extrabold tracking-tight">
          Tássio Sales
        </a>
        <nav className="flex items-center gap-1 text-sm font-semibold">
          <a href="#projetos" className="rounded-md px-3 py-1.5 hover:bg-ink/8">
            Projetos
          </a>
          <a href="#sobre" className="hidden rounded-md px-3 py-1.5 hover:bg-ink/8 sm:block">
            Sobre
          </a>
          <a href="#contato" className="hidden rounded-md px-3 py-1.5 hover:bg-ink/8 sm:block">
            Contato
          </a>
          <a href={profile} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-2 border-2 border-ink bg-ink px-3 py-1.5 text-page shadow-hard-sm hover:bg-ink-2">
            <Github className="size-4" /> GitHub
          </a>
        </nav>
      </header>

      <section id="topo" className="border-t-2 border-ink pt-12 pb-14">
        <p className="label">portfólio de engenharia de software</p>
        <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl">
          Dez sistemas construídos do zero para <span className="bg-[#ffd166] px-2">entender como funcionam</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
          Um banco de dados, um motor de busca, uma fila de jobs, um editor colaborativo, um cofre de senhas. Cada um resolve o problema difícil da sua categoria, com testes, números medidos e os limites documentados.
        </p>
        <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat value={String(totals.projects)} label="projetos completos" />
          <Stat value={String(totals.tests)} label="testes automatizados" />
          <Stat value={`${totals.lines} mil`} label="linhas de Go e TypeScript" />
          <Stat value="1 comando" label="para rodar cada um: run.bat" />
        </dl>
      </section>

      <section id="projetos" className="border-t-2 border-ink pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Projetos</h2>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por tema">
            <Chip on={theme === null} onClick={() => setTheme(null)}>
              Todos
            </Chip>
            {themes.map((t) => (
              <Chip key={t} on={theme === t} onClick={() => setTheme(theme === t ? null : t)}>
                {t}
              </Chip>
            ))}
          </div>
        </div>
        <div className="mt-7 grid gap-7 md:grid-cols-2">
          {shown.map((p) => (
            <Card key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="mt-16 border-t-2 border-ink pt-10">
        <h2 className="font-display text-4xl font-extrabold tracking-tight">Como eles são feitos</h2>
        <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(([title, text], i) => (
            <div key={title}>
              <div className="font-mono text-sm font-bold text-ink-3">0{i + 1}</div>
              <h3 className="mt-1 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="sobre" className="mt-16 grid gap-10 border-t-2 border-ink pt-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Sobre</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-2">
            Trabalho com dados e automação desde 2019, em ambientes públicos e privados. Hoje, na Bio Mundo, integro o ERP com o e-commerce, mantenho o Data Warehouse e automatizo a operação com Python e SQL. Sou formado em Big Data e Inteligência Analítica e em Ciência de Dados e Inteligência Artificial, pelo IESB.
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-2">
            Estes projetos são o outro lado: em vez de usar um banco, uma fila ou um editor colaborativo, construí um de cada, em Go e TypeScript, para saber o que acontece por dentro quando algo dá errado em produção.
          </p>
        </div>
        <ol className="divide-y-2 divide-ink/10 border-y-2 border-ink/10">
          {experience.map(([company, role, period]) => (
            <li key={company} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
              <div>
                <div className="font-display text-lg font-bold">{company}</div>
                <div className="text-sm text-ink-2">{role}</div>
              </div>
              <div className="font-mono text-xs text-ink-3">{period}</div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contato" className="mt-16 border-2 border-ink bg-ink p-8 text-page shadow-[6px_6px_0_#ffd166] sm:p-12">
        <h2 className="max-w-2xl font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">Vamos conversar sobre o que você está construindo.</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Contact href={`mailto:${contact.email}`} icon={<Mail className="size-4" />}>
            {contact.email}
          </Contact>
          <Contact href={contact.linkedin} icon={<Linkedin className="size-4" />}>
            LinkedIn
          </Contact>
          <Contact href={profile} icon={<Github className="size-4" />}>
            GitHub
          </Contact>
          <Contact href={contact.resume} icon={<FileText className="size-4" />}>
            Currículo
          </Contact>
        </div>
      </section>

      <footer className="flex flex-wrap justify-between gap-2 py-8 font-mono text-xs text-ink-3">
        <span>Tássio Sales · {new Date().getFullYear()}</span>
        <span>Este site também é código aberto: React, TypeScript, Tailwind.</span>
      </footer>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-2 border-ink bg-card p-4 shadow-hard-sm">
      <dd className="font-display text-4xl leading-none font-extrabold tracking-tight">{value}</dd>
      <dt className="mt-2 text-[13px] leading-snug text-ink-2">{label}</dt>
    </div>
  );
}

function Chip({ on, children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { on: boolean }) {
  return (
    <button type="button" aria-pressed={on} {...rest} className={clsx("border-2 border-ink px-3 py-1 text-[13px] font-semibold transition-colors", on ? "bg-ink text-page" : "bg-card hover:bg-ink/8")}>
      {children}
    </button>
  );
}

function Contact({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="inline-flex items-center gap-2 border-2 border-page px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-page hover:text-ink">
      {icon}
      {children}
    </a>
  );
}

function Card({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const { bg, ink, accent } = p.palette;
  return (
    <article className="rise flex flex-col border-2 border-ink bg-card shadow-hard">
      <a href={repo(p)} target="_blank" rel="noopener noreferrer" className="group block border-b-2 border-ink" style={{ background: bg }} aria-label={`${p.name} no GitHub`}>
        <div className="flex items-center justify-between px-4 pt-3" style={{ color: ink }}>
          <span className="font-display text-2xl font-extrabold tracking-tight">{p.name}</span>
          <ArrowUpRight className="size-5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </div>
        <div className="h-40 px-2 pb-2">
          <Art project={p} />
        </div>
      </a>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-snug font-bold">{p.tagline}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{p.about}</p>

        <div className="mt-4 flex items-center gap-4 border-y-2 border-ink/10 py-3">
          <span className="shrink-0 font-display text-3xl leading-none font-extrabold tracking-tight" style={{ color: accent === "#ffd166" || accent === "#5eead4" || accent === "#7cc4ff" || accent === "#2dd4bf" ? "#111" : accent }}>
            {p.metric.value}
          </span>
          <span className="text-[13px] leading-snug text-ink-2">{p.metric.label}</span>
        </div>

        <ul className="mt-4 space-y-2 text-[14px] leading-snug">
          {p.shows.map((s) => (
            <li key={s} className="flex gap-2.5">
              <span className="mt-[7px] size-1.5 shrink-0 bg-ink" />
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="border border-ink/25 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-2">
              {s}
            </span>
          ))}
          <span className="border border-ink/25 bg-ink/5 px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-2">{p.tests} testes</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <a href={repo(p)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-2 border-ink bg-ink px-3.5 py-2 text-[13px] font-semibold text-page shadow-hard-sm transition-transform active:translate-x-[3px] active:translate-y-[3px] active:shadow-none">
            <Github className="size-4" /> Ver o código
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-2 hover:text-ink">
            <Terminal className="size-4" /> Como rodar
          </button>
        </div>
        {open && (
          <pre className="rise mt-3 overflow-x-auto border-2 border-ink bg-ink p-3 font-mono text-[12px] leading-relaxed text-page">
            {`git clone ${repo(p)}.git\ncd ${p.slug}\n${p.run}\n# abre em http://127.0.0.1:${p.port}`}
          </pre>
        )}
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
