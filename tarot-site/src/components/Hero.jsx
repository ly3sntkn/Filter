import { MorphSlot } from './Morph';
import { PRACTITIONER } from '../data/content';

export default function Hero() {
  return (
    <section id="hero" className="page pb-[clamp(3rem,2rem+4vw,6rem)] pt-[clamp(6rem,5rem+3vw,8.5rem)]">
      <div className="grid min-h-[calc(100svh-9rem)] grid-cols-[minmax(0,1fr)] content-center gap-x-10 gap-y-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="md:col-start-1 md:row-start-1 md:self-end">
          <p className="t-small text-ink-soft">
            {PRACTITIONER.name} — soins énergétiques & médiumnité, à {PRACTITIONER.city} et à distance
          </p>
          <h1 className="t-display mt-6">
            Laisse <em>l'invisible</em> te parler
          </h1>
        </div>
        <div className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
          <MorphSlot shape="blob" className="mx-auto w-[min(100%,26rem,46svh)] md:w-full md:max-w-[30rem]" />
        </div>
        <div className="md:col-start-1 md:row-start-2 md:self-start">
          <p className="t-lead max-w-[30ch]">
            Des soins pour te déposer, des messages pour t'éclairer. <em>Rien d'imposé</em>, tout à accueillir.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#tirage" className="btn">
              Tirer ma carte
            </a>
            <a href="#tarifs" className="btn-line">
              Voir les tarifs
            </a>
          </div>
        </div>
      </div>
      <dl className="rule mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 pt-4 sm:grid-cols-3">
        {[
          ['Cabinet', 'Vieux-Lyon, du mardi au samedi'],
          ['À distance', 'Visio ou téléphone, en soirée aussi'],
          ['Première séance', 'Un échange préalable offert'],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-col">
            <dt className="font-serif italic text-brick">{k}</dt>
            <dd className="m-0 t-small text-ink-soft">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
