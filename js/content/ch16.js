/* Chapter 16 — Electrostatics */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw, K = PS.K;
  PS.chapter(16).intro = R`<p>Force and field told you how charges push each other. This chapter adds energy to the picture. Electric potential is "height" for charges: a positive charge rolls downhill from high potential to low, just as a ball rolls downhill in a gravitational field. Then we store that energy in a capacitor, the component inside every camera flash, fan motor and phone charger.</p>`;

  /* 16.1 uniform field between plates: work on a test charge */
  PS.sim('platework', {
    title: 'Moving a charge between two plates',
    info: 'Drag the small positive charge between the plates. The plates are connected to a battery. Work is done against the field when you move the charge toward the positive plate, and the field does work when it moves away.',
    h: 320,
    controls: [{ k: 'V', label: 'Battery voltage V', min: 10, max: 200, step: 5, val: 100, unit: 'V' }, { k: 'd', label: 'Plate separation d', min: 1, max: 5, step: 0.1, val: 2, unit: 'cm' }, { k: 'q', label: 'Test charge', min: 1, max: 10, step: 1, val: 2, unit: 'µC' }],
    init(s) { s.px = 0.5; },
    pointer(s, p) { if (p.type === 'down' || (p.type === 'move' && p.buttons)) { const x0 = s.W * 0.15, x1 = s.W * 0.6; s.px = PS.clamp((p.x - x0) / (x1 - x0), 0, 1); } },
    draw(g, s, W, H) {
      const x0 = W * 0.15, x1 = W * 0.6, top = 30, bot = H - 40;
      for (let i = 1; i < 10; i++) { const x = x0 + ((x1 - x0) * i) / 10; D.line(g, x, top, x, bot, C.violetA(0.25), 1, [3, 5]); D.text(g, `${PS.num(s.V * (1 - i / 10), 3)} V`, x, bot + 14, C.violetA(0.8), 9.5, 'center'); }
      for (let y = top + 20; y < bot; y += 36) D.arrow(g, x0 + 10, y, x1 - 10, y, C.waveA(0.35), 1.3, 7);
      D.rect(g, x0 - 8, top, 8, bot - top, C.rose); D.rect(g, x1, top, 8, bot - top, C.wave);
      D.text(g, '+', x0 - 4, top - 12, C.rose, 16, 'center'); D.text(g, '−', x1 + 4, top - 12, C.wave, 16, 'center');
      const qx = x0 + s.px * (x1 - x0), qy = (top + bot) / 2;
      D.circle(g, qx, qy, 11, C.signal); D.text(g, '+q', qx, qy, '#2A1A00', 11, 'center', 'middle', '700');
      D.text(g, 'drag me', qx, qy - 22, C.mut, 11, 'center');
      // battery
      const bx = W * 0.78, by = H / 2;
      D.line(g, x0 - 4, top - 4, x0 - 4, 10, C.fg2, 1.5); D.line(g, x0 - 4, 10, bx, 10, C.fg2, 1.5); D.line(g, bx, 10, bx, by - 14, C.fg2, 1.5);
      D.line(g, bx - 18, by - 14, bx + 18, by - 14, C.fg2, 3); D.line(g, bx - 10, by - 4, bx + 10, by - 4, C.fg2, 3);
      D.line(g, bx, by - 4, bx, H - 10, C.fg2, 1.5); D.line(g, bx, H - 10, x1 + 4, H - 10, C.fg2, 1.5); D.line(g, x1 + 4, H - 10, x1 + 4, bot, C.fg2, 1.5);
      D.text(g, `${s.V} V`, bx + 24, by - 8, C.fg2, 12);
    },
    eq(s) {
      const E = s.V / (s.d / 100), Vq = s.V * (1 - s.px), q = s.q * 1e-6;
      return [R`$E=\dfrac{V}{d}=\dfrac{${s.V}}{${PS.num(s.d / 100, 3)}}=${PS.sci(E)}$ V m$^{-1}$`,
        R`Potential at the charge $=${PS.num(Vq, 3)}$ V (taking the − plate as 0 V)`,
        { t: R`Work to bring $q$ from the − plate to here: $W=q\Delta V=${PS.sci(q * Vq)}$ J`, c: 'hi' },
        R`Potential energy stored $U=qV$; it is converted to K.E. if the charge is released`];
    },
  });

  /* 16.2 potential map of point charges */
  PS.sim('potmap', {
    title: 'Potential landscape of point charges',
    info: 'Colour shows potential: warm = high (near + charges), cool = low (near − charges). Lines are equipotentials. Drag the charges; click empty space to move the probe.',
    h: 360,
    controls: [{ k: 'n', label: 'Charges', type: 'select', options: [['1', 'One + charge'], ['2', '+ and − (dipole)'], ['3', 'Two + charges']], val: '2' }, { k: 'q', label: 'Charge size', min: 1, max: 10, step: 1, val: 4, unit: 'nC' }],
    init(s) { s.ch = null; s.drag = -1; s.probe = null; },
    onChange(s, k) { if (k === 'n') s.ch = null; },
    pointer(s, p) {
      if (p.type === 'down') { s.drag = s.ch.findIndex((c) => Math.hypot(c.x - p.x, c.y - p.y) < 18); if (s.drag < 0) s.probe = [p.x, p.y]; }
      else if (p.type === 'move' && p.buttons) { if (s.drag >= 0) { s.ch[s.drag].x = p.x; s.ch[s.drag].y = p.y; } else s.probe = [p.x, p.y]; }
      else if (p.type === 'up') s.drag = -1;
    },
    draw(g, s, W, H) {
      if (!s.ch) s.ch = s.n === '1' ? [{ x: W / 2, y: H / 2, s: 1 }] : s.n === '2' ? [{ x: W * 0.35, y: H / 2, s: 1 }, { x: W * 0.65, y: H / 2, s: -1 }] : [{ x: W * 0.35, y: H / 2, s: 1 }, { x: W * 0.65, y: H / 2, s: 1 }];
      const scale = 0.02 / Math.min(W, H); // metres per px => canvas spans ~2 cm
      const Vat = (x, y) => s.ch.reduce((a, c) => a + (K.kC * c.s * s.q * 1e-9) / Math.max(Math.hypot(x - c.x, y - c.y) * scale, 4e-4), 0);
      const cell = 5, cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      if (!s.off || s.off.width !== cols) { s.off = document.createElement('canvas'); s.off.width = cols; s.off.height = rows; s.og = s.off.getContext('2d'); s.img = s.og.createImageData(cols, rows); }
      const dd = s.img.data, Vref = (K.kC * s.q * 1e-9) / (0.004);
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const v = Vat(x * cell, y * cell) / Vref, t = Math.tanh(v), i = (y * cols + x) * 4;
        const band = Math.abs(((v * 4) % 1 + 1) % 1 - 0.5) < 0.06 ? 40 : 0;
        if (t > 0) { dd[i] = 18 + 220 * t + band; dd[i + 1] = 22 + 110 * t + band; dd[i + 2] = 40 + 30 * t + band; } else { dd[i] = 18 - 0 * t + band; dd[i + 1] = 22 - 150 * t + band; dd[i + 2] = 40 - 190 * t + band; }
        dd[i + 3] = 255;
      }
      s.og.putImageData(s.img, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(s.off, 0, 0, W, H);
      s.ch.forEach((c) => { D.circle(g, c.x, c.y, 13, c.s > 0 ? C.rose : C.wave, '#fff', 1.5); D.text(g, c.s > 0 ? '+' : '−', c.x, c.y + 1, '#0D1321', 16, 'center', 'middle', '800'); });
      const p = s.probe || [W * 0.5, H * 0.2];
      D.circle(g, p[0], p[1], 8, null, '#fff', 2);
      s.Vp = Vat(p[0], p[1]);
      const h = 2, Ex = -(Vat(p[0] + h, p[1]) - Vat(p[0] - h, p[1])) / (2 * h * scale), Ey = -(Vat(p[0], p[1] + h) - Vat(p[0], p[1] - h)) / (2 * h * scale);
      s.Ep = Math.hypot(Ex, Ey);
      const L = 40; D.arrow(g, p[0], p[1], p[0] + (Ex / s.Ep) * L, p[1] + (Ey / s.Ep) * L, C.signal, 2.2); D.text(g, 'E', p[0] + (Ex / s.Ep) * L + 8, p[1] + (Ey / s.Ep) * L, C.signal, 12);
      if (s.n === '1') s.r = Math.hypot(p[0] - s.ch[0].x, p[1] - s.ch[0].y) * scale;
    },
    eq(s) {
      const lines = [R`Potential at probe $V=\sum\dfrac{kq}{r}=${PS.sci(s.Vp || 0)}$ V`, R`Field at probe $|E|=${PS.sci(s.Ep || 0)}$ V m$^{-1}$, pointing "downhill" in potential: $E=-\dfrac{\Delta V}{\Delta r}$`];
      if (s.n === '1' && s.r) lines.push({ t: R`Single charge: $V=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r}$ with $r=${PS.num(s.r * 100, 3)}$ cm`, c: 'hi' });
      if (s.n === '2') lines.push({ t: 'Halfway between + and − the potential is zero, but the field is not!', c: 'hi' });
      return lines;
    },
  });

  /* 16.3 potential energy of two charges */
  PS.sim('pe2', {
    title: 'Potential energy of two point charges',
    info: 'Set the two charges and their separation. Like charges store positive energy (you had to push them together); unlike charges have negative energy (they pulled themselves together).',
    h: 300,
    controls: [{ k: 'q1', label: 'q₁', min: -10, max: 10, step: 1, val: 5, unit: 'µC' }, { k: 'q2', label: 'q₂', min: -10, max: 10, step: 1, val: 5, unit: 'µC' }, { k: 'r', label: 'Separation r', min: 0.1, max: 2, step: 0.05, val: 1, unit: 'm' }],
    draw(g, s, W, H) {
      const U = (r) => (K.kC * s.q1 * s.q2 * 1e-12) / r;
      const cx = W * 0.25, sep = 30 + s.r * 70;
      [[cx - sep / 2, s.q1], [cx + sep / 2, s.q2]].forEach(([x, q]) => { D.circle(g, x, 70, 10 + Math.abs(q) * 1.2, q > 0 ? C.rose : q < 0 ? C.wave : C.mut); D.text(g, q > 0 ? '+' : q < 0 ? '−' : '0', x, 71, '#0D1321', 14, 'center', 'middle', '800'); });
      D.line(g, cx - sep / 2, 115, cx + sep / 2, 115, C.mut, 1); D.text(g, `r = ${s.r} m`, cx, 128, C.mut, 11, 'center');
      const Umax = Math.abs(U(0.1)) || 1;
      const m = D.axes(g, { x: W * 0.5, y: 24, w: W * 0.46, h: H - 60 }, [0, 2], [-Umax * 0.6, Umax * 0.6], { xl: 'r (m)', yl: 'U (J)' });
      D.plot(g, m, (r) => PS.clamp(U(r), -Umax * 0.6, Umax * 0.6), [0.08, 2], C.signal, 2.2);
      D.circle(g, m.X(s.r), m.Y(PS.clamp(U(s.r), -Umax * 0.6, Umax * 0.6)), 6, C.signal);
      const kind = s.q1 * s.q2 > 0 ? 'repel' : s.q1 * s.q2 < 0 ? 'attract' : 'no force';
      D.text(g, kind, cx, 30, C.fg2, 12, 'center');
    },
    eq(s) {
      const U = (K.kC * s.q1 * s.q2 * 1e-12) / s.r;
      return [R`$U=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r}=\dfrac{(9\times10^9)(${s.q1}\times10^{-6})(${s.q2}\times10^{-6})}{${s.r}}=${PS.sci(U)}$ J`, { t: s.q1 * s.q2 > 0 ? 'Positive U: work was done against repulsion to bring them together. Halve r → U doubles.' : s.q1 * s.q2 < 0 ? 'Negative U: energy must be supplied to pull them apart.' : 'One charge is zero: no energy', c: 'hi' }];
    },
  });

  /* 16.4 isolated sphere capacitance */
  PS.sim('sphereC', {
    title: 'Charging an isolated sphere',
    info: 'Add charge to a metal sphere. Its potential rises in proportion. The ratio Q/V is the capacitance, and it depends only on the sphere\'s size.',
    h: 290,
    controls: [{ k: 'Rr', label: 'Sphere radius R', min: 1, max: 50, step: 1, val: 10, unit: 'cm' }, { k: 'Q', label: 'Charge Q', min: 0, max: 50, step: 1, val: 10, unit: 'nC' }],
    draw(g, s, W, H) {
      const r = 20 + s.Rr * 1.4, cx = W * 0.25, cy = H / 2;
      const grd = g.createRadialGradient(cx - r / 3, cy - r / 3, 4, cx, cy, r); grd.addColorStop(0, '#C7CFE2'); grd.addColorStop(1, '#5C6788');
      D.circle(g, cx, cy, r, grd);
      const n = Math.round(s.Q / 2); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI; D.text(g, '+', cx + (r - 8) * Math.cos(a), cy + (r - 8) * Math.sin(a), C.rose, 12, 'center', 'middle', '800'); }
      const Cap = 4 * Math.PI * K.eps0 * s.Rr / 100;
      const m = D.axes(g, { x: W * 0.52, y: 24, w: W * 0.44, h: H - 60 }, [0, 50], [0, (50e-9 / (4 * Math.PI * K.eps0 * 0.01)) * 1.02], { xl: 'Q (nC)', yl: 'V' });
      D.plot(g, m, (q) => (q * 1e-9) / Cap, [0, 50], C.wave, 2.4);
      D.circle(g, m.X(s.Q), m.Y((s.Q * 1e-9) / Cap), 6, C.signal);
    },
    eq(s) {
      const R0 = s.Rr / 100, Cap = 4 * Math.PI * K.eps0 * R0, V = (s.Q * 1e-9) / Cap;
      return [R`$V=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{R}=${PS.sci(V)}$ V`, { t: R`$C=\dfrac{Q}{V}=4\pi\varepsilon_0R=${PS.sci(Cap)}$ F $=${PS.num(Cap * 1e12, 3)}$ pF`, c: 'hi' }, R`Doubling $Q$ doubles $V$; $C$ stays the same. Even Earth ($R=6.4\times10^6$ m) has only $C\approx711\ \mu$F`];
    },
  });

  /* 16.5 parallel-plate capacitor with dielectric */
  PS.sim('ppcap', {
    title: 'Parallel-plate capacitor lab',
    info: 'Change plate area, gap and dielectric. Keep the battery connected (V fixed) or disconnect it first (Q fixed) and see which quantities change.',
    h: 320,
    controls: [
      { k: 'A', label: 'Plate area A', min: 0.01, max: 0.1, step: 0.005, val: 0.04, unit: 'm²' },
      { k: 'd', label: 'Gap d', min: 0.5, max: 5, step: 0.1, val: 2, unit: 'mm' },
      { k: 'er', label: 'Dielectric constant εr', min: 1, max: 10, step: 0.1, val: 1 },
      { k: 'batt', type: 'toggle', label: 'Battery stays connected (12 V)', val: true },
    ],
    init(s) { s.Qfix = null; },
    onChange(s, k) { if (k === 'batt' && !s.batt) s.Qfix = s.Qnow; if (k === 'batt' && s.batt) s.Qfix = null; },
    draw(g, s, W, H) {
      const Cap = (s.er * K.eps0 * s.A) / (s.d / 1000);
      const Q = s.batt || s.Qfix == null ? Cap * 12 : s.Qfix; s.Qnow = Q; s.Cap = Cap; s.Vn = Q / Cap;
      const cx = W * 0.3, ph = 60 + s.A * 1400, gap = 14 + s.d * 16, top = H / 2 - ph / 2;
      if (s.er > 1) D.rect(g, cx - gap / 2 + 2, top, gap - 4, ph, `rgba(169,155,245,${0.12 + s.er * 0.04})`, null, 0, 3);
      D.rect(g, cx - gap / 2 - 7, top, 7, ph, C.rose); D.rect(g, cx + gap / 2, top, 7, ph, C.wave);
      const nq = Math.min(14, Math.round(Q * 1e10)); for (let i = 0; i < nq; i++) { const y = top + ((i + 0.5) * ph) / nq; D.text(g, '+', cx - gap / 2 - 14, y, C.rose, 11, 'center'); D.text(g, '−', cx + gap / 2 + 14, y, C.wave, 11, 'center'); }
      const Ef = s.Vn / (s.d / 1000); const nl = Math.max(2, Math.min(10, Math.round(Ef / 1500)));
      for (let i = 0; i < nl; i++) { const y = top + ((i + 0.5) * ph) / nl; D.arrow(g, cx - gap / 2 + 2, y, cx + gap / 2 - 2, y, C.signalA(0.8), 1.2, 5); }
      if (s.batt) { D.line(g, cx - gap / 2 - 4, top, cx - gap / 2 - 4, 16, C.fg2, 1.5); D.line(g, cx - gap / 2 - 4, 16, cx + gap / 2 + 4, 16, C.fg2, 1.5); D.line(g, cx + gap / 2 + 4, 16, cx + gap / 2 + 4, top, C.fg2, 1.5); D.text(g, '12 V battery', cx, 8, C.fg2, 11, 'center'); }
      else D.text(g, 'battery disconnected: Q is trapped', cx, 10, C.signal, 11, 'center');
      const rows = [['C', `${PS.num(Cap * 1e12, 3)} pF`], ['Q', `${PS.num(Q * 1e9, 3)} nC`], ['V', `${PS.num(s.Vn, 3)} V`], ['E', `${PS.num(Ef, 3)} V/m`], ['U = ½CV²', `${PS.num(0.5 * Cap * s.Vn * s.Vn * 1e9, 3)} nJ`]];
      rows.forEach(([a, b], i) => { D.text(g, a, W * 0.6, 40 + i * 34, C.mut, 13); D.text(g, b, W * 0.96, 40 + i * 34, C.fg, 15, 'right', 'middle', '600'); });
    },
    eq(s) { return [R`$C=\dfrac{\varepsilon_r\varepsilon_0A}{d}$`, s.batt ? { t: 'Battery connected: V is fixed at 12 V. Inserting a dielectric raises C, so more charge flows on (Q = CV rises).', c: 'hi' } : { t: 'Disconnected: Q is fixed. Inserting a dielectric raises C, so V = Q/C and E fall.', c: 'hi' }]; },
  });

  /* 16.7 energy as area under Q–V graph */
  PS.sim('capenergy', {
    title: 'Energy stored = area under the V–Q graph',
    info: 'Charge the capacitor bit by bit. Each small charge ΔQ is pushed against the voltage already there, so the work done is the shaded triangle.',
    h: 300,
    controls: [{ k: 'Cu', label: 'Capacitance C', min: 10, max: 100, step: 5, val: 50, unit: 'µF' }, { k: 'Q', label: 'Charge so far', min: 0, max: 10, step: 0.1, val: 6, unit: 'mC' }],
    draw(g, s, W, H) {
      const Cf = s.Cu * 1e-6, Vmax = 10e-3 / 10e-6;
      const m = D.axes(g, { x: 54, y: 24, w: W - 90, h: H - 64 }, [0, 10], [0, Vmax], { xl: 'Q (mC)', yl: 'V (volt)' });
      g.beginPath(); g.moveTo(m.X(0), m.Y(0)); g.lineTo(m.X(s.Q), m.Y((s.Q * 1e-3) / Cf)); g.lineTo(m.X(s.Q), m.Y(0)); g.closePath(); g.fillStyle = C.signalA(0.25); g.fill();
      const n = 10; for (let i = 0; i < n; i++) { const q = (s.Q * i) / n; D.rect(g, m.X(q), m.Y((q * 1e-3) / Cf), m.X(s.Q / n) - m.X(0), m.Y(0) - m.Y((q * 1e-3) / Cf), null, C.signalA(0.5), 1); }
      D.plot(g, m, (q) => (q * 1e-3) / Cf, [0, 10], C.wave, 2.4);
      for (let i = 0; i <= 10; i += 2) D.text(g, i, m.X(i), H - 28, C.mut, 10, 'center');
    },
    eq(s) {
      const Cf = s.Cu * 1e-6, Q = s.Q * 1e-3, V = Q / Cf;
      return [R`$V=\dfrac{Q}{C}=${PS.num(V, 4)}$ V`, { t: R`$U=\tfrac12QV=\tfrac12CV^2=\dfrac{Q^2}{2C}=${PS.num(0.5 * Q * V, 4)}$ J`, c: 'hi' }, 'Why ½? The voltage rises from 0 to V while charging, so the average voltage is V/2.'];
    },
  });

  /* 16.8 RC charging/discharging */
  PS.sim('rc', {
    title: 'Charging and discharging through a resistor',
    info: 'Flip the switch to charge from the battery or discharge through the resistor. Watch charge, voltage and current change with time, and the electrons drift round the circuit.',
    h: 340,
    controls: [
      { k: 'R', label: 'Resistance R', min: 1, max: 20, step: 1, val: 5, unit: 'kΩ' },
      { k: 'Cu', label: 'Capacitance C', min: 50, max: 500, step: 10, val: 200, unit: 'µF' },
      { type: 'button', label: 'Switch to CHARGE', act: (s) => { s.mode = 'c'; s.hist = []; s.t0 = s.t; } },
      { type: 'button', label: 'Switch to DISCHARGE', act: (s) => { s.mode = 'd'; s.hist = []; s.t0 = s.t; } },
    ],
    init(s) { s.q = 0; s.mode = 'c'; s.hist = []; s.t0 = 0; s.ph = 0; },
    tick(s, dt) {
      const R0 = s.R * 1e3, Cf = s.Cu * 1e-6, E = 9, n = 20, h = dt / n;
      for (let i = 0; i < n; i++) { const I = s.mode === 'c' ? (E - s.q / Cf) / R0 : -(s.q / Cf) / R0; s.q += I * h; s.I = I; }
      s.ph += s.I * 4000 * dt;
      s.hist.push([s.t - s.t0, s.q / Cf, s.I * 1000]); if (s.hist.length > 900) s.hist.shift();
    },
    draw(g, s, W, H) {
      const Cf = s.Cu * 1e-6, cw = W * 0.4, x0 = 30, y0 = 40, x1 = cw, y1 = H - 50;
      // circuit loop
      g.strokeStyle = C.fg2; g.lineWidth = 1.6; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
      g.clearRect(x1 - 12, (y0 + y1) / 2 - 8, 24, 16); D.line(g, x1 - 12, (y0 + y1) / 2 - 6, x1 + 12, (y0 + y1) / 2 - 6, C.fg, 3); D.line(g, x1 - 12, (y0 + y1) / 2 + 6, x1 + 12, (y0 + y1) / 2 + 6, C.fg, 3);
      D.text(g, 'C', x1 + 18, (y0 + y1) / 2, C.fg2, 12);
      g.clearRect((x0 + x1) / 2 - 24, y0 - 8, 48, 16); D.rect(g, (x0 + x1) / 2 - 22, y0 - 7, 44, 14, null, C.signal, 2, 3); D.text(g, 'R', (x0 + x1) / 2, y0 - 18, C.signal, 12, 'center');
      if (s.mode === 'c') { g.clearRect(x0 - 8, (y0 + y1) / 2 - 12, 16, 24); D.line(g, x0 - 12, (y0 + y1) / 2 - 6, x0 + 12, (y0 + y1) / 2 - 6, C.fg, 3); D.line(g, x0 - 6, (y0 + y1) / 2 + 4, x0 + 6, (y0 + y1) / 2 + 4, C.fg, 3); D.text(g, '9 V', x0 + 16, (y0 + y1) / 2, C.fg2, 11); }
      else D.text(g, 'battery removed (wire)', x0 + 8, (y0 + y1) / 2, C.mut, 11);
      // electrons along loop
      const per = 2 * ((x1 - x0) + (y1 - y0));
      for (let i = 0; i < 18; i++) { let d = ((i / 18) * per + s.ph * 40) % per; if (d < 0) d += per; let px, py; if (d < x1 - x0) { px = x0 + d; py = y0; } else if (d < x1 - x0 + y1 - y0) { px = x1; py = y0 + d - (x1 - x0); } else if (d < 2 * (x1 - x0) + y1 - y0) { px = x1 - (d - (x1 - x0) - (y1 - y0)); py = y1; } else { px = x0; py = y1 - (d - 2 * (x1 - x0) - (y1 - y0)); } D.circle(g, px, py, 2.5, C.waveA(0.8)); }
      const tmax = Math.max(5 * s.R * 1e3 * Cf, 1);
      const m = D.axes(g, { x: W * 0.5, y: 24, w: W * 0.46, h: (H - 70) / 2 }, [0, tmax], [0, 9.5], { title: 'voltage across C (V)' });
      D.plot(g, m, s.hist.map((p) => [p[0], p[1]]), null, C.wave, 2);
      const Imax = (9 / (s.R * 1e3)) * 1000;
      const m2 = D.axes(g, { x: W * 0.5, y: 24 + (H - 70) / 2 + 30, w: W * 0.46, h: (H - 70) / 2 - 10 }, [0, tmax], [-Imax * 1.05, Imax * 1.05], { title: 'current (mA)', xl: 'time (s)' });
      D.plot(g, m2, s.hist.map((p) => [p[0], p[2]]), null, C.signal, 2);
    },
    eq(s) {
      const Cf = s.Cu * 1e-6, V = s.q / Cf;
      return [R`$Q=CV=${PS.sci(s.q)}$ C, $V_C=${PS.num(V, 3)}$ V, $I=${PS.num((s.I || 0) * 1000, 3)}$ mA`, s.mode === 'c' ? { t: 'Charging: current starts at E/R and falls to zero as the capacitor voltage rises to meet the battery', c: 'hi' } : { t: 'Discharging: current flows the other way and falls to zero as the charge drains', c: 'hi' }, R`Bigger $R$ or bigger $C$ → slower charging and discharging (rate depends on the product $RC$)`];
    },
  });

  /* 16.10 camera flash */
  PS.sim('flash', {
    title: 'Camera flash: store slowly, release fast',
    info: 'A small battery can only deliver energy slowly. A capacitor collects it over a few seconds and then dumps it into the flash tube in about a millisecond.',
    h: 280,
    controls: [{ k: 'Cu', label: 'Flash capacitor', min: 50, max: 400, step: 10, val: 150, unit: 'µF' }, { k: 'V', label: 'Charging voltage', min: 100, max: 330, step: 10, val: 300, unit: 'V' }, { type: 'button', label: 'Take a photo', act: (s) => { if (s.frac > 0.95) { s.fire = 0.25; s.frac = 0; } } }],
    init(s) { s.frac = 0; s.fire = 0; },
    tick(s, dt) { s.frac = Math.min(1, s.frac + dt * 0.4); s.fire = Math.max(0, s.fire - dt); },
    draw(g, s, W, H) {
      if (s.fire > 0) { g.fillStyle = `rgba(255,255,255,${s.fire * 3})`; g.fillRect(0, 0, W, H); }
      const cx = W * 0.3, cy = H / 2;
      D.rect(g, cx - 90, cy - 50, 180, 100, '#1B2440', C.line2, 2, 14); D.circle(g, cx, cy, 32, '#0B1020', C.fg2, 3); D.rect(g, cx + 40, cy - 46, 40, 18, s.fire ? '#fff' : '#2A3556', null, 0, 4);
      D.rect(g, W * 0.6, cy - 60, 40, 120, null, C.line2, 2, 6); D.rect(g, W * 0.6, cy + 60 - 120 * s.frac, 40, 120 * s.frac, s.frac > 0.95 ? C.leaf : C.signal, null, 0, 6);
      D.text(g, s.frac > 0.95 ? 'ready' : 'charging…', W * 0.6 + 20, cy + 78, s.frac > 0.95 ? C.leaf : C.signal, 12, 'center');
    },
    eq(s) { const Cf = s.Cu * 1e-6, U = 0.5 * Cf * s.V * s.V; return [R`Energy stored $U=\tfrac12CV^2=${PS.num(U, 3)}$ J`, R`Charging over ~2.5 s: average power ≈ ${PS.num(U / 2.5, 3)} W`, { t: R`Released in 1 ms: power ≈ ${PS.sci(U / 1e-3)} W, thousands of times more`, c: 'hi' }]; },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(16, [
    {
      id: '16.1', mins: 11,
      hook: R`Lifting a book stores gravitational potential energy. Pushing a positive charge towards another positive charge stores electrical potential energy. Potential difference measures that energy per unit charge.`,
      body: R`
<h2>Definition</h2>
<p>When a charge moves in an electric field, work is done on it (by you or by the field). The <b>potential difference</b> $\Delta V$ between two points A and B is the work done in moving a unit positive charge from A to B against the electric field, keeping it in equilibrium (no gain in K.E.):</p>
$$\Delta V=V_B-V_A=\frac{W_{AB}}{q}$$
<p>Its SI unit is the <b>volt</b>: $1\ \text{V}=1\ \text{J C}^{-1}$. One volt is the potential difference between two points when 1 joule of work is done in moving 1 coulomb of charge between them.</p>

<h2>In a uniform field</h2>
<p>Between two parallel plates the field $E$ is uniform. Moving a test charge $q$ a distance $d$ against the field needs a force $qE$, so $W=qEd$ and</p>
$$\Delta V=\frac{W}{q}=Ed\qquad\Rightarrow\qquad E=\frac{\Delta V}{d}$$
<p>This gives a second unit for field strength: V m$^{-1}$, which equals N C$^{-1}$.</p>

<div data-sim="platework"></div>

<h3>Which way is "uphill"?</h3>
<ul>
<li>A positive charge moved <b>against</b> the field (towards the positive plate) gains potential energy: work is done by you, against the field.</li>
<li>Released, a positive charge moves <b>along</b> the field from high to low potential, and the field does work on it, turning potential energy into kinetic energy.</li>
<li>A negative charge (an electron) does the opposite: it moves from low to high potential.</li>
</ul>
<p>So if point A is at 50 V and B at 80 V, moving a positive charge from A to B is uphill: work must be done <em>against</em> the electric field.</p>

<h2>The electron-volt</h2>
<p>For tiny particles the joule is inconveniently large. The <b>electron-volt</b> (eV) is the energy gained (or lost) by an electron moving through a potential difference of 1 volt:</p>
$$1\ \text{eV}=(1.6\times10^{-19}\ \text{C})(1\ \text{V})=1.6\times10^{-19}\ \text{J}$$
<p>It is a unit of <b>energy</b>, not of potential difference. An electron accelerated through 100 V gains 100 eV.</p>

<div class="example"><div class="ex-q"><b>Worked example (book NP 16.2).</b> Through what potential difference must an electron fall to reach a speed of $2\times10^6$ m s$^{-1}$?</div>
<details><summary>Show solution</summary><div class="ex-a"><p>Energy gained $=eV=\tfrac12mv^2$:</p>$$V=\frac{mv^2}{2e}=\frac{9.11\times10^{-31}\times(2\times10^6)^2}{2\times1.6\times10^{-19}}=11.4\ \text{V}$$</div></details></div>`,
      keyEq: [[R`\Delta V=W/q`, 'potential difference'], [R`E=\Delta V/d`, 'uniform field'], [R`1\ \text{eV}=1.6\times10^{-19}\ \text{J}`, 'electron-volt']],
      exam: ['SAQ 16.2: the electron-volt is a unit of energy.', 'MCQ: a 100 V potential difference does 100 eV of work on an electron.', 'Numericals 16.1 to 16.3 use W = qΔV and qV = ½mv².'],
      check: [
        { q: 'One electron-volt is a unit of', o: ['potential difference', 'charge', 'energy', 'electric field'], a: 2, why: '1 eV = 1.6 × 10⁻¹⁹ J.' },
        { q: 'The unit V m⁻¹ is equivalent to', o: ['N C⁻¹', 'J C⁻¹', 'C N⁻¹', 'N m'], a: 0, why: 'Both are units of electric field.' },
        { q: 'A proton is accelerated through 500 V. Its gain in kinetic energy is', o: ['500 J', '500 eV', '8 × 10⁻¹⁷ eV', '1.6 × 10⁻¹⁹ J'], a: 1, why: 'Charge e through 500 V gains 500 eV (= 8 × 10⁻¹⁷ J).' },
      ],
    },
    {
      id: '16.2', mins: 14,
      hook: R`Potential is to charge what height is to a ball. Each point near a charge has a definite "electrical height", and the field always points downhill.`,
      body: R`
<h2>Absolute electric potential</h2>
<p>To give every point a single value we need a zero. We choose a point infinitely far away, where the charge's effect vanishes, as $V=0$. The <b>electric potential</b> at a point is the work done in bringing a unit positive charge from infinity to that point, keeping it in equilibrium:</p>
$$V=\frac{W_{\infty\to r}}{q_0}$$
<p>Potential is a scalar (it has no direction), measured in volts.</p>

<h2>Derivation: potential due to a point charge</h2>
<div class="deriv">
<div class="step"><b>Set-up.</b> A positive charge $q$ sits at O. We find the potential at point A, distance $r_A$ from O, by bringing a unit positive test charge from infinity to A along a radial line.</div>
<div class="step"><b>Small steps.</b> The force on the test charge varies with distance, so divide the path into tiny steps $\Delta r$ between points $r_1,r_2,\dots$ In a step from $r_2$ to $r_1$ ($r_1<r_2$), the field changes little, so use the average of $E$ at the two ends, approximated by $E=\dfrac{kq}{r_1r_2}$ (the geometric mean of $\tfrac{kq}{r_1^2}$ and $\tfrac{kq}{r_2^2}$).</div>
<div class="step"><b>Work in one step</b> (against the field):
$$W_{2\to1}=E\,(r_2-r_1)=\frac{kq}{r_1r_2}(r_2-r_1)=kq\left(\frac1{r_1}-\frac1{r_2}\right)$$</div>
<div class="step"><b>Add up all steps</b> from infinity ($r=\infty$) to $r_A$. Intermediate terms cancel in pairs:
$$W_{\infty\to A}=kq\left(\frac1{r_A}-\frac1{\infty}\right)=\frac{kq}{r_A}$$</div>
<div class="step"><b>Result.</b> With $k=\dfrac1{4\pi\varepsilon_0}$:
$$\boxed{V=\frac{1}{4\pi\varepsilon_0}\,\frac{q}{r}}$$</div>
</div>
<ul>
<li>$V$ falls as $1/r$ (more slowly than the field, which falls as $1/r^2$).</li>
<li>Near a positive charge $V$ is positive; near a negative charge it is negative.</li>
<li>For several charges, potentials simply add (as numbers, with signs).</li>
</ul>

<div data-sim="potmap"></div>

<h2>Field is the negative potential gradient</h2>
<p>In a short distance $\Delta r$ along the field, the potential drops by $\Delta V$. Work done by the field on a unit charge is $E\Delta r$, and this equals the drop in potential, $-\Delta V$. So</p>
$$E=-\frac{\Delta V}{\Delta r}$$
<p>The rate of change of potential with distance is the <b>potential gradient</b>. The minus sign means the field points in the direction in which potential <em>decreases</em> most rapidly, "downhill". A positive charge released in a field moves towards lower potential, just as a ball rolls downhill.</p>
<p>Equipotential surfaces (all points at the same potential) are always perpendicular to the field lines, and no work is done moving a charge along one.</p>

<div class="callout idea"><span class="ct">Potential zero, field not zero</span><p>Midway between equal and opposite charges, the potentials cancel ($V=0$) but the fields from the two charges point the same way, so $E$ is not zero. Conversely, inside a charged hollow conductor $E=0$ but $V$ is constant and not zero. Zero potential tells you nothing on its own about the field; only how $V$ <em>changes</em> matters.</p></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> Find the potential 30 cm from a charge of $+5\ \mu$C, and the work needed to bring a $+2\ \mu$C charge from infinity to that point.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$V=\dfrac{9\times10^9\times5\times10^{-6}}{0.30}=1.5\times10^5$ V.</p><p>$W=qV=2\times10^{-6}\times1.5\times10^5=0.30$ J.</p></div></details></div>`,
      keyEq: [[R`V=\frac{1}{4\pi\varepsilon_0}\frac{q}{r}`, 'potential of a point charge'], [R`E=-\frac{\Delta V}{\Delta r}`, 'field = − potential gradient']],
      exam: ['CQ 16.1: derive V = q/(4πε₀r). Show the step-by-step summation and the cancellation.', 'SAQ 16.1: zero potential at a point does not mean zero field.', 'CRQ 16.2 and 16.3: potential tells how charges move; the minus sign means the field points towards decreasing potential.'],
      check: [
        { q: 'The electric potential due to a point charge varies with distance r as', o: ['1/r²', '1/r', 'r', 'r²'], a: 1, why: 'V = kq/r.' },
        { q: 'The negative sign in E = −ΔV/Δr shows that', o: ['the field is always negative', 'the field points towards decreasing potential', 'potential is a vector', 'charges are negative'], a: 1, why: 'E points "downhill" in potential.' },
        { q: 'Midway between +q and −q (equal size), which is true?', o: ['V = 0 and E = 0', 'V = 0 but E ≠ 0', 'V ≠ 0 but E = 0', 'V and E are both maximum'], a: 1, why: 'Potentials cancel as scalars; fields add in the same direction.' },
      ],
    },
    {
      id: '16.3', mins: 10,
      hook: R`Potential belongs to a point in space. Potential energy belongs to a pair of charges. That distinction is a favourite exam question.`,
      body: R`
<h2>From potential to potential energy</h2>
<p>If the potential at a point is $V$, the work needed to bring a charge $q_0$ from infinity to that point is $W=q_0V$. That work is stored as <b>electric potential energy</b>:</p>
$$U=q_0V$$

<h2>Two point charges</h2>
<p>Charge $q_1$ creates potential $V=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1}{r}$ at distance $r$. Bringing $q_2$ there from infinity stores</p>
$$U=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r}$$
<ul>
<li><b>Like charges</b> ($q_1q_2>0$): $U$ is positive. Work had to be done against repulsion. If released, they fly apart and $U$ turns into K.E.</li>
<li><b>Unlike charges</b> ($q_1q_2<0$): $U$ is negative. They attract; energy must be supplied to separate them.</li>
<li>$U\propto1/r$: halve the separation and $|U|$ doubles.</li>
</ul>

<div data-sim="pe2"></div>

<h2>Potential vs potential energy</h2>
<div class="table-wrap"><table><tr><th>Electric potential $V$</th><th>Electric potential energy $U$</th></tr>
<tr><td>Work per unit positive charge</td><td>Total work stored in a system of charges</td></tr>
<tr><td>Property of a point in a field; exists even with no charge placed there</td><td>Property of a charge placed in a field (a pair of charges)</td></tr>
<tr><td>Unit: volt (J C$^{-1}$)</td><td>Unit: joule (or eV)</td></tr>
<tr><td>$V=kq/r$</td><td>$U=qV=kq_1q_2/r$</td></tr></table></div>
<p><b>Example:</b> the potential 1 m from a $+1\ \mu$C charge is 9000 V. A $+2\ \mu$C charge placed there has potential energy $U=2\times10^{-6}\times9000=0.018$ J; a $+4\ \mu$C charge at the same point has 0.036 J. Same potential, different potential energies.</p>

<div class="example"><div class="ex-q"><b>Worked example.</b> Two protons are $1.0\times10^{-14}$ m apart in a nucleus. Find their electric potential energy in joules and MeV.</div>
<details><summary>Show solution</summary><div class="ex-a">$$U=\frac{9\times10^9\times(1.6\times10^{-19})^2}{1.0\times10^{-14}}=2.3\times10^{-14}\ \text{J}=\frac{2.3\times10^{-14}}{1.6\times10^{-13}}\ \text{MeV}=0.144\ \text{MeV}$$</div></details></div>`,
      keyEq: [[R`U=qV`, 'charge in a potential'], [R`U=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r}`, 'two point charges']],
      exam: ['CRQ 16.1: difference between potential and potential energy with an example (use the table and the 9000 V example).', 'MCQ: potential energy of a charge q at a point of potential V is qV.'],
      check: [
        { q: 'The electric potential energy of a charge q at a point of potential V is', o: ['V/q', 'qV', 'q/V', 'q²V'], a: 1, why: 'U = qV.' },
        { q: 'If the distance between two like charges is halved, their potential energy', o: ['halves', 'doubles', 'becomes four times', 'stays the same'], a: 1, why: 'U ∝ 1/r.' },
        { q: 'The potential energy of an electron and a proton bound in an atom is', o: ['positive', 'negative', 'zero', 'infinite'], a: 1, why: 'Unlike charges: q₁q₂ < 0.' },
      ],
    },
    {
      id: '16.4', mins: 9,
      hook: R`A capacitor is a bucket for charge. Capacitance tells you how much charge the bucket holds for each volt you apply.`,
      body: R`
<h2>Capacitor</h2>
<p>A <b>capacitor</b> is a device that stores electric charge, and with it electrical energy. Its simplest form is two conductors (plates) separated by an insulator (air, paper, mica, ceramic). When connected to a battery, electrons are pulled off one plate and pushed onto the other, so the plates carry equal and opposite charges $+Q$ and $-Q$, and a potential difference $V$ appears between them. The insulator stops charge crossing the gap.</p>

<h2>Capacitance</h2>
<p>Experiment shows $Q\propto V$. The constant of proportionality is the <b>capacitance</b>:</p>
$$Q=CV\qquad\Rightarrow\qquad C=\frac{Q}{V}$$
<p>Capacitance is the charge stored per volt of potential difference. Its SI unit is the <b>farad</b>: $1\ \text{F}=1\ \text{C V}^{-1}$. A farad is huge; practical capacitors are measured in microfarads ($\mu$F, $10^{-6}$ F), nanofarads (nF, $10^{-9}$ F) and picofarads (pF, $10^{-12}$ F).</p>

<h2>Capacitance of an isolated sphere</h2>
<p>A single metal sphere of radius $R$ holding charge $Q$ is at potential $V=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{R}$ (the charge acts as if at its centre). So</p>
$$C=\frac{Q}{V}=4\pi\varepsilon_0R$$
<p>Capacitance depends only on geometry (here, size), not on how much charge is stored.</p>

<div data-sim="sphereC"></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> Find the capacitance of the Earth, treated as a sphere of radius $6.4\times10^6$ m.</div>
<details><summary>Show solution</summary><div class="ex-a">$$C=4\pi\varepsilon_0R=\frac{6.4\times10^6}{9\times10^9}=7.1\times10^{-4}\ \text{F}=711\ \mu\text{F}$$<p>The whole planet has a capacitance smaller than a large capacitor on a circuit board. One farad is indeed enormous.</p></div></details></div>`,
      keyEq: [[R`Q=CV`, 'definition of capacitance'], [R`C=4\pi\varepsilon_0R`, 'isolated sphere']],
      exam: ['SAQ 16.3: define capacitance and give its unit (farad = coulomb per volt).', 'MCQ: Q = CV, e.g. 50 µF at 12 V holds 6 × 10⁻⁴ C.'],
      check: [
        { q: 'A 50 µF capacitor connected to 12 V stores a charge of', o: ['60 µC', '4.2 µC', '6 × 10⁻⁴ C', '4 × 10⁴ C'], a: 2, why: 'Q = CV = 50 × 10⁻⁶ × 12 = 6 × 10⁻⁴ C.' },
        { q: 'One farad equals', o: ['1 V C⁻¹', '1 C V⁻¹', '1 J C⁻¹', '1 C J⁻¹'], a: 1, why: 'C = Q/V.' },
        { q: 'The capacitance of an isolated sphere depends on its', o: ['charge', 'potential', 'radius', 'material only'], a: 2, why: 'C = 4πε₀R.' },
      ],
    },
    {
      id: '16.5', mins: 14,
      hook: R`Two flat plates and a gap: the parallel-plate capacitor. Its formula has only three ingredients, and each one makes physical sense.`,
      body: R`
<h2>Derivation: capacitance of a parallel-plate capacitor</h2>
<div class="deriv">
<div class="step"><b>Set-up.</b> Two parallel plates, each of area $A$, separated by a small distance $d$ in vacuum (or air), carry charges $+Q$ and $-Q$.</div>
<div class="step"><b>Field between the plates.</b> The surface charge density is $\sigma=Q/A$. Between two oppositely charged plates the field is uniform with
$$E=\frac{\sigma}{\varepsilon_0}=\frac{Q}{\varepsilon_0A}$$</div>
<div class="step"><b>Potential difference.</b> In a uniform field $V=Ed=\dfrac{Qd}{\varepsilon_0A}$.</div>
<div class="step"><b>Capacitance.</b>
$$C_{vac}=\frac{Q}{V}=\frac{\varepsilon_0A}{d}$$</div>
</div>
<ul><li>Larger plates → more room for charge → larger $C$.</li><li>Smaller gap → the opposite charges attract each other more strongly and hold more charge per volt → larger $C$. Increasing the separation decreases $C$.</li></ul>

<h2>Dielectrics</h2>
<p>A <b>dielectric</b> is an insulator placed between the plates. With a dielectric filling the gap,</p>
$$C_{med}=\frac{\varepsilon_r\varepsilon_0A}{d}=\varepsilon_rC_{vac}$$
<p>where $\varepsilon_r$ is the <b>dielectric constant</b> (relative permittivity) of the material: the ratio of capacitance with the dielectric to capacitance in vacuum, $\varepsilon_r=C_{med}/C_{vac}$. It has no unit. Air ≈ 1.0006, paper ≈ 3.5, glass ≈ 5 to 10, water ≈ 80.</p>

<h3>Why does a dielectric increase capacitance?</h3>
<p>The field between the plates <b>polarises</b> the dielectric: in each molecule the electron cloud shifts slightly towards the positive plate. The dielectric's surface next to the positive plate gets a layer of negative charge and the surface next to the negative plate a layer of positive charge. These induced charges set up a field opposite to the plates' field, so the net field, and hence the potential difference $V=Ed$, is reduced. Since $C=Q/V$, the same charge at a lower voltage means a larger capacitance. (If the battery stays connected, $V$ is held fixed, so instead more charge flows onto the plates.)</p>
<p>Other roles of a dielectric: it keeps the plates apart mechanically, and it can withstand a higher field than air before breaking down, so the capacitor can be used at higher voltage.</p>

<div data-sim="ppcap"></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 16.4).</b> A parallel-plate capacitor has capacitance 6 µF when filled with a dielectric. Plate area 1.2 m², separation $9\times10^{-6}$ m. Find the dielectric constant.</div>
<details><summary>Show solution</summary><div class="ex-a">$$\varepsilon_r=\frac{Cd}{\varepsilon_0A}=\frac{6\times10^{-6}\times9\times10^{-6}}{8.85\times10^{-12}\times1.2}=5.1$$</div></details></div>`,
      keyEq: [[R`C=\frac{\varepsilon_0A}{d}`, 'vacuum'], [R`C=\frac{\varepsilon_r\varepsilon_0A}{d}`, 'with dielectric'], [R`\varepsilon_r=\frac{C_{med}}{C_{vac}}`, 'dielectric constant']],
      exam: ['CQ 16.2: what is a capacitor, derive C = ε₀A/d, role of a dielectric. A favourite 5-mark question.', 'SAQ 16.4 (define dielectric constant), SAQ 16.5 (larger separation → smaller C), CRQ 16.7 (why a dielectric increases C: polarisation).', 'MCQ: inserting a dielectric into a charged, isolated capacitor decreases its p.d.'],
      check: [
        { q: 'If the separation between the plates of a capacitor is doubled, its capacitance', o: ['doubles', 'halves', 'is unchanged', 'becomes four times'], a: 1, why: 'C = ε₀A/d.' },
        { q: 'A dielectric is inserted between the plates of a charged, isolated capacitor. The p.d. across the plates', o: ['increases', 'decreases', 'stays the same', 'becomes zero'], a: 1, why: 'Q is fixed and C rises, so V = Q/C falls.' },
        { q: 'A dielectric increases capacitance because it', o: ['conducts charge across the gap', 'becomes polarised and reduces the field between the plates', 'increases the plate area', 'adds extra charge from the battery'], a: 1, why: 'Induced surface charges oppose the field, lowering V for the same Q.' },
      ],
    },
    { id: '16.6', body: R`<p>Capacitors in parallel add directly ($C=C_1+C_2+\dots$) because they share the same voltage and their charges add. In series the reciprocals add ($1/C=1/C_1+1/C_2+\dots$) because they carry the same charge and their voltages add. Useful to know for circuits, but the board has removed this topic from the exam.</p>` },
    {
      id: '16.7', mins: 11,
      hook: R`Charging a capacitor is like filling a water tank from below: the fuller it gets, the harder you have to push. That is why the stored energy has a factor of one half.`,
      body: R`
<h2>Work done in charging</h2>
<p>Start with an uncharged capacitor. To move the first bit of charge from one plate to the other costs almost no work, because there is no voltage yet. As charge builds up, the voltage $V=Q/C$ rises, and each further bit of charge must be pushed against a larger voltage.</p>

<h2>Energy from the V–Q graph</h2>
<div class="deriv">
<div class="step"><b>The graph.</b> Plot potential difference $V$ against charge $Q$. Since $V=Q/C$, it is a straight line through the origin.</div>
<div class="step"><b>One small step.</b> Moving a small charge $\Delta Q$ at voltage $V$ needs work $\Delta W=V\Delta Q$, the area of a thin strip under the line.</div>
<div class="step"><b>Total work.</b> Adding all the strips from $0$ to $Q$ gives the area of the triangle under the line:
$$W=\tfrac12\times\text{base}\times\text{height}=\tfrac12QV$$</div>
<div class="step"><b>Energy stored.</b> This work is stored as electrical potential energy. Using $Q=CV$:
$$\boxed{U=\tfrac12QV=\tfrac12CV^2=\frac{Q^2}{2C}}$$</div>
</div>
<p>Another way to see the $\tfrac12$: the voltage rises steadily from $0$ to $V$, so on average the charge $Q$ was moved through $V/2$.</p>

<div data-sim="capenergy"></div>

<h2>Where is the energy stored?</h2>
<p>Not on the plates. The energy is stored in the <b>electric field</b> between the plates (in the dielectric, if there is one). For a parallel-plate capacitor, $U=\tfrac12CV^2=\tfrac12\dfrac{\varepsilon_r\varepsilon_0A}{d}(Ed)^2=\tfrac12\varepsilon_r\varepsilon_0E^2(Ad)$. Since $Ad$ is the volume between the plates, the <b>energy density</b> (energy per unit volume) is</p>
$$u=\tfrac12\varepsilon_r\varepsilon_0E^2$$
<p>Wherever there is an electric field, there is stored energy.</p>

<div class="example"><div class="ex-q"><b>Worked example (book NP 16.5).</b> A 15 µF capacitor is charged to 300 V. Find the energy stored.</div>
<details><summary>Show solution</summary><div class="ex-a">$$U=\tfrac12CV^2=\tfrac12(15\times10^{-6})(300)^2=0.675\ \text{J}$$</div></details></div>`,
      keyEq: [[R`U=\tfrac12QV=\tfrac12CV^2=\frac{Q^2}{2C}`, 'energy stored'], [R`u=\tfrac12\varepsilon_r\varepsilon_0E^2`, 'energy density']],
      exam: ['CQ 16.4: determine the energy stored from the area under the potential–charge graph. Draw the graph and shade the triangle.', 'MCQ: the energy resides in the electric field between the plates. CRQ 16.6 asks the same.'],
      check: [
        { q: 'In a charged capacitor, the energy resides in', o: ['the positive plate', 'the negative plate', 'both plates', 'the electric field between the plates'], a: 3, why: 'u = ½ε₀E² wherever the field exists.' },
        { q: 'If the voltage across a capacitor is doubled, the stored energy becomes', o: ['double', 'half', 'four times', 'unchanged'], a: 2, why: 'U = ½CV².' },
        { q: 'The factor ½ in U = ½QV arises because', o: ['half the charge leaks away', 'the voltage rises from 0 to V during charging', 'only one plate stores energy', 'of the dielectric'], a: 1, why: 'Average voltage during charging is V/2.' },
      ],
    },
    {
      id: '16.8', mins: 12,
      hook: R`A capacitor in a circuit with a resistor does not fill or empty instantly. It does so gradually, and that delay is what makes capacitors useful for timing.`,
      body: R`
<h2>Charging</h2>
<p>Connect an uncharged capacitor $C$, a resistor $R$ and a battery of emf $\mathcal{E}$ in series, and close the switch.</p>
<ul>
<li>At the start the capacitor has no charge, so no voltage opposes the battery. The current is largest: $I_0=\mathcal{E}/R$.</li>
<li>As charge builds up, the capacitor's voltage $V_C=Q/C$ rises and opposes the battery. The voltage across the resistor, $\mathcal{E}-V_C$, falls, so the current falls.</li>
<li>Charging slows down and eventually stops when $V_C=\mathcal{E}$; then $Q=C\mathcal{E}$ and $I=0$.</li>
</ul>
<p>The charge–time graph rises quickly at first and then levels off towards $Q_0=C\mathcal{E}$. The current–time graph starts at $\mathcal{E}/R$ and falls towards zero.</p>
<p>No charge actually crosses the insulating gap. Electrons flow from the positive plate round the circuit to the negative plate, so there is a real current in the wires while the charges on the plates change.</p>

<h2>Discharging</h2>
<p>Remove the battery and connect the charged capacitor across the resistor. The capacitor now drives the current itself, in the <em>opposite</em> direction.</p>
<ul>
<li>At first $V_C$ is largest, so the current is largest: $I_0=V_0/R$.</li>
<li>As charge drains away, $V_C$ falls, the current falls, and discharging slows down.</li>
<li>Charge, voltage and current all fall towards zero.</li>
</ul>

<div data-sim="rc"></div>

<h2>What controls the speed?</h2>
<p>A bigger resistance limits the current, so it takes longer to move the charge. A bigger capacitance holds more charge, so it also takes longer. The rate of charging and discharging depends on the product $RC$.</p>

<div class="callout bonus"><span class="ct">Going further (removed topic 16.9, not examined)</span><p>The exact shapes are exponential: during discharge $Q=Q_0e^{-t/RC}$. The product $RC$ (in seconds) is called the time constant: in one $RC$ the charge falls to 37% of its starting value. You do not need this for the exam, but it explains why the curves in the simulation have the shapes they do.</p></div>

<h3>Uses of charging and discharging</h3>
<p>Timing circuits (the delay before a light switches off or a wiper sweeps), flashing indicator lights, and the camera flash in the next topic.</p>`,
      exam: ['Be able to sketch the charge–time and current–time graphs for charging and for discharging, and explain their shapes in words.', 'MCQ: the rate of charging/discharging depends on the product of resistance and capacitance.'],
      check: [
        { q: 'At the instant a capacitor starts charging through a resistor, the current is', o: ['zero', 'maximum', 'half its final value', 'negative'], a: 1, why: 'The uncharged capacitor offers no opposing voltage, so I = E/R.' },
        { q: 'The rate at which a capacitor charges through a resistor depends on the product of resistance and', o: ['charge', 'potential difference', 'current', 'capacitance'], a: 3, why: 'Larger R or C slows the process.' },
        { q: 'When a capacitor discharges through a resistor, the current compared with charging is', o: ['in the same direction', 'in the opposite direction', 'zero throughout', 'alternating'], a: 1, why: 'The capacitor now pushes charge back the other way.' },
      ],
    },
    { id: '16.9', body: R`<p>During discharge through a resistor, $Q=Q_0e^{-t/RC}$, and the same law holds for $V$ and $I$. The time constant $\tau=RC$ is the time for the charge to fall to $1/e$ (about 37%) of its initial value. A summary is given in topic 16.8, but the board has removed this topic from the exam.</p>` },
    {
      id: '16.10', mins: 8,
      hook: R`Capacitors hide inside almost every appliance in your home. Their talents: storing energy and releasing it quickly, smoothing voltages, and helping motors start.`,
      body: R`
<h2>Where capacitors are used</h2>
<ul>
<li><b>Camera flash:</b> a battery charges a capacitor over a few seconds; the capacitor then discharges through the flash tube in about a millisecond, delivering a power far greater than the battery alone could.</li>
<li><b>Ceiling fans and washing-machine motors:</b> single-phase AC motors need a "start" or "run" capacitor to create a phase difference between two windings, which gives the motor a rotating magnetic field so it can start and run smoothly. A fan with a weak capacitor hums and turns slowly.</li>
<li><b>Refrigerators and air conditioners:</b> compressor motors use start capacitors in the same way to get the heavy compressor turning.</li>
<li><b>Power supplies and chargers:</b> capacitors store charge and smooth out ripples in the DC voltage delivered to electronic circuits.</li>
<li><b>Tuning circuits:</b> radios and TVs use a capacitor with an inductor to select a frequency (Chapter 17).</li>
<li><b>Computer memory and keyboards:</b> each bit in DRAM is stored as charge on a tiny capacitor; many keyboards and phone touchscreens sense your finger by a change in capacitance.</li>
<li><b>Defibrillators:</b> a large capacitor stores a few hundred joules and delivers it to a patient's heart in a few milliseconds.</li>
</ul>

<div data-sim="flash"></div>`,
      exam: ['CQ 16.6: describe uses of capacitors in household appliances. Name at least four with one line of physics each.'],
      check: [
        { q: 'In a camera flash, the capacitor is useful because it', o: ['produces light itself', 'stores energy slowly and releases it very quickly', 'increases the battery voltage permanently', 'reduces the energy used'], a: 1, why: 'High power = energy released in a very short time.' },
        { q: 'Ceiling fans use a capacitor mainly to', o: ['store charge for the lights', 'help the motor start and run by creating a phase difference', 'reduce the fan\'s speed', 'convert AC to DC'], a: 1, why: 'The capacitor shifts the current in one winding to create a rotating field.' },
      ],
    },
  ]);

  PS.addFormulas(16, [
    { name: 'Potential difference', tex: R`\Delta V=\dfrac{W}{q}`, topic: '16.1' },
    { name: 'Uniform field', tex: R`E=\dfrac{\Delta V}{d}`, topic: '16.1' },
    { name: 'Electron-volt', tex: R`1\ \text{eV}=1.6\times10^{-19}\ \text{J}`, topic: '16.1' },
    { name: 'Potential of a point charge', tex: R`V=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r}`, topic: '16.2' },
    { name: 'Field and potential gradient', tex: R`E=-\dfrac{\Delta V}{\Delta r}`, topic: '16.2' },
    { name: 'P.E. of two charges', tex: R`U=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r}`, topic: '16.3' },
    { name: 'Capacitance', tex: R`C=\dfrac{Q}{V}`, topic: '16.4' },
    { name: 'Isolated sphere', tex: R`C=4\pi\varepsilon_0R`, topic: '16.4' },
    { name: 'Parallel plates', tex: R`C=\dfrac{\varepsilon_r\varepsilon_0A}{d}`, topic: '16.5' },
    { name: 'Energy stored', tex: R`U=\tfrac12QV=\tfrac12CV^2=\dfrac{Q^2}{2C}`, topic: '16.7' },
    { name: 'Energy density', tex: R`u=\tfrac12\varepsilon_r\varepsilon_0E^2`, topic: '16.7' },
  ]);
})();
