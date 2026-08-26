import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import LocationMap from "@/components/LocationMap";
import { ADDRESS, CONTACT, mailHref, telHref } from "@/lib/site";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Contact & Location | Sai Banquets",
  description:
    "Get in touch with Sai Banquets to plan your wedding or event at Sai Garden or Sai Kripa. Find our location near Nangli Metro Station, Najafgarh, New Delhi.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={img.entranceArch}
        eyebrow="Get in Touch"
        title="Let's Plan Your Celebration"
        subtitle="Sai Banquets — Sai Garden & Sai Kripa. Share a few details and our team will be in touch."
        minHeight="55vh"
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <p className="label-eyebrow" style={{ color: "var(--color-rose-dark)" }}>
                Contact Details
              </p>
              <h2 className="mt-4 font-display text-3xl text-[#2b0710]">Sai Banquets</h2>
              <p className="text-sm uppercase tracking-[0.14em] text-[#9c5e67]">Sai Garden &amp; Sai Kripa</p>

              <div className="mt-8 space-y-6 text-sm text-[#5c4a4d]">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9c5e67]">Address</p>
                  <p className="mt-1 max-w-xs leading-relaxed">{ADDRESS.line}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9c5e67]">Business Partner</p>
                  <p className="mt-1 font-display text-lg text-[#2b0710]">{CONTACT.businessPartner.name}</p>
                  <a href={telHref(CONTACT.businessPartner.phone)} className="link-underline mt-1 block text-[#4a0e1e]">
                    +91 {CONTACT.businessPartner.phone}
                  </a>
                  <a href={mailHref(CONTACT.businessPartner.email)} className="link-underline block text-[#4a0e1e]">
                    {CONTACT.businessPartner.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9c5e67]">Sai Garden Manager</p>
                  <p className="mt-1">{CONTACT.manager.name}</p>
                  <a href={telHref(CONTACT.manager.phone)} className="link-underline block text-[#4a0e1e]">
                    +91 {CONTACT.manager.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9c5e67]">{CONTACT.booking.title}</p>
                  <a href={telHref(CONTACT.booking.phone)} className="link-underline block text-[#4a0e1e]">
                    +91 {CONTACT.booking.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9c5e67]">Additional Contact Numbers</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                    {CONTACT.additionalPhones.map((phone) => (
                      <a key={phone} href={telHref(phone)} className="link-underline text-[#4a0e1e]">
                        +91 {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href={telHref(CONTACT.businessPartner.phone)} className="btn-primary">
                  Call Now
                </a>
                <a href={ADDRESS.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-[#2b0710]">
                  Open in Google Maps
                </a>
              </div>
            </Reveal>

            <Reveal delay={150} className="bg-white p-8 shadow-[0_30px_70px_rgba(74,14,30,0.08)] lg:p-12">
              <p className="label-eyebrow" style={{ color: "var(--color-rose-dark)" }}>
                Send an Enquiry
              </p>
              <h2 className="mt-3 font-display text-3xl text-[#2b0710]">Tell Us About Your Celebration</h2>
              <div className="mt-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory-dark pb-20 lg:pb-28" style={{ backgroundColor: "var(--color-ivory-dark)" }}>
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <Reveal>
            <LocationMap />
          </Reveal>
        </div>
      </section>
    </>
  );
}
