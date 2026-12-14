import { html, raw } from '../lib/html.js';
import { breadcrumbJsonLd } from '../components/layout.js';
import { pageHead, link } from '../components/ui.js';
import { countries } from '../../data/countries.js';

export function contact(ctx) {
  const { t, cfg, locale } = ctx;
  const f = t.contact.form;
  const ch = t.contact.channels;
  const wa = cfg.contact.whatsappNumber;
  const india = countries.find((c) => c.code === 'IN');

  const field = (id, label, control, { hint, optional } = {}) => html`
    <div class="field" data-field="${id}">
      <label class="field__label" for="f-${id}">${label}${optional ? html` <span class="field__opt">(${optional})</span>` : ''}</label>
      ${hint ? html`<p class="field__hint" id="h-${id}">${hint}</p>` : ''}
      ${control}
      <p class="field__error" id="e-${id}" role="alert" hidden></p>
    </div>`;

  const content = html`
    ${pageHead(ctx, { h1: t.contact.h1, lede: t.contact.lede })}

    <section class="section contact">
      <div class="wrap contact__grid">
        <div class="contact__form">
          <h2 class="contact__heading">${f.heading}</h2>
          <form id="enquiry-form" class="form" action="/api/enquiry" method="post" novalidate data-enquiry-form
                data-wa-number="${wa}" data-email="${cfg.contact.email}">
            <p class="form__summary" role="alert" tabindex="-1" hidden data-form-summary></p>

            <div class="form__row">
              ${field('name', f.name, html`<input class="input" id="f-name" name="name" type="text" autocomplete="name" required maxlength="100">`)}
              ${field('company', f.company, html`<input class="input" id="f-company" name="company" type="text" autocomplete="organization" maxlength="120">`, { optional: f.companyHint })}
            </div>

            ${field('email', f.email, html`<input class="input" id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="254">`)}

            <div class="form__row form__row--country">
              ${field('country', f.country, html`
                <select class="input" id="f-country" name="country" autocomplete="country" required data-country>
                  ${countries.map((c) => html`<option value="${c.code}" data-dial="${c.dial}" ${c.code === 'IN' ? raw('selected') : ''}>${c.name}</option>`)}
                </select>`)}
              ${field('dialCode', f.dialCode, html`<input class="input input--dial" id="f-dialCode" name="dialCode" type="text" value="+${india.dial}" readonly aria-readonly="true" data-dial>`)}
            </div>

            ${field('phone', f.phone, html`<input class="input" id="f-phone" name="phone" type="tel" autocomplete="tel-national" inputmode="tel" required maxlength="24">`)}

            ${field('websiteType', f.websiteType, html`
              <select class="input" id="f-websiteType" name="websiteType" required>
                <option value="" selected disabled>${f.websiteTypePlaceholder}</option>
                ${cfg.websiteTypes.map((w) => html`<option value="${w}">${w}</option>`)}
              </select>`)}

            ${field('requirements', f.requirements, html`<textarea class="input input--area" id="f-requirements" name="requirements" rows="6" required minlength="10" maxlength="4000" aria-describedby="h-requirements"></textarea>`, { hint: f.requirementsHint })}

            ${cfg.budget.enabled ? html`
              <fieldset class="field field--budget">
                <legend class="field__label">${f.budget} <span class="field__opt">(${f.companyHint})</span></legend>
                <p class="field__hint" id="h-budget">${f.budgetHint}</p>
                <div class="form__row form__row--budget">
                  <div data-field="budgetCurrency">
                    <label class="visually-hidden" for="f-budgetCurrency">${t.ui.currency}</label>
                    <select class="input" id="f-budgetCurrency" name="budgetCurrency" aria-describedby="h-budget">
                      ${cfg.budget.currencies.map((c) => html`<option value="${c}" ${c === cfg.budget.defaultCurrency ? raw('selected') : ''}>${c}</option>`)}
                    </select>
                    <p class="field__error" id="e-budgetCurrency" role="alert" hidden></p>
                  </div>
                  <div data-field="budgetAmount">
                    <label class="visually-hidden" for="f-budgetAmount">${f.budget}</label>
                    <input class="input" id="f-budgetAmount" name="budgetAmount" type="text" maxlength="60" placeholder="${f.budgetPlaceholder}" aria-describedby="h-budget">
                    <p class="field__error" id="e-budgetAmount" role="alert" hidden></p>
                  </div>
                </div>
              </fieldset>` : ''}

            ${field('additional', f.additional, html`<textarea class="input input--area" id="f-additional" name="additional" rows="3" maxlength="2000" aria-describedby="h-additional"></textarea>`, { hint: f.additionalHint, optional: f.companyHint })}

            <div class="hp" aria-hidden="true">
              <label>${t.ui.honeypot}<input type="text" name="hp_note" tabindex="-1" autocomplete="off"></label>
            </div>
            <input type="hidden" name="startedAt" value="">

            <div class="form__actions">
              <button class="btn btn--primary" type="submit" data-submit data-sending="${f.sending}">${f.submit}</button>
              <p class="form__privacy">${f.privacy} <a href="${link(ctx, '/privacy/')}">${f.privacyLink}</a>.</p>
            </div>
          </form>

          <div class="form-success" hidden data-form-success tabindex="-1">
            <h2 class="form-success__title">${f.successHeading}</h2>
            <p>${f.successBody} <strong data-reference></strong>.</p>
            <button class="btn btn--ghost" type="button" data-reset>${f.another}</button>
          </div>
        </div>

        <aside class="contact__side" aria-labelledby="channels-heading">
          <h2 class="contact__heading" id="channels-heading">${ch.heading}</h2>
          <ul class="channel-list">
            ${wa ? html`
              <li class="channel-card">
                <h3>${ch.whatsappTitle}</h3>
                <p>${ch.whatsappBody}</p>
                <a class="btn btn--whatsapp" href="https://wa.me/${wa}" data-whatsapp rel="noopener">${ch.whatsappCta}</a>
              </li>` : ''}
            <li class="channel-card">
              <h3>${ch.emailTitle}</h3>
              <p>${ch.emailBody}</p>
              <a class="btn btn--ghost" href="mailto:${cfg.contact.email}" data-mailto>${ch.emailCta}</a>
            </li>
            <li class="channel-card channel-card--quiet">
              <h3>${ch.nextTitle}</h3>
              <p>${ch.nextBody}</p>
            </li>
          </ul>
        </aside>
      </div>
    </section>`;

  const strings = JSON.stringify({ required: f.required, errorSummary: f.errorSummary, networkError: f.networkError, sending: f.sending });
  return {
    meta: t.meta.contact,
    scripts: ['/js/contact.js'],
    pageClass: 'page-contact',
    jsonLd: [
      breadcrumbJsonLd(cfg, locale, [{ name: t.brand.name, route: '/' }, { name: t.nav[3].label, route: '/contact/' }]),
      { '@context': 'https://schema.org', '@type': 'ContactPage', name: t.meta.contact.title, url: `${cfg.url}/contact/`, isPartOf: { '@id': `${cfg.url}/#website` } },
    ],
    content: html`${content}<script type="application/json" id="form-strings">${raw(strings.replace(/</g, '\\u003c'))}</script>`,
  };
}
