import { useRef, useState } from 'react';
import { kategoriler, projeler } from '../data/icerik.js';
import { reducedMotion } from '../hooks.js';
import { Reveal, SectionTitle } from './Basics.jsx';

function Card({ p, i }) {
  const ref = useRef(null);
  const move = (e) => {
    if (reducedMotion()) return;
    const el = ref.current, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 12}deg) rotateY(${(x - 0.5) * 14}deg) translateZ(6px)`;
    el.style.setProperty('--gx', `${x * 100}%`); el.style.setProperty('--gy', `${y * 100}%`);
  };
  const leave = () => { ref.current.style.transform = ''; };
  return (
    <a ref={ref} href={p.url} target="_blank" rel="noopener noreferrer" className="pcard" style={{ '--i': i }} onMouseMove={move} onMouseLeave={leave} data-hover>
      <span className="glare" aria-hidden="true" />
      <div className="p-top"><span className="p-cat">{p.kategori}</span>{p.one && <span className="p-star">★ öne çıkan</span>}</div>
      <h3>{p.ad}</h3>
      <p>{p.aciklama}</p>
      <div className="tags">{p.teknolojiler.map((t) => <span key={t}>{t}</span>)}</div>
      <span className="p-link">GitHub'da aç <b aria-hidden="true">↗</b></span>
    </a>
  );
}

export default function Projects() {
  const [cat, setCat] = useState('Hepsi');
  const list = projeler.filter((p) => cat === 'Hepsi' || p.kategori === cat).sort((a, b) => Number(!!b.one) - Number(!!a.one));
  return (
    <section id="projeler" className="sec">
      <SectionTitle no="05" sub="GitHub depolarımdan seçmeler">Projeler</SectionTitle>
      <Reveal className="filters" role="tablist" aria-label="Proje kategorileri">
        {kategoriler.map((k) => (
          <button key={k} role="tab" aria-selected={cat === k} className={cat === k ? 'on' : ''} onClick={() => setCat(k)} data-hover>{k}</button>
        ))}
      </Reveal>
      <div className="pgrid" key={cat}>{list.map((p, i) => <Card key={p.ad} p={p} i={i} />)}</div>
      <Reveal className="more">
        <a className="btn ghost" href="https://github.com/berkayozdmr21?tab=repositories" target="_blank" rel="noopener noreferrer" data-hover>Tüm 35 depoyu gör ↗</a>
      </Reveal>
    </section>
  );
}
