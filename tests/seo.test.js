import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalUrl, hreflangLinks, sitemapXml, robotsTxt, jsonLdScript, localizedPath } from '../src/lib/seo.js';

const SITE = 'https://webstudio.vyastha.in';

test('localizedPath keeps the default locale at the root and prefixes others', () => {
  assert.equal(localizedPath('/services/', 'en', 'en'), '/services/');
  assert.equal(localizedPath('/services/', 'hi', 'en'), '/hi/services/');
  assert.equal(localizedPath('/', 'hi', 'en'), '/hi/');
});

test('canonicalUrl is absolute, has a trailing slash and no query or hash', () => {
  assert.equal(canonicalUrl(SITE, '/work/', 'en', 'en'), 'https://webstudio.vyastha.in/work/');
  assert.equal(canonicalUrl(SITE, '/', 'en', 'en'), 'https://webstudio.vyastha.in/');
});

test('hreflang for a single-locale site is just x-default plus the one language', () => {
  const links = hreflangLinks({ siteUrl: SITE, route: '/about/', locales: ['en'], defaultLocale: 'en' });
  assert.deepEqual(links, [
    { hreflang: 'en', href: 'https://webstudio.vyastha.in/about/' },
    { hreflang: 'x-default', href: 'https://webstudio.vyastha.in/about/' },
  ]);
});

test('hreflang lists every locale and x-default points at the default locale', () => {
  const links = hreflangLinks({ siteUrl: SITE, route: '/about/', locales: ['en', 'hi'], defaultLocale: 'en' });
  assert.deepEqual(links.map((l) => l.hreflang), ['en', 'hi', 'x-default']);
  assert.equal(links[1].href, 'https://webstudio.vyastha.in/hi/about/');
  assert.equal(links[2].href, 'https://webstudio.vyastha.in/about/');
});

test('sitemapXml lists each route once with alternates when multilingual', () => {
  const xml = sitemapXml({ siteUrl: SITE, routes: ['/', '/work/'], locales: ['en'], defaultLocale: 'en', lastmod: '2026-12-13' });
  assert.equal((xml.match(/<url>/g) || []).length, 2);
  assert.match(xml, /<loc>https:\/\/webstudio\.vyastha\.in\/work\/<\/loc>/);
  assert.match(xml, /<lastmod>2026-12-13<\/lastmod>/);
  const multi = sitemapXml({ siteUrl: SITE, routes: ['/'], locales: ['en', 'hi'], defaultLocale: 'en', lastmod: '2026-12-13' });
  assert.equal((multi.match(/<url>/g) || []).length, 2);
  assert.match(multi, /xhtml:link rel="alternate" hreflang="hi" href="https:\/\/webstudio\.vyastha\.in\/hi\/"/);
});

test('robotsTxt allows crawling, blocks the API and points at the sitemap', () => {
  const r = robotsTxt({ siteUrl: SITE });
  assert.match(r, /User-agent: \*/);
  assert.match(r, /Disallow: \/api\//);
  assert.match(r, /Sitemap: https:\/\/webstudio\.vyastha\.in\/sitemap\.xml/);
});

test('jsonLdScript escapes characters that could break out of the script tag', () => {
  const s = jsonLdScript({ name: '</script><script>alert(1)</script>' });
  assert.doesNotMatch(s.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, ''), /<\/script>/);
  assert.match(s, /^<script type="application\/ld\+json">/);
});
