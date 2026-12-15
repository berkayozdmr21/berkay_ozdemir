# Sözleşme – berkay-portfolyo

## Uç noktalar
- `GET /api/health` → `{ ok: true, mail: boolean }` (mail: SMTP yapılandırılmış mı)
- `POST /api/contact` (JSON)
  - Alanlar: `name` (2-80), `email` (geçerli, ≤120), `subject` (3-120), `message` (10-3000), `website` (honeypot, BOŞ olmalı)
  - 200 `{ ok: true, mailed: boolean }` | 400 `{ ok:false, errors:{alan:mesaj} }` | 429 hız sınırı (5 istek / 10 dk / IP) | 500
- Mesaj önce SQLite'a (`backend/data/messages.db`, tablo `messages`) yazılır, sonra e-posta (MAIL_TO) gönderilir.

## Ortam değişkenleri (backend/.env)
PORT, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, ALLOWED_ORIGIN

## Klasörler
- `web/` React+Vite arayüz (içerik: `web/src/data/icerik.js`)
- `backend/` Express sunucu (üretimde `web/dist` dosyalarını da sunar)
