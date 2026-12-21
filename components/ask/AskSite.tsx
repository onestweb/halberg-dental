"use client";

/* ==================================================================
   ASK + WHATSAPP (Halberg Dental)
   ------------------------------------------------------------------
   The button is a hospital directory board, like the one that points to
   Suite G22: a brass room plate and a split-flap line that turns letter
   by letter from "Ask Halberg" to "WhatsApp".

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import AskWidget, { type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

/** Eleven flaps: both words centred on the same line. */
const WA = [..." WHATSAPP  "];

function Launcher({ lang }: { lang: AskLang }) {
  const ask = [...(lang === "af" ? "VRA HALBERG" : "ASK HALBERG")];
  return (
    <span className="hb-board">
      <span className="hb-room">
        <small>{lang === "af" ? "Kamer" : "Suite"}</small>G22
      </span>
      <span className="hb-line">
        {ask.map((ch, i) => (
          <span className="hb-flap" key={i} style={{ transitionDelay: `${i * 45}ms` }}>
            <i>{ch}</i>
            <i>{WA[i]}</i>
          </span>
        ))}
      </span>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "hb",
  mark: <Mark />,
  en: {
    assistant: "Ask Halberg",
    greet: "Good day. This is the Halberg Dental front desk board. I can point you to our suite, our hours and our treatments. What are you looking for?",
    quick: ["Where is Suite G22?", "When are you open?"],
  },
  af: {
    assistant: "Vra Halberg",
    greet: "Goeiedag. Hierdie is die Halberg Dental-inligtingsbord. Ek kan jou wys waar ons is, ons ure en ons behandelings. Waarna soek jy?",
    quick: ["Waar is Suite G22?", "Wanneer is julle oop?"],
  },
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}
