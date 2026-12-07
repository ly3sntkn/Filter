import { useEffect, useRef, useState } from 'react';
import { TEMOIGNAGES } from '../data/content';

/** Citations en colonnes, défilement horizontal natif (scroll-snap) + boutons. */
export default function Testimonials() {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    const on = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    on();
    el.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      el.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  const go = (dir) => {
    const el = ref.current;
    const item = el.querySelector('li');
    el.scrollBy({ left: dir * (item ? item.getBoundingClientRect().width : el.clientWidth), behavior: 'smooth' });
  };

  return (
    <div className="mt-12">
      <ul
        ref={ref}
        tabIndex={0}
        aria-label="Avis de clientes et clients"
        className="no-scrollbar m-0 flex list-none snap-x snap-mandatory overflow-x-auto p-0"
      >
        {TEMOIGNAGES.map((t, i) => (
          <li key={t.name} className="flex shrink-0 grow-0 basis-full snap-start flex-col border-l border-ink/20 px-5 sm:basis-1/2 sm:px-8 lg:basis-1/3">
            <span className="numeral text-[3.5rem] leading-[0.6] text-brick" aria-hidden="true">“</span>
            <blockquote className="m-0 mt-2 font-serif text-[clamp(1.2rem,1.05rem+0.6vw,1.5rem)] leading-snug">{t.text}</blockquote>
            <p className="t-small mt-auto pt-6 text-ink-soft">
              <span className="font-medium text-ink">{t.name}</span>, {t.city} — <span className="font-serif italic">{t.arcane}</span>
            </p>
            <span className="sr-only">
              Avis {i + 1} sur {TEMOIGNAGES.length}
            </span>
          </li>
        ))}
      </ul>
      <div className="rule mt-10 flex flex-wrap items-center justify-between gap-4 pt-4">
        <p className="t-small text-ink-soft">Avis d'exemple — à remplacer par de vrais témoignages.</p>
        <div className="flex gap-2">
          <button type="button" className="icon-btn shrink-0 disabled:opacity-30" aria-label="Avis précédents" onClick={() => go(-1)} disabled={edge.start}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="icon-btn shrink-0 disabled:opacity-30" aria-label="Avis suivants" onClick={() => go(1)} disabled={edge.end}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
