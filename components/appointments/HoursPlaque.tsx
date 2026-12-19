"use client";

/* ==================================================================
   HOURS PLAQUE + THE HOSPITAL ON THE MAP (appointments page)
   ------------------------------------------------------------------
   <HoursPlaque />  id="find-us"

   The hours as the brass plaque beside a consulting-room door, with
   today's line picked out in forest. Next to it, Mediclinic Welkom on
   the map in a wide frame that slides open from the left, the phone
   number set large, and a link to the step-by-step walk to G22.

   TO CONFIRM: hours (demo values in SITE.hours).
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

export default function HoursPlaque() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  useGsap(ref, (root) => {
    gsap.from(root.querySelector("[data-plaque]"), { y: 40, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    gsap.fromTo(root.querySelector("[data-map]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
  });

  return (
    <section ref={ref} id="find-us" aria-labelledby="hours-h" className="bg-surface py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-plaque className="relative self-start rounded-[3px] bg-accent p-8 text-header-background sm:p-12">
          {["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"].map((p) => (
            <span key={p} aria-hidden="true" className={`absolute ${p} grid size-3 place-items-center rounded-full bg-[#8f7238]`}>
              <span className="h-0.5 w-2 rounded-full bg-[#d6bd84]" />
            </span>
          ))}
          <h2 id="hours-h" className="text-[clamp(1.8rem,3vw,2.5rem)] font-medium">
            Consulting hours
          </h2>
          <dl className="mt-8 grid gap-1">
            {WEEK.map((d, i) => (
              <div key={d.day} className={`grid grid-cols-[1fr_auto] gap-4 px-3 py-2 ${open?.today === i ? "bg-header-background text-accent" : ""}`}>
                <dt className="text-[18px]">{d.day}</dt>
                <dd className="tnum text-[18px] font-semibold">{d.closed ? "Closed" : `${d.open} – ${d.close}`}</dd>
              </div>
            ))}
          </dl>
          {open && <p className="mt-6 text-[16px] font-semibold">{open.line}.</p>}
        </div>
        <div className="grid content-between gap-8">
          <div data-map className="aspect-[16/10] overflow-hidden rounded-[2px] bg-white">
            <iframe title="Map showing Mediclinic Welkom" src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div>
            <p className="text-[17px] text-muted">{SITE.addressLine}</p>
            <a href={`tel:${SITE.phone.tel}`} className="mt-1 block py-1 text-[clamp(2rem,3.6vw,3rem)] font-medium tracking-[-0.01em] text-brand">
              {SITE.phone.display}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={SITE.maps} external>
                Directions to the hospital
              </Button>
              <Button href="/g22" variant="light">
                The walk to G22
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
