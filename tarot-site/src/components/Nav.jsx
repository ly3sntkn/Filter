import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV } from '../data/content';
import { Sparkle } from './Symbols';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
        scrolled ? 'border-b border-gold/15 bg-night/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8" aria-label="Navigation principale">
        <a href="#hero" className="group flex items-center gap-2 font-display text-sm uppercase tracking-[0.3em] text-gold-light">
          <Sparkle className="h-3.5 w-3.5 text-gold transition group-hover:rotate-45" />
          Séléné
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map(({ id, numeral, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`group flex items-baseline gap-1.5 rounded-full px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.18em] transition ${
                  active === id ? 'text-gold-light' : 'text-parchment/65 hover:text-gold-light'
                }`}
              >
                <span className="font-display text-gold">{numeral}</span>
                <span className="font-display">{label.replace(/^(Le|La|Les) /, '')}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#etoiles" className="btn-gold hidden !px-5 !py-2 !text-[0.65rem] sm:inline-flex">
            Réserver
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-light lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M7 12h10M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-gold/15 bg-night/95 backdrop-blur-md lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 px-5 py-5 sm:grid-cols-3">
              {NAV.map(({ id, numeral, label }, i) => (
                <motion.li key={id} initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0, transition: { delay: i * 0.04 } }}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg border border-gold/25 px-3 py-3 font-display text-xs uppercase tracking-[0.15em] text-parchment hover:border-gold"
                  >
                    <span className="w-7 text-gold">{numeral}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
