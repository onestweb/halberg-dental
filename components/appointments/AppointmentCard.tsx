"use client";

/* ==================================================================
   THE APPOINTMENT CARD (Home page)
   ------------------------------------------------------------------
   <AppointmentCard />  id="contact" (the assistant steps aside over
   it), with an anchor at #book for every "Book" button on the site.

   The request form is the little appointment card patients are handed
   at the desk: forest on one side with the practice's nameplate and
   Suite G22, bone on the other with ruled lines to fill in (name,
   number, the day you'd like, morning or afternoon, what it's for,
   medical aid). As fields are filled, the card's "Your appointment"
   summary writes itself in brass on the forest side. Sending opens
   WhatsApp with the card written out; reception replies to confirm.
   Nothing is stored or sent to a server or CRM.
   ================================================================== */

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { nextOpenDays } from "@/lib/hours";
import { openWhatsApp } from "@/lib/wa";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const FOR = ["Check-up", "Not sure, assessment please", "Toothache", "Broken tooth", "Missing teeth", "Child's visit", "Other"];
const WHEN = ["Morning", "Afternoon", "Either"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function AppointmentCard() {
  const [days, setDays] = useState<string[]>([]);
  const [v, setV] = useState({ name: "", phone: "", day: "", when: "Either", reason: "Check-up", aid: "" });
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const d = nextOpenDays(10).map((x) => x.label);
    const f = requestAnimationFrame(() => setDays(d));
    return () => cancelAnimationFrame(f);
  }, []);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (String(f.get("website") ?? "")) return;
    if (v.name.trim().length < 2) return setErr("Please add your name.");
    if (v.phone.replace(/\D/g, "").length < 9) return setErr("Please add a number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    openWhatsApp([
      `Hi ${SITE.name}, I'd like to request an appointment.`,
      `Name: ${v.name.trim()}`,
      `Number: ${v.phone.trim()}`,
      `Day: ${v.day || "Any day"} (${v.when.toLowerCase()})`,
      `For: ${v.reason}`,
      v.aid.trim() && `Medical aid: ${v.aid.trim()}`,
    ]);
    setSent(true);
  };

  const line = "min-h-12 w-full border-0 border-b-2 border-border-strong bg-transparent px-0 text-[18px] outline-none focus:border-brand";
  const lab = "grid gap-1 text-[14px] font-semibold text-muted";

  return (
    <section id="contact" aria-labelledby="card-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap">
        <h2 id="card-h" className="max-w-2xl text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          Fill in your appointment card
        </h2>
        <p className="mt-5 max-w-lg text-[18px] text-muted">This is a request. Your appointment is set once reception confirms the time with you.</p>

        <div className="mt-12 grid overflow-hidden rounded-[3px] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-between gap-10 bg-header-background p-8 text-white sm:p-12">
            <div>
              <p className="text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1.05]">Halberg Dental</p>
              <p className="mt-2 text-[17px] text-[var(--on-dark)]">Suite G22, Mediclinic Welkom</p>
            </div>
            <dl className="grid gap-4 text-[17px]" aria-live="polite">
              <div>
                <dt className="text-white/60">Your request</dt>
                <dd className="mt-1 text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.2] text-accent">{v.day ? `${v.day}, ${v.when.toLowerCase()}` : "Day to be confirmed"}</dd>
              </div>
              <div>
                <dt className="text-white/60">For</dt>
                <dd className="mt-1">{v.reason}</dd>
              </div>
              <div>
                <dt className="text-white/60">Name</dt>
                <dd className="mt-1 min-h-7">{v.name || "…"}</dd>
              </div>
            </dl>
            <p className="text-[15px] text-white/70">Please let us know if you can&rsquo;t make it: {SITE.phone.display}</p>
          </div>

          <div className="bg-[#fbf8f0] p-8 sm:p-12">
            {sent ? (
              <div role="status" className="grid h-full content-center gap-4">
                <p className="text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.15]">Your card is in WhatsApp.</p>
                <p className="text-[18px]">Tap send, and reception will reply to confirm a time. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
                <button type="button" onClick={() => setSent(false)} className="min-h-11 justify-self-start font-semibold text-brand underline underline-offset-4">
                  Change the card
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-7 sm:grid-cols-2">
                <label className={`${lab} sm:col-span-2`}>
                  Name
                  <input value={v.name} onChange={set("name")} autoComplete="name" className={line} />
                </label>
                <label className={lab}>
                  Contact number
                  <input value={v.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" className={line} />
                </label>
                <label className={lab}>
                  Medical aid <span className="font-normal">(optional)</span>
                  <input value={v.aid} onChange={set("aid")} className={line} />
                </label>
                <label className={lab}>
                  Day
                  <select value={v.day} onChange={set("day")} className={line}>
                    <option value="">Any day</option>
                    {days.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
                <label className={lab}>
                  For
                  <select value={v.reason} onChange={set("reason")} className={line}>
                    {FOR.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </label>
                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 text-[14px] font-semibold text-muted">Time of day</legend>
                  <div className="flex flex-wrap gap-2">
                    {WHEN.map((w) => (
                      <button key={w} type="button" aria-pressed={v.when === w} onClick={() => setV((p) => ({ ...p, when: w }))} className={`min-h-11 rounded-[2px] px-5 text-[16px] font-semibold ${v.when === w ? "bg-brand text-white" : "bg-surface"}`}>
                        {w}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] sm:col-span-2">
                  <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--brand)]" />
                  <span>
                    {SITE.name} may use these details to reply about my appointment, as the{" "}
                    <a href="/privacy" className="underline underline-offset-4">
                      privacy policy
                    </a>{" "}
                    describes.
                  </span>
                </label>
                {err && (
                  <p role="alert" className="font-semibold text-red-800 sm:col-span-2">
                    {err}
                  </p>
                )}
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg">
                    Send the card on WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
