import { useState } from 'react';
import { motion } from 'framer-motion';
import { CardBack } from './Card';
import Symbol, { Sparkle } from './Symbols';
import { TARIFS } from '../data/content';
import { book } from '../lib/booking';
import { useFinePointer, useIsMobile } from '../lib/hooks';
import { useSound } from '../lib/sound';

function TarifCard({ t, index, total }) {
  const fine = useFinePointer();
  const desktop = !useIsMobile();
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const { play } = useSound();
  const flipped = hover || pinned;

  // Position dans l'éventail (desktop) : rotation et arc
  const mid = (total - 1) / 2;
  const angle = (index - mid) * 5;
  const arc = Math.abs(index - mid) ** 2 * 5;

  const flipTo = (v) => {
    if (v !== flipped) play('chime');
  };

  return (
    <motion.li
      className="group relative w-[68vw] max-w-[250px] shrink-0 snap-center md:w-[190px] md:max-w-none lg:w-[220px] md:[&:not(:first-child)]:-ml-8 lg:[&:not(:first-child)]:-ml-5"
      style={{ zIndex: pinned ? 30 : hover ? 20 : 10 - Math.abs(index - mid) }}
      initial={{ opacity: 0, y: -200, x: (mid - index) * 140, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 60, damping: 14, delay: 0.15 + index * 0.12 }}
      onMouseEnter={() => fine && (flipTo(true), setHover(true))}
      onMouseLeave={() => fine && setHover(false)}
    >
      <div
        className="perspective transition-transform duration-700 ease-out"
        style={{
          transform: desktop
            ? pinned
              ? 'rotate(0deg) translateY(-36px) scale(1.06)'
              : hover
                ? `rotate(${angle * 0.3}deg) translateY(${arc - 20}px)`
                : `rotate(${angle}deg) translateY(${arc}px)`
            : pinned
              ? 'translateY(-14px) scale(1.03)'
              : 'none',
        }}
      >
        <div
          className={`preserve-3d relative aspect-[2/3] w-full rounded-[14px] transition-[transform,box-shadow] duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] ${
            pinned ? 'shadow-halo' : 'shadow-card'
          }`}
          style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          <div aria-hidden="true">
            <CardBack label={t.numeral} />
          </div>

          {/* Face révélée : détail et prix (toujours lisible par les lecteurs d'écran) */}
          <div
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[14px] border border-gold/70 px-4 pb-4 pt-3 text-center backface-hidden"
            style={{ transform: 'rotateY(180deg)', background: 'radial-gradient(120% 70% at 50% 18%, #3a2462, #1a1536 55%, #0b0a1a)' }}
          >
            <div className="pointer-events-none absolute inset-[6px] rounded-[10px] border border-gold/35" aria-hidden="true" />
            <p className="font-display text-sm tracking-[0.3em] text-gold-light">{t.numeral}</p>
            <Symbol name={t.symbol} className="mx-auto mt-1 h-16 w-16 shrink-0 text-gold md:h-12 md:w-12 lg:h-14 lg:w-14" />
            <h3 className="mt-1 font-display text-base uppercase tracking-[0.18em] text-gold-light">{t.arcane}</h3>
            <p className="font-accent text-lg italic leading-tight text-parchment">{t.prestation}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.15em] text-parchment/65">{t.duration}</p>
            <p className="mt-2 line-clamp-3 text-[0.8rem] leading-snug text-parchment/80">{t.details}</p>
            <p className="mt-auto font-display text-2xl text-gold-light">{t.price}</p>
            <button
              type="button"
              onClick={() => book(`${t.arcane} — ${t.prestation}`)}
              onFocus={() => setPinned(true)}
              className="relative z-10 mt-2 rounded-full border border-gold/70 bg-gold/10 px-3 py-2 font-display text-[0.62rem] uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold hover:text-night"
            >
              Réserver cette carte
            </button>
          </div>
        </div>
      </div>

      {/* Bouton de retournement : couvre la carte, sous le bouton « Réserver » */}
      <button
        type="button"
        aria-expanded={flipped}
        aria-label={`${flipped ? 'Reposer' : 'Retourner'} la carte ${t.arcane} : ${t.prestation}, ${t.price}`}
        className="absolute inset-0 rounded-[14px]"
        style={flipped ? { clipPath: 'inset(0 0 20% 0)' } : undefined}
        onClick={() => {
          flipTo(!pinned || !flipped);
          setPinned((p) => !p);
        }}
      />
    </motion.li>
  );
}

export default function Tarifs() {
  return (
    <>
      <p className="mx-auto -mt-4 mb-10 max-w-xl text-center text-parchment/70">
        <span className="hidden md:inline">Survole une carte pour la retourner, clique pour la soulever.</span>
        <span className="md:hidden">Fais glisser l'éventail, touche une carte pour la retourner.</span>
      </p>
      <ul
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[16vw] pb-16 pt-6 sm:-mx-10 md:mx-0 md:justify-center md:gap-0 md:overflow-visible md:px-0 md:pb-20 md:pt-10"
        aria-label="Grille tarifaire"
      >
        {TARIFS.map((t, i) => (
          <TarifCard key={t.id} t={t} index={i} total={TARIFS.length} />
        ))}
      </ul>
      <p className="mx-auto flex max-w-2xl items-start justify-center gap-2 text-center text-sm text-parchment/60">
        <Sparkle className="mt-1.5 h-2.5 w-2.5 shrink-0 text-gold" />
        Règlement sur place (espèces, carte) ou en ligne pour les séances à distance. Toute séance peut être reportée
        gratuitement jusqu'à 48 h avant.
      </p>
    </>
  );
}
