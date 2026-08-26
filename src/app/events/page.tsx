import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { EVENT_CATEGORIES } from "@/lib/site";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Events | Weddings, Engagements, Birthdays & Commercial Events",
  description:
    "From weddings to corporate gatherings, discover the range of events hosted at Sai Garden and Sai Kripa in Najafgarh, New Delhi.",
  alternates: { canonical: "/events" },
};

const eventImages: Record<string, string> = {
  weddings: img.processionFireworks,
  engagements: img.ringHenna,
  birthdays: img.birthdayRustic,
  retirements: img.retire3,
  "commercial-events": img.conferenceRoom,
  "social-celebrations": img.familySaris,
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        image={img.outdoorCelebration}
        eyebrow="Events"
        title="Celebrate Every Occasion"
        subtitle="Sai Garden and Sai Kripa host a wide range of celebrations, each hosted with the same standard of hospitality and care."
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="space-y-20">
            {EVENT_CATEGORIES.map((cat, i) => (
              <Reveal
                key={cat.slug}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? "" : ""}`}
              >
                <div className={`img-zoom relative h-[340px] overflow-hidden lg:h-[440px] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img src={eventImages[cat.slug]} alt={cat.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div>
                  <p className="label-eyebrow" style={{ color: "var(--color-champagne)" }}>
                    {String(i + 1).padStart(2, "0")} &middot; {cat.title}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] text-[#2b0710]">{cat.title}</h2>
                  <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#5c4a4d]">{cat.long}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[#9c5e67]">{cat.venue}</p>
                  <Link href="/contact" className="btn-primary mt-8">
                    Enquire Now
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Have an Occasion in Mind?" subtitle="Tell us about it and we'll help you plan it." />
    </>
  );
}
