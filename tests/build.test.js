import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { build } from '../src/build.js';
import { site } from '../site.config.js';
import { projects } from '../data/projects.js';
import { countries } from '../data/countries.js';

let out, outWa;
const SITE = site.url;
const read = (dir, p) => readFile(path.join(dir, p), 'utf8');
const exists = (dir, p) => stat(path.join(dir, p)).then(() => true, () => false);
const attr = (html, re) => html.match(re)?.[1];
const visibleText = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ');

const routes = [
  ['/', 'index.html'], ['/services/', 'services/index.html'], ['/reels/', 'reels/index.html'], ['/work/', 'work/index.html'], ['/about/', 'about/index.html'],
  ['/contact/', 'contact/index.html'], ['/privacy/', 'privacy/index.html'],
  ...projects.map((p) => [`/work/${p.slug}/`, `work/${p.slug}/index.html`]),
];

before(async () => {
  out = await mkdtemp(path.join(tmpdir(), 'vws-build-'));
  outWa = await mkdtemp(path.join(tmpdir(), 'vws-build-wa-'));
  await build({ outDir: out, cfg: { ...site, contact: { ...site.contact, whatsappNumber: '' } }, lastmod: '2026-12-13' });
  await build({ outDir: outWa, cfg: site, lastmod: '2026-12-13' });
});
after(async () => { await rm(out, { recursive: true, force: true }); await rm(outWa, { recursive: true, force: true }); });

test('every route, the 404 page and the static assets are emitted', async () => {
  for (const [, file] of routes) assert.ok(await exists(out, file), file);
  for (const f of ['404.html', 'sitemap.xml', 'robots.txt', 'css/main.css', 'js/main.js', 'js/reel.js', 'js/contact.js', 'js/experiments.js', 'manifest.webmanifest', 'img/favicon.svg', 'img/og-image.png']) {
    assert.ok(await exists(out, f), f);
  }
});

test('every page has a unique title, description, canonical, Open Graph, Twitter card and one h1', async () => {
  const titles = new Set();
  for (const [route, file] of routes) {
    const html = await read(out, file);
    const title = attr(html, /<title>([^<]+)<\/title>/);
    assert.ok(title && title.length <= 70, `${route} title: ${title}`);
    assert.ok(!titles.has(title), `duplicate title ${title}`);
    titles.add(title);
    const desc = attr(html, /<meta name="description" content="([^"]+)"/);
    assert.ok(desc && desc.length >= 60 && desc.length <= 160, `${route} description length ${desc?.length}`);
    assert.equal(attr(html, /<link rel="canonical" href="([^"]+)"/), SITE + route, `${route} canonical`);
    assert.equal(attr(html, /<meta property="og:url" content="([^"]+)"/), SITE + route);
    assert.equal(attr(html, /<meta property="og:image" content="([^"]+)"/), SITE + '/img/og-image.png');
    assert.ok(attr(html, /<meta property="og:title" content="([^"]+)"/));
    assert.equal(attr(html, /<meta name="twitter:card" content="([^"]+)"/), 'summary_large_image');
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${route} must have exactly one h1`);
    assert.match(html, /<html lang="en"/);
    assert.match(html, /<link rel="alternate" hreflang="x-default" href="[^"]+"/);
  }
});

test('home page JSON-LD describes the organisation as part of Vyastha without invented facts', async () => {
  const html = await read(out, 'index.html');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const org = blocks.find((b) => b['@type'] === 'Organization');
  assert.equal(org.name, 'Vyastha WebStudio');
  assert.equal(org.url, SITE + '/');
  assert.equal(org.parentOrganization.url, 'https://vyastha.in');
  for (const forbidden of ['aggregateRating', 'review', 'award', 'address', 'employee', 'foundingDate', 'areaServed']) {
    assert.equal(org[forbidden], undefined, `Organization must not claim ${forbidden}`);
  }
  assert.ok(blocks.find((b) => b['@type'] === 'WebSite'));
});

test('inner pages carry breadcrumbs and the contact page declares itself a ContactPage', async () => {
  const html = await read(out, 'work/loomhouse/index.html');
  const types = [...html.matchAll(/"@type":"([A-Za-z]+)"/g)].map((m) => m[1]);
  assert.ok(types.includes('BreadcrumbList'));
  assert.ok(types.includes('CreativeWork') || types.includes('WebPage'));
  assert.ok(!types.includes('Review') && !types.includes('AggregateRating'));
  assert.match(await read(out, 'contact/index.html'), /"@type":"ContactPage"/);
});

test('sitemap lists every indexable route and excludes the 404 page', async () => {
  const xml = await read(out, 'sitemap.xml');
  for (const [route] of routes) assert.ok(xml.includes(`<loc>${SITE}${route}</loc>`), route);
  assert.ok(!xml.includes('404'));
  const robots = await read(out, 'robots.txt');
  assert.match(robots, new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
  assert.match(await read(out, '404.html'), /<meta name="robots" content="noindex/);
});

test('concept projects are clearly labelled everywhere they appear', async () => {
  for (const p of projects.filter((x) => x.type === 'concept')) {
    const page = visibleText(await read(out, `work/${p.slug}/index.html`));
    assert.match(page, /Concept project/i, p.slug);
    assert.ok(page.includes(p.disclosure), `${p.slug} disclosure`);
  }
  const home = visibleText(await read(out, 'index.html'));
  const work = visibleText(await read(out, 'work/index.html'));
  for (const text of [home, work]) {
    assert.match(text, /Concept/);
    for (const p of projects) assert.ok(text.includes(p.title), `${p.title} listed`);
  }
});

test('no fabricated social proof, statistics, prices or delivery promises on any page', async () => {
  const forbidden = [
    [/testimonial/i, 'testimonials'], [/award[- ]winning/i, 'award claims'], [/\b\d[\d,]*\+?\s+(happy\s+)?(clients|customers|projects|websites)\b/i, 'client/project counts'],
    [/\b\d+\s*(\+|plus)?\s*years\b/i, 'years of experience'], [/\bguarantee/i, 'guarantees'], [/\bwithin\s+\d+\s+(days|weeks|hours)/i, 'delivery promises'],
    [/[₹$€£]\s?\d/, 'prices'], [/\bstarting (at|from)\b/i, 'starting prices'], [/trusted by/i, 'trusted-by claims'], [/\d+%/, 'percentage statistics'],
  ];
  const files = [...routes.map((r) => r[1]), '404.html'];
  for (const file of files) {
    // The one price allowed is the owner-confirmed AI reel starting price from site.config.js.
    const price = `${site.offers.currencySymbol}${site.offers.reelFromPrice}`;
    const text = visibleText(await read(out, file)).replace(new RegExp(`starting at\\s*${price}`, 'gi'), '').replaceAll(price, '');
    for (const [re, label] of forbidden) assert.doesNotMatch(text, re, `${file} contains ${label}`);
  }
});

test('home page carries the approved brand statement and the Vyastha relationship', async () => {
  const text = visibleText(await read(out, 'index.html'));
  assert.match(text, /We don.t just build websites\. We build digital experiences\./);
  assert.match(text, /A Vyastha Company/);
  assert.match(text, /Premium Website Development & Digital Solutions/);
  assert.match(await read(out, 'index.html'), /href="https:\/\/vyastha\.in"/);
});

test('contact form has every required field, a full country list and a hidden honeypot', async () => {
  const html = await read(out, 'contact/index.html');
  for (const name of ['name', 'company', 'email', 'phone', 'country', 'dialCode', 'websiteType', 'requirements', 'budgetCurrency', 'budgetAmount', 'additional', 'hp_note', 'startedAt']) {
    assert.match(html, new RegExp(`name="${name}"`), name);
  }
  const options = html.match(/<select[^>]*name="country"[\s\S]*?<\/select>/)[0].match(/<option /g).length;
  assert.ok(options >= countries.length, `country options ${options}`);
  assert.match(html, /<option value="IN" data-dial="91" selected>/);
  assert.match(html, /<div class="hp" aria-hidden="true">/);
  assert.match(html, /action="\/api\/enquiry"/);
  assert.match(html, /mailto:vyastha\.official@gmail\.com/);
});

test('WhatsApp enquiry is hidden until a number is configured, then links to wa.me', async () => {
  assert.doesNotMatch(await read(out, 'contact/index.html'), /wa\.me/);
  const html = await read(outWa, 'contact/index.html');
  assert.match(html, /https:\/\/wa\.me\/919826880544/);
});

test('budget field can be switched off from configuration', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'vws-nobudget-'));
  try {
    await build({ outDir: dir, cfg: { ...site, budget: { ...site.budget, enabled: false } }, lastmod: '2026-12-13' });
    assert.doesNotMatch(await read(dir, 'contact/index.html'), /name="budgetAmount"/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('only one locale is built today, with hreflang ready for more', async () => {
  const entries = await readdir(out);
  assert.ok(!entries.includes('hi'));
  const html = await read(out, 'about/index.html');
  assert.match(html, /<link rel="alternate" hreflang="en" href="[^"]+\/about\/"/);
});

test('the build fails loudly when project data is invalid', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'vws-bad-'));
  try {
    await assert.rejects(() => build({ outDir: dir, cfg: site, projectsOverride: [{ slug: 'x', type: 'concept' }], lastmod: '2026-12-13' }), /Invalid project data/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('a client project renders its outcome, consented testimonial and sourced metrics, without concept labels', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'vws-client-'));
  const real = {
    slug: 'acme-furniture', type: 'client', title: 'Acme Furniture', summary: 'A new online store for a family-run furniture maker.',
    category: 'E-commerce', year: 2027, tags: ['Storefront'], client: { name: 'Acme Furniture Pvt Ltd' },
    outcome: 'Launched a new store with online ordering.', art: 'loomhouse', palette: { bg: '#fff', fg: '#111', accent: '#c4552d' },
    explores: [{ title: 'Catalogue', text: 'A browsable catalogue.' }], approach: ['Started from the products.'],
    testimonial: { quote: 'Clear and calm to work with.', person: 'A. Person', role: 'Owner', consent: true },
    metrics: [{ label: 'Pages per visit', value: 'Up', source: 'Client analytics export' }],
  };
  try {
    await build({ outDir: dir, cfg: site, projectsOverride: [real, ...projects], lastmod: '2026-12-13' });
    const page = visibleText(await read(dir, 'work/acme-furniture/index.html'));
    assert.ok(page.includes('Launched a new store with online ordering.'));
    assert.ok(page.includes('Clear and calm to work with.') && page.includes('A. Person'));
    assert.ok(page.includes('Client analytics export'));
    assert.ok(page.includes('Acme Furniture Pvt Ltd'));
    const raw = await read(dir, 'work/acme-furniture/index.html');
    assert.doesNotMatch(raw, /class="disclosure"/);
    assert.doesNotMatch(raw, /<title>Concept project/);
    assert.doesNotMatch(page, /What this concept explores/);
    assert.match(await read(dir, 'sitemap.xml'), /work\/acme-furniture\//);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('the AI reel starting price comes from config and no placeholder token leaks', async () => {
  const price = `${site.offers.currencySymbol}${site.offers.reelFromPrice}`;
  for (const [, file] of routes) assert.doesNotMatch(await read(out, file), /\{price\}/, `${file} has a raw token`);
  assert.match(visibleText(await read(out, 'reels/index.html')), new RegExp(`Starting at ${price}`));
  assert.match(visibleText(await read(out, 'index.html')), new RegExp(`starting at ${price}`));
});
