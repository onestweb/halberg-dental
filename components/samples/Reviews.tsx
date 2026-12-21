"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   A ruled ledger. The heading stays in view while the entries pass,
   and each entry darkens as it reaches the middle of the screen. The
   brass rule beside it draws itself with the scroll. Entries are
   samples (lib/samples.ts).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-entry]").forEach((e) => {
      const st = { trigger: e, start: "top 85%", end: "top 40%", scrub: true };
      gsap.fromTo(e.querySelector("blockquote"), { opacity: 0.18 }, { opacity: 1, ease: "none", scrollTrigger: st });
      gsap.fromTo(e.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...st } });
    });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="py-section">
      <div className="wrap grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <h2 id="reviews-h" className="text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1.02] tracking-[-0.025em] text-brand lg:sticky lg:top-32 lg:self-start">
          What patients say
        </h2>
        <ul>
          {REVIEWS.map((r) => (
            <li key={r.name} data-entry className="relative pb-14 pt-8 last:pb-0">
              <span data-rule aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent" />
              <blockquote className="text-balance text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.3] tracking-[-0.015em]">{r.text}</blockquote>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-4 text-[16px]">
                <span className="font-semibold">{r.name}</span>
                <span className="text-muted">{r.about}</span>
                <span className="text-[14px] text-[#8a6d33]">Sample review</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
