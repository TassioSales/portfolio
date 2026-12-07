import { ArrowUpRight, Copy, FileText, Globe, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { catalogItems, featuredShowcase, links, type Lang } from "./data";
import { projects as systemsProjects, repo as systemRepo } from "./projects";

type Props = {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onToggleLang: () => void;
  light: boolean;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onCopyPortfolio: () => void;
};

type ActionItem = {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  href?: string;
  onRun?: () => void;
};

export function CommandPalette({
  open,
  onClose,
  lang,
  onToggleLang,
  light,
  onToggleTheme,
  onCopyEmail,
  onCopyPortfolio,
}: Props) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQ("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const items = useMemo<ActionItem[]>(() => {
    const quick: ActionItem[] = [
      {
        id: "act-cv",
        group: lang === "pt" ? "Ações Rápidas" : "Quick Actions",
        title: lang === "pt" ? "Baixar Currículo (PDF)" : "Download Resume (PDF)",
        subtitle: "Google Drive · PDF",
        href: links.resume,
      },
      {
        id: "act-email",
        group: lang === "pt" ? "Ações Rápidas" : "Quick Actions",
        title: lang === "pt" ? "Copiar e-mail de contato" : "Copy contact email",
        subtitle: links.email,
        onRun: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-url",
        group: lang === "pt" ? "Ações Rápidas" : "Quick Actions",
        title: lang === "pt" ? "Copiar link deste portfólio" : "Copy portfolio URL",
        subtitle: "https://tassiosales.github.io/portfolio/",
        onRun: () => {
          onCopyPortfolio();
          onClose();
        },
      },
      {
        id: "act-lang",
        group: lang === "pt" ? "Ações Rápidas" : "Quick Actions",
        title: lang === "pt" ? "Alternar idioma (PT-BR / EN)" : "Switch language (EN / PT-BR)",
        subtitle: lang === "pt" ? "Mudar para Inglês" : "Switch to Portuguese",
        onRun: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: "act-theme",
        group: lang === "pt" ? "Ações Rápidas" : "Quick Actions",
        title: light
          ? lang === "pt"
            ? "Mudar para Modo Escuro (Obsidian)"
            : "Switch to Dark Mode (Obsidian)"
          : lang === "pt"
            ? "Mudar para Modo Claro (Editorial)"
            : "Switch to Light Mode (Editorial)",
        subtitle: "Obsidian Gold ↔ Editorial Ivory",
        onRun: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const feat: ActionItem[] = featuredShowcase.map((f) => ({
      id: `feat-${f.id}`,
      group: lang === "pt" ? "Em Produção" : "Live Ecosystem",
      title: f.title,
      subtitle: f.subtitle[lang],
      href: f.liveUrl ?? f.codeUrl,
    }));

    const cat: ActionItem[] = catalogItems.map((c) => ({
      id: `cat-${c.id}`,
      group: lang === "pt" ? "Projetos & Open Source" : "Projects & Open Source",
      title: c.title,
      subtitle: `${c.tag[lang]} · ${c.stack.slice(0, 3).join(", ")}`,
      href: c.liveUrl ?? c.codeUrl,
    }));

    const sys: ActionItem[] = systemsProjects.map((s) => ({
      id: `sys-${s.slug}`,
      group: lang === "pt" ? "Sistemas do Zero" : "Systems From Scratch",
      title: s.name,
      subtitle: `${s.tagline} · ${s.tests} testes`,
      href: systemRepo(s),
    }));

    return [...quick, ...feat, ...cat, ...sys];
  }, [lang, light, onClose, onCopyEmail, onCopyPortfolio, onToggleLang, onToggleTheme]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return items.slice(0, 12);
    return items
      .filter((i) => i.title.toLowerCase().includes(needle) || i.subtitle.toLowerCase().includes(needle) || i.group.toLowerCase().includes(needle))
      .slice(0, 14);
  }, [items, q]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="glass-strong rise w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="size-4 text-gold" />
          <input
            ref={inputRef}
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={
              lang === "pt"
                ? "Buscar projeto, tecnologia (FastAPI, DuckDB, Go, Rust) ou ação..."
                : "Search project, stack (FastAPI, DuckDB, Go, Rust) or action..."
            }
            className="w-full bg-transparent text-sm text-ink placeholder:text-mute focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1 text-mute hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-mute">
              {lang === "pt" ? "Nenhum resultado encontrado." : "No matching results."}
            </div>
          ) : (
            filtered.map((item) => {
              const inner = (
                <div className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-gold/12">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-ink">{item.title}</span>
                      <span className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-mute">
                        {item.group}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-xs text-mute">{item.subtitle}</div>
                  </div>
                  {item.href ? (
                    <ArrowUpRight className="size-4 shrink-0 text-gold" />
                  ) : item.id === "act-lang" ? (
                    <Globe className="size-4 shrink-0 text-gold" />
                  ) : item.id === "act-theme" ? (
                    light ? <Moon className="size-4 shrink-0 text-gold" /> : <Sun className="size-4 shrink-0 text-gold" />
                  ) : item.id === "act-cv" ? (
                    <FileText className="size-4 shrink-0 text-gold" />
                  ) : (
                    <Copy className="size-4 shrink-0 text-gold" />
                  )}
                </div>
              );

              if (item.href) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="block"
                  >
                    {inner}
                  </a>
                );
              }
              return (
                <button key={item.id} type="button" onClick={item.onRun} className="block w-full">
                  {inner}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10.5px] text-mute">
          <span>ESC {lang === "pt" ? "para fechar" : "to close"}</span>
          <span>Tássio Sales · 31 projetos</span>
        </div>
      </div>
    </div>
  );
}
