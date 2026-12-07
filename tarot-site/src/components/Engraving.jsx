import { useId } from 'react';

/*
  Petites gravures : trait d'encre + ombre hachurée décalée, et au plus un détail rouge brique.
  Deux couleurs maximum.
*/

const rays = (n, r1, r2, cx = 50, cy = 50, rot = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rot;
    return `M${(cx + Math.cos(a) * r1).toFixed(2)} ${(cy + Math.sin(a) * r1).toFixed(2)}L${(cx + Math.cos(a) * r2).toFixed(2)} ${(cy + Math.sin(a) * r2).toFixed(2)}`;
  }).join('');

const star = (cx, cy, R, r, n) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(2)} ${(cy + Math.sin(a) * rad).toFixed(2)}`;
  }).join('') + 'Z';

// Chaque gravure : formes pleines (ombrées), traits, accent brique
const ART = {
  sun: {
    solid: <circle cx="50" cy="50" r="17" />,
    line: (
      <>
        <circle cx="50" cy="50" r="17" />
        <circle cx="50" cy="50" r="23" />
        <path d={rays(24, 27, 42)} />
        <path d={rays(24, 27, 35, 50, 50, Math.PI / 24)} />
      </>
    ),
    accent: <circle cx="50" cy="50" r="5" />,
  },
  moon: {
    solid: <path d="M58 16a34 34 0 1 0 0 68a27 27 0 1 1 0-68z" />,
    line: (
      <>
        <path d="M58 16a34 34 0 1 0 0 68a27 27 0 1 1 0-68z" />
        <path d="M30 50h-12M34 30l-8-6M34 70l-8 6" />
      </>
    ),
    accent: <path d={star(78, 28, 6, 2, 4)} />,
  },
  star: {
    solid: <path d={star(50, 44, 26, 9, 8)} />,
    line: (
      <>
        <path d={star(50, 44, 26, 9, 8)} />
        <path d="M22 86q28-14 56 0M28 93q22-9 44 0" />
        <path d={star(20, 20, 5, 1.6, 4)} />
        <path d={star(82, 22, 4, 1.4, 4)} />
      </>
    ),
    accent: <circle cx="50" cy="44" r="4" />,
  },
  papesse: {
    solid: <path d="M37 30q13-7 26 0l6 58H31z" />,
    line: (
      <>
        <path d="M44 14h12v10H44zM40 24h20v6H40z" />
        <path d="M37 30q13-7 26 0l6 58H31z" />
        <path d="M40 52h20v24H40zM50 52v24" />
      </>
    ),
    accent: <path d="M20 18a11 11 0 1 0 7 20a9 9 0 1 1-7-20z" />,
  },
  temperance: {
    solid: (
      <>
        <path d="M20 34h20l-2 22a8 8 0 0 1-16 0z" />
        <path d="M60 52h20l-2 22a8 8 0 0 1-16 0z" />
      </>
    ),
    line: (
      <>
        <path d="M20 34h20l-2 22a8 8 0 0 1-16 0z" />
        <path d="M60 52h20l-2 22a8 8 0 0 1-16 0z" />
        <path d="M37 44q16 2 26 14" />
        <path d="M38 47q14 3 23 12" />
      </>
    ),
    accent: <path d="M50 12l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />,
  },
  eye: {
    solid: <circle cx="50" cy="50" r="14" />,
    line: (
      <>
        <path d="M10 50q40-42 80 0q-40 42-80 0z" />
        <circle cx="50" cy="50" r="14" />
        <path d={rays(18, 34, 44)} />
      </>
    ),
    accent: <circle cx="50" cy="50" r="5" />,
  },
  lantern: {
    solid: <path d="M40 30h20l4 8v26l-4 8H40l-4-8V38z" />,
    line: (
      <>
        <path d="M40 30h20l4 8v26l-4 8H40l-4-8V38z" />
        <path d="M44 22h12v8H44zM50 12v10M30 88h40" />
      </>
    ),
    accent: <path d="M50 42q6 8 0 16q-6-8 0-16z" />,
  },
  world: {
    solid: <ellipse cx="50" cy="50" rx="20" ry="32" />,
    line: (
      <>
        <ellipse cx="50" cy="50" rx="20" ry="32" />
        <ellipse cx="50" cy="50" rx="30" ry="42" />
        <path d="M30 50h40M50 18v64" />
      </>
    ),
    accent: <circle cx="50" cy="50" r="4" />,
  },
  hand: {
    solid: <path d="M38 86V52q0-6 5-6t5 6V30q0-6 5-6t5 6v20V36q0-6 5-6t5 6v28q0 22-22 22z" />,
    line: (
      <>
        <path d="M38 86V52q0-6 5-6t5 6V30q0-6 5-6t5 6v20V36q0-6 5-6t5 6v28q0 22-22 22z" />
        <path d="M38 58l-8-10q-5-4-8 1l12 22" />
        <path d={rays(9, 40, 47, 53, 46, -Math.PI / 2 - 1.1)} />
      </>
    ),
    accent: <circle cx="54" cy="64" r="4" />,
  },
  aura: {
    solid: <path d="M36 86q0-34 14-40q14 6 14 40z" />,
    line: (
      <>
        <circle cx="50" cy="30" r="9" />
        <path d="M36 86q0-34 14-40q14 6 14 40" />
        <ellipse cx="50" cy="54" rx="27" ry="38" />
        <ellipse cx="50" cy="54" rx="35" ry="44" strokeDasharray="2 4" />
      </>
    ),
    accent: <circle cx="50" cy="30" r="3" />,
  },
  chakras: {
    solid: <path d="M50 10q-26 40 0 80q26-40 0-80z" />,
    line: (
      <>
        <path d="M50 10q-26 40 0 80q26-40 0-80z" />
        {[18, 28, 39, 50, 61, 72, 82].map((y) => (
          <circle key={y} cx="50" cy={y} r="3.2" />
        ))}
      </>
    ),
    accent: <circle cx="50" cy="50" r="3.2" />,
  },
  fool: {
    solid: <circle cx="70" cy="24" r="8" />,
    line: (
      <>
        <circle cx="70" cy="24" r="8" />
        <path d="M24 84h52M32 72q18-38 34-42" />
        <path d="M62 70l6 14M54 76l4 8" />
      </>
    ),
    accent: <path d={star(34, 30, 6, 2, 4)} />,
  },
  venus: {
    solid: <circle cx="50" cy="38" r="18" />,
    line: (
      <>
        <circle cx="50" cy="38" r="18" />
        <path d="M50 56v30M40 74h20" />
      </>
    ),
    accent: <circle cx="50" cy="38" r="5" />,
  },
};

export default function Engraving({ name, className = '', title, accent = true }) {
  const id = useId().replace(/:/g, '');
  const art = ART[name] || ART.star;
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title && <title>{title}</title>}
      <defs>
        <pattern id={`h${id}`} width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="2.6" stroke="currentColor" strokeWidth=".75" />
        </pattern>
      </defs>
      <g fill={`url(#h${id})`} stroke="none" transform="translate(2.2 2.2)">
        {art.solid}
      </g>
      <g fill="#F1EBDD">{art.solid}</g>
      {art.line}
      {accent && (
        <g fill="#C2391F" stroke="none">
          {art.accent}
        </g>
      )}
    </svg>
  );
}

/* Dos de carte dessiné sur mesure : champ brique, rosace et losanges au trait crème. */
export function CardBackArt({ numeral }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 300" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id={`d${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M10 0L20 10L10 20L0 10Z" fill="none" stroke="#F1EBDD" strokeWidth=".6" opacity=".55" />
          <circle cx="10" cy="10" r="1.1" fill="#F1EBDD" opacity=".7" />
        </pattern>
      </defs>
      <rect width="200" height="300" fill="#C2391F" />
      <rect x="10" y="10" width="180" height="280" rx="6" fill={`url(#d${id})`} stroke="#F1EBDD" strokeWidth="1" />
      <rect x="16" y="16" width="168" height="268" rx="4" fill="none" stroke="#F1EBDD" strokeWidth=".6" />
      <g transform="translate(100 150)" fill="none" stroke="#F1EBDD">
        <circle r="54" fill="#C2391F" strokeWidth="1" />
        <circle r="46" strokeWidth=".6" />
        <path d={rays(36, 30, 46, 0, 0)} strokeWidth=".7" />
        <path d="M-34 0q34-34 68 0q-34 34-68 0z" fill="#C2391F" strokeWidth="1.1" />
        <circle r="10" fill="#F1EBDD" stroke="none" />
        <circle r="4" fill="#14110F" stroke="none" />
      </g>
      <text x="100" y="52" textAnchor="middle" fill="#F1EBDD" fontFamily="Fraunces, serif" fontStyle="italic" fontSize="20">
        {numeral}
      </text>
      <text x="100" y="262" textAnchor="middle" fill="#F1EBDD" fontFamily="Fraunces, serif" fontStyle="italic" fontSize="11" opacity=".9">
        arcanes de Séléné
      </text>
    </svg>
  );
}

/* Images statiques de la forme (sans WebGL ou en mouvement réduit), façon gravure. */
export function StaticForm({ shape }) {
  const id = useId().replace(/:/g, '');
  const hatch = (
    <pattern id={`s${id}`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <line x1="0" y1="0" x2="0" y2="3" stroke="#14110F" strokeWidth=".9" />
    </pattern>
  );
  const shapes = {
    blob: <path d="M100 28c42 0 74 30 72 74s-34 72-76 70s-70-36-68-76s30-68 72-68z" />,
    eye: <path d="M20 100q80-80 160 0q-80 80-160 0z" />,
    hand: <path d="M74 180V112q0-12 10-12t10 12V56q0-12 10-12t10 12v44V70q0-12 10-12t10 12v58q0 52-52 52z" />,
    card: <rect x="52" y="28" width="96" height="144" rx="8" />,
    melt: <path d="M52 28h96v90q0 20-8 34t-6 26h-68q2-12-6-26t-8-34z" />,
  };
  const s = shapes[shape] || shapes.blob;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>{hatch}</defs>
      <ellipse cx="100" cy="188" rx="58" ry="5" fill="#14110F" opacity=".12" />
      <g transform="translate(5 5)" fill={`url(#s${id})`}>{s}</g>
      <g fill="#F1EBDD" stroke="#14110F" strokeWidth="1.6">{s}</g>
      {shape === 'eye' && (
        <>
          <circle cx="100" cy="100" r="26" fill="none" stroke="#14110F" strokeWidth="1.4" />
          <circle cx="100" cy="100" r="9" fill="#C2391F" />
        </>
      )}
      {(shape === 'card' || shape === 'melt') && <circle cx="100" cy="96" r="20" fill="none" stroke="#C2391F" strokeWidth="1.6" />}
      {shape === 'blob' && <path d="M66 70q14-20 38-22" fill="none" stroke="#14110F" strokeWidth="1.4" />}
    </svg>
  );
}
