// Vercel serverless entry (Node runtime). Same handler as the Node server.
// Note: serverless file systems are ephemeral, so storage is best-effort here;
// configure RESEND_API_KEY or ENQUIRY_WEBHOOK_URL so enquiries are delivered, not just stored.
import { handleEnquiry, createRateLimiter } from '../server/enquiry.js';
import { createDeliverer } from '../server/delivery.js';
import { createStore } from '../server/store.js';
import { countries } from '../data/countries.js';
import { site } from '../site.config.js';

const deps = {
  config: { countries, websiteTypes: site.websiteTypes, currencies: site.budget.currencies },
  limiter: createRateLimiter({ max: 5, windowMs: 10 * 60 * 1000 }),
  invalidLimiter: createRateLimiter({ max: 40, windowMs: 10 * 60 * 1000 }),
  store: createStore(process.env.DATA_DIR || '/tmp/vws-storage'),
  deliver: createDeliverer(process.env),
};

const hasChannel = Boolean((process.env.RESEND_API_KEY && process.env.ENQUIRY_TO && process.env.ENQUIRY_FROM) || process.env.ENQUIRY_WEBHOOK_URL);

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  // Serverless disk is temporary: without a delivery channel an accepted enquiry would be lost, so refuse honestly.
  if (!hasChannel) return res.status(503).json({ ok: false, message: 'Enquiries are not set up on this deployment yet. Please email us directly instead.' });
  if (req.method !== 'POST') return res.status(405).setHeader('allow', 'POST').json({ ok: false, message: 'Use POST.' });
  const origin = req.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host && new URL(origin).host !== new URL(site.url).host) {
        return res.status(403).json({ ok: false, message: 'Cross-site requests are not allowed.' });
      }
    } catch { return res.status(403).json({ ok: false }); }
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const out = await handleEnquiry({ body: req.body, ip }, deps);
  return res.status(out.status).json(out.json);
}
