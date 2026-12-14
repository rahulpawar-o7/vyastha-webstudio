// Cycles the sample reel scenes in the hero phone. Without JavaScript the first scene stays visible.
(() => {
  const reel = document.querySelector('[data-reel]');
  if (!reel) return;
  const scenes = [...reel.querySelectorAll('[data-scene]')];
  const bars = [...reel.querySelectorAll('.reel__bars i')];
  if (scenes.length < 2) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  const show = (n) => {
    i = n;
    scenes.forEach((s, k) => s.classList.toggle('is-on', k === n));
    bars.forEach((b, k) => { b.classList.toggle('is-done', k < n); b.classList.toggle('is-active', k === n); });
  };
  show(0);
  if (still) return;
  let timer = setInterval(() => show((i + 1) % scenes.length), 3600);
  document.addEventListener('visibilitychange', () => {
    clearInterval(timer);
    if (!document.hidden) timer = setInterval(() => show((i + 1) % scenes.length), 3600);
  });
})();
