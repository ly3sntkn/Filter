import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRACTITIONER, TARIFS } from '../data/content';
import { BOOK_EVENT } from '../lib/booking';
import { useSound } from '../lib/sound';
import Symbol, { Sparkle } from './Symbols';

const OPTIONS = [...TARIFS.map((t) => `${t.arcane} — ${t.prestation}`), 'Médiumnité', 'Je ne sais pas encore'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', prestation: OPTIONS[3], mode: 'Au cabinet', message: '' });
  const [sent, setSent] = useState(false);
  const [flash, setFlash] = useState(false);
  const nameRef = useRef(null);
  const { play } = useSound();

  // Pré-remplissage quand on clique sur « Réserver cette carte » ou « En parler en consultation »
  useEffect(() => {
    const onBook = (e) => {
      const { prestation, message } = e.detail;
      const match = OPTIONS.find((o) => o === prestation) ?? OPTIONS.find((o) => o.includes(prestation)) ?? 'Médiumnité';
      setForm((f) => ({ ...f, prestation: match, message: message || f.message }));
      setSent(false);
      setFlash(true);
      setTimeout(() => setFlash(false), 1600);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 900);
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    // Sans backend : on prépare un e-mail. Branchez ici Formspree, Netlify Forms ou votre API.
    const body = `Bonjour Séléné,\n\n${form.message}\n\nPrestation : ${form.prestation}\nFormat : ${form.mode}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${PRACTITIONER.email}?subject=${encodeURIComponent(`Demande de séance — ${form.prestation}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    play('bowl');
  };

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-gold/40 bg-amethyst/20 p-10 text-center"
            role="status"
          >
            <Symbol name="star" className="h-24 w-24 text-gold" />
            <p className="mt-4 font-display text-xl uppercase tracking-[0.2em] text-gold-light">Ta carte est posée</p>
            <p className="mt-3 text-parchment/85">
              Ton logiciel de messagerie vient de s'ouvrir avec ta demande. Envoie-la, et je te réponds sous 48 h. À très
              vite sous les étoiles.
            </p>
            <button type="button" className="btn-ghost mt-6" onClick={() => setSent(false)}>
              Écrire une autre demande
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            className={`space-y-5 rounded-2xl p-1 transition-shadow duration-700 ${flash ? 'shadow-halo' : ''}`}
            exit={{ opacity: 0, rotateY: -90 }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-display text-xs uppercase tracking-[0.2em] text-gold-light">Ton prénom</span>
                <input ref={nameRef} required autoComplete="given-name" className="field" value={form.name} onChange={set('name')} placeholder="Camille" />
              </label>
              <label className="block">
                <span className="mb-1.5 block font-display text-xs uppercase tracking-[0.2em] text-gold-light">Ton e-mail</span>
                <input required type="email" autoComplete="email" className="field" value={form.email} onChange={set('email')} placeholder="toi@exemple.fr" />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block font-display text-xs uppercase tracking-[0.2em] text-gold-light">La carte choisie</span>
              <select className="field" value={form.prestation} onChange={set('prestation')}>
                {OPTIONS.map((o) => (
                  <option key={o} value={o} className="bg-night">
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend className="mb-2 font-display text-xs uppercase tracking-[0.2em] text-gold-light">Format</legend>
              <div className="flex flex-wrap gap-3">
                {['Au cabinet', 'À distance'].map((m) => (
                  <label key={m} className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition ${form.mode === m ? 'border-gold bg-gold/15 text-gold-light' : 'border-gold/30 text-parchment/75 hover:border-gold/60'}`}>
                    <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={set('mode')} className="sr-only" />
                    {m}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="mb-1.5 block font-display text-xs uppercase tracking-[0.2em] text-gold-light">Ce qui t'amène</span>
              <textarea rows={5} className="field resize-y" value={form.message} onChange={set('message')} placeholder="Quelques mots suffisent. Tes disponibilités aussi, si tu veux." />
            </label>
            <p className="text-xs text-parchment/55">
              Tes informations servent uniquement à te répondre. Elles ne sont ni stockées sur ce site, ni partagées.
            </p>
            <button type="submit" className="btn-gold w-full sm:w-auto">
              <Sparkle className="h-3 w-3" /> Envoyer ma demande
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <aside className="space-y-6 text-parchment/85">
        <div className="rounded-2xl border border-gold/25 bg-night/50 p-6">
          <h3 className="font-display text-sm uppercase tracking-[0.25em] text-gold-light">Le cabinet</h3>
          <p className="mt-3">
            12 rue des Astres, 69005 {PRACTITIONER.city}
            <br />
            <span className="text-parchment/60">Vieux-Lyon · métro Saint-Jean</span>
          </p>
          <p className="mt-3 text-parchment/70">Du mardi au samedi, 10 h – 19 h. Séances à distance aussi en soirée.</p>
        </div>
        <div className="rounded-2xl border border-gold/25 bg-night/50 p-6">
          <h3 className="font-display text-sm uppercase tracking-[0.25em] text-gold-light">Directement</h3>
          <ul className="mt-3 space-y-2">
            <li>
              <a className="underline decoration-gold/40 underline-offset-4 hover:text-gold-light" href={`mailto:${PRACTITIONER.email}`}>
                {PRACTITIONER.email}
              </a>
            </li>
            <li>
              <a className="underline decoration-gold/40 underline-offset-4 hover:text-gold-light" href={`tel:${PRACTITIONER.phone.replace(/\s/g, '')}`}>
                {PRACTITIONER.phone}
              </a>
            </li>
            <li className="text-parchment/70">Instagram : {PRACTITIONER.instagram}</li>
          </ul>
        </div>
        <p className="font-accent text-lg italic text-gold-light/80">
          « Il n'y a pas de mauvaise question. Seulement des questions qui attendaient le bon moment. »
        </p>
      </aside>
    </div>
  );
}
