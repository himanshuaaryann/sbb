"use client";

import { useEffect, useRef, useState } from "react";

export default function StatCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1600,
  label,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const step = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.round(eased * target));
              if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [duration, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-none text-champagne" style={{ color: "var(--color-champagne)" }}>
        {prefix}
        {value}
        {suffix}
      </div>
      <p className="mt-3 text-[0.72rem] uppercase tracking-[0.25em] text-ivory/70" style={{ color: "rgba(250,246,240,0.72)" }}>
        {label}
      </p>
    </div>
  );
}
