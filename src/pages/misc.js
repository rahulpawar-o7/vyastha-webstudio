import { html } from '../lib/html.js';
import { breadcrumbJsonLd } from '../components/layout.js';
import { pageHead, link } from '../components/ui.js';

export function privacy(ctx) {
  const { t, cfg, locale } = ctx;
  const p = t.privacy;
  const content = html`
    ${pageHead(ctx, { h1: p.h1, lede: p.intro })}
    <section class="section">
      <div class="wrap prose prose--narrow">
        <p class="prose__meta">${p.updated}</p>
        ${p.sections.map((s) => html`<h2 class="prose__h">${s.title}</h2><p>${s.body}</p>`)}
        <p>${t.ui.emailLabel}: <a href="mailto:${cfg.contact.email}">${cfg.contact.email}</a></p>
      </div>
    </section>`;
  return {
    meta: t.meta.privacy,
    pageClass: 'page-privacy',
    jsonLd: [breadcrumbJsonLd(cfg, locale, [{ name: t.brand.name, route: '/' }, { name: p.h1, route: '/privacy/' }])],
    content,
  };
}

export function notFound(ctx) {
  const { t } = ctx;
  const content = html`
    ${pageHead(ctx, { h1: t.notFound.h1, lede: t.notFound.body })}
    <section class="section">
      <div class="wrap hero__actions">
        <a class="btn btn--primary" href="${link(ctx, '/')}">${t.notFound.home}</a>
        <a class="btn btn--ghost-dark" href="${link(ctx, '/contact/')}">${t.actions.start}</a>
      </div>
    </section>`;
  return { meta: t.meta.notFound, noindex: true, pageClass: 'page-404', jsonLd: [], content };
}
