// LogoLoop adaptation: 100px/s, left, 48px logos, 56px gaps, drag and hover pause.
const hub = document.querySelector('.contact-hub');
if (hub) {
  hub.classList.add("logo-loop-hub");
  const links = [...hub.querySelectorAll('.contact-channel')];
  const footer = hub.querySelector('.hub-footer');
  hub.querySelector('.hub-header')?.remove();
  const viewport = document.createElement('div'); viewport.className = 'logoloop';
  const track = document.createElement('div'); track.className = 'logoloop__track';
  const group = document.createElement('div'); group.className = 'logoloop__list';
  links.forEach(link => {
    link.classList.add('logoloop__item');
    link.title = link.querySelector('small').textContent;
    group.append(link);
  });
  track.append(group); viewport.append(track); hub.prepend(viewport);
  const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'logoloop-toggle';
  hub.append(toggle); if (footer) hub.append(footer);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !motion.matches, hover = false, focus = false, visible = false;
  let frame = 0, last = 0, offset = 0, width = 1, drag = null, suppress = false;
  const clones = [];
  const wrap = n => ((n % width) + width) % width;
  function draw() { track.style.transform = `translate3d(${-offset}px,0,0)`; }
  function labels() {
    const text = { id: ['Jeda logo', 'Putar logo'], en: ['Pause logos', 'Play logos'], pt: ['Pausar logos', 'Reproduzir logos'], tet: ['Para logo', 'Hahú logo'] };
    toggle.textContent = (text[document.documentElement.lang] || text.id)[enabled ? 0 : 1];
    toggle.hidden = motion.matches;
  }
  function tick(time) {
    frame = 0;
    if (!enabled || motion.matches || hover || focus || drag || !visible || document.hidden) { last = 0; return; }
    offset = wrap(offset + Math.min(last ? time - last : 0, 40) * .1);
    last = time; draw(); frame = requestAnimationFrame(tick);
  }
  function wake() {
    cancelAnimationFrame(frame); frame = 0; last = 0;
    if (enabled && !motion.matches && !hover && !focus && !drag && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function refresh() {
    clones.forEach(clone => clone.remove()); clones.length = 0;
    width = Math.max(1, group.getBoundingClientRect().width);
    for (let i = 0; i < Math.max(1, Math.ceil(viewport.clientWidth / width)); i++) {
      const clone = group.cloneNode(true); clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
      clone.querySelectorAll('[data-text]').forEach(node => node.removeAttribute('data-text'));
      track.append(clone); clones.push(clone);
    }
    offset = motion.matches ? 0 : wrap(offset); draw(); labels(); wake();
  }
  toggle.addEventListener('click', () => { enabled = !enabled; labels(); wake(); });
  viewport.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hover = true; wake(); } });
  viewport.addEventListener('pointerleave', () => { hover = false; wake(); });
  viewport.addEventListener('focusin', event => {
    focus = true; wake(); viewport.scrollLeft = 0;
    const index = links.indexOf(event.target.closest('a'));
    if (index >= 0 && !motion.matches) {
      offset = Math.max(0, Math.min(width - viewport.clientWidth, links[index].offsetLeft - (viewport.clientWidth - links[index].offsetWidth) / 2)); draw();
    }
  });
  viewport.addEventListener('focusout', event => { focus = viewport.contains(event.relatedTarget); wake(); });
  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || motion.matches) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, start: offset, moved: false }; wake();
  });
  viewport.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) { drag = null; wake(); return; }
    if (Math.abs(dx) > 6) { drag.moved = true; viewport.setPointerCapture(event.pointerId); }
    if (drag.moved) { offset = wrap(drag.start - dx); draw(); }
  });
  function release(event) {
    if (!drag || event.pointerId !== drag.id) return;
    suppress = drag.moved;
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    drag = null; wake(); setTimeout(() => { suppress = false; }, 300);
  }
  window.addEventListener('pointerup', release);
  viewport.addEventListener('pointercancel', release);
  viewport.addEventListener('dragstart', event => event.preventDefault());
  viewport.addEventListener('click', event => { if (suppress) { event.preventDefault(); event.stopPropagation(); } }, true);
  new ResizeObserver(refresh).observe(viewport);
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; wake(); }).observe(viewport);
  document.addEventListener('visibilitychange', wake);
  motion.addEventListener('change', () => { if (motion.matches) enabled = false; refresh(); });
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame));
  (document.fonts?.ready || Promise.resolve()).then(refresh);
}
