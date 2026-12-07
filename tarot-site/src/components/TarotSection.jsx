import { motion } from 'framer-motion';
import { Corners, Numeral } from './Ornaments';
import { Divider } from './Symbols';

/**
 * Chaque section du site est une grande carte de tarot.
 * Elle est « distribuée » à l'écran quand on l'atteint : elle glisse du paquet, pivote et se pose.
 */
export default function TarotSection({ id, numeral, title, kicker, intro, from = 'left', children, className = '' }) {
  const dir = from === 'left' ? -1 : 1;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative scroll-mt-20 px-4 py-16 sm:px-6 md:py-24 ${className}`}>
      <motion.div
        initial={{ opacity: 0, x: dir * 80, y: 120, rotate: dir * -5, rotateY: dir * 18, scale: 0.92 }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, rotateY: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ type: 'spring', stiffness: 55, damping: 17, mass: 1.1 }}
        style={{ transformPerspective: 1600 }}
        className="tarot-frame mx-auto max-w-6xl px-5 pb-12 pt-12 shadow-card sm:px-10 md:px-16 md:pb-16"
      >
        <Corners />
        <header className="mb-10 flex flex-col items-center text-center md:mb-14">
          <Numeral size="lg">{numeral}</Numeral>
          {kicker && (
            <p className="mt-5 font-accent text-lg italic text-gold-light/90 sm:text-xl">{kicker}</p>
          )}
          <h2 id={`${id}-title`} className="mt-2 text-3xl font-semibold uppercase sm:text-4xl md:text-5xl">
            <span className="gold-text">{title}</span>
          </h2>
          <Divider className="mt-5" />
          {intro && <p className="mt-6 max-w-2xl text-parchment/85">{intro}</p>}
        </header>
        {children}
      </motion.div>
    </section>
  );
}
