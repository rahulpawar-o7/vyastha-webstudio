import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projectArt } from '../src/components/art.js';
import { projects } from '../data/projects.js';
import { toString } from '../src/lib/html.js';

test('a project with an image renders an img with alt text instead of drawn artwork', () => {
  const html = toString(projectArt({ ...projects[0], image: '/img/work/x.webp', imageAlt: 'Homepage of X' }));
  assert.match(html, /<img src="\/img\/work\/x\.webp" alt="Homepage of X"/);
  assert.doesNotMatch(html, /<svg/);
});

test('an image without alt text is rejected', () => {
  assert.throws(() => projectArt({ ...projects[0], image: '/img/work/x.webp' }), /imageAlt/);
});

test('unknown artwork names fail loudly', () => {
  assert.throws(() => projectArt({ ...projects[0], art: 'nope' }), /No artwork/);
});
