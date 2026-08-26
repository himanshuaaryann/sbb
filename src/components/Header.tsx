"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, CONTACT, telHref } from "@/lib/site";
import { SaiBanquetsMonogram } from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-[#2b0710]/95 backdrop-blur-sm shadow-[0_8px_30px_rgba(0,0,0,0.25)]" : "bg-gradient-to-b from-black/45 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Sai Banquets home">
          <SaiBanquetsMonogram className="h-9 w-9 lg:h-10 lg:w-10" />
          <span className="leading-none">
            <span className="block font-display text-[1.25rem] tracking-[0.06em] text-ivory lg:text-[1.45rem]" style={{ color: "#faf6f0" }}>
              Sai Banquets
            </span>
            <span className="mt-0.5 block text-[0.55rem] uppercase tracking-[0.3em]" style={{ color: "#cba660" }}>
              Sai Garden · Sai Kripa
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`link-underline text-[0.74rem] font-semibold uppercase tracking-[0.14em] ${
                  active ? "opacity-100" : "opacity-80 hover:opacity-100"
                }`}
                style={{ color: "#faf6f0" }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={telHref(CONTACT.businessPartner.phone)} className="btn-secondary btn-ghost-light !py-2.5 !px-4 text-[0.68rem]">
            Call Now
          </a>
          <Link href="/contact" className="btn-primary !py-2.5 !px-5 text-[0.68rem]">
            Check Availability
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] xl:hidden"
        >
          <span className={`block h-[1.5px] w-6 bg-[#faf6f0] transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`block h-[1.5px] w-6 bg-[#faf6f0] transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
          <span className={`block h-[1.5px] w-6 bg-[#faf6f0] transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      <div
        className={`overflow-hidden bg-[#2b0710] transition-[max-height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] xl:hidden ${
          open ? "max-h-[720px]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-white/10 py-3.5 font-display text-xl tracking-wide text-ivory"
              style={{ color: "#faf6f0" }}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <a href={telHref(CONTACT.businessPartner.phone)} className="btn-secondary btn-ghost-light justify-center">
              Call Now
            </a>
            <Link href="/contact" className="btn-primary justify-center">
              Check Availability
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
