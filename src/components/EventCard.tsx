import Link from "next/link";
import Reveal from "./Reveal";

export default function EventCard({
  title,
  description,
  image,
  href,
  delay = 0,
  suitable,
  cta = "Learn More",
}: {
  title: string;
  description: string;
  image: string;
  href: string;
  delay?: number;
  suitable?: string;
  cta?: string;
}) {
  return (
    <Reveal delay={delay} className="group flex flex-col overflow-hidden bg-white shadow-[0_20px_50px_rgba(74,14,30,0.06)]">
      <Link href={href} className="img-zoom relative block h-72 overflow-hidden">
        <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-2xl text-[#2b0710]">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5c4a4d]">{description}</p>
        {suitable && <p className="mt-3 text-xs uppercase tracking-[0.12em] text-[#9c5e67]">{suitable}</p>}
        <Link href={href} className="link-underline mt-5 inline-block w-fit text-xs font-semibold uppercase tracking-[0.16em] text-[#4a0e1e]">
          {cta}
        </Link>
      </div>
    </Reveal>
  );
}
