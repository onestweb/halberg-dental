"use client";

/* ==================================================================
   04 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   The ledger. Treatments are listed like the entries on a brass
   directory board: the name in the serif on the left, the kind of
   care in brass on the right, joined by a dotted leader. Beside the
   list a square photo stays put (sticky) and changes to match the
   entry under your pointer or focus, wiping across from the left.
   On phones the list stands alone.
   Client references: Lazman Studio "Services: The Ledger", kopp
   services "Paris by Emily" (an image that follows the list).

   Above the list, a row of group tabs with a green pill that slides
   to the chosen one (after Framer "Floating Pill Nav"); the list
   narrows to that group (after "Filterable Gallery").

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { GROUPS, TREATMENTS, type Group } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Treatments at the practice";
const TEXT = "General dentistry, starting with a consultation. The dentist examines you first, then explains the options.";
// Short names for the tabs and the brass column
const KIND: Record<Group, string> = { prevention: "Prevention", repair: "Repairs", pain: "Tooth pain", replace: "Missing teeth", appearance: "Appearance", children: "Children" };
const PHOTO: Record<string, string> = {
  "check-up": "/photos/lamp.jpg",
  assessment: "/photos/window.jpg",
  cleaning: "/photos/xray-pair.jpg",
  gums: "/photos/focus.jpg",
  fillings: "/photos/precise.jpg",
  crowns: "/photos/xray-screen.jpg",
  whitening: "/photos/lamp.jpg",
  extractions: "/photos/shield.jpg",
  "root-canal": "/photos/gloves.jpg",
  dentures: "/photos/clip-1.jpg",
  children: "/photos/shield.jpg",
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const [on, setOn] = useState(TREATMENTS[0].id);
  const [group, setGroup] = useState<string>("all");
  const tabs = useRef<HTMLDivElement | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, top: 6 });
  const list = TREATMENTS.filter((t) => group === "all" || t.group === group);

  // The pill slides under the chosen tab
  useEffect(() => {
    const b = tabs.current?.querySelector<HTMLElement>(`[data-tab="${group}"]`);
    if (b) setPill({ left: b.offsetLeft, width: b.offsetWidth, top: b.offsetTop });
  }, [group]);

  const choose = (g: string) => {
    setGroup(g);
    const first = TREATMENTS.find((t) => g === "all" || t.group === g);
    if (first) setOn(first.id);
  };

  return (
    <section id="services" aria-labelledby="services-h" className="bg-surface py-section">
      <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <h2 id="services-h" className="text-[clamp(2.4rem,4.8vw,4.4rem)] font-normal tracking-[-0.025em]">
            {TITLE}
          </h2>
          <p className="mt-4 max-w-md text-[18px] text-muted">{TEXT}</p>
          <div ref={tabs} role="group" aria-label="Show treatments" className="relative mt-8 flex flex-wrap gap-1 rounded-[999px] bg-background p-1.5 max-sm:rounded-[22px]">
            <span aria-hidden className="absolute h-11 rounded-[999px] bg-brand transition-[left,width,top] duration-500 ease-site max-sm:hidden" style={{ left: pill.left, width: pill.width, top: pill.top }} />
            {[{ id: "all", name: "All" }, ...GROUPS.map((g) => ({ id: g.id, name: KIND[g.id] }))].map((g) => (
              <button key={g.id} type="button" data-tab={g.id} aria-pressed={group === g.id} onClick={() => choose(g.id)} className={`relative min-h-11 rounded-[999px] px-4 text-[15px] font-semibold transition-colors duration-300 ${group === g.id ? "text-[#fafaf7] max-sm:bg-brand" : "hover:text-brand"}`}>
                {g.name}
              </button>
            ))}
          </div>
          <ul className="mt-8">
            {list.map((t) => (
              <li key={t.id} className="animate-[ask-in_.5s_cubic-bezier(.22,1,.36,1)_both]">
                <Link href={`/treatments#${t.id}`} onPointerEnter={() => setOn(t.id)} onFocus={() => setOn(t.id)} className="group flex items-baseline gap-3 py-3">
                  <span className={`f-head text-[clamp(1.35rem,2.2vw,1.85rem)] leading-tight transition-colors duration-300 ${on === t.id ? "text-brand" : ""}`}>{t.name}</span>
                  <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-0.2em] border-b-2 border-dotted border-foreground/20" />
                  <span className="shrink-0 text-[15px] font-medium text-[#8a6d33] max-sm:hidden">{KIND[t.group]}</span>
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
