/* Treatments: every treatment on an index card in drawers you flip
   through, then the treatment questions as a leaflet. */

import type { Metadata } from "next";
import Leaflet from "@/components/appointments/Leaflet";
import CardIndex from "@/components/cards/CardIndex";
import BookingBand from "@/components/home/booking/BookingBand";
import PlateHero from "@/components/inner/PlateHero";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments explained in plain words by Halberg Dental, Mediclinic Welkom: what each one is, why it may be recommended and what to ask.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PlateHero
        title="Treatments, one card at a time"
        text="What each treatment is, why it might be recommended, what generally happens and what to ask."
        photo={{ src: "/photos/precise.jpg", alt: "A dentist working carefully on a patient's tooth", pos: "50% 35%" }}
      />
      <CardIndex />
      <BeforeAfter start={2} />
      <Leaflet id="treatment-questions" title="About treatment" items={TREATMENT_FAQ} />
      <BookingBand title="Not sure which card is yours?" text="Ask for an assessment. The dentist examines you first and then explains the options." />
    </>
  );
}
