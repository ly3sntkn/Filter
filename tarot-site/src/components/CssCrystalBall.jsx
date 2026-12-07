/**
 * Boule de cristal en CSS pur : affichée pendant le chargement de la 3D,
 * si WebGL est indisponible, ou si la visiteuse préfère réduire les animations.
 */
export default function CssCrystalBall({ open }) {
  return (
    <div className="relative mx-auto flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="relative" style={{ width: '58%', aspectRatio: '1 / 1.32' }}>
        <div
          className="absolute left-0 right-0 top-0 aspect-square overflow-hidden rounded-full"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(255,214,140,${open ? 0.9 : 0.35}) 0%, rgba(140,107,192,.55) ${open ? 30 : 22}%, rgba(46,28,77,.85) 62%, rgba(110,26,43,.5) 85%, rgba(230,201,128,.6) 100%)`,
            boxShadow: '0 0 80px rgba(140,107,192,.45), inset 0 0 40px rgba(230,201,128,.25)',
            transition: 'background 1.5s ease',
          }}
        >
          <span className="absolute left-[18%] top-[14%] h-[18%] w-[28%] rotate-[-30deg] rounded-full bg-white/25 blur-md" />
          <span className="absolute inset-[12%] animate-spinslow rounded-full opacity-60" style={{ background: 'conic-gradient(from 0deg, transparent, rgba(200,160,255,.45), transparent 40%, rgba(230,201,128,.3), transparent 70%)', filter: 'blur(14px)' }} />
        </div>
        <div
          className="absolute bottom-0 left-1/2 h-[26%] w-[86%] -translate-x-1/2"
          style={{
            clipPath: 'polygon(28% 0, 72% 0, 66% 40%, 100% 82%, 100% 100%, 0 100%, 0 82%, 34% 40%)',
            background: 'linear-gradient(90deg, #8E6F2C, #E6C980 40%, #C9A24B 60%, #8E6F2C)',
          }}
        />
      </div>
    </div>
  );
}
