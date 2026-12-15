import { useEffect, useRef, useState } from 'react';
import { reducedMotion, useInView, useScrollProgress } from '../hooks.js';

/** Scroll ile beliren sarmalayıcı */
export function Reveal({ as: Tag = 'div', delay = 0, dir = 'up', className = '', children, ...rest }) {
  const [ref, seen] = useInView(0.15);
  return (
    <Tag ref={ref} className={`reveal reveal-${dir} ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/** Bölüm başlığı: harf harf beliren başlık */
export function SectionTitle({ no, children, sub }) {
  const [ref, seen] = useInView(0.4);
  const text = String(children);
  return (
    <div className="sec-head" ref={ref}>
      <span className={`sec-no ${seen ? 'in' : ''}`}>{no}</span>
      <h2 className={seen ? 'in' : ''} aria-label={text}>
        {[...text].map((c, i) => (
          <span key={i} aria-hidden="true" className="ch" style={{ '--i': i }}>{c === ' ' ? ' ' : c}</span>
        ))}
      </h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}

/** Manyetik buton/bağlantı */
export function Magnetic({ as: Tag = 'a', strength = 0.35, className = '', children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (reducedMotion()) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
    ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ''; };
  return (
    <Tag ref={ref} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={leave} data-hover {...rest}>
      {children}
    </Tag>
  );
}

/** Sayfa yükleme animasyonu */
export function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (reducedMotion()) { onDone(); return; }
    document.body.style.overflow = 'hidden';
    let raf, t0;
    const step = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / 1800, 1);
      setN(Math.floor((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else { setOut(true); setTimeout(() => { document.body.style.overflow = ''; onDone(); }, 800); }
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = ''; };
  }, [onDone]);
  return (
    <div className={`loader ${out ? 'out' : ''}`} role="status" aria-label="Yükleniyor">
      <div className="loader-mark">
        <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
          <circle className="lr lr1" cx="60" cy="60" r="52" />
          <circle className="lr lr2" cx="60" cy="60" r="40" />
          <text x="60" y="73" textAnchor="middle" className="lt">B</text>
        </svg>
      </div>
      <div className="loader-n">{String(n).padStart(3, '0')}</div>
      <div className="loader-t">berkay.dev yükleniyor…</div>
    </div>
  );
}

/** Özel imleç (yalnızca ince işaretçili cihazlarda) */
export function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.documentElement.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf;
    const mv = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.transform = `translate(${x}px,${y}px)`;
      const hov = e.target.closest?.('a,button,input,textarea,[data-hover]');
      ring.current.classList.toggle('hot', Boolean(hov));
    };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    const down = () => ring.current.classList.add('down'), up = () => ring.current.classList.remove('down');
    addEventListener('mousemove', mv); addEventListener('mousedown', down); addEventListener('mouseup', up);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      removeEventListener('mousemove', mv); removeEventListener('mousedown', down); removeEventListener('mouseup', up);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (<><div className="cur-ring" ref={ring} aria-hidden="true" /><div className="cur-dot" ref={dot} aria-hidden="true" /></>);
}

export function Nav() {
  const p = useScrollProgress();
  const [open, setOpen] = useState(false);
  const links = [['hakkimda', 'Hakkımda'], ['deneyim', 'Deneyim'], ['teknolojiler', 'Teknolojiler'], ['alanlar', 'Alanlar'], ['projeler', 'Projeler'], ['iletisim', 'İletişim']];
  return (
    <header className={`nav ${p > 0.01 ? 'solid' : ''}`}>
      <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
      <a href="#top" className="logo" data-hover>berkay<span>.dev</span></a>
      <button className="burger" aria-label="Menüyü aç/kapat" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      <nav className={open ? 'open' : ''} aria-label="Ana menü">
        {links.map(([id, t]) => (<a key={id} href={`#${id}`} onClick={() => setOpen(false)} data-hover>{t}</a>))}
      </nav>
    </header>
  );
}

export function Marquee({ items, reverse }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? 'rev' : ''}`} aria-hidden="true">
      <div className="mq-track">{row.concat(row).map((t, i) => (<span key={i}>{t}<b>✦</b></span>))}</div>
    </div>
  );
}
