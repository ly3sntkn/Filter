import { createContext, useCallback, useContext, useRef, useState } from 'react';

/**
 * Sons synthétisés via Web Audio (aucun fichier à charger).
 * Coupés par défaut : rien ne joue tant que la visiteuse n'a pas activé le son.
 */
const SoundCtx = createContext({ enabled: false, toggle: () => {}, play: () => {} });

function strike(ctx, partials, { duration, gain }) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(gain, now + 0.02);
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  master.connect(ctx.destination);
  partials.forEach(([freq, amp, detune = 0]) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.detune.value = detune;
    g.gain.value = amp;
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.1);
  });
}

const SOUNDS = {
  // Bol tibétain : partiels inharmoniques légèrement désaccordés (battements)
  bowl: (ctx) =>
    strike(ctx, [[196, 0.6], [196, 0.4, 6], [532, 0.25], [1004, 0.12], [1620, 0.05]], { duration: 5, gain: 0.18 }),
  // Carillon : notes claires et brèves
  chime: (ctx) => {
    const notes = [1318.5, 1760, 2093];
    const n = notes[Math.floor(Math.random() * notes.length)];
    strike(ctx, [[n, 0.5], [n * 2.76, 0.12], [n * 5.4, 0.04]], { duration: 1.8, gain: 0.07 });
  },
};

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef(null);

  const toggle = useCallback(() => {
    setEnabled((on) => {
      const next = !on;
      if (next) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC && !ctxRef.current) ctxRef.current = new AC();
        ctxRef.current?.resume();
        if (ctxRef.current) SOUNDS.chime(ctxRef.current);
      }
      return next;
    });
  }, []);

  const play = useCallback(
    (name) => {
      if (!enabled || !ctxRef.current) return;
      SOUNDS[name]?.(ctxRef.current);
    },
    [enabled],
  );

  return <SoundCtx.Provider value={{ enabled, toggle, play }}>{children}</SoundCtx.Provider>;
}

export const useSound = () => useContext(SoundCtx);
