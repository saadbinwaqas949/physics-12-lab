/* Exam diagrams for written questions, drawn as SVG (360 units wide so labels stay readable on phones).
   PS.DIAGRAMS[questionId] = [{svg, cap}]; PS.answerHTML(q) appends them to the model answer. */
(function () {
  const PS = window.PS;
  const K = { fg: '#E4E8F1', f2: '#C3CADB', mut: '#8A94AD', ln: '#4A587C', w: '#67D4E5', s: '#F0B45B', r: '#EE7D8E', g: '#8FD694', v: '#A99BF5', bg: '#0E1526' };
  const n1 = (v) => Math.round(v * 10) / 10;

  /* ---------- drawing helpers (each returns an SVG string) ---------- */
  function T(x, y, s, o = {}) {
    let out = '', back = false;
    String(s).split(/(_\{[^}]+\}|_[A-Za-z0-9α-ω])/).forEach((p) => {
      if (!p) return;
      if (p[0] === '_') { out += `<tspan dy="4" font-size="0.74em">${p.replace(/^_\{?|\}$/g, '')}</tspan>`; back = true; }
      else { out += back ? `<tspan dy="-4">${p}</tspan>` : p; back = false; }
    });
    return `<text x="${n1(x)}" y="${n1(y)}" fill="${o.c || K.f2}" font-size="${o.z || 13}" text-anchor="${o.a || 'start'}" font-weight="${o.b ? 700 : 500}"${o.c === '#0D1321' ? '' : ` stroke="${K.bg}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"`}>${out}</text>`;
  }
  const L = (x1, y1, x2, y2, c = K.f2, w = 1.6, dash) => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  function A(x1, y1, x2, y2, c = K.s, w = 2, h = 8) {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${n1(x2 - h * Math.cos(a + d))},${n1(y2 - h * Math.sin(a + d))}`;
    return L(x1, y1, x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7, c, w) + `<polygon points="${n1(x2)},${n1(y2)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
  }
  const P = (d, c = K.w, w = 2, fill = 'none', dash) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const C = (x, y, r, fill = 'none', c = 'none', w = 1.6) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
  const B = (x, y, w, h, fill = 'none', c = K.f2, lw = 1.6, r = 0) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${lw}"/>`;
  const pts = (arr) => arr.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join('');
  const F = (f, a, b, n = 120) => pts(Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n)));
  /** arc, angles in degrees measured anticlockwise from +x (screen y is down) */
  const ARC = (x, y, r, a1, a2, c = K.w, w = 1.8, dash) => P(F((t) => [x + r * Math.cos((t * Math.PI) / 180), y - r * Math.sin((t * Math.PI) / 180)], a1, a2, 40), c, w, 'none', dash);
  /** axes with origin at bottom-left */
  const AX = (x, y, w, h, xl, yl) => A(x, y, x + w, y, K.mut, 1.4, 7) + A(x, y, x, y - h, K.mut, 1.4, 7) + T(x + w, y + 17, xl, { c: K.mut, a: 'end', z: 12 }) + T(x + 7, y - h + 7, yl, { c: K.mut, z: 12 });
  const H = (y, s) => T(180, y, s, { a: 'middle', b: 1, c: K.fg, z: 13 });
  const fig = (h, label, body, cap) => ({ cap, svg: `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>` });
  const D = (PS.DIAGRAMS = {});
  const rad = (d) => (d * Math.PI) / 180;

  /* ======================= Chapter 13 ======================= */
  D['13-CQ-1'] = [fig(220, 'Cube of side L with a molecule bouncing off face A',
    P('M95 70H225V190H95Z', K.f2) + P('M95 70L135 38H265L225 70', K.f2) +
    `<path d="M225 70L265 38V158L225 190Z" fill="rgba(240,180,91,.22)" stroke="${K.s}" stroke-width="2"/>` + L(95, 190, 135, 158, K.ln, 1.2, '4 4') + L(135, 158, 135, 38, K.ln, 1.2, '4 4') + L(135, 158, 265, 158, K.ln, 1.2, '4 4') +
    T(275, 95, 'face A', { c: K.s, b: 1 }) + A(268, 98, 250, 108, K.s, 1.2, 6) +
    C(150, 122, 5, K.w) + A(157, 122, 222, 122, K.w) + T(172, 115, '+mv_x', { c: K.w }) +
    A(222, 146, 157, 146, K.v) + C(150, 146, 5, K.v) + T(172, 163, '−mv_x', { c: K.v }) +
    A(160, 206, 225, 206, K.mut, 1.2, 6) + A(160, 206, 95, 206, K.mut, 1.2, 6) + T(160, 219, 'L', { a: 'middle' }) +
    A(20, 190, 60, 190, K.mut, 1.3, 6) + A(20, 190, 20, 150, K.mut, 1.3, 6) + A(20, 190, 40, 174, K.mut, 1.3, 6) + T(63, 194, 'x', { c: K.mut }) + T(16, 144, 'y', { c: K.mut }) + T(43, 172, 'z', { c: K.mut }),
    'A molecule hits face A with momentum +mvₓ and rebounds with −mvₓ. It must travel 2L before it hits face A again.')];

  const mb = (u) => [50 + u * 95, 180 - u * u * Math.exp(-u * u) * 380];
  const mbv = (u, c) => L(mb(u)[0], 180, mb(u)[0], mb(u)[1], c, 1.6, '4 3');
  D['13-CQ-2'] = [fig(205, 'Maxwell Boltzmann speed distribution with the three speeds marked',
    AX(50, 180, 295, 165, 'speed v', 'number of molecules') + P(F(mb, 0, 3), K.w, 2.4) +
    mbv(1, K.g) + mbv(1.128, K.v) + mbv(1.225, K.s) +
    T(132, 110, 'v_p', { c: K.g, b: 1, a: 'end' }) +
    L(mb(1.128)[0], 62, 215, 52, K.v, 1) + T(219, 56, 'v̄ (mean speed)', { c: K.v, b: 1 }) +
    L(mb(1.225)[0], 92, 232, 84, K.s, 1) + T(236, 88, 'v_{rms}', { c: K.s, b: 1 }),
    'The peak is the most probable speed. In order: most probable speed, mean speed, rms speed (1 : 1.13 : 1.22).')];

  /* ======================= Chapter 14 ======================= */
  const zig = (x1, x2, y, n = 9, a = 9) => { const s = (x2 - x1 - 16) / (2 * n); let d = `M${x1} ${y}h8`; for (let i = 0; i < 2 * n; i++) d += `L${n1(x1 + 8 + s * (i + 0.5))} ${y + (i % 2 ? a : -a)}`; return P(d + `L${n1(x2 - 8)} ${y}h8`, K.f2, 1.8); };
  const wall = (y) => L(20, y - 30, 20, y + 24, K.f2, 4) + L(20, y + 24, 340, y + 24, K.ln, 2);
  D['14-CQ-1'] = [fig(225, 'Mass on a spring at the mean position and displaced by x',
    T(28, 18, '(a) Mean position: no net force', { c: K.mut }) + wall(60) + zig(22, 160, 60) + B(160, 40, 44, 44, 'rgba(103,212,229,.25)', K.w, 2, 4) + T(182, 67, 'm', { a: 'middle', b: 1, c: K.fg }) +
    L(182, 90, 182, 212, K.mut, 1.2, '4 4') +
    T(28, 118, '(b) Displaced by x', { c: K.mut }) + wall(160) + zig(22, 235, 160) + B(235, 140, 44, 44, 'rgba(103,212,229,.25)', K.w, 2, 4) + T(257, 167, 'm', { a: 'middle', b: 1, c: K.fg }) +
    A(233, 136, 168, 136, K.s, 2.4) + T(200, 130, 'F = −kx', { c: K.s, b: 1, a: 'middle' }) +
    L(257, 188, 257, 212, K.mut, 1.2, '4 4') + A(184, 203, 255, 203, K.v, 1.6, 7) + T(220, 219, 'x', { c: K.v, b: 1, a: 'middle' }) + T(176, 216, 'O', { a: 'end', c: K.mut }),
    'The spring pulls the mass back towards the mean position O with a force proportional to the displacement x.')];

  {
    const th = rad(28), px = 160, py = 20, l = 165, bx = px + l * Math.sin(th), by = py + l * Math.cos(th), g = 74;
    D['14-CQ-3'] = [fig(285, 'Forces on the bob of a simple pendulum',
      L(105, 20, 215, 20, K.f2, 4) + L(px, py, px, py + l + 25, K.mut, 1.2, '5 4') + L(px, py, bx, by, K.f2, 1.8) +
      ARC(px, py, l, 270 - 12, 270 + 40, K.ln, 1.2, '3 4') + ARC(px, py, 44, 270, 298, K.s, 1.6) + T(170, 82, 'θ', { c: K.s, b: 1 }) + T(214, 92, 'l', { b: 1, c: K.fg, z: 15 }) +
      A(bx, by, bx - 52 * Math.sin(th), by - 52 * Math.cos(th), K.v) + T(bx - 8, by - 38, 'T', { c: K.v, b: 1 }) +
      A(bx, by, bx, by + g, K.r) + T(bx - 6, by + g + 14, 'mg', { c: K.r, b: 1, a: 'middle' }) +
      A(bx, by, bx + g * Math.cos(th) * Math.sin(th), by + g * Math.cos(th) * Math.cos(th), K.g) + T(bx + 38, by + 52, 'mg cos θ', { c: K.g, b: 1 }) +
      A(bx, by, bx - g * Math.sin(th) * Math.cos(th), by + g * Math.sin(th) * Math.sin(th), K.s, 2.6) + L(150, 180, bx - 34, by + 14, K.s, 1) + T(146, 184, 'mg sin θ', { c: K.s, b: 1, a: 'end' }) +
      C(bx, by, 10, K.w) + T(px - 6, py + l + 26, 'O', { a: 'end', c: K.mut }) + T(px, 232, 'x', { c: K.mut, a: 'middle' }) + A(px + 8, 228, bx - 22, 228, K.mut, 1.1, 5),
      'The weight mg is split into mg cos θ (balanced by the tension T) and mg sin θ, the restoring force towards the mean position O.')];
  }

  {
    const X = (u) => 180 + u * 120, Y = (e) => 180 - e * 130;
    D['14-CQ-4'] = [fig(210, 'Kinetic, potential and total energy against displacement in SHM',
      A(40, 180, 340, 180, K.mut, 1.4, 7) + A(180, 190, 180, 18, K.mut, 1.4, 7) + T(340, 198, 'x', { c: K.mut, a: 'end' }) + T(188, 24, 'energy', { c: K.mut, z: 12 }) +
      P(F((u) => [X(u), Y(u * u)], -1, 1), K.v, 2.4) + P(F((u) => [X(u), Y(1 - u * u)], -1, 1), K.s, 2.4) + L(X(-1), Y(1), X(1), Y(1), K.g, 2.4) +
      L(X(-1), 180, X(-1), Y(1), K.ln, 1, '3 4') + L(X(1), 180, X(1), Y(1), K.ln, 1, '3 4') +
      T(X(-1), 198, '−x_0', { a: 'middle' }) + T(180, 204, '0', { a: 'middle' }) + T(X(1), 198, '+x_0', { a: 'middle' }) +
      T(226, 42, 'Total = ½kx_0²', { c: K.g, b: 1 }) + T(187, 84, 'K.E.', { c: K.s, b: 1 }) + T(187, 148, 'P.E.', { c: K.v, b: 1 }),
      'P.E. is greatest at the extremes, K.E. at the mean position, and their sum stays constant.')];
  }

  {
    const w = 2 * Math.PI / 2, X = (t) => 46 + t * 36, Y = (x) => 105 - x * 72;
    const heavy = (t) => { const z = 2.5, q = Math.sqrt(z * z - 1), a = -w * (z - q), b = -w * (z + q); return (b * Math.exp(a * t) - a * Math.exp(b * t)) / (b - a); };
    D['14-T-CQ-1'] = [fig(200, 'Displacement time graphs for light, critical and heavy damping',
      A(46, 105, 345, 105, K.mut, 1.4, 7) + A(46, 185, 46, 14, K.mut, 1.4, 7) + T(345, 122, 'time', { c: K.mut, a: 'end', z: 12 }) + T(53, 20, 'displacement x', { c: K.mut, z: 12 }) + T(40, 38, 'x_0', { a: 'end' }) +
      P(F((t) => [X(t), Y(Math.exp(-0.3 * t) * Math.cos(w * t))], 0, 7.8, 240), K.w, 2.2) + P(F((t) => [X(t), Y((1 + w * t) * Math.exp(-w * t))], 0, 7.8), K.g, 2.4) + P(F((t) => [X(t), Y(heavy(t))], 0, 7.8), K.s, 2.2) +
      T(124, 48, 'light', { c: K.w, b: 1 }) + T(164, 76, 'heavy', { c: K.s, b: 1 }) + L(82, 92, 98, 140, K.g, 1) + T(100, 152, 'critical', { c: K.g, b: 1 }),
      'Light damping oscillates with shrinking amplitude; critical damping returns to zero fastest without overshooting; heavy damping returns slowly.')];
  }

  /* ======================= Chapter 15 ======================= */
  {
    const src = (x, y) => C(x, y, 4.5, K.s);
    const rays = (x, y, r0, r1, c) => [0, 45, 90, 135, 180, 225, 270, 315].map((a) => A(x + r0 * Math.cos(rad(a)), y - r0 * Math.sin(rad(a)), x + r1 * Math.cos(rad(a)), y - r1 * Math.sin(rad(a)), c, 1.6, 7)).join('');
    const gap = (x, y) => L(x, y - 58, x, y - 13, K.f2, 5) + L(x, y + 13, x, y + 58, K.f2, 5);
    let left = '', right = '';
    for (let i = -1; i <= 1; i++) left += A(18, 310 + i * 9, 162, 310 + i * 9, K.s, 1.6, 7);
    for (let i = -5; i <= 5; i++) if (Math.abs(i) > 1) left += A(18, 310 + i * 11 - Math.sign(i) * 2, 76, 310 + i * 11 - Math.sign(i) * 2, K.s, 1.2, 5);
    for (let x = 206; x < 264; x += 13) right += L(x, 256, x, 364, K.w, 1.6);
    for (let r = 13; r < 80; r += 13) right += ARC(270, 310, r, -56, 56, K.w, 1.6);
    D['15-CRQ-1'] = [
      fig(400, 'Light from a point source and light through a narrow gap, drawn as rays and as waves',
        T(90, 18, 'Light as RAYS', { a: 'middle', b: 1, c: K.s, z: 14 }) + T(270, 18, 'Light as WAVES', { a: 'middle', b: 1, c: K.w, z: 14 }) + L(180, 6, 180, 390, K.ln, 1, '4 5') +
        rays(90, 112, 10, 66, K.s) + src(90, 112) + T(90, 200, 'straight lines: direction only', { a: 'middle', z: 11.5 }) +
        [18, 34, 50, 66].map((r) => C(270, 112, r, 'none', K.w, 1.8)).join('') + src(270, 112) + L(320, 112, 336, 112, K.fg, 2) + T(328, 106, 'λ', { a: 'middle', c: K.fg, b: 1 }) + T(270, 200, 'circles: points in the same phase', { a: 'middle', z: 11.5 }) +
        T(90, 236, 'Through a gap', { a: 'middle', c: K.fg }) + T(270, 236, 'Through a narrow gap', { a: 'middle', c: K.fg }) +
        gap(80, 310) + left + gap(267, 310) + right +
        T(90, 388, 'goes straight, sharp shadow', { a: 'middle', z: 11.5 }) + T(270, 388, 'spreads out: diffraction', { a: 'middle', z: 11.5 }),
        'Top: the same point source drawn both ways. Bottom: rays predict a sharp shadow, but waves spread out after a gap. Only the wave picture explains diffraction and interference.'),
      fig(190, 'Rays are perpendicular to wavefronts, for spherical and plane wavefronts',
        H(16, 'How the two pictures are linked: rays ⟂ wavefronts') +
        [26, 46, 66, 86].map((r) => ARC(28, 100, r, -42, 42, K.w, 1.8)).join('') + [-30, 0, 30].map((a) => A(28 + 8 * Math.cos(rad(a)), 100 - 8 * Math.sin(rad(a)), 28 + 112 * Math.cos(rad(a)), 100 - 112 * Math.sin(rad(a)), K.s, 1.6, 7)).join('') + src(28, 100) +
        T(80, 184, 'near a point source', { a: 'middle', z: 11.5 }) +
        [212, 236, 260, 284, 308].map((x) => L(x, 52, x, 148, K.w, 1.8)).join('') + [70, 100, 130].map((y) => A(196, y, 342, y, K.s, 1.6, 7)).join('') + P('M260 92H268V100', K.fg, 1.3) +
        T(268, 184, 'very far away: plane waves', { a: 'middle', z: 11.5 }) + T(268, 44, 'wavefronts', { c: K.w, a: 'middle', z: 11.5 }) + T(346, 88, 'rays', { c: K.s, z: 11.5, a: 'end' }),
        'A ray is simply the direction in which a wavefront moves, so it always meets the wavefront at 90°.'),
    ];
  }

  D['15-T-CQ-1'] = [fig(250, 'Huygens construction for a plane and a spherical wavefront',
    T(80, 16, '(a) Plane', { a: 'middle', b: 1, c: K.fg }) + T(265, 16, '(b) Spherical', { a: 'middle', b: 1, c: K.fg }) +
    L(55, 40, 55, 200, K.w, 2.4) + [50, 75, 100, 125, 150, 175].map((y) => C(55, y, 2.6, K.s) + ARC(55, y, 42, -50, 50, 'rgba(240,180,91,.6)', 1.2)).join('') + L(97, 40, 97, 200, K.g, 2.6) +
    T(47, 50, 'A', { a: 'end', c: K.w, b: 1 }) + T(47, 200, 'B', { a: 'end', c: K.w, b: 1 }) + T(104, 50, "A'", { c: K.g, b: 1 }) + T(104, 200, "B'", { c: K.g, b: 1 }) + A(55, 113, 96, 113, K.f2, 1.3, 6) + T(76, 109, 'ct', { a: 'middle', c: K.fg, z: 12 }) + A(112, 120, 148, 120, K.s, 1.6, 7) + T(130, 112, 'ray', { a: 'middle', z: 11.5, c: K.s }) +
    C(205, 120, 4, K.fg) + T(199, 138, 'S', { a: 'end' }) + ARC(205, 120, 70, -52, 52, K.w, 2.4) + [-45, -30, -15, 0, 15, 30, 45].map((a) => { const x = 205 + 70 * Math.cos(rad(a)), y = 120 - 70 * Math.sin(rad(a)); return C(x, y, 2.6, K.s) + ARC(x, y, 34, a - 55, a + 55, 'rgba(240,180,91,.6)', 1.2); }).join('') + ARC(205, 120, 104, -52, 52, K.g, 2.6) +
    A(209, 120, 274, 120, K.f2, 1.2, 6) + T(240, 115, 'r', { a: 'middle', c: K.fg }) + A(276, 120, 308, 120, K.f2, 1.2, 6) + T(294, 115, 'ct', { a: 'middle', c: K.fg, z: 12 }) +
    C(40, 240, 3, K.s) + T(48, 244, 'secondary sources', { z: 11.5 }) + L(170, 240, 190, 240, K.g, 2.6) + T(196, 244, 'new wavefront (envelope)', { z: 11.5 }),
    'Every point on the old wavefront sends out a wavelet of radius ct. The new wavefront is the line touching all the wavelets.')];

  D['15-T-CQ-2'] = [fig(235, "Geometry of Young's double slit experiment",
    L(60, 30, 60, 84, K.f2, 4) + L(60, 96, 60, 144, K.f2, 4) + L(60, 156, 60, 205, K.f2, 4) + L(310, 25, 310, 205, K.f2, 4) +
    T(46, 94, 'S_1', { a: 'end', b: 1 }) + T(46, 155, 'S_2', { a: 'end', b: 1 }) + A(26, 110, 26, 92, K.mut, 1.1, 5) + A(26, 130, 26, 148, K.mut, 1.1, 5) + T(26, 125, 'd', { a: 'middle', c: K.fg }) +
    L(60, 120, 310, 120, K.mut, 1.1, '5 4') + T(318, 124, 'O', { c: K.mut }) + L(60, 90, 310, 55, K.w, 1.8) + L(60, 150, 310, 55, K.v, 1.8) + L(60, 120, 310, 55, K.mut, 1.1, '2 4') + C(310, 55, 4, K.s) + T(318, 52, 'P', { c: K.s, b: 1 }) +
    L(60, 90, 79.9, 142.4, K.s, 1.5) + L(60, 150, 79.9, 142.4, K.s, 4) + L(72, 152, 92, 176, K.s, 1) + T(94, 188, 'path difference = d sin θ', { c: K.s, b: 1, z: 12.5 }) +
    ARC(60, 120, 56, 0, 14.5, K.g, 1.6) + T(124, 116, 'θ', { c: K.g, b: 1 }) +
    A(342, 92, 342, 58, K.mut, 1.1, 5) + A(342, 104, 342, 118, K.mut, 1.1, 5) + T(342, 102, 'y', { a: 'middle', c: K.fg }) +
    A(185, 220, 308, 220, K.mut, 1.1, 5) + A(185, 220, 62, 220, K.mut, 1.1, 5) + T(185, 214, 'L', { a: 'middle', c: K.fg }) + T(60, 20, 'slits', { a: 'middle', z: 11.5, c: K.mut }) + T(310, 17, 'screen', { a: 'middle', z: 11.5, c: K.mut }),
    'Light from S₂ travels an extra d sin θ to reach P. Not to scale: in the real experiment L is thousands of times larger than d, so sin θ ≈ tan θ = y/L.')];

  {
    const c = Math.cos(rad(30)), s = 0.5, atoms = [100, 160].map((y) => [30, 80, 130, 180, 230, 280, 330].map((x) => C(x, y, 4.5, K.v)).join('')).join('');
    D['15-T-CQ-4'] = [fig(235, 'Bragg reflection of X-rays from two crystal planes',
      L(20, 100, 342, 100, K.ln, 1.3) + L(20, 160, 342, 160, K.ln, 1.3) + atoms +
      A(180 - 130 * c, 100 - 130 * s, 180, 100, K.w) + A(180, 100, 180 + 130 * c, 100 - 130 * s, K.w) + A(180 - 160 * c, 160 - 160 * s, 180, 160, K.w) + A(180, 160, 180 + 160 * c, 160 - 160 * s, K.w) +
      L(180, 100, 180 - 30 * c, 145, K.g, 1.5, '4 3') + L(180, 100, 180 + 30 * c, 145, K.g, 1.5, '4 3') + L(180 - 30 * c, 145, 180, 160, K.s, 4) + L(180, 160, 180 + 30 * c, 145, K.s, 4) +
      ARC(180, 100, 46, 150, 180, K.r, 1.6) + T(124, 93, 'θ', { c: K.r, b: 1 }) + ARC(180, 100, 46, 0, 30, K.r, 1.6) + T(230, 93, 'θ', { c: K.r, b: 1 }) +
      T(150, 143, 'B', { a: 'end', z: 12 }) + T(180, 178, 'C', { a: 'middle', z: 12 }) + T(211, 143, 'D', { z: 12 }) + T(180, 88, 'A', { a: 'middle', z: 12 }) +
      A(312, 126, 312, 104, K.mut, 1.1, 5) + A(312, 138, 312, 157, K.mut, 1.1, 5) + T(312, 136, 'd', { a: 'middle', c: K.fg }) + T(64, 24, 'incident X-rays', { a: 'middle', c: K.w, z: 12 }) + T(296, 24, 'reflected X-rays', { a: 'middle', c: K.w, z: 12 }) +
      T(180, 203, 'extra path = BC + CD', { a: 'middle', c: K.s, b: 1 }) + T(180, 222, '= d sin θ + d sin θ = 2d sin θ', { a: 'middle', c: K.s, b: 1 }),
      'The lower ray travels the extra distance BC + CD. The reflected rays reinforce when 2d sin θ = nλ.')];
  }

  /* ======================= Chapter 16 ======================= */
  D['16-CRQ-3'] = [fig(225, 'Uniform field between plates at 100 V and 0 V with a positive charge',
    B(40, 40, 10, 130, K.r, K.r) + B(310, 40, 10, 130, K.w, K.w) + T(45, 32, '+100 V', { a: 'middle', c: K.r, b: 1 }) + T(315, 32, '0 V', { a: 'middle', c: K.w, b: 1 }) +
    [55, 80, 130, 155].map((y) => A(54, y, 306, y, 'rgba(240,180,91,.75)', 1.6, 7)).join('') +
    [[115, '75 V'], [180, '50 V'], [245, '25 V']].map(([x, s]) => L(x, 42, x, 168, K.v, 1.4, '5 4') + T(x, 184, s, { a: 'middle', c: K.v, z: 12 })).join('') +
    C(80, 105, 10, K.r) + T(80, 110, '+', { a: 'middle', b: 1, c: '#0D1321', z: 15 }) + A(94, 105, 150, 105, K.g, 2.6) + T(156, 101, 'force on +q', { c: K.g, b: 1, z: 12 }) +
    A(60, 216, 300, 216, K.mut, 1.3, 7) + T(180, 209, 'E points this way: V is falling', { a: 'middle', c: K.s, z: 12.5 }),
    'Along the field the potential drops 100 → 75 → 50 → 25 → 0 V. The minus sign in E = −ΔV/Δr says exactly this: E points towards lower potential.')];

  D['16-CQ-4'] = [fig(215, 'Potential difference against charge graph; the shaded triangle is the energy stored',
    `<polygon points="60,180 270,180 270,50" fill="rgba(240,180,91,.2)"/>` + AX(60, 180, 285, 165, 'charge Q', 'p.d. V') + L(60, 180, 290, 37.6, K.w, 2.4) +
    `<polygon points="165,180 181,180 181,105.1 165,115" fill="rgba(103,212,229,.55)" stroke="${K.w}"/>` + L(270, 180, 270, 50, K.f2, 1.4, '5 4') + L(60, 50, 270, 50, K.f2, 1.2, '5 4') + T(54, 54, 'V', { a: 'end', b: 1 }) + T(270, 197, 'Q', { a: 'middle', b: 1 }) + T(173, 197, 'ΔQ', { a: 'middle', c: K.w, b: 1 }) +
    T(226, 152, 'area = ½QV', { a: 'middle', c: K.s, b: 1 }) + L(162, 120, 128, 88, K.w, 1) + T(72, 82, 'strip: ΔW = VΔQ', { c: K.w, z: 12 }),
    'Each thin strip is the work VΔQ to add a little charge. All the strips together make the triangle, so the energy stored is ½QV.')];

  /* ======================= Chapter 17 ======================= */
  const sinW = (x0, y0, amp, ph, c) => P(F((t) => [x0 + t * 42, y0 - amp * Math.sin(t + ph)], 0, 2 * Math.PI * 1.08), c, 2.4);
  const xAxis = (y) => A(40, y, 345, y, K.mut, 1.3, 7) + T(345, y + 16, 'ωt', { c: K.mut, a: 'end', z: 12 }) + [['π/2', 0.5], ['π', 1], ['2π', 2]].map(([s, k]) => L(40 + k * Math.PI * 42, y - 3, 40 + k * Math.PI * 42, y + 3, K.mut, 1.2) + T(40 + k * Math.PI * 42, y + 16, s, { a: 'middle', c: K.mut, z: 11.5 })).join('');
  function reactive(cap) {
    const ph = cap ? Math.PI / 2 : -Math.PI / 2;
    return fig(290, cap ? 'Waveforms and phasors for a capacitor: current leads by 90 degrees' : 'Waveforms and phasors for an inductor: current lags by 90 degrees',
      H(16, 'Waveforms') + xAxis(90) + L(40, 30, 40, 150, K.mut, 1.3) + sinW(40, 90, 54, 0, K.w) + sinW(40, 90, 36, ph, K.s) +
      T(118, 32, 'V', { c: K.w, b: 1, z: 15 }) + (cap ? T(46, 50, 'I', { c: K.s, b: 1, z: 15 }) : T(46, 142, 'I', { c: K.s, b: 1, z: 15 })) +
      H(180, 'Phasor diagram') + (cap
        ? A(120, 268, 235, 268, K.w, 2.8, 10) + T(241, 273, 'V', { c: K.w, b: 1, z: 15 }) + A(120, 268, 120, 196, K.s, 2.8, 10) + T(108, 204, 'I', { c: K.s, b: 1, z: 15, a: 'end' }) + P('M120 256H132V268', K.fg, 1.3) + T(138, 254, '90°', { c: K.fg }) + T(252, 225, 'I leads V by 90°', { a: 'middle', b: 1, c: K.g })
        : A(120, 200, 235, 200, K.w, 2.8, 10) + T(241, 205, 'V', { c: K.w, b: 1, z: 15 }) + A(120, 200, 120, 274, K.s, 2.8, 10) + T(108, 272, 'I', { c: K.s, b: 1, z: 15, a: 'end' }) + P('M120 212H132V200', K.fg, 1.3) + T(138, 222, '90°', { c: K.fg }) + T(252, 250, 'I lags V by 90°', { a: 'middle', b: 1, c: K.g })),
      cap ? 'The current reaches its peak a quarter cycle before the voltage.' : 'The current reaches its peak a quarter cycle after the voltage.');
  }
  D['17-CQ-1'] = [reactive(true)];
  D['17-CQ-2'] = [reactive(false)];

  const rlcPhasor = () => fig(235, 'Phasor diagram of the RLC series circuit',
    A(70, 150, 345, 150, K.mut, 1.1, 6) + T(345, 167, 'I (same for all)', { a: 'end', c: K.mut, z: 12 }) + A(70, 150, 210, 150, K.g, 2.8, 9) + T(150, 168, 'V_R = IR', { c: K.g, b: 1, a: 'middle' }) +
    A(70, 150, 70, 26, K.w, 2.8, 9) + T(62, 34, 'V_L', { c: K.w, b: 1, a: 'end' }) + A(70, 150, 70, 206, K.v, 2.8, 9) + T(62, 208, 'V_C', { c: K.v, b: 1, a: 'end' }) +
    A(210, 150, 210, 82, K.f2, 1.8, 7) + T(218, 120, 'V_L − V_C', { c: K.f2, b: 1 }) + L(70, 82, 210, 82, K.ln, 1.1, '4 4') + A(70, 150, 210, 82, K.s, 3, 10) + T(134, 100, 'V', { c: K.s, b: 1, z: 15 }) +
    ARC(70, 150, 40, 0, 25.9, K.s, 1.5) + T(116, 144, 'φ', { c: K.s, b: 1 }) + T(180, 228, 'V² = V_R² + (V_L − V_C)²', { a: 'middle', c: K.fg, b: 1 }),
    'V_R is in phase with the current, V_L is 90° ahead and V_C is 90° behind, so V_L and V_C partly cancel (drawn for V_L > V_C).'.replace(/_([RLC])/g, '<sub>$1</sub>').replace('> V<sub>', '&gt; V<sub>'));
  D['17-CQ-6'] = [rlcPhasor(), fig(200, 'Current against frequency: the resonance curve',
    AX(50, 170, 295, 150, 'frequency f', 'current I') + P(F((f) => [50 + f * 130, 170 - 118 / Math.sqrt(1 + 30 * (f - 1 / f) ** 2)], 0.12, 2.15, 200), K.w, 2.4) + L(180, 170, 180, 52, K.g, 1.4, '5 4') + T(180, 187, 'f_0', { a: 'middle', c: K.g, b: 1 }) + T(192, 50, 'I = V/R (maximum)', { c: K.s, b: 1, z: 12.5 }) + T(104, 108, 'capacitive', { a: 'middle', z: 12 }) + T(104, 123, 'X_C > X_L'.replace('>', '&gt;'), { a: 'middle', z: 12 }) + T(276, 108, 'inductive', { a: 'middle', z: 12 }) + T(276, 123, 'X_L > X_C'.replace('>', '&gt;'), { a: 'middle', z: 12 }),
    'At the resonance frequency the reactances cancel, the impedance is just R and the current is greatest.')];
  D['17-T-CQ-4'] = [rlcPhasor(), fig(170, 'Impedance triangle',
    A(80, 140, 240, 140, K.g, 2.8, 9) + T(160, 158, 'R', { c: K.g, b: 1, a: 'middle', z: 15 }) + A(240, 140, 240, 40, K.w, 2.8, 9) + T(250, 96, 'X_L − X_C', { c: K.w, b: 1 }) + A(80, 140, 240, 40, K.s, 3, 10) + T(148, 82, 'Z', { c: K.s, b: 1, z: 16, a: 'end' }) + P('M228 140V128H240', K.fg, 1.3) + ARC(80, 140, 42, 0, 32, K.s, 1.5) + T(128, 132, 'φ', { c: K.s, b: 1 }) + T(180, 18, 'Divide every voltage by I', { a: 'middle', c: K.mut }),
    'Dividing each side by the common current I gives the impedance triangle: Z² = R² + (X<sub>L</sub> − X<sub>C</sub>)² by Pythagoras.')];

  D['17-T-CQ-1'] = [fig(206, 'Power in a resistor against time with the mean at half the maximum',
    AX(50, 165, 295, 150, '', 'power P') + T(345, 199, 'time', { a: 'end', c: K.mut, z: 12 }) + `<path d="${F((t) => [50 + t * 42, 165 - 110 * Math.sin(t) ** 2], 0, 2 * Math.PI)}Z" fill="rgba(240,180,91,.18)"/>` + P(F((t) => [50 + t * 42, 165 - 110 * Math.sin(t) ** 2], 0, 2 * Math.PI), K.s, 2.4) +
    L(50, 55, 325, 55, K.r, 1.3, '5 4') + T(44, 59, 'P_{max}', { a: 'end', c: K.r, z: 12 }) + L(50, 110, 325, 110, K.g, 2, '7 4') + T(44, 114, '½P_{max}', { a: 'end', c: K.g, z: 12 }) + T(182, 104, 'mean power', { a: 'middle', c: K.g, b: 1, z: 12 }) + T(50 + Math.PI * 84, 182, 'T', { a: 'middle' }) + T(50 + Math.PI * 42, 182, 'T/2', { a: 'middle' }),
    'Power is always positive. The peaks above the dashed line exactly fill the dips below it, so the mean is half the maximum.')];

  {
    /* Bridge: A (left) and B (right) are the AC terminals, top is +, bottom is −, the load R sits inside.
       D1: A→top, D2: B→top, D3: bottom→B, D4: bottom→A (arrow of the symbol = direction of current). */
    const diode = (x1, y1, x2, y2, on, name, lx, ly) => {
      const c = on ? K.g : K.ln, a = Math.atan2(y2 - y1, x2 - x1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, ux = Math.cos(a), uy = Math.sin(a), q = 9;
      const pt = (f, s) => `${n1(mx + ux * f - uy * s)},${n1(my + uy * f + ux * s)}`;
      return L(x1, y1, x2, y2, c, on ? 2.6 : 1.5) + `<polygon points="${pt(-q, q * 0.9)} ${pt(-q, -q * 0.9)} ${pt(q * 0.8, 0)}" fill="${on ? c : K.bg}" stroke="${c}" stroke-width="1.6"/>` + L(mx + ux * q * 0.8 - uy * q, my + uy * q * 0.8 + ux * q, mx + ux * q * 0.8 + uy * q, my + uy * q * 0.8 - ux * q, c, 2.4) + T(lx, ly, name, { c: on ? K.g : K.mut, b: 1, a: 'middle', z: 12.5 });
    };
    const bridge = (cx, pos) => {
      const l = [cx - 64, 120], r = [cx + 64, 120], t = [cx, 52], b = [cx, 188], on = pos;
      return diode(...l, ...t, on, 'D_1', cx - 48, 76) + diode(...r, ...t, !on, 'D_2', cx + 48, 76) + diode(...b, ...r, on, 'D_3', cx + 48, 172) + diode(...b, ...l, !on, 'D_4', cx - 48, 172) +
        L(...t, cx, 94, K.g, 2.6) + L(cx, 146, ...b, K.g, 2.6) + B(cx - 7, 94, 14, 52, K.bg, K.s, 2.2) + T(cx - 13, 125, 'R', { a: 'end', c: K.s, b: 1 }) + A(cx + 15, 100, cx + 15, 142, K.g, 2.2, 7) + T(cx + 21, 125, 'I', { c: K.g, b: 1 }) +
        L(...l, l[0], 232, K.f2) + L(...r, r[0], 232, K.f2) + L(l[0], 232, cx - 15, 232, K.f2) + L(cx + 15, 232, r[0], 232, K.f2) + C(cx, 232, 15, 'none', K.f2) + P(F((u) => [cx - 9 + u * 18, 232 - 5 * Math.sin(u * 2 * Math.PI)], 0, 1, 24), K.w, 1.8) +
        [l, r, t, b].map((p) => C(p[0], p[1], 3, K.fg)).join('') + T(l[0] - 4, 112, 'A', { a: 'end', b: 1 }) + T(r[0] + 4, 112, 'B', { b: 1 }) +
        T(l[0] + 10, 226, pos ? '+' : '−', { c: pos ? K.r : K.w, b: 1, z: 16, a: 'middle' }) + T(r[0] - 10, 226, pos ? '−' : '+', { c: pos ? K.w : K.r, b: 1, z: 16, a: 'middle' });
    };
    const ax2 = (y, yl) => A(50, y, 345, y, K.mut, 1.3, 7) + A(50, y + (yl === 'input' ? 46 : 4), 50, y - 52, K.mut, 1.3, 7) + T(345, y + 16, 'time', { c: K.mut, a: 'end', z: 12 });
    const mark = (y) => [1, 2, 3, 4].map((k) => L(50 + k * 66, 20, 50 + k * 66, y, K.ln, 1, '3 5')).join('');
    D['17-CQ-5'] = [
      fig(270, 'Full-wave bridge rectifier in the positive and negative half cycles',
        T(90, 18, 'Positive half cycle', { a: 'middle', b: 1, c: K.fg }) + T(90, 34, 'D_1 and D_3 conduct', { a: 'middle', c: K.g, z: 12 }) + T(272, 18, 'Negative half cycle', { a: 'middle', b: 1, c: K.fg }) + T(272, 34, 'D_2 and D_4 conduct', { a: 'middle', c: K.g, z: 12 }) +
        bridge(90, true) + bridge(272, false) + T(90, 265, 'AC input', { a: 'middle', c: K.mut, z: 12 }) + T(272, 265, 'AC input', { a: 'middle', c: K.mut, z: 12 }),
        'Green parts carry current; grey diodes are reverse biased (off). In both halves the current I goes down through the load R in the same direction.'),
      fig(225, 'Input sine wave and full-wave rectified output',
        mark(200) + ax2(72, 'input') + P(F((u) => [50 + u * 66, 72 - 38 * Math.sin(u * Math.PI)], 0, 4.1, 200), K.w, 2.4) + T(58, 18, 'input voltage (AC)', { c: K.w, b: 1, z: 12.5 }) +
        ax2(200, 'output') + P(F((u) => [50 + u * 66, 200 - 38 * Math.abs(Math.sin(u * Math.PI))], 0, 4.1, 260), K.s, 2.4) + T(58, 145, 'output across R (pulsating DC)', { c: K.s, b: 1, z: 12.5 }) +
        [['D_1 D_3', 0.5], ['D_2 D_4', 1.5], ['D_1 D_3', 2.5], ['D_2 D_4', 3.5]].map(([s, k]) => T(50 + k * 66, 216, s, { a: 'middle', c: K.g, z: 11.5 })).join(''),
        'Every negative half of the input is turned the right way up, so the output never goes below zero.'),
    ];
  }

  /* ======================= Chapter 18 ======================= */
  D['18-CQ-1'] = [
    fig(265, 'Apparatus for the photoelectric effect',
      B(40, 52, 280, 78, 'rgba(103,212,229,.05)', K.f2, 1.8, 30) + T(232, 46, 'evacuated tube, quartz window', { a: 'middle', c: K.mut, z: 12 }) +
      L(75, 68, 75, 114, K.r, 6) + L(285, 68, 285, 114, K.w, 6) + T(75, 148, 'metal plate', { z: 11.5, c: K.r, a: 'middle' }) + T(288, 148, 'collector', { z: 11.5, c: K.w, a: 'middle' }) +
      [0, 14, 28].map((k) => A(124 + k, 12, 82 + k * 0.3, 74 + k, K.v, 1.8, 7)).join('') + T(162, 18, 'light, hf', { c: K.v, b: 1 }) +
      [80, 94, 108].map((y, i) => C(128 + i * 22, y, 3.5, K.g) + A(134 + i * 22, y, 170 + i * 22, y, K.g, 1.6, 6)).join('') + T(242, 98, 'e⁻', { c: K.g, b: 1 }) +
      L(75, 114, 75, 133, K.f2) + L(75, 153, 75, 240, K.f2) + L(285, 114, 285, 133, K.f2) + L(285, 153, 285, 199, K.f2) + L(285, 225, 285, 240, K.f2) +
      L(75, 172, 167, 172, K.f2) + L(193, 172, 285, 172, K.f2) + C(180, 172, 13, K.bg, K.f2) + T(180, 177, 'V', { a: 'middle', b: 1 }) + C(75, 172, 2.5, K.fg) + C(285, 172, 2.5, K.fg) +
      C(285, 212, 13, K.bg, K.s) + T(285, 217, 'µA', { a: 'middle', b: 1, c: K.s, z: 12 }) +
      L(75, 240, 168, 240, K.f2) + L(168, 231, 168, 249, K.f2, 3.4) + L(176, 224, 176, 256, K.f2, 1.8) + L(184, 231, 184, 249, K.f2, 3.4) + L(192, 224, 192, 256, K.f2, 1.8) + L(192, 240, 285, 240, K.f2) + T(204, 232, '+', { b: 1, c: K.r, z: 15 }) + T(152, 232, '−', { b: 1, c: K.w, z: 15 }) + T(172, 208, 'variable, reversible supply', { a: 'middle', z: 11.5, c: K.mut }),
      'Photoelectrons cross to the collector and the microammeter µA reads the current. Reversing the supply until the current just stops gives the stopping potential V₀.'),
    fig(215, 'Maximum kinetic energy against frequency',
      A(60, 130, 345, 130, K.mut, 1.4, 7) + A(60, 205, 60, 16, K.mut, 1.4, 7) + T(345, 147, 'frequency f', { a: 'end', c: K.mut, z: 12 }) + T(67, 23, 'K.E._{max}', { c: K.mut, z: 12 }) +
      L(60, 190, 150, 130, K.ln, 1.8, '5 4') + L(150, 130, 300, 30, K.w, 2.6) + C(150, 130, 4, K.g) + T(150, 148, 'f_0', { a: 'middle', c: K.g, b: 1 }) + T(52, 194, '−φ', { a: 'end', c: K.r, b: 1 }) + P('M210 90H255V60', K.s, 1.5) + T(262, 82, 'slope = h', { c: K.s, b: 1 }) + T(106, 106, 'no emission', { z: 11.5, c: K.mut, a: 'middle' }) + T(106, 120, 'below f_0', { z: 11.5, c: K.mut, a: 'middle' }),
      'A straight line: K.E.<sub>max</sub> = hf − φ. It starts at the threshold frequency f₀ and its slope is Planck\'s constant.'),
  ];

  /* ======================= Chapter 19 ======================= */
  {
    const be = [[2, 1.11], [3, 2.57], [4, 7.07], [6, 5.33], [7, 5.61], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [27, 8.33], [40, 8.55], [56, 8.79], [75, 8.75], [90, 8.7], [120, 8.5], [140, 8.38], [160, 8.2], [180, 8.04], [208, 7.87], [238, 7.57]];
    const X = (a) => 46 + a * 1.18, Y = (e) => 205 - e * 18.5;
    D['19-CQ-1'] = [fig(245, 'Binding energy per nucleon against nucleon number',
      AX(46, 205, 300, 192, '', 'binding energy per nucleon (MeV)') + T(196, 239, 'nucleon number A', { a: 'middle', c: K.mut, z: 12 }) + [2, 4, 6, 8].map((e) => L(43, Y(e), 46, Y(e), K.mut) + T(39, Y(e) + 4, e, { a: 'end', c: K.mut, z: 11.5 })).join('') + [56, 120, 180, 238].map((a) => L(X(a), 205, X(a), 208, K.mut) + T(X(a), 221, a, { a: 'middle', c: K.mut, z: 11.5 })).join('') +
      P(pts(be.map(([a, e]) => [X(a), Y(e)])), K.w, 2.4) + C(X(4), Y(7.07), 4, K.s) + L(X(4), Y(7.07), 66, 106, K.s, 1) + T(62, 118, '⁴He', { c: K.s, b: 1 }) + C(X(56), Y(8.79), 4, K.g) + T(X(56) + 2, Y(8.79) + 28, '⁵⁶Fe: 8.8 MeV, most stable', { c: K.g, b: 1, z: 12 }) + C(X(235), Y(7.6), 4, K.r) + T(354, Y(7.6) - 10, '²³⁵U: 7.6', { c: K.r, b: 1, a: 'end', z: 12 }) + C(X(2), Y(1.11), 3.5, K.v) + T(58, Y(1.11) + 5, '²H: 1.1', { c: K.v, b: 1, z: 12 }) +
      A(102, 152, 102, 76, K.s, 2.2) + T(110, 136, 'FUSION', { c: K.s, b: 1, z: 12 }) + T(110, 151, 'light nuclei join', { z: 11.5 }) + A(292, 92, 190, 78, K.r, 2.2) + T(232, 110, 'FISSION', { c: K.r, b: 1, z: 12, a: 'middle' }) + T(232, 125, 'heavy nuclei split', { z: 11.5, a: 'middle' }),
      'The higher a nucleus sits, the more stable it is. Moving up the curve, by fusion from the left or by fission from the right, releases energy.')];
  }

  {
    const U = (x, y, r = 13) => C(x, y, r, 'rgba(169,155,245,.35)', K.v, 1.8) + T(x, y + 4, 'U', { a: 'middle', b: 1, c: K.fg, z: 12 });
    const nn = (x, y) => C(x, y, 3.6, K.w);
    let b = nn(14, 130) + A(20, 130, 46, 130, K.w, 1.8, 7) + U(62, 130) + C(80, 108, 6, K.s) + C(80, 152, 6, K.s);
    [48, 130, 212].forEach((y) => { const a = Math.atan2(y - 130, 108); b += A(62 + 17 * Math.cos(a), 130 + 17 * Math.sin(a), 170 - 17 * Math.cos(a), y - 17 * Math.sin(a), K.w, 1.8, 7) + U(170, y); [-26, 0, 26].forEach((dy) => { const q = Math.atan2(dy, 96); b += A(170 + 17 * Math.cos(q), y + 17 * Math.sin(q), 266 - 4 * Math.cos(q), y + dy, K.w, 1.5, 6) + nn(272, y + dy); }); b += C(184, y - 19, 5, K.s) + C(184, y + 19, 5, K.s); });
    D['19-CQ-2'] = [fig(285, 'Branching diagram of a fission chain reaction',
      b + T(62, 256, '1 fission', { a: 'middle', b: 1 }) + T(170, 256, '3 fissions', { a: 'middle', b: 1 }) + T(286, 256, '9 neutrons,', { a: 'middle', b: 1 }) + T(286, 271, '9 fissions next', { a: 'middle', b: 1 }) +
      nn(306, 60) + T(314, 64, 'neutron', { z: 11 }) + C(306, 82, 5, K.s) + T(314, 86, 'fragment', { z: 11 }) + C(306, 105, 7, 'rgba(169,155,245,.35)', K.v) + T(317, 109, '²³⁵U', { z: 11 }),
      'Each fission frees about three neutrons. If all of them cause new fissions the number grows 1, 3, 9, 27, … (uncontrolled). If only one per fission does, the rate stays steady (controlled).')];
  }

  /* ======================= Chapter 20 ======================= */
  {
    const cx = 150, cy = 130, R = [32, 60, 86, 110], jump = (from, deg, c) => A(cx + R[from] * Math.cos(rad(deg)), cy - R[from] * Math.sin(rad(deg)), cx + (R[0] + 3) * Math.cos(rad(deg)), cy - (R[0] + 3) * Math.sin(rad(deg)), c, 2.6, 8);
    const lab = (from, deg, s, c, dx = 0, dy = 0) => T(cx + (R[from] + 8) * Math.cos(rad(deg)) + dx, cy - (R[from] + 8) * Math.sin(rad(deg)) + dy, s, { c, b: 1, z: 14 });
    D['20-CQ-6'] = [
      fig(270, 'Inner shell transitions that give K alpha, K beta and K gamma X-rays',
        R.map((r) => C(cx, cy, r, 'none', K.ln, 1.6)).join('') + C(cx, cy, 11, K.r) + T(cx, cy + 5, '+', { a: 'middle', c: '#0D1321', b: 1, z: 15 }) +
        ['K', 'L', 'M', 'N'].map((s, i) => `<rect x="${cx - 8}" y="${cy + R[i] - 8}" width="16" height="16" fill="${K.bg}"/>` + T(cx, cy + R[i] + 5, s, { a: 'middle', b: 1, c: K.fg })).join('') +
        A(8, 46, cx - 32, cy - 22, K.w, 1.8, 7) + T(6, 36, 'fast electron', { c: K.w, z: 12 }) + C(cx - 26, cy - 18, 5, K.bg, K.r, 1.8) + A(cx - 30, cy - 10, 18, 176, K.mut, 1.5, 6) + T(4, 194, 'K electron', { z: 11.5, c: K.mut }) + T(4, 208, 'knocked out', { z: 11.5, c: K.mut }) +
        jump(1, 62, K.g) + jump(2, 24, K.s) + jump(3, -12, K.v) + lab(3, 50, 'K_α', K.g, -14, -2) + L(cx + 60 * Math.cos(rad(62)), cy - 60 * Math.sin(rad(62)), cx + 108 * Math.cos(rad(52)), cy - 108 * Math.sin(rad(52)), K.g, 1, '3 3') + lab(3, 24, 'K_β', K.s, 2, 2) + L(cx + 86 * Math.cos(rad(24)), cy - 86 * Math.sin(rad(24)), cx + 114 * Math.cos(rad(24)), cy - 114 * Math.sin(rad(24)), K.s, 1, '3 3') + lab(3, -12, 'K_γ', K.v, 2, 4) +
        T(268, 206, 'K_α: L → K', { c: K.g, z: 12.5 }) + T(268, 226, 'K_β: M → K', { c: K.s, z: 12.5 }) + T(268, 246, 'K_γ: N → K', { c: K.v, z: 12.5 }),
        'A fast electron knocks out a K-shell electron. An electron from a higher shell falls into the gap and the energy difference comes out as an X-ray photon.'),
      fig(205, 'X-ray spectrum: continuous background with characteristic peaks',
        AX(46, 175, 300, 160, 'wavelength λ', 'intensity') + P(F((u) => [80 + u * 250, 175 - 88 * Math.min(1, 9 * u) * (1 + 1.2 * u) * Math.exp(-2.6 * u)], 0, 1), K.v, 2.4) +
        P('M141 98L145 52L149 100', K.s, 2.4) + P('M176 106L180 28L184 108', K.g, 2.4) + T(143, 45, 'K_β', { a: 'middle', c: K.s, b: 1 }) + T(184, 24, 'K_α', { c: K.g, b: 1 }) + T(80, 192, 'λ_{min}', { a: 'middle', c: K.r, b: 1 }) + T(208, 62, 'sharp peaks:', { z: 12 }) + T(208, 77, 'characteristic X-rays', { z: 12 }) + T(236, 112, 'smooth curve:', { z: 12, c: K.v }) + T(236, 127, 'continuous X-rays', { z: 12, c: K.v }),
        'The smooth curve starts sharply at λ<sub>min</sub> = hc/eV. The peaks sit at wavelengths fixed by the target metal.'),
    ];
  }

  /* ======================= Chapter 21 ======================= */
  {
    const pl = (l, T0) => 1 / (Math.pow(l, 5) * (Math.exp(14388 / (l * T0)) - 1)), top = pl(0.4997, 5800), X = (l) => 46 + l * 145, Y = (l, T0) => 180 - (pl(l, T0) / top) * 140;
    D['21-CQ-3'] = [fig(210, 'Blackbody curves at 5800 K and 4500 K',
      AX(46, 180, 300, 168, 'wavelength', 'intensity') + P(F((l) => [X(l), Y(l, 5800)], 0.12, 2, 200), K.s, 2.4) + P(F((l) => [X(l), Y(l, 4500)], 0.12, 2, 200), K.r, 2.4) +
      L(X(0.5), 180, X(0.5), 40, K.s, 1.3, '4 4') + L(X(0.644), 180, X(0.644), Y(0.644, 4500), K.r, 1.3, '4 4') + T(X(0.5) - 4, 196, '500 nm', { a: 'middle', c: K.s, z: 11.5 }) + T(X(0.644) + 22, 196, '644 nm', { a: 'middle', c: K.r, z: 11.5 }) +
      T(164, 52, '5800 K (hotter, like the Sun)', { c: K.s, b: 1, z: 12 }) + T(206, 128, '4500 K (cooler, redder)', { c: K.r, b: 1, z: 12 }) + A(X(0.644) - 2, 22, X(0.5) + 4, 22, K.g, 1.6, 6) + T(150, 26, 'hotter: peak moves left', { c: K.g, z: 12 }),
      'λ<sub>max</sub>T stays the same: 500 nm × 5800 K = 644 nm × 4500 K = 2.9 × 10⁻³ m K.')];
  }

  /** Model answer + its exam diagram(s) + final answer + (numericals) sense check and warning. Used by the exercises and the mock-paper marking guide. */
  PS.answerHTML = function (q) {
    const figs = (D[q.id] || []).map((d) => `<figure class="exam-fig">${d.svg}<figcaption>${d.cap}</figcaption></figure>`).join('');
    return `${q.ans || ''}${figs ? `<p class="fig-head">Diagram to draw</p><div class="figs">${figs}</div>` : ''}${q.final ? `<p class="final"><b>Answer:</b> ${q.final}</p>` : ''}${q.after || ''}`;
  };
})();
