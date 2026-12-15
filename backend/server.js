import express from 'express';
import nodemailer from 'nodemailer';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
try { process.loadEnvFile(path.join(__dirname, '.env')); } catch { /* .env yoksa ortam değişkenleri kullanılır */ }

const { PORT = 3001, SMTP_HOST, SMTP_PORT = 465, SMTP_USER, SMTP_PASS, MAIL_TO = 'berkay.oz3321@gmail.com', ALLOWED_ORIGIN } = process.env;

// ---- SQLite yedek ----
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
const db = new DatabaseSync(path.join(__dirname, 'data', 'messages.db'));
db.exec(`CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  name TEXT NOT NULL, email TEXT NOT NULL, subject TEXT NOT NULL, message TEXT NOT NULL,
  ip TEXT, mailed INTEGER NOT NULL DEFAULT 0, error TEXT
)`);
const insertMsg = db.prepare('INSERT INTO messages (name,email,subject,message,ip) VALUES (?,?,?,?,?)');
const markMsg = db.prepare('UPDATE messages SET mailed=?, error=? WHERE id=?');

// ---- Mail ----
const mailReady = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);
const transporter = mailReady
  ? nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } })
  : null;
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const oneLine = (s) => s.replace(/[\r\n]+/g, ' ').trim();

// ---- Hız sınırı (bellek içi): IP başına 10 dk'da 5 istek ----
const hits = new Map();
const WINDOW = 10 * 60 * 1000, LIMIT = 5;
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > LIMIT;
}
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW)) hits.delete(k); }, 60_000).unref();

function validate(b) {
  const errors = {};
  const s = (v) => (typeof v === 'string' ? v.trim() : '');
  const name = s(b.name), email = s(b.email), subject = s(b.subject), message = s(b.message);
  if (name.length < 2 || name.length > 80) errors.name = 'Ad 2-80 karakter olmalı.';
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Geçerli bir e-posta girin.';
  if (subject.length < 3 || subject.length > 120) errors.subject = 'Konu 3-120 karakter olmalı.';
  if (message.length < 10 || message.length > 3000) errors.message = 'Mesaj 10-3000 karakter olmalı.';
  return { errors, values: { name, email, subject, message } };
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin' });
  if (ALLOWED_ORIGIN) {
    res.set({ 'Access-Control-Allow-Origin': ALLOWED_ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST,GET,OPTIONS' });
    if (req.method === 'OPTIONS') return res.sendStatus(204);
  }
  next();
});
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, mail: mailReady }));

app.post('/api/contact', async (req, res) => {
  const ip = req.ip || 'bilinmiyor';
  if (limited(ip)) return res.status(429).json({ ok: false, error: 'Çok fazla deneme. Lütfen birkaç dakika sonra tekrar deneyin.' });
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  // Honeypot: botlar gizli alanı doldurur; başarılıymış gibi davran, kaydetme.
  if (typeof body.website === 'string' && body.website.trim() !== '') return res.json({ ok: true, mailed: false });

  const { errors, values } = validate(body);
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });

  let id;
  try {
    id = insertMsg.run(values.name, values.email, values.subject, values.message, ip).lastInsertRowid;
  } catch (e) {
    console.error('SQLite hatası:', e.message);
    return res.status(500).json({ ok: false, error: 'Mesaj kaydedilemedi.' });
  }

  let mailed = false;
  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"Portfolyo Formu" <${SMTP_USER}>`,
        to: MAIL_TO,
        replyTo: { name: oneLine(values.name), address: values.email },
        subject: `[Portfolyo] ${oneLine(values.subject)}`,
        text: `Ad: ${values.name}\nE-posta: ${values.email}\nKonu: ${values.subject}\n\n${values.message}`,
        html: `<h3>Portfolyo sitesinden yeni mesaj</h3><p><b>Ad:</b> ${esc(values.name)}<br><b>E-posta:</b> ${esc(values.email)}<br><b>Konu:</b> ${esc(values.subject)}</p><p style="white-space:pre-wrap">${esc(values.message)}</p>`,
      });
      mailed = true;
      markMsg.run(1, null, id);
    } catch (e) {
      console.error('Mail hatası:', e.message);
      markMsg.run(0, String(e.message).slice(0, 300), id);
    }
  } else {
    markMsg.run(0, 'SMTP yapılandırılmamış', id);
  }
  // Mail gitmese bile mesaj SQLite'ta güvende; kullanıcıya başarı dön.
  res.json({ ok: true, mailed });
});

// Üretimde derlenmiş arayüzü sun
const dist = path.join(__dirname, '..', 'web', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { maxAge: '1h' }));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') return res.status(400).json({ ok: false, error: 'Geçersiz istek.' });
  console.error(err);
  res.status(500).json({ ok: false, error: 'Sunucu hatası.' });
});

app.listen(PORT, () => console.log(`API hazır: http://localhost:${PORT}  (mail: ${mailReady ? 'AÇIK' : 'KAPALI – backend/.env doldurun'})`));
