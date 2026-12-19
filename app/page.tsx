/* Home page: the sections in order (components/home/<name>/).
   The way to Suite G22 comes straight after the hero, because the
   first question at a practice inside a hospital is how to find it.
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Suite from "@/components/home/suite/Suite";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Suite />
      <Dentist />
      <Services />
      <Why />
      <FirstVisit />
      <BookingBand />
    </>
  );
}
