export const seedData = {
  team: {
    advisors: [
      {
        id: 1,
        name: 'Faculty Advisor',
        role: 'Academic Advisor',
        affiliation: 'Faculty of Engineering, University of Ruhuna',
        photo: null,
      },
      {
        id: 2,
        name: 'Faculty Coordinator',
        role: 'Coordinator',
        affiliation: 'Faculty of Engineering, University of Ruhuna',
        photo: null,
      },
    ],
    executive: [
      { id: 1, name: 'Team Captain', role: 'Captain', division: 'Marvel Crew — FSR' },
      { id: 2, name: 'Vice Captain', role: 'Vice Captain', division: 'Marvel Crew — FSR' },
      { id: 3, name: 'Chief Operating Officer', role: 'COO', division: 'Marvel Crew — FSR' },
    ],
    divisions: [
      {
        id: 'mechanical',
        name: 'Mechanical Division',
        color: 'crimson',
        subteams: [
          { name: 'Drivetrain Team', lead: 'TBA' },
          { name: 'Structural & Composite Team', lead: 'TBA' },
          { name: 'Dynamics Team', lead: 'TBA' },
        ],
      },
      {
        id: 'electrical',
        name: 'Electrical Division',
        color: 'gold',
        subteams: [
          { name: 'High Voltage Team', lead: 'TBA' },
          { name: 'Control Systems Team', lead: 'TBA' },
          { name: 'Low Voltage Team', lead: 'TBA' },
        ],
      },
      {
        id: 'simulation',
        name: 'Simulation Division',
        color: 'crimson',
        subteams: [
          { name: 'Data Analysis', lead: 'TBA' },
          { name: 'Vehicle Simulation', lead: 'TBA' },
          { name: 'FEA / CFD', lead: 'TBA' },
        ],
      },
      {
        id: 'operations',
        name: 'Operations Division',
        color: 'gold',
        subteams: [
          { name: 'Finance & Documentation', lead: 'TBA' },
          { name: 'Marketing & Creative Design', lead: 'TBA' },
          { name: 'Public Relations', lead: 'TBA' },
        ],
      },
    ],
    testimonials: [
      {
        id: 1,
        quote:
          'A space saved for our graduating alumni to share placement stories from across the global motorsports and engineering industry.',
        name: 'Coming Soon',
        role: 'Alumni Spotlight',
      },
    ],
  },

  projects: [
    {
      id: 1,
      slug: 'leona-2',
      name: 'Leona 2.0',
      tagline: 'Debut IC Build — 25 years of engineering excellence',
      status: 'Showcased — REXTRO 2025',
      year: 2025,
      hero: null,
      overview:
        'Leona 2.0 is Marvel Crew\'s premier internal combustion racing platform, marking FSR\'s public debut and a celebration of 25 years of engineering excellence at the Faculty of Engineering, University of Ruhuna.',
      specs: {
        chassis: 'Tubular steel space-frame, FSAE-compliant geometry',
        powertrain: 'Single-cylinder 4-stroke IC engine, chain final drive',
        suspension: 'Double-wishbone front & rear, pushrod actuated dampers',
        battery: '12V automotive-grade starter & ECU power rail',
        aerodynamics: 'Minimal-drag nose cone, optional rear wing test pack',
      },
      designHighlights: [
        'In-house tubular chassis FEA validated for torsional rigidity',
        'Custom-fabricated suspension uprights & hubs',
        'Modular bodywork enabling rapid swap during pit sessions',
      ],
      timeline: [
        { year: 2024, milestone: 'Concept lock and chassis CAD freeze' },
        { year: 2025, milestone: 'Fabrication, assembly, and shakedown' },
        { year: 2025, milestone: 'Public debut at REXTRO 2025' },
      ],
      gallery: [],
    },
    {
      id: 2,
      slug: 'ev-project',
      name: 'EV Project',
      tagline: 'Active development — 100% electric powertrain',
      status: 'Active Development',
      year: 2026,
      hero: null,
      overview:
        'Our active electric vehicle program transitions FSR to 100% electric propulsion with an in-house custom chassis and a safety-first high-voltage battery architecture, targeting Formula Bharat 2028.',
      specs: {
        chassis: 'In-house custom monocoque-hybrid space-frame (under design)',
        powertrain: 'High-efficiency AC motor with single-speed reduction (target)',
        suspension: 'Pushrod-actuated, adjustable anti-roll bars',
        battery: 'Custom Li-ion accumulator, BMS-monitored, IMD-protected HV system',
        aerodynamics: 'CFD-iterated front wing, rear wing, and side-pods',
      },
      designHighlights: [
        'High-voltage safety architecture aligned with FSAE EV rules',
        'Battery thermal modelling and pack-level FEA',
        'Driverless-ready sensor mounting points for future autonomy work',
      ],
      timeline: [
        { year: 2026, milestone: 'EV concept lock & accumulator architecture' },
        { year: 2027, milestone: 'Powertrain bench testing & track shakedown' },
        { year: 2028, milestone: 'Formula Bharat 2028 international debut target' },
      ],
      gallery: [],
    },
    {
      id: 3,
      slug: 'future-concepts',
      name: 'Future Concepts',
      tagline: 'Autonomous & international competition track',
      status: 'Research',
      year: 2028,
      hero: null,
      overview:
        'Forward-looking research targeting the Formula Student autonomous category at Formula Bharat and entry into international Formula Student competitions.',
      specs: {
        chassis: 'TBD — derived from EV platform',
        powertrain: 'Driverless EV',
        suspension: 'TBD',
        battery: 'TBD',
        aerodynamics: 'TBD',
      },
      designHighlights: [
        'Perception stack research (LiDAR + stereo camera fusion)',
        'Autonomous planning & control prototype in simulation',
      ],
      timeline: [
        { year: 2028, milestone: 'Autonomous category readiness review' },
      ],
      gallery: [],
    },
  ],

  gallery: [
    {
      id: 'rextro-2025',
      title: 'Album 01 — REXTRO 2025',
      description: 'High-resolution photos from the debut public showcase exhibition.',
      cover: null,
      assets: [],
    },
    {
      id: 'build-process',
      title: 'Album 02 — Build Process & Fabrication',
      description: 'Behind-the-scenes engineering, machining, and CAD design milestones.',
      cover: null,
      assets: [],
    },
    {
      id: 'workshop-testing',
      title: 'Album 03 — Workshop & Testing',
      description: 'Trackside footage, sensor calibration, and dynamic vehicle testing setups.',
      cover: null,
      assets: [],
    },
    {
      id: 'recruitment-events',
      title: 'Album 04 — Recruitment & Team Events',
      description: 'Awareness sessions, group milestones, and team building.',
      cover: null,
      assets: [],
    },
  ],

  sponsors: {
    tiers: [
      { id: 'platinum', name: 'Platinum Partners', sponsors: [] },
      { id: 'gold', name: 'Gold Partners', sponsors: [] },
      { id: 'silver', name: 'Silver Partners', sponsors: [] },
      { id: 'bronze', name: 'Bronze Partners', sponsors: [] },
    ],
    packagePdfUrl: '/assets/FSR-Sponsorship-Package.pdf',
  },

  news: [
    {
      id: 1,
      title: 'Awareness & Recruitment Session 2026',
      category: 'Public Session',
      date: '2026-02-15',
      excerpt:
        'FSR opens its 2026 recruitment funnel with an institution-wide awareness session covering all four divisions.',
      body:
        'Join us for an open session covering Mechanical, Electrical, Simulation, and Operations divisions. Learn about the EV programme roadmap and how to apply to Marvel Crew — FSR.',
    },
    {
      id: 2,
      title: 'Leona 2.0 Public Debut at REXTRO 2025',
      category: 'Milestone',
      date: '2025-09-01',
      excerpt:
        'Our debut IC platform Leona 2.0 was unveiled at REXTRO 2025, marking 25 years of engineering excellence.',
      body:
        'Leona 2.0 represents the culmination of a year-long design and build cycle and serves as the foundation for the EV programme that follows.',
    },
    {
      id: 3,
      title: 'EV Phase 1 — Accumulator Architecture Review',
      category: 'Technical Phase',
      date: '2026-04-20',
      excerpt:
        'High-voltage team completes the accumulator architecture review for the FSR EV programme.',
      body:
        'The HV team finalized cell selection, thermal layout, and BMS integration strategy in line with FSAE EV rules.',
    },
  ],
};

// CLI: `npm run seed` to reset db.json to seed content.
if (import.meta.url === `file://${process.argv[1]}`) {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const dataDir = path.resolve(__dirname, '..', '..', 'data');
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, 'db.json');
  const shape = {
    ...seedData,
    inquiries: [],
    applications: [],
    messages: [],
  };
  fs.writeFileSync(dbPath, JSON.stringify(shape, null, 2));
  console.log(`Seeded ${dbPath}`);
}
