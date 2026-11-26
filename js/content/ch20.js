/* Chapter 20 — Medical Physics */
(function () {
  const PS = window.PS, D = PS.D, C = PS.C, R = String.raw, K = PS.K;
  PS.chapter(20).intro = R`<p>Doctors can now look inside the body without a single cut. Two of the main tools are sound too high-pitched to hear (ultrasound) and X-rays. Both are pure physics: crystals that turn squeezes into voltages, echoes that reveal depths, and electrons slammed into metal. This chapter shows how.</p>`;

  PS.sim('piezo', {
    title: 'The piezoelectric crystal: a two-way converter',
    info: 'Squeeze a quartz-like crystal and a voltage appears across it. Apply an alternating voltage and the crystal vibrates. An ultrasound probe uses both: it sends pulses, then listens for echoes.',
    h: 300,
    controls: [{ k: 'mode', label: 'Use the crystal as', type: 'select', options: [['tx', 'Transmitter: AC voltage → vibration'], ['rx', 'Receiver: pressure → voltage']], val: 'tx' }, { k: 'f', label: 'Frequency (MHz, shown slowed)', min: 1, max: 15, step: 0.5, val: 3.5 }],
    tick() {},
    draw(g, s, W, H) {
      const cx = W * 0.3, cy = H / 2, ph = Math.sin(s.t * s.f * 1.4);
      const squeeze = s.mode === 'tx' ? ph * 10 : Math.max(0, Math.sin(s.t * 1.6)) * 14;
      const w = 90 - squeeze, h = 110 + squeeze * 0.8;
      D.rect(g, cx - w / 2, cy - h / 2, w, h, C.violetA(0.35), C.violet, 2, 6);
      D.rect(g, cx - w / 2 - 6, cy - h / 2, 6, h, '#C9D1E6'); D.rect(g, cx + w / 2, cy - h / 2, 6, h, '#C9D1E6');
      const V = s.mode === 'tx' ? ph : squeeze / 14;
      for (let k = 0; k < 5; k++) { D.text(g, V > 0 ? '+' : '−', cx - w / 2 + 8, cy - h / 2 + 18 + k * 20, V > 0 ? C.rose : C.wave, 12, 'center'); D.text(g, V > 0 ? '−' : '+', cx + w / 2 - 8, cy - h / 2 + 18 + k * 20, V > 0 ? C.wave : C.rose, 12, 'center'); }
      if (s.mode === 'rx') { D.arrow(g, cx - w / 2 - 50, cy, cx - w / 2 - 10, cy, C.signal, 2.4); D.arrow(g, cx + w / 2 + 50, cy, cx + w / 2 + 12, cy, C.signal, 2.4); D.text(g, 'returning echo presses', cx, cy - h / 2 - 16, C.signal, 11, 'center'); }
      else { for (let r = 1; r < 6; r++) { const x = cx + w / 2 + 20 + r * 28 + ((s.t * 60) % 28); g.beginPath(); g.arc(cx + w / 2, cy, x - cx - w / 2, -0.5, 0.5); g.strokeStyle = C.waveA(0.7 - r * 0.1); g.lineWidth = 2; g.stroke(); } D.text(g, 'ultrasound out', cx + w / 2 + 90, cy - 50, C.wave, 11); }
      const m = D.axes(g, { x: W * 0.68, y: 30, w: W * 0.28, h: H - 70 }, [0, 6], [-1.2, 1.2], { title: s.mode === 'tx' ? 'applied voltage' : 'voltage produced', xl: 'time' });
      D.plot(g, m, (x) => (s.mode === 'tx' ? Math.sin((s.t - 6 + x) * s.f * 1.4) : Math.max(0, Math.sin((s.t - 6 + x) * 1.6))), [0, 6], C.signal, 2);
    },
    eq(s) { const lam = 1540 / (s.f * 1e6); return [s.mode === 'tx' ? { t: 'Inverse piezoelectric effect: an alternating voltage makes the crystal expand and contract at the same frequency, sending out ultrasound', c: 'hi' } : { t: 'Direct piezoelectric effect: mechanical stress separates charges in the crystal and produces a voltage', c: 'hi' }, R`In soft tissue ($v\approx1540$ m/s) at ${s.f} MHz: $\lambda=v/f=${PS.num(lam * 1000, 3)}$ mm`]; },
  });

  const LAYERS = [['gel', 1.5, 0.3], ['fat', 1.38, 1.2], ['muscle', 1.7, 2.5], ['bone', 7.8, 0.8], ['tissue', 1.63, 2.0]];
  PS.sim('echo', {
    title: 'Ultrasound A-scan: depth from echo time',
    info: 'A short pulse goes into the body. At each boundary between tissues part of it reflects back. The probe times each echo and works out the depth. Remove the gel and see what an air gap does.',
    h: 340,
    controls: [{ k: 'gel', type: 'toggle', label: 'Coupling gel between probe and skin', val: true }, { k: 'fat', label: 'Fat layer thickness', min: 0.5, max: 3, step: 0.1, val: 1.2, unit: 'cm' }, { type: 'button', label: 'Send a pulse', act: (s) => { s.tp = s.t; } }],
    init(s) { s.tp = -10; },
    tick() {},
    draw(g, s, W, H) {
      const v = 1540, layers = LAYERS.map((l) => l.slice()); layers[1][2] = s.fat; if (!s.gel) { layers[0] = ['air', 0.0004, 0.3]; }
      const x0 = 70, scale = (W * 0.5 - x0) / 7, top = 30, bh = H * 0.42;
      let x = x0; const bounds = [];
      layers.forEach(([n, Z, d], i) => { const w = d * scale; D.rect(g, x, top, w, bh, ['rgba(120,180,255,.12)', 'rgba(240,200,120,.18)', 'rgba(238,125,142,.18)', 'rgba(230,230,240,.35)', 'rgba(238,125,142,.12)'][i], C.line, 1); D.text(g, n, x + w / 2, top + bh + 14, C.mut, 11, 'center'); bounds.push([x + w, Z, n]); x += w; });
      D.rect(g, 20, top + bh / 2 - 26, 50, 52, '#2A3556', C.fg2, 2, 6); D.text(g, 'probe', 45, top + bh + 14, C.fg2, 11, 'center');
      // reflections at each boundary
      const echoes = []; let I = 1, depth = 0;
      for (let i = 0; i < layers.length; i++) {
        const Z1 = i === 0 ? 1.5 : layers[i - 1][1], Z2 = layers[i][1];
        const Rf = ((Z2 - Z1) / (Z2 + Z1)) ** 2;
        echoes.push([depth, I * Rf, layers[i][0]]); I *= 1 - Rf; depth += layers[i][2];
      }
      s.echoes = echoes;
      // pulse animation
      const el = (s.t - s.tp) * 5; // cm per s (slowed)
      if (el >= 0 && el < 16) { const pos = el <= 7 ? el : 14 - el; if (pos >= 0) D.circle(g, x0 + pos * scale, top + bh / 2, 6, C.signal); }
      // A-scan trace
      const m = D.axes(g, { x: W * 0.58, y: 26, w: W * 0.38, h: H - 70 }, [0, 100], [0, 1.05], { xl: 'echo time (µs)', title: 'A-scan: echo strength' });
      echoes.forEach(([d, a, n]) => { const t = ((2 * d) / 100 / v) * 1e6; if (t > 100) return; const hgt = Math.min(1, Math.sqrt(a) * 1.6); D.line(g, m.X(t), m.Y(0), m.X(t), m.Y(hgt), C.wave, 3); D.text(g, n, m.X(t) + 3, m.Y(hgt) - 8, C.fg2, 10); });
    },
    eq(s) {
      const bone = s.echoes && s.echoes.find((e) => e[2] === 'bone');
      const lines = [R`Depth $d=\dfrac{vt}{2}$ (the pulse goes there and back), $v\approx1540$ m s$^{-1}$`, R`Reflected fraction at a boundary $=\left(\dfrac{Z_2-Z_1}{Z_2+Z_1}\right)^2$, $Z=\rho v$ (acoustic impedance)`];
      if (!s.gel) lines.push({ t: 'Air gap: Z of air is tiny, so ~99.9% reflects at the skin. Almost nothing enters: that is why gel is used, and why lungs cannot be imaged', c: 'bad' });
      else if (bone) lines.push({ t: R`Bone echo returns after ${PS.num(((2 * bone[0]) / 100 / 1540) * 1e6, 3)} µs → depth ${PS.num(bone[0], 3)} cm. Bone reflects strongly (large Z difference)`, c: 'hi' });
      return lines;
    },
  });

  PS.sim('xraytube', {
    title: 'X-ray tube and its spectrum',
    info: 'Electrons accelerated through V kilovolts slam into a tungsten target. Braking radiation gives a smooth spectrum with a sharp short-wavelength cut-off; knocked-out inner electrons give sharp characteristic lines.',
    h: 330,
    controls: [{ k: 'kV', label: 'Tube voltage', min: 20, max: 120, step: 1, val: 80, unit: 'kV' }, { k: 'mA', label: 'Tube current (intensity)', min: 1, max: 10, step: 1, val: 5, unit: 'mA' }],
    tick() {},
    draw(g, s, W, H) {
      const tx = W * 0.05, tw = W * 0.38, cy = H * 0.4;
      D.rect(g, tx, cy - 40, tw, 80, 'rgba(150,170,220,.06)', C.line2, 1.5, 40);
      D.rect(g, tx + 14, cy - 14, 10, 28, C.rose); D.text(g, 'hot cathode', tx + 20, cy + 54, C.mut, 10, 'center');
      g.save(); g.translate(tx + tw - 40, cy); g.rotate(-0.6); D.rect(g, -6, -26, 12, 52, '#C9D1E6'); g.restore(); D.text(g, 'tungsten target', tx + tw - 40, cy + 54, C.mut, 10, 'center');
      for (let k = 0; k < s.mA; k++) { const p = ((s.t * (0.6 + s.kV / 200) + k / s.mA) % 1); D.circle(g, tx + 30 + p * (tw - 80), cy + (k - s.mA / 2) * 3, 2.2, C.wave); }
      for (let k = 0; k < 3; k++) D.arrow(g, tx + tw - 40, cy, tx + tw - 40 + 10 - k * 14, cy + 70 + k * 4, C.violetA(0.8), 1.6);
      D.text(g, `${s.kV} kV`, tx + tw / 2, cy - 54, C.fg2, 12, 'center');
      // spectrum
      const lmin = (K.h * K.c) / (K.e * s.kV * 1e3) * 1e12; // pm
      const m = D.axes(g, { x: W * 0.5, y: 26, w: W * 0.46, h: H - 70 }, [0, 120], [0, 1.15], { xl: 'wavelength (pm)', title: 'X-ray intensity' });
      D.plot(g, m, (l) => (l < lmin ? 0 : (s.mA / 10) * Math.min(1, ((l - lmin) / lmin) * 2.2) * Math.exp(-(l - lmin) / (lmin * 1.4)) * 0.9), [0, 120], C.violet, 2.2, 400);
      [[21, 'Kβ'], [24, 'Kα']].forEach(([l, n]) => { if (lmin < l && s.kV > 69.5) { D.line(g, m.X(l), m.Y(0), m.X(l), m.Y(Math.min(1.1, 0.4 + s.mA / 14)), C.signal, 3); D.text(g, n, m.X(l) + 3, m.Y(Math.min(1.1, 0.4 + s.mA / 14)) - 6, C.signal, 11); } });
      D.line(g, m.X(lmin), m.Y(0), m.X(lmin), m.Y(0.4), C.leaf, 1.2, [3, 3]); D.text(g, 'λmin', m.X(lmin) + 3, m.Y(0.45), C.leaf, 11);
    },
    eq(s) { const E = s.kV * 1e3 * K.e, lmin = (K.h * K.c) / E; return [R`Electron energy $eV=${s.kV}$ keV $=${PS.sci(E)}$ J`, { t: R`$\lambda_{min}=\dfrac{hc}{eV}=${PS.sci(lmin)}$ m (the whole energy of one electron → one photon)`, c: 'hi' }, R`Higher kV → shorter $\lambda_{min}$, more penetrating ("harder") X-rays. Higher mA → more X-rays, same wavelengths.`, s.kV <= 69.5 ? 'Below ~69.5 kV tungsten K lines cannot be excited' : 'Kα, Kβ: electrons dropping into a vacated K shell']; },
  });

  PS.sim('xcontrast', {
    title: 'Why bones look white on an X-ray',
    info: 'X-rays are absorbed more by dense, high atomic-number materials. Each strip shows how much of the beam gets through. Bright on the film means little got through.',
    h: 290,
    controls: [{ k: 'x', label: 'Thickness of each material', min: 0.5, max: 6, step: 0.1, val: 3, unit: 'cm' }, { k: 'kV', label: 'Tube voltage', min: 30, max: 120, step: 5, val: 70, unit: 'kV' }],
    draw(g, s, W, H) {
      const soft = 80 / s.kV; // energy dependence (crude)
      const mats = [['air (lung)', 0.0002], ['fat', 0.17 * soft], ['muscle', 0.21 * soft], ['bone', 0.9 * soft * soft], ['contrast agent (barium)', 3.5 * soft]];
      const bw = (W - 60) / mats.length;
      s.T = mats.map(([n, mu]) => [n, Math.exp(-mu * s.x)]);
      s.T.forEach(([n, T], i) => { const x = 30 + i * bw; D.rect(g, x + 6, 30, bw - 12, 40, C.violetA(0.25)); D.arrow(g, x + bw / 2, 80, x + bw / 2, 80 + 60 * T + 4, C.violetA(0.3 + 0.7 * T), 3); const shade = 255 - Math.round(T * 230); D.rect(g, x + 6, 160, bw - 12, 70, `rgb(${shade},${shade},${shade})`, C.line2, 1, 4); D.text(g, n, x + bw / 2, 22, C.fg2, 11, 'center'); D.text(g, `${PS.num(T * 100, 3)}% through`, x + bw / 2, 246, C.mut, 10, 'center'); });
      D.text(g, 'image on film / detector', W / 2, H - 14, C.mut, 11, 'center');
    },
    eq(s) { return [R`Transmitted intensity $I=I_0e^{-\mu x}$; $\mu$ is large for dense, high-$Z$ material`, { t: 'Contrast = difference in transmission between neighbouring tissues. Bone vs muscle: large contrast. Fat vs muscle: small contrast, so a contrast agent (barium, iodine) is used', c: 'hi' }, 'Lower kV makes soft-tissue contrast better but gives a higher dose']; },
  });

  /* ======================= TOPICS ======================= */
  PS.addTopics(20, [
    {
      id: '20.1', mins: 12,
      hook: R`Squeeze a quartz crystal and it produces a voltage. Put a voltage across it and it changes shape. That two-way trick turns a tiny crystal into both the loudspeaker and the microphone of an ultrasound scanner.`,
      body: R`
<h2>Ultrasound</h2>
<p><b>Ultrasound</b> is sound with frequency above the upper limit of human hearing, 20 kHz. Medical imaging uses 1 to 15 MHz. Like all sound it is a <b>longitudinal</b> mechanical wave that needs a medium. In soft tissue it travels at about 1540 m/s, so at 3.5 MHz its wavelength is about 0.44 mm. Short wavelengths let it resolve small structures. It is non-ionising, so it is safe even for a developing baby.</p>

<h2>The piezoelectric effect</h2>
<p>Certain crystals, such as quartz and lead zirconate titanate (PZT), have no centre of symmetry in their arrangement of ions.</p>
<ul>
<li><b>Direct piezoelectric effect:</b> when such a crystal is compressed or stretched, its positive and negative ions are displaced relative to each other, so opposite charges appear on opposite faces and a <b>voltage</b> is produced across it. Reverse the stress and the voltage reverses.</li>
<li><b>Inverse (converse) piezoelectric effect:</b> when a voltage is applied across the crystal, it changes shape slightly (expands or contracts). An alternating voltage makes it vibrate at the same frequency. If that frequency equals the crystal's natural frequency, it vibrates strongly (resonance).</li>
</ul>

<div data-sim="piezo"></div>

<h2>The ultrasound transducer</h2>
<p>The probe ("transducer") contains a piezoelectric crystal with electrodes on its faces, backed by damping material.</p>
<ol>
<li><b>Transmitting:</b> a short burst of alternating voltage at the crystal's resonant frequency makes it vibrate and send a short pulse of ultrasound into the body (inverse effect).</li>
<li><b>Receiving:</b> between pulses, the crystal "listens". Returning echoes squeeze the crystal and generate small voltages (direct effect), which are amplified and processed.</li>
<li>The damping backing stops the vibration quickly so pulses are short, giving good depth resolution.</li>
</ol>
<p>So the same crystal acts as both emitter and detector, switching between the two roles thousands of times a second.</p>`,
      keyEq: [[R`v=f\lambda`, 'wave speed (≈ 1540 m/s in tissue)']],
      exam: ['CQ 20.1: what is the piezoelectric effect and how does it let a transducer both emit and detect ultrasound.', 'MCQ: the piezoelectric effect is the principle of ultrasound transducers; ultrasound is a longitudinal sound wave.'],
      check: [
        { q: 'Ultrasound transducers work on the principle of the', o: ['Doppler effect', 'piezoelectric effect', 'photoelectric effect', 'thermoelectric effect'], a: 1, why: 'The crystal converts voltage to vibration and back.' },
        { q: 'Ultrasound is', o: ['an electromagnetic wave', 'a transverse sound wave', 'a longitudinal sound wave of frequency above 20 kHz', 'ionising radiation'], a: 2, why: 'It is sound, beyond the range of hearing.' },
        { q: 'When an alternating voltage is applied to a piezoelectric crystal, it', o: ['emits light', 'vibrates at the same frequency', 'heats up only', 'becomes magnetised'], a: 1, why: 'Inverse piezoelectric effect.' },
      ],
    },
    {
      id: '20.2', mins: 13,
      hook: R`Bats find insects in the dark by timing echoes. An ultrasound scanner does the same thing inside your body, building pictures from the time and strength of thousands of echoes.`,
      body: R`
<h2>Echoes and boundaries</h2>
<p>When ultrasound reaches a boundary between two different tissues, part of it is <b>reflected</b> and the rest is transmitted. How much reflects depends on the difference in <b>acoustic impedance</b> $Z=\rho v$ (density × speed of sound) of the two materials. The fraction of intensity reflected is</p>
$$\frac{I_r}{I_0}=\left(\frac{Z_2-Z_1}{Z_2+Z_1}\right)^2$$
<ul>
<li>Similar tissues (fat and muscle): small difference, weak echo, most energy continues deeper.</li>
<li>Soft tissue and bone: large difference, strong echo (bone also absorbs strongly, casting a "shadow" behind it).</li>
<li>Soft tissue and air: $Z$ of air is tiny, so almost 100% is reflected.</li>
</ul>

<h2>Building the image</h2>
<p>The probe sends a pulse and measures the time $t$ for each echo to return. Since the pulse travels to the boundary and back,</p>
$$d=\frac{vt}{2}$$
<p>In an <b>A-scan</b>, echo strength is plotted against time (depth) along one line, e.g. for measuring the size of an eye. In a <b>B-scan</b>, the probe sweeps many lines across the body; each echo is shown as a bright dot whose brightness depends on its strength, at a position given by its depth and the line direction. The dots together make the familiar 2-D grey image.</p>

<div data-sim="echo"></div>

<h3>Why gel is used</h3>
<p>Without it there would be a thin layer of air between probe and skin, which reflects almost all the ultrasound back, so nothing enters the body. The gel has an acoustic impedance close to skin and fills the gap, so the sound passes in.</p>

<h3>What ultrasound is good at</h3>
<p>Commonly examined: the abdomen (liver, kidneys, gall bladder), the foetus in pregnancy, the heart (echocardiography), thyroid and blood vessels. It is cheap, portable, gives real-time moving images and uses no ionising radiation. Its limits: it cannot pass through bone well and it is almost completely reflected by air, so it is not effective for imaging air-filled organs like the lungs or structures behind bone such as the adult brain.</p>

<div class="example"><div class="ex-q"><b>Worked example.</b> An echo from the far wall of a kidney returns 104 µs after the pulse is sent. How deep is the wall? ($v=1540$ m/s)</div>
<details><summary>Show solution</summary><div class="ex-a">$$d=\frac{vt}{2}=\frac{1540\times104\times10^{-6}}{2}=0.080\ \text{m}=8.0\ \text{cm}$$</div></details></div>`,
      keyEq: [[R`d=\frac{vt}{2}`, 'depth from echo time'], [R`Z=\rho v`, 'acoustic impedance'], [R`\frac{I_r}{I_0}=\left(\frac{Z_2-Z_1}{Z_2+Z_1}\right)^2`, 'reflected fraction']],
      exam: ['CQ 20.2: how an ultrasound image is built from echoes (pulse, reflection at boundaries, timing, d = vt/2, A- and B-scan).', 'CRQ 20.2: ultrasound is not effective for air-filled organs like the lungs. SAQ 20.3: the abdomen is commonly examined.'],
      check: [
        { q: 'Which body part is commonly examined using ultrasound imaging?', o: ['skull', 'bones', 'abdomen', 'teeth'], a: 2, why: 'Soft organs give good echoes; bone blocks ultrasound.' },
        { q: 'Gel is applied between the ultrasound probe and the skin to', o: ['cool the skin', 'remove the air layer that would reflect almost all the ultrasound', 'conduct electricity', 'kill germs'], a: 1, why: 'Air–skin impedance mismatch reflects ~99.9%.' },
        { q: 'An echo returns 65 µs after the pulse. With v = 1540 m/s, the depth of the boundary is about', o: ['10 cm', '5 cm', '2.5 cm', '1 cm'], a: 1, why: 'd = vt/2 = 1540 × 65×10⁻⁶ / 2 ≈ 0.05 m.' },
      ],
    },
    {
      id: '20.3', mins: 16,
      hook: R`In 1895 Wilhelm Röntgen noticed a glow from a screen across his lab while working with a cathode-ray tube. Within weeks he had photographed the bones in his wife's hand. X-rays are made by slamming fast electrons into metal.`,
      body: R`
<h2>Producing X-rays</h2>
<p>X-rays are electromagnetic waves of very short wavelength, roughly $10^{-8}$ to $10^{-13}$ m. In an X-ray tube:</p>
<ul>
<li>A heated filament (cathode) emits electrons by thermionic emission. The filament current controls how many electrons, and hence the <b>intensity</b> of the X-rays.</li>
<li>A high potential difference $V$ (tens of kilovolts) accelerates the electrons towards a target (anode) of a high-melting-point, high-$Z$ metal such as tungsten. Each electron arrives with K.E. $=eV$. The voltage controls the <b>quality</b> (penetrating power).</li>
<li>The tube is evacuated so electrons do not collide with air molecules. Over 99% of the electrons' energy becomes heat, so the target is cooled (often a rotating anode with oil cooling).</li>
</ul>

<h2>Two kinds of X-ray</h2>
<h3>Continuous X-rays (bremsstrahlung, "braking radiation")</h3>
<p>When a fast electron is deflected and slowed by the strong electric field near a nucleus in the target, it loses energy, which is emitted as an X-ray photon. Electrons lose different amounts in different encounters, so a continuous range of wavelengths is produced. The most energetic photon possible is when an electron loses <em>all</em> its K.E. in a single collision, giving a sharp <b>minimum wavelength</b>:</p>
$$eV=hf_{max}=\frac{hc}{\lambda_{min}}\qquad\Rightarrow\qquad\lambda_{min}=\frac{hc}{eV}$$
<p>Higher tube voltage → shorter $\lambda_{min}$ and harder (more penetrating) X-rays.</p>

<h3>Characteristic X-rays: inner-shell transitions</h3>
<p>A fast electron can knock out an electron from an inner shell (e.g. the K shell, n = 1) of a target atom. An electron from a higher shell then drops into the vacancy and emits a photon whose energy equals the difference between the two levels. Because these levels are fixed for each element, the photons have definite wavelengths, appearing as sharp peaks on top of the continuous spectrum, characteristic of the target metal:</p>
<ul><li>$K_\alpha$: electron falls from L (n = 2) to K.</li><li>$K_\beta$: from M (n = 3) to K, slightly more energy, shorter wavelength.</li><li>$K_\gamma$: from N (n = 4) to K. Transitions to the L shell give the L series.</li></ul>

<div data-sim="xraytube"></div>

<div class="example"><div class="ex-q"><b>Worked example (book NP 20.4).</b> A tungsten target is struck by electrons accelerated through 40 kV. Find the shortest wavelength emitted.</div>
<details><summary>Show solution</summary><div class="ex-a">$$\lambda_{min}=\frac{hc}{eV}=\frac{6.63\times10^{-34}\times3\times10^8}{1.6\times10^{-19}\times40\times10^3}=3.1\times10^{-11}\ \text{m}$$</div></details></div>

<h2>X-ray imaging and contrast</h2>
<p>X-rays passing through the body are absorbed (attenuated) to different extents: $I=I_0e^{-\mu x}$, where $\mu$, the attenuation coefficient, is large for dense materials of high atomic number. The X-rays that get through fall on a photographic film or digital detector. Where many X-rays arrive the image is dark; where few arrive it is light. So bone (calcium, high $Z$, dense) appears white, soft tissue grey, and air-filled lungs dark.</p>
<p><b>Contrast</b> is the difference in brightness between neighbouring regions of the image. It mainly depends on the difference in density, thickness and atomic number of the tissues the X-rays pass through. Bone against muscle gives high contrast. Different soft tissues absorb nearly equally and give poor contrast.</p>
<p>To improve contrast: give a <b>contrast medium</b> with high atomic number, such as a barium sulfate meal for the stomach and intestines or an iodine compound injected into blood vessels; use a lower tube voltage (softer X-rays are absorbed more differently by soft tissues); reduce scattered X-rays with a grid.</p>

<div data-sim="xcontrast"></div>`,
      keyEq: [[R`\lambda_{min}=\frac{hc}{eV}`, 'cut-off wavelength'], [R`hf=E_2-E_1`, 'characteristic line'], [R`I=I_0e^{-\mu x}`, 'attenuation']],
      exam: ['CQ 20.3: how absorption by different tissues creates contrast, with an example. CQ 20.6: inner-shell transitions, characteristic and continuous X-rays.', 'SAQ 20.4 (what causes contrast), SAQ 20.8 (Kα, Kβ, Kγ), CRQ 20.3 (low contrast → use a contrast agent).', 'NPs 20.2 and 20.4: λmin = hc/eV. NP 20.3: ΔE = hc/λ.'],
      check: [
        { q: 'Characteristic X-rays are produced by', o: ['nuclear reactions', 'inner-shell electron transitions', 'outer-shell transitions', 'ion collisions'], a: 1, why: 'An electron fills a vacancy in the K or L shell.' },
        { q: 'If the accelerating voltage of an X-ray tube is doubled, the minimum wavelength', o: ['doubles', 'halves', 'stays the same', 'becomes four times'], a: 1, why: 'λmin = hc/eV.' },
        { q: 'Contrast in an X-ray image mainly depends on', o: ['the density and thickness of the tissues', 'the patient\'s heart rate', 'the room temperature', 'the colour of the skin'], a: 0, why: 'Different absorption → different exposure of the film.' },
      ],
    },
    { id: '20.4', body: R`<p>A CT scanner rotates an X-ray tube and a ring of detectors around the patient, recording absorption from hundreds of angles through one slice. A computer reconstructs a 2-D cross-section from these, and stacking slices gives a 3-D image, with no overlapping organs. The board has removed this topic from the exam.</p>` },
    { id: '20.5', body: R`<p>In PET, a tracer containing a positron-emitting isotope is injected. Each positron meets an electron and the pair become two gamma photons travelling in opposite directions; detectors on opposite sides record them at the same instant and a computer maps where the tracer collected, showing metabolic activity. Removed from the exam.</p>` },
  ]);

  PS.addFormulas(20, [
    { name: 'Echo depth', tex: R`d=\dfrac{vt}{2}`, topic: '20.2' },
    { name: 'Acoustic impedance', tex: R`Z=\rho v`, topic: '20.2' },
    { name: 'Reflected fraction', tex: R`\dfrac{I_r}{I_0}=\left(\dfrac{Z_2-Z_1}{Z_2+Z_1}\right)^2`, topic: '20.2' },
    { name: 'X-ray cut-off wavelength', tex: R`\lambda_{min}=\dfrac{hc}{eV}`, topic: '20.3' },
    { name: 'Characteristic photon', tex: R`hf=\dfrac{hc}{\lambda}=E_2-E_1`, topic: '20.3' },
    { name: 'Attenuation', tex: R`I=I_0e^{-\mu x}`, topic: '20.3' },
  ]);
})();
