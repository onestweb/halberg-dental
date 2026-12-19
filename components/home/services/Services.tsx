"use client";

/* ==================================================================
   04 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   The ledger. Treatments are listed like the entries on a brass
   directory board: the name in the serif on the left, how long it
   takes in brass on the right, joined by a dotted leader. Beside the
   list a square photo stays put (sticky) and changes to match the
   entry under your pointer or focus, wiping across from the left.
   On phones the list stands alone.
   Client references: Lazman Studio "Services: The Ledger", kopp
   services "Paris by Emily" (an image that follows the list).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/buttons/Button";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "The treatments we offer";
const TEXT = "General dentistry for adults and children. Every treatment begins with a consultation.";
const PHOTO: Record<string, string> = {
  "check-up": "/photos/dentist-patient-light.jpg",
  assessment: "/photos/face-shield-exam.jpg",
  cleaning: "/photos/hygienist-explaining.jpg",
  gums: "/photos/smile-photo.jpg",
  fillings: "/photos/dentist-loupes.jpg",
  crowns: "/photos/two-dentists-scan.jpg",
  whitening: "/photos/smile-photo.jpg",
  extractions: "/photos/patient-chair-view.jpg",
  "root-canal": "/photos/microscope-treatment.jpg",
  dentures: "/photos/clip-1.jpg",
  children: "/photos/braces-closeup.jpg",
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const [on, setOn] = useState(TREATMENTS[0].id);

  return (
    <section id="services" aria-labelledby="services-h" className="bg-surface py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <h2 id="services-h" className="text-[clamp(2.4rem,4.8vw,4.4rem)] font-normal tracking-[-0.025em]">
            {TITLE}
          </h2>
          <p className="mt-4 max-w-md text-[18px] text-muted">{TEXT}</p>
          <ul className="mt-10">
            {TREATMENTS.map((t) => (
              <li key={t.id}>
                <Link href={`/treatments#${t.id}`} onPointerEnter={() => setOn(t.id)} onFocus={() => setOn(t.id)} className="group flex items-baseline gap-3 py-3">
                  <span className={`f-head text-[clamp(1.35rem,2.2vw,1.85rem)] leading-tight transition-colors duration-300 ${on === t.id ? "text-brand" : ""}`}>{t.name}</span>
                  <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-0.2em] border-b-2 border-dotted border-foreground/20" />
                  <span className="shrink-0 text-[15px] font-medium text-[#8a6d33] tnum">{t.time}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/treatments">Read about each treatment</Button>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-28 aspect-square overflow-hidden">
            {TREATMENTS.map((t) => (
              <div key={t.id} className="absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(.76,0,.24,1)]" style={{ clipPath: on === t.id ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)", zIndex: on === t.id ? 2 : 1 }}>
                <Image src={PHOTO[t.id] ?? "/photos/clip-1.jpg"} alt="" fill sizes="30vw" className="object-cover" />
              </div>
            ))}
            <p className="absolute bottom-0 left-0 z-10 bg-brand px-4 py-3 text-[15px] text-[#fafaf7]">{TREATMENTS.find((t) => t.id === on)?.short}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
