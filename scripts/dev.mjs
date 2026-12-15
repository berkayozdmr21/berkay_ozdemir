// Backend (3001) ve Vite dev sunucusunu (5173) birlikte başlatır. Ek bağımlılık gerektirmez.
import { spawn } from 'node:child_process';
const run = (name, args) => {
  const p = spawn('npm', args, { stdio: 'inherit', shell: true });
  p.on('exit', (c) => { console.log(`[${name}] çıktı (${c})`); process.exit(c ?? 0); });
  return p;
};
const procs = [run('api', ['run', 'dev', '--workspace', 'backend']), run('web', ['run', 'dev', '--workspace', 'web'])];
process.on('SIGINT', () => procs.forEach((p) => p.kill()));
