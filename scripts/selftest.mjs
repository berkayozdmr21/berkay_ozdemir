// Backend duman testi: sunucuyu geçici portta başlatır, uçlara istek atar, kapatır.
// Çalıştır: node scripts/selftest.mjs   (SMTP ayarsızsa mail gitmez; SQLite kaydı doğrulanır)
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 3999;
const srv = spawn(process.execPath, ['backend/server.js'], { cwd: root, env: { ...process.env, PORT: String(PORT) }, stdio: 'inherit' });
await new Promise((r) => setTimeout(r, 1500));
const B = `http://localhost:${PORT}`;
const post = async (body) => { const r = await fetch(`${B}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return [r.status, await r.json()]; };
const good = { name: 'Test Kişi', email: 'test@example.com', subject: 'Deneme konu', message: 'Bu bir test mesajıdır, silinebilir.' };
try {
  console.log('health', await (await fetch(`${B}/api/health`)).json());
  console.log('sayfa', (await fetch(`${B}/`)).status);
  console.log('geçersiz', await post({ name: 'a', email: 'x', subject: '', message: 'k' }));
  console.log('geçerli', await post(good));
  console.log('honeypot', await post({ ...good, website: 'http://spam' }));
  const codes = []; for (let i = 0; i < 4; i++) codes.push((await post({}))[0]);
  console.log('hız sınırı kodları', codes.join(','));
} finally { srv.kill(); }
