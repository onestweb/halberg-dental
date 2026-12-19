"use client";

/* ==================================================================
   NAMEPLATE HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <PlateHero title="..." text="..." photo={...} />

   The practice sits behind a door with a nameplate in a hospital
   corridor, so every inner page opens on one: a brass plate on the
   forest wall with the page's title set in Literata, four screw heads
   in its corners that turn as it settles. Under it, a long letterbox
   photograph opens from the middle like a door. The plate drifts up a
   little as the page scrolls. id="hero" keeps the navbar clear.
   ================================================================== */

import { useRef, type ReactNode } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, useGsap } from "@/components/ui/motion/motion";

type Props = { title: string; text: string; photo: { src: string; alt: string; pos?: string }; children?: ReactNode };

export default function PlateHero({ title, text, photo, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from(root.querySelector("[data-plate]"), { y: -40, autoAlpha: 0, duration: 1.2, ease: "expo.out" })
      .from(root.querySelectorAll("[data-screw]"), { rotate: -180, scale: 0.4, duration: 0.8, ease: "back.out(2)", stagger: 0.07 }, "-=0.6")
      .from(root.querySelectorAll("[data-up]"), { y: 16, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, "-=0.5")
      .fromTo(root.querySelector("[data-door]"), { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power3.inOut" }, "-=0.8");
    gsap.to(root.querySelector("[data-plate]"), { yPercent: -18, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="bg-header-background pt-32 text-[var(--header-foreground)] lg:pt-40">
      <div className="wrap grid justify-items-center text-center">
        <div data-plate className="relative w-full max-w-3xl rounded-[3px] bg-accent px-8 py-10 text-header-background sm:px-16 sm:py-14">
          {["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"].map((p) => (
            <span key={p} data-screw aria-hidden="true" className={`absolute ${p} grid size-3.5 place-items-center rounded-full bg-[#8f7238]`}>
              <span className="h-0.5 w-2.5 rounded-full bg-[#d6bd84]" />
            </span>
          ))}
          <h1 id="page-h" className="text-[clamp(2.2rem,5.4vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.02em]">
            {title}
          </h1>
        </div>
        <p data-up className="mt-10 max-w-xl text-[19px] text-white/85">
          {text}
        </p>
        {children && (
          <div data-up className="mt-8">
            {children}
          </div>
        )}
      </div>
      <div className="wrap mt-[clamp(3rem,6vw,4.5rem)]">
        <div data-door>
          <Photo src={photo.src} alt={photo.alt} position={photo.pos} priority reveal={false} className="aspect-[16/9] sm:aspect-[21/8]" sizes="100vw" />
        </div>
      </div>
    </section>
  );
}
