import { html, raw } from '../lib/html.js';
import { projectArt } from './art.js';
import { localizedPath } from '../lib/seo.js';

export const link = (ctx, route) => localizedPath(route, ctx.locale, ctx.cfg.defaultLocale);

/** Brand arcs as static decoration (two strokes echoing the logo mark). */
export const arcsDecor = (cls = '') => html`
  <svg class="arcs-decor ${cls}" viewBox="0 0 600 600" aria-hidden="true" focusable="false">
    <g fill="none" stroke-linecap="round">
      <path d="M60 150Q300 470 540 150" stroke="#1769E0" stroke-width="64"/>
      <path d="M60 470Q300 150 540 470" stroke="#22D3A6" stroke-width="64"/>
    </g>
  </svg>`;

export function pageHead(ctx, { h1, lede, crumb }) {
  return html`
    <section class="page-head">
      ${arcsDecor('page-head__arcs')}
      <div class="wrap page-head__inner">
        ${crumb ? html`<nav class="crumbs" aria-label="${ctx.t.ui.breadcrumb}">${crumb}</nav>` : ''}
        <h1 class="page-head__title">${h1}</h1>
        ${lede ? html`<p class="page-head__lede">${lede}</p>` : ''}
      </div>
    </section>`;
}

export function ctaBand(ctx, { heading, body, label, href }) {
  return html`
    <section class="cta-band">
      ${arcsDecor('cta-band__arcs')}
      <div class="wrap cta-band__inner">
        <h2 class="cta-band__title">${heading}</h2>
        <p class="cta-band__body">${body}</p>
        <a class="btn btn--light" href="${href ?? link(ctx, '/contact/')}">${label ?? ctx.t.actions.start}</a>
      </div>
    </section>`;
}

/** Accordion list. Native <details> keeps it keyboard-accessible and working without JavaScript. */
export function capabilityList(ctx, { detailed = true, openFirst = true, exclude = [] } = {}) {
  const { t } = ctx;
  return html`
    <ul class="caps" data-caps>
      ${t.capabilities.filter((c) => !exclude.includes(c.id)).map((c, i) => html`
        <li class="cap">
          <details name="capabilities" ${openFirst && i === 0 ? raw('open') : ''}>
            <summary class="cap__head">
              <span class="cap__title">${c.title}</span>
              <span class="cap__summary">${c.summary}</span>
              <span class="cap__icon" aria-hidden="true"></span>
            </summary>
            <div class="cap__body">
              <ul class="cap__points">${c.points.map((p) => html`<li>${p}</li>`)}</ul>
              ${detailed ? html`<p class="cap__fit"><strong>${t.services.fitLabel}:</strong> ${c.fit}</p>` : ''}
            </div>
          </details>
        </li>`)}
    </ul>`;
}

export function processRail(ctx, { heading, intro, level = 2 }) {
  const { t } = ctx;
  const H = `h${level}`;
  return html`
    <section class="section section--light process">
      <div class="wrap">
        <div class="section__head">
          ${raw(`<${H} class="section__title">`)}${heading}${raw(`</${H}>`)}
          ${intro ? html`<p class="section__intro">${intro}</p>` : ''}
        </div>
        <ol class="rail">
          ${t.process.map((s, i) => html`
            <li class="rail__step">
              <span class="rail__num" aria-hidden="true">${i + 1}</span>
              <h3 class="rail__title">${s.title}</h3>
              <p class="rail__text">${s.text}</p>
            </li>`)}
        </ol>
      </div>
    </section>`;
}

export function conceptBadge(ctx) {
  return html`<span class="badge"><span class="badge__dot" aria-hidden="true"></span>${ctx.t.home.concept.label}</span>`;
}

export function projectPlate(ctx, p, { size = 'md', cta = ctx.t.work.concepts.open } = {}) {
  const href = link(ctx, `/work/${p.slug}/`);
  return html`
    <article class="plate plate--${size}" style="--plate-accent:${p.palette.accent}">
      <a class="plate__art" href="${href}" tabindex="-1" aria-hidden="true">${projectArt(p)}</a>
      <div class="plate__meta">
        ${p.type === 'concept' ? conceptBadge(ctx) : ''}
        <h3 class="plate__title"><a href="${href}">${p.title}</a></h3>
        <p class="plate__text">${p.summary}</p>
        <p class="plate__tags">${p.tags.join(', ')}</p>
        <a class="textlink" href="${href}">${cta}<span class="visually-hidden">: ${p.title}</span></a>
      </div>
    </article>`;
}
