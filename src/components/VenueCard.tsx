import Link from "next/link";
import Reveal from "./Reveal";

export default function VenueCard({
  name,
  capacity,
  description,
  image,
  href,
  cta,
  reverse = false,
}: {
  name: string;
  capacity: string;
  description: string;
  image: string;
  href: string;
  cta: string;
  reverse?: boolean;
}) {
  return (
    <Reveal className={`grid items-stretch gap-0 overflow-hidden bg-white shadow-[0_30px_70px_rgba(74,14,30,0.08)] md:grid-cols-2 ${reverse ? "" : ""}`}>
      <div className={`img-zoom relative min-h-[320px] md:min-h-[440px] ${reverse ? "md:order-2" : ""}`}>
        <img src={image} alt={name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="flex flex-col justify-center p-8 lg:p-14">
        <p className="label-eyebrow" style={{ color: "var(--color-champagne)" }}>
          {capacity}
        </p>
        <h3 className="mt-4 font-display text-4xl text-[#2b0710] lg:text-5xl">{name}</h3>
        <p className="mt-5 text-[15px] leading-relaxed text-[#5c4a4d]">{description}</p>
        <Link href={href} className="btn-primary mt-8 w-fit">
          {cta}
        </Link>
      </div>
    </Reveal>
  );
}
