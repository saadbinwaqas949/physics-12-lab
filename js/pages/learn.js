/* Study path, chapter overview and topic pages (with Skip / Mark as learned). */
(function () {
  const PS = window.PS, h = PS.h;
  PS.pages = PS.pages || {};
  const TYPE_TAB = { MCQ: 'MCQ', SAQ: 'SAQ', CRQ: 'CRQ', CQ: 'CQ', NP: 'NP' };

  PS.pages.learn = function (page) {
    const wrap = h('div.wide');
    wrap.append(h('h1', 'Study path'),
      h('p.prose', 'The site follows the textbook order. For each chapter: learn the topics (skip any you already know), then do the book exercises, then a chapter quiz. When all nine chapters are done, sit full mock papers under time.'));
    const path = h('ol.path');
    PS.chapters.forEach((c) => {
      const p = PS.chapterProgress(c.n);
      path.append(h('li', h('a', { href: `#/chapter/${c.n}` }, h('span.pnum', String(c.n)),
        h('span', h('span.ptitle', c.title), h('br'), h('span.pmeta', `${p.done} of ${p.total} topics covered. ${c.paper}.`)),
        h('span.bar', h('span', { style: { width: `${p.pct * 100}%` } })))));
    });
    wrap.append(path);
    page.append(wrap);
  };

  PS.pages.chapter = function (page, r) {
    const c = PS.chapter(r.ch);
    if (!c) { page.append(h('p', 'Chapter not found.')); return; }
    const p = PS.chapterProgress(c.n);
    const first = PS.allowedTopics(c.n).find((t) => !PS.topicStatus(t.id)) || PS.allowedTopics(c.n)[0];
    const wrap = h('div.wide');
    wrap.append(h('div.crumbs', h('a', { href: '#/learn' }, 'Study path'), ' / ', `Chapter ${c.n}`));
    wrap.append(h('h1', `${c.n}. ${c.title}`));
    if (c.intro) wrap.append(h('div.prose', { html: c.intro }));
    wrap.append(h('div.callout.exam.prose', h('span.ct', 'Where this chapter shows up in the paper'), h('p', `${c.paper}.`)));
    wrap.append(h('div.stepper',
      h('a', { href: `#/topic/${first.id}` }, h('b', 'Learn the topics'), h('span', `${p.done}/${p.total} done`)),
      h('a', { href: `#/practice/${c.n}` }, h('b', 'Book exercises'), h('span', 'With full answers')),
      h('a', { href: `#/quiz?ch=${c.n}`, onclick: (e) => { e.preventDefault(); PS.quizPreset = [c.n]; location.hash = '#/quiz'; } }, h('b', 'Chapter quiz'), h('span', 'Test yourself')),
      h('a', { href: '#/formulas' }, h('b', 'Formula sheet'), h('span', 'Revise the equations'))));
    const list = h('ul.topic-list');
    c.topics.forEach((id) => {
      const t = PS.topics[id];
      const st = PS.topicStatus(id);
      if (t.excluded) {
        list.append(h('li', h('a.excl-row', { href: `#/topic/${id}` }, h('span.tn', id), h('span.tt', t.title, h('span.ts', 'Removed from the exam by the board')), h('span.chip.rose', 'Not in exam'))));
      } else {
        list.append(h('li', h('a', { href: `#/topic/${id}` }, h('span.tn', id),
          h('span.tt', t.title, t.hookShort || t.hook ? h('span.ts', t.hookShort || t.hook) : null),
          st === 'done' ? h('span.chip.leaf', 'Learned') : st === 'skipped' ? h('span.chip.signal', 'Skipped') : h('span.chip', `${t.mins || 10} min`))));
      }
    });
    wrap.append(h('h2', 'Topics'), list);
    page.append(wrap);
  };

  PS.pages.topic = function (page, r) {
    const t = PS.topics[r.topic];
    if (!t) { page.append(h('p', 'Topic not found. '), h('a', { href: '#/learn' }, 'Back to the study path')); return; }
    const c = PS.chapter(t.ch);
    const order = c.topics;
    const idx = order.indexOf(t.id);
    const allowedOrder = PS.topicOrder();
    const nextAllowed = allowedOrder[allowedOrder.indexOf(t.id) + 1] || allowedOrder.find((id) => PS.topics[id].ch > t.ch && order.indexOf(id) === -1);
    const prevId = order[idx - 1];
    const nextId = t.excluded ? (order.slice(idx + 1).find((id) => !PS.topics[id].excluded) || null) : nextAllowed;
    const nextHref = nextId ? `#/topic/${nextId}` : `#/practice/${t.ch}`;
    const wrap = h('article.prose');
    wrap.append(h('div.crumbs', h('a', { href: '#/learn' }, 'Study path'), ' / ', h('a', { href: `#/chapter/${c.n}` }, `Chapter ${c.n}`), ' / ', t.id));

    if (t.excluded) {
      wrap.append(h('div.topic-head', h('div', h('span.tnum', t.id), h('h1', t.title)), h('span.chip.rose', 'Removed from the exam')));
      const kept = PS.bank.byTopic(t.id).filter((q) => q.src === 'book');
      wrap.append(h('div.callout.warn', h('span.ct', 'The board has removed this topic'),
        h('p', kept.length
          ? 'It is still printed in your book and the topic itself will not be examined. But the board did not remove the book question(s) listed below, so those can still be asked. Learn their answers.'
          : 'It is still printed in your book, but the board has removed it and none of its exercise questions are left in the syllabus. Nothing from this topic is used in the exercises, quizzes or mock papers on this site.'),
        h('p', 'If you are short on time, move on. If you are curious, the note below explains the idea, because some of it helps you understand the topics that are in the exam.')));
      if (kept.length) {
        wrap.append(h('div.callout.exam', h('span.ct', 'Book questions from this topic that are still in the exam'),
          h('ul', kept.map((q) => h('li', h('a', { href: `#/practice/${q.ch}/${q.type}` }, `${PS.EXCL.TYPES[q.type]} ${q.n}`), ': ', h('span', { html: shorten(q.q) }))))));
      }
      if (t.body) { wrap.append(h('div.callout.bonus', h('span.ct', kept.length ? 'Background for the question(s) above' : 'Optional reading (not examined)'), h('div', { html: t.body }))); }
      wrap.append(h('div.topic-actions', h('div.row', prevId ? h('a.btn.ghost', { href: `#/topic/${prevId}` }, 'Previous') : null),
        h('a.btn.primary', { href: nextHref }, nextId ? `Next: ${nextId} ${PS.topics[nextId].title}` : 'Go to the book exercises')));
      page.append(wrap);
      return;
    }

    PS.store.get().last = t.id; PS.store.save();
    const status = PS.topicStatus(t.id);
    const statusChip = h('span.chip' + (status === 'done' ? '.leaf' : status === 'skipped' ? '.signal' : ''), status === 'done' ? 'Learned' : status === 'skipped' ? 'Skipped' : `${t.mins || 10} min read`);
    const skipBtn = h('button.btn.signal.small', { type: 'button', onclick: () => skip() }, 'I know this, skip it');
    wrap.append(h('div.topic-head', h('div', h('span.tnum', `${t.id}  ·  Chapter ${c.n}`), h('h1', t.title)), h('div.skip-top', statusChip, skipBtn)));
    if (t.hook) wrap.append(h('p.hook', { html: t.hook }));

    const body = h('div.topic-body', { html: t.body || '<p class="mut">Explanation coming soon.</p>' });
    // tables scroll sideways on narrow screens instead of squeezing
    PS.$$('table', body).forEach((tb) => { if (!tb.parentElement.classList.contains('table-wrap')) { const w = h('div.table-wrap'); tb.replaceWith(w); w.append(tb); } });
    wrap.append(body);

    if (t.keyEq && t.keyEq.length) {
      wrap.append(h('h2', 'Equations to remember'));
      wrap.append(h('div.keyeq', t.keyEq.map(([tex, label]) => h('div', { html: `$${tex}$<small class="mut">${label}</small>` }))));
    }
    if (t.exam && t.exam.length) {
      wrap.append(h('div.callout.exam', h('span.ct', 'For the exam'), h('ul', t.exam.map((x) => h('li', { html: x })))));
    }
    const related = PS.bank.byTopic(t.id).filter((q) => q.src === 'book');
    if (related.length) {
      const ul = h('ul');
      related.forEach((q) => ul.append(h('li', h('a', { href: `#/practice/${q.ch}/${TYPE_TAB[q.type]}` }, `${PS.EXCL.TYPES[q.type]} ${q.n}`), ': ', h('span', { html: shorten(q.q) }))));
      wrap.append(h('h3', 'Book questions from this topic'), ul);
    }
    if (t.check && t.check.length) {
      wrap.append(h('h2', 'Check yourself'));
      wrap.append(h('p.mut', 'Answer these before moving on. They are not marked; they show you whether the idea has landed.'));
      t.check.forEach((cq, i) => wrap.append(PS.mcqCard({ id: `${t.id}-chk-${i + 1}`, q: cq.q, options: cq.o, a: cq.a, why: cq.why }, `${i + 1}`)));
    }

    const doneBtn = h('button.btn.primary', { type: 'button', onclick: () => done() }, nextId ? 'Mark as learned and continue' : 'Mark as learned');
    wrap.append(h('div.topic-actions',
      h('div.row', prevId ? h('a.btn.ghost', { href: `#/topic/${prevId}` }, 'Previous') : null, h('button.btn.ghost', { type: 'button', onclick: () => skip() }, 'Skip topic')),
      doneBtn));
    page.append(wrap);

    function go() { location.hash = nextHref; }
    function skip() { if (PS.topicStatus(t.id) !== 'done') PS.store.setTopic(t.id, 'skipped'); PS.toast(`Skipped ${t.id}. You can come back to it from the chapter list.`); go(); }
    function done() { PS.store.setTopic(t.id, 'done'); PS.toast(`${t.id} marked as learned`); go(); }
  };

  function shorten(s) { const txt = String(s).replace(/<[^>]+>/g, ''); return txt.length > 110 ? txt.slice(0, 107) + '…' : txt; }

  /** Reusable MCQ card with instant feedback. Used by topic checks and exercises. */
  PS.mcqCard = function (q, label, opts = {}) {
    const card = h('div.qcard');
    const optsBox = h('div.opts');
    const ans = h('div.answer', { hidden: true });
    const letters = 'abcd';
    q.options.forEach((o, i) => {
      const b = h('button.opt', { type: 'button', html: `<span class="ol">${letters[i]}</span><span>${o}</span>` });
      b.onclick = () => {
        PS.$$('.opt', optsBox).forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add('right'); });
        if (i !== q.a) { b.classList.add('wrong'); const w = PS.store.get().wrong; w[q.id] = (w[q.id] || 0) + 1; PS.store.save(); }
        ans.hidden = false;
        if (opts.onAnswer) opts.onAnswer(i === q.a);
      };
      optsBox.append(b);
    });
    ans.innerHTML = `<span class="lbl">${'Answer: (' + letters[q.a] + ')'}</span>${q.why ? `<div>${q.why}</div>` : ''}${q.note ? `<p class="note">${q.note}</p>` : ''}`;
    card.append(h('div.qhead', h('span.qnum', label), h('div.qtext', h('div', { html: q.q }), optsBox, opts.meta || null)), ans);
    PS.math(card);
    return card;
  };
})();
