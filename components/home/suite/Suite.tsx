"use client";

/* ==================================================================
   WHAT A VISIT LOOKS LIKE (About Us page)
   ------------------------------------------------------------------
   <Suite />  id="suite"

   A stack of prints on the desk (after Framer "GalleryStack"). Six
   photographs lie in a loose pile, each turned a little. Tapping the
   top print (or the "Next photo" button, or the arrow keys) lifts it,
   swings it aside and slides it under the pile, bringing the next one
   up; its caption changes beside the pile. Reduced motion: the prints
   swap without the swing.

   Demo photographs (Pexels) until the practice sends its own. CONFIRM.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "What a visit looks like";
const TEXT = "Sample photographs, to give you an idea of a dental visit. Tap the photos to go through the pile.";
const PRINTS = [
  { src: "/photos/window.jpg", alt: "The treatment room with daylight from the window", cap: "A treatment room." },
  { src: "/photos/lamp.jpg", alt: "The dentist adjusting the operating light", cap: "Setting the light for the examination." },
  { src: "/photos/xray-screen.jpg", alt: "An X-ray shown on the screen beside the chair", cap: "Looking at an X-ray together." },
  { src: "/photos/precise.jpg", alt: "The dentist working carefully on a tooth", cap: "Treatment, step by step." },
  { src: "/photos/gloves.jpg", alt: "The dentist putting on fresh gloves", cap: "Gloves on before the examination." },
  { src: "/photos/focus.jpg", alt: "The dentist concentrating during treatment", cap: "A closer look." },
];
const TURNS = [-4, 3, -7, 6, -2, 8];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Suite() {
  const ref = useRef<HTMLElement | null>(null);
  const [order, setOrder] = useState(PRINTS.map((_, i) => i));
  const busy = useRef(false);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-print]"), { y: 120, rotate: 0, autoAlpha: 0, duration: 1.2, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  const next = () => {
    if (busy.current) return;
    const top = ref.current?.querySelector<HTMLElement>(`[data-print="${order[0]}"]`);
    const cycle = () => setOrder((o) => [...o.slice(1), o[0]]);
    if (!top || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { cycle(); return; }
    busy.current = true;
    gsap.timeline({ onComplete: () => { busy.current = false; } })
      .to(top, { xPercent: 75, rotate: 18, y: -30, duration: 0.45, ease: "power2.out" })
      .add(cycle)
      .to(top, { xPercent: 0, y: 0, rotate: TURNS[order[0]], duration: 0.6, ease: "power3.inOut" });
  };

  return (
    <section ref={ref} id="suite" aria-labelledby="suite-h" className="overflow-x-clip py-section">
      <div className="wrap grid items-center gap-14 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 id="suite-h" data-up className="text-[clamp(2.4rem,4.8vw,4.4rem)] font-normal tracking-[-0.025em]">{TITLE}</h2>
          <p data-up className="mt-4 max-w-sm text-[18px] text-muted">{TEXT}</p>
          <p data-up className="f-head mt-10 min-h-[3em] text-[clamp(1.5rem,2.4vw,2rem)] italic leading-snug text-brand" aria-live="polite">{PRINTS[order[0]].cap}</p>
          <button data-up type="button" onClick={next} className="mt-6 min-h-12 rounded-control bg-foreground px-6 text-[16px] font-semibold text-background transition-transform active:scale-95">
            Next photo
          </button>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-[min(100%,26rem)]" onKeyDown={(e) => { if (e.key === "ArrowRight") next(); }}>
          {PRINTS.map((p, i) => {
            const depth = order.indexOf(i);
            return (
              <button
                key={p.src}
                type="button"
                data-print={i}
                onClick={depth === 0 ? next : undefined}
                tabIndex={depth === 0 ? 0 : -1}
                aria-label={depth === 0 ? `${p.alt}. Show the next photo` : undefined}
                aria-hidden={depth !== 0}
                className="absolute inset-0 bg-white p-[4%] pb-[14%]"
                style={{ zIndex: PRINTS.length - depth, transform: `rotate(${TURNS[i]}deg)` }}
              >
                <span className="relative block size-full overflow-hidden">
                  <Image src={p.src} alt="" fill sizes="26rem" className="object-cover" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
