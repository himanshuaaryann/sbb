import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import CTASection from "@/components/CTASection";
import { SaiBanquetsMonogram, SaiGardenMonogram, SaiKripaMonogram } from "@/components/Logo";
import { CONTACT } from "@/lib/site";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "About Sai Banquets | 13 Years of Creating Celebrations",
  description:
    "Sai Banquets brings together Sai Garden and Sai Kripa, two celebration venues in Najafgarh, New Delhi, offering weddings, catering and event hospitality for 13 years.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={img.hallSymmetry}
        eyebrow="About Sai Banquets"
        title="A Place Built Around Celebrations"
        subtitle="For thirteen years, Sai Banquets has hosted weddings and gatherings with quiet, consistent hospitality."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <SaiBanquetsMonogram className="h-20 w-20" />
            <p className="label-eyebrow mt-8" style={{ color: "var(--color-rose-dark)" }}>
              Our Story
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">
              Hospitality Shaped by Experience
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#5c4a4d]">
              Sai Banquets was built around a simple idea — that every celebration deserves a setting that feels both
              grand and personal. Over 13 years in business, that idea has taken shape across two distinct venues:
              Sai Garden, a spacious lawn for large weddings and celebrations, and Sai Kripa, a more intimate space
              for closer gatherings.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5c4a4d]">
              Together, the two venues allow Sai Banquets to host weddings, engagements, birthdays, retirements,
              commercial events and social celebrations — each with catering, decoration, parking and hospitality
              considered from the start.
            </p>
          </Reveal>
          <Reveal delay={150} className="img-zoom relative h-[440px] overflow-hidden">
            <img src={img.lawnDelhi} alt="Sai Garden wedding lawn" className="h-full w-full object-cover" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="bg-[#4a0e1e] py-24">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-14 px-6 text-center sm:grid-cols-3">
          <Reveal>
            <StatCounter target={13} suffix="+" label="Years in Business" />
          </Reveal>
          <Reveal delay={120}>
            <StatCounter target={2} label="Distinct Celebration Venues" />
          </Reveal>
          <Reveal delay={240}>
            <div>
              <div className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none" style={{ color: "var(--color-champagne)" }}>
                100–2,500
              </div>
              <p className="mt-3 text-[0.72rem] uppercase tracking-[0.25em]" style={{ color: "rgba(250,246,240,0.72)" }}>
                Guest Capacity Range
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Two Venues
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">One Address, Two Experiences</h2>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <Reveal className="bg-white p-10 text-center shadow-[0_18px_45px_rgba(74,14,30,0.06)]">
              <SaiGardenMonogram className="mx-auto h-16 w-16" />
              <h3 className="mt-6 font-display text-2xl text-[#2b0710]">Sai Garden</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c4a4d]">
                A grand wedding lawn for 300 to 2,500 guests, built for large-scale celebrations.
              </p>
            </Reveal>
            <Reveal delay={120} className="bg-white p-10 text-center shadow-[0_18px_45px_rgba(74,14,30,0.06)]">
              <SaiKripaMonogram className="mx-auto h-16 w-16" />
              <h3 className="mt-6 font-display text-2xl text-[#2b0710]">Sai Kripa</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c4a4d]">
                A versatile venue for 100 to 350 guests, ideal for intimate and mid-sized events.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Our Team
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">The People Behind Sai Banquets</h2>
            <div className="mt-10 grid gap-8 text-left sm:grid-cols-2">
              <div className="border border-[#e6d8cf] p-6">
                <p className="font-display text-xl text-[#2b0710]">{CONTACT.businessPartner.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#9c5e67]">{CONTACT.businessPartner.title}</p>
              </div>
              <div className="border border-[#e6d8cf] p-6">
                <p className="font-display text-xl text-[#2b0710]">{CONTACT.manager.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#9c5e67]">{CONTACT.manager.title}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
