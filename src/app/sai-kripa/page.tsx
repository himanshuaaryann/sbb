import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import GalleryGrid from "@/components/GalleryGrid";
import PackageCard from "@/components/PackageCard";
import { SaiKripaMonogram } from "@/components/Logo";
import { CATERING_PACKAGES } from "@/lib/site";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Sai Kripa | Intimate Banquet Venue for 100–350 Guests | Najafgarh",
  description:
    "Sai Kripa is a versatile banquet venue in Najafgarh suited to intimate weddings, engagements, birthdays and social celebrations, hosting 100 to 350 guests.",
  alternates: { canonical: "/sai-kripa" },
};

const suitableFor = [
  "Weddings",
  "Engagements",
  "Birthday Parties",
  "Retirement Celebrations",
  "Commercial Events",
  "Family Functions",
  "Social Gatherings",
];

const gallery = [
  { src: img.hallChandelier1, alt: "Sai Kripa banquet interior", category: "Venue", tall: true },
  { src: img.hallEmpty, alt: "Elegant banquet decor", category: "Decor" },
  { src: img.tableSettingRose, alt: "Reception table setting", category: "Dining" },
  { src: img.couple7, alt: "Bride and groom embracing", category: "Bride & Groom" },
  { src: img.hallDining, alt: "Dining arrangement under chandeliers", category: "Dining" },
  { src: img.bridePrep2, alt: "Bridal preparation moment", category: "Bride & Groom", tall: true },
  { src: img.parkingNight, alt: "Parking area at night", category: "Parking" },
  { src: img.hallCrystalChandelier, alt: "Crystal chandelier interior", category: "Venue" },
];

export default function SaiKripaPage() {
  return (
    <>
      <PageHero
        image={img.hallChandelier1}
        eyebrow="Sai Kripa"
        title="Sai Kripa"
        subtitle="Elegant Celebrations. Beautifully Hosted."
        minHeight="82vh"
      >
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <span className="border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/85">
            100 – 350 Guests
          </span>
          <Link href="/contact" className="btn-primary">
            Check Availability
          </Link>
        </div>
      </PageHero>

      {/* Description */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <Reveal>
            <SaiKripaMonogram className="h-24 w-24" />
            <p className="label-eyebrow mt-8" style={{ color: "var(--color-rose-dark)" }}>
              An Intimate, Versatile Venue
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3rem)] text-[#2b0710]">A Space Made for Closer Celebrations</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-[15px] leading-relaxed text-[#5c4a4d]">
              Sai Kripa offers a more intimate and versatile setting at the same address as Sai Garden — well suited
              to celebrations where warmth and closeness matter as much as elegance. Every detail is arranged with
              the same standard of hospitality found across Sai Banquets.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-[#4a0e1e]">
              {suitableFor.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#cba660]" /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Catering */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Dining
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">Sai Kripa Catering Services</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATERING_PACKAGES.map((pkg, i) => (
              <PackageCard key={pkg.tier} tier={pkg.tier} price={pkg.price} note={pkg.note} featured={pkg.tier === "Gold"} delay={i * 90} />
            ))}
          </div>
          <Reveal delay={200} className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Enquire About Catering
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Capacity */}
      <section className="bg-[#4a0e1e] py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="label-eyebrow justify-center" style={{ color: "#cba660" }}>
              Capacity
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4rem)] text-ivory" style={{ color: "#faf6f0" }}>
              100 – 350 Guests
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-white/70">
              A comfortably scaled venue that adapts to intimate gatherings and mid-sized celebrations alike.
            </p>
          </Reveal>
          <div className="mx-auto mt-12 flex max-w-xl items-center justify-center gap-3">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-8 w-2 rounded-full bg-[#cba660]/70" style={{ opacity: 0.35 + (i % 5) * 0.13 }} />
            ))}
          </div>
        </div>
      </section>

      {/* Bridal Room + Parking */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal className="img-zoom relative h-[380px] overflow-hidden">
            <img src={img.bridePrep1} alt="Air-conditioned bridal room" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/65 to-transparent p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#cba660]">Bridal Room</p>
              <h3 className="mt-2 font-display text-2xl text-white">Air-Conditioned Bridal Room</h3>
              <p className="mt-2 max-w-sm text-sm text-white/75">
                Air-conditioned room facility for the bride and groom to prepare comfortably before the celebration.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150} className="img-zoom relative h-[380px] overflow-hidden">
            <img src={img.parkingCrowd} alt="Spacious parking at Sai Kripa" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/65 to-transparent p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#cba660]">Parking</p>
              <h3 className="mt-2 font-display text-2xl text-white">Spacious Parking Available</h3>
              <p className="mt-2 max-w-sm text-sm text-white/75">Ample parking space for guests, right at the venue.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="mt-2">
            <GalleryGrid items={gallery} />
          </div>
        </div>
      </section>

      <CTASection title="Plan an Intimate Celebration at Sai Kripa" subtitle="Let's discuss your date and guest list." />
    </>
  );
}
