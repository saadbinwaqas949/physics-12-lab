/* Recomputes the arithmetic in every numerical solution and long answer.
   Run:  node tests/check-numericals.js
   Each maths line such as  F = 2*3 = 6\U{N}  is split at "=" and every part that is a plain number
   is evaluated. Parts of one line must agree (within rounding), and a symbol given a value on one
   line must keep it on later lines. Also checks that every numerical and long question has a full solution. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="(js\/[^"?]+)/g)].map((m) => m[1]).filter((s) => /core\/(util|exclusions|registry|solutions)|data\/syllabus|solutions\/|questions\//.test(s));
const sandbox = { console, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {} }, Node: function () {} };
sandbox.window = sandbox;
vm.createContext(sandbox);
const raw = {}; // id -> solution text, to check the small sums written inside sentences too
scripts.forEach((s) => {
  vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), sandbox, { filename: s });
  if (/core\/solutions/.test(s)) { ['solve', 'essay'].forEach((k) => { const f = sandbox.PS[k]; sandbox.PS[k] = (id, t) => { raw[id] = t; f(id, t); }; }); }
});
const PS = sandbox.PS;

const SCALE = { nm: 1e-9, pm: 1e-12, mm: 1e-3, cm: 1e-2, km: 1e3, 'km s^-1': 1e3, 'µC': 1e-6, nC: 1e-9, 'µF': 1e-6, pF: 1e-12, nF: 1e-9, mH: 1e-3, mA: 1e-3, mV: 1e-3, ms: 1e-3, 'µs': 1e-6, kV: 1e3, kHz: 1e3, MHz: 1e6, kJ: 1e3, kW: 1e3, eV: 1.6e-19, keV: 1.6e-16, MeV: 1.6e-13, h: 3600, hours: 3600, minutes: 60, days: 86400, '%': 0.01, MBq: 1e6, Mpc: 3.086e22, years: 3.156e7 };

/** LaTeX with our shorthand -> number; null if it contains symbols; undefined if it looks numeric but cannot be read. */
function value(tex) {
  let t = tex.trim();
  t = t.replace(/\\U\{([^}]*)\}/g, (m, u) => { const k = SCALE[u.trim()]; return k ? `*(${String(k).replace('e', 'E')})` : ''; });
  t = t.replace(/\\left|\\right|\\,|\\;|\\ |\\quad|\\%/g, '').replace(/\^\\circ/g, '*DEG').replace(/([\d.]+)e(-?\d+)/g, '($1E$2)');
  for (let i = 0; i < 12; i++) {
    const b = t;
    t = t.replace(/\\[td]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\[td]?frac(\d)(\d)/g, '($1/$2)')
      .replace(/\\sqrt\{([^{}]*)\}/g, '(SQ($1))').replace(/\^\{([^{}]*)\}/g, '**($1)');
    if (b === t) break;
  }
  t = t.replace(/\^(\d)/g, '**$1').replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\\pi/g, '(PI)')
    .replace(/\\(sin|cos|tan)\s*([\d.]+)\*DEG/g, '($1($2*DEG))').replace(/\[/g, '(').replace(/\]/g, ')')
    .replace(/(\d|\))\s*\(/g, '$1*(').replace(/\)\s*(\d)/g, ')*$1').replace(/(SQ|sin|cos|tan)\*\(/g, '$1(');
  if (/\\|[a-zA-Z]/.test(t.replace(/PI|SQ|DEG|sin|cos|tan|\dE-?\d/g, '')) || !/\d/.test(t)) return null;
  try {
    const v = new Function('PI', 'SQ', 'DEG', 'sin', 'cos', 'tan', `return (${t})`)(Math.PI, Math.sqrt, Math.PI / 180, Math.sin, Math.cos, Math.tan);
    return isFinite(v) ? v : undefined;
  } catch (e) { return undefined; }
}

const longWords = [];
let bad = 0, lines = 0, compared = 0, unread = 0;
const all = PS.bank.all('check').filter((q) => q.type === 'NP' || q.type === 'CQ');
all.forEach((q) => {
  const s = PS.SOLVED[q.id];
  if (!s) { bad++; console.log(`  FAIL ${q.id} has no step-by-step solution`); return; }
  if (q.type === 'NP' && s.steps < 4) { bad++; console.log(`  FAIL ${q.id} has only ${s.steps} steps`); }
  const words = raw[q.id].split(/\s+/).length;
  if (q.type === 'CQ') longWords.push(words);
  if (q.type === 'CQ' && words < 250) { bad++; console.log(`  FAIL ${q.id}: long answer has only ${words} words`); }
  raw[q.id].split('\n').filter((l) => !/^\s*:/.test(l)).forEach((l) => (l.match(/\$[^$]+\$/g) || []).forEach((m) => {
    const nums = m.slice(1, -1).split(/=|\\approx/).map(value).filter((v) => typeof v === 'number');
    for (let i = 1; i < nums.length; i++) {
      compared++;
      if (Math.abs(nums[i] - nums[i - 1]) > 1e-15 && Math.abs(nums[i] / nums[i - 1] - 1) > 0.015) { bad++; console.log(`  FAIL ${q.id} (in a sentence): ${m}\n        ${nums[i - 1]} vs ${nums[i]}`); }
    }
  }));
  let known = {};
  s.eqs.forEach((line) => {
    if (s.long) known = {}; // a long answer may hold several examples, so a symbol can change its value
    lines++;
    const parts = line.split(/=|\\approx/).map((x) => x.trim()).filter(Boolean);
    const vals = parts.map(value);
    vals.forEach((v, i) => { if (v === undefined) { unread++; console.log(`  could not read ${q.id}: ${parts[i]}`); } });
    let nums = vals.filter((v) => typeof v === 'number');
    const sym = vals[0] === null && !/circ.?text\{C/.test(line.replace(/\\/g, '')) ? parts[0] : null;
    if (sym && nums.length) { if (known[sym] != null) nums = [known[sym], ...nums]; known[sym] = nums[nums.length - 1]; }
    for (let i = 1; i < nums.length; i++) {
      compared++;
      const d = Math.abs(nums[i] - nums[i - 1]) / Math.max(Math.abs(nums[i]), Math.abs(nums[i - 1]), 1e-300);
      if (d > 0.015) { bad++; console.log(`  FAIL ${q.id}: ${line}\n        ${nums[i - 1]} vs ${nums[i]}`); }
    }
  });
});
Object.keys(PS.SOLVED).filter((id) => !all.some((q) => q.id === id)).forEach((id) => { bad++; console.log(`  FAIL solution for unknown question ${id}`); });
const steps = all.map((q) => (PS.SOLVED[q.id] || {}).steps || 0);
console.log(`${all.length - longWords.length} numericals and ${longWords.length} long answers (${Math.min(...longWords)} to ${Math.max(...longWords)} words), ${steps.reduce((a, b) => a + b, 0)} steps, ${lines} maths lines, ${compared} number comparisons, ${unread} unreadable`);
console.log(bad || unread ? `FAILED (${bad} wrong, ${unread} unreadable)` : 'PASSED');
process.exit(bad || unread ? 1 : 0);
