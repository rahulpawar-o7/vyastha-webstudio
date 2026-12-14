import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiry, createRateLimiter, handleEnquiry, normalizePhone } from '../server/enquiry.js';
import { countries } from '../data/countries.js';
import { site } from '../site.config.js';

const cfg = { countries, websiteTypes: site.websiteTypes, currencies: site.budget.currencies, now: () => 1_000_000 };

const good = () => ({
  name: 'Asha Verma',
  company: 'Verma Textiles',
  email: 'asha@example.com',
  phone: '98765 43210',
  country: 'IN',
  dialCode: '91',
  websiteType: 'E-commerce store',
  requirements: 'We need an online store for handloom products with inventory sync.',
  budgetCurrency: 'INR',
  budgetAmount: '',
  additional: '',
  hp_note: '',
  startedAt: 1_000_000 - 10_000,
});

test('accepts a complete valid enquiry and normalises the phone', () => {
  const r = validateEnquiry(good(), cfg);
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  assert.equal(r.value.phone, '+919876543210');
  assert.equal(r.value.countryName, 'India');
});

test('budget is optional', () => {
  const r = validateEnquiry({ ...good(), budgetCurrency: '', budgetAmount: '' }, cfg);
  assert.equal(r.ok, true);
});

test('reports every missing required field at once', () => {
  const r = validateEnquiry({ hp_note: '' , startedAt: 0 }, cfg);
  assert.equal(r.ok, false);
  for (const f of ['name', 'email', 'phone', 'country', 'websiteType', 'requirements']) {
    assert.ok(r.errors[f], `missing error for ${f}`);
  }
});

test('rejects CR/LF header injection in name and email', () => {
  const a = validateEnquiry({ ...good(), name: 'Eve\r\nBcc: x@evil.com' }, cfg);
  assert.ok(a.errors?.name);
  const b = validateEnquiry({ ...good(), email: 'a@b.com\nBcc: x@evil.com' }, cfg);
  assert.ok(b.errors?.email);
});

test('rejects a calling code that does not belong to the chosen country', () => {
  const r = validateEnquiry({ ...good(), dialCode: '44' }, cfg);
  assert.ok(r.errors?.dialCode);
});

test('rejects an unknown website type and unknown currency', () => {
  assert.ok(validateEnquiry({ ...good(), websiteType: 'Hacking' }, cfg).errors?.websiteType);
  assert.ok(validateEnquiry({ ...good(), budgetCurrency: 'XXX', budgetAmount: '500' }, cfg).errors?.budgetCurrency);
});

test('flags honeypot and too-fast submissions as spam without errors', () => {
  assert.equal(validateEnquiry({ ...good(), hp_note: 'http://spam' }, cfg).spam, true);
  assert.equal(validateEnquiry({ ...good(), startedAt: 1_000_000 - 200 }, cfg).spam, true);
});

test('normalizePhone strips formatting, duplicated calling code and trunk zero', () => {
  assert.equal(normalizePhone('+91 98765-43210', '91'), '+919876543210');
  assert.equal(normalizePhone('91 9876543210', '91'), '+919876543210');
  assert.equal(normalizePhone('(0) 7911 123456', '44'), '+447911123456');
  assert.equal(normalizePhone('12', '91'), null);
});

test('a visitor whose clock is ahead of the server is not mistaken for a bot', () => {
  const r = validateEnquiry({ ...good(), startedAt: 1_000_000 + 5_000 }, cfg);
  assert.equal(r.ok, true, JSON.stringify(r));
});

test('a leading 00 international prefix is understood, not appended to the calling code', () => {
  assert.equal(normalizePhone('0091 98765 43210', '91'), '+919876543210');
  assert.equal(normalizePhone('0044 7911 123456', '44'), '+447911123456');
});

test('rate limiter blocks after max hits inside the window and recovers', () => {
  let t = 0;
  const lim = createRateLimiter({ max: 2, windowMs: 1000, now: () => t });
  assert.equal(lim.allow('ip'), true);
  assert.equal(lim.allow('ip'), true);
  assert.equal(lim.allow('ip'), false);
  assert.equal(lim.allow('other'), true);
  t = 1500;
  assert.equal(lim.allow('ip'), true);
});

function deps(overrides = {}) {
  const calls = { stored: [], delivered: [] };
  return {
    calls,
    deps: {
      config: cfg,
      limiter: createRateLimiter({ max: 5, windowMs: 60_000, now: () => 0 }),
      store: async (e) => void calls.stored.push(e),
      deliver: async (e) => void calls.delivered.push(e),
      ...overrides,
    },
  };
}

test('handleEnquiry stores and delivers a valid enquiry', async () => {
  const { calls, deps: d } = deps();
  const res = await handleEnquiry({ body: good(), ip: '1.1.1.1' }, d);
  assert.equal(res.status, 200);
  assert.equal(res.json.ok, true);
  assert.match(res.json.reference, /^VWS-[A-Z0-9]{6,}$/);
  assert.equal(calls.stored.length, 1);
  assert.equal(calls.delivered.length, 1);
});

test('handleEnquiry answers spam with success but stores and delivers nothing', async () => {
  const { calls, deps: d } = deps();
  const res = await handleEnquiry({ body: { ...good(), hp_note: 'x' }, ip: '1.1.1.1' }, d);
  assert.equal(res.status, 200);
  assert.equal(calls.stored.length + calls.delivered.length, 0);
});

test('handleEnquiry returns 422 with field errors for invalid input', async () => {
  const { deps: d } = deps();
  const res = await handleEnquiry({ body: { ...good(), email: 'nope' }, ip: '1.1.1.1' }, d);
  assert.equal(res.status, 422);
  assert.ok(res.json.errors.email);
});

test('handleEnquiry returns 429 once the limiter trips', async () => {
  const { deps: d } = deps({ limiter: { allow: () => false } });
  const res = await handleEnquiry({ body: good(), ip: '1.1.1.1' }, d);
  assert.equal(res.status, 429);
});

test('a failing delivery provider does not lose the enquiry or report success falsely', async () => {
  const { calls, deps: d } = deps({ deliver: async () => { throw new Error('smtp down'); } });
  const res = await handleEnquiry({ body: good(), ip: '1.1.1.1' }, d);
  assert.equal(calls.stored.length, 1, 'enquiry must be stored before delivery is attempted');
  assert.equal(res.status, 200);
  assert.equal(res.json.delivered, false);
});

test('if storage fails the user is told to use email instead', async () => {
  const { deps: d } = deps({ store: async () => { throw new Error('disk full'); }, deliver: async () => { throw new Error('down'); } });
  const res = await handleEnquiry({ body: good(), ip: '1.1.1.1' }, d);
  assert.equal(res.status, 503);
  assert.match(res.json.message, /email/i);
});

test('typos do not use up the allowance for real submissions', async () => {
  const { calls, deps: d } = deps({ limiter: createRateLimiter({ max: 2, windowMs: 60_000, now: () => 0 }) });
  for (let i = 0; i < 6; i++) {
    const bad = await handleEnquiry({ body: { ...good(), email: 'oops' }, ip: '9.9.9.9' }, d);
    assert.equal(bad.status, 422);
  }
  const ok = await handleEnquiry({ body: good(), ip: '9.9.9.9' }, d);
  assert.equal(ok.status, 200);
  assert.equal(calls.stored.length, 1);
});

test('repeated invalid submissions are still capped by the invalid-attempt limiter', async () => {
  const { deps: d } = deps({ invalidLimiter: createRateLimiter({ max: 3, windowMs: 60_000, now: () => 0 }) });
  const statuses = [];
  for (let i = 0; i < 5; i++) statuses.push((await handleEnquiry({ body: { ...good(), email: 'oops' }, ip: '8.8.8.8' }, d)).status);
  assert.deepEqual(statuses, [422, 422, 422, 429, 429]);
});
