(() => {
  'use strict';
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  document.getElementById('theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
<<<<<<< HEAD
    root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 600);
=======
>>>>>>> 3be0e8daca440e8fb40ea86f454b6a36ddb955d9
  });

  /* Detail panels. Without JS the same links open the full pages. */
  const open = (key) => {
    const d = document.getElementById('p-' + key);
    if (!d || !d.showModal) return false;
    $$('dialog[open]').forEach((x) => x.close());
    d.showModal();
    return true;
  };
  $$('[data-open]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (open(a.dataset.open)) e.preventDefault();
  }));
  $$('dialog').forEach((d) => d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-close]')) d.close();
  }));
  if (location.hash) open(location.hash.slice(1));

  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
    catch (e) { b.textContent = 'Select and copy'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1800);
  }));

  /* Project screenshots rotate, and pause while hovered */
  const slides = document.querySelector('.slides');
  const figs = $$('figure', slides);
  let i = 0, paused = false;
  slides.addEventListener('pointerenter', () => { paused = true; });
  slides.addEventListener('pointerleave', () => { paused = false; });
  slides.addEventListener('click', () => open('projects'));
  if (!calm) setInterval(() => {
    if (paused || document.hidden) return;
    figs[i].classList.remove('on');
    i = (i + 1) % figs.length;
    figs[i].classList.add('on');
  }, 3500);

  $$('.tile').forEach((t) => t.addEventListener('pointermove', (e) => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', e.clientX - r.left + 'px');
    t.style.setProperty('--my', e.clientY - r.top + 'px');
  }));

  if (!calm) $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  const clock = document.querySelector('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  tick(); setInterval(tick, 15000);
})();
