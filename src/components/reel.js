import { html } from '../lib/html.js';

/**
 * Hand-built sample "reel" scenes and a browser mock-up. Everything is HTML and SVG with CSS animation,
 * so there are no stock images or invented client work. They are illustrations, labelled as samples on the page.
 */

const icons = {
  heart: html`<svg viewBox="0 0 24 24"><path d="M12 21s-8-4.800-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 6.200-8 11-8 11z"/></svg>`,
  chat: html`<svg viewBox="0 0 24 24"><path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z"/></svg>`,
  share: html`<svg viewBox="0 0 24 24"><path d="M21 3 3 10.500l6.500 2.500L12 21l3-7.500z"/></svg>`,
};

function scene(kind, s, on) {
  const cap = html`<p class="scene__cap"><span>${s.caption[0]}</span> <b>${s.caption[1]}</b></p>`;
  const tag = html`<span class="scene__tag">${s.tag}</span>`;
  const cls = `scene scene--${kind}${on ? ' is-on' : ''}`;
  switch (kind) {
    case 'product':
      return html`<div class="${cls}" data-scene>${tag}
        <svg class="scene__art" viewBox="0 0 100 150" focusable="false">
          <circle cx="50" cy="78" r="46" fill="#38BDF8" opacity=".22"/><circle cx="50" cy="78" r="30" fill="#22D3A6" opacity=".25"/>
          <g class="scene__float"><rect x="38" y="14" width="24" height="16" rx="4" fill="#fff"/><rect x="28" y="28" width="44" height="86" rx="14" fill="#1769E0"/><rect x="28" y="28" width="44" height="86" rx="14" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><rect x="34" y="58" width="32" height="28" rx="6" fill="#fff"/><path d="M40 72h20M40 79h12" stroke="#0B1026" stroke-width="3" stroke-linecap="round"/><path d="M36 38v54" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/></g>
          <ellipse cx="50" cy="128" rx="24" ry="4" fill="#000" opacity=".28"/>
        </svg>${cap}</div>`;
    case 'offer':
      return html`<div class="${cls}" data-scene>${tag}
        <svg class="scene__art" viewBox="0 0 100 100" focusable="false">
          <g class="scene__spin" transform-origin="50 50"><path d="M50 4l7 17 17-9-3 19 19 3-14 13 14 13-19 3 3 19-17-9-7 17-7-17-17 9 3-19-19-3 14-13L7 37l19-3-3-19 17 9z" fill="#22D3A6"/></g>
          <circle cx="50" cy="50" r="27" fill="#0B1026"/><path d="M38 50l8 8 16-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="12" cy="86" r="3" fill="#38BDF8"/><circle cx="88" cy="16" r="3" fill="#fff"/><circle cx="90" cy="82" r="2.500" fill="#22D3A6"/>
        </svg>${cap}</div>`;
    case 'story':
      return html`<div class="${cls}" data-scene>${tag}
        <svg class="scene__art" viewBox="0 0 120 120" focusable="false"><g fill="none" stroke-linecap="round" stroke-width="9">
          <path class="scene__draw" d="M14 30Q60 98 106 30" stroke="#3B8BFF" pathLength="1"/><path class="scene__draw scene__draw--2" d="M14 94Q60 26 106 94" stroke="#22D3A6" pathLength="1"/></g></svg>${cap}</div>`;
    default:
      return html`<div class="${cls}" data-scene>${tag}
        <ol class="scene__steps">${s.steps.map((x, i) => html`<li style="--i:${i}"><i></i><span>${x}</span></li>`)}</ol>${cap}</div>`;
  }
}

/** Phone that cycles through scenes (script: /js/reel.js). The first scene is visible without JavaScript. */
export function reelPhone(ctx, kinds = ['product', 'offer', 'story']) {
  const { t } = ctx;
  const samples = t.reels.samples;
  return html`
    <div class="reel" data-reel role="img" aria-label="${t.ui.reelAlt}">
      <div class="reel__bars" aria-hidden="true">${kinds.map(() => html`<i></i>`)}</div>
      <div class="reel__scenes" aria-hidden="true">${kinds.map((k, i) => scene(k, samples[k], i === 0))}</div>
      <div class="reel__ui" aria-hidden="true">
        <span class="reel__handle"><i></i>${t.ui.reelHandle}</span>
        <span class="reel__icons">${icons.heart}${icons.chat}${icons.share}</span>
      </div>
    </div>`;
}

/** A single static sample for the formats grid. */
export function reelCard(ctx, kind) {
  const { t } = ctx;
  return html`
    <div class="reel reel--card" role="img" aria-label="${t.ui.reelAlt}">
      <div class="reel__scenes" aria-hidden="true">${scene(kind, t.reels.samples[kind], true)}</div>
      <div class="reel__ui" aria-hidden="true"><span class="reel__handle"><i></i>${t.ui.reelHandle}</span><span class="reel__icons">${icons.heart}${icons.share}</span></div>
    </div>`;
}

/** Browser window whose page assembles itself in a loop. */
export function browserMock(ctx) {
  const { t } = ctx;
  return html`
    <div class="browser" role="img" aria-label="${t.ui.siteAlt}">
      <div class="browser__bar" aria-hidden="true"><i></i><i></i><i></i><span>${t.home.stage.url}</span></div>
      <div class="browser__page" aria-hidden="true">
        <div class="b b--nav" style="--d:0"><i></i><span></span><span></span><span></span></div>
        <div class="b b--hero" style="--d:1"><div class="b__lines"><span></span><span></span><span></span></div><em></em></div>
        <div class="b__cards"><div class="b b--card" style="--d:2"></div><div class="b b--card" style="--d:3"></div><div class="b b--card" style="--d:4"></div></div>
        <div class="b b--cta" style="--d:5"><span></span></div>
        <svg class="browser__cursor" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.500L10 19z" fill="#fff" stroke="#0B1026" stroke-width="1.500" stroke-linejoin="round"/></svg>
      </div>
    </div>`;
}

/** Rotating-text price sticker. */
export function priceSticker(ctx) {
  const { t, cfg } = ctx;
  const price = `${cfg.offers.currencySymbol}${cfg.offers.reelFromPrice}`;
  const ring = `${t.home.sticker} · ${t.home.sticker} · `.toUpperCase();
  return html`
    <a class="sticker" href="${ctx.reelsHref}" aria-label="${t.home.sticker} ${price}">
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <defs><path id="sticker-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs>
        <circle cx="60" cy="60" r="58" fill="#22D3A6"/>
        <text class="sticker__ring" font-size="9" font-weight="700" fill="#0B1026"><textPath href="#sticker-ring" textLength="284" lengthAdjust="spacing">${ring}</textPath></text>
      </svg>
      <span class="sticker__price">${price}</span>
    </a>`;
}
