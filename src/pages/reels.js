import { html } from '../lib/html.js';
import { breadcrumbJsonLd } from '../components/layout.js';
import { pageHead, ctaBand, link } from '../components/ui.js';
import { reelCard } from '../components/reel.js';

export function reels(ctx) {
  const { t, cfg, locale } = ctx;
  const r = t.reels;
  const wa = cfg.contact.whatsappNumber;
  const waHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(t.home.reelsBand.whatsappText)}` : link(ctx, '/contact/');

  const content = html`
    ${pageHead(ctx, { h1: r.h1, lede: r.lede })}

    <section class="section section--deep">
      <div class="wrap">
        <div class="section__head">
          <h2 class="section__title">${r.formatsHeading}</h2>
          <p class="section__intro">${r.formatsIntro}</p>
        </div>
        <ul class="formats">
          ${r.formats.map((f) => html`
            <li class="format" id="${f.id}">
              ${reelCard(ctx, f.id)}
              <div class="format__text">
                <h3>${f.title}</h3>
                <p>${f.text}</p>
                <p class="format__fit"><strong>${r.fitLabel}:</strong> ${f.fit}</p>
              </div>
            </li>`)}
        </ul>
        <p class="reelrow__note">${r.sampleNote}</p>
        <div class="hero__actions"><a class="btn btn--whatsapp" href="${waHref}">${t.home.reelsBand.primary}</a></div>
      </div>
    </section>

    <section class="section">
      <div class="wrap pricing">
        <h2 class="section__title">${r.pricing.heading}</h2>
        <p class="pricing__body">${r.pricing.body}</p>
        <a class="btn btn--primary" href="${link(ctx, '/contact/')}">${r.pricing.cta}</a>
      </div>
    </section>

    <section class="section section--light">
      <div class="wrap">
        <h2 class="section__title">${r.processHeading}</h2>
        <ol class="rail rail--four">
          ${r.process.map((s, i) => html`<li class="rail__step"><span class="rail__num" aria-hidden="true">${i + 1}</span><h3 class="rail__title">${s.title}</h3><p class="rail__text">${s.text}</p></li>`)}
        </ol>
      </div>
    </section>

    <section class="section">
      <div class="wrap faq">
        <h2 class="section__title">${r.faqHeading}</h2>
        <div class="faq__list">
          ${r.faq.map((f) => html`<details class="faq__item"><summary>${f.q}</summary><p>${f.a}</p></details>`)}
        </div>
      </div>
    </section>

    ${ctaBand(ctx, { ...r.cta, label: t.home.reelsBand.primary, href: waHref })}`;

  const jsonLd = [
    breadcrumbJsonLd(cfg, locale, [{ name: t.brand.name, route: '/' }, { name: t.nav[1].label, route: '/reels/' }]),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: r.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  return { meta: t.meta.reels, pageClass: 'page-reels', jsonLd, content };
}
