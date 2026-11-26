/* MCQ quiz: choose chapters, count and mode. Pool = guard-approved MCQs only. */
(function () {
  const PS = window.PS, h = PS.h;
  PS.pages = PS.pages || {};

  PS.pages.quiz = function (page) {
    const wrap = h('div.prose');
    page.append(wrap);
    setup(wrap);
  };

  function setup(wrap) {
    wrap.innerHTML = '';
    const preset = PS.quizPreset || null; PS.quizPreset = null;
    wrap.append(h('h1', 'Quiz'), h('p', 'MCQs from the book exercises plus extra questions on every allowed topic. Nothing from the removed syllabus is in the pool.'));
    const chBox = h('div.choice-grid');
    PS.chapters.forEach((c) => chBox.append(h('label', h('input', { type: 'checkbox', value: c.n, checked: preset ? preset.includes(c.n) : true }), h('span', `${c.n} ${c.title}`))));
    const countBox = radios('count', [['10', '10 questions'], ['20', '20 questions'], ['30', '30 questions'], ['0', 'Every question']], '10');
    const modeBox = radios('mode', [['learn', 'Learn mode: answer shown after each question'], ['exam', 'Exam mode: timed, answers at the end']], 'learn');
    const srcBox = radios('src', [['all', 'Book + extra questions'], ['book', 'Book MCQs only'], ['wrong', 'Questions I got wrong before']], 'all');
    const startBtn = h('button.btn.primary', { type: 'button' }, 'Start quiz');
    wrap.append(h('div.setup',
      h('div', h('h3', 'Chapters'), h('div.row', { style: { marginBottom: '8px' } },
        h('button.btn.small.ghost', { type: 'button', onclick: () => PS.$$('input', chBox).forEach((i) => (i.checked = true)) }, 'Select all'),
        h('button.btn.small.ghost', { type: 'button', onclick: () => PS.$$('input', chBox).forEach((i) => (i.checked = false)) }, 'Clear')), chBox),
      h('div', h('h3', 'Questions'), countBox),
      h('div', h('h3', 'Source'), srcBox),
      h('div', h('h3', 'Mode'), modeBox),
      h('div', startBtn)));
    startBtn.onclick = () => {
      const chs = PS.$$('input:checked', chBox).map((i) => +i.value);
      if (!chs.length) { PS.toast('Pick at least one chapter.'); return; }
      const n = +PS.$('input[name=count]:checked', wrap).value;
      const mode = PS.$('input[name=mode]:checked', wrap).value;
      const src = PS.$('input[name=src]:checked', wrap).value;
      let pool = PS.bank.mcq(chs, 'quiz');
      if (src === 'book') pool = pool.filter((q) => q.src === 'book');
      if (src === 'wrong') { const w = PS.store.get().wrong; pool = pool.filter((q) => w[q.id]); }
      if (!pool.length) { PS.toast(src === 'wrong' ? 'No wrong answers saved yet for these chapters.' : 'No questions match.'); return; }
      const qs = PS.shuffle(pool).slice(0, n || pool.length).map(shuffleOptions);
      run(wrap, qs, mode, chs);
    };
  }

  function radios(name, opts, val) {
    return h('div.choice-grid', opts.map(([v, t]) => h('label', h('input', { type: 'radio', name, value: v, checked: v === val }), h('span', t))));
  }
  function shuffleOptions(q) {
    const idx = PS.shuffle(q.options.map((_, i) => i));
    // keep "all of the above / none of these" style answers in place
    if (q.options.some((o) => /(all|none) of (the above|these)|both/i.test(o))) return Object.assign({}, q);
    return Object.assign({}, q, { options: idx.map((i) => q.options[i]), a: idx.indexOf(q.a) });
  }

  function run(wrap, qs, mode, chs) {
    let i = 0;
    const answers = [];
    const started = Date.now();
    const limit = qs.length * 60; // a minute per MCQ, close to the board's pace
    let timerEl, tick;
    if (mode === 'exam') {
      timerEl = h('span.timer');
      tick = setInterval(() => {
        const left = limit - Math.floor((Date.now() - started) / 1000);
        timerEl.textContent = `${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`;
        timerEl.classList.toggle('low', left < 60);
        if (left <= 0) finish();
      }, 500);
      PS.pages._cleanup = () => clearInterval(tick);
    }
    show();
    function show() {
      wrap.innerHTML = '';
      const q = qs[i];
      wrap.append(h('div.quiz-top', h('span.mut', `Question ${i + 1} of ${qs.length}`), timerEl || h('span.chip', `Chapter ${q.ch}`)));
      wrap.append(h('div.progress-line', h('span', { style: { width: `${(i / qs.length) * 100}%` } })));
      const letters = 'abcd';
      const card = h('div.qcard');
      const box = h('div.opts');
      const ans = h('div.answer', { hidden: true, html: `<span class="lbl">Answer: (${letters[q.a]})</span>${q.why ? `<div>${q.why}</div>` : ''}` });
      const nextBtn = h('button.btn.primary', { type: 'button', hidden: true }, i + 1 < qs.length ? 'Next question' : 'See results');
      nextBtn.onclick = () => { i++; i < qs.length ? show() : finish(); };
      q.options.forEach((o, j) => {
        const b = h('button.opt', { type: 'button', html: `<span class="ol">${letters[j]}</span><span>${o}</span>` });
        b.onclick = () => {
          answers[i] = j;
          if (mode === 'learn') {
            PS.$$('.opt', box).forEach((x, k) => { x.disabled = true; if (k === q.a) x.classList.add('right'); });
            if (j !== q.a) b.classList.add('wrong');
            ans.hidden = false; nextBtn.hidden = false; PS.math(ans); nextBtn.focus();
          } else { i++; i < qs.length ? show() : finish(); }
        };
        box.append(b);
      });
      card.append(h('div.qhead', h('span.qnum', `${q.ch}`), h('div.qtext', h('div', { html: q.q }), box)), ans);
      wrap.append(card, h('div.row', nextBtn, h('button.btn.ghost', { type: 'button', onclick: finish }, 'End quiz')));
      PS.math(wrap);
    }
    function finish() {
      if (tick) clearInterval(tick);
      const done = qs.slice(0, Math.max(answers.length, 0));
      let right = 0;
      const st = PS.store.get();
      const weak = {};
      qs.forEach((q, k) => {
        if (answers[k] == null) return;
        if (answers[k] === q.a) { right++; if (st.wrong[q.id]) st.wrong[q.id] = Math.max(0, st.wrong[q.id] - 1) || undefined; }
        else { st.wrong[q.id] = (st.wrong[q.id] || 0) + 1; [].concat(q.topic).forEach((t) => (weak[t] = (weak[t] || 0) + 1)); }
      });
      Object.keys(st.wrong).forEach((k) => st.wrong[k] == null && delete st.wrong[k]);
      const attempted = answers.filter((a) => a != null).length;
      st.quiz.push({ at: Date.now(), chs, n: qs.length, attempted, right, mode });
      PS.store.save();
      wrap.innerHTML = '';
      const pct = attempted ? Math.round((right / qs.length) * 100) : 0;
      wrap.append(h('h1', 'Quiz finished'),
        h('p.score-big', `${right}/${qs.length}`),
        h('p.mut', `${pct}% correct${attempted < qs.length ? `, ${qs.length - attempted} not attempted` : ''}. ${pct >= 80 ? 'Strong. Keep this up and move on.' : pct >= 50 ? 'Good start. Revisit the topics below, then try again.' : 'Go back over the topics below before the next attempt.'}`));
      const weakIds = Object.keys(weak).sort((a, b) => weak[b] - weak[a]);
      if (weakIds.length) {
        wrap.append(h('h2', 'Topics to revisit'), h('ul', weakIds.map((t) => h('li', h('a', { href: `#/topic/${t}` }, `${t} ${PS.topics[t] ? PS.topics[t].title : ''}`), h('span.mut', ` (${weak[t]} wrong)`)))));
      }
      wrap.append(h('h2', 'Review'));
      qs.forEach((q, k) => {
        const letters = 'abcd';
        const ok = answers[k] === q.a;
        wrap.append(h('div.qcard', h('div.qhead', h('span.qnum', String(k + 1)), h('div.qtext',
          h('div', { html: q.q }),
          h('p', { html: `${answers[k] == null ? '<span class="chip">Not answered</span>' : ok ? '<span class="chip leaf">Correct</span>' : `<span class="chip rose">You chose (${letters[answers[k]]})</span>`} Correct answer: (${letters[q.a]}) ${q.options[q.a]}` }),
          q.why ? h('div.mut', { html: q.why }) : null))));
      });
      wrap.append(h('div.row', h('button.btn.primary', { type: 'button', onclick: () => setup(wrap) }, 'New quiz'), h('a.btn', { href: '#/progress' }, 'See progress')));
      PS.math(wrap);
      window.scrollTo(0, 0);
    }
  }
})();
