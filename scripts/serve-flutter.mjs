import http from 'http';
import fs from 'fs';
import path from 'path';

const PORT = 8080;
const HOST = '0.0.0.0';
// Flutter web build output lives in the separate launcher project.
const ROOT = path.resolve(
  process.env.FLUTTER_WEB_ROOT ||
    '../_launcher_src/build/web',
);

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.mjs': 'application/javascript',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8',
  '.dat': 'application/octet-stream',
};

function serveFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mime[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found\n');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  // Prevent directory traversal.
  const requested = path.normalize(req.url || '/');
  if (requested.includes('..')) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden\n');
    return;
  }

  let filePath = path.join(ROOT, requested === '/' ? '/index.html' : requested);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // SPA fallback: serve index.html so client-side routing works.
      filePath = path.join(ROOT, 'index.html');
      serveFile(res, filePath);
      return;
    }
    serveFile(res, filePath);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`[serve-flutter] Flutter web server listening on ${HOST}:${PORT} (root: ${ROOT})`);
});
