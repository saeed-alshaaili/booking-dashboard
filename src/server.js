import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildSummary } from './stats.js';
import { sampleBookings } from './data.js';

const here = dirname(fileURLToPath(import.meta.url));
const today = () => new Date().toISOString().slice(0, 10);

export function createApp({ now = today } = {}) {
  return async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/summary') {
      const body = JSON.stringify(buildSummary(sampleBookings(now()), now()));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(body);
    }
    if (url.pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end('{"status":"ok"}');
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      const html = await readFile(join(here, '..', 'public', 'index.html'), 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end('{"error":{"code":"not_found","message":"not found"}}');
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = process.env.PORT || 3002;
  createServer(createApp()).listen(port, () =>
    console.log(`Booking dashboard: http://localhost:${port}`));
}
