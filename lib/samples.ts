/* ==================================================================
   SAMPLES (reviews, team, before and after)
   ------------------------------------------------------------------
   Everything in this file is made up for the pitch, and the page marks
   each entry "Sample". Swap it for the practice's own before launch:
     - REVIEWS  real reviews, used with the patient's permission
     - TEAM     real names, roles and portraits (now Pexels stock photos)
     - CASES    real before-and-after photos, with written consent (now
                drawn illustrations in public/samples, 1280 x 688)
   ================================================================== */

import { SITE } from "@/components/ui/site";

export type Case = { id: "clean" | "white" | "chip" | "gap"; name: string; text: string; before: string; after: string };

export const CASES: Case[] = [
  { id: "clean", name: "Scale and polish", text: "Hardened tartar and surface stains are cleaned off the teeth and along the gums.", before: "Illustration of teeth with brown tartar along the gums", after: "Illustration of the same teeth, clean" },
  { id: "white", name: "Teeth whitening", text: "The shade of natural teeth is lightened. Results differ from person to person.", before: "Illustration of yellowed teeth", after: "Illustration of the same teeth in a lighter shade" },
  { id: "chip", name: "Chipped tooth", text: "Tooth-coloured filling material rebuilds the corner that broke off.", before: "Illustration of a front tooth with a broken corner", after: "Illustration of the same tooth rebuilt" },
  { id: "gap", name: "Missing tooth", text: "A bridge fills the gap, held by the teeth on either side of it.", before: "Illustration of a gap where a tooth is missing", after: "Illustration of the gap filled by a bridge" },
];

export type Review = { name: string; about: string; text: string };

export const REVIEWS: Review[] = [
  { name: "Lindiwe M.", about: "Check-up", text: "I was shown the X-ray and told what each mark on it was. I left knowing what comes next and what I still have to think about." },
  { name: "Pieter V.", about: "Filling", text: "I asked what my options were and got an answer to every question before anything started." },
  { name: "Naledi K.", about: "Scale and polish", text: "The suite was easy to find, and reception phoned back to confirm the time that suited me." },
];

export type Person = { name: string; role: string; text: string; photo: string; pos: string };

export const TEAM: Person[] = [
  { name: SITE.dentist.name, role: "Dentist and owner", text: "Examines you and goes through the options.", photo: "/samples/dentist.webp", pos: "50% 12%" },
  { name: "Zanele T.", role: "Oral hygienist", text: "Cleaning, gum care and how to look after both at home.", photo: "/samples/hygienist.webp", pos: "50% 20%" },
  { name: "Marco D.", role: "Dental assistant", text: "At the chair with the dentist during your visit.", photo: "/samples/assistant.webp", pos: "50% 15%" },
];
