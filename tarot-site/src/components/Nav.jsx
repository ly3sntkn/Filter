import { useEffect, useState } from 'react';
import { NAV } from '../data/content';
import SoundToggle from './SoundToggle';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: '-45% 0px -50% 0px',
    });
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/15 bg-paper">
      <nav className="page flex min-h-[3.75rem] items-center justify-between gap-4" aria-label="Navigation principale">
        <a href="#hero" className="flex min-h-[2.75rem] items-center font-serif text-[1.2rem] italic leading-none">
          Séléné Valmont
        </a>
        <ul className="m-0 hidden list-none items-center p-0 xl:flex">
          {NAV.map(({ id, numeral, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`flex min-h-[2.75rem] items-center gap-1.5 px-2.5 text-[0.9rem] transition-colors hover:text-brick ${active === id ? 'text-brick' : ''}`}
              >
                <span className="numeral text-brick">{numeral}</span>
                {label.replace(/^(Le |La |Les )/, '')}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <SoundToggle />
          <a href="#etoiles" className="btn hidden !min-h-[2.75rem] !px-4 sm:inline-flex">
            Réserver
          </a>
          <button
            type="button"
            className="icon-btn xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div id="menu-mobile" className="max-h-[calc(100dvh-3.75rem)] overflow-y-auto border-t border-ink/15 bg-paper xl:hidden">
          <ul className="page m-0 list-none py-2">
            {NAV.map(({ id, numeral, label }) => (
              <li key={id} className="rule first:border-t-0">
                <a href={`#${id}`} onClick={() => setOpen(false)} className="grid min-h-[3.25rem] grid-cols-[3rem_minmax(0,1fr)] items-center font-serif text-xl">
                  <span className="numeral text-brick">{numeral}</span>
                  {label}
                </a>
              </li>
            ))}
            <li className="rule pb-3 pt-4 sm:hidden">
              <a href="#etoiles" onClick={() => setOpen(false)} className="btn w-full">
                Réserver
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
