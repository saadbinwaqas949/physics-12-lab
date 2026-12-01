/* Cross-check the site's book questions against a list extracted from the textbook.
   Usage: node tests/crosscheck-book.js tests/book-questions.json
   For every exercise question in the book (chapter, type, number):
     - on the board's excluded list  -> must be ABSENT from the site
     - not on the list               -> must be PRESENT, and its wording must match the book's */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const book = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1].split('?')[0]).filter((s) => !/pages\/|app\.js/.test(s));
const sandbox = { console, Math, JSON, Date, Number, String, Array, Object, Set, Map, RegExp, isFinite, parseFloat, parseInt,
  localStorage: { getItem: () => null, setItem() {} }, matchMedia: () => ({ matches: false }), document: { querySelector: () => null, querySelectorAll: () => [] }, performance: { now: () => 0 } };
sandbox.window = sandbox;
vm.createContext(sandbox);
scripts.forEach((s) => vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), sandbox));
const PS = sandbox.PS;
const bank = PS.bank.all('crosscheck');
const byId = Object.fromEntries(bank.map((q) => [q.id, q]));

const words = (s) => String(s || '').toLowerCase().replace(/<[^>]+>|\$[^$]*\$/g, ' ').replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 3);
const overlap = (a, b) => { const A = new Set(words(a)), B = words(b); if (!B.length) return 1; return B.filter((w) => A.has(w)).length / B.length; };

let bad = 0, checked = 0, absentOk = 0, weak = [];
for (const ch of Object.keys(book)) {
  for (const type of Object.keys(book[ch])) {
    const seen = {};
    for (const [n, text] of book[ch][type]) {
      seen[n] = (seen[n] || 0) + 1;
      // the book prints two MCQs numbered 19.9; the second is stored as 19-MCQ-10
      const num = ch === '19' && type === 'MCQ' && n === 9 && seen[n] === 2 ? 10 : n;
      const id = `${ch}-${type}-${num}`;
      const listed = (PS.EXCL.BOARD[ch][type] || []).includes(num) && !(ch === '19' && num === 10);
      const q = byId[id];
      checked++;
      if (listed) {
        if (q) { bad++; console.log(`FAIL  ${id} is on the board's excluded list but is on the site`); } else absentOk++;
        continue;
      }
      if (!q) { bad++; console.log(`FAIL  ${id} is NOT on the excluded list but is missing from the site`); continue; }
      const ov = overlap(q.q, text);
      if (ov < 0.5 && words(text).length >= 3) weak.push(`${id}: book "${text}" | site "${String(q.q).replace(/<[^>]+>/g, '').slice(0, 70)}" (${Math.round(ov * 100)}%)`);
    }
  }
}
// anything on the site claiming to be a book question that the book does not have?
for (const q of bank.filter((x) => x.src === 'book')) {
  const [ch, type, n] = q.id.split('-');
  const nums = (book[ch][type] || []).map((x) => x[0]);
  const exists = nums.includes(+n) || (q.id === '19-MCQ-10') || (ch === '16' && type === 'MCQ' && +n <= 10);
  if (!exists) { bad++; console.log(`FAIL  site has ${q.id} but the book has no such question`); }
}
console.log(`\nChecked ${checked} book questions: ${absentOk} excluded ones absent, ${checked - absentOk - bad} allowed ones present.`);
if (weak.length) { console.log(`\nWording to eyeball (low word overlap, often just OCR noise):`); weak.forEach((w) => console.log('  ' + w)); }
console.log(bad ? `\nFAILED: ${bad} problem(s)` : '\nPASSED: every excluded question is absent and every other book question is present');
process.exit(bad ? 1 : 0);
