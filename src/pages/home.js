import { html } from '../lib/html.js';
import { organizationJsonLd, websiteJsonLd } from '../components/layout.js';
import { capabilityList, processRail, projectPlate, ctaBand, link } from '../components/ui.js';
import { reelPhone, reelCard, browserMock, priceSticker } from '../components/reel.js';

export function home(ctx) {
  const { t, cfg, projects } = ctx;
  const [first, ...rest] = projects;
  const wa = cfg.contact.whatsappNumber;
  const reelsHref = link(ctx, '/reels/');
  const rctx = { ...ctx, reelsHref };
  const waReel = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(t.home.reelsBand.whatsappText)}` : link(ctx, '/contact/');
  const ticker = [...t.home.ticker, ...t.home.ticker];

  const content = html`
    <section class="hero">
      <div class="hero__aurora" aria-hidden="true"></div>
      <div class="wrap hero__inner">
        <div class="hero__copy">
          <h1 class="hero__title">
            <span class="hero__line hero__line--lead">${t.brand.statement[0]}</span>
            <span class="hero__line hero__line--follow">${t.brand.statement[1]}</span>
          </h1>
          <p class="hero__lede">${t.home.lede}</p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="${link(ctx, '/contact/')}">${t.actions.start}</a>
            <a class="btn btn--ghost" href="${reelsHref}">${t.home.duo.reels.cta}</a>
          </div>
        </div>
        <div class="hero__stage">
          <div class="sx" data-stage>
            <div class="sx__browser">${browserMock(ctx)}</div>
            <div class="sx__phone">${reelPhone(ctx)}</div>
            <div class="sx__sticker">${priceSticker(rctx)}</div>
          </div>
          <p class="sx__note">${t.home.stage.note}</p>
        </div>
      </div>
      <div class="hero__ticker" aria-hidden="true"><ul>${ticker.map((x) => html`<li>${x}</li>`)}</ul></div>
      <div class="wrap hero__base">
        <p class="hero__relation">${t.brand.relation}</p>
        <p class="hero__position">${t.brand.positioning}</p>
      </div>
    </section>

    <section class="section duo">
      <div class="wrap">
        <div class="section__head">
          <h2 class="section__title">${t.home.duo.heading}</h2>
          <p class="section__intro">${t.home.duo.intro}</p>
        </div>
        <div class="duo__grid">
          <article class="duo__card duo__card--web">
            <p class="duo__price">${t.home.duo.web.price}</p>
            <h3>${t.home.duo.web.title}</h3>
            <p>${t.home.duo.web.text}</p>
            <a class="btn btn--ghost" href="${link(ctx, '/services/')}">${t.home.duo.web.cta}</a>
          </article>
          <article class="duo__card duo__card--reels">
            <p class="duo__price">${t.home.duo.reels.price}</p>
            <h3>${t.home.duo.reels.title}</h3>
            <p>${t.home.duo.reels.text}</p>
            <a class="btn btn--light" href="${reelsHref}">${t.home.duo.reels.cta}</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--deep reelsband">
      <div class="wrap">
        <div class="section__head section__head--split">
          <h2 class="section__title">${t.home.reelsBand.heading}</h2>
          <p class="section__intro">${t.home.reelsBand.body}</p>
        </div>
        <ul class="reelrow">
          ${t.reels.formats.map((f) => html`<li class="reelrow__item">${reelCard(ctx, f.id)}<h3>${f.title}</h3></li>`)}
        </ul>
        <div class="hero__actions">
          <a class="btn btn--whatsapp" href="${waReel}">${t.home.reelsBand.primary}</a>
          <a class="btn btn--ghost" href="${reelsHref}">${t.home.reelsBand.secondary}</a>
        </div>
        <p class="reelrow__note">${t.reels.sampleNote}</p>
      </div>
    </section>

    <section class="section section--light" id="capabilities">
      <div class="wrap">
        <div class="section__head">
          <h2 class="section__title">${t.home.capabilities.heading}</h2>
          <p class="section__intro">${t.home.capabilities.intro}</p>
        </div>
        ${capabilityList(ctx, { detailed: false, exclude: ['reels'] })}
        <p class="section__more"><a class="textlink" href="${link(ctx, '/services/')}">${t.work.capabilities.link}</a></p>
      </div>
    </section>

    <section class="section section--deep concept">
      <div class="wrap">
        <div class="section__head section__head--split">
          <h2 class="section__title">${t.home.concept.heading}</h2>
          <p class="section__intro">${t.home.concept.body}</p>
        </div>
        <div class="stage">
          ${projectPlate(ctx, first, { size: 'lg' })}
          ${rest.map((p) => projectPlate(ctx, p, { size: 'sm' }))}
        </div>
        <p class="section__more"><a class="textlink textlink--light" href="${link(ctx, '/work/')}">${t.home.concept.cta}</a></p>
      </div>
    </section>

    ${processRail(ctx, { heading: t.home.approach.heading, intro: t.home.approach.intro })}

    <section class="section markets">
      <div class="wrap markets__inner">
        <div>
          <h2 class="section__title">${t.home.markets.heading}</h2>
          <p class="markets__body">${t.home.markets.body}</p>
        </div>
        <ul class="markets__channels">
          ${wa ? html`<li><a class="channel" href="https://wa.me/${wa}"><span class="channel__name">${t.contact.channels.whatsappTitle}</span><span class="channel__text">${t.contact.channels.whatsappCta}</span></a></li>` : ''}
          <li><a class="channel" href="mailto:${cfg.contact.email}"><span class="channel__name">${t.contact.channels.emailTitle}</span><span class="channel__text">${cfg.contact.email}</span></a></li>
          <li><a class="channel" href="${link(ctx, '/contact/')}"><span class="channel__name">${t.contact.form.heading}</span><span class="channel__text">${t.actions.start}</span></a></li>
        </ul>
      </div>
    </section>

    ${ctaBand(ctx, t.home.cta)}`;

  return {
    meta: t.meta.home,
    scripts: ['/js/reel.js'],
    pageClass: 'page-home',
    jsonLd: [organizationJsonLd(cfg, t), websiteJsonLd(cfg, ctx.locale)],
    content,
  };
}
