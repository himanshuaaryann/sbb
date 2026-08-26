import { ADDRESS, CONTACT, telHref } from "@/lib/site";

export default function LocationMap({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-0 overflow-hidden bg-white shadow-[0_30px_70px_rgba(74,14,30,0.08)] lg:grid-cols-2">
      <div className={compact ? "h-[320px] lg:h-auto" : "h-[380px] lg:h-auto"}>
        <iframe
          title="Sai Banquets Location Map"
          src={ADDRESS.mapsEmbedSrc}
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: compact ? 320 : 420 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-col justify-center p-8 lg:p-14">
        <p className="label-eyebrow" style={{ color: "var(--color-champagne)" }}>
          Find Us
        </p>
        <h3 className="mt-4 font-display text-3xl text-[#2b0710] lg:text-4xl">Sai Banquets</h3>
        <p className="mt-2 text-sm uppercase tracking-[0.14em] text-[#9c5e67]">Sai Garden &amp; Sai Kripa</p>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#5c4a4d]">{ADDRESS.line}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={ADDRESS.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Get Directions
          </a>
          <a href={telHref(CONTACT.businessPartner.phone)} className="btn-secondary text-[#2b0710]">
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
