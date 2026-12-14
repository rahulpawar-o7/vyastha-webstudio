// Builds a shareable static preview: relative links and explicit index.html targets,
// so the pages work from any folder or file host without a server. The enquiry API is not part of a preview.
// Usage: node scripts/build-preview.js <outDir>
import { cp, mkdir, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../src/build.js';
import { site } from '../site.config.js';

const outDir = path.resolve(process.argv[2] || 'preview');
const tmp = path.join(outDir, '.dist');
await rm(outDir, { recursive: true, force: true });
await build({ outDir: tmp, cfg: site });

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = await walk(tmp);
for (const file of files) {
  const rel = path.relative(tmp, file);
  const dest = path.join(outDir, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  if (!rel.endsWith('.html')) { await cp(file, dest); continue; }
  const depth = rel.split(path.sep).length - 1;
  const up = '../'.repeat(depth);
  let html = await readFile(file, 'utf8');
  html = html.replace(/(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, target) => {
    const [pathPart, hash] = target.split('#');
    let t = pathPart;
    if (t === '' || t.endsWith('/')) t += 'index.html';
    return `${attr}="${up}${t}${hash ? '#' + hash : ''}"`;
  });
  if (html.includes('action="/api/enquiry"')) {
    html = html.replace('action="/api/enquiry"', 'action="#" data-preview="true"');
    html = html.replace(/<script src="([^"]*)js\/contact\.js"/, '<script src="$1js/preview-note.js" defer></script>\n  <script src="$1js/contact.js"');
  }
  await writeFile(dest, html);
}
await writeFile(path.join(outDir, 'js', 'preview-note.js'), `// Preview only: the enquiry server is not part of a static preview.
document.querySelector('form[data-preview]')?.addEventListener('submit', (e) => {
  e.preventDefault(); e.stopImmediatePropagation();
  const box = document.querySelector('[data-form-summary]');
  box.textContent = 'This is a preview, so enquiries are not sent from here. On the live site this form delivers to the studio. The WhatsApp and email buttons already work.';
  box.hidden = false; box.focus();
});
`);
await rm(tmp, { recursive: true, force: true });
console.log(`Preview written to ${outDir}`);
