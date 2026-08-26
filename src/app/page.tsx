import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import VenueCard from "@/components/VenueCard";
import EventCard from "@/components/EventCard";
import CTASection from "@/components/CTASection";
import LocationMap from "@/components/LocationMap";
import { CONTACT, EVENT_CATEGORIES, WHY_CARDS, telHref } from "@/lib/site";
import { HERO_VIDEO, HERO_VIDEO_POSTER, img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Sai Banquets | Sai Garden & Sai Kripa | Wedding & Event Venue in Najafgarh",
  description:
    "Discover Sai Banquets — home to Sai Garden and Sai Kripa, two premium wedding and event venues near Nangli Metro Station, Najafgarh. Weddings, catering, and celebrations hosted with care.",
  alternates: { canonical: "/" },
};

const eventImages: Record<string, string> = {
  weddings: img.mandap3,
  engagements: img.ringCeremony,
  birthdays: img.birthday40th,
  retirements: img.retire2,
  "commercial-events": img.hallScreen,
  "social-celebrations": img.haldi,
};

const galleryPreview = [
  { src: img.mandap1, alt: "Wedding stage decoration", tall: true },
  { src: img.couple1, alt: "Bride and groom portrait" },
  { src: img.lawnEvening1, alt: "Decorated wedding lawn" },
  { src: img.foodFloralBuffet, alt: "Wedding dining setup" },
  { src: img.hallChandelier1, alt: "Banquet hall interior" },
  { src: img.danceStringLights, alt: "Couple dancing under lights", tall: true },
  { src: img.entranceArch, alt: "Wedding entrance decoration" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-[#2b0710]">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-80"
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_VIDEO_POSTER}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b0710]/70 via-[#2b0710]/40 to-[#2b0710]/85" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-10">
          <Reveal>
            <p className="label-eyebrow divider-mark" style={{ color: "#cba660" }}>
              Sai Banquets
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-white/80">Couple&rsquo;s First Choice Marriage Lawn</p>
          </Reveal>
          <Reveal delay={220}>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.04] text-ivory" style={{ color: "#faf6f0" }}>
              Your Celebration Deserves a Grand Beginning.
            </h1>
          </Reveal>
          <Reveal delay={340}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 lg:text-lg">
              Beautiful spaces, memorable celebrations and thoughtful hospitality — all under one roof.
            </p>
          </Reveal>
          <Reveal delay={460}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/sai-garden" className="btn-primary">
                Explore Our Venues
              </Link>
              <Link href="/contact" className="btn-secondary btn-ghost-light">
                Check Availability
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
          <p className="text-[0.6rem] uppercase tracking-[0.3em] text-white/60">Scroll to Explore</p>
          <div className="mx-auto mt-3 h-10 w-px animate-pulse bg-white/50" />
        </div>
      </section>

      {/* VENUE SELECTION */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Two Venues, One Address
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] text-[#2b0710]">Choose Your Setting</h2>
          </Reveal>

          <div className="mt-14 space-y-10">
            <VenueCard
              name="Sai Garden"
              capacity="300 – 2,500 Guests"
              description="A spacious wedding lawn designed for grand celebrations, weddings, receptions and large-scale events."
              image={img.lawnDelhi}
              href="/sai-garden"
              cta="Explore Sai Garden"
            />
            <VenueCard
              name="Sai Kripa"
              capacity="100 – 350 Guests"
              description="A versatile banquet venue for intimate weddings, engagements, birthdays, commercial events and social celebrations."
              image={img.hallChandelier1}
              href="/sai-kripa"
              cta="Explore Sai Kripa"
              reverse
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#4a0e1e] py-24">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-14 px-6 text-center sm:grid-cols-3">
          <Reveal>
            <StatCounter target={13} suffix="+" label="Years in Business" />
          </Reveal>
          <Reveal delay={120}>
            <StatCounter target={2} label="Distinct Celebration Venues" />
          </Reveal>
          <Reveal delay={240}>
            <div className="text-center">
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

      {/* WHY SAI BANQUETS */}
      <section className="bg-ivory-dark py-24 lg:py-32" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Why Sai Banquets
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] text-[#2b0710]">
              Hospitality Built Around Your Celebration
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden bg-[#e6d8cf] sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={(i % 4) * 90} className="bg-ivory-dark flex flex-col gap-4 bg-[#f6efe4] p-8">
                <span className="font-display text-3xl text-[#cba660]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-xl text-[#2b0710]">{card.title}</h3>
                <p className="text-sm leading-relaxed text-[#5c4a4d]">{card.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS GRID */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="label-eyebrow" style={{ color: "var(--color-rose-dark)" }}>
                Celebrate Every Occasion
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] text-[#2b0710]">Events We Host</h2>
            </Reveal>
            <Reveal delay={120}>
              <Link href="/events" className="link-underline text-xs font-semibold uppercase tracking-[0.16em] text-[#4a0e1e]">
                View All Events
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_CATEGORIES.map((cat, i) => (
              <EventCard
                key={cat.slug}
                title={cat.title}
                description={cat.description}
                image={eventImages[cat.slug]}
                href="/events"
                delay={(i % 3) * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-[#2b0710] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "#cba660" }}>
              Editorial Gallery
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] text-ivory" style={{ color: "#faf6f0" }}>
              Moments Captured Beautifully
            </h2>
          </Reveal>

          <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {galleryPreview.map((item, i) => (
              <Reveal
                key={item.src}
                delay={(i % 4) * 90}
                className={`img-zoom relative overflow-hidden ${item.tall ? "row-span-2" : ""}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link href="/gallery" className="btn-secondary btn-ghost-light">
              View Full Gallery
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CATERING PREVIEW */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal className="img-zoom relative h-[420px] overflow-hidden">
            <img src={img.foodBanquetFloral} alt="Elegant wedding catering setup" className="h-full w-full object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={150}>
            <p className="label-eyebrow" style={{ color: "var(--color-rose-dark)" }}>
              Catering
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.2rem)] text-[#2b0710]">
              A Celebration Is Never Complete Without Great Food.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#5c4a4d]">
              Sai Banquets offers dedicated catering services to complement your celebration, with tiered packages
              designed for every scale of event. Where permitted, customers may also arrange their own catering.
            </p>
            <Link href="/catering" className="btn-primary mt-8">
              Explore Catering
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LOCATION PREVIEW */}
      <section className="bg-ivory-dark py-24 lg:py-32" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="label-eyebrow justify-center" style={{ color: "var(--color-rose-dark)" }}>
              Location
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] text-[#2b0710]">Easy to Find, Easy to Arrive</h2>
          </Reveal>
          <Reveal delay={150}>
            <LocationMap />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
