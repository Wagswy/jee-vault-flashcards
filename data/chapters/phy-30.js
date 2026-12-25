window.JEE_REGISTER_CHAPTER({
  "id": "phy-30",
  "subject": "Physics",
  "name": "Semiconductors, Logic Gates & Experimental Skills",
  "class": "12",
  "section": "Electronics & Labs",
  "priority": "High",
  "weightage": 5.5,
  "upgraded": true,
  "books": "NCERT Class 12 Ch. 14 -> Lab Manual -> JEE Main PYQs",
  "strategy": "100% JEE Main goldmine (~4.1% Semiconductors + ~1.4% Experimental Skills); not in JEE Advanced.",
  "cards": [
    {
      "id": "phy-30-001",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "diagram",
      "q": "Compare the energy band gap $E_g$ of conductors, semiconductors, and insulators, and state the NCERT band gaps of Group 14 elements (C, Si, Ge, Sn).",
      "a": "Conductors have overlapping valence and conduction bands ($E_g = 0$). Semiconductors have a small band gap ($E_g < 3\\text{ eV}$), while insulators have $E_g > 3\\text{ eV}$.\n\n**NCERT Group 14 Band Gaps (at $300\\text{ K}$):**\n- **Diamond (C):** $5.4\\text{ eV}$ (insulator)\n- **Silicon (Si):** $1.1\\text{ eV}$ (semiconductor)\n- **Germanium (Ge):** $0.7\\text{ eV}$ (semiconductor)\n- **Tin (Sn):** $0\\text{ eV}$ (metal)",
      "tags": [
        "ncert",
        "band-gap"
      ],
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"18\" y=\"22\" width=\"84\" height=\"44\" rx=\"4\" fill=\"#38bdf8\" fill-opacity=\"0.25\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <rect x=\"18\" y=\"54\" width=\"84\" height=\"58\" rx=\"4\" fill=\"#f59e0b\" fill-opacity=\"0.28\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"60\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">CB</text>\n  <text x=\"60\" y=\"92\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">VB</text>\n  <text x=\"60\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Conductor</text>\n  <text x=\"60\" y=\"143\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Eg = 0 (Overlap)</text>\n\n  <rect x=\"138\" y=\"22\" width=\"84\" height=\"36\" rx=\"4\" fill=\"#38bdf8\" fill-opacity=\"0.25\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <rect x=\"138\" y=\"76\" width=\"84\" height=\"36\" rx=\"4\" fill=\"#f59e0b\" fill-opacity=\"0.28\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <line x1=\"180\" y1=\"58\" x2=\"180\" y2=\"76\" stroke=\"#10b981\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/>\n  <text x=\"180\" y=\"44\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">CB</text>\n  <text x=\"180\" y=\"98\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">VB</text>\n  <text x=\"202\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"#10b981\">Eg&lt;3eV</text>\n  <text x=\"180\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Semiconductor</text>\n  <text x=\"180\" y=\"143\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Si 1.1eV, Ge 0.7eV</text>\n\n  <rect x=\"258\" y=\"16\" width=\"84\" height=\"28\" rx=\"4\" fill=\"#38bdf8\" fill-opacity=\"0.25\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <rect x=\"258\" y=\"84\" width=\"84\" height=\"28\" rx=\"4\" fill=\"#f59e0b\" fill-opacity=\"0.28\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <line x1=\"300\" y1=\"44\" x2=\"300\" y2=\"84\" stroke=\"#ef4444\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/>\n  <text x=\"300\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">CB</text>\n  <text x=\"300\" y=\"102\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">VB</text>\n  <text x=\"323\" y=\"67\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"#ef4444\">Eg&gt;3eV</text>\n  <text x=\"300\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Insulator</text>\n  <text x=\"300\" y=\"143\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Diamond 5.4 eV</text>\n</svg>"
    },
    {
      "id": "phy-30-002",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "concept",
      "q": "What is a **hole** in a semiconductor (NCERT Exemplar 14.5)? Does a hole actually move as a physical particle?",
      "a": "A **hole** is a vacancy created in the **valence band** when a covalent bond breaks and an electron jumps to the conduction band. It acts as an apparent positive charge $+e$ with effective mass greater than a free electron ($\\mu_h < \\mu_e$).\n\nPhysically, bound valence electrons jump sequentially into adjacent vacancies, making the vacancy appear to drift opposite to electron motion.",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-30-003",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "formula",
      "q": "State the **mass-action law** and **electrical conductivity** formula for a semiconductor at thermal equilibrium.",
      "a": "- **Mass-action law:** $n_e n_h = n_i^2$, valid for both intrinsic ($n_e = n_h = n_i$) and doped extrinsic semiconductors at constant temperature $T$.\n- **Conductivity:** $\\sigma = \\dfrac{1}{\\rho} = e(n_e \\mu_e + n_h \\mu_h)$\n  where $e = 1.6\\times 10^{-19}\\text{ C}$, $n_e, n_h$ are electron/hole concentrations ($\\text{m}^{-3}$), and $\\mu_e > \\mu_h$ are mobilities ($\\text{m}^2\\text{V}^{-1}\\text{s}^{-1}$).",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-004",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "trap",
      "q": "Why does the electrical resistivity $\\rho = \\dfrac{m}{n e^2 \\tau}$ of a semiconductor **decrease** with increasing temperature $T$, even though collision relaxation time $\\tau$ decreases (NCERT Exemplar 14.1)?",
      "a": "As temperature $T$ rises, thermal agitation reduces $\\tau$ slightly (power law), **but** the number density of thermally generated charge carriers rises exponentially: $n_i \\propto T^{3/2} e^{-E_g/(2 k_B T)}$. The exponential surge in $n$ completely dominates the modest fall in $\\tau$, so $\\rho$ drops sharply (negative temperature coefficient of resistance, $\\alpha < 0$).",
      "tags": [
        "trap",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-005",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "concept",
      "q": "At $T = 0\\text{ K}$, how does a pure (intrinsic) semiconductor behave?",
      "a": "At **absolute zero ($0\\text{ K}$)**, all valence electrons are tightly bound in covalent bonds and the conduction band is completely empty ($n_e = n_h = 0$). Therefore, an intrinsic semiconductor behaves as a **perfect insulator** at $0\\text{ K}$.",
      "tags": [
        "ncert",
        "concept"
      ]
    },
    {
      "id": "phy-30-006",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "concept",
      "q": "Compare **n-type** and **p-type** extrinsic semiconductors: dopants, majority/minority carriers, energy levels, and net charge.",
      "a": "- **n-type:** Doped with **pentavalent** (Group 15: P, As, Sb) donor atoms. Majority: electrons ($n_e \\approx N_D \\gg n_h$); Minority: holes. Donor level lies just below the conduction band ($\\sim 0.01\\text{ eV}$ for Ge, $\\sim 0.05\\text{ eV}$ for Si).\n- **p-type:** Doped with **trivalent** (Group 13: B, Al, In) acceptor atoms. Majority: holes ($n_h \\approx N_A \\gg n_e$); Minority: electrons. Acceptor level lies just above the valence band ($\\sim 0.01\\text{–}0.05\\text{ eV}$).\n- **Net charge:** Both are **electrically neutral** overall ($n_e + N_A^- = n_h + N_D^+$).",
      "tags": [
        "ncert",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-007",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "trap",
      "q": "Common Exam Trap: Is an n-type semiconductor negatively charged and a p-type semiconductor positively charged?",
      "a": "**NO!** Both n-type and p-type semiconductors are **electrically neutral**. Every added pentavalent or trivalent dopant atom is electrically neutral (protons = electrons). Ionized donors ($N_D^+$) remain fixed in the lattice, balancing the extra free electrons ($n_e = N_D^+ + n_h$).",
      "tags": [
        "trap",
        "ncert"
      ]
    },
    {
      "id": "phy-30-008",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "problem",
      "q": "Which statement is **incorrect** about an n-type semiconductor?\n(A) Pentavalent impurity is added.\n(B) Electrons are majority carriers and holes are minority carriers.\n(C) $n_e n_h = n_i^2$.\n(D) Minority holes are donated by the pentavalent dopant atoms.",
      "a": "**Answer: (D)**.\n\nPentavalent dopants donate **electrons**, not holes. The minority holes in an n-type semiconductor are generated purely by **thermal breaking of covalent bonds** (and are in fact suppressed compared to $n_i$ by recombination, since $n_h = n_i^2/N_D \\ll n_i$).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 4 Apr 2025 S2"
    },
    {
      "id": "phy-30-009",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "problem",
      "q": "Pure silicon at $300\\text{ K}$ has $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$. It is doped with phosphorus to $N_D = 4.5 \\times 10^{22}\\text{ m}^{-3}$. Calculate the equilibrium hole concentration $n_h$.",
      "a": "Since $N_D \\gg n_i$, $n_e \\approx N_D = 4.5 \\times 10^{22}\\text{ m}^{-3}$.\n\nBy the mass-action law $n_e n_h = n_i^2$:\n$$n_h = \\frac{n_i^2}{n_e} = \\frac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5 \\times 10^9\\text{ m}^{-3}$$\n(Notice $n_h$ drops by over 6 orders of magnitude due to recombination!)",
      "tags": [
        "numerical",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-010",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "problem",
      "q": "For pure silicon at $300\\text{ K}$, $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$, $\\mu_e = 0.135\\text{ m}^2\\text{V}^{-1}\\text{s}^{-1}$, and $\\mu_h = 0.048\\text{ m}^2\\text{V}^{-1}\\text{s}^{-1}$. Find its intrinsic electrical conductivity $\\sigma_i$.",
      "a": "For an intrinsic semiconductor, $n_e = n_h = n_i$:\n$$\\sigma_i = e n_i (\\mu_e + \\mu_h)$$\n$$\\sigma_i = (1.6 \\times 10^{-19})(1.5 \\times 10^{16})(0.135 + 0.048)$$\n$$\\sigma_i = (2.4 \\times 10^{-3})(0.183) = 4.392 \\times 10^{-4}\\text{ S m}^{-1}$$",
      "tags": [
        "numerical",
        "formula"
      ]
    },
    {
      "id": "phy-30-011",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "problem",
      "q": "Silicon has atomic density $5 \\times 10^{28}\\text{ atoms/m}^3$. It is doped with arsenic at a concentration of $1\\text{ ppm}$ ($1$ atom per $10^8$ Si atoms). Find the donor concentration $N_D$ (and check if it is n-type or p-type).",
      "a": "Arsenic (As, Group 15) is a **pentavalent donor**, producing an **n-type** semiconductor.\n$$N_D = \\frac{5 \\times 10^{28}}{10^8} = 5 \\times 10^{20}\\text{ m}^{-3}$$",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "phy-30-012",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "concept",
      "q": "What happens to the **Fermi energy level** $E_F$ when an intrinsic semiconductor is doped into (a) n-type and (b) p-type, and as temperature becomes very high?",
      "a": "- **Intrinsic:** $E_F$ lies near the middle of the forbidden energy gap.\n- **n-type:** $E_F$ shifts **upward** toward the bottom of the conduction band.\n- **p-type:** $E_F$ shifts **downward** toward the top of the valence band.\n- **Very high $T$:** Thermally generated intrinsic carriers overwhelm dopants, so $E_F$ moves back toward the **center** of the band gap.",
      "tags": [
        "concept",
        "band-gap"
      ]
    },
    {
      "id": "phy-30-013",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "problem",
      "q": "An acceptor level lies $6\\text{ eV}$ above the valence band (or a semiconductor has an energy gap $E_g = 6\\text{ eV}$). What maximum wavelength of light can excite an electron across this gap? (Take $hc = 1242\\text{ eV}\\cdot\\text{nm}$).",
      "a": "The threshold condition is $\\dfrac{hc}{\\lambda_{\\max}} = E_g$:\n$$\\lambda_{\\max} = \\frac{1242\\text{ eV}\\cdot\\text{nm}}{6\\text{ eV}} = 207\\text{ nm}$$",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-014",
      "subtopic": "Energy Bands, Intrinsic & Extrinsic Semiconductors",
      "type": "concept",
      "q": "Why is **silicon** preferred over **germanium** in most modern electronic devices?",
      "a": "1. **Higher band gap** ($1.1\\text{ eV}$ vs $0.7\\text{ eV}$): much lower reverse saturation current ($\\sim\\text{nA}$ vs $\\mu\\text{A}$) and stable operation at higher temperatures ($\\sim 150\\,^\\circ\\text{C}$ vs $85\\,^\\circ\\text{C}$).\n2. **Abundance & $\\ce{SiO2}$:** Silicon forms a stable, insulating native oxide layer ($\\ce{SiO2}$) essential for IC fabrication.",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "phy-30-015",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "concept",
      "q": "Explain the two opposing processes during p–n junction formation: **diffusion** and **drift**. What is in the depletion region?",
      "a": "- **Diffusion:** Due to concentration gradients, holes diffuse $p \\to n$ and electrons diffuse $n \\to p$, creating a diffusion current ($p \\to n$).\n- **Depletion region:** Near the junction, mobile carriers recombine leaving behind **immobile uncovered ions** — negative acceptor ions on the $p$-side and positive donor ions on the $n$-side (NCERT Exemplar 14.13).\n- **Drift:** The built-in electric field $\\vec{E}_i$ ($n \\to p$) sweeps minority carriers across the junction ($n \\to p$). At equilibrium, $I_{\\text{diffusion}} = I_{\\text{drift}}$ and net current is zero.",
      "tags": [
        "ncert",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-016",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "trap",
      "q": "Can you measure the barrier potential $V_0$ ($\\approx 0.7\\text{ V}$ for Si) of an unbiased p–n junction by connecting a high-resistance voltmeter directly across its terminals (NCERT Exemplar 14.19)?",
      "a": "**NO!** Connecting a voltmeter creates metal–semiconductor contact potentials at both leads that exactly cancel the internal barrier potential around the closed loop. No steady current can flow without an external energy source (by conservation of energy), so the voltmeter reads **zero**.",
      "tags": [
        "trap",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-017",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "diagram",
      "q": "Summarize the $I$–$V$ characteristic curve of a p–n junction diode in forward bias, reverse bias, and breakdown, plus the operating quadrants of LED, Photodiode, and Solar Cell.",
      "a": "- **1st Quadrant (Forward Bias, $V_p > V_n$):** Negligible current until **knee/cut-in voltage** $V_k$ ($\\approx 0.7\\text{ V}$ Si, $\\approx 0.3\\text{ V}$ Ge); exponential rise thereafter (mA). **LED** operates here.\n- **3rd Quadrant (Reverse Bias, $V_p < V_n$):** Tiny temperature-dependent reverse saturation current ($\\mu\\text{A}$/nA) until breakdown at $-V_Z$. **Zener diode & Photodiode** operate here.\n- **4th Quadrant:** **Solar cell** operates here (delivers power, no external bias).",
      "tags": [
        "ncert",
        "high-yield"
      ],
      "diagramSvg": "<svg viewBox=\"0 0 385 175\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"20\" y1=\"95\" x2=\"365\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"0.6\"/>\n  <line x1=\"185\" y1=\"15\" x2=\"185\" y2=\"165\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"0.6\"/>\n  <text x=\"352\" y=\"89\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">+V</text>\n  <text x=\"22\" y=\"89\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">-V</text>\n  <text x=\"191\" y=\"24\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">+I (mA)</text>\n  <text x=\"191\" y=\"160\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">-I (µA)</text>\n  <path d=\"M185,95 L227,94 Q247,92 257,72 T281,22\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.4\"/>\n  <path d=\"M185,95 L93,101 Q87,102 85,154\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.4\"/>\n  <path d=\"M185,108 Q233,112 251,95\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n  <line x1=\"237\" y1=\"90\" x2=\"237\" y2=\"100\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <text x=\"237\" y=\"112\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Vk (0.7V Si)</text>\n  <line x1=\"87\" y1=\"90\" x2=\"87\" y2=\"100\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"87\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">-Vz (Zener)</text>\n  <text x=\"292\" y=\"42\" font-size=\"9\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"#10b981\">Forward / LED</text>\n  <text x=\"38\" y=\"138\" font-size=\"9\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"#f59e0b\">Reverse / PD</text>\n  <text x=\"247\" y=\"132\" font-size=\"9\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"#38bdf8\">4th Q: Solar Cell</text>\n</svg>"
    },
    {
      "id": "phy-30-018",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "concept",
      "q": "How do **depletion width $d$**, **effective barrier height**, and **junction capacitance $C_j$** change under (a) Forward Bias and (b) Reverse Bias?",
      "a": "- **Forward Bias ($V_p > V_n$):** Barrier drops to $V_0 - V$, depletion width $d$ **decreases**, majority carriers cross easily (low dynamic resistance $r_d = \\Delta V/\\Delta I$), junction capacitance increases.\n- **Reverse Bias ($V_p < V_n$):** Barrier rises to $V_0 + V$, depletion width $d$ **increases**, majority current stops, only tiny minority drift current flows (very high resistance).",
      "tags": [
        "concept",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-019",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "formula",
      "q": "What is the **dynamic (AC) resistance** $r_d$ of a forward-biased diode, and how is an **ideal** vs. **practical** diode modeled in JEE circuits?",
      "a": "- **Dynamic resistance:** $r_d = \\dfrac{\\Delta V}{\\Delta I}$ (inverse slope of the $I$–$V$ curve at the operating point).\n- **Ideal diode:** Forward bias $\\to$ **short circuit** ($0\\,\\Omega$, $0\\text{ V}$ drop); Reverse bias $\\to$ **open circuit** ($\\infty\\,\\Omega$, $I = 0$).\n- **Practical Si diode:** Forward bias $\\to$ constant $0.7\\text{ V}$ battery opposing current (+ series $r_f$ if specified); Reverse bias $\\to$ open circuit.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-020",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "A p–n junction diode has its $p$-side connected to $+2\\text{ V}$ and its $n$-side connected to $+4\\text{ V}$. Is the diode forward-biased or reverse-biased?",
      "a": "Check $V_p - V_n$:\n$$V_p - V_n = (+2\\text{ V}) - (+4\\text{ V}) = -2\\text{ V} < 0$$\nSince $V_p < V_n$, the diode is **reverse-biased** (acts as an open circuit if ideal).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 27 Jan 2024 S1"
    },
    {
      "id": "phy-30-021",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "A circuit has terminals at $-6\\text{ V}$ (left) and $-8\\text{ V}$ (right) connected across three parallel branches: a $15\\,\\Omega$ resistor with a diode pointing right, a $10\\,\\Omega$ resistor with a diode pointing right, and a $5\\,\\Omega$ resistor with a diode pointing left. Find the equivalent resistance between the terminals (ideal diodes).",
      "a": "Left potential ($-6\\text{ V}$) is **higher** than right potential ($-8\\text{ V}$), so current tends to flow left $\\to$ right.\n- The diodes pointing right ($15\\,\\Omega$ and $10\\,\\Omega$ branches) are **forward-biased** (shorted).\n- The diode pointing left ($5\\,\\Omega$ branch) is **reverse-biased** (open).\n$$R_{\\text{eq}} = 15\\,\\Omega \\parallel 10\\,\\Omega = \\frac{15 \\times 10}{15 + 10} = \\frac{150}{25} = 6\\,\\Omega$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2024 S1"
    },
    {
      "id": "phy-30-022",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "In a $6\\text{ V}$ battery circuit with ideal diodes, a $4\\,\\Omega$ resistor $CD$ is in series with two parallel branches $AB$ (each containing a $4\\,\\Omega$ resistor and a forward-biased diode; a third branch has a reverse-biased diode). Find the total current $I$, $V_{CD}$, and $V_{AB}$.",
      "a": "The reverse-biased branch is open. The two forward-biased $4\\,\\Omega$ branches in parallel give:\n$$R_{AB} = 4\\,\\Omega \\parallel 4\\,\\Omega = 2\\,\\Omega$$\nTotal resistance $R_{\\text{eq}} = 4 + 2 = 6\\,\\Omega$, so total current $I = \\dfrac{6\\text{ V}}{6\\,\\Omega} = 1\\text{ A}$.\n- $V_{CD} = I \\cdot 4 = 4\\text{ V}$\n- $V_{AB} = I \\cdot 2 = 2\\text{ V}$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 23 Jan 2025 S1"
    },
    {
      "id": "phy-30-023",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "A $5\\text{ V}$ battery is connected across a network of ideal diodes where two forward-biased branches each have $20\\,\\Omega$ in parallel (and a third branch is reverse-biased). Find the current drawn from the battery.",
      "a": "The reverse-biased branch carries zero current. The two conducting $20\\,\\Omega$ branches are in parallel:\n$$R_{\\text{eq}} = \\frac{20}{2} = 10\\,\\Omega$$\n$$I = \\frac{V}{R_{\\text{eq}}} = \\frac{5\\text{ V}}{10\\,\\Omega} = 0.5\\text{ A}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 23 Jan 2025 S2"
    },
    {
      "id": "phy-30-024",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "In a steady-state DC circuit with a $2.5\\text{ V}$ source, a $1\\,\\Omega$ series resistor feeds a node connected to a forward-biased ideal diode + $4\\,\\Omega$ resistor in parallel with a $5\\,\\mu\\text{F}$ capacitor (another reverse-biased diode branch is blocked). Find the steady-state charge $Q$ on the capacitor.",
      "a": "In DC steady state, the capacitor branch draws zero current, and the reverse-biased diode is open. Current flows only through $1\\,\\Omega$ and $4\\,\\Omega$ in series:\n$$I = \\frac{2.5\\text{ V}}{1\\,\\Omega + 4\\,\\Omega} = 0.5\\text{ A}$$\nVoltage across the $4\\,\\Omega$ resistor (and parallel capacitor):\n$$V_C = I \\times 4\\,\\Omega = 0.5 \\times 4 = 2\\text{ V}$$\n$$Q = C V_C = (5\\,\\mu\\text{F})(2\\text{ V}) = 10\\,\\mu\\text{C}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 21 Jan 2026 S2"
    },
    {
      "id": "phy-30-025",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "A $12\\text{ V}$ battery is connected in series with a $0.3\\text{ k}\\Omega$ resistor to two identical silicon diodes ($V_D = 0.7\\text{ V}$) connected in **parallel** (both forward-biased). Find the current through each diode $I_{D1}$.",
      "a": "Both parallel Si diodes clamp the node voltage at $V_D = 0.7\\text{ V}$.\nTotal current through the $0.3\\text{ k}\\Omega$ resistor:\n$$I_{\\text{total}} = \\frac{12 - 0.7}{0.3\\text{ k}\\Omega} = \\frac{11.3}{0.3}\\text{ mA} \\approx 37.67\\text{ mA}$$\nBy symmetry, each identical diode carries half the current:\n$$I_{D1} = \\frac{37.67}{2} \\approx 18.83\\text{ mA}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 28 Jan 2026 S1"
    },
    {
      "id": "phy-30-026",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "trap",
      "q": "Parallel Si and Ge Diodes Trap: A **Si diode** ($V_k = 0.7\\text{ V}$) and a **Ge diode** ($V_k = 0.3\\text{ V}$) are connected in **parallel** across a $12\\text{ V}$ source with a $5\\text{ k}\\Omega$ series resistor. Which diode conducts?",
      "a": "**ONLY the Germanium diode conducts!** Once the node voltage reaches $0.3\\text{ V}$, the Ge diode turns on and clamps the parallel voltage at $0.3\\text{ V}$, which is below the $0.7\\text{ V}$ cut-in voltage of the Si diode. Thus $I_{\\text{Si}} = 0$ and $I_{\\text{Ge}} = (12 - 0.3)/5\\text{ k}\\Omega = 2.34\\text{ mA}$.",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-027",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "Which of the following four diode bias configurations is **forward-biased**?\n(A) $p$ at $-5\\text{ V}$, $n$ at $-2\\text{ V}$\n(B) $p$ at $0\\text{ V}$, $n$ at $+2\\text{ V}$\n(C) $p$ at $-2\\text{ V}$, $n$ at $-5\\text{ V}$\n(D) $p$ at $+3\\text{ V}$, $n$ at $+5\\text{ V}$",
      "a": "**Answer: (C)**.\n\nForward bias requires $V_p > V_n$:\n- (A) $-5 < -2$ (Reverse)\n- (B) $0 < +2$ (Reverse)\n- (C) $-2 > -5 \\implies V_p - V_n = +3\\text{ V} > 0$ (**Forward**)\n- (D) $+3 < +5$ (Reverse)",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 22 Jan 2025 S1"
    },
    {
      "id": "phy-30-028",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "A silicon diode has $I = 10\\text{ mA}$ at $V = 0.7\\text{ V}$ and $I = 20\\text{ mA}$ at $V = 0.8\\text{ V}$. Find its dynamic resistance $r_d$ in this region.",
      "a": "$$r_d = \\frac{\\Delta V}{\\Delta I} = \\frac{0.8 - 0.7\\text{ V}}{(20 - 10) \\times 10^{-3}\\text{ A}} = \\frac{0.1}{0.01} = 10\\,\\Omega$$",
      "tags": [
        "numerical",
        "formula"
      ]
    },
    {
      "id": "phy-30-029",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "concept",
      "q": "What is the typical width of the depletion layer in an unbiased p–n junction, and how does doping concentration affect it?",
      "a": "- Typical depletion width: $\\sim 10^{-6}\\text{ m}$ ($0.1\\text{–}1\\,\\mu\\text{m}$), with internal electric field $E \\approx V_0/d \\sim 10^6\\text{ V/m}$.\n- **Doping effect:** Higher doping ($N_A, N_D$) gives a **narrower** depletion layer ($d \\propto 1/\\sqrt{N}$). In an asymmetric junction ($p^+\\text{–}n$), the depletion layer penetrates mostly into the **lightly doped** side.",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "phy-30-030",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "If the barrier potential of a silicon p–n junction is $0.7\\text{ V}$ and the depletion width is $0.5\\,\\mu\\text{m}$, estimate the average internal electric field in the depletion region.",
      "a": "$$E = \\frac{V_0}{d} = \\frac{0.7\\text{ V}}{0.5 \\times 10^{-6}\\text{ m}} = 1.4 \\times 10^6\\text{ V m}^{-1}$$",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "phy-30-031",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "problem",
      "q": "In a Wheatstone-like bridge with four resistors and a central ideal diode, when does the central diode carry zero current?",
      "a": "1. Whenever the bridge is balanced ($R_1/R_2 = R_3/R_4$, so $V_p = V_n$).\n2. **Also** whenever the bridge is unbalanced in the direction that makes $V_p < V_n$ (reverse-biasing the central diode)! Always compute the open-circuit node potentials $V_p$ and $V_n$ first to test the diode state.",
      "tags": [
        "concept",
        "trap"
      ]
    },
    {
      "id": "phy-30-032",
      "subtopic": "p–n Junction & Diode Circuits",
      "type": "concept",
      "q": "Why does reverse saturation current $I_0$ in a p–n junction depend strongly on temperature $T$ but almost NOT on reverse voltage (before breakdown)?",
      "a": "$I_0$ is carried by **thermally generated minority carriers** diffusing to the depletion edge and swept across by the junction field. Increasing reverse voltage cannot create more minority carriers, whereas raising $T$ exponentially increases thermal pair generation (roughly doubling $I_0$ every $\\sim 10\\,^\\circ\\text{C}$ in Si).",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "phy-30-033",
      "subtopic": "Rectifiers & Filters",
      "type": "formula",
      "q": "Compare **Half-Wave Rectifier (HWR)** and **Full-Wave Rectifier (FWR)** for a sinusoidal input $V = V_m \\sin(2\\pi f t)$: diodes needed, output ripple frequency, $V_{\\text{dc}}$, $V_{\\text{rms}}$, and max efficiency.",
      "a": "| Property | Half-Wave (HWR) | Full-Wave (FWR) |\n|---|---|---|\n| Diodes | 1 | 2 (center-tap) or 4 (bridge) |\n| Fundamental Ripple Freq | $f$ | $2f$ |\n| Average / DC Voltage $V_{\\text{dc}}$ | $V_m / \\pi$ | $2 V_m / \\pi$ |\n| RMS Output Voltage $V_{\\text{rms}}$ | $V_m / 2$ | $V_m / \\sqrt{2}$ |\n| Max Rectification Efficiency | $40.6\\%$ | $81.2\\%$ |",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-034",
      "subtopic": "Rectifiers & Filters",
      "type": "problem",
      "q": "An AC input of frequency $50\\text{ Hz}$ is fed to (a) a half-wave rectifier and (b) a full-wave rectifier. What is the fundamental ripple frequency of the pulsating DC output in each case?",
      "a": "- **Half-wave rectifier:** $f_{\\text{out}} = f = 50\\text{ Hz}$ (one pulse per AC cycle).\n- **Full-wave rectifier:** $f_{\\text{out}} = 2f = 100\\text{ Hz}$ (two pulses per AC cycle).",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "phy-30-035",
      "subtopic": "Rectifiers & Filters",
      "type": "problem",
      "q": "A half-wave rectifier has its diode reversed (cathode toward the AC source, anode toward the load resistor). Sketch/describe the output voltage waveform across the load.",
      "a": "The diode conducts **only during the negative half-cycles** of the AC input (when the source is negative relative to ground, making $V_p > V_n$ across the reversed diode). The output consists solely of **negative half-cycle humps** (positive half-cycles are clipped to zero).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 28 Jan 2025 S2"
    },
    {
      "id": "phy-30-036",
      "subtopic": "Rectifiers & Filters",
      "type": "problem",
      "q": "In a half-wave rectifier with a capacitor-input filter fed by $220\\text{ V}$ (rms), $50\\text{ Hz}$ AC mains, what is the approximate DC voltage across the capacitor under light load (NCERT Exemplar 14.4)?",
      "a": "The capacitor charges up to the **peak value** $V_m$ of the AC input:\n$$V_m = \\sqrt{2} \\, V_{\\text{rms}} = 220\\sqrt{2} \\approx 311\\text{ V}$$\n(Not $220\\text{ V}$!)",
      "tags": [
        "numerical",
        "ncert-exemplar",
        "trap"
      ]
    },
    {
      "id": "phy-30-037",
      "subtopic": "Rectifiers & Filters",
      "type": "concept",
      "q": "In a capacitor-input filter across a rectifier load $R_L$, how can you reduce the **ripple factor** (make the DC output smoother) (NCERT Exemplar 14.15)?",
      "a": "During the non-conducting interval, the capacitor discharges through $R_L$ with time constant $\\tau = R_L C$. To minimize voltage droop (ripple), make $\\tau \\gg T_{\\text{ripple}}$, which is achieved by:\n1. **Increasing capacitance $C$**\n2. **Increasing load resistance $R_L$** (lighter load)\n3. **Increasing input frequency $f$** (or using a full-wave rectifier, doubling $f_{\\text{ripple}}$).",
      "tags": [
        "concept",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-038",
      "subtopic": "Rectifiers & Filters",
      "type": "problem",
      "q": "A sinusoidal voltage of peak amplitude $V_m = 100\\text{ V}$ is applied to an ideal (a) half-wave rectifier and (b) full-wave rectifier. Find $V_{\\text{dc}}$ in both cases.",
      "a": "- **HWR:** $V_{\\text{dc}} = \\dfrac{V_m}{\\pi} = \\dfrac{100}{\\pi} \\approx 31.83\\text{ V}$\n- **FWR:** $V_{\\text{dc}} = \\dfrac{2V_m}{\\pi} = \\dfrac{200}{\\pi} \\approx 63.66\\text{ V}$",
      "tags": [
        "numerical",
        "formula"
      ]
    },
    {
      "id": "phy-30-039",
      "subtopic": "Rectifiers & Filters",
      "type": "concept",
      "q": "What is the **Peak Inverse Voltage (PIV)** rating required for each diode in a Half-Wave, Center-Tap Full-Wave, and Bridge Full-Wave rectifier (with resistive load)?",
      "a": "- **Half-Wave Rectifier:** $\\text{PIV} = V_m$\n- **Center-Tap Full-Wave Rectifier:** $\\text{PIV} = 2 V_m$ (where $V_m$ is peak of each half-secondary)\n- **Bridge Full-Wave Rectifier:** $\\text{PIV} = V_m$ (major advantage over center-tap, plus no center-tapped transformer needed).",
      "tags": [
        "formula",
        "trap"
      ]
    },
    {
      "id": "phy-30-040",
      "subtopic": "Rectifiers & Filters",
      "type": "trap",
      "q": "In a **center-tap full-wave rectifier**, if one of the two diodes accidentally burns out (becomes an open circuit), what happens to the output?",
      "a": "The circuit automatically degrades into a **half-wave rectifier**: the remaining diode conducts only on alternate half-cycles, so the ripple frequency drops from $2f$ to $f$ and $V_{\\text{dc}}$ drops by half.",
      "tags": [
        "trap",
        "concept"
      ]
    },
    {
      "id": "phy-30-041",
      "subtopic": "Rectifiers & Filters",
      "type": "concept",
      "q": "How does a **shunt capacitor filter** remove AC ripples from a rectifier's pulsating DC output?",
      "a": "A capacitor offers **infinite reactance** to DC ($X_C = \\frac{1}{2\\pi f C} \\to \\infty$ as $f \\to 0$) and **low reactance** to AC ripple frequencies. Thus it blocks DC (forcing DC through $R_L$) while shorting AC ripple components to ground, and discharges slowly through $R_L$ between peaks.",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "phy-30-042",
      "subtopic": "Rectifiers & Filters",
      "type": "problem",
      "q": "A full-wave rectifier has a diode forward resistance $r_f = 20\\,\\Omega$ and load resistance $R_L = 980\\,\\Omega$. If the peak secondary voltage (half-winding) is $V_m = 50\\text{ V}$, find the peak load current $I_m$ and average DC load current $I_{\\text{dc}}$.",
      "a": "$$I_m = \\frac{V_m}{r_f + R_L} = \\frac{50}{20 + 980} = 0.05\\text{ A} = 50\\text{ mA}$$\n$$I_{\\text{dc}} = \\frac{2 I_m}{\\pi} = \\frac{100}{\\pi}\\text{ mA} \\approx 31.83\\text{ mA}$$",
      "tags": [
        "numerical",
        "formula"
      ]
    },
    {
      "id": "phy-30-043",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "diagram",
      "q": "Draw and state the governing equations for a **Zener diode voltage regulator** with unregulated input $V_{\\text{in}}$, series resistor $R_s$, Zener voltage $V_Z$, and load $R_L$.",
      "a": "The Zener diode is connected in **reverse bias** in parallel with $R_L$.\n1. **First check breakdown:** $V_{\\text{th}} = V_{\\text{in}} \\dfrac{R_L}{R_s + R_L}$.\n   - If $V_{\\text{th}} < V_Z$: Zener is **OFF** ($I_Z = 0$, $V_{\\text{out}} = V_{\\text{th}}$).\n   - If $V_{\\text{th}} \\ge V_Z$: Zener is **ON** ($V_{\\text{out}} = V_Z$).\n2. **Currents when ON:** $I_s = \\dfrac{V_{\\text{in}} - V_Z}{R_s}$, $I_L = \\dfrac{V_Z}{R_L}$, and $I_Z = I_s - I_L$.\n3. **Power in Zener:** $P_Z = V_Z I_Z \\le P_{Z,\\max}$.",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"35\" y1=\"35\" x2=\"95\" y2=\"35\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <rect x=\"95\" y=\"25\" width=\"52\" height=\"20\" rx=\"3\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <text x=\"121\" y=\"39\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Rs</text>\n  <line x1=\"147\" y1=\"35\" x2=\"285\" y2=\"35\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"35\" y1=\"115\" x2=\"285\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <circle cx=\"35\" cy=\"75\" r=\"16\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"59\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"35\" y1=\"91\" x2=\"35\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <text x=\"35\" y=\"79\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Vin</text>\n  <line x1=\"200\" y1=\"35\" x2=\"200\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <polygon points=\"188,82 212,82 200,64\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n  <polyline points=\"185,59 190,64 210,64 215,69\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n  <text x=\"225\" y=\"78\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Vz</text>\n  <line x1=\"285\" y1=\"35\" x2=\"285\" y2=\"55\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <rect x=\"275\" y=\"55\" width=\"20\" height=\"40\" rx=\"3\" fill=\"none\" stroke=\"#a855f7\" stroke-width=\"2\"/>\n  <line x1=\"285\" y1=\"95\" x2=\"285\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <text x=\"310\" y=\"79\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">RL</text>\n  <text x=\"170\" y=\"24\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"#38bdf8\">Is = (Vin - Vz)/Rs</text>\n  <text x=\"242\" y=\"136\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"#f59e0b\">Is = Iz + IL   (if Vth ≥ Vz)</text>\n</svg>"
    },
    {
      "id": "phy-30-044",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "concept",
      "q": "Distinguish between **Zener breakdown** and **Avalanche breakdown** in reverse-biased p–n junctions (NCERT Exemplar 14.16).",
      "a": "- **Zener breakdown ($V_Z < 5\\text{ V}$):** Occurs in **heavily doped** junctions (very narrow depletion layer $\\implies$ huge internal electric field $\\sim 10^6\\text{ V/m}$ rips covalent electrons directly by quantum tunneling). Has a **negative** temperature coefficient.\n- **Avalanche breakdown ($V_Z > 6\\text{ V}$):** Occurs in **lightly doped** junctions (wide depletion layer $\\implies$ accelerated minority carriers cause cumulative **impact ionization**). Has a **positive** temperature coefficient.",
      "tags": [
        "ncert-exemplar",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-045",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "problem",
      "q": "In a Zener voltage regulator, $V_{\\text{in}} = 10\\text{ V}$, $R_s = 1\\text{ k}\\Omega$, $V_Z = 3\\text{ V}$, and $R_L = 2\\text{ k}\\Omega$. Find the current $I_Z$ through the Zener diode.",
      "a": "Check open-circuit voltage: $V_{\\text{th}} = 10 \\times \\frac{2}{1+2} = 6.67\\text{ V} > 3\\text{ V}$, so the Zener is in breakdown ($V_{\\text{out}} = 3\\text{ V}$).\n- $I_s = \\dfrac{10 - 3}{1\\text{ k}\\Omega} = 7\\text{ mA}$\n- $I_L = \\dfrac{3}{2\\text{ k}\\Omega} = 1.5\\text{ mA}$\n- $I_Z = I_s - I_L = 7 - 1.5 = 5.5\\text{ mA}$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2024"
    },
    {
      "id": "phy-30-046",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "problem",
      "q": "A Zener diode of breakdown voltage $V_Z = 10\\text{ V}$ is connected across a load $R_L = 500\\,\\Omega$ with series resistor $R_s = 200\\,\\Omega$ and supply $V_{\\text{in}} = 20\\text{ V}$. Find the Zener current $I_Z$.",
      "a": "Check: $V_{\\text{th}} = 20 \\times \\frac{500}{700} = 14.29\\text{ V} > 10\\text{ V}$ (Zener conducts).\n- $I_s = \\dfrac{20 - 10}{200\\,\\Omega} = 0.05\\text{ A} = 50\\text{ mA}$\n- $I_L = \\dfrac{10}{500\\,\\Omega} = 0.02\\text{ A} = 20\\text{ mA}$\n- $I_Z = I_s - I_L = 50 - 20 = 30\\text{ mA}$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 30 Jan 2024 S1"
    },
    {
      "id": "phy-30-047",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "problem",
      "q": "In a Zener regulator, $V_{\\text{in}} = 25\\text{ V}$, $R_s = 400\\,\\Omega$, and $V_Z = 5\\text{ V}$. If the Zener current is $4$ times the load current ($I_Z = 4 I_L$), find the load resistance $R_L$.",
      "a": "Series current:\n$$I_s = \\frac{V_{\\text{in}} - V_Z}{R_s} = \\frac{25 - 5}{400} = 0.05\\text{ A} = 50\\text{ mA}$$\nSince $I_s = I_Z + I_L = 4 I_L + I_L = 5 I_L$:\n$$I_L = \\frac{50\\text{ mA}}{5} = 10\\text{ mA}$$\n$$R_L = \\frac{V_Z}{I_L} = \\frac{5\\text{ V}}{10 \\times 10^{-3}\\text{ A}} = 500\\,\\Omega$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 2 Apr 2025 S1"
    },
    {
      "id": "phy-30-048",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "problem",
      "q": "A $12\\text{ V}$ supply drives $R_s = 100\\,\\Omega$ in series with a parallel combination of $R_L = 400\\,\\Omega$ and a Zener diode of $V_Z = 4\\text{ V}$. Find the load voltage $V_L$, load current $I_L$, and Zener current $I_Z$.",
      "a": "Check open-circuit voltage: $V_{\\text{th}} = 12 \\times \\frac{400}{100+400} = 9.6\\text{ V} > 4\\text{ V}$, so the Zener clamps $V_L = 4\\text{ V}$.\n- $I_L = \\dfrac{4}{400} = 10\\text{ mA}$\n- $I_s = \\dfrac{12 - 4}{100} = 80\\text{ mA}$\n- $I_Z = 80 - 10 = 70\\text{ mA}$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 7 Apr 2025 S1"
    },
    {
      "id": "phy-30-049",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "problem",
      "q": "A Zener regulator with $V_Z = 5\\text{ V}$ and $I_{Z,\\max} = 20\\text{ mA}$ is fed by $V_{\\text{in}} = 25\\text{ V}$ and supplies a fixed load current $I_L = 5\\text{ mA}$. Find the minimum safe series resistance $R_{s,\\min}$.",
      "a": "Maximum safe series current occurs when $I_Z = I_{Z,\\max}$:\n$$I_{s,\\max} = I_{Z,\\max} + I_L = 20 + 5 = 25\\text{ mA}$$\n$$R_{s,\\min} = \\frac{V_{\\text{in}} - V_Z}{I_{s,\\max}} = \\frac{25 - 5}{25 \\times 10^{-3}} = \\frac{20}{0.025} = 800\\,\\Omega$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 23 Jan 2026 S1"
    },
    {
      "id": "phy-30-050",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "problem",
      "q": "A $5\\text{ V}$, $1\\text{ W}$ Zener diode regulates an unregulated supply fluctuating between $3\\text{ V}$ and $7\\text{ V}$ (no load). Find the minimum series resistance $R_s$ to protect the Zener (NCERT Exemplar 14.30).",
      "a": "Maximum allowable Zener current:\n$$I_{Z,\\max} = \\frac{P_{\\max}}{V_Z} = \\frac{1\\text{ W}}{5\\text{ V}} = 0.2\\text{ A}$$\nWorst case is at $V_{\\text{in},\\max} = 7\\text{ V}$:\n$$R_s = \\frac{V_{\\text{in},\\max} - V_Z}{I_{Z,\\max}} = \\frac{7 - 5}{0.2} = 10\\,\\Omega$$",
      "tags": [
        "numerical",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-051",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "trap",
      "q": "Zener Not-In-Breakdown Trap: In a circuit with $V_{\\text{in}} = 10\\text{ V}$, $R_s = 1\\text{ k}\\Omega$, $R_L = 500\\,\\Omega$, and a Zener diode of $V_Z = 5\\text{ V}$, what is the Zener current $I_Z$ and output voltage $V_L$?",
      "a": "Always test $V_{\\text{th}}$ first!\n$$V_{\\text{th}} = 10 \\times \\frac{500}{1000 + 500} = 3.33\\text{ V} < V_Z (5\\text{ V})$$\nBecause $V_{\\text{th}} < V_Z$, the Zener **does NOT reach breakdown**! Thus **$I_Z = 0$** and **$V_L = 3.33\\text{ V}$** (if you blindly used $I_s - I_L$, you would get a nonsensical negative $I_Z$!).",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-052",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "concept",
      "q": "In a working Zener regulator, how does the circuit maintain constant $V_L = V_Z$ when (a) $V_{\\text{in}}$ increases, or (b) $R_L$ decreases (NCERT Exemplar 14.14)?",
      "a": "- **If $V_{\\text{in}}$ increases:** $I_s$ increases, $I_L = V_Z/R_L$ stays constant, so the extra current flows through the Zener ($I_Z \\uparrow$) and the extra voltage drops across $R_s$.\n- **If $R_L$ decreases:** $I_L = V_Z/R_L$ increases, $I_s = (V_{\\text{in}} - V_Z)/R_s$ stays constant, so $I_Z$ **decreases** by the same amount (regulation holds as long as $I_Z > 0$).",
      "tags": [
        "concept",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-053",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "concept",
      "q": "What happens if a Zener diode is connected in **forward bias** instead of reverse bias?",
      "a": "In forward bias, a Zener diode behaves just like an **ordinary p–n junction diode** with a normal cut-in voltage ($\\approx 0.7\\text{ V}$ for Si), NOT $V_Z$.",
      "tags": [
        "trap",
        "concept"
      ]
    },
    {
      "id": "phy-30-054",
      "subtopic": "Zener Diode & Voltage Regulator",
      "type": "formula",
      "q": "When $V_{\\text{in}}$ varies between $V_{\\min}$ and $V_{\\max}$ and $I_L$ varies between $I_{L,\\min}$ and $I_{L,\\max}$, what are the bounds on $R_s$?",
      "a": "- **Protect Zener at max input & min load:** $R_s \\ge \\dfrac{V_{\\max} - V_Z}{I_{Z,\\max} + I_{L,\\min}}$\n- **Keep Zener in breakdown at min input & max load:** $R_s \\le \\dfrac{V_{\\min} - V_Z}{I_{Z,\\min} + I_{L,\\max}}$",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-055",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "concept",
      "q": "Compare **Photodiode**, **LED**, and **Solar Cell** on biasing, doping, $I$–$V$ quadrant, and energy conversion.",
      "a": "| Device | Bias | $I$–$V$ Quadrant | Key Feature & Conversion |\n|---|---|---|---|\n| **Photodiode** | Reverse bias | 3rd | Light $\\to$ reverse current $\\propto$ intensity ($h\\nu > E_g$) |\n| **LED** | Forward bias | 1st | Heavily doped; electrical $\\to$ spontaneous light ($E_g \\approx 1.8\\text{–}3\\text{ eV}$ visible) |\n| **Solar Cell** | **Zero external bias** | 4th | Large junction area; light $\\to$ EMF/power ($E_g \\approx 1.0\\text{–}1.8\\text{ eV}$, Si/GaAs) |",
      "tags": [
        "ncert",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-056",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "formula",
      "q": "What is the wavelength–band-gap formula used for LEDs and Photodiodes in JEE Main?",
      "a": "$$E_g = \\frac{hc}{\\lambda} \\implies \\lambda(\\text{nm}) \\approx \\frac{1240}{E_g(\\text{eV})} \\quad \\text{(or } \\frac{1242}{E_g(\\text{eV})} \\text{)}$$\n- **Photodiode detects light** iff $h\\nu > E_g \\iff \\lambda < \\dfrac{hc}{E_g}$.\n- **LED emits peak wavelength** $\\lambda \\approx \\dfrac{hc}{E_g}$ (slightly less than or equal to $hc/E_g$).",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-057",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "problem",
      "q": "A GaAs LED has a forbidden energy gap $E_g = 1.42\\text{ eV}$. Calculate the wavelength of emitted radiation and identify the spectral region (use $hc = 1242\\text{ eV}\\cdot\\text{nm}$).",
      "a": "$$\\lambda = \\frac{hc}{E_g} = \\frac{1242}{1.42} \\approx 874.6\\text{ nm} \\approx 875\\text{ nm}$$\nSince $875\\text{ nm} > 700\\text{ nm}$, GaAs emits in the **infrared (IR)** region (used in TV remotes).",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 9 Apr 2024 S1"
    },
    {
      "id": "phy-30-058",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "problem",
      "q": "Which statements are true about Solar Cells and LEDs?\n(1) A solar cell has a large junction area and requires no external bias.\n(2) An LED is heavily doped and operated in forward bias.\n(3) Beyond a certain forward current, LED light intensity saturates/decreases.",
      "a": "**All three statements (1), (2), and (3) are TRUE (NCERT Class 12 Ch. 14).**\n- Solar cells maximize light collection with a large surface area and operate in the 4th quadrant with zero external bias.\n- LEDs are heavily doped, forward-biased, and emit intensity proportional to forward current up to a saturation point (after which heating reduces efficiency).",
      "tags": [
        "pyq",
        "ncert"
      ],
      "pyq": "JEE Main 24 Jan 2025 S1"
    },
    {
      "id": "phy-30-059",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "problem",
      "q": "A photodiode can detect optical signals of wavelength up to $621\\text{ nm}$. Find the band gap $E_g$ of the semiconductor used ($hc = 1242\\text{ eV}\\cdot\\text{nm}$).",
      "a": "Maximum detectable wavelength corresponds to $E_g = \\dfrac{hc}{\\lambda_{\\max}}$:\n$$E_g = \\frac{1242\\text{ eV}\\cdot\\text{nm}}{621\\text{ nm}} = 2.0\\text{ eV}$$",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-060",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "problem",
      "q": "A photodiode detects light only for wavelengths $\\lambda < 660\\text{ nm}$. Taking $hc = 1237.5\\text{ eV}\\cdot\\text{nm}$, express its band gap $E_g$ as an exact fraction in $\\text{eV}$.",
      "a": "$$E_g = \\frac{1237.5}{660} = \\frac{15}{8}\\text{ eV} = 1.875\\text{ eV}$$",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-061",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "problem",
      "q": "A $\\ce{GaAs_{0.6}P_{0.4}}$ LED has a band gap of $1.9\\text{ eV}$. Find the emitted wavelength and color ($hc = 1242\\text{ eV}\\cdot\\text{nm}$).",
      "a": "$$\\lambda = \\frac{1242}{1.9} \\approx 653.7\\text{ nm} \\approx 654\\text{ nm}$$\nThis falls in the **red** visible region (NCERT standard example).",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "phy-30-062",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "problem",
      "q": "Three photodiodes $D_1, D_2, D_3$ are made of semiconductors with band gaps $2.5\\text{ eV}$, $2.0\\text{ eV}$, and $3.0\\text{ eV}$ respectively. Which diode(s) can detect light of wavelength $6000\\text{ \\AA}$ (NCERT Exemplar 14.24)?",
      "a": "Photon energy of $6000\\text{ \\AA} = 600\\text{ nm}$:\n$$E = \\frac{1240}{600} \\approx 2.07\\text{ eV}$$\nDetection requires $E > E_g$. Only **$D_2$** ($E_g = 2.0\\text{ eV} < 2.07\\text{ eV}$) can detect this light; $D_1$ and $D_3$ cannot.",
      "tags": [
        "numerical",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-063",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "trap",
      "q": "Why is a **photodiode** operated in **reverse bias** rather than forward bias (NCERT)?",
      "a": "Under illumination, the added photocurrent $\\Delta I$ is the same in both biases. However, in reverse bias the dark current $I_{\\text{dark}}$ is tiny (minority carriers, $\\mu\\text{A}$), so the **fractional change** $\\Delta I / I_{\\text{dark}}$ is huge and easily detected—whereas in forward bias it is drowned out by the large majority current (mA).",
      "tags": [
        "trap",
        "ncert"
      ]
    },
    {
      "id": "phy-30-064",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "trap",
      "q": "Why are **Silicon** and **Germanium** NOT used to make visible-light LEDs (NCERT Exemplar 14.28)?",
      "a": "1. Their band gaps ($1.1\\text{ eV}$ and $0.7\\text{ eV}$) correspond to **infrared** wavelengths ($\\sim 1127\\text{ nm}$ and $1771\\text{ nm}$), invisible to the human eye.\n2. Both are **indirect band-gap** semiconductors, so electron–hole recombination releases energy mostly as heat (phonons) rather than photons.",
      "tags": [
        "trap",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-30-065",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "concept",
      "q": "What is the **reverse breakdown voltage** of a typical LED, and why must a series current-limiting resistor always be used with an LED?",
      "a": "- LEDs have a **very low reverse breakdown voltage** (typically $\\sim 5\\text{ V}$), so accidental reverse voltage easily destroys them.\n- In forward bias, current rises exponentially above the knee voltage ($\\sim 1.8\\text{–}3\\text{ V}$), so a series resistor is essential to prevent thermal burnout.",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "phy-30-066",
      "subtopic": "Special Diodes: LED, Photodiode & Solar Cell",
      "type": "concept",
      "q": "Why are **Si** ($1.1\\text{ eV}$) and **GaAs** ($1.43\\text{ eV}$) ideal materials for **solar cells**, whereas $E_g > 2.5\\text{ eV}$ materials are poor?",
      "a": "Solar radiation peaks around $1.5\\text{ eV}$. A band gap near $1.0\\text{–}1.8\\text{ eV}$ absorbs most of the solar spectrum while still generating a useful open-circuit voltage $V_{oc}$. If $E_g$ is too high ($>2.5\\text{ eV}$), most solar photons pass through unabsorbed ($h\\nu < E_g$).",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "phy-30-067",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "diagram",
      "q": "Summarize the 7 standard logic gates (OR, AND, NOT, NAND, NOR, XOR, XNOR), De Morgan's laws, and which gates are **universal**.",
      "a": "- **Basic:** $\\text{OR} = A+B$, $\\text{AND} = A\\cdot B$, $\\text{NOT} = \\bar{A}$.\n- **Universal (can build ANY gate):** $\\text{NAND} = \\overline{A\\cdot B}$, $\\text{NOR} = \\overline{A+B}$.\n- **Derived:** $\\text{XOR} = A\\oplus B = A\\bar{B} + \\bar{A}B$ (HIGH when inputs differ); $\\text{XNOR} = \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}$ (HIGH when inputs match).\n- **De Morgan's Laws:** $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ and $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$.",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M22,22 L48,22 A18,18 0 0,1 48,58 L22,58 Z\" fill=\"#38bdf8\" fill-opacity=\"0.2\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <circle cx=\"71\" cy=\"40\" r=\"4.5\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <text x=\"48\" y=\"74\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">NAND</text>\n  <text x=\"48\" y=\"86\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">(A·B)'</text>\n\n  <path d=\"M126,22 Q138,40 126,58 L146,58 Q166,58 176,40 Q166,22 146,22 Z\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n  <circle cx=\"181\" cy=\"40\" r=\"4.5\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n  <text x=\"154\" y=\"74\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">NOR</text>\n  <text x=\"154\" y=\"86\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">(A+B)'</text>\n\n  <path d=\"M236,22 Q248,40 236,58\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <path d=\"M243,22 Q255,40 243,58 L263,58 Q283,58 293,40 Q283,22 263,22 Z\" fill=\"#10b981\" fill-opacity=\"0.2\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <text x=\"266\" y=\"74\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">XOR</text>\n  <text x=\"266\" y=\"86\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">A⊕B = A'B+AB'</text>\n\n  <text x=\"180\" y=\"114\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">De Morgan: (A·B)' = A'+B'  |  (A+B)' = A'·B'</text>\n  <text x=\"180\" y=\"130\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Universal Gates: NAND &amp; NOR can build EVERY logic gate</text>\n</svg>"
    },
    {
      "id": "phy-30-068",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "formula",
      "q": "List the essential **Boolean Algebra identities** that solve 90% of JEE Main logic-gate questions in 10 seconds.",
      "a": "- **Idempotent:** $A + A = A$, $A \\cdot A = A$\n- **Complement:** $A + \\bar{A} = 1$, $A \\cdot \\bar{A} = 0$\n- **Absorption:** $A + AB = A$, $A(A + B) = A$\n- **Redundancy (Crucial!):** $A + \\bar{A}B = A + B$, $\\bar{A} + AB = \\bar{A} + B$\n- **Distributive:** $A + BC = (A+B)(A+C)$\n- **De Morgan:** $\\overline{AB} = \\bar{A}+\\bar{B}$, $\\overline{A+B} = \\bar{A}\\bar{B}$",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-069",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "formula",
      "q": "Memorization Shortcut: Minimum number of **NAND** or **NOR** gates required to implement NOT, AND, OR, NOR/NAND, XOR, and XNOR.",
      "a": "| Target Gate | Using NAND only | Using NOR only |\n|---|---|---|\n| NOT | 1 | 1 |\n| AND | 2 | 3 |\n| OR | 3 | 2 |\n| NOR | 4 | 1 |\n| NAND | 1 | 4 |\n| XOR | 4 | 5 |\n| XNOR | 5 | 4 |",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-070",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Identify the logic gate equivalent to the Boolean expression $Y = A\\bar{B} + \\bar{A}B$.",
      "a": "Check the 4 input pairs $(A,B)$:\n- $(0,0) \\to 0$, $(0,1) \\to 1$, $(1,0) \\to 1$, $(1,1) \\to 0$.\nThis is the **XOR gate** ($Y = A \\oplus B$).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 27 Jan 2024 S2 & 29 Jan 2025 S2"
    },
    {
      "id": "phy-30-071",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the Boolean output $Y = AB + \\bar{A}B$.",
      "a": "Factor out $B$:\n$$Y = (A + \\bar{A})B = 1 \\cdot B = B$$\nThe output depends only on $B$ (independent of $A$).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 29 Jan 2024 S2"
    },
    {
      "id": "phy-30-072",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the Boolean expression $Y = \\bar{A} + AB$.",
      "a": "By the distributive/redundancy law:\n$$\\bar{A} + AB = (\\bar{A} + A)(\\bar{A} + B) = 1 \\cdot (\\bar{A} + B) = \\bar{A} + B$$",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 6 Apr 2024 S1"
    },
    {
      "id": "phy-30-073",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the Boolean expression $Y = (A + \\bar{B})(\\bar{A} B)$.",
      "a": "Expand using $A\\bar{A} = 0$ and $\\bar{B}B = 0$:\n$$Y = A\\bar{A}B + \\bar{B}\\bar{A}B = 0 + 0 = 0$$\nThe output is always **LOW ($0$)** regardless of $A$ and $B$.",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 8 Apr 2024 S1"
    },
    {
      "id": "phy-30-074",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Two branches compute $X_1 = A\\bar{B}$ and $X_2 = \\bar{A}B$, and both are fed into a **NOR** gate. Which single logic gate is this circuit equivalent to?",
      "a": "$$Y = \\overline{X_1 + X_2} = \\overline{A\\bar{B} + \\bar{A}B} = \\overline{A \\oplus B}$$\nThis is an **XNOR gate** (output is $1$ when $A = B$, and $0$ when $A \\ne B$).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 22 Jan 2025 S2"
    },
    {
      "id": "phy-30-075",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "A gate gives output $Y = \\overline{X + Y_{\\text{in}}}$. For which input combinations $(X, Y_{\\text{in}})$ is the output LOW ($0$)?",
      "a": "$Y = \\overline{X + Y_{\\text{in}}}$ is a **NOR gate**.\nIt is HIGH ($1$) **only** for $(0, 0)$, and **LOW ($0$)** for $(0, 1)$, $(1, 0)$, and $(1, 1)$.",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 24 Jan 2025 S2"
    },
    {
      "id": "phy-30-076",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the logic circuit output $Y = \\overline{A\\bar{B} + AB}$.",
      "a": "Factor $A$ inside the complement:\n$$A\\bar{B} + AB = A(\\bar{B} + B) = A \\cdot 1 = A$$\nTherefore:\n$$Y = \\bar{A}$$ (a simple **NOT gate** on $A$, independent of $B$).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 28 Jan 2025 S1"
    },
    {
      "id": "phy-30-077",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Inputs $A, B$ are fed in parallel to a **NAND** gate and a **NOR** gate, and their outputs are fed into a final **NAND** gate. Identify the equivalent single gate.",
      "a": "$$Y = \\overline{\\overline{AB} \\cdot \\overline{A+B}}$$\nApply De Morgan's law:\n$$Y = \\overline{\\overline{AB}} + \\overline{\\overline{A+B}} = AB + (A + B) = A(1 + B) + B = A + B$$\nThis is an **OR gate**!",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 29 Jan 2025 S1"
    },
    {
      "id": "phy-30-078",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the Boolean expression $Y = A(A + B)$.",
      "a": "By the **absorption law**:\n$$A(A + B) = AA + AB = A + AB = A(1 + B) = A$$",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 3 Apr 2025 S1 & S2"
    },
    {
      "id": "phy-30-079",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Four **NOR** gates are wired as follows: $G_1$ has both inputs tied to $A$; $G_2$ has both inputs tied to $B$; $G_3$ takes outputs of $G_1, G_2$; $G_4$ has both inputs tied to $G_3$'s output. Identify the equivalent gate.",
      "a": "- $G_1 = \\overline{A+A} = \\bar{A}$, $G_2 = \\overline{B+B} = \\bar{B}$.\n- $G_3 = \\overline{\\bar{A} + \\bar{B}} = A \\cdot B$ (AND).\n- $G_4 = \\overline{AB + AB} = \\overline{AB}$ (**NAND gate**).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 21 Jan 2026 S1"
    },
    {
      "id": "phy-30-080",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the gate expression $Y = \\overline{n \\cdot (n + m)}$.",
      "a": "First apply absorption inside the bar: $n(n + m) = n$.\nTherefore:\n$$Y = \\bar{n}$$ (NOT gate on $n$, independent of $m$).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 23 Jan 2026 S2"
    },
    {
      "id": "phy-30-081",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the 4-input gate expression $Y = \\overline{\\overline{AB} \\cdot (C + D)}$. When is $Y = 1$?",
      "a": "By De Morgan's law:\n$$Y = \\overline{\\overline{AB}} + \\overline{C + D} = AB + \\bar{C}\\bar{D}$$\nSo $Y = 1$ whenever **both $A=B=1$** OR **both $C=D=0$** (otherwise $Y = 0$).",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 22 Jan 2026 S2"
    },
    {
      "id": "phy-30-082",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "Simplify the Crucible Boolean expression: $Y = \\bar{A}(A + B) + (B + AA)(A + \\bar{B})$.",
      "a": "Step 1: $\\bar{A}(A + B) = \\bar{A}A + \\bar{A}B = \\bar{A}B$.\nStep 2: $B + AA = B + A$.\nStep 3: $(A + B)(A + \\bar{B}) = A + B\\bar{B} = A$.\nCombine: $Y = \\bar{A}B + A = A + B$ (**OR gate**).",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-083",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "A bulb is connected between two logic outputs $P$ and $Q$ (glows iff $P \\ne Q$). If $P = A \\cdot \\bar{B}$ and $Q = C + D$, verify whether the bulb glows for $(A,B,C,D) = (1,0,0,0)$.",
      "a": "Substitute $(1,0,0,0)$:\n- $P = 1 \\cdot \\bar{0} = 1 \\cdot 1 = 1$\n- $Q = 0 + 0 = 0$\nSince $P = 1$ and $Q = 0$ (potential difference across the bulb), **the bulb glows**.",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 5 Apr 2024 S1"
    },
    {
      "id": "phy-30-084",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "concept",
      "q": "How do you convert a **bubbled-input OR gate** (NOT on each input feeding an OR) and a **bubbled-input AND gate** (NOT on each input feeding an AND) using De Morgan's law?",
      "a": "- **Bubbled-input OR:** $\\bar{A} + \\bar{B} = \\overline{A\\cdot B} \\equiv$ **NAND gate**.\n- **Bubbled-input AND:** $\\bar{A} \\cdot \\bar{B} = \\overline{A + B} \\equiv$ **NOR gate**.\n(Bubble-pushing shortcut: pushing bubbles from inputs to output swaps AND $\\leftrightarrow$ OR!)",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-085",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "problem",
      "q": "A combinational circuit feeds $A=1, B=1$ into two NAND gates cross-wired or cascading into outputs $P = \\overline{A \\cdot B}$ and $Q = \\overline{A + B}$. Find $(P, Q)$.",
      "a": "For $A = 1, B = 1$:\n- $P = \\overline{1 \\cdot 1} = 0$\n- $Q = \\overline{1 + 1} = 0$\nThus $(P, Q) = (0, 0)$.",
      "tags": [
        "pyq",
        "concept"
      ],
      "pyq": "JEE Main 2 Apr 2025 S2"
    },
    {
      "id": "phy-30-086",
      "subtopic": "Logic Gates & Boolean Algebra",
      "type": "trap",
      "q": "Exam Trap in Waveform Logic Gate Questions: When given square-wave timing diagrams for $A(t)$ and $B(t)$, what is the fastest error-free way to find $Y(t)$?",
      "a": "Divide the time axis into vertical intervals at **every transition edge** of $A$ or $B$. Read the binary pair $(A, B)$ in each interval (e.g., `00`, `10`, `11`, `01`), evaluate the simplified Boolean formula for $Y$, and match the resulting bit-string directly against the options.",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-30-087",
      "subtopic": "Experimental Skills: Diode & Zener Lab",
      "type": "concept",
      "q": "In the NCERT Class 12 Lab experiment to plot the **$I$–$V$ characteristics of a p–n junction diode**, which ammeter and voltmeter ranges are used in forward bias vs. reverse bias?",
      "a": "- **Forward bias:** **Milliammeter** ($0\\text{–}50\\text{ mA}$ or $0\\text{–}100\\text{ mA}$) and low-range **voltmeter** ($0\\text{–}3\\text{ V}$).\n- **Reverse bias:** **Microammeter** ($0\\text{–}100\\,\\mu\\text{A}$) and high-range **voltmeter** ($0\\text{–}30\\text{ V}$ or $0\\text{–}50\\text{ V}$).",
      "tags": [
        "ncert",
        "lab"
      ]
    },
    {
      "id": "phy-30-088",
      "subtopic": "Experimental Skills: Diode & Zener Lab",
      "type": "concept",
      "q": "In the Zener diode reverse-characteristic lab experiment, how do you identify the **Zener breakdown voltage $V_Z$** from the plotted $I$–$V$ graph, and why is a series protective resistor mandatory?",
      "a": "- **$V_Z$** is the reverse voltage at which the reverse current rises **sharply and almost vertically** (voltage stays nearly constant despite large current increase).\n- A **series current-limiting resistor** is mandatory because once breakdown occurs, the diode's dynamic resistance becomes very small; without $R_s$, runaway current would destroy the junction.",
      "tags": [
        "ncert",
        "lab"
      ]
    },
    {
      "id": "phy-30-089",
      "subtopic": "Experimental Skills: Diode & Zener Lab",
      "type": "concept",
      "q": "How do you use a **multimeter** (ohmmeter mode) to identify the anode ($p$-side) and cathode ($n$-side) of an unmarked p–n junction diode and test if it is working?",
      "a": "- Connect the ohmmeter leads across the diode and note the resistance, then reverse the leads.\n- **Working diode:** Shows **low resistance** in one direction (forward bias: positive lead on $p$, negative lead on $n$) and **very high / infinite resistance** in the reverse direction.\n- **Faulty diode:** Low resistance both ways = **shorted**; infinite resistance both ways = **open/burnt**.",
      "tags": [
        "ncert",
        "lab"
      ]
    },
    {
      "id": "phy-30-090",
      "subtopic": "Experimental Skills: Diode & Zener Lab",
      "type": "trap",
      "q": "Lab & Syllabus Alert (NTA JEE Main 2024–2027): Are **Transistor (BJT) characteristics, amplifier gain ($\\beta, \\alpha$), and oscillator** questions in the JEE Main 2027 syllabus?",
      "a": "**NO!** Junction transistors (NPN/PNP), transistor action, CE amplifier characteristics, and oscillators were **officially removed** by NTA starting JEE Main 2024 and remain excluded for 2027. Focus 100% of Electronics study time on **Semiconductors, p–n Diodes, Rectifiers, Zener Regulators, Special Diodes (LED/Photodiode/Solar Cell), and Logic Gates**.",
      "tags": [
        "trap",
        "ncert"
      ]
    },
    {
      "id": "phy-30-091",
      "subtopic": "Experimental Skills: Diode & Zener Lab",
      "type": "problem",
      "q": "In a forward-bias diode lab experiment, the voltmeter reads $0.68\\text{ V}$ at $I = 4\\text{ mA}$ and $0.76\\text{ V}$ at $I = 20\\text{ mA}$. Calculate the dynamic forward resistance $r_d$.",
      "a": "$$r_d = \\frac{\\Delta V}{\\Delta I} = \\frac{0.76 - 0.68}{(20 - 4) \\times 10^{-3}} = \\frac{0.08}{0.016} = 5\\,\\Omega$$",
      "tags": [
        "numerical",
        "lab"
      ]
    },
    {
      "id": "phy-30-092",
      "subtopic": "Experimental Skills: Diode & Zener Lab",
      "type": "concept",
      "q": "In a **diode $I$–$V$ lab circuit**, why is the voltmeter connected directly across the diode (after the series resistor) rather than across the battery?",
      "a": "Because a large fraction of the battery voltage drops across the protective series resistor $R_s$ once the diode conducts. Measuring directly across the diode terminals gives the true junction voltage $V_D$ (typically $0.6\\text{–}0.8\\text{ V}$ for Si).",
      "tags": [
        "concept",
        "lab"
      ]
    }
  ]
});
