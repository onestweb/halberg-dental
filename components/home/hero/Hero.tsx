"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   <Hero />  id="hero"

   The nameplate. On the forest ground the brass ring draws itself and
   the H-tooth appears inside it; then the ring opens into a circle of
   film that grows from the middle until it fills the screen, the way
   a door opens off a hospital corridor. Over the film, everything is
   centred like a brass plaque: the small ring mark, the headline in
   the bookish serif, the suite and building, and the viewfinder
   button. On scroll the film shrinks back towards a circle.
   Client references: kopp heroes "United Carriers circular reveal"
   and "Telha Clarke logo reveal"; the v6 concept film for Halberg.

   Under reduced motion: the poster fills the screen, nothing moves.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { Mark, TOOTH } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["Steady hands,", "at Mediclinic."];
const PLATE = "Suite G22 · Ground floor · Meulen Street";
const VIDEO = { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", label: "A dentist caring for an older patient" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const ring = root.querySelector<SVGCircleElement>("[data-ring]")!;
    const tooth = gsap.utils.toArray<SVGPathElement>("[data-tooth]", root);
    [ring, ...tooth].forEach((p) => gsap.set(p, { strokeDasharray: p.getTotalLength(), strokeDashoffset: p.getTotalLength() }));
    gsap.set(root.querySelector("[data-film]"), { clipPath: "circle(0% at 50% 50%)" });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(ring, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" })
      .to(tooth, { strokeDashoffset: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" }, "-=0.4")
      .to(root.querySelector("[data-intro]"), { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, "+=0.15")
      .to(root.querySelector("[data-film]"), { clipPath: "circle(75% at 50% 50%)", duration: 1.5, ease: "expo.inOut" }, "-=0.45")
      .fromTo(root.querySelector("[data-film] video"), { scale: 1.3 }, { scale: 1, duration: 2 }, "<")
      .from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.1, stagger: 0.12 }, "-=1.2")
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 16, stagger: 0.08, duration: 0.9 }, "-=0.9");
    gsap.fromTo(root.querySelector("[data-film]"), { clipPath: "circle(75% at 50% 50%)" }, { clipPath: "circle(38% at 50% 50%)", ease: "none", immediateRender: false, scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative h-svh min-h-[40rem] overflow-hidden bg-brand text-[#fafaf7]">
      <div data-film className="absolute inset-0">
        <video className="absolute inset-0 size-full object-cover motion-reduce:hidden" src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline autoPlay preload="metadata" aria-label={VIDEO.label} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={VIDEO.poster} alt={VIDEO.label} className="absolute inset-0 hidden size-full object-cover motion-reduce:block" />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(26,61,47,.62)]" />

        <div className="absolute inset-0 grid place-items-center px-[var(--gutter)] text-center">
          <div>
            <span data-up className="block">
              <Mark className="mx-auto h-16 w-auto" line="#fafaf7" diag="var(--accent)" />
            </span>
            <h1 id="hero-heading" className="mt-7 text-[clamp(2.6rem,6.4vw,6.2rem)] font-normal leading-[1.02] tracking-[-0.025em]">
              {LINES.map((l, i) => (
                <span key={l} className="block overflow-hidden pb-[0.06em]">
                  <span data-line className={`block ${i === 1 ? "italic text-[var(--on-dark)]" : ""}`}>
                    {l}
                  </span>
                </span>
              ))}
            </h1>
            <p data-up className="mt-6 text-[15px] font-medium tracking-[0.04em] text-[#fafaf7]/85">
              {PLATE}
            </p>
            <div data-up className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <Button href="/#book" variant="light" size="lg">
                Book an Appointment
              </Button>
              <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="py-2 text-[17px] font-medium underline decoration-accent decoration-2 underline-offset-[6px]">
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* The ring and the H-tooth drawing, before the film opens */}
      <div data-intro aria-hidden="true" className="absolute inset-0 grid place-items-center motion-reduce:hidden">
        <svg viewBox="0 0 120 120" className="h-[clamp(9rem,22vw,14rem)] w-auto">
          <circle data-ring cx="60" cy="60" r="56" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
          <g transform="translate(10 8) scale(.84)">
            <path data-tooth d={TOOTH} fill="none" stroke="#fafaf7" strokeWidth="3.5" strokeLinejoin="round" />
            <path data-tooth d="M38 60 H82" fill="none" stroke="#fafaf7" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </section>
  );
}
