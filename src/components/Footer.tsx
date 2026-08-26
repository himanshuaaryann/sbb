import Link from "next/link";
import { ADDRESS, BRAND, CONTACT, FOOTER_LINKS, mailHref, telHref } from "@/lib/site";
import { SaiBanquetsMonogram } from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#2b0710] text-[#f1e4e0]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <SaiBanquetsMonogram className="h-11 w-11" />
              <div>
                <div className="font-display text-2xl tracking-wide text-ivory" style={{ color: "#faf6f0" }}>
                  Sai Banquets
                </div>
                <div className="text-[0.62rem] uppercase tracking-[0.25em]" style={{ color: "#cba660" }}>
                  {BRAND.tagline}
                </div>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              A premium home for weddings, celebrations and events across two distinct venues &mdash; Sai Garden and Sai Kripa.
            </p>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-6 inline-block text-xs uppercase tracking-[0.2em] text-white/70"
            >
              Facebook / GardenSai
            </a>
          </div>

          <div>
            <p className="label-eyebrow !text-[#cba660]">Explore</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline text-sm text-white/70">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-eyebrow !text-[#cba660]">Contact</p>
            <div className="mt-5 space-y-1 text-sm text-white/70">
              <p className="text-white/90">{CONTACT.businessPartner.name}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-white/45">{CONTACT.businessPartner.title}</p>
              <a href={telHref(CONTACT.businessPartner.phone)} className="link-underline mt-3 block">
                +91 {CONTACT.businessPartner.phone}
              </a>
              <a href={mailHref(CONTACT.businessPartner.email)} className="link-underline block break-all">
                {CONTACT.businessPartner.email}
              </a>
            </div>
          </div>

          <div>
            <p className="label-eyebrow !text-[#cba660]">Location</p>
            <p className="mt-5 text-sm leading-relaxed text-white/70">{ADDRESS.line}</p>
            <a href={ADDRESS.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-4 inline-block text-xs uppercase tracking-[0.2em] text-white/80">
              Get Directions
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Sai Banquets. All rights reserved.</p>
          <p className="tracking-wide">Designed by Himanshu Aryann</p>
        </div>
      </div>
    </footer>
  );
}
