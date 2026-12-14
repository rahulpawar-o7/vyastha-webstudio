// PORTFOLIO DATA
// Every entry below is a CONCEPT: self-initiated work for a fictional brand, never a client project.
// To add real work later, append an entry with `type: 'client'` (see docs/ADDING_PROJECTS.md).
// The build refuses incomplete or misleading entries (src/lib/projects.js).

export const projects = [
  {
    slug: 'loomhouse',
    type: 'concept',
    title: 'Loomhouse',
    summary: 'A storefront concept for a fictional handmade-textile brand, built to explore product storytelling and a calm mobile checkout.',
    category: 'E-commerce',
    year: 2026,
    tags: ['Storefront', 'Product pages', 'Mobile checkout'],
    disclosure: 'Self-initiated concept. Loomhouse is a fictional brand invented by Vyastha WebStudio. It is not a client project and nothing is for sale.',
    art: 'loomhouse',
    palette: { bg: '#F4EFE6', fg: '#1E2A2B', accent: '#C4552D' },
    explores: [
      { title: 'Product-first browsing', text: 'A grid that lets the textile photography lead, with filters that stay out of the way until needed.' },
      { title: 'A cart that stays in context', text: 'A side drawer instead of a page change, so shoppers keep their place while they decide.' },
      { title: 'Craft as content', text: 'Short maker stories on product pages to carry the brand beyond the price tag.' },
    ],
    approach: [
      'Started from the product photograph and let the layout follow its proportions.',
      'Designed the mobile checkout first, then expanded it for desktop.',
      'Kept the type scale small and the colour palette tied to dye tones.',
    ],
  },
  {
    slug: 'vantry',
    type: 'concept',
    title: 'Vantry',
    summary: 'A marketing site concept for a fictional B2B logistics platform, exploring how to explain a complex product in a few screens.',
    category: 'Business website',
    year: 2026,
    tags: ['Marketing site', 'Product explainer', 'Data visuals'],
    disclosure: 'Self-initiated concept. Vantry is a fictional product invented by Vyastha WebStudio. It is not a client project and the interface shown does not exist.',
    art: 'vantry',
    palette: { bg: '#0F1B2D', fg: '#E8F0FB', accent: '#38BDF8' },
    explores: [
      { title: 'Explaining without jargon', text: 'A single scrolling diagram that shows a shipment moving through the system.' },
      { title: 'Data as design', text: 'Illustrative dashboard panels drawn as part of the layout, clearly marked as sample data.' },
      { title: 'A clear next step', text: 'One persistent call to action that changes wording as the visitor learns more.' },
    ],
    approach: [
      'Wrote the page story as plain sentences before drawing any screens.',
      'Used one accent colour only for things a visitor can act on.',
      'Built every chart from real SVG so it stays sharp and accessible.',
    ],
  },
  {
    slug: 'orchard-row',
    type: 'concept',
    title: 'Orchard Row',
    summary: 'A booking-led website concept for a fictional neighbourhood restaurant, exploring menus, reservations and a warm brand voice.',
    category: 'Local business website',
    year: 2026,
    tags: ['Hospitality', 'Reservations', 'Menu design'],
    disclosure: 'Self-initiated concept. Orchard Row is a fictional restaurant invented by Vyastha WebStudio. It is not a client project and it takes no bookings.',
    art: 'orchardrow',
    palette: { bg: '#1D2B22', fg: '#F2EBDD', accent: '#E3B04B' },
    explores: [
      { title: 'A menu that reads well on a phone', text: 'Short sections, large tap targets and prices that line up without tables.' },
      { title: 'Booking in three taps', text: 'Date, party size and time on one screen, with the next free table suggested.' },
      { title: 'Warmth without clutter', text: 'A serif voice and a restrained palette so the food photography can do the talking.' },
    ],
    approach: [
      'Put the reservation control above the fold on every page.',
      'Designed the menu as content that can be edited by the restaurant, not as an image.',
      'Tested the layout at 320px wide before widening it.',
    ],
  },
];
