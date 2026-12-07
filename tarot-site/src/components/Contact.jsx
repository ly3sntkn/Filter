import { useEffect, useRef, useState } from 'react';
import { PRACTITIONER, TARIFS } from '../data/content';
import { BOOK_EVENT } from '../lib/booking';
import { useSound } from '../lib/sound';

const OPTIONS = [...TARIFS.map((t) => `${t.arcane} — ${t.prestation}`), 'Médiumnité', 'Je ne sais pas encore'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', prestation: OPTIONS[3], mode: 'Au cabinet', message: '' });
  const [sent, setSent] = useState(false);
  const [flash, setFlash] = useState(false);
  const nameRef = useRef(null);
  const { play } = useSound();

  // Pré-remplissage depuis « Réserver cette carte » ou « En parler en consultation »
  useEffect(() => {
    const onBook = (e) => {
      const { prestation, message } = e.detail;
      const match = OPTIONS.find((o) => o === prestation) ?? OPTIONS.find((o) => o.includes(prestation)) ?? 'Médiumnité';
      setForm((f) => ({ ...f, prestation: match, message: message || f.message }));
      setSent(false);
      setFlash(true);
      setTimeout(() => setFlash(false), 1400);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener(BOOK_EVENT, onBook);
    return () => window.removeEventListener(BOOK_EVENT, onBook);
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    // Sans backend : on prépare un e-mail. Branchez ici Formspree, Netlify Forms ou votre API.
    const body = `Bonjour Séléné,\n\n${form.message}\n\nPrestation : ${form.prestation}\nFormat : ${form.mode}\n\n${form.name}\n${form.email}`;
    try {
      window.location.href = `mailto:${PRACTITIONER.email}?subject=${encodeURIComponent(`Demande de séance — ${form.prestation}`)}&body=${encodeURIComponent(body)}`;
    } catch {
      /* la messagerie n'a pas pu s'ouvrir : l'adresse reste affichée */
    }
    setSent(true);
    play('bowl');
  };

  const label = 't-small mb-1 block text-ink-soft';

  return (
    <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,6fr)_minmax(0,4fr)] md:gap-8">
      <p className="t-lead md:col-span-3 md:col-start-2 lg:col-span-2 lg:col-start-2">
        Écris-moi quelques mots sur ce qui t'amène. Je te réponds personnellement sous 48 h pour fixer un rendez-vous.
      </p>
      <div className="md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-2">
        {sent ? (
          <div className="rule pt-6" role="status">
            <p className="t-h3">Ta carte est posée.</p>
            <p className="mt-3 max-w-[52ch] text-ink-soft">
              Ta messagerie devrait s'ouvrir avec ta demande prête à partir. Si rien ne s'est ouvert, écris simplement à{' '}
              <span className="font-medium text-ink">{PRACTITIONER.email}</span> : je te réponds sous 48 h.
            </p>
            <button type="button" className="btn-line mt-6" onClick={() => setSent(false)}>
              Modifier ma demande
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className={`space-y-7 transition-colors duration-500 ${flash ? 'bg-brick/10' : ''}`}>
            <div className="grid gap-7 sm:grid-cols-2 sm:gap-6">
              <label className="block">
                <span className={label}>Ton prénom</span>
                <input ref={nameRef} id="f-name" required autoComplete="given-name" className="field" value={form.name} onChange={set('name')} />
              </label>
              <label className="block">
                <span className={label}>Ton e-mail</span>
                <input id="f-email" required type="email" autoComplete="email" className="field" value={form.email} onChange={set('email')} />
              </label>
            </div>
            <label className="block">
              <span className={label}>La carte choisie</span>
              <select id="f-prestation" className="field" value={form.prestation} onChange={set('prestation')}>
                {OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <fieldset className="m-0 border-0 p-0">
              <legend className={label}>Format</legend>
              <div className="mt-1 flex flex-wrap gap-2">
                {['Au cabinet', 'À distance'].map((m) => (
                  <label
                    key={m}
                    className={`inline-flex min-h-[2.875rem] cursor-pointer items-center rounded-[2px] border px-5 text-[0.95rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brick ${
                      form.mode === m ? 'border-ink bg-ink text-paper' : 'border-ink/40 hover:border-ink'
                    }`}
                  >
                    <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={set('mode')} className="sr-only" />
                    {m}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className={label}>Ce qui t'amène</span>
              <textarea id="f-message" rows={4} className="field resize-y" value={form.message} onChange={set('message')} placeholder="Quelques mots suffisent. Tes disponibilités aussi, si tu veux." />
            </label>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="submit" className="btn">
                Envoyer ma demande
              </button>
              <p className="t-small max-w-[36ch] text-ink-soft">Tes informations servent uniquement à te répondre.</p>
            </div>
          </form>
        )}
      </div>
      <aside className="md:col-span-3 md:col-start-2 lg:col-span-1 lg:col-start-3">
        <dl className="m-0">
          {[
            ['Le cabinet', <>12 rue des Astres, 69005 {PRACTITIONER.city}<br />Vieux-Lyon, métro Saint-Jean</>],
            ['Horaires', 'Du mardi au samedi, 10 h – 19 h. À distance, en soirée aussi.'],
            ['E-mail', <a className="link break-all" href={`mailto:${PRACTITIONER.email}`}>{PRACTITIONER.email}</a>],
            ['Téléphone', <a className="link whitespace-nowrap" href={`tel:${PRACTITIONER.phone.replace(/\s/g, '')}`}>{PRACTITIONER.phone}</a>],
            ['Instagram', PRACTITIONER.instagram],
          ].map(([k, v]) => (
            <div key={k} className="rule grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-4">
              <dt className="font-serif italic text-brick">{k}</dt>
              <dd className="m-0 t-small">{v}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
