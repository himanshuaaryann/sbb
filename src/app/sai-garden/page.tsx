import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import GalleryGrid from "@/components/GalleryGrid";
import { SaiGardenMonogram } from "@/components/Logo";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Sai Garden | Marriage Lawn for 300–2,500 Guests | Najafgarh",
  description:
    "Sai Garden is a spacious wedding lawn in Najafgarh designed for grand weddings, receptions and large-scale celebrations, hosting 300 to 2,500 guests.",
  alternates: { canonical: "/sai-garden" },
};

const features = [
  {
    title: "Grand Capacity",
    desc: "Accommodates approximately 300–2,500 guests, suitable for both mid-sized and very large celebrations.",
  },
  {
    title: "Spacious Parking",
    desc: "Large on-site parking space so guests can arrive and leave with ease.",
  },
  {
    title: "Bridal & Groom Room",
    desc: "Air-conditioned room facilities available for the bride and groom to prepare in comfort.",
  },
  {
    title: "Catering",
    desc: "Catering can be provided by Sai Banquets, while customers may also arrange their own catering where permitted.",
  },
  {
    title: "Large Celebration Space",
    desc: "A flexible lawn suitable for intimate gatherings as well as large-scale celebrations.",
  },
];

const packageItems = [
  "Lawn / venue setup with tent",
  "250 chairs",
  "150 tables",
  "20 standing tables",
  "16 sofas",
  "4 front tables",
  "500 plate set",
  "20 simple water glasses",
  "20 tea glasses",
  "18-piece hot case",
  "Halwai equipment set — 30 cooking vessels/utensils as specified, 14 tubs, 6 serving items, 5 tanks",
  "Full lighting with generator",
  "6 guards",
  "Flower decoration — artificial",
  "Main gate decoration",
  "Stage decoration",
  "20 fans",
  "4 coolers / angithi arrangement as specified in package",
  "DJ — normal",
  "Mandap",
  "Havan Kund and Chowki for wedding rituals",
  "Car ramp",
  "10 tables",
];

const notes = [
  "Halwai equipment cooking and water arrangements are to be managed by the customer.",
  "Booking amount: ₹51,000.",
  "Remaining balance is payable 2 days before the event.",
  "Booking amount is non-refundable if the booking is cancelled.",
  "Additional items outside the package may incur additional charges.",
  "Prior notice should be given for additional requirements.",
  "GST charges are separate where applicable.",
];

const gallery = [
  { src: img.lawnDelhi, alt: "Sai Garden decorated lawn", category: "Lawn", tall: true },
  { src: img.mandap1, alt: "Wedding stage at Sai Garden", category: "Stage" },
  { src: img.entranceArch, alt: "Entrance decoration", category: "Entrance" },
  { src: img.lawnNightTent, alt: "Lawn lighting at night", category: "Lighting" },
  { src: img.mandap3, alt: "Mandap decoration", category: "Mandap" },
  { src: img.foodOutdoorBuffet, alt: "Outdoor dining setup", category: "Dining", tall: true },
  { src: img.hallChairs, alt: "Guest seating arrangement", category: "Seating" },
  { src: img.parkingAerial, alt: "Parking area", category: "Parking" },
  { src: img.brideRed, alt: "Bride portrait", category: "Bride" },
  { src: img.couple2, alt: "Groom in traditional attire", category: "Groom" },
  { src: img.outdoorCelebration, alt: "Wedding celebration at the lawn", category: "Celebration" },
  { src: img.lawnSeatsGrass, alt: "Lawn seating from above", category: "Lawn" },
];

export default function SaiGardenPage() {
  return (
    <>
      <PageHero
        image={img.lawnDelhi}
        eyebrow="Sai Garden"
        title="Sai Garden"
        subtitle="Couple's First Choice Marriage Lawn"
        minHeight="82vh"
      >
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <span className="border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/85">
            300 – 2,500 Guests
          </span>
          <Link href="/contact" className="btn-primary">
            Check Availability
          </Link>
        </div>
      </PageHero>

      {/* Introduction */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <Reveal>
            <SaiGardenMonogram className="h-24 w-24" />
            <p className="label-eyebrow mt-8" style={{ color: "var(--color-rose-dark)" }}>
              Introduction
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3rem)] text-[#2b0710]">
              Space, Atmosphere and Hospitality — Together
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-[15px] leading-relaxed text-[#5c4a4d]">
              Sai Garden is designed for grand celebrations where space, atmosphere and hospitality come together.
              The expansive lawn offers a graceful canvas for every ritual of your celebration, from a decorated
              entrance to a beautifully arranged mandap and dining area.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5c4a4d]">Sai Garden is suitable for:</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-[#4a0e1e]">
              {["Weddings", "Receptions", "Engagements", "Large family celebrations", "Commercial events", "Social events"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#cba660]" /> {item}
                  </li>
                )
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Features
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">Designed for Grand Celebrations</h2>
          </Reveal>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 90} className="bg-white p-7 shadow-[0_18px_45px_rgba(74,14,30,0.06)]">
                <span className="font-display text-3xl text-[#cba660]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl text-[#2b0710]">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5c4a4d]">{f.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Package */}
      <section className="bg-[#2b0710] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "#cba660" }}>
              What&rsquo;s Included
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-ivory" style={{ color: "#faf6f0" }}>
              Sai Garden Package &amp; Facilities
            </h2>
          </Reveal>

          <Reveal delay={150} className="mt-14 grid grid-cols-1 gap-x-10 gap-y-4 rounded-sm bg-white/5 p-8 sm:grid-cols-2 lg:p-12">
            {packageItems.map((item) => (
              <div key={item} className="flex gap-3 border-b border-white/10 pb-4 text-sm text-white/80">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#cba660]" />
                <span>{item}</span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={250} className="mx-auto mt-16 max-w-3xl">
            <p className="label-eyebrow justify-center text-center" style={{ color: "#cba660" }}>
              Important Package Information
            </p>
            <ul className="mt-6 space-y-3 border border-white/15 p-8 text-sm leading-relaxed text-white/70">
              {notes.map((note) => (
                <li key={note} className="flex gap-3">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#cba660]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Gallery
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">Sai Garden in Frame</h2>
          </Reveal>
          <div className="mt-14">
            <GalleryGrid items={gallery} />
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Reserve Sai Garden for Your Date?"
        subtitle="Speak with our team to check availability and plan your celebration."
      />
    </>
  );
}
