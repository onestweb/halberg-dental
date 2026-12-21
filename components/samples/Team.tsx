"use client";

/* ==================================================================
   THE TEAM (About Us)
   ------------------------------------------------------------------
   <Team />  id="team"

   Three square portraits, each with its name plate in brass hung over
   the corner. The portraits uncover from the bottom as they arrive and
   the plates slide in after them. Stand-in photos and names
   (lib/samples.ts).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TEAM } from "@/lib/samples";

export default function Team() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-person]").forEach((p) => {
      const st = { trigger: p, start: "top 90%", end: "top 35%", scrub: 0.5 };
      gsap.fromTo(p.querySelector("[data-pic]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: st });
      gsap.fromTo(p.querySelector("img"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { ...st } });
      gsap.fromTo(p.querySelector("[data-plate]"), { xPercent: -30, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: p, start: "top 55%", end: "top 25%", scrub: 0.5 } });
    });
  });

  return (
    <section ref={ref} id="team" aria-labelledby="team-h" className="bg-surface py-section">
      <div className="wrap">
        <h2 id="team-h" className="max-w-[14ch] text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1.02] tracking-[-0.025em] text-brand">
          The people in the suite
        </h2>
        <ul className="mt-14 grid gap-14 md:grid-cols-3 md:gap-6">
          {TEAM.map((p, i) => (
            <li key={p.name} data-person className={["", "md:mt-20", "md:mt-40"][i]}>
              <div className="relative">
                <div data-pic className="relative aspect-[4/5] overflow-hidden bg-brand-light">
                  <Image src={p.photo} alt={`Stand-in portrait: ${p.role.toLowerCase()}`} fill sizes="(min-width:768px) 32vw, 92vw" className="object-cover" style={{ objectPosition: p.pos }} />
                </div>
                <div data-plate className="absolute -bottom-6 left-0 bg-accent px-5 py-3 text-[#18231e]">
                  <h3 className="text-[clamp(1.3rem,1.7vw,1.6rem)] font-medium leading-tight">{p.name}</h3>
                  <p className="text-[15px]">{p.role}</p>
                </div>
              </div>
              <p className="mt-11 max-w-xs text-[17px] leading-[1.55]">{p.text}</p>
              <p className="mt-2 text-[14px] text-muted">{p.photo.includes("/dentist") ? "Sample photo" : "Sample profile"}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
