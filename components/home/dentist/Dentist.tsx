"use client";

/* ==================================================================
   05 THE DENTIST AND THE FRONT DESK
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   Two nameplates, side by side, like the brass plates beside a
   consulting-room door: the dentist on the left, reception
   on the right, each name set large in the serif under a small
   brass ring. As you scroll, the brass rings draw themselves and the
   names rise into place. A wide photo of the treatment room runs
   underneath. No cards: the plates sit straight on the bone ground.
   Client reference: Lazman Studio "Team: The Diptych".

   TO CONFIRM: Dr Halberg's full name, qualifications and HPCSA
   registration, and whether the team wants to be named. No portraits
   until the practice supplies real ones.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Who you'll see";
const PEOPLE = [
  { name: SITE.dentist.name, role: SITE.dentist.title, text: "Dr Halberg sees patients in Suite G22. The visit starts with what brought you in, and then the examination." },
  { name: "Reception", role: "Front desk", text: "Your first contact for appointments, changes, questions about costs and medical aid, and directions to the suite." },
];
const ROOM = { src: "/photos/window.jpg", alt: "A dental treatment room with daylight from the window", pos: "45% 50%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<SVGCircleElement>("[data-ring]").forEach((c) => {
      const l = c.getTotalLength();
      gsap.fromTo(c, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", scrollTrigger: { trigger: c, start: "top 85%", once: true } });
    });
    gsap.from(root.querySelectorAll("[data-name]"), { yPercent: 105, duration: 1.2, stagger: 0.15, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.fromTo(root.querySelector("[data-room] img"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.querySelector("[data-room]"), start: "top bottom", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="py-section">
      <div className="wrap">
        <h2 id="dentist-h" className="text-center text-[16px] font-semibold tracking-[0.04em] text-[#8a6d33]">
          {TITLE}
        </h2>
        <ul className="mt-12 grid gap-14 text-center md:grid-cols-2">
          {PEOPLE.map((p) => (
            <li key={p.name}>
              <svg viewBox="0 0 40 40" className="mx-auto size-12" aria-hidden="true">
                <circle data-ring cx="20" cy="20" r="18" fill="none" stroke="var(--accent)" strokeWidth="2" />
              </svg>
              <h3 className="mt-5 overflow-hidden text-[clamp(2.6rem,5.4vw,4.8rem)] font-normal leading-[1] tracking-[-0.025em] text-brand">
                <span data-name className="block pb-[0.06em]">
                  {p.name}
                </span>
              </h3>
              <p className="mt-3 text-[15px] font-medium tracking-[0.03em] text-muted">{p.role}</p>
              <p className="mx-auto mt-4 max-w-sm text-[18px] leading-[1.6]">{p.text}</p>
            </li>
          ))}
        </ul>
        <div data-room className="relative mt-16 aspect-[21/9] overflow-hidden">
          <Image src={ROOM.src} alt={ROOM.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: ROOM.pos }} />
        </div>
      </div>
    </section>
  );
}
