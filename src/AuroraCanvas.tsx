import { useEffect, useRef } from "react";

/**
 * Subtle interactive ambient aurora canvas inspired by dark editorial studios.
 * Uses deep obsidian masking so foreground typography always stays razor-sharp.
 */
export function AuroraCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let mx = 0.65;
    let my = 0.32;
    let tx = mx;
    let ty = my;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX / Math.max(w, 1);
      ty = e.clientY / Math.max(h, 1);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const draw = (time: number) => {
      const t = time * 0.00028;
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;

      ctx.clearRect(0, 0, w, h);

      // Subtle warm gold + deep indigo + emerald thermal ribbons
      const blobs = [
        {
          x: w * (0.18 + Math.sin(t * 1.1) * 0.08 + (mx - 0.5) * 0.1),
          y: h * (0.22 + Math.cos(t * 0.9) * 0.08 + (my - 0.5) * 0.08),
          r: Math.max(w, h) * 0.44,
          color: "rgba(201, 164, 92, 0.13)",
        },
        {
          x: w * (0.82 + Math.cos(t * 0.8) * 0.09 - (mx - 0.5) * 0.12),
          y: h * (0.28 + Math.sin(t * 1.2) * 0.1 + (my - 0.5) * 0.09),
          r: Math.max(w, h) * 0.46,
          color: "rgba(74, 34, 152, 0.15)",
        },
        {
          x: w * (0.55 + Math.sin(t * 0.7) * 0.12 + (mx - 0.5) * 0.16),
          y: h * (0.78 + Math.cos(t * 1.0) * 0.09 - (my - 0.5) * 0.08),
          r: Math.max(w, h) * 0.42,
          color: "rgba(0, 170, 230, 0.09)",
        },
        {
          x: w * (0.76 + (mx - 0.5) * 0.18),
          y: h * (0.64 + (my - 0.5) * 0.14),
          r: Math.max(w, h) * 0.3,
          color: "rgba(255, 120, 0, 0.075)",
        },
      ];

      ctx.globalCompositeOperation = "screen";
      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.color);
        g.addColorStop(0.55, b.color.replace(/[\d.]+\)$/, "0.03)"));
        g.addColorStop(1, "rgba(10, 9, 8, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Soft vignette to keep reading edges grounded
      ctx.globalCompositeOperation = "source-over";
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.15, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
      vig.addColorStop(0, "rgba(10, 9, 8, 0)");
      vig.addColorStop(1, "rgba(10, 9, 8, 0.65)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90"
    />
  );
}
