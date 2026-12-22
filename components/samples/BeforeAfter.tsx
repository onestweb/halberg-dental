"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   One wide picture with the four treatments listed beside it like a
   directory board. Pick a line and the picture changes; drag the
   picture to compare. Real cases from
   published dental articles, not patients of this practice
   (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import Credit from "@/components/ui/compare/Credit";
import { CASES } from "@/lib/samples";

export default function BeforeAfter({ start = 0 }: { start?: number }) {
  const [on, setOn] = useState(start);

  return (
    <section id="before-after" aria-labelledby="ba-h" className="bg-surface py-section">
      <div className="wrap grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:items-center lg:gap-14">
        <Compare key={CASES[on].id} item={CASES[on]} className="max-lg:order-last aspect-[4/3] sm:aspect-[13/7]" />
        <div>
          <h2 id="ba-h" className="text-[clamp(2.4rem,4vw,3.8rem)] leading-[1.02] tracking-[-0.025em] text-brand">
            Before and after
          </h2>
          <ul className="mt-8">
            {CASES.map((c, i) => (
              <li key={c.id} className="border-b border-[#18231e]/15">
                <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} className={`flex min-h-14 w-full items-center gap-4 py-3 text-left text-[20px] transition-colors duration-300 ${i === on ? "text-brand" : "text-muted hover:text-foreground"}`}>
                  <span aria-hidden="true" className={`size-2.5 rounded-full border-2 border-accent transition-colors duration-300 ${i === on ? "bg-accent" : ""}`} />
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-6 min-h-[5rem] text-[17px] leading-[1.55]">{CASES[on].text}</p>
          <Credit item={CASES[on]} className="mt-2 text-muted" />
        </div>
      </div>
    </section>
  );
}
