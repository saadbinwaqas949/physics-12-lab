/* Registry: chapters, topics, simulations and the question banks.
   Every question passes PS.guard when it is registered AND when a bank is built. */
(function () {
  const PS = window.PS;
  PS.chapters = [];          // [{n, title, short, intro, topics:[ids]}]
  PS.topics = {};            // id -> topic
  PS.sims = {};              // id -> sim definition
  PS.formulas = {};          // ch -> [{name, tex, topic}]
  const QUESTIONS = [];      // admitted questions only

  PS.chapter = (n) => PS.chapters.find((c) => c.n === +n);

  /** Content files call this with their topics (explanations, sims, checks). */
  const fx = (v) => (Array.isArray(v) ? v.map(fx) : PS.fixMath(v));
  PS.addTopics = function (ch, list) {
    list.forEach((t) => {
      ['body', 'hook'].forEach((k) => { if (t[k]) t[k] = fx(t[k]); });
      if (t.exam) t.exam = fx(t.exam);
      if (t.check) t.check.forEach((c) => { c.q = fx(c.q); c.o = fx(c.o); c.why = fx(c.why); });
      const base = PS.topics[t.id] || {};
      const topic = Object.assign(base, t, { ch });
      if (PS.guard.isExcludedTopic(t.id)) {
        topic.excluded = true;
        delete topic.check; // a removed topic never contributes questions
      }
      PS.topics[t.id] = topic;
    });
  };

  PS.addFormulas = function (ch, list) {
    PS.formulas[ch] = (PS.formulas[ch] || []).concat(list.filter((f) => !PS.guard.isExcludedTopic(f.topic)));
  };

  PS.sim = function (id, def) { PS.sims[id] = Object.assign({ id }, def); };

  /** Question files call this. Shape:
   *  {id:'13-MCQ-1', ch:13, type:'MCQ'|'SAQ'|'CRQ'|'CQ'|'NP', n:'13.1', topic:'13.2',
   *   src:'book'|'text'|'site', q, options?, a?, ans?, sol?}
   *  src 'book' = textbook exercise, 'text' = built from the textbook's own
   *  explanations/derivations, 'site' = practice question written for this site. */
  PS.addQuestions = function (ch, list) {
    list.forEach((q) => { q.ch = ch; const done = PS.SOLVED[q.id]; if (done) { q.ans = done.before; q.after = done.after; } ['q', 'why', 'ans', 'final', 'note'].forEach((k) => { if (q[k]) q[k] = fx(q[k]); }); if (q.options) q.options = fx(q.options); });
    PS.guard.admit(list, `registration (chapter ${ch})`).forEach((q) => {
      if (QUESTIONS.some((x) => x.id === q.id)) console.warn('duplicate question id', q.id);
      QUESTIONS.push(q);
    });
  };

  /** Topic "check yourself" MCQs also feed the quiz bank, as site-written questions (fully guarded). */
  PS.registerChecks = function () {
    Object.values(PS.topics).forEach((t) => {
      if (t.excluded || !t.check || t._checksRegistered) return;
      t._checksRegistered = true;
      PS.addQuestions(t.ch, t.check.map((c, i) => ({
        id: `${t.id}-chk-${i + 1}`, type: 'MCQ', topic: t.id, src: 'site', q: c.q, options: c.o, a: c.a, why: c.why,
      })));
    });
  };

  /* ---------- banks (always re-filtered through the guard) ---------- */
  PS.bank = {
    all(where = 'bank') { return PS.guard.admit(QUESTIONS.slice(), where); },
    of(ch, types, where) {
      const T = [].concat(types);
      return PS.guard.admit(QUESTIONS.filter((q) => (ch == null || q.ch === +ch) && T.includes(q.type)), where || `bank ${ch}/${T}`);
    },
    mcq(chs, where = 'quiz') {
      const C = [].concat(chs).map(Number);
      return PS.guard.admit(QUESTIONS.filter((q) => q.type === 'MCQ' && C.includes(q.ch)), where);
    },
    short(ch, where = 'mock') { return this.of(ch, ['SAQ', 'CRQ'], where); },
    long(ch, where = 'mock') { return this.of(ch, ['CQ'], where); },
    numerical(ch, where = 'mock') { return this.of(ch, ['NP'], where); },
    byTopic(topicId) { return PS.guard.admit(QUESTIONS.filter((q) => [].concat(q.topic).includes(topicId)), `topic ${topicId}`); },
    get(id) { const q = QUESTIONS.find((x) => x.id === id); return q && !PS.guard.reason(q) ? q : null; },
    count() { return QUESTIONS.length; },
  };
})();
