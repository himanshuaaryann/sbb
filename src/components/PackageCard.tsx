import Reveal from "./Reveal";

export default function PackageCard({
  tier,
  price,
  note,
  featured = false,
  delay = 0,
}: {
  tier: string;
  price: string;
  note?: string;
  featured?: boolean;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={`relative flex flex-col items-center border px-8 py-12 text-center transition-transform duration-500 hover:-translate-y-2 ${
        featured ? "border-[#cba660] bg-[#4a0e1e] text-ivory" : "border-[#e6d8cf] bg-white text-[#2b0710]"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 rounded-full bg-[#cba660] px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[#2b0710]">
          Popular
        </span>
      )}
      <p className={`label-eyebrow ${featured ? "!text-[#e3cd9a]" : ""}`}>{tier}</p>
      <p className="mt-5 font-display text-5xl" style={{ color: featured ? "#faf6f0" : "#4a0e1e" }}>
        {price}
      </p>
      {note && <p className={`mt-2 text-xs uppercase tracking-[0.14em] ${featured ? "text-white/60" : "text-[#8a6f73]"}`}>{note}</p>}
      <div className={`mt-6 h-px w-10 ${featured ? "bg-white/30" : "bg-[#e6d8cf]"}`} />
      <p className={`mt-6 text-sm ${featured ? "text-white/70" : "text-[#5c4a4d]"}`}>
        Includes catering coordination and dedicated service for your celebration.
      </p>
    </Reveal>
  );
}
