import { useSound } from '../lib/sound';

export default function SoundToggle() {
  const { enabled, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Couper le son' : 'Activer le son (bol tibétain, carillon)'}
      className="inline-flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center gap-2 rounded-[2px] border border-ink/60 px-3 text-[0.875rem] transition-colors hover:bg-ink hover:text-paper"
    >
      <span className={`h-2 w-2 rounded-full ${enabled ? 'bg-brick' : 'border border-ink'}`} aria-hidden="true" />
      <span>Son</span>
    </button>
  );
}
