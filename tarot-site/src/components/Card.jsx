import Symbol, { Sparkle } from './Symbols';

/** Dos de carte (face cachée) : motif losangé, médaillon lune-soleil. */
export function CardBack({ label = 'Les Arcanes de Séléné' }) {
  return (
    <div className="card-back-pattern absolute inset-0 overflow-hidden rounded-[14px] border border-gold/60 backface-hidden">
      <div className="absolute inset-[7px] rounded-[10px] border border-gold/40" />
      <div className="absolute inset-[12px] rounded-[8px] border border-gold/15" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gold">
        <div className="relative flex h-[42%] w-[62%] items-center justify-center">
          <Symbol name="sun" className="absolute h-full w-full opacity-40" />
          <Symbol name="moon" className="h-[60%] w-[60%] text-gold-light" />
        </div>
        <Sparkle className="h-3 w-3 text-gold-light" />
        <p className="px-4 text-center font-display text-[0.55rem] uppercase tracking-[0.35em] text-gold/80">{label}</p>
      </div>
      <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
    </div>
  );
}

/** Face illustrée : chiffre romain en haut, symbole au centre, nom en bas. */
export function CardFace({ numeral, name, children, className = '' }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col overflow-hidden rounded-[14px] border border-gold/70 backface-hidden ${className}`}
      style={{
        transform: 'rotateY(180deg)',
        background: 'radial-gradient(120% 80% at 50% 25%, #3a2462 0%, #1a1536 50%, #0b0a1a 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-[6px] rounded-[10px] border border-gold/35" />
      <p className="pt-3 text-center font-display text-sm tracking-[0.3em] text-gold-light">{numeral}</p>
      {children}
      <p className="mx-3 mb-3 mt-auto border-t border-gold/40 pt-2 text-center font-display text-[0.7rem] uppercase tracking-[0.25em] text-gold-light">
        {name}
      </p>
    </div>
  );
}
