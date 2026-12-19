/* Finding Suite G22: the walk from the car park to the door as the
   hospital's own signs, then getting-there questions.
   Sections live in components/g22/ and appointments/. */

import type { Metadata } from "next";
import Leaflet from "@/components/appointments/Leaflet";
import Signposts from "@/components/g22/Signposts";
import BookingBand from "@/components/home/booking/BookingBand";
import PlateHero from "@/components/inner/PlateHero";
import { G22_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Finding Suite G22",
  description: "How to find Halberg Dental in Suite G22, on the ground floor of Mediclinic Welkom, Meulen Street: parking, the entrance and the corridor.",
};

export default function G22Page() {
  return (
    <>
      <PlateHero
        title="Suite G22, ground floor"
        text="A dentist inside a hospital is easy to miss. Here is the walk from the car park to our door, sign by sign."
        photo={{ src: "/photos/window.jpg", alt: "A treatment room with daylight from a large window", pos: "50% 40%" }}
      />
      <Signposts />
      <Leaflet id="getting-there" title="Getting there" items={G22_FAQ} />
      <BookingBand />
    </>
  );
}
