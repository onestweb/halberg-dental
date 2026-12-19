"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   A thumbnail strip. The visit is shown full width, one step at a
   time: a large photo of that moment with its step written over the
   lower left, and a small strip of four thumbnails in the bottom
   right to move between steps. Steps change with a soft blur as you
   scroll past or choose a thumbnail. On phones the strip sits under
   the photo and works the same way.
   Client reference: kopp portfolio "Thumbnail strip" (a fullscreen
   showcase with a small navigation at the bottom right and a subtle
   blur transition).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { ScrollTrigger, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit";
const PHOTOS = ["/photos/patient-chair-view.jpg", "/photos/hygienist-explaining.jpg", "/photos/two-dentists-scan.jpg", "/photos/dentist-patient-light.jpg"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);

  useGsap(ref, (root) => {
    ScrollTrigger.create({ trigger: root, start: "top 60%", end: "bottom 40%", onUpdate: (s) => setActive(Math.min(VISIT_STEPS.length - 1, Math.floor(s.progress * VISIT_STEPS.length))) });
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 id="visit-h" className="text-[clamp(2.4rem,4.8vw,4.4rem)] font-normal tracking-[-0.025em]">
          {TITLE}
        </h2>
        <Button href="/contact">Book your first visit</Button>
      </div>

      <div className="relative mt-10 h-[min(84svh,46rem)] min-h-[32rem] overflow-hidden bg-brand text-[#fafaf7]">
        {PHOTOS.map((p, i) => (
          <div key={p} aria-hidden="true" className={`absolute inset-0 transition-[opacity,filter,transform] duration-1000 ease-site ${i === active ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-md"}`}>
            <Image src={p} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[rgba(26,61,47,.5)]" />
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 grid gap-8 p-[var(--gutter)] pb-8 lg:grid-cols-[1fr_auto] lg:items-end lg:pb-12">
          <div className="grid">
            {VISIT_STEPS.map((s, i) => (
              <div key={s.title} className={`col-start-1 row-start-1 max-w-xl transition-[opacity,filter] duration-700 ${i === active ? "opacity-100 blur-0" : "pointer-events-none opacity-0 blur-sm"}`} aria-hidden={i !== active}>
                <h3 className="text-[clamp(2.2rem,4.4vw,4rem)] font-normal italic leading-[1] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-4 text-[18px] leading-[1.55] text-[#fafaf7]/90">{s.text}</p>
              </div>
            ))}
          </div>
          <ul className="flex gap-2" aria-label="Steps of the first visit">
            {VISIT_STEPS.map((s, i) => (
              <li key={s.title}>
                <button type="button" onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined} aria-label={s.title} className={`relative block h-16 w-12 overflow-hidden outline-offset-2 transition-[opacity,transform] duration-500 sm:h-20 sm:w-16 ${i === active ? "-translate-y-1 opacity-100 ring-2 ring-accent" : "opacity-55 hover:opacity-90"}`}>
                  <Image src={PHOTOS[i]} alt="" fill sizes="64px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
