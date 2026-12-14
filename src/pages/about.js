import { html } from '../lib/html.js';
import { breadcrumbJsonLd } from '../components/layout.js';
import { pageHead, ctaBand } from '../components/ui.js';

export function about(ctx) {
  const { t, cfg, locale } = ctx;
  const a = t.about;
  const content = html`
    ${pageHead(ctx, { h1: a.h1, lede: a.lede })}

    <section class="section section--light">
      <div class="wrap split">
        <h2 class="section__title">${a.story.heading}</h2>
        <div class="prose">
          ${a.story.body.map((p) => html`<p>${p}</p>`)}
          <p><a class="textlink" href="${cfg.parent.url}">${a.story.linkLabel}</a></p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2 class="section__title">${a.believe.heading}</h2>
        <ul class="principles">
          ${a.believe.items.map((b) => html`<li class="principle"><h3 class="principle__title">${b.title}</h3><p>${b.text}</p></li>`)}
        </ul>
      </div>
    </section>

    <section class="section section--deep">
      <div class="wrap split">
        <h2 class="section__title">${a.how.heading}</h2>
        <ul class="checklist">${a.how.items.map((i) => html`<li>${i}</li>`)}</ul>
      </div>
    </section>

    ${ctaBand(ctx, a.cta)}`;

  return {
    meta: t.meta.about,
    pageClass: 'page-about',
    jsonLd: [breadcrumbJsonLd(cfg, locale, [{ name: t.brand.name, route: '/' }, { name: t.nav[2].label, route: '/about/' }])],
    content,
  };
}
