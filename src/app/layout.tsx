import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";
import { ADDRESS, CONTACT, SITE_URL } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sai Banquets | Sai Garden & Sai Kripa | Wedding & Event Venue in Najafgarh",
    template: "%s | Sai Banquets",
  },
  description:
    "Sai Banquets is home to two premium celebration venues — Sai Garden and Sai Kripa — near Nangli Metro Station, Najafgarh, New Delhi. A refined setting for weddings, engagements, birthdays and commercial events.",
  keywords: [
    "Sai Garden",
    "Sai Kripa",
    "Sai Banquets",
    "Marriage Lawn Najafgarh",
    "Wedding Venue Najafgarh",
    "Banquet Hall Najafgarh",
    "Wedding Lawn Delhi",
    "Marriage Lawn Delhi",
    "Wedding Venue Nangli Sakrawati",
    "Banquet Hall Nangli",
    "Wedding Catering Najafgarh",
  ],
  openGraph: {
    title: "Sai Banquets | Sai Garden & Sai Kripa",
    description: "Couple's First Choice Marriage Lawn — luxury wedding and event venues in Najafgarh, New Delhi.",
    url: SITE_URL,
    siteName: "Sai Banquets",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: "Sai Banquets",
    description:
      "Premium wedding and event venue brand featuring two celebration spaces — Sai Garden and Sai Kripa — in Najafgarh, New Delhi.",
    url: SITE_URL,
    telephone: `+91${CONTACT.businessPartner.phone}`,
    email: CONTACT.businessPartner.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Metro Pillar No. 77, Near Nangli Metro Station, Nangli Sakrawati",
      addressLocality: "Najafgarh, New Delhi",
      postalCode: "110043",
      addressCountry: "IN",
    },
    makesOffer: [
      { "@type": "Offer", name: "Sai Garden Wedding Venue" },
      { "@type": "Offer", name: "Sai Kripa Wedding Venue" },
      { "@type": "Offer", name: "Wedding Catering" },
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-ivory text-charcoal antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <IntroLoader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
