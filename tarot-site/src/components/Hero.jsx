import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CssCrystalBall from './CssCrystalBall';
import { Sparkle } from './Symbols';
import { hasWebGL, isLiteDevice } from '../lib/hooks';
import { useSound } from '../lib/sound';

// La 3D (three.js) est chargée à part, après le premier affichage.
const CrystalScene = lazy(() => import('../three/CrystalScene'));

const TITLE = "Laisse l'invisible te parler";

export default function Hero({ reduced }) {
  const [open, setOpen] = useState(false);
  const [use3D, setUse3D] = useState(false);
  const [inView, setInView] = useState(true);
  const [lite] = useState(isLiteDevice);
  const sectionRef = useRef(null);
  const { play } = useSound();

  // Charge la 3D quand le navigateur est disponible (et seulement si c'est pertinent)
  useEffect(() => {
    if (reduced || !hasWebGL()) return;
    const start = () => setUse3D(true);
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 400);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, [reduced]);

  // Met la 3D en pause quand le hero sort de l'écran
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  // Le scroll ouvre aussi la boule
  useEffect(() => {
    if (open) return;
    const onScroll = () => window.scrollY > 40 && setOpen(true);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => {
    if (open) play('bowl');
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // iOS : le gyroscope demande une autorisation, à solliciter lors d'un geste
  const askGyro = () => {
    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') DOE.requestPermission().catch(() => {});
  };

  const reveal = () => {
    askGyro();
    setOpen(true);
  };

  const draw = () => {
    setOpen(true);
    document.getElementById('tirage')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-12 pt-20 sm:pb-16 sm:pt-24"
      onPointerDown={askGyro}
    >
      {/* halo derrière la boule */}
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-[2000ms]"
        style={{
          background: 'radial-gradient(circle, rgba(91,58,140,.45), rgba(110,26,43,.15) 45%, transparent 70%)',
          opacity: open ? 1 : 0.7,
        }}
        aria-hidden="true"
      />

      <p className="relative z-10 text-center font-display text-[0.7rem] uppercase tracking-[0.45em] text-gold/90 sm:text-xs">
        Séléné Valmont · Soins énergétiques & médiumnité
      </p>

      <button
        type="button"
        onClick={reveal}
        aria-label={open ? 'La boule de cristal est ouverte' : 'Toucher la boule de cristal pour révéler le message'}
        className="relative z-10 mt-2 aspect-square w-[min(88vw,50svh,560px)] sm:w-[min(88vw,58vh,560px)] rounded-full"
      >
        {use3D ? (
          <Suspense fallback={<CssCrystalBall open={open} />}>
            <CrystalScene open={open} lite={lite} active={inView} />
          </Suspense>
        ) : (
          <CssCrystalBall open={open} />
        )}
      </button>

      <div className="relative z-10 -mt-2 flex min-h-[7.5rem] flex-col items-center text-center sm:min-h-[9rem]">
        <h1 className="sr-only">{TITLE} — Séléné Valmont, soins énergétiques et médiumnité</h1>
        <AnimatePresence mode="wait">
          {open ? (
            <motion.p
              key="title"
              aria-hidden="true"
              className="font-display text-[1.9rem] font-semibold uppercase leading-tight tracking-[0.08em] sm:text-5xl md:text-6xl"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.25 } } }}
            >
              {TITLE.split(' ').map((word, wi) => (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {word.split('').map((ch, i) => (
                    <motion.span
                      key={i}
                      className="inline-block text-gold-light [text-shadow:0_0_28px_rgba(201,162,75,.6)]"
                      variants={{
                        hidden: { opacity: 0, y: -60, scale: 0.4, filter: 'blur(12px)' },
                        show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { type: 'spring', stiffness: 90, damping: 14 } },
                      }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                  {' '}
                </span>
              ))}
            </motion.p>
          ) : (
            <motion.p
              key="hint"
              className="mt-4 flex items-center gap-2 font-accent text-lg italic text-parchment/75 sm:text-xl"
              exit={{ opacity: 0, y: -10 }}
            >
              <Sparkle className="h-3 w-3 animate-pulse text-gold" />
              Effleure la boule… puis touche-la pour l'éveiller
              <Sparkle className="h-3 w-3 animate-pulse text-gold" />
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="relative z-10 mt-6 flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <button type="button" onClick={draw} className="btn-gold">
          <Sparkle className="h-3.5 w-3.5" />
          Tirer ma carte
          <Sparkle className="h-3.5 w-3.5" />
        </button>
        <a href="#le-fou" className="group flex flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.4em] text-parchment/60 hover:text-gold-light">
          Descendre dans le jeu
          <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent transition-all group-hover:h-14" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
