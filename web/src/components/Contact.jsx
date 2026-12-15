import { useState } from 'react';
import { profil } from '../data/icerik.js';
import { Magnetic, Reveal, SectionTitle } from './Basics.jsx';
import { WEB3FORMS_KEY } from '../config.js';

const empty = { name: '', email: '', subject: '', message: '', website: '' };

function check(v) {
  const e = {};
  if (v.name.trim().length < 2 || v.name.length > 80) e.name = 'Lütfen adınızı yazın (en az 2 karakter).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Geçerli bir e-posta adresi girin.';
  if (v.subject.trim().length < 3) e.subject = 'Konu en az 3 karakter olmalı.';
  if (v.message.trim().length < 10) e.message = 'Mesaj en az 10 karakter olmalı.';
  if (v.message.length > 3000) e.message = 'Mesaj en fazla 3000 karakter olabilir.';
  return e;
}

export function Contact() {
  const [v, setV] = useState(empty);
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | success | error
  const [msg, setMsg] = useState('');
  const [shake, setShake] = useState(false);
  const bump = () => { setShake(true); setTimeout(() => setShake(false), 600); };

  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); };

  async function submit(e) {
    e.preventDefault();
    const er = check(v);
    setErr(er);
    if (Object.keys(er).length) { bump(); document.getElementById(Object.keys(er)[0])?.focus(); return; }
    // Bot tuzağı: görünmeyen alan doluysa mesajı gönderme, ama sessizce "başarılı" göster
    if (v.website) { setState('success'); setV(empty); return; }
    setState('sending'); setMsg('');
    try {
      let r, data;
      if (WEB3FORMS_KEY) {
        // Yayın: Web3Forms mesajı doğrudan e-postaya iletir (sunucu gerekmez)
        r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: 'Portfolyo sitesi', subject: `Portfolyo: ${v.subject.trim()}`, name: v.name.trim(), email: v.email.trim(), message: v.message.trim() }),
        });
        data = await r.json().catch(() => ({}));
        data.ok = r.ok && data.success === true;
        if (!data.ok) data.error = data.message || undefined;
      } else if (import.meta.env.DEV) {
        // Yerel geliştirme: eski Express arka ucu
        r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
        data = await r.json().catch(() => ({}));
      } else {
        throw new Error('form-not-configured');
      }
      if (data.ok) { setState('success'); setV(empty); }
      else {
        if (data.errors) setErr(data.errors);
        setMsg(data.error || 'Mesaj gönderilemedi. Lütfen bilgileri kontrol edin.');
        setState('error'); bump();
      }
    } catch (ex) {
      setMsg(ex && ex.message === 'form-not-configured'
        ? `Form henüz bağlı değil. Lütfen doğrudan ${profil.email} adresine e-posta gönderin.`
        : 'Sunucuya ulaşılamadı. Lütfen biraz sonra tekrar deneyin ya da doğrudan e-posta gönderin.');
      setState('error'); bump();
    }
  }

  const Field = ({ id, label, type = 'text', area, max }) => (
    <div key={id} className={`field ${err[id] ? 'bad' : ''} ${v[id] ? 'filled' : ''}`}>
      {area
        ? <textarea id={id} rows="5" value={v[id]} onChange={set(id)} maxLength={max} placeholder=" " aria-invalid={!!err[id]} aria-describedby={`${id}-e`} />
        : <input id={id} type={type} value={v[id]} onChange={set(id)} maxLength={max} placeholder=" " autoComplete={id === 'name' ? 'name' : id === 'email' ? 'email' : 'off'} aria-invalid={!!err[id]} aria-describedby={`${id}-e`} />}
      <label htmlFor={id}>{label}</label><i className="line" />
      <small id={`${id}-e`} role={err[id] ? 'alert' : undefined}>{err[id]}</small>
    </div>
  );

  return (
    <section id="iletisim" className="sec">
      <SectionTitle no="06" sub="Bir fikrin mi var? Birlikte çalışalım.">İletişim</SectionTitle>
      <div className="contact-grid">
        <Reveal dir="left" className="contact-info">
          <h3>Mesajın doğrudan gelen kutuma düşer.</h3>
          <p className="muted">Proje, iş birliği ya da sadece merhaba demek için formu doldurabilirsin.</p>
          <Magnetic href={`mailto:${profil.email}`} className="mail-link">{profil.email}</Magnetic>
          <div className="socials">
            <Magnetic href={profil.github} target="_blank" rel="noopener noreferrer" className="soc">GitHub ↗</Magnetic>
            <Magnetic href={profil.linkedin} target="_blank" rel="noopener noreferrer" className="soc">LinkedIn ↗</Magnetic>
          </div>
        </Reveal>
        <Reveal dir="right" delay={120}>
          <div className="form-wrap">
            {state === 'success' ? (
              <div className="success" role="status">
                <svg viewBox="0 0 80 80" width="96" height="96" aria-hidden="true"><circle cx="40" cy="40" r="34" /><path d="M24 41l11 11 21-24" /></svg>
                <h3>Mesajın alındı!</h3>
                <p>Teşekkürler, en kısa sürede dönüş yapacağım.</p>
                <button className="btn ghost" onClick={() => setState('idle')} data-hover>Yeni mesaj yaz</button>
              </div>
            ) : (
              <form className={`form ${shake ? 'shake' : ''}`} onSubmit={submit} noValidate>
                {Field({ id: 'name', label: 'Adınız', max: 80 })}
                {Field({ id: 'email', label: 'E-posta', type: 'email', max: 120 })}
                {Field({ id: 'subject', label: 'Konu', max: 120 })}
                {Field({ id: 'message', label: 'Mesajınız', area: true, max: 3000 })}
                {/* Honeypot: insanlar görmez, botlar doldurur */}
                <div className="hp" aria-hidden="true"><label>Web sitesi<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} name="website" /></label></div>
                {state === 'error' && <p className="form-err" role="alert">{msg}</p>}
                <button className={`btn primary send ${state}`} disabled={state === 'sending'} data-hover>
                  <span>{state === 'sending' ? 'Gönderiliyor…' : 'Mesajı gönder'}</span>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="ft-big" aria-hidden="true">BERKAY ÖZDEMİR</div>
      <div className="ft-row">
        <span>© {new Date().getFullYear()} {profil.ad}. Tüm hakları saklıdır.</span>
        <span className="ft-links">
          <a href={profil.github} target="_blank" rel="noopener noreferrer" data-hover>GitHub</a>
          <a href={profil.linkedin} target="_blank" rel="noopener noreferrer" data-hover>LinkedIn</a>
          <a href={`mailto:${profil.email}`} data-hover>E-posta</a>
        </span>
        <a href="#top" data-hover>Yukarı ↑</a>
      </div>
    </footer>
  );
}
