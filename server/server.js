import http from 'node:http';
import path from 'node:path';
import { stat, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { handleEnquiry, createRateLimiter } from './enquiry.js';
import { createStore } from './store.js';
import { createDeliverer } from './delivery.js';
import { countries } from '../data/countries.js';
import { site } from '../site.config.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAX_BODY = 32 * 1024;
const DRAIN_LIMIT = 1024 * 1024;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const SECURITY_HEADERS = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'content-security-policy': [
    "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com", "img-src 'self' data:", "connect-src 'self'",
    "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", "object-src 'none'",
  ].join('; '),
};

function send(res, status, headers, body) {
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  res.end(body);
}
const sendJson = (res, status, obj, extra = {}) =>
  send(res, status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra }, JSON.stringify(obj));

function readJsonBody(req) {
  return new Promise((resolve) => {
    let size = 0;
    let tooBig = false;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > DRAIN_LIMIT) return req.destroy();
      if (size > MAX_BODY) { tooBig = true; return; }
      if (!tooBig) chunks.push(c);
    });
    req.on('error', () => resolve({ error: 400 }));
    req.on('end', () => {
      if (tooBig) return resolve({ error: 413 });
      try { resolve({ body: JSON.parse(Buffer.concat(chunks).toString('utf8')) }); } catch { resolve({ error: 400 }); }
    });
  });
}

function clientIp(req, env) {
  if (env.TRUST_PROXY === '1') {
    const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (fwd) return fwd;
  }
  return req.socket.remoteAddress || 'unknown';
}

function originAllowed(req, env) {
  const origin = req.headers.origin;
  if (!origin) return true;
  let host;
  try { host = new URL(origin).host; } catch { return false; }
  const allowed = new Set([req.headers.host]);
  try { allowed.add(new URL(env.SITE_URL || site.url).host); } catch { /* ignore */ }
  return allowed.has(host);
}

export function createAppServer({ distDir = path.join(ROOT, 'dist'), dataDir = path.join(ROOT, 'storage'), env = process.env, deliver } = {}) {
  const distRoot = path.resolve(distDir);
  const deps = {
    config: { countries, websiteTypes: site.websiteTypes, currencies: site.budget.currencies },
    limiter: createRateLimiter({ max: 5, windowMs: 10 * 60 * 1000 }),
    invalidLimiter: createRateLimiter({ max: 40, windowMs: 10 * 60 * 1000 }),
    store: createStore(dataDir),
    deliver: deliver ?? createDeliverer(env),
  };

  async function serveStatic(req, res, pathname) {
    let rel;
    try { rel = decodeURIComponent(pathname); } catch { return notFound(res, req); }
    if (rel.includes('\0')) return notFound(res, req);
    let target = path.resolve(distRoot, '.' + path.posix.normalize('/' + rel));
    if (target !== distRoot && !target.startsWith(distRoot + path.sep)) return notFound(res, req);

    let info = await stat(target).catch(() => null);
    if (info?.isDirectory()) {
      if (!pathname.endsWith('/')) return send(res, 301, { location: pathname + '/' + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '') }, '');
      target = path.join(target, 'index.html');
      info = await stat(target).catch(() => null);
    }
    if (!info?.isFile()) return notFound(res, req);

    const ext = path.extname(target).toLowerCase();
    const isHtml = ext === '.html';
    const data = req.method === 'HEAD' ? '' : await readFile(target);
    send(res, 200, {
      'content-type': MIME[ext] || 'application/octet-stream',
      'cache-control': isHtml ? 'public, max-age=0, must-revalidate' : 'public, max-age=86400, stale-while-revalidate=604800',
      'content-length': info.size,
    }, data);
  }

  async function notFound(res, req) {
    const page = await readFile(path.join(distRoot, '404.html')).catch(() => Buffer.from('Not found'));
    send(res, 404, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }, req.method === 'HEAD' ? '' : page);
  }

  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/healthz') return sendJson(res, 200, { status: 'ok' });

      if (url.pathname === '/api/enquiry') {
        if (req.method !== 'POST') return sendJson(res, 405, { ok: false, message: 'Use POST.' }, { allow: 'POST' });
        if (!originAllowed(req, env)) return sendJson(res, 403, { ok: false, message: 'Cross-site requests are not allowed.' });
        if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
          return sendJson(res, 415, { ok: false, message: 'Send application/json.' });
        }
        const parsed = await readJsonBody(req);
        if (parsed.error === 413) return sendJson(res, 413, { ok: false, message: 'That enquiry is too large.' });
        if (parsed.error) return sendJson(res, 400, { ok: false, message: 'Could not read the enquiry.' });
        const out = await handleEnquiry({ body: parsed.body, ip: clientIp(req, env) }, deps);
        return sendJson(res, out.status, out.json);
      }

      if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { ok: false }, { allow: 'GET, HEAD' });
      return await serveStatic(req, res, url.pathname);
    } catch (err) {
      console.error('[server]', err);
      if (!res.headersSent) sendJson(res, 500, { ok: false, message: 'Something went wrong.' });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '0.0.0.0';
  createAppServer({ dataDir: process.env.DATA_DIR || path.join(ROOT, 'storage') }).listen(port, host, () =>
    console.log(`Vyastha WebStudio listening on http://${host}:${port}`));
}
