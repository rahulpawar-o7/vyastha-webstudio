import { randomBytes, createHash } from 'node:crypto';

const MIN_FILL_MS = 1500; // humans take longer than this to fill a form
const LIMITS = { name: 100, company: 120, email: 254, requirements: 4000, additional: 2000, budgetAmount: 60 };
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const HAS_LINEBREAK = /[\r\n\u2028\u2029]/;

const str = (v) => (typeof v === 'string' ? v.trim() : '');
// Strip control characters but keep tab/newline for the free-text fields.
const clean = (v) => str(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');

/**
 * Normalise a phone number to E.164. Returns null when it cannot be a real number.
 * Handles spaces/dashes/brackets, a duplicated calling code and a national trunk "0".
 */
export function normalizePhone(raw, dial) {
  const text = String(raw ?? '').trim();
  let digits = text.replace(/\D/g, '');
  if (!digits) return null;
  if (text.startsWith('+') || digits.startsWith('00')) {
    // Already international ("+" or the "00" exit prefix). Accept as-is.
    if (!text.startsWith('+')) digits = digits.slice(2);
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }
  if (digits.startsWith(dial) && digits.length >= 11 && digits.length - dial.length >= 7) {
    digits = digits.slice(dial.length);
  }
  digits = digits.replace(/^0+/, '');
  if (digits.length < 5 || digits.length > 14) return null;
  return `+${dial}${digits}`;
}

/** @returns {{ok:boolean, spam?:boolean, errors?:Record<string,string>, value?:object}} */
export function validateEnquiry(raw, cfg) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const now = (cfg.now ?? Date.now)();

  const startedAt = Number(input.startedAt);
  const elapsed = now - startedAt;
  // elapsed < 0 means the visitor's clock runs ahead of ours, which says nothing about being a bot.
  if (str(input.hp_note) !== '' || (startedAt > 0 && elapsed >= 0 && elapsed < MIN_FILL_MS)) {
    return { ok: false, spam: true, errors: {} };
  }

  const errors = {};
  const name = clean(input.name);
  if (name.length < 2) errors.name = 'Enter your full name.';
  else if (name.length > LIMITS.name || HAS_LINEBREAK.test(name)) errors.name = 'Use a name up to 100 characters on a single line.';

  const company = clean(input.company);
  if (company.length > LIMITS.company || HAS_LINEBREAK.test(company)) errors.company = 'Keep the company name on one line, up to 120 characters.';

  const email = clean(input.email);
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email || HAS_LINEBREAK.test(email)) errors.email = 'Enter a valid email address.';

  const country = cfg.countries.find((c) => c.code === str(input.country).toUpperCase());
  if (!country) errors.country = 'Choose your country.';

  const dialCode = str(input.dialCode).replace(/\D/g, '');
  if (country && dialCode !== country.dial) errors.dialCode = `The calling code for ${country.name} is +${country.dial}.`;

  let phone = null;
  if (country && !errors.dialCode) {
    phone = normalizePhone(input.phone, country.dial);
    if (!phone) errors.phone = 'Enter a valid phone number.';
  } else if (!str(input.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }

  const websiteType = str(input.websiteType);
  if (!cfg.websiteTypes.includes(websiteType)) errors.websiteType = 'Choose the type of website.';

  const requirements = clean(input.requirements);
  if (requirements.length < 10) errors.requirements = 'Tell us a little about what you need (at least 10 characters).';
  else if (requirements.length > LIMITS.requirements) errors.requirements = 'Please keep this under 4,000 characters.';

  const additional = clean(input.additional);
  if (additional.length > LIMITS.additional) errors.additional = 'Please keep this under 2,000 characters.';

  const budgetAmount = clean(input.budgetAmount);
  let budgetCurrency = str(input.budgetCurrency).toUpperCase();
  if (budgetAmount) {
    if (budgetAmount.length > LIMITS.budgetAmount || HAS_LINEBREAK.test(budgetAmount)) errors.budgetAmount = 'Keep the budget note short, on one line.';
    if (!cfg.currencies.includes(budgetCurrency)) errors.budgetCurrency = 'Choose a currency.';
  } else if (budgetCurrency && !cfg.currencies.includes(budgetCurrency)) {
    errors.budgetCurrency = 'Choose a currency.';
  }

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    value: {
      name,
      company,
      email,
      phone,
      country: country.code,
      countryName: country.name,
      dialCode: country.dial,
      websiteType,
      requirements,
      budget: budgetAmount ? { currency: budgetCurrency, amount: budgetAmount } : null,
      additional,
    },
  };
}

export function createRateLimiter({ max, windowMs, now = Date.now }) {
  const hits = new Map();
  return {
    allow(key) {
      const t = now();
      const recent = (hits.get(key) ?? []).filter((x) => t - x < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return false;
      }
      recent.push(t);
      hits.set(key, recent);
      if (hits.size > 5000) {
        for (const [k, v] of hits) if (!v.some((x) => t - x < windowMs)) hits.delete(k);
      }
      return true;
    },
  };
}

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function makeReference() {
  const bytes = randomBytes(8);
  return 'VWS-' + [...bytes].map((b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
}

/**
 * Pure request handler shared by the Node server and the Vercel function.
 * deps: { config, limiter, store(entry), deliver(entry) -> boolean|void }
 */
export async function handleEnquiry({ body, ip }, deps) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { status: 400, json: { ok: false, message: 'Send the enquiry as a JSON object.' } };
  }
  const tooMany = { status: 429, json: { ok: false, message: 'Too many enquiries from this connection. Please try again in a few minutes or email us.' } };
  const who = ip || 'unknown';

  const result = validateEnquiry(body, deps.config);
  if (result.spam) {
    // Look successful so bots learn nothing, but keep nothing.
    return { status: 200, json: { ok: true, reference: makeReference(), delivered: true } };
  }
  if (!result.ok) {
    // Typos must not use up the allowance for real submissions, but repeated invalid posts are still capped.
    if (deps.invalidLimiter && !deps.invalidLimiter.allow(who)) return tooMany;
    return { status: 422, json: { ok: false, message: 'Please fix the highlighted fields.', errors: result.errors } };
  }
  if (!deps.limiter.allow(who)) return tooMany;

  const entry = {
    reference: makeReference(),
    receivedAt: new Date().toISOString(),
    ipHash: createHash('sha256').update(String(ip || '')).digest('hex').slice(0, 16),
    ...result.value,
  };

  let stored = true;
  try {
    await deps.store(entry);
  } catch (err) {
    stored = false;
    console.error('[enquiry] store failed:', err.message);
  }

  let delivered = false;
  try {
    delivered = (await deps.deliver(entry)) !== false;
  } catch (err) {
    console.error('[enquiry] delivery failed:', err.message);
  }

  if (!stored && !delivered) {
    return { status: 503, json: { ok: false, message: 'We could not save your enquiry just now. Please email us directly instead.' } };
  }
  return { status: 200, json: { ok: true, reference: entry.reference, delivered } };
}
