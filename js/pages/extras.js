/* Formula sheet + flashcards, exam guide, progress. */
(function () {
  const PS = window.PS, h = PS.h;
  PS.pages = PS.pages || {};

  /* ---------- formulas ---------- */
  PS.pages.formulas = function (page) {
    const wrap = h('div.wide');
    wrap.append(h('h1', 'Formula sheet'), h('p.prose', 'Every equation you need, chapter by chapter, from the topics that are still in the syllabus. Use flashcards to test recall: read the name, say the formula, then flip.'));
    const all = PS.chapters.flatMap((c) => (PS.formulas[c.n] || []).map((f) => Object.assign({ ch: c.n }, f)));
    const flashBtn = h('button.btn.primary', { type: 'button' }, 'Practise with flashcards');
    wrap.append(h('div.row', flashBtn));
    const sheet = h('div');
    PS.chapters.forEach((c) => {
      const fs = PS.formulas[c.n] || [];
      if (!fs.length) return;
      sheet.append(h('section.f-ch', h('h2', `${c.n}. ${c.title}`), h('div.f-grid', fs.map((f) => h('div.f-item', { html: `<span class="fname">${f.name} <a href="#/topic/${f.topic}">${f.topic}</a></span>$${f.tex}$` })))));
    });
    wrap.append(sheet);
    flashBtn.onclick = () => flash(wrap, all);
    page.append(wrap);
  };

  function flash(wrap, all) {
    wrap.innerHTML = '';
    let deck = PS.shuffle(all), i = 0, known = 0;
    const card = h('div.flash', { tabindex: 0, role: 'button', 'aria-label': 'Flip card' });
    const inner = h('div.flash-in');
    const front = h('div.flash-face'), back = h('div.flash-face.flash-back');
    inner.append(front, back); card.append(inner);
    const counter = h('p.mut');
    const show = () => {
      if (i >= deck.length) { wrap.innerHTML = ''; wrap.append(h('h1', 'Deck finished'), h('p.score-big', `${known}/${deck.length}`), h('p.mut', 'formulas recalled correctly'), h('div.row', h('button.btn.primary', { type: 'button', onclick: PS.rerender }, 'Back to the sheet'))); return; }
      const f = deck[i];
      card.classList.remove('flipped');
      front.innerHTML = `<div><span class="mut">Chapter ${f.ch}, topic ${f.topic}</span><br><b>${f.name}</b><br><small class="mut">Tap to flip</small></div>`;
      back.innerHTML = `<div>$${f.tex}$</div>`;
      PS.math(back);
      counter.textContent = `Card ${i + 1} of ${deck.length}`;
    };
    card.onclick = () => card.classList.toggle('flipped');
    card.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); card.classList.toggle('flipped'); } };
    wrap.append(h('h1', 'Flashcards'), counter, card,
      h('div.row', h('button.btn', { type: 'button', onclick: () => { i++; show(); } }, 'I did not know it'), h('button.btn.primary', { type: 'button', onclick: () => { known++; i++; show(); } }, 'I knew it'), h('button.btn.ghost', { type: 'button', onclick: PS.rerender }, 'Exit')));
    show();
  }

  /* ---------- exam guide ---------- */
  PS.pages.exam = function (page) {
    const E = PS.EXCL;
    const wrap = h('div.prose');
    wrap.append(h('h1', 'Exam guide'),
      h('p', 'Your theory paper is 85 marks in three parts. Knowing exactly how it is built tells you where your study time pays off most.'));
    wrap.append(h('h2', 'The paper pattern'), h('div.table-wrap', { html: `<table><thead><tr><th>Part</th><th>Question</th><th>What is asked</th><th>Marks</th></tr></thead><tbody>
      <tr><td>I</td><td>Q.1</td><td>17 MCQs from the whole textbook: 2 each from chapters 13 to 20 and 1 from chapter 21</td><td>17</td></tr>
      <tr><td>II</td><td>Q.2</td><td>12 short questions, 4 each from chapters 13, 14, 15. Attempt 8 (2 marks each)</td><td>16</td></tr>
      <tr><td>II</td><td>Q.3</td><td>12 short questions, 4 each from chapters 16, 17, 18. Attempt 8</td><td>16</td></tr>
      <tr><td>II</td><td>Q.4</td><td>9 short questions, 3 each from chapters 19, 20, 21. Attempt 6</td><td>12</td></tr>
      <tr><td>III</td><td>Q.5 to Q.9</td><td>Five questions, attempt any three. Each has (a) a long/theory part for 5 marks and (b) a numerical for 3 marks</td><td>24</td></tr>
      <tr><td></td><td></td><td><b>Total</b></td><td><b>85</b></td></tr></tbody></table>` }),
      h('h3', 'How Part III pairs the chapters'),
      h('div.table-wrap', { html: `<table><thead><tr><th>Question</th><th>Chapters</th><th>Parts</th></tr></thead><tbody>
        <tr><td>Q.5</td><td>13 and 14</td><td>Long 5 + numerical 3</td></tr>
        <tr><td>Q.6</td><td>15 and 16</td><td>Long 5 + numerical 3</td></tr>
        <tr><td>Q.7</td><td>17 only</td><td>Both parts from chapter 17</td></tr>
        <tr><td>Q.8</td><td>18 and 19</td><td>Long 5 + numerical 3</td></tr>
        <tr><td>Q.9</td><td>20 and 21</td><td>Long 5 + numerical 3</td></tr></tbody></table>` }),
      h('p', 'Where two chapters are paired, part (a) can come from one chapter and part (b) from the other.'),
      h('div.callout.exam', h('span.ct', 'What this means for your preparation'), h('ul',
        h('li', { html: '<b>Chapter 17 (AC) is the single most valuable chapter.</b> It owns a whole long question (Q.7) plus short questions and MCQs. Know reactance, impedance, RLC resonance, self and mutual induction cold.' }),
        h('li', { html: 'Short questions are 44 of 85 marks. Learn the book short questions and CRQs; most of the paper comes from them.' }),
        h('li', { html: 'For every long question practise a full derivation with a labelled diagram: pressure of a gas, mass-spring and pendulum S.H.M, energy in S.H.M, potential of a point charge, parallel plate capacitor, photoelectric equation, half-life.' }),
        h('li', { html: 'Numericals are 3 marks each. Write the formula, substitute with units, give the answer with units. That alone secures most marks even if arithmetic slips.' }),
        h('li', { html: 'In Part II you choose 8 of 12. Read all 12 first and pick the ones you can answer fully; there is no credit for half-attempted extras.' }))),
      h('h3', 'Timing'),
      h('p', 'Boards usually give about 20 minutes for the objective part and the rest of the time for the subjective part. The mock paper clock uses 20 minutes and 2 hours 40 minutes. Budget roughly 3 minutes per short question and 25 minutes per Part III question, and keep 10 minutes to check.'));

    wrap.append(h('h2', 'Removed syllabus'),
      h('p', 'The board has removed the following. They are still printed in the textbook. On this site they are struck through in the chapter lists, and a safeguard in the code blocks every one of them from the exercises, quizzes and mock papers.'));
    const rows = PS.chapters.map((c) => {
      const tps = c.topics.filter((id) => PS.topics[id].excluded).map((id) => `${id} ${PS.topics[id].title}`);
      const ex = E.EXAMPLES.filter((x) => x.startsWith(c.n + '.')).map((x) => 'Example ' + x);
      const b = E.BOARD[c.n];
      const qs = Object.keys(b).filter((t) => b[t].length).map((t) => `${E.TYPES[t]}: ${b[t].map((n) => `${c.n}.${n}`).join(', ')}`);
      return `<tr><td>${c.n}</td><td>${tps.concat(ex).join('<br>')}</td><td>${qs.join('<br>')}</td></tr>`;
    }).join('');
    wrap.append(h('div.table-wrap', { html: `<table><thead><tr><th>Ch</th><th>Topics and examples removed</th><th>Exercise questions removed</th></tr></thead><tbody>${rows}</tbody></table>` }));
    wrap.append(h('div.callout.warn', h('span.ct', 'Also left out on this site, to be safe'),
      h('p', 'These book questions are not on the board list, but they are entirely about a removed topic, so they are kept out too:'),
      h('ul', Object.keys(E.BY_TOPIC).map((id) => { const [ch, t, n] = id.split('-'); return h('li', `${E.TYPES[t]} ${ch}.${n}: ${E.BY_TOPIC[id]}`); })),
      h('p.mut', 'Note: the board list numbers the chapter 17 items as 17.10 RC-series, 17.11 RL-series and 17.12 Rectification. In the current textbook Rectification is section 17.14 (17.12 is the RLC-series circuit, which is still in the syllabus). Topics are matched by name.')));
    page.append(wrap);
  };

  /* ---------- progress ---------- */
  PS.pages.progress = function (page) {
    const st = PS.store.get();
    const wrap = h('div.wide');
    const topics = PS.topicOrder();
    const done = topics.filter((id) => st.topics[id] === 'done').length;
    const skipped = topics.filter((id) => st.topics[id] === 'skipped').length;
    const quizzes = st.quiz.length;
    const avg = quizzes ? Math.round((st.quiz.reduce((a, q) => a + q.right / q.n, 0) / quizzes) * 100) : 0;
    const mocks = st.mock.filter((m) => m.score != null);
    wrap.append(h('h1', 'Your progress'), h('p.mut', 'Saved in this browser only. Clearing site data or switching device starts fresh.'));
    wrap.append(h('div.stats',
      stat(`${done}/${topics.length}`, 'topics learned'), stat(String(skipped), 'topics skipped'),
      stat(String(quizzes), 'quizzes taken'), stat(quizzes ? `${avg}%` : '–', 'average quiz score'),
      stat(mocks.length ? `${Math.max(...mocks.map((m) => m.score))}/85` : '–', 'best mock score')));
    const path = h('ol.path');
    PS.chapters.forEach((c) => {
      const p = PS.chapterProgress(c.n);
      const sk = PS.allowedTopics(c.n).filter((t) => st.topics[t.id] === 'skipped').map((t) => t.id);
      path.append(h('li', h('a', { href: `#/chapter/${c.n}` }, h('span.pnum', String(c.n)), h('span', h('span.ptitle', c.title), h('br'), h('span.pmeta', `${p.done}/${p.total} topics${sk.length ? `. Skipped: ${sk.join(', ')}` : ''}`)), h('span.bar', h('span', { style: { width: `${p.pct * 100}%` } })))));
    });
    wrap.append(h('h2', 'By chapter'), path);
    const wrongIds = Object.keys(st.wrong).filter((id) => PS.bank.get(id));
    if (wrongIds.length) {
      const byTopic = {};
      wrongIds.forEach((id) => [].concat(PS.bank.get(id).topic).forEach((t) => (byTopic[t] = (byTopic[t] || 0) + st.wrong[id])));
      wrap.append(h('h2', 'Weak spots'), h('p', 'Topics where you have answered MCQs wrongly. Re-read them, then take a quiz with the source set to "Questions I got wrong before".'),
        h('ul', Object.keys(byTopic).sort((a, b) => byTopic[b] - byTopic[a]).slice(0, 12).map((t) => h('li', h('a', { href: `#/topic/${t}` }, `${t} ${PS.topics[t] ? PS.topics[t].title : ''}`), h('span.mut', ` (${byTopic[t]} wrong)`)))));
    }
    wrap.append(h('hr'), h('button.btn.ghost', { type: 'button', onclick: () => { if (confirm('Erase all progress, quiz history and mock papers saved in this browser?')) { PS.store.reset(); location.reload(); } } }, 'Reset all progress'));
    page.append(wrap);
  };
  function stat(v, l) { return h('div.stat', h('b', v), h('span', l)); }
})();
