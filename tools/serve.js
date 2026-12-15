import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import sirv from 'sirv';

const csp = readFileSync('_headers', 'utf8').match(/Content-Security-Policy: (.+)/)[1];
const port = Number(process.env.PORT || 8000);
const serve = sirv('.', { dev: true, dotfiles: false });
createServer((req, res) => {
  // Only serve the exhibits and the starter. Exclude Git, tooling and local notes.
  const path = req.url.split('?')[0];
  if (
    !/^\/(?:[a-z0-9-]+\.(?:js|css|html)|(?:assets|starter)\/[\w.()/-]*)?$/i.test(path) ||
    path.includes('..') ||
    path.includes('/.')
  ) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Security-Policy', csp);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  serve(req, res);
}).listen(port, '127.0.0.1', () => console.log('Museum at http://127.0.0.1:' + port));
