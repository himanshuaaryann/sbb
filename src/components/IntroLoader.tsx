"use client";

import { useEffect, useState } from "react";
import { SaiBanquetsMonogram } from "./Logo";

export default function IntroLoader() {
  const [show, setShow] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem("sb-intro-seen");
    if (seen) return;
    setShow(true);
    sessionStorage.setItem("sb-intro-seen", "1");
    const fadeTimer = setTimeout(() => setFading(true), 1500);
    const removeTimer = setTimeout(() => setShow(false), 2000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#2b0710] transition-opacity duration-500 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="animate-[fadeUp_0.9s_ease_forwards]">
        <SaiBanquetsMonogram className="mx-auto h-16 w-16" />
      </div>
      <p className="mt-5 font-display text-2xl tracking-[0.16em] text-[#faf6f0] opacity-0 animate-[fadeUp_0.9s_ease_0.25s_forwards]">
        SAI BANQUETS
      </p>
      <p className="mt-3 text-[0.62rem] uppercase tracking-[0.32em] text-[#cba660] opacity-0 animate-[fadeUp_0.9s_ease_0.5s_forwards]">
        Couple&rsquo;s First Choice Marriage Lawn
      </p>
      <p className="mt-2 text-[0.6rem] uppercase tracking-[0.24em] text-white/40 opacity-0 animate-[fadeUp_0.9s_ease_0.7s_forwards]">
        13 Years of Creating Celebrations
      </p>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
