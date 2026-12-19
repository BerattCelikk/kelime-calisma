/* Smoke test: uygulamayı headless Chrome ile açar, JS hatası olup olmadığını denetler.
   Kullanım: node tools/smoke.mjs */
import { spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const root = path.resolve(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname)), '..');
const port = 8123;
const chrome = process.env.CHROME || '/usr/bin/google-chrome';

let server;
const srv = spawn('/usr/bin/python3', ['-m', 'http.server', String(port)], { cwd: root, stdio: 'ignore', shell: false });

await wait(1200);

const logPath = path.join(root, '.smoke-chrome.log');
const out = fs.openSync(logPath, 'w');
const chromeProc = spawn(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--enable-logging=stderr', '--v=1',
  '--virtual-time-budget=6000', '--window-size=390,844',
  '--screenshot=' + path.join(root, '.smoke.png'),
  'http://127.0.0.1:' + port + '/'
], { stdio: ['ignore', out, out] });

await new Promise((resolve) => chromeProc.on('exit', resolve));
try { srv.kill(); } catch (e) { /* yok say */ }
fs.closeSync(out);

const log = fs.readFileSync(logPath, 'utf8');
const errors = log.split('\n').filter((l) =>
  /CONSOLE/i.test(l) && !/frame-ancestors/i.test(l) && /error/i.test(l)
);
fs.unlinkSync(logPath);
try { fs.unlinkSync(path.join(root, '.smoke.png')); } catch (e) { /* yok say */ }

if (errors.length) {
  console.error('Smoke test BAŞARISIZ: ' + errors.length + ' konsol hatası');
  for (const e of errors.slice(0, 10)) console.error('  ' + e.trim());
  process.exit(1);
}
console.log('Smoke test TAMAM: JS hatası yok');
