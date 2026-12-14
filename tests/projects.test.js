import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateProjects } from '../src/lib/projects.js';
import { projects } from '../data/projects.js';

const concept = (o = {}) => ({
  slug: 'demo-concept', type: 'concept', title: 'Demo', summary: 'A self-initiated exploration.', category: 'E-commerce', year: 2026,
  tags: ['Storefront'], disclosure: 'Self-initiated concept with a fictional brand.', art: 'loomhouse', approach: ['One'], ...o,
});
const client = (o = {}) => ({
  slug: 'real-client', type: 'client', title: 'Real', summary: 'What we built.', category: 'Business website', year: 2027,
  tags: ['Web'], client: { name: 'Acme Pvt Ltd' }, outcome: 'Launched a new site.', art: 'loomhouse', approach: ['One'], ...o,
});

test('the shipped project data is valid', () => {
  assert.deepEqual(validateProjects(projects), []);
});

test('the shipped data contains no client projects until real ones exist', () => {
  assert.ok(projects.length > 0);
  assert.ok(projects.every((p) => p.type === 'concept'), 'every shipped project must be a labelled concept');
});

test('a concept without a disclosure is rejected', () => {
  assert.match(validateProjects([concept({ disclosure: '' })]).join('\n'), /disclosure/);
});

test('a concept may not carry client, outcome, testimonial or metrics fields', () => {
  for (const extra of [{ client: { name: 'X' } }, { outcome: 'Grew 300%' }, { testimonial: { quote: 'Great' } }, { metrics: [{ label: 'x', value: '1' }] }]) {
    assert.ok(validateProjects([concept(extra)]).length > 0, JSON.stringify(extra));
  }
});

test('a client project must name the client and state an outcome', () => {
  assert.deepEqual(validateProjects([client()]), []);
  assert.match(validateProjects([client({ client: undefined })]).join('\n'), /client/);
  assert.match(validateProjects([client({ outcome: '' })]).join('\n'), /outcome/);
});

test('a client testimonial needs a named person and explicit consent', () => {
  const t = { quote: 'Great work', person: 'A. Person', role: 'Founder', consent: true };
  assert.deepEqual(validateProjects([client({ testimonial: t })]), []);
  assert.ok(validateProjects([client({ testimonial: { ...t, consent: false } })]).length > 0);
  assert.ok(validateProjects([client({ testimonial: { ...t, person: '' } })]).length > 0);
});

test('slugs must be unique, url-safe and types known', () => {
  assert.match(validateProjects([concept(), concept()]).join('\n'), /duplicate/i);
  assert.match(validateProjects([concept({ slug: 'Bad Slug!' })]).join('\n'), /slug/);
  assert.match(validateProjects([concept({ type: 'demo' })]).join('\n'), /type/);
});

test('every project needs artwork or an image so no page renders empty', () => {
  assert.match(validateProjects([concept({ art: undefined })]).join('\n'), /art or image/);
  assert.deepEqual(validateProjects([client({ image: '/img/work/a.webp', imageAlt: 'Home page' })]), []);
  assert.match(validateProjects([client({ image: '/img/work/a.webp' })]).join('\n'), /imageAlt/);
});
