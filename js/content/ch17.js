/* Chapter 17 — Alternating Current */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw;
  PS.chapter(17).intro = R`<p>The electricity in your house reverses direction 100 times every second. This chapter explains why that is useful, how resistors, inductors and capacitors each react to it, and how combining them lets a radio pick one station out of hundreds. Chapter 17 alone supplies a whole long question (Q.7) in the paper, so it deserves your best effort.</p>`;

  const TAU = 2 * Math.PI;

  /* 17.1 AC waveform, rms and mean power */
  PS.sim('acwave', {
    title: 'Peak, peak-to-peak and rms of an AC voltage',
    info: 'The cyan curve is the voltage. Amber is the power it delivers to a resistor, which is always positive. The dashed line shows the mean power, exactly half the peak power.',
    h: 330,
    controls: [{ k: 'V0', label: 'Peak voltage V₀', min: 50, max: 340, step: 5, val: 311, unit: 'V' }, { k: 'f', label: 'Frequency f', min: 1, max: 5, step: 0.5, val: 2, unit: 'Hz (slowed)' }, { k: 'Rl', label: 'Load resistance', min: 50, max: 500, step: 10, val: 100, unit: 'Ω' }],
    tick() {},
    draw(g, s, W, H) {
      const span = 2 / s.f * 1.5, t1 = s.t, t0 = t1 - span;
      const top = { x: 54, y: 20, w: W - 80, h: (H - 60) * 0.55 }, bot = { x: 54, y: 20 + (H - 60) * 0.55 + 26, w: W - 80, h: (H - 60) * 0.45 - 6 };
      const m = D.axes(g, top, [t0, t1], [-350, 350], { yl: 'V (volt)' });
      D.line(g, top.x, m.Y(s.V0), top.x + top.w, m.Y(s.V0), C.violetA(0.6), 1, [4, 4]); D.text(g, 'V₀', top.x + top.w + 4, m.Y(s.V0), C.violet, 11);
      D.line(g, top.x, m.Y(-s.V0), top.x + top.w, m.Y(-s.V0), C.violetA(0.6), 1, [4, 4]);
      D.line(g, top.x, m.Y(s.V0 / Math.SQRT2), top.x + top.w, m.Y(s.V0 / Math.SQRT2), C.leaf, 1.2, [2, 3]); D.text(g, 'Vrms', top.x + top.w + 4, m.Y(s.V0 / Math.SQRT2), C.leaf, 11);
      D.plot(g, m, (t) => s.V0 * Math.sin(TAU * s.f * t), [t0, t1], C.wave, 2.4);
      D.arrow(g, top.x + 10, m.Y(-s.V0), top.x + 10, m.Y(s.V0), C.violet, 1.2, 6); D.arrow(g, top.x + 10, m.Y(s.V0), top.x + 10, m.Y(-s.V0), C.violet, 1.2, 6); D.text(g, 'V₍p-p₎', top.x + 14, m.Y(0) + 12, C.violet, 11);
      const Pmax = (340 * 340) / 50;
      const m2 = D.axes(g, bot, [t0, t1], [0, (s.V0 * s.V0) / s.Rl * 1.1], { yl: 'P (W)' });
      D.plot(g, m2, (t) => (s.V0 * Math.sin(TAU * s.f * t)) ** 2 / s.Rl, [t0, t1], C.signal, 2.2);
      D.line(g, bot.x, m2.Y((s.V0 * s.V0) / (2 * s.Rl)), bot.x + bot.w, m2.Y((s.V0 * s.V0) / (2 * s.Rl)), C.signal, 1.2, [5, 4]);
    },
    eq(s) {
      const Vr = s.V0 / Math.SQRT2;
      return [R`$V=V_0\sin\omega t$, $V_0=${s.V0}$ V, peak-to-peak $=2V_0=${2 * s.V0}$ V`, { t: R`$V_{rms}=\dfrac{V_0}{\sqrt2}=${PS.num(Vr, 4)}$ V`, c: 'hi' }, R`$P_{max}=\dfrac{V_0^2}{R}=${PS.num((s.V0 * s.V0) / s.Rl, 4)}$ W, $\;\bar P=\tfrac12P_{max}=\dfrac{V_{rms}^2}{R}=${PS.num((s.V0 * s.V0) / (2 * s.Rl), 4)}$ W`];
    },
  });

  /* 17.3 phasors */
  PS.sim('phasor', {
    title: 'Phasors: a rotating arrow that draws a sine wave',
    info: 'A phasor is an arrow of length equal to the peak value, rotating anticlockwise at ω. Its vertical projection is the instantaneous value. Add a second phasor and set the phase angle between them.',
    h: 320,
    controls: [{ k: 'phi', label: 'Phase of current relative to voltage', min: -90, max: 90, step: 5, val: -90, unit: '°' }, { k: 'w', label: 'Rotation speed', min: 0.3, max: 2, step: 0.1, val: 0.8 }],
    tick() {},
    draw(g, s, W, H) {
      const r = Math.min(H * 0.36, W * 0.17), cx = W * 0.2, cy = H / 2, th = s.t * s.w, ph = (s.phi * Math.PI) / 180;
      D.circle(g, cx, cy, r, null, C.line2, 1); D.line(g, cx - r - 10, cy, cx + r + 10, cy, C.mut, 1); D.line(g, cx, cy - r - 10, cx, cy + r + 10, C.mut, 1);
      const vx = cx + r * Math.cos(th), vy = cy - r * Math.sin(th), ix = cx + 0.7 * r * Math.cos(th + ph), iy = cy - 0.7 * r * Math.sin(th + ph);
      D.arrow(g, cx, cy, vx, vy, C.wave, 2.6); D.arrow(g, cx, cy, ix, iy, C.signal, 2.6);
      D.text(g, 'V', vx + 6, vy - 6, C.wave, 13); D.text(g, 'I', ix + 6, iy - 6, C.signal, 13);
      const gx = W * 0.42, m = D.axes(g, { x: gx, y: 30, w: W - gx - 20, h: H - 60 }, [0, 4 * Math.PI], [-1.15, 1.15], { xl: 'ωt' });
      D.plot(g, m, (x) => Math.sin(x), [0, 4 * Math.PI], C.waveA(0.5), 1.6);
      D.plot(g, m, (x) => 0.7 * Math.sin(x + ph), [0, 4 * Math.PI], C.signalA(0.5), 1.6);
      const tt = th % (4 * Math.PI);
      D.line(g, vx, vy, m.X(tt), m.Y(Math.sin(tt)), C.waveA(0.35), 1, [3, 3]); D.circle(g, m.X(tt), m.Y(Math.sin(tt)), 5, C.wave); D.circle(g, m.X(tt), m.Y(0.7 * Math.sin(tt + ph)), 5, C.signal);
    },
    eq(s) {
      const d = s.phi;
      return [R`$V=V_0\sin\omega t,\quad I=I_0\sin(\omega t${d >= 0 ? '+' : '-'}${Math.abs(d)}^\circ)$`, { t: d === 0 ? 'In phase: like a pure resistor' : d === -90 ? 'Current lags voltage by 90°: like a pure inductor' : d === 90 ? 'Current leads voltage by 90°: like a pure capacitor' : d < 0 ? `Current lags by ${-d}°` : `Current leads by ${d}°`, c: 'hi' }];
    },
  });

  /* 17.5/17.6/17.8 single element in an AC circuit */
  function elementSim(id, el) {
    PS.sim(id, {
      title: el === 'R' ? 'AC through a resistor' : el === 'L' ? 'AC through an inductor' : 'AC through a capacitor',
      info: el === 'R' ? 'Voltage (cyan) and current (amber) rise and fall together. Changing the frequency changes nothing about the current.' : el === 'L' ? 'The coil resists changes of current. The faster the AC (higher f), the more it opposes, so the current gets smaller. Current peaks a quarter-cycle after voltage.' : 'The capacitor charges and discharges every half cycle. The faster the AC, the more charge flows per second, so current grows with frequency. Current peaks a quarter-cycle before voltage.',
      h: 330,
      controls: [
        { k: 'f', label: 'Frequency f', min: 10, max: 1000, step: 10, val: 50, unit: 'Hz' },
        el === 'R' ? { k: 'x', label: 'Resistance R', min: 10, max: 200, step: 5, val: 50, unit: 'Ω' } : el === 'L' ? { k: 'x', label: 'Inductance L', min: 10, max: 500, step: 10, val: 100, unit: 'mH' } : { k: 'x', label: 'Capacitance C', min: 5, max: 200, step: 5, val: 50, unit: 'µF' },
      ],
      tick() {},
      draw(g, s, W, H) {
        const w = TAU * s.f, X = el === 'R' ? s.x : el === 'L' ? w * s.x * 1e-3 : 1 / (w * s.x * 1e-6), I0 = 220 * Math.SQRT2 / X, ph = el === 'R' ? 0 : el === 'L' ? -Math.PI / 2 : Math.PI / 2;
        s.X = X; s.I0 = I0;
        const vis = 1.2, tt = s.t * vis * 2 * Math.PI;
        const m = D.axes(g, { x: 40, y: 20, w: W * 0.55, h: H - 60 }, [0, 4 * Math.PI], [-1.15, 1.15], { xl: 'ωt (slowed)' });
        D.plot(g, m, (x) => Math.sin(x - tt), [0, 4 * Math.PI], C.wave, 2.2);
        const Ivis = Math.min(1, I0 / (el === 'R' ? 31 : 20));
        D.plot(g, m, (x) => Ivis * Math.sin(x - tt + ph), [0, 4 * Math.PI], C.signal, 2.2);
        D.text(g, 'V', 44, m.Y(1) + 2, C.wave, 12); D.text(g, 'I', 56, m.Y(1) + 2, C.signal, 12);
        // reactance vs frequency
        const gx = W * 0.64, gw = W - gx - 16;
        const fx = (f) => (el === 'R' ? s.x : el === 'L' ? TAU * f * s.x * 1e-3 : 1 / (TAU * f * s.x * 1e-6));
        const ymax = el === 'C' ? Math.min(fx(10), 400) : Math.max(fx(1000), 60) * 1.05;
        const m2 = D.axes(g, { x: gx, y: 30, w: gw, h: H - 74 }, [0, 1000], [0, ymax], { xl: 'f (Hz)', title: el === 'R' ? 'R (Ω)' : el === 'L' ? '$X_L$ (Ω)' : '$X_C$ (Ω)' });
        D.plot(g, m2, (f) => Math.min(fx(f), ymax), [5, 1000], C.violet, 2.2);
        D.circle(g, m2.X(s.f), m2.Y(Math.min(X, ymax)), 5, C.signal);
      },
      eq(s) {
        const w = TAU * s.f, Ir = 220 / s.X;
        if (el === 'R') return [R`$I=\dfrac{V}{R}$, in phase with $V$`, { t: R`$I_{rms}=\dfrac{220}{${s.x}}=${PS.num(Ir, 3)}$ A, independent of $f$`, c: 'hi' }, R`Power $\bar P=I_{rms}V_{rms}=${PS.num(Ir * 220, 4)}$ W`];
        if (el === 'L') return [R`$X_L=\omega L=2\pi fL=2\pi(${s.f})(${s.x}\times10^{-3})=${PS.num(s.X, 4)}\ \Omega$`, { t: R`$I_{rms}=\dfrac{V_{rms}}{X_L}=${PS.num(Ir, 3)}$ A (220 V supply). Current lags voltage by $90^\circ$`, c: 'hi' }, R`Average power $=0$: energy stored in the field each quarter cycle is returned`];
        return [R`$X_C=\dfrac{1}{\omega C}=\dfrac{1}{2\pi(${s.f})(${s.x}\times10^{-6})}=${PS.num(s.X, 4)}\ \Omega$`, { t: R`$I_{rms}=\dfrac{V_{rms}}{X_C}=${PS.num(Ir, 3)}$ A (220 V supply). Current leads voltage by $90^\circ$`, c: 'hi' }, R`Average power $=0$: the capacitor stores and returns energy each cycle`];
      },
    });
  }
  elementSim('acR', 'R'); elementSim('acL', 'L'); elementSim('acC', 'C');

  /* 17.7 choke vs resistor */
  PS.sim('choke', {
    title: 'Dimming a lamp: resistor or choke?',
    info: 'A 110 V lamp must run from the 220 V mains. You can drop the extra voltage with a series resistor or with a choke coil. Both give the lamp the same current, but compare the heat wasted.',
    h: 300,
    controls: [{ k: 'use', label: 'Series device', type: 'select', options: [['R', 'Resistor'], ['L', 'Choke (inductor)']], val: 'L' }, { k: 'r', label: 'Resistance of the choke wire', min: 0, max: 10, step: 0.5, val: 2, unit: 'Ω' }],
    draw(g, s, W, H) {
      const Rl = 110 / 1, I = 1; // lamp 110 V, 1 A -> 110 Ω
      // resistor needed: 110 Ω ; choke reactance: Z^2 = (Rl+r)^2 + XL^2 = 220^2
      const XL = Math.sqrt(Math.max(0, 220 * 220 - (Rl + s.r) ** 2));
      s.XL = XL; s.waste = s.use === 'R' ? I * I * 110 : I * I * s.r;
      const cx = W * 0.3;
      D.rect(g, 20, H / 2 - 40, 30, 80, null, C.fg2, 2, 4); D.text(g, '220 V', 35, H / 2 + 56, C.fg2, 11, 'center'); D.text(g, '~', 35, H / 2, C.fg2, 18, 'center');
      D.line(g, 50, H / 2 - 30, W * 0.55, H / 2 - 30, C.fg2, 1.5); D.line(g, 50, H / 2 + 30, W * 0.55, H / 2 + 30, C.fg2, 1.5);
      if (s.use === 'R') { D.rect(g, cx - 40, H / 2 - 40, 80, 20, `rgba(238,125,142,${0.3 + Math.min(0.6, s.waste / 200)})`, C.rose, 2, 3); D.text(g, 'hot!', cx, H / 2 - 52, C.rose, 12, 'center'); }
      else { g.beginPath(); for (let i = 0; i < 6; i++) g.arc(cx - 35 + i * 14, H / 2 - 30, 7, Math.PI, 0); g.strokeStyle = C.wave; g.lineWidth = 2.5; g.stroke(); D.text(g, 'choke', cx, H / 2 - 52, C.wave, 12, 'center'); }
      const lx = W * 0.55; D.circle(g, lx, H / 2, 26, `rgba(255,220,120,${0.35 + 0.5})`, C.signal, 2); D.line(g, lx, H / 2 - 30, lx, H / 2 - 26, C.fg2, 1.5); D.line(g, lx, H / 2 + 26, lx, H / 2 + 30, C.fg2, 1.5);
      D.text(g, 'lamp 110 V, 1 A', lx, H / 2 + 46, C.signal, 11, 'center');
      // bars
      const bx = W * 0.72, bw = W * 0.1, bh = H - 80;
      [['lamp', 110, C.signal], ['wasted', s.waste, C.rose]].forEach(([n, v, col], i) => { const x = bx + i * (bw + 16); D.rect(g, x, 30, bw, bh, null, C.line2, 1, 4); D.rect(g, x, 30 + bh - (v / 120) * bh, bw, (v / 120) * bh, col, null, 0, 4); D.text(g, n, x + bw / 2, H - 34, col, 11, 'center'); D.text(g, `${PS.num(v, 3)} W`, x + bw / 2, H - 18, C.fg2, 11, 'center'); });
    },
    eq(s) { return s.use === 'R' ? [R`Series resistor of 110 Ω drops 110 V and wastes $I^2R=1^2\times110=110$ W as heat`, { t: 'Half the energy bought from the mains is thrown away', c: 'bad' }] : [R`Choke with $X_L=${PS.num(s.XL, 4)}\ \Omega$ gives $Z=\sqrt{(110+r)^2+X_L^2}=220\ \Omega$`, { t: R`Only the wire's resistance wastes power: $I^2r=${PS.num(s.waste, 3)}$ W. The ideal inductor itself uses no average power.`, c: 'ok' }]; },
  });

  /* 17.9 impedance triangle */
  PS.sim('ztri', {
    title: 'Impedance: adding resistance and reactance as vectors',
    info: 'Resistance and reactance cannot simply be added because their voltages are 90° out of phase. They combine like perpendicular vectors. The inductive and capacitive reactances point in opposite directions and partly cancel.',
    h: 320,
    controls: [{ k: 'Rr', label: 'Resistance R', min: 5, max: 200, step: 5, val: 60, unit: 'Ω' }, { k: 'XL', label: 'Inductive reactance $X_L$', min: 0, max: 200, step: 5, val: 120, unit: 'Ω' }, { k: 'XC', label: 'Capacitive reactance $X_C$', min: 0, max: 200, step: 5, val: 40, unit: 'Ω' }],
    draw(g, s, W, H) {
      // scale to the current values so the triangle always fills the panel (all sides share one scale)
      const sc = Math.min((W * 0.5) / Math.max(s.Rr, 40), (H / 2 - 34) / Math.max(s.XL, s.XC, Math.abs(s.XL - s.XC), 40)), ox = 40, oy = H / 2;
      D.line(g, ox - 10, oy, W * 0.62, oy, C.mut, 1);
      D.arrow(g, ox, oy, ox + s.Rr * sc, oy, C.leaf, 3); D.text(g, 'R', ox + (s.Rr * sc) / 2, oy + 14, C.leaf, 12, 'center');
      D.arrow(g, ox + s.Rr * sc, oy, ox + s.Rr * sc, oy - s.XL * sc, C.wave, 2.4); D.text(g, 'X_L', ox + s.Rr * sc + 8, oy - (s.XL * sc) / 2, C.wave, 12);
      D.arrow(g, ox + s.Rr * sc + 14, oy - s.XL * sc, ox + s.Rr * sc + 14, oy - (s.XL - s.XC) * sc, C.violet, 2.4); D.text(g, '−X_C', ox + s.Rr * sc + 22, oy - (s.XL - s.XC / 2) * sc, C.violet, 12);
      D.arrow(g, ox, oy, ox + s.Rr * sc, oy - (s.XL - s.XC) * sc, C.signal, 3.2); D.text(g, 'Z', ox + (s.Rr * sc) / 2 - 14, oy - ((s.XL - s.XC) * sc) / 2 - 8, C.signal, 14);
      const phi = Math.atan2(s.XL - s.XC, s.Rr);
      g.beginPath(); g.arc(ox, oy, 30, -phi, 0, phi < 0); g.strokeStyle = C.signal; g.lineWidth = 1.4; g.stroke(); D.text(g, 'φ', ox + 36, oy - Math.sign(phi) * 10, C.signal, 13);
    },
    eq(s) {
      const Z = Math.hypot(s.Rr, s.XL - s.XC), phi = (Math.atan2(s.XL - s.XC, s.Rr) * 180) / Math.PI;
      return [R`$Z=\sqrt{R^2+(X_L-X_C)^2}=\sqrt{${s.Rr}^2+(${s.XL}-${s.XC})^2}=${PS.num(Z, 4)}\ \Omega$`, R`$\tan\varphi=\dfrac{X_L-X_C}{R}$, $\varphi=${PS.num(phi, 3)}^\circ$`, { t: phi > 1 ? 'Inductive: current lags voltage' : phi < -1 ? 'Capacitive: current leads voltage' : '$X_L$ = $X_C$: purely resistive (resonance)', c: 'hi' }, R`With 220 V: $I_{rms}=V/Z=${PS.num(220 / Z, 3)}$ A`];
    },
  });

  /* 17.12 RLC series resonance */
  PS.sim('rlcseries', {
    title: 'RLC series circuit: sweep through resonance',
    info: 'Slide the frequency. Current is largest where $X_L$ = $X_C$. Watch the voltages across L and C: near resonance each can be far bigger than the 10 V supply, yet they cancel each other.',
    h: 340,
    controls: [{ k: 'f', label: 'Source frequency f', min: 20, max: 2000, step: 5, val: 300, unit: 'Hz' }, { k: 'L', label: 'Inductance L', min: 10, max: 200, step: 5, val: 50, unit: 'mH' }, { k: 'Cu', label: 'Capacitance C', min: 1, max: 20, step: 0.5, val: 5, unit: 'µF' }, { k: 'Rr', label: 'Resistance R', min: 5, max: 100, step: 1, val: 20, unit: 'Ω' }],
    draw(g, s, W, H) {
      const Lh = s.L * 1e-3, Cf = s.Cu * 1e-6, I = (f) => 10 / Math.hypot(s.Rr, TAU * f * Lh - 1 / (TAU * f * Cf));
      const f0 = 1 / (TAU * Math.sqrt(Lh * Cf)); s.f0 = f0;
      const m = D.axes(g, { x: 50, y: 24, w: W * 0.56, h: H - 64 }, [20, 2000], [0, (10 / s.Rr) * 1.1], { xl: 'f (Hz)', yl: 'I (A)', title: 'current against frequency' });
      D.plot(g, m, I, [20, 2000], C.wave, 2.4, 500);
      D.line(g, m.X(f0), m.Y(0), m.X(f0), m.Y((10 / s.Rr) * 1.1), C.leaf, 1, [4, 4]); D.text(g, 'f₀', m.X(f0) + 4, 34, C.leaf, 12);
      D.circle(g, m.X(s.f), m.Y(I(s.f)), 6, C.signal);
      // voltage bars
      const i0 = I(s.f), VR = i0 * s.Rr, VL = i0 * TAU * s.f * Lh, VC = i0 / (TAU * s.f * Cf);
      const bx = W * 0.68, bw = (W - bx - 20) / 4, bh = H - 90, vmax = Math.max(40, VL, VC);
      const narrow = bw < 64;
      [['$V_R$', VR, C.leaf, 'R'], ['$V_L$', VL, C.wave, 'L'], ['$V_C$', VC, C.violet, 'C'], ['supply', 10, C.signal, 'src']].forEach(([n, v, col, sh], k) => { const x = bx + k * bw; D.rect(g, x + 4, 30 + bh - (v / vmax) * bh, bw - 8, (v / vmax) * bh, col, null, 0, 4); D.text(g, narrow ? sh : n, x + bw / 2, H - 46, col, 11, 'center'); if (!narrow) D.text(g, `${PS.num(v, 3)} V`, x + bw / 2, H - 30, C.fg2, 10, 'center'); });
      s.VL = VL; s.VC = VC; s.VR = VR; s.I = i0;
    },
    eq(s) {
      const near = Math.abs(s.f - s.f0) / s.f0 < 0.03;
      return [R`$f_0=\dfrac{1}{2\pi\sqrt{LC}}=${PS.num(s.f0, 4)}$ Hz`, R`$V_R=${PS.num(s.VR || 0, 3)}$ V, $V_L=${PS.num(s.VL, 3)}$ V, $V_C=${PS.num(s.VC, 3)}$ V (supply 10 V)`, { t: near ? R`Resonance: $X_L=X_C$, $Z=R$, $I=V/R=${PS.num(s.I, 3)}$ A (maximum). $V_L=V_C=${PS.num(s.VL, 3)}$ V but they cancel.` : R`$I=${PS.num(s.I, 3)}$ A. Move $f$ towards $f_0$ to increase it.`, c: near ? 'ok' : '' }];
    },
  });

  /* 17.13 RLC parallel */
  PS.sim('rlcpar', {
    title: 'RLC parallel (tank) circuit: minimum current at resonance',
    info: 'In parallel, the inductor and capacitor currents are opposite in phase. At resonance they cancel in the supply line, so the circuit draws the least current and its impedance is largest.',
    h: 310,
    controls: [{ k: 'f', label: 'Source frequency f', min: 20, max: 2000, step: 5, val: 600, unit: 'Hz' }, { k: 'L', label: 'Inductance L', min: 10, max: 200, step: 5, val: 50, unit: 'mH' }, { k: 'Cu', label: 'Capacitance C', min: 1, max: 20, step: 0.5, val: 5, unit: 'µF' }],
    draw(g, s, W, H) {
      const Rr = 200, Lh = s.L * 1e-3, Cf = s.Cu * 1e-6, V = 10;
      const Itot = (f) => V * Math.hypot(1 / Rr, TAU * f * Cf - 1 / (TAU * f * Lh));
      const f0 = 1 / (TAU * Math.sqrt(Lh * Cf)); s.f0 = f0;
      const m = D.axes(g, { x: 50, y: 24, w: W * 0.56, h: H - 64 }, [20, 2000], [0, Math.min(Itot(20), Itot(2000), 1) * 1.05], { xl: 'f (Hz)', yl: 'I (A)', title: 'supply current against frequency' });
      D.plot(g, m, (f) => Math.min(Itot(f), 1.2), [20, 2000], C.wave, 2.4, 500);
      D.line(g, m.X(f0), m.Y(0), m.X(f0), 24, C.leaf, 1, [4, 4]); D.text(g, 'f₀', m.X(f0) + 4, 34, C.leaf, 12);
      D.circle(g, m.X(s.f), m.Y(Math.min(Itot(s.f), 1.2)), 6, C.signal);
      const IL = V / (TAU * s.f * Lh), IC = V * TAU * s.f * Cf, IR = V / Rr;
      const bx = W * 0.68, bw = (W - bx - 20) / 4, bh = H - 90, imax = Math.max(IL, IC, Itot(s.f), 0.05);
      const narrow = bw < 64;
      [['$I_R$', IR, C.leaf, 'R'], ['$I_L$', IL, C.wave, 'L'], ['$I_C$', IC, C.violet, 'C'], ['supply', Itot(s.f), C.signal, 'src']].forEach(([n, v, col, sh], k) => { const x = bx + k * bw; D.rect(g, x + 4, 30 + bh - (v / imax) * bh, bw - 8, (v / imax) * bh, col, null, 0, 4); D.text(g, narrow ? sh : n, x + bw / 2, H - 46, col, 11, 'center'); if (!narrow) D.text(g, `${PS.num(v * 1000, 3)} mA`, x + bw / 2, H - 30, C.fg2, 10, 'center'); });
      s.IR = IR; s.IL = IL; s.IC = IC;
      s.It = Itot(s.f);
    },
    eq(s) { const near = Math.abs(s.f - s.f0) / s.f0 < 0.03; return [R`$f_0=\dfrac1{2\pi\sqrt{LC}}=${PS.num(s.f0, 4)}$ Hz`, R`$I_R=${PS.num((s.IR || 0) * 1000, 3)}$ mA, $I_L=${PS.num((s.IL || 0) * 1000, 3)}$ mA, $I_C=${PS.num((s.IC || 0) * 1000, 3)}$ mA, supply ${PS.num((s.It || 0) * 1000, 3)} mA`, { t: near ? 'At resonance $I_L$ = $I_C$ and they cancel: supply current is minimum, impedance maximum' : 'Off resonance one branch current dominates and the supply current is larger', c: near ? 'ok' : '' }]; },
  });

  /* 17.16 self induction */
  PS.sim('selfind', {
    title: 'Self-induction: the coil fights every change',
    info: 'Close the switch: the coil\'s back emf slows the current\'s rise. Open it: the collapsing magnetic field induces a large emf that can light a neon lamp or make a spark.',
    h: 320,
    controls: [{ k: 'L', label: 'Inductance L', min: 0.1, max: 5, step: 0.1, val: 2, unit: 'H' }, { k: 'Rr', label: 'Circuit resistance', min: 2, max: 20, step: 1, val: 6, unit: 'Ω' }, { type: 'button', label: 'Close switch', act: (s) => { s.on = true; s.hist = []; s.t0 = s.t; } }, { type: 'button', label: 'Open switch', act: (s) => { if (s.on) { s.on = false; s.spark = 0.6; s.t0 = s.t; s.hist = []; } } }],
    init(s) { s.I = 0; s.on = false; s.hist = []; s.t0 = 0; s.spark = 0; s.emf = 0; },
    tick(s, dt) {
      const E = 12, n = 20, h = dt / n;
      for (let i = 0; i < n; i++) { const R0 = s.on ? s.Rr : s.Rr + 200; const dI = ((s.on ? E : 0) - s.I * R0) / s.L; s.emf = -s.L * dI; s.I += dI * h; }
      s.spark = Math.max(0, s.spark - dt);
      s.hist.push([s.t - s.t0, s.I]); if (s.hist.length > 600) s.hist.shift();
    },
    draw(g, s, W, H) {
      const cx = W * 0.22, cy = H / 2;
      g.beginPath(); for (let i = 0; i < 7; i++) g.arc(cx - 48 + i * 16, cy - 40, 8, Math.PI, 0); g.strokeStyle = C.wave; g.lineWidth = 2.5; g.stroke();
      D.line(g, cx - 70, cy - 40, cx - 56, cy - 40, C.fg2, 1.5); D.line(g, cx + 64, cy - 40, cx + 80, cy - 40, C.fg2, 1.5);
      D.line(g, cx - 70, cy - 40, cx - 70, cy + 40, C.fg2, 1.5); D.line(g, cx + 80, cy - 40, cx + 80, cy + 40, C.fg2, 1.5);
      D.line(g, cx - 70, cy + 40, cx - 6, cy + 40, C.fg2, 1.5); D.line(g, cx + 20, cy + 40, cx + 80, cy + 40, C.fg2, 1.5);
      D.line(g, cx - 6, cy + 40, cx + 18, s.on ? cy + 40 : cy + 22, C.fg, 2.5);
      if (s.spark > 0) { for (let k = 0; k < 6; k++) D.line(g, cx + 12, cy + 34, cx + 12 + (Math.random() - 0.5) * 30, cy + 34 - Math.random() * 24, C.signal, 1.5); }
      D.text(g, s.on ? 'switch closed' : 'switch open', cx + 6, cy + 62, C.mut, 11, 'center');
      const B = Math.min(1, s.I / 2); for (let k = 0; k < 4; k++) D.circle(g, cx + 8, cy - 40, 16 + k * 10, null, C.violetA(0.5 * B), 1);
      const m = D.axes(g, { x: W * 0.46, y: 26, w: W * 0.5, h: H - 66 }, [0, Math.max(3 * s.L / s.Rr, 0.5) * 1.6], [0, (12 / s.Rr) * 1.1], { xl: 'time (s)', yl: 'I (A)', title: 'current' });
      D.line(g, m.X(0), m.Y(12 / s.Rr), m.X(Math.max(3 * s.L / s.Rr, 0.5) * 1.6), m.Y(12 / s.Rr), C.mut, 1, [4, 4]);
      D.plot(g, m, s.hist, null, C.signal, 2.4);
    },
    eq(s) { return [R`Self-induced emf $\varepsilon=-L\dfrac{\Delta I}{\Delta t}$: now $${PS.num(s.emf, 3)}$ V`, R`Current $I=${PS.num(s.I, 3)}$ A, energy in the coil $U=\tfrac12LI^2=${PS.num(0.5 * s.L * s.I * s.I, 3)}$ J`, { t: s.spark > 0 ? 'Switch opened: the field collapses fast, ΔI/Δt is huge, so a large emf sparks across the gap' : 'Bigger L → slower rise (more "electrical inertia")', c: 'hi' }]; },
  });

  /* 17.17 mutual induction */
  PS.sim('mutual', {
    title: 'Mutual induction between two coils',
    info: 'A changing current in the primary coil makes a changing magnetic flux that threads the secondary, inducing an emf there. Steady current induces nothing; only change does.',
    h: 320,
    controls: [{ k: 'mode', label: 'Primary current', type: 'select', options: [['ac', 'Alternating'], ['dc', 'Steady (DC)'], ['ramp', 'Increasing steadily']], val: 'ac' }, { k: 'M', label: 'Mutual inductance M', min: 0.1, max: 2, step: 0.1, val: 0.5, unit: 'H' }],
    init(s) { s.hist = []; },
    tick(s, dt) {
      const Ip = (t) => (s.mode === 'ac' ? 2 * Math.sin(TAU * 0.5 * t) : s.mode === 'dc' ? 2 : (t % 4) * 0.8);
      const dI = (Ip(s.t + 1e-3) - Ip(s.t)) / 1e-3;
      s.hist.push([s.t, Ip(s.t), -s.M * dI]); while (s.hist[0][0] < s.t - 6) s.hist.shift();
      s.dI = dI; s.Ip = Ip(s.t);
    },
    draw(g, s, W, H) {
      const y = 70;
      [[W * 0.1, C.signal, 'primary'], [W * 0.28, C.wave, 'secondary']].forEach(([x, col, n]) => { for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + i * 10, y, 6, 22, 0, 0, Math.PI * 2); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); } D.text(g, n, x + 25, y + 38, col, 11, 'center'); });
      const B = Math.abs(s.Ip || 0) / 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(W * 0.22, y, 90 + k * 10, 30 + k * 8, 0, 0, Math.PI * 2); g.strokeStyle = C.violetA(0.45 * B); g.lineWidth = 1; g.stroke(); }
      const m = D.axes(g, { x: 40, y: 130, w: W - 70, h: H - 160 }, [s.t - 6, s.t], [-7, 7], { xl: 'time' });
      D.plot(g, m, s.hist.map((p) => [p[0], p[1]]), null, C.signal, 2);
      D.plot(g, m, s.hist.map((p) => [p[0], p[2]]), null, C.wave, 2);
      D.text(g, 'primary current Iₚ', 46, 140, C.signal, 11); D.text(g, 'induced emf in secondary', 46, 154, C.wave, 11);
    },
    eq(s) { return [R`$\varepsilon_s=-M\dfrac{\Delta I_p}{\Delta t}=-(${s.M})(${PS.num(s.dI || 0, 3)})=${PS.num(-s.M * (s.dI || 0), 3)}$ V`, { t: s.mode === 'dc' ? 'Steady current → no change of flux → no induced emf' : s.mode === 'ramp' ? 'Steadily rising current → constant induced emf' : 'AC → alternating emf: the basis of the transformer', c: 'hi' }]; },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(17, [
    {
      id: '17.1', mins: 16,
      hook: R`The mains in Pakistan is "220 V, 50 Hz". This topic explains exactly what both numbers mean, and why the voltage actually swings up to 311 V.`,
      body: R`
<h2>Alternating current</h2>
<p>An <b>alternating current (AC)</b> is one whose magnitude changes continuously with time and whose direction reverses periodically. An AC generator produces a sinusoidal voltage:</p>
$$V=V_0\sin\omega t,\qquad I=I_0\sin\omega t$$
<p>$V$ and $I$ are the <b>instantaneous values</b>; $V_0$ and $I_0$ are the <b>peak values</b> (amplitudes); $\omega=2\pi f$ is the angular frequency.</p>

<h2>Characteristics</h2>
<ul>
<li><b>Time period</b> $T$: time for one complete cycle. <b>Frequency</b> $f=1/T$: cycles per second. In Pakistan $f=50$ Hz, so $T=0.02$ s and the current reverses direction 100 times a second.</li>
<li><b>Peak value</b> $V_0$: the maximum value in either direction.</li>
<li><b>Peak-to-peak value</b>: from the positive peak to the negative peak, $V_{p\text{-}p}=2V_0$. (Amplitude is from zero to one peak.)</li>
<li><b>Average value over a full cycle</b>: zero, because the positive and negative halves cancel. That is why we need a better measure.</li>
</ul>

<h2>Root-mean-square (rms) value</h2>
<p>The heating effect of a current does not depend on its direction, because power $P=I^2R$ involves $I^2$, which is always positive. So the useful measure of AC is the <b>rms value</b>: the steady (DC) current that would produce the same heating in a resistor as the AC.</p>
<div class="deriv">
<div class="step"><b>Square it:</b> $I^2=I_0^2\sin^2\omega t$.</div>
<div class="step"><b>Take the mean over a cycle:</b> $\sin^2$ swings between 0 and 1 symmetrically, so its average is $\tfrac12$. Hence $\langle I^2\rangle=\tfrac12I_0^2$.</div>
<div class="step"><b>Take the square root:</b>
$$I_{rms}=\sqrt{\langle I^2\rangle}=\frac{I_0}{\sqrt2}=0.707\,I_0,\qquad V_{rms}=\frac{V_0}{\sqrt2}$$</div>
</div>
<p>When we say "220 V mains", we mean $V_{rms}=220$ V. The peak is $V_0=\sqrt2\times220=311$ V. AC meters read rms values, and appliance ratings use rms values.</p>

<h2>Mean power is half the peak power</h2>
<p>In a resistor, the instantaneous power is $P=I^2R=I_0^2R\sin^2\omega t$. Its maximum is $P_{max}=I_0^2R$. Its average over a cycle is</p>
$$\bar P=\langle I^2\rangle R=\tfrac12I_0^2R=\tfrac12P_{max}=I_{rms}^2R=I_{rms}V_{rms}$$
<p>So the mean power in a resistive load is exactly half the maximum power for sinusoidal AC.</p>

<div data-sim="acwave"></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 17.2).</b> An alternating current is $I=420\sin(100\pi t)$. Find the rms current and the frequency.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>Compare with $I=I_0\sin\omega t$: $I_0=420$ A, $\omega=100\pi$ rad/s.</p><p>$I_{rms}=420/\sqrt2=297$ A; $f=\omega/2\pi=100\pi/2\pi=50$ Hz.</p></div></details></div>

<h3>Rating of appliances</h3>
<p>An electric kettle marked "220 V, 1500 W" draws $I_{rms}=1500/220=6.8$ A when connected to 220 V mains. Ratings tell you the voltage the appliance is designed for and the power it uses; running it on a higher voltage overheats it, on a lower voltage it underperforms.</p>

<h3>Safety with AC and DC</h3>
<p>A current of about 0.1 A through the body can be fatal, not mainly because of heating but because it disrupts the electrical signals that control the heart, causing it to fibrillate (quiver) instead of pumping. AC at 50 Hz is especially dangerous because it repeatedly stimulates the heart and muscles; it can also make muscles clamp onto a live wire. Safety measures: earth all metal casings, use fuses and circuit breakers, never work on live circuits, use insulated tools and dry hands, and keep AC and DC wiring separate.</p>`,
      keyEq: [[R`V=V_0\sin\omega t`, 'instantaneous voltage'], [R`V_{rms}=\frac{V_0}{\sqrt2}`, 'rms value'], [R`\bar P=\tfrac12P_{max}=I_{rms}V_{rms}`, 'mean power, resistive load']],
      exam: ['SAQ 17.3: peak-to-peak = 2 × amplitude.', 'CRQ 17.1 (rating of appliances), CRQ 17.3 (safety measures), CRQ 17.7 (0.1 A is fatal because it disrupts the heart, not because of heating).', 'NP 17.2: read I₀ and ω from the equation, then $I_{rms}$ = I₀/√2 and f = ω/2π.'],
      check: [
        { q: 'The peak value of 220 V (rms) mains is about', o: ['156 V', '220 V', '311 V', '440 V'], a: 2, why: 'V₀ = √2 × 220 ≈ 311 V.' },
        { q: 'The average value of a sinusoidal AC over one complete cycle is', o: ['I₀', 'I₀/√2', 'zero', '2I₀'], a: 2, why: 'Positive and negative halves cancel.' },
        { q: 'The mean power dissipated in a resistor by sinusoidal AC is', o: ['equal to the peak power', 'half the peak power', 'twice the peak power', 'zero'], a: 1, why: '⟨sin²ωt⟩ = ½.' },
      ],
    },
    {
      id: '17.3', mins: 10,
      hook: R`In AC circuits, voltage and current do not always rise and fall together. Phase tells you who peaks first, and a rotating arrow called a phasor makes it easy to see.`,
      body: R`
<h2>Phase of AC</h2>
<p>In $V=V_0\sin\omega t$ the angle $\theta=\omega t$ is the <b>phase</b>: it tells the stage of the cycle at time $t$ (0° start, 90° positive peak, 180° zero, 270° negative peak, 360° back to start).</p>
<p>If current and voltage reach their peaks at different times, there is a <b>phase difference</b> $\varphi$ between them: $I=I_0\sin(\omega t\pm\varphi)$.</p>
<ul><li><b>In phase</b> ($\varphi=0$): peaks occur together (resistor).</li><li><b>Current lags</b> voltage: the current peaks after the voltage (inductor, by 90°).</li><li><b>Current leads</b> voltage: the current peaks before the voltage (capacitor, by 90°).</li></ul>

<h2>Phasors</h2>
<p>A <b>phasor</b> is a rotating arrow whose length equals the peak value and which turns anticlockwise with angular velocity $\omega$. Its projection on the vertical axis gives the instantaneous value $V_0\sin\omega t$. Drawing voltage and current phasors together shows the phase difference at a glance as the angle between them. Phasors of different quantities in a series circuit can be added like vectors, which is how we find total voltage and impedance.</p>

<div data-sim="phasor"></div>

<div class="callout idea"><span class="ct">Memory aid: CIVIL</span><p>In a <b>C</b>apacitor, <b>I</b> (current) comes before <b>V</b>; <b>V</b> comes before <b>I</b> in an inductor (<b>L</b>).</p></div>`,
      keyEq: [[R`I=I_0\sin(\omega t\pm\varphi)`, 'phase difference φ']],
      exam: ['Draw phasor diagrams for R, L and C. Remember CIVIL for leading and lagging.'],
      check: [
        { q: 'In a purely capacitive AC circuit, the current', o: ['is in phase with voltage', 'lags voltage by 90°', 'leads voltage by 90°', 'leads voltage by 180°'], a: 2, why: 'CIVIL: in C, I before V.' },
        { q: 'A phasor rotates with an angular velocity equal to', o: ['the frequency f', 'ω = 2πf', '1/T', 'the peak value'], a: 1, why: 'One revolution per cycle: ω = 2πf.' },
      ],
    },
    {
      id: '17.5', mins: 8,
      hook: R`Start with the simplest AC circuit: one resistor across an AC supply. Everything behaves exactly like DC at each instant.`,
      body: R`
<h2>AC circuits in general</h2>
<p>An AC circuit may contain resistors, inductors and capacitors. Each one opposes the current in its own way: resistance $R$ (for all currents), inductive reactance $X_L$ and capacitive reactance $X_C$ (which depend on frequency). Their combined opposition is the impedance $Z$. All are measured in ohms.</p>

<h2>AC through a resistor</h2>
<p>With $V=V_0\sin\omega t$ across a resistor $R$, Ohm's law holds at every instant:</p>
$$I=\frac{V}{R}=\frac{V_0}{R}\sin\omega t=I_0\sin\omega t$$
<ul>
<li>Current and voltage are <b>in phase</b>: both pass through zero and reach their peaks together. The phasors point the same way.</li>
<li>$I_0=V_0/R$, and in rms values $I_{rms}=V_{rms}/R$.</li>
<li>Resistance does not depend on frequency.</li>
<li>Power is dissipated as heat: $\bar P=I_{rms}V_{rms}=I_{rms}^2R$.</li>
</ul>
<div data-sim="acR"></div>`,
      keyEq: [[R`I=\frac{V}{R}`, 'in phase'], [R`\bar P=I_{rms}^2R`, 'power in R']],
      exam: ['MCQ: emf and current are in phase only in a pure resistance.'],
      check: [
        { q: 'In a purely resistive AC circuit, voltage and current are', o: ['90° out of phase', 'in phase', '180° out of phase', '45° out of phase'], a: 1, why: 'I = V/R at every instant.' },
        { q: 'The resistance of a resistor in an AC circuit', o: ['increases with frequency', 'decreases with frequency', 'is independent of frequency', 'is zero'], a: 2, why: 'Only reactances depend on frequency.' },
      ],
    },
    {
      id: '17.6', mins: 14,
      hook: R`A coil of wire is almost no obstacle to a steady current, yet it can strongly oppose an alternating one. The reason is self-induction: the coil fights every change of current.`,
      body: R`
<h2>Why an inductor opposes AC</h2>
<p>A changing current through a coil changes the magnetic flux through it, which induces a back emf $\varepsilon=-L\dfrac{\Delta I}{\Delta t}$ opposing the change (Lenz's law). With AC the current changes all the time, so there is always a back emf limiting the current. The faster the change (higher frequency), the larger the opposition.</p>

<h2>Derivation: current lags by 90°</h2>
<div class="deriv">
<div class="step"><b>Applied voltage balances back emf.</b> For an ideal (zero-resistance) inductor, the applied voltage must equal the back emf at every instant:
$$V=L\frac{\Delta I}{\Delta t}$$</div>
<div class="step"><b>Use the phasor picture.</b> If $I=I_0\sin\omega t$, the rate of change of current is greatest when $I$ passes through zero and is zero when $I$ is at its peak. Its value is $\dfrac{\Delta I}{\Delta t}=\omega I_0\cos\omega t$ (the slope of a sine curve is a cosine curve, scaled by $\omega$).</div>
<div class="step"><b>Voltage.</b>
$$V=\omega LI_0\cos\omega t=\omega LI_0\sin\left(\omega t+\frac{\pi}{2}\right)$$
The voltage reaches its peak a quarter cycle before the current: <b>the current lags the voltage by 90° ($\pi/2$ rad)</b>.</div>
<div class="step"><b>Inductive reactance.</b> The peak voltage is $V_0=\omega LI_0$, so
$$X_L=\frac{V_0}{I_0}=\omega L=2\pi fL$$</div>
</div>
<ul>
<li>$X_L\propto f$: at $f=0$ (DC) an ideal inductor offers no opposition; at high frequency it nearly blocks the current.</li>
<li>$X_L\propto L$.</li>
<li>Unit: ohm.</li>
<li>Average power used by an ideal inductor is <b>zero</b>: in one quarter cycle it stores energy in its magnetic field, in the next it returns it. The phase difference of 90° makes positive and negative power cancel.</li>
</ul>

<div data-sim="acL"></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> A 0.5 H coil of negligible resistance is connected to 220 V, 50 Hz mains. Find the reactance and the rms current.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$X_L=2\pi fL=2\pi(50)(0.5)=157\ \Omega$; $I_{rms}=220/157=1.40$ A.</p></div></details></div>`,
      keyEq: [[R`X_L=\omega L=2\pi fL`, 'inductive reactance'], [R`I\ \text{lags}\ V\ \text{by}\ 90^\circ`, 'phase']],
      exam: ['CQ 17.2: behaviour of an inductor in AC, derive $X_L$ = ωL, explain the 90° lag. Draw V and I waveforms and the phasor diagram.', 'MCQ: average power in a purely inductive or capacitive circuit is zero.'],
      check: [
        { q: 'The reactance of an inductor', o: ['decreases with frequency', 'increases with frequency', 'is independent of frequency', 'is infinite for DC'], a: 1, why: '$X_L$ = 2πfL.' },
        { q: 'In a pure inductor, current', o: ['leads voltage by 90°', 'lags voltage by 90°', 'is in phase with voltage', 'lags voltage by 180°'], a: 1, why: 'Back emf delays the current by a quarter cycle.' },
        { q: 'The average power consumed in a purely inductive circuit is', o: ['maximum', 'equal to $V_{rms}$ $I_{rms}$', 'zero', 'half the peak power'], a: 2, why: 'Energy is stored and returned each half-cycle.' },
      ],
    },
    {
      id: '17.7', mins: 8,
      hook: R`To reduce AC current, a choke does the job of a resistor without wasting energy as heat. That is why fluorescent tube lights used chokes.`,
      body: R`
<h2>What a choke is</h2>
<p>A <b>choke</b> is a coil of thick, low-resistance copper wire wound on a laminated soft-iron core, giving it a large inductance $L$. In an AC circuit it offers a large reactance $X_L=2\pi fL$, so it limits ("chokes") the current, while its resistance, and hence its heat loss, is very small.</p>

<h2>Why a choke is better than a resistor</h2>
<ul>
<li>A resistor limits current by converting electrical energy into heat: power loss $I_{rms}^2R$.</li>
<li>An ideal choke limits current by reactance. Current lags voltage by 90°, so the average power it consumes is zero: energy taken in one quarter cycle is returned in the next.</li>
<li>A real choke wastes only the small $I^2r$ in its wire resistance (plus a little in the core, kept small by laminations).</li>
<li>So chokes are used to control current in AC circuits: fluorescent tube lights, fan speed regulators (older type), arc lamps, and radio circuits to block high-frequency signals while passing DC.</li>
</ul>
<p>A choke cannot limit DC: for steady current $X_L=0$.</p>

<div data-sim="choke"></div>`,
      exam: ['SAQ 17.5: choke coils are preferred over resistors because they control AC with almost no power loss (average power in an ideal inductor is zero).'],
      check: [
        { q: 'A choke is preferred to a resistor for controlling AC because', o: ['it is cheaper', 'it wastes very little power as heat', 'it increases the current', 'it works with DC too'], a: 1, why: 'Ideal inductors consume zero average power.' },
        { q: 'A choke coil has', o: ['high resistance, low inductance', 'low resistance, high inductance', 'high resistance, high inductance', 'no core'], a: 1, why: 'Thick copper wire on an iron core.' },
      ],
    },
    {
      id: '17.8', mins: 13,
      hook: R`A capacitor is an open gap, so it blocks DC completely. Yet AC appears to flow straight through it. The trick is that it charges and discharges every half cycle.`,
      body: R`
<h2>How AC "passes" a capacitor</h2>
<p>Connect a capacitor across an AC supply. As the voltage rises the capacitor charges; as it falls the capacitor discharges; then it charges the other way. Charge surges back and forth in the connecting wires, so an ammeter in the circuit shows a current, even though no charge crosses the dielectric.</p>

<h2>Derivation: current leads by 90°</h2>
<div class="deriv">
<div class="step"><b>Charge follows voltage.</b> With $V=V_0\sin\omega t$, the charge on the plates is $q=CV=CV_0\sin\omega t$.</div>
<div class="step"><b>Current is the rate of change of charge.</b> $I=\dfrac{\Delta q}{\Delta t}=C\dfrac{\Delta V}{\Delta t}$. The voltage changes fastest when it passes through zero and not at all at its peaks, so the current is largest when $V=0$ and zero when $V$ is maximum:
$$I=\omega CV_0\cos\omega t=\omega CV_0\sin\left(\omega t+\frac{\pi}{2}\right)$$</div>
<div class="step"><b>Phase.</b> The current reaches its peak a quarter cycle before the voltage: <b>current leads voltage by 90° ($\pi/2$ rad)</b>.</div>
<div class="step"><b>Capacitive reactance.</b> $I_0=\omega CV_0$, so
$$X_C=\frac{V_0}{I_0}=\frac{1}{\omega C}=\frac{1}{2\pi fC}$$</div>
</div>
<ul>
<li>$X_C\propto1/f$: a capacitor blocks DC ($f=0$, $X_C\to\infty$) and passes high frequencies easily.</li>
<li>$X_C\propto1/C$: a larger capacitor stores more charge per cycle, so more current flows.</li>
<li>Average power consumed is <b>zero</b> (energy stored in the electric field is returned each cycle).</li>
</ul>

<div data-sim="acC"></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 17.4).</b> A 220 V, 2 kHz source is connected across a 10 µF capacitor. Find $X_C$ and the current.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$X_C=\dfrac{1}{2\pi(2000)(10\times10^{-6})}=7.96\ \Omega$; $I=220/7.96=27.6$ A.</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> A 10 µF capacitor is plugged into a 110 V, 60 Hz supply. Find the current.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$X_C=\dfrac{1}{2\pi(60)(10\times10^{-6})}=265\ \Omega$; $I=110/265=0.415$ A.</p></div></details></div>`,
      keyEq: [[R`X_C=\frac{1}{\omega C}=\frac{1}{2\pi fC}`, 'capacitive reactance'], [R`I\ \text{leads}\ V\ \text{by}\ 90^\circ`, 'phase']],
      exam: ['CQ 17.1: behaviour of a capacitor in AC, derive $X_C$ = 1/ωC, explain why current leads by 90°. Draw waveforms and phasors.', 'NP 17.4 and MCQ 17.2 are direct $X_C$ calculations.'],
      check: [
        { q: 'If the frequency of AC through a capacitor is doubled, its reactance', o: ['doubles', 'halves', 'stays the same', 'becomes four times'], a: 1, why: '$X_C$ = 1/(2πfC).' },
        { q: 'A capacitor blocks DC because for DC its reactance is', o: ['zero', 'infinite', 'equal to R', 'negative'], a: 1, why: 'f = 0 gives $X_C$ → ∞.' },
        { q: 'A 10 µF capacitor on a 110 V, 60 Hz supply draws a current of about', o: ['0.0415 A', '0.415 A', '4.15 A', '41.5 A'], a: 1, why: '$X_C$ = 265 Ω, I = 110/265.' },
      ],
    },
    {
      id: '17.9', mins: 10,
      hook: R`When a circuit has both resistance and reactance, you cannot just add the ohms. Their voltages peak at different times, so they add like perpendicular vectors.`,
      body: R`
<h2>Impedance</h2>
<p><b>Impedance</b> $Z$ is the total opposition offered by a circuit to alternating current. It is defined, like resistance, as</p>
$$Z=\frac{V_{rms}}{I_{rms}}=\frac{V_0}{I_0}$$
<p>and is measured in ohms. It includes resistance (which dissipates energy) and reactance (which stores and returns energy).</p>

<h2>Why a vector sum</h2>
<p>In a series circuit the same current flows through every element. The voltage across $R$ is in phase with this current; the voltage across $L$ leads it by 90°; the voltage across $C$ lags it by 90°. So on a phasor diagram $V_R$ points along the current, $V_L$ points up and $V_C$ points down. $V_L$ and $V_C$ are exactly opposite and partly cancel. The supply voltage is the phasor sum:</p>
$$V=\sqrt{V_R^2+(V_L-V_C)^2}$$
<p>Dividing each voltage by the common current gives the <b>impedance triangle</b>:</p>
$$Z=\sqrt{R^2+(X_L-X_C)^2},\qquad\tan\varphi=\frac{X_L-X_C}{R}$$
<p>$\varphi$ is the phase angle between supply voltage and current. If $X_L>X_C$ the circuit is inductive (current lags); if $X_C>X_L$ it is capacitive (current leads); if $X_L=X_C$ it behaves as a pure resistance.</p>

<div data-sim="ztri"></div>

<h3>Power factor</h3>
<p>Only the resistance consumes power. The average power is $\bar P=V_{rms}I_{rms}\cos\varphi$, where $\cos\varphi=R/Z$ is the <b>power factor</b>. For a pure inductor or capacitor $\varphi=90^\circ$ and $\bar P=0$; for a pure resistor $\varphi=0$ and $\bar P=V_{rms}I_{rms}$.</p>`,
      keyEq: [[R`Z=V_{rms}/I_{rms}`, 'definition'], [R`Z=\sqrt{R^2+(X_L-X_C)^2}`, 'series R, L, C'], [R`\bar P=V_{rms}I_{rms}\cos\varphi`, 'average power']],
      exam: ['Define impedance and explain why it is a vector (phasor) sum of resistance and reactance. Draw the impedance triangle.'],
      check: [
        { q: 'In a series circuit, R = 30 Ω, $X_L$ = 80 Ω, $X_C$ = 40 Ω. The impedance is', o: ['150 Ω', '50 Ω', '70 Ω', '110 Ω'], a: 1, why: 'Z = √(30² + 40²) = 50 Ω.' },
        { q: 'Resistance and reactance are added as vectors because', o: ['they have different units', 'their voltages are 90° out of phase', 'reactance is always larger', 'resistance is negative'], a: 1, why: '$V_R$ is in phase with I; $V_L$ and $V_C$ are ±90°.' },
      ],
    },
    { id: '17.10', body: R`<p>With only R and C in series, $Z=\sqrt{R^2+X_C^2}$ and the current leads the voltage by an angle $\tan^{-1}(X_C/R)$. These are just special cases of the impedance triangle in topic 17.9 with $X_L=0$. Removed from the exam.</p>` },
    { id: '17.11', body: R`<p>With only R and L in series, $Z=\sqrt{R^2+X_L^2}$ and the current lags by $\tan^{-1}(X_L/R)$: the special case of topic 17.9 with $X_C=0$. Removed from the exam.</p>` },
    {
      id: '17.12', mins: 16,
      hook: R`Put a resistor, an inductor and a capacitor in series and something remarkable happens at one particular frequency: the inductor and capacitor cancel each other out completely. That is how a radio tunes.`,
      body: R`
<h2>The RLC series circuit</h2>
<p>A resistor $R$, inductor $L$ and capacitor $C$ are connected in series to an AC source of frequency $f$. The same current $I$ flows through all three.</p>
<ul>
<li>$V_R=IR$, in phase with $I$.</li>
<li>$V_L=IX_L$, leading $I$ by 90°.</li>
<li>$V_C=IX_C$, lagging $I$ by 90°.</li>
</ul>
<p>$V_L$ and $V_C$ are 180° apart, so the net reactive voltage is $V_L-V_C$. From the phasor diagram:</p>
$$V=\sqrt{V_R^2+(V_L-V_C)^2}\;\Rightarrow\;Z=\sqrt{R^2+(X_L-X_C)^2},\qquad\tan\varphi=\frac{X_L-X_C}{R}$$

<h2>Resonance</h2>
<p>As frequency increases, $X_L$ rises and $X_C$ falls. At one frequency they are equal. This is the <b>resonance frequency</b> $f_0$:</p>
<div class="deriv">
<div class="step">$X_L=X_C\Rightarrow2\pi f_0L=\dfrac{1}{2\pi f_0C}\Rightarrow f_0^2=\dfrac{1}{4\pi^2LC}$</div>
<div class="step">$$f_0=\frac{1}{2\pi\sqrt{LC}}$$</div>
</div>
<h3>Properties at resonance</h3>
<ol>
<li>$X_L=X_C$, so the reactances cancel and the impedance is minimum: $Z=R$.</li>
<li>The current is maximum: $I=V/R$.</li>
<li>Current and voltage are in phase ($\varphi=0$); the power factor is 1.</li>
<li>$V_L$ and $V_C$ are equal and opposite. Each can be many times larger than the supply voltage (because $I$ is large and $X_L$ may be much bigger than $R$), but they cancel exactly.</li>
<li>Below $f_0$ the circuit is capacitive; above $f_0$ it is inductive.</li>
</ol>

<div data-sim="rlcseries"></div>

<h2>Applications</h2>
<ul>
<li><b>Tuning a radio or TV:</b> the antenna picks up all stations. Adjusting a variable capacitor changes $f_0$; the station at that frequency produces a large current and is heard, while others are rejected.</li>
<li>Oscillators that generate signals of a fixed frequency.</li>
<li>Filters in audio systems and communication circuits.</li>
<li>Metal detectors and wireless (inductive) phone chargers, which rely on a tuned LC circuit.</li>
</ul>

<div class="example"><div class="ex-q"><b>Worked example.</b> $L=0.1$ H, $C=10\ \mu$F, $R=10\ \Omega$ in series with a 50 V source. Find the resonance frequency and the current at resonance.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$f_0=\dfrac{1}{2\pi\sqrt{0.1\times10\times10^{-6}}}=\dfrac{1}{2\pi\times10^{-3}}=159$ Hz.</p><p>At resonance $Z=R$: $I=50/10=5$ A. ($X_L=2\pi(159)(0.1)=100\ \Omega$, so $V_L=500$ V, ten times the supply!)</p></div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> In a series circuit at resonance across 220 V, $R=24\ \Omega$ and the inductive reactance is 120 Ω. Find the voltage across the inductor.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$I=220/24=9.17$ A; $V_L=IX_L=9.17\times120=1100$ V $=1.1$ kV.</p></div></details></div>`,
      keyEq: [[R`Z=\sqrt{R^2+(X_L-X_C)^2}`, 'impedance'], [R`f_0=\frac{1}{2\pi\sqrt{LC}}`, 'resonance frequency'], [R`Z_{min}=R,\ I_{max}=V/R`, 'at resonance']],
      exam: ['CQ 17.6: state and explain the RLC-series circuit: phasor diagram, impedance, phase angle, resonance frequency and properties.', 'MCQ: if C is made 4 times, f₀ halves (f₀ ∝ 1/√(LC)).', 'CRQ 17.4: $V_L$ and $V_C$ can exceed the source voltage because they are 180° out of phase and cancel; SAQ 17.7: four applications of resonance.'],
      check: [
        { q: 'At resonance in an RLC series circuit, the impedance is', o: ['maximum', 'minimum and equal to R', 'zero', 'equal to $X_L$ + $X_C$'], a: 1, why: '$X_L$ = $X_C$ cancel, leaving Z = R.' },
        { q: 'If the capacitance in a series RLC circuit is made four times, the resonance frequency becomes', o: ['half', 'one third', 'twice', 'four times'], a: 0, why: 'f₀ ∝ 1/√C.' },
        { q: 'At resonance the current and supply voltage in an RLC series circuit are', o: ['in phase', '90° out of phase', '180° out of phase', '45° out of phase'], a: 0, why: 'The circuit behaves as a pure resistance.' },
      ],
    },
    {
      id: '17.13', mins: 10,
      hook: R`Rearrange the same three components in parallel and resonance does the opposite: the circuit draws almost no current at its resonance frequency.`,
      body: R`
<h2>The RLC parallel circuit</h2>
<p>A resistor, an inductor and a capacitor are connected in parallel across an AC source. Now the <b>voltage</b> across each branch is the same, and the currents differ:</p>
<ul>
<li>$I_R=V/R$, in phase with $V$.</li>
<li>$I_L=V/X_L$, lagging $V$ by 90°.</li>
<li>$I_C=V/X_C$, leading $V$ by 90°.</li>
</ul>
<p>$I_L$ and $I_C$ are 180° apart and partly cancel, so the supply current is</p>
$$I=\sqrt{I_R^2+(I_C-I_L)^2}$$

<h2>Parallel resonance</h2>
<p>At $f_0=\dfrac{1}{2\pi\sqrt{LC}}$ (the same formula as series resonance), $X_L=X_C$, so $I_L=I_C$ and they cancel completely in the supply line.</p>
<ul>
<li>Supply current is <b>minimum</b> ($I=I_R$) and the impedance is <b>maximum</b> (with ideal L and C, it is limited only by R).</li>
<li>A large current circulates back and forth between L and C. Energy sloshes between the inductor's magnetic field and the capacitor's electric field. This is why the L–C pair is called a <b>tank circuit</b>.</li>
<li>Voltage and current are in phase at resonance.</li>
</ul>

<div data-sim="rlcpar"></div>

<h3>Uses</h3>
<p>Because it presents a high impedance at one frequency, a parallel tuned circuit is used to select one frequency in radio receivers and transmitters (it develops a large voltage at that frequency), in oscillators and in filters that reject a particular frequency.</p>

<table><tr><th>Property at resonance</th><th>Series RLC</th><th>Parallel RLC</th></tr>
<tr><td>Impedance</td><td>Minimum ($=R$)</td><td>Maximum</td></tr>
<tr><td>Supply current</td><td>Maximum</td><td>Minimum</td></tr>
<tr><td>Also called</td><td>Acceptor circuit</td><td>Rejector (tank) circuit</td></tr></table>`,
      keyEq: [[R`f_0=\frac{1}{2\pi\sqrt{LC}}`, 'resonance frequency'], [R`I=\sqrt{I_R^2+(I_C-I_L)^2}`, 'supply current']],
      exam: ['Compare series and parallel resonance in a table (impedance, current).'],
      check: [
        { q: 'At resonance, a parallel LC circuit draws from the supply a current that is', o: ['maximum', 'minimum', 'infinite', 'the same as off resonance'], a: 1, why: '$I_L$ and $I_C$ cancel; impedance is maximum.' },
        { q: 'In a parallel RLC circuit, which quantity is the same for all branches?', o: ['current', 'voltage', 'reactance', 'power'], a: 1, why: 'Parallel branches share the same voltage.' },
      ],
    },
    { id: '17.14', body: R`<p>A diode lets current through in one direction only. One diode gives half-wave rectification (only one half of each cycle passes); four diodes in a bridge give full-wave rectification (both halves pass in the same direction). A capacitor across the output smooths the pulsating DC. This is how a phone charger turns AC into DC, but the board has removed it from the exam.</p>` },
    {
      id: '17.16', mins: 14,
      hook: R`A coil resists changes in its own current, much as a heavy object resists changes in its velocity. That "electrical inertia" is self-inductance.`,
      body: R`
<h2>Self-induction</h2>
<p>When the current in a coil changes, the magnetic flux through the coil's own turns changes. By Faraday's law this induces an emf in the coil itself. By Lenz's law, this emf opposes the change of current that produced it. This is <b>self-induction</b>, and the induced emf is called the <b>back emf</b>.</p>

<h2>Self-inductance</h2>
<p>The flux linkage $N\Phi$ through the coil is proportional to the current: $N\Phi\propto I$, i.e. $N\Phi=LI$. By Faraday's law, $\varepsilon=-N\dfrac{\Delta\Phi}{\Delta t}$, so</p>
$$\varepsilon=-L\frac{\Delta I}{\Delta t}$$
<p>$L$ is the <b>self-inductance</b> of the coil: the emf induced per unit rate of change of current. Its unit is the <b>henry</b> (H): a coil has a self-inductance of 1 H if a current changing at 1 A s$^{-1}$ induces an emf of 1 V. $L$ depends on the number of turns, the coil's size and shape, and the core (an iron core increases it greatly).</p>

<h2>Switching on and off</h2>
<ul>
<li><b>Switch closed:</b> the current tries to rise; the back emf opposes the rise, so the current grows gradually to its final value $\mathcal{E}/R$ instead of instantly.</li>
<li><b>Switch opened:</b> the current falls very quickly, so $\Delta I/\Delta t$ is huge. The induced emf, now trying to keep the current going, can be hundreds of volts and produces a spark across the switch. (Car ignition coils use exactly this to make the spark in spark plugs.)</li>
</ul>

<div data-sim="selfind"></div>

<h2>Energy stored in an inductor</h2>
<div class="deriv">
<div class="step"><b>Work against the back emf.</b> While the current grows from 0 to $I$ in time $t$ at a steady rate, the back emf has magnitude $\varepsilon=L\dfrac{I}{t}$. The average current during this time is $\tfrac12I$.</div>
<div class="step"><b>Energy.</b> Work done $=$ power × time $=\varepsilon\times\bar I\times t=L\dfrac{I}{t}\times\dfrac{I}{2}\times t$:
$$U=\tfrac12LI^2$$</div>
</div>
<p>This energy is stored in the coil's <b>magnetic field</b>. For a long solenoid ($L=\mu_0n^2A\ell$, $B=\mu_0nI$) it becomes $U=\dfrac{B^2}{2\mu_0}\times A\ell$, so the magnetic <b>energy density</b> is $u=\dfrac{B^2}{2\mu_0}$, proportional to $B^2$.</p>

<div class="callout idea"><span class="ct">Inductor ↔ moving mass</span><p>$U=\tfrac12LI^2$ looks just like K.E. $=\tfrac12mv^2$. Inductance plays the role of mass (inertia) and current plays the role of velocity. A massive body resists changes in velocity; a large inductance resists changes in current. Both store energy in motion and give it back when slowed.</p></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 17.5).</b> In a 150 mH coil, the current changes steadily from 50 mA to 30 mA in 164 ms. Find the induced emf and its direction.</div>
<details><summary>Show solution</summary><div class="ex-a">$$|\varepsilon|=L\frac{\Delta I}{\Delta t}=0.150\times\frac{0.020}{0.164}=18.3\ \text{mV}$$<p>The current is decreasing, so the induced emf tries to keep it flowing: it acts in the <b>same direction as the original current</b>.</p></div></details></div>`,
      keyEq: [[R`\varepsilon=-L\frac{\Delta I}{\Delta t}`, 'self-induced emf'], [R`U=\tfrac12LI^2`, 'energy in an inductor'], [R`u=\frac{B^2}{2\mu_0}`, 'magnetic energy density']],
      exam: ['State and prove the expression for self-inductance; derive U = ½LI².', 'CRQ 17.2: energy in an inductor is analogous to K.E. (L ↔ m, I ↔ v). CRQ 17.5: how self-induction shows up at switch-on and switch-off.', 'NP 17.5: ε = LΔI/Δt and the direction from Lenz\'s law.'],
      check: [
        { q: 'The unit of self-inductance, the henry, equals', o: ['V A s⁻¹', 'V s A⁻¹', 'A s V⁻¹', 'Ω s⁻¹'], a: 1, why: 'L = ε/(ΔI/Δt): V ÷ (A/s) = V s A⁻¹.' },
        { q: 'The energy stored in an inductor carrying current I is', o: ['LI', '½LI²', 'L²I', '½L²I'], a: 1, why: 'Work done against the back emf while the current builds up.' },
        { q: 'A spark appears at a switch when a circuit containing a large coil is opened because', o: ['the battery voltage rises', 'the rapidly collapsing field induces a large emf', 'the coil cools down', 'the resistance becomes zero'], a: 1, why: 'ΔI/Δt is very large, so ε = LΔI/Δt is large.' },
      ],
    },
    {
      id: '17.17', mins: 12,
      hook: R`Two coils that never touch can still pass energy from one to the other. A changing current in one induces an emf in the other. Every transformer, wireless charger and pacemaker charger relies on this.`,
      body: R`
<h2>Mutual induction</h2>
<p>Place two coils close together. When the current $I_p$ in the <b>primary</b> coil changes, the magnetic flux it produces through the <b>secondary</b> coil changes, and an emf is induced in the secondary. This is <b>mutual induction</b>.</p>

<h2>Mutual inductance</h2>
<p>The flux linkage in the secondary is proportional to the primary current: $N_s\Phi_s\propto I_p$, i.e. $N_s\Phi_s=MI_p$. By Faraday's law $\varepsilon_s=-N_s\dfrac{\Delta\Phi_s}{\Delta t}$, so</p>
$$\varepsilon_s=-M\frac{\Delta I_p}{\Delta t}$$
<p>$M$ is the <b>mutual inductance</b> of the pair: the emf induced in one coil per unit rate of change of current in the other. Its unit is also the henry. $M$ depends on the number of turns, the coils' sizes, their separation and orientation, and the core material. It is largest when the coils are wound on the same iron core so that nearly all the flux of one passes through the other.</p>
<ul><li>A steady current in the primary induces nothing: there must be a change.</li><li>An alternating current in the primary induces an alternating emf in the secondary: this is how a transformer works.</li><li>Mutual induction works with more than two coils too: any coil whose flux links another will induce an emf in it.</li></ul>

<div data-sim="mutual"></div>

<h3>Applications</h3>
<p>Transformers, induction coils, wireless (inductive) chargers for phones and electric toothbrushes, metal detectors, and charging implanted pacemakers through the skin.</p>

<div class="example"><div class="ex-q"><b>Worked example.</b> A current changing at 20 A s$^{-1}$ in one coil induces an emf of 50 mV in a neighbouring coil. Find the mutual inductance.</div>
<details><summary>Show solution</summary><div class="ex-a">$$M=\frac{\varepsilon_s}{\Delta I_p/\Delta t}=\frac{50\times10^{-3}}{20}=2.5\times10^{-3}\ \text{H}=2.5\ \text{mH}$$</div></details></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 17.3).</b> A 50 Hz AC of peak value 1 A flows in the primary coil of a transformer. The mutual inductance is 1.5 H. Find the mean value of the induced voltage.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>In a quarter cycle ($T/4=0.02/4=0.005$ s) the current rises from 0 to 1 A, so the average rate of change is $1/0.005=200$ A s$^{-1}$.</p>$$\bar\varepsilon=M\frac{\Delta I}{\Delta t}=1.5\times200=300\ \text{V}$$<p class="mut">The book's answer key prints 3000 V; the standard quarter-cycle calculation gives 300 V.</p></div></details></div>`,
      keyEq: [[R`\varepsilon_s=-M\frac{\Delta I_p}{\Delta t}`, 'mutually induced emf']],
      exam: ['State and prove ε = −M ΔI/Δt; unit henry.', 'MCQ: M = ε / (ΔI/Δt), e.g. 50 mV at 20 A/s → 2.5 mH.'],
      check: [
        { q: 'A current changing at 20 A s⁻¹ in one coil induces 50 mV in another. The mutual inductance is', o: ['5 mH', '2.5 mH', '0.0025 µH', '25 mH'], a: 1, why: 'M = 0.05/20 = 2.5 × 10⁻³ H.' },
        { q: 'No emf is induced in the secondary coil when the primary current is', o: ['alternating', 'increasing', 'steady', 'decreasing'], a: 2, why: 'Only a changing flux induces an emf.' },
      ],
    },
  ]);

  PS.addFormulas(17, [
    { name: 'AC voltage', tex: R`V=V_0\sin\omega t`, topic: '17.1' },
    { name: 'rms values', tex: R`V_{rms}=\dfrac{V_0}{\sqrt2},\ I_{rms}=\dfrac{I_0}{\sqrt2}`, topic: '17.1' },
    { name: 'Mean power (resistor)', tex: R`\bar P=\tfrac12P_{max}=I_{rms}V_{rms}`, topic: '17.1' },
    { name: 'Inductive reactance', tex: R`X_L=2\pi fL`, topic: '17.6' },
    { name: 'Capacitive reactance', tex: R`X_C=\dfrac{1}{2\pi fC}`, topic: '17.8' },
    { name: 'Impedance (series)', tex: R`Z=\sqrt{R^2+(X_L-X_C)^2}`, topic: '17.9' },
    { name: 'Phase angle', tex: R`\tan\varphi=\dfrac{X_L-X_C}{R}`, topic: '17.9' },
    { name: 'Resonance frequency', tex: R`f_0=\dfrac{1}{2\pi\sqrt{LC}}`, topic: '17.12' },
    { name: 'Self-induced emf', tex: R`\varepsilon=-L\dfrac{\Delta I}{\Delta t}`, topic: '17.16' },
    { name: 'Energy in an inductor', tex: R`U=\tfrac12LI^2`, topic: '17.16' },
    { name: 'Mutual induction', tex: R`\varepsilon_s=-M\dfrac{\Delta I_p}{\Delta t}`, topic: '17.17' },
  ]);
})();
