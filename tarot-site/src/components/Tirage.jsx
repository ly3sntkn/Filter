import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CardBack, CardFace } from './Card';
import Symbol, { Sparkle } from './Symbols';
import { ORACLE } from '../data/content';
import { book } from '../lib/booking';
import { useSound } from '../lib/sound';

const pickThree = () => [...ORACLE].sort(() => Math.random() - 0.5).slice(0, 3);

/** Mini-tirage : trois cartes face cachée, la visiteuse en choisit une et reçoit son message du jour. */
export default function Tirage() {
  const [hand, setHand] = useState(pickThree);
  const [chosen, setChosen] = useState(null);
  const [round, setRound] = useState(0);
  const { play } = useSound();

  const choose = (i) => {
    if (chosen !== null) return;
    setChosen(i);
    play('chime');
    setTimeout(() => play('bowl'), 500);
  };

  const reshuffle = useCallback(() => {
    setChosen(null);
    setTimeout(() => {
      setHand(pickThree());
      setRound((r) => r + 1);
    }, 350);
  }, []);

  const card = chosen !== null ? hand[chosen] : null;

  return (
    <div id="tirage" className="scroll-mt-28">
      <p className="mb-8 text-center font-accent text-xl italic text-gold-light/90">
        Respire. Laisse ta main hésiter… puis choisis la carte qui t'appelle.
      </p>

      <div className="perspective flex items-end justify-center gap-3 sm:gap-6" role="group" aria-label="Trois cartes face cachée">
        {hand.map((c, i) => {
          const isChosen = chosen === i;
          const dimmed = chosen !== null && !isChosen;
          const fan = (i - 1) * 8;
          return (
            <motion.button
              key={`${round}-${c.name}`}
              type="button"
              onClick={() => choose(i)}
              disabled={chosen !== null && !isChosen}
              aria-label={isChosen ? `Carte révélée : ${c.name}` : `Choisir la carte ${i + 1}`}
              className={`preserve-3d relative aspect-[2/3] w-[28vw] max-w-[190px] rounded-[14px] transition-shadow duration-700 focus-visible:outline-offset-4 ${isChosen ? 'shadow-halo' : 'shadow-card'}`}
              initial={{ opacity: 0, y: -160, x: (1 - i) * 120, rotate: 0, rotateY: 0 }}
              animate={{
                opacity: dimmed ? 0.25 : 1,
                y: isChosen ? -18 : dimmed ? 20 : Math.abs(i - 1) * 12,
                x: 0,
                rotate: isChosen ? 0 : fan,
                rotateY: isChosen ? 180 : 0,
                scale: isChosen ? 1.08 : dimmed ? 0.92 : 1,
              }}
              whileHover={chosen === null ? { y: -16, rotate: fan * 0.4, transition: { duration: 0.25 } } : undefined}
              transition={{ type: 'spring', stiffness: 70, damping: 14, delay: chosen === null ? i * 0.12 : 0 }}
            >
              <CardBack />
              <CardFace numeral={c.numeral} name={c.name}>
                <div className="flex flex-1 items-center justify-center p-3 text-gold">
                  <Symbol name={c.symbol} className="h-[70%] w-[80%]" />
                </div>
              </CardFace>
            </motion.button>
          );
        })}
      </div>

      <div className="mx-auto mt-10 min-h-[11rem] max-w-xl text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          {card ? (
            <motion.div key={card.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.6 } }} exit={{ opacity: 0 }}>
              <p className="font-display text-sm uppercase tracking-[0.35em] text-gold">
                {card.numeral} · {card.name}
              </p>
              <p className="mt-4 font-accent text-2xl italic leading-snug text-parchment">« {card.message} »</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => book('Médiumnité', `J'ai tiré ${card.name} et j'aimerais en parler en consultation.`)}
                >
                  <Sparkle className="h-3 w-3" /> En parler en consultation
                </button>
                <button type="button" className="btn-ghost" onClick={reshuffle}>
                  Nouveau tirage
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.p key="wait" className="pt-6 text-parchment/60" exit={{ opacity: 0 }}>
              Un message, rien qu'un. À accueillir avec légèreté : c'est une invitation, pas une prédiction.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
