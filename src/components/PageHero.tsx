import type { ReactNode } from "react";

export default function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  children,
  minHeight = "60vh",
}: {
  image: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  minHeight?: string;
}) {
  return (
    <section className="relative flex items-end overflow-hidden bg-[#2b0710]" style={{ minHeight }}>
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-70" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2b0710] via-[#2b0710]/55 to-[#2b0710]/20" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-40 lg:px-10 lg:pb-24">
        <p className="label-eyebrow divider-mark" style={{ color: "#cba660" }}>
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,6vw,4.75rem)] leading-[1.05] text-ivory" style={{ color: "#faf6f0" }}>
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-base text-white/75 lg:text-lg">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}
