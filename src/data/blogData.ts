export type FaqCategory =
  | 'All'
  | 'Condition Monitoring'
  | 'Vibration & Balancing'
  | 'Alignment & Oil'
  | 'Thermography & Service';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  relatedService: string;
  readTime: string;
  publishedDate: string;
  publishedIso: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  keywords: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Condition Monitoring',
  'Vibration & Balancing',
  'Alignment & Oil',
  'Thermography & Service',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-condition-monitoring',
    category: 'Condition Monitoring',
    question: 'What is industrial condition monitoring and how does it prevent machine failure?',
    answer:
      'Industrial condition monitoring continuously or periodically measures parameters such as vibration, shaft alignment, lubricant health, and surface temperature on operating machinery. By identifying developing mechanical or electrical faults weeks before breakdown—such as early bearing spalling, rotor unbalance, misalignment, or switchgear hotspots—plants can schedule planned maintenance instead of facing sudden unplanned shutdowns.',
  },
  {
    id: 'fft-vibration-analysis',
    category: 'Vibration & Balancing',
    question: 'How does FFT vibration analysis detect imbalance, misalignment, and bearing wear?',
    answer:
      'Fast Fourier Transform (FFT) analysis converts complex machine vibration waveforms into distinct frequency peaks. Each mechanical fault appears at a predictable frequency relative to shaft rotational speed (RPM): 1X radial peaks typically point to rotor unbalance, elevated 2X and axial harmonics signal coupling misalignment, and high-frequency non-synchronous harmonics (BPFO, BPFI, BSF) reveal rolling-element bearing wear at an early stage.',
  },
  {
    id: 'when-laser-shaft-alignment',
    category: 'Alignment & Oil',
    question: 'When does rotating machinery require precision laser shaft alignment?',
    answer:
      'Precision laser shaft alignment should be performed after every new installation, motor or pump overhaul, coupling replacement, baseplate modification, or whenever vibration analysis detects 2X shaft-speed and high axial vibration. Correcting soft foot and compensating for operating thermal growth significantly reduces radial bearing stress, prevents mechanical seal leakage, and lowers motor energy consumption.',
  },
  {
    id: 'onsite-fan-balancing',
    category: 'Vibration & Balancing',
    question: 'Can industrial fan and blower balancing be performed on-site without dismantling?',
    answer:
      'Yes. In-situ single-plane and dual-plane dynamic balancing is carried out directly on the assembled fan, ID/FD blower, or exhaust unit at normal operating speed. On-site balancing avoids crane handling, rotor disassembly, and off-site workshop transport delays while achieving ISO 1940 / ISO 21940 balance quality grades.',
  },
  {
    id: 'oil-analysis-benefits',
    category: 'Alignment & Oil',
    question: 'Why is industrial oil analysis essential for gearboxes and hydraulic systems?',
    answer:
      'Oil analysis acts as a forensic checkup for internal machine components. Monitoring kinematic viscosity, moisture ingress, particulate contamination, and elemental wear metals (such as iron, copper, and chromium) reveals abrasive wear or lubricant oxidation well before gears, pumps, or journal bearings suffer scoring or seizure.',
  },
  {
    id: 'thermography-electrical-mechanical',
    category: 'Thermography & Service',
    question: 'What faults can infrared thermography identify without shutting down production?',
    answer:
      'Non-contact infrared thermography inspects energized plant equipment under normal load to pinpoint loose HT/LT switchgear terminations, overloaded breakers, phase imbalance, transformer bushing faults, overheating motor windings, friction in under-lubricated bearings, and refractory or steam-trap energy losses—all without interrupting operations.',
  },
  {
    id: 'monitoring-frequency',
    category: 'Condition Monitoring',
    question: 'How often should condition monitoring inspections be scheduled at an industrial plant?',
    answer:
      'Inspection intervals depend on asset criticality and operating hours. Critical continuous-duty rotating assets—such as boiler feed pumps, ID/FD fans, main compressors, and kiln gearboxes—are typically inspected monthly or quarterly via route-based vibration analysis, with semi-annual infrared thermography and oil sampling. High-risk or bad-actor assets benefit from tighter diagnostic intervals until root causes are resolved.',
  },
  {
    id: 'regions-and-industries-served',
    category: 'Thermography & Service',
    question: 'Which industries and locations across India does TM Industrial Solution serve?',
    answer:
      'Based in Surat, Gujarat, TM Industrial Solution supports industrial facilities across Gujarat and throughout India. We work closely with maintenance and reliability teams across Manufacturing, Power Generation, Cement, Steel, Chemical, and Pharmaceutical plants.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'fft-vibration-analysis-guide',
    title: 'Complete Guide to FFT Vibration Analysis: Detecting Imbalance, Misalignment & Bearing Wear Early',
    seoTitle: 'FFT Vibration Analysis Guide for Rotating Machinery | TM Industrial Solution',
    metaDescription:
      'Learn how FFT vibration spectrum analysis, time waveforms, and ISO 20816 severity limits detect rotor unbalance, misalignment, and bearing wear before machine failure.',
    category: 'Vibration Analysis',
    relatedService: 'Vibration Analysis',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    publishedIso: '2026-11-18',
    image: '/src/assets/images/service_vibration_analysis_1795326765648.jpg',
    imageAlt:
      'Reliability engineer capturing triaxial FFT vibration spectrum data on an industrial electric motor bearing housing',
    excerpt:
      'How reliability engineers translate triaxial FFT frequency spectra and time waveforms into early mechanical fault diagnoses across motors, pumps, and gearboxes.',
    keywords: [
      'FFT vibration analysis',
      'condition monitoring India',
      'ISO 20816 vibration severity',
      'bearing fault detection',
      'predictive maintenance rotating machinery',
    ],
    keyTakeaways: [
      'Dominant 1X radial vibration at shaft speed typically signals rotor unbalance, while high axial 1X/2X points toward shaft misalignment.',
      'Combining FFT spectra with time waveform analysis prevents misdiagnosing impact faults such as broken gear teeth or bearing spalling.',
      'Trending X, Y, and Z velocity readings against ISO 20816 zones enables maintenance teams to plan repairs during scheduled shutdowns.',
    ],
    sections: [
      {
        heading: 'Why Overall Vibration Alone Is Not Enough',
        paragraphs: [
          'Measuring a single overall RMS velocity value tells a maintenance engineer that a motor or centrifugal pump is vibrating harder than normal, but it rarely reveals why. Replacing a bearing without knowing whether shaft misalignment, looseness, or rotor unbalance caused the overload simply restarts the failure cycle.',
          'Fast Fourier Transform (FFT) spectrum analysis breaks down the raw vibration signal into individual frequency components. Because every rotating component—shafts, fan blades, gear teeth, and rolling-element bearing races—generates vibration at specific mathematical frequencies, the FFT spectrum functions like an acoustic fingerprint of the machine.',
        ],
      },
      {
        heading: 'Recognizing Common Mechanical Fault Signatures',
        paragraphs: [
          'During route-based condition monitoring across industrial electric motors, pumps, compressors, and gearboxes, field engineers look for distinct spectral patterns:',
        ],
        bullets: [
          'Rotor Unbalance: High radial amplitude concentrated strictly at 1X running speed (RPM / 60 Hz) with a stable phase angle.',
          'Shaft Misalignment: Elevated 2X running speed alongside high axial vibration across the coupling between driver and driven units.',
          'Mechanical Looseness: Multiple integer harmonics (1X, 2X, 3X, 4X and above) indicating loose anchor bolts, cracked baseplates, or worn bearing housings.',
          'Rolling-Element Bearing Wear: High-frequency non-synchronous peaks matching Ball Pass Frequency Outer (BPFO) or Inner (BPFI) race defect zones, progressing to raised noise floors as spalling advances.',
        ],
      },
      {
        heading: 'Turning Spectral Diagnostics Into Planned Maintenance',
        paragraphs: [
          'Effective predictive maintenance links vibration severity grading (ISO 10816 / ISO 20816) with clear corrective actions. Instead of reacting to a midnight breakdown on a critical process line, plant teams receive prioritized condition reports identifying the exact bearing, coupling, or impeller requiring attention during the next planned outage.',
        ],
      },
    ],
  },
  {
    slug: 'laser-shaft-alignment-soft-foot-thermal-growth',
    title: 'Laser Shaft Alignment Best Practices: Eliminating Soft Foot and Thermal Growth Errors',
    seoTitle: 'Laser Shaft Alignment Guide: Soft Foot & Thermal Growth | TM Industrial Solution',
    metaDescription:
      'Discover how precision laser shaft alignment, soft foot correction, and thermal growth compensation extend bearing and mechanical seal life in industrial plants.',
    category: 'Laser Shaft Alignment',
    relatedService: 'Laser Shaft Alignment',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    publishedIso: '2026-11-12',
    image: '/src/assets/images/service_laser_alignment_1795326763026.jpg',
    imageAlt:
      'Precision laser shaft alignment heads mounted across an industrial electric motor and pump coupling',
    excerpt:
      'Why even slight angular or parallel shaft offsets rapidly destroy bearings and seals—and how optical laser alignment with Live Move achieves lasting mechanical precision.',
    keywords: [
      'laser shaft alignment services India',
      'soft foot correction',
      'thermal growth compensation',
      'motor pump alignment Gujarat',
      'mechanical seal reliability',
    ],
    keyTakeaways: [
      'Misalignment generates severe radial and axial reaction forces that shorten bearing life exponentially and crack flexible coupling inserts.',
      'Checking and shimming soft foot before tightening hold-down bolts prevents housing distortion that immediately ruins precision alignment.',
      'Hot-running steam turbines, boiler feed pumps, and compressors require intentional cold alignment offsets to run coaxial at operating temperature.',
    ],
    sections: [
      {
        heading: 'The Hidden Cost of Shaft Misalignment',
        paragraphs: [
          'Straightedges and feeler gauges only verify rough visual alignment—far looser than the 0.05 mm tolerances demanded by modern 1500 RPM and 3000 RPM industrial equipment. Even flexible couplings do not eliminate the radial and axial bending stresses created when driver and driven shafts are offset.',
          'Over months of continuous operation, misaligned couplings overload bearing raceways, flex mechanical seal faces until process fluid leaks, elevate bearing housing temperatures, and increase electrical current draw across the plant.',
        ],
      },
      {
        heading: 'Four Essential Steps in Precision Laser Alignment',
        paragraphs: [
          'A reliable field alignment job goes well beyond taking a single reading across the coupling:',
        ],
        bullets: [
          'Pre-Alignment Inspection & Pipe Strain Check: Confirming clean baseplates, sound anchor bolts, and zero external piping stress pulling on pump flanges.',
          'Soft Foot Correction: Identifying parallel, angular, or induced soft foot under every motor foot and correcting gaps with precision stainless steel shims.',
          'Thermal Growth Compensation: Applying calculated vertical and horizontal target offsets so hot-running machinery expands directly into true centerline alignment at operating temperature.',
          'Live Move Precision Positioning: Using real-time horizontal and vertical laser feedback during shimming and jack-bolt adjustment, followed by documented as-found and as-left tolerance reports.',
        ],
      },
      {
        heading: 'When to Schedule Precision Alignment',
        paragraphs: [
          'Always verify laser shaft alignment immediately after motor rewinding, pump overhaul, coupling replacement, or whenever condition monitoring reveals rising 2X vibration. Proper alignment delivers one of the fastest reliability returns in any industrial plant.',
        ],
      },
    ],
  },
  {
    slug: 'on-site-dynamic-balancing-industrial-fans',
    title: 'On-Site Dynamic Balancing for Industrial ID & FD Fans: Stopping Costly Rotor Vibration',
    seoTitle: 'On-Site Fan & Blower Dynamic Balancing Guide | TM Industrial Solution',
    metaDescription:
      'Reduce destructive 1X vibration in cement, power, and steel plant ID/FD fans with in-situ single-plane and dual-plane dynamic balancing without rotor removal.',
    category: 'Fan & Blower Balancing',
    relatedService: 'Fan & Blower Balancing',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    publishedIso: '2026-11-05',
    image: '/src/assets/images/service_fan_balancing_1795326764542.jpg',
    imageAlt:
      'Heavy-duty industrial centrifugal blower impeller assembly prepared for on-site dynamic balancing',
    excerpt:
      'How in-situ single-plane and dual-plane dynamic balancing restores smooth operation on heavy process fans while avoiding crane work and workshop downtime.',
    keywords: [
      'on-site dynamic balancing India',
      'fan and blower balancing',
      'ID FD fan vibration reduction',
      'ISO 1940 balancing',
      'dual plane balancing service',
    ],
    keyTakeaways: [
      'Process dust buildup, abrasive blade wear, and thermal warping are the leading causes of sudden 1X vibration in industrial exhaust blowers.',
      'In-situ field balancing corrects rotor unbalance inside its actual bearings and operating housing—accounting for real aerodynamic and structural dynamics.',
      'Before adding trial weights, engineers verify structural looseness, shaft straightness, and resonance so balancing solves the genuine root cause.',
    ],
    sections: [
      {
        heading: 'Why Industrial Fans Lose Balance During Service',
        paragraphs: [
          'Centrifugal ID fans, FD blowers, baghouse exhaust fans, and kiln coolers operate in harsh thermal and dust-laden environments. Even after being shop-balanced when new, uneven particulate buildup on impeller vanes, localized erosion, or thermal distortion shifts the rotor center of mass away from its geometric axis of rotation.',
          'Because centrifugal unbalance force increases with the square of rotational speed, a small mass asymmetry at 1000–1500 RPM creates enormous cyclical stress on pillow-block bearings, pedestals, foundation bolts, and ductwork.',
        ],
      },
      {
        heading: 'Single-Plane vs. Dual-Plane In-Situ Balancing',
        paragraphs: [
          'Selecting the right balancing method depends on impeller geometry and shaft mounting configuration:',
        ],
        bullets: [
          'Single-Plane Balancing: Effective for narrow-width impellers where static unbalance dominates and bearing readings move in phase.',
          'Dual-Plane Dynamic Balancing: Required for wider centrifugal drums, double-inlet fans, and overhung rotors where both static force and couple unbalance exist.',
          'Pre-Balance Mechanical Verification: Checking bearing clearance, baseplate anchor tightness, belt tension, and acoustic or structural resonance prior to applying correction weights.',
        ],
      },
      {
        heading: 'Faster Return to Service Without Dismantling',
        paragraphs: [
          'Removing a multi-ton fan impeller and shipping it to an off-site balancing machine can keep a production unit offline for days. On-site dynamic balancing completes phase measurement, trial runs, and permanent weight trimming directly in place—restoring vibration to ISO 1940 / ISO 21940 standards within a short planned outage.',
        ],
      },
    ],
  },
  {
    slug: 'industrial-oil-analysis-wear-metals-viscosity',
    title: 'Industrial Oil Analysis Explained: Reading Wear Metals, Viscosity & Contamination Early',
    seoTitle: 'Industrial Oil Analysis Guide: Wear Metals & Contamination | TM Industrial Solution',
    metaDescription:
      'Protect industrial gearboxes, turbines, and hydraulic systems with structured oil analysis tracking particle contamination, moisture, viscosity, and wear metals.',
    category: 'Oil Analysis',
    relatedService: 'Oil Analysis',
    readTime: '6 min read',
    publishedDate: 'October 2026',
    publishedIso: '2026-10-28',
    image: '/src/assets/images/service_oil_analysis_1795326764444.jpg',
    imageAlt:
      'Lubrication specialist inspecting an amber industrial gearbox lubricant sample in a clean diagnostic laboratory',
    excerpt:
      'How routine lubricant sampling reveals microscopic gear wear, water ingress, and additive breakdown long before vibration levels spike.',
    keywords: [
      'industrial oil analysis India',
      'gearbox oil contamination testing',
      'wear metals lubricant analysis',
      'kinematic viscosity monitoring',
      'condition based lubrication',
    ],
    keyTakeaways: [
      'Oil analysis often detects microscopic wear particles and moisture contamination earlier than mechanical vibration sensors on slow-speed heavy gearboxes.',
      'Tracking elemental wear metals identifies exactly which internal metallurgy—steel gears, bronze cages, or babbitt bearings—is wearing.',
      'Condition-based oil replacement reduces lubricant waste while eliminating the risk of running degraded, oxidized oil in critical equipment.',
    ],
    sections: [
      {
        heading: 'Lubricants as an Early Warning System',
        paragraphs: [
          'Inside every industrial gearbox, hydraulic power unit, and circulating bearing sump, oil continuously sweeps over loaded metallic contact surfaces. Every microscopic flake of gear tooth wear, trace of cooling-water leakage, or dust particle drawn through a worn breather becomes suspended in the lubricant.',
          'Rather than waiting for elevated gearbox temperatures or audible gear whine, structured oil analysis examines the lubricant itself to reveal internal health without opening a single inspection hatch.',
        ],
      },
      {
        heading: 'Three Core Pillars of Industrial Oil Analysis',
        paragraphs: [
          'A complete lubricant health evaluation examines three complementary diagnostic dimensions:',
        ],
        bullets: [
          'Contamination Analysis: Measuring solid particulate cleanliness (ISO 4406 particle counts) and moisture content that destroy protective oil film thickness.',
          'Wear Metal Profiling: Quantifying elemental concentrations—such as Iron (gears/shafts), Copper and Tin (bronze bushings/cages), Chromium (rings/bearings), and Aluminum—to pinpoint active wear zones.',
          'Viscosity & Fluid Chemistry: Verifying kinematic viscosity at 40°C/100°C and tracking oxidation or additive depletion to ensure the oil still protects under heavy mechanical load.',
        ],
      },
      {
        heading: 'Integrating Oil Analysis With Vibration Monitoring',
        paragraphs: [
          'Vibration analysis and oil analysis reinforce one another. On slow-speed kiln drives, rolling mill gearboxes, and hydraulic pumps, combining periodic lubricant diagnostics with FFT spectral tracking provides unmatched visibility into asset health.',
        ],
      },
    ],
  },
  {
    slug: 'infrared-thermography-electrical-switchgear',
    title: 'Infrared Thermography for HT/LT Switchgear: Preventing Electrical Hotspots & Trips',
    seoTitle: 'Industrial Infrared Thermography Inspection Guide | TM Industrial Solution',
    metaDescription:
      'Prevent switchgear fires, loose busbar failures, and unplanned power outages using non-contact infrared thermography on live electrical and mechanical equipment.',
    category: 'Thermography',
    relatedService: 'Thermography',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    publishedIso: '2026-10-19',
    image: '/src/assets/images/service_thermography_1795326766519.jpg',
    imageAlt:
      'Reliability engineer inspecting an industrial electrical distribution switchgear panel with a handheld infrared thermal camera',
    excerpt:
      'Why non-contact thermal imaging under normal operating load is the safest, fastest way to uncover high-resistance electrical joints and mechanical friction hotspots.',
    keywords: [
      'infrared thermography inspection India',
      'electrical switchgear hotspot detection',
      'thermal imaging audit Gujarat',
      'preventive electrical maintenance',
      'mechanical thermography',
    ],
    keyTakeaways: [
      'Loose lugs, oxidized busbar joints, and overloaded breakers generate localized Joule heating long before visible insulation charring or arc flash occurs.',
      'Infrared surveys are 100% non-contact and conducted while panels, transformers, and motors run under normal production load.',
      'Quantitative Delta-T temperature differentials rank each anomaly by severity so electrical teams fix critical risks first.',
    ],
    sections: [
      {
        heading: 'Stopping Electrical Failures Before Arc Flash or Fire',
        paragraphs: [
          'Thermal cycling, vibration, and corrosion gradually loosen electrical connections inside HT/LT switchgear panels, motor control centers (MCCs), capacitor banks, and transformer bushings. As contact resistance increases, heat rises proportionally to the square of current load.',
          'Infrared thermography makes these invisible thermal anomalies immediately clear on high-resolution radiometric images—allowing maintenance teams to tighten, clean, or replace failing terminations during scheduled shutdowns rather than after a catastrophic panel trip.',
        ],
      },
      {
        heading: 'Beyond Electrical Panels: Mechanical & Process Thermography',
        paragraphs: [
          'In addition to electrical distribution networks, industrial thermal imaging uncovers mechanical and energy losses across plant equipment:',
        ],
        bullets: [
          'Rotating Machinery: Overheating bearing housings caused by lubrication starvation, over-greasing, or severe coupling misalignment.',
          'Electric Motors: Blocked cooling fins, phase voltage imbalance, and localized stator winding hot spots.',
          'Process & Utility Systems: Failed steam traps, damaged kiln or furnace refractory linings, and blocked heat exchanger tubes.',
        ],
      },
      {
        heading: 'Actionable Visual & Thermal Reporting',
        paragraphs: [
          'Every thermographic inspection delivers side-by-side infrared thermograms and daylight reference photos, recorded load conditions, Delta-T severity ratings, and exact panel or feeder identification so electricians can locate and rectify faults without guesswork.',
        ],
      },
    ],
  },
  {
    slug: 'root-cause-vibration-troubleshooting-pumps-gearboxes',
    title: 'Root Cause Vibration Troubleshooting: Solving Chronic Bad-Actor Pumps and Gearboxes',
    seoTitle: 'Root Cause Vibration Troubleshooting for Industrial Machinery | TM Industrial Solution',
    metaDescription:
      'Stop recurring bearing and seal failures on bad-actor pumps, fans, and gearboxes with phase analysis, natural frequency bump tests, and structured RCFA.',
    category: 'Troubleshooting',
    relatedService: 'Troubleshooting',
    readTime: '6 min read',
    publishedDate: 'October 2026',
    publishedIso: '2026-10-08',
    image: '/src/assets/images/service_troubleshooting_1795326764008.jpg',
    imageAlt:
      'Reliability engineer performing multi-channel diagnostic vibration troubleshooting beside an industrial gearbox',
    excerpt:
      'How cross-channel phase testing, structural resonance bump tests, and run-up analysis permanently resolve chronic machinery breakdowns.',
    keywords: [
      'vibration troubleshooting services India',
      'root cause failure analysis RCFA',
      'structural resonance bump test',
      'bad actor pump reliability',
      'gearbox vibration diagnostics',
    ],
    keyTakeaways: [
      'Repeatedly replacing failed bearings or mechanical seals without investigating resonance, pipe strain, or VFD excitation guarantees repeat breakdowns.',
      'Phase measurements and bump tests rapidly distinguish structural resonance from standard rotor unbalance or misalignment.',
      'Post-repair validation measurements confirm that engineering modifications permanently lowered dynamic stress.',
    ],
    sections: [
      {
        heading: 'Breaking the Cycle of Repeat Machinery Breakdowns',
        paragraphs: [
          'Almost every large manufacturing, chemical, steel, or power facility has "bad-actor" machines—a centrifugal pump that burns through mechanical seals every few months, a VFD-driven blower that vibrates violently at specific speeds, or a gearbox with chronic noise despite fresh bearings.',
          'Standard preventive checks rarely resolve these complex problems because the true driver often sits outside the failed component itself: baseplate flexibility, structural resonance near running speed, cavitation, piping thermal strain, or aerodynamic pulsation.',
        ],
      },
      {
        heading: 'Advanced Diagnostic Techniques Used in Field Troubleshooting',
        paragraphs: [
          'When routine checks are not enough, specialized diagnostic testing isolates the exact physical mechanism:',
        ],
        bullets: [
          'Cross-Channel Phase Analysis: Measuring relative motion across bearing housings, baseplates, and structural supports to expose looseness, cocked bearings, or base distortion.',
          'Impact Bump Testing: Exciting stationary frames, motor stands, and piping to measure natural frequencies and identify structural resonance.',
          'Run-Up & Coast-Down Transient Testing: Tracking amplitude and phase across changing speeds on VFD-driven machines to pinpoint critical speeds and electrical vs. mechanical excitation.',
          'Multi-Discipline Correlation: Combining vibration spectra, laser alignment checks, oil wear debris, and thermal imaging into a unified Root Cause Failure Analysis (RCFA).',
        ],
      },
      {
        heading: 'From Diagnosis to Verified Long-Term Reliability',
        paragraphs: [
          'True troubleshooting finishes only after corrective mechanical or structural recommendations—such as baseplate stiffening, detuning support resonance, correcting pipe strain, or optimizing VFD operating bands—are verified with clean post-repair vibration signatures.',
        ],
      },
    ],
  },
];
