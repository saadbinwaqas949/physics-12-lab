/* Chapter 19 — Nuclear and Particle Physics */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw;
  PS.chapter(19).intro = R`<p>The nucleus is a hundred thousand times smaller than the atom, yet it holds nearly all the mass and an astonishing amount of energy. This chapter explains where that energy comes from (a little missing mass), how splitting heavy nuclei and joining light ones releases it, and how unstable nuclei decay at a rate no one can change.</p>`;

  /* nuclide data: [label, Z, A, atomic mass in u] */
  const NUC = [['²H (deuterium)', 1, 2, 2.014102], ['⁴He', 2, 4, 4.002603], ['⁷Li', 3, 7, 7.016004], ['¹²C', 6, 12, 12.0], ['¹⁶O', 8, 16, 15.994915], ['⁵⁶Fe', 26, 56, 55.934937], ['⁹⁰Sr', 38, 90, 89.907738], ['¹⁴¹Ba', 56, 141, 140.914411], ['²³⁵U', 92, 235, 235.043930], ['²³⁸U', 92, 238, 238.050788]];
  const mH = 1.007825, mn = 1.008665, uMeV = 931.5;
  const bea = (Z, A, M) => ((Z * mH + (A - Z) * mn - M) * uMeV) / A;

  PS.sim('binding', {
    title: 'Mass defect and the binding-energy curve',
    info: 'Pick a nucleus. The scales compare the mass of its separate protons and neutrons with the mass of the nucleus. The difference (mass defect) is the binding energy, by E = mc². Its position on the curve tells you whether fission or fusion can release energy.',
    h: 340,
    controls: [{ k: 'i', label: 'Nucleus', type: 'select', options: NUC.map((n, i) => [i, n[0]]), val: 5 }],
    draw(g, s, W, H) {
      const [n, Z, A, M] = NUC[s.i];
      const parts = Z * mH + (A - Z) * mn, dm = parts - M;
      s.dm = dm; s.BE = dm * uMeV; s.A = A; s.Z = Z; s.n = n;
      // balance
      const bx = W * 0.2, by = H * 0.42, tilt = 0.12;
      D.line(g, bx, by, bx, by + 80, C.fg2, 3); D.line(g, bx - 70, by - tilt * 70 * -1, bx + 70, by - tilt * 70, C.fg2, 3);
      D.rect(g, bx - 100, by + 8, 60, 6, C.fg2); D.rect(g, bx + 40, by - 24, 60, 6, C.fg2);
      for (let k = 0; k < Math.min(A, 24); k++) D.circle(g, bx - 92 + (k % 6) * 9, by - (Math.floor(k / 6)) * 9, 4, k < Math.min(Z, 12) ? C.rose : C.mut);
      D.circle(g, bx + 70, by - 40, 12 + Math.min(A, 60) * 0.12, C.signal);
      D.text(g, 'separate nucleons', bx - 70, by + 30, C.fg2, 11, 'center'); D.text(g, 'nucleus', bx + 70, by - 4, C.signal, 11, 'center');
      // curve
      const m = D.axes(g, { x: W * 0.46, y: 26, w: W * 0.5, h: H - 70 }, [0, 240], [0, 9.5], { xl: 'nucleon number A', yl: 'BE per nucleon (MeV)' });
      const pts = NUC.map((q) => [q[2], bea(q[1], q[2], q[3])]).sort((a, b) => a[0] - b[0]);
      // semi-empirical mass formula as a guide line (valid roughly for A > 10)
      const semf = (a) => { const z = a / (2 + 0.0154 * Math.pow(a, 2 / 3)); return (15.75 * a - 17.8 * Math.pow(a, 2 / 3) - (0.711 * z * (z - 1)) / Math.pow(a, 1 / 3) - (23.7 * (a - 2 * z) ** 2) / a) / a; };
      D.plot(g, m, (a) => Math.max(0, semf(a)), [8, 240], C.waveA(0.45), 1.6, 200, [4, 4]);
      pts.forEach((p) => D.circle(g, m.X(p[0]), m.Y(p[1]), 3.5, C.wave));
      D.circle(g, m.X(A), m.Y(bea(Z, A, M)), 7, null, C.signal, 2.5);
      D.text(g, 'fusion releases energy', m.X(10), m.Y(3.5), C.leaf, 11); D.text(g, 'fission releases energy →', m.X(140), m.Y(6.8), C.leaf, 11);
      D.text(g, '⁵⁶Fe: most stable', m.X(56), m.Y(9.25), C.mut, 10, 'center');
    },
    eq(s) { return [R`${s.n}: $Z=${s.Z}$, $N=${s.A - s.Z}$. Mass defect $\Delta m=Zm_H+Nm_n-M=${PS.num(s.dm, 4)}$ u`, { t: R`Binding energy $E=\Delta mc^2=${PS.num(s.dm, 4)}\times931.5=${PS.num(s.BE, 4)}$ MeV`, c: 'hi' }, R`Per nucleon: $${PS.num(s.BE / s.A, 3)}$ MeV`]; },
  });

  PS.sim('chain', {
    title: 'Chain reaction: will it fizzle or run away?',
    info: 'Fire one neutron into a lump of uranium-235. Each fission releases 2 or 3 neutrons. In a small lump many escape through the surface before causing another fission. Make the lump bigger and watch the reaction sustain itself, then grow.',
    h: 340,
    controls: [{ k: 'size', label: 'Size of the lump', min: 3, max: 11, step: 1, val: 6 }, { type: 'button', label: 'Fire a neutron', act: (s) => s.fire = true }],
    init(s) { s.nuc = null; s.neu = []; s.gen = []; s.fis = 0; },
    onChange(s) { s.nuc = null; },
    tick(s, dt) {
      const W = s.W, H = s.H, cx = W * 0.33, cy = H / 2, R0 = Math.min(H * 0.45, W * 0.3);
      if (!s.nuc) { s.nuc = []; s.neu = []; s.fis = 0; s.hist = []; const r = (s.size / 11) * R0; const sp = 15; for (let x = -r; x <= r; x += sp) for (let y = -r; y <= r; y += sp) if (x * x + y * y <= r * r) s.nuc.push({ x: cx + x, y: cy + y, ok: true }); s.r = r; }
      if (s.fire) { s.fire = false; s.neu.push({ x: cx - s.r - 30, y: cy, vx: 120, vy: 0 }); }
      const live = [];
      for (const n of s.neu) {
        n.x += n.vx * dt; n.y += n.vy * dt;
        if (Math.hypot(n.x - cx, n.y - cy) > s.r + 60) continue;
        let hit = null; for (const u of s.nuc) if (u.ok && Math.abs(u.x - n.x) < 5 && Math.abs(u.y - n.y) < 5) { hit = u; break; }
        if (hit) { hit.ok = false; hit.flash = 0.4; s.fis++; const k = Math.random() < 0.5 ? 2 : 3; for (let j = 0; j < k; j++) { const a = Math.random() * 6.283; live.push({ x: hit.x, y: hit.y, vx: Math.cos(a) * 120, vy: Math.sin(a) * 120 }); } }
        else live.push(n);
      }
      s.neu = live.slice(0, 600);
      s.nuc.forEach((u) => { if (u.flash) u.flash = Math.max(0, u.flash - dt); });
      s.hist.push(s.neu.length); if (s.hist.length > 300) s.hist.shift();
    },
    draw(g, s, W, H) {
      if (!s.nuc) return;
      const cx = W * 0.33, cy = H / 2;
      D.circle(g, cx, cy, s.r + 8, null, C.line2, 1);
      s.nuc.forEach((u) => D.circle(g, u.x, u.y, u.flash ? 7 : 4, u.ok ? C.violetA(0.8) : u.flash ? C.signal : 'rgba(80,90,120,.35)'));
      s.neu.forEach((n) => D.circle(g, n.x, n.y, 2, C.wave));
      const m = D.axes(g, { x: W * 0.68, y: 30, w: W * 0.28, h: H - 70 }, [0, 300], [0, Math.max(10, ...s.hist) * 1.1], { title: 'free neutrons', xl: 'time' });
      D.plot(g, m, s.hist.map((v, i) => [i, v]), null, C.wave, 2);
    },
    eq(s) { const used = s.nuc ? s.nuc.length : 0; return [R`Fissions so far: ${s.fis} of ${used} nuclei`, { t: s.size <= 4 ? 'Small lump (sub-critical): most neutrons escape, the reaction dies out' : s.size <= 7 ? 'Around critical size: on average about one neutron per fission causes another' : 'Large lump (super-critical): each fission triggers more than one more, the reaction grows rapidly', c: 'hi' }, R`Each fission of U-235 releases about 200 MeV`]; },
  });

  PS.sim('fusion', {
    title: 'Fusion: climbing the Coulomb hill',
    info: 'Two hydrogen nuclei repel each other strongly. They fuse only if they get close enough for the strong nuclear force to take over. Raise the temperature to see what fraction of nuclei are fast enough.',
    h: 320,
    controls: [{ k: 'lT', label: 'Temperature (log)', min: 4, max: 9, step: 0.05, val: 7.2, unit: '' }],
    tick() {},
    draw(g, s, W, H) {
      const T = Math.pow(10, s.lT); s.T = T;
      const m = D.axes(g, { x: 50, y: 24, w: W * 0.55, h: H - 64 }, [0, 10], [-1.2, 1.2], { xl: 'separation (fm)', yl: 'potential energy' });
      D.plot(g, m, (r) => (r < 2.5 ? -1 : 2.5 / r * 0.9), [0.05, 10], C.signal, 2.4, 300);
      D.text(g, 'Coulomb barrier ≈ 0.4 MeV', m.X(2.7), m.Y(0.95), C.signal, 11);
      D.text(g, 'strong force well', m.X(0.3), m.Y(-1) + 14, C.leaf, 11);
      const kT = (1.38e-23 * T) / 1.6e-13; // MeV
      D.line(g, m.X(0), m.Y(Math.min(1.1, kT * 2.25)), m.X(10), m.Y(Math.min(1.1, kT * 2.25)), C.wave, 1.4, [5, 4]);
      D.text(g, 'typical thermal energy', m.X(6), m.Y(Math.min(1.1, kT * 2.25)) - 8, C.wave, 11);
      // particles
      const x = W * 0.8, sep = 70 - Math.min(60, (s.lT - 4) * 14) * (0.5 + 0.5 * Math.sin(s.t * 2));
      D.circle(g, x - sep / 2, H / 2, 10, C.rose); D.circle(g, x + sep / 2, H / 2, 10, C.rose);
      if (s.lT > 7) { g.fillStyle = `rgba(255,220,140,${Math.min(0.8, (s.lT - 7) * 0.4) * (sep < 20 ? 1 : 0)})`; g.beginPath(); g.arc(x, H / 2, 30, 0, 6.283); g.fill(); }
    },
    eq(s) { const kT = (1.38e-23 * s.T) / 1.6e-13; return [R`$T=${PS.sci(s.T)}$ K, $kT\approx${PS.sci(kT * 1e6)}$ eV`, { t: s.lT < 6.5 ? 'Far too cold: almost no nuclei can approach closely' : s.lT < 7.5 ? 'Sun-core temperatures (~10⁷ K): a tiny fraction fuse, helped by quantum tunnelling' : 'Very hot plasma: fusion is rapid', c: 'hi' }, R`$^2_1\text{H}+{}^3_1\text{H}\to{}^4_2\text{He}+{}^1_0n+17.6$ MeV`]; },
  });

  PS.sim('decay', {
    title: 'Radioactive decay: random for one, predictable for many',
    info: 'Each square is a nucleus. Every tick each undecayed nucleus has the same small chance of decaying. You cannot tell which will go next, yet half are gone after every half-life.',
    h: 340,
    controls: [{ k: 'T', label: 'Half-life', min: 1, max: 8, step: 0.5, val: 3, unit: 's' }, { k: 'N0', label: 'Number of nuclei', min: 100, max: 900, step: 100, val: 400 }, { type: 'button', label: 'Start again', act: (s) => (s.n = null) }],
    init(s) { s.n = null; },
    onChange(s) { s.n = null; },
    tick(s, dt) {
      if (!s.n) { s.n = new Array(s.N0).fill(1); s.t0 = s.t; s.hist = [[0, s.N0]]; s.counts = []; s.cnt = 0; s.ct = 0; }
      const lam = Math.LN2 / s.T, p = 1 - Math.exp(-lam * dt);
      let d = 0; for (let i = 0; i < s.n.length; i++) if (s.n[i] === 1 && Math.random() < p) { s.n[i] = 0.99; d++; }
      for (let i = 0; i < s.n.length; i++) if (s.n[i] < 1 && s.n[i] > 0) s.n[i] = Math.max(0, s.n[i] - dt * 2);
      s.cnt += d; s.ct += dt; if (s.ct >= 0.5) { s.counts.push(s.cnt / s.ct); if (s.counts.length > 30) s.counts.shift(); s.cnt = 0; s.ct = 0; }
      const left = s.n.filter((v) => v === 1).length; s.left = left;
      const tt = s.t - s.t0; if (tt - s.hist[s.hist.length - 1][0] > 0.1) s.hist.push([tt, left]);
    },
    draw(g, s, W, H) {
      if (!s.n) return;
      const cols = Math.ceil(Math.sqrt(s.N0 * 1.2)), sz = Math.min((W * 0.42) / cols, (H - 30) / Math.ceil(s.N0 / cols));
      s.n.forEach((v, i) => { const x = 12 + (i % cols) * sz, y = 14 + Math.floor(i / cols) * sz; g.fillStyle = v === 1 ? C.signal : v > 0 ? `rgba(255,255,255,${v})` : 'rgba(60,70,100,.5)'; g.fillRect(x, y, sz - 1.2, sz - 1.2); });
      const tmax = 5 * s.T, m = D.axes(g, { x: W * 0.52, y: 26, w: W * 0.44, h: H - 70 }, [0, tmax], [0, s.N0 * 1.05], { xl: 'time (s)', yl: 'N', title: 'undecayed nuclei' });
      D.plot(g, m, (t) => s.N0 * Math.pow(0.5, t / s.T), [0, tmax], C.waveA(0.5), 1.4, 200, [4, 4]);
      D.plot(g, m, s.hist, null, C.signal, 2.2);
      for (let k = 1; k <= 4; k++) { D.line(g, m.X(k * s.T), m.Y(0), m.X(k * s.T), m.Y(s.N0 / Math.pow(2, k)), C.mut, 1, [2, 3]); D.text(g, `${k}T½`, m.X(k * s.T), H - 30, C.mut, 10, 'center'); }
    },
    eq(s) { const lam = Math.LN2 / s.T; const A = (s.counts && s.counts.length) ? s.counts[s.counts.length - 1] : 0; return [R`Decay constant $\lambda=\dfrac{0.693}{T_{1/2}}=${PS.num(lam, 3)}$ s$^{-1}$`, R`Undecayed: $N=${s.left ?? s.N0}$; theory $N=N_0(\tfrac12)^{t/T_{1/2}}$`, { t: R`Activity now ≈ ${PS.num(A, 3)} decays/s; expected $A=\lambda N=${PS.num(lam * (s.left ?? s.N0), 3)}$. Notice the random fluctuation.`, c: 'hi' }]; },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(19, [
    {
      id: '19.1', mins: 15,
      hook: R`Weigh a helium nucleus and then weigh its two protons and two neutrons separately. The nucleus is lighter. The missing mass has become the energy that holds it together.`,
      body: R`
<h2>Inside the nucleus</h2>
<p>A nucleus is written $^A_ZX$: $Z$ is the atomic number (protons), $A$ the mass number (protons + neutrons, together called <b>nucleons</b>), and $N=A-Z$ the number of neutrons. Nuclear masses are measured in <b>atomic mass units</b>: $1\ \text{u}=1.66\times10^{-27}$ kg (one twelfth of the mass of a carbon-12 atom).</p>

<h2>Mass–energy equivalence</h2>
<p>Einstein showed that mass and energy are interchangeable: $E=mc^2$. A small mass corresponds to a huge energy because $c^2=9\times10^{16}$ m² s⁻². The energy equivalent of 1 u is</p>
$$E=(1.66\times10^{-27})(3\times10^8)^2=1.49\times10^{-10}\ \text{J}=931.5\ \text{MeV}$$

<h2>Mass defect and binding energy</h2>
<p>The mass of a nucleus is always <b>less</b> than the total mass of its separate protons and neutrons. The difference is the <b>mass defect</b>:</p>
$$\Delta m=Zm_p+Nm_n-m_{nucleus}$$
<p>When nucleons come together to form a nucleus, this mass is converted into energy and released. To break the nucleus back into separate nucleons, the same energy must be supplied. This is the <b>binding energy</b>:</p>
$$\text{B.E.}=\Delta m\,c^2\quad\text{or}\quad\text{B.E. (MeV)}=\Delta m(\text{u})\times931.5$$

<div class="example"><div class="ex-q"><b>Worked example (book NP 19.1).</b> Find the mass defect and binding energy of a deuteron. $m_d=3.3435\times10^{-27}$ kg, $m_p=1.6726\times10^{-27}$ kg, $m_n=1.6749\times10^{-27}$ kg.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$\Delta m=(1.6726+1.6749-3.3435)\times10^{-27}=0.0040\times10^{-27}=4.0\times10^{-30}$ kg.</p><p>$E=\Delta mc^2=4.0\times10^{-30}\times9\times10^{16}=3.6\times10^{-13}$ J $=\dfrac{3.6\times10^{-13}}{1.6\times10^{-13}}\approx2.2$ MeV.</p></div></details></div>

<h2>Binding energy per nucleon</h2>
<p>Bigger nuclei have more binding energy simply because they have more nucleons. A fairer measure of stability is the <b>binding energy per nucleon</b>, B.E./A: the average energy needed to remove one nucleon. The higher it is, the more tightly bound and stable the nucleus.</p>

<div data-sim="binding"></div>

<h3>Reading the curve</h3>
<ul>
<li>B.E./A rises steeply for light nuclei (²H only 1.1 MeV), with a sharp peak at ⁴He (7.07 MeV), which is unusually stable.</li>
<li>It reaches a maximum of about 8.8 MeV near A ≈ 56 (iron and nickel): the most stable nuclei. Medium-mass nuclei have the greatest B.E. per nucleon.</li>
<li>Beyond that it decreases slowly to about 7.6 MeV for uranium, because the growing electrostatic repulsion between many protons loosens the nucleus.</li>
<li><b>Fission:</b> splitting a heavy nucleus (A ≈ 235) into two medium ones moves the nucleons up the curve to higher B.E./A, so energy is released.</li>
<li><b>Fusion:</b> joining very light nuclei into a heavier one (up to iron) also moves up the curve and releases energy, even more per nucleon.</li>
</ul>`,
      keyEq: [[R`\Delta m=Zm_p+Nm_n-m_{nuc}`, 'mass defect'], [R`\text{B.E.}=\Delta mc^2`, 'binding energy'], [R`1\ \text{u}=931.5\ \text{MeV}`, 'energy of 1 u']],
      exam: ['CQ 19.1: define mass defect and binding energy, and explain the B.E. per nucleon curve. Sketch the curve with He-4 peak and Fe-56 maximum.', 'CQ 19.4: why very light and very heavy nuclei are less stable, and how fusion/fission of them releases energy.', 'SAQ 19.1 and NP 19.1 (deuteron).'],
      check: [
        { q: 'The mass of a nucleus is always', o: ['equal to the sum of its nucleon masses', 'greater than the sum of its nucleon masses', 'less than the sum of its nucleon masses', 'an integral number of proton masses'], a: 2, why: 'The mass defect has been released as binding energy.' },
        { q: 'Binding energy per nucleon is greatest for', o: ['very light nuclei', 'medium-mass nuclei (A ≈ 56)', 'very heavy nuclei', 'hydrogen'], a: 1, why: 'The curve peaks near iron-56.' },
        { q: 'The energy equivalent of 1 u is about', o: ['931.5 eV', '931.5 keV', '931.5 MeV', '1.66 MeV'], a: 2, why: '1.66 × 10⁻²⁷ kg × c² = 931.5 MeV.' },
      ],
    },
    {
      id: '19.2', mins: 14,
      hook: R`One slow neutron hits a uranium-235 nucleus, which wobbles and splits in two, releasing about 200 MeV and two or three more neutrons. Those neutrons can split more nuclei. That is a chain reaction.`,
      body: R`
<h2>Nuclear fission</h2>
<p><b>Nuclear fission</b> is the splitting of a heavy nucleus into two medium-sized nuclei (fission fragments), with the release of energy and a few neutrons. It was discovered by Hahn and Strassmann in 1938. A typical reaction:</p>
$$^1_0n+{}^{235}_{92}\text{U}\to{}^{236}_{92}\text{U}^*\to{}^{141}_{56}\text{Ba}+{}^{92}_{36}\text{Kr}+3\,{}^1_0n+\text{energy}$$
<p>The uranium-236 formed is unstable and splits almost at once. Slow (thermal) neutrons are the most effective at causing U-235 to split.</p>

<h3>Where the energy comes from</h3>
<p>The products are medium-mass nuclei with higher binding energy per nucleon (≈ 8.5 MeV) than uranium (≈ 7.6 MeV). The total mass of the products is less than that of the reactants; this mass difference appears as energy, about <b>200 MeV per fission</b>. Most of it appears as kinetic energy of the fission fragments, which is ultimately converted to heat as they collide with surrounding atoms. The rest is in neutrons and gamma rays.</p>
<p>Compare: burning one carbon atom releases about 4 eV. Fission of one uranium nucleus releases about 200 MeV, some fifty million times more. One kilogram of U-235 gives roughly the same energy as burning 3 million kilograms of coal.</p>

<h2>Chain reaction</h2>
<p>Each fission releases 2 or 3 neutrons. If at least one of them goes on to cause another fission, the reaction sustains itself: a <b>chain reaction</b>. If more than one does, the number of fissions multiplies each generation and the reaction grows explosively.</p>
<ul>
<li><b>Controlled chain reaction:</b> on average exactly one neutron from each fission causes another fission, so the rate stays steady. Energy is released at a constant rate (as in a nuclear power station).</li>
<li><b>Uncontrolled chain reaction:</b> more than one neutron per fission causes further fission; the rate grows extremely fast and an enormous energy is released in a fraction of a second (as in an atomic bomb).</li>
</ul>

<h2>Critical mass</h2>
<p>Neutrons produced near the surface of a lump may escape without causing fission. In a small lump, too many escape and the chain dies out. Surface area grows more slowly than volume, so a bigger lump loses a smaller fraction of its neutrons. The <b>critical mass</b> is the minimum mass of fissile material in which a chain reaction is self-sustaining.</p>
<ul><li>Below critical mass (sub-critical): the reaction dies out.</li><li>At critical mass: it sustains itself steadily.</li><li>Above critical mass (super-critical): it grows rapidly.</li></ul>

<div data-sim="chain"></div>

<h3>Natural uranium as fuel</h3>
<p>Natural uranium is 99.3% U-238 and only 0.7% U-235. U-238 does not undergo fission with slow neutrons and tends to absorb neutrons, so a chain reaction is hard to sustain. Uranium is therefore <b>enriched</b> (the proportion of U-235 increased to about 3%) before use as fuel.</p>`,
      keyEq: [[R`n+{}^{235}\text{U}\to\text{Ba}+\text{Kr}+3n+200\ \text{MeV}`, 'typical fission']],
      exam: ['CQ 19.2: what is nuclear fission; explain critical mass and the chain reaction (with a branching diagram).', 'SAQ 19.8: controlled vs uncontrolled chain reaction.', 'MCQ: K.E. of fission fragments is ultimately converted to heat.'],
      check: [
        { q: 'About how much energy is released in the fission of one U-235 nucleus?', o: ['4 eV', '200 eV', '200 keV', '200 MeV'], a: 3, why: 'Mass defect of the reaction ≈ 0.2 u.' },
        { q: 'In a controlled chain reaction, on average each fission causes', o: ['no further fission', 'exactly one further fission', 'two further fissions', 'three further fissions'], a: 1, why: 'That keeps the rate constant.' },
        { q: 'Fission releases energy because the fragments have', o: ['lower binding energy per nucleon than uranium', 'higher binding energy per nucleon than uranium', 'more protons than uranium', 'zero binding energy'], a: 1, why: 'Moving up the B.E./A curve releases energy.' },
      ],
    },
    { id: '19.3', body: R`<p>A nuclear power station controls a fission chain reaction in a reactor core: fuel rods of enriched uranium, a moderator (graphite or water) to slow neutrons, control rods (boron or cadmium) to absorb excess neutrons, a coolant to carry heat to a heat exchanger that makes steam for turbines, and thick concrete shielding. The board has removed this topic from the exam.</p>` },
    {
      id: '19.4', mins: 12,
      hook: R`Every second the Sun turns about 4 million tonnes of its mass into energy by fusing hydrogen into helium. Fusion powers the stars.`,
      body: R`
<h2>Nuclear fusion</h2>
<p><b>Nuclear fusion</b> is the process in which two light nuclei combine to form a heavier nucleus, releasing energy. Example (deuterium–tritium):</p>
$$^2_1\text{H}+{}^3_1\text{H}\to{}^4_2\text{He}+{}^1_0n+17.6\ \text{MeV}$$
<p>The product nucleus (helium-4) has a much higher binding energy per nucleon than the light nuclei, so the total mass decreases and the mass difference appears as energy. The total number of nucleons stays the same (here 5 on each side); so does total charge.</p>
<p>Per nucleon, fusion releases more energy than fission: 17.6 MeV shared among 5 nucleons ≈ 3.5 MeV/nucleon, against ≈ 0.85 MeV/nucleon for uranium fission.</p>

<h2>Why fusion is hard</h2>
<p>Nuclei are positively charged and repel each other. To fuse, they must approach within about $10^{-15}$ m, where the short-range attractive strong nuclear force takes over. Overcoming this <b>Coulomb barrier</b> requires them to collide at enormous speeds, which means temperatures of about $10^7$ to $10^8$ K. At such temperatures matter is a fully ionised gas called plasma. The plasma must also be dense enough and held together long enough for many collisions. That is why fusion is also called a <b>thermonuclear reaction</b>.</p>
<ul><li>Very high temperature (to give nuclei enough K.E.).</li><li>High density / pressure (so collisions are frequent).</li><li>Confinement for long enough (no material container survives contact with the plasma; magnetic fields are used in tokamaks).</li></ul>

<div data-sim="fusion"></div>

<h2>Energy in the Sun</h2>
<p>In the Sun's core ($T\approx1.5\times10^7$ K, enormous pressure from gravity), hydrogen nuclei fuse in a series of steps (the proton–proton chain) whose overall result is</p>
$$4\,{}^1_1\text{H}\to{}^4_2\text{He}+2\,{}^0_{+1}e+2\nu+26.7\ \text{MeV}$$
<p>Four protons become one helium nucleus; the 0.7% of mass lost becomes the energy that eventually reaches us as sunlight.</p>

<h3>Why fusion reactors would be attractive</h3>
<p>Fuel (deuterium) is abundant in seawater; no long-lived radioactive waste like spent fission fuel; no runaway chain reaction is possible (the plasma simply cools if disturbed); more energy per kilogram of fuel; no greenhouse gases.</p>`,
      keyEq: [[R`^2_1\text{H}+{}^3_1\text{H}\to{}^4_2\text{He}+n+17.6\ \text{MeV}`, 'D–T fusion'], [R`4\,{}^1_1\text{H}\to{}^4_2\text{He}+\text{energy}`, 'Sun (overall)']],
      exam: ['CRQ 19.5: factors making fusion difficult (Coulomb repulsion → need ~10⁷ K, density, confinement).', 'MCQ: in fusion, the number of nucleons remains unchanged.'],
      check: [
        { q: 'What remains unchanged in a fusion reaction?', o: ['total mass', 'number of nucleons', 'temperature', 'binding energy per nucleon'], a: 1, why: 'Nucleons are rearranged, not created or destroyed; mass decreases.' },
        { q: 'Fusion requires very high temperatures because', o: ['nuclei must overcome their electrostatic repulsion', 'neutrons must be slowed down', 'electrons must be removed', 'the strong force is repulsive'], a: 0, why: 'Only very fast nuclei get close enough for the strong force to act.' },
      ],
    },
    {
      id: '19.5', mins: 16,
      hook: R`No one can predict when a particular radioactive nucleus will decay. Yet for a large sample, exactly half will have decayed after one half-life, every time. Randomness, at scale, becomes a clock.`,
      body: R`
<h2>Radioactive decay is spontaneous and random</h2>
<ul>
<li><b>Spontaneous:</b> decay is not affected by temperature, pressure, chemical combination or any external condition.</li>
<li><b>Random:</b> each nucleus has a fixed probability of decaying in a given time, but it is impossible to predict which nucleus will decay next or when. Evidence: the count rate from a radioactive source fluctuates randomly about an average value.</li>
</ul>

<h2>Activity and decay constant</h2>
<p>The <b>activity</b> $A$ of a sample is the number of nuclei decaying per second. Its SI unit is the <b>becquerel</b> (Bq), one decay per second. Because each nucleus has the same probability of decay, the activity is proportional to the number $N$ of undecayed nuclei:</p>
$$A=\frac{\Delta N}{\Delta t}=-\lambda N$$
<p>(the minus sign shows $N$ decreases). The <b>decay constant</b> $\lambda$ is the probability that a given nucleus decays per unit time, unit s$^{-1}$.</p>

<h2>Exponential decay</h2>
<p>Since the rate of decay is proportional to the amount present, the decay is exponential:</p>
$$N=N_0e^{-\lambda t}$$
<p>The same law applies to the activity ($A=A_0e^{-\lambda t}$) and to the count rate measured by a detector.</p>

<h2>Half-life</h2>
<p>The <b>half-life</b> $T_{1/2}$ is the time in which half of the undecayed nuclei in a sample decay (equivalently, the time for the activity to fall to half). Setting $N=N_0/2$ at $t=T_{1/2}$:</p>
$$\frac12=e^{-\lambda T_{1/2}}\Rightarrow\lambda T_{1/2}=\ln2\Rightarrow\boxed{T_{1/2}=\frac{0.693}{\lambda}}$$
<p>Half-life and decay constant are inversely related: if the probability of decay per unit time doubles, the half-life is halved, not doubled.</p>

<div data-sim="decay"></div>

<h2>Number of half-lives</h2>
<p>After 1 half-life, $\tfrac12$ remains; after 2, $\tfrac14$; after $n$ half-lives,</p>
$$N=N_0\left(\frac12\right)^n,\qquad n=\frac{t}{T_{1/2}}$$
<p>After 4 half-lives $\tfrac1{16}$ (6.25%) remains and 93.75% has decayed. Decayed amount $=N_0-N$.</p>
<div class="table-wrap"><table><tr><th>Half-lives passed</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>Fraction left</td><td>1</td><td>1/2</td><td>1/4</td><td>1/8</td><td>1/16</td><td>1/32</td></tr><tr><td>Percentage left</td><td>100</td><td>50</td><td>25</td><td>12.5</td><td>6.25</td><td>3.125</td></tr></table></div>
<p>Examples: iodine-131, 8 days; strontium-90, 28 years; carbon-14, 5730 years; uranium-238, 4.5 billion years.</p>

<div class="example"><div class="ex-q"><b>Worked example (book NP 19.3).</b> The half-life of krypton is 3.16 minutes. How much of a 40 g sample remains after 12.64 minutes?</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$n=12.64/3.16=4$ half-lives. $N=40\times(\tfrac12)^4=40/16=2.5$ g.</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> A source has activity $10\times10^4$ Bq and half-life 20 minutes. What is its activity after one hour?</div>
<details><summary>Show solution</summary><div class="ex-a"><p>1 hour $=3$ half-lives. $A=10\times10^4\times\tfrac18=1.25\times10^4$ Bq.</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 19.2).</b> The decay constant of strontium is $1.99\times10^{-5}$ s$^{-1}$. Find its half-life.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$T_{1/2}=0.693/1.99\times10^{-5}=3.48\times10^4$ s $=9.7$ hours.</p></div></details></div>`,
      keyEq: [[R`A=-\lambda N`, 'activity'], [R`N=N_0e^{-\lambda t}`, 'exponential decay'], [R`T_{1/2}=\frac{0.693}{\lambda}`, 'half-life'], [R`N=N_0\left(\tfrac12\right)^{t/T_{1/2}}`, 'after n half-lives']],
      exam: ['CQ 19.6: define half-life; derive the relation between number of half-lives and time; calculate remaining and decayed amounts.', 'SAQs 19.2, 19.3, 19.7; CRQs 19.3, 19.4; NPs 19.2–19.4; MCQ 19.1 (1/16 left after 2 h → T½ = 30 min).'],
      check: [
        { q: 'If 1/16 of a radioactive sample remains after 2 hours, its half-life is', o: ['15 min', '30 min', '45 min', '60 min'], a: 1, why: '1/16 = (½)⁴, so 4 half-lives in 2 h.' },
        { q: 'If the decay constant of a nuclide is doubled, its half-life', o: ['doubles', 'halves', 'stays the same', 'becomes four times'], a: 1, why: 'T½ = 0.693/λ.' },
        { q: 'The SI unit of activity is the', o: ['curie', 'becquerel', 'sievert', 'gray'], a: 1, why: '1 Bq = 1 decay per second.' },
      ],
    },
    { id: '19.6', body: R`<p>A tracer is a compound containing a radioactive isotope (e.g. iodine-131, technetium-99m) that can be followed through the body, a plant or a pipeline by detecting its radiation. The board has removed this topic from the exam.</p>` },
    { id: '19.7', body: R`<p>When a particle meets its antiparticle (e.g. an electron and a positron), both disappear and their mass becomes energy, usually two gamma-ray photons travelling in opposite directions, each of 0.511 MeV for an electron–positron pair. Removed from the exam.</p>` },
  ]);

  PS.addFormulas(19, [
    { name: 'Mass–energy', tex: R`E=mc^2,\ 1\ \text{u}=931.5\ \text{MeV}`, topic: '19.1' },
    { name: 'Mass defect', tex: R`\Delta m=Zm_p+Nm_n-m_{nuc}`, topic: '19.1' },
    { name: 'Binding energy', tex: R`\text{B.E.}=\Delta mc^2`, topic: '19.1' },
    { name: 'Activity', tex: R`A=-\lambda N`, topic: '19.5' },
    { name: 'Decay law', tex: R`N=N_0e^{-\lambda t}`, topic: '19.5' },
    { name: 'Half-life', tex: R`T_{1/2}=\dfrac{0.693}{\lambda}`, topic: '19.5' },
    { name: 'After n half-lives', tex: R`N=N_0\left(\tfrac12\right)^n,\ n=\dfrac{t}{T_{1/2}}`, topic: '19.5' },
  ]);
})();
