/* Step-by-step solutions for numericals, laid out the way guide books do it
   (Given data, To find, Calculation, Answer) with every small move explained.

   PS.solve(questionId, text) is called by js/solutions/s13.js ... s21.js. The text is plain lines:
     ask:   what the question wants, in simple words
     given: then "- name | maths | extra words" rows
     find:  then "- name | maths" rows
     idea:  which formula and why
     ## Part heading            (not numbered)
     # Step title               (numbered)
     : maths                    (one equation on its own line)
     any other line             (a sentence; $..$ for maths, **..** for bold)
     check: why the answer is sensible
     tip:   where marks are lost
   Shorthand inside maths:  1.6e-19 -> 1.6 x 10^-19,  * -> times sign,  \U{m s^-1} -> unit. */
(function () {
  const PS = window.PS;
  PS.SOLVED = {}; // id -> {before, after, eqs: [raw maths lines], steps}

  const unit = (u) => ('\\,\\text{' + u.trim().replace('%', '\\%')
    .replace(/°C/g, '}^\\circ\\text{C').replace(/Ω/g, '}\\Omega\\text{').replace(/µ/g, '}\\mu\\text{')
    .replace(/\^(-?\d+) ?/g, '}^{$1}\\,\\text{') + '}').replace(/(\\,)?\\text\{\s*\}/g, '');
  const maths = (s) => s.replace(/\\U\{([^}]*)\}/g, (m, u) => unit(u)).replace(/(\d)e(-?\d+)/g, '$1\\times10^{$2}').replace(/\*/g, '\\times ');
  const words = (s) => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/(\$[^$]+\$)/).map((p) => (p[0] === '$' ? maths(p) : p)).join('');

  /** One displayed equation. A long chain "a = b = c" is stacked, one "=" per line, so it fits a phone. */
  const seen = (s) => s.replace(/\\U\{([^}]*)\}/g, '$1').replace(/\\text\{([^}]*)\}/g, '$1') // rough number of characters a reader sees
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => (a.length > b.length ? a : b))
    .replace(/\\[a-zA-Z]+/g, 'x').replace(/(\d)e/g, '$1x10').replace(/[{}^_\\,\s]/g, '').length;
  const display = (raw) => {
    const p = raw.split('=').map((x) => x.trim());
    const wide = seen(p[0]) > 8;
    if (seen(raw) <= 25 || p.length < 2 || (p.length === 2 && !wide)) return maths(raw);
    const first = wide ? '&' + p[0] + '\\\\[3pt]' : p[0];
    return maths('\\begin{aligned}' + first + p.slice(1).map((x) => '&=' + x).join('\\\\[3pt]') + '\\end{aligned}');
  };

  PS.solve = function (id, text) {
    const s = { ask: '', given: [], find: [], idea: '', check: '', tip: '', body: [], eqs: [] };
    let mode = '', step = null;
    text.split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => {
      const key = l.match(/^(ask|given|find|idea|check|tip):\s*(.*)$/);
      if (key) { mode = key[1]; step = null; if (key[2]) s[mode] = key[2]; return; }
      if (l.startsWith('## ')) { mode = 'part'; step = null; s.body.push({ part: l.slice(3) }); return; }
      if (l.startsWith('# ')) { mode = 'step'; step = { title: l.slice(2), lines: [] }; s.body.push(step); return; }
      if (mode === 'given' || mode === 'find') {
        const row = l.replace(/^- /, '').split('|').map((x) => x.trim());
        s[mode].push(row);
        if (mode === 'given' && row[1]) s.eqs.push(row[1]);
        return;
      }
      if (!step) throw new Error(`solution ${id}: line outside a step: ${l}`);
      if (l.startsWith(': ')) {
        s.eqs.push(l.slice(2));
        step.lines.push(`<div class="np-eq">$$${display(l.slice(2))}$$</div>`);
      } else step.lines.push(`<p>${words(l)}</p>`);
    });

    const row = ([name, m, extra]) => `<li>${words(name)}${m ? `: <span class="np-v">$${maths(m)}$</span>` : ''}${extra ? ` <small>${words(extra)}</small>` : ''}</li>`;
    let open = false, n = 0, steps = '';
    s.body.forEach((b) => {
      if (b.part) { steps += `${open ? '</ol>' : ''}<p class="np-part">${words(b.part)}</p>`; open = false; return; }
      if (!open) { steps += `<ol class="np-steps" start="${n + 1}" style="counter-reset:np ${n}">`; open = true; }
      n++;
      steps += `<li><b class="np-t">${words(b.title)}</b>${b.lines.join('')}</li>`;
    });
    if (open) steps += '</ol>';

    PS.SOLVED[id] = {
      eqs: s.eqs, steps: n,
      before: PS.fixMath(`<div class="np"><b class="np-h">In simple words</b><p>${words(s.ask)}</p>` +
        `<div class="np-data"><div><b class="np-h">Given data</b><ul>${s.given.map(row).join('')}</ul></div>` +
        `<div><b class="np-h">To find</b><ul>${s.find.map(row).join('')}</ul></div></div>` +
        `<b class="np-h">Which formula, and why</b><p>${words(s.idea)}</p>` +
        `<b class="np-h">Calculation</b>${steps}</div>`),
      after: PS.fixMath((s.check ? `<p class="np-check"><b>Does it make sense?</b> ${words(s.check)}</p>` : '') +
        (s.tip ? `<p class="np-tip"><b>Watch out:</b> ${words(s.tip)}</p>` : '')),
    };
  };

  /* Long (comprehensive) questions. PS.essay(questionId, text) is called by js/solutions/long13.js ... long21.js:
       idea:  the whole answer in two or three simple sentences
       ## Heading                section heading, as in a guide book
       # Step title              numbered step of a derivation (numbers restart after each heading)
       : maths                   one equation on its own line
       := maths                  a final result, shown in a box
       - bullet                  list item
       .                         a lone dot ends the numbered steps without a new heading
       any other line            a paragraph
       tip:   what the examiner wants to see */
  PS.essay = function (id, text) {
    const eqs = [];
    let idea = '', tip = '', body = '', steps = 0, n = 0, inStep = false, inList = false;
    const endList = () => { if (inList) { body += '</ul>'; inList = false; } };
    const endStep = () => { endList(); if (inStep) { body += '</li></ol>'; inStep = false; } };
    text.split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => {
      if (l.startsWith('idea: ')) { idea = l.slice(6); return; }
      if (l.startsWith('tip: ')) { tip = l.slice(5); return; }
      if (l.startsWith('## ')) { endStep(); n = 0; body += `<b class="np-h">${words(l.slice(3))}</b>`; return; }
      if (l.startsWith('# ')) {
        endList();
        body += `${inStep ? '</li>' : `<ol class="np-steps" start="${n + 1}" style="counter-reset:np ${n}">`}<li><b class="np-t">${words(l.slice(2))}</b>`;
        inStep = true; n++; steps++;
        return;
      }
      if (l === '.') { endStep(); return; }
      if (l.startsWith('- ')) { if (!inList) { body += '<ul>'; inList = true; } body += `<li>${words(l.slice(2))}</li>`; return; }
      endList();
      const eq = l.match(/^:(=?) (.+)$/);
      if (eq) { eqs.push(eq[2]); body += `<div class="np-eq${eq[1] ? ' np-res' : ''}">$$${display(eq[2])}$$</div>`; return; }
      body += `<p>${words(l)}</p>`;
    });
    endStep();
    PS.SOLVED[id] = {
      eqs, steps, long: true,
      before: PS.fixMath(`<div class="np essay">${idea ? `<p class="np-idea"><b>In simple words:</b> ${words(idea)}</p>` : ''}${body}</div>`),
      after: PS.fixMath(tip ? `<p class="np-tip"><b>For full marks:</b> ${words(tip)}</p>` : ''),
    };
  };
})();
