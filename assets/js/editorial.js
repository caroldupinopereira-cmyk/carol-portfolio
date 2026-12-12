/* Animation controls; milliseconds and CSS pixels unless noted. */
const CONFIG = Object.freeze({
  intro: {letterStagger: 22, letterDuration: 480, portraitDuration: 550, blockStagger: 80, easing: 'cubic-bezier(.2,.8,.2,1)'},
  cursor: {size: 9, hoverSize: 44, lerp: .22, lensRadius: 170},
  parallax: {name: 4, portrait: 4},
  carousel: {interval: 4200, outDuration: 270, inDuration: 420},
  typewriter: {speed: 38},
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
  root.style.setProperty('--cursor-size', `${CONFIG.cursor.size}px`);
  root.style.setProperty('--cursor-hover-scale', CONFIG.cursor.hoverSize / CONFIG.cursor.size);
  function animate(element, frames, options) {
    if (!element?.animate || new URLSearchParams(location.search).has('capture')) return Promise.resolve();
    const animation = element.animate(frames, options);
    running.add(animation);
    return animation.finished.catch(() => {}).finally(() => { running.delete(animation); animation.cancel(); });
  }
  const EDITORIAL = {
    id: {roles: 'DATA / KODE / RASA INGIN TAHU', statement: 'Dari rasa ingin tahu, menjadi karya.', notebooks: 'DARI BUKU CATATAN', bookNote: 'Catatan pribadi tentang proses belajar.', learning: 'Catatan Belajar', data: 'Membaca Data', code: 'Di Balik Kode', curiosity: 'Ruang Rasa Ingin Tahu', topics: 'Data / Kode / Eksperimen', pause: 'Jeda pergantian buku', resume: 'Lanjutkan pergantian buku', next: 'Buku berikutnya', letterTitle: 'SURAT UNTUK ESOK', dear: 'Untuk diriku di masa depan,', seal: 'SEGEL UNTUK ESOK', reopen: 'BUKA SURAT BERIKUTNYA', sealed: 'Surat sudah disegel untuk esok.', skip: 'Lewati pembuka'},
    en: {roles: 'DATA / CODE / CURIOSITY', statement: 'From curiosity to something worth sharing.', notebooks: 'FROM MY NOTEBOOKS', bookNote: 'Personal notes from a learning journey.', learning: 'Notes on Learning', data: 'Reading the Data', code: 'Behind the Code', curiosity: 'Room for Curiosity', topics: 'Data / Code / Experiments', pause: 'Pause notebook rotation', resume: 'Resume notebook rotation', next: 'Next notebook', letterTitle: 'A LETTER TO TOMORROW', dear: 'Dear future me,', seal: 'SEAL FOR TOMORROW', reopen: 'OPEN THE NEXT LETTER', sealed: 'Letter sealed for tomorrow.', skip: 'Skip introduction'},
    pt: {roles: 'DADOS / CÓDIGO / CURIOSIDADE', statement: 'Da curiosidade a algo para partilhar.', notebooks: 'DOS MEUS CADERNOS', bookNote: 'Notas pessoais de uma jornada de aprendizagem.', learning: 'Notas de Aprendizagem', data: 'Ler os Dados', code: 'Por Trás do Código', curiosity: 'Espaço para Curiosidade', topics: 'Dados / Código / Experiências', pause: 'Pausar rotação dos cadernos', resume: 'Retomar rotação dos cadernos', next: 'Próximo caderno', letterTitle: 'UMA CARTA PARA AMANHÃ', dear: 'Ao meu eu do futuro,', seal: 'SELAR PARA AMANHÃ', reopen: 'ABRIR A PRÓXIMA CARTA', sealed: 'Carta selada para amanhã.', skip: 'Saltar introdução'},
    tet: {roles: 'DADUS / KÓDIGU / KURIOZIDADE', statement: 'Husi kuriozidade, sai obra ida.', notebooks: 'HUSI HA’U NIA NOTA SIRA', bookNote: 'Nota pesoál kona-ba prosesu aprende.', learning: 'Nota Aprendizajen', data: 'Lee Dadus', code: 'Iha Kódigu Nia Kotuk', curiosity: 'Fatin ba Kuriozidade', topics: 'Dadus / Kódigu / Esperimentu', pause: 'Para troka nota', resume: 'Kontinua troka nota', next: 'Nota tuirmai', letterTitle: 'SURAT BA ABAN', dear: 'Ba ha’u iha futuru,', seal: 'SELA BA ABAN', reopen: 'LOKE SURAT TUIRMAI', sealed: 'Surat sela ona ba aban.', skip: 'Liuhusi introdusaun'}
  };
  function editorialWords() { return EDITORIAL[document.documentElement.lang] || EDITORIAL.id; }
  function translateEditorial() {
    const words = editorialWords();
    document.querySelectorAll('[data-editorial-text]').forEach(node => { node.textContent = words[node.dataset.editorialText]; });
    document.querySelectorAll('[data-editorial-label]').forEach(node => { node.setAttribute('aria-label', words[node.dataset.editorialLabel]); });
  }
  function playSplash() {
    let seen = false;
    try { seen = sessionStorage.getItem('portfolio:editorial-intro') === '1'; } catch {}
    if ((seen && !new URLSearchParams(location.search).has('intro')) || window.scrollY > 20) return Promise.resolve();
    try { sessionStorage.setItem('portfolio:editorial-intro', '1'); } catch {}
    return new Promise(resolve => {
      const overlay = document.createElement('div'); overlay.className = 'editorial-splash';
      const veil = document.createElement('div'); veil.className = 'intro-veil';
      const wordmark = document.createElement('div'); wordmark.className = 'intro-wordmark'; wordmark.setAttribute('aria-hidden', 'true');
      ['CAROL', 'DUPINO', 'PEREIRA'].forEach(text => { const line = document.createElement('span'); line.dataset.word = text; line.textContent = text; wordmark.append(line); });
      veil.append(wordmark); overlay.append(veil);
      const skip = document.createElement('button'); skip.type = 'button'; skip.className = 'intro-skip'; skip.textContent = editorialWords().skip; overlay.append(skip);
      document.body.append(overlay);
      let timeout;
      function dismiss() { clearTimeout(timeout); overlay.remove(); document.removeEventListener('keydown', onKey); reduced.removeEventListener('change', dismiss); resolve(); }
      function onKey(event) { if (['Escape', 'Tab'].includes(event.key)) dismiss(); }
      skip.addEventListener('click', dismiss); document.addEventListener('keydown', onKey); reduced.addEventListener('change', dismiss);
      timeout = setTimeout(dismiss, 1550);
    });
  }
  let introVersion = 0, introReady = false;
  const capture = new URLSearchParams(location.search).has('capture');
  function splitName() {
    name.setAttribute('aria-label', name.getAttribute('aria-label') || name.textContent.trim());
    [...name.children].forEach((line) => {
      const text = line.querySelector(".motion-letter") ? line.getAttribute("data-motion-text") : line.textContent;
      line.setAttribute("data-motion-text", text);
      line.classList.add('motion-line');
      line.setAttribute('aria-hidden', 'true');
      line.replaceChildren();
      [...text].forEach(character => {
        const letter = document.createElement('span');
        letter.className = 'motion-letter';
        const rise = document.createElement('span');
        rise.className = 'motion-rise';
        const fill = document.createElement('span');
        fill.className = 'motion-fill'; fill.textContent = character;
        const outline = document.createElement('span');
        outline.className = 'motion-ink-outline'; outline.textContent = character;
        outline.setAttribute('aria-hidden', 'true');
        rise.append(fill, outline);
        letter.append(rise); line.append(letter);
      });
    });
  }
  async function playIntro(withSplash = false) {
    const version = ++introVersion;
    introReady = false;
    running.forEach(animation => animation.cancel());
    if (withSplash && !reduced.matches && !capture && !location.hash) await playSplash();
    if (version !== introVersion) return;
    let delay = 0;
    const jobs = [];
    name.querySelectorAll('.motion-line').forEach(line => {
      const letters = [...line.querySelectorAll('.motion-rise')];
      letters.forEach((letter, index) => jobs.push(animate(letter, reduced.matches ? [{opacity: 0}, {opacity: 1}] : [{transform: 'translateY(110%)'}, {transform: 'translateY(0)'}], {duration: reduced.matches ? 200 : CONFIG.intro.letterDuration, delay: reduced.matches ? 0 : delay + index * CONFIG.intro.letterStagger, easing: CONFIG.intro.easing, fill: 'backwards'})));
      delay += 100;
    });
    const portraitDelay = reduced.matches || capture ? 0 : 140;
    jobs.push(animate(document.querySelector('.editorial-portrait img'), reduced.matches ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, transform: 'scale(.96)'}, {opacity: 1, transform: 'scale(1)'}], {duration: reduced.matches ? 200 : CONFIG.intro.portraitDuration, delay: portraitDelay, easing: CONFIG.intro.easing, fill: 'backwards'}));
    const blocks = [document.querySelector('.editorial-intro'), document.querySelector('.nav-wrap'), ...document.querySelectorAll('.editorial-reading, .editorial-letter')];
    blocks.forEach((block, index) => jobs.push(animate(block, reduced.matches ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0, translate: '0 18px'}, {opacity: 1, translate: '0 0'}], {duration: reduced.matches ? 200 : 600, delay: reduced.matches ? 0 : portraitDelay + CONFIG.intro.portraitDuration + index * CONFIG.intro.blockStagger, easing: CONFIG.intro.easing, fill: 'backwards'})));
    await Promise.all(jobs);
    if (version === introVersion) {
      introReady = true;
      hero.dispatchEvent(new CustomEvent('editorial:introcomplete'));
    }
  }

  function initCursorParallax() {
    const portrait = document.querySelector('.editorial-portrait');
    if (!portrait) return;
    const dot = document.createElement('span');
    dot.className = 'motion-cursor'; dot.setAttribute('aria-hidden', 'true'); document.body.append(dot);
    const ink = document.createElement('img'); ink.src = 'assets/images/carol-cursor-ink.png';
    ink.className = 'portrait-cursor-ink'; ink.alt = ''; ink.setAttribute('aria-hidden', 'true');
    ink.width = 900; ink.height = 1200; ink.decoding = 'async'; portrait.append(ink);
    const cursorWords = {id: ['BUKA', 'SEGEL'], en: ['OPEN', 'SEAL'], pt: ['ABRIR', 'SELAR'], tet: ['LOKE', 'SELA']};
    const glyphs = [...name.querySelectorAll('.motion-letter')];
    let frame = 0, inside = false, tx = 0, ty = 0, x = 0, y = 0, px = 0, py = 0;
    function paint() {
      frame = 0;
      x += (tx - x) * CONFIG.cursor.lerp; y += (ty - y) * CONFIG.cursor.lerp;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      name.style.transform = `translate3d(${-px * CONFIG.parallax.name}px, ${-py * CONFIG.parallax.name}px, 0)`;
      portrait.style.transform = `translate3d(${px * CONFIG.parallax.portrait}px, ${py * CONFIG.parallax.portrait}px, 0)`;
      const radius = Math.min(CONFIG.cursor.lensRadius, Math.max(95, window.innerWidth * .11));
      // Batch geometry reads before changing the masks, avoiding per-letter layout work.
      const measured = glyphs.map(element => ({element, rect: element.getBoundingClientRect()}));
      const portraitRect = portrait.getBoundingClientRect();
      measured.forEach(({element, rect}) => {
        const dx = Math.max(rect.left - x, 0, x - rect.right), dy = Math.max(rect.top - y, 0, y - rect.bottom);
        element.classList.toggle('is-near', inside && Math.hypot(dx, dy) < radius);
        element.style.setProperty('--lens-x', `${x - rect.left}px`);
        element.style.setProperty('--lens-y', `${y - rect.top}px`);
        element.style.setProperty('--lens-radius', `${radius}px`);
      });
      portrait.style.setProperty('--lens-x', `${x - portraitRect.left}px`);
      portrait.style.setProperty('--lens-y', `${y - portraitRect.top}px`);
      portrait.style.setProperty('--lens-radius', `${radius}px`);
      portrait.classList.toggle('is-lens-active', inside);
      if (Math.abs(tx - x) > .15 || Math.abs(ty - y) > .15) frame = requestAnimationFrame(paint);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
    function reset() {
      inside = false; px = py = 0;
      if (frame) cancelAnimationFrame(frame); frame = 0;
      hero.classList.remove('motion-cursor-active'); dot.classList.remove('is-visible', 'is-hovering', 'has-label');
      glyphs.forEach(element => element.classList.remove('is-near'));
      portrait.classList.remove('is-lens-active'); name.style.transform = ''; portrait.style.transform = '';
    }
    function enter(event) {
      if (reduced.matches || !fine.matches || event.pointerType === 'touch') return;
      inside = true; tx = x = event.clientX; ty = y = event.clientY;
      hero.classList.add('motion-cursor-active'); dot.classList.add('is-visible'); schedule();
    }
    hero.addEventListener('pointerenter', enter);
    hero.addEventListener('pointermove', event => {
      if (reduced.matches || !fine.matches || event.pointerType === 'touch') return;
      // Scrolling resets the effect; moving within the hero should activate it again.
      if (!inside) enter(event);
      tx = event.clientX; ty = event.clientY;
      const rect = hero.getBoundingClientRect();
      px = clamp((tx - rect.left) / rect.width * 2 - 1, -1, 1); py = clamp((ty - rect.top) / rect.height * 2 - 1, -1, 1);
      const book = event.target.closest('.editorial-book'), action = event.target.closest('.letter-send');
      dot.classList.toggle('is-hovering', !!event.target.closest('a, button'));
      const labels = cursorWords[document.documentElement.lang] || cursorWords.id;
      dot.classList.toggle('has-label', !!(book || action));
      dot.dataset.label = action && document.querySelector('.editorial-letter').dataset.letterState !== 'sealed' ? labels[1] : labels[0];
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
    const image = card.querySelector('img'), title = card.querySelector('.book-title');
    const meta = document.querySelector('.editorial-book-meta');
    const next = document.querySelector('.book-next'), pause = document.querySelector('.book-pause');
    const items = [
      {key: 'learning', src: 'learning-notebook.svg', href: '#learning'},
      {key: 'data', src: 'data-notebook.svg', href: '#projects'},
      {key: 'code', src: 'code-notebook.svg', href: '#projects'},
      {key: 'curiosity', src: 'curiosity-notebook.svg', href: '#about'}
    ];
    let index = 0, timer = 0, busy = false, inView = false, hovered = false, focused = false, manualPause = false;
    const paused = () => !introReady || reduced.matches || capture || document.hidden || !inView || hovered || focused || manualPause;
    function render() {
      const item = items[index], w = editorialWords();
      image.src = 'assets/images/' + item.src; image.alt = w[item.key];
      title.textContent = w[item.key]; card.href = item.href; card.setAttribute('aria-label', w[item.key]);
      meta.replaceChildren(document.createTextNode(`${String(index + 1).padStart(2, '0')} / 04 `));
      const topics = document.createElement('span'); topics.textContent = w.topics; meta.append(topics);
      pause.setAttribute('aria-pressed', String(manualPause)); pause.setAttribute('aria-label', w[manualPause ? 'resume' : 'pause']);
      pause.textContent = manualPause ? '▷' : 'Ⅱ';
    }
    function schedule() {
      clearTimeout(timer); card.classList.toggle('motion-carousel-paused', paused());
      if (!paused() && !busy) timer = setTimeout(() => swap(false), CONFIG.carousel.interval);
    }
    async function swap(manual) {
      if (busy || (!manual && paused())) return;
      clearTimeout(timer); busy = true;
      if (!reduced.matches) await animate(image, [{opacity: 1, transform: 'translateX(0) rotateY(0)'}, {opacity: 0, transform: 'translateX(-90%) rotateY(-20deg)'}], {duration: CONFIG.carousel.outDuration, easing: CONFIG.intro.easing});
      index = (index + 1) % items.length; render();
      if (!reduced.matches) await animate(image, [{opacity: 0, transform: 'translateX(90%) rotateY(20deg)'}, {opacity: 1, transform: 'translateX(0) rotateY(0)'}], {duration: CONFIG.carousel.inDuration, easing: CONFIG.intro.easing});
      busy = false; schedule();
    }
    next.addEventListener('click', () => swap(true));
    pause.addEventListener('click', () => { manualPause = !manualPause; render(); schedule(); });
    const region = document.querySelector('.editorial-reading');
    region.addEventListener('pointerenter', () => { hovered = true; schedule(); });
    region.addEventListener('pointerleave', () => { hovered = false; schedule(); });
    region.addEventListener('focusin', () => { focused = true; schedule(); });
    region.addEventListener('focusout', event => { focused = region.contains(event.relatedTarget); schedule(); });
    new IntersectionObserver(entries => { inView = entries[0].isIntersecting; schedule(); }, {threshold: .1}).observe(card);
    reduced.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
    hero.addEventListener('editorial:introcomplete', schedule);
    document.addEventListener('portfolio:languagechange', () => { render(); schedule(); });
    render();
  }

  function initTypewriter() {
    const card = document.querySelector('.editorial-letter');
    const paragraph = card?.querySelector('.letter-message');
    if (!paragraph) return;
    const badge = card.querySelector('.letter-badge'), button = card.querySelector('.letter-send');
    const paper = card.querySelector('.letter-paper'), status = card.querySelector('.letter-status');
    const output = document.createElement('span'); output.className = 'type-output'; output.setAttribute('aria-hidden', 'true');
    const reserve = document.createElement('span'); reserve.className = 'type-reserve'; reserve.setAttribute('aria-hidden', 'true');
    const accessible = document.createElement('span'); accessible.className = 'motion-sr-only';
    paragraph.classList.add('typewriter-text'); paragraph.replaceChildren(reserve, output, accessible);
    let timer = 0, index = 0, position = 0, visible = false, state = 'writing', foldVersion = 0;
    const extra = {id: 'Selesaikan satu hal kecil dengan sungguh-sungguh. Sisanya, pelajari lagi besok.', en: 'Finish one small thing with care. Learn a little more tomorrow.', pt: 'Termina uma pequena coisa com cuidado. Amanhã, aprende um pouco mais.', tet: 'Remata buat ki’ik ida ho kuidadu. Aban, aprende tan.'};
    const texts = () => [...(CONFIG.letters[document.documentElement.lang] || CONFIG.letters.en), extra[document.documentElement.lang] || extra.en];
    function stop() { clearTimeout(timer); }
    function schedule() {
      stop();
      if (state === 'writing' && introReady && visible && !document.hidden && !reduced.matches && !capture && position < texts()[index].length) timer = setTimeout(tick, CONFIG.typewriter.speed);
    }
    function tick() {
      output.textContent = Array.from(texts()[index]).slice(0, ++position).join('');
      schedule();
    }
    function render() {
      const w = editorialWords(), text = texts()[index];
      reserve.textContent = text; accessible.textContent = text;
      output.textContent = reduced.matches || capture || state !== 'writing' ? text : Array.from(text).slice(0, position).join('');
      badge.textContent = `${String(index + 1).padStart(2, '0')} / ${String(texts().length).padStart(2, '0')}`;
      button.firstElementChild.textContent = w[state === 'sealed' ? 'reopen' : 'seal'];
      button.setAttribute('aria-expanded', String(state === 'writing'));
      card.classList.toggle('typewriter-active', state === 'writing' && visible && !reduced.matches && position < text.length);
    }
    button.addEventListener('click', async () => {
      if (state === 'sealing') return;
      stop(); status.textContent = '';
      if (state === 'sealed') {
        foldVersion++; state = 'writing'; card.dataset.letterState = 'writing'; paper.inert = false;
        index = (index + 1) % texts().length; position = 0; render(); schedule(); return;
      }
      const version = ++foldVersion;
      state = 'sealing'; card.dataset.letterState = state; button.disabled = true;
      output.textContent = texts()[index]; paper.inert = true; render();
      if (!reduced.matches && !capture) await new Promise(resolve => setTimeout(resolve, 1450));
      if (version !== foldVersion) return;
      state = 'sealed'; card.dataset.letterState = state; button.disabled = false; render(); status.textContent = editorialWords().sealed;
    });
    function restart() {
      foldVersion++; stop(); state = 'writing'; card.dataset.letterState = state; button.disabled = false; paper.inert = false;
      index = position = 0; status.textContent = ''; render(); schedule();
    }
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; render(); schedule(); }, {threshold: .1}).observe(card);
    hero.addEventListener('editorial:introcomplete', schedule);
    document.addEventListener('visibilitychange', schedule);
    document.addEventListener('portfolio:languagechange', restart);
    reduced.addEventListener('change', () => { if (state === 'sealing') { foldVersion++; state = 'sealed'; card.dataset.letterState = state; button.disabled = false; } render(); schedule(); });
    restart();
  }

  function initScrollReveal() {
    const elements = [...document.querySelectorAll('main > .portfolio-sections > section, main > section:not(.hero), main > .portfolio-sections > .contact')];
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

  translateEditorial(); splitName(); playIntro(true); initCursorParallax(); initCarousel(); initTypewriter(); initScrollReveal();
  document.addEventListener('portfolio:languagechange', translateEditorial);
  reduced.addEventListener('change', () => {
    if (reduced.matches) { introVersion++; introReady = true; running.forEach(animation => animation.cancel()); }
    else { introReady = true; hero.dispatchEvent(new CustomEvent('editorial:introcomplete')); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { introVersion++; running.forEach(animation => animation.cancel()); }
    else { introReady = true; hero.dispatchEvent(new CustomEvent('editorial:introcomplete')); }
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
