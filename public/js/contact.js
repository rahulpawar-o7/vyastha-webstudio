// Enquiry form: country/calling-code sync, validation messages, JSON submission,
// and WhatsApp / email links that carry the visitor's details. Progressive enhancement over a normal form.
(() => {
  const form = document.querySelector('[data-enquiry-form]');
  if (!form) return;

  const strings = JSON.parse(document.getElementById('form-strings').textContent);
  const country = form.querySelector('[data-country]');
  const dial = form.querySelector('input[data-dial]');
  const summary = form.querySelector('[data-form-summary]');
  const submit = form.querySelector('[data-submit]');
  const success = document.querySelector('[data-form-success]');
  const startedAt = form.elements.startedAt;
  const waLink = document.querySelector('[data-whatsapp]');
  const mailLink = document.querySelector('[data-mailto]');
  const waNumber = form.dataset.waNumber;
  const email = form.dataset.email;
  const submitLabel = submit.textContent;

  const stamp = () => { startedAt.value = String(Date.now()); };
  stamp();

  const syncDial = () => {
    const opt = country.selectedOptions[0];
    dial.value = opt ? '+' + opt.dataset.dial : '';
  };
  country.addEventListener('change', syncDial);
  syncDial();

  const val = (n) => (form.elements[n]?.value || '').trim();

  function brief() {
    const lines = [
      'Hello Vyastha WebStudio, I would like to discuss a project.',
      val('name') && `Name: ${val('name')}`,
      val('company') && `Company: ${val('company')}`,
      val('websiteType') && `Website type: ${val('websiteType')}`,
      country.selectedOptions[0] && `Country: ${country.selectedOptions[0].textContent}`,
      val('requirements') && `Requirements: ${val('requirements')}`,
      val('budgetAmount') && `Budget: ${val('budgetCurrency')} ${val('budgetAmount')}`,
    ].filter(Boolean);
    return lines.join('\n');
  }
  function refreshLinks() {
    if (waLink && waNumber) waLink.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(brief())}`;
    if (mailLink) mailLink.href = `mailto:${email}?subject=${encodeURIComponent('Website project enquiry')}&body=${encodeURIComponent(brief())}`;
  }
  form.addEventListener('input', refreshLinks);
  form.addEventListener('change', refreshLinks);
  refreshLinks();

  function setError(name, message) {
    const wrap = form.querySelector(`[data-field="${name}"]`);
    const out = document.getElementById('e-' + name);
    const input = form.elements[name];
    if (!out) return;
    out.textContent = message || '';
    out.hidden = !message;
    if (input && input.setAttribute) {
      const tokens = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter((t) => t && t !== 'e-' + name);
      if (message) { input.setAttribute('aria-invalid', 'true'); tokens.push('e-' + name); } else input.removeAttribute('aria-invalid');
      if (tokens.length) input.setAttribute('aria-describedby', tokens.join(' ')); else input.removeAttribute('aria-describedby');
    }
    wrap?.classList.toggle('has-error', Boolean(message));
  }
  const clearErrors = () => { form.querySelectorAll('.field__error').forEach((e) => { e.hidden = true; e.textContent = ''; const el = form.elements[e.id.slice(2)]; if (el?.getAttribute) { const t = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((x) => x && x !== e.id); t.length ? el.setAttribute('aria-describedby', t.join(' ')) : el.removeAttribute('aria-describedby'); } }); form.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid')); form.querySelectorAll('.has-error').forEach((w) => w.classList.remove('has-error')); summary.hidden = true; };

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function localCheck() {
    const errors = {};
    if (val('name').length < 2) errors.name = strings.required;
    if (!EMAIL.test(val('email'))) errors.email = strings.required;
    if (val('phone').replace(/\D/g, '').length < 5) errors.phone = strings.required;
    if (!val('websiteType')) errors.websiteType = strings.required;
    if (val('requirements').length < 10) errors.requirements = strings.required;
    return errors;
  }

  function showErrors(errors) {
    const names = Object.keys(errors);
    names.forEach((n) => setError(n, errors[n]));
    summary.textContent = strings.errorSummary;
    summary.hidden = false;
    const first = form.elements[names[0]];
    (first && first.focus ? first : summary).focus();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    const local = localCheck();
    if (Object.keys(local).length) return showErrors(local);

    const payload = Object.fromEntries(new FormData(form).entries());
    submit.disabled = true; submit.textContent = strings.sending;
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        success.querySelector('[data-reference]').textContent = data.reference || '';
        form.hidden = true; success.hidden = false; success.focus();
        return;
      }
      if (res.status === 422 && data.errors) return showErrors(data.errors);
      summary.textContent = data.message || strings.networkError;
      summary.hidden = false; summary.focus();
    } catch {
      summary.textContent = strings.networkError;
      summary.hidden = false; summary.focus();
    } finally {
      submit.disabled = false; submit.textContent = submitLabel;
    }
  });

  document.querySelector('[data-reset]')?.addEventListener('click', () => {
    form.reset(); syncDial(); stamp(); clearErrors(); refreshLinks();
    success.hidden = true; form.hidden = false; form.elements.name.focus();
  });
})();
