// DepthCarousel adapted for the static portfolio with pausable autoplay.
const root = document.querySelector('.certificate-grid');
if (root) {
  const cards = [...root.querySelectorAll('.certificate-card')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const count = cards.length;
  let autoEnabled = !motion.matches;
  let autoTimer = 0, inView = false, hovering = false, focused = false, touching = false;
  function scheduleAuto() {
    clearTimeout(autoTimer);
    if (!autoEnabled || motion.matches || !inView || document.hidden || hovering || focused || touching) return;
    autoTimer = setTimeout(() => go(active + 1), 3200);
  }
  let active = 0, position = 0, frame = 0, drag = null, suppressClick = false;
  const stage = document.createElement('div');
  stage.className = 'depth-carousel__stage';
  cards.forEach(card => {
    card.classList.remove('reveal');
    card.classList.add('depth-carousel__card');
    card.querySelectorAll('img').forEach(img => { img.draggable = false; });
    stage.append(card);
  });
  root.append(stage);
  root.classList.add('depth-carousel');
  root.tabIndex = 0;
  root.setAttribute('role', 'region');
  root.setAttribute('aria-roledescription', 'carousel');
  const prev = document.createElement('button'), next = document.createElement('button');
  for (const [button, direction] of [[prev, 'prev'], [next, 'next']]) {
    button.type = 'button'; button.className = `depth-carousel__arrow depth-carousel__arrow--${direction}`;
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('class', 'ui-arrow'); icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('width', '20'); icon.setAttribute('height', '20');
    icon.setAttribute('aria-hidden', 'true'); icon.setAttribute('focusable', 'false');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `assets/icons/arrows.svg#${direction === 'prev' ? 'left' : 'right'}`);
    icon.append(use); button.append(icon); root.append(button);
  }
  const dots = document.createElement('div'); dots.className = 'depth-carousel__dots';
  const indicators = cards.map((card, index) => {
    const button = document.createElement('button'); button.type = 'button';
    button.className = 'depth-carousel__dot'; button.addEventListener('click', () => go(index));
    dots.append(button); return button;
  });
  root.append(dots);
  const status = document.createElement('p'); status.className = 'depth-carousel__status';
  status.setAttribute('aria-live', 'polite'); status.setAttribute('aria-atomic', 'true'); root.append(status);
  const autoButton = document.createElement('button');
  autoButton.type = 'button'; autoButton.className = 'depth-carousel__autoplay'; root.append(autoButton);
  autoButton.addEventListener('click', () => {
    autoEnabled = !autoEnabled;
    labels(); scheduleAuto();
  });
  const wrap = value => ((value % count) + count) % count;
  function labels() {
    const words = { id: ['Sertifikat', 'Sertifikat sebelumnya', 'Sertifikat berikutnya', 'Buka sertifikat'], en: ['Certificates', 'Previous certificate', 'Next certificate', 'Go to certificate'], pt: ['Certificados', 'Certificado anterior', 'Próximo certificado', 'Ir para certificado'], tet: ['Sertifikadu', 'Sertifikadu anteriór', 'Sertifikadu tuirmai', 'Ba sertifikadu'] };
    const text = words[document.documentElement.lang] || words.id;
    root.setAttribute('aria-label', text[0]); prev.setAttribute('aria-label', text[1]); next.setAttribute('aria-label', text[2]);
    indicators.forEach((button, index) => button.setAttribute('aria-label', `${text[3]} ${index + 1}: ${cards[index].querySelector('h3').textContent}`));
    const autoLabels = { id: ['Putar otomatis', 'Jeda otomatis'], en: ['Auto play', 'Pause autoplay'], pt: ['Reprodução automática', 'Pausar reprodução'], tet: ['Hahú automátiku', 'Para automátiku'] };
    autoButton.textContent = (autoLabels[document.documentElement.lang] || autoLabels.id)[autoEnabled ? 1 : 0];
    autoButton.hidden = motion.matches;
    status.setAttribute('aria-live', autoEnabled ? 'off' : 'polite');
    status.textContent = `${active + 1} / ${count} — ${cards[active].querySelector('h3').textContent}`;
  }
  function layout() {
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const scale = mobile ? 1 : Math.min(1, (root.clientWidth - 72) / 520);
    const spread = mobile ? Math.min(46, root.clientWidth * .12) : 90;
    const depth = mobile ? 160 : 220;
    const tilt = mobile ? 14 : 22;
    cards.forEach((card, index) => {
      let d = wrap(index - position); if (d > count / 2) d -= count;
      const back = Math.max(0, d), shown = Math.abs(d) <= 4.5;
      const opacity = shown ? (d < 0 ? Math.max(0, 1 + d) : 1) : 0;
      card.style.transform = `translate(-50%, -50%) scale(${scale}) translateX(${spread * d}px) translateZ(${-depth * d}px) rotateY(${tilt * Math.min(1, back)}deg)`;
      card.style.opacity = opacity;
      card.style.filter = `brightness(${Math.max(.15, 1 - back * .2)}) blur(${Math.min(6, back * 1.5)}px)`;
      card.style.zIndex = Math.round(2000 - d * 20);
      card.style.pointerEvents = opacity > .05 ? 'auto' : 'none';
    });
  }
  function sync() {
    cards.forEach((card, index) => {
      card.setAttribute('aria-hidden', String(index !== active));
      card.querySelectorAll('a').forEach(link => { link.tabIndex = index === active ? 0 : -1; });
      indicators[index].classList.toggle('is-active', index === active);
      if (index === active) indicators[index].setAttribute('aria-current', 'true');
      else indicators[index].removeAttribute('aria-current');
    });
    labels();
  }
  function go(index) {
    cancelAnimationFrame(frame);
    const start = position;
    let delta = wrap(index - start); if (delta > count / 2) delta -= count;
    const target = start + delta;
    active = wrap(Math.round(index)); sync(); scheduleAuto();
    if (motion.matches) { position = active; layout(); return; }
    const began = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - began) / 700);
      position = start + delta * (1 - Math.pow(1 - t, 4)); layout();
      if (t < 1) frame = requestAnimationFrame(tick);
      else { position = wrap(target); layout(); }
    }
    frame = requestAnimationFrame(tick);
  }
  prev.addEventListener('click', () => go(active - 1));
  next.addEventListener('click', () => go(active + 1));
  root.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault(); go(event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : active + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  root.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('button')) return;
    drag = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });
  window.addEventListener('pointerup', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y; drag = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true; go(active + (dx < 0 ? 1 : -1));
      setTimeout(() => { suppressClick = false; }, 400);
    }
  });
  root.addEventListener('pointercancel', () => { drag = null; });
  root.addEventListener('dragstart', event => event.preventDefault());
  root.addEventListener('click', event => {
    if (suppressClick) { event.preventDefault(); event.stopPropagation(); return; }
    const card = event.target.closest('.depth-carousel__card');
    if (card && cards.indexOf(card) !== active) { event.preventDefault(); go(cards.indexOf(card)); }
  }, true);
  new ResizeObserver(layout).observe(root);
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  motion.addEventListener('change', () => { cancelAnimationFrame(frame); position = active; layout(); });
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame));
  root.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovering = true; scheduleAuto(); } });
  root.addEventListener('pointerleave', () => { hovering = false; scheduleAuto(); });
  root.addEventListener('focusin', () => { focused = true; scheduleAuto(); });
  root.addEventListener('focusout', event => { focused = root.contains(event.relatedTarget); scheduleAuto(); });
  root.addEventListener('pointerdown', () => { touching = true; scheduleAuto(); });
  window.addEventListener('pointerup', () => { touching = false; scheduleAuto(); });
  window.addEventListener('pointercancel', () => { touching = false; scheduleAuto(); });
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; scheduleAuto(); }, { threshold: .25 }).observe(root);
  document.addEventListener('visibilitychange', scheduleAuto);
  motion.addEventListener('change', () => {
    if (motion.matches) autoEnabled = false;
    labels(); scheduleAuto();
  });
  window.addEventListener('pagehide', () => clearTimeout(autoTimer));
  sync(); layout(); scheduleAuto();
}
