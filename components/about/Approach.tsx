/* ==================================================================
   OUR APPROACH (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   A short statement in the bookish serif on the left; on the right,
   three plain promises the practice can keep, each hung from a brass
   ring like the rest of the site's plates.

   TO CONFIRM: qualifications and HPCSA registration, from the
   practice's own records.
   ================================================================== */

import Reveal from "@/components/ui/reveal/Reveal";

const TITLE = "Explained first, decided by you";
const TEXT = "Halberg Dental is a general dental practice in Suite G22 at Mediclinic Welkom. A visit begins with your questions and an examination, and the dentist talks you through what was found before anything else is planned.";
const POINTS = [
  { title: "Your questions come first", text: "Say what is bothering you and what you would like to understand. No question is too small." },
  { title: "You see what we see", text: "Ask to look at your X-ray, and ask what each option involves." },
  { title: "You choose the next step", text: "You can ask about costs and take time to think before you go ahead." },
];
const RECORDS = "The dentist's qualifications and HPCSA registration will be added here from the practice's own records.";

export default function Approach() {
  return (
    <Reveal id="approach" labelledBy="approach-h" className="py-section">
      <div className="wrap grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <h2 id="approach-h" data-up className="text-[clamp(2.4rem,4.8vw,4.4rem)] font-normal leading-[1.03] tracking-[-0.025em]">
            {TITLE}
          </h2>
          <p data-up className="mt-6 max-w-lg text-[19px] leading-[1.65]">{TEXT}</p>
          <p data-up className="mt-6 max-w-lg text-[16px] text-muted">{RECORDS}</p>
        </div>
        <ul className="grid content-center gap-10">
          {POINTS.map((p) => (
            <li data-up key={p.title} className="grid grid-cols-[3rem_1fr] gap-5">
              <svg viewBox="0 0 40 40" className="size-12" aria-hidden="true">
                <circle cx="20" cy="20" r="18" fill="none" stroke="var(--accent)" strokeWidth="2" />
              </svg>
              <div>
                <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-normal leading-tight text-brand">{p.title}</h3>
                <p className="mt-2 max-w-md text-[18px] leading-[1.6]">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
