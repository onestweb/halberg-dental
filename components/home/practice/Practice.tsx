"use client";

/* ==================================================================
   02 THE PRACTICE (and how to find us inside the hospital)
   ------------------------------------------------------------------
   <Practice />  id="practice"

   Finding Suite G22, drawn. On the left a short introduction in the
   bookish serif; on the right a simple plan of the walk from the
   Meulen Street entrance to the practice, in forest and brass, whose
   route draws itself as you scroll while each step of the directions
   lights up in turn. A dentist inside a hospital is easy to miss, so
   the page shows the way rather than describing a lobby.
   Client reference: kopp "Scroll animations"; the brief's "one live
   thing", made from this practice's real situation (Suite G22).

   TO CONFIRM: the walking directions inside Mediclinic Welkom. The
   plan is a schematic, not a floor plan.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "A dental practice inside the hospital";
const BODY = [
  "Halberg Dental is a general practice in Suite G22 on the ground floor of Mediclinic Welkom. Patients have come to us for years; one review mentions nearly twenty years in the same chair.", // CONFIRM
  "Melanie at the front desk will book you in, check your medical aid and point you the right way. Parking is at the hospital.", // CONFIRM
];
const STEPS = [
  { title: "Meulen Street entrance", text: "Park at Mediclinic Welkom and walk in at the main entrance." },
  { title: "Ground floor", text: "Stay on the ground floor and follow the signs for the G suites." },
  { title: "Down the corridor", text: "The consulting suites run along the corridor, in number order." },
  { title: "Suite G22", text: "Halberg Dental. Melanie will be at the front desk." },
];
// The route on a 400 x 300 plan
const ROUTE = "M30 270 L30 200 L130 200 L130 120 L300 120 L300 60 L350 60";
const PINS = [
  { x: 30, y: 270 },
  { x: 130, y: 200 },
  { x: 300, y: 120 },
  { x: 350, y: 60 },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(0);

  useGsap(ref, (root) => {
    const route = root.querySelector<SVGPathElement>("[data-route]")!;
    const len = route.getTotalLength();
    gsap.set(route, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(route, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.querySelector("[data-plan]"), start: "top 75%", end: "bottom 45%", scrub: 0.6, onUpdate: (s) => setStep(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length))) } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    ScrollTrigger.refresh();
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="py-[clamp(6rem,12vw,10rem)]">
      <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 id="practice-h" data-up className="text-[clamp(2.4rem,4.8vw,4.4rem)] font-normal leading-[1.03] tracking-[-0.025em]">
            {TITLE}
          </h2>
          {BODY.map((b) => (
            <p data-up key={b.slice(0, 16)} className="mt-6 text-[18px] leading-[1.65]">
              {b}
            </p>
          ))}
          <div data-up className="mt-10">
            <Button href="/treatments">Our treatments</Button>
          </div>
        </div>

        <div data-plan>
          <svg viewBox="0 0 400 300" className="w-full bg-brand" role="img" aria-label="A simple plan of the walk from the hospital entrance to Suite G22">
            <g fill="#1f4a39">
              <rect x="60" y="20" width="110" height="80" />
              <rect x="190" y="20" width="90" height="80" />
              <rect x="160" y="140" width="210" height="70" />
              <rect x="60" y="225" width="300" height="55" />
            </g>
            <path d={ROUTE} fill="none" stroke="rgba(250,250,247,.18)" strokeWidth="3" strokeDasharray="2 6" />
            <path data-route d={ROUTE} fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinejoin="round" />
            {PINS.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={i === step ? 8 : 5} fill={i <= step ? "var(--accent)" : "#fafaf7"} className="transition-all duration-500" />
            ))}
            <text x="358" y="52" fill="#fafaf7" fontSize="13" fontFamily="var(--font-body-face)" textAnchor="end">
              G22
            </text>
          </svg>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className={`transition-opacity duration-500 ${i <= step ? "opacity-100" : "opacity-40"}`}>
                <p className={`text-[18px] font-semibold ${i === step ? "text-brand" : ""}`}>{s.title}</p>
                <p className="mt-1 text-[16px] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
