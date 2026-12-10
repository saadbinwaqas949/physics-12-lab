/* Automated check that NO excluded item can reach an exercise list, quiz or mock paper.
   Run:  node tests/verify-exclusions.js
   Exits with code 1 if anything fails. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1].split('?')[0]).filter((s) => !/pages\/|app\.js/.test(s));

// minimal browser stubs (content files only need these at load time)
const store = {};
const sandbox = {
  console,
  Math, JSON, Date, Number, String, Array, Object, Set, Map, RegExp, isFinite, parseFloat, parseInt,
  localStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => (store[k] = v) },
  matchMedia: () => ({ matches: false }),
  document: { querySelector: () => null, querySelectorAll: () => [] },
  performance: { now: () => Date.now() },
};
sandbox.window = sandbox;
vm.createContext(sandbox);
scripts.forEach((s) => vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), sandbox, { filename: s }));
// mock.js holds the paper generator; it only defines functions at load time
vm.runInContext(fs.readFileSync(path.join(root, 'js/pages/mock.js'), 'utf8'), sandbox, { filename: 'js/pages/mock.js' });

const PS = sandbox.PS;
PS.registerChecks();
const E = PS.EXCL;

let failures = 0, warnings = 0;
const fail = (m) => { failures++; console.log('  FAIL  ' + m); };
const warn = (m) => { warnings++; console.log('  warn  ' + m); };
const ok = (m) => console.log('  ok    ' + m);

const all = PS.bank.all('test');
console.log(`\nQuestion bank: ${all.length} admitted questions. Guard blocked ${PS.guard.blocked.length} at load.`);
PS.guard.blocked.forEach((b) => fail(`blocked during load (should not exist in data at all): ${b.id} — ${b.reason}`));

/* 1. no board-excluded id anywhere; every book question NOT on the list that touches a removed topic is kept */
console.log('\n1. Board-listed exclusions');
const excludedIds = [];
Object.keys(E.BOARD).forEach((ch) => Object.keys(E.BOARD[ch]).forEach((t) => E.BOARD[ch][t].forEach((n) => excludedIds.push(`${ch}-${t}-${n}`))));
const ids = new Set(all.map((q) => q.id));
const leaked = excludedIds.filter((id) => ids.has(id));
leaked.length ? leaked.forEach((id) => fail(`excluded question present: ${id}`)) : ok(`${excludedIds.length} excluded exercise questions are all absent`);
const keptMissing = Object.keys(E.KEPT).filter((id) => !ids.has(id));
keptMissing.length ? keptMissing.forEach((id) => fail(`book question not on the board list is missing: ${id}`)) : ok(`${Object.keys(E.KEPT).length} book questions about removed topics but NOT on the list are present`);

/* 2. topic tags: site-written questions must be in allowed topics; book questions may sit in a
      removed topic only if the board did not list them */
console.log('\n2. Topic tags');
let badTopic = 0;
all.forEach((q) => [].concat(q.topic).forEach((t) => {
  if (!PS.topics[t]) { fail(`${q.id} tagged with unknown topic ${t}`); badTopic++; }
  else if (PS.topics[t].excluded && q.src !== 'book') { fail(`site question ${q.id} tagged with REMOVED topic ${t}`); badTopic++; }
  else if (PS.topics[t].excluded && !E.KEPT[q.id] && [].concat(q.topic).every((x) => PS.topics[x].excluded)) warn(`book question ${q.id} is only tagged with removed topic ${t}`);
}));
if (!badTopic) ok('every site-written question belongs to an allowed topic');

/* 3. keyword scan for removed-topic vocabulary */
console.log('\n3. Removed-topic keyword scan (site questions must be clean; book/text hits listed for review)');
const strip = (s) => String(s || '').replace(/<[^>]+>/g, ' ');
let siteHits = 0;
all.forEach((q) => {
  const text = [q.q, ...(q.options || []), q.why, q.ans, q.after, q.final].map(strip).join(' ');
  const qtext = [q.q, ...(q.options || [])].map(strip).join(' ');
  E.RED_FLAGS.forEach((re) => {
    if (re.test(qtext)) {
      if (q.src === 'site') { fail(`site question ${q.id} mentions ${re}`); siteHits++; }
      else warn(`${q.src} question ${q.id} (${q.n || ''}) mentions ${re} in its wording — reviewed: kept because the board did not remove it`);
    } else if (re.test(text) && q.src === 'site') warn(`site question ${q.id} answer mentions ${re}`);
  });
});
if (!siteHits) ok('no site-written question uses removed-topic vocabulary');

/* 4. completeness: every allowed book question is present */
console.log('\n4. Completeness of the allowed book exercises');
const TOTALS = {
  13: { MCQ: 8, SAQ: 8, CRQ: 5, CQ: 6, NP: 6 }, 14: { MCQ: 9, SAQ: 8, CRQ: 6, CQ: 6, NP: 6 }, 15: { MCQ: 8, SAQ: 9, CRQ: 5, CQ: 0, NP: 7 },
  16: { MCQ: 10, SAQ: 7, CRQ: 7, CQ: 6, NP: 9 }, 17: { MCQ: 10, SAQ: 7, CRQ: 7, CQ: 6, NP: 6 }, 18: { MCQ: 11, SAQ: 10, CRQ: 10, CQ: 5, NP: 10 },
  19: { MCQ: 10, SAQ: 8, CRQ: 7, CQ: 6, NP: 6 }, 20: { MCQ: 9, SAQ: 8, CRQ: 6, CQ: 6, NP: 4 }, 21: { MCQ: 10, SAQ: 7, CRQ: 6, CQ: 6, NP: 8 },
};
let missing = 0;
Object.keys(TOTALS).forEach((ch) => Object.keys(TOTALS[ch]).forEach((t) => {
  for (let n = 1; n <= TOTALS[ch][t]; n++) {
    const id = `${ch}-${t}-${n}`;
    const isExcl = excludedIds.includes(id);
    if (!isExcl && !ids.has(id)) { fail(`allowed book question missing: ${id}`); missing++; }
  }
}));
if (!missing) ok('every allowed book exercise question is in the bank');

/* 5. mock papers: 3000 random papers obey the pattern and contain only admitted ids */
console.log('\n5. Mock paper randomizer (3000 papers)');
let paperErr = 0; const used = new Set();
for (let i = 0; i < 3000; i++) {
  const seed = 100000 + Math.floor(Math.random() * 900000);
  const p = PS.makePaper(seed);
  const pids = PS.paperIds(p);
  pids.forEach((id) => { used.add(id); const q = PS.bank.get(id); if (!q) { fail(`paper ${seed} contains non-admitted id ${id}`); paperErr++; } });
  if (excludedIds.some((id) => pids.includes(id))) { fail(`paper ${seed} contains an excluded id`); paperErr++; }
  // pattern
  const byCh = {}; p.q1.forEach((id) => { const c = PS.bank.get(id).ch; byCh[c] = (byCh[c] || 0) + 1; });
  const wantMcq = { 13: 2, 14: 2, 15: 2, 16: 2, 17: 2, 18: 2, 19: 2, 20: 2, 21: 1 };
  if (p.q1.length !== 17 || Object.keys(wantMcq).some((c) => byCh[c] !== wantMcq[c])) { fail(`paper ${seed}: MCQ distribution wrong ${JSON.stringify(byCh)}`); paperErr++; }
  const shortWant = { 2: [13, 14, 15, 4], 3: [16, 17, 18, 4], 4: [19, 20, 21, 3] };
  p.short.forEach((s) => { const [a, b, c, each] = shortWant[s.q]; const cnt = {}; s.ids.forEach((id) => { const q = PS.bank.get(id); cnt[q.ch] = (cnt[q.ch] || 0) + 1; if (!['SAQ', 'CRQ'].includes(q.type)) { fail(`paper ${seed} Q${s.q} has non-short ${id}`); paperErr++; } }); [a, b, c].forEach((ch) => { if (cnt[ch] !== each) { fail(`paper ${seed} Q${s.q}: chapter ${ch} has ${cnt[ch]} parts, want ${each}`); paperErr++; } }); if (new Set(s.ids).size !== s.ids.length) { fail(`paper ${seed} Q${s.q} repeats a question`); paperErr++; } });
  const pair = { 5: [13, 14], 6: [15, 16], 7: [17], 8: [18, 19], 9: [20, 21] };
  p.long.forEach((L) => { const a = PS.bank.get(L.a), b = PS.bank.get(L.b); if (!a || !b) { fail(`paper ${seed} Q${L.q} missing a part`); paperErr++; return; } if (a.type !== 'CQ' || b.type !== 'NP') { fail(`paper ${seed} Q${L.q} wrong part types`); paperErr++; } if (!pair[L.q].includes(a.ch) || !pair[L.q].includes(b.ch)) { fail(`paper ${seed} Q${L.q} uses chapter outside its pairing`); paperErr++; } });
  if (paperErr > 20) break;
}
if (!paperErr) ok(`3000 papers: correct pattern, only admitted questions; ${used.size} different questions appeared`);
// reproducibility
const a1 = JSON.stringify(PS.makePaper(424242)), a2 = JSON.stringify(PS.makePaper(424242));
a1 === a2 ? ok('the same paper number always gives the same paper') : fail('paper generation is not reproducible');

/* 6. quiz pool */
console.log('\n6. Quiz pool');
const quiz = PS.bank.mcq([13, 14, 15, 16, 17, 18, 19, 20, 21], 'test quiz');
const qLeak = quiz.filter((q) => PS.guard.reason(q));
qLeak.length ? qLeak.forEach((q) => fail(`quiz pool leak ${q.id}`)) : ok(`${quiz.length} MCQs in the quiz pool, none excluded`);
const perCh = {}; quiz.forEach((q) => (perCh[q.ch] = (perCh[q.ch] || 0) + 1)); console.log('        MCQs per chapter: ' + JSON.stringify(perCh));

/* 7. guard self-test: try to smuggle excluded items in */
console.log('\n7. Guard self-test');
const before = PS.bank.count();
PS.addQuestions(15, [{ id: '15-MCQ-7', type: 'MCQ', topic: '15.5', src: 'book', q: 'x', options: ['a', 'b', 'c', 'd'], a: 0 }]);
PS.addQuestions(16, [{ id: '16-X-test', type: 'SAQ', topic: '16.6', src: 'site', q: 'x' }]);
PS.addQuestions(18, [{ id: '18-X-test', type: 'SAQ', topic: '18.2', src: 'site', q: 'Explain the Balmer series.' }]);
PS.bank.count() === before ? ok('excluded id, excluded topic and removed-topic keyword were all rejected') : fail('guard let a smuggled item through');

/* 8. topic content */
console.log('\n8. Topic pages');
let tErr = 0, simCount = 0;
Object.values(PS.topics).forEach((t) => {
  if (t.excluded) { if (t.check && t.check.length) { fail(`removed topic ${t.id} has check questions`); tErr++; } return; }
  if (!t.body) { fail(`topic ${t.id} has no explanation`); tErr++; return; }
  const sims = [...t.body.matchAll(/data-sim="([^"]+)"/g)].map((m) => m[1].split('?')[0]);
  if (!sims.length) { fail(`topic ${t.id} has no interactive simulation`); tErr++; }
  sims.forEach((s) => { if (!PS.sims[s]) { fail(`topic ${t.id} references missing sim ${s}`); tErr++; } });
  simCount += sims.length;
});
if (!tErr) ok(`${PS.topicOrder().length} allowed topics, each with an explanation and at least one simulation (${Object.keys(PS.sims).length} simulations in total)`);

/* 9. diagrams: a question that asks for one must come with one */
console.log('\n9. Diagrams');
const ASKS = /\bdraw|diagram|sketch|\bgraph|construct diagrams|illustrate/i;
const TELLS = /\(?(draw|sketch)\b|\(diagram|diagrams? of both/i; // the model answer tells the student to draw something
const noFig = all.filter((q) => q.type !== 'MCQ' && (ASKS.test(strip(q.q)) || TELLS.test(strip(q.ans))) && !PS.DIAGRAMS[q.id]);
noFig.length ? noFig.forEach((q) => fail(`${q.id} needs a diagram but has none`)) : ok(`every question that needs a diagram has one (${Object.keys(PS.DIAGRAMS).length} questions, ${Object.values(PS.DIAGRAMS).flat().length} diagrams)`);
Object.keys(PS.DIAGRAMS).forEach((id) => { if (!PS.bank.get(id)) fail(`diagram for unknown or excluded question ${id}`); if (/NaN|undefined/.test(JSON.stringify(PS.DIAGRAMS[id]))) fail(`broken diagram ${id}`); });

console.log(`\n${failures ? 'FAILED' : 'PASSED'}: ${failures} failure(s), ${warnings} warning(s) for review.\n`);
process.exit(failures ? 1 : 0);
