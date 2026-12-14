import { html, raw } from '../lib/html.js';
import { canonicalUrl, hreflangLinks, jsonLdScript, localizedPath } from '../lib/seo.js';

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..500&family=Outfit:wght@300..700&display=swap';

export function organizationJsonLd(cfg, t) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${cfg.url}/#organization`,
    name: cfg.name,
    url: `${cfg.url}/`,
    logo: `${cfg.url}/img/icon-512.png`,
    description: t.meta.home.description,
    parentOrganization: { '@type': 'Organization', name: cfg.parent.name, url: cfg.parent.url },
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: cfg.contact.email },
  };
  if (cfg.social.length) org.sameAs = cfg.social;
  return org;
}

export function websiteJsonLd(cfg, locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${cfg.url}/#website`,
    url: `${cfg.url}/`,
    name: cfg.name,
    inLanguage: cfg.localeMeta[locale].htmlLang,
    publisher: { '@id': `${cfg.url}/#organization` },
  };
}

export function breadcrumbJsonLd(cfg, locale, trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: canonicalUrl(cfg.url, item.route, locale, cfg.defaultLocale),
    })),
  };
}

function header(ctx) {
  const { t, cfg, locale, route } = ctx;
  const href = (r) => localizedPath(r, locale, cfg.defaultLocale);
  const current = (r) => (r === '/' ? route === '/' : route.startsWith(r));
  return html`
    <header class="site-header" data-site-header>
      <div class="site-header__bar wrap">
        <a class="brand" href="${href('/')}" aria-label="${cfg.name}, ${t.ui.homeLabel}">
          <img src="/img/logo-on-dark.png" alt="${cfg.name}" width="224" height="34" decoding="async">
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-nav-toggle>
          <span class="nav-toggle__label">${t.actions.menu}</span>
          <span class="nav-toggle__icon" aria-hidden="true"></span>
        </button>
        <nav class="nav" id="primary-nav" aria-label="${t.ui.primaryNav}" data-nav>
          <ul class="nav__list">
            ${t.nav.map((n) => html`<li><a class="nav__link" href="${href(n.href)}" ${current(n.href) ? raw('aria-current="page"') : ''}>${n.label}</a></li>`)}
          </ul>
          <a class="btn btn--primary btn--sm nav__cta" href="${href('/contact/')}">${t.actions.start}</a>
        </nav>
      </div>
    </header>`;
}

function footer(ctx) {
  const { t, cfg, locale } = ctx;
  const href = (r) => localizedPath(r, locale, cfg.defaultLocale);
  return html`
    <footer class="site-footer">
      <div class="wrap site-footer__grid">
        <div class="site-footer__brand">
          <img src="/img/logo-on-dark.png" alt="${cfg.name}" width="224" height="34" loading="lazy" decoding="async">
          <p class="site-footer__relation">${t.brand.relation}</p>
          <p class="site-footer__position">${t.brand.positioning}</p>
          <p class="site-footer__desc">${t.footer.description}</p>
        </div>
        <nav class="site-footer__col" aria-label="${t.footer.explore}">
          <h2 class="site-footer__h">${t.footer.explore}</h2>
          <ul>${t.nav.map((n) => html`<li><a href="${href(n.href)}">${n.label}</a></li>`)}</ul>
        </nav>
        <nav class="site-footer__col" aria-label="${t.footer.company}">
          <h2 class="site-footer__h">${t.footer.company}</h2>
          <ul>
            <li><a href="${cfg.parent.url}">${t.footer.parentLink}</a></li>
            <li><a href="mailto:${cfg.contact.email}">${cfg.contact.email}</a></li>
            <li><a href="${href('/privacy/')}">${t.footer.privacy}</a></li>
          </ul>
        </nav>
      </div>
      <div class="wrap site-footer__legal">
        <p>&copy; ${new Date().getFullYear()} ${cfg.legalName}. ${t.footer.rights}</p>
      </div>
    </footer>`;
}

/**
 * Wraps page content in the full HTML document with all SEO tags.
 * ctx: { t, cfg, locale, route, locales (built locales), meta:{title,description}, jsonLd:[], noindex, pageClass }
 */
export function layout(ctx, content) {
  const { t, cfg, locale, route, meta, jsonLd = [], noindex = false, pageClass = '' } = ctx;
  const url = canonicalUrl(cfg.url, route, locale, cfg.defaultLocale);
  const image = `${cfg.url}/img/og-image.png`;
  const lang = cfg.localeMeta[locale];
  const alternates = noindex ? [] : hreflangLinks({ siteUrl: cfg.url, route, locales: ctx.locales, defaultLocale: cfg.defaultLocale });
  return html`<!doctype html>
<html lang="${lang.htmlLang}" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${meta.title}</title>
  <meta name="description" content="${meta.description}">
  ${noindex ? raw('<meta name="robots" content="noindex, follow">') : raw('<meta name="robots" content="index, follow, max-image-preview:large">')}
  <link rel="canonical" href="${url}">
  ${alternates.map((a) => html`<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`)}
  <meta name="theme-color" content="${cfg.themeColor}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${cfg.name}">
  <meta property="og:locale" content="${lang.ogLocale}">
  <meta property="og:title" content="${meta.title}">
  <meta property="og:description" content="${meta.description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${cfg.name}: ${t.brand.statement.join(' ')}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${meta.title}">
  <meta name="twitter:description" content="${meta.description}">
  <meta name="twitter:image" content="${image}">
  <link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${FONTS_HREF}">
  <link rel="stylesheet" href="/css/main.css">
  <script src="/js/boot.js"></script>
  ${jsonLd.map((j) => raw(jsonLdScript(j)))}
</head>
<body class="${pageClass}">
  <a class="skip-link" href="#main">${t.actions.skip}</a>
  ${header(ctx)}
  <main id="main">
    ${content}
  </main>
  ${footer(ctx)}
  <script src="/js/main.js" defer></script>
  ${(ctx.scripts || []).map((s) => html`<script src="${s}" defer></script>`)}
</body>
</html>`;
}
