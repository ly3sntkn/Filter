import { PRACTITIONER } from '../data/content';
import { Divider } from './Symbols';

export default function Footer() {
  return (
    <footer className="relative z-10 px-5 pb-24 pt-10 text-center text-sm text-parchment/55">
      <Divider className="mb-6" />
      <p className="font-display uppercase tracking-[0.3em] text-gold/80">Les Arcanes de Séléné</p>
      <p className="mt-2">
        {PRACTITIONER.name} · Praticienne en soins énergétiques & médium · {PRACTITIONER.city}
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-parchment/45">
        Les soins énergétiques et la médiumnité relèvent du bien-être et de l'accompagnement personnel. Ils ne
        constituent ni un acte médical ni un acte thérapeutique et ne se substituent jamais à l'avis d'un médecin ou
        d'un professionnel de santé. Les messages reçus sont des pistes de réflexion, pas des certitudes.
      </p>
      <p className="mt-4 text-xs text-parchment/40">© {new Date().getFullYear()} · Mentions légales · Confidentialité</p>
    </footer>
  );
}
