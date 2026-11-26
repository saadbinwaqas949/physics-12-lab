/* Shared helpers. Everything lives on window.PS so the site works from file:// with plain <script> tags. */
(function () {
  const PS = (window.PS = window.PS || {});

  PS.$ = (sel, root = document) => root.querySelector(sel);
  PS.$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /** Tiny element builder: h('div.card#x', {onclick}, children...) */
  PS.h = function (tag, attrs, ...kids) {
    const m = tag.match(/^([a-z0-9]+)?((?:[.#][\w-]+)*)$/i);
    const el = document.createElement(m[1] || 'div');
    (m[2].match(/[.#][\w-]+/g) || []).forEach((t) => (t[0] === '.' ? el.classList.add(t.slice(1)) : (el.id = t.slice(1))));
    if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'html') el.innerHTML = PS.fixMath(v);
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    kids.flat(Infinity).forEach((c) => c != null && c !== false && el.append(c instanceof Node ? c : document.createTextNode(String(c))));
    return el;
  };

  /** Inside $..$ math, a raw "<" would be parsed as an HTML tag when the string is used as
   *  innerHTML. Swap them for \lt / \gt before the string ever reaches the DOM. */
  PS.fixMath = function (s) {
    if (typeof s !== 'string' || s.indexOf('$') < 0) return s;
    return s.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, (m) => m.replace(/</g, '\\lt ').replace(/>/g, '\\gt '));
  };

  /** Render KaTeX ($..$ and $$..$$) inside an element. Safe if KaTeX failed to load. */
  PS.math = function (el) {
    if (!el || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
      });
    } catch (e) { console.warn('KaTeX render failed', e); }
  };

  /** Number formatting: plain for "normal" magnitudes, LaTeX scientific otherwise. */
  PS.sci = function (x, sig = 3) {
    if (!isFinite(x)) return '\\infty';
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e-2 && a < 1e5) return PS.num(x, sig);
    const e = Math.floor(Math.log10(a));
    let m = x / Math.pow(10, e);
    m = +m.toPrecision(sig);
    if (Math.abs(m) >= 10) { m /= 10; return `${m}\\times10^{${e + 1}}`; }
    return `${m}\\times10^{${e}}`;
  };
  PS.num = function (x, sig = 3) {
    if (!isFinite(x)) return '∞';
    const a = Math.abs(x);
    if (a === 0) return '0';
    const d = Math.max(0, sig - 1 - Math.floor(Math.log10(a)));
    return (+x.toFixed(Math.min(d, 6))).toString();
  };
  PS.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  PS.lerp = (a, b, t) => a + (b - a) * t;

  /** Seeded RNG (mulberry32) so a mock paper can be re-created from its number. */
  PS.rng = function (seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  };
  PS.shuffle = function (arr, rand = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  /** Gaussian random (Box–Muller) */
  PS.gauss = function () { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  /* ---------- persistent progress (per browser) ---------- */
  const KEY = 'ps12.v1';
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  state.topics = state.topics || {};   // id -> 'done' | 'skipped'
  state.quiz = state.quiz || [];       // history
  state.mock = state.mock || [];
  state.seen = state.seen || {};       // question id -> times used in mocks (for the anti-repeat randomizer)
  state.wrong = state.wrong || {};     // question id -> wrong count
  state.last = state.last || null;
  PS.store = {
    get: () => state,
    save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: progress lives in memory only */ } },
    setTopic(id, v) { if (v) state.topics[id] = v; else delete state.topics[id]; this.save(); },
    reset() { state = { topics: {}, quiz: [], mock: [], seen: {}, wrong: {}, last: null }; this.save(); },
  };

  let toastTimer;
  PS.toast = function (msg) {
    const t = PS.$('.toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  };

  PS.reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* physical constants used across the site */
  PS.K = {
    h: 6.63e-34, c: 3e8, e: 1.6e-19, me: 9.11e-31, mp: 1.67e-27, mn: 1.675e-27, u: 1.66e-27,
    k: 1.38e-23, NA: 6.02e23, R: 8.314, g: 9.8, eps0: 8.85e-12, kC: 9e9, mu0: 4 * Math.PI * 1e-7,
    sigma: 5.67e-8, wien: 2.9e-3, G: 6.67e-11,
  };
})();
