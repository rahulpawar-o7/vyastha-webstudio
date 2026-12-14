import { html } from '../lib/html.js';
import { breadcrumbJsonLd } from '../components/layout.js';
import { capabilityList, pageHead, processRail, ctaBand, link } from '../components/ui.js';

export function services(ctx) {
  const { t, cfg, locale } = ctx;
  const content = html`
    ${pageHead(ctx, { h1: t.services.h1, lede: t.services.lede })}

    <section class="section section--light">
      <div class="wrap">
        <ul class="service-list">
          ${t.capabilities.map((c) => html`
            <li class="service" id="${c.id}">
              <div class="service__main">
                <h2 class="service__title">${c.title}</h2>
                <p class="service__summary">${c.summary}</p>
                <p class="service__fit"><strong>${t.services.fitLabel}:</strong> ${c.fit}</p>
              </div>
              <div class="service__side">
                <h3 class="service__label">${t.services.pointsLabel}</h3>
                <ul class="service__points">${c.points.map((p) => html`<li>${p}</li>`)}</ul>
              </div>
            </li>`)}
        </ul>
      </div>
    </section>

    ${processRail(ctx, { heading: t.home.approach.heading, intro: t.home.approach.intro })}

    <section class="section">
      <div class="wrap faq">
        <h2 class="section__title">${t.services.faqHeading}</h2>
        <div class="faq__list">
          ${t.services.faq.map((f) => html`
            <details class="faq__item">
              <summary>${f.q}</summary>
              <p>${f.a}</p>
            </details>`)}
        </div>
      </div>
    </section>

    ${ctaBand(ctx, t.home.cta)}`;

  const jsonLd = [
    breadcrumbJsonLd(cfg, locale, [{ name: t.brand.name, route: '/' }, { name: t.nav[0].label, route: '/services/' }]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t.services.h1,
      itemListElement: t.capabilities.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name: c.title, description: c.summary, provider: { '@id': `${cfg.url}/#organization` } },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.services.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return { meta: t.meta.services, pageClass: 'page-services', jsonLd, content };
}
