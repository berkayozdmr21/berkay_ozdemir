import { useEffect, useRef } from 'react';
import { profil } from '../data/icerik.js';
import { reducedMotion, useTypewriter } from '../hooks.js';
import { Magnetic } from './Basics.jsx';

/** Fareye tepki veren parçacık ağı (canvas) */
function Particles() {
  const cv = useRef(null);
  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d');
    const still = reducedMotion();
    let w, h, dpr, pts = [], raf, running = true;
    const mouse = { x: -999, y: -999 };
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.floor((w * h) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 1.6 + 0.6 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!still) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 140) { p.x += (dx / d) * 1.6; p.y += (dy / d) * 1.6; }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = 'rgba(167,139,250,.85)'; ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) { ctx.strokeStyle = `rgba(124,92,255,${(1 - d / 120) * 0.45})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const mi = pts.filter((p) => Math.hypot(p.x - mouse.x, p.y - mouse.y) < 160);
      for (const p of mi) { ctx.strokeStyle = 'rgba(45,212,191,.5)'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      if (running && !still) raf = requestAnimationFrame(draw);
    };
    const mv = (e) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const lv = () => { mouse.x = mouse.y = -999; };
    const io = new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } });
    resize(); draw(); io.observe(c);
    addEventListener('resize', resize); c.parentElement.addEventListener('mousemove', mv); c.parentElement.addEventListener('mouseleave', lv);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={cv} className="particles" aria-hidden="true" />;
}

export default function Hero({ ready }) {
  const typed = useTypewriter(profil.yazilar);
  const root = useRef(null);
  const onMove = (e) => {
    if (reducedMotion() || !root.current) return;
    const x = (e.clientX / innerWidth - 0.5) * 2, y = (e.clientY / innerHeight - 0.5) * 2;
    root.current.style.setProperty('--mx', x.toFixed(3)); root.current.style.setProperty('--my', y.toFixed(3));
  };
  return (
    <section id="top" className={`hero ${ready ? 'ready' : ''}`} ref={root} onMouseMove={onMove}>
      <Particles />
      <div className="orb o1" aria-hidden="true" /><div className="orb o2" aria-hidden="true" /><div className="grid-bg" aria-hidden="true" />
      <div className="hero-in">
        <p className="eyebrow h-a" style={{ '--h': 0 }}><span className="pulse" /> Müsaitim · {profil.konum}</p>
        <h1 aria-label={profil.ad}>
          <span className="h-line h-a" style={{ '--h': 1 }}>Merhaba, ben</span>
          <span className="h-line name h-a" style={{ '--h': 2 }} data-text={profil.ad}>{profil.ad}</span>
        </h1>
        <p className="role h-a" style={{ '--h': 3 }}>{profil.unvan} <i>/</i> <span className="typed" aria-live="off">{typed}</span><span className="caret" /></p>
        <p className="lead h-a" style={{ '--h': 4 }}>{profil.kisaBio}</p>
        <div className="cta h-a" style={{ '--h': 5 }}>
          <Magnetic href="#projeler" className="btn primary">Projelerimi gör <span aria-hidden="true">→</span></Magnetic>
          <Magnetic href="#iletisim" className="btn ghost">Bana ulaş</Magnetic>
        </div>
      </div>
      <a href="#hakkimda" className="scroll-hint" aria-label="Aşağı kaydır" data-hover><span /></a>
    </section>
  );
}
