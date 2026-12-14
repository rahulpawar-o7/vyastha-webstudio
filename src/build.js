import { mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site, assertProductionConfig } from '../site.config.js';
import { projects as shippedProjects } from '../data/projects.js';
import { assertValidProjects } from './lib/projects.js';
import { layout } from './components/layout.js';
import { sitemapXml, robotsTxt, localizedPath } from './lib/seo.js';
import { toString } from './lib/html.js';
import { home } from './pages/home.js';
import { services } from './pages/services.js';
import { work } from './pages/work.js';
import { project } from './pages/project.js';
import { about } from './pages/about.js';
import { contact } from './pages/contact.js';
import { privacy, notFound } from './pages/misc.js';
import { reels } from './pages/reels.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function loadContent(locale) {
  const mod = await import(pathToFileURL(path.join(ROOT, 'content', `${locale}.js`)).href);
  return mod.default;
}

/** Fills {price} tokens everywhere in the content so the starting price lives in one place (site.config.js). */
export function fillTokens(value, tokens) {
  if (typeof value === 'string') return value.replace(/\{(\w+)\}/g, (m, k) => (k in tokens ? tokens[k] : m));
  if (Array.isArray(value)) return value.map((v) => fillTokens(v, tokens));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillTokens(v, tokens)]));
  return value;
}

/**
 * Renders the whole site into outDir.
 * Locales listed in cfg.locales are built only if content/<locale>.js exists, so adding
 * a language is: create the content file, add the code to site.config.js, rebuild.
 */
export async function build({ outDir = path.join(ROOT, 'dist'), cfg = site, projectsOverride, lastmod = new Date().toISOString().slice(0, 10) } = {}) {
  const problems = assertProductionConfig(cfg);
  if (problems.length) throw new Error('Configuration problems:\n - ' + problems.join('\n - '));

  const projects = projectsOverride ?? shippedProjects;
  assertValidProjects(projects);

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const contents = {};
  const tokens = { price: `${cfg.offers.currencySymbol}${cfg.offers.reelFromPrice}` };
  for (const locale of cfg.locales) contents[locale] = fillTokens(await loadContent(locale), tokens);
  const locales = cfg.locales;

  const staticRoutes = [
    ['/', home], ['/services/', services], ['/reels/', reels], ['/work/', work], ['/about/', about], ['/contact/', contact], ['/privacy/', privacy],
  ];
  const routeList = [...staticRoutes.map(([r]) => r), ...projects.map((p) => `/work/${p.slug}/`)];

  const written = [];
  async function emit(file, text) {
    const dest = path.join(outDir, file);
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, text);
    written.push(file);
  }

  for (const locale of locales) {
    const t = contents[locale];
    const base = { t, cfg, locale, locales, projects };
    const pages = [
      ...staticRoutes.map(([route, fn]) => [route, (ctx) => fn(ctx)]),
      ...projects.map((p) => [`/work/${p.slug}/`, (ctx) => project(ctx, p)]),
    ];
    for (const [route, render] of pages) {
      const ctx = { ...base, route };
      const page = render(ctx);
      const doc = layout({ ...ctx, meta: page.meta, jsonLd: page.jsonLd, noindex: page.noindex, pageClass: page.pageClass, scripts: page.scripts }, page.content);
      await emit(path.posix.join(localizedPath(route, locale, cfg.defaultLocale), 'index.html').replace(/^\//, ''), toString(doc));
    }
  }

  // 404 (default locale only; servers cannot pick a locale for a missing URL)
  {
    const locale = cfg.defaultLocale;
    const ctx = { t: contents[locale], cfg, locale, locales: [locale], projects, route: '/404.html' };
    const page = notFound(ctx);
    await emit('404.html', toString(layout({ ...ctx, meta: page.meta, jsonLd: page.jsonLd, noindex: true, pageClass: page.pageClass }, page.content)));
  }

  await emit('sitemap.xml', sitemapXml({ siteUrl: cfg.url, routes: routeList, locales, defaultLocale: cfg.defaultLocale, lastmod }));
  await emit('robots.txt', robotsTxt({ siteUrl: cfg.url }));
  await emit('manifest.webmanifest', JSON.stringify({
    name: cfg.name, short_name: 'WebStudio', description: contents[cfg.defaultLocale].meta.home.description,
    start_url: '/', display: 'standalone', background_color: cfg.themeColor, theme_color: cfg.themeColor,
    icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
  }, null, 2));

  await cp(path.join(ROOT, 'public'), outDir, { recursive: true });
  return { pages: written };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { pages } = await build({});
  console.log(`Built ${pages.length} files into dist/`);
}
