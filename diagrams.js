/**
 * Precision Vector Engineering Schematics (SVG)
 * Grounded strictly in verified geometry & specs from Faisal Magdum's case study PDFs.
 * Styled using CSS custom properties so diagrams seamlessly adapt to Light Drafting & Dark Blueprint modes.
 */
window.EngineeringDiagrams = {
  /**
   * 01. Morphle Labs — 3-Point Spring-Preloaded Magnetic Kinematic Coupling
   * Interactive highlight state: "flat" | "vgroove" | "conical" | "overview"
   */
  morphle(active = "overview") {
    const isFlat = active === "flat";
    const isV = active === "vgroove";
    const isCone = active === "conical";
    const hi = (cond) => (cond ? "var(--signal)" : "var(--accent)");
    const strokeW = (cond) => (cond ? "2.4" : "1.5");
    const op = (cond) => (active === "overview" || cond ? "1" : "0.42");

    return `
    <svg viewBox="0 0 640 310" class="eng-svg" role="img" aria-label="Three-point spring-preloaded magnetic kinematic coupling schematic">
      <defs>
        <pattern id="m-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid-line)" stroke-width="0.7"/>
        </pattern>
        <marker id="m-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)"/>
        </marker>
      </defs>
      <rect width="640" height="310" fill="url(#m-grid)"/>

      <!-- Divider -->
      <line x1="295" y1="24" x2="295" y2="286" stroke="var(--border-strong)" stroke-dasharray="4 4"/>
      <text x="20" y="28" class="svg-label-mono">FIG 1A · TOP PLAN (BASE STUBS)</text>
      <text x="315" y="28" class="svg-label-mono">FIG 1B · SECTION — ADJUSTABLE STUB</text>

      <!-- Base Plate Plan -->
      <rect x="38" y="48" width="232" height="214" rx="14" fill="var(--surface-elevated)" stroke="var(--ink)" stroke-width="1.5"/>
      <rect x="48" y="58" width="212" height="194" rx="9" fill="none" stroke="var(--border-strong)" stroke-dasharray="5 3"/>

      <!-- Triangular Kinematic Coupling Line -->
      <polygon points="154,96 86,204 222,204" fill="none" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/>

      <!-- Optical / Stage Center Reference -->
      <circle cx="154" cy="164" r="22" fill="none" stroke="var(--ink-muted)" stroke-dasharray="4 3" stroke-width="1"/>
      <line x1="124" y1="164" x2="184" y2="164" stroke="var(--ink-muted)" stroke-width="0.9"/>
      <line x1="154" y1="136" x2="154" y2="194" stroke="var(--ink-muted)" stroke-width="0.9"/>
      <text x="154" y="167" text-anchor="middle" class="svg-micro">STAGE</text>

      <!-- 1. Conical Stub (Top) -->
      <g opacity="${op(isCone)}" class="svg-node">
        <circle cx="154" cy="96" r="22" fill="var(--bg)" stroke="${hi(isCone)}" stroke-width="${strokeW(isCone)}"/>
        <circle cx="154" cy="96" r="13" fill="none" stroke="${hi(isCone)}" stroke-width="1.2"/>
        <circle cx="154" cy="96" r="4.5" fill="${hi(isCone)}"/>
        <text x="154" y="131" text-anchor="middle" class="svg-micro">CONICAL · ADJ (3 DOF)</text>
      </g>

      <!-- 2. V-Groove Stub (Bottom Left — Fixed Reference) -->
      <g opacity="${op(isV)}" class="svg-node">
        <circle cx="94" cy="204" r="22" fill="var(--bg)" stroke="${hi(isV)}" stroke-width="${strokeW(isV)}"/>
        <line x1="78" y1="193" x2="110" y2="215" stroke="${hi(isV)}" stroke-width="2"/>
        <line x1="83" y1="188" x2="115" y2="210" stroke="${hi(isV)}" stroke-width="1"/>
        <line x1="73" y1="198" x2="105" y2="220" stroke="${hi(isV)}" stroke-width="1"/>
        <circle cx="94" cy="204" r="4" fill="${hi(isV)}"/>
        <text x="98" y="241" text-anchor="middle" class="svg-micro">V-GROOVE · FIX (2)</text>
      </g>

      <!-- 3. Flat Stub (Bottom Right) -->
      <g opacity="${op(isFlat)}" class="svg-node">
        <circle cx="214" cy="204" r="22" fill="var(--bg)" stroke="${hi(isFlat)}" stroke-width="${strokeW(isFlat)}"/>
        <rect x="198" y="196" width="32" height="16" rx="3" fill="none" stroke="${hi(isFlat)}" stroke-width="1.3"/>
        <circle cx="214" cy="204" r="4" fill="${hi(isFlat)}"/>
        <text x="210" y="241" text-anchor="middle" class="svg-micro">FLAT · ADJ (1)</text>
      </g>

      <!-- Total Constraint Footer -->
      <text x="154" y="284" text-anchor="middle" class="svg-label-mono">Σ CONSTRAINTS = 3 + 2 + 1 = 6 DOF</text>

      <!-- RIGHT: Cross-section of Adjustable Stub + Magnetic Ball + High-Tensile Spring -->
      <!-- Removable Top Stage -->
      <rect x="318" y="64" width="234" height="26" rx="4" fill="var(--surface-elevated)" stroke="var(--ink)" stroke-width="1.5"/>
      <text x="435" y="81" text-anchor="middle" class="svg-caption-bold">REMOVABLE TOP STAGE</text>

      <!-- Magnetic Ball -->
      <circle cx="435" cy="112" r="22" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="428" cy="105" r="5" fill="#fff" opacity="0.55"/>
      <text x="502" y="109" class="svg-caption">Magnetic Ball</text>
      <text x="502" y="121" class="svg-micro">(tool-free mount)</text>
      <line x1="458" y1="112" x2="497" y2="112" stroke="var(--ink-muted)" stroke-width="1"/>

      <!-- Steel Locating Feature / Stub -->
      <path d="M 393 128 L 415 128 L 435 142 L 455 128 L 477 128 L 477 186 L 393 186 Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>
      <text x="322" y="154" class="svg-caption">Steel Stub</text>
      <text x="322" y="166" class="svg-micro">Flat / Conical</text>
      <line x1="378" y1="154" x2="393" y2="154" stroke="var(--ink-muted)" stroke-width="1"/>

      <!-- Base Housing -->
      <path d="M 318 198 L 393 198 L 393 246 L 477 246 L 477 198 L 552 198 L 552 262 L 318 262 Z" fill="var(--surface-elevated)" stroke="var(--ink)" stroke-width="1.5"/>
      <text x="515" y="236" text-anchor="middle" class="svg-micro">BASE</text>

      <!-- High-Tensile Preload Springs (Left & Right of stub) -->
      <g stroke="var(--signal)" stroke-width="1.8" fill="none">
        <polyline points="405,186 413,193 397,200 413,207 397,214 413,221 397,228 405,234"/>
        <polyline points="465,186 473,193 457,200 473,207 457,214 473,221 457,228 465,234"/>
      </g>
      <text x="322" y="218" class="svg-caption" fill="var(--signal)">Preload</text>
      <text x="322" y="230" class="svg-caption" fill="var(--signal)">Springs</text>
      <line x1="364" y1="216" x2="395" y2="210" stroke="var(--signal)" stroke-width="1"/>

      <!-- Adjustment Screw (Center) -->
      <rect x="428" y="186" width="14" height="68" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>
      <line x1="428" y1="196" x2="442" y2="196" stroke="var(--accent)" stroke-width="1"/>
      <line x1="428" y1="205" x2="442" y2="205" stroke="var(--accent)" stroke-width="1"/>
      <line x1="428" y1="214" x2="442" y2="214" stroke="var(--accent)" stroke-width="1"/>
      <line x1="428" y1="223" x2="442" y2="223" stroke="var(--accent)" stroke-width="1"/>
      <line x1="428" y1="232" x2="442" y2="232" stroke="var(--accent)" stroke-width="1"/>
      <rect x="422" y="254" width="26" height="11" rx="2" fill="var(--accent)"/>
      <!-- Up/Down arrow -->
      <line x1="494" y1="188" x2="494" y2="246" stroke="var(--ink-muted)" stroke-width="1.1" marker-start="url(#m-arr)" marker-end="url(#m-arr)"/>
      <text x="454" y="284" text-anchor="middle" class="svg-label-mono">INDEPENDENT HEIGHT ADJUSTMENT SCREW</text>
    </svg>`;
  },

  /**
   * 02. Planys Technologies — 200m Rated Watertight Enclosure
   * Interactive Before vs After FEA clamping comparison
   */
  planys(mode = "compare") {
    const showBefore = mode === "before" || mode === "compare";
    const showAfter = mode === "after" || mode === "compare";

    const beforePanel = `
      <g transform="${mode === "compare" ? "translate(20, 44)" : "translate(160, 44)"}">
        <rect x="0" y="0" width="286" height="232" rx="8" fill="var(--surface-elevated)" stroke="var(--signal)" stroke-width="1.5"/>
        <text x="14" y="22" class="svg-label-mono" fill="var(--signal)">ORIGINAL · DIRECT BOLT CLAMPING</text>

        <!-- Glass Circle -->
        <circle cx="88" cy="122" r="56" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="1.5"/>
        <circle cx="88" cy="122" r="42" fill="none" stroke="var(--ink-muted)" stroke-dasharray="3 3" stroke-width="1"/>

        <!-- Localized high-stress zones at 6 bolt locations -->
        ${[0, 60, 120, 180, 240, 300]
          .map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const bx = 88 + 49 * Math.cos(rad);
            const by = 122 + 49 * Math.sin(rad);
            return `
              <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="13" fill="var(--signal)" opacity="0.28"/>
              <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="8" fill="var(--signal)" opacity="0.58"/>
              <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.6" fill="var(--ink)"/>
            `;
          })
          .join("")}

        <!-- Annotations -->
        <text x="160" y="76" class="svg-caption-bold">FEA Finding</text>
        <text x="160" y="95" class="svg-micro">• Point stress peaks</text>
        <text x="160" y="109" class="svg-micro">  around each bolt</text>
        <text x="160" y="129" class="svg-micro">• Uneven clamping</text>
        <text x="160" y="143" class="svg-micro">  at glass interface</text>
        <text x="160" y="163" class="svg-micro">• Initial seal: NBR</text>

        <rect x="14" y="198" width="258" height="22" rx="4" fill="var(--signal-soft)"/>
        <text x="143" y="213" text-anchor="middle" class="svg-micro" fill="var(--signal)">NON-UNIFORM SEALING INTERFACE LOAD</text>
      </g>`;

    const afterPanel = `
      <g transform="${mode === "compare" ? "translate(334, 44)" : "translate(160, 44)"}">
        <rect x="0" y="0" width="286" height="232" rx="8" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="14" y="22" class="svg-label-mono" fill="var(--accent)">REDESIGN · STEEL DISTRIBUTION RING</text>

        <!-- Uniform Distributed Load Band -->
        <circle cx="88" cy="122" r="56" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="1.5"/>
        <circle cx="88" cy="122" r="49" fill="none" stroke="var(--accent)" stroke-width="12" opacity="0.32"/>
        <!-- Steel Reinforcement Ring -->
        <circle cx="88" cy="122" r="55" fill="none" stroke="var(--ink)" stroke-width="2.6"/>
        <circle cx="88" cy="122" r="43" fill="none" stroke="var(--ink)" stroke-width="1.6"/>

        <!-- Bolts mounted through distribution ring -->
        ${[0, 60, 120, 180, 240, 300]
          .map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const bx = 88 + 49 * Math.cos(rad);
            const by = 122 + 49 * Math.sin(rad);
            return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.6" fill="var(--accent)" stroke="var(--surface-elevated)" stroke-width="1"/>`;
          })
          .join("")}

        <!-- Annotations -->
        <text x="160" y="76" class="svg-caption-bold">Design Solution</text>
        <text x="160" y="95" class="svg-micro">• Steel ring spreads</text>
        <text x="160" y="109" class="svg-micro">  bolt load evenly</text>
        <text x="160" y="129" class="svg-micro">• Borosilicate glass</text>
        <text x="160" y="143" class="svg-micro">  (+ Acrylic option)</text>
        <text x="160" y="163" class="svg-micro">• Seal: NBR → EPDM</text>

        <rect x="14" y="198" width="258" height="22" rx="4" fill="var(--accent-soft)"/>
        <text x="143" y="213" text-anchor="middle" class="svg-micro" fill="var(--accent)">UNIFORM LOAD · TESTED TO 30 BAR</text>
      </g>`;

    return `
    <svg viewBox="0 0 640 310" class="eng-svg" role="img" aria-label="Before vs After FEA comparison of 200m watertight enclosure glass end cap">
      <defs>
        <pattern id="p-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid-line)" stroke-width="0.7"/>
        </pattern>
      </defs>
      <rect width="640" height="310" fill="url(#p-grid)"/>
      <text x="20" y="28" class="svg-label-mono">FIG 2 · ILLUSTRATIVE FEA LOAD-DISTRIBUTION COMPARISON (NOT RAW SOLVER PLOT)</text>
      ${showBefore ? beforePanel : ""}
      ${showAfter ? afterPanel : ""}
      <text x="320" y="297" text-anchor="middle" class="svg-label-mono">200m OPERATING DEPTH  ·  20 BAR DESIGN  ·  30 BAR IN-HOUSE HYPERBARIC TEST  ·  ALUMINIUM HULL</text>
    </svg>`;
  },

  /**
   * 03. M2NXT — Heavy-Duty Autonomous Mobile Robot (800 × 650 × 400 mm)
   * Interactive view toggle: "top" | "side"
   */
  m2nxt(view = "top") {
    if (view === "side") {
      return `
      <svg viewBox="0 0 640 310" class="eng-svg" role="img" aria-label="M2NXT Heavy-Duty AMR side elevation diagram">
        <defs>
          <pattern id="a-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid-line)" stroke-width="0.7"/>
          </pattern>
          <marker id="a-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)"/>
          </marker>
        </defs>
        <rect width="640" height="310" fill="url(#a-grid)"/>
        <text x="20" y="28" class="svg-label-mono">FIG 3B · SIDE ELEVATION — SPRING-SUSPENDED DRIVE &amp; ENVELOPE</text>

        <!-- Floor line -->
        <line x1="60" y1="242" x2="580" y2="242" stroke="var(--ink)" stroke-width="1.5"/>

        <!-- Overall Chassis Tubular Frame -->
        <rect x="130" y="102" width="380" height="106" rx="6" fill="var(--surface-elevated)" stroke="var(--ink)" stroke-width="2"/>
        <rect x="142" y="114" width="356" height="82" fill="none" stroke="var(--border-strong)" stroke-width="1.5"/>

        <!-- Lifting Mechanism Deck (Top) -->
        <rect x="200" y="84" width="240" height="18" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="320" y="96" text-anchor="middle" class="svg-micro" fill="var(--accent)">LIFTING PROVISION (~1,000 kg)</text>

        <!-- Towing Hitch (Left/Rear) -->
        <path d="M 102 155 L 130 155" stroke="var(--signal)" stroke-width="3"/>
        <circle cx="96" cy="155" r="7" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="2"/>
        <text x="90" y="138" text-anchor="middle" class="svg-micro" fill="var(--signal)">2.5t TOW</text>

        <!-- LiDAR SLAM Sensor Window (Front Right) -->
        <rect x="496" y="124" width="16" height="34" rx="2" fill="var(--accent)" opacity="0.85"/>
        <line x1="514" y1="141" x2="564" y2="125" stroke="var(--accent)" stroke-dasharray="3 3"/>
        <line x1="514" y1="141" x2="564" y2="157" stroke="var(--accent)" stroke-dasharray="3 3"/>
        <text x="546" y="118" text-anchor="middle" class="svg-micro" fill="var(--accent)">LiDAR SLAM</text>

        <!-- Spring Suspension Assembly above Front Drive Wheel -->
        <polyline points="424,142 434,149 414,156 434,163 414,170 424,178" fill="none" stroke="var(--signal)" stroke-width="2"/>
        <text x="372" y="160" text-anchor="end" class="svg-micro" fill="var(--signal)">Spring-loaded</text>
        <text x="372" y="172" text-anchor="end" class="svg-micro" fill="var(--signal)">suspension</text>

        <!-- Independent Front Drive Wheel -->
        <circle cx="424" cy="202" r="40" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>
        <circle cx="424" cy="202" r="18" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <circle cx="424" cy="202" r="5" fill="var(--accent)"/>
        <text x="424" y="262" text-anchor="middle" class="svg-micro">DRIVE WHEEL + PLANETARY GEARBOX</text>

        <!-- Passive Rear Caster Wheel -->
        <path d="M 190 208 L 190 222" stroke="var(--ink)" stroke-width="2.5"/>
        <circle cx="196" cy="224" r="18" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>
        <circle cx="196" cy="224" r="5" fill="var(--ink-muted)"/>
        <text x="196" y="262" text-anchor="middle" class="svg-micro">REAR CASTER</text>

        <!-- Dimension: Length 800mm -->
        <line x1="130" y1="286" x2="510" y2="286" stroke="var(--ink-muted)" stroke-width="1.1" marker-start="url(#a-arr)" marker-end="url(#a-arr)"/>
        <text x="320" y="281" text-anchor="middle" class="svg-label-mono">800 mm LENGTH</text>

        <!-- Dimension: Height 400mm -->
        <line x1="560" y1="84" x2="560" y2="242" stroke="var(--ink-muted)" stroke-width="1.1" marker-start="url(#a-arr)" marker-end="url(#a-arr)"/>
        <text x="572" y="168" class="svg-label-mono">400 mm</text>
      </svg>`;
    }

    return `
    <svg viewBox="0 0 640 310" class="eng-svg" role="img" aria-label="M2NXT Heavy-Duty AMR top plan architecture diagram">
      <defs>
        <pattern id="a2-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid-line)" stroke-width="0.7"/>
        </pattern>
        <marker id="a2-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)"/>
        </marker>
      </defs>
      <rect width="640" height="310" fill="url(#a2-grid)"/>
      <text x="20" y="28" class="svg-label-mono">FIG 3A · TOP PLAN — TUBULAR CHASSIS &amp; DUAL-WHEEL DIFFERENTIAL DRIVE</text>

      <!-- Outer Envelope (800 x 650 proportion) -->
      <rect x="148" y="52" width="344" height="214" rx="12" fill="var(--surface-elevated)" stroke="var(--ink)" stroke-width="2"/>
      <!-- Square Tubular Frame Members -->
      <rect x="162" y="66" width="316" height="186" rx="4" fill="none" stroke="var(--border-strong)" stroke-width="6"/>
      <line x1="256" y1="66" x2="256" y2="252" stroke="var(--border-strong)" stroke-width="4"/>
      <line x1="378" y1="66" x2="378" y2="252" stroke="var(--border-strong)" stroke-width="4"/>

      <!-- Center Lifting Zone -->
      <rect x="266" y="108" width="102" height="102" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-dasharray="4 3" stroke-width="1.4"/>
      <text x="317" y="154" text-anchor="middle" class="svg-caption-bold" fill="var(--accent)">LIFTING</text>
      <text x="317" y="169" text-anchor="middle" class="svg-micro" fill="var(--accent)">~1,000 kg</text>

      <!-- Front Driven Wheels (Right side) -->
      <rect x="394" y="58" width="66" height="26" rx="4" fill="var(--ink)"/>
      <rect x="394" y="234" width="66" height="26" rx="4" fill="var(--ink)"/>
      <!-- Planetary Gearboxes + Motors -->
      <rect x="408" y="84" width="38" height="34" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="427" y="104" text-anchor="middle" class="svg-micro" fill="var(--accent)">M1+PG</text>
      <rect x="408" y="200" width="38" height="34" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="427" y="220" text-anchor="middle" class="svg-micro" fill="var(--accent)">M2+PG</text>
      <text x="427" y="156" text-anchor="middle" class="svg-micro">Spring-Suspended</text>
      <text x="427" y="168" text-anchor="middle" class="svg-micro">Differential Drive</text>

      <!-- Rear Casters (Left side) -->
      <rect x="176" y="76" width="34" height="16" rx="3" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>
      <rect x="176" y="226" width="34" height="16" rx="3" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>
      <text x="196" y="114" text-anchor="middle" class="svg-micro">Caster</text>
      <text x="196" y="214" text-anchor="middle" class="svg-micro">Caster</text>

      <!-- Rear Tow Hitch -->
      <path d="M 118 159 L 148 159" stroke="var(--signal)" stroke-width="3"/>
      <circle cx="112" cy="159" r="7" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="2"/>
      <text x="72" y="162" text-anchor="middle" class="svg-micro" fill="var(--signal)">2.5t TOW</text>

      <!-- Front Direction -->
      <text x="530" y="162" class="svg-micro" fill="var(--accent)">FRONT →</text>

      <!-- Dimensions -->
      <line x1="148" y1="286" x2="492" y2="286" stroke="var(--ink-muted)" stroke-width="1.1" marker-start="url(#a2-arr)" marker-end="url(#a2-arr)"/>
      <text x="320" y="281" text-anchor="middle" class="svg-label-mono">800 mm OVERALL LENGTH</text>

      <line x1="566" y1="52" x2="566" y2="266" stroke="var(--ink-muted)" stroke-width="1.1" marker-start="url(#a2-arr)" marker-end="url(#a2-arr)"/>
      <text x="576" y="162" class="svg-label-mono">650 mm</text>
    </svg>`;
  },

  /**
   * 04. PowerHandling — Electrically Driven Cable Reel Puller
   * Interactive 4-Step Sequence: 1 (Approach) | 2 (Capture) | 3 (Engage) | 4 (Extract)
   */
  powerhandling(step = 1) {
    // Geometry offsets per step
    const configs = {
      1: {
        title: "STEP 01 · FRONT APPROACH",
        desc: "Electric puller approaches ~2t / 60\" cable reel from the front (no rear access needed).",
        pullerX: 120,
        armExt: 0,
        reelX: 430,
        arrow: "approach",
      },
      2: {
        title: "STEP 02 · REEL CAPTURE",
        desc: "Manual lever on the handle actuates the rear engagement roller along the linear guide.",
        pullerX: 256,
        armExt: 96,
        reelX: 430,
        arrow: "extend",
      },
      3: {
        title: "STEP 03 · ENGAGEMENT",
        desc: "Linear-guided roller contacts and captures the rear side of the steel cable reel.",
        pullerX: 274,
        armExt: 138,
        reelX: 430,
        arrow: "lock",
      },
      4: {
        title: "STEP 04 · REEL EXTRACTION",
        desc: "Electrically driven unit pulls the captured reel smoothly along the floor out of the bay.",
        pullerX: 150,
        armExt: 138,
        reelX: 306,
        arrow: "pull",
      },
    };
    const c = configs[step] || configs[1];
    const rollerX = c.pullerX + 104 + c.armExt;

    return `
    <svg viewBox="0 0 640 310" class="eng-svg" role="img" aria-label="PowerHandling cable reel puller 4-step operating sequence">
      <defs>
        <pattern id="ph-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid-line)" stroke-width="0.7"/>
        </pattern>
        <marker id="ph-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--signal)"/>
        </marker>
      </defs>
      <rect width="640" height="310" fill="url(#ph-grid)"/>
      <text x="20" y="28" class="svg-label-mono">FIG 4 · ${c.title}</text>

      <!-- Confined Rear Wall -->
      <rect x="530" y="48" width="22" height="190" fill="var(--border-strong)" opacity="0.55"/>
      <line x1="530" y1="48" x2="530" y2="238" stroke="var(--ink)" stroke-width="2"/>
      <text x="562" y="136" class="svg-micro">WALL /</text>
      <text x="562" y="149" class="svg-micro">LIMITED</text>
      <text x="562" y="162" class="svg-micro">REAR</text>
      <text x="562" y="175" class="svg-micro">CLEARANCE</text>

      <!-- Industrial Floor -->
      <line x1="36" y1="238" x2="590" y2="238" stroke="var(--ink)" stroke-width="1.8"/>

      <!-- Steel Cable Reel (~60 in., ~2 tonnes) -->
      <g transform="translate(${c.reelX}, 158)">
        <circle cx="0" cy="0" r="80" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="2"/>
        <circle cx="0" cy="0" r="56" fill="var(--surface-elevated)" stroke="var(--ink-muted)" stroke-dasharray="4 3" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>
        <text x="0" y="34" text-anchor="middle" class="svg-micro">60" STEEL REEL</text>
        <text x="0" y="46" text-anchor="middle" class="svg-micro">~2 TONNES</text>
      </g>

      <!-- Linear Guide + Rear Engagement Roller -->
      <g>
        <rect x="${c.pullerX + 76}" y="152" width="${Math.max(44, c.armExt + 28)}" height="12" rx="3" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8"/>
        <circle cx="${rollerX}" cy="158" r="10" fill="${step >= 3 ? "var(--signal)" : "var(--accent)"}" stroke="var(--surface-elevated)" stroke-width="2"/>
        ${
          c.armExt > 0
            ? `<line x1="${rollerX}" y1="146" x2="${rollerX}" y2="66" stroke="var(--signal)" stroke-dasharray="3 2" stroke-width="1.1"/>
               <rect x="${Math.min(rollerX - 60, 396)}" y="46" width="120" height="19" rx="4" fill="var(--surface-elevated)" stroke="var(--signal)" stroke-width="1"/>
               <text x="${Math.min(rollerX, 456)}" y="59" text-anchor="middle" class="svg-micro" fill="var(--signal)">ENGAGEMENT ROLLER</text>`
            : ""
        }
      </g>

      <!-- Electric Reel Puller (PCH Platform) -->
      <g transform="translate(${c.pullerX}, 0)">
        <!-- Handle & Manual Lever -->
        <line x1="16" y1="162" x2="-12" y2="96" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
        <line x1="-12" y1="96" x2="10" y2="86" stroke="var(--signal)" stroke-width="3" stroke-linecap="round"/>
        <text x="-8" y="76" text-anchor="middle" class="svg-micro" fill="var(--signal)">Handle Lever</text>
        <!-- Chassis Body -->
        <rect x="0" y="150" width="106" height="66" rx="8" fill="var(--surface-elevated)" stroke="var(--ink)" stroke-width="2"/>
        <text x="53" y="182" text-anchor="middle" class="svg-caption-bold">PCH</text>
        <text x="53" y="196" text-anchor="middle" class="svg-micro">PULLER</text>
        <!-- Drive Wheels -->
        <circle cx="24" cy="222" r="16" fill="var(--ink)"/>
        <circle cx="24" cy="222" r="5" fill="var(--bg)"/>
        <circle cx="82" cy="222" r="16" fill="var(--ink)"/>
        <circle cx="82" cy="222" r="5" fill="var(--bg)"/>
      </g>

      <!-- Motion Arrow -->
      ${
        c.arrow === "approach"
          ? `<line x1="252" y1="196" x2="328" y2="196" stroke="var(--signal)" stroke-width="2.2" marker-end="url(#ph-arr)"/>`
          : ""
      }
      ${
        c.arrow === "extend"
          ? `<line x1="${c.pullerX + 122}" y1="120" x2="${rollerX + 34}" y2="120" stroke="var(--signal)" stroke-width="2.2" marker-end="url(#ph-arr)"/>`
          : ""
      }
      ${
        c.arrow === "pull"
          ? `<line x1="264" y1="264" x2="126" y2="264" stroke="var(--signal)" stroke-width="2.4" marker-end="url(#ph-arr)"/>
             <text x="195" y="258" text-anchor="middle" class="svg-micro" fill="var(--signal)">FLOOR EXTRACTION</text>`
          : ""
      }

      <!-- Caption Strip -->
      <rect x="20" y="274" width="600" height="24" rx="4" fill="var(--surface-elevated)" stroke="var(--border)"/>
      <text x="320" y="290" text-anchor="middle" class="svg-micro">${c.desc}</text>
    </svg>`;
  },
};
