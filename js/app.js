/* Router + chapter rail. Hash routes:
   #/                     home
   #/learn                study path
   #/chapter/13           chapter overview
   #/topic/13.2           topic page
   #/practice[/13[/MCQ]]  book exercises
   #/quiz                 quiz
   #/mock[/seed]          mock paper
   #/formulas  #/exam  #/progress */
(function () {
  const PS = window.PS, h = PS.h;
  PS.pages = PS.pages || {};

  /* topic check questions become site MCQs in the quiz bank (guarded like everything else) */
  PS.registerChecks();

  const main = PS.$('#main');
  const rail = PS.$('.rail');
  const scrim = PS.$('.rail-scrim');
  const toggle = PS.$('.rail-toggle');

  PS.topicStatus = (id) => PS.store.get().topics[id];
  PS.chapterProgress = (n) => {
    const ts = PS.allowedTopics(n);
    const done = ts.filter((t) => PS.topicStatus(t.id)).length;
    return { done, total: ts.length, pct: ts.length ? done / ts.length : 0 };
  };
  PS.ring = (pct) => {
    const C = 2 * Math.PI * 8;
    return `<svg class="ring" viewBox="0 0 22 22" aria-hidden="true"><circle class="bgc" cx="11" cy="11" r="8"/><circle class="fgc" cx="11" cy="11" r="8" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}"/></svg>`;
  };

  function renderRail(route) {
    const openCh = route.ch || (route.topic && PS.topics[route.topic] && PS.topics[route.topic].ch);
    rail.innerHTML = '';
    rail.append(h('nav.rail-nav', { 'aria-label': 'Sections' },
      [['#/learn', 'Learn'], ['#/practice', 'Exercises'], ['#/quiz', 'Quiz'], ['#/mock', 'Mock paper'], ['#/formulas', 'Formulas'], ['#/exam', 'Exam guide'], ['#/progress', 'Progress']].map(([href, t]) => h('a', { href }, t))));
    rail.append(h('div.rail-head', 'Chapters 13 to 21'));
    PS.chapters.forEach((c) => {
      const p = PS.chapterProgress(c.n);
      const wrap = h('div.rail-ch' + (openCh == c.n ? '.open' : ''));
      const btn = h('button', { type: 'button', 'aria-expanded': String(openCh == c.n), html: `<span class="rail-num">${c.n}</span><span>${c.title}</span>${PS.ring(p.pct)}` });
      btn.onclick = () => { wrap.classList.toggle('open'); btn.setAttribute('aria-expanded', wrap.classList.contains('open')); };
      const list = h('div.rail-topics');
      list.append(h('a', { href: `#/chapter/${c.n}`, class: route.name === 'chapter' && route.ch == c.n ? 'on' : '' }, h('span.tn', '•'), 'Overview'));
      c.topics.forEach((id) => {
        const t = PS.topics[id];
        const st = PS.topicStatus(id);
        const cls = [t.excluded ? 'excl' : '', st === 'done' ? 'done' : '', st === 'skipped' ? 'skipped' : '', route.topic === id ? 'on' : ''].join(' ');
        list.append(h('a', { href: `#/topic/${id}`, class: cls, title: t.excluded ? 'Removed from the exam by the board' : '' }, h('span.tn', id), t.title));
      });
      list.append(h('a.rail-sub', { href: `#/practice/${c.n}` }, 'Book exercises'));
      wrap.append(btn, list);
      rail.append(wrap);
    });
  }

  function parse() {
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean).map(decodeURIComponent);
    const [name = 'home', a, b] = parts;
    const r = { name, a, b };
    if (name === 'chapter') r.ch = +a;
    if (name === 'topic') r.topic = a;
    if (name === 'practice' && a) r.ch = +a;
    return r;
  }

  function closeRail() { rail.classList.remove('open'); scrim.hidden = true; toggle.setAttribute('aria-expanded', 'false'); }
  function openRail(o) { rail.classList.toggle('open', o); scrim.hidden = !o; toggle.setAttribute('aria-expanded', String(o)); if (o) rail.scrollTop = 0; }
  toggle.onclick = () => openRail(!rail.classList.contains('open'));
  scrim.onclick = closeRail;
  PS.$('.more-btn').onclick = () => openRail(!rail.classList.contains('open'));

  /* ---------- phone mode ----------
     auto: phone layout up to 900px wide; always phone below 600px (the desktop layout cannot fit);
     'on' / 'off' are set with the phone button in the top bar. */
  const root = document.documentElement;
  const narrowMQ = window.matchMedia('(max-width: 900px)'), tinyMQ = window.matchMedia('(max-width: 599px)');
  const modeBtn = PS.$('.mode-btn');
  PS.isPhone = () => { const pref = PS.store.get().layout || 'auto'; return tinyMQ.matches || pref === 'on' || (pref === 'auto' && narrowMQ.matches); };
  // left edge of the centred phone column, measured without the scrollbar so fixed bars line up with it
  const placeColumn = () => { if (root.classList.contains('phone')) root.style.setProperty('--col-left', `${Math.max(0, (root.clientWidth - 480) / 2)}px`); else root.style.removeProperty('--col-left'); };
  window.addEventListener('resize', placeColumn);
  function applyLayout(rerender) {
    const on = PS.isPhone(), was = root.classList.contains('phone');
    root.classList.toggle('phone', on);
    placeColumn();
    modeBtn.setAttribute('aria-pressed', String(on));
    modeBtn.title = on ? 'Phone mode is on (tap to switch it off)' : 'Switch to phone mode';
    if (rerender && was !== on) { closeRail(); route({ keepScroll: true }); }
  }
  modeBtn.onclick = () => {
    if (tinyMQ.matches) { PS.toast('Phone mode stays on for small screens.'); return; }
    const on = root.classList.contains('phone');
    PS.store.get().layout = on ? 'off' : 'on';
    PS.store.save();
    applyLayout(true);
    PS.toast(on ? 'Phone mode off' : 'Phone mode on. Switch back any time with the phone button.');
  };
  [narrowMQ, tinyMQ].forEach((mq) => (mq.addEventListener ? mq.addEventListener('change', () => applyLayout(true)) : mq.addListener(() => applyLayout(true))));

  PS.refreshRail = () => renderRail(parse());

  function route(opts) {
    const r = parse();
    if (opts && opts.keepScroll) r.keepScroll = true;
    const y = window.scrollY;
    PS.unmountSims();
    if (PS.pages._cleanup) { PS.pages._cleanup(); PS.pages._cleanup = null; }
    closeRail();
    renderRail(r);
    const section = ['chapter', 'topic', 'learn'].includes(r.name) ? 'learn' : r.name;
    PS.$$('.topnav a').forEach((a) => a.classList.toggle('on', a.dataset.nav === section));
    PS.$$('.bottom-nav [data-tab]').forEach((a) => { const on = a.dataset.tab === section || (a.dataset.tab === 'more' && ['formulas', 'exam', 'progress'].includes(section)); a.classList.toggle('on', on); if (a.tagName === 'A') { if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); } });
    main.innerHTML = '';
    const page = h('div.page');
    main.append(page);
    const fn = {
      home: PS.pages.home, learn: PS.pages.learn, chapter: PS.pages.chapter, topic: PS.pages.topic, practice: PS.pages.practice,
      quiz: PS.pages.quiz, mock: PS.pages.mock, formulas: PS.pages.formulas, exam: PS.pages.exam, progress: PS.pages.progress,
    }[r.name] || PS.pages.home;
    try { fn(page, r); } catch (e) { console.error(e); page.append(h('p', 'This page failed to load. Go back to the '), h('a', { href: '#/' }, 'home page')); }
    PS.math(page);
    PS.mountSims(page);
    window.scrollTo(0, r.keepScroll ? y : 0);
    main.focus({ preventScroll: true });
    const t = { home: 'Physics 12 Lab', learn: 'Study path', chapter: `Chapter ${r.ch}`, topic: r.topic && PS.topics[r.topic] ? `${r.topic} ${PS.topics[r.topic].title}` : 'Topic', practice: 'Book exercises', quiz: 'Quiz', mock: 'Mock paper', formulas: 'Formula sheet', exam: 'Exam guide', progress: 'Progress' }[r.name];
    document.title = t && r.name !== 'home' ? `${t} · Physics 12 Lab` : 'Physics 12 Lab';
    if (!(opts && opts.keepScroll)) countView();
  }
  /* ---------- visitor counts (GoatCounter) ----------
     The site uses # links, which GoatCounter does not see on its own, so each page is counted here.
     Paths look like /physics-12-lab/topic/14.3; every mock paper is grouped under /mock/paper.
     GoatCounter skips localhost by itself, so testing on your own computer is not counted. */
  let lastCounted = null;
  const pending = [];
  function countView() {
    const route = (location.hash.replace(/^#\/?/, '') || 'home').replace(/^mock\/\d+.*$/, 'mock/paper').replace(/^practice\/(\d+)\/.*$/, 'practice/$1');
    const path = location.pathname.replace(/\/?$/, '/') + route;
    if (location.hash === lastCounted) return; // re-drawing the same page is not a new visit
    lastCounted = location.hash;
    const view = { path, title: document.title };
    const gc = window.goatcounter;
    if (gc && typeof gc.count === 'function') { try { gc.count(view); } catch (e) { /* counting must never break the page */ } }
    else pending.push(view);
  }
  const gcScript = document.getElementById('goatcounter');
  if (gcScript) gcScript.addEventListener('load', () => { const gc = window.goatcounter; if (gc && gc.count) pending.splice(0).forEach((v) => { try { gc.count(v); } catch (e) { /* ignore */ } }); });

  PS.rerender = () => route();
  window.addEventListener('hashchange', () => route());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeRail(); });

  if (PS.guard.blocked.length) console.warn(`[exclusion guard] ${PS.guard.blocked.length} item(s) were blocked during load`, PS.guard.blocked);
  applyLayout(false);
  route();
})();
