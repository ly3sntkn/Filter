import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { StaticForm } from './Engraving';
import { hasWebGL, isLiteDevice } from '../lib/hooks';

const MorphCtx = createContext({ staticMode: true });

/**
 * Couche 3D : un canvas fixe, transparent, qui ne capte aucun événement.
 * La forme se pose sur les emplacements <MorphSlot> de la page.
 */
export function MorphProvider({ reduced, children }) {
  const canvasRef = useRef(null);
  const [staticMode, setStatic] = useState(true);

  useEffect(() => {
    if (reduced || !hasWebGL()) {
      setStatic(true);
      return;
    }
    setStatic(false);
    let dispose = () => {};
    let cancelled = false;
    const boot = () =>
      import('../three/liquid.js').then(({ createLiquid }) => {
        if (cancelled || !canvasRef.current) return;
        dispose = createLiquid(canvasRef.current, { lite: isLiteDevice(), onFail: () => setStatic(true) });
      }).catch(() => setStatic(true));
    const idle = window.requestIdleCallback ? window.requestIdleCallback(boot, { timeout: 900 }) : setTimeout(boot, 200);
    return () => {
      cancelled = true;
      window.cancelIdleCallback ? window.cancelIdleCallback(idle) : clearTimeout(idle);
      dispose();
    };
  }, [reduced]);

  return (
    <MorphCtx.Provider value={{ staticMode }}>
      {!staticMode && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-0 h-full w-full"
          style={{ touchAction: 'pan-y' }}
          aria-hidden="true"
        />
      )}
      {children}
    </MorphCtx.Provider>
  );
}

/** Emplacement réservé dans la mise en page. En mode statique, il affiche une gravure. */
export function MorphSlot({ shape, className = '', hideStatic = false }) {
  const { staticMode } = useContext(MorphCtx);
  return (
    <div data-morph-slot={shape} className={`aspect-square ${className.includes("absolute") ? "" : "relative"} ${className}`} aria-hidden="true">
      {staticMode && !hideStatic && <StaticForm shape={shape} />}
    </div>
  );
}
