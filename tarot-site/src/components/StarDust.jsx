import { useEffect, useRef } from 'react';

/** Poussière d'étoiles qui flotte en arrière-plan (canvas 2D, très léger). */
export default function StarDust({ reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, dpr, raf, stars;
    const small = window.matchMedia('(max-width: 767px)').matches;
    const COUNT = small ? 55 : 130;
    const COLORS = ['230,201,128', '237,227,204', '140,107,192', '201,162,75'];

    const make = () =>
      Array.from({ length: COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.2,
        vy: -(Math.random() * 0.12 + 0.02),
        vx: (Math.random() - 0.5) * 0.05,
        tw: Math.random() * Math.PI * 2,
        ts: Math.random() * 0.02 + 0.005,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        big: Math.random() < 0.06,
      }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = make();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(s.tw));
        ctx.fillStyle = `rgba(${s.c},${a})`;
        if (s.big) {
          // petite étoile à 4 branches
          const k = s.r * 4;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - k);
          ctx.quadraticCurveTo(s.x, s.y, s.x + k, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + k);
          ctx.quadraticCurveTo(s.x, s.y, s.x - k, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - k);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        s.tw += s.ts;
        if (s.y < -5) { s.y = h + 5; s.x = Math.random() * w; }
        if (s.x < -5) s.x = w + 5;
        if (s.x > w + 5) s.x = -5;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    resize();
    if (reduced) draw();
    else raf = requestAnimationFrame(tick);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />;
}
