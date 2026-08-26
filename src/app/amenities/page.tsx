import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Amenities & Parking | Sai Banquets",
  description:
    "Explore the amenities at Sai Banquets — spacious parking, flexible event space, bridal & groom rooms, catering, decoration, lighting, security and easy metro access.",
  alternates: { canonical: "/amenities" },
};

const amenities = [
  {
    title: "Spacious Parking",
    desc: "Large parking availability, including on-site parking at Sai Garden, so guests arrive with ease.",
    image: img.parkingAerial,
  },
  {
    title: "Event Space",
    desc: "Flexible spaces across Sai Garden and Sai Kripa for different event sizes, from 100 to 2,500 guests.",
    image: img.hallTables,
  },
  {
    title: "Bridal & Groom Rooms",
    desc: "Air-conditioned rooms for the bride and groom to prepare comfortably before the celebration.",
    image: img.bridePrep3,
  },
  {
    title: "Catering",
    desc: "Sai Banquets catering options across tiered packages, with flexibility for your own arrangements where permitted.",
    image: img.foodDisplay1,
  },
  {
    title: "Decoration",
    desc: "Wedding and event decoration support, including stage, entrance and mandap arrangements at Sai Garden.",
    image: img.mandap2,
  },
  {
    title: "Lighting",
    desc: "Professional lighting setup where included/applicable, backed by generator support at Sai Garden.",
    image: img.lawnNightTent,
  },
  {
    title: "Security",
    desc: "Sai Garden's package includes security guards for a well-managed, secure celebration.",
    image: img.hallEmpty,
  },
  {
    title: "Accessibility",
    desc: "Conveniently located near Nangli Metro Station in Najafgarh, New Delhi, for easy access.",
    image: img.parkingNight,
  },
];

export default function AmenitiesPage() {
  return (
    <>
      <PageHero
        image={img.hallTables}
        eyebrow="Amenities"
        title="Everything a Celebration Needs"
        subtitle="From parking to preparation rooms, every detail is designed to make your event effortless."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 90} className="group overflow-hidden bg-white shadow-[0_18px_45px_rgba(74,14,30,0.06)]">
                <div className="img-zoom relative h-52 overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-[#2b0710]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c4a4d]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Come and See It for Yourself" subtitle="Schedule a visit or check availability for your date." />
    </>
  );
}
