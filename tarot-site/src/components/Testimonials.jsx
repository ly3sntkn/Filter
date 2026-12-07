import { useState } from 'react';
import { TEMOIGNAGES } from '../data/content';
import { Sparkle } from './Symbols';
import { usePrefersReducedMotion } from '../lib/hooks';

function Quote({ t, hidden }) {
  return (
    <li aria-hidden={hidden || undefined} className="w-[78vw] max-w-[300px] shrink-0 px-3 sm:w-[300px]">
      <figure className="tarot-frame flex aspect-[2/3] flex-col px-6 pb-6 pt-7 shadow-card">
        <div className="flex justify-center gap-1 text-gold" aria-label="5 étoiles sur 5">
          {Array.from({ length: 5 }, (_, i) => (
            <Sparkle key={i} className="h-3.5 w-3.5" />
          ))}
        </div>
        <blockquote className="my-auto font-accent text-xl italic leading-snug text-parchment">« {t.text} »</blockquote>
        <figcaption className="border-t border-gold/30 pt-3 text-center">
          <span className="block font-display text-sm uppercase tracking-[0.25em] text-gold-light">{t.name}</span>
          <span className="text-sm text-parchment/60">
            {t.city} · {t.arcane}
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

/** Cartes-avis qui défilent en continu (pause au survol / au focus). */
export default function Testimonials() {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  if (reduced) {
    return (
      <ul className="no-scrollbar -mx-5 flex snap-x overflow-x-auto pb-4 sm:-mx-10" aria-label="Avis clients">
        {TEMOIGNAGES.map((t) => (
          <Quote key={t.name} t={t} />
        ))}
      </ul>
    );
  }

  return (
    <div
      className="relative -mx-5 overflow-hidden sm:-mx-10 md:-mx-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}
    >
      <ul
        className="flex w-max animate-marquee py-6"
        style={{ animationPlayState: paused ? 'paused' : 'running' }}
        aria-label="Avis clients"
      >
        {TEMOIGNAGES.map((t) => (
          <Quote key={t.name} t={t} />
        ))}
        {TEMOIGNAGES.map((t) => (
          <Quote key={`dup-${t.name}`} t={t} hidden />
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-10 focus:rounded focus:bg-night focus:px-3 focus:py-1 focus:text-gold-light"
      >
        {paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'}
      </button>
    </div>
  );
}
