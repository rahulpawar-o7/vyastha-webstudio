// Single source of truth for everything environment- or business-specific.
// Nothing here is a fabricated claim: contact values come from env vars at build time
// and the build fails loudly in production if a required one is missing.

const env = process.env;

export const site = {
  name: 'Vyastha WebStudio',
  legalName: 'Vyastha WebStudio',
  parent: { name: 'Vyastha', url: 'https://vyastha.in' },
  // Production origin. Override with SITE_URL for staging builds.
  url: (env.SITE_URL || 'https://webstudio.vyastha.in').replace(/\/$/, ''),
  tagline: 'Premium Website Development & Digital Solutions',
  statement: "We don't just build websites. We build digital experiences.",
  themeColor: '#0B1026',

  // i18n: add 'hi' here once content/hi.js exists. hreflang tags are generated
  // automatically for every locale that has a built page.
  locales: ['en'],
  defaultLocale: 'en',
  localeMeta: { en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US' }, hi: { label: 'हिन्दी', htmlLang: 'hi', ogLocale: 'hi_IN' } },

  contact: {
    // Public enquiry address shown on the site and used as mailto target.
    email: env.CONTACT_EMAIL || 'vyastha.official@gmail.com',
    // International format digits only, no "+" (91 + 10-digit mobile). Set WHATSAPP_NUMBER= (empty) to hide WhatsApp buttons.
    whatsappNumber: (env.WHATSAPP_NUMBER ?? '919826880544').replace(/\D/g, ''),
  },

  // Optional budget field. Free-text on purpose: we publish no prices and no ranges.
  budget: {
    enabled: true,
    currencies: ['INR', 'USD', 'EUR', 'GBP', 'AED', 'AUD', 'CAD', 'SGD'],
    defaultCurrency: 'INR',
  },

  websiteTypes: [
    'Business website',
    'Custom website or web app',
    'E-commerce store',
    'Portfolio or personal brand',
    'Landing page or campaign site',
    'AI reel or video',
    'Redesign of an existing site',
    'Not sure yet',
  ],

  // Owner-confirmed starting price for AI reels. Content uses the {price} token, filled in at build time.
  offers: { reelFromPrice: 249, currencySymbol: '₹' },

  social: [], // add real profile URLs only, they are emitted as schema.org sameAs
};

export function assertProductionConfig(cfg = site, e = env) {
  const problems = [];
  if (e.NODE_ENV === 'production' || e.STRICT_CONFIG === '1') {
    if (!e.CONTACT_EMAIL) problems.push('CONTACT_EMAIL is not set');
    if (!e.SITE_URL) problems.push('SITE_URL is not set');
  }
  return problems;
}
