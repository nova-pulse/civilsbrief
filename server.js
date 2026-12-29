'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const healthHandler = require('./api/health');
const feedsHandler = require('./api/feeds');
const discoverHandler = require('./api/discover');
const synthesizeHandler = require('./api/synthesize');
const aiExplainHandler = require('./api/ai-explain');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function serveStatic(res, reqPath) {
  const safePath = reqPath === '/' ? '/index.html' : reqPath;
  const fullPath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        const indexHtml = path.join(PUBLIC_DIR, 'index.html');
        fs.readFile(indexHtml, (iErr, iContent) => {
          if (iErr) { res.writeHead(404); return res.end('Not Found'); }
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(iContent);
        });
        return;
      }
      res.writeHead(500);
      return res.end('Server Error');
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = reqUrl.pathname;

  if (pathname === '/api/health') return healthHandler(req, res);
  if (pathname === '/api/feeds') return feedsHandler(req, res);
  if (pathname === '/api/discover') return discoverHandler(req, res);
  if (pathname === '/api/synthesize') return synthesizeHandler(req, res);
  if (pathname === '/api/ai-explain') return aiExplainHandler(req, res);

  serveStatic(res, pathname);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`CivilsBrief running at http://127.0.0.1:${PORT}`);
});
