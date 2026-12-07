import { useState } from 'react';
import Engraving, { CardBackArt } from './Engraving';
import { ORACLE } from '../data/content';
import { book } from '../lib/booking';
import { useSound } from '../lib/sound';

const pickThree = () => [...ORACLE].sort(() => Math.random() - 0.5).slice(0, 3);
const POSE = [
  { r: -5, y: '1.2rem' },
  { r: 1.5, y: '0rem' },
  { r: 6, y: '1.6rem' },
];

/** Mini-tirage : trois cartes face cachée, la visiteuse en choisit une et reçoit son message du jour. */
export default function Tirage() {
  const [hand, setHand] = useState(pickThree);
  const [chosen, setChosen] = useState(null);
  const { play } = useSound();

  const choose = (i) => {
    if (chosen !== null) return;
    setChosen(i);
    play('chime');
    setTimeout(() => play('bowl'), 450);
  };
  const reshuffle = () => {
    setChosen(null);
    setTimeout(() => setHand(pickThree()), 400);
  };
  const card = chosen !== null ? hand[chosen] : null;

  return (
    <div id="tirage" className="grid scroll-mt-24 gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-12">
      <div className="flex items-start justify-center gap-[3%] pt-2" role="group" aria-label="Trois cartes face cachée">
        {hand.map((c, i) => {
          const isChosen = chosen === i;
          const dimmed = chosen !== null && !isChosen;
          return (
            <div
              key={i}
              className={`tcard w-[31%] max-w-[11.5rem] transition-[transform,opacity] duration-500 ${isChosen ? 'is-flipped' : ''} ${dimmed ? 'opacity-35' : ''}`}
              style={{ perspective: '1200px', transform: isChosen ? 'translateY(-0.75rem) rotate(0deg)' : `translateY(${POSE[i].y}) rotate(${POSE[i].r}deg)` }}
            >
              <div className="tcard-inner">
                <button
                  type="button"
                  onClick={() => choose(i)}
                  disabled={chosen !== null}
                  aria-label={`Choisir la carte ${i + 1}`}
                  className="tcard-face block w-full cursor-pointer border-0 p-0 transition-transform duration-300 enabled:hover:-translate-y-2"
                >
                  <CardBackArt numeral="?" />
                </button>
                <div className="tcard-face tcard-front flex flex-col items-center justify-between p-[7cqw]" aria-hidden={!isChosen}>
                  <span className="numeral text-[max(1rem,10cqw)] leading-none text-brick">{c.numeral}</span>
                  <Engraving name={c.symbol} className="w-[70%] text-ink" />
                  <span className="text-center font-serif text-[max(0.8125rem,8.5cqw)] leading-tight">{c.name}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="min-h-[13rem]" aria-live="polite">
        {card ? (
          <div key={card.name}>
            <p className="t-small text-ink-soft">
              <span className="numeral text-base text-brick">{card.numeral}</span> — {card.name}
            </p>
            <p className="t-lead mt-3 italic">« {card.message} »</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" className="btn" onClick={() => book('Médiumnité', `J'ai tiré ${card.name} et j'aimerais en parler en consultation.`)}>
                En parler en consultation
              </button>
              <button type="button" className="btn-line" onClick={reshuffle}>
                Nouveau tirage
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="t-lead italic">Respire. Laisse ta main hésiter… puis choisis la carte qui t'appelle.</p>
            <p className="mt-4 max-w-[46ch] text-ink-soft">
              Un message, rien qu'un. À accueillir avec légèreté : c'est une invitation, pas une prédiction.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
