/** Coins dorés façon cartes anciennes */
export function Corners({ className = 'text-gold/80' }) {
  const corner = (
    <svg viewBox="0 0 40 40" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M2 30V2h28" />
      <path d="M6 22V6h16" opacity=".6" />
      <path d="M2 2l9 9" opacity=".7" />
      <circle cx="12.5" cy="12.5" r="2" fill="currentColor" />
    </svg>
  );
  const pos = ['left-2 top-2', 'right-2 top-2 rotate-90', 'right-2 bottom-2 rotate-180', 'left-2 bottom-2 -rotate-90'];
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      {pos.map((p) => (
        <span key={p} className={`absolute h-7 w-7 sm:h-9 sm:w-9 ${p}`}>
          {corner}
        </span>
      ))}
    </div>
  );
}

/** Médaillon avec chiffre romain */
export function Numeral({ children, size = 'md' }) {
  const s = size === 'lg' ? 'h-16 w-16 text-xl' : size === 'sm' ? 'h-9 w-9 text-xs' : 'h-12 w-12 text-base';
  return (
    <span
      className={`relative inline-flex ${s} items-center justify-center rounded-full border border-gold/70 font-display tracking-widest text-gold-light`}
      style={{ background: 'radial-gradient(circle at 50% 35%, rgba(91,58,140,.55), rgba(11,10,26,.9))' }}
    >
      <span className="absolute inset-[3px] rounded-full border border-gold/25" aria-hidden="true" />
      {children}
    </span>
  );
}
