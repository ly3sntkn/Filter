import { motion } from 'framer-motion';
import TarotSection from './TarotSection';
import Tirage from './Tirage';
import Tarifs from './Tarifs';
import Testimonials from './Testimonials';
import Contact from './Contact';
import Symbol, { Sparkle } from './Symbols';
import { Numeral } from './Ornaments';
import { MEDIUMNITE, PRACTITIONER, SOINS } from '../data/content';
import { book } from '../lib/booking';

// Animation « distribution » pour les cartes enfant d'une section
const deal = (i) => ({
  initial: { opacity: 0, y: 80, rotate: (i % 2 ? 1 : -1) * 8, rotateY: 60 },
  whileInView: { opacity: 1, y: 0, rotate: 0, rotateY: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { type: 'spring', stiffness: 70, damping: 15, delay: i * 0.12 },
  style: { transformPerspective: 1200 },
});

export function LeFou() {
  return (
    <TarotSection
      id="le-fou"
      numeral="0"
      title="Le Fou"
      kicker="Tout voyage commence par un pas dans le vide"
      intro="Le Fou n'a pas de numéro, ou plutôt : il a le zéro, celui de tous les possibles. Tu n'as pas besoin de savoir ce que tu cherches pour venir. Il suffit d'une curiosité, d'une fatigue, d'un pressentiment. Commençons par une carte."
    >
      <Tirage />
    </TarotSection>
  );
}

export function Praticienne() {
  return (
    <TarotSection id="praticienne" numeral="I" title="La Praticienne" kicker="Le Bateleur pose ses outils sur la table" from="right">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
        {/* Portrait en carte de tarot (remplacer par une vraie photo) */}
        <motion.figure {...deal(0)} className="mx-auto w-full max-w-[320px]">
          <div className="tarot-frame aspect-[2/3] overflow-hidden p-3 shadow-card">
            <div
              className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-[10px]"
              style={{ background: 'radial-gradient(90% 60% at 50% 35%, #5B3A8C 0%, #2E1C4D 45%, #0B0A1A 100%)' }}
            >
              {/* Silhouette stylisée en attendant le portrait réel */}
              <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full text-gold" fill="none" stroke="currentColor" strokeWidth="1.2" role="img" aria-label="Portrait stylisé de Séléné Valmont">
                <circle cx="100" cy="92" r="54" opacity=".35" strokeDasharray="2 5" />
                <path d="M100 30l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="currentColor" stroke="none" />
                <path d="M78 100q0-30 22-30t22 30q0 26-22 30q-22-4-22-30z" />
                <path d="M70 96q-6 50 12 70M130 96q6 50-12 70" opacity=".8" />
                <path d="M46 300q4-110 54-128q50 18 54 128" />
                <path d="M100 172v40M86 196q14 10 28 0" opacity=".6" />
                <path d="M90 105q3-2 6 0M104 105q3-2 6 0M94 118q6 4 12 0" opacity=".7" />
              </svg>
              <figcaption className="relative mb-4 font-display text-xs uppercase tracking-[0.35em] text-gold-light">
                {PRACTITIONER.name}
              </figcaption>
            </div>
          </div>
        </motion.figure>

        <motion.div {...deal(1)} className="space-y-5 text-parchment/90">
          <p className="font-accent text-2xl italic leading-snug text-gold-light">
            « Je ne vois pas l'avenir. J'écoute ce qui, en toi, cherche déjà à se dire. »
          </p>
          <p>
            Je m'appelle {PRACTITIONER.name}. Enfant, je savais qui allait appeler avant que le téléphone sonne, et je
            sentais les pièces « lourdes » des maisons. Il m'a fallu des années pour accueillir cette sensibilité au lieu
            de la cacher.
          </p>
          <p>
            Formée au Reiki Usui (maître enseignante), à l'harmonisation énergétique et à la médiumnité auprès de
            plusieurs enseignant·es en France et en Angleterre, je reçois depuis douze ans dans mon cabinet lyonnais, et
            à distance partout ailleurs.
          </p>
          <p>
            Ma philosophie tient en peu de mots : <em className="text-gold-light">douceur, respect, liberté</em>. Je ne
            décide rien à ta place, je ne crée aucune dépendance. Une séance est un espace pour toi — tu en ressors avec
            tes propres clés.
          </p>
          <ul className="grid gap-3 pt-2 sm:grid-cols-3">
            {[
              ['12 ans', "d'accompagnement"],
              ['+ 2 000', 'séances données'],
              ['Lyon', '& à distance'],
            ].map(([a, b]) => (
              <li key={a} className="rounded-xl border border-gold/25 bg-night/50 px-4 py-3 text-center">
                <span className="block font-display text-xl text-gold-light">{a}</span>
                <span className="text-sm text-parchment/70">{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </TarotSection>
  );
}

export function Soins() {
  return (
    <TarotSection
      id="soins"
      numeral="II"
      title="Les Soins"
      kicker="La Papesse garde les savoirs du corps subtil"
      intro="Chaque soin est une carte à part entière. Tu peux venir avec une intention précise, ou simplement l'envie de te déposer : nous choisirons ensemble."
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SOINS.map((s, i) => (
          <motion.li key={s.name} {...deal(i)} className="group">
            <article className="tarot-frame flex h-full flex-col items-center px-5 pb-6 pt-6 text-center shadow-card transition duration-500 group-hover:-translate-y-2 group-hover:shadow-halo">
              <Numeral size="sm">{s.numeral}</Numeral>
              <Symbol name={s.symbol} className="my-4 h-24 w-24 text-gold transition duration-700 group-hover:scale-110 group-hover:text-gold-light" />
              <h3 className="font-display text-lg uppercase tracking-[0.15em] text-gold-light">{s.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-parchment/55">{s.duration}</p>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-parchment/85">{s.text}</p>
            </article>
          </motion.li>
        ))}
      </ul>
      <p className="mx-auto mt-10 max-w-2xl text-center text-sm italic text-parchment/60">
        Les soins énergétiques sont un accompagnement de bien-être. Ils ne remplacent en aucun cas un diagnostic, un
        traitement ou un suivi médical ou psychologique.
      </p>
    </TarotSection>
  );
}

export function Mediumnite() {
  return (
    <TarotSection
      id="mediumnite"
      numeral="III"
      title="La Médiumnité"
      kicker="L'Impératrice prête sa voix à ce qui murmure"
      from="right"
      intro="Une consultation de médiumnité est une conversation à trois : toi, moi, et ce qui souhaite se manifester. Je transmets ce que je reçois, avec tact, sans dramatiser ni enjoliver."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {MEDIUMNITE.map((m, i) => (
          <motion.article key={m.title} {...deal(i)} className="relative rounded-2xl border border-gold/25 bg-gradient-to-b from-amethyst/25 to-night/40 p-6 sm:p-8">
            <Symbol name={['eye', 'lantern', 'world'][i]} className="mb-4 h-14 w-14 text-gold" />
            <h3 className="font-display text-xl uppercase tracking-[0.12em] text-gold-light">{m.title}</h3>
            <p className="mt-3 text-parchment/85">{m.text}</p>
          </motion.article>
        ))}
      </div>

      <motion.div {...deal(3)} className="mt-10 grid items-center gap-6 rounded-2xl border border-bordeaux-light/40 bg-bordeaux/20 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
        <div>
          <h3 className="font-display text-lg uppercase tracking-[0.15em] text-gold-light">Comment se passe une séance ?</h3>
          <ol className="mt-4 space-y-2 text-parchment/85">
            {[
              'Un temps d\'accueil et de respiration, pour poser l\'intention.',
              'L\'ouverture : je me relie, avec ou sans cartes, selon ce qui vient.',
              'Les messages et la guidance, que nous explorons ensemble.',
              'La clôture, et un petit écrit pour garder la trace de ce qui a été dit.',
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="font-display text-gold">{['I', 'II', 'III', 'IV'][i]}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <button type="button" className="btn-gold justify-self-start md:justify-self-end" onClick={() => book('Le Soleil — Médiumnité')}>
          <Sparkle className="h-3 w-3" /> Consulter
        </button>
      </motion.div>
    </TarotSection>
  );
}

export function TarifsSection() {
  return (
    <TarotSection
      id="tarifs"
      numeral="IV"
      title="Les Tarifs"
      kicker="L'Empereur pose les choses clairement"
      intro="Cinq arcanes, cinq façons de se rencontrer. Les cartes sont face cachée : à toi de les retourner."
    >
      <Tarifs />
    </TarotSection>
  );
}

export function TemoignagesSection() {
  return (
    <TarotSection id="temoignages" numeral="V" title="Témoignages" kicker="Le Pape transmet la parole" from="right">
      <Testimonials />
    </TarotSection>
  );
}

export function Etoiles() {
  return (
    <TarotSection
      id="etoiles"
      numeral="VI"
      title="Les Étoiles"
      kicker="Les Amoureux : l'heure du choix"
      intro="Écris-moi quelques mots sur ce qui t'amène. Je te réponds personnellement sous 48 h pour fixer un rendez-vous."
    >
      <Contact />
    </TarotSection>
  );
}
