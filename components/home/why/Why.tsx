"use client";

/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   Picture in picture. On every screen size the section pins: a photo fills
   the whole screen behind, softly darkened, and a smaller photo sits
   in the centre like a framed print, with the reason set under it.
   As you scroll, both pictures change together with a clipping wipe
   (the background from the bottom, the print from the top), so each
   reason gets the whole stage. This runs on phones and tablets too;
   only under reduced motion are the reasons full-width photos with
   their words, one under the other.
   Client reference: kopp portfolio "Picture in picture" (both the
   background and the smaller image transition with a clipping effect).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "What to expect at Halberg";
const REASONS = [
  { title: "Clear about each step", text: "You hear what the dentist found, what the options are and what happens next. Ask anything, at any point.", bg: "/photos/xray-pair.jpg", print: "/photos/clip-1.jpg" },
  { title: "Easy to find", text: "The practice is located at Mediclinic Welkom, on the ground floor, with parking at the hospital.", bg: "/photos/window.jpg", print: "/photos/xray-screen.jpg" },
  { title: "Time to decide", text: "Ask what each option involves and costs. Treatment starts when you are ready to go ahead.", bg: "/photos/precise.jpg", print: "/photos/gloves.jpg" },
];
// Every size (phones, tablets, desktops); reduced motion never reaches here (useGsap)
const ALL = "(min-width: 1px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  // Full screen from the first paint, so the page doesn't change height (and jump) when the pin starts.
  const [pinned, setPinned] = useState(true);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = requestAnimationFrame(() => setPinned(false)); // reduced motion: the plain list
    return () => cancelAnimationFrame(f);
  }, []);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(ALL, () => {
      setPinned(true);
      let st: ScrollTrigger | undefined;
      const raf = requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          st = ScrollTrigger.create({ trigger: root.querySelector("[data-stage]"), start: "top top", end: () => `+=${innerHeight * REASONS.length}`, pin: true, onUpdate: (s) => setActive(Math.min(REASONS.length - 1, Math.floor(s.progress * REASONS.length))) });
          ScrollTrigger.refresh();
        }),
      );
      return () => {
        cancelAnimationFrame(raf);
        st?.kill();
        setPinned(false);
        setActive(0);
      };
    });
    return () => mm.revert();
  });

  if (!pinned)
    return (
      <section ref={ref} id="why" aria-labelledby="why-h" className="bg-brand py-section text-[#fafaf7]">
        <div data-stage className="wrap">
          <h2 id="why-h" className="text-[clamp(2.2rem,7vw,3.4rem)] font-normal tracking-[-0.02em]">
            {TITLE}
          </h2>
          <ul className="mt-10 grid gap-12">
            {REASONS.map((r) => (
              <li key={r.title}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={r.print} alt="" fill sizes="100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 text-[clamp(1.8rem,6vw,2.4rem)] font-normal italic">{r.title}</h3>
                <p className="mt-2 text-[17px] text-[#fafaf7]/80">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="bg-brand text-[#fafaf7]">
      <div data-stage className="relative h-svh overflow-hidden">
        {REASONS.map((r, i) => (
          <div key={r.bg} aria-hidden="true" className="absolute inset-0 transition-[clip-path] duration-[1200ms] ease-[cubic-bezier(.76,0,.24,1)]" style={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", zIndex: i }}>
            <Image src={r.bg} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[rgba(26,61,47,.74)]" />
          </div>
        ))}
        <h2 id="why-h" className="absolute left-[var(--gutter)] top-24 z-20 text-[16px] sm:top-28 font-semibold tracking-[0.04em] text-accent">
          {TITLE}
        </h2>
        <div className="absolute inset-0 z-20 grid place-items-center text-center">
          <div>
            <div className="relative mx-auto aspect-[4/5] w-[min(58vw,34svh,20rem)] sm:w-[min(40vw,36svh,20rem)] lg:w-[min(26vw,20rem)] overflow-hidden">
              {REASONS.map((r, i) => (
                <div key={r.print} className="absolute inset-0 transition-[clip-path] duration-[1200ms] ease-[cubic-bezier(.76,0,.24,1)]" style={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)", zIndex: i }}>
                  <Image src={r.print} alt="" fill sizes="20rem" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="mt-6 grid px-[var(--gutter)] sm:mt-8">
              {REASONS.map((r, i) => (
                <div key={r.title} className={`col-start-1 row-start-1 transition-[opacity,filter,transform] duration-700 ease-site ${i === active ? "opacity-100 blur-0" : "pointer-events-none translate-y-3 opacity-0 blur-sm"}`} aria-hidden={i !== active}>
                  <h3 className="text-[clamp(2rem,4.4vw,4rem)] font-normal italic leading-[1] tracking-[-0.02em]">{r.title}</h3>
                  <p className="mx-auto mt-3 max-w-md text-[17px] text-[#fafaf7]/85 sm:mt-4 sm:text-[18px]">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
