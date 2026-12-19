"use client";

/* ==================================================================
   THE CARD INDEX (cards page)
   ------------------------------------------------------------------
   <CardIndex />  id="cards"; every card keeps its treatment's id so a
   link like /index#fillings opens that card.

   A practice of nearly twenty years keeps its knowledge on cards. The
   treatments are a drawer of index cards: brass tabs across the top
   pick the section (Everyday, Repair, Replace, Appearance, Children);
   the cards of that section stand in a fanned stack, and the front
   card is readable in full. Previous and next buttons (and the arrow
   keys, or a swipe on phones) bring the next card forward with a
   flip; the cards behind peek out at the top with their titles.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Button from "@/components/buttons/Button";
import { whatsappHref } from "@/components/ui/site";
import { TREATMENTS, type Treatment } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const DRAWERS: { name: string; ids: string[] }[] = [
  { name: "Everyday", ids: ["check-up", "assessment", "cleaning", "gums"] },
  { name: "Repair", ids: ["fillings", "root-canal", "crowns"] },
  { name: "Replace", ids: ["extractions", "dentures"] },
  { name: "Appearance", ids: ["whitening"] },
  { name: "Children", ids: ["children"] },
];
const BY_ID = Object.fromEntries(TREATMENTS.map((t) => [t.id, t])) as Record<string, Treatment>;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function CardIndex() {
  const [d, setD] = useState(0);
  const [c, setC] = useState(0);
  const [flip, setFlip] = useState(0);
  const startX = useRef<number | null>(null);
  const cards = DRAWERS[d].ids.map((id) => BY_ID[id]).filter(Boolean);

  // Open the right card when the page is reached with #fillings etc.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const di = DRAWERS.findIndex((x) => x.ids.includes(id));
    if (di < 0) return;
    const f = requestAnimationFrame(() => {
      setD(di);
      setC(DRAWERS[di].ids.indexOf(id));
    });
    return () => cancelAnimationFrame(f);
  }, []);

  const go = (step: number) => {
    setC((x) => (x + step + cards.length) % cards.length);
    setFlip((f) => f + 1);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };
  const down = (e: PointerEvent) => (startX.current = e.clientX);
  const up = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    startX.current = null;
  };
  const t = cards[c];
  const behind = cards.filter((_, i) => i !== c).slice(0, 3);

  return (
    <section id="cards" aria-labelledby="cards-h" className="py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap">
        <h2 id="cards-h" className="max-w-2xl text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          The card index
        </h2>
        <p className="mt-5 max-w-lg text-[18px] text-muted">Pick a drawer, then flip through the cards. One treatment per card, in plain words.</p>

        <div role="tablist" aria-label="Drawers" className="mt-12 flex flex-wrap gap-1">
          {DRAWERS.map((x, i) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              aria-selected={i === d}
              onClick={() => {
                setD(i);
                setC(0);
                setFlip((f) => f + 1);
              }}
              className={`min-h-12 rounded-t-[3px] px-5 text-[16px] font-semibold transition-colors ${i === d ? "bg-accent text-header-background" : "bg-surface hover:bg-surface-hover"}`}
            >
              {x.name}
              <span className="ml-2 font-normal opacity-70">{x.ids.length}</span>
            </button>
          ))}
        </div>

        <div className="bg-accent p-3 sm:p-8">
          <div className="relative pt-[calc(var(--peek)*3)] [--peek:1.6rem]" role="tabpanel" aria-label={DRAWERS[d].name}>
            {behind.map((b, i) => (
              <div key={b.id} aria-hidden="true" className="absolute inset-x-0 rounded-[3px] bg-[#f5f1e6] px-6 pt-2 text-[15px] font-semibold text-muted sm:px-10" style={{ top: `calc(var(--peek) * ${i})`, height: "8rem", transform: `scaleX(${0.94 + i * 0.02})` }}>
                {b.name}
              </div>
            ))}
            <article
              key={`${d}-${c}-${flip}`}
              id={t.id}
              tabIndex={0}
              onKeyDown={onKey}
              onPointerDown={down}
              onPointerUp={up}
              aria-roledescription="card"
              className="relative grid min-h-[22rem] touch-pan-y content-between gap-8 rounded-[3px] bg-white p-7 outline-none [animation:card-in_.6s_var(--motion-ease)] focus-visible:ring-4 focus-visible:ring-brand sm:p-10"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.05]">{t.name}</h3>
                  <p className="text-[16px] font-semibold text-brand tnum">
                    Card {c + 1} of {cards.length}
                  </p>
                </div>
                <p className="mt-2 text-[17px] italic text-muted">{t.short}</p>
                <p className="mt-6 max-w-2xl text-[18px]">{t.long}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <p className="text-[17px]">
                  <span className="text-muted">Time in the chair: </span>
                  <span className="font-semibold">{t.time}</span>
                </p>
                <Button href={whatsappHref(`Hi Halberg Dental, I'd like to ask about ${t.name.toLowerCase()}.`)} external>
                  Ask about this
                </Button>
              </div>
            </article>
          </div>
          {cards.length > 1 && (
            <div className="mt-4 flex items-center justify-between gap-4 text-header-background">
              <button type="button" onClick={() => go(-1)} className="min-h-12 px-4 text-[16px] font-semibold">
                ← Previous card
              </button>
              <button type="button" onClick={() => go(1)} className="min-h-12 px-4 text-[16px] font-semibold">
                Next card →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
