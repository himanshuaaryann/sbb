import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import CTASection from "@/components/CTASection";
import { CATERING_PACKAGES } from "@/lib/site";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Catering | Wedding & Event Catering in Najafgarh",
  description:
    "Explore Sai Banquets catering packages — Silver, Gold, Diamond and Platinum — designed for weddings and celebrations at Sai Garden and Sai Kripa.",
  alternates: { canonical: "/catering" },
};

const foodGallery = [
  { src: img.foodDisplay1, alt: "Elegant wedding food display" },
  { src: img.foodOutdoorBuffet, alt: "Outdoor wedding buffet" },
  { src: img.foodCurry, alt: "Main course presentation" },
  { src: img.foodTarts, alt: "Dessert and tart display" },
  { src: img.foodSandwich, alt: "Starters and canapés" },
  { src: img.foodFloralBuffet, alt: "Buffet with floral styling" },
  { src: img.tableSettingCrystal, alt: "Elegant table plating" },
  { src: img.foodBakery, alt: "Live counter presentation" },
];

export default function CateringPage() {
  return (
    <>
      <PageHero
        image={img.foodBanquetFloral}
        eyebrow="Catering"
        title="A Feast Worth Remembering"
        subtitle="Thoughtfully arranged catering for every scale of celebration at Sai Garden and Sai Kripa."
      >
        <Link href="#packages" className="btn-primary mt-6">
          View Packages
        </Link>
      </PageHero>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Our Approach
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">
              Catering Designed Around Your Celebration
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#5c4a4d]">
              Sai Banquets provides dedicated catering services across tiered packages, so every celebration —
              intimate or grand — is served with care. Where permitted, customers may also arrange their own
              catering for their event.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 py-24 lg:py-32" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Packages
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">Choose Your Catering Tier</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATERING_PACKAGES.map((pkg, i) => (
              <PackageCard key={pkg.tier} tier={pkg.tier} price={pkg.price} note={pkg.note} featured={pkg.tier === "Gold"} delay={i * 90} />
            ))}
          </div>
          <Reveal delay={200} className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Speak With Our Team
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              A Glimpse of the Table
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">Presented With Elegance</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {foodGallery.map((item, i) => (
              <Reveal key={item.src} delay={(i % 4) * 90} className="img-zoom relative h-56 overflow-hidden md:h-72">
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Let's Plan the Menu for Your Celebration" subtitle="Speak with our team about catering for your event." />
    </>
  );
}
