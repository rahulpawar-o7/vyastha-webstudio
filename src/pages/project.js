import { html } from '../lib/html.js';
import { breadcrumbJsonLd } from '../components/layout.js';
import { projectArt } from '../components/art.js';
import { pageHead, projectPlate, ctaBand, conceptBadge, link } from '../components/ui.js';
import { canonicalUrl } from '../lib/seo.js';

function fit(text, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '\u2026';
}

export function projectMeta(p) {
  const prefix = p.type === 'concept' ? 'Concept project: ' : '';
  const base = p.type === 'concept' && !/concept/i.test(p.summary) ? `Concept project. ${p.summary}` : p.summary;
  return { title: `${prefix}${p.title} | Vyastha WebStudio`, description: fit(base) };
}

export function project(ctx, p) {
  const { t, cfg, locale } = ctx;
  const pr = t.project;
  const others = ctx.projects.filter((x) => x.slug !== p.slug);
  const isConcept = p.type === 'concept';
  const crumb = html`<a href="${link(ctx, '/work/')}">${pr.backToWork}</a>`;

  const content = html`
    ${pageHead(ctx, { h1: p.title, lede: p.summary, crumb })}

    <section class="section section--deep project-hero" style="--plate-accent:${p.palette.accent}">
      <div class="wrap">
        ${isConcept ? html`
          <aside class="disclosure" aria-label="${pr.conceptLabel}">
            ${conceptBadge(ctx)}
            <p class="disclosure__text"><strong>${pr.conceptLabel}.</strong> ${p.disclosure}</p>
          </aside>` : ''}
        <figure class="project-art">${projectArt(p)}</figure>
        <dl class="project-facts">
          <div><dt>${t.ui.facts.type}</dt><dd>${isConcept ? pr.notClient : p.client.name}</dd></div>
          <div><dt>${t.ui.facts.category}</dt><dd>${p.category}</dd></div>
          <div><dt>${t.ui.facts.year}</dt><dd>${p.year}</dd></div>
          <div><dt>${t.ui.facts.focus}</dt><dd>${p.tags.join(', ')}</dd></div>
        </dl>
      </div>
    </section>

    ${!isConcept ? html`
    <section class="section section--light outcome">
      <div class="wrap split">
        <h2 class="section__title">${pr.outcomeHeading}</h2>
        <div class="prose">
          <p>${p.outcome}</p>
          ${p.metrics?.length ? html`<dl class="project-facts project-facts--light">${p.metrics.map((m) => html`<div><dt>${m.label}</dt><dd>${m.value}</dd><dd class="metric__source">${pr.sourceLabel}: ${m.source}</dd></div>`)}</dl>` : ''}
          ${p.testimonial ? html`<figure class="quote"><blockquote><p>${p.testimonial.quote}</p></blockquote><figcaption>${p.testimonial.person}${p.testimonial.role ? html`, ${p.testimonial.role}` : ''}</figcaption></figure>` : ''}
        </div>
      </div>
    </section>` : ''}

    <section class="section ${isConcept ? 'section--light' : ''}">
      <div class="wrap">
        <h2 class="section__title">${isConcept ? pr.exploresHeading : pr.exploresHeadingClient}</h2>
        <ul class="principles">
          ${(p.explores || []).map((e) => html`<li class="principle"><h3 class="principle__title">${e.title}</h3><p>${e.text}</p></li>`)}
        </ul>
      </div>
    </section>

    <section class="section ${isConcept ? '' : 'section--light'}">
      <div class="wrap approach-list">
        <h2 class="section__title">${pr.approachHeading}</h2>
        <ul class="approach-list__items">${p.approach.map((a) => html`<li>${a}</li>`)}</ul>
      </div>
    </section>

    <section class="section section--deep">
      <div class="wrap">
        <h2 class="section__title">${pr.nextHeading}</h2>
        <div class="stage stage--even">${others.map((o) => projectPlate(ctx, o, { size: 'md' }))}</div>
      </div>
    </section>

    ${ctaBand(ctx, { heading: pr.ctaHeading, body: pr.ctaBody })}`;

  const url = canonicalUrl(cfg.url, `/work/${p.slug}/`, locale, cfg.defaultLocale);
  return {
    meta: projectMeta(p),
    pageClass: 'page-project',
    jsonLd: [
      breadcrumbJsonLd(cfg, locale, [
        { name: t.brand.name, route: '/' },
        { name: t.nav[1].label, route: '/work/' },
        { name: p.title, route: `/work/${p.slug}/` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.title,
        url,
        description: p.summary,
        abstract: isConcept ? p.disclosure : undefined,
        genre: p.category,
        dateCreated: String(p.year),
        creator: { '@id': `${cfg.url}/#organization` },
      },
    ],
    content,
  };
}
