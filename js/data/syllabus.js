/* Chapter + topic map of the Punjab textbook "Physics 12" (chapters 13–21).
   `x: true` marks topics removed by the board (they show as struck-through and
   never feed questions). Order = textbook order = recommended study order. */
(function () {
  const PS = window.PS;
  const CH = [
    { n: 13, title: 'Thermal Physics', short: 'Gases from the molecule up', paper: '2 MCQs, 4 short questions in Q.2, shares Q.5 with Chapter 14',
      topics: [['13.1', 'Brownian motion'], ['13.2', 'Kinetic theory of gases'], ['13.3', 'Pressure of a gas'], ['13.4', 'Average translational kinetic energy'], ['13.5', 'Kinetic theory and statistical physics'], ['13.6', 'Stellar evolution', true]] },
    { n: 14, title: 'Simple Harmonic Motion', short: 'Everything that wobbles', paper: '2 MCQs, 4 short questions in Q.2, shares Q.5 with Chapter 13',
      topics: [['14.1', 'Oscillations and their vocabulary'], ['14.2', 'Simple harmonic motion'], ['14.3', 'Practical S.H.M systems'], ['14.4', 'S.H.M and uniform circular motion', true], ['14.5', 'Phase'], ['14.6', 'Graphical representation of S.H.M', true], ['14.7', 'Conservation of energy in S.H.M'], ['14.8', 'Free and forced oscillations'], ['14.9', 'Damped oscillations'], ['14.10', 'Resonance'], ['14.11', 'Sharpness of resonance', true], ['14.12', 'Standing waves and resonance in action']] },
    { n: 15, title: 'Physical Optics', short: 'Light behaving as a wave', paper: '2 MCQs, 4 short questions in Q.2, shares Q.6 with Chapter 16',
      topics: [['15.1', 'Wavefront'], ['15.2', "Huygens' principle"], ['15.3', 'Interference'], ['15.4', 'Interference of microwaves', true], ['15.5', "Young's double slit experiment"], ['15.6', 'Interference in thin films'], ['15.7', "Newton's rings", true], ['15.8', 'Diffraction grating', true], ['15.9', 'Diffraction of X-rays by crystals']] },
    { n: 16, title: 'Electrostatics', short: 'Potential, energy and capacitors', paper: '2 MCQs, 4 short questions in Q.3, shares Q.6 with Chapter 15',
      topics: [['16.1', 'Electric potential difference'], ['16.2', 'Electric potential'], ['16.3', 'Electric potential energy'], ['16.4', 'Capacitors and capacitance'], ['16.5', 'Parallel plate capacitor and dielectrics'], ['16.6', 'Combined capacitance of capacitors', true], ['16.7', 'Energy stored in a capacitor'], ['16.8', 'Charging and discharging a capacitor'], ['16.9', 'Exponential decay of a discharging capacitor', true], ['16.10', 'Uses of capacitors']] },
    { n: 17, title: 'Alternating Current', short: 'Current that keeps turning around', paper: '2 MCQs, 4 short questions in Q.3, the whole of Q.7',
      topics: [['17.1', 'AC and its characteristics'], ['17.3', 'Phase of AC'], ['17.5', 'AC through a resistor'], ['17.6', 'AC through an inductor'], ['17.7', 'Choke'], ['17.8', 'AC through a capacitor'], ['17.9', 'Impedance'], ['17.10', 'AC through RC-series circuit', true], ['17.11', 'AC through RL-series circuit', true], ['17.12', 'RLC-series circuit and resonance'], ['17.13', 'RLC-parallel circuit'], ['17.14', 'Rectification and smoothing', true], ['17.16', 'Self induction'], ['17.17', 'Mutual induction']] },
    { n: 18, title: 'Quantum Physics', short: 'When light comes in lumps', paper: '2 MCQs, 4 short questions in Q.3, shares Q.8 with Chapter 19',
      topics: [['18.1', 'Quantum theory of radiation'], ['18.2', 'Photoelectric effect'], ['18.3', 'Compton effect'], ['18.4', 'Wave nature of particles'], ['18.5', 'Wave-particle duality', true], ['18.6', 'Electron microscope', true], ['18.7', 'Atomic spectra', true], ['18.8', 'Uncertainty principle']] },
    { n: 19, title: 'Nuclear and Particle Physics', short: 'Energy locked in the nucleus', paper: '2 MCQs, 3 short questions in Q.4, shares Q.8 with Chapter 18',
      topics: [['19.1', 'Mass defect and binding energy'], ['19.2', 'Nuclear fission'], ['19.3', 'Nuclear reactor', true], ['19.4', 'Nuclear fusion'], ['19.5', 'Activity and half-life'], ['19.6', 'Radioactive tracers', true], ['19.7', 'Annihilation reactions', true]] },
    { n: 20, title: 'Medical Physics', short: 'Physics that sees inside you', paper: '2 MCQs, 3 short questions in Q.4, shares Q.9 with Chapter 21',
      topics: [['20.1', 'Ultrasound and the piezoelectric effect'], ['20.2', 'Diagnostic use of ultrasound'], ['20.3', 'X-rays: production and imaging'], ['20.4', 'CT scanning', true], ['20.5', 'PET scanning', true]] },
    { n: 21, title: 'Space and Environment', short: 'Stars, the universe, our climate', paper: '1 MCQ, 3 short questions in Q.4, shares Q.9 with Chapter 20',
      topics: [['21.1', 'Luminosity of a star'], ['21.2', 'Radiant flux intensity'], ['21.3', 'Standard candles'], ['21.4', 'Blackbody radiation: Wien and Stefan'], ['21.5', 'Radius of a star'], ['21.6', 'Emission and absorption spectra of stars', true], ['21.7', 'Cosmic redshift', true], ['21.8', "Hubble's law"], ['21.9', "Earth's climate system"], ['21.10', 'Ocean currents and wind patterns', true], ['21.11', 'Energy from the Sun and the energy budget'], ['21.12', 'Atmospheric circulation'], ['21.13', 'Salt, density and ocean circulation'], ['21.14', 'Thermohaline circulation'], ['21.15', 'Satellite remote sensing', true]] },
  ];
  CH.forEach((c) => {
    PS.chapters.push({ n: c.n, title: c.title, short: c.short, paper: c.paper, topics: c.topics.map((t) => t[0]) });
    PS.addTopics(c.n, c.topics.map((t) => ({ id: t[0], title: t[1], excluded: !!t[2] })));
  });
  PS.allowedTopics = (ch) => PS.chapter(ch).topics.map((id) => PS.topics[id]).filter((t) => !t.excluded);
  PS.topicOrder = () => PS.chapters.flatMap((c) => PS.allowedTopics(c.n).map((t) => t.id));
})();
