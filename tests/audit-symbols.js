/* Audit letters, symbols and units across all content.
   Run: node tests/audit-symbols.js
   Flags (outside LaTeX): plain-text subscripts/superscripts like X_L or 10^5, wrongly-cased units
   (Kg, Mev, khz, KV, ...), kelvin written as lowercase k after a number.
   Flags (inside LaTeX): wrongly-cased units inside \text{}, KT instead of kT, upper/lower-case slips
   in common symbols. Also scans the canvas label strings in the simulation source files. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1].split('?')[0]).filter((s) => !/pages\/|app\.js/.test(s));
const sandbox = { console, Math, JSON, Date, Number, String, Array, Object, Set, Map, RegExp, isFinite, parseFloat, parseInt,
  localStorage: { getItem: () => null, setItem() {} }, matchMedia: () => ({ matches: false }), document: { querySelector: () => null, querySelectorAll: () => [] }, performance: { now: () => 0 } };
sandbox.window = sandbox;
vm.createContext(sandbox);
scripts.forEach((s) => vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), sandbox));
const PS = sandbox.PS;
PS.registerChecks();

const items = [];
const add = (where, s) => { if (typeof s === 'string' && s) items.push([where, s]); };
Object.values(PS.topics).forEach((t) => {
  add(`topic ${t.id} title`, t.title); add(`topic ${t.id} body`, t.body); add(`topic ${t.id} hook`, t.hook);
  (t.exam || []).forEach((x) => add(`topic ${t.id} exam`, x));
  (t.keyEq || []).forEach(([tex, lab]) => { add(`topic ${t.id} keyEq`, `$${tex}$`); add(`topic ${t.id} keyEq label`, lab); });
});
PS.bank.all('audit').forEach((q) => [q.q, q.why, q.ans, q.after, q.final, q.note, ...(q.options || [])].forEach((x) => add(`question ${q.id}`, x)));
Object.values(PS.formulas).flat().forEach((f) => { add(`formula ${f.name}`, `$${f.tex}$`); add(`formula name`, f.name); });
Object.values(PS.sims).forEach((s) => { add(`sim ${s.id} title`, s.title); add(`sim ${s.id} info`, s.info); (s.controls || []).forEach((c) => { add(`sim ${s.id} control`, c.label); add(`sim ${s.id} unit`, c.unit); }); });

const UNIT_BAD = /\b(Kg|KG|kgs|Mev|MEV|mev|Kev|KeV|kev|Gev|gev|KHz|Khz|khz|KHZ|MHZ|Mhz|mhz|GHZ|Ghz|ghz|hz|HZ|KV|Kv|kv|KW|Kw|kw|KJ|Kj|kj|MW(?=\s*s)|Pa\.|NM|nm(?=\s*s\b)|Ev|EV|ev(?=\s|$)|uF|uC|pa(?=\s|$)|Ohm(?!'s)|Ohms|sec|secs|hrs|Mins)\b/;
const KELVIN_LOWER = /\d\s?k\b(?![gmWVJΩ])/;
const MATH_BAD = [
  [/\\text\{[^}]*\b(Kg|Mev|Kev|kev|khz|Khz|KHz|hz|kv|KV|kj|KJ|Ev|ev|uF|Ohm)\b[^}]*\}/, 'wrong-case unit in \\text{}'],
  [/(?<![A-Za-z\\])KT(?![a-z])/, 'KT (Boltzmann constant is lowercase k)'],
  [/v_\{RMS\}|V_\{rms\}(?=[^]*gas)/, 'rms subscript case'],
  [/\\lambda_\{MAX\}|\\lambda_\{Max\}/, 'lambda max subscript case'],
];
const issues = [];
for (const [where, s] of items) {
  const segs = [];
  const outside = s.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, (m) => { segs.push(m); return ' '; }).replace(/<[^>]+>/g, ' ');
  const sub = outside.match(/\b[A-Za-zλωεφ]+_[A-Za-z0-9{]+/);
  if (sub) issues.push(`${where}: plain-text subscript "${sub[0]}"`);
  const sup = outside.match(/\d+\^[-\d{]+|[A-Za-z]\^\d/);
  if (sup) issues.push(`${where}: plain-text power "${sup[0]}"`);
  const u = outside.match(UNIT_BAD);
  if (u) issues.push(`${where}: unit case "${u[0]}" in "...${outside.slice(Math.max(0, u.index - 25), u.index + 20).replace(/\s+/g, ' ')}..."`);
  const kl = outside.match(KELVIN_LOWER);
  if (kl) issues.push(`${where}: lowercase k after number "${outside.slice(Math.max(0, kl.index - 15), kl.index + 10).replace(/\s+/g, ' ')}"`);
  for (const m of segs) for (const [re, msg] of MATH_BAD) if (re.test(m)) issues.push(`${where}: ${msg} in ${m.slice(0, 80)}`);
}
// canvas labels in simulation source: D.text(g, '...') strings with raw _ or ^
const simFiles = fs.readdirSync(path.join(root, 'js/content')).map((f) => `js/content/${f}`);
for (const f of simFiles) {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  for (const m of src.matchAll(/D\.text\(g,\s*(['`])((?:(?!\1).)*)\1/g)) {
    const t = m[2];
    if (UNIT_BAD.test(t)) issues.push(`${f} canvas label unit case: "${t}"`);
  }
}
console.log(issues.length ? issues.join('\n') : 'No symbol or unit problems found.');
console.log(`\n${items.length} text items scanned, ${issues.length} flagged.`);
