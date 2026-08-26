export function SaiBanquetsMonogram({ className = "", tone = "gold" }: { className?: string; tone?: "gold" | "ivory" }) {
  const stroke = tone === "gold" ? "#cba660" : "#faf6f0";
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="47" stroke={stroke} strokeWidth="1" opacity="0.55" />
      <path
        d="M66 30c0-6-7-10-16-10s-17 4-17 11c0 8 8 10.5 17 12.5S67 47 67 56c0 8-8 13-17 13s-17-5-17-12"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M30 20c8 8 8 52 0 60" stroke={stroke} strokeWidth="1" opacity="0.5" strokeLinecap="round" />
      <path d="M70 20c-8 8-8 52 0 60" stroke={stroke} strokeWidth="1" opacity="0.5" strokeLinecap="round" />
    </svg>
  );
}

export function SaiBanquetsWordmark({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const primary = dark ? "#4a0e1e" : "#faf6f0";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <SaiBanquetsMonogram className="h-9 w-9 shrink-0" />
      <div className="leading-none">
        <div
          className="font-display text-[1.35rem] tracking-[0.08em]"
          style={{ color: primary }}
        >
          Sai Banquets
        </div>
        <div className="text-[0.55rem] uppercase tracking-[0.32em]" style={{ color: "#cba660" }}>
          Sai Garden · Sai Kripa
        </div>
      </div>
    </div>
  );
}

export function SaiGardenMonogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="116" height="116" rx="4" stroke="#cba660" strokeWidth="1" opacity="0.5" />
      <path
        d="M78 38c0-8-9-13-20-13s-21 5-21 14c0 10 10 13 21 15.5S79 60 79 71c0 9-10 16-21 16S37 81 37 72"
        stroke="#4a0e1e"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M34 24c-10 8-10 66 0 74" stroke="#cba660" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M84 24c10 8 10 66 0 74" stroke="#cba660" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="60" cy="12" r="3" fill="#cba660" />
      <circle cx="60" cy="108" r="3" fill="#cba660" />
    </svg>
  );
}

export function SaiKripaMonogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="56" stroke="#c98b93" strokeWidth="1" opacity="0.6" />
      <path
        d="M76 42c0-7-8-12-18-12s-19 5-19 13c0 9 9 12 18 14S77 62 77 72c0 8-9 14-19 14s-19-6-19-14"
        stroke="#4a0e1e"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M60 18v10M60 92v10" stroke="#c98b93" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
