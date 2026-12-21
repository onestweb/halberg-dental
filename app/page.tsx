/* Home page: the sections in order (components/home/<name>/).
   The way to Suite G22 comes straight after the hero, because the
   first question at a practice inside a hospital is how to find it.
   The appointment card (#book) and the hours and map (#find-us) live
   here too, so the site needs no separate booking page.
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import AppointmentCard from "@/components/appointments/AppointmentCard";
import HoursPlaque from "@/components/appointments/HoursPlaque";
import Leaflet from "@/components/appointments/Leaflet";
import BookingBand from "@/components/home/booking/BookingBand";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import { SITE } from "@/components/ui/site";
import { HOME_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";
import Reviews from "@/components/samples/Reviews";

const BEFORE_VISIT = [
  { q: "Where do I go?", a: `${SITE.addressLine}. ${SITE.landmark}.` },
  { q: "Where do I park?", a: "Use the hospital parking off Meulen Street and walk in at the main entrance." },
  { q: "What should I bring?", a: "Your ID, your medical aid card if you have one, and a list of any medicines you take." },
  { q: "Do you need help getting to the suite?", a: "Tell reception when you request your appointment, so they can say what is possible." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Services />
      <BeforeAfter />
      <Why />
      <FirstVisit />
      <Reviews />
      <AppointmentCard />
      <HoursPlaque />
      <Leaflet id="before-visit" title="Before your visit" items={BEFORE_VISIT} />
      <Leaflet id="questions" title="Common questions" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
