import { useEffect, useRef, useState } from 'react';

export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Öğe görünür olunca true döner (bir kez). */
export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/** Öğe ekranda mı? (animasyonları durdurmak için, tekrar tekrar) */
export function useVisible(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/** 0 → hedef sayaç animasyonu */
export function useCounter(target, run, ms = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reducedMotion()) { setV(target); return; }
    let raf, t0;
    const step = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / ms, 1);
      setV(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, target, ms]);
  return v;
}

/** Sayfa kaydırma ilerlemesi 0-1 */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setP(h > 0 ? scrollY / h : 0);
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return p;
}

/** Bir öğenin görünüm içindeki ilerlemesi (0-1) – zaman çizelgesi için */
export function useElementProgress() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const v = (innerHeight * 0.65 - r.top) / r.height;
      setP(Math.max(0, Math.min(1, v)));
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return [ref, p];
}

/** Yazı yazma efekti: ifadeleri sırayla yazar/siler */
export function useTypewriter(words, { speed = 55, hold = 1500 } = {}) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (reducedMotion()) { setText(words[0]); return; }
    let i = 0, j = 0, del = false, timer;
    const tick = () => {
      const w = words[i];
      if (!del) { j++; setText(w.slice(0, j)); if (j === w.length) { del = true; timer = setTimeout(tick, hold); return; } }
      else { j--; setText(w.slice(0, j)); if (j === 0) { del = false; i = (i + 1) % words.length; } }
      timer = setTimeout(tick, del ? speed / 2 : speed);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [words, speed, hold]);
  return text;
}
