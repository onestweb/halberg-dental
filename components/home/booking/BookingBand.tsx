"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   The staircase close. Bands of forest, deep forest and brass slide in
   from alternating sides as you scroll, stacking into a set of steps
   that lead down to the invitation, which sits centred on the bottom
   step with the viewfinder buttons.
   Client reference: kopp footers "Staircase footer" (steps slide in
   from both sides as you scroll).
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

const STEPS = ["#e8e5da", "#b39250", "#2c6650", "#23533f"];

export default function BookingBand({ title = "We'll see you in Suite G22.", text = "Call Melanie at the front desk, send a WhatsApp, or request a time on the Appointments page." }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-step]").forEach((s, i) => {
      gsap.fromTo(s, { xPercent: i % 2 ? 100 : -100 }, { xPercent: 0, ease: "power2.out", scrollTrigger: { trigger: root, start: `top ${85 - i * 8}%`, end: `top ${45 - i * 8}%`, scrub: 0.6 } });
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-last]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="overflow-hidden">
      {STEPS.slice(0, 3).map((c, i) => (
        <div key={c} data-step aria-hidden="true" className="h-[clamp(2.5rem,5vw,4.5rem)]" style={{ background: c, width: `${100 - (2 - i) * 14}%`, marginLeft: i % 2 ? "auto" : undefined }} />
      ))}
      <div data-step data-last className="bg-brand py-[clamp(4rem,9vw,7rem)] text-center text-[#fafaf7]">
        <div className="wrap">
          <h2 id="book-now-h" data-up className="mx-auto max-w-[16ch] text-[clamp(2.6rem,6vw,5.6rem)] font-normal leading-[1.02] tracking-[-0.025em]">
            {title}
          </h2>
          <p data-up className="mx-auto mt-5 max-w-md text-[18px] text-[#fafaf7]/85">
            {text}
          </p>
          <div data-up className="mt-10 flex flex-wrap justify-center gap-5">
            <Button href={`tel:${SITE.phone.tel}`} variant="light" size="lg">
              Call {SITE.phone.display}
            </Button>
            <Button href={whatsappHref("Hi Halberg Dental, I'd like to book an appointment.")} external variant="sage" size="lg">
              WhatsApp us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
