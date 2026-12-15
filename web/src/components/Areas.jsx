import { alanlar } from '../data/icerik.js';
import { Reveal, SectionTitle } from './Basics.jsx';

// ---- Mini animasyonlu sahneler (saf SVG/CSS) ----
function AiScene() {
  const L = [[40, 60, 100], [100, 30, 60, 90, 120], [160, 45, 105], [220, 75]];
  const lines = [];
  L.forEach((layer, li) => {
    if (li === L.length - 1) return;
    layer.slice(1).forEach((y1) => L[li + 1].slice(1).forEach((y2) => lines.push([layer[0], y1, L[li + 1][0], y2])));
  });
  return (
    <svg viewBox="0 0 260 150" className="scene" aria-hidden="true">
      {lines.map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} className="nn-l" style={{ '--i': i }} />)}
      {L.flatMap((layer, li) => layer.slice(1).map((y, k) => <circle key={`${li}${k}`} cx={layer[0]} cy={y} r="6" className="nn-n" style={{ '--i': li * 3 + k }} />))}
    </svg>
  );
}
const WebScene = () => (
  <div className="scene web-s" aria-hidden="true">
    <div className="wb-top"><i /><i /><i /></div>
    <div className="wb-body"><b style={{ '--i': 0 }} /><b style={{ '--i': 1 }} /><b style={{ '--i': 2 }} /><u style={{ '--i': 3 }} /><u style={{ '--i': 4 }} /></div>
    <span className="wb-cursor" />
  </div>
);
const MobileScene = () => (
  <div className="scene mob-s" aria-hidden="true">
    <div className="phone"><div className="ph-notch" /><div className="ph-feed"><i /><i /><i /><i /><i /></div></div>
    <div className="ph-tag t1">Flutter</div><div className="ph-tag t2">Tauri</div>
  </div>
);
const BackendScene = () => (
  <svg viewBox="0 0 260 150" className="scene" aria-hidden="true">
    <rect x="12" y="55" width="46" height="40" rx="8" className="bk-box" /><text x="35" y="79" className="bk-t">UI</text>
    <rect x="107" y="45" width="46" height="60" rx="8" className="bk-box" /><text x="130" y="79" className="bk-t">API</text>
    <ellipse cx="228" cy="62" rx="22" ry="8" className="bk-box" /><path d="M206 62v32c0 5 10 9 22 9s22-4 22-9V62" className="bk-box" /><text x="228" y="88" className="bk-t">DB</text>
    <line x1="58" y1="75" x2="107" y2="75" className="bk-w" /><line x1="153" y1="75" x2="206" y2="75" className="bk-w" />
    <circle r="4" className="pkt p1"><animate attributeName="cx" values="58;107" dur="1.6s" repeatCount="indefinite" /><animate attributeName="cy" values="75;75" dur="1.6s" repeatCount="indefinite" /></circle>
    <circle r="4" className="pkt p2"><animate attributeName="cx" values="153;206" dur="1.6s" begin="0.8s" repeatCount="indefinite" /><animate attributeName="cy" values="75;75" dur="1.6s" repeatCount="indefinite" /></circle>
  </svg>
);
const Scene3D = () => (
  <div className="scene d3-s" aria-hidden="true">
    <div className="cube"><i className="f1" /><i className="f2" /><i className="f3" /><i className="f4" /><i className="f5" /><i className="f6" /></div>
  </div>
);
const scenes = { ai: AiScene, web: WebScene, mobil: MobileScene, backend: BackendScene, '3d': Scene3D };

export default function Areas() {
  return (
    <section id="alanlar" className="sec">
      <SectionTitle no="04" sub="Her alan için canlı bir mini sahne">Çalışma Alanları</SectionTitle>
      <div className="areas">
        {alanlar.map((a, i) => {
          const S = scenes[a.sahne];
          return (
            <Reveal key={a.baslik} className="area" delay={i * 90}>
              <div className="area-scene"><S /></div>
              <h3>{a.baslik}</h3>
              <p>{a.metin}</p>
              <div className="tags">{a.etiketler.map((t) => <span key={t}>{t}</span>)}</div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
