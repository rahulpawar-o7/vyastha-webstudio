export function localizedPath(route, locale, defaultLocale) {
  return locale === defaultLocale ? route : `/${locale}${route}`;
}

export function canonicalUrl(siteUrl, route, locale, defaultLocale) {
  return siteUrl.replace(/\/$/, '') + localizedPath(route, locale, defaultLocale);
}

/** hreflang alternates for one route. Only locales that are actually built should be passed in. */
export function hreflangLinks({ siteUrl, route, locales, defaultLocale }) {
  const links = locales.map((l) => ({ hreflang: l, href: canonicalUrl(siteUrl, route, l, defaultLocale) }));
  links.push({ hreflang: 'x-default', href: canonicalUrl(siteUrl, route, defaultLocale, defaultLocale) });
  return links;
}

const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function sitemapXml({ siteUrl, routes, locales, defaultLocale, lastmod }) {
  const multi = locales.length > 1;
  const urls = [];
  for (const route of routes) {
    for (const locale of locales) {
      const loc = canonicalUrl(siteUrl, route, locale, defaultLocale);
      const alternates = multi
        ? hreflangLinks({ siteUrl, route, locales, defaultLocale })
            .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${xmlEscape(a.href)}"/>`)
            .join('\n') + '\n'
        : '';
      urls.push(`  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export function robotsTxt({ siteUrl }) {
  return `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl.replace(/\/$/, '')}/sitemap.xml\n`;
}

/** Serialise JSON-LD so no string inside it can terminate the script element. */
export function jsonLdScript(obj) {
  const json = JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
  return `<script type="application/ld+json">${json}</script>`;
}
