import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import GalleryGrid from "@/components/GalleryGrid";
import CTASection from "@/components/CTASection";
import { img, HERO_VIDEO } from "@/lib/media";

export const metadata: Metadata = {
  title: "Gallery | Sai Banquets — Sai Garden & Sai Kripa",
  description:
    "Browse the full photo gallery of Sai Banquets — weddings, décor, venues, dining and celebration details from Sai Garden and Sai Kripa.",
  alternates: { canonical: "/gallery" },
};

const galleryItems = [
  { src: img.mandap1, alt: "Colourful wedding stage decor", category: "Decor", tall: true },
  { src: img.couple1, alt: "Bride and groom embracing outdoors", category: "Bride & Groom" },
  { src: img.lawnDelhi, alt: "Decorated outdoor wedding lawn", category: "Venue" },
  { src: img.foodFloralBuffet, alt: "Wedding buffet with floral décor", category: "Dining" },
  { src: img.hallChandelier1, alt: "Chandelier lit banquet hall", category: "Venue" },
  { src: img.danceStringLights, alt: "Couple dancing under string lights", category: "Celebrations", tall: true },
  { src: img.entranceArch, alt: "Floral entrance arch", category: "Decor" },
  { src: img.couple4, alt: "Traditional couple portrait", category: "Bride & Groom" },
  { src: img.ringCeremony, alt: "Ring exchange ceremony", category: "Weddings" },
  { src: img.tableSettingCandle, alt: "Candlelit table setting", category: "Details" },
  { src: img.hallCrystalChandelier, alt: "Crystal chandelier detail", category: "Details", tall: true },
  { src: img.brideRed, alt: "Bride in red bridal attire", category: "Bride & Groom" },
  { src: img.lawnNightTent, alt: "Night lighting on the lawn", category: "Venue" },
  { src: img.foodOutdoorBuffet, alt: "Outdoor buffet setup", category: "Dining" },
  { src: img.petalToss, alt: "Guests tossing flower petals", category: "Celebrations" },
  { src: img.decorFloralStairs, alt: "Floral staircase decoration", category: "Decor" },
  { src: img.couple6, alt: "Couple portrait at night", category: "Bride & Groom", tall: true },
  { src: img.haldi, alt: "Haldi ceremony celebration", category: "Weddings" },
  { src: img.reception1, alt: "Wedding reception table setting", category: "Dining" },
  { src: img.dancingLights, alt: "Guests dancing at reception", category: "Celebrations" },
  { src: img.hallDining, alt: "Formal dining under chandeliers", category: "Venue" },
  { src: img.ringHenna, alt: "Henna and ring detail", category: "Details" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image={img.hallSymmetry}
        eyebrow="Gallery"
        title="A Visual Journey Through Sai Banquets"
        subtitle="Weddings, décor, venues, dining and quiet details — captured across Sai Garden and Sai Kripa."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <GalleryGrid items={galleryItems} />
        </div>
      </section>

      <section className="bg-[#2b0710] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "#cba660" }}>
              In Motion
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-ivory" style={{ color: "#faf6f0" }}>
              A Cinematic Glimpse
            </h2>
          </Reveal>
          <Reveal delay={150} className="mt-14 overflow-hidden">
            <video className="h-[60vh] w-full object-cover" controls muted loop playsInline poster={img.hallSymmetry}>
              <source src={HERO_VIDEO} type="video/mp4" />
            </video>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
