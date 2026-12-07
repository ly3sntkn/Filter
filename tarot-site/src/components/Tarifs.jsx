import { useEffect, useRef, useState } from 'react';
import Engraving, { CardBackArt } from './Engraving';
import { MorphSlot } from './Morph';
import { TARIFS } from '../data/content';
import { book } from '../lib/booking';
import { useFinePointer } from '../lib/hooks';
import { useSound } from '../lib/sound';

function TarotCard({ t, index, total }) {
  const fine = useFinePointer();
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const { play } = useSound();
  const flipped = hover || pinned;
  const mid = (total - 1) / 2;

  useEffect(() => {
    if (flipped) play('chime');
  }, [flipped]); // eslint-disable-line react-hooks/exhaustive-deps

  const onClick = (e) => {
    if (e.target.closest('[data-book]')) return;
    setPinned((p) => !p);
  };

  return (
    <li
      className={flipped ? 'is-up' : ''}
      style={{ '--r': `${(index - mid) * 1.4}deg`, '--y': `${(index % 2) * 0.4 + Math.abs(index - mid) * 0.2}rem`, zIndex: flipped ? 20 : 10 - Math.abs(index - mid) }}
      onMouseEnter={() => fine && setHover(true)}
      onMouseLeave={() => fine && setHover(false)}
    >
      <div className={`tcard ${flipped ? 'is-flipped' : ''}`} onClick={onClick}>
        <div className="tcard-inner">
          {/* Dos */}
          <button
            type="button"
            className="tcard-face block w-full cursor-pointer border-0 p-0"
            aria-label={`${t.arcane} : ${t.prestation}, ${t.duration}, ${t.price}. ${flipped ? 'Reposer' : 'Retourner'} la carte`}
            aria-expanded={flipped}
            tabIndex={flipped ? -1 : 0}
          >
            <CardBackArt numeral={t.numeral} />
          </button>

          {/* Face */}
          <div className="tcard-face tcard-front flex flex-col items-center px-[7cqw] pb-[6cqw] pt-[5cqw] text-center" aria-hidden={!flipped}>
            <span className="pointer-events-none absolute inset-[3.2cqw] rounded-[0.35rem] border border-ink/35" aria-hidden="true" />
            <p className="numeral text-[max(1rem,9cqw)] leading-none text-brick">{t.numeral}</p>
            <Engraving name={t.symbol} className="my-[2.5cqw] aspect-square w-[34cqw] shrink-0 text-ink" />
            <h3 className="font-serif text-[max(1rem,8.4cqw)] leading-tight">{t.arcane}</h3>
            <p className="mt-[1cqw] font-serif text-[max(0.875rem,6.4cqw)] italic leading-snug text-ink-soft">{t.prestation}</p>
            <p className="mt-[1.5cqw] text-[max(0.8125rem,5cqw)] leading-snug text-ink-soft">{t.duration}</p>
            <p className="tcard-details mt-[3cqw] text-[max(0.8125rem,5cqw)] leading-snug text-ink-soft">{t.details}</p>
            <p className="mt-auto whitespace-nowrap font-serif text-[max(1.25rem,11cqw)] leading-none">{t.price}</p>
            <button
              type="button"
              data-book
              tabIndex={flipped ? 0 : -1}
              onClick={() => book(`${t.arcane} — ${t.prestation}`)}
              className="relative mt-[3.5cqw] inline-flex min-h-[2.75rem] w-full items-center justify-center rounded-[2px] bg-ink px-2 text-[0.875rem] font-medium text-paper transition-colors hover:bg-brick"
            >
              <span className="tcard-long">Réserver cette carte</span>
              <span className="tcard-short">Réserver</span>
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Tarifs() {
  const deckRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = deckRef.current;
    const onScroll = () => setActive(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const go = (dir) => {
    const el = deckRef.current;
    el.scrollTo({ left: el.scrollLeft + dir * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="relative mt-16 md:mt-24">
      <ul
        ref={deckRef}
        className="deck"
        aria-label="Grille tarifaire"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        {TARIFS.map((t, i) => (
          <TarotCard key={t.id} t={t} index={i} total={TARIFS.length} />
        ))}
      </ul>

      {/* La forme de mercure vient se fondre ici, sur la pile */}
      <MorphSlot shape="melt" hideStatic className="pointer-events-none absolute left-1/2 top-0 w-[min(42%,15rem)] -translate-x-1/2 -translate-y-[30%]" />

      <div className="mt-4 flex items-center justify-center gap-4 md:hidden">
        <button type="button" className="icon-btn" aria-label="Carte précédente" onClick={() => go(-1)} disabled={active === 0}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <p className="t-small min-w-[4.5rem] text-center tabular-nums" aria-live="polite">
          <span className="font-serif italic text-brick">{TARIFS[active]?.numeral}</span> · {active + 1} / {TARIFS.length}
        </p>
        <button type="button" className="icon-btn" aria-label="Carte suivante" onClick={() => go(1)} disabled={active === TARIFS.length - 1}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <p className="t-small rule mx-auto mt-12 max-w-[64ch] pt-4 text-ink-soft">
        Règlement sur place (espèces, carte) ou en ligne pour les séances à distance. Toute séance peut être reportée
        gratuitement jusqu'à 48 h avant.
      </p>
    </div>
  );
}
