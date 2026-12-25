window.JEE_REGISTER_CHAPTER({
  "id": "chem-02",
  "subject": "Chemistry",
  "name": "Structure of Atom",
  "class": "11",
  "section": "Physical Chemistry",
  "priority": "High",
  "weightage": 4.2,
  "books": "NCERT -> N. Awasthi -> PYQs",
  "strategy": "High-scoring Physical Chemistry unit (~1.1 Q/paper in 2024-2026); overlaps directly with Modern Physics! Master Bohr ratios, spectral series, radial/angular nodes, and quantum-number counting.",
  "cards": [
    {
      "id": "chem-02-001",
      "type": "concept",
      "subtopic": "Subatomic Particles & Atomic Models",
      "q": "Compare the key findings of **Cathode Rays (Thomson)**, **Millikan Oil Drop**, and **Rutherford $\\alpha$-scattering**.",
      "a": "- **Cathode rays (electrons):** Travel straight in field-free space; properties are **independent** of electrode material and gas inside the tube. Thomson measured $e/m_e = 1.7588 \\times 10^{11}\\text{ C kg}^{-1}$.\n- **Millikan:** $e = 1.602 \\times 10^{-19}\\text{ C} \\implies m_e = 9.109 \\times 10^{-31}\\text{ kg}$.\n- **Rutherford:** Atom is mostly empty space; dense positive nucleus ($r_{\\text{nuc}} \\approx 10^{-15}\\text{ m}$ vs $r_{\\text{atom}} \\approx 10^{-10}\\text{ m}$). Could NOT explain atomic stability or line spectra.",
      "trap": "Anode (canal) rays DO depend on the nature of gas in the tube, whereas **cathode rays do NOT**!"
    },
    {
      "id": "chem-02-002",
      "type": "problem",
      "subtopic": "Subatomic Particles & Atomic Models",
      "q": "**[JEE Main 5 Apr 2024 S1]** Which of the following are **INCORRECT** postulates of **Dalton's atomic theory**?\n(A) Atoms of different elements differ in mass.\n(B) Matter consists of divisible atoms.\n(C) Compounds form when atoms combine in a fixed ratio.\n(D) All atoms of a given element have different properties including mass.\n(E) Chemical reactions involve reorganisation of atoms.",
      "a": "**(B) and (D) only.**\n- Dalton postulated that matter consists of **indivisible** atoms (so B is incorrect) and all atoms of a given element have **identical** properties and mass (so D is incorrect).",
      "trap": "Question asks for **INCORRECT** postulates of Dalton's original theory, NOT modern corrections!"
    },
    {
      "id": "chem-02-003",
      "type": "problem",
      "subtopic": "Subatomic Particles & Atomic Models",
      "q": "**[NCERT Exemplar Ch. 2 Q7 & Q13]** (a) Define **isobars** vs **isotopes** vs **isotones**. (b) Chlorine has isotopes $\\ce{^{35}Cl}$ and $\\ce{^{37}Cl}$ with average atomic mass $35.5$. Find the ratio of $\\ce{^{37}Cl} : \\ce{^{35}Cl}$.",
      "a": "(a) **Isotopes:** same $Z$, different $A$. **Isobars:** same $A$, different $Z$. **Isotones:** same neutron count $(A-Z)$.\n(b) Let fraction of $\\ce{^{37}Cl}$ be $f$: $37f + 35(1-f) = 35.5 \\implies 2f = 0.5 \\implies f = 0.25$.\nRatio $\\ce{^{37}Cl} : \\ce{^{35}Cl} = 0.25 : 0.75 = \\mathbf{1 : 3}$.",
      "trap": "Check order in the question! $\\ce{^{37}Cl} : \\ce{^{35}Cl} = 1:3$, while $\\ce{^{35}Cl} : \\ce{^{37}Cl} = 3:1$."
    },
    {
      "id": "chem-02-004",
      "type": "formula",
      "subtopic": "EM Radiation & Planck's Quantum Theory",
      "q": "Write the core **Planck–Einstein photon formulas** and the JEE shortcut for photon energy in eV from wavelength in nm or $\\text{\\AA}$.",
      "a": "- $c = \\nu\\lambda = 3.0 \\times 10^8\\text{ m s}^{-1}$; wavenumber $\\bar{\\nu} = \\frac{1}{\\lambda}$.\n- Photon energy: $E = h\\nu = \\frac{hc}{\\lambda} = hc\\bar{\\nu}$ ($h = 6.626 \\times 10^{-34}\\text{ J s}$).\n- **JEE Speed Shortcuts:**\n$$E\\text{ (eV)} = \\frac{1240}{\\lambda\\text{ (nm)}} = \\frac{12400}{\\lambda\\text{ (\\AA)}}$$\n- $1\\text{ eV/atom} = 96.485\\text{ kJ mol}^{-1}$.",
      "trap": "Never forget $E \\propto \\frac{1}{\\lambda}$ (inversely proportional to wavelength, directly proportional to $\\nu$ and $\\bar{\\nu}$)!"
    },
    {
      "id": "chem-02-005",
      "type": "problem",
      "subtopic": "EM Radiation & Planck's Quantum Theory",
      "q": "**[JEE Main 8 Apr 2024 S1]** A hypothetical EM wave has two vertical markers **$1.5\\text{ pm}$** apart spanning **one quarter of a wavelength**. Find its frequency as $x \\times 10^{19}\\text{ Hz}$.",
      "a": "**$x = 5$.**\n- $\\frac{\\lambda}{4} = 1.5\\text{ pm} \\implies \\lambda = 6\\text{ pm} = 6 \\times 10^{-12}\\text{ m}$.\n- $\\nu = \\frac{c}{\\lambda} = \\frac{3 \\times 10^8}{6 \\times 10^{-12}} = 0.5 \\times 10^{20} = \\mathbf{5 \\times 10^{19}\\text{ Hz}}$.",
      "trap": "Convert picometres accurately: $1\\text{ pm} = 10^{-12}\\text{ m}$ (NOT $10^{-10}\\text{ m}$, which is $\\text{\\AA}$)!"
    },
    {
      "id": "chem-02-006",
      "type": "problem",
      "subtopic": "EM Radiation & Planck's Quantum Theory",
      "q": "**[JEE Main 28 Jan 2026 S2]** Compare the energies of three photons:\n- Photon $A$: $\\lambda = 400\\text{ nm}$\n- Photon $B$: $\\nu = 10^{16}\\text{ s}^{-1}$\n- Photon $C$: $\\bar{\\nu} = 10^4\\text{ cm}^{-1}$.",
      "a": "**$B > A > C$.**\n- $E_A = \\frac{1240}{400} = \\mathbf{3.10\\text{ eV}}$.\n- $E_B = \\frac{6.626 \\times 10^{-34} \\times 10^{16}}{1.6 \\times 10^{-19}} \\approx \\mathbf{41.4\\text{ eV}}$.\n- $C$: $\\lambda_C = \\frac{1}{10^4\\text{ cm}^{-1}} = 10^{-4}\\text{ cm} = 1000\\text{ nm} \\implies E_C = \\frac{1240}{1000} = \\mathbf{1.24\\text{ eV}}$.",
      "trap": "Converting all three to eV (or all to $\\lambda$ in nm) avoids unit-mismatch errors!"
    },
    {
      "id": "chem-02-007",
      "type": "problem",
      "subtopic": "EM Radiation & Planck's Quantum Theory",
      "q": "**[JEE Main 23 Jan 2026 S2]** Identify the **INCORRECT** statements:\n(A) $\\ce{^{24}_{12}Mg}$ has 24 protons and 12 neutrons.\n(B) Wavelength for $\\nu = 4.5 \\times 10^{15}\\text{ s}^{-1}$ is $6.7 \\times 10^{-8}\\text{ m}$.\n(C) If $\\lambda_1 = 900\\text{ nm}$ and $\\lambda_2 = 300\\text{ nm}$, then $E_1 : E_2 = 3 : 1$.\n(D) Number of $2000\\text{ pm}$ photons delivering $1\\text{ J}$ is $1.006 \\times 10^{16}$.",
      "a": "**(A) and (C) are INCORRECT.**\n- (A) False: $\\ce{^{24}_{12}Mg}$ has **12 protons** and $24 - 12 = 12$ neutrons.\n- (B) True: $\\lambda = \\frac{3\\times 10^8}{4.5\\times 10^{15}} = 6.67 \\times 10^{-8}\\text{ m}$.\n- (C) False: $E_1/E_2 = \\lambda_2/\\lambda_1 = 300/900 = \\mathbf{1:3}$ (not $3:1$).\n- (D) True: $E_{\\text{photon}} = \\frac{6.626\\times 10^{-34}\\times 3\\times 10^8}{2\\times 10^{-9}} = 9.94\\times 10^{-17}\\text{ J} \\implies N = 1.006\\times 10^{16}$.",
      "trap": "Double-check inverse proportion $E_1/E_2 = \\lambda_2/\\lambda_1$!"
    },
    {
      "id": "chem-02-008",
      "type": "problem",
      "subtopic": "EM Radiation & Planck's Quantum Theory",
      "q": "**[JEE Main 8 Apr 2026 S2]** Two radiations have wavelengths $\\lambda_1 = 2000\\text{ \\AA}$ and $\\lambda_2 = 6000\\text{ \\AA}$. Find the ratio of their photon energies $E_1 / E_2$.",
      "a": "**$E_1 / E_2 = 3$.**\n$$\\frac{E_1}{E_2} = \\frac{\\lambda_2}{\\lambda_1} = \\frac{6000}{2000} = \\mathbf{3}$$",
      "trap": "Shorter wavelength = higher energy."
    },
    {
      "id": "chem-02-009",
      "type": "problem",
      "subtopic": "EM Radiation & Planck's Quantum Theory",
      "q": "**[JEE Main 31 Jan 2024 S1]** Electromagnetic radiation of wavelength **$242\\text{ nm}$** is just sufficient to ionise a sodium atom. Calculate the ionisation energy of sodium in $\\text{kJ mol}^{-1}$.",
      "a": "**$494\\text{ kJ mol}^{-1}$** (or $495\\text{ kJ mol}^{-1}$).\n- $E_{\\text{atom}} = \\frac{hc}{\\lambda} = \\frac{6.626 \\times 10^{-34} \\times 3 \\times 10^8}{242 \\times 10^{-9}} = 8.214 \\times 10^{-19}\\text{ J}$.\n- Per mole: $E = 8.214 \\times 10^{-19} \\times 6.022 \\times 10^{23} = 4.946 \\times 10^5\\text{ J mol}^{-1} \\approx \\mathbf{494\\text{–}495\\text{ kJ mol}^{-1}}$.",
      "trap": "Shortcut: $\\frac{1240}{242} = 5.124\\text{ eV} \\times 96.485 = 494.4\\text{ kJ mol}^{-1}$ — saves 60 seconds!"
    },
    {
      "id": "chem-02-010",
      "type": "formula",
      "subtopic": "Photoelectric Effect",
      "q": "State **Einstein's Photoelectric Equation** and the exact roles of **frequency ($\\nu$)** vs **intensity ($I$)**.",
      "a": "$$h\\nu = W_0 + \\text{KE}_{\\max} = h\\nu_0 + \\frac{1}{2}m_e v_{\\max}^2 = h\\nu_0 + eV_0$$\n- **Threshold condition:** Emission occurs ONLY if $\\nu \\ge \\nu_0$ (i.e., $\\lambda \\le \\lambda_0$), regardless of intensity.\n- **Frequency ($\\nu$):** Controls $\\text{KE}_{\\max}$ and stopping potential $V_0$ (linearly; slope of $\\text{KE}_{\\max}$ vs $\\nu$ is $h$; slope of $V_0$ vs $\\nu$ is $h/e$).\n- **Intensity ($I$):** Controls the **number of emitted photoelectrons** (photocurrent), NOT $\\text{KE}_{\\max}$.",
      "trap": "If $\\nu < \\nu_0$, increasing intensity to a million watts still produces **ZERO** photoelectrons!"
    },
    {
      "id": "chem-02-011",
      "type": "problem",
      "subtopic": "Photoelectric Effect",
      "q": "**[JEE Main 7 Apr 2025 S1]** The threshold frequency of $\\ce{Cs}$ is $\\nu_0 = 5.16 \\times 10^{14}\\text{ Hz}$. Which statements are **correct**?\n(A) Yellow light ($\\sim 580\\text{ nm}$) produces current.\n(B) Dimming yellow light reduces current.\n(C) Red light ($\\sim 650\\text{ nm}$) gives higher current than yellow.\n(D) Blue light produces current.\n(E) White light produces current.",
      "a": "**(A), (B), (D), and (E) only.**\n- Threshold wavelength: $\\lambda_0 = \\frac{c}{\\nu_0} = \\frac{3\\times 10^8}{5.16\\times 10^{14}} = \\mathbf{581\\text{ nm}}$.\n- Yellow ($\\le 581\\text{ nm}$), Blue ($\\sim 450\\text{ nm}$), and White light contain $\\lambda \\le \\lambda_0 \\implies$ current flows; dimming reduces intensity $\\implies$ lower current (B).\n- Red ($\\sim 650\\text{ nm} > 581\\text{ nm}$) is below threshold $\\implies$ **zero** current (C is false).",
      "trap": "Always convert $\\nu_0 \\to \\lambda_0$ in nm to compare against the visible spectrum ($400\\text{ nm}$ violet to $750\\text{ nm}$ red)!"
    },
    {
      "id": "chem-02-012",
      "type": "problem",
      "subtopic": "Photoelectric Effect",
      "q": "**[JEE Main 23 Jan 2026 S2]** Work functions of metals $M_A$ and $M_B$ are in the ratio **$1 : 2$**. Irradiated with **$6\\text{ eV}$** photons, $\\text{KE}_A : \\text{KE}_B = 2.642 : 1$. Find $W_A$ and $W_B$ (in eV).",
      "a": "**$W_A = 2.3\\text{ eV}$, $W_B = 4.6\\text{ eV}$.**\n- Let $W_A = W$, $W_B = 2W$.\n- $\\frac{6 - W}{6 - 2W} = 2.642 \\implies 6 - W = 15.852 - 5.284W \\implies 4.284W = 9.852 \\implies W = \\mathbf{2.30\\text{ eV}}$, $2W = \\mathbf{4.60\\text{ eV}}$.",
      "trap": "Check sanity: both $W_A$ and $W_B$ must be $< 6\\text{ eV}$ so electrons are actually ejected!"
    },
    {
      "id": "chem-02-013",
      "type": "problem",
      "subtopic": "Photoelectric Effect",
      "q": "**[JEE Main 2 Apr 2026 S2]** Sodium ($W_0 = 2.3\\text{ eV}$) is irradiated with light of wavelength $x \\times 10^2\\text{ nm}$, ejecting electrons with $\\text{KE} = 2.8 \\times 10^{-20}\\text{ J}$. Find $x$ (nearest integer). ($h=6.6\\times 10^{-34}$, $c=3\\times 10^8$, $1\\text{ eV}=1.6\\times 10^{-19}\\text{ J}$.)",
      "a": "**$x = 5$** ($\\lambda = 500\\text{ nm}$).\n- $W_0 = 2.3 \\times 1.6 \\times 10^{-19} = 3.68 \\times 10^{-19}\\text{ J}$.\n- $E_{\\text{photon}} = W_0 + \\text{KE} = 3.68\\times 10^{-19} + 0.28\\times 10^{-19} = 3.96 \\times 10^{-19}\\text{ J}$.\n- $\\lambda = \\frac{6.6\\times 10^{-34} \\times 3.0\\times 10^8}{3.96\\times 10^{-19}} = 5.0 \\times 10^{-7}\\text{ m} = \\mathbf{500\\text{ nm}} \\implies x = 5$.",
      "trap": "Watch the exponents! $2.8\\times 10^{-20}\\text{ J} = 0.28\\times 10^{-19}\\text{ J}$, NOT $2.8\\times 10^{-19}\\text{ J}$!"
    },
    {
      "id": "chem-02-014",
      "type": "formula",
      "subtopic": "Bohr Model Formulas",
      "q": "Write all **6 essential Bohr model formulas** for hydrogen-like one-electron species ($\\ce{H, He^+, Li^{2+}, Be^{3+}}$).",
      "a": "1. **Angular momentum:** $L = mvr = \\dfrac{nh}{2\\pi}$\n2. **Radius:** $r_n = a_0 \\dfrac{n^2}{Z} = 0.529\\,\\dfrac{n^2}{Z}\\text{ \\AA} = 52.9\\,\\dfrac{n^2}{Z}\\text{ pm}$\n3. **Velocity:** $v_n = 2.18 \\times 10^6\\,\\dfrac{Z}{n}\\text{ m s}^{-1}$\n4. **Energy:** $E_n = -13.6\\,\\dfrac{Z^2}{n^2}\\text{ eV} = -2.18 \\times 10^{-18}\\,\\dfrac{Z^2}{n^2}\\text{ J} = -1312\\,\\dfrac{Z^2}{n^2}\\text{ kJ mol}^{-1}$\n5. **Virial Relations:** $\\text{KE} = -E_n > 0$; $\\text{PE} = 2E_n < 0$; $\\text{PE} = -2\\,\\text{KE}$\n6. **Time period & frequency:** $T_n \\propto \\dfrac{n^3}{Z^2}$; $f_n \\propto \\dfrac{Z^2}{n^3}$.",
      "trap": "Bohr's model applies **ONLY to 1-electron species** ($\\ce{H, He^+, Li^{2+}, Be^{3+}}$) — NEVER to $\\ce{He}$ or $\\ce{Li}$!"
    },
    {
      "id": "chem-02-015",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 22 Jan 2025 S1]** What is the radius of the **first excited state** of $\\ce{He^+}$ in terms of Bohr radius $a_0$?",
      "a": "**$r = 2a_0$.**\n- First excited state means **$n = 2$** (NOT $n = 1$!). For $\\ce{He^+}$, $Z = 2$.\n- $r = a_0 \\frac{n^2}{Z} = a_0 \\frac{2^2}{2} = \\mathbf{2a_0}$.",
      "trap": "Trap! Ground state = $n=1$; **1st excited state = $n=2$**; **$k^{\\text{th}}$ excited state = $n = k+1$**!"
    },
    {
      "id": "chem-02-016",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 6 Apr 2026 S2]** The Bohr radius of a hydrogen-like species in stationary state $n$ is **$70.53\\text{ pm}$** (given $a_0 = 52.9\\text{ pm}$). Identify the species and $n$.",
      "a": "**$\\ce{Li^{2+}}$ ($Z=3$) and $n = 2$.**\n- $\\frac{n^2}{Z} = \\frac{70.53}{52.9} = 1.333 = \\frac{4}{3} = \\frac{2^2}{3}$.\n- Hence $n = 2$ and $Z = 3$ ($\\ce{Li^{2+}}$).",
      "trap": "Recognise $1.333 = 4/3$, $2.25 = 9/4$, $0.75 = 3/4$ immediately!"
    },
    {
      "id": "chem-02-017",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 4 Apr 2026 S2]** Which two species have **identical Bohr radii**?\n(A) $\\ce{H}$ ($n=1$)  (B) $\\ce{He^+}$ ($n=1$)  (C) $\\ce{He^+}$ ($n=2$)  (D) $\\ce{Li^{2+}}$ ($n=1$)  (E) $\\ce{Be^{3+}}$ ($n=2$).",
      "a": "**(A) $\\ce{H}$ ($n=1$) and (E) $\\ce{Be^{3+}}$ ($n=2$).**\n- Compare $n^2/Z$: (A) $1^2/1 = 1$; (B) $1/2$; (C) $4/2 = 2$; (D) $1/3$; (E) $2^2/4 = 1$.\n- Both (A) and (E) have $r = a_0$.",
      "trap": "Whenever $n^2/Z$ matches, Bohr radii match; whenever $Z/n$ matches, BOTH **velocity** AND **energy** match!"
    },
    {
      "id": "chem-02-018",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 2 Apr 2025 S1]** Which Bohr-radius statement for the H atom is **INCORRECT**?\n(A) $r_6 = 3\\,r_4$  (B) $r_3 = 9\\,r_1$  (C) $r_4 = 4\\,r_2$  (D) $r_8 = 4\\,r_4$.",
      "a": "**(A) is INCORRECT.**\n- Since $r_n \\propto n^2$: $r_6/r_4 = 36/16 = \\mathbf{2.25}$ (NOT $3$).",
      "trap": "Check $n^2$ ratios carefully — $r_8/r_4 = 64/16 = 4$ ✓, $r_4/r_2 = 16/4 = 4$ ✓."
    },
    {
      "id": "chem-02-019",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 5 Apr 2024 S1]** Given $R_H = 2.18 \\times 10^{-18}\\text{ J}$ and $m_e = 9.1 \\times 10^{-31}\\text{ kg}$, find the velocity of the electron in Bohr's first orbit of H atom in units of $10^5\\text{ m s}^{-1}$ (nearest integer).",
      "a": "**$22$** ($2.18 \\times 10^6\\text{ m s}^{-1} = 21.8 \\times 10^5\\text{ m s}^{-1}$).\n- By virial theorem, $\\text{KE}_1 = |E_1| = R_H = \\frac{1}{2}m_e v_1^2$.\n- $v_1 = \\sqrt{\\frac{2 R_H}{m_e}} = \\sqrt{\\frac{2 \\times 2.18 \\times 10^{-18}}{9.1 \\times 10^{-31}}} = 2.19 \\times 10^6\\text{ m s}^{-1} \\approx \\mathbf{22 \\times 10^5\\text{ m s}^{-1}}$.",
      "trap": "Memorise $v_1(\\ce{H}) = c / 137 \\approx 2.18 \\times 10^6\\text{ m s}^{-1}$ — instant check!"
    },
    {
      "id": "chem-02-020",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 8 Apr 2025 S2]** Find the magnitude of energy (in eV, nearest integer) of an electron in the **first excited state of $\\ce{Be^{3+}}$**.",
      "a": "**$54\\text{ eV}$** (exact: $54.4\\text{ eV}$).\n- $\\ce{Be^{3+}}$ has $Z = 4$; first excited state has $n = 2$.\n- $E = -13.6 \\frac{Z^2}{n^2} = -13.6 \\times \\frac{16}{4} = -54.4\\text{ eV} \\implies |E| \\approx \\mathbf{54\\text{ eV}}$.",
      "trap": "Notice $\\text{IE}$ from $n=2$ of $\\ce{Be^{3+}}$ equals $|E_2| = 54.4\\text{ eV}$."
    },
    {
      "id": "chem-02-021",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 23 Jan 2026 S1]** Which stationary-state energy is **TRUE**?\n(A) $-1.09\\times 10^{-18}\\text{ J}$ for H ($n=2$)\n(B) $+2.18\\times 10^{-18}\\text{ J}$ for $\\ce{He^+}$ ($n=2$)\n(C) $+8.72\\times 10^{-18}\\text{ J}$ for $\\ce{He^+}$ ($n=1$)\n(D) $-2.18\\times 10^{-18}\\text{ J}$ for $\\ce{Li^{2+}}$ ($n=3$).",
      "a": "**(D): $-2.18 \\times 10^{-18}\\text{ J}$ for $\\ce{Li^{2+}}$ ($n=3$).**\n- $E_n = -2.18\\times 10^{-18}\\frac{Z^2}{n^2}\\text{ J}$. For $\\ce{Li^{2+}}$ ($Z=3, n=3$), $Z^2/n^2 = 1 \\implies E = -2.18\\times 10^{-18}\\text{ J}$.\n- (B) & (C) have wrong **positive** sign; (A) should be $-2.18/4 = -0.545\\times 10^{-18}\\text{ J}$.",
      "trap": "Bound-state energies are **ALWAYS NEGATIVE**! Eliminate positive options instantly."
    },
    {
      "id": "chem-02-022",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 2 Apr 2026 S1]** Calculate the energy (in $\\text{J atom}^{-1}$) required for $\\ce{Li^{2+}(g)} \\to \\ce{Li^{3+}(g)} + e^-$ (ground state; $\\text{IE}(\\ce{H}) = 2.18 \\times 10^{-18}\\text{ J atom}^{-1}$).",
      "a": "**$1.962 \\times 10^{-17}\\text{ J atom}^{-1}$.**\n- $\\text{IE}(\\ce{Li^{2+}}) = 2.18 \\times 10^{-18} \\times Z^2 = 2.18 \\times 10^{-18} \\times 9 = 19.62 \\times 10^{-18} = \\mathbf{1.962 \\times 10^{-17}\\text{ J atom}^{-1}}$.",
      "trap": "Watch the scientific-notation shift: $19.62 \\times 10^{-18} = 1.962 \\times 10^{-17}$ (not $10^{-18}$)!"
    },
    {
      "id": "chem-02-023",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 22 Jan 2026 S1]** Calculate the energy (in $\\text{J mol}^{-1}$) required to excite electrons in the **1st Bohr orbit** of H to the **2nd Bohr orbit**. ($R_H = 2.18 \\times 10^{-11}\\text{ ergs}$.)",
      "a": "**$9.84 \\times 10^5\\text{ J mol}^{-1}$** ($984\\text{ kJ mol}^{-1}$).\n- $1\\text{ erg} = 10^{-7}\\text{ J} \\implies R_H = 2.18 \\times 10^{-18}\\text{ J}$.\n- $\\Delta E_{\\text{atom}} = 2.18\\times 10^{-18}\\left(1 - \\frac{1}{4}\\right) = 1.635\\times 10^{-18}\\text{ J}$.\n- Per mole: $1.635\\times 10^{-18} \\times 6.022\\times 10^{23} = \\mathbf{9.846 \\times 10^5\\text{ J mol}^{-1}}$.",
      "trap": "Check units carefully: per atom ($\\sim 10^{-18}\\text{ J}$) vs per mole ($\\sim 10^5\\text{ J mol}^{-1}$)!"
    },
    {
      "id": "chem-02-024",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 29 Jan 2025 S2]** For hydrogen-like species at constant $n$, what is the shape of the **$E$ vs $Z$** graph?",
      "a": "**A downward-opening parabola entirely below the $Z$-axis** (in the 4th quadrant).\n- $E_n = -\\left(\\frac{13.6}{n^2}\\right) Z^2$: negative everywhere, curving steeply downward as $-kZ^2$.",
      "trap": "$E$ vs $Z^2$ is a straight line with negative slope; **$E$ vs $Z$** is a downward parabola!"
    },
    {
      "id": "chem-02-025",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Main 3 Apr 2025 S1]** Which Bohr postulate is **NOT in agreement** with the quantum mechanical model of the atom?",
      "a": "**The electron moves in well-defined circular paths (orbits) around the nucleus.**\n- Quantum mechanics keeps quantised stationary energies, non-radiating stationary states, and $\\Delta E = h\\nu$ transitions, but **replaces circular trajectories** with 3D probability clouds (orbitals) due to Heisenberg's uncertainty principle.",
      "trap": "Memorise the exact NCERT wording: Heisenberg's uncertainty principle rules out definite paths/trajectories!"
    },
    {
      "id": "chem-02-026",
      "type": "concept",
      "subtopic": "Hydrogen Spectral Series",
      "q": "Summarise all **5 Hydrogen Spectral Series** ($n_1$, region, Rydberg formula, first line vs limiting line).",
      "a": "$$\\bar{\\nu} = \\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad R_H = 109677\\text{ cm}^{-1} \\approx 1.097 \\times 10^7\\text{ m}^{-1}$$\n- **Lyman ($n_1 = 1$):** Ultraviolet (UV)\n- **Balmer ($n_1 = 2$):** **Visible** ($H_\\alpha: 3\\to 2$ red $656\\text{ nm}$; $H_\\beta: 4\\to 2$; $H_\\gamma: 5\\to 2$; $H_\\delta: 6\\to 2$)\n- **Paschen ($n_1 = 3$):** Infrared (IR)\n- **Brackett ($n_1 = 4$):** Infrared (IR)\n- **Pfund ($n_1 = 5$):** Far Infrared (IR)\n- **First line ($\\alpha$-line, longest $\\lambda$, lowest $E$):** $n_2 = n_1 + 1$.\n- **Series limit (shortest $\\lambda$, highest $E$):** $n_2 = \\infty \\implies \\bar{\\nu}_{\\max} = R_H Z^2 / n_1^2$.",
      "trap": "Only the **Balmer** series lies in the visible region! Shortest $\\lambda$ = highest energy ($n_2=\\infty$); longest $\\lambda$ = lowest energy ($n_2 = n_1+1$).",
      "diagramSvg": "<svg viewBox=\"0 0 440 165\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hydrogen Spectral Series and Energy Levels\">\n  <rect x=\"4\" y=\"4\" width=\"432\" height=\"157\" rx=\"10\" fill=\"rgba(56,189,248,0.08)\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"220\" y=\"21\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#38bdf8\">Hydrogen Atom Energy Levels &amp; Spectral Series</text>\n  <line x1=\"58\" y1=\"36\" x2=\"380\" y2=\"36\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3,2\" opacity=\"0.5\"/>\n  <line x1=\"58\" y1=\"50\" x2=\"380\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"1.1\" opacity=\"0.6\"/>\n  <line x1=\"58\" y1=\"67\" x2=\"380\" y2=\"67\" stroke=\"currentColor\" stroke-width=\"1.1\" opacity=\"0.65\"/>\n  <line x1=\"58\" y1=\"90\" x2=\"380\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"0.75\"/>\n  <line x1=\"58\" y1=\"132\" x2=\"380\" y2=\"132\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"0.9\"/>\n  <text x=\"52\" y=\"39\" text-anchor=\"end\" font-size=\"8.5\" fill=\"currentColor\">n=∞ (0)</text>\n  <text x=\"52\" y=\"53\" text-anchor=\"end\" font-size=\"8.5\" fill=\"currentColor\">n=4</text>\n  <text x=\"52\" y=\"70\" text-anchor=\"end\" font-size=\"8.5\" fill=\"currentColor\">n=3</text>\n  <text x=\"52\" y=\"93\" text-anchor=\"end\" font-size=\"8.5\" fill=\"currentColor\">n=2</text>\n  <text x=\"52\" y=\"135\" text-anchor=\"end\" font-size=\"8.5\" font-weight=\"700\" fill=\"currentColor\">n=1</text>\n  <text x=\"386\" y=\"53\" font-size=\"8.5\" fill=\"currentColor\">−0.85 eV</text>\n  <text x=\"386\" y=\"70\" font-size=\"8.5\" fill=\"currentColor\">−1.51 eV</text>\n  <text x=\"386\" y=\"93\" font-size=\"8.5\" fill=\"currentColor\">−3.40 eV</text>\n  <text x=\"386\" y=\"135\" font-size=\"8.5\" font-weight=\"700\" fill=\"currentColor\">−13.6 eV</text>\n  <line x1=\"100\" y1=\"90\" x2=\"100\" y2=\"130\" stroke=\"#a855f7\" stroke-width=\"2\"/>\n  <line x1=\"115\" y1=\"67\" x2=\"115\" y2=\"130\" stroke=\"#a855f7\" stroke-width=\"1.6\"/>\n  <text x=\"108\" y=\"147\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#c084fc\">Lyman (UV)</text>\n  <line x1=\"205\" y1=\"67\" x2=\"205\" y2=\"88\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <line x1=\"220\" y1=\"50\" x2=\"220\" y2=\"88\" stroke=\"#10b981\" stroke-width=\"1.6\"/>\n  <text x=\"212\" y=\"106\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#10b981\">Balmer (Vis)</text>\n  <line x1=\"310\" y1=\"50\" x2=\"310\" y2=\"65\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n  <line x1=\"325\" y1=\"36\" x2=\"325\" y2=\"65\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <text x=\"318\" y=\"81\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#ef4444\">Paschen (IR)</text>\n  <text x=\"220\" y=\"158\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"currentColor\">Brackett (n₁=4, IR) · Pfund (n₁=5, IR) · Max lines = (n₂−n₁)(n₂−n₁+1)/2</text>\n</svg>"
    },
    {
      "id": "chem-02-027",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 30 Jan 2024 S2]** How many spectral lines are emitted when electrons in a sample of $\\ce{He^+}$ jump from the **5th excited state** to the **1st excited state**?",
      "a": "**$10$ spectral lines.**\n- 5th excited state $\\Rightarrow n_2 = 6$; 1st excited state $\\Rightarrow n_1 = 2$.\n- Maximum number of distinct spectral lines (for a large sample):\n$$N = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2} = \\frac{4 \\times 5}{2} = \\mathbf{10}$$",
      "trap": "Trap! For a **SINGLE** atom (not a sample), the maximum number of photons emitted from $n_2$ to $n_1$ is simply **$n_2 - n_1 = 4$**!"
    },
    {
      "id": "chem-02-028",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 21 Jan 2026 S1]** Verify: Is the frequency of the **2nd Balmer line of $\\ce{He^+}$** equal to that of the **1st Lyman line of $\\ce{H}$**?",
      "a": "**YES — they are identical!**\n- 2nd Balmer line of $\\ce{He^+}$ ($Z=2, 4 \\to 2$): $\\bar{\\nu} = R_H (2^2)\\left(\\frac{1}{2^2} - \\frac{1}{4^2}\\right) = 4R_H\\left(\\frac{3}{16}\\right) = \\mathbf{\\frac{3}{4}R_H}$.\n- 1st Lyman line of $\\ce{H}$ ($Z=1, 2 \\to 1$): $\\bar{\\nu} = R_H (1^2)\\left(1 - \\frac{1}{4}\\right) = \\mathbf{\\frac{3}{4}R_H}$.",
      "trap": "Scaling trick: multiplying BOTH $n_1, n_2$ AND $Z$ by the same factor $k$ leaves $\\Delta E, \\nu, \\lambda$ completely unchanged!"
    },
    {
      "id": "chem-02-029",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 22 Jan 2026 S2]** If the energy of the **first Balmer line** of H is $x\\text{ J}$, find the energy of the **second Balmer line**.",
      "a": "**$1.35x\\text{ J}$.**\n- 1st Balmer ($3\\to 2$): $x \\propto \\frac{1}{4} - \\frac{1}{9} = \\frac{5}{36}$.\n- 2nd Balmer ($4\\to 2$): $E_2 \\propto \\frac{1}{4} - \\frac{1}{16} = \\frac{3}{16}$.\n- Ratio: $\\frac{E_2}{x} = \\frac{3/16}{5/36} = \\frac{3 \\times 36}{16 \\times 5} = \\frac{27}{20} = \\mathbf{1.35}$.",
      "trap": "Memorise the Balmer fractions: $B_1 = 5R/36$, $B_2 = 3R/16$, $B_3 = 21R/100$, $B_\\infty = R/4$!"
    },
    {
      "id": "chem-02-030",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 24 Jan 2026 S1]** The energy of the 1st Lyman line ($L_1$) of H is $x$ times the energy of the 1st Balmer line ($B_1$). Express $x$ in units of $10^{-1}$ (nearest integer).",
      "a": "**$54 \\times 10^{-1}$** (i.e., $5.4$).\n- $L_1 (2\\to 1) = \\frac{3}{4}R$; $B_1 (3\\to 2) = \\frac{5}{36}R$.\n- Ratio $= \\frac{3/4}{5/36} = \\frac{27}{5} = 5.4 = \\mathbf{54 \\times 10^{-1}}$.",
      "trap": "Always read the multiplier $\\times 10^{-1}$ in JEE integer-type questions!"
    },
    {
      "id": "chem-02-031",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 6 Apr 2026 S1]** If the **shortest wavelength** in the Lyman series of H is $x$, find the **longest wavelength** in the Balmer series of $\\ce{He^+}$.",
      "a": "**$\\dfrac{9x}{5}$.**\n- Shortest Lyman of H ($\\infty \\to 1$): $\\frac{1}{x} = R \\implies x = \\frac{1}{R}$.\n- Longest Balmer of $\\ce{He^+}$ ($Z=2, 3 \\to 2$): $\\frac{1}{\\lambda} = 4R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = 4R\\left(\\frac{5}{36}\\right) = \\frac{5R}{9}$.\n- Hence $\\lambda = \\frac{9}{5R} = \\mathbf{\\frac{9x}{5}}$.",
      "trap": "Don't forget the $Z^2 = 4$ factor for $\\ce{He^+}$!"
    },
    {
      "id": "chem-02-032",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 24 Jan 2026 S2]** Find the wavelength (in cm) of the spectral line of $\\ce{Li^{2+}}$ for a transition between two levels whose **sum is $4$** and **difference is $2$**.",
      "a": "**$1.14 \\times 10^{-6}\\text{ cm}$.**\n- $n_2 + n_1 = 4$ and $n_2 - n_1 = 2 \\implies n_2 = 3, n_1 = 1$.\n- For $\\ce{Li^{2+}}$ ($Z=3$): $\\frac{1}{\\lambda} = 9R_H\\left(1 - \\frac{1}{9}\\right) = 8R_H$.\n- $\\lambda = \\frac{1}{8 \\times 109677}\\text{ cm} = \\mathbf{1.14 \\times 10^{-6}\\text{ cm}}$.",
      "trap": "Nice cancellation: $9\\left(1 - \\frac{1}{9}\\right) = 8$!"
    },
    {
      "id": "chem-02-033",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 4 Apr 2026 S1]** Find the ratio of the wave number of the **1st Balmer line** to the **1st Brackett line** of H atom.",
      "a": "**$5 : 0.81$** (exact $= 500 : 81$).\n- 1st Balmer ($3\\to 2$): $\\frac{5}{36}R$.\n- 1st Brackett ($5\\to 4$): $R\\left(\\frac{1}{16} - \\frac{1}{25}\\right) = \\frac{9}{400}R$.\n- Ratio $= \\frac{5/36}{9/400} = \\frac{500}{81} = \\mathbf{5 : 0.81}$.",
      "trap": "Brackett series ends at $n_1 = 4$, so its first line is $5 \\to 4$."
    },
    {
      "id": "chem-02-034",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 21 Jan 2026 S2]** Arrange these H-atom spectral lines in **ascending order of energy**:\n(A) 1st Paschen ($4\\to 3$)  (B) 2nd Balmer ($4\\to 2$)  (C) 3rd Paschen ($6\\to 3$)  (D) 4th Brackett ($8\\to 4$).",
      "a": "**$D < A < C < B$.**\n- $D (8\\to 4): \\frac{1}{16} - \\frac{1}{64} = \\frac{3}{64} = 0.0469\\,R$\n- $A (4\\to 3): \\frac{1}{9} - \\frac{1}{16} = \\frac{7}{144} = 0.0486\\,R$\n- $C (6\\to 3): \\frac{1}{9} - \\frac{1}{36} = \\frac{1}{12} = 0.0833\\,R$\n- $B (4\\to 2): \\frac{1}{4} - \\frac{1}{16} = \\frac{3}{16} = 0.1875\\,R$.",
      "trap": "Notice how close $D$ ($0.0469$) and $A$ ($0.0486$) are — always compute exact fractions!"
    },
    {
      "id": "chem-02-035",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 23 Jan 2025 S1]** Heat therapy uses radiation of $\\lambda \\approx 900\\text{ nm}$. Which H-atom spectral line is closest: Balmer ($\\infty\\to 2$), Paschen ($5\\to 3$), Lyman ($\\infty\\to 1$), or Paschen ($\\infty\\to 3$)?",
      "a": "**Paschen series, $\\infty \\to 3$** ($\\lambda \\approx 820\\text{ nm}$).\n- Lyman limit ($\\infty\\to 1$): $91\\text{ nm}$.\n- Balmer limit ($\\infty\\to 2$): $365\\text{ nm}$.\n- Paschen limit ($\\infty\\to 3$): $\\lambda = \\frac{9}{R_H} = \\mathbf{820\\text{ nm}}$ (closest to $900\\text{ nm}$).\n- Paschen $5\\to 3$: $\\lambda = \\frac{225}{16 R_H} \\approx 1282\\text{ nm}$.",
      "trap": "Memorise series limits of H: Lyman $= 91.2\\text{ nm}$, Balmer $= 364.6\\text{ nm}$, Paschen $= 820.4\\text{ nm}$!"
    },
    {
      "id": "chem-02-036",
      "type": "problem",
      "subtopic": "Hydrogen Spectral Series",
      "q": "**[JEE Main 28 Jan 2026 S1]** Which set of wave numbers belongs **exclusively to the Balmer series** of H?\n(A) $\\frac{5R}{36}, \\frac{3R}{16}, \\frac{21R}{100}$  (B) $\\frac{5R}{36}, \\frac{8R}{9}, \\frac{15R}{16}$  (C) $\\frac{7R}{144}, \\frac{3R}{16}, \\frac{16R}{255}$.",
      "a": "**(A): $\\frac{5R}{36}, \\frac{3R}{16}, \\frac{21R}{100}$.**\n- Plug $n_2 = 3, 4, 5$ into $R\\left(\\frac{1}{4} - \\frac{1}{n_2^2}\\right)$: $\\frac{5R}{36}$, $\\frac{3R}{16}$, $\\frac{21R}{100}$.\n- Note: $\\frac{8R}{9}, \\frac{15R}{16}$ are Lyman ($n_1=1$); $\\frac{7R}{144}$ is Paschen ($n_1=3$).",
      "trap": "All Balmer wave numbers satisfy $\\frac{5R}{36} \\le \\bar{\\nu} < \\frac{R}{4}$ ($0.139R$ to $0.25R$)!"
    },
    {
      "id": "chem-02-037",
      "type": "formula",
      "subtopic": "de Broglie Matter Waves",
      "q": "Write all **4 forms of de Broglie's wavelength** and its connection to **Bohr's angular momentum quantisation**.",
      "a": "$$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2m\\,\\text{KE}}} = \\frac{h}{\\sqrt{2mqV}}$$\n- **Electron accelerated through $V$ volts:** $\\lambda \\approx \\dfrac{12.27}{\\sqrt{V}}\\,\\text{\\AA} = \\dfrac{1.227}{\\sqrt{V}}\\text{ nm}$.\n- **Bohr standing-wave condition:** Circumference $= n\\lambda \\implies 2\\pi r_n = n\\lambda \\implies mvr = \\dfrac{nh}{2\\pi}$.\n- **In $n^{\\text{th}}$ Bohr orbit:** $\\lambda_n = \\dfrac{2\\pi r_n}{n} = \\dfrac{2\\pi a_0 n}{Z}$.",
      "trap": "The number of complete de Broglie waves in the $n^{\\text{th}}$ Bohr orbit equals **$n$**!"
    },
    {
      "id": "chem-02-038",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[JEE Main 9 Apr 2024 S1]** Find the de Broglie wavelength of an electron in the **4th Bohr orbit** of hydrogen in terms of $\\pi a_0$.",
      "a": "**$8\\pi a_0$.**\n- $2\\pi r_4 = 4\\lambda$ with $r_4 = 16a_0 \\implies \\lambda = \\frac{2\\pi (16a_0)}{4} = \\mathbf{8\\pi a_0}$.",
      "trap": "Direct shortcut for H ($Z=1$): $\\lambda_n = 2\\pi a_0 n$! So $n=1 \\to 2\\pi a_0$, $n=2 \\to 4\\pi a_0$, $n=4 \\to 8\\pi a_0$."
    },
    {
      "id": "chem-02-039",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[JEE Main 29 Jan 2025 S1]** If $a_0$ is the Bohr radius, express the de Broglie wavelength of an electron in the **2nd orbit** of H if $n$ standing waves fit in the circumference ($2\\pi r_2 = n\\lambda$).",
      "a": "**$\\lambda = \\dfrac{8\\pi a_0}{n}$.**\n- Radius of 2nd orbit: $r_2 = 2^2 a_0 = 4a_0$.\n- From $2\\pi r_2 = n\\lambda \\implies \\lambda = \\frac{2\\pi(4a_0)}{n} = \\mathbf{\\frac{8\\pi a_0}{n}}$.",
      "trap": "Read carefully when a JEE question leaves $n$ as a general integer parameter instead of substituting $n=2$!"
    },
    {
      "id": "chem-02-040",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[JEE Main 6 Apr 2024 S1]** Calculate the **frequency** of the de Broglie wave of an electron in Bohr's **1st orbit** of H atom in units of $10^{13}\\text{ Hz}$ (nearest integer). ($R_H = 2.18\\times 10^{-18}\\text{ J}$, $h = 6.6\\times 10^{-34}\\text{ J s}$, $m_e = 9.1\\times 10^{-31}\\text{ kg}$.)",
      "a": "**$661 \\times 10^{13}\\text{ Hz}$** ($6.61 \\times 10^{15}\\text{ Hz}$).\n- $v_1 = \\sqrt{\\frac{2R_H}{m_e}} = 2.189\\times 10^6\\text{ m s}^{-1}$.\n- $\\lambda = \\frac{h}{m_e v_1} = 3.314\\times 10^{-10}\\text{ m}$.\n- $\\nu = \\frac{v_1}{\\lambda} = \\frac{m_e v_1^2}{h} = \\frac{2R_H}{h} = \\frac{4.36\\times 10^{-18}}{6.6\\times 10^{-34}} = 6.606\\times 10^{15}\\text{ Hz} = \\mathbf{661 \\times 10^{13}\\text{ Hz}}$.",
      "trap": "GENIUS shortcut: $\\nu_{\\text{de Broglie}} = \\frac{v}{\\lambda} = \\frac{mv^2}{h} = \\frac{2\\,\\text{KE}}{h} = \\frac{2R_H}{h}$ — skips finding $v$ and $\\lambda$ completely!"
    },
    {
      "id": "chem-02-041",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[JEE Main 28 Jan 2026 S2]** Two positively charged particles of equal charge ($m_1 = 1\\text{ amu}$, $m_2 = 4\\text{ amu}$) are accelerated across the **same potential difference** ($200\\text{ keV}$). Find $\\lambda_1 / \\lambda_2$.",
      "a": "**$2$.**\n- $\\lambda = \\frac{h}{\\sqrt{2mqV}}$. For equal $q$ and $V$:\n$$\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{m_2}{m_1}} = \\sqrt{\\frac{4}{1}} = \\mathbf{2}$$",
      "trap": "If charges differ too (e.g., proton vs $\\alpha$-particle: $m_\\alpha = 4m_p, q_\\alpha = 2q_p$), then $\\lambda_p / \\lambda_\\alpha = \\sqrt{4 \\times 2} = \\mathbf{2\\sqrt{2}}$!"
    },
    {
      "id": "chem-02-042",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[NCERT Exemplar Ch. 2 Q16]** Traveling at the **same speed**, which particle has the **shortest** de Broglie wavelength: electron, proton, neutron, or $\\alpha$-particle ($\\ce{He^{2+}}$)?",
      "a": "**$\\alpha$-particle ($\\ce{He^{2+}}$).**\n- At constant velocity $v$, $\\lambda = \\frac{h}{mv} \\propto \\frac{1}{m}$.\n- Heaviest particle ($m_\\alpha \\approx 4\\text{ amu}$) has the **shortest** wavelength; lightest ($e^-$) has the longest.",
      "trap": "At same speed: heavier $\\implies$ shorter $\\lambda$. At same momentum: ALL have the **same** $\\lambda$!"
    },
    {
      "id": "chem-02-043",
      "type": "formula",
      "subtopic": "Heisenberg Uncertainty Principle",
      "q": "State **Heisenberg's Uncertainty Principle** in terms of $(\\Delta x, \\Delta p)$, $(\\Delta x, \\Delta v)$, and $(\\Delta E, \\Delta t)$.",
      "a": "$$\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi} \\implies \\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$$\n$$\\Delta E \\cdot \\Delta t \\ge \\frac{h}{4\\pi}$$\n- Rules out the existence of definite paths/trajectories for microscopic particles like electrons.",
      "trap": "Denominator is **$4\\pi$** (NOT $2\\pi$!). For macroscopic objects ($m$ large), $\\Delta x \\cdot \\Delta v \\approx 10^{-34}/m$ is negligible."
    },
    {
      "id": "chem-02-044",
      "type": "problem",
      "subtopic": "Heisenberg Uncertainty Principle",
      "q": "**[JEE Main 29 Jan 2025 S2]** If the uncertainty in position and uncertainty in momentum of an electron are **equal** ($\\Delta x = \\Delta p$), find the minimum uncertainty in its **velocity ($\\Delta v$)**.",
      "a": "**$\\Delta v \\ge \\dfrac{1}{2m}\\sqrt{\\dfrac{h}{\\pi}}$.**\n- Set $\\Delta x = \\Delta p$ in $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi} \\implies (\\Delta p)^2 \\ge \\frac{h}{4\\pi} \\implies \\Delta p \\ge \\frac{1}{2}\\sqrt{\\frac{h}{\\pi}}$.\n- Since $\\Delta p = m\\Delta v$: $\\Delta v \\ge \\mathbf{\\frac{1}{2m}\\sqrt{\\frac{h}{\\pi}}}$.",
      "trap": "Classic JEE algebra! If instead $\\Delta x = \\Delta v$, then $\\Delta v \\ge \\sqrt{\\frac{h}{4\\pi m}}$. Read which two quantities are set equal!"
    },
    {
      "id": "chem-02-045",
      "type": "concept",
      "subtopic": "Schrödinger Model & Probability Density",
      "q": "Distinguish between **wave function ($\\psi$)**, **probability density ($|\\psi|^2$)**, and **radial probability distribution ($4\\pi r^2 \\psi^2$)** for the **$1s$ orbital**.",
      "a": "- **$\\psi(r, \\theta, \\phi)$:** Amplitude of electron wave; has **no direct physical meaning** and can be positive or negative.\n- **$|\\psi|^2$ (probability density):** Probability per unit volume; for **$1s$**, $|\\psi_{1s}|^2$ is **MAXIMUM at the nucleus ($r = 0$)** and decays exponentially.\n- **$4\\pi r^2 \\psi^2$ (radial probability):** Probability in a thin spherical shell of radius $r$; it is **ZERO at $r = 0$** (because $r^2 = 0$) and peaks at **$r = a_0$** ($52.9\\text{ pm}$) for $1s$!",
      "trap": "HUGE JEE trap: $|\\psi_{1s}|^2$ is **MAX at the nucleus**, while $4\\pi r^2 \\psi_{1s}^2$ is **ZERO at the nucleus** and max at $r = a_0$!",
      "diagramSvg": "<svg viewBox=\"0 0 440 158\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Radial Probability Distribution 4pi r2 psi2 for 1s, 2s, 2p\">\n  <rect x=\"4\" y=\"4\" width=\"432\" height=\"150\" rx=\"10\" fill=\"rgba(16,185,129,0.08)\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <text x=\"220\" y=\"21\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">Radial Probability 4πr²ψ²(r) vs r (Radial Nodes = n − l − 1)</text>\n  <line x1=\"24\" y1=\"118\" x2=\"140\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"1.2\"/>\n  <line x1=\"24\" y1=\"118\" x2=\"24\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.2\"/>\n  <path d=\"M24,118 Q52,40 82,92 T136,117\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/>\n  <text x=\"82\" y=\"133\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#38bdf8\">1s (0 nodes)</text>\n  <text x=\"82\" y=\"146\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"currentColor\">Peak at r = a₀</text>\n\n  <line x1=\"162\" y1=\"118\" x2=\"282\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"1.2\"/>\n  <line x1=\"162\" y1=\"118\" x2=\"162\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.2\"/>\n  <path d=\"M162,118 Q178,86 194,118 Q228,36 260,96 T280,117\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/>\n  <circle cx=\"194\" cy=\"118\" r=\"3.2\" fill=\"#ef4444\"/>\n  <text x=\"222\" y=\"133\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#f59e0b\">2s (1 radial node)</text>\n  <text x=\"222\" y=\"146\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#ef4444\">Node at r = 2a₀</text>\n\n  <line x1=\"304\" y1=\"118\" x2=\"420\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"1.2\"/>\n  <line x1=\"304\" y1=\"118\" x2=\"304\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.2\"/>\n  <path d=\"M304,118 Q350,42 385,96 T418,117\" fill=\"none\" stroke=\"#c084fc\" stroke-width=\"2.2\"/>\n  <text x=\"362\" y=\"133\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#c084fc\">2p (0 radial nodes)</text>\n  <text x=\"362\" y=\"146\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"currentColor\">Peak at r = 4a₀</text>\n</svg>"
    },
    {
      "id": "chem-02-046",
      "type": "problem",
      "subtopic": "Schrödinger Model & Probability Density",
      "q": "**[JEE Main 4 Apr 2025]** Which statement about an electron in the **$1s$ orbital of H** is **INCORRECT**?\n(A) It can be found at $r = 2a_0$.\n(B) Probability density $|\\psi|^2$ is maximum at the nucleus.\n(C) The $1s$ orbital is spherically symmetrical.\n(D) Total energy of the electron is maximum when it is at $r = a_0$.",
      "a": "**(D) is INCORRECT.**\n- In a stationary state ($1s$), the **total energy is strictly constant** ($-13.6\\text{ eV}$) everywhere — it does NOT vary with distance $r$ from the nucleus.\n- (A), (B), (C) are all true.",
      "trap": "Remember: at $r = a_0$, the **radial probability** $4\\pi r^2 \\psi^2$ is maximum — NOT the total energy!"
    },
    {
      "id": "chem-02-047",
      "type": "problem",
      "subtopic": "Schrödinger Model & Probability Density",
      "q": "**[JEE Main 28 Jan 2026 S1]** On a plot of the radial wave function $\\psi_{2s}(r)$ vs $r$ (starting positive at $A$, crossing zero at $B$, dipping to a negative minimum at $C$, approaching zero as $r\\to\\infty$ at $D$), which point represents the **spherical nodal surface** of $2s$?",
      "a": "**Point $B$** (the finite root where $\\psi_{2s}(r) = 0$).\n- For $2s$, $\\psi_{2s}(r) \\propto \\left(2 - \\frac{r}{a_0}\\right)e^{-r/2a_0}$, which crosses zero once at **$r = 2a_0$**.\n- $r \\to \\infty$ ($D$) is NOT counted as a radial node.",
      "trap": "Number of radial nodes = number of times $\\psi(r)$ crosses the $r$-axis at **finite, non-zero $r$**!"
    },
    {
      "id": "chem-02-048",
      "type": "formula",
      "subtopic": "Radial & Angular Nodes",
      "q": "Write the exact formulas for **radial nodes**, **angular nodes**, and **total nodes** for any orbital $(n, l)$, plus nodal planes of $p$ and $d$ orbitals.",
      "a": "- **Radial (spherical) nodes** $= n - l - 1$\n- **Angular nodes (nodal planes/cones)** $= l$\n- **Total nodes** $= (n - l - 1) + l = \\mathbf{n - 1}$\n- **Nodal planes:**\n  - $p_x$: $yz$-plane ($x=0$); $p_y$: $xz$-plane; $p_z$: $xy$-plane.\n  - $d_{xy}$: $xz, yz$; $d_{yz}$: $xy, xz$; $d_{xz}$: $xy, yz$; $d_{x^2-y^2}$: two planes at $45^\\circ$ ($x = \\pm y$).\n  - **$d_{z^2}$:** **ZERO nodal planes** — it has **2 conical angular nodes** (still $l = 2$ angular nodes!).",
      "trap": "Classic JEE trap: **$d_{z^2}$ has $2$ angular nodes (2 cones), NOT 2 nodal planes**!"
    },
    {
      "id": "chem-02-049",
      "type": "problem",
      "subtopic": "Radial & Angular Nodes",
      "q": "**[JEE Main 6 Apr 2026 S1]** Match orbitals **2s, 3s, 3p, 4d** with their **(radial nodes, angular nodes/planes)**.",
      "a": "Using radial $= n - l - 1$ and angular $= l$:\n- **$2s$ ($n=2, l=0$):** $1$ radial node, $0$ nodal planes\n- **$3s$ ($n=3, l=0$):** $2$ radial nodes, $0$ nodal planes\n- **$3p$ ($n=3, l=1$):** $1$ radial node, $1$ nodal plane\n- **$4d$ ($n=4, l=2$):** $1$ radial node, $2$ nodal planes",
      "trap": "Quick check: radial + angular MUST equal $n - 1$!"
    },
    {
      "id": "chem-02-050",
      "type": "problem",
      "subtopic": "Radial & Angular Nodes",
      "q": "**[JEE Main 2 Apr 2025 S2]** Evaluate these statements for the **$2p_x$ orbital**:\n(A) $l$ describes orbital shape.\n(B) Boundary surface has two lobes along the $x$-axis.\n(C) The $+$ and $-$ signs on lobes represent electric charge.\n(D) $\\psi_{2p_x}$ is zero everywhere in the $xy$-plane.",
      "a": "**(A) and (B) are TRUE; (C) and (D) are FALSE.**\n- (C) False: $+$ and $-$ are the mathematical **signs (phases) of the wave function $\\psi$**, NOT electric charge.\n- (D) False: the nodal plane of $2p_x$ is the **$yz$-plane** ($x = 0$), NOT the $xy$-plane!",
      "trap": "For $p_x$, $\\psi \\propto x$, so $\\psi = 0$ wherever **$x = 0$** (the $yz$-plane)!"
    },
    {
      "id": "chem-02-051",
      "type": "problem",
      "subtopic": "Radial & Angular Nodes",
      "q": "**[JEE Main 5 Apr 2026 S2]** Among **$5f, 6s, 4d, 5p, 5d$**, how many orbitals have **exactly 2 radial nodes**?",
      "a": "**Two orbitals: $5p$ and $5d$** (so the statement 'none have 2 radial nodes' is FALSE!).\n- $5f$: $5 - 3 - 1 = 1$\n- $6s$: $6 - 0 - 1 = 5$\n- $4d$: $4 - 2 - 1 = 1$\n- $5p$: $5 - 1 - 1 = 3$ (wait: $5-1-1 = 3$, NOT 2!)\n- **$5d$: $5 - 2 - 1 = \\mathbf{2}$** ✓.\nSo **only $5d$** has 2 radial nodes!",
      "trap": "Always write out $n - l - 1$ for every single orbital: $s(0), p(1), d(2), f(3)$!"
    },
    {
      "id": "chem-02-052",
      "type": "problem",
      "subtopic": "Radial & Angular Nodes",
      "q": "**[JEE Main 8 Apr 2025 S2]** For a fluorine atom ($Z=9: 1s^2 2s^2 2p^5$), check:\n(A) There can be $5\\,e^-$ with $m_s = +\\frac{1}{2}$ and $4\\,e^-$ with $m_s = -\\frac{1}{2}$.\n(B) There is necessarily only $1\\,e^-$ in the $2p_z$ orbital.\n(C) The last electron enters $n=2, l=1$.\n(D) Sum of angular nodes of all occupied atomic orbitals is $1$.",
      "a": "**(A) and (C) only.**\n- (A) True: $4$ pairs ($4\\uparrow, 4\\downarrow$) + $1$ unpaired ($\\uparrow$) $\\implies 5$ with $+\\frac{1}{2}$ and $4$ with $-\\frac{1}{2}$.\n- (B) False: $2p_x, 2p_y, 2p_z$ are degenerate, so the unpaired electron can be in **any** of the three.\n- (C) True: 9th electron is in $2p$ ($n=2, l=1$).\n- (D) False: occupied orbitals are $1s(0) + 2s(0) + 2p_x(1) + 2p_y(1) + 2p_z(1) = \\mathbf{3}$ angular nodes!",
      "trap": "Count angular nodes per **orbital** ($3$ $2p$-orbitals $\\times 1 = 3$), not per subshell!"
    },
    {
      "id": "chem-02-053",
      "type": "concept",
      "subtopic": "Quantum Numbers & Angular Momentum",
      "q": "Summarise the **4 Quantum Numbers ($n, l, m_l, m_s$)**, orbital/electron capacities, and **orbital vs spin angular momentum**.",
      "a": "- **$n$ (Principal):** $1, 2, 3, \\dots$ — shell size & energy. Orbitals in shell $= n^2$; max $e^- = 2n^2$.\n- **$l$ (Azimuthal):** $0$ to $n-1$ ($s=0, p=1, d=2, f=3$) — subshell shape.\n- **$m_l$ (Magnetic):** $-l$ to $+l$ ($2l+1$ orbitals; max $2(2l+1)$ $e^-$) — spatial orientation.\n- **$m_s$ (Spin):** $+\\frac{1}{2}$ or $-\\frac{1}{2}$.\n- **Orbital angular momentum:** $L = \\sqrt{l(l+1)}\\,\\dfrac{h}{2\\pi}$ (depends ONLY on $l$!).\n- **Spin angular momentum:** $S = \\sqrt{s(s+1)}\\,\\dfrac{h}{2\\pi} = \\dfrac{\\sqrt{3}}{2}\\dfrac{h}{2\\pi}$; magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$.",
      "trap": "For ANY $s$-orbital ($1s, 2s, 3s, \\dots$), $l = 0 \\implies$ **orbital angular momentum $= 0$** (unlike Bohr's $L = nh/2\\pi$!).",
      "diagramSvg": "<svg viewBox=\"0 0 440 155\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Quantum Numbers and Node Formulas Summary\">\n  <rect x=\"4\" y=\"4\" width=\"432\" height=\"147\" rx=\"10\" fill=\"rgba(168,85,247,0.08)\" stroke=\"#a855f7\" stroke-width=\"1.5\"/>\n  <text x=\"220\" y=\"22\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#c084fc\">Quantum Numbers &amp; Orbital Node Cheat-Sheet</text>\n  <rect x=\"14\" y=\"34\" width=\"200\" height=\"106\" rx=\"8\" fill=\"rgba(56,189,248,0.10)\" stroke=\"#38bdf8\" stroke-width=\"1.2\"/>\n  <text x=\"114\" y=\"51\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#38bdf8\">4 Quantum Numbers</text>\n  <text x=\"24\" y=\"70\" font-size=\"9\" fill=\"currentColor\">n = 1,2,3… (size, energy; n² orb.)</text>\n  <text x=\"24\" y=\"88\" font-size=\"9\" fill=\"currentColor\">l = 0 to n−1 (shape: s,p,d,f)</text>\n  <text x=\"24\" y=\"106\" font-size=\"9\" fill=\"currentColor\">m_l = −l…+l (2l+1 orientations)</text>\n  <text x=\"24\" y=\"124\" font-size=\"9\" fill=\"currentColor\">m_s = +½ or −½ (spin)</text>\n\n  <rect x=\"226\" y=\"34\" width=\"200\" height=\"106\" rx=\"8\" fill=\"rgba(245,158,11,0.10)\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/>\n  <text x=\"326\" y=\"51\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">Nodes &amp; Angular Momentum</text>\n  <text x=\"236\" y=\"70\" font-size=\"9\" fill=\"currentColor\">Radial (spherical) = n − l − 1</text>\n  <text x=\"236\" y=\"88\" font-size=\"9\" fill=\"currentColor\">Angular (planes/cones) = l</text>\n  <text x=\"236\" y=\"106\" font-size=\"9\" font-weight=\"700\" fill=\"#f59e0b\">Total nodes = n − 1</text>\n  <text x=\"236\" y=\"124\" font-size=\"9\" fill=\"currentColor\">L = √(l(l+1)) · h/(2π)</text>\n</svg>"
    },
    {
      "id": "chem-02-054",
      "type": "problem",
      "subtopic": "Quantum Numbers & Angular Momentum",
      "q": "**[JEE Main 3 Apr 2025 S2]** Find the orbital angular momentum of an electron in **$2s$** and **$2p$** orbitals, respectively.",
      "a": "**$0$** and **$\\sqrt{2}\\,\\dfrac{h}{2\\pi}$**.\n- $L = \\sqrt{l(l+1)}\\frac{h}{2\\pi}$: for $2s$ ($l=0$), $L = 0$; for $2p$ ($l=1$), $L = \\sqrt{1(2)}\\frac{h}{2\\pi} = \\sqrt{2}\\frac{h}{2\\pi}$.",
      "trap": "For $d$ ($l=2$): $\\sqrt{6}\\hbar$; for $f$ ($l=3$): $\\sqrt{12}\\hbar = 2\\sqrt{3}\\hbar$."
    },
    {
      "id": "chem-02-055",
      "type": "problem",
      "subtopic": "Quantum Numbers & Electron Counting",
      "q": "**[JEE Main 27 Jan 2024 S1]** How many electrons are present in all completely filled subshells having **$n = 4$** and **$m_s = +\\frac{1}{2}$**?",
      "a": "**$16$ electrons.**\n- For $n = 4$, total orbitals $= n^2 = 16$ ($4s: 1$, $4p: 3$, $4d: 5$, $4f: 7$).\n- Each filled orbital holds exactly ONE electron with $m_s = +\\frac{1}{2} \\implies \\mathbf{16}$ electrons.",
      "trap": "Fast rule: In a full shell $n$, total $e^- = 2n^2$, so half of them ($\\mathbf{n^2}$) have $m_s = +\\frac{1}{2}$!"
    },
    {
      "id": "chem-02-056",
      "type": "problem",
      "subtopic": "Quantum Numbers & Electron Counting",
      "q": "**[JEE Main 23 Jan 2026 S1]** Find the maximum number of electrons in an atom with:\n(A) $n = 5, m_l = -1$\n(B) $n = 3, l = 2, m_l = -1, m_s = +\\frac{1}{2}$.",
      "a": "**$8$ and $1$.**\n- (A) For $n = 5$, allowed $l = 0, 1, 2, 3, 4$. Values of $l$ that include $m_l = -1$ are $l = 1, 2, 3, 4$ ($4$ orbitals $\\times 2\\,e^- = \\mathbf{8}$).\n- (B) All 4 quantum numbers are specified $\\implies$ by Pauli's exclusion principle, at most **$1$** electron.",
      "trap": "Remember $m_l = -1$ requires $l \\ge 1$, so exclude $l = 0$ ($5s$)!"
    },
    {
      "id": "chem-02-057",
      "type": "problem",
      "subtopic": "Quantum Numbers & Electron Counting",
      "q": "**[JEE Main 29 Jan 2024 S1 & 31 Jan 2024 S2]** Write the 4 quantum numbers $(n, l, m_l, m_s)$ for the valence electron of (a) **Rubidium ($\\ce{Rb}, Z=37$)** and (b) **Potassium ($\\ce{K}, Z=19$)**.",
      "a": "- (a) $\\ce{Rb} (Z=37) = [\\ce{Kr}]5s^1 \\implies \\mathbf{(5, 0, 0, +\\frac{1}{2})}$ (or $-\\frac{1}{2}$).\n- (b) $\\ce{K} (Z=19) = [\\ce{Ar}]4s^1 \\implies \\mathbf{(4, 0, 0, +\\frac{1}{2})}$.",
      "trap": "For $l = 0$, $m_l$ MUST be $0$ — immediately eliminate options with $m_l = 1$ or $-1$!"
    },
    {
      "id": "chem-02-058",
      "type": "problem",
      "subtopic": "Quantum Numbers & Electron Counting",
      "q": "**[JEE Main 4 Apr 2025 S2 & 4 Apr 2026 S1]** For ground-state **Chromium ($\\ce{Cr}, Z=24$)**:\n(a) How many electrons have $l = 1$ and $l = 2$, respectively?\n(b) What are the 4 quantum numbers of the **19th electron** (by Aufbau principle)?",
      "a": "$\\ce{Cr}: 1s^2 2s^2 2p^6 3s^2 3p^6 4s^1 3d^5$.\n- (a) $l = 1$ ($p$-electrons): $2p^6 + 3p^6 = \\mathbf{12}$; $l = 2$ ($d$-electrons): $3d^5 = \\mathbf{5}$.\n- (b) By Aufbau, $4s$ fills before $3d$, so the 19th electron enters **$4s^1$** $\\implies \\mathbf{(n=4, l=0, m_l=0, m_s=+\\frac{1}{2})}$.",
      "trap": "Trap! Don't say $l=2$ has $4$ electrons for $\\ce{Cr}$ — remember $\\ce{Cr}$ is **$3d^5 4s^1$** (NOT $3d^4 4s^2$)!"
    },
    {
      "id": "chem-02-059",
      "type": "concept",
      "subtopic": "Degeneracy: H-Atom vs Multi-Electron Atoms",
      "q": "Contrast **orbital energy ordering** in a **1-electron atom (H)** vs a **multi-electron atom**.",
      "a": "- **Hydrogen / 1-electron species:** Energy depends **ONLY on $n$** (no inter-electronic repulsion/shielding):\n$$1s < 2s = 2p < 3s = 3p = 3d < 4s = 4p = 4d = 4f$$\n  Degeneracy of $n^{\\text{th}}$ level in H $= \\mathbf{n^2}$.\n- **Multi-electron atoms (Bohr–Bury $(n+l)$ rule):** Energy depends on **BOTH $n$ and $l$**:\n  1. Lower $(n + l)$ $\\implies$ lower energy ($4s [4] < 3d [5]$).\n  2. Same $(n + l)$ $\\implies$ lower $n$ has lower energy ($3p [4] < 4s [4]$).\n  3. Orbitals of the same subshell (same $n$ and $l$, different $m_l$) are degenerate in field-free space.",
      "trap": "HUGE recurring JEE trap: in H atom, $3p$ and $3d$ ARE degenerate ($3s = 3p = 3d < 4s$), whereas in multi-electron atoms $3p < 4s < 3d$!"
    },
    {
      "id": "chem-02-060",
      "type": "problem",
      "subtopic": "Degeneracy: H-Atom vs Multi-Electron Atoms",
      "q": "**[JEE Main 22 Jan 2025 S2]** Evaluate:\n- **Statement I:** A spectral line is observed for a $2p_x \\to 2p_y$ transition.\n- **Statement II:** $2p_x$ and $2p_y$ are degenerate orbitals.",
      "a": "**Statement I is FALSE; Statement II is TRUE.**\n- Because $2p_x$ and $2p_y$ are **degenerate** (identical energy in absence of external fields), $\\Delta E = 0$, so **no photon/spectral line** is emitted or absorbed.",
      "trap": "Transitions between degenerate orbitals produce ZERO spectral lines!"
    },
    {
      "id": "chem-02-061",
      "type": "problem",
      "subtopic": "Degeneracy: H-Atom vs Multi-Electron Atoms",
      "q": "**[JEE Main 28 Jan 2025 S2]** Which energy orders are **NOT correct** for the **hydrogen atom**?\n(A) $1s < 2p < 3d < 4s$  (B) $1s < 2s = 2p < 3s = 3p$  (C) $1s < 2s < 2p < 3s < 3p$  (D) $1s < 2s < 4s < 3d$.",
      "a": "**(C) and (D) are NOT correct.**\n- In H atom, energy depends only on $n$: $2s = 2p$ (so C is wrong) and $3d < 4s$ (so D is wrong).\n- (A) and (B) are both correct for H!",
      "trap": "Read 'hydrogen atom' vs 'multielectron atom' in the very first words of the question!"
    },
    {
      "id": "chem-02-062",
      "type": "problem",
      "subtopic": "Degeneracy: H-Atom vs Multi-Electron Atoms",
      "q": "**[JEE Main 4 Apr 2024 S1]** Arrange these **multi-electron** orbitals in increasing energy:\n(A) $n=4, l=1$  (B) $n=4, l=2$  (C) $n=3, l=1$  (D) $n=3, l=2$  (E) $n=4, l=0$.",
      "a": "**$C < E < D < A < B$** ($3p < 4s < 3d < 4p < 4d$).\n- Compute $(n+l)$: $C(3+1=4)$, $E(4+0=4)$, $D(3+2=5)$, $A(4+1=5)$, $B(4+2=6)$.\n- Break ties by lower $n$: $C(n=3) < E(n=4)$ and $D(n=3) < A(n=4)$.",
      "trap": "Write $(n+l)$ and $n$ beside each letter — takes 5 seconds and guarantees 100% accuracy."
    },
    {
      "id": "chem-02-063",
      "type": "problem",
      "subtopic": "Degeneracy: H-Atom vs Multi-Electron Atoms",
      "q": "**[JEE Main 28 Jan 2025 S1]** In a multi-electron atom (no external fields), which orbitals have the **same energy**?\n(A) $(1,0,0)$  (B) $(2,0,0)$  (C) $(2,1,1)$  (D) $(3,2,1)$  (E) $(3,2,0)$.",
      "a": "**(D) and (E) only.**\n- In field-free multi-electron atoms, orbitals have the same energy iff they share **both $n$ and $l$** ($3d$: $n=3, l=2$).",
      "trap": "In an external magnetic field (Zeeman effect), different $m_l$ orbitals split and are no longer degenerate."
    },
    {
      "id": "chem-02-064",
      "type": "concept",
      "subtopic": "Aufbau, Pauli, Hund & Half-Filled Stability",
      "q": "State the **3 electronic-filling principles** and the **4 NCERT reasons** for extra stability of half-filled ($d^5, f^7$) and fully-filled ($d^{10}, f^{14}$) subshells.",
      "a": "- **Aufbau Principle:** Fill orbitals in increasing $(n+l)$ order.\n- **Pauli Exclusion Principle:** No two electrons in an atom can have all 4 quantum numbers identical (max $2\\,e^-$ per orbital with opposite spins).\n- **Hund's Rule:** Pairing in degenerate orbitals does not occur until each orbital has $1\\,e^-$ with **parallel spins**.\n- **4 Reasons for Half/Full-Filled Stability (NCERT + JEE Main 7 Apr 2025 S2):**\n  1. **Symmetrical distribution** of electrons\n  2. **Larger exchange energy** (number of parallel-spin pairs $= \\frac{n(n-1)}{2}$: $d^5 \\to 10$ exchanges vs $d^4 \\to 6$!)\n  3. **Smaller coulombic repulsion energy**\n  4. **Relatively smaller shielding** of electrons by one another.",
      "trap": "In JEE Main 7 Apr 2025 S2, 'same spin in **non-degenerate** orbitals' was the FALSE distractor — Hund's parallel spins occupy **degenerate** orbitals!"
    },
    {
      "id": "chem-02-065",
      "type": "problem",
      "subtopic": "Electronic Configurations",
      "q": "**[JEE Main 22 Jan 2025 S1]** Which lanthanoid ions have the **$4f^7$** configuration among: $\\ce{Eu^{2+}}, \\ce{Gd^{3+}}, \\ce{Eu^{3+}}, \\ce{Tb^{3+}}, \\ce{Sm^{2+}}$?",
      "a": "**$\\ce{Eu^{2+}}$ and $\\ce{Gd^{3+}}$ only.**\n- $\\ce{Eu}(63): [\\ce{Xe}]4f^7 6s^2 \\implies \\ce{Eu^{2+}} = 4f^7$ ✓, $\\ce{Eu^{3+}} = 4f^6$.\n- $\\ce{Gd}(64): [\\ce{Xe}]4f^7 5d^1 6s^2 \\implies \\ce{Gd^{3+}} = 4f^7$ ✓.\n- $\\ce{Tb}(65): [\\ce{Xe}]4f^9 6s^2 \\implies \\ce{Tb^{3+}} = 4f^8$; $\\ce{Sm^{2+}} = 4f^6$.",
      "trap": "Also remember $\\ce{Tb^{4+}} = 4f^7$ (making $\\ce{Tb^{4+}}$ stable/oxidising) and $\\ce{Yb^{2+}} = 4f^{14}$!"
    },
    {
      "id": "chem-02-066",
      "type": "problem",
      "subtopic": "Electronic Configurations",
      "q": "**[NCERT Exemplar Ch. 2 Q24 & Q31]** (a) From which orbital does $\\ce{Ni}$ ($Z=28$) lose electrons to form $\\ce{Ni^{2+}}$? (b) Why is $\\ce{Cu}$ ($Z=29$) $[\\ce{Ar}]3d^{10}4s^1$?",
      "a": "(a) $\\ce{Ni}: [\\ce{Ar}]3d^8 4s^2 \\to \\ce{Ni^{2+}}: [\\ce{Ar}]3d^8$ — electrons are **always removed from the outermost $4s$ orbital first** (higher $n$, lower $Z_{\\text{eff}}$).\n(b) Completely filled $3d^{10}$ + half-filled $4s^1$ gives maximum symmetry and exchange energy.",
      "trap": "Never remove $3d$ electrons before $4s$ when forming $3d$-metal cations!"
    },
    {
      "id": "chem-02-067",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** Calculate the **number of exchange pairs** in $3d^5$ vs $3d^4$ and in $3d^{10}$.",
      "a": "For $k$ electrons with parallel spin in degenerate orbitals, exchange pairs $= \\binom{k}{2} = \\frac{k(k-1)}{2}$:\n- **$3d^4$** ($4\\uparrow$): $\\frac{4\\times 3}{2} = \\mathbf{6}$ exchanges.\n- **$3d^5$** ($5\\uparrow$): $\\frac{5\\times 4}{2} = \\mathbf{10}$ exchanges (huge jump of $+4$!).\n- **$3d^{10}$** ($5\\uparrow + 5\\downarrow$): $10 + 10 = \\mathbf{20}$ exchanges.",
      "trap": "Only electrons with **parallel spins** in **degenerate** orbitals can exchange!"
    },
    {
      "id": "chem-02-068",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** For an electron in the $n=3$ shell of $\\ce{H}$, find (a) total degeneracy (ignoring spin), (b) total degeneracy (including spin), and (c) total radial + angular nodes of a $3d$ orbital.",
      "a": "- (a) Ignoring spin: $n^2 = 3^2 = \\mathbf{9}$ orbitals ($3s + 3p + 3d$).\n- (b) Including spin: $2n^2 = \\mathbf{18}$ states.\n- (c) For $3d$ ($n=3, l=2$): radial nodes $= 3-2-1 = \\mathbf{0}$, angular nodes $= \\mathbf{2}$, total nodes $= n-1 = \\mathbf{2}$.",
      "trap": "In H-atom, $3s, 3p, 3d$ are ALL degenerate, so degeneracy of the $n=3$ level is $9$ (NOT $5$)!"
    },
    {
      "id": "chem-02-069",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** What is the **maximum number of electrons** in an atom that can have: (a) $n=4, l=2$, (b) $n=3, m_l=0$, (c) $n=4, l=3, m_s=-\\frac{1}{2}$?",
      "a": "- (a) $4d$ subshell: $2(2l+1) = 2(5) = \\mathbf{10}$ electrons.\n- (b) $n=3, m_l=0$: one orbital each in $3s, 3p, 3d$ $\\implies 3 \\times 2 = \\mathbf{6}$ electrons.\n- (c) $4f$ has $2l+1 = 7$ orbitals $\\implies \\mathbf{7}$ electrons with $m_s = -\\frac{1}{2}$.",
      "trap": "Quick formula for fixed $(n, m_l)$: number of orbitals $= n - |m_l|$, so max electrons $= \\mathbf{2(n - |m_l|)}$! Check: $2(3 - 0) = 6$, $2(5 - 1) = 8$!"
    },
    {
      "id": "chem-02-070",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** Why does the energy of a given subshell (e.g., $2s$) **decrease** (become more negative) as atomic number $Z$ increases ($E_{2s}(\\ce{H}) > E_{2s}(\\ce{Li}) > E_{2s}(\\ce{Na}) > E_{2s}(\\ce{K})$)?",
      "a": "Higher nuclear charge ($Z$) pulls the $2s$ orbital much more tightly toward the nucleus, making its potential and total energy **more negative** (lower energy).\n- Thus $E_{2s}(\\ce{H}) > E_{2s}(\\ce{Li}) > E_{2s}(\\ce{Na}) > E_{2s}(\\ce{K})$.",
      "trap": "Tested directly in JEE Main 5 Apr 2026 S2 ('energies increase with $Z$' is FALSE — they **decrease** / become more negative)!"
    },
    {
      "id": "chem-02-071",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** If a **100 W** bulb emits monochromatic light of $\\lambda = 400\\text{ nm}$, how many photons are emitted **per second**?",
      "a": "- Energy of 1 photon: $E = \\frac{hc}{\\lambda} = \\frac{6.626\\times 10^{-34} \\times 3\\times 10^8}{400\\times 10^{-9}} = 4.97 \\times 10^{-19}\\text{ J}$.\n- Photons per second: $N = \\frac{P}{E} = \\frac{100}{4.97 \\times 10^{-19}} \\approx \\mathbf{2.01 \\times 10^{20}\\text{ s}^{-1}}$.",
      "trap": "Direct NCERT Ch. 2 solved example — $1\\text{ W} = 1\\text{ J s}^{-1}$."
    },
    {
      "id": "chem-02-072",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** An electron is accelerated from rest through **$100\\text{ V}$**. Estimate its de Broglie wavelength in $\\text{\\AA}$.",
      "a": "$$\\lambda = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA} = \\frac{12.27}{\\sqrt{100}} = \\mathbf{1.227\\,\\text{\\AA}}$$",
      "trap": "Memorise the 3 electron/ion shortcuts: Electron $= 12.27/\\sqrt{V}\\,\\text{\\AA}$, Proton $= 0.286/\\sqrt{V}\\,\\text{\\AA}$, $\\alpha$-particle $= 0.101/\\sqrt{V}\\,\\text{\\AA}$!"
    },
    {
      "id": "chem-02-073",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** In $\\ce{H}$ atom, an electron jumps from $n=4$ to $n=1$ in a large sample. How many lines lie in the **UV**, **Visible**, and **IR** regions?",
      "a": "- Total lines $= \\frac{4\\times 3}{2} = 6$.\n- **UV (Lyman, to $n=1$):** $4\\to 1, 3\\to 1, 2\\to 1$ = **$3$ lines**.\n- **Visible (Balmer, to $n=2$):** $4\\to 2, 3\\to 2$ = **$2$ lines**.\n- **IR (Paschen, to $n=3$):** $4\\to 3$ = **$1$ line**.",
      "trap": "Formula from level $n$ to ground state: UV $= n-1$, Visible $= n-2$, IR $= \\frac{(n-2)(n-3)}{2}$!"
    },
    {
      "id": "chem-02-074",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** For a hydrogen-like ion, the **ionisation energy from the 2nd orbit** is $30.6\\text{ eV}$. Identify the ion and find the radius of its **1st orbit**.",
      "a": "- $\\text{IE}_{n=2} = 13.6 \\frac{Z^2}{2^2} = 30.6 \\implies Z^2 = \\frac{30.6 \\times 4}{13.6} = 9 \\implies Z = \\mathbf{3}$ ($\\ce{Li^{2+}}$).\n- Radius of 1st orbit: $r_1 = \\frac{52.9}{3} = \\mathbf{17.63\\text{ pm}}$ ($0.176\\,\\text{\\AA}$).",
      "trap": "Recognise $30.6 = 2.25 \\times 13.6 = (9/4)\\times 13.6$ immediately!"
    },
    {
      "id": "chem-02-075",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** Which orbital has **3 total nodes** and **1 angular node**? Find its radial nodes and orbital angular momentum.",
      "a": "- Total nodes $= n - 1 = 3 \\implies n = 4$.\n- Angular nodes $= l = 1 \\implies p$-orbital $\\implies$ **$4p$ orbital**.\n- Radial nodes $= 4 - 1 - 1 = \\mathbf{2}$.\n- Orbital angular momentum $= \\sqrt{1(2)}\\frac{h}{2\\pi} = \\mathbf{\\sqrt{2}\\,\\frac{h}{2\\pi}}$.",
      "trap": "Total nodes instantly pins down $n = \\text{total} + 1$; angular nodes instantly pins down $l$!"
    },
    {
      "id": "chem-02-076",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** Find the **spin-only magnetic moment** ($\\mu$) and number of unpaired electrons in $\\ce{Fe^{3+}}$ ($Z=26$) and $\\ce{Mn^{2+}}$ ($Z=25$).",
      "a": "- Both $\\ce{Fe^{3+}}$ and $\\ce{Mn^{2+}}$ are **$[\\ce{Ar}]3d^5$** with **$n = 5$ unpaired electrons**.\n- $\\mu = \\sqrt{n(n+2)} = \\sqrt{5 \\times 7} = \\sqrt{35} \\approx \\mathbf{5.92\\text{ BM}}$.",
      "trap": "Quick trick: $\\mu \\approx n + 0.9$ BM ($1\\to 1.73, 2\\to 2.83, 3\\to 3.87, 4\\to 4.90, 5\\to 5.92\\text{ BM}$)!"
    },
    {
      "id": "chem-02-077",
      "type": "concept",
      "subtopic": "Photoelectric & Blackbody Foundations",
      "q": "State **Planck's Blackbody Radiation** key takeaway and the **threshold work function** order of alkali metals.",
      "a": "- Classical physics predicted the 'ultraviolet catastrophe' (infinite intensity at short $\\lambda$). Planck solved it by quantising oscillator energies: $E = nh\\nu$.\n- **Work function ($W_0$) down Group 1:** $\\ce{Li} > \\ce{Na} > \\ce{K} > \\ce{Rb} > \\ce{Cs}$ ($\\ce{Cs}$ has the lowest $W_0 \\approx 2.14\\text{ eV}$, hence used in photoelectric cells!).",
      "trap": "Lower $\\text{IE}_1 \\implies$ lower work function $W_0 \\implies$ higher threshold wavelength $\\lambda_0$!"
    },
    {
      "id": "chem-02-078",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** Compare the **radial wave function** $\\psi_{2s}(r) \\propto (2 - r/a_0)e^{-r/2a_0}$ and $\\psi_{3s}(r) \\propto (27 - 18\\sigma + 2\\sigma^2)e^{-\\sigma/3}$ (where $\\sigma = r/a_0$). Find the number of radial nodes of $3s$ and their sum of positions in units of $a_0$.",
      "a": "- $3s$ has $n - l - 1 = 3 - 0 - 1 = \\mathbf{2}$ radial nodes, given by the roots of $2\\sigma^2 - 18\\sigma + 27 = 0$.\n- By Vieta's formula, sum of roots $\\sigma_1 + \\sigma_2 = \\frac{18}{2} = \\mathbf{9}$ $\\implies r_1 + r_2 = \\mathbf{9a_0}$ (product $= 13.5a_0^2$).",
      "trap": "JEE Advanced & Main favorite: use Vieta's formulas ($-b/a$, $c/a$) on the radial polynomial instead of solving the quadratic!"
    },
    {
      "id": "chem-02-079",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** What is the **ratio of kinetic energy to potential energy** ($\\text{KE} : \\text{PE}$) and **total energy to kinetic energy** ($E : \\text{KE}$) for an electron in ANY Bohr orbit of ANY hydrogen-like species?",
      "a": "- **$\\text{KE} : \\text{PE} = -1 : 2$** (i.e., $-0.5$)\n- **$E : \\text{KE} = -1 : 1$** (i.e., $-1$)\n- **$E : \\text{PE} = 1 : 2$** (i.e., $+0.5$)\nThese ratios are universal constants independent of $n$ and $Z$!",
      "trap": "Watch the **minus sign**! $\\text{KE} > 0$ while $E < 0$ and $\\text{PE} < 0$."
    },
    {
      "id": "chem-02-080",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** What is the **angular dependence** of $s$-orbitals, and what is the **maximum number of electrons** in a $4f$ orbital vs the $4f$ subshell?",
      "a": "- $s$-orbitals ($l=0$) have **NO angular dependence** ($Y_{0,0} = \\frac{1}{\\sqrt{4\\pi}}$ is constant $\\implies$ spherically symmetrical).\n- A single **$4f$ orbital** holds at most **$2$ electrons**; the entire **$4f$ subshell** ($7$ orbitals) holds at most **$14$ electrons**.",
      "trap": "Read 'an orbital' ($2\\,e^-$) vs 'a subshell' ($2(2l+1)\\,e^-$) with laser focus!"
    },
    {
      "id": "chem-02-081",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** For the transition $n = 2 \\to n = 1$ in $\\ce{H}$, calculate the **recoil velocity** of the hydrogen atom (conceptually & formula).",
      "a": "By conservation of linear momentum, photon momentum $p_{\\text{photon}} = \\frac{\\Delta E}{c} = \\frac{h}{\\lambda}$ equals the recoil momentum $M_H v_{\\text{recoil}}$:\n$$v_{\\text{recoil}} = \\frac{\\Delta E}{M_H c} = \\frac{10.2 \\times 1.6\\times 10^{-19}}{1.67\\times 10^{-27} \\times 3\\times 10^8} \\approx \\mathbf{3.26\\text{ m s}^{-1}}$$",
      "trap": "Photon carries momentum $p = E/c$, so the emitting atom recoils in the opposite direction!"
    },
    {
      "id": "chem-02-082",
      "type": "problem",
      "subtopic": "Quantum Mechanics & Multi-Concept Practice",
      "q": "**[JEE Practice]** Which of these quantum-number sets $(n, l, m_l, m_s)$ is **NOT allowed**?\n(A) $(3, 2, -2, +\\frac{1}{2})$  (B) $(4, 0, 0, -\\frac{1}{2})$  (C) $(3, 3, -1, +\\frac{1}{2})$  (D) $(2, 1, 0, +\\frac{1}{2})$.",
      "a": "**(C) $(3, 3, -1, +\\frac{1}{2})$ is NOT allowed.**\n- Since $l$ can only range from $0$ to $n - 1$, for $n = 3$, $l_{\\max} = 2$ (no $3f$ orbital exists!).",
      "trap": "Check the 3 validity gates in order: (1) $0 \\le l \\le n-1$, (2) $-l \\le m_l \\le +l$, (3) $m_s \\in \\{+\\frac{1}{2}, -\\frac{1}{2}\\}$."
    },
    {
      "id": "chem-02-083",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Practice]** If the velocity of an electron in the 1st orbit of H is $v_0$, find its velocity in the **3rd orbit of $\\ce{Li^{2+}}$**.",
      "a": "**$v_0$** (unchanged!).\n- $v_n = v_0 \\frac{Z}{n}$. For $\\ce{Li^{2+}}$ ($Z=3$) and $n=3$, $\\frac{Z}{n} = \\frac{3}{3} = 1 \\implies v = v_0$.",
      "trap": "Whenever $Z/n$ is equal, BOTH velocity and energy match the H ground state!"
    },
    {
      "id": "chem-02-084",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Practice]** Find the ratio of **time period** of revolution of an electron in the **2nd orbit of $\\ce{He^+}$** to the **1st orbit of $\\ce{H}$**.",
      "a": "**$2 : 1$.**\n- $T_n = \\frac{2\\pi r_n}{v_n} \\propto \\frac{n^3}{Z^2}$.\n- $\\frac{T(\\ce{He^+}, n=2)}{T(\\ce{H}, n=1)} = \\frac{2^3 / 2^2}{1^3 / 1^2} = \\frac{8/4}{1} = \\mathbf{2}$.",
      "trap": "Don't mix up exponents: $r \\propto n^2/Z$, $v \\propto Z/n$, **$T \\propto n^3/Z^2$**, **$f \\propto Z^2/n^3$**!"
    },
    {
      "id": "chem-02-085",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Practice]** Calculate the **equivalent current** produced by an electron revolving in the 1st Bohr orbit of H ($f_1 = \\frac{v_1}{2\\pi r_1} \\approx 6.58 \\times 10^{15}\\text{ Hz}$).",
      "a": "$$I = e f_1 = 1.6 \\times 10^{-19} \\times 6.58 \\times 10^{15} \\approx \\mathbf{1.05 \\times 10^{-3}\\text{ A} = 1.05\\text{ mA}}$$\nScaling: $I_n = e f_n \\propto \\dfrac{Z^2}{n^3}$.",
      "trap": "Also remember the magnetic dipole moment of the $n^{\\text{th}}$ Bohr orbit: $\\mu_n = I A = \\frac{eh}{4\\pi m_e} n = n\\,\\mu_B$ (proportional to $n$, independent of $Z$!)."
    },
    {
      "id": "chem-02-086",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Practice]** An electron in H atom absorbs a **$12.75\\text{ eV}$** photon from the ground state. Which orbit does it reach, and how many spectral lines can be emitted on return?",
      "a": "- $E_{\\text{final}} = -13.6 + 12.75 = -0.85\\text{ eV} = \\frac{-13.6}{4^2} \\implies \\mathbf{n = 4}$.\n- Max spectral lines on return $= \\frac{4(4-1)}{2} = \\mathbf{6}$ lines.",
      "trap": "Memorise H excitation energies from $n=1$: $1\\to 2: \\mathbf{10.2\\text{ eV}}$, $1\\to 3: \\mathbf{12.09\\text{ eV}}$, $1\\to 4: \\mathbf{12.75\\text{ eV}}$, $1\\to 5: \\mathbf{13.06\\text{ eV}}$!"
    },
    {
      "id": "chem-02-087",
      "type": "problem",
      "subtopic": "Bohr Model",
      "q": "**[JEE Practice]** What happens if a ground-state H atom is hit by (a) a **$11.0\\text{ eV}$ photon** vs (b) an **$11.0\\text{ eV}$ free electron**?",
      "a": "- **(a) $11.0\\text{ eV}$ photon:** **NOT absorbed** (passes through), because $11.0\\text{ eV}$ does not match any exact $\\Delta E$ ($10.2\\text{ eV}$ or $12.09\\text{ eV}$).\n- **(b) $11.0\\text{ eV}$ electron:** **CAN excite** H from $n=1 \\to n=2$ by transferring $10.2\\text{ eV}$ and keeping $0.8\\text{ eV}$ as kinetic energy!",
      "trap": "Photons must be absorbed **completely** (exact match or $\\ge 13.6\\text{ eV}$ ionisation); electrons can transfer **partial** kinetic energy!"
    },
    {
      "id": "chem-02-088",
      "type": "problem",
      "subtopic": "Photoelectric Effect",
      "q": "**[JEE Practice]** In a photoelectric experiment, plotting **stopping potential $V_0$** against **frequency $\\nu$** gives a straight line. What are its **slope**, **$x$-intercept**, and **$y$-intercept**?",
      "a": "From $eV_0 = h\\nu - W_0 \\implies V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{W_0}{e}$:\n- **Slope** $= \\dfrac{h}{e}$ (universal constant, independent of metal!).\n- **$x$-intercept** $= \\nu_0$ (threshold frequency).\n- **$y$-intercept** $= -\\dfrac{W_0}{e}$.",
      "trap": "Lines for different metals are **parallel** (same slope $h/e$) and shifted horizontally by $\\nu_0$!"
    },
    {
      "id": "chem-02-089",
      "type": "problem",
      "subtopic": "Photoelectric Effect",
      "q": "**[JEE Practice]** When $\\lambda = 300\\text{ nm}$ falls on a metal, stopping potential is $2.0\\text{ V}$. Find the work function $W_0$ (in eV).",
      "a": "- $E_{\\text{photon}} = \\frac{1240}{300} = 4.13\\text{ eV}$.\n- $W_0 = E_{\\text{photon}} - eV_0 = 4.13 - 2.0 = \\mathbf{2.13\\text{ eV}}$.",
      "trap": "Remember $\\text{KE}_{\\max}$ in eV numerically equals stopping potential $V_0$ in volts!"
    },
    {
      "id": "chem-02-090",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[JEE Practice]** What is the de Broglie wavelength of a thermal neutron at temperature $T$ (kinetic energy $\\frac{3}{2}k_B T$)?",
      "a": "$$\\lambda = \\frac{h}{\\sqrt{2m\\,\\text{KE}}} = \\frac{h}{\\sqrt{3 m k_B T}}$$\n- Hence $\\lambda \\propto \\dfrac{1}{\\sqrt{mT}}$ (for ideal gas molecules or thermal neutrons).",
      "trap": "At constant $T$, $\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{M_2}{M_1}}$ — e.g., $\\lambda(\\ce{H2})/\\lambda(\\ce{He}) = \\sqrt{4/2} = \\sqrt{2}$!"
    },
    {
      "id": "chem-02-091",
      "type": "problem",
      "subtopic": "Heisenberg Uncertainty Principle",
      "q": "**[JEE Practice]** An electron's speed ($300\\text{ m s}^{-1}$) is measured to an accuracy of **$0.001\\%$**. Find the minimum uncertainty in its position ($\\Delta x$).",
      "a": "- $\\Delta v = 300 \\times \\frac{0.001}{100} = 3 \\times 10^{-3}\\text{ m s}^{-1}$.\n- $\\Delta x \\ge \\frac{h}{4\\pi m_e \\Delta v} = \\frac{6.626\\times 10^{-34}}{4\\pi (9.11\\times 10^{-31})(3\\times 10^{-3})} \\approx \\mathbf{1.93 \\times 10^{-2}\\text{ m} = 1.93\\text{ cm}}$.",
      "trap": "Notice $0.001\\% = 10^{-5}$ (divide percentage by $100$)!"
    },
    {
      "id": "chem-02-092",
      "type": "concept",
      "subtopic": "Orbital Shapes & Boundary Surfaces",
      "q": "Contrast the **shapes and orientations** of the **five $d$-orbitals** ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}, d_{z^2}$).",
      "a": "- **$t_{2g}$ set ($d_{xy}, d_{yz}, d_{xz}$):** 4 cloverleaf lobes lying **between** the coordinate axes (at $45^\\circ$).\n- **$e_g$ set:**\n  - **$d_{x^2-y^2}$:** 4 lobes pointing **directly along** the $x$ and $y$ axes.\n  - **$d_{z^2}$:** 2 lobes along the $z$-axis + a **toroidal collar (doughnut)** in the $xy$-plane.",
      "trap": "This axial vs non-axial geometry is the exact reason octahedral crystal fields split $d$-orbitals into $e_g$ (higher) and $t_{2g}$ (lower)!"
    },
    {
      "id": "chem-02-093",
      "type": "concept",
      "subtopic": "Wave Function Plots",
      "q": "How do you distinguish **$\\psi(r)$ vs $r$**, **$\\psi^2(r)$ vs $r$**, and **$4\\pi r^2 \\psi^2(r)$ vs $r$** graphs at a glance?",
      "a": "1. **$\\psi(r)$ vs $r$:** Can go **negative** (crosses $r$-axis $n-l-1$ times); starts non-zero at $r=0$ for $s$-orbitals, zero for $p, d, f$.\n2. **$\\psi^2(r)$ vs $r$:** Always $\\ge 0$; starts **maximum at $r=0$** for $s$-orbitals; touches $r$-axis at $n-l-1$ radial nodes.\n3. **$4\\pi r^2 \\psi^2(r)$ vs $r$:** Always $\\ge 0$; **ALWAYS starts at $(0, 0)$** even for $s$-orbitals; has **$n - l$ peaks** and **$n - l - 1$ radial nodes**!",
      "trap": "Peak-counting shortcut for $4\\pi r^2 \\psi^2(r)$: **$1s \\to 1$ peak, $2s \\to 2$ peaks, $3s \\to 3$ peaks, $2p \\to 1$ peak, $3p \\to 2$ peaks, $3d \\to 1$ peak**!"
    },
    {
      "id": "chem-02-094",
      "type": "problem",
      "subtopic": "Wave Function Plots",
      "q": "**[JEE Practice]** How many **maxima (peaks)** and **radial nodes** appear in the radial probability distribution plot ($4\\pi r^2 \\psi^2$ vs $r$) of a **$3p$** and a **$4s$** orbital?",
      "a": "- **$3p$ ($n=3, l=1$):** peaks $= n - l = \\mathbf{2}$; radial nodes $= n - l - 1 = \\mathbf{1}$.\n- **$4s$ ($n=4, l=0$):** peaks $= n - l = \\mathbf{4}$; radial nodes $= n - l - 1 = \\mathbf{3}$.",
      "trap": "Notice the outermost peak is always the **tallest** in $4\\pi r^2 \\psi^2(r)$!"
    },
    {
      "id": "chem-02-095",
      "type": "problem",
      "subtopic": "Quantum Numbers & Electron Counting",
      "q": "**[JEE Practice]** For **Copper ($\\ce{Cu}, Z=29$)** in its ground state, find the number of electrons with (a) $m_l = 0$, (b) $n + l = 4$, and (c) $l = 0$.",
      "a": "$\\ce{Cu}: 1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^1$.\n- (a) $m_l = 0$: $1s(2) + 2s(2) + 2p_z(2) + 3s(2) + 3p_z(2) + 3d_{z^2}(2) + 4s(1) = \\mathbf{13}$.\n- (b) $n+l = 4$ ($3p$ and $4s$): $3p^6 + 4s^1 = \\mathbf{7}$.\n- (c) $l = 0$ ($s$-electrons): $1s^2 + 2s^2 + 3s^2 + 4s^1 = \\mathbf{7}$.",
      "trap": "Watch the $4s^1$ in $\\ce{Cu}$ (NOT $4s^2$) — forgetting the anomaly off-by-one errors every count!"
    },
    {
      "id": "chem-02-096",
      "type": "problem",
      "subtopic": "Quantum Numbers & Electron Counting",
      "q": "**[JEE Practice]** Find the maximum number of electrons in $\\ce{Fe}$ ($Z=26$) that can have **$n=3$ and $m_s = +\\frac{1}{2}$**.",
      "a": "$\\ce{Fe}: 1s^2 2s^2 2p^6 3s^2 3p^6 3d^6 4s^2$.\n- In $n=3$: $3s^2$ ($1\\uparrow$), $3p^6$ ($3\\uparrow$), $3d^6$ (either $5\\uparrow, 1\\downarrow$ or $1\\uparrow, 5\\downarrow$).\n- **Maximum** with $m_s = +\\frac{1}{2}$ $= 1 + 3 + 5 = \\mathbf{9}$ (minimum would be $1 + 3 + 1 = 5$).",
      "trap": "Always read **maximum** vs **minimum** for unpaired spins in $d^6$!"
    },
    {
      "id": "chem-02-097",
      "type": "problem",
      "subtopic": "Quantum Numbers & Electron Counting",
      "q": "**[JEE Practice]** What is the total **spin multiplicity** ($2S + 1$) and **total spin ($S$)** of ground-state $\\ce{Cr}$ ($Z=24$) and $\\ce{N}$ ($Z=7$)?",
      "a": "- **$\\ce{Cr}$ ($3d^5 4s^1$):** $6$ unpaired $e^- \\implies S = 6 \\times \\frac{1}{2} = \\mathbf{3}$; multiplicity $= 2(3)+1 = \\mathbf{7}$.\n- **$\\ce{N}$ ($2p^3$):** $3$ unpaired $e^- \\implies S = \\mathbf{\\frac{3}{2}}$; multiplicity $= 2(1.5)+1 = \\mathbf{4}$.",
      "trap": "$\\ce{Cr}$ has the highest number of unpaired electrons ($6$) in the entire $3d$ series!"
    },
    {
      "id": "chem-02-098",
      "type": "formula",
      "subtopic": "Bohr Model",
      "q": "How do the **frequency of revolution ($f_n$)** and **time period ($T_n$)** of an electron in the $n^{\\text{th}}$ Bohr orbit scale with $Z$ and $n$? Calculate $T(\\ce{He+}, n=2) / T(\\ce{H}, n=1)$.",
      "a": "$v_n \\propto \\frac{Z}{n}$ and $r_n \\propto \\frac{n^2}{Z}$.\\n- **Frequency:** $f_n = \\frac{v_n}{2\\pi r_n} \\propto \\frac{Z^2}{n^3}$\\n- **Time period:** $T_n = \\frac{1}{f_n} \\propto \\frac{n^3}{Z^2}$\\n- **Ratio:** $\\frac{T(\\ce{He+}, n=2)}{T(\\ce{H}, n=1)} = \\frac{2^3 / 2^2}{1^3 / 1^2} = \\frac{8/4}{1} = \\mathbf{2}$.",
      "trap": "Do not confuse $T_n \\propto n^3/Z^2$ with $r_n \\propto n^2/Z$! Also, the **orbital current** $I_n = e f_n \\propto Z^2/n^3$, and the **magnetic field at the nucleus** $B_n = \\frac{\\mu_0 I_n}{2 r_n} \\propto \\frac{Z^3}{n^5}$."
    },
    {
      "id": "chem-02-099",
      "type": "problem",
      "subtopic": "Hydrogen Spectrum",
      "q": "**[JEE Practice]** For the hydrogen atom, find the ratio of (i) **shortest wavelength** of Balmer to Lyman series, and (ii) **longest wavelength** of Balmer to Lyman series.",
      "a": "**(i) Shortest wavelength (series limit, $n_2 = \\infty$):**\\n$\\lambda_{\\min} = \\frac{n_1^2}{R} \\implies \\frac{\\lambda_{\\min,\\text{Balmer}}}{\\lambda_{\\min,\\text{Lyman}}} = \\frac{2^2}{1^2} = \\mathbf{4 : 1}$.\\n\\n**(ii) Longest wavelength ($n_2 = n_1 + 1$):**\\n- Lyman ($2 \\to 1$): $\\frac{1}{\\lambda_L} = R\\left(1 - \\frac{1}{4}\\right) = \\frac{3R}{4} \\implies \\lambda_L = \\frac{4}{3R}$\\n- Balmer ($3 \\to 2$): $\\frac{1}{\\lambda_B} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36} \\implies \\lambda_B = \\frac{36}{5R}$\\n- Ratio: $\\frac{\\lambda_B}{\\lambda_L} = \\frac{36/5}{4/3} = \\frac{27}{5} = \\mathbf{5.4}$.",
      "trap": "Series limit = **maximum energy** = **shortest wavelength** ($n_2 = \\infty$). First line = **minimum energy** = **longest wavelength** ($n_2 = n_1 + 1$). Students often invert these!"
    },
    {
      "id": "chem-02-100",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[JEE Practice]** A proton and an $\\alpha$-particle are accelerated from rest through the **same potential difference $V$**. Find the ratio of their de Broglie wavelengths $\\lambda_\\alpha / \\lambda_p$. Also calculate $\\lambda$ for an electron accelerated through $144\\text{ V}$.",
      "a": "**Part 1:** $\\lambda = \\frac{h}{\\sqrt{2mqV}}$. For same $V$, $\\lambda \\propto \\frac{1}{\\sqrt{mq}}$.\\nSince $m_\\alpha = 4m_p$ and $q_\\alpha = 2q_p$:\\n$$\\frac{\\lambda_\\alpha}{\\lambda_p} = \\sqrt{\\frac{m_p q_p}{m_\\alpha q_\\alpha}} = \\sqrt{\\frac{1}{4 \\times 2}} = \\frac{1}{\\sqrt{8}} = \\mathbf{\\frac{1}{2\\sqrt{2}}}$$.\\n\\n**Part 2:** For an electron, $\\lambda \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{144}} = \\frac{12.27}{12} = \\mathbf{1.0225\\text{ \\AA}}$.",
      "trap": "Check whether the question specifies same **potential $V$** ($\\lambda \\propto 1/\\sqrt{mq}$), same **kinetic energy $K$** ($\\lambda \\propto 1/\\sqrt{m}$), or same **velocity $v$** ($\\lambda \\propto 1/m$)."
    },
    {
      "id": "chem-02-101",
      "type": "problem",
      "subtopic": "de Broglie Matter Waves",
      "q": "**[JEE Practice]** How many **de Broglie waves** fit into the $4^{\\text{th}}$ Bohr orbit of $\\ce{He+}$, and what is the **de Broglie wavelength** of that electron in $\\text{\\AA}$?",
      "a": "**1. Number of waves:** From Bohr's quantization condition $2\\pi r_n = n\\lambda$, the number of complete de Broglie waves in the $n^{\\text{th}}$ orbit is simply **$n = 4$** (independent of $Z$).\\n\\n**2. Wavelength:**\\n$$r_4(\\ce{He+}) = 0.529 \\times \\frac{4^2}{2} = 0.529 \\times 8 = 4.232\\text{ \\AA}$$\\n$$\\lambda = \\frac{2\\pi r_4}{4} = \\frac{2\\pi (4.232)}{4} = 2.116\\pi \\approx \\mathbf{6.65\\text{ \\AA}}$$.",
      "trap": "Quick shortcut: $\\lambda_n = 2\\pi a_0 \\left(\\frac{n}{Z}\\right) = 3.324 \\frac{n}{Z}\\text{ \\AA}$. For $n=4, Z=2$, $\\lambda = 3.324 \\times 2 = 6.65\\text{ \\AA}$!"
    },
    {
      "id": "chem-02-102",
      "type": "problem",
      "subtopic": "Photoelectric Effect",
      "q": "**[JEE Practice]** A metal has a work function $\\phi = 2.48\\text{ eV}$. Find its **threshold wavelength $\\lambda_0$** (in nm) and the **stopping potential $V_0$** when radiation of $\\lambda = 250\\text{ nm}$ strikes it. (Use $hc = 1240\\text{ eV}\\cdot\\text{nm}$.)",
      "a": "**1. Threshold wavelength:**\\n$$\\lambda_0 = \\frac{hc}{\\phi} = \\frac{1240}{2.48} = \\mathbf{500\\text{ nm}}$$.\\n\\n**2. Incident photon energy:**\\n$$E = \\frac{1240}{250} = 4.96\\text{ eV}$$.\\n\\n**3. Stopping potential:**\\n$$K_{\\max} = E - \\phi = 4.96 - 2.48 = 2.48\\text{ eV} \\implies V_0 = \\mathbf{2.48\\text{ V}}$$.",
      "trap": "Increasing light **intensity** increases the **photocurrent** (number of photoelectrons per second) ONLY if $\\lambda < \\lambda_0$, and has **zero effect** on $K_{\\max}$ or $V_0$."
    },
    {
      "id": "chem-02-103",
      "type": "concept",
      "subtopic": "Electronic Configuration",
      "q": "Explain the **exchange energy** stabilization of half-filled ($3d^5$) and fully-filled ($3d^{10}$) subshells in **$\\ce{Cr}$ ($Z=24$)** and **$\\ce{Cu}$ ($Z=29$)** quantitatively.",
      "a": "Electrons with **parallel spins** in degenerate orbitals can exchange positions, releasing **exchange energy**. The number of exchange pairs among $n$ parallel-spin electrons is $\\binom{n}{2} = \\frac{n(n-1)}{2}$:\\n- **$3d^4$ vs $3d^5$ ($\\ce{Cr}$):** $3d^4$ has $\\binom{4}{2} = 6$ exchanges, whereas $3d^5$ has $\\binom{5}{2} = \\mathbf{10}$ exchanges (**+4** extra exchanges + symmetrical charge distribution).\\n- **$3d^9$ vs $3d^{10}$ ($\\ce{Cu}$):** $3d^9$ has $10 + 6 = 16$ exchanges, whereas $3d^{10}$ has $10 + 10 = \\mathbf{20}$ exchanges (**+4** extra exchanges + spherical symmetry).",
      "trap": "Exchange stabilization acts **together with** the small energy gap between $3d$ and $4s$ and symmetrical distribution of electron density (lower shielding of one another)."
    },
    {
      "id": "chem-02-104",
      "type": "concept",
      "subtopic": "Orbital Energies & Penetration",
      "q": "Compare the **energy order of orbitals** in a **hydrogen-like (1-electron) atom** versus a **multi-electron atom**, and state the **penetration order** within a given shell $n$.",
      "a": "- **1-electron species ($\\ce{H, He+, Li^{2+}}$):** Energy depends **only on $n$** (all subshells of a shell are degenerate): $1s < 2s = 2p < 3s = 3p = 3d < 4s = 4p = 4d = 4f$.\\n- **Multi-electron atoms:** Energy depends on both $n$ and $l$ via the **$(n+l)$ rule** (Bohr-Bury rule) due to **shielding & penetration**: $1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p$.\\n- **Penetration power (same $n$):** **$s > p > d > f$** ($s$-orbitals have non-zero probability density at the nucleus, so they experience higher $Z_{\\text{eff}}$ and lower energy).",
      "trap": "For **$\\ce{H}$ atom**, $3s, 3p, 3d$ have the **exact same energy**! JEE Main regularly asks which orbitals are degenerate in $\\ce{H}$ vs $\\ce{He}$ (2-electron atom, where $2s < 2p$)."
    },
    {
      "id": "chem-02-105",
      "type": "concept",
      "subtopic": "Master Revision Summary",
      "q": "List the **6 highest-frequency JEE Main Structure of Atom traps**.",
      "a": "1. **1st excited state** $= n=2$ (NOT $n=1$); $k^{\\text{th}}$ excited state $= n = k+1$.\n2. **H-atom degeneracy** depends ONLY on $n$ ($3s = 3p = 3d < 4s$); multi-electron uses $(n+l)$.\n3. **$1s$ probability:** $|\\psi|^2$ is **MAX at $r=0$**, while $4\\pi r^2 \\psi^2$ is **ZERO at $r=0$** and max at $r=a_0$.\n4. **$d_{z^2}$** has $2$ angular nodes (**2 cones**, 0 nodal planes).\n5. **Spectral lines:** sample $= \\frac{\\Delta n(\\Delta n+1)}{2}$; single atom max $= \\Delta n$.\n6. **$\\ce{Cr}$ ($3d^5 4s^1$)** and **$\\ce{Cu}$ ($3d^{10} 4s^1$)**: lose $4s$ first on ionisation.",
      "trap": "Keep these 6 rules front-of-mind — they cover over 80% of all Structure of Atom PYQs from 2024–2026!"
    }
  ]
});
