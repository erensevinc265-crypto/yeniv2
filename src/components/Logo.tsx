interface LogoProps {
  compact?: boolean;
  tone?: 'theme' | 'light' | 'dark';
}

export function Logo({ compact = false, tone = 'theme' }: LogoProps) {
  const toneClass = tone === 'light' ? 'text-white' : tone === 'dark' ? 'text-ink' : 'text-cream';

  return (
    <span className={`inline-flex items-center gap-3 ${toneClass}`} aria-label="Ayvalık Filarmoni Orkestrası logosu">
      <svg
        viewBox="0 0 76 76"
        role="img"
        aria-hidden="true"
        className={compact ? 'h-11 w-11' : 'h-16 w-16'}
      >
        <circle cx="38" cy="38" r="25" fill="none" stroke="currentColor" strokeWidth="2.4" strokeDasharray="43 118" transform="rotate(-30 38 38)" className="text-gold" />
        <path
          d="M17 52c7 0 8-7 10-16l7-27c1-4 3-6 5-7-3 7-1 16 1 24 1 5 3 8 6 8 4 0 7-6 9-13 2-7 4-10 6-12-1 8-4 19-10 27-4 5-8 8-12 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M41 34c2 8 3 17 1 26-1 6-3 10-5 10-3 0-4-5-3-11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="leading-tight">
          <span className="block text-[10px] tracking-[0.28em]">AYVALIK</span>
          <span className="block font-serif text-xl tracking-[0.12em]">FİLARMONİ ORKESTRASI</span>
          <span className="block text-[8px] tracking-[0.35em] uppercase text-cream-dim">AYFO</span>
        </span>
      )}
    </span>
  );
}
