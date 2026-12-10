/* Mock paper on the board pattern (85 marks):
   Part I   Q1  17 MCQs: 2 each from Ch 13–20, 1 from Ch 21                        17
   Part II  Q2  12 short (4 each Ch 13,14,15), attempt 8 × 2                        16
            Q3  12 short (4 each Ch 16,17,18), attempt 8 × 2                        16
            Q4   9 short (3 each Ch 19,20,21), attempt 6 × 2                        12
   Part III Q5–Q9 (a) long 5 + (b) numerical 3, attempt any 3                       24
            Q5 Ch13/14  Q6 Ch15/16  Q7 Ch17  Q8 Ch18/19  Q9 Ch20/21
   The randomizer draws ONLY from guard-approved banks and prefers questions
   you have not seen in earlier mock papers. */
(function () {
  const PS = window.PS, h = PS.h;
  PS.pages = PS.pages || {};

  const PATTERN = {
    mcq: [[13, 2], [14, 2], [15, 2], [16, 2], [17, 2], [18, 2], [19, 2], [20, 2], [21, 1]],
    short: [{ q: 2, from: [13, 14, 15], each: 4, attempt: 8 }, { q: 3, from: [16, 17, 18], each: 4, attempt: 8 }, { q: 4, from: [19, 20, 21], each: 3, attempt: 6 }],
    long: [{ q: 5, chs: [13, 14] }, { q: 6, chs: [15, 16] }, { q: 7, chs: [17] }, { q: 8, chs: [18, 19] }, { q: 9, chs: [20, 21] }],
  };
  PS.PATTERN = PATTERN;

  /** weighted pick without replacement; unseen questions are much more likely */
  function pick(pool, n, rand, seen, useSeen) {
    const out = [];
    let items = pool.slice();
    while (out.length < n && items.length) {
      const w = items.map((q) => (useSeen ? 1 / (1 + 3 * (seen[q.id] || 0)) : 1) * (q.src === 'book' ? 2 : 1));
      let r = rand() * w.reduce((a, b) => a + b, 0), k = 0;
      while (k < items.length - 1 && r > w[k]) { r -= w[k]; k++; }
      out.push(items[k]);
      items.splice(k, 1);
    }
    return out;
  }

  PS.makePaper = function (seed, useSeen) {
    const rand = PS.rng(seed);
    const seen = useSeen ? PS.store.get().seen : {};
    const paper = { seed, q1: [], short: [], long: [] };
    PATTERN.mcq.forEach(([ch, n]) => paper.q1.push(...pick(PS.bank.mcq([ch], 'mock paper'), n, rand, seen, useSeen).map((q) => q.id)));
    PATTERN.short.forEach((s) => paper.short.push({ q: s.q, ids: s.from.flatMap((ch) => pick(PS.bank.short(ch, 'mock paper'), s.each, rand, seen, useSeen).map((q) => q.id)) }));
    PATTERN.long.forEach((L) => {
      let aCh, bCh;
      if (L.chs.length === 1) aCh = bCh = L.chs[0];
      else { const r = rand(); [aCh, bCh] = r < 0.4 ? L.chs : r < 0.8 ? [L.chs[1], L.chs[0]] : (rand() < 0.5 ? [L.chs[0], L.chs[0]] : [L.chs[1], L.chs[1]]); }
      let a = pick(PS.bank.long(aCh, 'mock paper'), 1, rand, seen, useSeen)[0];
      if (!a) a = pick(PS.bank.long(L.chs.find((c) => c !== aCh) || aCh, 'mock paper'), 1, rand, seen, useSeen)[0];
      let b = pick(PS.bank.numerical(bCh, 'mock paper'), 1, rand, seen, useSeen)[0];
      if (!b) b = pick(PS.bank.numerical(L.chs.find((c) => c !== bCh) || bCh, 'mock paper'), 1, rand, seen, useSeen)[0];
      paper.long.push({ q: L.q, a: a && a.id, b: b && b.id });
    });
    return paper;
  };

  /** Anti-repeat randomizer: a paper is a pure function of its number (so shared links
   *  reproduce exactly). To keep papers fresh we try many numbers and keep the one whose
   *  questions you have seen least often in earlier papers on this device. */
  PS.freshSeed = function (tries = 60) {
    const seen = PS.store.get().seen;
    const used = new Set(PS.store.get().mock.map((m) => m.seed));
    let best = null, bestScore = Infinity;
    for (let i = 0; i < tries; i++) {
      const seed = Math.floor(Math.random() * 900000) + 100000;
      if (used.has(seed)) continue;
      const score = PS.paperIds(PS.makePaper(seed)).reduce((a, id) => a + (seen[id] || 0) * (seen[id] || 0), 0) + Math.random() * 0.5;
      if (score < bestScore) { bestScore = score; best = seed; }
    }
    return best || Math.floor(Math.random() * 900000) + 100000;
  };

  /** every id in a paper, for verification and the anti-repeat counter */
  PS.paperIds = (p) => [...p.q1, ...p.short.flatMap((s) => s.ids), ...p.long.flatMap((l) => [l.a, l.b])].filter(Boolean);

  PS.pages.mock = function (page, r) {
    if (r.a) return paperView(page, +r.a);
    const wrap = h('div.prose');
    const hist = PS.store.get().mock;
    wrap.append(h('h1', 'Mock paper'),
      h('p', 'Each paper is built fresh on the board pattern: 85 marks across three parts, with the same chapter spread as the real paper. Questions you have already met in earlier mock papers are pushed to the back, so new papers keep feeling new.'),
      h('div.table-wrap', { html: `<table><thead><tr><th>Part</th><th>What</th><th>Marks</th></tr></thead><tbody>
        <tr><td>I, Q.1</td><td>17 MCQs: 2 each from chapters 13 to 20, 1 from chapter 21</td><td>17</td></tr>
        <tr><td>II, Q.2</td><td>12 short questions (4 each from 13, 14, 15). Attempt 8</td><td>16</td></tr>
        <tr><td>II, Q.3</td><td>12 short questions (4 each from 16, 17, 18). Attempt 8</td><td>16</td></tr>
        <tr><td>II, Q.4</td><td>9 short questions (3 each from 19, 20, 21). Attempt 6</td><td>12</td></tr>
        <tr><td>III, Q.5 to Q.9</td><td>Five questions, each (a) long 5 marks + (b) numerical 3 marks. Attempt any 3</td><td>24</td></tr>
        <tr><td></td><td><b>Total</b></td><td><b>85</b></td></tr></tbody></table>` }),
      h('div.row', h('button.btn.primary', { type: 'button', onclick: () => { location.hash = `#/mock/${PS.freshSeed()}`; } }, 'Generate a new paper'),
        h('a.btn', { href: '#/exam' }, 'Read the exam guide')),
      h('p.mut', 'Every paper has a number. Share the link (it ends in that number) and a friend or teacher opening it gets the same questions, so you can sit the same paper together.'));
    if (hist.length) {
      wrap.append(h('h2', 'Papers you have taken'));
      wrap.append(h('div.table-wrap', { html: `<table><thead><tr><th>Paper</th><th>Date</th><th>Score</th></tr></thead><tbody>${hist.slice().reverse().map((m) =>
        `<tr><td><a href="#/mock/${m.seed}">No. ${m.seed}</a></td><td>${new Date(m.at).toLocaleDateString()}</td><td>${m.score != null ? `${m.score}/85` : 'not marked yet'}</td></tr>`).join('')}</tbody></table>` }));
    }
    page.append(wrap);
  };

  function paperView(page, seed) {
    const st = PS.store.get();
    let rec = st.mock.find((m) => m.seed === seed);
    let paper;
    if (rec && rec.paper) paper = rec.paper;
    else {
      paper = PS.makePaper(seed);
      rec = { seed, at: Date.now(), paper, score: null };
      st.mock.push(rec);
      PS.paperIds(paper).forEach((id) => (st.seen[id] = (st.seen[id] || 0) + 1));
      PS.store.save();
    }
    // final safety pass: any id the guard rejects is dropped before display
    const get = (id) => PS.bank.get(id);
    const letters = 'abcd';
    const rand = PS.rng(seed + 7);
    const marks = rec.marks || (rec.marks = { mcq: {}, short: {}, long: {} });

    const wrap = h('div');
    const tools = h('div.row.no-print', { style: { marginBottom: '16px' } },
      h('a.btn.ghost.small', { href: '#/mock' }, 'All papers'),
      h('button.btn.small', { type: 'button', onclick: () => window.print() }, 'Print paper'),
      h('button.btn.small', { type: 'button', onclick: () => { navigator.clipboard && navigator.clipboard.writeText(location.href.split('#')[0] + `#/mock/${seed}`).then(() => PS.toast('Link copied')); } }, 'Copy link'),
      h('span.timer', { id: 'mock-timer' }),
      h('button.btn.small.signal', { type: 'button', id: 'clock-btn' }, 'Start the clock'));
    wrap.append(tools);

    const paperEl = h('div.paper');
    paperEl.append(h('div.paper-head', h('h2', 'Physics, Intermediate Part II'), h('p.mut', `Mock paper No. ${seed}. Total marks 85. Chapters 13 to 21.`)));

    /* Part I */
    const mcqSec = h('div.mcq-paper');
    paperEl.append(h('div.paper-section', h('h3', 'Part I: Objective'), h('span.mut', 'Q.1  Choose the correct answer. 17 × 1 = 17')));
    const q1 = paper.q1.map(get).filter(Boolean);
    let submitted = rec.mcqDone;
    q1.forEach((q, i) => {
      const order = PS.shuffle(q.options.map((_, k) => k), rand);
      const fixed = q.options.some((o) => /(all|none) of (the above|these)|both/i.test(o));
      const ord = fixed ? q.options.map((_, k) => k) : order;
      const box = h('div.opts');
      ord.forEach((k, j) => {
        const b = h('button.opt', { type: 'button', html: `<span class="ol">${letters[j]}</span><span>${q.options[k]}</span>` });
        b.onclick = () => { if (submitted) return; marks.mcq[q.id] = k; PS.store.save(); PS.$$('.opt', box).forEach((x) => x.classList.remove('picked')); b.classList.add('picked'); };
        if (marks.mcq[q.id] === k) b.classList.add('picked');
        b.dataset.k = k;
        box.append(b);
      });
      mcqSec.append(h('div.pq', h('div.pq-row', h('span.pq-n', `(${i + 1})`), h('div', { html: q.q }), h('span.pq-src', srcLabel(q))), box));
    });
    paperEl.append(mcqSec);
    const mcqResult = h('p.mut');
    const submitMcq = h('button.btn.primary.no-print', { type: 'button' }, 'Submit Part I and mark it');
    submitMcq.onclick = () => { submitted = rec.mcqDone = true; PS.store.save(); markMcq(); };
    function markMcq() {
      let right = 0;
      q1.forEach((q, i) => {
        const pq = mcqSec.children[i];
        PS.$$('.opt', pq).forEach((b) => { b.disabled = true; const k = +b.dataset.k; if (k === q.a) b.classList.add('right'); else if (marks.mcq[q.id] === k) b.classList.add('wrong'); });
        if (marks.mcq[q.id] === q.a) right++;
      });
      rec.mcqScore = right; PS.store.save();
      mcqResult.innerHTML = `<b>Part I: ${right}/17.</b> Correct answers are highlighted in green.`;
      submitMcq.hidden = true;
      updateTotal();
    }
    paperEl.append(h('div.row', submitMcq, mcqResult));

    /* Part II */
    paperEl.append(h('div.paper-section', h('h3', 'Part II: Short answers'), h('span.mut', 'Write short answers. 2 marks each.')));
    paper.short.forEach((s) => {
      const conf = PATTERN.short.find((x) => x.q === s.q);
      paperEl.append(h('h4', `Q.${s.q}  Attempt any ${conf.attempt} parts.  (2 × ${conf.attempt} = ${2 * conf.attempt})`));
      s.ids.map(get).filter(Boolean).forEach((q, i) => paperEl.append(writtenQ(q, `(${toRoman(i + 1)})`, 2, 'short')));
    });

    /* Part III */
    paperEl.append(h('div.paper-section', h('h3', 'Part III: Detailed answers'), h('span.mut', 'Attempt any three questions. 8 marks each.')));
    paper.long.forEach((L) => {
      const a = get(L.a), b = get(L.b);
      paperEl.append(h('h4', `Q.${L.q}`));
      if (a) paperEl.append(writtenQ(a, '(a)', 5, 'long'));
      if (b) paperEl.append(writtenQ(b, '(b)', 3, 'long'));
    });

    const totalEl = h('div.callout.exam.no-print', { style: { marginTop: '30px' } });
    paperEl.append(totalEl);
    wrap.append(paperEl);
    page.append(wrap);
    if (submitted) markMcq(); else updateTotal();

    function writtenQ(q, label, max, kind) {
      const ans = h('div.answer', { hidden: true, html: `<span class="lbl">${q.type === 'NP' ? 'Solution' : 'Marking guide'}</span>${PS.answerHTML(q)}${q.final ? `<p><b>Answer:</b> ${q.final}</p>` : ''}` });
      const btn = h('button.btn.small.ghost.no-print', { type: 'button' }, 'Show marking guide');
      btn.onclick = () => { ans.hidden = !ans.hidden; btn.textContent = ans.hidden ? 'Show marking guide' : 'Hide marking guide'; };
      const sm = h('div.selfmark.no-print', 'My marks: ');
      const key = `${kind}:${q.id}:${label}`;
      for (let m = 0; m <= max; m++) {
        const b = h('button', { type: 'button', class: marks[kind][key] === m ? 'on' : '' }, String(m));
        b.onclick = () => { marks[kind][key] = marks[kind][key] === m ? undefined : m; if (marks[kind][key] === undefined) delete marks[kind][key]; PS.store.save(); PS.$$('button', sm).forEach((x) => x.classList.toggle('on', x === b && marks[kind][key] === m)); updateTotal(); };
        sm.append(b);
      }
      return h('div.pq', h('div.pq-row', h('span.pq-n', label), h('div', { html: q.q }), h('span.pq-src', srcLabel(q) + (max > 2 ? `  [${max}]` : ''))), h('div.row', btn), ans, sm);
    }

    function updateTotal() {
      // Part II: best `attempt` parts per question; Part III: best 3 questions of (a)+(b)
      let partII = 0;
      paper.short.forEach((s) => {
        const conf = PATTERN.short.find((x) => x.q === s.q);
        const got = Object.keys(marks.short).filter((k) => s.ids.includes(k.split(':')[1])).map((k) => marks.short[k]).sort((a, b) => b - a);
        partII += got.slice(0, conf.attempt).reduce((a, b) => a + b, 0);
      });
      const perQ = paper.long.map((L) => ['(a)', '(b)'].reduce((sum, lab, j) => sum + (marks.long[`long:${j ? L.b : L.a}:${lab}`] || 0), 0)).sort((a, b) => b - a);
      const partIII = perQ.slice(0, 3).reduce((a, b) => a + b, 0);
      const p1 = rec.mcqScore != null ? rec.mcqScore : null;
      const total = (p1 || 0) + partII + partIII;
      rec.score = p1 != null ? total : null; PS.store.save();
      totalEl.innerHTML = `<span class="ct">Your score</span><p>Part I: ${p1 != null ? p1 + '/17' : 'submit Part I to mark it'}. Part II: ${partII}/44. Part III: ${partIII}/24.</p><p><b>Total: ${total}/85</b> (${Math.round((total / 85) * 100)}%). Only your best attempted parts are counted, just as an examiner counts the parts you were told to attempt.</p>`;
    }

    /* clock: 20 min objective, then 2 h 40 min subjective */
    const clockBtn = PS.$('#clock-btn', wrap), timerEl = PS.$('#mock-timer', wrap);
    let iv;
    clockBtn.onclick = () => {
      const start = Date.now();
      clockBtn.hidden = true;
      iv = setInterval(() => {
        const s = Math.floor((Date.now() - start) / 1000);
        const obj = 20 * 60, subj = 160 * 60;
        const phase = s < obj ? 'Objective' : 'Subjective';
        const left = s < obj ? obj - s : obj + subj - s;
        if (left <= 0) { clearInterval(iv); timerEl.textContent = 'Time is up'; return; }
        const hh = Math.floor(left / 3600), mm = Math.floor((left % 3600) / 60), ss = left % 60;
        timerEl.textContent = `${phase}: ${hh ? hh + ':' : ''}${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
        timerEl.classList.toggle('low', left < 120);
      }, 500);
    };
    PS.pages._cleanup = () => clearInterval(iv);
  }

  function srcLabel(q) { return q.src === 'book' ? `${q.type} ${q.n}` : `Ch ${q.ch}`; }
  function toRoman(n) { return ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'][n - 1] || n; }
})();
