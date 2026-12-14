// Three small working tools shown on the Work page. Each is independent and degrades to static markup.
(() => {
  /* Easing lab: drag two handles to edit a cubic-bezier curve. */
  const easing = document.querySelector('[data-lab="easing"]');
  if (easing) {
    const svg = easing.querySelector('svg');
    const curve = easing.querySelector('[data-easing-curve]');
    const h1 = easing.querySelector('[data-easing-h1]');
    const h2 = easing.querySelector('[data-easing-h2]');
    const l1 = easing.querySelector('[data-easing-line1]');
    const l2 = easing.querySelector('[data-easing-line2]');
    const ball = easing.querySelector('[data-easing-ball]');
    const out = easing.querySelector('[data-easing-value]');
    const copy = easing.querySelector('[data-easing-copy]');
    const B = 20, SZ = 160; // curve box inside the 200x200 viewBox
    const p = { x1: 0.25, y1: 0.9, x2: 0.35, y2: 1 };
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const px = (x) => B + x * SZ, py = (y) => B + SZ - y * SZ;

    function render() {
      h1.setAttribute('cx', px(p.x1)); h1.setAttribute('cy', py(p.y1));
      h2.setAttribute('cx', px(p.x2)); h2.setAttribute('cy', py(p.y2));
      l1.setAttribute('x2', px(p.x1)); l1.setAttribute('y2', py(p.y1));
      l2.setAttribute('x2', px(p.x2)); l2.setAttribute('y2', py(p.y2));
      curve.setAttribute('d', `M${px(0)} ${py(0)}C${px(p.x1)} ${py(p.y1)} ${px(p.x2)} ${py(p.y2)} ${px(1)} ${py(1)}`);
      const f = (n) => String(Math.round(n * 100) / 100);
      out.textContent = `cubic-bezier(${f(p.x1)}, ${f(p.y1)}, ${f(p.x2)}, ${f(p.y2)})`;
      ball.style.setProperty('--ease', out.textContent);
      for (const [h, x, y] of [[h1, p.x1, p.y1], [h2, p.x2, p.y2]]) {
        h.setAttribute('aria-valuenow', String(Math.round(x * 100)));
        h.setAttribute('aria-valuetext', `x ${f(x)}, y ${f(y)}`);
      }
    }
    function drag(handle, kx, ky) {
      const move = (e) => {
        const r = svg.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 200, y = ((e.clientY - r.top) / r.height) * 200;
        p[kx] = clamp((x - B) / SZ, 0, 1); p[ky] = clamp(1 - (y - B) / SZ, -0.5, 1.5);
        render();
      };
      handle.addEventListener('pointerdown', (e) => { handle.setPointerCapture(e.pointerId); handle.addEventListener('pointermove', move); e.preventDefault(); });
      handle.addEventListener('pointerup', () => handle.removeEventListener('pointermove', move));
      handle.addEventListener('keydown', (e) => {
        const step = e.shiftKey ? 0.1 : 0.02;
        const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
        if (!d) return;
        p[kx] = clamp(p[kx] + d[0], 0, 1); p[ky] = clamp(p[ky] + d[1], -0.5, 1.5);
        render(); e.preventDefault();
      });
    }
    drag(h1, 'x1', 'y1'); drag(h2, 'x2', 'y2');
    copy?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(`transition-timing-function: ${out.textContent};`); copy.textContent = easing.dataset.copied; }
      catch { copy.textContent = easing.dataset.failed; }
      setTimeout(() => (copy.textContent = easing.dataset.label), 1600);
    });
    render();
  }

  /* Contrast checker: WCAG 2.x relative luminance. */
  const contrast = document.querySelector('[data-lab="contrast"]');
  if (contrast) {
    const fg = contrast.querySelector('[data-contrast-fg]');
    const bg = contrast.querySelector('[data-contrast-bg]');
    const prev = contrast.querySelector('[data-contrast-preview]');
    const ratioEl = contrast.querySelector('[data-contrast-ratio]');
    const lum = (hex) => {
      const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const mark = (el, pass) => {
      el.classList.toggle('pill--pass', pass); el.classList.toggle('pill--fail', !pass);
      el.dataset.state = (pass ? '\u2713 ' : '\u2717 ') + (pass ? contrast.dataset.pass : contrast.dataset.fail);
    };
    let target = 'fg';
    function update() {
      const a = lum(fg.value), b = lum(bg.value);
      const r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      prev.style.color = fg.value; prev.style.background = bg.value;
      ratioEl.textContent = r.toFixed(2) + ':1';
      mark(contrast.querySelector('[data-contrast-aa]'), r >= 4.5);
      mark(contrast.querySelector('[data-contrast-aaa]'), r >= 7);
      mark(contrast.querySelector('[data-contrast-large]'), r >= 3);
    }
    fg.addEventListener('focus', () => (target = 'fg')); bg.addEventListener('focus', () => (target = 'bg'));
    fg.addEventListener('input', update); bg.addEventListener('input', update);
    contrast.querySelectorAll('[data-swatch]').forEach((b) => b.addEventListener('click', () => { (target === 'fg' ? fg : bg).value = b.dataset.swatch; update(); }));
    update();
  }

  /* Type tuner: size, weight and measure for a paragraph. */
  const type = document.querySelector('[data-lab="type"]');
  if (type) {
    const sample = type.querySelector('[data-type-sample]');
    const size = type.querySelector('[data-type-size]');
    const weight = type.querySelector('[data-type-weight]');
    const width = type.querySelector('[data-type-width]');
    const readout = type.querySelector('[data-type-readout]');
    function update() {
      sample.style.fontSize = size.value + 'px';
      sample.style.fontWeight = weight.value;
      sample.style.maxWidth = width.value + 'ch';
      type.querySelector('[data-type-size-out]').textContent = size.value + 'px';
      type.querySelector('[data-type-weight-out]').textContent = weight.value;
      type.querySelector('[data-type-width-out]').textContent = `${width.value} ${type.dataset.chars}`;
      const w = Number(width.value);
      readout.textContent = w < 45 ? type.dataset.short : w <= 75 ? type.dataset.good : type.dataset.long;
    }
    [size, weight, width].forEach((i) => i.addEventListener('input', update));
    update();
  }
})();
