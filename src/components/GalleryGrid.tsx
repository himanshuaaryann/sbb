"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export type GalleryItem = {
  src: string;
  alt: string;
  category: string;
  tall?: boolean;
};

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {items.map((item, i) => (
          <Reveal
            key={item.src + i}
            delay={(i % 8) * 60}
            className={`img-zoom group relative cursor-pointer overflow-hidden ${item.tall ? "row-span-2" : ""}`}
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              className="block h-full w-full"
              aria-label={`Open image: ${item.alt}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/0 to-black/0 p-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-white">{item.category}</span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close"
            onClick={() => setActive(null)}
            className="absolute right-6 top-6 text-2xl text-white/70 hover:text-white"
          >
            ✕
          </button>
          {active > 0 && (
            <button
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                setActive((a) => (a !== null ? (a - 1 + items.length) % items.length : a));
              }}
              className="absolute left-4 text-3xl text-white/60 hover:text-white md:left-10"
            >
              ‹
            </button>
          )}
          <img
            src={items[active].src}
            alt={items[active].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain shadow-2xl"
          />
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setActive((a) => (a !== null ? (a + 1) % items.length : a));
            }}
            className="absolute right-4 text-3xl text-white/60 hover:text-white md:right-10"
          >
            ›
          </button>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.2em] text-white/60">
            {items[active].category}
          </p>
        </div>
      )}
    </>
  );
}
