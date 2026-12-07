/* Animation controls; milliseconds and CSS pixels unless noted. */
const CONFIG = Object.freeze({
  intro: {letterStagger: 50, letterDuration: 650, linePause: 120, portraitDuration: 650, blockStagger: 120, easing: 'cubic-bezier(.2,.8,.2,1)'},
  wave: {duration: 6000, stagger: 100, proximity: 120},
  cursor: {size: 12, hoverSize: 44, lerp: .18},
  parallax: {name: 12, portrait: 6},
  carousel: {interval: 3500, transition: 350, floatDuration: 4000, floatDistance: 6},
  typewriter: {speed: 35, deleteSpeed: 20, hold: 3000},
  reveal: {distance: 30, duration: 650, stagger: 120},
  letters: {
    id: ['Hari ini, satu pertanyaan baru. Besok, satu langkah lebih jauh.', 'Belajar dari data, bertumbuh lewat rasa ingin tahu.', 'Catatan kecil hari ini menjadi kemungkinan untuk esok.'],
    en: ['Today, one new question. Tomorrow, one small step further.', 'Learning from data. Growing through curiosity.', 'A small note today. A new possibility for tomorrow.'],
    pt: ['Hoje, uma nova pergunta. Amanhã, mais um pequeno passo.', 'Aprender com os dados. Crescer com curiosidade.', 'Uma pequena nota hoje. Uma possibilidade para amanhã.'],
    tet: ['Ohin, pergunta foun ida. Aban, pasu kiik ida tan.', 'Aprende husi dadus. Dezenvolve ho kuriozidade.', 'Nota kiik ohin. Posibilidade foun ba aban.']
  }
});

(() => {
  const hero = document.querySelector('.hero');
  const name = document.querySelector('.editorial-name');
  if (!hero || !name) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const running = new Set();
  const root = document.documentElement;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  root.style.setProperty('--wave-duration', `${CONFIG.wave.duration}ms`);
  root.style.setProperty('--book-float-duration', `${CONFIG.carousel.floatDuration}ms`);
  root.style.setProperty('--book-float-distance', `${CONFIG.carousel.floatDistance}px`);
  root.style.setProperty('--cursor-size', `${CONFIG.cursor.size}px`);
  root.style.setProperty('--cursor-hover-size', `${CONFIG.cursor.hoverSize}px`);
  root.style.setProperty('--cursor-hover-scale', CONFIG.cursor.hoverSize / CONFIG.cursor.size);
  function animate(element, frames, options) {
    if (!element?.animate) return Promise.resolve();
    const animation = element.animate(frames, options);
    running.add(animation);
    return animation.finished.catch(() => {}).finally(() => { running.delete(animation); animation.cancel(); });
  }
  let introVersion = 0, introReady = false;
  function splitName() {
    name.setAttribute('aria-label', name.getAttribute('aria-label') || name.textContent.trim());
    [...name.children].forEach((line, lineIndex) => {
      const text = line.querySelector(".motion-letter") ? line.getAttribute("data-motion-text") : line.textContent;
      line.setAttribute("data-motion-text", text);
      line.classList.add('motion-line');
      line.setAttribute('aria-hidden', 'true');
      line.replaceChildren();
      [...text].forEach((character, index) => {
        const letter = document.createElement('span');
        letter.className = 'motion-letter';
        const rise = document.createElement('span');
        rise.className = 'motion-rise';
        const fill = document.createElement('span');
        fill.className = 'motion-fill'; fill.textContent = character;
        rise.append(fill);
        if (lineIndex > 0) {
          letter.classList.add('motion-wave');
          letter.style.setProperty('--wave-delay', `${index * CONFIG.wave.stagger}ms`);
          const outline = document.createElement('span');
          outline.className = 'motion-outline'; outline.textContent = character;
          const wave = document.createElement('span'); wave.className = 'motion-wave-glyph';
          wave.append(fill, outline); rise.append(wave);
          const near = outline.cloneNode(true); near.className = 'motion-near-outline'; rise.append(near);
        }
        letter.append(rise); line.append(letter);
      });
    });
  }
  async function playIntro() {
    const version = ++introVersion;
    introReady = false;
    running.forEach(animation => animation.cancel());
    hero.classList.remove('motion-wave-ready');
    let delay = 0;
    const jobs = [];
    name.querySelectorAll('.motion-line').forEach(line => {
      const letters = [...line.querySelectorAll('.motion-rise')];
      letters.forEach((letter, index) => jobs.push(animate(letter, reduced.matches ? [{opacity: 0}, {opacity: 1}] : [{transform: 'translateY(110%)'}, {transform: 'translateY(0)'}], {duration: reduced.matches ? 200 : CONFIG.intro.letterDuration, delay: reduced.matches ? 0 : delay + index * CONFIG.intro.letterStagger, easing: CONFIG.intro.easing, fill: 'backwards'})));
      delay += Math.max(0, letters.length - 1) * CONFIG.intro.letterStagger + CONFIG.intro.letterDuration + CONFIG.intro.linePause;
    });
    const portraitDelay = reduced.matches ? 0 : delay;
    jobs.push(animate(document.querySelector('.editorial-portrait img'), reduced.matches ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, transform: 'scale(.96)'}, {opacity: 1, transform: 'scale(1)'}], {duration: reduced.matches ? 200 : CONFIG.intro.portraitDuration, delay: portraitDelay, easing: CONFIG.intro.easing, fill: 'backwards'}));
    const blocks = [document.querySelector('.editorial-intro'), document.querySelector('.nav-wrap'), ...document.querySelectorAll('.editorial-reading, .editorial-letter')];
    blocks.forEach((block, index) => jobs.push(animate(block, reduced.matches ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, translate: '0 18px'}, {opacity: 1, translate: '0 0'}], {duration: reduced.matches ? 200 : 600, delay: reduced.matches ? 0 : portraitDelay + CONFIG.intro.portraitDuration + index * CONFIG.intro.blockStagger, easing: CONFIG.intro.easing, fill: 'backwards'})));
    await Promise.all(jobs);
    if (version === introVersion) {
      introReady = true;
      if (!reduced.matches) hero.classList.add('motion-wave-ready');
      hero.dispatchEvent(new CustomEvent('editorial:introcomplete'));
    }
  }

  function initCursorParallax() {
    const dot = document.createElement('span');
    dot.className = 'motion-cursor'; dot.setAttribute('aria-hidden', 'true'); document.body.append(dot);
    let frame = 0, inside = false, tx = 0, ty = 0, x = 0, y = 0, px = 0, py = 0;
    let glyphs = [];
    function measure() { glyphs = [...name.querySelectorAll('.motion-wave')].map(element => ({element, rect: element.getBoundingClientRect()})); }
    function paint() {
      frame = 0;
      x += (tx - x) * CONFIG.cursor.lerp; y += (ty - y) * CONFIG.cursor.lerp;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      name.style.transform = `translate3d(${-px * CONFIG.parallax.name}px, ${-py * CONFIG.parallax.name}px, 0)`;
      document.querySelector('.editorial-portrait').style.transform = `translate3d(${px * CONFIG.parallax.portrait}px, ${py * CONFIG.parallax.portrait}px, 0)`;
      glyphs.forEach(({element, rect}) => element.classList.toggle('is-near', inside && Math.hypot(tx - rect.left - rect.width / 2, ty - rect.top - rect.height / 2) < CONFIG.wave.proximity));
      if (inside && (Math.abs(tx - x) > .1 || Math.abs(ty - y) > .1)) frame = requestAnimationFrame(paint);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
    function reset() {
      inside = false; px = py = 0; hero.classList.remove('motion-cursor-active'); dot.classList.remove('is-visible', 'is-hovering');
      glyphs.forEach(({element}) => element.classList.remove('is-near')); schedule();
    }
    hero.addEventListener('pointerenter', event => {
      if (reduced.matches || !fine.matches || event.pointerType === 'touch') return;
      inside = true; tx = x = event.clientX; ty = y = event.clientY; measure();
      hero.classList.add('motion-cursor-active'); dot.classList.add('is-visible'); schedule();
    });
    hero.addEventListener('pointermove', event => {
      if (!inside || reduced.matches || !fine.matches) return;
      tx = event.clientX; ty = event.clientY;
      const rect = hero.getBoundingClientRect();
      px = clamp((tx - rect.left) / rect.width * 2 - 1, -1, 1); py = clamp((ty - rect.top) / rect.height * 2 - 1, -1, 1);
      dot.classList.toggle('is-hovering', !!event.target.closest('a, button, .editorial-book, .editorial-letter'));
      schedule();
    }, {passive: true});
    hero.addEventListener('pointerleave', reset); hero.addEventListener('pointercancel', reset);
    window.addEventListener('blur', reset); window.addEventListener('resize', reset, {passive: true});
    window.addEventListener('scroll', reset, {passive: true});
    document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
    reduced.addEventListener('change', reset); fine.addEventListener('change', reset);
    document.addEventListener('portfolio:languagechange', reset);
  }

  function initCarousel() {
    const card = document.querySelector('.editorial-book');
    if (!card) return;
    const image = card.querySelector('img'), caption = card.querySelector('.book-caption');
    const first = {title: caption.firstChild.textContent, src: image.getAttribute('src'), alt: image.alt, href: card.getAttribute('href'), label: card.getAttribute('aria-label')};
    const items = [first,
      {title: 'BISA.AI Data Science', src: 'assets/certificates/bisa-ai-data-science.jpg', alt: 'BISA.AI Data Science certificate', href: '#certificates', label: 'BISA.AI Data Science — certifications'},
      {title: 'Oracle OCI AI Foundations', src: first.src, alt: 'Notebook cover representing Oracle OCI AI Foundations', href: '#certificates', label: 'Oracle OCI AI Foundations — certifications'}
    ];
    let index = 0, timer = 0, busy = false, inView = false, hovered = false, focused = false, generation = 0;
    const paused = () => !introReady || reduced.matches || document.hidden || !inView || hovered || focused;
    function stop() { clearTimeout(timer); timer = 0; }
    function schedule() { stop(); card.classList.toggle('motion-carousel-paused', paused()); if (!paused() && !busy) timer = setTimeout(swap, CONFIG.carousel.interval); }
    async function swap() {
      if (paused() || busy) return;
      busy = true; const version = generation;
      await animate(card, [{opacity: 1, translate: '0 0'}, {opacity: 0, translate: '0 -14px'}], {duration: CONFIG.carousel.transition, easing: CONFIG.intro.easing, fill: 'forwards'});
      if (version !== generation || paused()) { busy = false; schedule(); return; }
      index = (index + 1) % items.length;
      const item = items[index]; image.src = item.src; image.alt = item.alt;
      caption.firstChild.textContent = item.title; card.href = item.href; card.setAttribute('aria-label', item.label);
      await animate(card, [{opacity: 0, translate: '0 14px'}, {opacity: 1, translate: '0 0'}], {duration: CONFIG.carousel.transition, easing: CONFIG.intro.easing});
      busy = false; schedule();
    }
    card.addEventListener('pointerenter', () => { hovered = true; schedule(); });
    card.addEventListener('pointerleave', () => { hovered = false; schedule(); });
    card.addEventListener('focusin', () => { focused = true; schedule(); });
    card.addEventListener('focusout', () => { focused = false; schedule(); });
    new IntersectionObserver(entries => { inView = entries[0].isIntersecting; schedule(); }, {threshold: .1}).observe(card);
    reduced.addEventListener('change', () => { generation++; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    hero.addEventListener('editorial:introcomplete', schedule);
    document.addEventListener('portfolio:languagechange', () => { generation++; schedule(); });
  }

  function initTypewriter() {
    const card = document.querySelector('.editorial-letter');
    const paragraph = card?.querySelectorAll(':scope > p')[1];
    const badge = card?.querySelector('.letter-badge');
    if (!paragraph || !badge) return;
    const original = paragraph.textContent;
    const reserve = document.createElement('span'); reserve.className = 'type-reserve'; reserve.textContent = original; reserve.setAttribute('aria-hidden', 'true');
    const output = document.createElement('span'); output.className = 'type-output'; output.setAttribute('aria-hidden', 'true');
    const accessible = document.createElement('span'); accessible.className = 'motion-sr-only'; accessible.textContent = original;
    paragraph.classList.add('typewriter-text'); paragraph.replaceChildren(reserve, output, accessible);
    let timer = 0, index = 0, position = 0, deleting = false, visible = false;
    let texts = [];
    function setTexts() { texts = [original, ...(CONFIG.letters[document.documentElement.lang] || CONFIG.letters.en)]; }
    function stop() { clearTimeout(timer); timer = 0; }
    function stamp() {
      const number = (index + 2) % texts.length + 1;
      badge.replaceChildren(document.createTextNode('LETTER'), document.createElement('br'), document.createTextNode(`${String(number).padStart(2, '0')} / 04`));
      paragraph.setAttribute('aria-label', texts[index]); accessible.textContent = texts[index];
      if (!reduced.matches) animate(badge, [{transform: 'rotate(12deg) scale(.9)'}, {transform: 'rotate(18deg) scale(1.08)'}, {transform: 'rotate(12deg) scale(1)'}], {duration: 350, easing: CONFIG.intro.easing});
    }
    function schedule(delay) { stop(); if (introReady && visible && !document.hidden && !reduced.matches) timer = setTimeout(tick, delay); }
    function tick() {
      if (!introReady || reduced.matches || document.hidden || !visible) return;
      const characters = Array.from(texts[index]);
      position += deleting ? -1 : 1;
      output.textContent = characters.slice(0, Math.max(0, position)).join('');
      if (!deleting && position >= characters.length) { deleting = true; schedule(CONFIG.typewriter.hold); }
      else if (deleting && position <= 0) { deleting = false; index = (index + 1) % texts.length; stamp(); schedule(CONFIG.typewriter.speed); }
      else schedule(deleting ? CONFIG.typewriter.deleteSpeed : CONFIG.typewriter.speed);
    }
    function restart() {
      stop(); setTexts(); index = position = 0; deleting = false;
      output.textContent = reduced.matches ? original : ''; paragraph.setAttribute('aria-label', original); accessible.textContent = original;
      badge.replaceChildren(document.createTextNode('LETTER'), document.createElement('br'), document.createTextNode('03 / 04'));
      schedule(CONFIG.typewriter.speed);
    }
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; card.classList.toggle('typewriter-active', visible); if (visible) schedule(CONFIG.typewriter.speed); else stop(); }, {threshold: .15}).observe(card);
    hero.addEventListener('editorial:introcomplete', () => schedule(CONFIG.typewriter.speed));
    reduced.addEventListener('change', restart);
    document.addEventListener('portfolio:languagechange', restart);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else schedule(CONFIG.typewriter.speed); });
    restart();
  }

  function initScrollReveal() {
    const elements = [...document.querySelectorAll('main > .galaxy-sections > section, main > section:not(.hero), main > .galaxy-sections > .contact')];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      entry.target.classList.remove('motion-reveal-pending');
      const children = [...entry.target.querySelectorAll(':scope > .container > *, :scope > .contact-container > *')];
      (children.length ? children : [entry.target]).forEach((element, index) => animate(element, reduced.matches ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, translate: `0 ${CONFIG.reveal.distance}px`}, {opacity: 1, translate: '0 0'}], {duration: CONFIG.reveal.duration, delay: reduced.matches ? 0 : index * CONFIG.reveal.stagger, easing: CONFIG.intro.easing, fill: 'backwards'}));
    }), {threshold: .05});
    elements.forEach(element => { if (!reduced.matches) element.classList.add('motion-reveal-pending'); observer.observe(element); });
    document.addEventListener('focusin', event => elements.forEach(element => { if (element.contains(event.target)) element.classList.remove('motion-reveal-pending'); }));
    reduced.addEventListener('change', () => { if (reduced.matches) elements.forEach(element => element.classList.remove('motion-reveal-pending')); });
  }

  splitName(); playIntro(); initCursorParallax(); initCarousel(); initTypewriter(); initScrollReveal();
  document.addEventListener('portfolio:languagechange', () => { splitName(); playIntro(); });
  reduced.addEventListener('change', () => {
    if (reduced.matches) { introVersion++; introReady = true; running.forEach(animation => animation.cancel()); hero.classList.remove('motion-wave-ready'); }
    else { introReady = true; hero.classList.add('motion-wave-ready'); hero.dispatchEvent(new CustomEvent('editorial:introcomplete')); }
  });
  document.addEventListener('visibilitychange', () => {
    hero.classList.toggle('motion-paused', document.hidden);
    if (document.hidden) { introVersion++; running.forEach(animation => animation.cancel()); }
    else { introReady = true; if (!reduced.matches) hero.classList.add('motion-wave-ready'); hero.dispatchEvent(new CustomEvent('editorial:introcomplete')); }
  });
})();
/* Track actual portfolio sections, excluding the decorative center wordmark. */
(() => {
  const links = [...document.querySelectorAll('.main-nav a:not(.editorial-logo), .editorial-contact')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  const header = document.querySelector('[data-header]');
  let frame = 0;
  function update() {
    frame = 0;
    const line = header.getBoundingClientRect().bottom + 40;
    let active = sections[0];
    sections.forEach(section => { if (section && section.getBoundingClientRect().top <= line) active = section; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.at(-1);
    links.forEach((link, index) => {
      if (sections[index] === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
})();
