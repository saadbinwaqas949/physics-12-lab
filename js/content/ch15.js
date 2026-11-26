/* Chapter 15 — Physical Optics */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw;
  PS.chapter(15).intro = R`<p>In earlier classes light travelled in straight-line rays. That picture explains mirrors and lenses, but not the rainbow colours on a soap bubble or the stripes of light and dark behind two narrow slits. For those we need to treat light as a wave. This chapter is about what waves do when they meet: interference and diffraction.</p>`;

  /* 15.1 wavefronts from a point source */
  PS.sim('wavefront', {
    title: 'Spherical waves become plane waves far away',
    info: 'A point source sends out circular wavefronts (cyan). Rays (amber) are always perpendicular to them. Zoom out to a distant patch and the wavefronts there look almost flat.',
    h: 320,
    controls: [{ k: 'zoom', label: 'Distance of the viewing window from the source', min: 0, max: 1, step: 0.01, val: 0 }, { k: 'lam', label: 'Wavelength (spacing)', min: 20, max: 60, step: 2, val: 34, unit: 'px' }],
    tick() {},
    draw(g, s, W, H) {
      const far = Math.pow(10, s.zoom * 2.3), cx = W * 0.15 - (far - 1) * W * 0.3, cy = H / 2;
      const ph = (s.t * 60) % s.lam;
      g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
      for (let r = ph; r < W * far + W; r += s.lam) { if (r < 2) continue; D.circle(g, cx, cy, r, null, C.waveA(0.65), 1.6); }
      [-0.5, -0.25, 0, 0.25, 0.5].forEach((a) => { const ang = a / far; D.arrow(g, Math.max(cx, -10), cy + (Math.max(cx, -10) - cx) * Math.tan(ang), W - 20, cy + (W - 20 - cx) * Math.tan(ang), C.signalA(0.8), 1.5, 8); });
      g.restore();
      if (cx > 0) { D.circle(g, cx, cy, 6, C.signal); D.text(g, 'point source', cx, cy + 20, C.signal, 11, 'center'); }
      D.text(g, s.zoom < 0.3 ? 'near the source: spherical (circular) wavefronts' : s.zoom < 0.75 ? 'farther away: wavefronts flatten' : 'very far away: practically plane wavefronts, parallel rays', 14, 18, C.fg2, 12);
    },
    eq() { return ['Wavefront: surface joining all points vibrating in the same phase', 'Ray: line perpendicular to the wavefronts showing the direction of travel']; },
  });

  /* 15.2 Huygens construction, including a gap (diffraction) */
  PS.sim('huygens', {
    title: "Huygens' construction, step by step",
    info: 'Every point on the current wavefront (dots) acts as a source of little secondary wavelets. The new wavefront is the line touching all the wavelets. Try the gap mode: the wavelets spread round the edges. That is diffraction.',
    h: 340,
    controls: [
      { k: 'mode', label: 'Situation', type: 'select', options: [['plane', 'Plane wavefront'], ['sphere', 'Spherical wavefront'], ['gap', 'Plane wave through a gap']], val: 'plane' },
      { k: 'gap', label: 'Gap width (in wavelengths)', min: 0.5, max: 8, step: 0.25, val: 2 },
      { k: 'show', type: 'toggle', label: 'Show wavelets', val: true },
    ],
    tick() {},
    draw(g, s, W, H) {
      const lam = 26, ph = (s.t * 30) % lam, cy = H / 2;
      if (s.mode === 'plane') {
        const x0 = 60;
        for (let x = x0 + ph; x < W; x += lam) D.line(g, x, 20, x, H - 20, C.waveA(0.6), 1.6);
        const xf = x0 + ph + lam * 3;
        if (s.show) for (let y = 34; y < H - 20; y += 22) { D.circle(g, xf, y, 3, C.signal); g.beginPath(); g.arc(xf, y, lam, -Math.PI / 2, Math.PI / 2); g.strokeStyle = C.signalA(0.5); g.lineWidth = 1.2; g.stroke(); }
        D.line(g, xf + lam, 20, xf + lam, H - 20, C.leaf, 2.5);
        D.text(g, 'new wavefront (tangent to wavelets)', xf + lam + 8, 30, C.leaf, 12);
      } else if (s.mode === 'sphere') {
        const sx = 40;
        for (let r = ph; r < W; r += lam) { if (r < 3) continue; g.beginPath(); g.arc(sx, cy, r, -0.9, 0.9); g.strokeStyle = C.waveA(0.6); g.lineWidth = 1.6; g.stroke(); }
        const r0 = ph + lam * 5;
        if (s.show) for (let a = -0.8; a <= 0.81; a += 0.16) { const x = sx + r0 * Math.cos(a), y = cy + r0 * Math.sin(a); D.circle(g, x, y, 3, C.signal); D.circle(g, x, y, lam, null, C.signalA(0.4), 1); }
        g.beginPath(); g.arc(sx, cy, r0 + lam, -0.9, 0.9); g.strokeStyle = C.leaf; g.lineWidth = 2.5; g.stroke();
        D.circle(g, sx, cy, 5, C.signal);
      } else {
        const bx = W * 0.35, gw = s.gap * lam;
        for (let x = 20 + ph; x < bx; x += lam) D.line(g, x, 20, x, H - 20, C.waveA(0.6), 1.6);
        D.rect(g, bx - 4, 0, 8, cy - gw / 2, C.fg2); D.rect(g, bx - 4, cy + gw / 2, 8, H - cy - gw / 2, C.fg2);
        // beyond the gap: superpose wavelets from points across the gap -> show crests
        const n = 14;
        for (let k = 0; k < 9; k++) {
          const r = ph + lam * (k + 0.5);
          g.beginPath(); let first = true;
          for (let a = -1.5; a <= 1.5; a += 0.02) {
            // amplitude envelope (single-slit) to dim the sides
            const beta = (Math.PI * s.gap * Math.sin(a)), env = Math.abs(beta) < 1e-6 ? 1 : Math.abs(Math.sin(beta) / beta);
            const x = bx + r * Math.cos(a), y = cy + r * Math.sin(a);
            if (env > 0.08) { first ? g.moveTo(x, y) : g.lineTo(x, y); first = false; } else first = true;
          }
          g.strokeStyle = C.waveA(0.65); g.lineWidth = 1.6; g.stroke();
        }
        if (s.show) for (let i = 0; i < n; i++) { const y = cy - gw / 2 + (gw * (i + 0.5)) / n; D.circle(g, bx + 6, y, 2, C.signal); }
        D.text(g, s.gap <= 1.5 ? 'gap ≈ wavelength: strong spreading' : s.gap < 4 ? 'some spreading' : 'wide gap: little spreading', bx + 14, 18, C.fg2, 12);
      }
    },
    eq(s) { return s.mode === 'gap' ? [R`Spreading is large when the gap width is close to the wavelength: gap $\approx\lambda$`, 'Sound and water waves (λ in cm to m) bend round doorways easily; light (λ ≈ 500 nm) needs a very narrow slit'] : ["Huygens: every point of a wavefront is a source of secondary wavelets moving at the wave's speed", 'After time t the new wavefront is the surface tangent to all the wavelets (radius vt)']; },
  });

  /* 15.3 superposition of two waves */
  PS.sim('superpose', {
    title: 'Adding two waves: path difference decides everything',
    info: 'Two waves of equal wavelength arrive at a point. Slide the path difference and watch the resultant (amber). Whole wavelengths add; half wavelengths cancel.',
    h: 310,
    controls: [{ k: 'dp', label: 'Path difference (in λ)', min: 0, max: 3, step: 0.05, val: 0 }, { k: 'a2', label: 'Amplitude of wave 2', min: 0, max: 1, step: 0.05, val: 1 }],
    tick() {},
    draw(g, s, W, H) {
      const k = (2 * Math.PI) / 120, w = 3, ph = 2 * Math.PI * s.dp;
      const rows = [[H * 0.18, (x) => Math.sin(k * x - w * s.t), C.wave, 'wave 1'], [H * 0.42, (x) => s.a2 * Math.sin(k * x - w * s.t - ph), C.violet, 'wave 2'], [H * 0.75, (x) => Math.sin(k * x - w * s.t) + s.a2 * Math.sin(k * x - w * s.t - ph), C.signal, 'resultant']];
      rows.forEach(([y0, f, col, lab]) => {
        D.line(g, 20, y0, W - 20, y0, C.line, 1);
        g.beginPath(); for (let x = 20; x < W - 20; x += 3) { const y = y0 - f(x) * (lab === 'resultant' ? 30 : 26); x === 20 ? g.moveTo(x, y) : g.lineTo(x, y); }
        g.strokeStyle = col; g.lineWidth = 2.2; g.stroke(); D.text(g, lab, 24, y0 - 34, col, 11);
      });
    },
    eq(s) {
      const frac = s.dp % 1, res = Math.sqrt(1 + s.a2 * s.a2 + 2 * s.a2 * Math.cos(2 * Math.PI * s.dp));
      const kind = frac < 0.05 || frac > 0.95 ? { t: R`Path difference $=m\lambda$: constructive, resultant amplitude $=${PS.num(res, 2)}$`, c: 'ok' } : Math.abs(frac - 0.5) < 0.05 ? { t: R`Path difference $=(m+\tfrac12)\lambda$: destructive, resultant amplitude $=${PS.num(res, 2)}$`, c: 'bad' } : { t: R`In between: resultant amplitude $=${PS.num(res, 2)}$`, c: '' };
      return [R`Phase difference $\delta=\dfrac{2\pi}{\lambda}\times\text{path difference}=${PS.num(2 * Math.PI * s.dp, 3)}$ rad`, kind];
    },
  });

  /* 15.3 two-source ripple pattern */
  PS.sim('ripple', {
    title: 'Two-source interference in a ripple tank',
    info: 'Two dippers vibrate in phase. Bright and dark lines fan out where crests meet crests (constructive) and crests meet troughs (destructive). Drag the probe (white ring) to read the path difference.',
    h: 340,
    controls: [{ k: 'd', label: 'Source separation', min: 30, max: 140, step: 2, val: 80, unit: 'px' }, { k: 'lam', label: 'Wavelength', min: 12, max: 50, step: 1, val: 26, unit: 'px' }],
    init(s) { s.probe = null; },
    pointer(s, p) { if (p.type === 'down' || (p.type === 'move' && p.buttons)) s.probe = [p.x, p.y]; },
    tick() {},
    draw(g, s, W, H) {
      const cell = 4, cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      if (!s.off || s.off.width !== cols || s.off.height !== rows) { s.off = document.createElement('canvas'); s.off.width = cols; s.off.height = rows; s.og = s.off.getContext('2d'); s.img = s.og.createImageData(cols, rows); }
      const s1 = [W * 0.12, H / 2 - s.d / 2], s2 = [W * 0.12, H / 2 + s.d / 2], k = (2 * Math.PI) / s.lam, wt = s.t * 5, d = s.img.data;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const px = x * cell, py = y * cell, r1 = Math.hypot(px - s1[0], py - s1[1]), r2 = Math.hypot(px - s2[0], py - s2[1]);
        const v = (Math.sin(k * r1 - wt) + Math.sin(k * r2 - wt)) * 0.5, i = (y * cols + x) * 4, a = (v + 1) / 2;
        d[i] = 14 + 80 * a; d[i + 1] = 21 + 180 * a; d[i + 2] = 38 + 190 * a; d[i + 3] = 255;
      }
      s.og.putImageData(s.img, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(s.off, 0, 0, W, H);
      D.circle(g, s1[0], s1[1], 5, C.signal); D.circle(g, s2[0], s2[1], 5, C.signal);
      const p = s.probe || [W * 0.75, H * 0.35];
      D.circle(g, p[0], p[1], 9, null, '#fff', 2);
      D.line(g, s1[0], s1[1], p[0], p[1], C.fgA(0.35), 1, [4, 4]); D.line(g, s2[0], s2[1], p[0], p[1], C.fgA(0.35), 1, [4, 4]);
      s.pd = Math.abs(Math.hypot(p[0] - s1[0], p[1] - s1[1]) - Math.hypot(p[0] - s2[0], p[1] - s2[1])) / s.lam;
    },
    eq(s) {
      const pd = s.pd || 0, frac = pd % 1;
      return [R`Path difference at probe $=|S_1P-S_2P|=${PS.num(pd, 3)}\,\lambda$`, frac < 0.12 || frac > 0.88 ? { t: 'Constructive: large waves here (antinodal line)', c: 'ok' } : Math.abs(frac - 0.5) < 0.12 ? { t: 'Destructive: almost still water (nodal line)', c: 'bad' } : 'Partly constructive', 'Wider source spacing or shorter wavelength → more, closer lines'];
    },
  });

  /* 15.5 Young's double slit */
  PS.sim('ydse', {
    title: "Young's double slit experiment",
    info: 'Change the wavelength, slit separation and screen distance. The pattern on the screen and the fringe spacing update together. Try white light, and try filling the apparatus with water.',
    h: 330,
    controls: [
      { k: 'lam', label: 'Wavelength λ', min: 400, max: 700, step: 5, val: 600, unit: 'nm' },
      { k: 'd', label: 'Slit separation d', min: 0.1, max: 1, step: 0.01, val: 0.3, unit: 'mm' },
      { k: 'L', label: 'Screen distance L', min: 0.5, max: 3, step: 0.05, val: 1.5, unit: 'm' },
      { k: 'white', type: 'toggle', label: 'White light', val: false },
      { k: 'water', type: 'toggle', label: 'Apparatus in water (n = 1.33)', val: false },
    ],
    draw(g, s, W, H) {
      const n = s.water ? 1.33 : 1, half = 0.012; // half-width of screen shown (m)
      const sx = W * 0.62, sy0 = 20, sh = H - 40;
      // geometry sketch
      const slitX = W * 0.08, lsc = (sx - slitX - 20) / 3;
      const scX = slitX + s.L * lsc;
      D.rect(g, 0, 0, W, H, s.water ? 'rgba(60,120,200,.08)' : null);
      D.rect(g, slitX - 3, sy0, 6, sh, C.fg2);
      const dpx = 10 + s.d * 40;
      g.clearRect(slitX - 3, H / 2 - dpx / 2 - 3, 6, 6); g.clearRect(slitX - 3, H / 2 + dpx / 2 - 3, 6, 6);
      D.line(g, scX, sy0, scX, sy0 + sh, C.fg2, 2);
      D.text(g, 'S₁', slitX - 18, H / 2 - dpx / 2, C.mut, 11); D.text(g, 'S₂', slitX - 18, H / 2 + dpx / 2, C.mut, 11);
      D.line(g, slitX, H - 10, scX, H - 10, C.mut, 1); D.text(g, `L = ${s.L} m`, (slitX + scX) / 2, H - 20, C.mut, 11, 'center');
      // intensity on screen
      const lams = s.white ? [410, 440, 470, 500, 530, 560, 590, 620, 650, 680] : [s.lam];
      for (let py = 0; py < sh; py += 2) {
        const y = (py / sh - 0.5) * 2 * half;
        let r = 0, gg = 0, b = 0;
        lams.forEach((l) => { const lm = (l * 1e-9) / n; const I = Math.cos((Math.PI * s.d * 1e-3 * y) / (lm * s.L)) ** 2; const c = D.wl(l).match(/\d+/g).map(Number); r += c[0] * I; gg += c[1] * I; b += c[2] * I; });
        const k = s.white ? 1.6 / lams.length : 1;
        g.fillStyle = `rgb(${Math.min(255, r * k)},${Math.min(255, gg * k)},${Math.min(255, b * k)})`;
        g.fillRect(sx, sy0 + py, W - sx - 20, 2);
        if (py % 4 === 0 && !s.white) { const I = Math.cos((Math.PI * s.d * 1e-3 * y) / (((s.lam * 1e-9) / n) * s.L)) ** 2; D.circle(g, scX + 4 + I * 30, sy0 + py, 0.9, C.fgA(0.6)); }
      }
      D.text(g, 'central bright fringe', sx + 4, H / 2 - 10, C.bg, 11);
      D.text(g, 'screen view (±12 mm)', sx, 12, C.mut, 11);
    },
    eq(s) {
      const n = s.water ? 1.33 : 1, lm = (s.lam * 1e-9) / n, dy = (lm * s.L) / (s.d * 1e-3);
      return [R`Fringe spacing $\Delta y=\dfrac{\lambda L}{d}=\dfrac{(${PS.sci(lm)})(${s.L})}{${PS.sci(s.d * 1e-3)}}=${PS.num(dy * 1000, 3)}$ mm`, R`Bright fringes at $y_m=\dfrac{m\lambda L}{d}$, dark at $y_m=\left(m+\tfrac12\right)\dfrac{\lambda L}{d}$`, s.water ? { t: R`In water $\lambda'=\lambda/n$, so fringes get closer by a factor 1.33`, c: 'hi' } : s.white ? { t: 'White light: white centre, coloured fringes (violet inside, red outside) that soon blur out', c: 'hi' } : ''];
    },
  });

  /* 15.6 thin film colours */
  PS.sim('thinfilm', {
    title: 'Why a soap film is coloured',
    info: 'A vertical soap film drains, so it is thin at the top and thick at the bottom. At each thickness some colours reflect constructively. Pick a thickness with the slider to see which wavelengths are reinforced.',
    h: 330,
    controls: [{ k: 't', label: 'Film thickness at the probe', min: 0, max: 900, step: 5, val: 300, unit: 'nm' }, { k: 'n', label: 'Refractive index of film', min: 1.2, max: 1.6, step: 0.01, val: 1.33 }],
    draw(g, s, W, H) {
      const fx = 30, fw = W * 0.34, fy = 20, fh = H - 40;
      const colourAt = (t) => { let r = 0, gg = 0, b = 0; for (let l = 400; l <= 700; l += 15) { const I = Math.sin((2 * Math.PI * s.n * t) / l) ** 2; const c = D.wl(l).match(/\d+/g).map(Number); r += c[0] * I; gg += c[1] * I; b += c[2] * I; } const k = 1.9 / 21; return [Math.min(255, r * k), Math.min(255, gg * k), Math.min(255, b * k)]; };
      for (let py = 0; py < fh; py += 2) { const t = 900 * Math.pow(py / fh, 1.4); const c = colourAt(t); g.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; g.fillRect(fx, fy + py, fw, 2); }
      D.rect(g, fx, fy, fw, fh, null, C.line2, 2, 4);
      const pyy = fy + fh * Math.pow(s.t / 900, 1 / 1.4);
      D.line(g, fx - 8, pyy, fx + fw + 8, pyy, '#fff', 1.5); D.text(g, `${s.t} nm`, fx + fw + 12, pyy, C.fg2, 11);
      D.text(g, 'thin (top): black', fx, fy - 8, C.mut, 11);
      // reflectance graph
      const m = D.axes(g, { x: W * 0.46, y: 30, w: W * 0.5, h: H - 74 }, [400, 700], [0, 1.05], { xl: 'wavelength (nm)', title: 'reflected intensity at the probe' });
      for (let l = 400; l <= 700; l += 3) { const I = Math.sin((2 * Math.PI * s.n * s.t) / l) ** 2; D.line(g, m.X(l), m.Y(0), m.X(l), m.Y(I), D.wl(l, 0.9), 3); }
      [400, 500, 600, 700].forEach((l) => D.text(g, l, m.X(l), H - 30, C.mut, 10, 'center'));
    },
    eq(s) {
      const strong = []; for (let m = 0; m < 6; m++) { const l = (2 * s.n * s.t) / (m + 0.5); if (l >= 400 && l <= 700) strong.push(Math.round(l)); }
      return [R`Path difference $=2nt$ plus a half-wave shift on reflection from the denser film`, R`Bright reflection when $2nt=\left(m+\tfrac12\right)\lambda$`, { t: strong.length ? `Reinforced here: ${strong.join(' nm, ')} nm` : (s.t < 60 ? 'Too thin: every colour cancels, the film looks black' : 'No visible wavelength is strongly reinforced'), c: 'hi' }];
    },
  });

  /* 15.9 Bragg diffraction */
  PS.sim('bragg', {
    title: "Bragg's law: X-rays reflecting off crystal planes",
    info: 'X-rays reflect from successive layers of atoms. The lower ray travels an extra 2d sinθ. When that equals a whole number of wavelengths, the reflections reinforce and a strong beam appears.',
    h: 330,
    controls: [{ k: 'th', label: 'Glancing angle θ', min: 3, max: 80, step: 0.2, val: 15.8, unit: '°' }, { k: 'd', label: 'Plane spacing d', min: 0.15, max: 0.4, step: 0.005, val: 0.282, unit: 'nm' }, { k: 'lam', label: 'X-ray wavelength λ', min: 0.05, max: 0.25, step: 0.001, val: 0.154, unit: 'nm' }],
    draw(g, s, W, H) {
      const th = (s.th * Math.PI) / 180, lx = W * 0.05, lw = W * 0.55, dpx = 30 + (s.d - 0.15) * 160, top = H * 0.42;
      for (let r = 0; r < 4; r++) for (let x = lx; x < lx + lw; x += 22) D.circle(g, x + (r % 2) * 11, top + r * dpx, 4, C.violetA(0.7));
      for (let r = 0; r < 4; r++) D.line(g, lx, top + r * dpx, lx + lw, top + r * dpx, C.violetA(0.25), 1);
      const cx = lx + lw / 2;
      [0, 1].forEach((r) => {
        const y = top + r * dpx, len = 150;
        D.line(g, cx - len * Math.cos(th), y - len * Math.sin(th) - r * 0, cx, y, C.wave, 2);
        D.arrow(g, cx, y, cx + len * Math.cos(th), y - len * Math.sin(th), C.wave, 2);
      });
      g.beginPath(); g.arc(cx, top, 40, Math.PI, Math.PI + th); g.strokeStyle = C.signal; g.stroke(); D.text(g, 'θ', cx - 50, top - 10, C.signal, 13);
      D.text(g, 'd', cx + 8, top + dpx / 2, C.fg2, 12);
      // intensity vs angle
      const m = D.axes(g, { x: W * 0.66, y: 30, w: W * 0.31, h: H - 74 }, [0, 90], [0, 1.1], { xl: 'θ (°)', title: 'reflected intensity' });
      D.plot(g, m, (a) => { const pd = (2 * s.d * Math.sin((a * Math.PI) / 180)) / s.lam; const f = pd - Math.round(pd); return Math.round(pd) >= 1 ? Math.exp(-f * f * 300) : 0; }, [0.5, 90], C.signal, 2, 600);
      D.line(g, m.X(s.th), m.Y(0), m.X(s.th), m.Y(1.1), C.fgA(0.4), 1, [3, 3]);
    },
    eq(s) {
      const pd = 2 * s.d * Math.sin((s.th * Math.PI) / 180), ratio = pd / s.lam, near = Math.abs(ratio - Math.round(ratio)) < 0.03 && Math.round(ratio) >= 1;
      return [R`Extra path $=2d\sin\theta=${PS.num(pd, 4)}$ nm $=${PS.num(ratio, 3)}\,\lambda$`, { t: near ? R`Bragg condition met: $2d\sin\theta=${Math.round(ratio)}\lambda$, strong reflection (order ${Math.round(ratio)})` : 'Not a whole number of wavelengths: reflections cancel', c: near ? 'ok' : 'bad' }];
    },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(15, [
    {
      id: '15.1', mins: 8,
      hook: R`Drop a stone in a pond and rings spread out. Each ring is a wavefront. This simple idea is the language of the whole chapter.`,
      body: R`
<h2>Wavefront</h2>
<p>When waves spread out from a source, all the points that the disturbance reaches at the same time vibrate in step. A surface (or line, in 2-D) joining all points that are vibrating <b>in the same phase</b> is called a <b>wavefront</b>. The crests of ripples on a pond are wavefronts.</p>
<p>A line drawn perpendicular to the wavefronts, in the direction the wave travels, is a <b>ray</b>. So the "rays" of ray optics are simply the directions in which wavefronts move.</p>

<h2>Types of wavefront</h2>
<ul>
<li><b>Spherical wavefront:</b> produced by a point source in three dimensions. Wavefronts are concentric spheres; rays spread out radially (diverging).</li>
<li><b>Cylindrical wavefront:</b> produced by a line source such as a slit or a tube light.</li>
<li><b>Plane wavefront:</b> very far from a source, a small part of a huge sphere is practically flat. Light from the Sun or a distant star reaches us as plane wavefronts with parallel rays. A convex lens with a point source at its focus also produces plane wavefronts.</li>
</ul>

<div data-sim="wavefront"></div>

<p>The distance between two consecutive wavefronts of the same phase (crest to crest) is one wavelength $\lambda$. All points on a wavefront have the same phase, so the phase difference between any two of them is zero.</p>`,
      exam: ['Define wavefront and ray; name the three types with their sources.', 'CRQ 15.1: draw rays and wavefronts for the same light to show the two descriptions are linked (rays ⟂ wavefronts).'],
      check: [
        { q: 'A wavefront is a surface joining points that have the same', o: ['amplitude', 'phase', 'speed', 'frequency only'], a: 1, why: 'All points on a wavefront vibrate in phase.' },
        { q: 'Light from a distant star reaches Earth as', o: ['spherical wavefronts', 'plane wavefronts', 'cylindrical wavefronts', 'no wavefronts'], a: 1, why: 'Far from the source a small patch of the sphere is effectively flat.' },
        { q: 'The angle between a ray and its wavefront is', o: ['0°', '45°', '90°', '180°'], a: 2, why: 'Rays are perpendicular to wavefronts.' },
      ],
    },
    {
      id: '15.2', mins: 12,
      hook: R`If you know where a wavefront is now, where will it be a moment later? Christiaan Huygens answered in 1678 with a construction you can do with a compass.`,
      body: R`
<h2>Huygens' principle</h2>
<p>Huygens' principle has two parts:</p>
<ol>
<li><b>Every point on a wavefront acts as a source of secondary spherical wavelets</b>, which spread out with the same speed as the wave.</li>
<li><b>The new position of the wavefront</b> after a time $t$ is the surface that touches (is tangent to) all these secondary wavelets. It is called the <b>envelope</b> of the wavelets.</li>
</ol>
<p>To use it: mark several points on the present wavefront, draw a circle of radius $vt$ (where $v$ is the wave speed) round each, and draw the common tangent in the forward direction. A plane wavefront stays plane; a spherical one stays spherical and grows.</p>

<div data-sim="huygens"></div>

<h2>What it explains</h2>
<ul>
<li><b>Reflection and refraction:</b> using wavelets with different speeds in two media, Huygens' construction gives the laws of reflection and Snell's law.</li>
<li><b>Diffraction:</b> when a wavefront passes through a gap, only the wavelets from the gap continue. At the edges there is nothing to cancel the sideways part of the edge wavelets, so the wave spreads into the "shadow" region. Spreading is greatest when the gap is about the same size as the wavelength.</li>
</ul>

<h3>Diffraction: why sound bends round corners but light does not seem to</h3>
<p>Diffraction is noticeable only when the opening or obstacle is comparable to the wavelength. Sound has wavelengths from centimetres to metres, similar to doors and windows, so you can hear someone round a corner. Water waves in a ripple tank have wavelengths of a few centimetres, so they spread visibly through gaps of a few centimetres; narrowing the gap increases the spreading. Light's wavelength is about $5\times10^{-7}$ m, far smaller than everyday openings, so light diffraction is only seen with very narrow slits or sharp edges. It is the wavelength that matters, not the speed of the wave.</p>

<div class="callout idea"><span class="ct">Does it work for sound and water?</span><p>Yes. Huygens' principle applies to every kind of wave that spreads through a medium or space: sound, water waves, light and other electromagnetic waves.</p></div>`,
      keyEq: [],
      exam: ["State Huygens' principle in its two parts; be ready to draw the construction for plane and spherical wavefronts.", 'SAQ 15.1: Huygens\' principle applies to sound and water waves too.', 'MCQ: diffraction increases as the gap is made narrower (closer to λ).'],
      check: [
        { q: "According to Huygens' principle, each point on a wavefront", o: ['stops vibrating', 'acts as a source of secondary wavelets', 'reflects the wave backwards', 'emits a ray only'], a: 1, why: 'Secondary wavelets spread with the wave speed; their envelope is the new wavefront.' },
        { q: 'Water waves pass through a gap in a barrier. Diffraction increases if', o: ['the gap is made wider', 'the frequency is increased', 'the gap is made narrower', 'the wavelength is reduced'], a: 2, why: 'Diffraction is strongest when the gap is comparable to the wavelength.' },
        { q: 'We hear sound round a corner but cannot see round it because', o: ['light travels faster than sound', 'sound wavelengths are comparable to door sizes, light wavelengths are far smaller', 'light is not a wave', 'sound is a transverse wave'], a: 1, why: 'Diffraction depends on wavelength compared with the opening, not on speed.' },
      ],
    },
    {
      id: '15.3', mins: 13,
      hook: R`Two torches shone on a wall never make light and dark stripes. Two loudspeakers playing the same note do make loud and quiet spots. The difference is a single word: coherence.`,
      body: R`
<h2>Principle of superposition</h2>
<p>When two or more waves overlap at a point, the resultant displacement is the vector sum of their individual displacements. After passing through each other, each wave continues unchanged.</p>

<h2>Interference</h2>
<p><b>Interference</b> is the effect produced when two waves of the same frequency overlap, giving regions of increased amplitude and regions of reduced amplitude.</p>
<ul>
<li><b>Constructive interference:</b> crest meets crest (waves in phase). Resultant amplitude is the sum; light gives a bright fringe. Condition: path difference $=m\lambda$, $m=0,1,2,\dots$</li>
<li><b>Destructive interference:</b> crest meets trough (waves in antiphase). Resultant amplitude is the difference (zero for equal amplitudes); light gives a dark fringe. Condition: path difference $=\left(m+\tfrac12\right)\lambda$.</li>
</ul>
<p>Path difference and phase difference are linked by $\delta=\dfrac{2\pi}{\lambda}\times(\text{path difference})$.</p>

<div data-sim="superpose"></div>

<h2>Conditions for a steady interference pattern</h2>
<ol>
<li><b>The sources must be coherent:</b> same frequency (wavelength) and a constant phase difference.</li>
<li>The waves should have (nearly) equal amplitudes, so dark fringes are really dark.</li>
<li>The sources should be narrow and close together, and the waves must be of the same type (e.g. both light, both sound).</li>
<li>For a clear pattern with light, the light should be monochromatic (one wavelength).</li>
</ol>

<h3>Why two lamps or car headlights do not interfere</h3>
<p>A lamp's light comes from billions of atoms emitting short bursts at random. The phase of the light changes randomly about $10^{8}$ times a second. Light from two separate lamps therefore has a constantly changing phase difference: the bright and dark spots move about far too fast to see, and we only see uniform illumination. The sources are <b>not coherent</b>. To get coherent sources for light we split light from one source into two, as Young did with two slits.</p>

<div data-sim="ripple"></div>

<h3>Interference of sound</h3>
<p>Two loudspeakers connected to the same signal generator are coherent sound sources. Walking along a line in front of them you hear the sound alternately loud and quiet. It is the sound version of Young's experiment. The arrangement is similar to the double slit for light, but with much larger spacing because sound wavelengths are much longer (about 0.3 m to 3 m compared with about $5\times10^{-7}$ m).</p>`,
      keyEq: [[R`\Delta=m\lambda`, 'constructive (bright)'], [R`\Delta=\left(m+\tfrac12\right)\lambda`, 'destructive (dark)'], [R`\delta=\tfrac{2\pi}{\lambda}\Delta`, 'phase difference from path difference']],
      exam: ['MCQ 15.1: no pattern from two lamps because the light is not coherent.', 'MCQ 15.4: equal amplitude is NOT a strict necessity; coherence, same type of wave are.', 'SAQ 15.2: headlights do not give interference (incoherent).', 'SAQ 15.5: compare double-slit arrangements for light and sound.'],
      check: [
        { q: 'Two sources are coherent if they have', o: ['the same amplitude only', 'the same frequency and a constant phase difference', 'the same intensity', 'different frequencies'], a: 1, why: 'Coherence means a fixed phase relationship at the same frequency.' },
        { q: 'Destructive interference occurs when the path difference is', o: ['mλ', '(m + ½)λ', '2mλ', 'zero'], a: 1, why: 'Half-wavelength differences bring crest onto trough.' },
        { q: 'No interference pattern is seen from two separate bulbs because', o: ['their amplitudes differ', 'their light is not coherent', 'they are not point sources', 'their light is white'], a: 1, why: 'Their phase difference changes randomly and rapidly.' },
      ],
    },
    { id: '15.4', body: R`<p>Microwaves (wavelength a few cm) from one transmitter passing through two slits in a metal plate produce maxima and minima that a receiver can detect, exactly like Young's experiment but on a scale you can measure with a ruler. A nice confirmation that microwaves are electromagnetic waves, but removed from the exam.</p>` },
    {
      id: '15.5', mins: 16,
      hook: R`In 1801 Thomas Young passed light through two narrow slits and saw a row of bright and dark stripes. It was the experiment that convinced the world light is a wave.`,
      body: R`
<h2>The arrangement</h2>
<p>Monochromatic light from a narrow slit $S$ falls on two very narrow, close parallel slits $S_1$ and $S_2$. Because both are lit by the same wavefront from $S$, they act as <b>coherent sources</b>. Light from them overlaps on a screen a distance $L$ away and produces equally spaced bright and dark bands called <b>fringes</b>.</p>

<div data-sim="ydse"></div>

<h2>Derivation of fringe spacing</h2>
<div class="deriv">
<div class="step"><b>Path difference.</b> Consider a point $P$ on the screen at distance $y$ from the centre $O$. The slits are separated by $d$. Drop a perpendicular from $S_1$ to $S_2P$. The path difference is $S_2P-S_1P=d\sin\theta$, where $\theta$ is the angle of $P$ from the central line.</div>
<div class="step"><b>Small angles.</b> $L\gg y$, so $\theta$ is small and $\sin\theta\approx\tan\theta=\dfrac{y}{L}$. Path difference $=\dfrac{dy}{L}$.</div>
<div class="step"><b>Bright fringes.</b> Constructive when path difference $=m\lambda$:
$$\frac{dy_m}{L}=m\lambda\Rightarrow y_m=\frac{m\lambda L}{d},\quad m=0,1,2,\dots$$</div>
<div class="step"><b>Dark fringes.</b> Destructive when path difference $=\left(m+\tfrac12\right)\lambda$:
$$y_m=\left(m+\tfrac12\right)\frac{\lambda L}{d}$$</div>
<div class="step"><b>Fringe spacing.</b> The distance between two consecutive bright (or dark) fringes:
$$\Delta y=y_{m+1}-y_m=\frac{\lambda L}{d}$$</div>
</div>

<h3>Reading the formula</h3>
<ul>
<li>Longer wavelength (red rather than blue) → wider fringes.</li>
<li>Screen farther away → wider fringes.</li>
<li>Slits closer together → wider fringes. If $d$ and $L$ are both doubled, $\Delta y$ is unchanged.</li>
<li>All fringes are equally spaced and (for narrow slits) equally bright.</li>
<li>In water, the wavelength becomes $\lambda/n$, so the fringes move closer together.</li>
<li>If one slit is made narrower, it lets less light through. The dark fringes are no longer completely dark (unequal amplitudes) and the bright ones dimmer, but the fringe width is unchanged.</li>
<li>With white light: the centre ($m=0$) is white because every colour has zero path difference there; the other fringes are coloured, violet nearer the centre and red outside, and soon overlap into a blur.</li>
</ul>

<div class="example"><div class="ex-q"><b>Worked example (book NP 15.3).</b> Light of wavelength 450 nm falls on a pair of slits. On a screen 1.80 m away, the distance between dark fringes is 3.90 mm. What is the slit separation?</div>
<details><summary>Show solution</summary><div class="ex-a">$$d=\frac{\lambda L}{\Delta y}=\frac{450\times10^{-9}\times1.80}{3.90\times10^{-3}}=2.08\times10^{-4}\ \text{m}=0.208\ \text{mm}$$</div></details></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> In a Young's experiment, $d=0.5$ mm, $L=1.2$ m and the 4th bright fringe is 5.6 mm from the centre. Find $\lambda$.</div>
<details><summary>Show solution</summary><div class="ex-a">$$\lambda=\frac{y_m d}{mL}=\frac{5.6\times10^{-3}\times0.5\times10^{-3}}{4\times1.2}=5.83\times10^{-7}\ \text{m}=583\ \text{nm}$$</div></details></div>`,
      keyEq: [[R`y_m=\frac{m\lambda L}{d}`, 'bright fringes'], [R`y_m=\left(m+\tfrac12\right)\frac{\lambda L}{d}`, 'dark fringes'], [R`\Delta y=\frac{\lambda L}{d}`, 'fringe spacing']],
      exam: [R`Long question: describe Young's experiment and derive $\Delta y=\lambda L/d$ with a labelled diagram.`, 'Numericals NP 15.1 to 15.4 all use Δy = λL/d or y = mλL/d.', 'SAQ 15.4 (in water), CRQ 15.2 (red and blue filters on the two slits: no stable pattern because the two lights have different frequencies, so not coherent), CRQ 15.3 (narrowing one slit).'],
      check: [
        { q: "In Young's experiment, the fringe spacing increases if", o: ['the slits are moved farther apart', 'the screen is moved closer', 'light of longer wavelength is used', 'the apparatus is put in water'], a: 2, why: 'Δy = λL/d.' },
        { q: 'If both d and L are doubled, the fringe spacing', o: ['halves', 'stays the same', 'doubles', 'becomes four times'], a: 1, why: 'Δy = λ(2L)/(2d) = λL/d.' },
        { q: "With white light in Young's experiment the central fringe is", o: ['dark', 'red', 'white', 'violet'], a: 2, why: 'Zero path difference for every wavelength, so all colours reinforce.' },
      ],
    },
    {
      id: '15.6', mins: 12,
      hook: R`A soap bubble is colourless soap and water, yet it shimmers in every colour. The colours are made by light interfering with itself inside a film thinner than a micrometre.`,
      body: R`
<h2>How a thin film makes two coherent beams</h2>
<p>When light falls on a thin transparent film (soap, oil on water), part of it reflects from the <b>top surface</b> and part enters the film and reflects from the <b>bottom surface</b>. These two reflected beams come from the same incident wave, so they are coherent, and they interfere.</p>

<h2>Path difference</h2>
<p>For light falling nearly perpendicularly on a film of thickness $t$ and refractive index $n$, the second beam travels an extra distance $2t$ inside the film. Since light is slower in the film, the equivalent extra path in air (the optical path) is $2nt$.</p>
<p>There is one more effect: light reflecting from a <b>denser</b> medium (air → film) undergoes a phase change of $\pi$, equivalent to an extra half wavelength. Reflection at the bottom surface (film → air, towards a rarer medium) has no such change. So:</p>
<ul>
<li>Bright (constructive) reflection: $2nt=\left(m+\tfrac12\right)\lambda$</li>
<li>Dark (destructive) reflection: $2nt=m\lambda$</li>
</ul>

<div data-sim="thinfilm"></div>

<h3>Why the colours</h3>
<p>White light contains all wavelengths. At a given thickness, some wavelengths satisfy the bright condition and others the dark one, so the reflected light is missing some colours and we see the rest. As the thickness varies across the film (a soap film drains and is thinner at the top), different colours are reinforced at different places, giving coloured bands. Where the film becomes extremely thin ($t\ll\lambda$), the half-wave shift makes every colour cancel and the film looks black just before it bursts.</p>

<h3>Why not on window glass?</h3>
<p>A window pane is several millimetres thick, thousands of wavelengths. The path difference is so large that the light's coherence is lost and the bright/dark conditions for different colours alternate so rapidly that they average out to white. Interference colours need films about as thin as a wavelength.</p>

<div class="callout idea"><span class="ct">Uses</span><p>Anti-reflection coatings on camera lenses and spectacles are thin films chosen so reflected light cancels. Oil slicks on wet roads, the colours of peacock feathers and some butterfly wings are thin-film interference too.</p></div>

<div class="example"><div class="ex-q"><b>Worked example.</b> Find the smallest thickness of a soap film ($n=1.33$) that strongly reflects light of wavelength 532 nm at normal incidence.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>Bright: $2nt=\left(m+\tfrac12\right)\lambda$; smallest for $m=0$:</p>$$t=\frac{\lambda}{4n}=\frac{532}{4\times1.33}=100\ \text{nm}$$</div></details></div>`,
      keyEq: [[R`2nt=\left(m+\tfrac12\right)\lambda`, 'bright reflected (with half-wave shift)'], [R`2nt=m\lambda`, 'dark reflected']],
      exam: ['MCQ 15.5: colours of soap bubbles are due to interference in thin films.', 'SAQ 15.3: interference seen on soap bubbles but not on window glass (glass too thick).'],
      check: [
        { q: 'The colours of a soap bubble are due to', o: ['reflection only', 'refraction only', 'interference in a thin film', 'diffraction'], a: 2, why: 'Light reflected from the two surfaces of the film interferes.' },
        { q: 'A soap film looks black just before it bursts because', o: ['it absorbs all light', 'it is so thin that the reflected beams cancel', 'it becomes opaque', 'light passes straight through without reflecting'], a: 1, why: 'Path difference → 0, and the half-wave shift makes the two reflections destructive for all colours.' },
      ],
    },
    { id: '15.7', body: R`<p>A convex lens resting on flat glass traps a wedge of air whose thickness increases outward from the contact point. Thin-film interference in this air wedge gives concentric bright and dark rings (Newton's rings), with a dark spot at the centre because of the half-wave shift at zero thickness. It is the same physics as topic 15.6, but the topic is not examined.</p>` },
    { id: '15.8', body: R`<p>A diffraction grating has thousands of equally spaced slits. Light from all of them interferes, giving very sharp, bright maxima at angles where $d\sin\theta=n\lambda$. Gratings are used in spectrometers to measure wavelengths precisely. The topic has been removed from the exam, but notice that the same equation, with "d" meaning a spacing and a whole number of wavelengths, reappears in Bragg's law (topic 15.9).</p>` },
    {
      id: '15.9', mins: 12,
      hook: R`X-rays have wavelengths so short (about 0.1 nm) that no slit we can cut will diffract them. But the rows of atoms in a crystal are spaced about that far apart. Nature built the grating for us.`,
      body: R`
<h2>Crystals as natural three-dimensional gratings</h2>
<p>In a crystal, atoms are arranged in regular layers called <b>crystal (atomic) planes</b>, separated by a spacing $d$ of the order of $10^{-10}$ m. This is comparable to X-ray wavelengths, so a crystal diffracts X-rays. The idea came from Max von Laue (1912); W.H. and W.L. Bragg turned it into a simple law.</p>

<h2>Derivation of Bragg's law</h2>
<div class="deriv">
<div class="step"><b>Set-up.</b> A parallel beam of X-rays of wavelength $\lambda$ strikes a set of parallel planes at a glancing angle $\theta$ (measured from the plane, not from the normal). Each atom scatters some X-rays; the reflections from one plane combine as if reflected by a mirror at the same angle $\theta$.</div>
<div class="step"><b>Extra path.</b> Ray 2 reflects from the plane below ray 1. It travels an extra distance on the way in and the same on the way out. Each extra piece is $d\sin\theta$ (from the right-angled triangles formed by dropping perpendiculars from the upper reflection point). Total extra path $=2d\sin\theta$.</div>
<div class="step"><b>Condition for reinforcement.</b> The reflected rays are in phase, giving a strong reflected beam, when the path difference is a whole number of wavelengths:
$$\boxed{2d\sin\theta=n\lambda},\qquad n=1,2,3,\dots$$
This is <b>Bragg's law</b>. At other angles reflections from the many planes cancel.</div>
</div>
<p>The path difference is the key to the derivation: Bragg's law is just the "path difference $=n\lambda$" condition for constructive interference, applied to rays reflecting from successive planes.</p>

<div data-sim="bragg"></div>

<h2>Uses</h2>
<ul>
<li>If $\lambda$ is known, measuring $\theta$ gives the spacing $d$: <b>X-ray crystallography</b> determines how atoms are arranged in crystals, metals, minerals and drugs.</li>
<li>If $d$ is known, measuring $\theta$ gives $\lambda$: an X-ray spectrometer.</li>
<li>X-ray diffraction of DNA fibres (Rosalind Franklin's photographs) revealed its double-helix structure. The structures of proteins, enzymes and viruses are found this way.</li>
</ul>

<div class="example"><div class="ex-q"><b>Worked example.</b> X-rays of wavelength 0.154 nm are reflected from a crystal. The first-order Bragg reflection occurs at $\theta=15.8^\circ$. Find the plane spacing.</div>
<details><summary>Show solution</summary><div class="ex-a">$$d=\frac{n\lambda}{2\sin\theta}=\frac{1\times0.154\times10^{-9}}{2\sin15.8^\circ}=2.83\times10^{-10}\ \text{m}$$<p>(That is the spacing in a rock-salt crystal.)</p></div></details></div>`,
      keyEq: [[R`2d\sin\theta=n\lambda`, "Bragg's law"]],
      exam: ["Long question: derive Bragg's law with a diagram showing two planes, the glancing angle and the extra path.", 'CRQ 15.5: the significance of path difference in deriving Bragg\'s equation: reinforcement happens only when the extra path 2d sin θ is a whole number of wavelengths.'],
      check: [
        { q: "In Bragg's law, θ is the angle between the X-ray beam and", o: ['the normal to the planes', 'the crystal planes', 'the detector', 'the vertical'], a: 1, why: 'θ is the glancing angle, measured from the planes.' },
        { q: 'Crystals can diffract X-rays but not visible light because', o: ['X-rays travel faster', 'atomic plane spacing is comparable to X-ray wavelengths', 'visible light is not a wave', 'crystals are opaque'], a: 1, why: 'd ≈ 10⁻¹⁰ m ≈ λ of X-rays, while visible λ is ~5000 times larger.' },
        { q: R`For first-order reflection, $2d\sin\theta=$`, o: ['λ/2', 'λ', '2λ', '0'], a: 1, why: 'n = 1.' },
      ],
    },
  ]);

  PS.addFormulas(15, [
    { name: 'Constructive interference', tex: R`\Delta=m\lambda`, topic: '15.3' },
    { name: 'Destructive interference', tex: R`\Delta=\left(m+\tfrac12\right)\lambda`, topic: '15.3' },
    { name: 'Bright fringe position', tex: R`y_m=\dfrac{m\lambda L}{d}`, topic: '15.5' },
    { name: 'Fringe spacing', tex: R`\Delta y=\dfrac{\lambda L}{d}`, topic: '15.5' },
    { name: 'Thin film, bright (reflected)', tex: R`2nt=\left(m+\tfrac12\right)\lambda`, topic: '15.6' },
    { name: "Bragg's law", tex: R`2d\sin\theta=n\lambda`, topic: '15.9' },
  ]);
})();
