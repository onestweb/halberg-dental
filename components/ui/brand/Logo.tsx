/* ==================================================================
   LOGO (Halberg Dental)
   ------------------------------------------------------------------
   <Mark className="size-10" />    the H-tooth inside a brass ring
   <Logo tone="dark" />            [H-tooth]alberg

   From the brand kit: a tooth with a crossbar that makes it an H,
   held in a brass ring like a plaque.
   ================================================================== */

export const TOOTH =
  "M30 28 C30 16 44 12 52 18 C56 21 64 21 68 18 C76 12 90 16 90 28 C90 44 84 54 82 70 C80 86 78 104 70 104 C62 104 64 80 60 80 C56 80 58 104 50 104 C42 104 40 86 38 70 C36 54 30 44 30 28 Z";

export function Mark({ className = "", line = "var(--brand)", diag = "var(--accent)", heavy = false, ring = true }: { className?: string; line?: string; diag?: string; heavy?: boolean; ring?: boolean }) {
  const w = heavy ? 8 : 6;
  return (
    <svg viewBox={ring ? "0 0 120 120" : "22 8 76 100"} className={className} aria-hidden="true">
      {ring && <circle cx="60" cy="60" r="56" fill="none" stroke={diag} strokeWidth={w * 0.7} />}
      <g transform={ring ? "translate(10 8) scale(.84)" : undefined}>
        <path d={TOOTH} fill="none" stroke={line} strokeWidth={w} strokeLinejoin="round" />
        <path d="M38 60 H82" fill="none" stroke={line} strokeWidth={w} strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--brand)" : "#fafaf7";
  return (
    <span className={`f-head inline-flex items-baseline font-medium tracking-[-0.01em] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Halberg Dental</span>
      <Mark ring={false} heavy className="mr-[0.03em] h-[0.78em] w-auto self-center" line={ink} />
      <span aria-hidden="true">alberg</span>
    </span>
  );
}
