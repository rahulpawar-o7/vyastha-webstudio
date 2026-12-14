import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDeliverer, formatEnquiryText } from '../server/delivery.js';

const entry = {
  reference: 'VWS-ABCD2345', receivedAt: '2026-12-13T01:00:00.000Z', name: 'Asha Verma', company: 'Verma Textiles',
  email: 'asha@example.com', phone: '+919876543210', countryName: 'India', websiteType: 'E-commerce store',
  requirements: 'Online store for handloom products.', budget: { currency: 'INR', amount: 'flexible' }, additional: 'Prefer WhatsApp.',
};

test('formatEnquiryText lists every submitted field and the reference', () => {
  const t = formatEnquiryText(entry);
  for (const s of ['VWS-ABCD2345', 'Asha Verma', 'Verma Textiles', 'asha@example.com', '+919876543210', 'India', 'E-commerce store', 'handloom', 'INR flexible', 'Prefer WhatsApp.']) {
    assert.ok(t.includes(s), `missing ${s}`);
  }
});

test('returns false (not an error) when no delivery channel is configured', async () => {
  assert.equal(await createDeliverer({}, async () => { throw new Error('should not be called'); })(entry), false);
});

test('sends through Resend with reply-to set to the enquirer', async () => {
  const calls = [];
  const fakeFetch = async (url, init) => { calls.push({ url, init }); return { ok: true, status: 200, text: async () => '' }; };
  const env = { RESEND_API_KEY: 're_test', ENQUIRY_TO: 'team@vyastha.in', ENQUIRY_FROM: 'WebStudio <noreply@vyastha.in>' };
  assert.equal(await createDeliverer(env, fakeFetch)(entry), true);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.equal(calls[0].init.headers.authorization, 'Bearer re_test');
  const payload = JSON.parse(calls[0].init.body);
  assert.deepEqual(payload.to, ['team@vyastha.in']);
  assert.equal(payload.reply_to, 'asha@example.com');
  assert.match(payload.subject, /VWS-ABCD2345/);
  assert.doesNotMatch(payload.subject, /[\r\n]/);
});

test('posts to a webhook with Slack and Discord compatible keys', async () => {
  const calls = [];
  const fakeFetch = async (url, init) => { calls.push({ url, init }); return { ok: true, status: 204, text: async () => '' }; };
  await createDeliverer({ ENQUIRY_WEBHOOK_URL: 'https://hooks.example/x' }, fakeFetch)(entry);
  const payload = JSON.parse(calls[0].init.body);
  assert.ok(payload.text.includes('VWS-ABCD2345'));
  assert.equal(payload.content, payload.text);
});

test('throws when every configured channel fails, succeeds when one works', async () => {
  const bad = async () => ({ ok: false, status: 500, text: async () => 'boom' });
  const env = { RESEND_API_KEY: 'k', ENQUIRY_TO: 'a@b.com', ENQUIRY_FROM: 'x@b.com', ENQUIRY_WEBHOOK_URL: 'https://h.example' };
  await assert.rejects(() => createDeliverer(env, bad)(entry), /delivery failed/i);
  let n = 0;
  const flaky = async () => (n++ === 0 ? { ok: false, status: 500, text: async () => '' } : { ok: true, status: 200, text: async () => '' });
  assert.equal(await createDeliverer(env, flaky)(entry), true);
});
