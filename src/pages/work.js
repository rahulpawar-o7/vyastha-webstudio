import { html } from '../lib/html.js';
import { breadcrumbJsonLd } from '../components/layout.js';
import { pageHead, processRail, projectPlate, ctaBand, link } from '../components/ui.js';

const experimentMarkup = {
  easing: (ctx) => {
    const L = ctx.t.ui.lab;
    return html`
    <div class="lab lab--easing" data-lab="easing" data-copied="${L.copied}" data-failed="${L.copyFailed}" data-label="${L.copyCss}">
      <div class="lab__stage" data-easing-stage>
        <svg class="easing__pad" viewBox="0 0 200 200" role="group" aria-label="${L.curveEditor}">
          <rect x="20" y="20" width="160" height="160" rx="6" class="easing__grid"/>
          <path class="easing__curve" data-easing-curve d="M20 180C70 180 70 20 180 20"/>
          <line class="easing__handle-line" data-easing-line1 x1="20" y1="180" x2="70" y2="180"/>
          <line class="easing__handle-line" data-easing-line2 x1="180" y1="20" x2="130" y2="20"/>
          <circle class="easing__handle" data-easing-h1 cx="70" cy="180" r="9" tabindex="0" role="slider" aria-label="${L.firstControl}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="25" aria-valuetext="x 0.25, y 1"/>
          <circle class="easing__handle easing__handle--b" data-easing-h2 cx="130" cy="20" r="9" tabindex="0" role="slider" aria-label="${L.secondControl}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="25" aria-valuetext="x 0.25, y 1"/>
        </svg>
        <div class="easing__track" aria-hidden="true"><span class="easing__ball" data-easing-ball></span></div>
      </div>
      <p class="lab__readout"><code data-easing-value>cubic-bezier(0.25, 0.9, 0.35, 1)</code>
        <button class="btn btn--ghost btn--sm" type="button" data-easing-copy>${L.copyCss}</button></p>
    </div>`;
  },
  contrast: (ctx) => {
    const L = ctx.t.ui.lab;
    const C = ctx.t.ui.colours;
    return html`
    <div class="lab lab--contrast" data-lab="contrast" data-pass="${L.pass}" data-fail="${L.fail}">
      <div class="contrast__preview" data-contrast-preview><span data-contrast-sample>${L.sample}</span></div>
      <div class="contrast__controls">
        <label>${L.textColour}<input type="color" value="#FFFFFF" data-contrast-fg></label>
        <label>${L.backgroundColour}<input type="color" value="#0B1026" data-contrast-bg></label>
      </div>
      <ul class="contrast__swatches" aria-label="${L.brandColours}">
        ${[[C.navy, '#0B1026'], [C.blue, '#1769E0'], [C.sky, '#38BDF8'], [C.green, '#22D3A6'], [C.white, '#FFFFFF']].map(([n, c]) => html`
          <li><button type="button" class="swatch" style="--sw:${c}" data-swatch="${c}" aria-label="${n} ${c}"><span class="visually-hidden">${n}</span></button></li>`)}
      </ul>
      <p class="lab__readout" aria-live="polite"><strong data-contrast-ratio>21.00:1</strong>
        <span data-contrast-aa class="pill">${L.aaText}</span> <span data-contrast-aaa class="pill">${L.aaaText}</span> <span data-contrast-large class="pill">${L.aaLarge}</span></p>
    </div>`;
  },
  type: (ctx) => {
    const L = ctx.t.ui.lab;
    return html`
    <div class="lab lab--type" data-lab="type" data-chars="${L.characters}" data-short="${L.readShort}" data-good="${L.readGood}" data-long="${L.readLong}">
      <p class="type__sample" data-type-sample>${L.typeSample}</p>
      <div class="type__controls">
        <label>${L.size} <output data-type-size-out>20px</output><input type="range" min="14" max="36" value="20" data-type-size></label>
        <label>${L.weight} <output data-type-weight-out>400</output><input type="range" min="300" max="700" step="50" value="400" data-type-weight></label>
        <label>${L.lineWidth} <output data-type-width-out>60 ${L.characters}</output><input type="range" min="30" max="100" value="60" data-type-width></label>
      </div>
      <p class="lab__readout" aria-live="polite" data-type-readout>${L.readDefault}</p>
    </div>`;
  },
};

export function work(ctx) {
  const { t, cfg, locale, projects } = ctx;
  const w = t.work;
  const content = html`
    ${pageHead(ctx, { h1: w.h1, lede: w.lede })}

    <section class="section section--light" id="capabilities">
      <div class="wrap">
        <div class="section__head section__head--split">
          <h2 class="section__title">${w.capabilities.heading}</h2>
          <p class="section__intro">${w.capabilities.body}</p>
        </div>
        <ul class="chips">
          ${t.capabilities.map((c) => html`<li><a class="chip" href="${link(ctx, `/services/#${c.id}`)}">${c.title}</a></li>`)}
        </ul>
        <p class="section__more"><a class="textlink" href="${link(ctx, '/services/')}">${w.capabilities.link}</a></p>
      </div>
    </section>

    <section class="section section--deep" id="concepts">
      <div class="wrap">
        <div class="section__head section__head--split">
          <h2 class="section__title">${w.concepts.heading}</h2>
          <p class="section__intro">${w.concepts.body}</p>
        </div>
        <div class="stage stage--even">
          ${projects.map((p) => projectPlate(ctx, p, { size: 'md' }))}
        </div>
      </div>
    </section>

    <section class="section" id="experiments">
      <div class="wrap">
        <div class="section__head section__head--split">
          <h2 class="section__title">${w.experiments.heading}</h2>
          <p class="section__intro">${w.experiments.body}</p>
        </div>
        <div class="labs">
          ${w.experiments.items.map((e) => html`
            <article class="lab-card" id="exp-${e.id}">
              <span class="badge badge--quiet">${w.experiments.label}</span>
              <h3 class="lab-card__title">${e.title}</h3>
              <p class="lab-card__text">${e.text}</p>
              ${experimentMarkup[e.id](ctx)}
            </article>`)}
        </div>
      </div>
    </section>

    ${processRail(ctx, { heading: w.approach.heading, intro: w.approach.body })}

    <section class="section">
      <div class="wrap">
        <ul class="principles">
          ${w.principles.map((p) => html`<li class="principle"><h3 class="principle__title">${p.title}</h3><p>${p.text}</p></li>`)}
        </ul>
      </div>
    </section>

    <section class="section section--light" id="case-studies">
      <div class="wrap">
        <div class="section__head section__head--split">
          <h2 class="section__title">${w.caseStudy.heading}</h2>
          <p class="section__intro">${w.caseStudy.body}</p>
        </div>
        <div class="casefmt" role="group" aria-label="${w.caseStudy.previewLabel}">
          <p class="casefmt__flag">${w.caseStudy.previewLabel}</p>
          <ul class="casefmt__grid">
            ${w.caseStudy.sections.map((s) => html`<li class="casefmt__cell"><h3>${s.title}</h3><p>${s.text}</p></li>`)}
          </ul>
        </div>
      </div>
    </section>

    ${ctaBand(ctx, t.home.cta)}`;

  return {
    meta: t.meta.work,
    scripts: ['/js/experiments.js'],
    pageClass: 'page-work',
    jsonLd: [breadcrumbJsonLd(cfg, locale, [{ name: t.brand.name, route: '/' }, { name: t.nav[1].label, route: '/work/' }])],
    content,
  };
}
