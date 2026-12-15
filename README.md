# Berkay Özdemir – Portfolyo

React + Vite (saf CSS/canvas/SVG animasyonlar, ek animasyon kütüphanesi yok) ve Express + Nodemailer + SQLite backend.
Koyu tema, mobil uyumlu, `prefers-reduced-motion` destekli, SEO meta + JSON-LD içerir.

## Gereksinimler
Node.js **22.5+** (SQLite için yerleşik `node:sqlite` kullanılır; Node 24 ile test edildi).

## Kurulum ve çalıştırma
```bash
npm install
npm run dev      # geliştirme: site http://localhost:5173  (API: 3001, otomatik yönlendirilir)
npm start        # üretim: siteyi derler, http://localhost:3001 adresinden hem site hem API sunar
npm run build    # yalnızca web/dist üretir
node scripts/selftest.mjs   # form API'sini hızlıca dener (SQLite'a bir test kaydı yazar)
```

## Yayına alma (GitHub Pages + kendi alan adın)

Site statik olarak yayınlanır; Express arka ucu yayında kullanılmaz. İletişim formu **Web3Forms** ile mesajı doğrudan e-postana iletir.

1. **Form anahtarı:** https://web3forms.com adresinde e-postanla ücretsiz bir erişim anahtarı al ve `web/src/config.js` içindeki `WEB3FORMS_KEY` değerine yaz. (Bu anahtar sitede herkese açık görünür, gizli bir parola değildir.)
2. **Depo:** GitHub'da herkese açık bir depo aç, kodu `main` dalına gönder. Depo ayarlarında **Settings → Pages → Source: GitHub Actions** seç. `.github/workflows/pages.yml` her push'ta siteyi derleyip yayınlar.
3. **Alan adı:** Pages ayarlarında özel alan adı olarak `xn--berkayzdemir-9ib.net` (berkayözdemir.net'in Punycode biçimi) yaz. `web/public/CNAME` dosyası bunu zaten içerir. GoDaddy DNS'e şu kayıtları ekle: apex için dört **A** kaydı (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) ve `www` için `<kullanıcı-adın>.github.io` hedefli bir **CNAME**. Kayıtlar güncel mi diye GitHub'ın Pages belgesine bak.
4. DNS yayıldıktan sonra Pages ayarında **Enforce HTTPS** kutusunu işaretle.

## İçeriği düzenleme
Tüm metinler tek dosyada: **`web/src/data/icerik.js`**.
`TODO` yazan ve sarı "düzenlenecek" rozetli alanlar (hakkında metni, eğitim, çalışılan şirketler/pozisyonlar/tarihler) LinkedIn okunamadığı için boş bırakıldı; kendi bilgilerinle değiştir. Projeler, GitHub depolarından alındı; teknoloji "seviye" yüzdeleri ve sayaçlar tahminidir, güncelle.
Renkler: `web/src/styles.css` başındaki `:root` değişkenleri.

## E-posta ayarı (form → berkay.oz3321@gmail.com)
1. `backend/env.example` dosyasını **`backend/.env`** olarak kopyala.
2. Gmail hesabında 2 Adımlı Doğrulama'yı aç: <https://myaccount.google.com/security>
3. <https://myaccount.google.com/apppasswords> adresinden bir **Uygulama Şifresi (App Password)** oluştur (16 haneli).
4. `.env` içine yaz: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=<gönderen gmail>`, `SMTP_PASS=<16 haneli uygulama şifresi>`, `MAIL_TO=berkay.oz3321@gmail.com`.
   (Gönderen ve alıcı aynı Gmail hesabı olabilir.)
5. Sunucuyu yeniden başlat; açılışta `mail: AÇIK` yazmalı. Formdan test mesajı gönder.

Şifreyi koda veya repoya koyma; `.env` `.gitignore` içindedir.
SMTP ayarlı değilse bile mesajlar **SQLite'a** (`backend/data/messages.db`, tablo `messages`, `mailed` sütunu gönderim durumunu gösterir) yedeklenir.

**Koruma:** sunucu doğrulaması (ad/e-posta/konu/mesaj), honeypot alanı, IP başına 10 dakikada 5 istek sınırı, 10 KB gövde sınırı, mail başlık enjeksiyonu engeli, HTML kaçışı.

## Statik barındırma alternatifi
Backend barındırmak istemezsen (GitHub Pages/Netlify gibi), `web/src/components/Contact.jsx` içindeki `fetch('/api/contact', …)` çağrısını **Formspree** (`https://formspree.io/f/<id>`) veya **Web3Forms** (`https://api.web3forms.com/submit` + access_key) uç noktasına çevir; mesajlar e-postana düşer.

## Yapı
```
web/      React arayüz (src/components, src/data/icerik.js, src/styles.css)
backend/  Express API (server.js), SQLite dosyası backend/data/
scripts/  dev.mjs (ikisini birlikte başlatır), selftest.mjs
SOZLESME.md  API sözleşmesi
```
