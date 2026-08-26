import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Bridal & Groom Rooms | Hospitality at Sai Banquets",
  description:
    "Air-conditioned bridal and groom rooms at Sai Garden and Sai Kripa offer a private, comfortable space to prepare before your celebration begins.",
  alternates: { canonical: "/bridal-groom-rooms" },
};

const prepGallery = [
  { src: img.bridePrep1, alt: "Bride getting ready with stylists" },
  { src: img.bridePrep2, alt: "Bride's reflection in the mirror" },
  { src: img.bridePrep3, alt: "Preparation moment before the ceremony" },
  { src: img.bridePrep5, alt: "Elegant pre-wedding preparation" },
];

export default function BridalGroomRoomsPage() {
  return (
    <>
      <PageHero
        image={img.bridePrep2}
        eyebrow="Hospitality"
        title="A Private Space Before the Celebration Begins"
        subtitle="A quiet, comfortable setting to prepare, breathe and gather yourself before the moment arrives."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal className="img-zoom relative h-[420px] overflow-hidden">
            <img src={img.bridePrep4} alt="Air-conditioned bridal room" className="h-full w-full object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={150}>
            <p className="label-eyebrow" style={{ color: "var(--color-rose-dark)" }}>
              Air-Conditioned Bride &amp; Groom Rooms
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">
              A Moment of Calm Before the Celebration
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#5c4a4d]">
              Every wedding day carries anticipation, emotion and a hundred small rituals. A private, comfortable
              space to prepare matters — for final touches, quiet reflection, and the moments shared with family
              just before stepping out. Both Sai Garden and Sai Kripa offer air-conditioned room facilities for the
              bride and groom.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#5c4a4d]">
              Our team ensures these spaces are ready well ahead of your celebration, so you can focus on the moments
              that matter most.
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              Enquire Now
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Before the Celebration
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">Quiet Moments, Beautifully Held</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {prepGallery.map((item, i) => (
              <Reveal key={item.src} delay={i * 100} className="img-zoom relative h-72 overflow-hidden">
                <img src={item.src} alt={item.alt} className="h-full w-full object-cover" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
