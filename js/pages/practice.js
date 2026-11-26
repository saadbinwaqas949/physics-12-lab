/* Book exercises, chapter by chapter, with answers. Only guard-approved questions are shown;
   the numbers the board removed are listed so students know they were left out on purpose. */
(function () {
  const PS = window.PS, h = PS.h;
  PS.pages = PS.pages || {};
  const TABS = [['MCQ', 'MCQs'], ['SAQ', 'Short answers'], ['CRQ', 'Constructed response'], ['CQ', 'Long questions'], ['NP', 'Numericals']];

  PS.pages.practice = function (page, r) {
    if (!r.ch) return chooser(page);
    const c = PS.chapter(r.ch);
    if (!c) { page.append(h('p', 'Chapter not found.')); return; }
    const tab = TABS.some((t) => t[0] === r.b) ? r.b : 'MCQ';
    const wrap = h('div.prose');
    wrap.append(h('div.crumbs', h('a', { href: '#/practice' }, 'Exercises'), ' / ', `Chapter ${c.n}`));
    wrap.append(h('h1', `${c.n}. ${c.title}: exercises`));
    wrap.append(h('p.mut', 'Try each question on paper first, then open the answer. Questions marked "Extra" are exam-style practice built from the textbook, not printed in the exercise.'));
    const tabs = h('div.tabs', { role: 'tablist' });
    TABS.forEach(([k, label]) => {
      const n = PS.bank.of(c.n, k, 'exercises').length;
      tabs.append(h('button', { type: 'button', role: 'tab', class: k === tab ? 'on' : '', 'aria-selected': String(k === tab), onclick: () => { location.hash = `#/practice/${c.n}/${k}`; } }, label, h('span.count', String(n))));
    });
    wrap.append(tabs);

    const removed = (PS.EXCL.BOARD[c.n] || {})[tab] || [];
    const extraRemoved = Object.keys(PS.EXCL.BY_TOPIC).filter((id) => id.startsWith(`${c.n}-${tab}-`));
    if (removed.length || extraRemoved.length) {
      wrap.append(h('div.removed-box', { html:
        `<b>Removed by the board:</b> ${PS.EXCL.TYPES[tab]} ${removed.map((n) => `${c.n}.${n}`).join(', ') || 'none'}.` +
        (extraRemoved.length ? ` Also left out here because the topic is removed: ${extraRemoved.map((id) => `${c.n}.${id.split('-')[2]}`).join(', ')}.` : '') +
        ' These are not shown and never appear in quizzes or mock papers.' }));
    }

    const list = PS.bank.of(c.n, tab, 'exercises');
    const book = list.filter((q) => q.src === 'book');
    const extra = list.filter((q) => q.src !== 'book');
    const render = (q, i) => (tab === 'MCQ' ? PS.mcqCard(q, q.src === 'book' ? q.n : `E${i + 1}`, { meta: meta(q) }) : openCard(q, q.src === 'book' ? q.n : `E${i + 1}`));
    if (!book.length) wrap.append(h('p.mut', tab === 'CQ' && c.n === 15 ? 'The textbook has no comprehensive questions for this chapter. Use the extra long questions below; they come straight from the chapter text and are the kind the board asks.' : 'No allowed book questions of this type.'));
    book.forEach((q, i) => wrap.append(render(q, i)));
    if (extra.length) {
      wrap.append(h('h2', 'Extra exam-style practice'));
      extra.forEach((q, i) => wrap.append(render(q, i)));
    }
    page.append(wrap);
  };

  function chooser(page) {
    const wrap = h('div.wide');
    wrap.append(h('h1', 'Book exercises'), h('p.prose', 'Most board questions are taken from these exercises, so work through every one. Answers are written the way an examiner wants to read them.'));
    const path = h('ol.path');
    PS.chapters.forEach((c) => {
      const n = PS.bank.of(c.n, ['MCQ', 'SAQ', 'CRQ', 'CQ', 'NP'], 'exercises').filter((q) => q.src === 'book').length;
      path.append(h('li', h('a', { href: `#/practice/${c.n}` }, h('span.pnum', String(c.n)), h('span', h('span.ptitle', c.title), h('br'), h('span.pmeta', `${n} book questions in the syllabus`)), h('span.chip', 'Open'))));
    });
    wrap.append(path);
    page.append(wrap);
  }

  function meta(q) {
    const t = PS.topics[[].concat(q.topic)[0]];
    return h('div.qmeta', q.src === 'book' ? h('span.chip.signal', 'Book') : h('span.chip', q.src === 'text' ? 'Extra (from the text)' : 'Extra'), t ? h('a.chip', { href: `#/topic/${t.id}` }, `Topic ${t.id}`) : null);
  }

  /** Card for written-answer questions: question, then a button to reveal the model answer. */
  function openCard(q, label) {
    const card = h('div.qcard');
    const ans = h('div.answer', { hidden: true, html: `<span class="lbl">${q.type === 'NP' ? 'Solution' : 'Model answer'}</span>${q.ans || ''}${q.final ? `<p><b>Answer:</b> ${q.final}</p>` : ''}${q.note ? `<p class="note">${q.note}</p>` : ''}` });
    const btn = h('button.btn.small', { type: 'button' }, q.type === 'NP' ? 'Show solution' : 'Show answer');
    btn.onclick = () => { ans.hidden = !ans.hidden; btn.textContent = ans.hidden ? (q.type === 'NP' ? 'Show solution' : 'Show answer') : 'Hide'; };
    card.append(h('div.qhead', h('span.qnum', label), h('div.qtext', h('div', { html: q.q }), meta(q))), h('div.reveal', btn), ans);
    return card;
  }
  PS.openCard = openCard;
})();
