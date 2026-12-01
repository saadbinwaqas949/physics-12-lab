/* Simulation engine.
   A sim is declared with PS.sim(id, {title, info, h, controls, init, tick, draw, eq, pointer}).
   Topic HTML embeds it with <div data-sim="id"></div>. The engine builds the card,
   sliders, live equation panel (KaTeX), handles DPR, resizing, pausing off-screen. */
(function () {
  const PS = window.PS;

  /* colour tokens for canvas drawing (mirror the CSS variables) */
  const C = (PS.C = {
    bg: '#0E1526', fg: '#E4E8F1', fg2: '#C3CADB', mut: '#8A94AD', line: '#26314D', line2: '#34405F',
    wave: '#67D4E5', signal: '#F0B45B', rose: '#EE7D8E', leaf: '#8FD694', violet: '#A99BF5',
    waveA: (a) => `rgba(103,212,229,${a})`, signalA: (a) => `rgba(240,180,91,${a})`, roseA: (a) => `rgba(238,125,142,${a})`,
    leafA: (a) => `rgba(143,214,148,${a})`, violetA: (a) => `rgba(169,155,245,${a})`, fgA: (a) => `rgba(228,232,241,${a})`,
  });

  /* ---------- drawing helpers ---------- */
  const D = (PS.D = {
    line(g, x1, y1, x2, y2, col = C.fg2, w = 1.5, dash) {
      g.save(); g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash);
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore();
    },
    arrow(g, x1, y1, x2, y2, col = C.signal, w = 2, head = 9) {
      const L = Math.hypot(x2 - x1, y2 - y1);
      if (L < 1) return;
      const a = Math.atan2(y2 - y1, x2 - x1), hh = Math.min(head, L * 0.6);
      g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - Math.cos(a) * hh * 0.6, y2 - Math.sin(a) * hh * 0.6); g.stroke();
      g.beginPath(); g.moveTo(x2, y2);
      g.lineTo(x2 - hh * Math.cos(a - 0.42), y2 - hh * Math.sin(a - 0.42));
      g.lineTo(x2 - hh * Math.cos(a + 0.42), y2 - hh * Math.sin(a + 0.42));
      g.closePath(); g.fill(); g.restore();
    },
    circle(g, x, y, r, fill, stroke, w = 1.5) {
      g.beginPath(); g.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); }
    },
    rect(g, x, y, w, h, fill, stroke, lw = 1.5, r = 0) {
      g.beginPath();
      if (r && g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h);
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
    },
    text(g, s, x, y, col = C.fg2, size = 13, align = 'left', base = 'middle', weight = '500') {
      s = String(s);
      const font = (sz) => `${weight} ${sz}px "IBM Plex Sans", system-ui, sans-serif`;
      g.save(); g.fillStyle = col; g.textBaseline = base;
      if (/[A-Za-zΑ-ω]_\{?[A-Za-z0-9]/.test(s) || s.includes('$')) {
        // "X_L", "V_{rms}" or "$X_L$": draw the part after _ as a real subscript
        const parts = [];
        const clean = s.replace(/\$/g, '');
        const re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g;
        let last = 0, m;
        while ((m = re.exec(clean))) { if (m.index > last) parts.push([clean.slice(last, m.index), false]); parts.push([m[1] || m[2], true]); last = re.lastIndex; }
        if (last < clean.length) parts.push([clean.slice(last), false]);
        const subSize = Math.round(size * 0.72);
        const widths = parts.map(([t, sub]) => { g.font = font(sub ? subSize : size); return g.measureText(t).width; });
        const total = widths.reduce((a, b) => a + b, 0);
        let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
        g.textAlign = 'left';
        parts.forEach(([t, sub], i) => { g.font = font(sub ? subSize : size); g.fillText(t, cx, sub ? y + size * 0.3 : y); cx += widths[i]; });
      } else {
        g.font = font(size); g.textAlign = align; g.fillText(s, x, y);
      }
      g.restore();
    },
    /** axes box with optional labels; returns mapping helpers */
    axes(g, box, xr, yr, opt = {}) {
      const { x, y, w, h } = box;
      const X = (v) => x + ((v - xr[0]) / (xr[1] - xr[0])) * w;
      const Y = (v) => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h;
      g.save();
      if (opt.grid !== false) {
        g.strokeStyle = 'rgba(138,148,173,.10)'; g.lineWidth = 1;
        for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x, y + (h * i) / 5); g.lineTo(x + w, y + (h * i) / 5); g.stroke(); g.beginPath(); g.moveTo(x + (w * i) / 5, y); g.lineTo(x + (w * i) / 5, y + h); g.stroke(); }
      }
      g.strokeStyle = C.line2; g.lineWidth = 1.2;
      const y0 = yr[0] <= 0 && yr[1] >= 0 ? Y(0) : y + h;
      const x0 = xr[0] <= 0 && xr[1] >= 0 ? X(0) : x;
      g.beginPath(); g.moveTo(x, y0); g.lineTo(x + w, y0); g.stroke();
      g.beginPath(); g.moveTo(x0, y); g.lineTo(x0, y + h); g.stroke();
      g.restore();
      if (opt.xl) D.text(g, opt.xl, x + w, y0 + 14, C.mut, 11.5, 'right');
      if (opt.yl) D.text(g, opt.yl, x0 + 6, y + 8, C.mut, 11.5, 'left');
      if (opt.title) D.text(g, opt.title, x, y - 10, C.fg2, 12, 'left', 'middle', '600');
      return { X, Y };
    },
    /** plot a function or point list inside axes mapping */
    plot(g, m, fnOrPts, xr, col = C.wave, w = 2, n = 240, dash) {
      g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; if (dash) g.setLineDash(dash);
      g.beginPath();
      if (typeof fnOrPts === 'function') {
        let started = false;
        for (let i = 0; i <= n; i++) {
          const xv = xr[0] + ((xr[1] - xr[0]) * i) / n, yv = fnOrPts(xv);
          if (!isFinite(yv)) { started = false; continue; }
          started ? g.lineTo(m.X(xv), m.Y(yv)) : g.moveTo(m.X(xv), m.Y(yv)); started = true;
        }
      } else fnOrPts.forEach((p, i) => (i ? g.lineTo(m.X(p[0]), m.Y(p[1])) : g.moveTo(m.X(p[0]), m.Y(p[1]))));
      g.stroke(); g.restore();
    },
    /** spring drawn as zig-zag between two points */
    spring(g, x1, y1, x2, y2, coils = 10, amp = 9, col = C.fg2, w = 2) {
      const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1);
      g.save(); g.translate(x1, y1); g.rotate(a); g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(0, 0); const lead = Math.min(12, L * 0.1); g.lineTo(lead, 0);
      const seg = (L - 2 * lead) / (coils * 2);
      for (let i = 0; i < coils * 2; i++) g.lineTo(lead + seg * (i + 0.5), i % 2 ? amp : -amp);
      g.lineTo(L - lead, 0); g.lineTo(L, 0); g.stroke(); g.restore();
    },
    /** wavelength (nm) -> CSS colour */
    wl(nm, a = 1) {
      let r = 0, gg = 0, b = 0;
      if (nm >= 380 && nm < 440) { r = -(nm - 440) / 60; b = 1; }
      else if (nm < 490) { gg = (nm - 440) / 50; b = 1; }
      else if (nm < 510) { gg = 1; b = -(nm - 510) / 20; }
      else if (nm < 580) { r = (nm - 510) / 70; gg = 1; }
      else if (nm < 645) { r = 1; gg = -(nm - 645) / 65; }
      else if (nm <= 780) { r = 1; }
      let f = 1;
      if (nm < 420) f = 0.35 + (0.65 * (nm - 380)) / 40; else if (nm > 700) f = 0.35 + (0.65 * (780 - nm)) / 80;
      if (nm < 380 || nm > 780) return `rgba(180,180,200,${a * 0.5})`;
      return `rgba(${Math.round(255 * r * f)},${Math.round(255 * gg * f)},${Math.round(255 * b * f)},${a})`;
    },
  });

  /* ---------- mount ---------- */
  const live = new Set();
  PS.unmountSims = () => { live.forEach((s) => s.destroy()); live.clear(); };

  PS.mountSims = function (root) {
    PS.$$('[data-sim]', root).forEach((el) => {
      const def = PS.sims[el.dataset.sim];
      if (!def) { el.replaceWith(PS.h('p.mut', `Simulation "${el.dataset.sim}" is missing.`)); return; }
      const inst = build(def, el);
      live.add(inst);
    });
  };

  function fmtVal(c, v) {
    if (c.fmt) return c.fmt(v);
    const s = c.step || 1;
    const dec = s >= 1 ? 0 : Math.min(4, Math.ceil(-Math.log10(s)));
    return `${(+v).toFixed(dec)}${c.unit ? ' ' + c.unit : ''}`;
  }

  function build(def, host) {
    const h = PS.h;
    const s = { t: 0, _dirty: true };
    (def.controls || []).forEach((c) => { if (c.k) s[c.k] = c.val; });

    const phone = document.documentElement.classList.contains('phone');
    const canvas = h('canvas', { role: 'img', 'aria-label': def.title });
    const stage = h('div.sim-stage' + (def.pointer ? '.draggable' : ''), canvas);
    // Draggable sims need every touch; the others let a vertical swipe scroll the page.
    stage.style.touchAction = def.pointer ? 'none' : 'pan-y';
    const side = h('div.sim-side');
    const eqBox = h('div.sim-eq', { 'aria-live': 'off' });
    const pauseBtn = h('button.btn.small.ghost', { type: 'button' }, 'Pause');
    const resetBtn = h('button.btn.small.ghost', { type: 'button' }, 'Reset');
    const top = h('div.sim-top', h('h4', def.title), h('span.chip.wave', def.pointer ? (phone ? 'Touch and drag' : 'Drag inside') : 'Interactive'));
    const info = def.info ? h('p.sim-info', { html: def.info }) : null;
    // Phone: picture + live equations in one pinned panel, sliders underneath.
    const card = phone
      ? h('section.sim-card.phone-sim', top, info, h('div.sim-view', stage, def.eq ? eqBox : null), h('div.sim-body', side))
      : h('section.sim-card', top, info, h('div.sim-body', stage, side), def.eq ? eqBox : null);
    host.replaceWith(card);

    const inputs = {};
    (def.controls || []).forEach((c) => {
      if (c.type === 'select') {
        const sel = h('select', { 'aria-label': c.label.replace(/\$/g, '') }, c.options.map((o) => h('option', { value: o[0] }, o[1])));
        sel.value = c.val;
        sel.onchange = () => { s[c.k] = isNaN(+sel.value) ? sel.value : +sel.value; changed(c); };
        side.append(h('div.ctl', h('label', { html: c.label }), sel));
        inputs[c.k] = sel;
      } else if (c.type === 'toggle') {
        const cb = h('input', { type: 'checkbox' }); cb.checked = !!c.val;
        cb.onchange = () => { s[c.k] = cb.checked; changed(c); };
        side.append(h('div.ctl.tog', h('label', cb, ' ', h('span', { html: c.label }))));
        inputs[c.k] = cb;
      } else if (c.type === 'button') {
        // gathered into button row below
      } else {
        const out = h('output', fmtVal(c, c.val));
        const r = h('input', { type: 'range', min: c.min, max: c.max, step: c.step || 1, value: c.val, 'aria-label': c.label.replace(/\$/g, '') });
        r.oninput = () => { s[c.k] = +r.value; out.textContent = fmtVal(c, +r.value); changed(c); };
        side.append(h('div.ctl', h('label', h('span', { html: c.label }), out), r));
        inputs[c.k] = { el: r, out, c };
      }
    });
    const btns = (def.controls || []).filter((c) => c.type === 'button');
    const row = h('div.sim-btns');
    btns.forEach((b) => row.append(h('button.btn.small', { type: 'button', onclick: () => { b.act(s, api); s._dirty = true; } }, b.label)));
    if (def.tick) row.append(pauseBtn);
    row.append(resetBtn);
    side.append(row);
    PS.math(top); if (info) PS.math(info); PS.math(side); // labels and notes may contain maths such as $X_L$

    /** let sims set a control programmatically (presets) */
    const api = {
      set(k, v) {
        s[k] = v; const i = inputs[k];
        if (i && i.el) { i.el.value = v; i.out.textContent = fmtVal(i.c, v); } else if (i && i.type === 'checkbox') i.checked = !!v; else if (i) i.value = v;
        s._dirty = true;
      },
    };
    s.api = api;

    function changed(c) { s._dirty = true; if (def.onChange) def.onChange(s, c && c.k); }

    let W = 0, H = 0, dpr = 1;
    const g = canvas.getContext('2d');
    function resize() {
      const w = stage.clientWidth || 600;
      const hh = def.h || 300;
      // On phones keep the pinned picture short enough to leave room for the sliders.
      const vh = window.innerHeight || 800;
      H = phone || w < 520
        ? Math.round(Math.max(def.hMin || 200, Math.min(hh, w * (def.mobileRatio || 0.82), vh * 0.42)))
        : hh;
      W = w; dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      canvas.style.height = H + 'px'; stage.style.height = H + 'px';
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.W = W; s.H = H; s._dirty = true;
      if (def.resize) def.resize(s, W, H);
    }
    function reset() {
      Object.keys(s).forEach((k) => { if (!['W', 'H', 'api'].includes(k)) delete s[k]; });
      (def.controls || []).forEach((c) => { if (c.k) api.set(c.k, c.val); });
      s.t = 0; s._dirty = true;
      if (def.init) def.init(s);
    }
    resetBtn.onclick = reset;
    let paused = false;
    pauseBtn.onclick = () => { paused = !paused; pauseBtn.textContent = paused ? 'Play' : 'Pause'; };

    /* pointer interaction (drag things inside the canvas) */
    if (def.pointer) {
      const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); def.pointer(s, Object.assign(pos(e), { type: 'down' })); s._dirty = true; });
      canvas.addEventListener('pointermove', (e) => { def.pointer(s, Object.assign(pos(e), { type: 'move', buttons: e.buttons })); s._dirty = true; });
      canvas.addEventListener('pointerup', (e) => { def.pointer(s, Object.assign(pos(e), { type: 'up' })); s._dirty = true; });
    }

    let lastEq = '', lastEqT = 0, raf = 0, visible = false, last = performance.now();
    function renderEq(now) {
      if (!def.eq || now - lastEqT < 140) return;
      lastEqT = now;
      const lines = def.eq(s) || [];
      const str = JSON.stringify(lines);
      if (str === lastEq) return;
      lastEq = str;
      eqBox.innerHTML = '';
      lines.forEach((l) => {
        const o = typeof l === 'string' ? { t: l } : l;
        const d = h('div.eqline' + (o.c ? '.' + o.c : ''), { html: o.t });
        eqBox.append(d);
      });
      PS.math(eqBox);
    }
    function frame(now) {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (def.tick && !paused) { def.tick(s, dt * (def.speed || 1)); s.t += dt; s._dirty = true; }
      if (s._dirty) { g.clearRect(0, 0, W, H); def.draw(g, s, W, H); s._dirty = false; }
      renderEq(now);
      raf = requestAnimationFrame(frame);
    }
    const io = new IntersectionObserver((ents) => {
      visible = ents[0].isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }, { rootMargin: '80px' });
    io.observe(card);
    const ro = new ResizeObserver(() => resize());
    ro.observe(stage);

    resize();
    if (def.init) def.init(s);
    // first paint even before visible, so equations are present for screen readers / print
    try { def.draw(g, s, W, H); } catch (e) { console.error('sim draw failed', def.id, e); }
    lastEqT = -1e9; renderEq(performance.now());

    return { destroy() { io.disconnect(); ro.disconnect(); if (raf) cancelAnimationFrame(raf); visible = false; } };
  }
})();
