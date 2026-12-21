/* About Us: how the practice works, who you will see, what a visit
   looks like and the walk to Suite G22. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import Signposts from "@/components/g22/Signposts";
import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import Suite from "@/components/home/suite/Suite";
import PlateHero from "@/components/inner/PlateHero";
import Team from "@/components/samples/Team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet Halberg Dental, a general dental practice located at Mediclinic Welkom, Suite G22. How a visit works, who you will see and how to find the suite.",
};

export default function AboutPage() {
  return (
    <>
      <PlateHero
        title="About the practice"
        text="A dental practice in Suite G22, where the examination and the explanation come before any decision."
        photo={{ src: "/photos/xray-screen.jpg", alt: "A dentist and assistant looking at an X-ray with a patient", pos: "50% 35%" }}
      />
      <Approach />
      <Dentist />
      <Team />
      <Suite />
      <Signposts />
      <BookingBand />
    </>
  );
}
