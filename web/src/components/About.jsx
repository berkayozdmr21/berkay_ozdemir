import { hakkimda, profil } from '../data/icerik.js';
import { useCounter, useInView, useElementProgress } from '../hooks.js';
import { Reveal, SectionTitle } from './Basics.jsx';
import { deneyim } from '../data/icerik.js';

function Counter({ etiket, deger, ek }) {
  const [ref, seen] = useInView(0.5);
  const v = useCounter(deger, seen);
  return (
    <div className="stat" ref={ref}>
      <b>{v}{ek}</b><span>{etiket}</span>
    </div>
  );
}

const Todo = () => <span className="todo-badge" title="Bu alan içerik dosyasından doldurulmalı">düzenlenecek</span>;

export function About() {
  return (
    <section id="hakkimda" className="sec">
      <SectionTitle no="01" sub="Kısaca ben kimim?">Hakkımda</SectionTitle>
      <div className="about-grid">
        <Reveal className="about-text" dir="left">
          {hakkimda.paragraflar.filter((p) => !p.startsWith('//')).map((p, i) => <p key={i}>{p}</p>)}
          {hakkimda.todo && <p><Todo /> <small className="muted">Hakkında metnini src/data/icerik.js içinde kendi cümlelerinle güncelle.</small></p>}
          <ul className="edu">
            {hakkimda.egitim.map((e, i) => (
              <li key={i} className={e.todo ? 'is-todo' : ''}><b>{e.kurum}</b><span>{e.bolum}</span><em>{e.yil}</em></li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="about-card" dir="right" delay={150}>
          <div className="card-glow" />
          <div className="avatar" aria-hidden="true"><span>BÖ</span><i /><i /><i /></div>
          <h3>{profil.ad}</h3>
          <p className="muted">{profil.unvan} · {profil.konum}</p>
          <div className="stats">{hakkimda.sayaclar.map((s) => <Counter key={s.etiket} {...s} />)}</div>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  const [ref, p] = useElementProgress();
  return (
    <section id="deneyim" className="sec">
      <SectionTitle no="02" sub="Çalıştığım yerler ve yolculuğum">Deneyim</SectionTitle>
      <div className="timeline" ref={ref}>
        <div className="tl-line" aria-hidden="true"><i style={{ transform: `scaleY(${p})` }} /></div>
        {deneyim.map((d, i) => (
          <Reveal key={i} className={`tl-item ${i % 2 ? 'right' : 'left'} ${d.todo ? 'is-todo' : ''}`} dir={i % 2 ? 'right' : 'left'}>
            <span className={`tl-dot ${p > (i + 0.5) / deneyim.length - 0.1 ? 'on' : ''}`} aria-hidden="true" />
            <div className="tl-card">
              <span className="tl-date">{d.tarih}</span>
              <h3>{d.sirket} {d.todo && <Todo />}</h3>
              <h4>{d.pozisyon}</h4>
              <p>{d.aciklama}</p>
              <div className="tags">{d.teknolojiler.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
