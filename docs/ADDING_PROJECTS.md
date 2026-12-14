# Adding real client projects later

Portfolio content lives in `data/projects.js`. The home page, Work page and every `/work/<slug>/` page are generated from it, so adding a project never requires touching templates, except for artwork (below).

Today every entry is `type: 'concept'`. Concepts always show a "Concept project" badge and a disclosure. The build refuses a concept that has client names, outcomes, testimonials or metrics, so concept work cannot be presented as client work by accident.

## Add a client project

Append an entry:

```js
{
  slug: 'acme-furniture',            // lowercase letters, digits, hyphens
  type: 'client',
  title: 'Acme Furniture',
  summary: 'A new online store for a family-run furniture maker.',
  category: 'E-commerce',
  year: 2027,
  tags: ['Storefront', 'Catalogue'],
  client: { name: 'Acme Furniture Pvt Ltd' },
  outcome: 'Launched a new store with online ordering.',   // required, factual
  art: 'acme-furniture',             // see "Artwork"
  palette: { bg: '#fff', fg: '#111', accent: '#c4552d' },
  explores: [{ title: '...', text: '...' }],
  approach: ['...', '...'],
  // Optional. Only with written permission from the named person:
  testimonial: { quote: '...', person: 'Name', role: 'Founder', consent: true },
  // Optional. Every metric must have a source you can show on request:
  metrics: [{ label: 'Pages per visit', value: '...', source: 'Client analytics export, Jan 2027' }],
}
```

Run `npm test`. The build fails with a clear message when a client project has no client name or outcome, when a testimonial lacks consent or a named person, or when a metric has no source.

## Artwork

`art` names a drawing function in `src/components/art.js` that returns the project's hero image as inline SVG. For a real project you will normally replace it with a screenshot instead:

1. Put the image in `public/img/work/acme-furniture.webp`.
2. In `projectArt()` (`src/components/art.js`), return an `<img>` for projects that have an `image` field. Add `image: '/img/work/acme-furniture.webp'` and `imageAlt: '...'` to the entry.

## Copy and rules

- Keep the tone factual. The build test suite scans every page and fails on testimonials, percentage statistics, prices, "guarantee", "award-winning", client counts and delivery-time promises.
- If a real client project must legitimately show a figure (a percentage, for example), add it through `metrics` with a `source`, and relax the matching pattern in `tests/build.test.js` deliberately, with a comment explaining why.
- Once real projects exist, change the Work page heading copy in `content/en.js` (`work.concepts`, `work.caseStudy`) so concept and client work are described accurately.
