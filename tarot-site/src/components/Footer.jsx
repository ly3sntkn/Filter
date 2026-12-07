import { PRACTITIONER } from '../data/content';

export default function Footer() {
  return (
    <footer className="page relative z-10 pb-24 pt-4">
      <div className="rule grid gap-6 pt-6 md:grid-cols-[minmax(0,2fr)_minmax(0,6fr)_minmax(0,4fr)]">
        <p className="numeral text-3xl text-brick" aria-hidden="true">
          XXI
        </p>
        <div>
          <p className="font-serif text-2xl italic">Les arcanes de Séléné</p>
          <p className="t-small mt-1 text-ink-soft">
            {PRACTITIONER.name}, praticienne en soins énergétiques et médium, {PRACTITIONER.city}.
          </p>
        </div>
        <p className="t-small text-ink-soft">
          Les soins énergétiques et la médiumnité relèvent du bien-être et de l'accompagnement personnel. Ils ne
          constituent ni un acte médical ni un acte thérapeutique et ne remplacent jamais l'avis d'un professionnel de
          santé.
        </p>
      </div>
      <p className="t-small mt-8 text-ink-soft">© {new Date().getFullYear()} · Mentions légales · Confidentialité</p>
    </footer>
  );
}
