/* Chapter 21 — Space and Environment */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw, K = PS.K;
  PS.chapter(21).intro = R`<p>How do we know how far away a galaxy is, how hot a star's surface is, or how big a star is, when all we can do is look at its light? This chapter answers with a handful of beautiful laws. Then it turns the same physics on our own planet: how sunlight drives the air, the oceans and the climate.</p>`;
  const LSUN = 3.85e26, RSUN = 6.96e8;

  PS.sim('flux', {
    title: 'Inverse-square law: light spreads over bigger spheres',
    info: 'A star pours out power L in every direction. At distance d that power is spread over a sphere of area 4πd². Move the detector out and watch the flux fall with the square of distance.',
    h: 310,
    controls: [{ k: 'L', label: 'Luminosity (× Sun)', min: 0.1, max: 10, step: 0.1, val: 1 }, { k: 'd', label: 'Distance (AU)', min: 0.3, max: 3, step: 0.05, val: 1 }],
    tick() {},
    draw(g, s, W, H) {
      const cx = W * 0.14, cy = H / 2, sc = (W * 0.6) / 3;
      const grd = g.createRadialGradient(cx, cy, 2, cx, cy, 26 + s.L * 2); grd.addColorStop(0, '#FFF6D0'); grd.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = grd; g.beginPath(); g.arc(cx, cy, 26 + s.L * 2, 0, 6.283); g.fill();
      [1, 2, 3].forEach((r) => { g.beginPath(); g.arc(cx, cy, r * sc, -0.6, 0.6); g.strokeStyle = C.line2; g.lineWidth = 1; g.stroke(); D.text(g, `${r} AU`, cx + r * sc, cy - Math.sin(0.6) * r * sc - 8, C.mut, 10, 'center'); });
      for (let k = -4; k <= 4; k++) { const a = k * 0.12; D.line(g, cx, cy, cx + 3.2 * sc * Math.cos(a), cy + 3.2 * sc * Math.sin(a), C.signalA(0.25), 1); }
      const dx = cx + s.d * sc, hh = 0.12 * 2 * s.d * sc;
      D.rect(g, dx - 4, cy - 14, 8, 28, C.wave);
      g.beginPath(); g.arc(cx, cy, s.d * sc, -0.12, 0.12); g.strokeStyle = C.wave; g.lineWidth = 3; g.stroke();
      const F = (s.L * LSUN) / (4 * Math.PI * (s.d * 1.496e11) ** 2);
      const bx = W * 0.82, bh = H - 70; D.rect(g, bx, 30, 40, bh, null, C.line2, 1, 4); const f = Math.min(1, F / 15000); D.rect(g, bx, 30 + bh * (1 - f), 40, bh * f, C.signal, null, 0, 4); D.text(g, 'flux', bx + 20, H - 22, C.signal, 11, 'center');
    },
    eq(s) { const L = s.L * LSUN, d = s.d * 1.496e11, F = L / (4 * Math.PI * d * d); return [R`$F=\dfrac{L}{4\pi d^2}=\dfrac{${PS.sci(L)}}{4\pi(${PS.sci(d)})^2}=${PS.sci(F)}$ W m$^{-2}$`, { t: 'Double the distance → flux falls to one quarter. At 1 AU from the Sun F ≈ 1.37 kW m⁻² (the solar constant)', c: 'hi' }]; },
  });

  PS.sim('candle', {
    title: 'Measure a galaxy\'s distance with a standard candle',
    info: 'A type Ia supernova always peaks at the same luminosity, about 10³⁶ W. Read the flux your telescope measures (slider) and the inverse-square law gives the distance.',
    h: 290,
    controls: [{ k: 'lF', label: 'Measured flux (log₁₀ W m⁻²)', min: -15, max: -9, step: 0.05, val: -12.3 }, { k: 'type', label: 'Standard candle', type: 'select', options: [['sn', 'Type Ia supernova (L ≈ 1.0 × 10³⁶ W)'], ['ceph', 'Cepheid variable (L ≈ 4 × 10³⁰ W)']], val: 'sn' }],
    draw(g, s, W, H) {
      const L = s.type === 'sn' ? 1e36 : 4e30, F = Math.pow(10, s.lF), d = Math.sqrt(L / (4 * Math.PI * F)); s.d = d; s.L = L; s.F = F;
      const ly = d / 9.46e15, x = PS.clamp(Math.log10(ly) - 3, 0, 8) / 8;
      D.line(g, 30, H / 2, W - 30, H / 2, C.line2, 1);
      ['1 kly', '10 kly', '100 kly', '1 Mly', '10 Mly', '100 Mly', '1 Gly', '10 Gly'].forEach((n, i) => { const px = 30 + ((i + 0.0) / 7.5) * (W - 60); D.line(g, px, H / 2 - 6, px, H / 2 + 6, C.mut, 1); D.text(g, n, px, H / 2 + 20, C.mut, 10, 'center'); });
      D.circle(g, 30, H / 2, 8, C.wave); D.text(g, 'Earth', 30, H / 2 - 18, C.wave, 11, 'center');
      const gx = 30 + x * (W - 60) * (8 / 7.5);
      const b = 10 + 10 * Math.max(0, (-s.lF - 9) / 6); D.circle(g, gx, H / 2, b, C.violetA(0.35)); D.circle(g, gx, H / 2, 4, '#FFF3C4');
      D.text(g, s.type === 'sn' ? 'galaxy with supernova' : 'Cepheid', gx, H / 2 - b - 10, C.fg2, 11, 'center');
    },
    eq(s) { return [R`$d=\sqrt{\dfrac{L}{4\pi F}}=\sqrt{\dfrac{${PS.sci(s.L)}}{4\pi(${PS.sci(s.F)})}}=${PS.sci(s.d)}$ m`, { t: R`$=${PS.sci(s.d / 9.46e15)}$ light-years. Fainter (smaller F) → farther away`, c: 'hi' }]; },
  });

  PS.sim('blackbody', {
    title: 'Blackbody curves: Wien and Stefan in one picture',
    info: 'Change the star\'s surface temperature. The peak moves to shorter wavelength as it gets hotter (Wien), and the area under the curve, the total power, grows as T⁴ (Stefan–Boltzmann). The swatch shows the star\'s colour.',
    h: 330,
    controls: [{ k: 'T', label: 'Surface temperature T', min: 2500, max: 12000, step: 100, val: 5800, unit: 'K' }, { k: 'sun', type: 'toggle', label: 'Show the Sun (5800 K) for comparison', val: true }],
    draw(g, s, W, H) {
      const planck = (l, T) => { const lm = l * 1e-9; return (2 * K.h * K.c * K.c) / Math.pow(lm, 5) / (Math.exp((K.h * K.c) / (lm * 1.381e-23 * T)) - 1); };
      const ymax = planck(2.898e6 / 12000, 12000) * 0.25;
      const m = D.axes(g, { x: 50, y: 26, w: W * 0.66, h: H - 66 }, [0, 3000], [0, Math.max(planck(2.898e6 / s.T, s.T), planck(500, 5800)) * 1.1], { xl: 'wavelength (nm)', yl: 'intensity' });
      for (let l = 380; l < 750; l += 4) { g.fillStyle = D.wl(l, 0.18); g.fillRect(m.X(l), 26, m.X(l + 4) - m.X(l), H - 66); }
      if (s.sun) D.plot(g, m, (l) => planck(l, 5800), [10, 3000], C.mut, 1.4, 300, [4, 4]);
      D.plot(g, m, (l) => planck(l, s.T), [10, 3000], C.signal, 2.4, 300);
      const lp = 2.898e6 / s.T; D.line(g, m.X(lp), m.Y(0), m.X(lp), m.Y(planck(lp, s.T)), C.leaf, 1.2, [3, 3]); D.text(g, 'λmax', m.X(lp) + 4, m.Y(planck(lp, s.T)) - 8, C.leaf, 11);
      // colour swatch (integrate visible)
      let r = 0, gg = 0, b = 0; for (let l = 400; l <= 700; l += 10) { const I = planck(l, s.T); const c = D.wl(l).match(/\d+/g).map(Number); r += c[0] * I; gg += c[1] * I; b += c[2] * I; } const mx = Math.max(r, gg, b);
      const sx = W * 0.84, sy = H / 2; const grd = g.createRadialGradient(sx, sy, 4, sx, sy, 50); grd.addColorStop(0, '#fff'); grd.addColorStop(0.3, `rgb(${(r / mx) * 255},${(gg / mx) * 255},${(b / mx) * 255})`); grd.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = grd; g.beginPath(); g.arc(sx, sy, 50, 0, 6.283); g.fill();
      D.text(g, 'star colour', sx, sy + 64, C.mut, 11, 'center');
    },
    eq(s) { const lp = K.wien / s.T; return [R`Wien: $\lambda_{max}T=2.9\times10^{-3}$ m K $\Rightarrow\lambda_{max}=${PS.num(lp * 1e9, 4)}$ nm`, R`Stefan–Boltzmann: power per m² $=\sigma T^4=${PS.sci(K.sigma * s.T ** 4)}$ W m$^{-2}$ (${PS.num((s.T / 5800) ** 4, 3)} × the Sun's)`, { t: s.T > 7500 ? 'Hot star: peak in the UV/blue, looks bluish-white' : s.T < 4500 ? 'Cool star: peak in the infrared, looks red-orange' : 'Sun-like: peak in the visible, looks yellow-white', c: 'hi' }]; },
  });

  PS.sim('starradius', {
    title: 'How big is that star?',
    info: 'From its spectrum we get the temperature (Wien); from its brightness and distance we get its luminosity. Stefan–Boltzmann then gives the radius. The circles compare it with the Sun.',
    h: 300,
    controls: [{ k: 'lp', label: 'Peak wavelength λmax', min: 250, max: 1100, step: 10, val: 500, unit: 'nm' }, { k: 'L', label: 'Luminosity (log, × Sun)', min: -2, max: 5, step: 0.05, val: 0 }],
    draw(g, s, W, H) {
      const T = K.wien / (s.lp * 1e-9), L = Math.pow(10, s.L) * LSUN, Rr = Math.sqrt(L / (4 * Math.PI * K.sigma * T ** 4)); s.T = T; s.Rr = Rr; s.Lw = L;
      const rs = Rr / RSUN; const base = 26, maxR = H * 0.42;
      const scale = Math.min(base, maxR / Math.max(rs, 1));
      D.circle(g, W * 0.3, H / 2, Math.max(1.5, rs * scale), D.wl(Math.min(700, Math.max(420, s.lp)), 0.85));
      D.circle(g, W * 0.72, H / 2, Math.max(1.5, scale), '#FFE9A8'); D.text(g, 'Sun', W * 0.72, H / 2 + scale + 14, C.mut, 11, 'center');
      D.text(g, `${PS.num(rs, 3)} × Sun's radius`, W * 0.3, H - 18, C.fg2, 12, 'center');
    },
    eq(s) { return [R`$T=\dfrac{2.9\times10^{-3}}{\lambda_{max}}=${PS.num(s.T, 4)}$ K`, { t: R`$R=\sqrt{\dfrac{L}{4\pi\sigma T^4}}=${PS.sci(s.Rr)}$ m`, c: 'hi' }, 'Cool but very luminous → a giant. Hot but dim → a small dwarf.']; },
  });

  PS.sim('hubble', {
    title: "Hubble's law: the farther, the faster",
    info: 'Galaxies sit on a stretching grid. From any one galaxy, all others move away, and those twice as far recede twice as fast. The graph of speed against distance is a straight line; its slope is the Hubble constant.',
    h: 330,
    controls: [{ k: 'H0', label: 'Hubble constant H₀', min: 50, max: 90, step: 1, val: 70, unit: 'km s⁻¹ Mpc⁻¹' }],
    init(s) { s.gal = []; for (let i = 0; i < 26; i++) s.gal.push([(Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2]); s.a = 1; },
    tick(s, dt) { s.a = 1 + ((s.t * 0.05) % 1.2); },
    draw(g, s, W, H) {
      const cx = W * 0.27, cy = H / 2, sc = Math.min(W * 0.11, H * 0.2) * s.a;
      for (let k = -4; k <= 4; k++) { D.line(g, cx + k * sc * 0.5, cy - 2 * sc, cx + k * sc * 0.5, cy + 2 * sc, 'rgba(138,148,173,.07)', 1); D.line(g, cx - 2 * sc, cy + k * sc * 0.5, cx + 2 * sc, cy + k * sc * 0.5, 'rgba(138,148,173,.07)', 1); }
      g.save(); g.beginPath(); g.rect(0, 0, W * 0.54, H); g.clip();
      s.gal.forEach(([x, y]) => { const px = cx + x * sc, py = cy + y * sc; D.circle(g, px, py, 3.5, C.violet); const r = Math.hypot(x, y); D.arrow(g, px, py, px + (x / (r || 1)) * r * 14, py + (y / (r || 1)) * r * 14, C.violetA(0.45), 1.2, 5); });
      g.restore();
      D.circle(g, cx, cy, 6, C.wave); D.text(g, 'us', cx + 9, cy - 9, C.wave, 11);
      const m = D.axes(g, { x: W * 0.6, y: 26, w: W * 0.36, h: H - 66 }, [0, 400], [0, 36000], { xl: 'distance (Mpc)', yl: 'v (km/s)' });
      D.plot(g, m, (d) => s.H0 * d, [0, 400], C.signal, 2);
      s.gal.forEach(([x, y]) => { const d = Math.hypot(x, y) * 180; D.circle(g, m.X(d), m.Y(s.H0 * d * (1 + (Math.sin(x * 50) * 0.08))), 3, C.violet); });
    },
    eq(s) { const H0 = (s.H0 * 1e3) / 3.086e22, age = 1 / H0 / 3.156e7 / 1e9; return [R`$v=H_0d$, $H_0=${s.H0}$ km s$^{-1}$ Mpc$^{-1}=${PS.sci(H0)}$ s$^{-1}$`, { t: R`Run the expansion backwards: everything was together about $1/H_0\approx${PS.num(age, 3)}$ billion years ago (the Big Bang)`, c: 'hi' }]; },
  });

  PS.sim('climatesys', {
    title: "Earth's climate system: five parts, one machine",
    info: 'Click a component to see what it exchanges with the others. Energy from the Sun enters the atmosphere and is passed around through water, ice, rock and living things.',
    h: 340,
    init(s) { s.sel = 0; },
    pointer(s, p) { if (p.type !== 'down') return; (s.nodes || []).forEach((n, i) => { if (Math.hypot(p.x - n.x, p.y - n.y) < 42) s.sel = i; }); },
    draw(g, s, W, H) {
      const cx = W / 2, cy = H / 2 + 6, R0 = Math.min(W * 0.32, H * 0.36);
      const names = [['Atmosphere', 'air', C.wave], ['Hydrosphere', 'water', '#4D8BFF'], ['Cryosphere', 'ice, permafrost', '#DDEBFF'], ['Lithosphere', 'rocky crust', C.signal], ['Biosphere', 'living things', C.leaf]];
      s.nodes = names.map((n, i) => ({ x: cx + R0 * Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5), y: cy + R0 * Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 5), n }));
      s.nodes.forEach((a, i) => s.nodes.forEach((b, j) => { if (j > i) D.line(g, a.x, a.y, b.x, b.y, i === s.sel || j === s.sel ? C.fgA(0.55) : C.fgA(0.08), i === s.sel || j === s.sel ? 2 : 1); }));
      s.nodes.forEach((nd, i) => { D.circle(g, nd.x, nd.y, 40, i === s.sel ? nd.n[2] : '#18223A', nd.n[2], 2); D.text(g, nd.n[0], nd.x, nd.y - 6, i === s.sel ? '#0D1321' : C.fg, 12, 'center', 'middle', '700'); D.text(g, nd.n[1], nd.x, nd.y + 10, i === s.sel ? '#0D1321' : C.mut, 10, 'center'); });
      D.text(g, '☀ solar energy in', cx, 14, C.signal, 12, 'center');
    },
    eq(s) {
      const info = ['Atmosphere: carries heat and water vapour round the globe; greenhouse gases trap outgoing infrared; winds drive surface ocean currents.', 'Hydrosphere: oceans store vast heat and release it slowly; evaporation feeds clouds and rain; currents carry heat poleward.', 'Cryosphere: ice and snow reflect sunlight (high albedo); melting lowers albedo and raises sea level.', 'Lithosphere: volcanoes add gases and dust; rock weathering removes CO₂; land heats and cools faster than sea.', 'Biosphere: plants absorb CO₂ in photosynthesis; forests affect rainfall; human activity adds greenhouse gases.'];
      return [{ t: info[s.sel || 0], c: 'hi' }];
    },
  });

  PS.sim('budget', {
    title: 'Sunlight, latitude and the energy budget',
    info: 'The same beam of sunlight spreads over a bigger area near the poles, so they receive less energy per square metre. Adjust the planet\'s albedo and greenhouse effect to see the average temperature it settles at.',
    h: 340,
    controls: [{ k: 'lat', label: 'Latitude', min: 0, max: 85, step: 1, val: 0, unit: '°' }, { k: 'alb', label: 'Albedo (reflected fraction)', min: 0.1, max: 0.6, step: 0.01, val: 0.3 }, { k: 'gh', label: 'Greenhouse effect (fraction of IR trapped)', min: 0, max: 0.9, step: 0.01, val: 0.6 }],
    draw(g, s, W, H) {
      const cx = W * 0.25, cy = H / 2, r = Math.min(H * 0.38, W * 0.2);
      D.circle(g, cx, cy, r, '#1B3A6B', C.line2, 1.5);
      const la = (s.lat * Math.PI) / 180, px = cx - r * Math.cos(la), py = cy - r * Math.sin(la);
      for (let k = -1; k <= 1; k++) D.arrow(g, 10, py + k * 8, px - 4, py + k * 8, C.signal, 1.6, 6);
      const spread = 16 / Math.max(0.1, Math.cos(la));
      g.save(); g.translate(px, py); g.rotate(-la + Math.PI / 2); D.line(g, -spread / 2, 0, spread / 2, 0, C.signal, 4); g.restore();
      D.text(g, `beam spread ×${PS.num(1 / Math.cos(la), 3)}`, px + 10, py - 14, C.signal, 11);
      // energy budget bars
      const S = 1361 / 4, absorbed = S * (1 - s.alb), T = Math.pow(absorbed / (K.sigma * (1 - s.gh / 2)), 0.25); s.T = T; s.abs = absorbed;
      const bx = W * 0.56, bw = W * 0.12, bh = H - 80;
      [['incoming', S, C.signal], ['reflected', S * s.alb, '#DDEBFF'], ['absorbed', absorbed, C.leaf]].forEach(([n, v, col], i) => { const x = bx + i * (bw + 10); D.rect(g, x, 30 + bh - (v / 360) * bh, bw, (v / 360) * bh, col, null, 0, 4); D.text(g, n, x + bw / 2, H - 30, col, 10, 'center'); D.text(g, `${Math.round(v)} W/m²`, x + bw / 2, H - 16, C.mut, 10, 'center'); });
    },
    eq(s) { const I = 1361 * Math.cos((s.lat * Math.PI) / 180); return [R`Noon sunlight per m² at latitude ${s.lat}° (equinox, top of atmosphere): $1361\cos\phi=${Math.round(I)}$ W m$^{-2}$`, { t: R`Balance: absorbed sunlight = infrared emitted. Average surface temperature ≈ ${PS.num(s.T - 273, 3)} °C`, c: s.T - 273 > 20 ? 'bad' : 'hi' }, 'More greenhouse gas traps more infrared → warmer equilibrium. Less ice → lower albedo → warmer still.']; },
  });

  PS.sim('cells', {
    title: 'Atmospheric circulation cells',
    info: 'Warm air rises at the equator, flows poleward high up, sinks around 30°, and returns along the surface. Turn on Earth\'s rotation: moving air is deflected to the right in the northern hemisphere and to the left in the southern.',
    h: 340,
    controls: [{ k: 'rot', type: 'toggle', label: "Earth's rotation on", val: true }],
    tick() {},
    draw(g, s, W, H) {
      const cx = W * 0.32, cy = H / 2, r = Math.min(H * 0.42, W * 0.28);
      D.circle(g, cx, cy, r, '#163056', C.line2, 1.5);
      [0, 30, 60].forEach((lat) => [1, -1].forEach((sg) => { const y = cy - sg * r * Math.sin((lat * Math.PI) / 180); const half = r * Math.cos((lat * Math.PI) / 180); D.line(g, cx - half, y, cx + half, y, lat === 0 ? C.signalA(0.6) : C.fgA(0.15), 1, [3, 3]); }));
      // surface winds
      const bands = [[15, 1], [45, -1], [75, 1], [-15, 1], [-45, -1], [-75, 1]]; // sign: equatorward (+1) or poleward (-1)
      bands.forEach(([lat, dir], i) => {
        const y = cy - r * Math.sin((lat * Math.PI) / 180), half = r * Math.cos((lat * Math.PI) / 180) * 0.7;
        for (let k = -1; k <= 1; k++) {
          const x = cx + k * half * 0.6, ns = Math.sign(lat), towardEq = dir > 0;
          let vy = towardEq ? ns * 18 : -ns * 18, vx = 0;
          if (s.rot) { // deflection: right in NH, left in SH relative to motion
            const defl = ns > 0 ? 1 : -1; const ang = defl * 0.9; const nvx = vx * Math.cos(ang) - vy * Math.sin(ang) * -1; const nvy = vy * Math.cos(ang) + vx * Math.sin(ang); vx = (towardEq ? -1 : 1) * 18 * 0.9; vy = nvy * 0.45; }
          const ph = ((s.t * 0.6 + i * 0.2 + k * 0.3) % 1) - 0.5;
          D.arrow(g, x + vx * ph, y + vy * ph, x + vx * (ph + 0.9), y + vy * (ph + 0.9), C.wave, 1.8, 6);
        }
      });
      // side view of cells
      const ox = W * 0.66, ow = W * 0.3, oy = 40, oh = H - 80;
      D.line(g, ox, oy + oh, ox + ow, oy + oh, C.fg2, 2); D.text(g, 'equator', ox, oy + oh + 14, C.mut, 10); D.text(g, 'pole', ox + ow, oy + oh + 14, C.mut, 10, 'right');
      [['Hadley', 0, 0.33], ['Ferrel', 0.33, 0.66], ['Polar', 0.66, 1]].forEach(([n, a, b], i) => { const x0 = ox + a * ow, x1 = ox + b * ow; g.beginPath(); g.ellipse((x0 + x1) / 2, oy + oh * 0.55, (x1 - x0) / 2 - 4, oh * 0.4, 0, 0, Math.PI * 2); g.strokeStyle = [C.signal, C.violet, C.wave][i]; g.lineWidth = 1.8; g.stroke(); D.text(g, n, (x0 + x1) / 2, oy + oh * 0.55, [C.signal, C.violet, C.wave][i], 11, 'center'); });
      D.text(g, 'rising warm air', ox + 4, oy + 6, C.signal, 10);
    },
    eq(s) { return [s.rot ? { t: 'With rotation: surface winds become the north-east and south-east trade winds, the westerlies and the polar easterlies', c: 'hi' } : 'Without rotation, air would just flow straight north–south between equator and poles', 'Cause: the equator receives more solar energy than the poles; the atmosphere carries the excess heat poleward']; },
  });

  PS.sim('seadensity', {
    title: 'What makes seawater sink?',
    info: 'Seawater gets denser when it is colder and saltier. Near the poles, cold air chills the surface and sea-ice formation leaves salt behind. That dense water sinks and starts the deep ocean conveyor.',
    h: 300,
    controls: [{ k: 'T', label: 'Water temperature', min: -2, max: 30, step: 0.5, val: 2, unit: '°C' }, { k: 'S', label: 'Salinity', min: 30, max: 40, step: 0.1, val: 35, unit: 'g/kg' }],
    tick() {},
    draw(g, s, W, H) {
      const rho = 1027 * (1 - 0.00017 * (s.T - 10) + 0.00078 * (s.S - 35)); s.rho = rho;
      const x0 = 30, w = W * 0.5, top = 30, h = H - 60;
      const grd = g.createLinearGradient(0, top, 0, top + h); grd.addColorStop(0, '#2A64B8'); grd.addColorStop(1, '#0C2147'); D.rect(g, x0, top, w, h, grd, null, 0, 8);
      const ref = 1027 * (1 - 0.00017 * (15 - 10));
      const depth = PS.clamp((rho - ref) / 6, -0.1, 1);
      const y = top + 20 + depth * (h - 40) + Math.sin(s.t * 2) * 3;
      D.rect(g, x0 + w / 2 - 22, y - 14, 44, 28, s.T < 5 ? '#BFD9FF' : '#FFB98A', null, 0, 6);
      D.text(g, 'parcel', x0 + w / 2, y, '#0D1321', 11, 'center', 'middle', '700');
      D.text(g, 'surface (≈1026.8 kg/m³ at 15 °C, 35 g/kg)', x0 + 6, top - 10, C.mut, 10);
      const m = D.axes(g, { x: W * 0.62, y: 30, w: W * 0.34, h: H - 70 }, [-2, 30], [1018, 1032], { xl: 'T (°C)', yl: 'ρ' });
      [32, 35, 38].forEach((S, i) => D.plot(g, m, (T) => 1027 * (1 - 0.00017 * (T - 10) + 0.00078 * (S - 35)), [-2, 30], [C.waveA(0.5), C.wave, C.signal][i], 1.6));
      D.circle(g, m.X(s.T), m.Y(rho), 5, '#fff');
    },
    eq(s) { return [R`Seawater density ≈ ${PS.num(s.rho, 5)} kg m$^{-3}$ (simplified)`, { t: s.rho > 1027.5 ? 'Denser than the surrounding water: it sinks (as in the North Atlantic and around Antarctica)' : 'Light enough to stay near the surface', c: 'hi' }]; },
  });

  PS.sim('conveyor', {
    title: 'The global ocean conveyor belt',
    info: 'Warm surface water (amber) flows poleward, gives its heat to the air, becomes cold and salty, sinks, and creeps back along the ocean floor (blue). Add fresh meltwater to see what happens to the sinking.',
    h: 320,
    controls: [{ k: 'melt', label: 'Fresh meltwater added near the pole', min: 0, max: 1, step: 0.05, val: 0 }],
    init(s) { s.p = []; for (let i = 0; i < 120; i++) s.p.push(i / 120); },
    tick(s, dt) { const sp = 0.03 * (1 - 0.85 * s.melt); s.p = s.p.map((u) => (u + sp * dt) % 1); s.heat = 1 - 0.85 * s.melt; },
    draw(g, s, W, H) {
      const x0 = 30, x1 = W - 30, ySurf = H * 0.28, yDeep = H * 0.78;
      const grd = g.createLinearGradient(0, ySurf - 30, 0, H); grd.addColorStop(0, '#24579E'); grd.addColorStop(1, '#081733'); D.rect(g, x0, ySurf - 30, x1 - x0, H - ySurf + 10, grd, null, 0, 8);
      D.text(g, 'tropics', x0 + 8, ySurf - 42, C.signal, 11); D.text(g, 'polar region', x1 - 8, ySurf - 42, '#BFD9FF', 11, 'right');
      D.rect(g, x1 - 70, ySurf - 34, 60, 8, `rgba(230,240,255,${0.5 + 0.5 * s.melt})`, null, 0, 3);
      // loop path: surface left→right, sink at right, deep right→left, rise at left
      const pt = (u) => { if (u < 0.4) return [x0 + 40 + (u / 0.4) * (x1 - x0 - 80), ySurf, 'w']; if (u < 0.5) return [x1 - 40, ySurf + ((u - 0.4) / 0.1) * (yDeep - ySurf), 'c']; if (u < 0.9) return [x1 - 40 - ((u - 0.5) / 0.4) * (x1 - x0 - 80), yDeep, 'c']; return [x0 + 40, yDeep - ((u - 0.9) / 0.1) * (yDeep - ySurf), 'w']; };
      s.p.forEach((u) => { const [x, y, k] = pt(u); D.circle(g, x, y, 3, k === 'w' ? C.signal : '#7FB2FF'); });
      D.arrow(g, x1 - 40, ySurf + 20, x1 - 40, ySurf + 60, '#BFD9FF', 2); D.text(g, 'cold, salty, dense: sinks', x1 - 48, ySurf + 40, '#BFD9FF', 11, 'right');
      D.text(g, 'deep return flow (very slow)', (x0 + x1) / 2, yDeep + 20, '#7FB2FF', 11, 'center');
      D.text(g, 'warm surface flow', (x0 + x1) / 2, ySurf - 14, C.signal, 11, 'center');
    },
    eq(s) { return [{ t: R`Heat carried poleward: ${Math.round((s.heat ?? 1) * 100)}% of normal`, c: s.melt > 0.4 ? 'bad' : 'hi' }, s.melt > 0.4 ? 'Fresh meltwater makes polar surface water less dense, so it sinks less and the whole conveyor slows' : 'Driven by density differences (temperature + salinity), not by wind']; },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(21, [
    {
      id: '21.1', mins: 8,
      hook: R`A star can look faint because it is weak, or because it is far away. Luminosity is the star's true power output, the same wherever you look from.`,
      body: R`
<h2>Luminosity</h2>
<p>The <b>luminosity</b> $L$ of a star is the total power of electromagnetic radiation it emits in all directions. It is an intrinsic property of the star; it does not depend on where the observer is. Its SI unit is the watt. The Sun's luminosity is $L_\odot=3.85\times10^{26}$ W. Stars range from about $10^{-4}L_\odot$ (red dwarfs) to over $10^{6}L_\odot$ (blue supergiants).</p>
<p>Luminosity should not be confused with <b>apparent brightness</b>, how bright a star looks from Earth, which depends on both its luminosity and its distance. A nearby dim star can look brighter than a distant brilliant one.</p>
<h3>What luminosity tells astronomers</h3>
<ul>
<li>Together with surface temperature, it tells us the star's size (topic 21.5) and its stage of life: very luminous cool stars are giants, faint hot ones are white dwarfs.</li>
<li>For main-sequence stars, more massive stars are far more luminous and burn their fuel much faster.</li>
<li>If the luminosity is known, measuring the apparent brightness gives the distance (topics 21.2 and 21.3).</li>
</ul>
<div data-sim="flux"></div>`,
      keyEq: [[R`L_\odot=3.85\times10^{26}\ \text{W}`, 'luminosity of the Sun']],
      exam: ['SAQ 21.1: define luminosity (total power radiated by a star). MCQ 21.1 asks the same.', 'CQ 21.1 links luminosity with the inverse-square law; see topic 21.2.'],
      check: [
        { q: 'The luminosity of a star is', o: ['its brightness as seen from Earth', 'the total power of radiation it emits', 'the energy it absorbs', 'its surface colour'], a: 1, why: 'Luminosity is intrinsic power output, in watts.' },
        { q: 'Two stars have the same luminosity but one is twice as far away. The farther star appears', o: ['twice as bright', 'half as bright', 'one quarter as bright', 'equally bright'], a: 2, why: 'Flux ∝ 1/d².' },
      ],
    },
    {
      id: '21.2', mins: 10,
      hook: R`Light from a star spreads over ever larger spheres. Twice as far, the same light is spread over four times the area. That simple geometry lets us measure the universe.`,
      body: R`
<h2>Radiant flux intensity</h2>
<p>The <b>radiant flux intensity</b> $F$ (also called flux or apparent brightness) is the radiant power passing normally through unit area at a distance from the source. Unit: W m$^{-2}$.</p>

<h2>The inverse-square law</h2>
<p>A star of luminosity $L$ radiates equally in all directions. At distance $d$ the power is spread over a sphere of surface area $4\pi d^2$, so</p>
$$F=\frac{L}{4\pi d^2}$$
<p>The flux is inversely proportional to the square of the distance: doubling $d$ makes $F$ four times smaller; tripling it, nine times smaller. This assumes no light is absorbed by dust on the way.</p>

<h3>Why astronomers use it</h3>
<ul>
<li>Flux is what our telescopes actually measure. Using flux, not total power, lets us compare stars at different distances fairly.</li>
<li>Knowing any two of $L$, $F$ and $d$ gives the third. If $L$ is known (standard candle), $d=\sqrt{L/4\pi F}$.</li>
<li>Example: the solar constant. At Earth ($d=1.5\times10^{11}$ m), $F=\dfrac{3.85\times10^{26}}{4\pi(1.5\times10^{11})^2}=1.36\times10^3$ W m$^{-2}$.</li>
</ul>
<div data-sim="flux"></div>
<div class="example"><div class="ex-q"><b>Worked example (book NP 21.1).</b> A star radiates $3.6\times10^{26}$ W. What flux reaches Earth $1.5\times10^{11}$ m away?</div>
<details><summary>Show solution</summary><div class="ex-a">$$F=\frac{3.6\times10^{26}}{4\pi(1.5\times10^{11})^2}=\frac{3.6\times10^{26}}{2.83\times10^{23}}=1.27\times10^3\ \text{W m}^{-2}$$</div></details></div>`,
      keyEq: [[R`F=\frac{L}{4\pi d^2}`, 'inverse-square law']],
      exam: ['SAQ 21.2: state the inverse-square law for radiant flux and its significance.', 'NP 21.1: F = L/4πd².'],
      check: [
        { q: 'If the distance from a star is tripled, the radiant flux becomes', o: ['one third', 'one ninth', 'three times', 'nine times'], a: 1, why: 'F ∝ 1/d².' },
        { q: 'The unit of radiant flux intensity is', o: ['W', 'W m⁻²', 'J', 'W m'], a: 1, why: 'Power per unit area.' },
      ],
    },
    {
      id: '21.3', mins: 10,
      hook: R`If you know how bright a light bulb really is, you can tell how far away it is just from how dim it looks. Astronomers have found cosmic "bulbs" of known wattage.`,
      body: R`
<h2>Standard candles</h2>
<p>A <b>standard candle</b> is an astronomical object whose luminosity $L$ is known (by a physical argument or calibration), independently of its distance. Measuring its flux $F$ then gives its distance:</p>
$$d=\sqrt{\frac{L}{4\pi F}}$$

<h3>Examples</h3>
<ul>
<li><b>Cepheid variable stars:</b> they pulsate, brightening and dimming with a regular period. Henrietta Leavitt found that their luminosity is directly related to their period (the period–luminosity relation). Measure the period → know $L$ → measure $F$ → find $d$. Useful out to tens of millions of light-years; Hubble used them to show that the Andromeda "nebula" is a separate galaxy.</li>
<li><b>Type Ia supernovae:</b> explosions of white dwarfs that reach almost the same peak luminosity (about $10^{36}$ W, billions of times the Sun). They are so bright they can be seen across billions of light-years.</li>
</ul>

<h3>What makes a good standard candle</h3>
<ol><li>Its luminosity must be known accurately (or predictable from something measurable, like a period).</li><li>It must be bright enough to be seen at great distances.</li><li>It must be easily recognisable.</li></ol>
<p>Because the distance comes straight from $L$, any error in the assumed luminosity becomes an error in distance, which is why their known luminosity is critical for accurate measurements.</p>

<div data-sim="candle"></div>
<div class="example"><div class="ex-q"><b>Worked example (book NP 21.2).</b> A supernova of luminosity $1.0\times10^{36}$ W gives a flux of $2.0\times10^{-12}$ W m$^{-2}$ at Earth. Find its distance.</div>
<details><summary>Show solution</summary><div class="ex-a">$$d=\sqrt{\frac{1.0\times10^{36}}{4\pi\times2.0\times10^{-12}}}=\sqrt{3.98\times10^{46}}=2.0\times10^{23}\ \text{m}$$<p>About 21 million light-years.</p></div></details></div>`,
      keyEq: [[R`d=\sqrt{\frac{L}{4\pi F}}`, 'distance from a standard candle']],
      exam: ['SAQ 21.3, CRQ 21.2 and CQ 21.2: what a standard candle is, why its known luminosity matters, and an example (Cepheids, type Ia supernovae).', 'MCQ 21.2: known luminosity lets us measure distances to galaxies.'],
      check: [
        { q: 'Standard candles are important in astronomy because', o: ['they reflect light from nearby stars', 'they measure star temperatures', 'their known luminosity lets us find distances to galaxies', 'they are sources of blackbody radiation'], a: 2, why: 'd = √(L/4πF).' },
        { q: 'The luminosity of a Cepheid variable is found from its', o: ['colour', 'period of pulsation', 'distance', 'mass'], a: 1, why: 'Period–luminosity relation.' },
      ],
    },
    {
      id: '21.4', mins: 14,
      hook: R`Heat an iron rod: it glows dull red, then orange, then white. Stars follow the same rule. A star's colour is a thermometer, and its total glow tells its size.`,
      body: R`
<h2>Blackbody radiation</h2>
<p>A <b>blackbody</b> is an ideal object that absorbs all radiation falling on it and, when hot, emits the maximum possible radiation at every wavelength for its temperature. The spectrum of a blackbody depends only on its temperature. Stars are good approximations to blackbodies.</p>
<p>The curves of intensity against wavelength rise to a peak and fall off. As temperature increases:</p>
<ul><li>the intensity at every wavelength increases, so the total area under the curve increases rapidly;</li><li>the peak shifts to shorter wavelengths.</li></ul>
<p>Classical physics could not explain these curves; Planck's quantum hypothesis (Chapter 18) did.</p>

<h2>Wien's displacement law</h2>
<p>The wavelength at which emission is maximum is inversely proportional to the absolute temperature:</p>
$$\lambda_{max}T=\text{constant}=2.9\times10^{-3}\ \text{m K}$$
<p>So measuring $\lambda_{max}$ in a star's spectrum gives its surface temperature: when the temperature increases, the peak wavelength decreases. The Sun peaks at about 500 nm (green-yellow), so $T\approx5800$ K. Red stars (Betelgeuse, $\lambda_{max}\approx830$ nm) are cool, about 3500 K; blue-white stars (Rigel) are hot, above 10 000 K.</p>

<h2>Stefan–Boltzmann law</h2>
<p>The total power radiated per unit surface area of a blackbody is proportional to the fourth power of its absolute temperature: $P/A=\sigma T^4$, with $\sigma=5.67\times10^{-8}$ W m$^{-2}$ K$^{-4}$. A star is a sphere of radius $r$ and surface area $4\pi r^2$, so its luminosity is</p>
$$L=4\pi r^2\sigma T^4$$
<p>It relates luminosity, radius and surface temperature. Doubling the temperature multiplies the luminosity by 16.</p>

<div data-sim="blackbody"></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 21.3).</b> A star's radiation peaks at 500 nm. Estimate its surface temperature.</div>
<details><summary>Show solution</summary><div class="ex-a">$$T=\frac{2.9\times10^{-3}}{500\times10^{-9}}=5800\ \text{K}$$</div></details></div>
<div class="example"><div class="ex-q"><b>Worked example (book NP 21.4).</b> Find the luminosity of a star of radius $7.0\times10^8$ m and surface temperature 6000 K.</div>
<details><summary>Show solution</summary><div class="ex-a">$$L=4\pi r^2\sigma T^4=4\pi(7.0\times10^8)^2(5.67\times10^{-8})(6000)^4=4.5\times10^{26}\ \text{W}$$</div></details></div>`,
      keyEq: [[R`\lambda_{max}T=2.9\times10^{-3}\ \text{m K}`, "Wien's law"], [R`L=4\pi r^2\sigma T^4`, 'Stefan–Boltzmann']],
      exam: ["CQ 21.3: how Wien's law gives a star's temperature, with an example. CQ 21.4: state Stefan–Boltzmann and apply it to luminosity and radius.", 'SAQ 21.4; MCQs 21.3 and 21.4; NPs 21.3 and 21.4.'],
      check: [
        { q: "According to Wien's law, when a star's surface temperature increases, its peak wavelength", o: ['increases', 'stays the same', 'first increases then decreases', 'decreases'], a: 3, why: 'λmax ∝ 1/T.' },
        { q: 'Which equation is the Stefan–Boltzmann law for a star?', o: ['L = 4πr²σT⁴', 'L = σrT²', 'L = πr²T', 'L = 4πr²'], a: 0, why: 'Surface area × σT⁴.' },
        { q: 'If a star\'s surface temperature doubles with radius unchanged, its luminosity becomes', o: ['2 times', '4 times', '8 times', '16 times'], a: 3, why: 'L ∝ T⁴.' },
      ],
    },
    {
      id: '21.5', mins: 9,
      hook: R`No telescope can see the disc of a distant star, yet we know its size. Its colour gives its temperature and its brightness gives its power; the Stefan–Boltzmann law does the rest.`,
      body: R`
<h2>Estimating a star's radius</h2>
<ol>
<li><b>Temperature from Wien's law:</b> measure $\lambda_{max}$ from the star's spectrum, then $T=2.9\times10^{-3}/\lambda_{max}$.</li>
<li><b>Luminosity:</b> measure the flux $F$ and the distance $d$ (e.g. parallax or a standard candle), then $L=4\pi d^2F$.</li>
<li><b>Radius from Stefan–Boltzmann:</b> rearrange $L=4\pi r^2\sigma T^4$:
$$r=\sqrt{\frac{L}{4\pi\sigma T^4}}$$</li>
</ol>
<p>Two stars of the same temperature but different luminosities must differ in size: the more luminous one is bigger. A cool star that is still very luminous must be enormous: a red giant. A hot star that is faint must be tiny: a white dwarf.</p>
<div data-sim="starradius"></div>
<div class="example"><div class="ex-q"><b>Worked example (book NP 21.5).</b> A star emits $3.9\times10^{26}$ W and has surface temperature 5800 K. Estimate its radius.</div>
<details><summary>Show solution</summary><div class="ex-a">$$r=\sqrt{\frac{3.9\times10^{26}}{4\pi(5.67\times10^{-8})(5800)^4}}=\sqrt{4.84\times10^{17}}=7.0\times10^8\ \text{m}$$<p>That is the Sun.</p></div></details></div>`,
      keyEq: [[R`r=\sqrt{\frac{L}{4\pi\sigma T^4}}`, 'radius of a star']],
      exam: ['NP 21.5 is this calculation; CQ 21.4 asks how Stefan–Boltzmann gives luminosity and radius.'],
      check: [
        { q: 'Two stars have the same surface temperature, but star A is 100 times more luminous than star B. The ratio of their radii rA : rB is', o: ['100 : 1', '10 : 1', '1 : 10', '1 : 1'], a: 1, why: 'L ∝ r² at fixed T, so r ∝ √L.' },
      ],
    },
    { id: '21.6', body: R`<p>Hot dense objects give continuous spectra; atoms in a star's cooler outer layers absorb particular wavelengths, giving dark absorption lines that identify the elements present (hydrogen, helium, iron...). Glowing thin gas clouds give bright emission lines. Removed from the exam.</p>` },
    { id: '21.7', body: R`<p>Spectral lines from distant galaxies appear at longer wavelengths than in the lab. For speeds much less than light, $\Delta\lambda/\lambda\approx v/c$. Almost all galaxies show this shift, and more distant ones show more, which is the evidence that the universe is expanding. The calculation is removed from the exam, but this is where the velocities in Hubble's law (topic 21.8) come from.</p>` },
    {
      id: '21.8', mins: 12,
      hook: R`In 1929 Edwin Hubble found that almost every galaxy is moving away from us, and the farther away it is, the faster it recedes. Run the film backwards and everything began together: the Big Bang.`,
      body: R`
<h2>Hubble's law</h2>
<p>The speed $v$ at which a distant galaxy is receding from us is directly proportional to its distance $d$:</p>
$$v=H_0d$$
<p>$H_0$ is the <b>Hubble constant</b>, about 70 km s$^{-1}$ Mpc$^{-1}$: a galaxy 1 megaparsec ($3.09\times10^{22}$ m, about 3.26 million light-years) away recedes at about 70 km/s; one 10 Mpc away at 700 km/s. In SI units $H_0\approx2.3\times10^{-18}$ s$^{-1}$.</p>
<p>The speeds are measured from the stretching of the galaxies' light, and the distances from standard candles. Plotted against each other they give a straight line through the origin whose slope is $H_0$.</p>

<h3>What it means</h3>
<ul>
<li>It is not that we are at the centre. Space itself is expanding, carrying galaxies apart like raisins in rising dough: from any galaxy, all the others recede according to the same law.</li>
<li>If everything is flying apart now, it was closer in the past. Tracing the expansion back, all matter was together at one point at a time of roughly $1/H_0\approx14$ billion years ago. This is the <b>Big Bang theory</b>: the universe began in an extremely hot, dense state and has been expanding and cooling ever since. $1/H_0$ estimates the age of the universe.</li>
</ul>
<div data-sim="hubble"></div>
<div class="example"><div class="ex-q"><b>Worked example (book NP 21.8).</b> A galaxy recedes at $2.1\times10^6$ m s$^{-1}$. With $H_0=70$ km s$^{-1}$ Mpc$^{-1}$, find its distance.</div>
<details><summary>Show solution</summary><div class="ex-a"><p>$d=\dfrac{v}{H_0}=\dfrac{2100\ \text{km s}^{-1}}{70\ \text{km s}^{-1}\text{Mpc}^{-1}}=30$ Mpc $=30\times3.086\times10^{22}=9.26\times10^{23}$ m.</p></div></details></div>`,
      keyEq: [[R`v=H_0d`, "Hubble's law"], [R`t\approx1/H_0`, 'age of the universe (estimate)']],
      exam: ["SAQ 21.6: state Hubble's law and its connection with the Big Bang theory. MCQ 21.7: v ∝ distance.", 'NP 21.8: d = v/H₀ with unit conversion (1 Mpc = 3.086 × 10²² m).'],
      check: [
        { q: "Hubble's law states that the recession velocity of a galaxy is proportional to its", o: ['age', 'temperature', 'distance from the Earth', 'size'], a: 2, why: 'v = H₀d.' },
        { q: 'With H₀ = 70 km s⁻¹ Mpc⁻¹, a galaxy 100 Mpc away recedes at about', o: ['70 km/s', '700 km/s', '7000 km/s', '70 000 km/s'], a: 2, why: 'v = 70 × 100 = 7000 km/s.' },
        { q: '1/H₀ gives an estimate of', o: ['the size of the Sun', 'the age of the universe', 'the speed of light', 'the distance to Andromeda'], a: 1, why: 'Time for galaxies to reach their present separations at present speeds.' },
      ],
    },
    {
      id: '21.9', mins: 9,
      hook: R`Weather is what you get today; climate is what you expect over decades. Earth's climate is produced by five great systems constantly trading energy, water and carbon.`,
      body: R`
<h2>The climate system</h2>
<p>Earth's climate system is a complex system of five interacting components:</p>
<ol>
<li><b>Atmosphere</b> (air): the gas layer that distributes heat and moisture, and whose greenhouse gases trap heat.</li>
<li><b>Hydrosphere</b> (water): oceans, seas, rivers, lakes and groundwater. The oceans store enormous amounts of heat.</li>
<li><b>Cryosphere</b> (ice and permafrost): glaciers, ice sheets, sea ice, snow and frozen ground. Ice reflects sunlight strongly.</li>
<li><b>Lithosphere</b> (Earth's upper rocky layer): the land surface and crust; volcanoes release gases and dust; rocks absorb CO₂ by weathering.</li>
<li><b>Biosphere</b> (living things): plants, animals and humans, which exchange gases (CO₂, O₂, methane) with the atmosphere and oceans.</li>
</ol>
<p>The components are linked by flows of energy, water and carbon. For example, ocean water evaporates into the atmosphere, falls as snow on ice sheets, melts back into the ocean; plants draw CO₂ from the air; melting ice exposes darker ground or sea, which absorbs more sunlight and warms further (a positive feedback). A change in one component ripples through all the others, which is why climate is called a complex system.</p>
<div data-sim="climatesys"></div>`,
      exam: ['The book exercise questions on the climate system were removed by the board, but the topic remains in the syllabus. Know the five components and one way each interacts with the others.'],
    },
    { id: '21.10', body: R`<p>Surface ocean currents are driven mainly by the prevailing winds and steered by Earth's rotation and the shapes of the continents. Warm currents (like the Gulf Stream) carry heat poleward and give nearby lands milder climates; cold currents cool coasts. Removed from the exam.</p>` },
    {
      id: '21.11', mins: 10,
      hook: R`The Sun heats the equator far more than the poles. Everything that moves in our air and oceans is, in the end, Earth trying to even out that imbalance.`,
      body: R`
<h2>Energy from the Sun drives the climate</h2>
<p>Almost all the energy driving weather and climate comes from the Sun, about 1361 W m$^{-2}$ at the top of the atmosphere (the solar constant).</p>

<h3>Why the equator gets more energy</h3>
<p>Near the equator the Sun's rays strike the surface almost vertically, so a beam is concentrated on a small area. Near the poles the same beam strikes at a low angle and is spread over a much larger area, and also passes through more atmosphere. So the energy received per square metre is much greater at the equator than at the poles. In addition, polar ice and snow reflect much of the light.</p>

<h3>Earth's energy budget</h3>
<p>Earth's <b>energy budget</b> is the balance between energy received from the Sun and energy lost to space. Of the incoming sunlight, about 30% is reflected straight back by clouds, ice and the surface (the planet's <b>albedo</b>); the rest is absorbed and warms the surface and atmosphere. The warm Earth radiates energy back as infrared. Greenhouse gases (water vapour, CO₂, methane) absorb much of that infrared and re-emit some back down, keeping the surface about 33 °C warmer than it would otherwise be. In a steady climate, incoming absorbed energy equals outgoing energy.</p>
<p>Human activities, chiefly burning fossil fuels and cutting forests, increase greenhouse gas concentrations. More outgoing infrared is trapped, outgoing energy becomes less than incoming, and the extra energy warms the planet until a new, higher balance temperature is reached.</p>

<div data-sim="budget"></div>

<h3>The imbalance between equator and poles</h3>
<p>Low latitudes receive more energy than they radiate away; high latitudes radiate more than they receive. If nothing moved heat, the tropics would keep getting hotter and the poles colder. Instead the atmosphere and oceans continuously carry heat from the equator towards the poles. This poleward transport of heat drives atmospheric circulation (the next topic) and ocean circulation.</p>`,
      exam: ['The related book exercise questions were removed by the board, but the ideas stay in the syllabus: why the equator receives more energy per m², the energy budget, and why heat must be carried poleward.'],
    },
    {
      id: '21.12', mins: 9,
      hook: R`Hot air rises at the equator, cools, sinks and flows back. If Earth did not spin, that would be the whole story. Because it spins, the winds curve into the trade winds and westerlies.`,
      body: R`
<h2>Atmospheric circulation</h2>
<p>At the equator, strong heating makes air expand, rise and form clouds and heavy rain. High up, this air flows towards the poles, cools, and sinks at around 30° latitude, giving dry, high-pressure regions where many of the world's deserts lie. Near the surface it flows back towards the equator. This loop is the <b>Hadley cell</b>. Similar but weaker loops, the <b>Ferrel cell</b> (30°–60°) and the <b>Polar cell</b> (60°–90°), complete the pattern in each hemisphere. Together they carry heat from the tropics towards the poles.</p>

<h3>Effect of Earth's rotation</h3>
<p>Earth rotates from west to east. A parcel of air moving north from the equator starts with the large eastward speed of the equator's surface. By conservation of angular momentum, as it moves to higher latitudes (closer to Earth's axis) it keeps its eastward motion and gets ahead of the slower ground beneath it, so it appears deflected eastward, to the right of its path. Air moving towards the equator lags behind the faster ground and is deflected westward, again to its right. The result: <b>in the Northern Hemisphere moving air is deflected to the right; in the Southern Hemisphere to the left.</b></p>
<p>This turns the surface flows into distinct belts of wind: the north-east and south-east <b>trade winds</b> (0°–30°), the <b>westerlies</b> (30°–60°) and the <b>polar easterlies</b> (60°–90°). The same effect makes large storm systems spin.</p>
<div data-sim="cells"></div>`,
      exam: ['The book exercise questions on this topic were removed by the board; learn the three cells and the direction of deflection in each hemisphere for understanding.'],
    },
    {
      id: '21.13', mins: 7,
      hook: R`Ocean water is not all the same. A little more salt or a few degrees colder makes it heavier, and heavy water sinks, setting deep currents in motion.`,
      body: R`
<h2>Salt, temperature and density</h2>
<p>The density of seawater depends on its <b>temperature</b> and its <b>salinity</b> (salt content, about 35 g of salt per kg on average):</p>
<ul><li>Colder water is denser (molecules are packed more closely).</li><li>Saltier water is denser (dissolved salt adds mass without adding much volume).</li></ul>
<p>Denser water sinks beneath lighter water, so differences in density set water moving vertically and then horizontally: density differences play an important role in ocean circulation.</p>
<h3>What changes salinity</h3>
<ul><li>Evaporation removes fresh water and leaves salt behind: salinity increases (e.g. the Mediterranean, the Red Sea).</li><li>When sea ice forms, the salt is mostly left in the water below: salinity increases.</li><li>Rain, river inflow and melting ice add fresh water: salinity decreases.</li></ul>
<div data-sim="seadensity"></div>`,
      exam: ['The related book exercise questions were removed by the board; understand that colder, saltier water is denser and sinks.'],
    },
    {
      id: '21.14', mins: 8,
      hook: R`A slow river of water flows through the deep ocean, sinking near Greenland and Antarctica and surfacing centuries later on the other side of the world. It is driven not by wind but by heat and salt.`,
      body: R`
<h2>Thermohaline circulation</h2>
<p>"Thermo" refers to temperature and "haline" to salt. The <b>thermohaline circulation</b> is the large-scale circulation of the ocean driven by differences in density caused by temperature and salinity. It is often called the <b>global ocean conveyor belt</b>.</p>
<ol>
<li>Warm surface water flows from the tropics towards the poles (for example, through the North Atlantic).</li>
<li>Near the poles it gives up its heat to the cold air, warming regions like north-western Europe. It becomes colder; sea-ice formation and evaporation also make it saltier.</li>
<li>Cold, salty water is very dense, so it sinks to the ocean floor (deep water formation near Greenland and Antarctica).</li>
<li>This deep water spreads slowly along the ocean floor towards the equator and into the Indian and Pacific Oceans.</li>
<li>Gradually it mixes, warms and rises (upwelling), and returns as surface currents to complete the loop. One full circuit takes about 1000 years.</li>
</ol>
<p>In this way the thermohaline circulation transports heat from the tropics to the polar regions, moderating climate, and it carries oxygen to the deep ocean and nutrients up to the surface. If large amounts of fresh meltwater dilute polar seawater, it may become too light to sink, weakening the circulation and affecting climate.</p>
<div data-sim="conveyor"></div>`,
      exam: ['The book exercise questions on thermohaline circulation were removed by the board; the topic is still in the syllabus, so know the conveyor-belt sequence in words.'],
    },
    { id: '21.15', body: R`<p>Satellites carrying sensors for visible, infrared and microwave radiation measure sea-surface temperature, ice cover, clouds, vegetation and greenhouse gases over the whole globe, providing the data used to monitor climate. Removed from the exam.</p>` },
  ]);

  PS.addFormulas(21, [
    { name: 'Inverse-square law', tex: R`F=\dfrac{L}{4\pi d^2}`, topic: '21.2' },
    { name: 'Standard candle distance', tex: R`d=\sqrt{\dfrac{L}{4\pi F}}`, topic: '21.3' },
    { name: "Wien's law", tex: R`\lambda_{max}T=2.9\times10^{-3}\ \text{m K}`, topic: '21.4' },
    { name: 'Stefan–Boltzmann', tex: R`L=4\pi r^2\sigma T^4`, topic: '21.4' },
    { name: 'Radius of a star', tex: R`r=\sqrt{\dfrac{L}{4\pi\sigma T^4}}`, topic: '21.5' },
    { name: "Hubble's law", tex: R`v=H_0d`, topic: '21.8' },
  ]);
})();
