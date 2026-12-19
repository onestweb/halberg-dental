/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (the landline is used as a stand-in for the demo)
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
  tagline: "Inside Mediclinic Welkom, Suite G22.",
  description: "Halberg Dental, Suite G22, Mediclinic Welkom, Meulen Street. Established general dentistry inside the hospital: check-ups, fillings, crowns, extractions and more. Call 057 352 2410.",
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
    number: "27573522410", // CONFIRM: demo uses the practice number; swap for its WhatsApp number
    message: "Hi Halberg Dental, I have a question.",
  },
  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    {days: "Mon-Fri", open: "08:00", close: "17:00"},
    {days: "Sat", closed: true},
    {days: "Sun", closed: true},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Closed on public holidays. For emergencies, call and follow the message.", // CONFIRM
  dentist: {
    name: "Dr Halberg", // CONFIRM full name
    title: "Dentist, BDS", // CONFIRM qualification
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Finding Suite G22", href: "/g22" },
  { label: "Treatment cards", href: "/cards" },
  { label: "Appointments", href: "/appointments" },
] as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  ...NAV_LINKS,
  { label: "Who you'll see", href: "/#dentist" },
  { label: "Fill in a card", href: "/appointments#book" },
  { label: "Consulting hours", href: "/appointments#find-us" },
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
