import { useSound } from '../lib/sound';

export default function SoundToggle() {
  const { enabled, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Couper les sons' : 'Activer les sons (carillon, bol tibétain)'}
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-night/80 text-gold-light backdrop-blur transition hover:border-gold hover:shadow-[0_0_24px_rgba(201,162,75,.45)]"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        {/* bol tibétain */}
        <path d="M3 11h18a9 6 0 0 1-18 0z" />
        <path d="M9 20h6" />
        {enabled ? (
          <>
            <path d="M8 7q1-2 0-4M12 7q1-2 0-4M16 7q1-2 0-4" />
          </>
        ) : (
          <path d="M4 3l16 16" />
        )}
      </svg>
      {enabled && <span className="absolute inset-0 animate-ping rounded-full border border-gold/30" aria-hidden="true" />}
    </button>
  );
}
