import type { Metadata, Viewport } from "next";
import { Literata, IBM_Plex_Sans } from "next/font/google";
import Footer from "@/components/ui/footer/Footer";
import Assistant from "@/components/ui/assistant/Assistant";
import HashSettle from "@/components/ui/motion/HashSettle";
import { SmoothScroll } from "@/components/ui/motion/motion";
import Navbar from "@/components/ui/navbar/Navbar";
import { SITE } from "@/components/ui/site";
import "./globals.css";

// Literata: a bookish serif for an established practice. IBM Plex Sans: precise, like the signage in the hospital corridor.
const headingFont = Literata({ variable: "--font-heading-face", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });
const bodyFont = IBM_Plex_Sans({ variable: "--font-body-face", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Dentist at Mediclinic Welkom, Suite G22`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  robots: SITE.verified ? undefined : { index: false, follow: false },
  openGraph: { type: "website", locale: "en_ZA", siteName: SITE.name, title: `${SITE.name}: ${SITE.tagline}`, description: SITE.description, images: ["/photos/clip-1.jpg"] },
};

export const viewport: Viewport = { themeColor: "#1a3d2f" };

/* Every page: smooth scroll, navbar, the page in <main>, footer and the
   "Ask us anything" assistant (which carries the WhatsApp hand-off). */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-control focus:bg-brand focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <SmoothScroll />
        <HashSettle />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}
