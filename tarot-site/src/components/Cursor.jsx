import { useEffect, useRef } from 'react';

/** Curseur étoile dorée + traînée lumineuse. Uniquement souris/trackpad, jamais en mouvement réduit. */
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    document.documentElement.classList.add('has-star-cursor');
    let w, h, dpr, raf;
    const mouse = { x: -100, y: -100, tx: -100, ty: -100, down: false, hover: false, visible: false };
    const trail = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.visible = true;
      mouse.hover = !!e.target.closest?.('a,button,[role="button"],label,select,input,textarea');
      for (let i = 0; i < 2; i++) {
        trail.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.6,
          vy: Math.random() * 0.6 + 0.1,
          life: 1,
          r: Math.random() * 1.8 + 0.6,
        });
      }
      if (trail.length > 120) trail.splice(0, trail.length - 120);
    };
    const onLeave = () => (mouse.visible = false);
    const onDown = () => (mouse.down = true);
    const onUp = () => (mouse.down = false);

    const drawStar = (x, y, R, rot) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rad = i % 2 ? R * 0.28 : R;
        ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.restore();
    };

    let rot = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.35;
      mouse.y += (mouse.ty - mouse.y) * 0.35;

      ctx.globalCompositeOperation = 'lighter';
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) { trail.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(230,201,128,${p.life * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fill();
      }

      if (mouse.visible) {
        rot += mouse.hover ? 0.04 : 0.01;
        const R = (mouse.hover ? 15 : 10) * (mouse.down ? 0.75 : 1);
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R * 2.6);
        g.addColorStop(0, 'rgba(230,201,128,.35)');
        g.addColorStop(1, 'rgba(230,201,128,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, R * 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        drawStar(mouse.x, mouse.y, R, rot);
        ctx.fillStyle = '#E6C980';
        ctx.fill();
        ctx.strokeStyle = 'rgba(11,10,26,.6)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-star-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true" />;
}
