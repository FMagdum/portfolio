/**
 * Faisal Magdum — Portfolio Configuration & Structured Content
 *
 * Customize your personal details in one place below:
 * 1. `profilePhoto`: drop your portrait at `assets/faisal-photo.jpg`.
 * 2. `email` & `formEndpoint`: direct email address + FormSubmit AJAX endpoint for Submit.
 * 3. `resumeUrl`: drop your PDF at `assets/Faisal-Magdum-Resume.pdf` and set "./assets/Faisal-Magdum-Resume.pdf".
 */
window.SITE_CONFIG = {
  name: "Faisal Magdum",
  monogram: "FM.",
  title: "Mechanical Engineer | CAD, Product Development & R&D",
  location: "Maharashtra, India",
  availability: "Open to Full-Time Roles & Freelance Work",
  profilePhoto: "./assets/faisal-photo.jpg",
  linkedinUrl: "https://www.linkedin.com/in/faisal-magdum/",
  email: "faisalmagdum5@gmail.com",
  web3formsAccessKey: "", // Optional: paste a free key from https://web3forms.com for silent background email delivery
  resumeUrl: "", // Optional: "./assets/Faisal-Magdum-Resume.pdf"
};

window.CASE_STUDIES = [
  {
    id: "morphle",
    index: "01",
    company: "Morphle Labs",
    projectTitle: "M1 Whole Slide Scanner",
    subtitle: "Spring-Preloaded, 3D Adjustable Kinematic Coupling",
    category: "Medical Devices",
    domainTags: ["Precision Mechanism", "Kinematic Coupling", "Medical Imaging", "CAD Integration"],
    highlight:
      "Designed a custom spring-preloaded magnetic kinematic coupling that combined repeatable stage positioning, independent height adjustment, and tool-free removal for a precision medical imaging system.",
    keyMetrics: [
      { label: "Interface", value: "3-Point Magnetic" },
      { label: "Constraint", value: "6 DOF Engaged" },
      { label: "Adjustable Points", value: "2 Independent" },
    ],
    diagramMode: "morphle",
    diagramCaption: "Interactive schematic — click a locating feature to inspect constraint & adjustment function.",
    problem: [
      "The M1 Whole Slide Scanner required a specimen stage that could be precisely aligned perpendicular to a high-magnification imaging camera.",
      "The stage also needed to be removable and reinstalled without compromising its positional reference, within a compact mechanical envelope suitable for integration into the scanner.",
    ],
    requirements: [
      "Fine adjustment of stage alignment in three-dimensional space",
      "Repeatable positioning after removal and reinstallation",
      "Secure retention of the removable stage",
      "Compact mechanical arrangement inside the scanner assembly",
    ],
    architecture: [
      {
        title: "Three-Point Magnetic Kinematic Interface",
        body: "Three magnetic balls mounted on the removable top stage mate with three steel locating features on the stationary base — a flat contact surface, a V-groove, and a conical locating surface. Steel mating geometry enables magnetic attraction for secure, tool-free retention.",
      },
      {
        title: "Height Adjustment vs. Spring Preload",
        body: "Each locating feature sits on an individual stub. The V-groove serves as the fixed datum (no height adjustment). The flat and conical features mount on independent adjustment screws to tune angular alignment, while high-tensile springs maintain preload and prevent unwanted movement or loss of contact.",
      },
    ],
    contributions: [
      "Identified the need for a removable and repeatable precision mounting system",
      "Conceptualised the three-point magnetic kinematic coupling",
      "Designed the magnetic ball mounting arrangement",
      "Developed the flat, V-groove, and conical locating features",
      "Designed independent height-adjustment mechanisms for flat and conical supports",
      "Integrated high-tensile spring preload into the adjustment mechanism",
      "Modeled the complete kinematic coupling assembly in CAD and integrated it directly into the M1 scanner stage",
      "Validated repeatability using images captured from the scanner camera — testing was successful",
    ],
    specs: [
      { parameter: "Application", value: "Digital pathology whole-slide scanner" },
      { parameter: "Coupling principle", value: "Three-point magnetic kinematic coupling" },
      { parameter: "Locating features", value: "Flat, V-groove, Conical (steel)" },
      { parameter: "Fixed datum", value: "V-groove (no height adjustment)" },
      { parameter: "Adjusted features", value: "Flat & conical (independent screws)" },
      { parameter: "Preload mechanism", value: "High-tensile springs" },
      { parameter: "Degree of freedom", value: "6-DOF constraint when engaged" },
      { parameter: "Repeatability", value: "< 5 µm (verified via camera image capture)" },
      { parameter: "Removal", value: "Tool-free magnetic retention" },
    ],
    outcomes: [
      "Six-degree-of-freedom constraint through the three-point kinematic interface",
      "Independent height adjustment of two locating points for angular stage alignment",
      "Secure magnetic retention with tool-free stage removal",
      "Achieved repeatable removal and reinstallation of the stage within < 5 microns of image accuracy (verified with camera-captured images)",
    ],
    problemImage: {
      src: "./assets/morphle-m1-product.png",
      caption: "MorphoLens 1 (M1) Whole Slide Scanner",
      bg: "#000000",
    },
    contributionsImage: {
      src: "./assets/morphle-prototype-2020.jpg",
      caption: "Lab prototype — removable stage, objective turret & electronics integration",
    },
    recommendedVisuals: [
      "Overall scanner assembly (stage-camera relationship)",
      "Kinematic coupling exploded view",
      "Close-up of flat, V-groove, and conical locating features",
      "Sectional CAD view through flat/conical supports showing screws and springs",
      "Actual manufactured assembly",
    ],
  },
  {
    id: "planys",
    index: "02",
    company: "Planys Technologies",
    projectTitle: "200m Rated Watertight Enclosures",
    subtitle: "Pressure Vessel Design, FEA-Driven Redesign & Hyperbaric Validation",
    category: "Underwater Robotics",
    domainTags: ["Pressure Vessel", "FEA", "Material Selection", "Hyperbaric Testing"],
    highlight:
      "Developed and validated high-pressure aluminium underwater enclosures through FEA-driven load-distribution improvements, sealing upgrades, supplier sourcing, and hyperbaric testing up to 30 bar.",
    keyMetrics: [
      { label: "Operating Depth", value: "200 m (20 bar)" },
      { label: "Tested To", value: "30 bar (+50%)" },
      { label: "O-Ring Upgrade", value: "NBR → EPDM" },
    ],
    diagramMode: "planys",
    diagramCaption: "Before vs. After FEA schematic — toggle to compare bolt-loading distribution at the borosilicate glass interface.",
    problem: [
      "Underwater robotic systems (ROVs) require watertight enclosures capable of protecting sensitive electronics and imaging equipment against significant hydrostatic pressure.",
      "The objective was to develop aluminium enclosures rated to operate at depths of up to 200 metres (20 bar external pressure) and validate structural integrity through physical pressure testing.",
    ],
    requirements: [
      "Withstand 20 bar operating external pressure (200 m depth)",
      "Ensure reliable watertight sealing under sustained pressure",
      "Select appropriate transparent viewing windows and elastomer seals",
      "Prevent localized stress concentrations around bolted end-cap connections",
      "Determine aluminium wall thickness via structural simulation",
      "Validate design physically in an in-house hyperbaric chamber",
    ],
    architecture: [
      {
        title: "FEA-Driven Glass End-Cap Redesign",
        body: "Initially, the borosilicate glass window was secured directly with perimeter bolts. FEA revealed localized, non-uniform bolt-induced loading around individual fasteners. Introducing a steel reinforcement/distribution ring around the glass and bolt pattern distributed clamping loads uniformly across the sealing interface.",
      },
      {
        title: "Sealing, Sourcing & Acrylic Camera End Cap",
        body: "Upgraded the O-ring elastomer from Nitrile (NBR) to EPDM and identified a suitable borosilicate glass supplier for high-pressure applications. Also introduced acrylic end caps as an alternative architecture allowing cameras to mount directly inside the enclosure hull.",
      },
    ],
    challengeTable: [
      { challenge: "Non-uniform bolt loading around glass", solution: "Introduced steel load-distribution ring" },
      { challenge: "High-pressure sealing requirements", solution: "Upgraded O-ring from Nitrile (NBR) to EPDM" },
      { challenge: "Enclosure structural integrity", solution: "FEA-based aluminium wall thickness determination" },
      { challenge: "Transparent end-cap requirements", solution: "Sourced suitable high-pressure borosilicate glass" },
      { challenge: "Alternative camera packaging", solution: "Introduced acrylic end caps inside enclosure hull" },
      { challenge: "Physical design validation", solution: "In-house hyperbaric testing up to 30 bar" },
    ],
    contributions: [
      "Performed FEA to evaluate enclosure structural behaviour and set aluminium wall thickness",
      "Analyzed load distribution around bolted connections and the transparent end cap",
      "Redesigned the glass clamping interface with a steel load-distribution ring",
      "Sourced a suitable borosilicate glass supplier for high-pressure service",
      "Upgraded sealing material specification from NBR to EPDM",
      "Introduced acrylic camera end caps as an alternative hull-integration architecture",
      "Participated in in-house hyperbaric pressure chamber testing up to 30 bar (with safety precautions)",
    ],
    specs: [
      { parameter: "Intended operating depth", value: "200 metres" },
      { parameter: "Design pressure", value: "20 bar" },
      { parameter: "Max in-house test pressure", value: "30 bar (50% margin)" },
      { parameter: "Test equipment", value: "In-house hyperbaric pressure chamber" },
      { parameter: "Enclosure material", value: "Aluminium" },
      { parameter: "Transparent viewing window", value: "Borosilicate glass" },
      { parameter: "Alternative camera end cap", value: "Acrylic" },
      { parameter: "Initial → upgraded O-ring", value: "Nitrile (NBR) → EPDM" },
    ],
    outcomes: [
      "Eliminated localized bolt-clamp concentration through steel load-distribution ring redesign",
      "Established aluminium wall thickness via structural FEA",
      "Upgraded O-ring sealing material from NBR to EPDM and secured glass sourcing",
      "Physically validated 20-bar design to 30 bar in hyperbaric chamber testing",
      "Expanded camera integration options with acrylic end caps",
    ],
    problemImage: {
      src: "./assets/planys-dome-direct-bolts.jpg",
      caption: "Clear glass dome enclosure — original direct-bolt clamping without a steel load-distribution ring",
    },
    contributionsImage: {
      src: "./assets/planys-steel-ring.jpg",
      caption: "Steel load-distribution ring implemented around the perimeter bolt pattern on a watertight ROV enclosure",
    },
    recommendedVisuals: [
      "Complete enclosure CAD render & exploded view",
      "Before vs. After FEA stress plots (hero visual)",
      "Cross-sectional view of O-ring, glass, and distribution ring",
      "Hyperbaric pressure chamber validation setup",
      "Acrylic end-cap camera assembly",
    ],
  },
  {
    id: "m2nxt",
    index: "03",
    company: "M2NXT",
    projectTitle: "Heavy-Duty Autonomous Mobile Robot",
    subtitle: "Concept-to-Prototype Industrial AMR — 2.5-Tonne Towing Capacity",
    category: "Industrial Robotics",
    domainTags: ["AMR", "Chassis FEA", "Drivetrain Sizing", "Prototype Testing"],
    highlight:
      "Led complete mechanical development of a compact heavy-duty AMR — from initial architecture, drivetrain sizing, and chassis FEA through functional prototype build and factory floor trials.",
    keyMetrics: [
      { label: "Towing Capacity", value: "~2,500 kg" },
      { label: "Lifting Capacity", value: "~1,000 kg" },
      { label: "Envelope (mm)", value: "800×650×400" },
    ],
    diagramMode: "m2nxt",
    diagramCaption: "Architecture layout — switch between Top Plan and Side Elevation views of the 800 × 650 × 400 mm envelope.",
    problem: [
      "Industrial material handling required a heavy-duty Autonomous Mobile Robot (AMR) developed from scratch to transport heavy factory loads using LiDAR-based SLAM navigation.",
      "The core challenge was engineering a mechanically robust yet compact platform capable of substantial towing and lifting loads while preserving stability, traction, and manoeuvrability.",
    ],
    requirements: [
      "Approximately 2,500 kg towing capacity and 1,000 kg lifting capacity",
      "Compact overall envelope of 800 × 650 × 400 mm",
      "Independent motorized drive wheels with reliable ground traction",
      "Structural integrity under heavy operating loads",
      "Clean packaging for drive system, suspension, lifting, and navigation hardware",
    ],
    architecture: [
      {
        title: "Spring-Suspended Differential Drive",
        body: "Two independently driven front wheels pair with integrated planetary gearboxes and two passive rear casters. A spring-suspended mounting arrangement on both drive wheels accommodates minor floor irregularities to preserve continuous traction under varying load conditions.",
      },
      {
        title: "FEA-Validated Tubular Chassis",
        body: "A square tubular frame provides high structural load capacity within the compact 800 × 650 × 400 mm envelope while supporting motor/gearbox integration, suspension mounts, lifting provisions, and maintenance accessibility.",
      },
    ],
    contributions: [
      "Developed initial mechanical architecture, chassis, and drive system configuration",
      "Designed complete square tubular chassis assembly and independent drive wheel assemblies",
      "Developed spring-suspended drive wheel mounting arrangements",
      "Performed towing force, drive capacity, lifting load, and motor/gearbox sizing calculations",
      "Executed structural FEA on the chassis frame prior to prototype fabrication",
      "Prepared prototype manufacturing designs and iterated through build refinements",
      "Participated in physical operational trials in an industrial factory environment",
    ],
    specs: [
      { parameter: "Robot type", value: "Heavy-duty Autonomous Mobile Robot" },
      { parameter: "Navigation", value: "LiDAR-based SLAM" },
      { parameter: "Towing capacity", value: "Approximately 2,500 kg" },
      { parameter: "Lifting capacity", value: "Approximately 1,000 kg" },
      { parameter: "Overall envelope (L × W × H)", value: "800 × 650 × 400 mm" },
      { parameter: "Drive configuration", value: "Independent dual-wheel drive" },
      { parameter: "Gearbox", value: "Integrated planetary gearbox" },
      { parameter: "Rear support", value: "Two passive caster wheels" },
      { parameter: "Drive suspension", value: "Spring-loaded independent suspension" },
      { parameter: "Chassis construction", value: "Square tubular frame (FEA-validated)" },
    ],
    outcomes: [
      "Delivered complete mechanical design from blank-sheet concept to testable prototype",
      "Integrated spring-suspended planetary-geared dual drive within 800 × 650 × 400 mm",
      "Validated chassis structure via FEA before committing to fabrication",
      "Tested loaded transport between pickup and drop-off points during factory trials",
    ],
    problemImage: {
      src: "./assets/m2nxt-amr-cad-2024.jpg",
      caption: "AMR CAD assembly — square tubular frame, red drive wheels, planetary gearboxes & spring suspension",
    },
    contributionsImage: {
      src: "./assets/m2nxt-neya-amr.jpg",
      caption: "Finished heavy-duty AMR platform (red drive wheels, lift deck & industrial enclosure)",
      bg: "#ffffff",
    },
    recommendedVisuals: [
      "Complete AMR isometric CAD render",
      "Chassis square-tubular frame FEA stress plot",
      "Close-up of spring-suspended planetary drive module",
      "Factory floor physical testing photo",
    ],
  },
  {
    id: "powerhandling",
    index: "04",
    company: "PowerHandling",
    projectTitle: "Electrically Driven Cable Reel Puller",
    subtitle: "Custom Industrial Material Handling Equipment — PCH Platform",
    category: "Material Handling",
    domainTags: ["Mechanism Design", "Stability Calcs", "PCH Platform", "Prototype"],
    highlight:
      "Independently engineered a custom 2-tonne cable reel puller featuring a linear-guided rear engagement roller actuated from the operator handle — enabling front-approach extraction in confined spaces.",
    keyMetrics: [
      { label: "Reel Capacity", value: "~2 Tonnes" },
      { label: "Reel Diameter", value: "~60 inches" },
      { label: "Ownership", value: "Full Design" },
    ],
    diagramMode: "powerhandling",
    diagramCaption: "Operating sequence schematic — step through the 4 stages of confined-space reel capture and extraction.",
    problem: [
      "Conventional reel-moving equipment requires clearance behind the reel to push it forward. In confined industrial installations, insufficient rear access prevents standard pushers from operating.",
      "The custom machine needed to approach ~2-tonne, ~60-inch steel cable reels strictly from the front, engage the reel from the rear without operator access behind it, and pull it along the floor without lifting — while integrating with PowerHandling's existing PCH platform.",
    ],
    requirements: [
      "Handle steel cable reels weighing approximately 2 tonnes (~60 in. diameter)",
      "Operate in confined spaces with limited rear clearance",
      "Capture and engage the reel from the front approach only",
      "Pull the reel along the existing floor without lifting",
      "Integrate cleanly with PowerHandling's existing PCH product platform",
      "Maintain structural integrity and tipping stability during pulling",
    ],
    architecture: [
      {
        title: "Linear-Guided Rear Engagement Roller",
        body: "A mechanically actuated rear engagement roller rides along a linear guide. An operator-controlled manual lever integrated directly into the machine handle drives the roller linearly to reach behind and capture the reel from the front side.",
      },
      {
        title: "4-Step Operating Sequence",
        body: "1. Front Approach: Electric puller positions in front of the reel. 2. Reel Capture: Handle lever translates the rear engagement roller along its linear guide. 3. Engagement: Roller seats against the rear of the reel for capture. 4. Reel Extraction: Machine pulls the captured reel smoothly along the floor.",
      },
    ],
    contributions: [
      "Independently developed the complete mechanical design from concept to drawings",
      "Created full 3D CAD modelling and PCH platform integration",
      "Invented and detailed the linear-guided rear reel-engagement mechanism",
      "Designed the structural chassis and performed structural load calculations",
      "Performed stability calculations assessing machine tipping risk across reel positions",
      "Completed component integration and prepared manufacturing documentation",
    ],
    specs: [
      { parameter: "Application", value: "Confined-space steel cable reel extraction" },
      { parameter: "Reel capacity", value: "Approximately 2 tonnes" },
      { parameter: "Reel diameter", value: "Approximately 60 inches" },
      { parameter: "Operation mode", value: "Front approach, floor pull (no lift)" },
      { parameter: "Capture mechanism", value: "Linear-guided rear engagement roller" },
      { parameter: "Actuation", value: "Manual lever integrated into handle" },
      { parameter: "Platform", value: "PowerHandling existing PCH platform" },
      { parameter: "Validation", value: "Prototype manufactured and tested" },
    ],
    outcomes: [
      "Eliminated the need for rear access or conventional pushing equipment behind heavy reels",
      "Completed full mechanical design, load calculations, and tipping stability assessment independently",
      "Successfully integrated into the existing PCH product platform",
      "Prototype manufactured and tested to validate the engagement mechanism and extraction workflow",
    ],
    recommendedVisuals: [
      "Complete Reel Puller integrated with PCH platform",
      "4-stage operating sequence CAD animation/frames",
      "Close-up of linear guide & rear engagement roller mechanism",
      "Manufactured and tested prototype",
    ],
  },
];

window.PERSONAL_PROJECTS = [
  {
    id: "ai-companion",
    title: "AI Desktop Companion",
    category: "AI-Integrated Engineering",
    image: "./assets/ai-desktop-companion-real.jpg",
    isConceptIllustration: false,
    tags: ["ESP32-S3", "3.5\" Touchscreen", "LVGL UI", "3D-Printed Enclosure"],
    summary:
      "Desktop consumer-electronics prototype built around an ESP32-S3 and 3.5-inch capacitive touchscreen inside a custom 3D-printed enclosure with an LVGL interface.",
    details:
      "Combines a network-synchronized clock, device status readout, music playback controls, and AI assistant controls inside a compact desk-friendly mechanical package.",
  },
  {
    id: "kinetic-sand",
    title: "Kinetic Sand Art Machine",
    category: "Product Engineering & Rapid Prototyping",
    image: "./assets/kinetic-sand-art.gif",
    isConceptIllustration: false,
    imageFit: "contain",
    imageBg: "#080a0d",
    tags: ["Kinetic Mechanism", "Rapid Prototyping", "Product Design"],
    summary:
      "Personal product engineering and rapid prototyping exploration focused on designing and packaging a kinetic sand art machine.",
    details:
      "Built as a hands-on maker/product development build combining mechanical layout, motion packaging, and rapid prototype iteration.",
  },
  {
    id: "tracked-robot",
    title: "ESP32 RC Tracked Robot",
    category: "Product Engineering & Rapid Prototyping",
    image: "./assets/esp32-tracked-robot-studio.jpg",
    isConceptIllustration: false,
    tags: ["SOLIDWORKS", "FDM Prototyping", "300 × 255 × 130 mm"],
    summary:
      "Designed and built a 300 × 255 × 130 mm tracked robot packaging two geared motors, a custom track drive, and control electronics inside a 3D-printed chassis.",
    details:
      "Iterated on drivetrain layout, weight distribution, and obstacle clearance during physical prototyping and testing.",
  },
  {
    id: "magdum-creations",
    title: "Magdum Creations — 3D-Printed Table Lamps & Planters",
    category: "Additive Manufacturing",
    image: "./assets/magdum-creations-collage.jpg",
    isConceptIllustration: false,
    imageFit: "contain",
    imageBg: "#3d3c37",
    tags: ["FDM 3D Printing", "Consumer Products", "DFM & Packaging"],
    summary:
      "Designed and produced FDM-printed home décor consumer products, including table lamps and planters prepared for marketplace listings.",
    details:
      "Engineered printable geometry with attention to material selection, assembly workflow, aesthetics, and protective packaging.",
  },
];

window.EXPERIENCE = [
  {
    role: "Mechanical Engineer",
    company: "PowerHandling Inc.",
    period: "Apr 2024 – Present",
    location: "Remote",
    bullets: [
      "Develop mechanical assemblies and evaluate drivetrain and hydraulic lift options for battery-powered material-handling equipment, including a powered machine skate and a reel tugger.",
      "Perform drive sizing and compare motor and gearbox options against load, low-speed operation, and packaging requirements. Evaluate clamp concepts against aisle and reel geometry constraints.",
      "Document design risks in DFMEA and prepare assembly and test instructions for hydraulic lift hardware, linear guides, and speed checks. Coordinate battery and charger specifications with suppliers.",
    ],
  },
  {
    role: "Senior Mechanical Engineer",
    company: "Morphle Labs Inc.",
    period: "Oct 2019 – Aug 2023",
    location: "Bangalore, India",
    bullets: [
      "Designed and analyzed mechanical modules for digital pathology equipment. Contributed to industrial design, packaging, and product development for a whole-slide scanner and a microtome.",
      "Prepared BOMs and GD&T drawings, supported vendors during part fabrication, and collaborated with operations, quality, service, supply chain, and regulatory teams.",
      "Applied DFM, DFA, FMEA, and design verification to refine assemblies. Evaluated prototype fabrication and surface finish options and investigated module changes to improve scan speed and quality.",
    ],
  },
  {
    role: "Mechanical Design Engineer",
    company: "Planys Technologies",
    period: "Jun 2017 – Sep 2019",
    location: "Chennai, India",
    bullets: [
      "Designed modules for remotely operated underwater vehicles (ROVs), including sheet-metal enclosures and mounts for circuit boards and electronics.",
      "Developed watertight enclosure concepts for external pressures up to 20 bar and analyzed underwater components using SOLIDWORKS Simulation.",
      "Supported prototype fabrication and equipment sourcing and helped establish ISO-aligned workflows for the design team.",
    ],
  },
];

window.EARLIER_EXPERIENCE = [
  {
    role: "Mechanical Design Intern",
    company: "Posha (Nymble Labs)",
    period: "Mar 2017 – May 2017",
    summary:
      "Developed snap-fit, sheet-metal, and plastic components for prototypes of an automated cooking robot. Supported fabrication and material sourcing.",
  },
  {
    role: "Operations Research Intern",
    company: "ORMAE",
    period: "Jan 2017 – Feb 2017",
    summary:
      "Supported Python implementation of a mixed-integer optimization model for vessel routing, assisted with Gurobi and CPLEX integration, and reviewed results in Excel.",
  },
  {
    role: "Design Intern",
    company: "Faclon Labs",
    period: "Sep 2016 – Jan 2017",
    summary:
      "Designed injection-molded electronics enclosures in SOLIDWORKS. Used SOLIDWORKS Plastics and DFMPro to assess molding and manufacturability, and 3D printing to prototype.",
  },
  {
    role: "Student Design Engineer",
    company: "Team MHSSC Racing",
    period: "Mar 2014 – Jul 2016",
    summary:
      "Designed a pull-type double-wishbone suspension for a Formula Student car. Used ANSYS for structural analysis and Lotus Suspension Analysis for kinematics. Helped fabricate suspension and chassis components and fixtures.",
  },
];

window.SKILLS = [
  {
    title: "Product Design & Development",
    code: "01 / CONCEPT",
    items: [
      "Concept-to-Prototype Development",
      "Mechanism Design",
      "System Packaging & Integration",
      "Industrial Design Collaboration",
      "Drive & Load Sizing Calculations",
      "Physical Prototype Iteration",
      "Cross-Functional Team Handoff",
      "Hardware Documentation",
    ],
  },
  {
    title: "CAD Design & Simulation",
    code: "02 / DIGITAL",
    items: [
      "SOLIDWORKS",
      "SOLIDWORKS Simulation",
      "Onshape",
      "AutoCAD",
      "ANSYS",
      "Parametric Part & Assembly Modeling",
      "Finite Element Analysis (FEA)",
      "SOLIDWORKS Plastics & DFMPro",
    ],
  },
  {
    title: "Design & Validation",
    code: "03 / RIGOR",
    items: [
      "Engineering Drawings",
      "GD&T",
      "DFM / DFA",
      "DFMEA / FMEA",
      "Design Verification Testing (DVT)",
      "Bills of Materials (BOMs)",
      "Stability & Tipping Calculations",
      "ISO-Aligned Workflows",
    ],
  },
  {
    title: "Manufacturing & Prototyping",
    code: "04 / BUILD",
    items: [
      "FDM 3D Printing",
      "Sheet Metal",
      "CNC Routing",
      "Electrical Discharge Machining (EDM)",
      "Injection-Molded Enclosure Design",
      "Surface Finish Selection",
      "Vendor & Supplier Coordination",
      "Hands-On Prototype Validation",
    ],
  },
];
