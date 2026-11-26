/* Chapter 18 — Quantum Physics */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw, K = PS.K;
  PS.chapter(18).intro = R`<p>Around 1900 physics hit experiments it could not explain: the glow of hot objects, light knocking electrons out of metal, X-rays bouncing off electrons. The answers all had the same shape: energy comes in lumps (quanta), light behaves like particles called photons, and particles such as electrons behave like waves. Welcome to quantum physics.</p>`;

  /* 18.1 photon energy across the spectrum */
  PS.sim('photon', {
    title: 'How much energy does one photon carry?',
    info: 'Slide across the electromagnetic spectrum. Shorter wavelength means higher frequency and more energy per photon. The lamp panel counts how many photons a lamp emits every second.',
    h: 300,
    controls: [{ k: 'lg', label: 'Wavelength (log scale)', min: -12, max: -3, step: 0.02, val: -6.3 }, { k: 'P', label: 'Lamp power', min: 1, max: 100, step: 1, val: 10, unit: 'W' }],
    draw(g, s, W, H) {
      const lam = Math.pow(10, s.lg); s.lam = lam;
      const x0 = 30, w = W - 60, y = 70;
      const bands = [[-12, -11, 'γ-rays'], [-11, -8, 'X-rays'], [-8, -6.42, 'UV'], [-6.42, -6.1, ''], [-6.1, -3.3, 'infrared'], [-3.3, -3, 'micro']];
      bands.forEach(([a, b, n]) => { const xa = x0 + ((a + 12) / 9) * w, xb = x0 + ((b + 12) / 9) * w; D.rect(g, xa, y - 18, xb - xa, 36, n ? C.violetA(0.12 + (a + 12) * 0.01) : null, C.line2, 1); if (n) D.text(g, n, (xa + xb) / 2, y - 30, C.mut, 11, 'center'); });
      for (let i = 0; i < 60; i++) { const l = 380 + i * 6.7; const xa = x0 + ((Math.log10(l * 1e-9) + 12) / 9) * w; g.fillStyle = D.wl(l); g.fillRect(xa, y - 18, 1.6, 36); }
      D.text(g, 'visible', x0 + ((-6.25 + 12) / 9) * w, y + 30, C.fg2, 11, 'center');
      const px = x0 + ((s.lg + 12) / 9) * w; D.line(g, px, y - 26, px, y + 26, '#fff', 2);
      // photon "packet" drawing: shorter λ -> more wiggles
      const ny = H * 0.68, wig = Math.min(40, Math.max(2, 14 + (-6.3 - s.lg) * 5));
      g.beginPath(); for (let x = 0; x <= 200; x++) { const env = Math.exp(-((x - 100) ** 2) / 1600); g.lineTo(W / 2 - 100 + x, ny - 26 * env * Math.sin((x / 200) * wig * Math.PI)); } g.strokeStyle = lam > 380e-9 && lam < 780e-9 ? D.wl(lam * 1e9) : C.signal; g.lineWidth = 2.2; g.stroke();
      D.text(g, 'one photon (a wave packet carrying E = hf)', W / 2, ny + 40, C.mut, 11, 'center');
    },
    eq(s) {
      const f = K.c / s.lam, E = K.h * f;
      return [R`$\lambda=${PS.sci(s.lam)}$ m, $f=\dfrac{c}{\lambda}=${PS.sci(f)}$ Hz`, { t: R`$E=hf=\dfrac{hc}{\lambda}=${PS.sci(E)}$ J $=${PS.sci(E / K.e)}$ eV`, c: 'hi' }, R`Momentum $p=\dfrac{E}{c}=\dfrac{h}{\lambda}=${PS.sci(K.h / s.lam)}$ N s`, R`Photons per second from a ${s.P} W lamp at this λ: $n=\dfrac{P}{E}=${PS.sci(s.P / E)}$`];
    },
  });

  /* 18.2 photoelectric effect */
  const METALS = { Cs: 2.1, Na: 2.28, K: 2.3, Zn: 4.3, W: 4.54, Cu: 4.7 };
  PS.sim('photoel', {
    title: 'Photoelectric effect lab',
    info: 'Shine light on a metal plate. Below the threshold frequency nothing happens however bright the light. Above it, electrons fly off at once; brighter light gives more electrons, bluer light gives faster ones. Raise the stopping voltage until the current just stops.',
    h: 340,
    controls: [
      { k: 'metal', label: 'Metal', type: 'select', options: Object.keys(METALS).map((m) => [m, `${m} (φ = ${METALS[m]} eV)`]), val: 'Na' },
      { k: 'lam', label: 'Wavelength λ', min: 150, max: 700, step: 5, val: 400, unit: 'nm' },
      { k: 'I', label: 'Intensity (brightness)', min: 0, max: 100, step: 5, val: 50, unit: '%' },
      { k: 'Vs', label: 'Reverse (stopping) voltage', min: 0, max: 6, step: 0.05, val: 0, unit: 'V' },
    ],
    init(s) { s.el = []; },
    tick(s, dt) {
      const Eph = 1240 / s.lam, phi = METALS[s.metal], KE = Eph - phi;
      s.KE = KE;
      const W = s.W, H = s.H, px = W * 0.12, cx = W * 0.5;
      if (KE > 0 && Math.random() < (s.I / 100) * 0.9) for (let k = 0; k < Math.ceil(s.I / 35); k++) { const v0 = Math.sqrt(KE * Math.random()) * 140; s.el.push({ x: px + 8, y: H * 0.25 + Math.random() * H * 0.4, vx: v0, vy: (Math.random() - 0.5) * 20 }); }
      s.hits = (s.hits || 0) * 0.97;
      s.el.forEach((e) => { e.vx -= s.Vs * 140 * 140 * dt / (2 * 0.5 * (cx - px)) * 1.0; e.x += e.vx * dt; e.y += e.vy * dt; if (e.x > cx - 6) { e.dead = 1; s.hits += 1; } if (e.x < px) e.dead = 1; });
      s.el = s.el.filter((e) => !e.dead).slice(-300);
    },
    draw(g, s, W, H) {
      const px = W * 0.12, cx = W * 0.5;
      D.rect(g, px - 8, H * 0.2, 10, H * 0.5, '#9AA5C2'); D.text(g, s.metal, px - 3, H * 0.2 - 12, C.fg2, 12, 'center');
      D.rect(g, cx - 4, H * 0.2, 8, H * 0.5, C.line2); D.text(g, 'collector', cx, H * 0.2 - 12, C.mut, 11, 'center');
      const col = s.lam >= 380 && s.lam <= 700 ? D.wl(s.lam, 0.25 + 0.6 * (s.I / 100)) : `rgba(180,150,255,${0.2 + 0.5 * (s.I / 100)})`;
      g.fillStyle = col; g.beginPath(); g.moveTo(W * 0.02, 10); g.lineTo(W * 0.1, 10); g.lineTo(px, H * 0.7); g.lineTo(px, H * 0.2); g.closePath(); g.fill();
      s.el.forEach((e) => D.circle(g, e.x, e.y, 2.5, C.wave));
      // ammeter
      const cur = Math.min(99, s.hits * 0.8);
      D.text(g, `current ∝ ${cur.toFixed(0)}`, (px + cx) / 2, H * 0.8, cur > 0.5 ? C.leaf : C.mut, 13, 'center', 'middle', '600');
      // KE vs f graph
      const m = D.axes(g, { x: W * 0.6, y: 26, w: W * 0.36, h: H - 70 }, [0, 2e15], [-5, 5], { xl: 'f (Hz)', yl: 'K.E.max (eV)', title: 'K.E.max against frequency' });
      const phi = METALS[s.metal];
      D.plot(g, m, (f) => (K.h * f) / K.e - phi, [0, 2e15], C.waveA(0.4), 1.4, 50, [4, 4]);
      D.plot(g, m, (f) => Math.max(0, (K.h * f) / K.e - phi), [(phi * K.e) / K.h, 2e15], C.wave, 2.4, 50);
      const f = K.c / (s.lam * 1e-9); D.circle(g, m.X(f), m.Y(Math.max(0, s.KE)), 5, C.signal);
      D.text(g, 'f₀', m.X((phi * K.e) / K.h), m.Y(0) + 12, C.leaf, 11, 'center');
    },
    eq(s) {
      const Eph = 1240 / s.lam, phi = METALS[s.metal], f0 = (phi * K.e) / K.h;
      const lines = [R`Photon energy $hf=\dfrac{hc}{\lambda}=${PS.num(Eph, 3)}$ eV; work function $\phi=${phi}$ eV; threshold $f_0=\phi/h=${PS.sci(f0)}$ Hz`];
      if (s.KE <= 0) lines.push({ t: R`$hf<\phi$: no electrons at any intensity`, c: 'bad' });
      else { lines.push({ t: R`$K.E._{max}=hf-\phi=${PS.num(s.KE, 3)}$ eV, so stopping voltage $V_0=${PS.num(s.KE, 3)}$ V`, c: 'ok' }); lines.push(s.Vs >= s.KE ? 'Reverse voltage ≥ V₀: even the fastest electrons are turned back, current = 0' : 'Raise the reverse voltage to find V₀'); }
      return lines;
    },
  });

  /* 18.3 Compton */
  PS.sim('compton', {
    title: 'Compton scattering: a photon bounces off an electron',
    info: 'An X-ray photon hits a free electron and scatters at angle θ. Like a billiard ball, it hands some energy and momentum to the electron, so it comes out with a longer wavelength.',
    h: 320,
    controls: [{ k: 'th', label: 'Scattering angle θ', min: 0, max: 180, step: 1, val: 60, unit: '°' }, { k: 'E', label: 'Incident photon energy', min: 10, max: 500, step: 5, val: 90, unit: 'keV' }],
    draw(g, s, W, H) {
      const th = (s.th * Math.PI) / 180, cx = W * 0.4, cy = H * 0.5;
      const lam0 = (K.h * K.c) / (s.E * 1e3 * K.e), dl = (K.h / (K.me * K.c)) * (1 - Math.cos(th)), lam1 = lam0 + dl;
      s.lam0 = lam0; s.lam1 = lam1; s.dl = dl;
      const wave = (x0, y0, x1, y1, lam, col) => { const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), k = 28 * (lam0 / lam); g.save(); g.translate(x0, y0); g.rotate(a); g.beginPath(); for (let x = 0; x < L; x++) g.lineTo(x, 7 * Math.sin((x / L) * k * Math.PI)); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); g.restore(); D.arrow(g, x1 - 12 * Math.cos(a), y1 - 12 * Math.sin(a), x1, y1, col, 2); };
      wave(20, cy, cx - 10, cy, lam0, C.violet); D.text(g, 'λ', 40, cy - 18, C.violet, 12);
      D.circle(g, cx, cy, 9, C.wave); D.text(g, 'e⁻', cx, cy + 22, C.wave, 11, 'center');
      const L = Math.min(W * 0.45, 200);
      wave(cx + 10 * Math.cos(th), cy - 10 * Math.sin(th), cx + L * Math.cos(th), cy - L * Math.sin(th), lam1, C.signal); D.text(g, "λ'", cx + L * Math.cos(th) + 10, cy - L * Math.sin(th) - 10, C.signal, 12);
      // electron recoil direction (momentum conservation)
      const p0 = K.h / lam0, p1 = K.h / lam1, pex = p0 - p1 * Math.cos(th), pey = p1 * Math.sin(th), pa = Math.atan2(pey, pex);
      if (s.th > 0) { D.arrow(g, cx, cy, cx + 90 * Math.cos(pa), cy + 90 * Math.sin(pa), C.wave, 2.4); D.text(g, 'recoil electron', cx + 96 * Math.cos(pa), cy + 96 * Math.sin(pa) + 12, C.wave, 11); }
      g.beginPath(); g.arc(cx, cy, 34, -th, 0); g.strokeStyle = C.mut; g.lineWidth = 1; g.stroke(); D.text(g, 'θ', cx + 40, cy - 12, C.mut, 12);
      D.line(g, cx, cy, cx + 60, cy, C.mut, 1, [3, 3]);
    },
    eq(s) { return [R`$\Delta\lambda=\lambda'-\lambda=\dfrac{h}{m_0c}(1-\cos\theta)=${PS.num(s.dl * 1e12, 3)}$ pm`, R`$\lambda=${PS.num(s.lam0 * 1e12, 4)}$ pm $\;\to\;\lambda'=${PS.num(s.lam1 * 1e12, 4)}$ pm`, { t: R`Energy given to the electron: ${PS.num(s.E - (K.h * K.c) / s.lam1 / K.e / 1e3, 3)} keV. Maximum shift at θ = 180°: $2h/m_0c=4.85$ pm`, c: 'hi' }]; },
  });

  /* 18.4 de Broglie */
  const PART = { e: ['electron', 9.11e-31, 1], p: ['proton', 1.67e-27, 1], a: ['alpha particle', 6.64e-27, 2], b: ['tennis ball (57 g)', 0.057, 0] };
  PS.sim('debroglie', {
    title: 'Every moving thing has a wavelength',
    info: 'Pick a particle and its speed. λ = h/mv. For an electron the wavelength is about the spacing of atoms in a crystal, so electrons diffract. For a tennis ball it is absurdly small, which is why you never see a ball diffract.',
    h: 320,
    controls: [{ k: 'p', label: 'Particle', type: 'select', options: Object.keys(PART).map((k) => [k, PART[k][0]]), val: 'e' }, { k: 'lv', label: 'Speed (log scale)', min: 1, max: 7.5, step: 0.01, val: 6.3, unit: '' }],
    draw(g, s, W, H) {
      const [n, m] = PART[s.p], v = Math.pow(10, s.lv), lam = K.h / (m * v); s.v = v; s.lam = lam; s.m = m;
      // electron-diffraction rings (only meaningful for small λ)
      const cx = W * 0.27, cy = H / 2, d = 2.1e-10; // graphite-like spacing
      D.circle(g, cx, cy, Math.min(H * 0.42, W * 0.22), '#0A0F1E');
      const sinth = lam / d;
      if (s.p !== 'b' && sinth < 1) { [1, Math.sqrt(3)].forEach((k) => { const r = Math.min(H * 0.4, 150 * k * sinth * 4); if (r < H * 0.42) D.circle(g, cx, cy, r, null, C.waveA(0.75), 3); }); D.circle(g, cx, cy, 5, C.wave); D.text(g, 'diffraction rings on screen', cx, cy + H * 0.44 - 6, C.mut, 11, 'center'); }
      else D.text(g, s.p === 'b' ? 'λ far too small: no pattern' : 'λ larger than atomic spacing', cx, cy, C.mut, 12, 'center');
      // wave drawing proportional
      const y = H * 0.5, x0 = W * 0.55, w = W * 0.4, k = Math.min(60, Math.max(0.5, 2e-9 / lam * 4));
      g.beginPath(); for (let x = 0; x <= w; x++) g.lineTo(x0 + x, y - 20 * Math.sin((x / w) * k * 2 * Math.PI)); g.strokeStyle = C.violet; g.lineWidth = 1.8; g.stroke();
      D.text(g, `${n} at ${PS.num(v, 3)} m/s`, x0, y - 44, C.fg2, 12);
    },
    eq(s) { const rel = s.v > 3e7 ? ' (relativistic effects ignored)' : ''; return [R`$\lambda=\dfrac{h}{mv}=\dfrac{6.63\times10^{-34}}{(${PS.sci(s.m)})(${PS.sci(s.v)})}=${PS.sci(s.lam)}$ m${rel}`, { t: s.lam > 1e-11 && s.lam < 1e-9 ? 'Comparable to atomic spacing (~10⁻¹⁰ m): crystals diffract these particles' : s.lam < 1e-20 ? 'Immeasurably small: wave nature undetectable' : 'Wave nature present, diffraction needs a grid of similar spacing', c: 'hi' }]; },
  });

  /* 18.8 uncertainty */
  PS.sim('uncert', {
    title: 'Pin down position, lose momentum',
    info: 'A particle is described by a wave packet. Squeeze the packet to know its position better (small Δx) and it must be built from a wider spread of wavelengths, so its momentum becomes more uncertain.',
    h: 320,
    controls: [{ k: 'dx', label: 'Position uncertainty Δx', min: 0.05, max: 1, step: 0.01, val: 0.3, unit: 'nm' }],
    draw(g, s, W, H) {
      const sig = s.dx;
      const m = D.axes(g, { x: 40, y: 28, w: W * 0.52, h: H - 70 }, [-2, 2], [-1.1, 1.1], { xl: 'x (nm)', title: 'wave packet ψ(x)' });
      D.plot(g, m, (x) => Math.exp(-(x * x) / (2 * sig * sig)) * Math.cos(12 * x), [-2, 2], C.wave, 2, 500);
      D.plot(g, m, (x) => Math.exp(-(x * x) / (2 * sig * sig)), [-2, 2], C.waveA(0.35), 1, 200, [4, 4]);
      const sp = 1 / sig;
      const m2 = D.axes(g, { x: W * 0.62, y: 28, w: W * 0.34, h: H - 70 }, [-25, 25], [0, 1.1], { xl: 'momentum spread', title: 'spread of momenta' });
      D.plot(g, m2, (p) => Math.exp(-(p * p) / (2 * sp * sp)), [-25, 25], C.signal, 2.2, 300);
    },
    eq(s) {
      const dx = s.dx * 1e-9, dp = K.h / (4 * Math.PI * dx), dv = dp / K.me;
      return [R`$\Delta x\,\Delta p\ge\dfrac{h}{4\pi}$`, R`For an electron with $\Delta x=${PS.num(s.dx, 3)}$ nm: $\Delta p\ge${PS.sci(dp)}$ N s, so $\Delta v\ge${PS.sci(dv)}$ m s$^{-1}$`, { t: 'Narrower packet (left) ⇒ wider momentum spread (right). You cannot shrink both.', c: 'hi' }];
    },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(18, [
    {
      id: '18.1', mins: 12,
      hook: R`In 1900 Max Planck made a desperate guess to explain the glow of hot bodies: energy is emitted only in whole-number lumps of $hf$. It worked perfectly, and quantum physics was born.`,
      body: R`
<h2>Planck's quantum theory</h2>
<p>Classical physics could not explain the spectrum of radiation from a hot body (blackbody radiation): it predicted infinite energy at short wavelengths, which is obviously wrong. Planck solved this with a bold assumption:</p>
<ul>
<li>Radiation is emitted or absorbed not continuously but in discrete packets of energy called <b>quanta</b>.</li>
<li>The energy of one quantum is proportional to the frequency of the radiation:
$$E=hf=\frac{hc}{\lambda}$$
where $h=6.63\times10^{-34}$ J s is <b>Planck's constant</b>.</li>
<li>A body can emit energy $hf, 2hf, 3hf,\dots$ but never, say, $1.5hf$.</li>
</ul>
<p>Einstein extended the idea: light itself travels as quanta, now called <b>photons</b>. A photon has zero rest mass, moves at speed $c$, and carries energy $E=hf$.</p>

<h3>Units of $h$</h3>
<p>$h=E/f$ has units J s. Its dimensions are $[ML^2T^{-1}]$, the same as angular momentum ($mvr$).</p>

<h2>The electron-volt and photon energies</h2>
<p>Photon energies are tiny in joules, so we often use eV ($1$ eV $=1.6\times10^{-19}$ J). A handy shortcut: $E(\text{eV})\approx\dfrac{1240}{\lambda(\text{nm})}$. Red light (700 nm) ≈ 1.8 eV; violet (400 nm) ≈ 3.1 eV; UV photons have more; X-rays thousands of eV; gamma rays millions. So a UV photon carries more energy than a yellow one, however bright the yellow light is.</p>

<div data-sim="photon"></div>

<h2>Photon momentum</h2>
<p>From relativity, a particle with zero rest mass and energy $E$ has momentum</p>
$$p=\frac{E}{c}=\frac{hf}{c}=\frac{h}{\lambda}$$
<p>So although a photon has no mass, it carries momentum. Light falling on a surface therefore exerts a small force (radiation pressure). This is why comet tails point away from the Sun and why "solar sails" can push spacecraft.</p>

<div class="example"><div class="ex-q"><b>Worked example (book NP 18.1).</b> A photon has wavelength 350 nm. Find its energy in joules and electron-volts.</div>
<details><summary>Show solution</summary><div class="ex-a">$$E=\frac{hc}{\lambda}=\frac{6.63\times10^{-34}\times3\times10^8}{350\times10^{-9}}=5.68\times10^{-19}\ \text{J}=\frac{5.68\times10^{-19}}{1.6\times10^{-19}}=3.55\ \text{eV}$$</div></details></div>`,
      keyEq: [[R`E=hf=\frac{hc}{\lambda}`, 'photon energy'], [R`p=\frac{E}{c}=\frac{h}{\lambda}`, 'photon momentum']],
      exam: ['SAQ 18.1: energy of a packet ∝ frequency (E = hf). SAQ 18.3: a UV photon has more energy than a yellow one.', 'NP 18.1 and 18.3: convert between wavelength and photon energy in J and eV.', 'MCQ: dimensions of h = those of angular momentum.'],
      check: [
        { q: 'Planck\'s constant has the same dimensions as', o: ['momentum', 'torque', 'gravitational constant', 'angular momentum'], a: 3, why: 'J s = kg m² s⁻¹ = units of mvr.' },
        { q: 'Which photon has the greatest energy?', o: ['red', 'yellow', 'violet', 'infrared'], a: 2, why: 'Shortest wavelength, highest frequency.' },
        { q: 'The momentum of a photon of wavelength λ is', o: ['hλ', 'h/λ', 'hc/λ', 'zero'], a: 1, why: 'p = E/c = h/λ.' },
      ],
    },
    {
      id: '18.2', mins: 16,
      hook: R`Shine dim ultraviolet light on zinc and electrons fly out instantly. Shine blinding red light and none come out at all. A wave picture cannot explain this; photons can.`,
      body: R`
<h2>The effect</h2>
<p>The <b>photoelectric effect</b> is the emission of electrons from a metal surface when electromagnetic radiation of high enough frequency falls on it. The emitted electrons are called <b>photoelectrons</b>. Example: UV light on zinc emits electrons; visible light on caesium or sodium does too.</p>

<h2>Experimental arrangement</h2>
<p>Two electrodes are sealed in an evacuated glass tube with a quartz window (quartz lets UV through). Light falls on the metal plate (the emitter, cathode). A battery makes the collector (anode) positive, so photoelectrons are attracted to it, and a microammeter measures the photoelectric current. The battery can be reversed through a potentiometer to make the collector negative; the reverse voltage that just stops even the fastest electrons is the <b>stopping potential</b> $V_0$, which measures their maximum K.E.: $K.E._{max}=eV_0$.</p>

<h2>Observations</h2>
<ol>
<li><b>Threshold frequency:</b> for each metal there is a minimum frequency $f_0$. Below it, no electrons are emitted however intense the light.</li>
<li><b>Instantaneous:</b> above $f_0$, emission starts immediately (within $10^{-9}$ s), even with very dim light.</li>
<li><b>Current ∝ intensity:</b> the number of electrons emitted per second (the photoelectric current) is proportional to the intensity of the light.</li>
<li><b>Maximum K.E. depends on frequency, not intensity:</b> $K.E._{max}$ increases linearly with frequency, and is the same for dim or bright light of the same frequency.</li>
</ol>
<p>The wave theory fails on every point: it predicts that bright light of any colour should eventually give electrons enough energy, that dim light should need a delay to build up energy, and that brighter light should give faster electrons.</p>

<h2>Einstein's explanation</h2>
<p>Light consists of photons, each of energy $hf$. A photon gives <em>all</em> its energy to one electron (one photon, one electron). Part of this energy is used to free the electron from the metal; the minimum energy needed is the <b>work function</b> $\phi$ of the metal. The rest appears as kinetic energy. For the least-bound electrons:</p>
$$\boxed{hf=\phi+\tfrac12mv_{max}^2}$$
<p>This is <b>Einstein's photoelectric equation</b>. It explains every observation:</p>
<ul>
<li>If $hf<\phi$, no single photon can free an electron, so there is no emission at any intensity. Threshold: $hf_0=\phi$, i.e. $f_0=\phi/h$ and threshold wavelength $\lambda_0=hc/\phi$. The work function is directly related to the threshold frequency.</li>
<li>Emission is instant because each photon acts at once; no energy build-up is needed.</li>
<li>More intense light means more photons per second, hence more electrons per second (more current), but each photon still has the same $hf$, so $K.E._{max}$ is unchanged.</li>
<li>$K.E._{max}=hf-\phi$ rises linearly with $f$: a graph of $K.E._{max}$ against $f$ is a straight line of slope $h$ meeting the frequency axis at $f_0$.</li>
<li>Different metals have different work functions, so the same light can emit electrons from one metal but not another.</li>
</ul>

<div data-sim="photoel"></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 18.4).</b> Find the threshold frequency for sodium, work function 2.28 eV.</div>
<details><summary>Show solution</summary><div class="ex-a">$$f_0=\frac{\phi}{h}=\frac{2.28\times1.6\times10^{-19}}{6.63\times10^{-34}}=5.5\times10^{14}\ \text{Hz}$$</div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> Light of wavelength 300 nm falls on a metal of work function 2.5 eV. Find the maximum K.E. of the photoelectrons and the stopping potential.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$hf=1240/300=4.13$ eV. $K.E._{max}=4.13-2.5=1.63$ eV $=2.6\times10^{-19}$ J. Stopping potential $V_0=1.63$ V.</p></div></details></div>`,
      keyEq: [[R`hf=\phi+\tfrac12mv_{max}^2`, "Einstein's equation"], [R`\phi=hf_0=\frac{hc}{\lambda_0}`, 'work function, threshold'], [R`K.E._{max}=eV_0`, 'stopping potential']],
      exam: ['CQ 18.1: explain the photoelectric effect, the experimental arrangement and observations, and deduce hf = φ + ½mv²max. Draw the apparatus.', 'SAQs 18.2, 18.4, 18.6, 18.7: current ∝ intensity; φ = hf₀; different metals need different frequencies; higher frequency gives faster, not more, electrons.', 'NPs 18.4, 18.5, 18.9: threshold frequency, longest wavelength, and whether emission occurs.'],
      check: [
        { q: 'The work function of a metal is 2.0 eV. Photons of 3.5 eV fall on it. The maximum K.E. of the emitted electrons is', o: ['5.5 eV', '3.5 eV', '2.0 eV', '1.5 eV'], a: 3, why: 'K.E.max = hf − φ = 3.5 − 2.0 = 1.5 eV.' },
        { q: 'If the intensity of light (above threshold) is doubled, the maximum K.E. of photoelectrons', o: ['doubles', 'halves', 'stays the same', 'becomes four times'], a: 2, why: 'Each photon still has energy hf; only the number of electrons increases.' },
        { q: 'Light of frequency below the threshold frequency', o: ['emits slow electrons', 'emits electrons after a delay', 'emits no electrons whatever its intensity', 'emits electrons only if very bright'], a: 2, why: 'hf < φ: no single photon can free an electron.' },
      ],
    },
    {
      id: '18.3', mins: 13,
      hook: R`If photons carry momentum, they should bounce off electrons like billiard balls. In 1923 Arthur Compton fired X-rays at graphite and saw exactly that.`,
      body: R`
<h2>Compton's experiment</h2>
<p>A beam of monochromatic X-rays of wavelength $\lambda$ falls on a graphite block, which contains many nearly free electrons. A detector measures the X-rays scattered at different angles $\theta$. Besides X-rays of the original wavelength, Compton found scattered X-rays of a <b>longer</b> wavelength $\lambda'$, and the increase grew with the scattering angle.</p>
<p>Classical wave theory predicts scattered waves of the same wavelength. Compton explained the shift by treating X-rays as photons that collide elastically with electrons.</p>

<h2>Explanation</h2>
<ul>
<li>A photon of energy $hf=hc/\lambda$ and momentum $h/\lambda$ collides with a stationary free electron.</li>
<li>In the collision both <b>energy and momentum are conserved</b>, just as in a collision between two balls.</li>
<li>The electron recoils, taking some energy, so the scattered photon has less energy: lower frequency, longer wavelength.</li>
<li>Applying conservation of energy and of momentum (in two directions) gives the <b>Compton shift</b>:
$$\Delta\lambda=\lambda'-\lambda=\frac{h}{m_0c}(1-\cos\theta)$$
where $m_0$ is the electron's rest mass and $h/m_0c=2.43\times10^{-12}$ m is the <b>Compton wavelength</b> of the electron.</li>
</ul>
<ul><li>$\theta=0$: no shift. $\theta=90^\circ$: $\Delta\lambda=2.43$ pm. $\theta=180^\circ$ (backscatter): maximum $\Delta\lambda=4.86$ pm.</li><li>The shift does not depend on the incident wavelength or the scattering material, only on $\theta$.</li><li>The scattered X-ray has longer wavelength, lower frequency, lower energy, but the <b>same speed</b> $c$.</li></ul>

<div data-sim="compton"></div>

<div class="callout idea"><span class="ct">Why it matters</span><p>The photoelectric effect showed photons carry energy in lumps; the Compton effect showed they also carry momentum $h/\lambda$ and obey the conservation laws of particle collisions. Together they established the particle nature of electromagnetic radiation.</p></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 18.10).</b> A 90 keV X-ray photon is Compton scattered. Find the incident wavelength and the scattered wavelength at 30° and 60°.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$\lambda=\dfrac{hc}{E}=\dfrac{6.63\times10^{-34}\times3\times10^8}{90\times10^3\times1.6\times10^{-19}}=1.38\times10^{-11}$ m $=13.8$ pm.</p><p>30°: $\Delta\lambda=2.43(1-0.866)=0.33$ pm → $\lambda'=14.1$ pm.</p><p>60°: $\Delta\lambda=2.43(1-0.5)=1.21$ pm → $\lambda'=15.0$ pm.</p></div></details></div>`,
      keyEq: [[R`\Delta\lambda=\frac{h}{m_0c}(1-\cos\theta)`, 'Compton shift'], [R`\frac{h}{m_0c}=2.43\times10^{-12}\ \text{m}`, 'Compton wavelength']],
      exam: ['Long question: describe Compton\'s experiment and explain the shift using conservation of energy and momentum; quote Δλ formula.', 'CRQ 18.7: scattered X-ray has longer λ, lower f and energy, same speed. CRQ 18.8: why energy and momentum conservation are central.', 'NP 18.10 uses the shift formula.'],
      check: [
        { q: 'In the Compton effect, the scattered X-ray compared with the incident one has', o: ['shorter wavelength', 'the same wavelength', 'longer wavelength', 'higher energy'], a: 2, why: 'It loses energy to the recoiling electron.' },
        { q: 'The Compton shift is maximum when the scattering angle is', o: ['0°', '45°', '90°', '180°'], a: 3, why: '1 − cos θ is largest (= 2) at 180°.' },
        { q: 'The Compton effect shows that photons possess', o: ['charge', 'rest mass', 'momentum', 'no energy'], a: 2, why: 'Momentum conservation explains the shift.' },
      ],
    },
    {
      id: '18.4', mins: 14,
      hook: R`If waves (light) can behave like particles, can particles behave like waves? In 1924 Louis de Broglie said yes, and three years later electrons were seen to diffract.`,
      body: R`
<h2>De Broglie's hypothesis</h2>
<p>De Broglie argued that nature is symmetric: since a photon of momentum $p$ has wavelength $\lambda=h/p$, any moving particle of momentum $p=mv$ should have a wave associated with it, with wavelength</p>
$$\lambda=\frac{h}{p}=\frac{h}{mv}$$
<p>These are <b>matter waves</b> (de Broglie waves). They are associated with all moving particles, charged or neutral. A particle at rest has no de Broglie wave.</p>

<h3>Why you never see a tennis ball diffract</h3>
<p>A 57 g tennis ball at 30 m/s has $\lambda=\dfrac{6.63\times10^{-34}}{0.057\times30}=3.9\times10^{-34}$ m, far smaller than any slit or atom, so no wave effect can ever be observed. An electron at $10^6$ m/s has $\lambda=7.3\times10^{-10}$ m, comparable to the spacing of atoms in a crystal, so it diffracts strongly. Wave properties show up only for very small masses.</p>
<p>At the same speed, a heavier particle has a shorter wavelength: of an electron, proton, neutron and alpha particle with equal speeds, the alpha particle has the shortest wavelength.</p>

<h2>Electron accelerated through a potential difference</h2>
<p>An electron accelerated from rest through $V$ gains $\tfrac12mv^2=eV$, so $p=mv=\sqrt{2meV}$ and</p>
$$\lambda=\frac{h}{\sqrt{2meV}}$$
<p>For $V=100$ V, $\lambda=0.123$ nm. Higher voltage gives shorter wavelength.</p>

<div data-sim="debroglie"></div>

<h2>Experimental evidence: electron diffraction</h2>
<p>In 1927 Davisson and Germer (USA) fired a beam of electrons at a nickel crystal and found strong reflection at particular angles, exactly as X-rays are diffracted by crystals (Bragg's law, Chapter 15). G.P. Thomson (UK) passed electrons through a thin gold or graphite film and obtained a pattern of concentric rings on a screen, like an X-ray diffraction pattern. The wavelengths calculated from the patterns agreed with $\lambda=h/mv$. Diffraction is a purely wave property, so this confirmed that electrons have a wave nature. Davisson and Thomson shared the 1937 Nobel Prize. Neutrons, protons and even whole atoms have since been diffracted.</p>

<div class="example"><div class="ex-q"><b>Worked example (book NP 18.6).</b> An electron is accelerated from rest through 550 V. Find its momentum and de Broglie wavelength.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$p=\sqrt{2meV}=\sqrt{2\times9.11\times10^{-31}\times1.6\times10^{-19}\times550}=1.27\times10^{-23}$ N s.</p><p>$\lambda=h/p=6.63\times10^{-34}/1.27\times10^{-23}=5.22\times10^{-11}$ m.</p></div></details></div>`,
      keyEq: [[R`\lambda=\frac{h}{mv}=\frac{h}{p}`, 'de Broglie wavelength'], [R`\lambda=\frac{h}{\sqrt{2meV}}`, 'electron through V']],
      exam: ['Long question: de Broglie hypothesis and its experimental verification by electron diffraction.', 'SAQ 18.5: wave properties of electrons are observable but not of a tennis ball (λ too small).', 'MCQs: de Broglie waves belong to all moving particles; at equal speed the alpha particle has the shortest λ.'],
      check: [
        { q: 'De Broglie waves are associated with', o: ['moving charged particles only', 'moving neutral particles only', 'all moving particles', 'all particles, moving or at rest'], a: 2, why: 'λ = h/mv requires motion; charge is irrelevant.' },
        { q: 'An electron, proton, neutron and alpha particle have the same speed. Which has the shortest de Broglie wavelength?', o: ['electron', 'proton', 'neutron', 'alpha particle'], a: 3, why: 'Largest mass gives the smallest λ = h/mv.' },
        { q: 'The wave nature of electrons was confirmed by', o: ['the photoelectric effect', 'electron diffraction by crystals', 'the Compton effect', 'X-ray production'], a: 1, why: 'Diffraction is a wave property.' },
      ],
    },
    { id: '18.5', body: R`<p>Light shows wave behaviour (interference, diffraction) and particle behaviour (photoelectric and Compton effects); electrons show particle behaviour (tracks, collisions) and wave behaviour (diffraction). No single experiment shows both at once (Bohr's complementarity). This topic has been removed from the exam, although its ingredients appear in topics 18.2 to 18.4.</p>` },
    { id: '18.6', body: R`<p>Because electrons accelerated through tens of kilovolts have wavelengths thousands of times shorter than visible light, an electron microscope can resolve details down to fractions of a nanometre. Magnetic "lenses" focus the electron beam. Removed from the exam.</p>` },
    { id: '18.7', body: R`<p>Atoms have discrete energy levels. When an electron drops from a higher level $E_2$ to a lower level $E_1$, it emits a photon of energy $hf=E_2-E_1$, giving the bright lines of an emission spectrum; absorbing photons of exactly those energies gives dark lines in an absorption spectrum. Hydrogen's lines form series such as the visible Balmer series. Removed from the exam.</p>` },
    {
      id: '18.8', mins: 12,
      hook: R`To see where an electron is, you must hit it with light. But the light kicks it. The better you locate it, the harder you kick it. Heisenberg turned this into a law of nature.`,
      body: R`
<h2>Heisenberg's uncertainty principle</h2>
<p><b>It is impossible to measure both the position and the momentum of a particle simultaneously with unlimited accuracy.</b> If $\Delta x$ is the uncertainty in position and $\Delta p$ the uncertainty in momentum, then</p>
$$\Delta x\,\Delta p\ge\frac{h}{4\pi}$$
<p>A similar relation links energy and time: $\Delta E\,\Delta t\ge\dfrac{h}{4\pi}$.</p>

<h2>Why it is true: observing an electron</h2>
<p>To locate an electron we must bounce at least one photon off it and catch the photon in a microscope. The precision of position is limited by the wavelength used: $\Delta x\approx\lambda$. To locate it better we must use shorter wavelengths. But a shorter-wavelength photon has more momentum ($h/\lambda$), and in the collision (Compton scattering) it gives the electron an unpredictable kick of the order of $h/\lambda$. So $\Delta p\approx h/\lambda$ and $\Delta x\,\Delta p\approx h$. Improving one makes the other worse.</p>
<p>This is not a limitation of our instruments that better technology could fix. It follows from the wave nature of matter: a wave packet that is narrow in space must contain a wide range of wavelengths, i.e. a wide range of momenta.</p>

<div data-sim="uncert"></div>

<h2>Significance</h2>
<ul>
<li>It is negligible for everyday objects: for a 1 g ball located to within $10^{-6}$ m, $\Delta v\sim10^{-25}$ m/s, unmeasurably small.</li>
<li>It is decisive for electrons: an electron confined within an atom ($\Delta x\sim10^{-10}$ m) has $\Delta v\sim10^{5}$–$10^{6}$ m/s, so electrons in atoms cannot follow definite orbits like planets.</li>
<li><b>Electrons cannot exist inside the nucleus:</b> confining one to $\Delta x\approx10^{-14}$ m would require $\Delta p\ge h/4\pi\Delta x\approx5\times10^{-21}$ N s, corresponding to an energy of about 10 MeV, far more than any electron emitted in beta decay and far more than the nucleus could bind. (Non-relativistically it would need a speed above $c$.)</li>
<li>Every measurement in physics has an unavoidable uncertainty at the quantum level; the future of a particle can be predicted only as probabilities.</li>
</ul>

<div class="example"><div class="ex-q"><b>Worked example.</b> An electron's position is known to within 0.1 nm. Find the minimum uncertainty in its velocity.</div>
<details><summary>Show solution</summary><div class="ex-a">$$\Delta v=\frac{h}{4\pi m\Delta x}=\frac{6.63\times10^{-34}}{4\pi\times9.11\times10^{-31}\times10^{-10}}=5.8\times10^{5}\ \text{m s}^{-1}$$</div></details></div>`,
      keyEq: [[R`\Delta x\,\Delta p\ge\frac{h}{4\pi}`, 'position–momentum'], [R`\Delta E\,\Delta t\ge\frac{h}{4\pi}`, 'energy–time']],
      exam: ['CQ 18.5: state and explain the uncertainty principle and its significance.', 'MCQ: to locate an electron more accurately use shorter wavelength; the principle shows an electron cannot exist inside the nucleus.', 'CRQ 18.6: the speed needed to confine an electron in a nucleus-sized box is impossibly large.'],
      check: [
        { q: 'To observe the position of an electron with greater accuracy, we must use light of', o: ['longer wavelength', 'shorter wavelength', 'single wavelength', 'any wavelength'], a: 1, why: 'Δx ≈ λ; but the shorter λ gives a bigger momentum kick.' },
        { q: 'The uncertainty principle is negligible for a cricket ball because', o: ['the ball has no momentum', 'h is extremely small compared with its momentum', 'the ball is not a wave', 'the ball moves slowly'], a: 1, why: 'Δv = h/(4πmΔx) is immeasurably small for large m.' },
      ],
    },
  ]);

  PS.addFormulas(18, [
    { name: 'Photon energy', tex: R`E=hf=\dfrac{hc}{\lambda}`, topic: '18.1' },
    { name: 'Photon momentum', tex: R`p=\dfrac{h}{\lambda}=\dfrac{E}{c}`, topic: '18.1' },
    { name: "Einstein's photoelectric equation", tex: R`hf=\phi+\tfrac12mv_{max}^2`, topic: '18.2' },
    { name: 'Threshold', tex: R`\phi=hf_0=\dfrac{hc}{\lambda_0}`, topic: '18.2' },
    { name: 'Stopping potential', tex: R`eV_0=\tfrac12mv_{max}^2`, topic: '18.2' },
    { name: 'Compton shift', tex: R`\Delta\lambda=\dfrac{h}{m_0c}(1-\cos\theta)`, topic: '18.3' },
    { name: 'de Broglie wavelength', tex: R`\lambda=\dfrac{h}{mv}`, topic: '18.4' },
    { name: 'Electron through V', tex: R`\lambda=\dfrac{h}{\sqrt{2meV}}`, topic: '18.4' },
    { name: 'Uncertainty principle', tex: R`\Delta x\,\Delta p\ge\dfrac{h}{4\pi}`, topic: '18.8' },
  ]);
})();
