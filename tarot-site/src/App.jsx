import { MotionConfig } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import StarDust from './components/StarDust';
import Cursor from './components/Cursor';
import SoundToggle from './components/SoundToggle';
import Footer from './components/Footer';
import { Etoiles, LeFou, Mediumnite, Praticienne, Soins, TarifsSection, TemoignagesSection } from './components/Sections';
import { useFinePointer, usePrefersReducedMotion } from './lib/hooks';
import { SoundProvider } from './lib/sound';

export default function App() {
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();

  return (
    <SoundProvider>
      <MotionConfig reducedMotion="user">
        <a href="#le-fou" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-night">
          Aller au contenu
        </a>
        <StarDust reduced={reduced} />
        <div className="paper-grain" aria-hidden="true" />
        {fine && !reduced && <Cursor />}
        <Nav />
        <main className="relative z-10">
          <Hero reduced={reduced} />
          <LeFou />
          <Praticienne />
          <Soins />
          <Mediumnite />
          <TarifsSection />
          <TemoignagesSection />
          <Etoiles />
        </main>
        <Footer />
        <SoundToggle />
      </MotionConfig>
    </SoundProvider>
  );
}
