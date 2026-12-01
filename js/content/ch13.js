/* Chapter 13 — Thermal Physics */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw;
  PS.chapter(13).intro = R`<p>Why does a balloon get tight when you heat it? Why does a pressure cooker cook faster? Thermal physics answers these by zooming in on the molecules. A gas is a crowd of tiny particles flying around and crashing into things. Once you picture that crowd properly, pressure, temperature and kinetic energy stop being separate ideas and become one story.</p>`;

  /* ======================= SIMULATIONS ======================= */

  // 13.1 Brownian motion: one big grain kicked by many invisible molecules
  PS.sim('brownian', {
    title: 'A pollen grain in a sea of molecules',
    info: 'The big grain never touches anything you can see. Turn on "show molecules" to see who is pushing it. Heat the water and watch the jiggling get wilder.',
    h: 340,
    controls: [
      { k: 'T', label: 'Temperature', min: 100, max: 600, step: 10, val: 300, unit: 'K' },
      { k: 'N', label: 'Number of molecules', min: 60, max: 400, step: 10, val: 220 },
      { k: 'show', type: 'toggle', label: 'Show molecules', val: false },
      { k: 'trail', type: 'toggle', label: 'Draw the path', val: true },
    ],
    init(s) { s.mol = []; s.grain = { x: 0, y: 0, vx: 0, vy: 0, r: 16, m: 60 }; s.path = []; s.hits = 0; s.msd = 0; s.started = false; },
    tick(s, dt) {
      const W = s.W, H = s.H, gr = s.grain;
      if (!s.started) { gr.x = W / 2; gr.y = H / 2; s.started = true; s.origin = { x: gr.x, y: gr.y }; }
      const vScale = 60 * Math.sqrt(s.T / 300);
      while (s.mol.length < s.N) s.mol.push({ x: Math.random() * W, y: Math.random() * H, vx: PS.gauss() * vScale, vy: PS.gauss() * vScale });
      if (s.mol.length > s.N) s.mol.length = s.N;
      for (const m of s.mol) {
        // gentle thermostat so changing T is felt quickly
        const sp = Math.hypot(m.vx, m.vy) || 1, target = vScale * 1.25;
        m.vx += (m.vx / sp) * (target - sp) * 0.02; m.vy += (m.vy / sp) * (target - sp) * 0.02;
        m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x < 0) { m.x = 0; m.vx = Math.abs(m.vx); } if (m.x > W) { m.x = W; m.vx = -Math.abs(m.vx); }
        if (m.y < 0) { m.y = 0; m.vy = Math.abs(m.vy); } if (m.y > H) { m.y = H; m.vy = -Math.abs(m.vy); }
        const dx = m.x - gr.x, dy = m.y - gr.y, d = Math.hypot(dx, dy);
        if (d < gr.r + 2 && d > 0) {
          const nx = dx / d, ny = dy / d;
          const rel = (m.vx - gr.vx) * nx + (m.vy - gr.vy) * ny;
          if (rel < 0) {
            const j = (2 * rel) / (1 + 1 / gr.m); // elastic, molecule mass 1
            m.vx -= j * nx; m.vy -= j * ny;
            gr.vx += (j * nx) / gr.m; gr.vy += (j * ny) / gr.m;
            s.hits++;
          }
          m.x = gr.x + nx * (gr.r + 2.1); m.y = gr.y + ny * (gr.r + 2.1);
        }
      }
      gr.vx *= 0.995; gr.vy *= 0.995;
      gr.x += gr.vx * dt * 6; gr.y += gr.vy * dt * 6;
      if (gr.x < gr.r || gr.x > W - gr.r) { gr.vx *= -1; gr.x = PS.clamp(gr.x, gr.r, W - gr.r); }
      if (gr.y < gr.r || gr.y > H - gr.r) { gr.vy *= -1; gr.y = PS.clamp(gr.y, gr.r, H - gr.r); }
      if (s.trail) { s.path.push([gr.x, gr.y]); if (s.path.length > 900) s.path.shift(); }
    },
    draw(g, s, W, H) {
      if (s.show) s.mol.forEach((m) => D.circle(g, m.x, m.y, 2, C.waveA(0.55)));
      if (s.trail && s.path.length > 1) {
        g.strokeStyle = C.signalA(0.6); g.lineWidth = 1.4; g.beginPath();
        s.path.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
      }
      const gr = s.grain;
      if (gr.x) {
        const grd = g.createRadialGradient(gr.x - 5, gr.y - 5, 2, gr.x, gr.y, gr.r);
        grd.addColorStop(0, '#FFE2A8'); grd.addColorStop(1, '#C98A2E');
        D.circle(g, gr.x, gr.y, gr.r, grd);
      }
      D.text(g, 'pollen grain', gr.x + gr.r + 6, gr.y - gr.r, C.signal, 12);
    },
    eq(s) {
      const v = Math.sqrt(3 * PS.K.k * s.T / (18 * PS.K.u));
      return [
        R`Water molecule $v_{rms}=\sqrt{\dfrac{3kT}{m}}\approx ${PS.num(v, 3)}\ \text{m s}^{-1}$`,
        R`Collisions on the grain so far: $${s.hits}$`,
        { t: R`Higher $T$ → faster molecules → harder, more frequent kicks → wilder path`, c: 'hi' },
      ];
    },
  });

  // 13.2 + 13.3: gas in a box with a movable wall; measure force on the wall from collisions
  PS.sim('gasbox', {
    title: 'Measure pressure by counting collisions',
    info: 'Each dot is a molecule. Every bounce off the right wall gives it a push of 2mvₓ. The sim adds up those pushes and compares with the kinetic-theory formula.',
    h: 330,
    controls: [
      { k: 'N', label: 'Molecules N', min: 20, max: 300, step: 10, val: 120 },
      { k: 'T', label: 'Temperature', min: 100, max: 900, step: 20, val: 300, unit: 'K' },
      { k: 'L', label: 'Box length L', min: 40, max: 100, step: 5, val: 80, unit: '%' },
    ],
    init(s) { s.p = []; s.imp = 0; s.tAcc = 0; s.Fmeas = 0; s.hist = []; },
    tick(s, dt) {
      const H = s.H - 40, top = 20, x0 = 20, Lpx = (s.W - 60) * (s.L / 100);
      s.Lpx = Lpx; s.x0 = x0; s.top = top; s.Hb = H;
      const vs = 70 * Math.sqrt(s.T / 300);
      while (s.p.length < s.N) s.p.push({ x: x0 + Math.random() * Lpx, y: top + Math.random() * H, vx: PS.gauss() * vs, vy: PS.gauss() * vs });
      if (s.p.length > s.N) s.p.length = s.N;
      // rescale speeds smoothly when T changes
      let sum = 0; s.p.forEach((m) => (sum += m.vx * m.vx + m.vy * m.vy));
      const cur = Math.sqrt(sum / s.p.length / 2), f = 1 + (vs / cur - 1) * 0.08;
      for (const m of s.p) {
        m.vx *= f; m.vy *= f;
        m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x < x0) { m.x = x0; m.vx = Math.abs(m.vx); }
        if (m.x > x0 + Lpx) { m.x = x0 + Lpx; s.imp += 2 * Math.abs(m.vx); m.vx = -Math.abs(m.vx); m.flash = 0.25; }
        if (m.y < top) { m.y = top; m.vy = Math.abs(m.vy); }
        if (m.y > top + H) { m.y = top + H; m.vy = -Math.abs(m.vy); }
        if (m.flash) m.flash = Math.max(0, m.flash - dt);
      }
      s.tAcc += dt;
      if (s.tAcc > 0.5) {
        s.Fmeas = s.imp / s.tAcc; s.imp = 0; s.tAcc = 0;
        let vx2 = 0; s.p.forEach((m) => (vx2 += m.vx * m.vx)); s.vx2 = vx2 / s.p.length;
        s.Fth = (s.p.length * s.vx2) / Lpx;
      }
    },
    draw(g, s, W, H) {
      if (!s.Lpx) return;
      D.rect(g, s.x0, s.top, s.Lpx, s.Hb, 'rgba(103,212,229,.04)', C.line2, 1.5, 6);
      D.rect(g, s.x0 + s.Lpx, s.top - 8, 10, s.Hb + 16, C.signalA(0.8));
      D.text(g, 'piston', s.x0 + s.Lpx + 14, s.top + 6, C.signal, 12);
      s.p.forEach((m) => D.circle(g, m.x, m.y, m.flash ? 4 : 2.6, m.flash ? C.signal : C.wave));
      D.text(g, `L = ${s.L}%`, s.x0 + s.Lpx / 2, H - 10, C.mut, 12, 'center');
    },
    eq(s) {
      if (!s.Fth) return [R`Collecting collisions…`];
      const ratio = s.Fmeas / s.Fth;
      return [
        R`Measured force on piston (sum of $2mv_x$ per second): $${PS.num(s.Fmeas, 3)}$`,
        R`Theory $F=\dfrac{Nm\langle v_x^2\rangle}{L}$: $${PS.num(s.Fth, 3)}$`,
        { t: R`Ratio measured/theory $= ${PS.num(ratio, 3)}$ (fluctuates around 1)`, c: Math.abs(ratio - 1) < 0.15 ? 'ok' : '' },
        R`Halve $L$ → force doubles (Boyle). Raise $T$ → $\langle v^2\rangle$ rises → pressure rises.`,
      ];
    },
  });

  // 13.3: a single molecule bouncing between two walls (the derivation's first step)
  PS.sim('onemolecule', {
    title: 'One molecule, one wall: where the derivation starts',
    info: 'Follow a single molecule bouncing between two faces of a cube. Change its speed and the cube size and watch the numbers that go into the derivation.',
    h: 240,
    controls: [
      { k: 'v', label: 'Speed vₓ', min: 100, max: 1500, step: 50, val: 500, unit: 'm/s' },
      { k: 'L', label: 'Cube side L', min: 0.1, max: 1, step: 0.05, val: 0.5, unit: 'm' },
    ],
    init(s) { s.x = 0.2; s.dir = 1; s.hits = 0; s.flash = 0; },
    tick(s, dt) {
      const visual = (s.v / 500) * 0.6 / (s.L / 0.5);
      s.x += s.dir * visual * dt;
      if (s.x > 1) { s.x = 1; s.dir = -1; s.hits++; s.flash = 0.3; }
      if (s.x < 0) { s.x = 0; s.dir = 1; }
      s.flash = Math.max(0, s.flash - dt);
    },
    draw(g, s, W, H) {
      const w = Math.min(W - 80, 520) * (0.5 + s.L / 2), x0 = (W - w) / 2, y0 = 40, hh = H - 90;
      D.rect(g, x0, y0, w, hh, null, C.line2, 2, 4);
      D.line(g, x0 + w, y0, x0 + w, y0 + hh, s.flash ? C.signal : C.fg2, s.flash ? 5 : 2);
      const px = x0 + 12 + s.x * (w - 24), py = y0 + hh / 2;
      D.circle(g, px, py, 9, C.wave);
      D.arrow(g, px, py, px + s.dir * 40, py, C.wave, 2);
      D.text(g, s.dir > 0 ? '+mvₓ' : '−mvₓ', px, py - 22, C.fg2, 12, 'center');
      D.text(g, 'face A', x0 + w - 4, y0 - 12, s.flash ? C.signal : C.mut, 12, 'right');
      D.line(g, x0, y0 + hh + 16, x0 + w, y0 + hh + 16, C.mut, 1);
      D.text(g, `L = ${s.L} m`, x0 + w / 2, y0 + hh + 28, C.mut, 12, 'center');
    },
    eq(s) {
      const m = 4.65e-26, dp = 2 * m * s.v, tt = (2 * s.L) / s.v, F = dp / tt;
      return [
        R`Change in momentum per hit $\Delta p = 2mv_x = ${PS.sci(dp)}\ \text{kg m s}^{-1}$`,
        R`Time between hits on face A $\Delta t = \dfrac{2L}{v_x} = ${PS.sci(tt)}\ \text{s}$`,
        { t: R`Average force $F=\dfrac{\Delta p}{\Delta t}=\dfrac{mv_x^2}{L}=${PS.sci(F)}\ \text{N}$`, c: 'hi' },
        R`(mass of one N$_2$ molecule $m = 4.65\times10^{-26}$ kg)`,
      ];
    },
  });

  // 13.4: two gases share energy through collisions until average KE is equal
  PS.sim('kemix', {
    title: 'Two gases, one temperature',
    info: 'Light molecules (cyan) start hot, heavy ones (amber) start cold. Collisions trade energy. Watch the average kinetic energies meet, even though the light ones keep moving faster.',
    h: 340,
    controls: [
      { k: 'ratio', label: 'Mass ratio heavy : light', min: 2, max: 16, step: 1, val: 8 },
      { k: 'n', label: 'Molecules of each gas', min: 15, max: 45, step: 5, val: 30 },
      { type: 'button', label: 'Restart: light hot, heavy cold', act: (s) => { s.p = null; } },
    ],
    init(s) { s.p = null; s.hist = []; },
    onChange(s) { s.p = null; },
    tick(s, dt) {
      const W = Math.min(s.W * 0.62, s.W - 140), H = s.H - 20;
      s.bw = W; s.bh = H;
      if (!s.p) {
        s.p = []; s.hist = [];
        for (let i = 0; i < s.n * 2; i++) {
          const heavy = i % 2 === 1, sp = heavy ? 15 : 150, a = Math.random() * 6.283;
          s.p.push({ x: 10 + Math.random() * (W - 20), y: 10 + Math.random() * (H - 20), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, m: heavy ? s.ratio : 1, r: heavy ? 7 : 4 });
        }
      }
      const P = s.p;
      for (const a of P) { a.x += a.vx * dt; a.y += a.vy * dt;
        if (a.x < 10 + a.r) { a.x = 10 + a.r; a.vx = Math.abs(a.vx); } if (a.x > W - a.r) { a.x = W - a.r; a.vx = -Math.abs(a.vx); }
        if (a.y < 10 + a.r) { a.y = 10 + a.r; a.vy = Math.abs(a.vy); } if (a.y > H - a.r) { a.y = H - a.r; a.vy = -Math.abs(a.vy); } }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), md = a.r + b.r;
        if (d < md && d > 0) {
          const nx = dx / d, ny = dy / d, rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (rel > 0) { const J = (2 * rel) / (1 / a.m + 1 / b.m); a.vx -= (J / a.m) * nx; a.vy -= (J / a.m) * ny; b.vx += (J / b.m) * nx; b.vy += (J / b.m) * ny; }
          const o = (md - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
        }
      }
      const ke = (h) => { const L = P.filter((p) => (p.m > 1) === h); return L.reduce((s2, p) => s2 + 0.5 * p.m * (p.vx * p.vx + p.vy * p.vy), 0) / L.length; };
      const vr = (h) => { const L = P.filter((p) => (p.m > 1) === h); return Math.sqrt(L.reduce((s2, p) => s2 + p.vx * p.vx + p.vy * p.vy, 0) / L.length); };
      s.keL = ke(false); s.keH = ke(true); s.vL = vr(false); s.vH = vr(true);
      s.hist.push([s.keL, s.keH]); if (s.hist.length > 400) s.hist.shift();
    },
    draw(g, s, W, H) {
      if (!s.p) return;
      D.rect(g, 10, 10, s.bw - 10, s.bh - 10, null, C.line2, 1.5, 6);
      s.p.forEach((p) => D.circle(g, p.x, p.y, p.r, p.m > 1 ? C.signal : C.wave));
      const gx = s.bw + 20, gw = W - gx - 14, gy = 30, gh = H - 70;
      const max = Math.max(...s.hist.map((h) => Math.max(h[0], h[1])), 1);
      const m = D.axes(g, { x: gx, y: gy, w: gw, h: gh }, [0, 400], [0, max * 1.1], { title: 'Average KE', xl: 'time' });
      D.plot(g, m, s.hist.map((h, i) => [i, h[0]]), null, C.wave, 2);
      D.plot(g, m, s.hist.map((h, i) => [i, h[1]]), null, C.signal, 2);
    },
    eq(s) {
      if (!s.keL) return [];
      const close = Math.abs(s.keL - s.keH) / (s.keL + s.keH) < 0.15;
      return [
        R`Light gas: $\langle\tfrac12mv^2\rangle = ${PS.num(s.keL, 3)}$, $v_{rms}=${PS.num(s.vL, 3)}$`,
        R`Heavy gas: $\langle\tfrac12mv^2\rangle = ${PS.num(s.keH, 3)}$, $v_{rms}=${PS.num(s.vH, 3)}$`,
        { t: close ? R`Same average KE = same temperature. But $v_{rms}$ ratio $\approx\sqrt{${s.ratio}}=${PS.num(Math.sqrt(s.ratio), 3)}$` : 'Still sharing energy… (simulation units)', c: close ? 'ok' : '' },
      ];
    },
  });

  // 13.5 Maxwell–Boltzmann distribution
  const GASES = { H2: 2, He: 4, N2: 28, O2: 32, CO2: 44 };
  PS.sim('maxwell', {
    title: 'How fast are the molecules? The Maxwell–Boltzmann curve',
    info: 'No two molecules have exactly the same speed. This curve shows how many have each speed. Raise the temperature and the curve flattens and shifts right; pick a heavier gas and it bunches up to the left.',
    h: 320,
    controls: [
      { k: 'gas', label: 'Gas', type: 'select', options: Object.keys(GASES).map((k) => [k, `${k} (M = ${GASES[k]} g/mol)`]), val: 'N2' },
      { k: 'T', label: 'Temperature', min: 50, max: 2000, step: 10, val: 300, unit: 'K' },
      { k: 'ref', type: 'toggle', label: 'Show 300 K reference curve', val: true },
    ],
    draw(g, s, W, H) {
      const m = (GASES[s.gas] * 1e-3) / PS.K.NA, k = PS.K.k;
      const f = (v, T) => 4 * Math.PI * Math.pow(m / (2 * Math.PI * k * T), 1.5) * v * v * Math.exp((-m * v * v) / (2 * k * T));
      const vp = Math.sqrt((2 * k * s.T) / m);
      const vmax = Math.max(vp, Math.sqrt((2 * k * 300) / m)) * 3.2;
      const ymax = Math.max(f(vp, s.T), f(Math.sqrt((2 * k * 300) / m), 300)) * 1.15;
      const ax = D.axes(g, { x: 50, y: 24, w: W - 80, h: H - 64 }, [0, vmax], [0, ymax], { xl: 'speed v (m/s)', yl: 'fraction of molecules' });
      // fill
      g.save(); g.beginPath(); g.moveTo(ax.X(0), ax.Y(0));
      for (let i = 0; i <= 200; i++) { const v = (vmax * i) / 200; g.lineTo(ax.X(v), ax.Y(f(v, s.T))); }
      g.lineTo(ax.X(vmax), ax.Y(0)); g.closePath(); g.fillStyle = C.waveA(0.12); g.fill(); g.restore();
      if (s.ref) D.plot(g, ax, (v) => f(v, 300), [0, vmax], C.mut, 1.5, 200, [5, 5]);
      D.plot(g, ax, (v) => f(v, s.T), [0, vmax], C.wave, 2.5);
      const marks = [['vₚ', vp, C.leaf], ['v̄', Math.sqrt((8 * k * s.T) / (Math.PI * m)), C.violet], ['vᵣₘₛ', Math.sqrt((3 * k * s.T) / m), C.signal]];
      marks.forEach(([n, v, col], i) => { D.line(g, ax.X(v), ax.Y(0), ax.X(v), ax.Y(f(v, s.T)), col, 1.5, [3, 3]); D.text(g, n, ax.X(v) + 3, ax.Y(f(v, s.T)) - 10 - i * 12, col, 12); });
      for (let i = 0; i <= 4; i++) D.text(g, Math.round((vmax * i) / 4), ax.X((vmax * i) / 4), H - 30, C.mut, 11, 'center');
    },
    eq(s) {
      const m = (GASES[s.gas] * 1e-3) / PS.K.NA, k = PS.K.k, T = s.T;
      return [
        R`Most probable $v_p=\sqrt{\dfrac{2kT}{m}}=${PS.num(Math.sqrt((2 * k * T) / m), 4)}$ m/s`,
        R`Mean $\bar v=\sqrt{\dfrac{8kT}{\pi m}}=${PS.num(Math.sqrt((8 * k * T) / (Math.PI * m)), 4)}$ m/s`,
        { t: R`RMS $v_{rms}=\sqrt{\dfrac{3kT}{m}}=${PS.num(Math.sqrt((3 * k * T) / m), 4)}$ m/s`, c: 'hi' },
        R`Always $v_p<\bar v<v_{rms}$. Mass of one molecule $m=${PS.sci(m)}$ kg`,
      ];
    },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(13, [
    {
      id: '13.1', mins: 8,
      hook: R`In 1827 the botanist Robert Brown watched pollen grains in water under a microscope. They jittered about non-stop, with nothing visibly pushing them. That jitter was the first hint that matter is made of moving molecules.`,
      body: R`
<h2>What Brown saw</h2>
<p>Put a drop of water with tiny pollen grains (or smoke particles in air) under a microscope. Each grain moves in short, random, zig-zag steps. It never settles down, even if the water is perfectly still and the room is quiet. This random, irregular motion of small particles suspended in a fluid is called <b>Brownian motion</b>.</p>
<p>Brown first suspected the grains were alive. But dead grains, dust and even powdered glass jiggled the same way. So the cause had to be outside the grain.</p>

<h2>The explanation</h2>
<p>Water is made of molecules far too small to see, and they are moving very fast in all directions (hundreds of metres per second at room temperature). A pollen grain is huge compared with a molecule, but still small enough that at any instant it is struck by a <em>slightly unequal</em> number of molecules on different sides.</p>
<ul>
<li>If, for a moment, more molecules hit its left side than its right, the grain gets a net push to the right.</li>
<li>A moment later the imbalance is in a different direction, so it gets pushed somewhere else.</li>
<li>These random, unbalanced kicks add up to the zig-zag path you see.</li>
</ul>
<p>In 1905 Einstein worked out the mathematics of this random walk, and in 1908 Jean Perrin measured it. Their agreement let scientists calculate Avogadro's number, and finally convinced everyone that atoms and molecules are real.</p>

<div data-sim="brownian"></div>

<h2>What changes the motion</h2>
<ul>
<li><b>Temperature.</b> Hotter fluid → faster molecules → harder kicks → more vigorous Brownian motion.</li>
<li><b>Size of the particle.</b> A smaller particle is hit by fewer molecules at once, so the imbalance is relatively larger and it jiggles more. A large particle (like a football) is hit by so many molecules that the pushes cancel almost perfectly, so it does not jiggle at all.</li>
<li><b>Viscosity.</b> In a thicker fluid (like honey) the particle's motion is damped and Brownian motion is weaker.</li>
</ul>

<div class="callout idea"><span class="ct">The big idea</span><p>Brownian motion is visible evidence for invisible molecular motion. Everything in the rest of this chapter (pressure, temperature, kinetic energy) is built on the picture you just saw: countless tiny particles in constant random motion, colliding with each other and with the walls.</p></div>

<h3>A daily-life example</h3>
<p>Drop a little ink into a glass of still water. Even without stirring, the colour slowly spreads through the whole glass. Water molecules keep knocking the ink particles about in random directions until they are spread evenly. This spreading by random molecular motion is called <b>diffusion</b>; it is Brownian motion seen on a large scale.</p>`,
      keyEq: [],
      exam: [
        'Define Brownian motion in one line and name its cause: unequal, random molecular collisions on a small suspended particle.',
        'State the evidence it gives: molecules exist and are in continuous random motion.',
        'Know the factors: higher temperature and smaller particle size → more vigorous motion.',
      ],
      check: [
        { q: 'Brownian motion of pollen grains in water is caused by', o: ['convection currents in water', 'unbalanced collisions of water molecules with the grains', 'the grains being alive', 'gravity acting on the grains'], a: 1, why: 'At any instant more molecules strike one side than another; the net push changes direction randomly.' },
        { q: 'If the water is heated, the Brownian motion of the grains', o: ['stops', 'becomes slower', 'becomes more vigorous', 'is unaffected'], a: 2, why: 'Higher temperature means faster molecules, so the random kicks are stronger.' },
        { q: 'A football floating in water shows no visible Brownian motion because', o: ['it is too heavy and the molecular kicks on it almost perfectly balance', 'water molecules cannot reach it', 'it is not made of molecules', 'it floats'], a: 0, why: 'Huge numbers of molecules hit a large object from all sides, so the forces average out.' },
      ],
    },
    {
      id: '13.2', mins: 10,
      hook: R`To explain gas behaviour we build a model: a simple, idealised picture of what molecules do. If the model's predictions match experiments, we trust it. This model is the kinetic theory of gases.`,
      body: R`
<h2>Why a model?</h2>
<p>A litre of air contains about $2.7\times10^{22}$ molecules. We cannot track each one. Instead we make a few reasonable assumptions about how molecules behave and use statistics (averages) to predict things we can measure, such as pressure and temperature. A gas that obeys these assumptions perfectly is called an <b>ideal gas</b>.</p>

<h2>The postulates (assumptions) of kinetic theory</h2>
<ol>
<li><b>A gas consists of a very large number of identical molecules.</b> For one kind of gas, all molecules have the same mass.</li>
<li><b>The molecules are in continuous random motion.</b> They move in straight lines in all directions with a range of speeds, until they collide.</li>
<li><b>The size of a molecule is negligible</b> compared with the average distance between molecules. The molecules themselves take up almost none of the container's volume.</li>
<li><b>Molecules exert no force on each other except during collisions.</b> Between collisions they move freely in straight lines at constant speed (gravity is ignored).</li>
<li><b>Collisions are perfectly elastic.</b> Total kinetic energy and momentum are conserved when molecules hit each other or the walls.</li>
<li><b>The duration of a collision is negligible</b> compared with the time between collisions.</li>
<li><b>Newton's laws of motion apply</b> to the molecules.</li>
</ol>

<div class="callout idea"><span class="ct">Read the postulates as a story</span><p>Tiny, hard, perfectly bouncy balls flying around in a huge empty space, ignoring each other until they bump. That is all an ideal gas is.</p></div>

<div data-sim="gasbox"></div>

<h2>When is a real gas nearly ideal?</h2>
<p>Real molecules have some size and do attract each other slightly. These effects matter when molecules are crowded together or moving slowly. So a real gas behaves most like an ideal gas when:</p>
<ul>
<li><b>pressure is low</b>: molecules are far apart, so their own volume and attractions hardly matter;</li>
<li><b>temperature is high</b>: molecules move so fast that weak attractions cannot hold them together.</li>
</ul>
<p>At high pressure and low temperature, gases depart from ideal behaviour and can even turn into liquids.</p>

<h3>Mean free path</h3>
<p>Molecules move very fast, yet a smell takes seconds to cross a room. The reason: each molecule collides billions of times per second and keeps changing direction. The average distance a molecule travels between two collisions is called its <b>mean free path</b>, about $10^{-7}$ m for air at room conditions.</p>`,
      exam: [
        'Be able to write all the postulates, numbered. This is a favourite 5-mark lead-in to the pressure derivation.',
        'Ideal behaviour: low pressure and high temperature (MCQ 13.1 in the book).',
        'Know which statement is NOT a postulate: collisions are elastic, not inelastic.',
      ],
      check: [
        { q: 'According to kinetic theory, collisions between gas molecules are', o: ['perfectly inelastic', 'perfectly elastic', 'partly elastic', 'impossible'], a: 1, why: 'Kinetic energy is conserved in every collision of an ideal gas.' },
        { q: 'Real gases behave most like ideal gases at', o: ['high pressure, low temperature', 'low pressure, high temperature', 'high pressure, high temperature', 'low pressure, low temperature'], a: 1, why: 'Molecules are far apart (low P) and fast (high T), so size and attraction effects are negligible.' },
        { q: 'Which is an assumption of the kinetic theory of gases?', o: ['Molecules attract each other strongly', 'Molecules are at rest', 'The volume of the molecules themselves is negligible', 'Collisions last a long time'], a: 2, why: 'Molecules are treated as points compared with the space between them.' },
      ],
    },
    {
      id: '13.3', mins: 15,
      hook: R`A gas pushes on its container because billions of molecules bounce off the walls every second. Each bounce is a tiny push; together they make a steady pressure. Here we turn that picture into an equation.`,
      body: R`
<h2>The idea in one sentence</h2>
<p>Pressure is force per unit area, and force is rate of change of momentum. So we work out how much momentum the molecules hand to a wall each second.</p>

<div data-sim="onemolecule"></div>

<h2>Derivation of $PV=\tfrac13 Nm\langle v^2\rangle$</h2>
<p>Take a cube of side $L$ containing $N$ molecules of an ideal gas, each of mass $m$. Face A is the face perpendicular to the $x$-axis.</p>
<div class="deriv">
<div class="step"><b>Step 1: one collision.</b> A molecule moving with velocity components $(v_{x}, v_{y}, v_{z})$ strikes face A. The collision is elastic, so $v_x$ reverses while $v_y,v_z$ are unchanged.
$$\Delta p = (-mv_x) - (mv_x) = -2mv_x$$
The momentum given <em>to the wall</em> is $+2mv_x$.</div>
<div class="step"><b>Step 2: how often it hits face A.</b> To hit face A again it must cross to the opposite face and back, a distance $2L$:
$$\Delta t = \frac{2L}{v_x}$$</div>
<div class="step"><b>Step 3: force by one molecule.</b> Newton's second law, $F=\Delta p/\Delta t$:
$$F_1 = \frac{2mv_x}{2L/v_x} = \frac{mv_x^2}{L}$$</div>
<div class="step"><b>Step 4: all $N$ molecules.</b> Each has its own $v_x$, so
$$F = \frac{m}{L}\left(v_{1x}^2+v_{2x}^2+\dots+v_{Nx}^2\right) = \frac{mN}{L}\langle v_x^2\rangle$$
where $\langle v_x^2\rangle$ is the average of $v_x^2$ over all molecules.</div>
<div class="step"><b>Step 5: pressure.</b> Area of face A is $L^2$ and volume $V=L^3$:
$$P=\frac{F}{L^2}=\frac{Nm\langle v_x^2\rangle}{L^3}=\frac{Nm\langle v_x^2\rangle}{V}$$</div>
<div class="step"><b>Step 6: from one direction to three.</b> For each molecule $v^2=v_x^2+v_y^2+v_z^2$. Motion is random, so no direction is special: $\langle v_x^2\rangle=\langle v_y^2\rangle=\langle v_z^2\rangle$. Hence $\langle v^2\rangle = 3\langle v_x^2\rangle$, i.e. $\langle v_x^2\rangle=\tfrac13\langle v^2\rangle$.</div>
<div class="step"><b>Result.</b>
$$\boxed{P=\frac13\,\frac{Nm}{V}\,\langle v^2\rangle \quad\text{or}\quad PV=\frac13 Nm\langle v^2\rangle}$$</div>
</div>

<h3>Writing it with density, and getting $v_{rms}$</h3>
<div class="deriv">
<div class="step"><b>Step 1: bring in density.</b> $N$ molecules each of mass $m$ have total mass $Nm$. Density is mass per volume, so
$$\rho=\frac{Nm}{V}$$</div>
<div class="step"><b>Step 2: substitute.</b> In $P=\dfrac13\cdot\dfrac{Nm}{V}\cdot\langle v^2\rangle$, the group $\dfrac{Nm}{V}$ is just $\rho$:
$$P=\frac13\rho\langle v^2\rangle$$</div>
<div class="step"><b>Step 3: make $\langle v^2\rangle$ the subject.</b> Multiply both sides by 3:
$$3P=\rho\langle v^2\rangle$$
then divide both sides by $\rho$:
$$\langle v^2\rangle=\frac{3P}{\rho}$$</div>
<div class="step"><b>Step 4: take the square root.</b> The square root of the mean of the squares is, by definition, the root-mean-square speed:
$$v_{rms}=\sqrt{\langle v^2\rangle}=\sqrt{\frac{3P}{\rho}}$$</div>
</div>
<p><b>What "root-mean-square" means, with numbers.</b> Suppose three molecules move at 1, 2 and 3 m/s. Square each speed: 1, 4, 9. Take the mean: $(1+4+9)/3=4.67$. Take the square root: $\sqrt{4.67}=2.16$ m/s. That is $v_{rms}$. (The ordinary average would be 2 m/s; squaring first gives the fast molecules more weight.) We use it here because pressure depends on $v^2$, not on $v$.</p>
<p>Another useful form uses $n=N/V$, the number of molecules per unit volume: $P=\tfrac13 nm\langle v^2\rangle$.</p>

<div class="callout idea"><span class="ct">What the formula tells you</span>
<ul>
<li>More molecules in the same volume → more hits → more pressure ($P\propto N/V$). Squash a gas into half the volume at the same temperature and its pressure doubles (Boyle's law).</li>
<li>Faster molecules hit harder <em>and</em> more often → pressure goes as $v^2$.</li>
<li>If the density is doubled with everything else unchanged, pressure doubles.</li>
</ul></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> At STP, nitrogen has density $1.25\ \text{kg m}^{-3}$ and pressure $1.01\times10^5$ Pa. Find the rms speed of its molecules.</div>
<details><summary>Show solution</summary><div class="ex-a">
<p>Write the formula: $v_{rms}=\sqrt{\dfrac{3P}{\rho}}$.</p>
<p>Substitute: $v_{rms}=\sqrt{\dfrac{3\times1.01\times10^5}{1.25}}$.</p>
<p>Top line first: $3\times1.01\times10^5=3.03\times10^5$. Divide: $\dfrac{3.03\times10^5}{1.25}=2.42\times10^5$.</p>
<p>Square root: $\sqrt{2.42\times10^5}=492\ \text{m s}^{-1}$.</p>
<p>Nearly 500 m/s, faster than a jet airliner, yet the molecules hardly get anywhere because they collide constantly.</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> Find the rms speed of hydrogen molecules at STP. Density of hydrogen $=8.957\times10^{-2}\ \text{kg m}^{-3}$; standard pressure is 76 cm of mercury ($\rho_{Hg}=13600\ \text{kg m}^{-3}$, $g=9.8\ \text{m s}^{-2}$).</div>
<details><summary>Show solution</summary><div class="ex-a">
<p><b>Pressure first.</b> 76 cm $=0.76$ m of mercury, so $P=h\rho_{Hg} g = 0.76\times13600\times9.8=1.013\times10^5$ Pa.</p>
<p><b>Then the speed.</b> $v_{rms}=\sqrt{\dfrac{3P}{\rho}}=\sqrt{\dfrac{3\times1.013\times10^5}{8.957\times10^{-2}}}=\sqrt{\dfrac{3.039\times10^5}{8.957\times10^{-2}}}=\sqrt{3.39\times10^6}$</p>
<p>$v_{rms}=1.84\times10^3\ \text{m s}^{-1}$</p></div></details></div>

<div data-sim="gasbox"></div>`,
      keyEq: [[R`P=\tfrac13\rho\langle v^2\rangle`, 'pressure from kinetic theory'], [R`PV=\tfrac13Nm\langle v^2\rangle`, 'same, with volume'], [R`v_{rms}=\sqrt{3P/\rho}`, 'rms speed from P and ρ']],
      exam: [
        R`Derivation of $PV=\tfrac13Nm\langle v^2\rangle$ is a likely 5-mark long question (book CQ 13.1). Practise it with a labelled cube diagram, all six steps, and the reason $\langle v_x^2\rangle=\tfrac13\langle v^2\rangle$.`,
        R`Numericals: use $v_{rms}=\sqrt{3P/\rho}$ (book NP 13.1 and 13.2). Convert cm of Hg to pascals with $P=h\rho g$.`,
      ],
      check: [
        { q: 'If the density of a gas is doubled with everything else unchanged, its pressure', o: ['halves', 'stays the same', 'doubles', 'becomes four times'], a: 2, why: 'P = ⅓ρ⟨v²⟩, so P ∝ ρ.' },
        { q: R`In the derivation, the momentum change of a molecule hitting the wall elastically is`, o: [R`$mv_x$`, R`$2mv_x$`, R`zero`, R`$mv_x/2$`], a: 1, why: R`It goes from $+mv_x$ to $-mv_x$, a change of magnitude $2mv_x$.` },
        { q: R`The factor $\tfrac13$ in $P=\tfrac13\rho\langle v^2\rangle$ comes from`, o: ['three walls of the cube being hit', R`random motion: $\langle v_x^2\rangle=\langle v_y^2\rangle=\langle v_z^2\rangle$`, 'the molecule hitting the wall three times', 'the cube having volume L³'], a: 1, why: R`Since $\langle v^2\rangle$ is shared equally among three directions, $\langle v_x^2\rangle=\tfrac13\langle v^2\rangle$.` },
      ],
    },
    {
      id: '13.4', mins: 14,
      hook: R`Temperature is not a mysterious "hotness". It is simply a measure of how much kinetic energy the molecules have on average. This topic proves it.`,
      body: R`
<h2>Joining kinetic theory to the gas law</h2>
<p>We have two equations for the same gas:</p>
$$PV=\tfrac13 Nm\langle v^2\rangle \quad\text{(kinetic theory)}\qquad\qquad PV=NkT \quad\text{(ideal gas law)}$$
<p>Here $k=1.38\times10^{-23}\ \text{J K}^{-1}$ is the <b>Boltzmann constant</b> and $T$ is absolute temperature in kelvin.</p>

<h3>Where $PV=NkT$ comes from</h3>
<div class="deriv">
<div class="step"><b>Step 1.</b> The ideal gas equation for $n$ moles is $PV=nRT$, with $R=8.314\ \text{J mol}^{-1}\text{K}^{-1}$.</div>
<div class="step"><b>Step 2.</b> One mole contains $N_A=6.02\times10^{23}$ molecules, so $N$ molecules are $n=\dfrac{N}{N_A}$ moles. Substitute:
$$PV=\frac{N}{N_A}RT=N\left(\frac{R}{N_A}\right)T$$</div>
<div class="step"><b>Step 3.</b> The bracket is the gas constant for one molecule, the Boltzmann constant: $k=\dfrac{R}{N_A}=\dfrac{8.314}{6.02\times10^{23}}=1.38\times10^{-23}\ \text{J K}^{-1}$. So
$$PV=NkT$$</div>
</div>

<h3>Average translational K.E.</h3>
<div class="deriv">
<div class="step"><b>Step 1: both equations have the same left side $PV$,</b> so their right sides are equal:
$$\tfrac13Nm\langle v^2\rangle = NkT$$</div>
<div class="step"><b>Step 2: cancel $N$</b> (it appears on both sides):
$$\tfrac13 m\langle v^2\rangle = kT$$</div>
<div class="step"><b>Step 3: we want $\tfrac12m\langle v^2\rangle$</b> (the form of kinetic energy). To turn $\tfrac13$ into $\tfrac12$, multiply both sides by $\tfrac32$, because $\tfrac32\times\tfrac13=\tfrac12$:
$$\frac32\times\frac13 m\langle v^2\rangle=\frac32kT\quad\Rightarrow\quad\frac12 m\langle v^2\rangle=\frac32kT$$</div>
<div class="step"><b>Step 4.</b> The left side is the average translational kinetic energy of one molecule:
$$\boxed{\langle \text{K.E.}\rangle=\frac12m\langle v^2\rangle=\frac32kT}$$</div>
</div>

<h2>What this result means</h2>
<ul>
<li><b>Temperature is a direct measure of average translational K.E.</b> Double the absolute temperature and you double the average K.E. of the molecules.</li>
<li><b>It does not depend on the kind of gas.</b> At the same temperature, a hydrogen molecule and an oxygen molecule have the <em>same</em> average K.E. In a mixture of gases, the mean K.E. per molecule is equal for every gas.</li>
<li><b>At absolute zero</b> ($T=0$ K) the classical model gives zero translational K.E.: molecular motion would stop. (Quantum physics says a tiny "zero-point" energy remains, but the classical answer is zero.)</li>
</ul>

<div data-sim="kemix"></div>

<h2>The rms speed formula, step by step</h2>
<p>Start from the result we just proved and make $v$ the subject.</p>
<div class="deriv">
<div class="step"><b>Step 1: start.</b>
$$\frac12m\langle v^2\rangle=\frac32kT$$</div>
<div class="step"><b>Step 2: clear the fractions.</b> Multiply both sides by 2:
$$m\langle v^2\rangle=3kT$$</div>
<div class="step"><b>Step 3: get $\langle v^2\rangle$ alone.</b> Divide both sides by $m$:
$$\langle v^2\rangle=\frac{3kT}{m}$$</div>
<div class="step"><b>Step 4: take the square root of both sides.</b> $\sqrt{\langle v^2\rangle}$ is the root of the mean of the squared speeds, which is exactly $v_{rms}$:
$$v_{rms}=\sqrt{\langle v^2\rangle}=\sqrt{\frac{3kT}{m}}$$</div>
<div class="step"><b>Step 5: the "per mole" form.</b> Multiply the top and bottom inside the root by Avogadro's number $N_A$ (this changes nothing, because $N_A/N_A=1$):
$$v_{rms}=\sqrt{\frac{3(kN_A)T}{(mN_A)}}$$
Now $kN_A=R$ (the gas constant, since $k=R/N_A$) and $mN_A=M$ (the mass of one mole, the molar mass). So
$$v_{rms}=\sqrt{\frac{3RT}{M}}$$
Use $M$ in <b>kg per mole</b>: oxygen $M=32\ \text{g mol}^{-1}=0.032\ \text{kg mol}^{-1}$.</div>
<div class="step"><b>Step 6: check against the pressure form.</b> From topic 13.3, $v_{rms}=\sqrt{3P/\rho}$. Since $P=\dfrac{NkT}{V}$ and $\rho=\dfrac{Nm}{V}$, dividing gives $\dfrac{P}{\rho}=\dfrac{NkT/V}{Nm/V}=\dfrac{kT}{m}$. So $\sqrt{3P/\rho}=\sqrt{3kT/m}$: the same formula.</div>
</div>
$$\boxed{v_{rms}=\sqrt{\frac{3kT}{m}}=\sqrt{\frac{3RT}{M}}=\sqrt{\frac{3P}{\rho}}}$$

<h3>Using it for ratios (most MCQs)</h3>
<p>In $v_{rms}=\sqrt{3kT/m}$ the 3 and $k$ never change, so $v_{rms}\propto\sqrt{\dfrac{T}{m}}$. To compare two situations, write the formula for each and divide:</p>
$$\frac{v_2}{v_1}=\frac{\sqrt{3kT_2/m_2}}{\sqrt{3kT_1/m_1}}=\sqrt{\frac{T_2}{T_1}\times\frac{m_1}{m_2}}$$
<ul><li>Same gas ($m_1=m_2$): $\dfrac{v_2}{v_1}=\sqrt{\dfrac{T_2}{T_1}}$. Four times the temperature: $\sqrt4=2$, twice the speed.</li>
<li>Same temperature ($T_1=T_2$): $\dfrac{v_2}{v_1}=\sqrt{\dfrac{m_1}{m_2}}=\sqrt{\dfrac{M_1}{M_2}}$. Lighter molecules are faster. For O₂ ($M=32$) and H₂ ($M=2$):
$$\frac{v_{O_2}}{v_{H_2}}=\sqrt{\frac{M_{H_2}}{M_{O_2}}}=\sqrt{\frac{2}{32}}=\sqrt{\frac{1}{16}}=\frac14\qquad\Rightarrow\qquad v_{O_2}:v_{H_2}=1:4$$</li></ul>

<div class="example"><div class="ex-q"><b>Worked example.</b> The rms speed of a gas at 27 °C is $v$. What is it at 327 °C?</div>
<details><summary>Show solution</summary><div class="ex-a"><p><b>Step 1: convert to kelvin</b> (the formula needs absolute temperature): $T_1=27+273=300$ K, $T_2=327+273=600$ K.</p><p><b>Step 2: same gas, so</b> $\dfrac{v_2}{v_1}=\sqrt{\dfrac{T_2}{T_1}}=\sqrt{\dfrac{600}{300}}=\sqrt2$.</p><p><b>Step 3:</b> $v_2=\sqrt2\,v\approx1.41v$.</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> $v_{rms}$ of a gas is 300 m/s. Its absolute temperature is halved and its molecular mass is doubled. Find the new $v_{rms}$.</div>
<details><summary>Show solution</summary><div class="ex-a"><p><b>Step 1:</b> new values $T_2=\tfrac12T_1$ and $m_2=2m_1$.</p><p><b>Step 2:</b> $\dfrac{v_2}{v_1}=\sqrt{\dfrac{T_2}{T_1}\times\dfrac{m_1}{m_2}}=\sqrt{\dfrac12\times\dfrac12}=\sqrt{\dfrac14}=\dfrac12$.</p><p><b>Step 3:</b> $v_2=\dfrac12\times300=150\ \text{m s}^{-1}$.</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> Find the rms speed of oxygen molecules at 27 °C. ($R=8.314\ \text{J mol}^{-1}\text{K}^{-1}$, $M=0.032\ \text{kg mol}^{-1}$)</div>
<details><summary>Show solution</summary><div class="ex-a"><p><b>Step 1:</b> $T=27+273=300$ K.</p><p><b>Step 2:</b> $v_{rms}=\sqrt{\dfrac{3RT}{M}}=\sqrt{\dfrac{3\times8.314\times300}{0.032}}$.</p><p><b>Step 3:</b> top line $3\times8.314\times300=7483$; divide by 0.032: $\dfrac{7483}{0.032}=2.34\times10^5$.</p><p><b>Step 4:</b> $v_{rms}=\sqrt{2.34\times10^5}=484\ \text{m s}^{-1}$.</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> Find the average translational K.E. of an oxygen or nitrogen molecule at room temperature (300 K).</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$\langle \text{K.E.}\rangle=\tfrac32kT=\tfrac32\times1.38\times10^{-23}\times300$.</p><p>$\tfrac32\times300=450$, and $450\times1.38\times10^{-23}=6.21\times10^{-21}\ \text{J}$.</p><p>The same for both gases, because it depends only on temperature.</p></div></details></div>

<h3>Counting molecules with $PV=NkT$</h3>
<p>The number of molecules per unit volume is $n=N/V=P/kT$. At STP, $n=\dfrac{1.01\times10^5}{1.38\times10^{-23}\times273}=2.7\times10^{25}\ \text{m}^{-3}$.</p>

<div class="callout idea"><span class="ct">Why heating a sealed gas raises its pressure</span><p>Heating raises $T$, so the molecules' average K.E. and speed increase. They hit the walls harder and more often, so pressure goes up. And if you squash a gas at constant temperature, the K.E. per molecule stays the same but there are more molecules per unit volume, so more hits per second and higher pressure.</p></div>`,
      keyEq: [[R`\tfrac12m\langle v^2\rangle=\tfrac32kT`, 'average translational K.E.'], [R`v_{rms}=\sqrt{3kT/m}=\sqrt{3RT/M}`, 'rms speed'], [R`PV=NkT,\ k=R/N_A`, 'ideal gas law per molecule']],
      exam: [
        R`Book CQ 13.5: "Show that temperature of a gas is a direct measure of the average translational K.E." is this exact derivation.`,
        'Remember to convert °C to K in every numerical.',
        R`Ratio questions: $v_{rms}\propto\sqrt{T/m}$. MCQs 13.2, 13.3, 13.4 all use it.`,
      ],
      check: [
        { q: 'At the same temperature, the ratio of rms speeds of O₂ to H₂ is', o: ['1 : 1', '1 : 4', '4 : 1', '16 : 1'], a: 1, why: 'v ∝ 1/√M; √(2/32) = 1/4.' },
        { q: 'The average translational K.E. of a gas molecule depends on', o: ['the mass of the molecule only', 'absolute temperature only', 'pressure only', 'volume only'], a: 1, why: '⟨K.E.⟩ = (3/2)kT.' },
        { q: 'If the absolute temperature of a gas is made four times, its rms speed becomes', o: ['four times', 'twice', 'half', 'sixteen times'], a: 1, why: 'v ∝ √T, √4 = 2.' },
      ],
    },
    {
      id: '13.5', mins: 12,
      hook: R`Kinetic theory uses averages over enormous numbers of molecules. That habit of thinking, predicting the behaviour of a crowd without tracking individuals, grew into a whole branch of physics: statistical mechanics.`,
      body: R`
<h2>From one molecule to a crowd</h2>
<p>In the derivations so far we used averages such as $\langle v^2\rangle$. We never needed to know any single molecule's speed. This is the heart of <b>statistical physics</b>: when a system has a huge number of particles (around $10^{23}$), random individual behaviour averages out into precise, predictable bulk behaviour. A casino cannot predict one throw of a die, but it can predict its income over a million throws.</p>
<p>The ideal gas model is the simplest system that statistical mechanics can solve exactly. That is why it became the base from which the field grew.</p>

<h2>The Maxwell–Boltzmann speed distribution</h2>
<p>Molecules in a gas do not all move at the same speed. Collisions keep changing speeds, but the <em>fraction</em> of molecules having a given speed stays fixed at a given temperature. James Clerk Maxwell and Ludwig Boltzmann found that distribution. Its graph is the curve in the simulation below.</p>

<div data-sim="maxwell"></div>

<h3>Features of the curve</h3>
<ul>
<li>It starts at zero (very few molecules are almost at rest), rises to a peak, then falls off with a long tail (a few molecules are very fast).</li>
<li>The peak is the <b>most probable speed</b> $v_p=\sqrt{2kT/m}$.</li>
<li>The <b>mean speed</b> $\bar v=\sqrt{8kT/\pi m}$ is a bit larger, because the tail drags the average to the right.</li>
<li>The <b>rms speed</b> $v_{rms}=\sqrt{3kT/m}$ is larger still. Always $v_p<\bar v<v_{rms}$, in the ratio $\sqrt2:\sqrt{8/\pi}:\sqrt3\approx1:1.13:1.22$.</li>
<li>At a higher temperature the curve shifts right and flattens. The area under it stays the same because it represents the total number of molecules.</li>
<li>A heavier gas at the same temperature has a narrower curve peaked at a lower speed.</li>
</ul>

<h3>Where the three speeds come from</h3>
<p>The Maxwell–Boltzmann curve has the shape
$$f(v)=C\,v^2e^{-mv^2/2kT}$$
where $C$ is a constant. The $v^2$ makes it rise from zero; the exponential makes it fall away at high speed.</p>
<div class="deriv">
<div class="step"><b>Most probable speed (the peak).</b> At the top of the curve its slope is zero, so set $\dfrac{df}{dv}=0$. Using the product rule:
$$\frac{df}{dv}=C\left[2v\,e^{-mv^2/2kT}+v^2\left(-\frac{mv}{kT}\right)e^{-mv^2/2kT}\right]=Cv\,e^{-mv^2/2kT}\left[2-\frac{mv^2}{kT}\right]$$
The front factor is never zero for $v>0$, so the bracket must be zero:
$$2-\frac{mv_p^2}{kT}=0\;\Rightarrow\;v_p^2=\frac{2kT}{m}\;\Rightarrow\;v_p=\sqrt{\frac{2kT}{m}}$$</div>
<div class="step"><b>Mean speed.</b> Averaging $v$ over the whole curve (an integral you will meet in university) gives
$$\bar v=\sqrt{\frac{8kT}{\pi m}}$$</div>
<div class="step"><b>rms speed.</b> From $\tfrac12m\langle v^2\rangle=\tfrac32kT$ (topic 13.4): $v_{rms}=\sqrt{\dfrac{3kT}{m}}$.</div>
<div class="step"><b>Comparing them.</b> All three have the form $\sqrt{(\text{number})\times kT/m}$, so compare the numbers:
$$v_p:\bar v:v_{rms}=\sqrt2:\sqrt{\tfrac{8}{\pi}}:\sqrt3=1.414:1.596:1.732$$
Divide each by 1.414: $\;1:1.13:1.22$. So $v_p<\bar v<v_{rms}$ always.</div>
<div class="step"><b>Per-mole forms.</b> Replacing $k/m$ by $R/M$ exactly as in topic 13.4: $v_p=\sqrt{\dfrac{2RT}{M}}$, $\bar v=\sqrt{\dfrac{8RT}{\pi M}}$, $v_{rms}=\sqrt{\dfrac{3RT}{M}}$.</div>
</div>

<h2>Boltzmann's distribution law</h2>
<p>Boltzmann generalised the idea to energy. In a system at temperature $T$, the number of particles with energy $E$ is proportional to the <b>Boltzmann factor</b>:</p>
$$N(E)\propto e^{-E/kT}$$
<ul>
<li>Low-energy states are always the most populated.</li>
<li>High-energy states become populated only when $kT$ is comparable to $E$. Raising the temperature lifts more particles into high-energy states.</li>
<li>Example: air is denser near the ground because a molecule's potential energy $mgh$ increases with height; the number of molecules per unit volume falls as $e^{-mgh/kT}$.</li>
</ul>
<p>This explains why a reaction or evaporation speeds up so sharply with temperature: the tail of fast, energetic molecules grows rapidly. It is also why water evaporates at room temperature: some molecules in the tail always have enough energy to escape. Lower the pressure above the water enough and so many molecules can escape that it boils at room temperature, without heating.</p>

<h2>Real gases: improving the model</h2>
<p>The ideal model ignores molecular size and attraction. Johannes van der Waals modified the ideal gas equation to include both:</p>
$$\left(P+\frac{a n^2}{V^2}\right)(V-nb)=nRT$$
<p>$b$ corrects for the volume the molecules themselves occupy, and $a$ corrects for the attraction between molecules (which slightly reduces the pressure on the walls). This shows how the ideal model is a foundation: real-gas behaviour comes from adding corrections to it.</p>`,
      keyEq: [[R`v_p=\sqrt{2kT/m}`, 'most probable speed'], [R`\bar v=\sqrt{8kT/\pi m}`, 'mean speed'], [R`v_{rms}=\sqrt{3kT/m}`, 'rms speed'], [R`N(E)\propto e^{-E/kT}`, 'Boltzmann factor']],
      exam: [
        'Book CQ 13.2: write expressions for rms and most probable speed. CQ 13.3: explain the Boltzmann distribution law. Learn this page for both.',
        R`Remember the order $v_p<\bar v<v_{rms}$ and sketch the curve at two temperatures.`,
      ],
      check: [
        { q: 'For a gas at a given temperature, which is largest?', o: ['most probable speed', 'mean speed', 'rms speed', 'they are equal'], a: 2, why: '$v_p$ : v̄ : $v_{rms}$ = 1 : 1.13 : 1.22.' },
        { q: 'When the temperature of a gas rises, its Maxwell–Boltzmann curve', o: ['shifts left and gets taller', 'shifts right and flattens', 'does not change', 'becomes a straight line'], a: 1, why: 'More molecules have high speeds; the area (total number) stays constant.' },
        { q: R`According to Boltzmann's law, the number of particles with energy $E$ is proportional to`, o: [R`$e^{E/kT}$`, R`$e^{-E/kT}$`, R`$E/kT$`, R`$kT/E$`], a: 1, why: 'Higher-energy states are exponentially less populated.' },
      ],
    },
    {
      id: '13.6',
      body: R`<p>Stars are balls of gas. Gravity pulls every layer inward; the pressure of the hot gas (and radiation) pushes outward. While the two balance (hydrostatic equilibrium) the star is stable. When the fuel runs out, the outward pressure drops, gravity wins and the core contracts. What remains depends on the star's mass: a white dwarf, a neutron star or a black hole.</p><p>It is a nice use of the kinetic idea of gas pressure, which is why it sits in this chapter, but it is not examined.</p>`,
    },
  ]);

  PS.addFormulas(13, [
    { name: 'Pressure of a gas', tex: R`P=\tfrac13\rho\langle v^2\rangle=\tfrac13\tfrac{Nm}{V}\langle v^2\rangle`, topic: '13.3' },
    { name: 'rms speed from P and ρ', tex: R`v_{rms}=\sqrt{3P/\rho}`, topic: '13.3' },
    { name: 'Average translational K.E.', tex: R`\tfrac12m\langle v^2\rangle=\tfrac32kT`, topic: '13.4' },
    { name: 'rms speed from T', tex: R`v_{rms}=\sqrt{3kT/m}=\sqrt{3RT/M}`, topic: '13.4' },
    { name: 'Ideal gas law (molecules)', tex: R`PV=NkT`, topic: '13.4' },
    { name: 'Boltzmann constant', tex: R`k=R/N_A=1.38\times10^{-23}\ \text{J K}^{-1}`, topic: '13.4' },
    { name: 'Most probable speed', tex: R`v_p=\sqrt{2kT/m}`, topic: '13.5' },
    { name: 'Mean speed', tex: R`\bar v=\sqrt{8kT/\pi m}`, topic: '13.5' },
  ]);
})();
