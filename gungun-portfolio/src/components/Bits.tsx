export const Star = ({ className = "", fill = "#F5D77E", size = 36 }: { className?: string; fill?: string; size?: number }) => (
  <svg aria-hidden className={className} width={size} height={size} viewBox="0 0 40 40" fill={fill} stroke="#25232B" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M20 3 L24 15 L37 16 L27 24 L30 37 L20 30 L10 37 L13 24 L3 16 L16 15 Z" />
  </svg>
);
export const Sparkle = ({ className = "", size = 24, color = "#25232B" }: { className?: string; size?: number; color?: string }) => (
  <svg aria-hidden className={className} width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 0 C12.8 7 17 11.2 24 12 C17 12.8 12.8 17 12 24 C11.2 17 7 12.8 0 12 C7 11.2 11.2 7 12 0Z" />
  </svg>
);
export const Arrow = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden className={className} width="90" height="60" viewBox="0 0 90 60" fill="none" stroke="#25232B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 8 C30 2 70 10 76 44" /><path d="M64 38 L77 48 L82 31" />
  </svg>
);
export const Squiggle = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden className={className} width="120" height="14" viewBox="0 0 120 14" fill="none" stroke="#E8A6A6" strokeWidth="3" strokeLinecap="round">
    <path d="M2 7 Q12 -1 22 7 T42 7 T62 7 T82 7 T102 7 T118 7" />
  </svg>
);
export const Cursor = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden className={className} width="34" height="34" viewBox="0 0 24 24" fill="#C9B8F0" stroke="#25232B" strokeWidth="1.5" strokeLinejoin="round">
    <path d="M4 3 L19 11 L12 13 L9 20 Z" />
  </svg>
);
export const SectionTitle = ({ no, children, sub }: { no: string; children: React.ReactNode; sub?: string }) => (
  <div className="mb-10 md:mb-14">
    <p className="mono text-ink-soft mb-3">{no} {sub && <span>— {sub}</span>}</p>
    <h2 className="serif text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight">{children}</h2>
  </div>
);
export const Tag = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`mono inline-block rounded-full border border-ink/80 px-3 py-1 ${className}`}>{children}</span>
);
