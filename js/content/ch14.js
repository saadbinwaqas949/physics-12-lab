/* Chapter 14 — Simple Harmonic Motion */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw;
  PS.chapter(14).intro = R`<p>A swing, a guitar string, the needle of a sewing machine, a car on its springs, the atoms in every solid: all of them go back and forth around a resting position. Simple harmonic motion is the cleanest version of that back-and-forth. Master it here and you will meet it again in waves, AC circuits and even quantum physics.</p>`;

  /* ---------- helpers ---------- */
  function trace(g, box, pts, col, xr, yr) { const m = D.axes(g, box, xr, yr, { grid: false }); D.plot(g, m, pts, null, col, 2); return m; }
  function block(g, x, y, w, h, col = C.wave, label) { D.rect(g, x - w / 2, y - h / 2, w, h, col, null, 0, 6); if (label) D.text(g, label, x, y, '#07202A', 12, 'center', 'middle', '700'); }

  /* 14.1 vocabulary oscillator with live x–t graph */
  PS.sim('shmvocab', {
    title: 'Amplitude, period, frequency: see them on the graph',
    info: 'The block oscillates; the graph records its displacement against time. Change amplitude and frequency and watch which part of the graph each one controls.',
    h: 330,
    controls: [
      { k: 'A', label: 'Amplitude x₀', min: 0.2, max: 1, step: 0.05, val: 0.7, unit: 'm' },
      { k: 'f', label: 'Frequency f', min: 0.2, max: 2, step: 0.05, val: 0.5, unit: 'Hz' },
    ],
    init(s) { s.hist = []; },
    tick(s, dt) { s.x = s.A * Math.sin(2 * Math.PI * s.f * s.t); s.hist.push([s.t, s.x]); while (s.hist.length && s.hist[0][0] < s.t - 6) s.hist.shift(); },
    draw(g, s, W, H) {
      const cy = 70, cx = W / 2, sc = Math.min(W * 0.35, 220);
      D.line(g, 30, cy + 26, W - 30, cy + 26, C.line2, 2);
      D.line(g, cx, cy - 34, cx, cy + 34, C.mut, 1, [4, 4]); D.text(g, 'mean position', cx, cy - 42, C.mut, 11, 'center');
      D.line(g, cx - s.A * sc, cy - 30, cx - s.A * sc, cy + 30, C.violetA(0.5), 1, [2, 4]); D.line(g, cx + s.A * sc, cy - 30, cx + s.A * sc, cy + 30, C.violetA(0.5), 1, [2, 4]);
      D.spring(g, 30, cy, cx + (s.x || 0) * sc - 22, cy, 12, 9, C.fg2);
      block(g, cx + (s.x || 0) * sc, cy, 44, 40, C.wave, 'm');
      const box = { x: 46, y: 140, w: W - 80, h: H - 170 };
      const m = D.axes(g, box, [s.t - 6, s.t], [-1.1, 1.1], { xl: 'time', yl: 'x' });
      D.plot(g, m, s.hist, null, C.wave, 2.2);
      const T = 1 / s.f;
      // mark one period ending now (if visible)
      const tp = s.t - T;
      if (tp > s.t - 6) { D.arrow(g, m.X(tp), box.y + 12, m.X(s.t), box.y + 12, C.signal, 1.5, 7); D.arrow(g, m.X(s.t), box.y + 12, m.X(tp), box.y + 12, C.signal, 1.5, 7); D.text(g, 'T', (m.X(tp) + m.X(s.t)) / 2, box.y + 2, C.signal, 12, 'center'); }
      D.arrow(g, box.x + 14, m.Y(0), box.x + 14, m.Y(s.A), C.violet, 1.5, 7); D.text(g, 'x₀', box.x + 20, m.Y(s.A / 2), C.violet, 12);
    },
    eq(s) {
      return [R`$x=x_0\sin\omega t=${s.A}\sin(${PS.num(2 * Math.PI * s.f, 3)}\,t)$`, R`Period $T=\dfrac1f=${PS.num(1 / s.f, 3)}$ s`, R`Angular frequency $\omega=2\pi f=${PS.num(2 * Math.PI * s.f, 3)}$ rad s$^{-1}$`, { t: R`Amplitude stretches the graph up and down; frequency squeezes it sideways.`, c: 'hi' }];
    },
  });

  /* 14.2 a = −ω²x with vectors and an a–x plot; compare with a non-linear force */
  PS.sim('shmax', {
    title: 'The SHM test: is acceleration proportional to −x?',
    info: 'Velocity (cyan) and acceleration (amber) arrows ride on the block. The right panel plots acceleration against displacement. For a Hooke spring it is a straight line through the origin with negative slope: that is SHM.',
    h: 320,
    controls: [
      { k: 'law', label: 'Restoring force', type: 'select', options: [['lin', 'Spring: F = −kx (SHM)'], ['cub', 'Stiffening: F = −kx³ (not SHM)']], val: 'lin' },
      { k: 'k', label: 'Spring constant k', min: 5, max: 60, step: 1, val: 20, unit: 'N/m' },
      { k: 'm', label: 'Mass m', min: 0.5, max: 5, step: 0.1, val: 1, unit: 'kg' },
      { k: 'A', label: 'Starting stretch', min: 0.2, max: 1, step: 0.05, val: 0.8, unit: 'm' },
    ],
    init(s) { s.x = s.A; s.v = 0; s.pts = []; s.lastCross = null; s.Tmeas = null; },
    onChange(s, k) { if (k === 'A' || k === 'law') { s.x = s.A; s.v = 0; s.pts = []; s.Tmeas = null; s.lastCross = null; } },
    tick(s, dt) {
      const n = 10, h = dt / n;
      for (let i = 0; i < n; i++) {
        const a = s.law === 'lin' ? (-s.k / s.m) * s.x : (-s.k / s.m) * s.x * s.x * s.x;
        const prev = s.x; s.v += a * h; s.x += s.v * h; s.a = a;
        if (prev < 0 && s.x >= 0) { if (s.lastCross != null) s.Tmeas = s.t + i * h - s.lastCross; s.lastCross = s.t + i * h; }
      }
      s.pts.push([s.x, s.a]); if (s.pts.length > 500) s.pts.shift();
    },
    draw(g, s, W, H) {
      const half = W * 0.55, cy = H * 0.45, cx = half / 2, sc = Math.min(half * 0.38, 170);
      D.line(g, 16, cy + 24, half - 10, cy + 24, C.line2, 2);
      D.line(g, cx, cy - 50, cx, cy + 40, C.mut, 1, [4, 4]);
      D.spring(g, 16, cy, cx + s.x * sc - 20, cy, 11, 8);
      block(g, cx + s.x * sc, cy, 40, 38, C.wave, 'm');
      D.arrow(g, cx + s.x * sc, cy - 32, cx + s.x * sc + s.v * 22, cy - 32, C.wave, 2.4); D.text(g, 'v', cx + s.x * sc + s.v * 22 + 6, cy - 32, C.wave, 12);
      D.arrow(g, cx + s.x * sc, cy + 44, cx + s.x * sc + (s.a || 0) * 6, cy + 44, C.signal, 2.4); D.text(g, 'a', cx + s.x * sc + (s.a || 0) * 6 + 6, cy + 44, C.signal, 12);
      const amax = s.law === 'lin' ? (s.k / s.m) * 1.05 : (s.k / s.m) * 1.05;
      const m = D.axes(g, { x: half + 30, y: 30, w: W - half - 50, h: H - 70 }, [-1.05, 1.05], [-amax, amax], { xl: 'x', yl: 'a', title: 'acceleration vs displacement' });
      D.plot(g, m, s.pts, null, C.signal, 2);
      if (s.pts.length) { const p = s.pts[s.pts.length - 1]; D.circle(g, m.X(p[0]), m.Y(p[1]), 5, C.signal); }
    },
    eq(s) {
      const w = Math.sqrt(s.k / s.m);
      const lines = s.law === 'lin'
        ? [R`$a=-\dfrac{k}{m}x=-${PS.num(s.k / s.m, 3)}\,x$`, R`$\omega=\sqrt{k/m}=${PS.num(w, 3)}$ rad/s → $T=2\pi/\omega=${PS.num((2 * Math.PI) / w, 3)}$ s`, { t: R`Measured period: ${s.Tmeas ? PS.num(s.Tmeas, 3) + ' s' : '…'} (independent of amplitude)`, c: 'ok' }]
        : [R`$a=-\dfrac{k}{m}x^3$ is not proportional to $x$`, { t: R`Measured period: ${s.Tmeas ? PS.num(s.Tmeas, 3) + ' s' : '…'}. Change the starting stretch: the period changes, so this is not SHM.`, c: 'bad' }];
      return lines;
    },
  });

  /* 14.2 (bonus intuition, uses excluded 14.4 idea) reference circle */
  PS.sim('refcircle', {
    title: 'Bonus intuition: the shadow of circular motion',
    info: 'A point goes round a circle at steady speed. Its shadow on the horizontal diameter moves exactly in SHM. This picture gives you the velocity formula for free.',
    h: 300,
    controls: [{ k: 'w', label: 'Angular speed ω', min: 0.3, max: 3, step: 0.1, val: 1, unit: 'rad/s' }],
    tick(s, dt) { s.th = (s.th || 0) + s.w * dt; },
    draw(g, s, W, H) {
      const r = Math.min(H * 0.36, W * 0.2), cx = W * 0.3, cy = H / 2, th = s.th || 0;
      D.circle(g, cx, cy, r, null, C.line2, 1.5);
      D.line(g, cx - r - 20, cy, cx + r + 20, cy, C.mut, 1);
      const px = cx + r * Math.cos(th), py = cy - r * Math.sin(th);
      D.line(g, cx, cy, px, py, C.fg2, 1.5); D.line(g, px, py, px, cy, C.mut, 1, [3, 3]);
      D.circle(g, px, py, 7, C.violet); D.circle(g, px, cy, 8, C.wave);
      D.arrow(g, px, py, px - 0.6 * r * Math.sin(th), py - 0.6 * r * Math.cos(th), C.violet, 2);
      D.arrow(g, px, cy + 18, px - 0.6 * r * Math.sin(th), cy + 18, C.wave, 2);
      D.text(g, 'θ = ωt', cx + 14, cy - 12, C.fg2, 12);
      const gx = W * 0.58, gw = W - gx - 20;
      const m = D.axes(g, { x: gx, y: 30, w: gw, h: H - 60 }, [0, 4 * Math.PI], [-1.1, 1.1], { xl: 'θ', yl: 'x' });
      D.plot(g, m, (t) => Math.cos(t), [0, 4 * Math.PI], C.waveA(0.35), 1.5);
      const tt = th % (4 * Math.PI); D.circle(g, m.X(tt), m.Y(Math.cos(tt)), 5, C.wave);
    },
    eq(s) { return [R`Shadow: $x=x_0\cos\omega t$`, R`Shadow velocity $v=-x_0\omega\sin\omega t$, and since $\sin\theta=\sqrt{1-x^2/x_0^2}$: $\;|v|=\omega\sqrt{x_0^2-x^2}$`]; },
  });

  /* 14.3 spring lab */
  PS.sim('springlab', {
    title: 'Mass–spring lab with a stopwatch',
    info: 'Change the mass and stiffness, pull the mass down and let go. The stopwatch times 5 oscillations, just as you would in the practical.',
    h: 340,
    controls: [
      { k: 'm', label: 'Mass m', min: 0.1, max: 2, step: 0.05, val: 0.5, unit: 'kg' },
      { k: 'k', label: 'Spring constant k', min: 5, max: 100, step: 1, val: 50, unit: 'N/m' },
      { k: 'A', label: 'Pull down by', min: 0.02, max: 0.15, step: 0.01, val: 0.1, unit: 'm' },
      { type: 'button', label: 'Release and time 5 oscillations', act: (s) => { s.y = s.A; s.v = 0; s.run = true; s.t0 = s.t; s.count = 0; s.timed = null; s.prev = s.A; } },
    ],
    init(s) { s.y = 0; s.v = 0; s.run = false; },
    onChange(s) { s.run = false; s.y = 0; s.v = 0; s.timed = null; },
    tick(s, dt) {
      if (!s.run) return;
      const n = 12, h = dt / n;
      for (let i = 0; i < n; i++) {
        const prev = s.y; s.v += (-s.k / s.m) * s.y * h; s.y += s.v * h;
        if (prev > 0 && s.y <= 0 && s.v < 0) { s.count++; if (s.count === 5 && !s.timed) s.timed = s.t + i * h - s.t0 + (0.25 * 2 * Math.PI * Math.sqrt(s.m / s.k)) * 0; }
      }
    },
    draw(g, s, W, H) {
      const cx = W * 0.3, top = 22;
      D.line(g, cx - 60, top, cx + 60, top, C.fg2, 4);
      const eq0 = top + 60 + (s.m * 9.8 / s.k) * 400, y = eq0 + s.y * 600;
      D.spring(g, cx, top, cx, y - 22, 14, 10);
      const sz = 26 + s.m * 14;
      block(g, cx, y, sz, sz, C.wave, `${s.m} kg`);
      D.line(g, cx + 50, eq0, cx + 90, eq0, C.mut, 1, [3, 3]); D.text(g, 'equilibrium', cx + 94, eq0, C.mut, 11);
      // stopwatch
      const sx = W * 0.72, sy = H * 0.45, r = Math.min(70, H * 0.22);
      D.circle(g, sx, sy, r, '#0F1728', C.line2, 2);
      const el = s.run ? (s.timed != null ? s.timed : s.t - s.t0) : 0;
      const ang = (el / 10) * 2 * Math.PI - Math.PI / 2;
      D.line(g, sx, sy, sx + Math.cos(ang) * r * 0.8, sy + Math.sin(ang) * r * 0.8, C.signal, 2.5);
      D.text(g, `${el.toFixed(2)} s`, sx, sy + r + 20, C.signal, 16, 'center', 'middle', '700');
      D.text(g, s.run ? `oscillations: ${Math.min(s.count || 0, 5)} / 5` : 'press Release', sx, sy + r + 42, C.mut, 12, 'center');
    },
    eq(s) {
      const T = 2 * Math.PI * Math.sqrt(s.m / s.k);
      return [R`$T=2\pi\sqrt{\dfrac{m}{k}}=2\pi\sqrt{\dfrac{${s.m}}{${s.k}}}=${PS.num(T, 3)}$ s`, R`$f=1/T=${PS.num(1 / T, 3)}$ Hz`,
        { t: s.timed ? R`Stopwatch: 5 oscillations in ${PS.num(s.timed, 4)} s → $T=${PS.num(s.timed / 5, 3)}$ s ✓` : s.run ? 'Stopwatch running…' : 'Press "Release" to start the stopwatch', c: s.timed ? 'ok' : '' },
        R`Amplitude does not appear in $T$: try a different pull and time again.`];
    },
  });

  /* 14.3 pendulum with real (non-linear) equation so the small-angle limit is visible */
  const PLACES = [['9.78', 'Equator, sea level (9.78)'], ['9.79', 'Karachi (9.79)'], ['9.77', 'Top of Everest (≈9.77)'], ['1.62', 'Moon (1.62)'], ['3.71', 'Mars (3.71)'], ['24.8', 'Jupiter (24.8)']];
  PS.sim('pendulum', {
    title: 'Simple pendulum: what sets the period?',
    info: 'Change length, place and starting angle. The formula assumes small angles; at large angles the measured period drifts above it. Mass has no effect, so there is no mass slider to tempt you.',
    h: 330,
    controls: [
      { k: 'L', label: 'Length l', min: 0.1, max: 2, step: 0.05, val: 1, unit: 'm' },
      { k: 'g', label: 'Where?', type: 'select', options: PLACES, val: '9.78' },
      { k: 'th0', label: 'Starting angle', min: 2, max: 80, step: 1, val: 10, unit: '°' },
    ],
    init(s) { s.th = (s.th0 * Math.PI) / 180; s.om = 0; s.last = null; s.T = null; },
    onChange(s) { s.th = (s.th0 * Math.PI) / 180; s.om = 0; s.last = null; s.T = null; },
    tick(s, dt) {
      const g0 = +s.g, n = 20, h = dt / n;
      for (let i = 0; i < n; i++) { const prev = s.om; s.om += (-g0 / s.L) * Math.sin(s.th) * h; s.th += s.om * h; if (prev > 0 && s.om <= 0) { const tt = s.t + i * h; if (s.last != null) s.T = tt - s.last; s.last = tt; } }
    },
    draw(g, s, W, H) {
      const px = W * 0.4, py = 20, len = (H - 70) * Math.min(1, 0.35 + s.L / 3);
      D.line(g, px - 70, py, px + 70, py, C.fg2, 4);
      const bx = px + len * Math.sin(s.th), by = py + len * Math.cos(s.th);
      D.line(g, px, py, px, py + len + 10, C.mut, 1, [3, 4]);
      D.line(g, px, py, bx, by, C.fg2, 1.6);
      D.circle(g, bx, by, 14, C.wave);
      g.beginPath(); g.strokeStyle = C.signalA(0.7); g.arc(px, py, 36, Math.PI / 2 - s.th, Math.PI / 2, s.th < 0); g.stroke();
      D.text(g, `${((s.th * 180) / Math.PI).toFixed(0)}°`, px + 40, py + 40, C.signal, 12);
      // restoring force components
      const F = 40 * Math.sin(s.th);
      D.arrow(g, bx, by, bx - F * Math.cos(s.th), by + F * Math.sin(s.th), C.signal, 2);
      D.text(g, 'mg sinθ', bx - F * Math.cos(s.th) - 6, by + F * Math.sin(s.th) + 14, C.signal, 11, 'right');
    },
    eq(s) {
      const T0 = 2 * Math.PI * Math.sqrt(s.L / +s.g);
      const err = s.T ? ((s.T - T0) / T0) * 100 : null;
      return [R`$T=2\pi\sqrt{\dfrac{l}{g}}=2\pi\sqrt{\dfrac{${s.L}}{${s.g}}}=${PS.num(T0, 4)}$ s`,
        { t: s.T ? R`Measured: ${PS.num(s.T, 4)} s (${err > 0.05 ? '+' : ''}${PS.num(err, 2)}% from the formula)` : 'Measuring…', c: err != null && Math.abs(err) < 1 ? 'ok' : 'hi' },
        R`Restoring force $F=-mg\sin\theta\approx-mg\,\dfrac{x}{l}$ only when $\theta$ is small`];
    },
  });

  /* 14.5 phase */
  PS.sim('phase', {
    title: 'Two oscillators, one phase difference',
    info: 'Both blocks have the same amplitude and frequency. Slide the phase difference and watch how far "ahead" the second one is. At 180° they always move in opposite directions.',
    h: 320,
    controls: [{ k: 'phi', label: 'Phase difference φ', min: 0, max: 360, step: 5, val: 90, unit: '°' }, { k: 'f', label: 'Frequency', min: 0.2, max: 1.2, step: 0.05, val: 0.4, unit: 'Hz' }],
    tick() {},
    draw(g, s, W, H) {
      const w = 2 * Math.PI * s.f, ph = (s.phi * Math.PI) / 180;
      const x1 = Math.sin(w * s.t), x2 = Math.sin(w * s.t - ph);
      const sc = Math.min(W * 0.18, 130), cx = W * 0.25;
      [[x1, 70, C.wave, 'A'], [x2, 140, C.violet, 'B']].forEach(([x, y, col, l]) => { D.line(g, cx - sc - 30, y + 20, cx + sc + 30, y + 20, C.line2, 1.5); block(g, cx + x * sc, y, 34, 34, col, l); });
      const m = D.axes(g, { x: W * 0.5, y: 30, w: W * 0.46, h: H - 70 }, [s.t - 3 / s.f, s.t], [-1.2, 1.2], { xl: 'time', title: 'x against t' });
      D.plot(g, m, (t) => Math.sin(w * t), [s.t - 3 / s.f, s.t], C.wave, 2);
      D.plot(g, m, (t) => Math.sin(w * t - ph), [s.t - 3 / s.f, s.t], C.violet, 2);
      // phasor
      const pcx = W * 0.25, pcy = H - 70, pr = 44;
      D.circle(g, pcx, pcy, pr, null, C.line2, 1);
      D.arrow(g, pcx, pcy, pcx + pr * Math.cos(w * s.t), pcy - pr * Math.sin(w * s.t), C.wave, 2);
      D.arrow(g, pcx, pcy, pcx + pr * Math.cos(w * s.t - ph), pcy - pr * Math.sin(w * s.t - ph), C.violet, 2);
      D.text(g, 'phase angles', pcx + pr + 10, pcy, C.mut, 11);
    },
    eq(s) {
      const d = s.phi % 360;
      const word = d === 0 ? 'in phase: they move together' : d === 180 ? 'in antiphase: always opposite' : d === 90 ? 'B lags A by a quarter cycle' : d === 270 ? 'B leads A by a quarter cycle' : `B lags A by ${PS.num(d / 360, 3)} of a cycle`;
      return [R`$x_A=x_0\sin\omega t,\quad x_B=x_0\sin(\omega t-\varphi)$`, R`$\varphi=${s.phi}^\circ=${PS.num((s.phi * Math.PI) / 180, 3)}$ rad. Time lag $\Delta t=\dfrac{\varphi}{2\pi}T=${PS.num(s.phi / 360 / s.f, 3)}$ s`, { t: word, c: 'hi' }];
    },
  });

  /* 14.7 energy */
  PS.sim('shmenergy', {
    title: 'Energy sloshing between K.E. and P.E.',
    info: 'Watch the bars: kinetic energy is greatest at the centre, potential energy at the ends, and the total never changes. Add friction to see the total drain away.',
    h: 330,
    controls: [
      { k: 'k', label: 'Spring constant k', min: 10, max: 100, step: 5, val: 40, unit: 'N/m' },
      { k: 'A', label: 'Amplitude x₀', min: 0.1, max: 0.5, step: 0.02, val: 0.3, unit: 'm' },
      { k: 'b', label: 'Friction (damping)', min: 0, max: 1, step: 0.05, val: 0 },
    ],
    init(s) { s.x = s.A; s.v = 0; },
    onChange(s, k) { if (k === 'A' || k === 'k') { s.x = s.A; s.v = 0; } },
    tick(s, dt) { const m = 1, n = 10, h = dt / n; for (let i = 0; i < n; i++) { s.v += ((-s.k * s.x - s.b * s.v) / m) * h; s.x += s.v * h; } },
    draw(g, s, W, H) {
      const Emax = 0.5 * s.k * s.A * s.A, KE = 0.5 * s.v * s.v, PE = 0.5 * s.k * s.x * s.x;
      const left = W * 0.6, cy = 60, cx = left / 2, sc = Math.min(left * 0.7, 380);
      D.line(g, 10, cy + 22, left - 10, cy + 22, C.line2, 2);
      D.spring(g, 10, cy, cx + s.x * sc - 18, cy, 11, 8);
      block(g, cx + s.x * sc, cy, 36, 36, C.wave, 'm');
      const m = D.axes(g, { x: 30, y: 120, w: left - 50, h: H - 160 }, [-0.55, 0.55], [0, 0.5 * 100 * 0.25 * 1.05], { xl: 'x', yl: 'energy (J)' });
      D.plot(g, m, (x) => 0.5 * s.k * x * x, [-0.55, 0.55], C.violet, 2);
      D.line(g, m.X(-s.A), m.Y(Emax), m.X(s.A), m.Y(Emax), C.leaf, 1.5, [5, 4]);
      D.line(g, m.X(s.x), m.Y(PE), m.X(s.x), m.Y(PE + KE), C.signal, 4);
      D.circle(g, m.X(s.x), m.Y(PE), 4, C.violet);
      const bx = left + 30, bw = (W - bx - 30) / 3, bh = H - 80, top = 30, sc2 = bh / Math.max(Emax, 0.001);
      [['K.E.', KE, C.signal], ['P.E.', PE, C.violet], ['Total', KE + PE, C.leaf]].forEach(([n, v, col], i) => {
        const x = bx + i * bw; D.rect(g, x + 6, top + bh - v * sc2, bw - 12, v * sc2, col, null, 0, 4); D.rect(g, x + 6, top, bw - 12, bh, null, C.line2, 1, 4); D.text(g, n, x + bw / 2, top + bh + 16, col, 12, 'center');
      });
    },
    eq(s) {
      const KE = 0.5 * s.v * s.v, PE = 0.5 * s.k * s.x * s.x;
      return [R`$P.E.=\tfrac12kx^2=${PS.num(PE, 3)}$ J`, R`$K.E.=\tfrac12mv^2=\tfrac12k(x_0^2-x^2)=${PS.num(KE, 3)}$ J`, { t: R`Total $=\tfrac12kx_0^2$: now ${PS.num(KE + PE, 3)} J (started at ${PS.num(0.5 * s.k * s.A * s.A, 3)} J)`, c: s.b > 0 ? 'bad' : 'ok' }];
    },
  });

  /* 14.8 forced oscillation: a pushed swing */
  PS.sim('forced', {
    title: 'Free vs forced: pushing a swing',
    info: 'With no driver the swing oscillates at its own natural frequency. Switch the driver on and the swing is forced to follow the driver\'s frequency. Its size depends on how close the two frequencies are.',
    h: 330,
    controls: [
      { k: 'drive', type: 'toggle', label: 'Driver on (periodic push)', val: true },
      { k: 'fd', label: 'Driving frequency', min: 0.2, max: 1.6, step: 0.01, val: 0.5, unit: 'Hz' },
    ],
    init(s) { s.x = 0.3; s.v = 0; s.hist = []; s.f0 = 0.8; },
    tick(s, dt) {
      const w0 = 2 * Math.PI * s.f0, wd = 2 * Math.PI * s.fd, b = 0.35, n = 10, h = dt / n;
      for (let i = 0; i < n; i++) { const F = s.drive ? 2.2 * Math.cos(wd * (s.t + i * h)) : 0; s.v += (-w0 * w0 * s.x - b * s.v + F) * h; s.x += s.v * h; }
      s.hist.push([s.t, s.x, s.drive ? Math.cos(wd * s.t) : 0]); while (s.hist[0][0] < s.t - 12) s.hist.shift();
    },
    draw(g, s, W, H) {
      const px = W * 0.2, py = 24, L = H * 0.55, th = PS.clamp(s.x, -1.2, 1.2) * 0.6;
      D.line(g, px - 50, py, px + 50, py, C.fg2, 4);
      const bx = px + L * Math.sin(th), by = py + L * Math.cos(th);
      D.line(g, px - 12, py, bx - 12, by, C.fg2, 1.5); D.line(g, px + 12, py, bx + 12, by, C.fg2, 1.5);
      D.rect(g, bx - 22, by - 4, 44, 8, C.signal, null, 0, 3);
      if (s.drive) { const push = Math.cos(2 * Math.PI * s.fd * s.t); if (push > 0.6) D.arrow(g, bx - 70, by, bx - 28, by, C.rose, 3); D.text(g, 'push', bx - 70, by - 14, push > 0.6 ? C.rose : C.mut, 11); }
      const m = D.axes(g, { x: W * 0.42, y: 30, w: W * 0.54, h: H - 70 }, [s.t - 12, s.t], [-2.6, 2.6], { xl: 'time', title: 'swing displacement (cyan), driving force (red)' });
      D.plot(g, m, s.hist.map((p) => [p[0], p[2] * 0.6]), null, C.roseA(0.6), 1.5);
      D.plot(g, m, s.hist.map((p) => [p[0], p[1]]), null, C.wave, 2.2);
    },
    eq(s) {
      const w0 = 2 * Math.PI * s.f0, wd = 2 * Math.PI * s.fd, b = 0.35;
      const amp = 2.2 / Math.sqrt((w0 * w0 - wd * wd) ** 2 + (b * wd) ** 2);
      return [R`Natural frequency of the swing $f_0=${s.f0}$ Hz`, s.drive ? R`Driving frequency $f_d=${s.fd}$ Hz. After the start-up wobble dies out, the swing moves at $f_d$` : 'Free oscillation: it swings at f₀ and slowly dies away',
        s.drive ? { t: R`Steady amplitude ≈ ${PS.num(amp, 3)} (largest when $f_d\approx f_0$)`, c: Math.abs(s.fd - s.f0) < 0.05 ? 'hi' : '' } : ''];
    },
  });

  /* 14.9 damping */
  PS.sim('damping', {
    title: 'Light, critical and heavy damping',
    info: 'Pick a damping level and release the mass. The faint curves show the three standard cases for comparison. Critical damping returns to rest fastest without overshooting: exactly what a car suspension wants.',
    h: 330,
    controls: [
      { k: 'z', label: 'Damping ratio ζ', min: 0, max: 3, step: 0.05, val: 0.15 },
      { type: 'button', label: 'Light', act: (s) => s.api.set('z', 0.15) },
      { type: 'button', label: 'Critical', act: (s) => s.api.set('z', 1) },
      { type: 'button', label: 'Heavy', act: (s) => s.api.set('z', 2.5) },
    ],
    draw(g, s, W, H) {
      const w0 = 2 * Math.PI * 0.5;
      const sol = (z) => { const pts = []; let x = 1, v = 0; const h = 0.004; for (let t = 0; t <= 8; t += h) { if (Math.round(t / h) % 10 === 0) pts.push([t, x]); v += (-w0 * w0 * x - 2 * z * w0 * v) * h; x += v * h; } return pts; };
      const m = D.axes(g, { x: 46, y: 26, w: W * 0.62, h: H - 66 }, [0, 8], [-1.05, 1.05], { xl: 'time (s)', yl: 'x' });
      [[0.15, 'light'], [1, 'critical'], [2.5, 'heavy']].forEach(([z]) => D.plot(g, m, sol(z), null, C.fgA(0.15), 1.5));
      const cur = sol(s.z);
      D.plot(g, m, cur, null, C.wave, 2.6);
      // car body bouncing using current solution
      const tt = (s.t % 8.5), idx = Math.min(cur.length - 1, Math.floor(tt / 0.04));
      const cx = W * 0.83, base = H * 0.72, y = base - 40 - cur[idx][1] * 30;
      D.line(g, cx - 70, base + 26, cx + 70, base + 26, C.line2, 2);
      D.circle(g, cx - 38, base + 14, 12, '#202A44', C.fg2, 2); D.circle(g, cx + 38, base + 14, 12, '#202A44', C.fg2, 2);
      D.spring(g, cx - 38, base + 2, cx - 38, y + 14, 6, 6, C.mut); D.spring(g, cx + 38, base + 2, cx + 38, y + 14, 6, 6, C.mut);
      D.rect(g, cx - 60, y - 14, 120, 28, C.signal, null, 0, 8);
      D.line(g, m.X(tt), m.Y(-1.05), m.X(tt), m.Y(1.05), C.signalA(0.4), 1);
    },
    tick() {},
    eq(s) {
      const kind = s.z < 0.97 ? 'Light (under-) damping: oscillates with shrinking amplitude' : s.z <= 1.03 ? 'Critical damping: back to rest in the shortest time, no overshoot' : 'Heavy (over-) damping: no oscillation but a slow, sluggish return';
      return [{ t: kind, c: s.z >= 0.97 && s.z <= 1.03 ? 'ok' : 'hi' }, R`Damping force $F_d=-bv$ opposes velocity and removes energy as heat`];
    },
  });

  /* 14.10 Barton's pendulums */
  PS.sim('barton', {
    title: "Barton's pendulums: resonance you can see",
    info: 'A heavy driver pendulum (amber) hangs from the same string as five light pendulums of different lengths. Only the one with the same length as the driver, and hence the same natural frequency, swings strongly.',
    h: 330,
    controls: [{ k: 'Ld', label: 'Driver length', min: 0.3, max: 1, step: 0.01, val: 0.6, unit: 'm' }, { k: 'b', label: 'Damping of light pendulums', min: 0.05, max: 1, step: 0.05, val: 0.15 }],
    init(s) { s.L = [0.3, 0.45, 0.6, 0.75, 0.9]; s.th = s.L.map(() => 0); s.om = s.L.map(() => 0); },
    onChange(s, k) { if (k === 'Ld') { s.th = s.L.map(() => 0); s.om = s.L.map(() => 0); } },
    tick(s, dt) {
      const wd = Math.sqrt(9.8 / s.Ld), n = 8, h = dt / n;
      for (let i = 0; i < n; i++) { const t = s.t + i * h, drive = 0.5 * Math.cos(wd * t); s.L.forEach((L, j) => { s.om[j] += (-(9.8 / L) * s.th[j] - s.b * s.om[j] + drive * 0.9) * h; s.th[j] += s.om[j] * h; }); }
      s.dth = 0.25 * Math.sin(wd * s.t);
    },
    draw(g, s, W, H) {
      const top = 26, span = W * 0.8, x0 = (W - span) / 2, sc = (H - 70) / 1;
      D.line(g, x0 - 10, top, x0 + span + 10, top, C.fg2, 2);
      const dx = x0 + span * 0.08, dL = s.Ld * sc;
      D.line(g, dx, top, dx + dL * Math.sin(s.dth), top + dL * Math.cos(s.dth), C.signal, 2);
      D.circle(g, dx + dL * Math.sin(s.dth), top + dL * Math.cos(s.dth), 15, C.signal);
      s.L.forEach((L, j) => {
        const x = x0 + span * (0.28 + j * 0.17), l = L * sc, th = PS.clamp(s.th[j], -1, 1);
        const match = Math.abs(L - s.Ld) < 0.04;
        D.line(g, x, top, x + l * Math.sin(th), top + l * Math.cos(th), C.fg2, 1.4);
        D.circle(g, x + l * Math.sin(th), top + l * Math.cos(th), 8, match ? C.leaf : C.wave);
        D.text(g, `${L} m`, x, H - 14, match ? C.leaf : C.mut, 11, 'center');
      });
    },
    eq(s) { return [R`Driver frequency $f=\dfrac1{2\pi}\sqrt{\dfrac{g}{l}}=${PS.num(Math.sqrt(9.8 / s.Ld) / (2 * Math.PI), 3)}$ Hz`, { t: 'The pendulum whose length matches the driver resonates: largest amplitude when driving frequency = natural frequency', c: 'hi' }, 'More damping → smaller, broader response'];
    },
  });

  /* 14.10 resonance curve */
  PS.sim('rescurve', {
    title: 'The resonance curve',
    info: 'Sweep the driving frequency and read off the steady amplitude. The peak sits at the natural frequency. Damping lowers the peak.',
    h: 300,
    controls: [{ k: 'fd', label: 'Driving frequency', min: 0.1, max: 2, step: 0.01, val: 0.6, unit: 'Hz' }, { k: 'b', label: 'Damping', min: 0.1, max: 2, step: 0.05, val: 0.4 }],
    draw(g, s, W, H) {
      const w0 = 2 * Math.PI * 1, A = (f) => { const w = 2 * Math.PI * f; return 10 / Math.sqrt((w0 * w0 - w * w) ** 2 + (s.b * w) ** 2); };
      const ymax = Math.max(A(1), 1) * 1.1;
      const m = D.axes(g, { x: 50, y: 26, w: W - 80, h: H - 66 }, [0, 2], [0, ymax], { xl: 'driving frequency (Hz)', yl: 'amplitude' });
      D.plot(g, m, A, [0.01, 2], C.wave, 2.4);
      D.line(g, m.X(1), m.Y(0), m.X(1), m.Y(ymax), C.leafA ? C.leafA(0.5) : C.leaf, 1, [4, 4]); D.text(g, 'f₀', m.X(1) + 4, m.Y(ymax) + 10, C.leaf, 12);
      D.circle(g, m.X(s.fd), m.Y(A(s.fd)), 6, C.signal);
    },
    eq(s) { return [R`Natural frequency $f_0=1$ Hz; driving at $${s.fd}$ Hz`, { t: Math.abs(s.fd - 1) < 0.04 ? 'RESONANCE: maximum energy transfer from driver' : 'Off resonance: the driver and oscillator are out of step for part of each cycle', c: Math.abs(s.fd - 1) < 0.04 ? 'hi' : '' }]; },
  });

  /* 14.12 Rubens tube */
  PS.sim('rubens', {
    title: 'Rubens tube: standing sound waves drawn in fire',
    info: 'A speaker at one end sets up a standing wave in a gas-filled tube with holes along the top. Flames are tallest where the pressure swings most (pressure antinodes). Change the frequency and count the peaks.',
    h: 300,
    controls: [{ k: 'f', label: 'Speaker frequency', min: 100, max: 1200, step: 10, val: 490, unit: 'Hz' }],
    tick() {},
    draw(g, s, W, H) {
      const L = 1.4, v = 340, x0 = 50, x1 = W - 40, ty = H * 0.62, holes = 70;
      const lam = v / s.f, nHalf = (2 * L) / lam;
      const res = Math.abs(nHalf - Math.round(nHalf)) < 0.12;
      D.rect(g, x0, ty, x1 - x0, 26, '#1E2843', C.line2, 1.5, 13);
      D.rect(g, x0 - 34, ty - 8, 30, 42, C.violet, null, 0, 6); D.text(g, 'speaker', x0 - 19, ty + 50, C.mut, 11, 'center');
      for (let i = 0; i < holes; i++) {
        const x = i / (holes - 1), px = x0 + 8 + x * (x1 - x0 - 16);
        const amp = Math.abs(Math.cos((2 * Math.PI * x * L) / lam));
        const strength = res ? 1 : 0.35;
        const hgt = 14 + amp * 70 * strength * (0.9 + 0.1 * Math.sin(s.t * 30 + i));
        const grd = g.createLinearGradient(px, ty, px, ty - hgt);
        grd.addColorStop(0, 'rgba(110,160,255,.9)'); grd.addColorStop(0.35, 'rgba(255,190,90,.9)'); grd.addColorStop(1, 'rgba(255,120,60,0)');
        g.fillStyle = grd; g.beginPath(); g.ellipse(px, ty - hgt / 2, 4, hgt / 2, 0, 0, Math.PI * 2); g.fill();
      }
    },
    eq(s) {
      const lam = 340 / s.f, n = (2 * 1.4) / lam;
      return [R`$\lambda=\dfrac{v}{f}=\dfrac{340}{${s.f}}=${PS.num(lam, 3)}$ m; distance between flame peaks $=\lambda/2=${PS.num(lam / 2, 3)}$ m`,
        { t: Math.abs(n - Math.round(n)) < 0.12 ? R`Resonance: the 1.4 m tube fits ${Math.round(n)} half-wavelengths, so the standing wave is strong` : 'Not a resonant frequency: the pattern is weak', c: Math.abs(n - Math.round(n)) < 0.12 ? 'ok' : '' }];
    },
  });

  /* 14.12 Chladni plate */
  PS.sim('chladni', {
    title: 'Chladni plate: sand finds the nodes',
    info: 'A metal plate is vibrated at one of its resonant frequencies. Sand is thrown off the moving parts and collects on the nodal lines, which do not move. Choose a mode and shake.',
    h: 340,
    hMin: 300,
    controls: [{ k: 'mode', label: 'Resonant mode (n, m)', type: 'select', options: [['1,2', '(1, 2)'], ['1,3', '(1, 3)'], ['2,3', '(2, 3)'], ['2,5', '(2, 5)'], ['3,4', '(3, 4)'], ['1,5', '(1, 5)'], ['3,7', '(3, 7)']], val: '2,3' }, { type: 'button', label: 'Sprinkle fresh sand', act: (s) => (s.sand = null) }],
    onChange(s) { s.sand = null; },
    tick(s, dt) {
      const [n, m] = s.mode.split(',').map(Number);
      const amp = (x, y) => Math.abs(Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y) - Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y));
      if (!s.sand) { s.sand = []; for (let i = 0; i < 2600; i++) s.sand.push([Math.random(), Math.random()]); }
      s.sand.forEach((p) => { const a = amp(p[0], p[1]); const k = a * 0.02; p[0] = PS.clamp(p[0] + (Math.random() - 0.5) * k, 0, 1); p[1] = PS.clamp(p[1] + (Math.random() - 0.5) * k, 0, 1); });
    },
    draw(g, s, W, H) {
      const sz = Math.min(W - 40, H - 30), x0 = (W - sz) / 2, y0 = (H - sz) / 2;
      D.rect(g, x0, y0, sz, sz, '#1A2440', C.line2, 2, 4);
      g.fillStyle = 'rgba(240,215,160,.9)';
      (s.sand || []).forEach((p) => g.fillRect(x0 + p[0] * sz, y0 + p[1] * sz, 1.6, 1.6));
    },
    eq(s) { return ['Sand gathers where the plate does not vibrate: the nodes of the 2-D standing wave', 'Higher modes (bigger numbers) = higher frequency = more nodal lines']; },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(14, [
    {
      id: '14.1', mins: 9,
      hook: R`Before the maths, the vocabulary. Every question in this chapter uses a handful of words (displacement, amplitude, period, frequency, angular frequency). Get them precise and the rest gets easier.`,
      body: R`
<h2>Oscillation and vibration</h2>
<p>An <b>oscillation</b> is a repeated to-and-fro motion about a fixed position, called the <b>mean (equilibrium) position</b>. A pendulum, a mass on a spring, a plucked string and a vibrating tuning fork all oscillate. If a system oscillates on its own after a single disturbance, with nothing pushing it periodically, it is performing <b>free oscillations</b>. Examples: a pendulum given one push, a guitar string after one pluck, a child's swing left alone.</p>

<h2>The words you must use correctly</h2>
<div class="table-wrap"><table>
<tr><th>Term</th><th>Meaning</th><th>Symbol and unit</th></tr>
<tr><td>Displacement</td><td>Distance of the body from its mean position at any instant, with direction</td><td>$x$, metre</td></tr>
<tr><td>Amplitude</td><td>The maximum displacement from the mean position</td><td>$x_0$, metre</td></tr>
<tr><td>Vibration (cycle)</td><td>One complete round trip: mean → one extreme → other extreme → back to mean</td><td></td></tr>
<tr><td>Time period</td><td>Time taken for one complete vibration</td><td>$T$, second</td></tr>
<tr><td>Frequency</td><td>Number of vibrations per second</td><td>$f$, hertz (Hz $=$ s$^{-1}$)</td></tr>
<tr><td>Angular frequency</td><td>$2\pi$ times the frequency; radians swept per second</td><td>$\omega$, rad s$^{-1}$</td></tr>
<tr><td>Phase</td><td>The state of motion (position and direction) at an instant, as an angle</td><td>$\theta=\omega t$, radian</td></tr>
</table></div>

<p>These are linked by</p>
$$f=\frac1T,\qquad \omega=2\pi f=\frac{2\pi}{T}$$

<div data-sim="shmvocab"></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> A tuning fork makes 2560 vibrations in 10 s. Find $f$, $T$ and $\omega$.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$f=2560/10=256$ Hz; $T=1/256=3.91\times10^{-3}$ s; $\omega=2\pi(256)=1608$ rad s$^{-1}$.</p></div></details></div>

<div class="callout idea"><span class="ct">Why angular frequency?</span><p>Oscillations repeat every cycle, like going round a circle once. Measuring progress through a cycle as an angle (one full cycle $=2\pi$ radians) lets us write motion with sines and cosines, for example $x=x_0\sin\omega t$. That is why $\omega$ shows up everywhere in this chapter.</p></div>`,
      keyEq: [[R`f=1/T`, 'frequency and period'], [R`\omega=2\pi f=2\pi/T`, 'angular frequency']],
      exam: ['Definitions of amplitude, time period, frequency and angular frequency appear in MCQs and as parts of short questions. Learn them word-perfect with units.'],
      check: [
        { q: 'A body makes 50 complete oscillations in 25 s. Its time period is', o: ['2 s', '0.5 s', '25 s', '1250 s'], a: 1, why: 'T = 25/50 = 0.5 s.' },
        { q: R`The SI unit of angular frequency $\omega$ is`, o: ['Hz', 'rad s⁻¹', 'm s⁻¹', 's'], a: 1, why: 'ω = 2πf is measured in radians per second.' },
        { q: 'Amplitude of an oscillation is', o: ['the total distance moved in one cycle', 'the maximum displacement from the mean position', 'the distance between the two extremes', 'the time for one cycle'], a: 1, why: 'Distance between the extremes is 2x₀; amplitude is x₀.' },
      ],
    },
    {
      id: '14.2', mins: 16,
      hook: R`Simple harmonic motion is defined by one rule: the acceleration always points back to the centre and is proportional to how far you are from it. Everything else (sine waves, the period formula, energy) follows from that rule.`,
      body: R`
<h2>Definition</h2>
<p><b>Simple harmonic motion (S.H.M.)</b> is the to-and-fro motion of a body in which its acceleration is directly proportional to its displacement from the mean position and is always directed towards the mean position.</p>
$$a\propto -x\qquad\text{or}\qquad a=-\omega^2x$$
<p>The minus sign says acceleration is opposite to displacement: pull the body to the right and it accelerates to the left. The constant of proportionality is written $\omega^2$ because, as you will see, it fixes the angular frequency.</p>

<h2>Where it comes from: the restoring force</h2>
<p>For a mass $m$ on a horizontal frictionless surface attached to a spring of spring constant $k$, Hooke's law gives the spring's <b>restoring force</b>:</p>
$$F=-kx$$
<p>A restoring force always acts to bring the body back to equilibrium. Newton's second law $F=ma$ gives</p>
$$ma=-kx\quad\Rightarrow\quad a=-\frac{k}{m}x$$
<p>Since $k/m$ is a positive constant, this is exactly $a=-\omega^2x$ with $\omega^2=k/m$. So any system with a restoring force proportional to displacement performs S.H.M.</p>

<h3>Conditions for S.H.M.</h3>
<ol><li>There must be a restoring force acting towards the mean position.</li><li>The restoring force (and so acceleration) must be proportional to displacement.</li><li>The system must have inertia (mass), so it overshoots the mean position.</li><li>For undamped S.H.M., there must be no friction.</li></ol>

<div data-sim="shmax"></div>

<h2>The equations of S.H.M.</h2>
<p>A body released from the mean position at $t=0$ moves as</p>
$$x=x_0\sin\omega t$$
<p>(If it starts from an extreme, $x=x_0\cos\omega t$; both are S.H.M., only the starting phase differs.) Differentiating once gives velocity, twice gives acceleration:</p>
$$v=\frac{dx}{dt}=x_0\omega\cos\omega t,\qquad a=\frac{dv}{dt}=-x_0\omega^2\sin\omega t=-\omega^2x$$
<p>The last result confirms that $x=x_0\sin\omega t$ satisfies $a=-\omega^2x$.</p>

<h3>Velocity at any displacement</h3>
<p>Using $\cos\omega t=\sqrt{1-\sin^2\omega t}=\sqrt{1-x^2/x_0^2}$:</p>
$$v=\omega\sqrt{x_0^2-x^2}$$
<ul><li>At the mean position ($x=0$): $v_{max}=v_0=\omega x_0$ and $a=0$.</li><li>At the extremes ($x=\pm x_0$): $v=0$ and $|a|_{max}=\omega^2x_0$.</li></ul>
<p>Write $v_0=\omega x_0$ and the velocity becomes $v=v_0\cos\omega t$.</p>

<div class="callout bonus"><span class="ct">Bonus insight (not examined as a topic, but it helps)</span><p>A point moving steadily round a circle casts a shadow on a diameter that moves in perfect S.H.M. The board removed this topic (14.4), but the picture makes the velocity formula obvious.</p><div data-sim="refcircle"></div></div>

<h3>Period from $\omega$</h3>
$$T=\frac{2\pi}{\omega}=2\pi\sqrt{\frac{\text{displacement}}{\text{acceleration}}}$$
<p>The period of S.H.M. does not depend on amplitude. A bigger swing has farther to go but moves proportionally faster. This is why pendulum clocks keep time even as their swing slowly shrinks.</p>

<div class="example"><div class="ex-q"><b>Worked example.</b> A particle in S.H.M. has amplitude 4 cm and period 2 s. Find its maximum speed, its speed when 2 cm from the mean, and its maximum acceleration.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$\omega=2\pi/T=\pi$ rad/s.</p><p>$v_{max}=\omega x_0=\pi(0.04)=0.126$ m/s.</p><p>$v=\omega\sqrt{x_0^2-x^2}=\pi\sqrt{0.04^2-0.02^2}=0.109$ m/s.</p><p>$a_{max}=\omega^2x_0=\pi^2(0.04)=0.395$ m s$^{-2}$.</p></div></details></div>

<div class="callout idea"><span class="ct">Stone dropped through a tunnel through the Earth</span><p>Inside a uniform Earth, gravity on a body is proportional to its distance from the centre and points towards the centre. That is an S.H.M. force law, so a stone dropped into a tunnel through the centre would oscillate from one end to the other in S.H.M. (period about 84 minutes).</p></div>`,
      keyEq: [[R`a=-\omega^2x`, 'defining equation of S.H.M.'], [R`x=x_0\sin\omega t`, 'displacement'], [R`v=\omega\sqrt{x_0^2-x^2}`, 'velocity at displacement x'], [R`v_0=\omega x_0,\ a_{max}=\omega^2x_0`, 'maximum values']],
      exam: ['Define S.H.M. (book SAQ 14.1) and state its conditions (SAQ 14.2).', R`MCQs: acceleration is zero at the mean position; velocity is maximum at the mean position; speed is zero at the extremes.`, R`Use $v=\omega\sqrt{x_0^2-x^2}$ for speed at a given displacement.`],
      check: [
        { q: 'In S.H.M., the acceleration of the body is zero when', o: ['velocity is zero', 'displacement is zero', 'it is at an extreme', 'displacement is maximum'], a: 1, why: 'a = −ω²x, so a = 0 at x = 0.' },
        { q: R`A particle in S.H.M. has amplitude 0.1 m and $\omega=10$ rad/s. Its maximum speed is`, o: ['0.1 m/s', '1 m/s', '10 m/s', '100 m/s'], a: 1, why: 'v₀ = ωx₀ = 10 × 0.1 = 1 m/s.' },
        { q: 'The period of an ideal S.H.M. oscillator', o: ['increases with amplitude', 'decreases with amplitude', 'is independent of amplitude', 'is proportional to amplitude'], a: 2, why: 'T = 2π/ω depends only on the system (e.g. k and m), not on amplitude.' },
      ],
    },
    {
      id: '14.3', mins: 18,
      hook: R`Two systems turn up again and again: a mass on a spring and a simple pendulum. Both are examined as long questions. Here we prove each one performs S.H.M. and derive its period.`,
      body: R`
<h2>1. Mass attached to a spring</h2>
<p>A mass $m$ rests on a smooth horizontal surface, attached to a spring of spring constant $k$. Pull it a distance $x$ and release.</p>
<div class="deriv">
<div class="step"><b>Restoring force.</b> By Hooke's law the spring pulls back with $F=-kx$.</div>
<div class="step"><b>Acceleration.</b> $ma=-kx\Rightarrow a=-\dfrac{k}{m}x$. Since $k/m$ is constant, $a\propto-x$: the motion is S.H.M.</div>
<div class="step"><b>Compare with $a=-\omega^2x$:</b> $\omega^2=\dfrac{k}{m}\Rightarrow\omega=\sqrt{\dfrac km}$.</div>
<div class="step"><b>Period and frequency.</b>
$$T=\frac{2\pi}{\omega}=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac1{2\pi}\sqrt{\frac km}$$</div>
</div>
<p>A heavier mass oscillates more slowly; a stiffer spring makes it faster. Amplitude does not matter. For a <em>vertical</em> spring the result is identical: gravity only shifts the equilibrium position down by $mg/k$.</p>

<div data-sim="springlab"></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 14.2).</b> A 0.5 kg mass is suspended from a spring, which stretches by 0.098 m. Find the period and frequency when the mass is given a small displacement.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>At equilibrium $kx=mg$: $k=\dfrac{0.5\times9.8}{0.098}=50$ N/m.</p><p>$T=2\pi\sqrt{m/k}=2\pi\sqrt{0.5/50}=2\pi(0.1)=0.628$ s; $f=1/T=1.59$ Hz.</p></div></details></div>

<h2>2. The simple pendulum</h2>
<p>A <b>simple pendulum</b> is a small heavy bob (treated as a point mass) hanging from a light, inextensible string from a rigid support. An ideal one cannot be built (no string is massless and inextensible, no bob is a point, and air resistance is always present), but a small metal bob on a thin thread comes close.</p>
<div class="deriv">
<div class="step"><b>Forces.</b> When the bob is displaced through angle $\theta$, its weight $mg$ resolves into $mg\cos\theta$ along the string (balanced by the tension) and $mg\sin\theta$ along the arc, towards the mean position. This is the restoring force:
$$F=-mg\sin\theta$$</div>
<div class="step"><b>Small angles.</b> For small $\theta$ (less than about 10°), $\sin\theta\approx\theta=\dfrac{x}{l}$, where $x$ is the arc displacement and $l$ the length. So $F=-mg\dfrac{x}{l}$.</div>
<div class="step"><b>Acceleration.</b> $ma=-\dfrac{mg}{l}x\Rightarrow a=-\dfrac{g}{l}x$. Since $g/l$ is constant, $a\propto -x$: the motion is S.H.M.</div>
<div class="step"><b>Period.</b> $\omega^2=g/l$, so
$$T=2\pi\sqrt{\frac{l}{g}}$$</div>
</div>
<p>The period depends only on length and $g$. It does not depend on the mass of the bob, nor (for small swings) on the amplitude. That is why we keep the amplitude small when measuring $T$ in the lab.</p>

<div data-sim="pendulum"></div>

<h3>Consequences worth knowing</h3>
<ul>
<li><b>Length doubled:</b> $T\propto\sqrt l$, so $T$ increases $\sqrt2$ times.</li>
<li><b>Seconds pendulum:</b> $T=2$ s, $l=g T^2/4\pi^2\approx0.99$ m. For $T=1$ s, $l\approx0.25$ m.</li>
<li><b>Higher altitude:</b> $g$ is slightly smaller on a mountain (e.g. Murree, Everest), so $T$ is larger and a pendulum clock that was right in Karachi runs slow.</li>
<li><b>Child standing up on a swing:</b> the centre of mass rises, the effective length decreases, so the period decreases.</li>
<li><b>At the centre of the Earth:</b> $g=0$, so there is no restoring force and the pendulum cannot oscillate ($T\to\infty$).</li>
<li><b>Measuring a tall tower:</b> hang a bob from the wire, time oscillations to get $T$, then $l=gT^2/4\pi^2$.</li>
</ul>`,
      keyEq: [[R`T=2\pi\sqrt{m/k}`, 'mass–spring'], [R`T=2\pi\sqrt{l/g}`, 'simple pendulum'], [R`f=\frac1{2\pi}\sqrt{k/m}`, 'mass–spring frequency']],
      exam: ['Long questions CQ 14.1 (mass–spring) and CQ 14.3 (simple pendulum): prove S.H.M. and derive T. Draw the force diagram for the pendulum.', 'Numericals NP 14.2 and 14.5 use these two formulas directly.', 'CRQs 14.2, 14.3, 14.6 are about how the pendulum period changes; reason from T = 2π√(l/g).'],
      check: [
        { q: 'If the length of a simple pendulum is made four times, its period becomes', o: ['four times', 'twice', 'half', 'sixteen times'], a: 1, why: 'T ∝ √l, √4 = 2.' },
        { q: 'The period of a mass–spring system increases if', o: ['the spring is made stiffer', 'a larger mass is attached', 'the amplitude is increased', 'the system is taken to the Moon'], a: 1, why: 'T = 2π√(m/k); gravity and amplitude do not appear.' },
        { q: 'While measuring the period of a simple pendulum we keep the amplitude', o: ['large', 'small', 'maximum', 'zero'], a: 1, why: 'The derivation uses sin θ ≈ θ, valid only for small angles.' },
      ],
    },
    {
      id: '14.4',
      body: R`<p>The shadow of a point moving uniformly round a circle performs S.H.M. on a diameter. This gives a neat derivation of $x=x_0\cos\omega t$ and $v=\omega\sqrt{x_0^2-x^2}$, which are used in topic 14.2 (see the bonus simulation there). The board has removed the derivation itself from the exam.</p><div data-sim="refcircle"></div>`,
    },
    {
      id: '14.5', mins: 9,
      hook: R`Two pendulums can have the same amplitude and period yet be "out of step". Phase is the number that describes exactly how out of step they are.`,
      body: R`
<h2>What phase means</h2>
<p>In $x=x_0\sin(\omega t+\varphi)$ the angle $\theta=\omega t+\varphi$ is the <b>phase</b>. It tells you where the body is in its cycle and which way it is moving. For example $\theta=0$: at the mean position moving outward; $\theta=\pi/2$: at the positive extreme; $\theta=\pi$: at the mean position moving back; $\theta=3\pi/2$: at the negative extreme.</p>
<p>$\varphi$ is the <b>initial phase</b> (phase at $t=0$), which depends on how and where you start the oscillator.</p>

<h2>Phase difference</h2>
<p>For two oscillators of the same frequency, the difference between their phases is constant: the <b>phase difference</b>.</p>
<ul>
<li><b>In phase</b> ($\Delta\varphi=0, 2\pi,\dots$): they reach the same extreme at the same time and move together.</li>
<li><b>Antiphase</b> ($\Delta\varphi=\pi$): one is at its positive extreme when the other is at its negative extreme; they always move opposite ways.</li>
<li><b>Quarter cycle</b> ($\Delta\varphi=\pi/2$): one is at an extreme when the other is at the mean position.</li>
</ul>
<p>A phase difference corresponds to a time lag $\Delta t=\dfrac{\Delta\varphi}{2\pi}T$.</p>

<div data-sim="phase"></div>

<h2>Phase relations inside one oscillator</h2>
<p>From $x=x_0\sin\omega t$, $v=x_0\omega\cos\omega t=x_0\omega\sin(\omega t+\pi/2)$ and $a=-\omega^2x_0\sin\omega t=\omega^2x_0\sin(\omega t+\pi)$:</p>
<ul><li>Velocity leads displacement by $\pi/2$ (a quarter cycle).</li><li>Acceleration leads displacement by $\pi$: it is in antiphase with displacement. That is the minus sign in $a=-\omega^2x$.</li></ul>

<h2>Why phase matters: timing and synchronisation</h2>
<p>Phase is how we talk about timing. Two speakers in phase add up their sound; in antiphase they cancel (this is how noise-cancelling headphones work). Pendulum clocks on the same wall slowly fall into phase with each other. In AC circuits (Chapter 17) the phase difference between voltage and current decides how much power is used. In waves (Chapter 15), phase difference decides whether light interferes constructively or destructively.</p>`,
      keyEq: [[R`x=x_0\sin(\omega t+\varphi)`, 'general S.H.M.'], [R`\Delta t=\frac{\Delta\varphi}{2\pi}T`, 'phase difference to time lag']],
      exam: ['CQ 14.6: physical significance of phase and how it relates to timing and synchronisation. Use the in-phase / antiphase / quarter-cycle examples above.'],
      check: [
        { q: 'Two oscillators in antiphase have a phase difference of', o: ['0', 'π/2', 'π', '2π'], a: 2, why: 'Antiphase means half a cycle apart.' },
        { q: 'In S.H.M., acceleration and displacement are', o: ['in phase', 'out of phase by π/2', 'out of phase by π', 'unrelated in phase'], a: 2, why: 'a = −ω²x: always opposite.' },
        { q: 'A phase difference of π/2 between two oscillators of period 4 s corresponds to a time lag of', o: ['0.5 s', '1 s', '2 s', '4 s'], a: 1, why: 'Δt = (π/2)/(2π) × 4 = 1 s.' },
      ],
    },
    {
      id: '14.6',
      body: R`<p>Plotting $x$, $v$ and $a$ against time gives three sine curves, each a quarter cycle apart: $v$ leads $x$ by $\pi/2$ and $a$ is in antiphase with $x$. You can see these curves in the phase and energy simulations. The board has removed this section as a separate topic.</p>`,
    },
    {
      id: '14.7', mins: 12,
      hook: R`An undamped oscillator never loses energy; it just keeps trading it. Kinetic energy at the centre, potential energy at the ends, and a constant total.`,
      body: R`
<h2>Potential energy</h2>
<p>To stretch the spring from $0$ to $x$, the force grows linearly from $0$ to $kx$, so the work done is the average force times distance: $W=\tfrac12kx\cdot x$.</p>
$$P.E.=\tfrac12kx^2$$

<h2>Kinetic energy</h2>
<p>Using $v=\omega\sqrt{x_0^2-x^2}$ and $\omega^2=k/m$:</p>
$$K.E.=\tfrac12mv^2=\tfrac12m\omega^2(x_0^2-x^2)=\tfrac12k(x_0^2-x^2)$$

<h2>Total energy is constant</h2>
$$E=K.E.+P.E.=\tfrac12k(x_0^2-x^2)+\tfrac12kx^2=\tfrac12kx_0^2=\tfrac12m\omega^2x_0^2$$
<p>$x$ has cancelled out, so the total energy is the same at every point of the motion. It is proportional to the <b>square of the amplitude</b>: double the amplitude and you store four times the energy.</p>

<div data-sim="shmenergy"></div>

<div class="table-wrap"><table><tr><th>Position</th><th>P.E.</th><th>K.E.</th></tr>
<tr><td>Mean ($x=0$)</td><td>0</td><td>$\tfrac12kx_0^2$ (max)</td></tr>
<tr><td>$x=x_0/2$</td><td>$\tfrac14$ of total</td><td>$\tfrac34$ of total</td></tr>
<tr><td>$x=x_0/\sqrt2$</td><td>$\tfrac12$ of total</td><td>$\tfrac12$ of total</td></tr>
<tr><td>Extreme ($x=\pm x_0$)</td><td>$\tfrac12kx_0^2$ (max)</td><td>0</td></tr></table></div>

<h3>Energy graphs</h3>
<p>P.E. against $x$ is a parabola opening upward; K.E. against $x$ is an inverted parabola; their sum is a horizontal line at $\tfrac12kx_0^2$. Against time, both K.E. and P.E. oscillate at twice the oscillator's frequency (they peak twice per cycle).</p>

<div class="example"><div class="ex-q"><b>Worked example.</b> A 2 kg mass on a spring ($k=200$ N/m) oscillates with amplitude 0.1 m. Find the total energy, the maximum speed, and the K.E. when $x=0.06$ m.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$E=\tfrac12(200)(0.1)^2=1.0$ J.</p><p>$\tfrac12mv_{max}^2=E\Rightarrow v_{max}=\sqrt{2(1.0)/2}=1.0$ m/s.</p><p>$K.E.=\tfrac12k(x_0^2-x^2)=\tfrac12(200)(0.01-0.0036)=0.64$ J (and P.E. $=0.36$ J).</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 14.6).</b> A 5 kg block is dropped from a height of 0.8 m onto a spring with $k=1960$ N/m. Find the compression of the spring.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>The block's loss of gravitational P.E. becomes the spring's elastic P.E. (taking the drop height as the main contribution, as the book does):</p>$$mgh=\tfrac12kx^2\Rightarrow x=\sqrt{\frac{2mgh}{k}}=\sqrt{\frac{2(5)(9.8)(0.8)}{1960}}=\sqrt{0.04}=0.2\ \text{m}$$<p class="mut">If you also include the extra fall $x$ during compression, $mg(h+x)=\tfrac12kx^2$ gives 0.227 m. The book's answer is 0.2 m.</p></div></details></div>`,
      keyEq: [[R`P.E.=\tfrac12kx^2`, 'elastic potential energy'], [R`K.E.=\tfrac12k(x_0^2-x^2)`, 'kinetic energy'], [R`E=\tfrac12kx_0^2`, 'total, constant']],
      exam: ['CQ 14.4: derive K.E. and P.E. of the mass–spring system and prove total energy is constant. Draw the energy–displacement graph.', 'MCQ: total energy ∝ (amplitude)².'],
      check: [
        { q: 'The total energy of a particle in S.H.M. is proportional to', o: ['frequency', 'velocity', 'amplitude', 'square of amplitude'], a: 3, why: 'E = ½kx₀².' },
        { q: 'At what displacement are K.E. and P.E. of an S.H.M. oscillator equal?', o: ['x₀/2', 'x₀/√2', 'x₀', '0'], a: 1, why: '½kx² = ½k(x₀² − x²) → x² = x₀²/2.' },
        { q: 'At the extreme position of S.H.M., the kinetic energy is', o: ['maximum', 'zero', 'equal to P.E.', 'half the total'], a: 1, why: 'v = 0 at the extremes.' },
      ],
    },
    {
      id: '14.8', mins: 9,
      hook: R`Leave a swing alone and it rocks at its own pace. Push it regularly and it starts to move at your pace instead. That is the difference between free and forced oscillations.`,
      body: R`
<h2>Free oscillations</h2>
<p>A system that is disturbed once and then left alone oscillates at its <b>natural frequency</b> $f_0$, fixed by the system itself (for example $\tfrac1{2\pi}\sqrt{k/m}$ or $\tfrac1{2\pi}\sqrt{g/l}$). These are <b>free oscillations</b>. Examples: a plucked string, a struck tuning fork, a pendulum given one push.</p>

<h2>Forced oscillations</h2>
<p>If an external periodic force keeps acting, the system is made to oscillate at the frequency of that force (the <b>driving frequency</b> $f_d$), not at its own natural frequency. These are <b>forced (driven) oscillations</b>. Examples:</p>
<ul><li>A swing pushed repeatedly by a parent.</li><li>The body of a guitar or the soundboard of a piano, forced to vibrate by the strings.</li><li>A loudspeaker cone driven by an alternating current.</li><li>A car body shaking when driven over regularly spaced bumps.</li><li>A building shaken by an earthquake.</li></ul>

<div data-sim="forced"></div>

<p>When the driver is first switched on there is a messy mixture of both frequencies, but once this start-up wobble (the transient) dies out, the system settles at the driving frequency. How big the oscillation becomes depends on how close $f_d$ is to $f_0$. When they are equal, the amplitude is largest: that is <b>resonance</b>, the next topic but one.</p>

<div class="table-wrap"><table><tr><th>Free oscillations</th><th>Forced oscillations</th></tr>
<tr><td>No periodic external force after the start</td><td>A periodic external force acts all the time</td></tr>
<tr><td>Frequency = natural frequency $f_0$</td><td>Frequency = driving frequency $f_d$</td></tr>
<tr><td>Amplitude decays gradually (in practice)</td><td>Amplitude stays steady, set by $f_d$ relative to $f_0$</td></tr>
<tr><td>e.g. a pendulum left to swing</td><td>e.g. a pushed swing, a loudspeaker</td></tr></table></div>`,
      exam: ['SAQ 14.3: differentiate between free and forced oscillations. The table above is a full-marks answer; add one example of each.'],
      check: [
        { q: 'A forced oscillator, after the transients have died out, oscillates at', o: ['its natural frequency', 'the driving frequency', 'twice the driving frequency', 'zero frequency'], a: 1, why: 'The driver imposes its own frequency.' },
        { q: 'Which is an example of free oscillation?', o: ['a loudspeaker cone playing music', 'a plucked guitar string vibrating after release', 'a car shaking on a bumpy road', 'a bridge shaken by marching soldiers'], a: 1, why: 'Once released, the string vibrates at its natural frequency with no periodic driver.' },
      ],
    },
    {
      id: '14.9', mins: 11,
      hook: R`Real oscillators run down. Friction and air resistance steal energy every cycle. Engineers use this on purpose: a car's shock absorbers are carefully tuned damping.`,
      body: R`
<h2>What damping is</h2>
<p><b>Damping</b> is the gradual decrease in amplitude of an oscillation because a resistive force (friction, air resistance, viscous drag) removes energy, converting it to heat. The damping force usually opposes the velocity: $F_d=-bv$. An oscillation whose amplitude decreases this way is a <b>damped oscillation</b>.</p>

<h2>Three degrees of damping</h2>
<ul>
<li><b>Light damping (under-damping):</b> the system still oscillates at almost its natural frequency, but the amplitude decreases gradually (exponentially) with each cycle. Example: a pendulum in air; a guitar string.</li>
<li><b>Critical damping:</b> just enough damping that the system returns to equilibrium in the shortest possible time without oscillating at all.</li>
<li><b>Heavy damping (over-damping):</b> so much damping that the system does not oscillate and creeps back to equilibrium slowly. Example: a pendulum in thick oil or honey.</li>
</ul>

<div data-sim="damping"></div>

<h3>Sketching the displacement–time graphs</h3>
<p>Light: a sine wave inside a shrinking envelope. Critical: drops smoothly to zero with no overshoot, fastest. Heavy: also no overshoot, but a slow, long tail. In an exam, draw all three from the same starting displacement on one pair of axes and label them.</p>

<h2>Why critical damping matters: car suspension</h2>
<p>A car has springs so that bumps are absorbed rather than passed straight to the passengers. But springs alone would make the car bounce up and down for a long time after every bump (light damping: uncomfortable and dangerous, as tyres lose grip). Shock absorbers (dampers) push oil through small holes, removing the energy. They are designed to be close to <b>critical damping</b>, so after a bump the car body returns to its normal height quickly without bouncing. Too much damping (heavy) would make the ride harsh, as the springs could not recover before the next bump.</p>
<p>Other uses of damping: analogue meters (needle settles quickly on the reading), door closers (door shuts without slamming or bouncing), buildings in earthquake zones (dampers stop dangerous swaying).</p>`,
      exam: ['Sketch light, critical and heavy damping on one graph.', 'SAQ 14.8: role of shock absorbers: they provide near-critical damping so the car stops bouncing quickly after a bump.'],
      check: [
        { q: 'A car suspension is designed to be', o: ['undamped', 'lightly damped', 'critically damped', 'very heavily damped'], a: 2, why: 'Critical damping returns the body to equilibrium fastest without oscillation.' },
        { q: 'In heavy damping, the system', o: ['oscillates with growing amplitude', 'oscillates with constant amplitude', 'returns slowly to equilibrium without oscillating', 'oscillates at twice its natural frequency'], a: 2, why: 'Too much damping prevents oscillation and slows the return.' },
        { q: 'The energy lost in a damped oscillator appears mainly as', o: ['sound only', 'heat', 'light', 'nuclear energy'], a: 1, why: 'Friction and drag turn mechanical energy into thermal energy.' },
      ],
    },
    {
      id: '14.10', mins: 13,
      hook: R`Push a swing at exactly the right moment each time and even small pushes make it go very high. That is resonance: a small periodic force at just the right frequency producing a huge response.`,
      body: R`
<h2>Definition</h2>
<p><b>Resonance</b> occurs when a system is forced to oscillate at a frequency equal to its own natural frequency. The amplitude then becomes maximum, because the driver transfers energy to the oscillator most efficiently: every push arrives in step with the motion.</p>

<div data-sim="barton"></div>

<h2>The resonance curve</h2>
<p>If you plot the steady amplitude of a forced oscillator against driving frequency, you get a peak at $f_d=f_0$. With little damping the peak is tall and narrow; more damping lowers and broadens it.</p>
<div data-sim="rescurve"></div>

<h2>Resonance is useful</h2>
<ul>
<li><b>Tuning a radio:</b> turning the knob changes the natural frequency of an LC circuit. When it equals the frequency of a station's signal, that signal resonates and is picked up strongly; others are ignored (see Chapter 17).</li>
<li><b>Microwave oven:</b> microwaves of about 2.45 GHz make water molecules in food oscillate strongly, heating the food.</li>
<li><b>Musical instruments:</b> the air column of a flute or the body of a guitar resonates and amplifies the sound.</li>
<li><b>Swings:</b> pushing at the natural frequency builds a large swing with little effort.</li>
<li><b>Magnetic resonance imaging (MRI)</b> uses resonance of atomic nuclei in a magnetic field.</li>
</ul>

<h2>Resonance can be destructive</h2>
<ul>
<li><b>Bridges:</b> soldiers marching in step could drive a bridge at its natural frequency, so they are ordered to break step when crossing. Wind produced resonant oscillations that destroyed the Tacoma Narrows bridge in 1940.</li>
<li><b>Aircraft:</b> engine vibrations matching a wing's natural frequency could cause dangerous flutter, so designers make sure they never match.</li>
<li><b>Buildings in earthquakes:</b> buildings whose natural frequency matches the ground shaking suffer most.</li>
<li><b>Machines:</b> a washing machine shakes violently at one particular spin speed as it speeds up.</li>
<li><b>Glass:</b> a singer holding exactly the right note can shatter a wine glass.</li>
</ul>`,
      exam: ['CQ 14.5: explain resonance with its advantages and disadvantages. Give at least three of each.', 'CRQ 14.1: marching troops break step on a bridge to avoid driving it at its natural frequency.'],
      check: [
        { q: 'Resonance occurs when', o: ['the driving force is very large', 'the driving frequency equals the natural frequency', 'damping is very large', 'the amplitude is zero'], a: 1, why: 'Energy transfer is most efficient when the frequencies match.' },
        { q: 'Soldiers break step while crossing a bridge to avoid', o: ['damping', 'resonance', 'friction', 'interference'], a: 1, why: 'In-step marching could drive the bridge at its natural frequency.' },
        { q: 'Tuning a radio to a station is an example of', o: ['damping', 'resonance', 'diffraction', 'free oscillation'], a: 1, why: 'The circuit\'s natural frequency is adjusted to equal the station\'s frequency.' },
      ],
    },
    {
      id: '14.11',
      body: R`<p>How sharp the resonance peak is depends on damping: light damping gives a tall, narrow peak (very selective, as in a good radio tuner); heavy damping gives a low, broad one. You can see this by moving the damping slider in the resonance curve on topic 14.10. The quantitative treatment has been removed from the exam.</p>`,
    },
    {
      id: '14.12', mins: 10,
      hook: R`Standing waves and resonance are not just textbook diagrams. You can see them as fire, as sand patterns and even as beads floating in mid-air.`,
      body: R`
<h2>Standing waves in one breath</h2>
<p>When a wave reflects back on itself, the incoming and reflected waves combine into a <b>standing (stationary) wave</b>: some points (<b>nodes</b>) never move, others (<b>antinodes</b>) oscillate with maximum amplitude. Neighbouring nodes are half a wavelength apart. A container, string or plate only supports strong standing waves at particular frequencies: its resonant frequencies.</p>

<h2>Rubens tube</h2>
<p>A long metal tube with a row of small holes along the top is filled with flammable gas, and the gas escaping from the holes is lit. A loudspeaker at one end sends sound into the tube. At a resonant frequency, a standing sound wave forms inside. Where the pressure varies most, more gas is pushed out and the flames are taller; where it varies least, flames are short. The flames draw the standing wave, and the distance between tall flames is $\lambda/2$, so you can even measure the speed of sound: $v=f\lambda$.</p>
<div data-sim="rubens"></div>

<h2>Chladni plates</h2>
<p>A flat metal plate sprinkled with sand is vibrated by a speaker or a violin bow. At its resonant frequencies the plate forms 2-D standing waves. Sand bounces off the vibrating regions and collects along the nodal lines, which stay still, making striking geometric patterns. Higher frequencies give more complicated patterns. Instrument makers use this to study how violin and guitar plates vibrate.</p>
<div data-sim="chladni"></div>

<h2>Acoustic levitation</h2>
<p>An ultrasonic transducer and a reflector set up an intense standing sound wave in air. Small, light objects such as polystyrene beads or water droplets are pushed by the sound pressure towards the pressure nodes and can float there, held against gravity by sound alone. It is used in labs to handle tiny samples and chemicals without touching them or a container.</p>

<div class="callout idea"><span class="ct">The common thread</span><p>In all three, a system is driven at one of its natural frequencies (resonance), producing a standing wave whose nodes and antinodes become visible through flames, sand or floating beads.</p></div>`,
      exam: ['Be ready to describe one application of standing waves and resonance in a few lines: Rubens tube, Chladni plates or acoustic levitation. Wave harmonic mode details are not required.'],
      check: [
        { q: 'In a Chladni plate experiment, sand collects at the', o: ['antinodes', 'nodes', 'edges only', 'centre only'], a: 1, why: 'Nodal lines do not vibrate, so sand comes to rest there.' },
        { q: 'In acoustic levitation, small objects float at the', o: ['pressure nodes of a standing sound wave', 'speaker surface', 'antinodes of displacement only', 'point of loudest sound'], a: 0, why: 'Sound radiation pressure pushes them to the pressure nodes.' },
      ],
    },
  ]);

  PS.addFormulas(14, [
    { name: 'S.H.M. condition', tex: R`a=-\omega^2x`, topic: '14.2' },
    { name: 'Frequency, period, ω', tex: R`f=\tfrac1T,\ \omega=2\pi f`, topic: '14.1' },
    { name: 'Displacement', tex: R`x=x_0\sin\omega t`, topic: '14.2' },
    { name: 'Velocity', tex: R`v=\omega\sqrt{x_0^2-x^2},\ v_0=\omega x_0`, topic: '14.2' },
    { name: 'Mass–spring period', tex: R`T=2\pi\sqrt{m/k}`, topic: '14.3' },
    { name: 'Simple pendulum period', tex: R`T=2\pi\sqrt{l/g}`, topic: '14.3' },
    { name: 'Total energy in S.H.M.', tex: R`E=\tfrac12kx_0^2=\tfrac12m\omega^2x_0^2`, topic: '14.7' },
    { name: 'K.E. at displacement x', tex: R`K.E.=\tfrac12k(x_0^2-x^2)`, topic: '14.7' },
  ]);
})();
