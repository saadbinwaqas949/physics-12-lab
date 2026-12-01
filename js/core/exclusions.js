/* =====================================================================
   EXCLUDED SYLLABUS — single source of truth + safeguard.
   Transcribed from the board's "excluded syllabus" table (PECTAA, Physics 12,
   Chapters 13–21). Nothing listed here may enter an exercise list, quiz,
   or mock paper. The guard below is applied when questions are REGISTERED
   and again when any bank is BUILT, so an excluded item is blocked twice.
   ===================================================================== */
(function () {
  const PS = window.PS;

  /* Topics removed by the board (numbers as printed in the textbook).
     Note: the board's list numbers the Chapter 17 items 17.10–17.12; in this
     edition RC-series is 17.10, RL-series is 17.11 and Rectification is 17.14.
     We exclude by topic, so both numberings are covered. */
  const TOPICS = {
    '13.6': 'Stellar evolution',
    '14.4': 'Simple harmonic motion and uniform circular motion',
    '14.6': 'Graphical representation of S.H.M',
    '14.11': 'Sharpness of resonance',
    '15.4': 'Interference of microwaves',
    '15.7': "Newton's rings",
    '15.8': 'Diffraction grating',
    '16.6': 'Combined capacitance of capacitors',
    '16.9': 'Exponential decay of discharging capacitor through resistor',
    '17.10': 'AC through RC-series circuit',
    '17.11': 'AC through RL-series circuit',
    '17.14': 'Rectification (board list: 17.12) including smoothing',
    '18.5': 'Wave particle duality',
    '18.6': 'Electron microscope',
    '18.7': 'Atomic spectra',
    '19.3': 'Nuclear reactor',
    '19.6': 'Radioactive tracers',
    '19.7': 'Annihilation reactions',
    '20.4': 'Computed tomography scanning (CT-Scan)',
    '20.5': 'Positron emission tomography scanning (PET-Scan)',
    '21.6': 'Emission and absorption spectra from different stars',
    '21.7': 'Cosmic redshift: evidence for an expanding universe',
    '21.10': 'Ocean currents and wind patterns',
    '21.15': 'Satellite remote sensing',
  };

  /* Worked examples removed by the board. */
  const EXAMPLES = ['13.3', '13.4', '13.5', '14.3', '16.5', '16.6', '16.7', '16.10', '17.1', '17.5', '19.4'];

  /* Exercise questions removed by the board, exactly as listed.
     MCQ = multiple choice, SAQ = short answer, CRQ = constructed response,
     CQ = comprehensive question, NP = numerical problem. */
  const BOARD = {
    13: { MCQ: [7, 8], SAQ: [7, 8], CRQ: [3, 4], CQ: [4, 6], NP: [5, 6] },
    14: { MCQ: [8], SAQ: [5, 7], CRQ: [4, 5], CQ: [2], NP: [1, 3, 4] },
    15: { MCQ: [2, 3, 7, 8], SAQ: [6, 7, 8, 9], CRQ: [4], CQ: [], NP: [5, 6, 7] },
    16: { MCQ: [4, 8, 10], SAQ: [6, 7], CRQ: [4, 5], CQ: [3, 5], NP: [6, 8, 9] },
    17: { MCQ: [1, 3, 7, 8], SAQ: [4, 6], CRQ: [6], CQ: [3, 4], NP: [1, 6] },
    18: { MCQ: [2, 4, 6, 8, 9], SAQ: [8, 9, 10], CRQ: [1, 3, 5, 9, 10], CQ: [3, 4], NP: [2, 7, 8] },
    19: { MCQ: [3, 4, 5, 9], SAQ: [4, 5, 6], CRQ: [1, 2, 6], CQ: [3, 5], NP: [5, 6] },
    20: { MCQ: [1, 2, 6, 9], SAQ: [1, 6], CRQ: [1, 4, 5, 6], CQ: [4, 5], NP: [] },
    21: { MCQ: [6, 9, 10], SAQ: [5, 7], CRQ: [1, 3, 5, 6], CQ: [5, 6], NP: [6, 7] },
  };

  /* For BOOK exercise questions the board's list above is the only rule: a book
     question is excluded if and only if its number is on that list. These book
     questions are NOT on the list even though they touch a removed topic, so they
     stay in the exercises, quizzes and mock papers (the board can still ask them). */
  const KEPT = {
    '17-CQ-5': 'Full-wave rectification (topic 17.14 is removed, but this question is not on the list)',
    '18-CQ-2': 'de Broglie waves and wave-particle duality (topic 18.5 is removed, but this question is not on the list)',
    '18-CRQ-2': 'Light both ejects electrons and diffracts (wave-particle duality, topic 18.5)',
    '19-MCQ-10': 'The second MCQ printed as "19.9" (K.E. of fission fragments). The board\'s 19.9 is the tracer MCQ, topic 19.6',
    '19-CRQ-7': 'Neutrons absorbed in boron rods (nuclear reactor, topic 19.3)',
    '20-SAQ-5': 'CT scan compared with a standard X-ray (topic 20.4)',
    '20-SAQ-7': 'What "CT" stands for (topic 20.4)',
    '21-CRQ-4': 'Galaxy spectra if the universe were not expanding (cosmic redshift, topic 21.7)',
    '21-MCQ-8': 'The five components of the climate system (topic 21.9 is still in the syllabus)',
  };

  const TYPES = { MCQ: 'MCQ', SAQ: 'Short answer', CRQ: 'Constructed response', CQ: 'Comprehensive', NP: 'Numerical' };

  const idSet = new Set();
  Object.keys(BOARD).forEach((ch) => Object.keys(BOARD[ch]).forEach((t) => BOARD[ch][t].forEach((n) => idSet.add(`${ch}-${t}-${n}`))));

  /* Words that only appear in removed topics. Used by the automated checker
     (tests/verify-exclusions.js) and as a last-line runtime warning for
     questions written for this site (source: 'site'). */
  const RED_FLAGS = [
    /newton'?s rings?/i, /diffraction grating/i, /grating/i, /microwave/i, /stellar|neutron star|white dwarf|black hole|red giant/i,
    /sharpness of resonance|quality factor/i, /uniform circular motion|projection of (a )?particle/i,
    /in series and (in )?parallel|series combination|parallel combination|equivalent capacitance|combined capacitance/i,
    /time constant|exponential(ly)? decay/i, /rc[- ]series|rl[- ]series|rectif|bridge rectifier|smoothing capacitor|ripple voltage/i,
    /wave[- ]particle duality/i, /electron microscope/i, /balmer|lyman|paschen|line spectr|emission spectr|absorption spectr/i,
    /nuclear reactor|moderator|control rod|cadmium|coolant|critical mass/i, /tracer/i, /annihilat/i, /positron|\bPET\b/i,
    /computed tomography|\bCT\b|ct-scan/i, /redshift|red shift|doppler shift/i, /ocean current|wind pattern|coriolis|thermohaline/i, /remote sensing|satellite/i,
  ];

  PS.EXCL = { TOPICS, EXAMPLES, BOARD, KEPT, TYPES, RED_FLAGS };

  PS.guard = {
    blocked: [],
    isExcludedTopic(id) { return Object.prototype.hasOwnProperty.call(TOPICS, String(id)); },
    /** Returns a reason string if the question must not be used, else null. */
    reason(q) {
      if (!q || !q.id) return 'question has no id';
      if (idSet.has(q.id)) return `listed in the board's excluded exercises (${q.id})`;
      if (!q.topic) return 'question is not tagged with a topic';
      // Book questions: the board's list (above) is the only rule. Questions written for
      // this site must also stay out of removed topics.
      if (q.src !== 'book') {
        const topics = Array.isArray(q.topic) ? q.topic : [q.topic];
        for (const t of topics) if (this.isExcludedTopic(t)) return `belongs to removed topic ${t} (${TOPICS[t]})`;
      }
      if (q.src === 'site') {
        const text = [q.q, ...(q.options || [])].join(' ');
        const hit = RED_FLAGS.find((re) => re.test(text));
        if (hit && !q.flagOk) return `site-written question mentions a removed-topic keyword (${hit})`;
      }
      return null;
    },
    /** Filter a list, recording (and loudly logging) anything blocked. */
    admit(list, where) {
      return list.filter((q) => {
        const r = this.reason(q);
        if (r) {
          this.blocked.push({ id: q && q.id, where, reason: r });
          console.error(`[exclusion guard] blocked ${q && q.id} in ${where}: ${r}`);
          return false;
        }
        return true;
      });
    },
  };
})();
