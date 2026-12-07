import Nav from './components/Nav';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { MorphProvider } from './components/Morph';
import { Etoiles, LeFou, Mediumnite, Praticienne, Soins, TarifsSection, TemoignagesSection } from './components/Sections';
import { usePrefersReducedMotion } from './lib/hooks';
import { SoundProvider } from './lib/sound';

export default function App() {
  const reduced = usePrefersReducedMotion();
  return (
    <SoundProvider>
      <MorphProvider reduced={reduced}>
        <a href="#le-fou" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper">
          Aller au contenu
        </a>
        <div className="grain" aria-hidden="true" />
        <Nav />
        <main className="relative z-10">
          <Hero />
          <LeFou />
          <Praticienne />
          <Soins />
          <Mediumnite />
          <TarifsSection />
          <TemoignagesSection />
          <Etoiles />
        </main>
        <Footer />
      </MorphProvider>
    </SoundProvider>
  );
}
