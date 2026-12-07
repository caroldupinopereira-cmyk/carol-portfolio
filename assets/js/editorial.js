/* Landing-page motion is independent from portfolio content and translations. */
(() => {
  const stage = document.querySelector('.editorial-stage');
  if (!stage) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 701px)');
  const desktop = matchMedia('(min-width: 701px)');
  let frame = 0, x = 0, y = 0, visible = true;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  function render() {
    frame = 0;
    const enabled = motion.matches && desktop.matches && !document.hidden;
    const progress = enabled ? clamp(-stage.getBoundingClientRect().top / stage.offsetHeight, 0, 1) : 0;
    const tracking = enabled && pointer.matches;
    const values = {
      '--portrait-x': (tracking ? x * 14 : 0) + 'px',
      '--portrait-y': (tracking ? y * 8 : 0) + 'px',
      '--portrait-tilt': (tracking ? x : 0) + 'deg',
      '--name-x': (tracking ? x * -8 : 0) + 'px',
      '--name-y': (tracking ? y * -5 : 0) + 'px',
      '--scroll-portrait': progress * 35 + 'px',
      '--scroll-name': progress * -24 + 'px',
      '--scroll-side': progress * -12 + 'px'
    };
    Object.entries(values).forEach(([name, value]) => stage.style.setProperty(name, value));
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(render); }
  function reset() { x = y = 0; schedule(); }
  stage.addEventListener('pointermove', event => {
    if (!motion.matches || !pointer.matches || event.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    x = clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
    y = clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1);
    schedule();
  }, { passive: true });
  stage.addEventListener('pointerleave', reset);
  stage.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('scroll', () => { if (visible && motion.matches) schedule(); }, { passive: true });
  window.addEventListener('resize', reset, { passive: true });
  document.addEventListener('visibilitychange', reset);
  [motion, pointer, desktop].forEach(query => query.addEventListener('change', reset));
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) schedule(); }).observe(stage);
  schedule();
})();
