import Engraving from './Engraving';
import { MorphSlot } from './Morph';
import Tirage from './Tirage';
import Tarifs from './Tarifs';
import Testimonials from './Testimonials';
import Contact from './Contact';
import { MEDIUMNITE, PRACTITIONER, SOINS } from '../data/content';
import { book } from '../lib/booking';

/** En-tête de section façon magazine : filet, grand numéro romain en italique, titre décalé. */
function SectionHead({ id, numeral, kicker, children }) {
  return (
    <header className="rule grid grid-cols-[minmax(0,1fr)] gap-x-8 pt-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,10fr)]">
      <p className="numeral text-[clamp(2.25rem,1.6rem+2.6vw,4.5rem)] leading-none text-brick" aria-hidden="true">
        {numeral}
      </p>
      <div className="mt-3 sm:mt-1">
        <p className="font-serif text-[1.1rem] italic text-ink-soft">{kicker}</p>
        <h2 id={`${id}-title`} className="t-h2 mt-3">
          {children}
        </h2>
      </div>
    </header>
  );
}

function Section({ id, className = '', children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`page relative py-[clamp(4rem,3rem+5vw,9rem)] ${className}`}>
      {children}
    </section>
  );
}

export function LeFou() {
  return (
    <Section id="le-fou">
      <SectionHead id="le-fou" numeral="0" kicker="Le Fou — tout voyage commence par un pas dans le vide">
        Commencer <em>sans savoir</em>
      </SectionHead>
      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)_minmax(0,5fr)] md:gap-8">
        <div className="hidden md:block" />
        <div className="space-y-5">
          <p className="t-lead">
            Le Fou n'a pas de numéro, ou plutôt : il a le zéro, celui de tous les possibles.
          </p>
          <p className="max-w-[60ch] text-ink-soft">
            Tu n'as pas besoin de savoir ce que tu cherches pour venir. Il suffit d'une curiosité, d'une fatigue, d'un
            pressentiment. Commençons par une carte.
          </p>
        </div>
        <MorphSlot shape="eye" className="mx-auto w-[min(100%,22rem)] md:mt-24" />
      </div>
      <div className="mt-16 md:mt-8">
        <Tirage />
      </div>
    </Section>
  );
}

function Portrait() {
  return (
    <figure className="m-0">
      <div className="aspect-[4/5] w-full border border-ink bg-paper-deep">
        <svg viewBox="0 0 200 250" className="h-full w-full text-ink" role="img" aria-label="Portrait gravé de Séléné Valmont">
          <defs>
            <pattern id="pp" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
              <line x1="0" y1="0" x2="0" y2="3" stroke="currentColor" strokeWidth=".8" />
            </pattern>
          </defs>
          <path d="M40 250q4-92 60-110q56 18 60 110z" fill="url(#pp)" />
          <path d="M40 250q4-92 60-110q56 18 60 110" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M72 92q0-40 28-40t28 40q0 34-28 40q-28-6-28-40z" fill="#F1EBDD" stroke="currentColor" strokeWidth="1.3" />
          <path d="M70 90q-10 70 16 92M130 90q10 70-16 92M72 74q28-30 56 0" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M86 96q4-3 8 0M106 96q4-3 8 0M93 115q7 4 14 0" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M100 140v30" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="100" cy="176" r="6" fill="#C2391F" />
          <path d="M34 40a20 20 0 1 0 12 36a16 16 0 1 1-12-36z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>
      <figcaption className="t-small mt-3 flex justify-between text-ink-soft">
        <span>{PRACTITIONER.name}</span>
        <span className="font-serif italic">pl. I</span>
      </figcaption>
    </figure>
  );
}

export function Praticienne() {
  return (
    <Section id="praticienne">
      <SectionHead id="praticienne" numeral="I" kicker="Le Bateleur pose ses outils sur la table">
        La <em>praticienne</em>
      </SectionHead>
      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,1fr)_minmax(0,6fr)]">
        <div className="mx-auto w-[min(100%,26rem)] md:mx-0 md:w-full">
          <Portrait />
        </div>
        <div className="hidden md:block" />
        <div className="space-y-5">
          <blockquote className="t-lead m-0 italic">
            « Je ne vois pas l'avenir. J'écoute ce qui, en toi, cherche déjà à se dire. »
          </blockquote>
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
            <p>
              Je m'appelle {PRACTITIONER.name}. Enfant, je savais qui allait appeler avant que le téléphone sonne, et je
              sentais les pièces « lourdes » des maisons. Il m'a fallu des années pour accueillir cette sensibilité au
              lieu de la cacher.
            </p>
            <p>
              Formée au Reiki Usui (maître enseignante), à l'harmonisation énergétique et à la médiumnité auprès de
              plusieurs enseignant·es en France et en Angleterre, je reçois depuis douze ans dans mon cabinet lyonnais,
              et à distance partout ailleurs.
            </p>
          </div>
          <p>
            Ma philosophie tient en peu de mots : <em className="font-serif">douceur, respect, liberté</em>. Je ne
            décide rien à ta place, je ne crée aucune dépendance. Une séance est un espace pour toi — tu en ressors avec
            tes propres clés.
          </p>
          <dl className="grid grid-cols-3 pt-4">
            {[
              ['12 ans', "d'accompagnement"],
              ['2 000+', 'séances données'],
              ['Lyon', '& à distance'],
            ].map(([a, b], i) => (
              <div key={a} className={`rule flex flex-col pt-3 ${i ? 'border-l border-l-ink/20 pl-3 sm:pl-5' : ''}`}>
                <dt className="t-small order-2 text-ink-soft">{b}</dt>
                <dd className="m-0 font-serif text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] leading-tight">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function Soins() {
  return (
    <Section id="soins">
      <SectionHead id="soins" numeral="II" kicker="La Papesse garde les savoirs du corps subtil">
        Les <em>soins</em>
      </SectionHead>
      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,1fr)_minmax(0,4fr)]">
        <div className="md:col-start-3 md:row-start-1">
          <MorphSlot shape="hand" className="mx-auto w-[min(100%,20rem)] md:sticky md:top-28" />
        </div>
        <div className="md:col-start-1 md:row-start-1">
          <p className="t-lead max-w-[38ch]">
            Chaque soin est une carte à part entière. Tu peux venir avec une intention précise, ou simplement l'envie de
            te déposer : nous choisirons ensemble.
          </p>
          <ol className="mt-10">
            {SOINS.map((s) => (
              <li key={s.name} className="rule grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-7 sm:grid-cols-[3.5rem_minmax(0,1fr)_4.5rem] sm:gap-x-6">
                <span className="numeral pt-1 text-2xl text-brick">{s.numeral}</span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="t-h3">{s.name}</h3>
                    <span className="t-small whitespace-nowrap text-ink-soft">{s.duration}</span>
                  </div>
                  <p className="mt-2 max-w-[56ch] text-ink-soft">{s.text}</p>
                </div>
                <Engraving name={s.symbol} className="hidden h-[4.5rem] w-[4.5rem] text-ink sm:block" />
              </li>
            ))}
          </ol>
          <p className="t-small rule mt-0 max-w-[60ch] pt-5 text-ink-soft">
            Les soins énergétiques sont un accompagnement de bien-être. Ils ne remplacent en aucun cas un diagnostic, un
            traitement ou un suivi médical ou psychologique.
          </p>
        </div>
      </div>
    </Section>
  );
}

export function Mediumnite() {
  return (
    <Section id="mediumnite">
      <SectionHead id="mediumnite" numeral="III" kicker="L'Impératrice prête sa voix à ce qui murmure">
        La <em>médiumnité</em>
      </SectionHead>
      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,1fr)_minmax(0,7fr)]">
        <div>
          <MorphSlot shape="card" className="mx-auto w-[min(100%,20rem)] md:sticky md:top-28" />
        </div>
        <div className="hidden md:block" />
        <div>
          <p className="t-lead max-w-[40ch]">
            Une consultation est une conversation à trois : toi, moi, et ce qui souhaite se manifester. Je transmets ce
            que je reçois, avec tact, sans dramatiser ni enjoliver.
          </p>
          <div className="mt-10">
            {MEDIUMNITE.map((m, i) => (
              <article key={m.title} className="rule grid gap-x-6 py-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <h3 className="t-h3">
                  <span className="numeral mr-2 text-brick">{['i', 'ii', 'iii'][i]}.</span>
                  {m.title}
                </h3>
                <p className="mt-2 text-ink-soft lg:mt-1">{m.text}</p>
              </article>
            ))}
          </div>
          <div className="rule mt-0 pt-8">
            <h3 className="font-serif text-xl italic">Comment se passe une séance ?</h3>
            <ol className="mt-4 space-y-3">
              {[
                "Un temps d'accueil et de respiration, pour poser l'intention.",
                "L'ouverture : je me relie, avec ou sans cartes, selon ce qui vient.",
                'Les messages et la guidance, que nous explorons ensemble.',
                'La clôture, et un petit écrit pour garder la trace de ce qui a été dit.',
              ].map((step, i) => (
                <li key={step} className="grid grid-cols-[2.25rem_minmax(0,1fr)]">
                  <span className="numeral text-brick">{['I', 'II', 'III', 'IV'][i]}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <button type="button" className="btn mt-8" onClick={() => book('Le Soleil — Médiumnité')}>
              Prendre rendez-vous
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function TarifsSection() {
  return (
    <Section id="tarifs">
      <SectionHead id="tarifs" numeral="IV" kicker="L'Empereur pose les choses clairement">
        Les <em>tarifs</em>
      </SectionHead>
      <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,10fr)]">
        <div className="hidden sm:block" />
        <p className="max-w-[52ch] text-ink-soft">
          Cinq arcanes, cinq façons de se rencontrer. Les cartes sont posées face cachée :
          <span className="hidden [@media(hover:hover)]:inline"> survole-les pour les retourner.</span>
          <span className="[@media(hover:hover)]:hidden"> touche-les pour les retourner.</span>
        </p>
      </div>
      <Tarifs />
    </Section>
  );
}

export function TemoignagesSection() {
  return (
    <Section id="temoignages">
      <SectionHead id="temoignages" numeral="V" kicker="Le Pape transmet la parole">
        Ce qu'<em>elles et ils</em> en disent
      </SectionHead>
      <Testimonials />
    </Section>
  );
}

export function Etoiles() {
  return (
    <Section id="etoiles">
      <SectionHead id="etoiles" numeral="VI" kicker="Les Amoureux : l'heure du choix">
        Prendre <em>rendez-vous</em>
      </SectionHead>
      <Contact />
    </Section>
  );
}
