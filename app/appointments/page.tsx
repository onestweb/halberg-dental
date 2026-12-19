/* Appointments: the appointment card form, hours and the hospital on
   the map, and booking questions. Sections live in components/appointments/. */

import type { Metadata } from "next";
import AppointmentCard from "@/components/appointments/AppointmentCard";
import HoursPlaque from "@/components/appointments/HoursPlaque";
import Leaflet from "@/components/appointments/Leaflet";
import PlateHero from "@/components/inner/PlateHero";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Appointments",
  description: `Request an appointment at ${SITE.name}, ${SITE.addressLine}. Call ${SITE.phone.display} or send your appointment card on WhatsApp.`,
};

export default function AppointmentsPage() {
  return (
    <>
      <PlateHero
        title="Appointments"
        text="Fill in a card below, or call Melanie at the front desk. Weekday mornings and afternoons inside Mediclinic Welkom."
        photo={{ src: "/photos/xray-screen.jpg", alt: "A dentist and assistant looking at an X-ray with a patient", pos: "50% 35%" }}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="#book" variant="sage">Fill in a card</Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>Call {SITE.phone.display}</Button>
        </div>
      </PlateHero>
      <AppointmentCard />
      <HoursPlaque />
      <Leaflet id="questions" title="At the front desk" items={CONTACT_FAQ} />
    </>
  );
}
