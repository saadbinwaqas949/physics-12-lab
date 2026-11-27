/* Home: a live two-source wave you can steer with the pointer, then the study path. */
(function () {
  const PS = window.PS, h = PS.h;
  PS.pages = PS.pages || {};

  function nextTopic() {
    const st = PS.store.get();
    const order = PS.topicOrder();
    if (st.last && PS.topics[st.last] && !st.topics[st.last]) return st.last;
    return order.find((id) => !st.topics[id]) || null;
  }
  PS.nextTopic = nextTopic;

  PS.pages.home = function (page) {
    const nx = nextTopic();
    const started = Object.keys(PS.store.get().topics).length > 0;
    const canvas = h('canvas', { 'aria-hidden': 'true' });
    const hero = h('section.hero', canvas,
      h('div.hero-inner',
        h('h1', 'Physics 12, taught from the ground up.'),
        h('p.lead', 'Every topic of chapters 13 to 21 explained slowly, with a simulation you can play with, the book exercises worked out, and mock papers on the Lahore Board pattern.'),
        h('div.row',
          nx ? h('a.btn.primary', { href: `#/topic/${nx}` }, started ? `Continue with ${nx} ${PS.topics[nx].title}` : 'Start with 13.1 Brownian motion') : h('a.btn.primary', { href: '#/mock' }, 'Take a mock paper'),
          h('a.btn', { href: '#/exam' }, 'How the paper works')),
        h('p.hint', (window.matchMedia && matchMedia('(pointer: coarse)').matches ? 'Touch the waves to move them.' : 'Move your pointer over the waves.') + ' Two sources, one pattern: that is interference, Chapter 15.')));
    page.append(hero);

    const tiles = h('div.home-grid',
      tile('#/learn', 'Learn topic by topic', 'Explanations, derivations, worked examples and a simulation for every topic. Skip what you already know.'),
      tile('#/practice', 'Book exercises', 'MCQs, short questions, CRQs, long questions and numericals from the textbook, with answers. Removed questions are left out.'),
      tile('#/quiz', 'Quick quiz', 'Pick chapters, answer MCQs, see what you got wrong and which topic to revisit.'),
      tile('#/mock', 'Mock paper', 'A fresh 85-mark paper on the board pattern each time, with a timer and a marking guide.'));
    page.append(h('div.wide', h('h2', 'What you can do here'), tiles));

    const path = h('ol.path');
    PS.chapters.forEach((c) => {
      const p = PS.chapterProgress(c.n);
      path.append(h('li', h('a', { href: `#/chapter/${c.n}` },
        h('span.pnum', String(c.n)),
        h('span', h('span.ptitle', c.title), h('br'), h('span.pmeta', `${c.short}. In the paper: ${c.paper}.`)),
        h('span.bar', { title: `${p.done} of ${p.total} topics` }, h('span', { style: { width: `${p.pct * 100}%` } })))));
    });
    page.append(h('div.wide', h('h2', 'Your study path'), h('p.mut', 'Go in order. Each chapter builds on the one before, and the paper follows the same order.'), path));

    startHero(canvas, hero);
  };

  function tile(href, t, d) { return h('a.tile', { href }, h('h3', t), h('p', d)); }

  /* Two coherent point sources; intensity drawn as a low-res field, upscaled. */
  function startHero(canvas, hero) {
    const g = canvas.getContext('2d');
    const off = document.createElement('canvas');
    const og = off.getContext('2d');
    let W, H, cols, rows, img, raf, t = 0, mx = 0.72, my = 0.45, tmx = mx, tmy = my, alive = true;
    const cell = 6;
    function size() {
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W; canvas.height = H;
      cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
      off.width = cols; off.height = rows; img = og.createImageData(cols, rows);
    }
    size();
    const ro = new ResizeObserver(size); ro.observe(hero);
    const steer = (e) => { const r = hero.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width; tmy = (e.clientY - r.top) / r.height; };
    hero.addEventListener('pointermove', steer);
    hero.addEventListener('pointerdown', steer);
    function draw() {
      mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
      const sep = 0.08 + 0.12 * my;
      const s1 = [mx * cols, (0.5 - sep) * rows + rows * 0.1], s2 = [mx * cols, (0.5 + sep) * rows + rows * 0.1];
      const k = 0.55, d = img.data;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const r1 = Math.hypot(x - s1[0], y - s1[1]), r2 = Math.hypot(x - s2[0], y - s2[1]);
        const v = (Math.sin(k * r1 - t) / Math.sqrt(1 + r1 * 0.15) + Math.sin(k * r2 - t) / Math.sqrt(1 + r2 * 0.15));
        const fade = Math.min(1, x / (cols * 0.55));
        const a = Math.max(0, v) * 0.5 * fade;
        const i = (y * cols + x) * 4;
        d[i] = 13 + 90 * a; d[i + 1] = 19 + 193 * a; d[i + 2] = 33 + 196 * a; d[i + 3] = 255;
      }
      og.putImageData(img, 0, 0);
      g.imageSmoothingEnabled = true;
      g.drawImage(off, 0, 0, W, H);
      const grd = g.createLinearGradient(0, 0, W * 0.75, 0);
      grd.addColorStop(0, 'rgba(13,19,33,.96)'); grd.addColorStop(0.55, 'rgba(13,19,33,.55)'); grd.addColorStop(1, 'rgba(13,19,33,0)');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      t += 0.06;
      if (alive && !PS.reducedMotion) raf = requestAnimationFrame(draw);
    }
    draw();
    PS.pages._cleanup = () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); };
  }
})();
