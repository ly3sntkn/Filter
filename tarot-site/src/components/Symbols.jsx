// Illustrations symboliques en traits dorés, dessinées à la main en SVG (légères, nettes à toute taille).

const rays = (n, r1, r2, cx = 50, cy = 50) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return `M${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}L${cx + Math.cos(a) * r2} ${cy + Math.sin(a) * r2}`;
  }).join('');

const star = (cx, cy, R, r, n = 8) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(2)} ${(cy + Math.sin(a) * rad).toFixed(2)}`;
  }).join('') + 'Z';

const PATHS = {
  sun: (
    <>
      <circle cx="50" cy="50" r="16" />
      <circle cx="50" cy="50" r="22" opacity=".5" />
      <path d={rays(16, 26, 40)} />
      <path d={rays(16, 30, 35, 50, 50)} transform="rotate(11.25 50 50)" opacity=".6" />
      <path d="M44 47q2-2 4 0M52 47q2-2 4 0M44 56q6 5 12 0" />
    </>
  ),
  moon: (
    <>
      <path d="M60 18a32 32 0 1 0 0 64a26 26 0 1 1 0-64z" />
      <path d={star(74, 30, 5, 1.6, 4)} />
      <path d={star(80, 58, 3, 1, 4)} />
      <path d="M48 45q3-2 6 0M50 58q3 2 6 0" opacity=".7" />
      <circle cx="50" cy="50" r="44" opacity=".25" strokeDasharray="2 4" />
    </>
  ),
  star: (
    <>
      <path d={star(50, 42, 24, 7, 8)} />
      <path d={star(50, 42, 12, 4, 8)} opacity=".6" />
      <path d={star(22, 22, 5, 1.5, 4)} />
      <path d={star(80, 20, 5, 1.5, 4)} />
      <path d={star(20, 70, 4, 1.2, 4)} />
      <path d={star(82, 72, 4, 1.2, 4)} />
      <path d="M30 86q20-12 40 0M24 92q26-10 52 0" opacity=".7" />
    </>
  ),
  papesse: (
    <>
      <path d="M50 12l6 8h-12z M44 20h12v6H44z" />
      <path d="M38 26q12-6 24 0l6 60H32z" />
      <path d="M40 50h20v22H40z" />
      <path d="M50 50v22M44 56h4M52 56h4M44 62h4M52 62h4" opacity=".7" />
      <path d="M28 40a22 22 0 0 1 44 0" opacity=".5" />
      <path d="M18 20a10 10 0 1 0 6 18a8 8 0 1 1 -6-18z" opacity=".8" />
    </>
  ),
  temperance: (
    <>
      <path d="M22 34h18l-2 22a7 7 0 0 1-14 0z" />
      <path d="M60 54h18l-2 22a7 7 0 0 1-14 0z" />
      <path d="M38 44q14 0 24 14" strokeDasharray="3 3" />
      <path d="M50 14v10M45 19h10" />
      <path d={star(50, 90, 4, 1.4, 4)} />
      <path d="M26 30q-8-14 4-20M74 50q8-14-4-20" opacity=".6" />
    </>
  ),
  fool: (
    <>
      <circle cx="50" cy="50" r="30" strokeDasharray="1 5" />
      <path d="M30 72q20-40 40-48" />
      <circle cx="72" cy="22" r="6" />
      <path d="M22 84h56" />
      <path d={star(36, 30, 6, 2, 4)} />
      <path d="M64 70l6 14M56 76l4 8" opacity=".7" />
    </>
  ),
  world: (
    <>
      <ellipse cx="50" cy="50" rx="22" ry="34" />
      <ellipse cx="50" cy="50" rx="30" ry="40" opacity=".45" />
      <path d={star(50, 50, 9, 3, 6)} />
      <circle cx="14" cy="14" r="4" />
      <circle cx="86" cy="14" r="4" />
      <circle cx="14" cy="86" r="4" />
      <circle cx="86" cy="86" r="4" />
    </>
  ),
  venus: (
    <>
      <circle cx="50" cy="38" r="18" />
      <path d="M50 56v28M40 72h20" />
      <path d="M22 28q8-14 18-10M78 28q-8-14-18-10" opacity=".6" />
      <path d={star(50, 38, 6, 2, 4)} opacity=".8" />
    </>
  ),
  lantern: (
    <>
      <path d="M40 30h20l4 8v26l-4 8H40l-4-8V38z" />
      <path d="M44 22h12v8H44zM50 14v8" />
      <path d={star(50, 51, 8, 2.4, 6)} />
      <path d="M30 88q20-8 40 0" opacity=".6" />
      <path d="M22 50h6M72 50h6M28 30l4 4M72 30l-4 4" opacity=".7" />
    </>
  ),
  hand: (
    <>
      <path d="M38 86V52q0-6 5-6t5 6V30q0-6 5-6t5 6v20V36q0-6 5-6t5 6v28q0 22-22 22z" />
      <path d="M38 58l-8-10q-5-4-8 1l12 22" />
      <path d={rays(10, 36, 44, 53, 46)} opacity=".45" />
    </>
  ),
  aura: (
    <>
      <circle cx="50" cy="30" r="9" />
      <path d="M36 86q0-34 14-40q14 6 14 40" />
      <ellipse cx="50" cy="54" rx="26" ry="38" opacity=".6" />
      <ellipse cx="50" cy="54" rx="34" ry="44" opacity=".3" strokeDasharray="2 4" />
    </>
  ),
  chakras: (
    <>
      <path d="M50 10v80" opacity=".35" />
      {[16, 27, 38, 49, 60, 71, 82].map((y, i) => (
        <circle key={y} cx="50" cy={y} r={3 + (i % 2)} />
      ))}
      <path d="M50 10q-30 40 0 80q30-40 0-80" opacity=".5" />
    </>
  ),
  eye: (
    <>
      <path d="M12 50q38-40 76 0q-38 40-76 0z" />
      <circle cx="50" cy="50" r="12" />
      <circle cx="50" cy="50" r="4" fill="currentColor" />
      <path d={rays(12, 30, 38)} opacity=".4" />
    </>
  ),
};

export default function Symbol({ name, className = '', title }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {PATHS[name] || PATHS.star}
    </svg>
  );
}

/** Petite étoile à 4 branches pour les ornements. */
export function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2z" />
    </svg>
  );
}

/** Filet décoratif : trait – lune – étoile – soleil – trait */
export function Divider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/70 sm:w-24" />
      <svg viewBox="0 0 80 16" className="h-4 w-20" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M14 3a5 5 0 1 0 0 10a4 4 0 1 1 0-10z" />
        <path d="M40 1l1.6 5.4L47 8l-5.4 1.6L40 15l-1.6-5.4L33 8l5.4-1.6z" fill="currentColor" />
        <circle cx="66" cy="8" r="3.5" />
        <path d={rays(8, 5, 7, 66, 8)} />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/70 sm:w-24" />
    </div>
  );
}
