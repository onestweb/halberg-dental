"use client";

/* ==================================================================
   FOLLOW THE SIGNS (g22 page)
   ------------------------------------------------------------------
   <Signposts />  id="signs"

   The walk to Suite G22 as the hospital's own wayfinding signs: one
   large forest sign per step, white lettering and a brass arrow that
   points the way you turn. Each sign swings in on its hinge as it
   reaches the screen, and its arrow slides in the direction of travel.
   A brass progress strip on the left (desktop) shows how far along the
   walk you are. Different routes in (from parking, from the wards)
   sit under the signs.

   TO CONFIRM: the walking directions inside Mediclinic Welkom.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ARROW = { up: 0, right: 90, down: 180, left: -90 } as const;
const SIGNS: { place: string; do: string; dir: keyof typeof ARROW; note: string }[] = [
  { place: "Mediclinic Welkom", do: "Park at the hospital", dir: "up", note: "Use the hospital parking off Meulen Street." },
  { place: "Main entrance", do: "Walk in at reception", dir: "up", note: "The main doors, facing Meulen Street." },
  { place: "Ground floor", do: "Stay on this floor", dir: "right", note: "No lifts or stairs. Follow the signs for the G suites." },
  { place: "Consulting suites", do: "Count up to G22", dir: "right", note: "The suites run along the corridor in number order." },
  { place: "Suite G22", do: "Halberg Dental", dir: "down", note: "Knock and come in. Melanie is at the front desk." },
];
const ROUTES = [
  { from: "Already in the hospital?", how: "Come down to the ground floor and ask any reception desk for the G suites." },
  { from: "Being dropped off?", how: "Ask to be dropped at the main entrance on Meulen Street, then follow the signs." },
  { from: "Need a hand getting there?", how: "Call the practice when you arrive and Melanie will talk you in." },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Signposts() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-sign]").forEach((s) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: "top 82%", once: true } });
      tl.from(s, { rotateX: -70, transformOrigin: "50% 0%", autoAlpha: 0, duration: 1.1, ease: "back.out(1.4)" }).from(s.querySelector("[data-arrow]"), { x: -30, autoAlpha: 0, duration: 0.7, ease: "power3.out" }, "-=0.5");
    });
    gsap.fromTo(root.querySelector("[data-progress]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.querySelector("[data-list]"), start: "top 60%", end: "bottom 60%", scrub: true } });
  });

  return (
    <section ref={ref} id="signs" aria-labelledby="signs-h" className="py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap">
        <h2 id="signs-h" className="max-w-2xl text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          Follow the signs to the door
        </h2>
        <p className="mt-5 max-w-lg text-[18px] text-muted">Five signs from the car park to the chair. About three minutes on foot.</p>

        <div className="relative mt-14 lg:pl-16">
          <span aria-hidden="true" className="absolute bottom-0 left-4 top-0 hidden w-1.5 bg-surface lg:block" />
          <span data-progress aria-hidden="true" className="absolute bottom-0 left-4 top-0 hidden w-1.5 origin-top bg-accent lg:block" />
          <ol data-list className="grid gap-5 [perspective:1400px]">
            {SIGNS.map((s, i) => {
              const last = i === SIGNS.length - 1;
              return (
                <li key={s.place} data-sign className={`grid grid-cols-[1fr_auto] items-center gap-6 rounded-[3px] px-7 py-7 sm:px-10 sm:py-9 ${last ? "bg-accent text-header-background" : "bg-header-background text-white"}`}>
                  <div>
                    <p className={`text-[16px] font-semibold ${last ? "" : "text-[var(--on-dark)]"}`}>{s.place}</p>
                    <h3 className="mt-1 text-[clamp(1.7rem,3.6vw,3rem)] font-medium leading-[1.05] tracking-[-0.01em]">{s.do}</h3>
                    <p className={`mt-3 max-w-lg text-[17px] ${last ? "" : "text-white/80"}`}>{s.note}</p>
                  </div>
                  <span data-arrow aria-hidden="true" className={`grid size-16 place-items-center rounded-full sm:size-24 ${last ? "bg-header-background text-accent" : "bg-accent text-header-background"}`}>
                    <svg viewBox="0 0 24 24" className="size-8 sm:size-11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${ARROW[s.dir]}deg)` }}>
                      <path d="M12 20V4M5 11l7-7 7 7" />
                    </svg>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-[clamp(4rem,8vw,6rem)] grid gap-4 md:grid-cols-3">
          {ROUTES.map((r) => (
            <div key={r.from} className="bg-surface p-7">
              <h3 className="text-[22px] font-medium">{r.from}</h3>
              <p className="mt-3 text-[17px]">{r.how}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
