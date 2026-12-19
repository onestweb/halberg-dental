/* Treatment cards: every treatment on an index card in drawers you
   flip through, then the treatment questions as a leaflet.
   Sections live in components/cards/ and appointments/. */

import type { Metadata } from "next";
import Leaflet from "@/components/appointments/Leaflet";
import CardIndex from "@/components/cards/CardIndex";
import BookingBand from "@/components/home/booking/BookingBand";
import PlateHero from "@/components/inner/PlateHero";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Check-ups, cleaning, gum care, fillings, root canals, crowns, extractions, dentures, whitening and children's dentistry at Halberg Dental, Mediclinic Welkom.",
};

export default function CardsPage() {
  return (
    <>
      <PlateHero
        title="One treatment per card"
        text="General dentistry, kept simple. Pick a drawer and flip through: what happens, how long it takes, and a button to ask about it."
        photo={{ src: "/photos/precise.jpg", alt: "A dentist working carefully on a patient's tooth", pos: "50% 35%" }}
      />
      <CardIndex />
      <Leaflet id="treatment-questions" title="About treatment" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
