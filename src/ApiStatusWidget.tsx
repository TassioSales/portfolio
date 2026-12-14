import { Activity, ExternalLink, GitBranch, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export type LiveApi = {
  id: string;
  name: string;
  purpose: string;
  healthUrl: string;
  docsUrl: string;
  hubUrl?: string;
  repoUrl: string;
};

type HealthRecord = {
  state: "checking" | "online" | "offline";
  latencyMs?: number;
  checkedAt: number;
};

const CACHE_KEY = "tassio_portfolio_api_health_v1";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function readCache(): Record<string, HealthRecord> | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; records: Record<string, HealthRecord> };
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed.records;
  } catch {
    return null;
  }
}

function writeCache(records: Record<string, HealthRecord>): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), records }));
  } catch {
    /* ignore storage quota errors */
  }
}

async function probeEndpoint(url: string): Promise<HealthRecord> {
  const start = performance.now();
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const res = await fetch(url, { method: "GET", signal: controller.signal });
    window.clearTimeout(timer);
    const latencyMs = Math.round(performance.now() - start);
    return {
      state: res.ok ? "online" : "offline",
      latencyMs,
      checkedAt: Date.now(),
    };
  } catch {
    // Fallback reachability probe if CORS headers are not yet active on a legacy deployment
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 7000);
      await fetch(url, { method: "GET", mode: "no-cors", signal: controller.signal });
      window.clearTimeout(timer);
      const latencyMs = Math.round(performance.now() - start);
      return {
        state: "online",
        latencyMs,
        checkedAt: Date.now(),
      };
    } catch {
      return {
        state: "offline",
        checkedAt: Date.now(),
      };
    }
  }
}

export function ApiStatusWidget({ apis }: { apis: LiveApi[] }) {
  const [statuses, setStatuses] = useState<Record<string, HealthRecord>>({});
  const [refreshing, setRefreshing] = useState(false);

  const runChecks = useCallback(
    async (bypassCache: boolean) => {
      if (!bypassCache) {
        const cached = readCache();
        if (cached) {
          setStatuses(cached);
          return;
        }
      }

      setRefreshing(true);
      const initial: Record<string, HealthRecord> = {};
      for (const api of apis) {
        initial[api.id] = { state: "checking", checkedAt: Date.now() };
      }
      setStatuses(initial);

      const entries = await Promise.all(
        apis.map(async (api) => [api.id, await probeEndpoint(api.healthUrl)] as const)
      );
      const next = Object.fromEntries(entries);
      setStatuses(next);
      writeCache(next);
      setRefreshing(false);
    },
    [apis]
  );

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => void runChecks(false), { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => void runChecks(false), 600);
    return () => window.clearTimeout(timer);
  }, [runChecks]);

  const onlineCount = Object.values(statuses).filter((s) => s.state === "online").length;
  const checkedCount = Object.values(statuses).filter((s) => s.state !== "checking").length;

  return (
    <div className="mt-12 rounded-2xl border border-line bg-surface/95 p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-accent/12 text-accent">
            <Activity className="size-4" aria-hidden="true" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-bold text-ink">
                APIs públicas em produção (monitoramento ao vivo)
              </h3>
              {checkedCount === apis.length && (
                <span className="rounded-full bg-ok/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ok">
                  {onlineCount}/{apis.length} online
                </span>
              )}
            </div>
            <p className="text-xs text-mute">
              Probe público <code className="font-mono">GET /health</code> na Vercel com cache de 5 min e zero chaves no cliente.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void runChecks(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent disabled:opacity-60"
        >
          <RefreshCw className={`size-3.5 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" />
          {refreshing ? "Verificando..." : "Atualizar status"}
        </button>
      </div>

      <div className="mt-5 grid gap-3.5 md:grid-cols-2" aria-live="polite">
        {apis.map((api) => {
          const rec = statuses[api.id] ?? { state: "checking", checkedAt: 0 };
          return (
            <div key={api.id} className="flex flex-col justify-between rounded-lg border border-line bg-surface-2 p-3.5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-ink">{api.name}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      rec.state === "online"
                        ? "bg-ok/15 text-ok"
                        : rec.state === "offline"
                          ? "bg-warn/15 text-warn"
                          : "bg-line/50 text-mute"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        rec.state === "online" ? "bg-ok" : rec.state === "offline" ? "bg-warn" : "bg-mute"
                      }`}
                      aria-hidden="true"
                    />
                    {rec.state === "online"
                      ? `Online${rec.latencyMs ? ` · ${rec.latencyMs}ms` : ""}`
                      : rec.state === "offline"
                        ? "Indisponível"
                        : "Verificando"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-mute">{api.purpose}</p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <a
                  href={api.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent hover:underline"
                >
                  <ExternalLink className="size-3" aria-hidden="true" />
                  Swagger /docs
                </a>
                {api.hubUrl && (
                  <a
                    href={api.hubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ok hover:underline"
                  >
                    <ExternalLink className="size-3" aria-hidden="true" />
                    RapidAPI Hub
                  </a>
                )}
                <a
                  href={api.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-mute hover:text-ink hover:underline"
                >
                  <GitBranch className="size-3" aria-hidden="true" />
                  Código
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
