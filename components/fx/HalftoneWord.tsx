"use client";

/* ==================================================================
   HALFTONE WORD (after Framer "Dotmark")
   ------------------------------------------------------------------
   <HalftoneWord text="Halberg" color="#23533f" />

   A word printed in dots, like a newspaper halftone. The word is
   drawn once off-screen in the heading font, then rebuilt as a grid
   of round dots whose size follows how much ink each cell holds.
   Near the pointer the dots swell and lean away; touch makes a ripple.
   Reduced motion: the dotted word stands still. Decorative only.
   ================================================================== */

import { useEffect, useRef } from "react";

export default function HalftoneWord({ text, color = "#18231e", cell = 9, className = "" }: { text: string; color?: string; cell?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots: { x: number; y: number; r: number }[] = [];
    let w = 0, h = 0, raf = 0, seen = true;
    const p = { x: -999, y: -999, t: 0 };

    const build = () => {
      w = cv.clientWidth; const step = Math.max(6, Math.round(w / 140)) * (cell / 9);
      const off = document.createElement("canvas");
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-heading-face") || "serif";
      const o = off.getContext("2d")!;
      o.font = `400 100px ${fam}`;
      const tw = o.measureText(text).width;
      const size = (w / tw) * 100 * 0.98;
      h = Math.ceil(size * 0.92);
      off.width = w; off.height = h;
      o.font = `400 ${size}px ${fam}`; o.textBaseline = "alphabetic"; o.fillStyle = "#000";
      o.fillText(text, (w - o.measureText(text).width) / 2, h * 0.8);
      const data = o.getImageData(0, 0, w, h).data;
      dots = [];
      for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
        let a = 0, n = 0;
        for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) {
          const px = Math.min(w - 1, Math.max(0, Math.round(x + (xx * step) / 3))), py = Math.min(h - 1, Math.max(0, Math.round(y + (yy * step) / 3)));
          a += data[(py * w + px) * 4 + 3]; n++;
        }
        const v = a / n / 255;
        if (v > 0.04) dots.push({ x, y, r: (step / 2) * Math.sqrt(v) });
      }
      cv.width = w * dpr; cv.height = h * dpr; cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = color;
      for (const d of dots) {
        const dx = d.x - p.x, dy = d.y - p.y, dist = Math.hypot(dx, dy);
        const f = Math.max(0, 1 - dist / 160);
        const ring = p.t > 0 ? Math.max(0, 1 - Math.abs(dist - p.t) / 50) : 0;
        const k = Math.max(f, ring);
        ctx.beginPath();
        ctx.arc(d.x + (dist ? (dx / dist) * k * 6 : 0), d.y + (dist ? (dy / dist) * k * 6 : 0), d.r * (1 + k * 0.7) * (k > 0 ? 1 : 0.86), 0, 7);
        ctx.fill();
      }
      if (p.t > 0) { p.t += 12; if (p.t > w) p.t = 0; }
    };
    const loop = () => { if (seen) draw(); raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      p.x = e.clientX - r.left; p.y = e.clientY - r.top;
      if (e.type === "pointerdown") p.t = 1;
    };
    const leave = () => { p.x = -999; p.y = -999; };

    const start = () => {
      build(); draw();
      if (still) return;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    };
    document.fonts.ready.then(start);
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting)); io.observe(cv);
    const host = cv.parentElement ?? cv;
    host.addEventListener("pointermove", move); host.addEventListener("pointerdown", move); host.addEventListener("pointerleave", leave);
    const rs = () => { build(); draw(); };
    window.addEventListener("resize", rs);
    return () => { cancelAnimationFrame(raf); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", move); host.removeEventListener("pointerleave", leave); window.removeEventListener("resize", rs); };
  }, [text, color, cell]);

  return <canvas ref={ref} aria-hidden className={`block w-full ${className}`} />;
}
