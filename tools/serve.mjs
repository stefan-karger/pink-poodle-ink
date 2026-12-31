import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', json: 'application/json' };
const root = process.cwd(), port = +process.env.PORT || 4177;
createServer(async (q, s) => {
  const p = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  if (!p.startsWith(root)) return s.writeHead(403).end();
  try { const b = await readFile(p); s.writeHead(200, { 'content-type': (T[p.split('.').pop()] || 'text/plain') + '; charset=utf-8', 'cache-control': 'no-store' }).end(b); }
  catch { s.writeHead(404).end('404'); }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
