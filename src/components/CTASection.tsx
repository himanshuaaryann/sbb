import Link from "next/link";
import { CONTACT, telHref } from "@/lib/site";
import Reveal from "./Reveal";

export default function CTASection({
  title = "Your Date. Your People. Your Celebration.",
  subtitle = "Let's make it unforgettable.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#4a0e1e] py-24 text-center">
      <div className="pointer-events-none absolute inset-0 texture-line opacity-10" />
      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="label-eyebrow" style={{ color: "#cba660" }}>
            Check Availability
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-tight text-ivory" style={{ color: "#faf6f0" }}>
            {title}
          </h2>
          <p className="mt-4 text-lg italic text-white/70">{subtitle}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Check Availability
            </Link>
            <a href={telHref(CONTACT.businessPartner.phone)} className="btn-secondary btn-ghost-light">
              Call Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
