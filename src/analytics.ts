/**
 * Privacy-first, cookieless analytics loader.
 * - Respects Do Not Track (DNT) and Global Privacy Control (GPC).
 * - Never sets cookies or collects PII.
 * - No-op unless `goatCounterCode` is explicitly configured in portfolio.json.
 */
export function initPrivacyAnalytics(goatCounterCode?: string): void {
  if (typeof window === "undefined" || !goatCounterCode) return;

  const nav = window.navigator as Navigator & { globalPrivacyControl?: boolean };
  const win = window as Window & { doNotTrack?: string };
  if (nav.doNotTrack === "1" || win.doNotTrack === "1" || nav.globalPrivacyControl === true) {
    return;
  }

  if (document.querySelector("script[data-goatcounter]")) return;

  const script = document.createElement("script");
  script.async = true;
  script.dataset.goatcounter = `https://${goatCounterCode}.goatcounter.com/count`;
  script.src = "https://gc.zgo.at/count.js";
  document.head.appendChild(script);
}
