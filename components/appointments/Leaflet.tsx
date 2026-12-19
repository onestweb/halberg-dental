"use client";

/* ==================================================================
   PATIENT LEAFLET (appointments, cards and g22 pages)
   ------------------------------------------------------------------
   <Leaflet id="..." title="..." items={[{ q, a }]} />

   Questions set like the folded patient leaflet on the counter: a
   bone page, the questions in Literata with a brass Q, the answers in
   plain type with a forest A, in two columns on wide screens. Each
   pair slides up in turn as the leaflet scrolls in.
   ================================================================== */

import Reveal from "@/components/ui/reveal/Reveal";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function Leaflet({ id, title, items }: Props) {
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap">
        <div className="rounded-[3px] bg-[#fbf8f0] p-8 sm:p-14">
          <h2 id={`${id}-h`} className="text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            {title}
          </h2>
          <dl className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {items.map((x) => (
              <div data-up key={x.q} className="grid grid-cols-[2rem_1fr] gap-x-3 gap-y-3">
                <span aria-hidden="true" className="text-[22px] font-semibold text-accent">
                  Q
                </span>
                <dt className="text-[clamp(1.25rem,1.8vw,1.5rem)] font-medium leading-[1.25]">{x.q}</dt>
                <span aria-hidden="true" className="text-[22px] font-semibold text-brand">
                  A
                </span>
                <dd className="text-[17px]">{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Reveal>
  );
}
