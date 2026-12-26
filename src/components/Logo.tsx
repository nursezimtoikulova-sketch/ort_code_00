export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="url(#lg)" />
      <circle cx="24" cy="24" r="15" stroke="#FFD34D" strokeWidth="2.6" strokeDasharray="1.7 2.1" opacity="0.9" />
      <circle cx="24" cy="24" r="9" stroke="#FFD34D" strokeWidth="2.4" />
      <g stroke="#FFD34D" strokeWidth="2.2" strokeLinecap="round">
        <path d="M24 15.5v17" />
        <path d="M16.6 19.8l14.8 8.4" />
        <path d="M16.6 28.2l14.8-8.4" />
      </g>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0213A" />
          <stop offset="1" stopColor="#B80C22" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="leading-none">
        <span
          className={`block font-display text-[15px] font-semibold tracking-tight ${dark ? "text-white" : "text-ink-900"}`}
        >
          ЖРТ <span className="text-flag-500">Академия</span>
        </span>
        <span
          className={`mt-1 block text-[11px] font-medium tracking-wide ${dark ? "text-white/60" : "text-slate-500"}`}
        >
          ОРТга ишенимдүү даярдык
        </span>
      </span>
    </span>
  );
}
