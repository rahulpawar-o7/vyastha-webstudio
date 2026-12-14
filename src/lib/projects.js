// Guards the portfolio data. The build fails if a project could be mistaken for real client work
// (concepts) or looks half-finished (client projects), so honesty is enforced by code, not memory.

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const nonEmpty = (v) => typeof v === 'string' && v.trim().length > 0;

export function validateProjects(list) {
  const errors = [];
  const seen = new Set();

  list.forEach((p, i) => {
    const id = p?.slug || `#${i}`;
    const err = (msg) => errors.push(`${id}: ${msg}`);

    if (!SLUG_RE.test(p?.slug ?? '')) err('invalid slug (lowercase letters, digits and hyphens only)');
    if (seen.has(p?.slug)) err('duplicate slug');
    seen.add(p?.slug);

    if (!['concept', 'client'].includes(p?.type)) err('unknown type (use "concept" or "client")');
    for (const f of ['title', 'summary', 'category']) if (!nonEmpty(p?.[f])) err(`missing ${f}`);
    if (!Number.isInteger(p?.year)) err('missing year');
    if (!Array.isArray(p?.tags) || !p.tags.length) err('missing tags');
    if (!p?.art && !p?.image) err('needs art or image so the page is never empty');
    if (p?.image && !nonEmpty(p.imageAlt)) err('image needs imageAlt text');

    if (p?.type === 'concept') {
      if (!nonEmpty(p.disclosure)) err('concept projects need a disclosure explaining they are self-initiated');
      for (const f of ['client', 'outcome', 'testimonial', 'metrics']) {
        if (p[f] !== undefined) err(`concept projects must not have "${f}" (it would present concept work as client work)`);
      }
    }

    if (p?.type === 'client') {
      if (!nonEmpty(p.client?.name)) err('client projects need client.name');
      if (!nonEmpty(p.outcome)) err('client projects need an outcome statement');
      if (p.testimonial !== undefined) {
        const t = p.testimonial;
        if (!nonEmpty(t?.quote) || !nonEmpty(t?.person)) err('testimonial needs quote and a named person');
        if (t?.consent !== true) err('testimonial needs consent: true (written permission from the person)');
      }
      if (p.metrics !== undefined) {
        for (const m of p.metrics) if (!nonEmpty(m?.source)) err('every metric needs a source you can show on request');
      }
    }
  });

  return errors;
}

export function assertValidProjects(list) {
  const errors = validateProjects(list);
  if (errors.length) throw new Error('Invalid project data:\n - ' + errors.join('\n - '));
}
