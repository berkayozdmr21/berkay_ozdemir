import { useEffect, useState } from 'react';
import { teknolojiler, terminalSatirlari } from '../data/icerik.js';
import { reducedMotion, useCounter, useInView, useVisible } from '../hooks.js';
import { Reveal, SectionTitle } from './Basics.jsx';

function Orbit() {
  const [active, setActive] = useState(teknolojiler[0]);
  const [pause, setPause] = useState(false);
  const inner = teknolojiler.slice(0, 5), outer = teknolojiler.slice(5);
  const Ring = ({ list, cls }) => (
    <div className={`ring ${cls}`} style={{ animationPlayState: pause ? 'paused' : 'running' }}>
      {list.map((t, i) => (
        <button key={t.ad} className={`o-item ${active.ad === t.ad ? 'sel' : ''}`} style={{ '--a': `${(360 / list.length) * i}deg`, '--c': t.renk }}
          onMouseEnter={() => { setActive(t); setPause(true); }} onMouseLeave={() => setPause(false)}
          onFocus={() => setActive(t)} onClick={() => setActive(t)} aria-label={t.ad}>
          <span>{t.kisa}</span>
        </button>
      ))}
    </div>
  );
  return (
    <div className="orbit" role="group" aria-label="Yörüngede dönen teknolojiler">
      <div className="orbit-core" style={{ '--c': active.renk }}>
        <b>{active.ad}</b><small>%{active.seviye}</small>
      </div>
      <i className="path p1" /><i className="path p2" />
      {Ring({ list: inner, cls: 'r1' })}{Ring({ list: outer, cls: 'r2' })}
    </div>
  );
}

function Bar({ t, i }) {
  const [ref, seen] = useInView(0.3);
  const v = useCounter(t.seviye, seen, 1400);
  return (
    <div className="bar" ref={ref} style={{ '--c': t.renk, '--i': i }}>
      <div className="bar-top"><span>{t.ad}</span><em>{v}%</em></div>
      <div className="bar-track"><i style={{ transform: `scaleX(${seen ? t.seviye / 100 : 0})` }} /></div>
    </div>
  );
}

function Terminal() {
  const [ref, vis] = useVisible(0.3);
  const [lines, setLines] = useState([]);
  useEffect(() => {
    if (reducedMotion()) { setLines(terminalSatirlari); return; }
    if (!vis) return;
    let li = 0, ci = 0, timer, cur = [];
    const tick = () => {
      if (li >= terminalSatirlari.length) { timer = setTimeout(() => { cur = []; li = 0; ci = 0; setLines([]); tick(); }, 3500); return; }
      const full = terminalSatirlari[li];
      ci++;
      setLines([...cur, full.slice(0, ci)]);
      if (ci >= full.length) { cur = [...cur, full]; li++; ci = 0; timer = setTimeout(tick, 380); }
      else timer = setTimeout(tick, 28 + Math.random() * 40);
    };
    tick();
    return () => clearTimeout(timer);
  }, [vis]);
  return (
    <div className="terminal" ref={ref} role="img" aria-label="Kod yazılan örnek terminal animasyonu">
      <div className="term-bar"><i /><i /><i /><span>berkay@portfolyo:~</span></div>
      <pre aria-hidden="true">{lines.map((l, i) => (
        <div key={i} className={l.startsWith('$') ? 'cmd' : 'code'}>{l}{i === lines.length - 1 && <span className="caret" />}</div>
      ))}</pre>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="teknolojiler" className="sec">
      <SectionTitle no="03" sub="Üzerine hover yap: yörüngedeki teknolojiyi incele">Teknolojiler</SectionTitle>
      <div className="skills-grid">
        <Reveal dir="left"><Orbit /></Reveal>
        <Reveal dir="right" delay={120}>
          <div className="bars">{teknolojiler.slice(0, 8).map((t, i) => <Bar key={t.ad} t={t} i={i} />)}</div>
          <p className="muted small">* Seviye çubukları görsel gösterimdir; içerik dosyasından güncellenebilir.</p>
        </Reveal>
      </div>
      <Reveal className="term-wrap"><Terminal /></Reveal>
    </section>
  );
}
