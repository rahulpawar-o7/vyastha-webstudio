import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createAppServer } from '../server/server.js';

let tmp, srv, base;
const body = () => ({
  name: 'Liam Carter', company: 'Carter & Co', email: 'liam@example.co.uk', phone: '07911 123456',
  country: 'GB', dialCode: '44', websiteType: 'Business website',
  requirements: 'A new marketing website for our consultancy.', budgetCurrency: 'GBP', budgetAmount: '5-8k',
  additional: '', hp_note: '', startedAt: Date.now() - 20_000,
});
const post = (b, headers = {}) => fetch(base + '/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: typeof b === 'string' ? b : JSON.stringify(b) });

before(async () => {
  tmp = await mkdtemp(path.join(tmpdir(), 'vws-'));
  await mkdir(path.join(tmp, 'dist', 'work'), { recursive: true });
  await writeFile(path.join(tmp, 'dist', 'index.html'), '<h1>home</h1>');
  await writeFile(path.join(tmp, 'dist', 'work', 'index.html'), '<h1>work</h1>');
  await writeFile(path.join(tmp, 'dist', '404.html'), '<h1>nope</h1>');
  await writeFile(path.join(tmp, 'secret.txt'), 'top secret');
  srv = createAppServer({ distDir: path.join(tmp, 'dist'), dataDir: path.join(tmp, 'data'), env: {} });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${srv.address().port}`;
});
after(async () => {
  await new Promise((r) => srv.close(r));
  await rm(tmp, { recursive: true, force: true });
});

test('serves index.html for / and directory pages, with security headers', async () => {
  const res = await fetch(base + '/');
  assert.equal(res.status, 200);
  assert.equal(await res.text(), '<h1>home</h1>');
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.match(res.headers.get('content-security-policy'), /default-src 'self'/);
  assert.equal(res.headers.get('x-frame-options'), 'DENY');
  assert.equal((await (await fetch(base + '/work/')).text()), '<h1>work</h1>');
  assert.equal((await (await fetch(base + '/work')).text()), '<h1>work</h1>');
});

test('unknown paths get the branded 404 page with status 404', async () => {
  const res = await fetch(base + '/missing/page');
  assert.equal(res.status, 404);
  assert.equal(await res.text(), '<h1>nope</h1>');
});

test('path traversal never escapes the dist directory', async () => {
  for (const p of ['/../secret.txt', '/%2e%2e/secret.txt', '/..%2fsecret.txt']) {
    const res = await fetch(base + p);
    assert.equal(res.status, 404, p);
    assert.doesNotMatch(await res.text(), /top secret/);
  }
});

test('POST /api/enquiry stores a valid enquiry as one JSON line', async () => {
  const res = await post(body());
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.ok, true);
  const lines = (await readFile(path.join(tmp, 'data', 'enquiries.jsonl'), 'utf8')).trim().split('\n');
  const saved = JSON.parse(lines.at(-1));
  assert.equal(saved.reference, json.reference);
  assert.equal(saved.phone, '+447911123456');
  assert.equal(saved.budget.currency, 'GBP');
});

test('invalid enquiry returns 422 with field errors', async () => {
  const res = await post({ ...body(), email: 'bad' });
  assert.equal(res.status, 422);
  assert.ok((await res.json()).errors.email);
});

test('malformed JSON returns 400 and oversized bodies return 413', async () => {
  assert.equal((await post('{not json')).status, 400);
  assert.equal((await post('x'.repeat(40_000))).status, 413);
});

test('GET /api/enquiry is 405 and wrong content-type is 415', async () => {
  assert.equal((await fetch(base + '/api/enquiry')).status, 405);
  const res = await fetch(base + '/api/enquiry', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: '{}' });
  assert.equal(res.status, 415);
});

test('cross-site browser posts are refused', async () => {
  const res = await post(body(), { origin: 'https://evil.example' });
  assert.equal(res.status, 403);
});

test('health endpoint reports ok', async () => {
  const res = await fetch(base + '/healthz');
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'ok');
});
