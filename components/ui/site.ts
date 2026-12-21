/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (onestweb's own number is used for the demo)
     - opening hours (typical practice hours are used for the demo)
     - email address, dentist's full name and qualifications
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "Halberg Dental",
  short: "Halberg",
  tagline: "Located at Mediclinic Welkom, Suite G22.",
  description: "Halberg Dental is a dental practice located at Mediclinic Welkom, Suite G22, Meulen Street. See the treatments, meet the dentist and request an appointment. Call 057 352 2410.",
  url: "https://halberg.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves
  street: "Suite G22, Mediclinic Welkom",
  streetLine2: "Meulen Street",
  town: "Welkom",
  province: "Free State",
  postal: "9459", // CONFIRM
  addressLine: "Suite G22, Mediclinic Welkom, Meulen Street",
  maps: "https://www.google.com/maps/search/?api=1&query=Mediclinic+Welkom,+Meulen+Street,+Welkom",
  mapEmbed: "https://www.google.com/maps?q=Mediclinic+Welkom,+Meulen+Street,+Welkom&output=embed",
  landmark: "On the ground floor of Mediclinic Welkom; follow the signs to the G suites", // CONFIRM
  phone: { display: "057 352 2410", tel: "+27573522410" }, // from the practice's Google listing
  email: "reception@halbergdental.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27672993797", // DEMO: onestweb's own number, so no message reaches the practice. CONFIRM the practice's before launch (was 27573522410)
    message: "Hi Halberg Dental, I have a question.",
  },
  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    {days: "Mon-Fri", open: "08:00", close: "17:00"},
    {days: "Sat", closed: true},
    {days: "Sun", closed: true},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Please call to check public holiday hours.", // CONFIRM
  dentist: {
    name: "Dr Halberg", // CONFIRM full name
    title: "Dentist", // CONFIRM: add the exact qualification and HPCSA registration
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
] as const;

/** The one main action, in the navbar, the phone menu and the pages. */
export const CTA = { label: "Book Appointment", href: "/#book" } as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  ...NAV_LINKS,
  { label: "Finding Suite G22", href: "/#practice" },
  { label: "Hours and map", href: "/#find-us" },
  { label: "Before your visit", href: "/#before-visit" },
  CTA,
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
