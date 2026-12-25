// JEE Vault — Chemical Bonding & Molecular Structure (chem-13) — 120 Verified JEE Main 2027 Cards
window.JEE_REGISTER_CHAPTER({
  "id": "chem-13",
  "subject": "Chemistry",
  "section": "Inorganic Chemistry",
  "name": "Chemical Bonding & Molecular Structure",
  "class": 11,
  "weightage": 6.8,
  "priority": "High",
  "upgraded": true,
  "cards": [
    {
      "type": "formula",
      "q": "Write the formula for **Formal Charge (FC)** on an atom in a Lewis dot structure.",
      "a": "$$\\text{FC} = V - N_{\\text{nb}} - \\frac{1}{2} N_{\\text{b}}$$ where $V$ = valence electrons in the free neutral atom, $N_{\\text{nb}}$ = non-bonding (lone pair) electrons, and $N_{\\text{b}}$ = total shared (bonding) electrons.",
      "trap": "Never confuse formal charge with oxidation state: FC assumes equal sharing of every bond, whereas oxidation state assigns shared electrons to the more electronegative atom.",
      "id": "chem-13-001"
    },
    {
      "type": "concept",
      "q": "What are the three classes of **exceptions to the Octet Rule** in NCERT Chemical Bonding?",
      "a": "1. **Incomplete octet** (electron-deficient): $\\ce{BeCl2}$ (4 $e^-$), $\\ce{BF3}$, $\\ce{BCl3}$, $\\ce{AlCl3}$ (6 $e^-$), $\\ce{LiCl}$.\n2. **Odd-electron molecules**: $\\ce{NO}$ (11 valence $e^-$), $\\ce{NO2}$ (17 valence $e^-$), $\\ce{ClO2}$ (19 valence $e^-$).\n3. **Expanded octet** (3rd period and beyond using $d$-orbitals): $\\ce{PF5}$, $\\ce{PCl5}$ (10 $e^-$), $\\ce{SF6}$ (12 $e^-$), $\\ce{H2SO4}$ (12 $e^-$), $\\ce{IF7}$ (14 $e^-$).",
      "trap": "Second-period elements (C, N, O, F) can NEVER expand their octet beyond 8 electrons because they lack $2d$ orbitals.",
      "id": "chem-13-002"
    },
    {
      "type": "concept",
      "q": "What factors favour the formation of a stable **ionic bond**?",
      "a": "1. **Low ionisation enthalpy ($\\Delta_i H$)** of the metal atom (easier cation formation).\n2. **High negative electron gain enthalpy ($\\Delta_{eg} H$)** of the non-metal atom (easier anion formation).\n3. **High lattice enthalpy ($\\Delta_{\\text{lattice}} H$)** of the resulting crystal ($\\propto \\frac{|q_+ q_-|}{r_+ + r_-}$).",
      "trap": "Even if $(\\Delta_i H + \\Delta_{eg} H) > 0$, an ionic solid still forms if the large exothermic lattice energy more than compensates for the endothermic electron transfer.",
      "id": "chem-13-003"
    },
    {
      "type": "formula",
      "q": "How does **Lattice Enthalpy** depend on ionic charges and inter-ionic distance?",
      "a": "$$U \\propto \\frac{|q_+ \\cdot q_-|}{r_+ + r_-}$$ Greater ionic charge product $|q_+ q_-|$ dominates over radius; for equal charges, smaller ions give higher lattice enthalpy (e.g., $\\ce{LiF > NaF > KF}$ and $\\ce{MgO > NaCl}$).",
      "trap": "Ionic solids do NOT conduct electricity in the solid state because ions are locked in the lattice; they conduct only when molten or in aqueous solution (NCERT Exemplar).",
      "id": "chem-13-004"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (8 Apr S1)",
      "q": "Find the number of molecules from the following that are **exceptions to the octet rule**: $\\ce{CO2, NO2, H2SO4, BF3, CH4, SiF4, ClO2, PCl5, BeF2, C2H6, CHCl3, CBr4}$.",
      "a": "Check each central atom:\n- **Obey octet (6):** $\\ce{CO2, CH4, SiF4, C2H6, CHCl3, CBr4}$.\n- **Incomplete octet (2):** $\\ce{BF3}$ (6 $e^-$), $\\ce{BeF2}$ (4 $e^-$).\n- **Odd-electron (2):** $\\ce{NO2}$, $\\ce{ClO2}$.\n- **Expanded octet (2):** $\\ce{H2SO4}$ (S has 12 $e^-$), $\\ce{PCl5}$ (P has 10 $e^-$).\n\nTotal exceptions = **$6$**.",
      "trap": "Do not miss $\\ce{H2SO4}$: in its standard Lewis structure with two $\\ce{S=O}$ bonds and two $\\ce{S-OH}$ bonds, sulphur has 12 valence electrons.",
      "id": "chem-13-005"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (23 Jan S1)",
      "q": "Classify the pairs into (A) obeys octet, (B) incomplete octet, (C) odd-electron, and (D) expanded octet: I. $\\ce{NO, NO2}$; II. $\\ce{BCl3, AlCl3}$; III. $\\ce{H2SO4, PCl5}$; IV. $\\ce{CCl4, CO2}$.",
      "a": "- **(A) Obeys octet:** IV ($\\ce{CCl4, CO2}$)\n- **(B) Incomplete octet:** II ($\\ce{BCl3, AlCl3}$ — 6 $e^-$ around central atom)\n- **(C) Odd-electron:** I ($\\ce{NO, NO2}$)\n- **(D) Expanded octet:** III ($\\ce{H2SO4, PCl5}$)\n\nCorrect match: **A–IV, B–II, C–I, D–III**.",
      "trap": "Always distinguish incomplete octet (even $e^- < 8$) from odd-electron species (odd total valence $e^-$).",
      "id": "chem-13-006"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (5 Apr S1)",
      "q": "In the Lewis dot structure of $\\ce{NO2-}$ ion, what is the total number of **valence electrons around nitrogen**?",
      "a": "In $\\ce{NO2-}$ ($[\\ce{O=N-O}]^-$), nitrogen forms one double bond (4 $e^-$), one single bond (2 $e^-$), and holds one lone pair (2 $e^-$).\n$$\\text{Total electrons around N} = 4 + 2 + 2 = 8$$ Nitrogen completes its octet.",
      "trap": "Do not confuse electrons around N (8) with total non-bonded electrons in the entire $\\ce{NO2-}$ ion (12).",
      "id": "chem-13-007"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (29 Jan S2)",
      "q": "Find the total number of **non-bonded electrons** present in the $\\ce{NO2-}$ ion based on Lewis theory.",
      "a": "Total valence electrons in $\\ce{NO2-} = 5 + 2(6) + 1 = 18$.\nIn $[\\ce{O=N-O}]^-$:\n- Bonding electrons = 3 bonds $\\times 2 = 6$.\n- Non-bonded (lone-pair) electrons = $18 - 6 = \\mathbf{12}$ (2 on N + 4 on $=\\ce{O}$ + 6 on $-\\ce{O}^-$).",
      "trap": "Read carefully whether the question asks for lone **pairs** (6) or non-bonded **electrons** (12)!",
      "id": "chem-13-008"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (23 Jan S1)",
      "q": "Identify the molecule $(X)$ with the **maximum total number of lone pairs** (in its Lewis dot structure) among $\\ce{HNO3, H2SO4, NF3, O3}$, and state the bond angle at the central atom of $(X)$.",
      "a": "Count total lone pairs across all atoms:\n- $\\ce{O3}$: $1 + 2 + 3 = 6$ lone pairs.\n- $\\ce{HNO3}$: $0\\text{ (N)} + 2 + 2 + 3 = 7$ lone pairs.\n- $\\ce{H2SO4}$: $0\\text{ (S)} + 2 + 2 + 2 + 2 = 8$ lone pairs.\n- $\\ce{NF3}$: $1\\text{ (N)} + 3 \\times 3\\text{ (F)} = \\mathbf{10}$ lone pairs (maximum!).\n\nCentral N in $\\ce{NF3}$ is $sp^3$ (pyramidal) with $\\angle\\text{F–N–F} \\approx \\mathbf{102^\\circ}$.",
      "trap": "Every terminal fluorine atom carries 3 lone pairs — that's why $\\ce{NF3}$ has 10 total lone pairs (1 on N + 9 on the 3 F atoms).",
      "id": "chem-13-009"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (6 Apr S2)",
      "q": "How many compounds among $\\ce{SO2, SO3, SF4, SF6, H2S}$ have sulphur **disobeying the octet rule** (in standard covalent Lewis structures)?",
      "a": "Count valence electrons around S:\n- $\\ce{H2S}$: 2 bonds + 2 lp = 8 $e^-$ (obeys octet).\n- $\\ce{SO2}$: 2 double bonds + 1 lp = 10 $e^-$ (expanded).\n- $\\ce{SO3}$: 3 double bonds = 12 $e^-$ (expanded).\n- $\\ce{SF4}$: 4 single bonds + 1 lp = 10 $e^-$ (expanded).\n- $\\ce{SF6}$: 6 single bonds = 12 $e^-$ (expanded).\n\nTotal disobeying octet = **$4$** ($\\ce{SO2, SO3, SF4, SF6}$).",
      "trap": "In JEE Main, $\\ce{SO2}$ and $\\ce{SO3}$ are counted as expanded-octet (hypervalent) sulphur compounds alongside $\\ce{SF4}$ and $\\ce{SF6}$.",
      "id": "chem-13-010"
    },
    {
      "type": "problem",
      "q": "Calculate the **formal charge** on each oxygen atom in ozone ($\\ce{O3}$) and the **average formal charge** on each oxygen in $\\ce{CO3^{2-}}$ and $\\ce{PO4^{3-}}$.",
      "a": "- **Ozone ($\\ce{O_a = O_b - O_c}$):**\n  - Central $\\ce{O_b}$: $6 - 2 - \\frac{6}{2} = +1$\n  - Terminal $\\ce{O_a}$ ($=$): $6 - 4 - \\frac{4}{2} = 0$\n  - Terminal $\\ce{O_c}$ ($-$): $6 - 6 - \\frac{2}{2} = -1$\n- **$\\ce{CO3^{2-}}$:** Average FC on each O $= -\\frac{2}{3} \\approx -0.67$.\n- **$\\ce{PO4^{3-}}$:** Singly bonded O has FC $= -1$; average FC per O $= -\\frac{3}{4} = -0.75$.",
      "trap": "In NCERT Exemplar Q5, the formal charge on a singly bonded O atom of a $\\ce{P-O}$ bond in one canonical structure of $\\ce{PO4^{3-}}$ is $-1$, whereas the resonance-averaged charge is $-0.75$.",
      "id": "chem-13-011"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (6 Apr S1)",
      "q": "Which pairs among $A=[\\ce{SO3^{2-}}, \\ce{CO3^{2-}}]$, $B=[\\ce{O2^{2-}}, \\ce{F2}]$, $C=[\\ce{CN-}, \\ce{CO}]$, $D=[\\ce{NH3}, \\ce{H3O+}]$, $E=[\\ce{MnO4^{2-}}, \\ce{CrO4^{2-}}]$ do **NOT** have similar Lewis dot structures?",
      "a": "- **$B$:** Both have 14 valence $e^-$ (single bond, 3 lp each) — similar.\n- **$C$:** Both have 10 valence $e^-$ (triple bond, 1 lp each) — similar.\n- **$D$:** Both have 8 valence $e^-$ (3 bonds + 1 lp on central atom) — similar.\n- **$A$:** $\\ce{SO3^{2-}}$ has 1 lone pair on S (pyramidal, 26 val $e^-$) while $\\ce{CO3^{2-}}$ has 0 lone pairs on C (trigonal planar, 24 val $e^-$) — **different**.\n- **$E$:** $\\ce{MnO4^{2-}}$ has 1 unpaired $d$-electron (paramagnetic, $d^1$) while $\\ce{CrO4^{2-}}$ is $d^0$ (diamagnetic) — **different**.\n\nAnswer: **$A$ and $E$**.",
      "trap": "Always check total valence electrons AND central-atom lone pairs: $\\ce{SO3^{2-}}$ vs $\\ce{CO3^{2-}}$ is a classic trap because both have 3 oxygens and $-2$ charge!",
      "id": "chem-13-012"
    },
    {
      "type": "problem",
      "q": "In the $\\ce{NO3-}$ ion, how many **bond pairs** and **lone pairs** of electrons are on the central nitrogen atom? (NCERT Exemplar)",
      "a": "Nitrogen forms one $\\ce{N=O}$ bond (2 bond pairs) and two $\\ce{N-O}$ bonds (2 bond pairs), using all 5 valence electrons (+1 from charge = 8 shared electrons).\n- **Bond pairs on N** = $4$\n- **Lone pairs on N** = $0$",
      "trap": "Count shared pairs (4), NOT number of attached oxygen atoms (3).",
      "id": "chem-13-013"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (4 Apr S1)",
      "q": "According to Lewis theory, what is the total number of $\\sigma$ bond-pairs and lone pairs around the central atom of the $\\ce{XeO6^{4-}}$ ion?",
      "a": "Perxenate ion $\\ce{XeO6^{4-}}$ has central Xe (8 valence $e^-$) bonded to 6 O atoms (two $\\ce{Xe=O}$ and four $\\ce{Xe-O-}$):\n- $\\sigma$ bond-pairs around Xe = $6$\n- Lone pairs on Xe = $\\frac{8 + 0 - (-4)}{2} - 6 = 6 - 6 = 0$\n\nTotal = $6 + 0 = \\mathbf{6}$ (octahedral, $sp^3d^2$).",
      "trap": "The $-4$ charge resides on four singly bonded oxygens, leaving Xe in the $+8$ oxidation state with zero lone pairs.",
      "id": "chem-13-014"
    },
    {
      "type": "concept",
      "q": "State **Fajans' Rules** for covalent character in an ionic compound.",
      "a": "Covalent character increases with greater **polarising power** of the cation and greater **polarisability** of the anion:\n1. **Smaller cation** & **larger anion** (e.g. $\\ce{LiI}$ most covalent among alkali halides).\n2. **Higher charge** on cation or anion (e.g. $\\ce{AlCl3 > MgCl2 > NaCl}$; $\\ce{SnCl4 > SnCl2}$).\n3. **Pseudo-noble-gas configuration** ($ns^2np^6nd^{10}$, e.g. $\\ce{Cu+, Ag+, Zn^{2+}, Cd^{2+}}$) polarises far more strongly than noble-gas cations of similar size ($\\ce{AgCl}$ is more covalent than $\\ce{NaCl}$).",
      "trap": "Poor shielding by $d$-electrons increases $Z_{\\text{eff}}$ of $d^{10}$ cations, dramatically boosting their polarising power.",
      "id": "chem-13-015"
    },
    {
      "type": "formula",
      "q": "Define **Dipole Moment ($\\mu$)**, give its unit conversion to SI, and state the formula for **% Ionic Character**.",
      "a": "$$\\mu = q \\times d$$ where $q$ = charge magnitude and $d$ = bond length.\n- $1\\text{ Debye (D)} = 3.33564 \\times 10^{-30}\\,\\text{C}\\cdot\\text{m} = 10^{-18}\\,\\text{esu}\\cdot\\text{cm}$.\n- $$\\text{\\% Ionic character} = \\frac{\\mu_{\\text{observed}}}{\\mu_{\\text{100\\% ionic}}} \\times 100$$",
      "trap": "Dipole moment is a vector pointing from $\\delta^+$ to $\\delta^-$ (chemistry convention: crossed arrow $\\mathrel{+\\!\\!\\!\\rightarrow}$ toward the more electronegative atom / lone pair).",
      "id": "chem-13-016"
    },
    {
      "type": "diagram",
      "q": "Explain why $\\ce{NH3}$ ($\\mu = 1.47\\,\\text{D}$) has a much larger dipole moment than $\\ce{NF3}$ ($\\mu = 0.23\\,\\text{D}$) despite F being more electronegative than H.",
      "a": "Both $\\ce{NH3}$ and $\\ce{NF3}$ are $sp^3$ trigonal pyramidal with 1 lone pair on N:\n- In **$\\ce{NH3}$**, N is more electronegative than H, so the three $\\ce{H\\to N}$ bond dipoles **reinforce** the upward lone-pair orbital dipole.\n- In **$\\ce{NF3}$**, F is more electronegative than N, so the three $\\ce{N\\to F}$ bond dipoles **oppose** the lone-pair orbital dipole, largely cancelling out.",
      "diagramSvg": "<svg viewBox=\"0 0 360 185\" xmlns=\"http://www.w3.org/2000/svg\" class=\"w-full max-w-sm mx-auto\">\n  <rect x=\"4\" y=\"4\" width=\"352\" height=\"177\" rx=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.16\"/>\n  <text x=\"95\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#3d9970\">NH₃ (μ = 1.47 D)</text>\n  <text x=\"265\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#d45b72\">NF₃ (μ = 0.23 D)</text>\n  <line x1=\"180\" y1=\"22\" x2=\"180\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\"0.15\" stroke-dasharray=\"4 4\"/>\n  <!-- NH3 -->\n  <line x1=\"95\" y1=\"74\" x2=\"95\" y2=\"42\" stroke=\"#3d9970\" stroke-width=\"2.2\"/>\n  <polygon points=\"95,36 90,46 100,46\" fill=\"#3d9970\"/>\n  <line x1=\"95\" y1=\"86\" x2=\"55\" y2=\"126\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\"0.7\"/>\n  <line x1=\"95\" y1=\"86\" x2=\"95\" y2=\"132\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\"0.7\"/>\n  <line x1=\"95\" y1=\"86\" x2=\"135\" y2=\"126\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\"0.7\"/>\n  <circle cx=\"95\" cy=\"86\" r=\"12\" fill=\"#1b1e2a\" stroke=\"#3d9970\" stroke-width=\"2\"/><text x=\"95\" y=\"90\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">N</text>\n  <text x=\"50\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">H</text>\n  <text x=\"95\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">H</text>\n  <text x=\"140\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">H</text>\n  <text x=\"95\" y=\"166\" text-anchor=\"middle\" font-size=\"10\" fill=\"#3d9970\" font-weight=\"600\">Orbital + N–H dipoles ADD</text>\n  <!-- NF3 -->\n  <line x1=\"265\" y1=\"74\" x2=\"265\" y2=\"42\" stroke=\"#d98a2b\" stroke-width=\"2.2\"/>\n  <polygon points=\"265,36 260,46 270,46\" fill=\"#d98a2b\"/>\n  <line x1=\"265\" y1=\"86\" x2=\"225\" y2=\"126\" stroke=\"#d45b72\" stroke-width=\"2\"/>\n  <line x1=\"265\" y1=\"86\" x2=\"265\" y2=\"132\" stroke=\"#d45b72\" stroke-width=\"2\"/>\n  <line x1=\"265\" y1=\"86\" x2=\"305\" y2=\"126\" stroke=\"#d45b72\" stroke-width=\"2\"/>\n  <circle cx=\"265\" cy=\"86\" r=\"12\" fill=\"#1b1e2a\" stroke=\"#d45b72\" stroke-width=\"2\"/><text x=\"265\" y=\"90\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">N</text>\n  <text x=\"220\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#d45b72\">F</text>\n  <text x=\"265\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#d45b72\">F</text>\n  <text x=\"310\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#d45b72\">F</text>\n  <text x=\"265\" y=\"166\" text-anchor=\"middle\" font-size=\"10\" fill=\"#d45b72\" font-weight=\"600\">Orbital &amp; N–F dipoles OPPOSE</text>\n</svg>",
      "trap": "Memorise the direction: in $\\ce{NH3}$ bond dipoles and lone-pair dipole act in the **same** direction; in $\\ce{NF3}$ they act in **opposite** directions.",
      "id": "chem-13-017"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (30 Jan S2)",
      "q": "Evaluate:\n**Statement I:** $\\ce{NF3}$ has a greater net dipole moment than $\\ce{NH3}$ because F is more electronegative than N.\n**Statement II:** In $\\ce{NH3}$ the lone-pair orbital dipole opposes the $\\ce{N-H}$ bond dipoles, while in $\\ce{NF3}$ they act in the same direction.",
      "a": "- **Statement I is FALSE:** $\\mu(\\ce{NH3}) = 1.47\\,\\text{D} > \\mu(\\ce{NF3}) = 0.23\\,\\text{D}$.\n- **Statement II is FALSE:** It reverses the true directions! In $\\ce{NH3}$ they act in the **same** direction; in $\\ce{NF3}$ they **oppose**.\n\nAnswer: **Both Statement I and Statement II are false**.",
      "trap": "Always check Statement II word-for-word — NTA loves swapping the words 'same' and 'opposite'.",
      "id": "chem-13-018"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (31 Jan S2)",
      "q": "Which of the following is **least ionic**: $\\ce{BaCl2, AgCl, KCl, CoCl2}$?",
      "a": "Compare cations by Fajans' rules:\n- $\\ce{K+}$ and $\\ce{Ba^{2+}}$ have noble-gas configurations (low polarising power).\n- $\\ce{Ag+}$ has a **$[\\text{Kr}]4d^{10}$ pseudo-noble-gas configuration** with poor $d$-electron shielding and high $Z_{\\text{eff}}$, causing maximum polarisation of $\\ce{Cl-}$.\n\nAnswer: **$\\ce{AgCl}$** is least ionic (most covalent).",
      "trap": "Pseudo-noble-gas ($d^{10}$) cations like $\\ce{Ag+, Cu+, Hg^{2+}}$ beat larger alkaline-earth/alkali cations in covalent character every time.",
      "id": "chem-13-019"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (21 Jan S2)",
      "q": "Evaluate:\n**Statement I:** Bond dissociation enthalpy order is $\\ce{Cl2 > Br2 > F2 > I2}$.\n**Statement II:** Covalent character order of aluminium halides is $\\ce{AlF3 > AlCl3 > AlBr3 > AlI3}$.",
      "a": "- **Statement I is TRUE:** Small F–F bond length causes strong lone-pair–lone-pair repulsion, dropping $\\ce{F2}$ below $\\ce{Cl2}$ and $\\ce{Br2}$ ($242 > 193 > 159 > 151\\,\\text{kJ/mol}$).\n- **Statement II is FALSE:** By Fajans' rules, larger anion = greater polarisability = greater covalent character, so the true order is $\\ce{AlI3 > AlBr3 > AlCl3 > AlF3}$.\n\nAnswer: **Statement I is true, Statement II is false**.",
      "trap": "Anion size increases down Group 17 ($\\ce{F- < Cl- < Br- < I-}$), so covalent character INCREASES from fluoride to iodide.",
      "id": "chem-13-020"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (27 Jan S2)",
      "q": "Count the number of **non-polar molecules** ($\\mu = 0$) from: $\\ce{HF, H2O, SO2, H2, CO2, CH4, NH3, HCl, CHCl3, BF3}$.",
      "a": "Check symmetry and cancellation of bond dipoles:\n- **Non-polar ($\\mu = 0$):** $\\ce{H2}$ (homonuclear), $\\ce{CO2}$ (linear symmetric), $\\ce{CH4}$ (regular tetrahedral), $\\ce{BF3}$ (trigonal planar symmetric) $\\rightarrow$ **$4$**.\n- **Polar ($\\mu \\ne 0$):** $\\ce{HF, H2O, SO2, NH3, HCl, CHCl3}$ (6).\n\nAnswer: **$4$**.",
      "trap": "$\\ce{CHCl3}$ is polar (asymmetric substitution on tetrahedral C), whereas $\\ce{CCl4}$ is non-polar.",
      "id": "chem-13-021"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (29 Jan S2)",
      "q": "Find the total number of molecules with **zero dipole moment** among $\\ce{CH4, BF3, H2O, HF, NH3, CO2, SO2}$.",
      "a": "- **$\\mu = 0$:** $\\ce{CH4}$ (tetrahedral), $\\ce{BF3}$ (trigonal planar), $\\ce{CO2}$ (linear) $\\rightarrow$ **$3$**.\n- **$\\mu \\ne 0$:** $\\ce{H2O}$ (bent), $\\ce{HF}$ (diatomic heteronuclear), $\\ce{NH3}$ (pyramidal), $\\ce{SO2}$ (bent, 1 lone pair on S).\n\nAnswer: **$3$**.",
      "trap": "$\\ce{SO2}$ has a lone pair on S (bent, $119^\\circ$), so its dipoles do NOT cancel like linear $\\ce{CO2}$.",
      "id": "chem-13-022"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (22 Jan S2)",
      "q": "Arrange the following compounds in **increasing order of dipole moment**: $\\ce{HBr, H2S, NF3, CHCl3}$.",
      "a": "Compare experimental dipole moments (NCERT table):\n- $\\ce{NF3} \\approx 0.23\\,\\text{D}$\n- $\\ce{HBr} \\approx 0.78\\,\\text{D}$\n- $\\ce{H2S} \\approx 0.95\\,\\text{D}$\n- $\\ce{CHCl3} \\approx 1.04\\,\\text{D}$\n\nIncreasing order: **$\\ce{NF3 < HBr < H2S < CHCl3}$**.",
      "trap": "Memorise these 4 classic NCERT dipole values: $\\ce{NF3}$ (0.23 D) < $\\ce{HBr}$ (0.78 D) < $\\ce{H2S}$ (0.95 D) < $\\ce{CHCl3}$ (1.04 D) < $\\ce{NH3}$ (1.47 D) < $\\ce{H2O}$ (1.85 D).",
      "id": "chem-13-023"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (22 Jan S2)",
      "q": "Among $\\ce{H2S, H2O, NF3, NH3, CHCl3}$, identify the molecule $(X)$ with the **lowest dipole moment**, and find the number of lone pairs on the central atom of $(X)$.",
      "a": "Dipole moments: $\\ce{NF3}$ ($0.23\\,\\text{D}$) < $\\ce{H2S}$ ($0.95\\,\\text{D}$) < $\\ce{CHCl3}$ ($1.04\\,\\text{D}$) < $\\ce{NH3}$ ($1.47\\,\\text{D}$) < $\\ce{H2O}$ ($1.85\\,\\text{D}$).\nThus $(X) = \\ce{NF3}$.\nCentral N (5 valence $e^-$) forms 3 bonds with F, leaving **$1$** lone pair.",
      "trap": "Don't pick $\\ce{CHCl3}$ thinking Cl cancels — $\\ce{NF3}$ is dramatically lower (0.23 D) because the lone-pair dipole cancels the three N–F bond dipoles.",
      "id": "chem-13-024"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (1 Feb S1)",
      "q": "Arrange the bonds in order of **increasing ionic character**: $\\ce{LiF, K2O, N2, SO2, ClF3}$.",
      "a": "Ionic character increases with electronegativity difference $\\Delta \\text{EN}$:\n- $\\ce{N2}$: $\\Delta \\text{EN} = 0$ (purely covalent)\n- $\\ce{ClF3}$: $\\Delta \\text{EN} \\approx 0.82$\n- $\\ce{SO2}$: $\\Delta \\text{EN} \\approx 0.86$\n- $\\ce{K2O}$: $\\Delta \\text{EN} \\approx 2.62$\n- $\\ce{LiF}$: $\\Delta \\text{EN} \\approx 3.00$\n\nOrder: **$\\ce{N2 < SO2 \\approx ClF3 < K2O < LiF}$** (NCERT Exercise: $\\ce{N2 < SO2 < ClF3 < K2O < LiF}$).",
      "trap": "$\\ce{N2}$ is always first (zero $\\Delta\\text{EN}$) and $\\ce{LiF}$ is last (largest $\\Delta\\text{EN}$ here).",
      "id": "chem-13-025"
    },
    {
      "type": "problem",
      "q": "Calculate the **percentage ionic character** of $\\ce{HCl}$ given $\\mu_{\\text{obs}} = 1.03\\,\\text{D}$ and bond length $d = 1.275\\,\\text{\\AA}$.",
      "a": "For 100% ionic $\\ce{H+Cl-}$:\n$$\\mu_{\\text{ionic}} = q \\times d = (4.8 \\times 10^{-10}\\,\\text{esu})(1.275 \\times 10^{-8}\\,\\text{cm}) = 6.12 \\times 10^{-18}\\,\\text{esu}\\cdot\\text{cm} = 6.12\\,\\text{D}$$\n$$\\text{\\% Ionic character} = \\frac{1.03}{6.12} \\times 100 \\approx \\mathbf{16.8\\%}$$",
      "trap": "Keep $q = 4.8 \\times 10^{-10}\\,\\text{esu}$ and $d$ in cm ($1\\,\\text{\\AA} = 10^{-8}\\,\\text{cm}$), then divide by $10^{-18}$ to get Debye directly!",
      "id": "chem-13-026"
    },
    {
      "type": "concept",
      "q": "How does **dipole moment** distinguish *ortho*, *meta*, and *para* disubstituted benzenes (with identical groups $X$)?",
      "a": "By vector addition of two equal bond dipoles $\\mu_1$ at angle $\\theta$:\n$$\\mu_{\\text{net}} = 2\\mu_1\\cos(\\theta/2)$$\n- **Ortho ($\\theta = 60^\\circ$):** $\\mu = \\sqrt{3}\\,\\mu_1$ (largest)\n- **Meta ($\\theta = 120^\\circ$):** $\\mu = \\mu_1$\n- **Para ($\\theta = 180^\\circ$):** $\\mu = 0$ (if groups are linear/symmetric like $-\\ce{Cl}, -\\ce{CH3}, -\\ce{NO2}$).",
      "trap": "Exception: $p$-dihydroxybenzene (hydroquinone) and $p$-dimethoxybenzene have NON-ZERO dipole moment because $-\\ce{OH}$ and $-\\ce{OCH3}$ are bent and rotate freely!",
      "id": "chem-13-027"
    },
    {
      "type": "problem",
      "q": "Which of $\\ce{CO2, HI, H2O, SO2}$ has the **highest dipole moment**? (NCERT Exemplar Q2)",
      "a": "- $\\ce{CO2}$: $0\\,\\text{D}$ (linear)\n- $\\ce{HI}$: $0.38\\,\\text{D}$\n- $\\ce{SO2}$: $1.62\\,\\text{D}$\n- $\\ce{H2O}$: **$1.85\\,\\text{D}$** (bent $104.5^\\circ$ with large $\\Delta\\text{EN}$ between O and H).\n\nAnswer: **$\\ce{H2O}$**.",
      "trap": "Even though $\\ce{SO2}$ is bent, O–H has a much larger electronegativity difference and two lone pairs reinforcing the vector.",
      "id": "chem-13-028"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (1 Feb S1)",
      "q": "For the isoelectronic species $\\ce{F-, Ne, Na+}$, what primarily governs their **ionic/atomic size**?",
      "a": "All three have identical $1s^2 2s^2 2p^6$ configuration (same $n$, same shielding), so their size is controlled by **nuclear charge ($Z$)**:\n$$r(\\ce{F-}) > r(\\ce{Ne}) > r(\\ce{Na+})$$ Higher $Z$ pulls the same 10 electrons closer.",
      "trap": "Isoelectronic species = same shell & same electron count, so size $\\propto 1/Z$.",
      "id": "chem-13-029"
    },
    {
      "type": "trap",
      "q": "Why is the **melting point** of $\\ce{LiCl}$ ($605^\\circ\\text{C}$) lower than $\\ce{NaCl}$ ($801^\\circ\\text{C}$), and why is $\\ce{BeCl2}$ covalent while $\\ce{BaCl2}$ is ionic?",
      "a": "By **Fajans' rules**, very small cations ($\\ce{Li+}, \\ce{Be^{2+}}$) have high charge density ($q/r$) and strongly polarise $\\ce{Cl-}$, introducing significant **covalent character**, which lowers the melting point and increases solubility in organic solvents.",
      "trap": "Don't apply lattice energy blindly to $\\ce{LiCl}$ vs $\\ce{NaCl}$ — covalent polarisation dominates for $\\ce{LiCl}$ and $\\ce{BeCl2}$!",
      "id": "chem-13-030"
    },
    {
      "type": "formula",
      "q": "How is **Resonance Bond Order** calculated for polyatomic oxyanions like $\\ce{CO3^{2-}}$, $\\ce{NO3-}$, $\\ce{SO4^{2-}}$, $\\ce{PO4^{3-}}$, and $\\ce{ClO4-}$?",
      "a": "$$\\text{Bond Order} = \\frac{\\text{Total bonds between central atom and all O atoms}}{\\text{Number of } \\sigma\\text{-bonded O atoms}}$$\n- $\\ce{CO3^{2-}}, \\ce{NO3-}$: $4/3 = 1.33$\n- $\\ce{PO4^{3-}}$: $5/4 = 1.25$\n- $\\ce{SO4^{2-}}$: $6/4 = 1.50$\n- $\\ce{ClO4-}$: $7/4 = 1.75$",
      "trap": "Higher bond order $\\implies$ shorter bond length and higher bond enthalpy: $\\text{Cl–O in }\\ce{ClO4-} < \\text{S–O in }\\ce{SO4^{2-}} < \\text{P–O in }\\ce{PO4^{3-}}$. ",
      "id": "chem-13-031"
    },
    {
      "type": "concept",
      "q": "What are the key rules of **Resonance** in NCERT Chemical Bonding?",
      "a": "1. Canonical structures differ ONLY in the **position of electrons**, never the position of nuclei (atoms).\n2. All canonical forms must have the **same number of unpaired electrons**.\n3. The **resonance hybrid** is always lower in energy (more stable) than every individual canonical form.\n4. In $\\ce{O3}$ and $\\ce{CO3^{2-}}$, all bond lengths are **identical** and intermediate between single and double bonds.",
      "trap": "Canonical structures are hypothetical; the molecule does NOT oscillate rapidly between them — it exists solely as the single resonance hybrid.",
      "id": "chem-13-032"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (24 Jan S2)",
      "q": "Evaluate:\n**Statement I:** All O–O bond lengths in $\\ce{O3}$ are equal, longer than a double bond ($121\\,\\text{pm}$) and shorter than a single bond ($148\\,\\text{pm}$).\n**Statement II:** Strong lone pair–lone pair repulsion between oxygen atoms is solely responsible for this bond-length pattern.",
      "a": "- **Statement I is TRUE:** Experimental O–O length in $\\ce{O3}$ is $128\\,\\text{pm}$ (bond order $= 1.5$), between $121\\,\\text{pm}$ and $148\\,\\text{pm}$.\n- **Statement II is FALSE:** Equal intermediate bond lengths arise from **resonance** between the two equivalent canonical forms, NOT lone-pair repulsion.\n\nAnswer: **Statement I is true, Statement II is false**.",
      "trap": "Whenever a question cites equal intermediate bond lengths in $\\ce{O3}$, $\\ce{CO3^{2-}}$, $\\ce{NO3-}$, or benzene, the cause is always **resonance**.",
      "id": "chem-13-033"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (21 Jan S2)",
      "q": "Arrange the bonds in **increasing order of covalent bond length**: (A) $\\ce{C-H}$, (B) $\\ce{C-O}$, (C) $\\ce{C=O}$, (D) $\\ce{C#N}$.",
      "a": "Recall NCERT bond lengths:\n- $\\ce{C-H} \\approx 107\\,\\text{pm}$ (smallest because H has tiny covalent radius $37\\,\\text{pm}$)\n- $\\ce{C#N} \\approx 116\\,\\text{pm}$ (triple bond)\n- $\\ce{C=O} \\approx 121\\,\\text{pm}$ (double bond)\n- $\\ce{C-O} \\approx 143\\,\\text{pm}$ (single bond)\n\nIncreasing order: **A < D < C < B** ($\\ce{C-H < C#N < C=O < C-O}$).",
      "trap": "Many students mistakenly put $\\ce{C#N}$ shorter than $\\ce{C-H}$ — hydrogen's tiny $1s$ radius makes $\\ce{C-H}$ ($107\\,\\text{pm}$) shorter than even a triple bond between 2nd-period atoms!",
      "id": "chem-13-034"
    },
    {
      "type": "concept",
      "q": "State the **Average Bond Enthalpy** concept using $\\ce{H2O}$ as an example (NCERT Exemplar Q59).",
      "a": "Breaking the two $\\ce{O-H}$ bonds in $\\ce{H2O}$ requires **different** energies because the electronic environment changes after the first bond breaks:\n- $\\ce{H2O(g) -> H(g) + OH(g)}$: $\\Delta H_1 = 502\\,\\text{kJ mol}^{-1}$\n- $\\ce{OH(g) -> H(g) + O(g)}$: $\\Delta H_2 = 427\\,\\text{kJ mol}^{-1}$\n- Average $\\ce{O-H}$ bond enthalpy $= \\frac{502 + 427}{2} = \\mathbf{464.5\\,\\text{kJ mol}^{-1}}$.",
      "trap": "Successive bond dissociation enthalpies in polyatomic molecules ($\\ce{H2O, CH4, NH3}$) are NEVER equal!",
      "id": "chem-13-035"
    },
    {
      "type": "trap",
      "q": "Why is the bond dissociation enthalpy of $\\ce{F2}$ ($159\\,\\text{kJ/mol}$) anomalously lower than $\\ce{Cl2}$ ($242\\,\\text{kJ/mol}$) and $\\ce{Br2}$ ($193\\,\\text{kJ/mol}$)?",
      "a": "Due to the very small size of fluorine atoms, the three non-bonding lone pairs on each F atom experience severe **inter-electronic (lp–lp) repulsion** across the short F–F bond, weakening it.\nTrue order: $$\\ce{Cl2 > Br2 > F2 > I2}$$",
      "trap": "Similarly, single bonds $\\ce{O-O}$ and $\\ce{N-N}$ are weaker than $\\ce{S-S}$ and $\\ce{P-P}$ respectively for the exact same lone-pair repulsion reason!",
      "id": "chem-13-036"
    },
    {
      "type": "concept",
      "q": "Compare the bond angles of **$\\ce{OF2}$, $\\ce{H2O}$, and $\\ce{Cl2O}$** and explain using electronegativity & steric effects.",
      "a": "All three have $sp^3$ central O with 2 lone pairs:\n- **$\\ce{OF2}$:** $\\approx 103^\\circ$ (highly electronegative F pulls bond pairs away from O, reducing bp–bp repulsion).\n- **$\\ce{H2O}$:** $104.5^\\circ$.\n- **$\\ce{Cl2O}$:** $\\approx 110.9^\\circ$ (bulky Cl atoms experience strong steric repulsion and back-bonding, opening the angle beyond $109.5^\\circ$!).\n\nTrue order: $$\\ce{Cl2O > H2O > OF2}$$",
      "trap": "Remember $\\ce{Cl2O}$ ($110.9^\\circ$) is GREATER than the ideal tetrahedral angle $109.5^\\circ$ due to Cl–Cl steric repulsion!",
      "id": "chem-13-037"
    },
    {
      "type": "concept",
      "q": "Compare the bond angles of **$\\ce{NH3}$, $\\ce{PH3}$, $\\ce{AsH3}$, $\\ce{SbH3}$** and **$\\ce{H2O}$, $\\ce{H2S}$, $\\ce{H2Se}$, $\\ce{H2Te}$** (Drago's Rule).",
      "a": "- Group 15: $\\ce{NH3}$ ($107^\\circ$) $\\gg$ $\\ce{PH3}$ ($93.5^\\circ$) > $\\ce{AsH3}$ ($91.8^\\circ$) > $\\ce{SbH3}$ ($91.3^\\circ$).\n- Group 16: $\\ce{H2O}$ ($104.5^\\circ$) $\\gg$ $\\ce{H2S}$ ($92.1^\\circ$) > $\\ce{H2Se}$ ($91^\\circ$) > $\\ce{H2Te}$ ($90^\\circ$).\nBy **Drago's rule**, 3rd-period+ hydrides with low-EN substituents ($\\text{EN} \\le 2.5$) undergo almost **no hybridisation** — they bond using nearly pure $p$-orbitals ($\\approx 90^\\circ$), while the lone pair stays in the spherical $ns$ orbital.",
      "trap": "Because the lone pair of $\\ce{PH3}$ is in a nearly pure $3s$ orbital (non-directional), $\\ce{PH3}$ is a much weaker Lewis base than $\\ce{NH3}$.",
      "id": "chem-13-038"
    },
    {
      "type": "concept",
      "q": "Compare the bond angles of **$\\ce{H2O}$ ($104.5^\\circ$) vs $\\ce{(CH3)2O}$ ($111.7^\\circ$)** (NCERT Exemplar Q37).",
      "a": "Dimethyl ether $\\ce{(CH3)2O}$ has a **larger** bond angle ($111.7^\\circ$) than water ($104.5^\\circ$) because the bulky $-\\ce{CH3}$ groups experience stronger **steric (bp–bp) repulsion** than tiny H atoms, opening the $\\ce{C-O-C}$ angle beyond $109.5^\\circ$.",
      "trap": "Bulky substituents on O or N ($-\\ce{CH3}$, $-\\ce{Cl}$) widen the bond angle relative to H.",
      "id": "chem-13-039"
    },
    {
      "type": "problem",
      "q": "Compare the **$\\ce{C-O}$ bond lengths** in $\\ce{CO}$, $\\ce{CO2}$, $\\ce{CO3^{2-}}$, and $\\ce{CH3OH}$.",
      "a": "Bond orders:\n- $\\ce{CO}$: $\\text{BO} = 3.0$ (shortest, $113\\,\\text{pm}$)\n- $\\ce{CO2}$: $\\text{BO} = 2.0$ ($116\\,\\text{pm}$)\n- $\\ce{CO3^{2-}}$: $\\text{BO} = 1.33$ ($129\\,\\text{pm}$)\n- $\\ce{CH3OH}$: $\\text{BO} = 1.0$ (longest, $143\\,\\text{pm}$)\n\nIncreasing bond length: **$\\ce{CO < CO2 < CO3^{2-} < CH3OH}$**.",
      "trap": "Bond length is strictly inversely related to bond order for bonds between the same pair of atoms.",
      "id": "chem-13-040"
    },
    {
      "type": "problem",
      "q": "Compare the **$\\ce{N-O}$ bond angles** in $\\ce{NO2+}$, $\\ce{NO2}$, and $\\ce{NO2-}$.",
      "a": "- **$\\ce{NO2+}$:** $sp$ linear, 0 lp $\\implies \\mathbf{180^\\circ}$.\n- **$\\ce{NO2}$:** $sp^2$ with **1 odd electron** (less repulsive than a full lone pair) $\\implies \\mathbf{134^\\circ}$.\n- **$\\ce{NO2-}$:** $sp^2$ with **1 full lone pair** (stronger lp–bp repulsion) $\\implies \\mathbf{115^\\circ}$.\n\nOrder: **$\\ce{NO2+ (180^\\circ) > NO2 (134^\\circ) > NO2- (115^\\circ)}$**.",
      "trap": "An unpaired electron exerts LESS repulsion than a lone pair, so $\\ce{NO2}$ has a wider angle than $120^\\circ$ ($134^\\circ$) while $\\ce{NO2-}$ is compressed below $120^\\circ$ ($115^\\circ$).",
      "id": "chem-13-041"
    },
    {
      "type": "problem",
      "q": "Which of $\\ce{XeF4, BF4-, C2H4, SiF4}$ does **NOT** have all bond lengths equal? (NCERT Exemplar Q10)",
      "a": "- $\\ce{XeF4}$: 4 equal Xe–F bonds (square planar).\n- $\\ce{BF4-}$ & $\\ce{SiF4}$: 4 equal bonds (regular tetrahedral).\n- **$\\ce{C2H4}$:** has one $\\ce{C=C}$ double bond ($134\\,\\text{pm}$) and four $\\ce{C-H}$ single bonds ($108\\,\\text{pm}$).\n\nAnswer: **$\\ce{C2H4}$**.",
      "trap": "Also check $sp^3d$ molecules like $\\ce{PCl5}$ and $\\ce{SF4}$ — their axial bonds are longer than their equatorial bonds!",
      "id": "chem-13-042"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (28 Jan S1)",
      "q": "How many species among $\\ce{BF4-, SiF4, XeF4, SF4}$ have **unequal E–F bond lengths**?",
      "a": "- $\\ce{BF4-}$ (tetrahedral): all 4 equal.\n- $\\ce{SiF4}$ (tetrahedral): all 4 equal.\n- $\\ce{XeF4}$ (square planar, 2 axial lp): all 4 equatorial Xe–F bonds equal.\n- **$\\ce{SF4}$** ($sp^3d$, see-saw): 2 axial S–F bonds (longer, $165\\,\\text{pm}$) and 2 equatorial S–F bonds (shorter, $155\\,\\text{pm}$).\n\nAnswer: **$1$** (only $\\ce{SF4}$).",
      "trap": "In $sp^3d$ trigonal bipyramidal geometry, axial bonds experience three $90^\\circ$ repulsions while equatorial bonds experience only two, making axial bonds longer!",
      "id": "chem-13-043"
    },
    {
      "type": "concept",
      "q": "Why are **axial bonds longer than equatorial bonds** in $\\ce{PCl5}$ and $\\ce{SF4}$, whereas **axial bonds are shorter** in $\\ce{IF7}$?",
      "a": "- In **$sp^3d$ (TBP)** ($\\ce{PCl5, SF4}$): each axial bond suffers **three $90^\\circ$ repulsions** vs only **two $90^\\circ$** for equatorial bonds $\\implies$ axial bonds are **longer & weaker** ($d_{\\text{ax}} > d_{\\text{eq}}$).\n- In **$sp^3d^3$ (PBP)** ($\\ce{IF7}$): the 5 equatorial bonds lie at $72^\\circ$ (severe crowding) while the 2 axial bonds are at $90^\\circ$ $\\implies$ **equatorial bonds are longer** ($d_{\\text{eq}} > d_{\\text{ax}}$).",
      "trap": "In $\\ce{PCl5}$, axial P–Cl ($240\\,\\text{pm}$) > equatorial P–Cl ($202\\,\\text{pm}$); in $\\ce{IF7}$, the reverse holds!",
      "id": "chem-13-044"
    },
    {
      "type": "formula",
      "q": "Give the fast **Steric Number ($H$)** formula to predict hybridisation and VSEPR electron geometry.",
      "a": "$$H = \\frac{1}{2}\\left(V + M - C + A\\right)$$ where $V$ = central atom valence $e^-$, $M$ = number of monovalent atoms ($\\ce{H, F, Cl, Br, I}$), $C$ = cationic charge, $A$ = anionic charge.\n- $H=2$: $sp$ (Linear) · $H=3$: $sp^2$ (Trig. planar) · $H=4$: $sp^3$ (Tetrahedral)\n- $H=5$: $sp^3d$ (TBP) · $H=6$: $sp^3d^2$ (Octahedral) · $H=7$: $sp^3d^3$ (PBP)\n- Lone pairs $= H - (\\text{total attached atoms})$.",
      "trap": "Divalent atoms like O and S are NOT counted in $M$ (set $M=0$ for O), because they form $\\sigma+\\pi$ bonds without adding extra valence electrons to the steric number.",
      "id": "chem-13-045"
    },
    {
      "type": "concept",
      "q": "State the **VSEPR repulsion order** and **Bent's Rule** for $sp^3d$ (trigonal bipyramidal) molecules.",
      "a": "1. **Repulsion order:** $\\text{lp–lp} > \\text{lp–bp} > \\text{bp–bp}$.\n2. **In $sp^3d$ (TBP):** Lone pairs and $\\pi$-bonds ALWAYS occupy **equatorial positions** (more $s$-character, fewer $90^\\circ$ interactions).\n3. **Bent's Rule:** More **electronegative** substituents prefer hybrid orbitals with **less $s$-character** (axial positions in TBP, e.g., F takes axial sites in $\\ce{PCl3F2}$).",
      "trap": "In $\\ce{PCl3F2}$, both F atoms go AXIAL and the three Cl atoms go EQUATORIAL, making $\\ce{PCl3F2}$ completely non-polar ($\\mu = 0$)!",
      "id": "chem-13-046"
    },
    {
      "type": "diagram",
      "q": "Explain why $\\ce{ClF3}$ adopts a **bent T-shape** with **both lone pairs in equatorial positions**.",
      "a": "Central Cl has steric number $H = \\frac{7+3}{2} = 5$ ($sp^3d$, 3 bp + 2 lp):\n- Placing both lone pairs **equatorially** gives **0** lp–lp $90^\\circ$ repulsions and **4** lp–bp $90^\\circ$ repulsions (minimum repulsion).\n- Placing them axially or axial+equatorial creates severe $90^\\circ$ lp–lp or 6 lp–bp repulsions.\n- Result: **Bent T-shape** with $\\angle\\text{F}_{\\text{ax}}\\text{–Cl–F}_{\\text{eq}} \\approx 87.5^\\circ$.",
      "diagramSvg": "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" class=\"w-full max-w-sm mx-auto\">\n  <rect x=\"4\" y=\"4\" width=\"352\" height=\"182\" rx=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.16\"/>\n  <text x=\"180\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"currentColor\">ClF₃ (sp³d) — Equatorial Lone Pairs (Bent T-Shape)</text>\n  <line x1=\"150\" y1=\"98\" x2=\"150\" y2=\"46\" stroke=\"#d98a2b\" stroke-width=\"2.5\"/>\n  <line x1=\"150\" y1=\"98\" x2=\"150\" y2=\"152\" stroke=\"#d98a2b\" stroke-width=\"2.5\"/>\n  <line x1=\"150\" y1=\"98\" x2=\"215\" y2=\"98\" stroke=\"#d98a2b\" stroke-width=\"2.5\"/>\n  <ellipse cx=\"110\" cy=\"76\" rx=\"22\" ry=\"11\" transform=\"rotate(30 110 76)\" fill=\"#d45b72\" fill-opacity=\"0.22\" stroke=\"#d45b72\" stroke-width=\"1.5\"/>\n  <ellipse cx=\"110\" cy=\"120\" rx=\"22\" ry=\"11\" transform=\"rotate(-30 110 120)\" fill=\"#d45b72\" fill-opacity=\"0.22\" stroke=\"#d45b72\" stroke-width=\"1.5\"/>\n  <circle cx=\"105\" cy=\"73\" r=\"2.2\" fill=\"#d45b72\"/><circle cx=\"113\" cy=\"78\" r=\"2.2\" fill=\"#d45b72\"/>\n  <circle cx=\"105\" cy=\"123\" r=\"2.2\" fill=\"#d45b72\"/><circle cx=\"113\" cy=\"118\" r=\"2.2\" fill=\"#d45b72\"/>\n  <circle cx=\"150\" cy=\"98\" r=\"14\" fill=\"#1b1e2a\" stroke=\"#d98a2b\" stroke-width=\"2\"/>\n  <text x=\"150\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#f8fafc\">Cl</text>\n  <circle cx=\"150\" cy=\"44\" r=\"11\" fill=\"#3d9970\"/><text x=\"150\" y=\"48\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">F</text>\n  <circle cx=\"150\" cy=\"154\" r=\"11\" fill=\"#3d9970\"/><text x=\"150\" y=\"158\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">F</text>\n  <circle cx=\"218\" cy=\"98\" r=\"11\" fill=\"#3d9970\"/><text x=\"218\" y=\"102\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">F</text>\n  <text x=\"242\" y=\"64\" font-size=\"10\" fill=\"currentColor\" opacity=\"0.85\">2 eq. lone pairs</text>\n  <text x=\"242\" y=\"80\" font-size=\"10\" fill=\"currentColor\" opacity=\"0.85\">0 × 90° lp–lp</text>\n  <text x=\"242\" y=\"96\" font-size=\"10\" fill=\"currentColor\" opacity=\"0.85\">∠F_ax–Cl–F_eq ≈ 87.5°</text>\n  <text x=\"242\" y=\"114\" font-size=\"10\" fill=\"#d45b72\" font-weight=\"600\">Axial F longer than eq. F</text>\n</svg>",
      "trap": "Never place lone pairs axially in $sp^3d$ — that is a classic JEE Main statement trap (asked in 4 Apr 2025 Shift 2!).",
      "id": "chem-13-047"
    },
    {
      "type": "concept",
      "q": "List all **VSEPR molecular shapes** for steric number $H = 5$ ($sp^3d$) and $H = 6$ ($sp^3d^2$).",
      "a": "**$H = 5$ ($sp^3d$):**\n- 5 bp + 0 lp: Trigonal bipyramidal ($\\ce{PCl5, PF5}$)\n- 4 bp + 1 lp: See-saw ($\\ce{SF4, XeO2F2, IF4+}$)\n- 3 bp + 2 lp: Bent T-shape ($\\ce{ClF3, BrF3, IF3}$)\n- 2 bp + 3 lp: Linear ($\\ce{XeF2, I3-, ICl2-, IBr2-}$)\n\n**$H = 6$ ($sp^3d^2$):**\n- 6 bp + 0 lp: Octahedral ($\\ce{SF6, XeO6^{4-}}$)\n- 5 bp + 1 lp: Square pyramidal ($\\ce{BrF5, IF5, XeOF4}$)\n- 4 bp + 2 lp: Square planar ($\\ce{XeF4, ICl4-, BrF4-}$)",
      "trap": "In $sp^3d^2$ with 2 lone pairs ($\\ce{XeF4, ICl4-}$), the two lone pairs sit $180^\\circ$ apart (trans) to minimise lp–lp repulsion, giving a flat **square planar** shape.",
      "id": "chem-13-048"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (29 Jan S1)",
      "q": "Find the number of compounds with **exactly one lone pair** on the central atom: $\\ce{O3, H2O, SF4, ClF3, NH3, BrF5, XeF4}$.",
      "a": "Count central lone pairs:\n- $\\ce{O3}$: **1** · $\\ce{H2O}$: 2 · $\\ce{SF4}$: **1** · $\\ce{ClF3}$: 2 · $\\ce{NH3}$: **1** · $\\ce{BrF5}$: **1** · $\\ce{XeF4}$: 2.\n\nSpecies with 1 lone pair: $\\ce{O3, SF4, NH3, BrF5}$ $\\implies$ **$4$**.",
      "trap": "Do not forget central O in ozone ($\\ce{O3}$) has 1 lone pair ($H = 3$, 2 bp + 1 lp, bent).",
      "id": "chem-13-049"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (30 Jan S1)",
      "q": "Match the molecules with their VSEPR shapes: A. $\\ce{BrF5}$, B. $\\ce{H2O}$, C. $\\ce{ClF3}$, D. $\\ce{SF4}$.",
      "a": "- **$\\ce{BrF5}$** (5 bp + 1 lp, $sp^3d^2$): **Square pyramidal**\n- **$\\ce{H2O}$** (2 bp + 2 lp, $sp^3$): **Bent (V-shaped)**\n- **$\\ce{ClF3}$** (3 bp + 2 lp, $sp^3d$): **T-shape**\n- **$\\ce{SF4}$** (4 bp + 1 lp, $sp^3d$): **See-saw**",
      "trap": "$\\ce{BrF5}$ is square pyramidal (1 lp), whereas $\\ce{PF5}$ is trigonal bipyramidal (0 lp).",
      "id": "chem-13-050"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (30 Jan S1)",
      "q": "Aluminium chloride ($\\ce{AlCl3}$) in **acidified aqueous solution** forms an ion having what geometry?",
      "a": "In acidified water, $\\ce{AlCl3}$ hydrolyses/hydrates to form the hexaaqua complex ion $[\\ce{Al(H2O)6}]^{3+}$ ($sp^3d^2$, 6 bond pairs, 0 lone pairs), which has **octahedral** geometry.",
      "trap": "In strongly alkaline $\\ce{NaOH}$ solution, $\\ce{Al}$ forms tetrahedral $[\\ce{Al(OH)4}]^-$ (NOT $[\\ce{Al(OH)6}]^{3-}$ — tested in JEE Main 5 Apr 2026 S2!).",
      "id": "chem-13-051"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (30 Jan S2)",
      "q": "Identify the molecule/ion with **square pyramidal** shape among $[\\ce{Ni(CN)4}]^{2-}$, $\\ce{PCl5}$, $\\ce{BrF5}$, and $\\ce{PF5}$.",
      "a": "- $[\\ce{Ni(CN)4}]^{2-}$: $dsp^2$, square planar.\n- $\\ce{PCl5}$, $\\ce{PF5}$: $sp^3d$ (5 bp + 0 lp), trigonal bipyramidal.\n- **$\\ce{BrF5}$:** $sp^3d^2$ (5 bp + 1 lp), **square pyramidal**.\n\nAnswer: **$\\ce{BrF5}$**.",
      "trap": "Always check whether the 5-coordinate species has 0 lone pairs (TBP) or 1 lone pair (square pyramidal).",
      "id": "chem-13-052"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (1 Feb S1)",
      "q": "Count the number of molecules/ions having **trigonal bipyramidal** shape: $\\ce{PF5, BrF5, PCl5, [PtCl4]^{2-}, BF3, Fe(CO)5}$.",
      "a": "- **TBP (3):** $\\ce{PF5}$ ($sp^3d$), $\\ce{PCl5}$ ($sp^3d$), $\\ce{Fe(CO)5}$ ($dsp^3$).\n- Others: $\\ce{BrF5}$ (sq. pyramidal), $[\\ce{PtCl4}]^{2-}$ (sq. planar), $\\ce{BF3}$ (trig. planar).\n\nAnswer: **$3$**.",
      "trap": "Include $\\ce{Fe(CO)5}$: iron(0) is $d^8$ with 5 strong-field CO ligands $\\implies dsp^3$ trigonal bipyramidal.",
      "id": "chem-13-053"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (6 Apr S1)",
      "q": "Match the species with their shapes: A. $\\ce{SF4}$, B. $\\ce{BrF3}$, C. $\\ce{BrO3-}$, D. $\\ce{NH4+}$.",
      "a": "- **$\\ce{SF4}$** (4 bp + 1 lp): **See-saw**\n- **$\\ce{BrF3}$** (3 bp + 2 lp): **Bent T-shape**\n- **$\\ce{BrO3-}$** ($H = \\frac{7+0+1}{2} = 4$, 3 bp + 1 lp): **Trigonal pyramidal**\n- **$\\ce{NH4+}$** (4 bp + 0 lp): **Tetrahedral**",
      "trap": "$\\ce{BrO3-}$ and $\\ce{ClO3-}$ are $sp^3$ trigonal pyramidal (1 lone pair), NOT trigonal planar like $\\ce{NO3-}$ or $\\ce{CO3^{2-}}$. ",
      "id": "chem-13-054"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (22 Jan S1)",
      "q": "Count the number of **linear** molecules/ions among: $\\ce{XeF2, I3-, C3O2, I3+, CO2, SO2, BeCl2, O3}$.",
      "a": "Check each:\n- **Linear:** $\\ce{XeF2}$ ($sp^3d$, 3 lp), $\\ce{I3-}$ ($sp^3d$, 3 lp), $\\ce{C3O2}$ ($\\ce{O=C=C=C=O}$, all C $sp$), $\\ce{CO2}$ ($sp$), $\\ce{BeCl2}$ ($sp$) $\\rightarrow$ **$5$** (note: in 22 Jan 2025 S1, $\\ce{I3+}$ is bent $sp^3$ with 2 lp, $\\ce{SO2}$ is bent $sp^2$, $\\ce{O3}$ is bent $sp^2$; some keys counted 5, check exact species!).\n\nClearly linear: **$\\ce{XeF2, I3-, C3O2, CO2, BeCl2}$** (5).",
      "trap": "$\\ce{I3-}$ is **linear** ($sp^3d$, 3 lp), whereas **$\\ce{I3+}$ is BENT** ($sp^3$, 2 lp, like $\\ce{H2O}$)!",
      "id": "chem-13-055"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (28 Jan S1)",
      "q": "Let $n$ be the number of **equatorial lone pairs** in the most stable structure of $\\ce{ClF3}$. Which ions among $\\ce{V^{3+}, Ti^{3+}, Cu^{2+}, Ni^{2+}, Ti^{2+}}$ have $n$ unpaired electrons?",
      "a": "In $\\ce{ClF3}$ ($sp^3d$, 3 bp + 2 lp), both lone pairs sit equatorially $\\implies n = 2$.\nCount unpaired $d$-electrons:\n- $\\ce{V^{3+}}$ ($3d^2$): **2**\n- $\\ce{Ti^{3+}}$ ($3d^1$): 1\n- $\\ce{Cu^{2+}}$ ($3d^9$): 1\n- $\\ce{Ni^{2+}}$ ($3d^8$): **2**\n- $\\ce{Ti^{2+}}$ ($3d^2$): **2**\n\nAnswer: **$\\ce{V^{3+}, Ni^{2+}, Ti^{2+}}$**.",
      "trap": "Classic cross-chapter JEE Main question linking VSEPR equatorial lone pairs with $d$-block unpaired electron counts!",
      "id": "chem-13-056"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (28 Jan S1)",
      "q": "Identify the pair of molecules having **square pyramidal** geometry among: (A) $\\ce{BrF5, PCl5}$, (B) $\\ce{BrF5, SbF5}$, (C) $\\ce{BrF5, XeOF4}$, (D) $\\ce{XeOF4, SbF5}$.",
      "a": "- $\\ce{BrF5}$: $sp^3d^2$, 5 bp + 1 lp $\\implies$ **square pyramidal**.\n- $\\ce{XeOF4}$: $H = \\frac{8+4}{2} = 6$ ($sp^3d^2$), 5 bp + 1 lp $\\implies$ **square pyramidal**.\n- $\\ce{PCl5}$ & $\\ce{SbF5}$: $sp^3d$, 5 bp + 0 lp $\\implies$ trigonal bipyramidal.\n\nAnswer: **$\\ce{BrF5}$ and $\\ce{XeOF4}$**.",
      "trap": "Remember the famous square-pyramidal trio: $\\ce{BrF5}$, $\\ce{IF5}$, and $\\ce{XeOF4}$.",
      "id": "chem-13-057"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (2 Apr S1)",
      "q": "Among $\\ce{SO2, NF3, NH3, XeF2, ClF3, SF4}$, find the molecule with **non-zero dipole moment** and the **highest number of lone pairs on the central atom**, and state its hybridisation.",
      "a": "Check polar ($\\mu \\ne 0$) species and central lone pairs:\n- $\\ce{XeF2}$: 3 lp, BUT linear $\\implies \\mu = 0$ (excluded!).\n- $\\ce{SO2}$: 1 lp ($\\mu \\ne 0$).\n- $\\ce{NF3, NH3}$: 1 lp ($\\mu \\ne 0$).\n- $\\ce{SF4}$: 1 lp ($\\mu \\ne 0$).\n- **$\\ce{ClF3}$:** **2 lp** on central Cl, bent T-shape ($\\mu \\ne 0$), hybridisation **$sp^3d$**.\n\nAnswer: **$\\ce{ClF3}$, $sp^3d$**.",
      "trap": "Watch the condition '$\\mu \\ne 0$' — it eliminates $\\ce{XeF2}$ (3 lone pairs, $\\mu = 0$)!",
      "id": "chem-13-058"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (2 Apr S1)",
      "q": "A molecule $AX_4Y$ contains only $p$-block elements. $A$ is the rarest non-radioactive monoatomic element of its group; $X$ and $Y$ have the 1st and 2nd highest electronegativity values. Find the shape of $AX_4Y$.",
      "a": "- Rarest stable noble gas ($A$) = **Xe** (Rn is radioactive).\n- 1st highest EN ($X$) = **F**; 2nd highest EN ($Y$) = **O**.\n- Molecule $= \\ce{XeOF4}$: $H = \\frac{8+4}{2} = 6$ ($sp^3d^2$), 5 bp + 1 lp.\n\nShape: **Square pyramidal**.",
      "trap": "Remember: Rn is radioactive, so the rarest non-radioactive noble gas is **Xenon (Xe)**.",
      "id": "chem-13-059"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (2 Apr S2)",
      "q": "Which molecule among $\\ce{SF4, IF5, PCl5, BrF3}$ has (a) $sp^3d$ hybridisation, (b) unequal bond lengths, and (c) **one** lone pair on the central atom?",
      "a": "- $\\ce{PCl5}$: $sp^3d$, unequal lengths, 0 lp (fails c).\n- $\\ce{IF5}$: $sp^3d^2$ (fails a).\n- $\\ce{BrF3}$: $sp^3d$, 2 lp.\n- **$\\ce{SF4}$:** $sp^3d$, see-saw with $d_{\\text{ax}} > d_{\\text{eq}}$, 1 lone pair.\n\nAnswer: **$\\ce{SF4}$**.",
      "trap": "$\\ce{SF4}$ is the textbook $sp^3d$ molecule with 1 lone pair and two distinct S–F bond lengths.",
      "id": "chem-13-060"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (7 Apr S1)",
      "q": "Match each species with its **(bond pairs : lone pairs)** on the central atom: A. $\\ce{ICl2-}$, B. $\\ce{H2O}$, C. $\\ce{SO2}$, D. $\\ce{XeF4}$.",
      "a": "- **$\\ce{ICl2-}$:** $H = \\frac{7+2+1}{2} = 5 \\implies$ **2 : 3** (linear)\n- **$\\ce{H2O}$:** $H = 4 \\implies$ **2 : 2** (bent)\n- **$\\ce{SO2}$:** $H = 3$ (2 double bonds = 4 shared pairs, or 2 $\\sigma$ + 1 lp) $\\implies$ **4 : 1** (in NTA's total bond-pair count) / 2 $\\sigma$ : 1 lp\n- **$\\ce{XeF4}$:** $H = 6 \\implies$ **4 : 2** (square planar)",
      "trap": "Notice how NTA sometimes counts total bond pairs (including $\\pi$ bonds, giving 4:1 for $\\ce{SO2}$), while $\\sigma$-domains give 2:1.",
      "id": "chem-13-061"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (24 Jan S1)",
      "q": "Which of the following combinations are **correct**?\nA. $\\ce{IF3} \\to$ T-shaped ($sp^3d$)\nB. $\\ce{IF5} \\to$ Square pyramidal ($sp^3d^2$)\nC. $\\ce{IF7} \\to$ Pentagonal bipyramidal ($sp^3d^3$)\nD. $\\ce{ClO4-} \\to$ Square planar ($sp^2d$)",
      "a": "- **A, B, C** are all **correct** ($\\ce{IF3}$: 3 bp+2 lp; $\\ce{IF5}$: 5 bp+1 lp; $\\ce{IF7}$: 7 bp+0 lp).\n- **D is INCORRECT:** $\\ce{ClO4-}$ has $H = \\frac{7+0+1}{2} = 4$ ($sp^3$, 0 lp) $\\implies$ **tetrahedral**, NOT square planar.\n\nAnswer: **A, B, C only**.",
      "trap": "Interhalogen series $\\ce{IF3, IF5, IF7}$ steps cleanly through $sp^3d \\to sp^3d^2 \\to sp^3d^3$.",
      "id": "chem-13-062"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (28 Jan S2)",
      "q": "Match the xenon compounds with their **isostructural partners**: A. $\\ce{XeO3}$, B. $\\ce{XeF2}$, C. $\\ce{XeO2F2}$, D. $\\ce{XeOF4}$ vs I. $\\ce{BrF5}$, II. $\\ce{NH3}$, III. $\\ce{I3-}$, IV. $\\ce{SF4}$.",
      "a": "- **$\\ce{XeO3}$** (3 bp + 1 lp, pyramidal) $\\leftrightarrow$ **II. $\\ce{NH3}$**\n- **$\\ce{XeF2}$** (2 bp + 3 lp, linear) $\\leftrightarrow$ **III. $\\ce{I3-}$**\n- **$\\ce{XeO2F2}$** (4 bp + 1 lp, see-saw) $\\leftrightarrow$ **IV. $\\ce{SF4}$**\n- **$\\ce{XeOF4}$** (5 bp + 1 lp, square pyramidal) $\\leftrightarrow$ **I. $\\ce{BrF5}$**\n\nMatch: **A–II, B–III, C–IV, D–I**.",
      "trap": "Xenon oxyfluorides are JEE Main's single most tested VSEPR family — know all five ($\\ce{XeF2, XeF4, XeO3, XeO2F2, XeOF4}$)!",
      "id": "chem-13-063"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (2 Apr S2)",
      "q": "$\\ce{SF4}$ is **isostructural** with which of the following: A. $\\ce{BrF4-}$, B. $\\ce{CH4}$, C. $\\ce{IF4+}$, D. $\\ce{XeF4}$, E. $\\ce{XeO2F2}$?",
      "a": "$\\ce{SF4}$ is **see-saw** ($sp^3d$, 4 bp + 1 lp).\n- $\\ce{BrF4-}, \\ce{XeF4}$: square planar ($sp^3d^2$, 4 bp + 2 lp).\n- $\\ce{CH4}$: tetrahedral ($sp^3$, 4 bp + 0 lp).\n- **$\\ce{IF4+}$:** $H = \\frac{7+4-1}{2} = 5$ (4 bp + 1 lp) $\\implies$ **see-saw**.\n- **$\\ce{XeO2F2}$:** $H = \\frac{8+2}{2} = 5$ (4 bp + 1 lp) $\\implies$ **see-saw**.\n\nAnswer: **C ($\\ce{IF4+}$) and E ($\\ce{XeO2F2}$) only**.",
      "trap": "$\\ce{IF4+}$ has 1 lone pair (see-saw), whereas $\\ce{IF4-}$ / $\\ce{BrF4-}$ has 2 lone pairs (square planar)!",
      "id": "chem-13-064"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (8 Apr S2)",
      "q": "Bromine trifluoride autoionises as $2\\ce{BrF3 <=> BrF2+ + BrF4-}$. Find the shapes of the cation and anion respectively.",
      "a": "- **$\\ce{BrF2+}$:** $H = \\frac{7+2-1}{2} = 4$ ($sp^3$, 2 bp + 2 lp) $\\implies$ **Bent (V-shaped)**.\n- **$\\ce{BrF4-}$:** $H = \\frac{7+4+1}{2} = 6$ ($sp^3d^2$, 4 bp + 2 lp) $\\implies$ **Square planar**.\n\nAnswer: **Bent, Square planar**.",
      "trap": "Autoionisation of $\\ce{ICl3}$, $\\ce{BrF3}$, and $\\ce{PCl5}$ ($\\ce{PCl4+}$ tetrahedral + $\\ce{PCl6-}$ octahedral) are favourite JEE questions.",
      "id": "chem-13-065"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (5 Apr S2)",
      "q": "Evaluate:\n**Statement I:** Aluminium reacts with $\\ce{NaOH}$ to form $[\\ce{Al(OH)6}]^{3-}$.\n**Statement II:** The geometries of $\\ce{ICl4-}$, $\\ce{ClO3-}$, and $\\ce{IBr2-}$ are square planar, pyramidal, and linear respectively.",
      "a": "- **Statement I is FALSE:** $\\ce{Al + NaOH + H2O}$ yields **tetrahedral** $[\\ce{Al(OH)4}]^-$ (not $[\\ce{Al(OH)6}]^{3-}$).\n- **Statement II is TRUE:** $\\ce{ICl4-}$ (4 bp+2 lp, sq. planar), $\\ce{ClO3-}$ (3 bp+1 lp, pyramidal), $\\ce{IBr2-}$ (2 bp+3 lp, linear).\n\nAnswer: **Statement I is false, Statement II is true**.",
      "trap": "Remember: $\\ce{AlCl3}$ in acidified water $\\to [\\ce{Al(H2O)6}]^{3+}$ (octahedral), while $\\ce{Al}$ in $\\ce{NaOH} \\to [\\ce{Al(OH)4}]^-$ (tetrahedral).",
      "id": "chem-13-066"
    },
    {
      "type": "concept",
      "q": "Distinguish between **$\\sigma$ (sigma)** and **$\\pi$ (pi)** covalent bonds in Valence Bond Theory.",
      "a": "- **$\\sigma$ bond:** Formed by **axial (head-on)** overlap ($s\\text{–}s$, $s\\text{–}p$, $p_z\\text{–}p_z$); larger extent of overlap $\\implies$ **stronger**; allows free rotation.\n- **$\\pi$ bond:** Formed by **lateral (sideways)** overlap ($p_x\\text{–}p_x$, $p_y\\text{–}p_y$); smaller overlap $\\implies$ **weaker**; restricts rotation and can only form after a $\\sigma$ bond.",
      "trap": "Covalent bonds are **directional** (governed by orbital orientation), whereas ionic bonds are **non-directional**.",
      "id": "chem-13-067"
    },
    {
      "type": "concept",
      "q": "When does orbital overlap result in **zero net overlap** (no bond formation)? (NCERT Exemplar Q35)",
      "a": "1. **Out-of-phase (equal $+$ and $-$ overlap):** e.g., $s$-orbital approaching a $p$-orbital sideways — the positive overlap cancels the negative overlap identically.\n2. **Perpendicular orientation:** e.g., $p_x$ approaching $p_y$ along the $z$-axis — symmetry mismatch gives zero overlap.",
      "trap": "Non-zero overlap requires **matching phase signs** AND **matching symmetry** about the internuclear axis.",
      "id": "chem-13-068"
    },
    {
      "type": "concept",
      "q": "How does **$s$-character** of a hybrid orbital affect **electronegativity, bond length, and bond angle**?",
      "a": "- **$sp$** (50% $s$, $180^\\circ$): highest electronegativity, shortest & strongest bonds (e.g. terminal alkyne $\\ce{C-H}$ is acidic).\n- **$sp^2$** (33.3% $s$, $120^\\circ$): intermediate.\n- **$sp^3$** (25% $s$, $109.5^\\circ$): lowest electronegativity, longest bonds.\nHigher $s$-character pulls bonding electrons closer to the nucleus.",
      "trap": "Because $sp$ carbon is more electronegative than $sp^3$ carbon, $\\ce{HC#CH}$ is acidic enough to react with $\\ce{NaNH2}$.",
      "id": "chem-13-069"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (31 Jan S1)",
      "q": "Count the number of species in which the central atom uses **$sp^3$ hybrid orbitals**: $\\ce{NH3, SO2, SiO2, BeCl2, CO2, H2O, CH4, BF3}$.",
      "a": "- **$sp^3$ (4):** $\\ce{NH3}$ (3 bp+1 lp), **$\\ce{SiO2}$** (3D covalent network — each Si bonded to 4 O atoms!), $\\ce{H2O}$ (2 bp+2 lp), $\\ce{CH4}$ (4 bp).\n- Not $sp^3$: $\\ce{SO2}$ ($sp^2$), $\\ce{BF3}$ ($sp^2$), $\\ce{BeCl2}$ ($sp$), $\\ce{CO2}$ ($sp$).\n\nAnswer: **$4$**.",
      "trap": "HUGE JEE TRAP: $\\ce{CO2}$ is a discrete $sp$ linear molecule, but **$\\ce{SiO2}$ is a giant 3D tetrahedral network where Si is $sp^3$**!",
      "id": "chem-13-070"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (4 Apr S2)",
      "q": "In which pair do **both** central atoms exhibit **$sp^2$ hybridisation**: (A) $\\ce{BF3, NO2-}$, (B) $\\ce{NH2-, H2O}$, (C) $\\ce{H2O, NO2}$, (D) $\\ce{NH2-, BF3}$?",
      "a": "- $\\ce{BF3}$: $H = 3$ ($sp^2$, trigonal planar).\n- $\\ce{NO2-}$: $H = \\frac{5+0+1}{2} = 3$ ($sp^2$, 2 bp + 1 lp, bent).\n- $\\ce{NH2-}$ and $\\ce{H2O}$ are both $sp^3$.\n\nAnswer: **$\\ce{BF3}$ and $\\ce{NO2-}$**.",
      "trap": "Do not confuse $\\ce{NO2-}$ ($sp^2$) with $\\ce{NH2-}$ ($sp^3$, 2 bp + 2 lp).",
      "id": "chem-13-071"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (6 Apr S1)",
      "q": "Match the hybridisation with spatial orientation: A. $sp^3$, B. $dsp^2$, C. $sp^3d$, D. $sp^3d^2$.",
      "a": "- **$sp^3$:** Tetrahedral\n- **$dsp^2$:** Square planar (e.g. $[\\ce{Ni(CN)4}]^{2-}, [\\ce{PtCl4}]^{2-}$)\n- **$sp^3d$:** Trigonal bipyramidal\n- **$sp^3d^2$:** Octahedral",
      "trap": "$dsp^2$ uses the inner $(n-1)d_{x^2-y^2}$ orbital and gives square planar geometry, unlike $sp^3$ (tetrahedral).",
      "id": "chem-13-072"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (9 Apr S1)",
      "q": "How many species among $\\ce{NO3-, BCl3, ClO2-, ClO3-}$ have an **$sp^3$ hybridised** central atom?",
      "a": "- $\\ce{NO3-}$: $H = \\frac{5+0+1}{2} = 3$ ($sp^2$).\n- $\\ce{BCl3}$: $H = 3$ ($sp^2$).\n- **$\\ce{ClO2-}$:** $H = \\frac{7+0+1}{2} = 4$ ($sp^3$, 2 bp + 2 lp, bent).\n- **$\\ce{ClO3-}$:** $H = \\frac{7+0+1}{2} = 4$ ($sp^3$, 3 bp + 1 lp, pyramidal).\n\nAnswer: **$2$** ($\\ce{ClO2-}$ and $\\ce{ClO3-}$).",
      "trap": "ALL chlorine oxyanions ($\\ce{ClO-, ClO2-, ClO3-, ClO4-}$) have $H = 4$ (**$sp^3$** hybridised Cl)!",
      "id": "chem-13-073"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (2 Apr S2)",
      "q": "In **3,3-dimethylhex-1-en-4-yne**, count the number of $sp^3$, $sp^2$, and $sp$ hybridised carbon atoms respectively.",
      "a": "Structure: $\\ce{CH2=CH-C(CH3)2-C#C-CH3}$.\n- **$sp^2$ carbons (2):** $\\text{C1}, \\text{C2}$ (alkene double bond).\n- **$sp$ carbons (2):** $\\text{C4}, \\text{C5}$ (alkyne triple bond).\n- **$sp^3$ carbons (4):** $\\text{C3}$, two methyl groups on $\\text{C3}$, and $\\text{C6}$.\n\nAnswer: **$4, 2, 2$**.",
      "trap": "Always draw the full skeletal structure and count the substituent methyl carbons too — students often forget the two methyls at C3!",
      "id": "chem-13-074"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (7 Apr S2)",
      "q": "Find the hybridisations of the central atoms in **$\\ce{SO2}$, $\\ce{NO2-}$, and $\\ce{N3-}$** respectively.",
      "a": "- $\\ce{SO2}$: $H = \\frac{6+0}{2} = 3 \\implies \\mathbf{sp^2}$ (bent).\n- $\\ce{NO2-}$: $H = \\frac{5+0+1}{2} = 3 \\implies \\mathbf{sp^2}$ (bent).\n- $\\ce{N3-}$ (azide ion, $[\\ce{N=N=N}]^-$): central N has 2 $\\sigma$ bonds + 0 lp $\\implies \\mathbf{sp}$ (linear).\n\nAnswer: **$sp^2, sp^2, sp$**.",
      "trap": "Azide ion $\\ce{N3-}$ is isoelectronic with $\\ce{CO2}$ (16 valence $e^-$) and is strictly **linear ($sp$)**.",
      "id": "chem-13-075"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (5 Apr S1)",
      "q": "Count the number of species having an **$sp^3d$ hybridised** central atom: $\\ce{BrF5, XeF5-, BF4-, ICl4-, XeF4, SF4, NH4+, ClF3, XeF2, ICl2-}$.",
      "a": "Assign hybridisation to each:\n- $sp^3$: $\\ce{BF4-, NH4+}$\n- **$sp^3d$ (4):** **$\\ce{SF4}$, $\\ce{ClF3}$, $\\ce{XeF2}$, $\\ce{ICl2-}$**\n- $sp^3d^2$: $\\ce{BrF5, ICl4-, XeF4}$\n- $sp^3d^3$: $\\ce{XeF5-}$ (pentagonal planar, 5 bp + 2 lp)\n\nAnswer: **$4$**.",
      "trap": "Watch out for $\\ce{XeF5-}$: $H = \\frac{8+5+1}{2} = 7 \\implies sp^3d^3$ (pentagonal planar), NOT $sp^3d^2$!",
      "id": "chem-13-076"
    },
    {
      "type": "problem",
      "q": "Identify the hybridisation of nitrogen in **$\\ce{NO2+}$, $\\ce{NO3-}$, and $\\ce{NH4+}$** respectively (NCERT Exemplar Q3).",
      "a": "- $\\ce{NO2+}$: $H = \\frac{5-1}{2} = 2 \\implies \\mathbf{sp}$ (linear).\n- $\\ce{NO3-}$: $H = \\frac{5+1}{2} = 3 \\implies \\mathbf{sp^2}$ (trigonal planar).\n- $\\ce{NH4+}$: $H = \\frac{5+4-1}{2} = 4 \\implies \\mathbf{sp^3}$ (tetrahedral).\n\nAnswer: **$sp, sp^2, sp^3$**.",
      "trap": "Notice the clean progression: removing/adding ligands shifts N through $sp \\to sp^2 \\to sp^3$.",
      "id": "chem-13-077"
    },
    {
      "type": "problem",
      "q": "What is the hybridisation of phosphorus in **solid $\\ce{PCl5}$** and **solid $\\ce{PBr5}$**?",
      "a": "- Gaseous $\\ce{PCl5}$: molecular $sp^3d$ (TBP).\n- **Solid $\\ce{PCl5}$:** exists as ionic $[\\ce{PCl4}]^+[\\ce{PCl6}]^-$ $\\implies$ **$sp^3$** (tetrahedral) and **$sp^3d^2$** (octahedral).\n- **Solid $\\ce{PBr5}$:** exists as $[\\ce{PBr4}]^+\\ce{Br-}$ $\\implies$ **$sp^3$** (tetrahedral; $\\ce{PBr6-}$ is too sterically crowded).",
      "trap": "Solid-state ionic forms of $\\ce{PCl5}$ and $\\ce{PBr5}$ are classic JEE Main Inorganic/Bonding crossover traps!",
      "id": "chem-13-078"
    },
    {
      "type": "problem",
      "q": "What is the hybridisation of central atoms in **solid $\\ce{N2O5}$** and **$\\ce{XeF6}$**?",
      "a": "- **Solid $\\ce{N2O5}$:** exists as $[\\ce{NO2}]^+[\\ce{NO3}]^-$ $\\implies$ **$sp$** (linear) and **$sp^2$** (trigonal planar).\n- **$\\ce{XeF6}$ (gas):** $H = \\frac{8+6}{2} = 7$ ($sp^3d^3$, 6 bp + 1 lp) $\\implies$ **distorted octahedral** (capped octahedron).",
      "trap": "Never call $\\ce{XeF6}$ regular octahedral — the 7th electron pair (lone pair) distorts it!",
      "id": "chem-13-079"
    },
    {
      "type": "concept",
      "q": "Which $d$-orbitals participate in **$sp^3d$**, **$sp^3d^2$**, **$dsp^2$**, and **$sp^3d^3$** hybridisations?",
      "a": "- **$sp^3d$ (TBP):** $s + p_x + p_y + p_z + \\mathbf{d_{z^2}}$\n- **$dsp^2$ (Sq. planar):** $\\mathbf{d_{x^2-y^2}} + s + p_x + p_y$\n- **$sp^3d^2$ (Octahedral):** $s + p_x + p_y + p_z + \\mathbf{d_{z^2} + d_{x^2-y^2}}$\n- **$sp^3d^3$ (PBP):** $s + p_x + p_y + p_z + \\mathbf{d_{z^2} + d_{x^2-y^2} + d_{xy}}$",
      "trap": "Axial $d$-orbitals ($d_{z^2}$ and $d_{x^2-y^2}$) point along the bond axes; $d_{xy}$ joins only for the equatorial pentagon in $sp^3d^3$.",
      "id": "chem-13-080"
    },
    {
      "type": "problem",
      "q": "Count the total number of **$\\sigma$ and $\\pi$ bonds** in **tetracyanoethylene**, $\\ce{(CN)2C=C(CN)2}$, and **benzene**, $\\ce{C6H6}$.",
      "a": "- **$\\ce{(CN)2C=C(CN)2}$:**\n  - $\\sigma$ bonds: $1\\text{ (C–C)} + 4\\text{ (C–CN)} + 4\\text{ (C–N)} = \\mathbf{9\\,\\sigma}$\n  - $\\pi$ bonds: $1\\text{ (C=C)} + 4 \\times 2\\text{ (C}\\equiv\\text{N)} = \\mathbf{9\\,\\pi}$\n- **Benzene ($\\ce{C6H6}$):** $6\\text{ (C–C)} + 6\\text{ (C–H)} = \\mathbf{12\\,\\sigma}$, and $\\mathbf{3\\,\\pi}$.",
      "trap": "Every single bond = $1\\sigma$; double = $1\\sigma + 1\\pi$; triple = $1\\sigma + 2\\pi$.",
      "id": "chem-13-081"
    },
    {
      "type": "problem",
      "q": "Identify the **isostructural pair** among: (a) $\\ce{NF3, BF3}$, (b) $\\ce{BF4-, NH4+}$, (c) $\\ce{BCl3, BrCl3}$, (d) $\\ce{NH3, NO3-}$ (NCERT Exemplar Q1).",
      "a": "- **$\\ce{BF4-}$** ($sp^3$, 4 bp, tetrahedral) and **$\\ce{NH4+}$** ($sp^3$, 4 bp, tetrahedral) are isostructural.\n- Others mismatch: $\\ce{NF3}$ (pyramidal) vs $\\ce{BF3}$ (planar); $\\ce{BCl3}$ (planar) vs $\\ce{BrCl3}$ (T-shape); $\\ce{NH3}$ (pyramidal) vs $\\ce{NO3-}$ (planar).\n\nAnswer: **$\\ce{BF4-}$ and $\\ce{NH4+}$**.",
      "trap": "Isostructural means **same molecular shape AND same hybridisation** (not just same formula pattern!).",
      "id": "chem-13-082"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (24 Jan S1)",
      "q": "Which statements are **TRUE** for $\\ce{H2O, NH3, CH4}$?\nA. Bond angles follow $\\ce{CH4 > NH3 > H2O}$.\nB. Lone pairs on central atom are $\\ce{H2O}$: 2, $\\ce{NH3}$: 1, $\\ce{CH4}$: 0.\nC. All three are $sp^3$ hybridised.\nD. $\\ce{H2O}$ and $\\ce{NH3}$ act as Lewis bases, whereas $\\ce{CH4}$ does not.",
      "a": "All four statements **A, B, C, D are TRUE**:\n- All three have $H = 4$ ($sp^3$).\n- Lone pairs: 0 ($\\ce{CH4}$, $109.5^\\circ$) < 1 ($\\ce{NH3}$, $107^\\circ$) < 2 ($\\ce{H2O}$, $104.5^\\circ$).\n- $\\ce{H2O}$ and $\\ce{NH3}$ donate lone pairs (Lewis bases); $\\ce{CH4}$ has no lone pair.",
      "trap": "Each additional lone pair compresses the $sp^3$ bond angle by roughly $2.5^\\circ$ ($109.5^\\circ \\to 107^\\circ \\to 104.5^\\circ$).",
      "id": "chem-13-083"
    },
    {
      "type": "concept",
      "q": "Why does **$\\ce{B2H6}$ (diborane)** have two types of B–H bonds, and what is the hybridisation of boron in $\\ce{B2H6}$?",
      "a": "In $\\ce{B2H6}$, each B atom is **$sp^3$ hybridised**:\n- **4 terminal B–H bonds:** normal 2-centre–2-electron ($2c\\text{–}2e^-$) bonds, coplanar, shorter ($119\\,\\text{pm}$).\n- **2 bridging B–H–B (banana) bonds:** 3-centre–2-electron ($3c\\text{–}2e^-$) bonds, perpendicular to the terminal plane, longer ($134\\,\\text{pm}$).",
      "trap": "Maximum number of coplanar atoms in $\\ce{B2H6}$ is **6** (the 2 B atoms + 4 terminal H atoms); the 2 bridging H atoms lie above and below this plane!",
      "id": "chem-13-084"
    },
    {
      "type": "formula",
      "q": "Give the **MOT Bond Order** formula and its relationships to stability, bond enthalpy, and bond length.",
      "a": "$$\\text{Bond Order (BO)} = \\frac{N_b - N_a}{2}$$ where $N_b$ = electrons in bonding MOs and $N_a$ = electrons in antibonding MOs.\n- $\\text{BO} > 0$: stable molecule; $\\text{BO} = 0$: does NOT exist ($\\ce{He2, Be2, Ne2}$).\n- Higher BO $\\implies$ **higher bond dissociation enthalpy** and **shorter bond length**.\n- Unpaired $e^- \\ge 1 \\implies$ **paramagnetic**; all paired $\\implies$ **diamagnetic**.",
      "trap": "Fractional bond orders ($0.5, 1.5, 2.5$) ALWAYS imply an odd total electron count and therefore **paramagnetism**.",
      "id": "chem-13-085"
    },
    {
      "type": "diagram",
      "q": "Compare the **MO energy level order** for homonuclear diatomics with **$\\le 14\\,e^-$** vs **$> 14\\,e^-$** (s–p mixing).",
      "a": "- **$\\le 14\\,e^-$ ($\\ce{B2, C2, N2}$):** $2s\\text{–}2p$ mixing pushes $\\sigma_{2p_z}$ **above** $\\pi_{2p_x} = \\pi_{2p_y}$:\n$$\\sigma_{1s} < \\sigma^*_{1s} < \\sigma_{2s} < \\sigma^*_{2s} < (\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$$\n- **$> 14\\,e^-$ ($\\ce{O2, F2, Ne2}$):** negligible $s\\text{–}p$ mixing $\\implies \\sigma_{2p_z}$ lies **below** $\\pi_{2p_x} = \\pi_{2p_y}$.",
      "diagramSvg": "<svg viewBox=\"0 0 360 195\" xmlns=\"http://www.w3.org/2000/svg\" class=\"w-full max-w-sm mx-auto\">\n  <rect x=\"4\" y=\"4\" width=\"352\" height=\"187\" rx=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.16\"/>\n  <text x=\"95\" y=\"23\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#9b82f3\">≤ 14 e⁻ (B₂, C₂, N₂)</text>\n  <text x=\"265\" y=\"23\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#d45b72\">&gt; 14 e⁻ (O₂, F₂, Ne₂)</text>\n  <line x1=\"180\" y1=\"18\" x2=\"180\" y2=\"180\" stroke=\"currentColor\" stroke-opacity=\"0.15\" stroke-dasharray=\"4 4\"/>\n  <!-- Left: s-p mixing -->\n  <line x1=\"65\" y1=\"45\" x2=\"125\" y2=\"45\" stroke=\"#d45b72\" stroke-width=\"2.5\"/><text x=\"132\" y=\"49\" font-size=\"10\" fill=\"currentColor\">σ*2pz</text>\n  <line x1=\"50\" y1=\"74\" x2=\"88\" y2=\"74\" stroke=\"#d45b72\" stroke-width=\"2.5\"/><line x1=\"102\" y1=\"74\" x2=\"140\" y2=\"74\" stroke=\"#d45b72\" stroke-width=\"2.5\"/>\n  <text x=\"95\" y=\"66\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">π*2px , π*2py</text>\n  <line x1=\"65\" y1=\"108\" x2=\"125\" y2=\"108\" stroke=\"#9b82f3\" stroke-width=\"2.8\"/><text x=\"132\" y=\"112\" font-size=\"10\" font-weight=\"700\" fill=\"#9b82f3\">σ2pz</text>\n  <line x1=\"50\" y1=\"142\" x2=\"88\" y2=\"142\" stroke=\"#3d9970\" stroke-width=\"2.8\"/><line x1=\"102\" y1=\"142\" x2=\"140\" y2=\"142\" stroke=\"#3d9970\" stroke-width=\"2.8\"/>\n  <text x=\"95\" y=\"158\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#3d9970\">π2px = π2py (lower)</text>\n  <!-- Right: no s-p mixing -->\n  <line x1=\"235\" y1=\"45\" x2=\"295\" y2=\"45\" stroke=\"#d45b72\" stroke-width=\"2.5\"/><text x=\"302\" y=\"49\" font-size=\"10\" fill=\"currentColor\">σ*2pz</text>\n  <line x1=\"220\" y1=\"74\" x2=\"258\" y2=\"74\" stroke=\"#d45b72\" stroke-width=\"2.5\"/><line x1=\"272\" y1=\"74\" x2=\"310\" y2=\"74\" stroke=\"#d45b72\" stroke-width=\"2.5\"/>\n  <text x=\"265\" y=\"66\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">π*2px , π*2py</text>\n  <line x1=\"220\" y1=\"108\" x2=\"258\" y2=\"108\" stroke=\"#3d9970\" stroke-width=\"2.8\"/><line x1=\"272\" y1=\"108\" x2=\"310\" y2=\"108\" stroke=\"#3d9970\" stroke-width=\"2.8\"/>\n  <text x=\"265\" y=\"123\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">π2px = π2py</text>\n  <line x1=\"235\" y1=\"148\" x2=\"295\" y2=\"148\" stroke=\"#d98a2b\" stroke-width=\"2.8\"/><text x=\"302\" y=\"152\" font-size=\"10\" font-weight=\"700\" fill=\"#d98a2b\">σ2pz</text>\n  <text x=\"265\" y=\"172\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#d98a2b\" font-weight=\"600\">σ2pz lies BELOW π2p</text>\n</svg>",
      "trap": "$s\\text{–}p$ mixing is why $\\ce{B2}$ is **paramagnetic** (2 unpaired $e^-$ in $\\pi_{2p}$) and $\\ce{C2}$ is **diamagnetic** with BOTH bonds being $\\pi$-bonds!",
      "id": "chem-13-086"
    },
    {
      "type": "diagram",
      "q": "Sketch/describe the **$\\pi^*$ (pi antibonding) molecular orbital** when the internuclear axis is the **$z$-axis** (JEE Main 4 Apr 2026 S2).",
      "a": "When two $2p_x$ (or $2p_y$) orbitals combine **out of phase** (destructively) along the $z$-axis:\n- Left atom has $+$ lobe on top / $-$ on bottom; right atom has $-$ lobe on top / $+$ on bottom.\n- It possesses **two nodal planes**: one containing the internuclear $z$-axis, and one perpendicular **between the two nuclei** (zero electron density between nuclei).",
      "diagramSvg": "<svg viewBox=\"0 0 360 175\" xmlns=\"http://www.w3.org/2000/svg\" class=\"w-full max-w-sm mx-auto\">\n  <rect x=\"4\" y=\"4\" width=\"352\" height=\"167\" rx=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.16\"/>\n  <text x=\"180\" y=\"23\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"currentColor\">π* Antibonding MO (z = internuclear axis)</text>\n  <!-- Nodal planes -->\n  <line x1=\"36\" y1=\"96\" x2=\"324\" y2=\"96\" stroke=\"#d45b72\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n  <line x1=\"180\" y1=\"34\" x2=\"180\" y2=\"154\" stroke=\"#d45b72\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n  <!-- Left atom lobes: + top, - bottom -->\n  <ellipse cx=\"122\" cy=\"64\" rx=\"22\" ry=\"26\" fill=\"#3d9970\" fill-opacity=\"0.30\" stroke=\"#3d9970\" stroke-width=\"2\"/>\n  <text x=\"122\" y=\"69\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#3d9970\">+</text>\n  <ellipse cx=\"122\" cy=\"128\" rx=\"22\" ry=\"26\" fill=\"#9b82f3\" fill-opacity=\"0.22\" stroke=\"#9b82f3\" stroke-width=\"2\"/>\n  <text x=\"122\" y=\"133\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#9b82f3\">−</text>\n  <!-- Right atom lobes: - top, + bottom (out of phase!) -->\n  <ellipse cx=\"238\" cy=\"64\" rx=\"22\" ry=\"26\" fill=\"#9b82f3\" fill-opacity=\"0.22\" stroke=\"#9b82f3\" stroke-width=\"2\"/>\n  <text x=\"238\" y=\"69\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#9b82f3\">−</text>\n  <ellipse cx=\"238\" cy=\"128\" rx=\"22\" ry=\"26\" fill=\"#3d9970\" fill-opacity=\"0.30\" stroke=\"#3d9970\" stroke-width=\"2\"/>\n  <text x=\"238\" y=\"133\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#3d9970\">+</text>\n  <text x=\"180\" y=\"165\" text-anchor=\"middle\" font-size=\"10\" fill=\"#d45b72\" font-weight=\"600\">2 Nodal Planes: along z-axis + perpendicular between nuclei</text>\n</svg>",
      "trap": "$\\pi$ bonding MO has **1** nodal plane (along the $z$-axis); $\\pi^*$ antibonding MO has **2** nodal planes!",
      "id": "chem-13-087"
    },
    {
      "type": "concept",
      "q": "What are the **three conditions for LCAO** (Linear Combination of Atomic Orbitals) to form MOs? (JEE Main 31 Jan 2024 S1)",
      "a": "1. Combining AOs must have the **same or nearly the same energy**.\n2. Combining AOs must have the **same symmetry** about the molecular (internuclear) axis.\n3. Combining AOs must overlap to the **maximum extent** (NOT minimum overlap).",
      "trap": "If two orbitals have opposite symmetry about the internuclear $z$-axis (e.g. $2s + 2p_x$ or $2p_z + 2p_x$), net overlap is identically ZERO.",
      "id": "chem-13-088"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (24 Jan S1)",
      "q": "Taking the internuclear axis along the **$z$-direction**, which combination(s) form molecular orbitals: A. $2p_z+2p_x$, B. $2s+2p_x$, C. $3d_{xy}+3d_{x^2-y^2}$, D. $2s+2p_z$, E. $2p_z+3d_{x^2-y^2}$?",
      "a": "Check symmetry along the $z$-axis:\n- $2p_z + 2p_x$: orthogonal $\\to 0$.\n- $2s + 2p_x$: $+$/$-$ cancel $\\to 0$.\n- $3d_{xy} + 3d_{x^2-y^2}$: orthogonal lobes $\\to 0$.\n- $2p_z + 3d_{x^2-y^2}$: symmetry mismatch $\\to 0$.\n- **D ($2s + 2p_z$):** both symmetric about the $z$-axis ($\\sigma$ symmetry) and comparable energy $\\to$ **forms $\\sigma$ MO**!\n\nAnswer: **D only**.",
      "trap": "Always verify which axis is declared as the internuclear axis — along $z$, only $s$ and $p_z$ (and $d_{z^2}$) have $\\sigma$ symmetry!",
      "id": "chem-13-089"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (30 Jan)",
      "q": "Find the total number of **molecular orbitals** (and **antibonding MOs**) formed from the $2s$ and $2p$ atomic orbitals of a homonuclear diatomic molecule.",
      "a": "Each atom contributes one $2s$ + three $2p$ = $4$ atomic orbitals.\n- Total combining AOs = $4 + 4 = 8 \\implies$ **$8$ molecular orbitals** total ($\\sigma_{2s}, \\sigma^*_{2s}, \\sigma_{2p_z}, \\sigma^*_{2p_z}, \\pi_{2p_x}, \\pi_{2p_y}, \\pi^*_{2p_x}, \\pi^*_{2p_y}$).\n- Half are bonding (**4**) and half are antibonding (**4** — asked in 29 Jan 2024 S2!).",
      "trap": "Number of MOs formed ALWAYS equals the total number of combining atomic orbitals (half bonding, half antibonding).",
      "id": "chem-13-090"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (27 Jan S1)",
      "q": "Find the **sum of bond orders** of $\\ce{CO}$ and $\\ce{NO+}$.",
      "a": "Both $\\ce{CO}$ ($6+8=14\\,e^-$) and $\\ce{NO+}$ ($7+8-1=14\\,e^-$) are isoelectronic with $\\ce{N2}$:\n$$\\text{BO}(\\ce{CO}) = 3, \\qquad \\text{BO}(\\ce{NO+}) = 3$$\n$$\\text{Sum} = 3 + 3 = \\mathbf{6}$$",
      "trap": "$14\\,e^-$ species ($\\ce{N2, CO, NO+, CN-, C2^{2-}}$) all have $\\text{BO} = 3$ and are diamagnetic.",
      "id": "chem-13-091"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (29 Jan S1)",
      "q": "How many species among $\\ce{H2, He2+, O2+, N2^{2-}, O2^{2-}, F2, Ne2+, B2}$ are **paramagnetic with bond order equal to 1**?",
      "a": "Check (BO, magnetic nature):\n- $\\ce{H2}$: (1, dia) · $\\ce{He2+}$: (0.5, para) · $\\ce{O2+}$: (2.5, para)\n- $\\ce{N2^{2-}}$ ($16\\,e^-$): (2, para) · $\\ce{O2^{2-}}$: (1, dia) · $\\ce{F2}$: (1, dia) · $\\ce{Ne2+}$: (0.5, para)\n- **$\\ce{B2}$ ($10\\,e^-$):** $\\pi_{2p_x}^1 \\pi_{2p_y}^1 \\implies$ **BO = 1, paramagnetic (2 unpaired $e^-$)**!\n\nAnswer: **$1$** (only $\\ce{B2}$).",
      "trap": "$\\ce{B2}$ is the ONLY common diatomic that is simultaneously **BO = 1 AND paramagnetic** (thanks to $s\\text{–}p$ mixing)!",
      "id": "chem-13-092"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (1 Feb S2)",
      "q": "Evaluate:\n**Statement I:** A $\\pi$ bonding MO has lower electron density above and below the internuclear axis.\n**Statement II:** The $\\pi^*$ antibonding MO has a node between the nuclei.",
      "a": "- **Statement I is FALSE:** A $\\pi$ bonding MO has **higher** (concentrated) electron density above and below the internuclear axis.\n- **Statement II is TRUE:** Constructive cancellation in $\\pi^*$ creates a perpendicular nodal plane between the nuclei.\n\nAnswer: **Statement I is false, Statement II is true**.",
      "trap": "In a $\\pi$ bonding MO, electron density is zero ON the internuclear axis, and HIGH above and below it.",
      "id": "chem-13-093"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (4 Apr S1)",
      "q": "Count the number of species with **exactly one unpaired electron**: $\\ce{N2, O2, C2-, O2-, O2^{2-}, H2+, CN-, He2+}$.",
      "a": "Check electron counts & unpaired $e^-$:\n- $\\ce{N2}$ (14): 0 · $\\ce{O2}$ (16): 2 · $\\ce{O2^{2-}}$ (18): 0 · $\\ce{CN-}$ (14): 0\n- **$\\ce{C2-}$ (13):** 1 unpaired $e^-$ in $\\sigma_{2p_z}^1$\n- **$\\ce{O2-}$ (17):** 1 unpaired $e^-$ in $\\pi^*_{2p}$\n- **$\\ce{H2+}$ (1):** 1 unpaired $e^-$ in $\\sigma_{1s}^1$\n- **$\\ce{He2+}$ (3):** 1 unpaired $e^-$ in $\\sigma^*_{1s}^1$\n\nAnswer: **$4$** ($\\ce{C2-, O2-, H2+, He2+}$).",
      "trap": "Every species with an **odd** total electron count in 2nd-period diatomics has **exactly 1** unpaired electron!",
      "id": "chem-13-094"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (9 Apr S1)",
      "q": "How many species among $\\ce{O2, O2-, NO, CN-, O2^{2-}}$ have **exactly one unpaired electron**?",
      "a": "- $\\ce{O2}$ ($16\\,e^-$): 2 unpaired\n- **$\\ce{O2-}$ ($17\\,e^-$):** **1** unpaired\n- **$\\ce{NO}$ ($15\\,e^-$):** **1** unpaired\n- $\\ce{CN-}$ ($14\\,e^-$): 0 unpaired\n- $\\ce{O2^{2-}}$ ($18\\,e^-$): 0 unpaired\n\nAnswer: **$2$** ($\\ce{O2-}$ and $\\ce{NO}$).",
      "trap": "$\\ce{O2}$ has TWO unpaired electrons, not one!",
      "id": "chem-13-095"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2025 (4 Apr S1)",
      "q": "Which molecules among $\\ce{O2, N2, F2, S2, Cl2}$ show **paramagnetic** behaviour?",
      "a": "- $\\ce{O2}$ (16 $e^-$, $\\pi^*_{2p}^2$): **paramagnetic** (2 unpaired $e^-$).\n- **$\\ce{S2}$** (vapour phase, valence-isoelectronic with $\\ce{O2}$, $\\pi^*_{3p}^2$): **paramagnetic** (2 unpaired $e^-$)!\n- $\\ce{N2, F2, Cl2}$: all paired (diamagnetic).\n\nAnswer: **$\\ce{O2}$ and $\\ce{S2}$ only**.",
      "trap": "Always remember: vapour-phase **$\\ce{S2}$** mimics $\\ce{O2}$ in MOT and is **paramagnetic**!",
      "id": "chem-13-096"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (24 Jan S2)",
      "q": "Identify the pair having the **same bond order AND paramagnetic character**: (A) $\\ce{O2+, N2^{2-}}$, (B) $\\ce{O2-, N2+}$, (C) $\\ce{O2+, N2-}$, (D) $\\ce{O2-, N2-}$.",
      "a": "Compare (BO, magnetism):\n- $\\ce{O2+}$ ($15\\,e^-$): **BO = 2.5, paramagnetic (1 unpaired)**\n- $\\ce{N2-}$ ($15\\,e^-$): **BO = 2.5, paramagnetic (1 unpaired)**\n- Check others: $\\ce{N2^{2-}}$ (BO=2), $\\ce{O2-}$ (BO=1.5), $\\ce{N2+}$ (BO=2.5).\n\nAnswer: **$\\ce{O2+}$ and $\\ce{N2-}$** (both $15\\,e^-$).",
      "trap": "Isoelectronic diatomic pairs ($15\\,e^-$: $\\ce{O2+, N2-, NO}$) automatically share both BO = 2.5 and paramagnetism!",
      "id": "chem-13-097"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (2 Apr S1)",
      "q": "Evaluate:\n**Statement I:** Bond length order is $\\ce{O2+ < O2 < O2- < O2^{2-}}$.\n**Statement II:** Number of unpaired electrons follows $\\ce{O2 > O2+ > O2- > O2^{2-}}$.",
      "a": "- **Statement I is TRUE:** Bond orders are $2.5 > 2.0 > 1.5 > 1.0$, so bond lengths increase strictly: $\\ce{O2+ < O2 < O2- < O2^{2-}}$.\n- **Statement II is FALSE:** Unpaired electrons are $\\ce{O2}$ (2), $\\ce{O2+}$ (**1**), $\\ce{O2-}$ (**1**), $\\ce{O2^{2-}}$ (0). Since $\\ce{O2+}$ and $\\ce{O2-}$ BOTH have 1 unpaired electron, $\\ce{O2+ > O2-}$ is false!\n\nAnswer: **Statement I is true, Statement II is false**.",
      "trap": "Watch strict `>` signs in NTA statements: $\\ce{O2+}$ and $\\ce{O2-}$ are TIED at 1 unpaired electron!",
      "id": "chem-13-098"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2026 (28 Jan S1)",
      "q": "Among $\\ce{O2-, O2^{2-}, F2, O2+}$, which species has the **highest bond order** and **shortest bond length**?",
      "a": "- $\\ce{O2+}$ ($15\\,e^-$): **BO = 2.5** (highest, shortest bond)\n- $\\ce{O2-}$ ($17\\,e^-$): BO = 1.5\n- $\\ce{O2^{2-}}$ ($18\\,e^-$): BO = 1.0\n- $\\ce{F2}$ ($18\\,e^-$): BO = 1.0\n\nAnswer: **$\\ce{O2+}$**.",
      "trap": "Removing an electron from an **antibonding** $\\pi^*$ orbital of $\\ce{O2}$ INCREASES bond order ($2.0 \\to 2.5$).",
      "id": "chem-13-099"
    },
    {
      "type": "problem",
      "q": "What happens to the bond order and bond length during: (i) $\\ce{N2 -> N2+ + e-}$ and (ii) $\\ce{O2 -> O2+ + e-}$? (NCERT Exemplar Q40)",
      "a": "- **(i) $\\ce{N2 -> N2+}$:** Electron is removed from a **bonding** $\\sigma_{2p_z}$ MO $\\implies$ BO **decreases** ($3.0 \\to 2.5$), bond **lengthens & weakens**.\n- **(ii) $\\ce{O2 -> O2+}$:** Electron is removed from an **antibonding** $\\pi^*_{2p}$ MO $\\implies$ BO **increases** ($2.0 \\to 2.5$), bond **shortens & strengthens**.",
      "trap": "Always check whether the HOMO being ionised is bonding (weakens bond) or antibonding (strengthens bond)!",
      "id": "chem-13-100"
    },
    {
      "type": "problem",
      "q": "Compare the **relative stability** of $\\ce{N2+}$ and $\\ce{N2-}$, even though both have bond order $2.5$ (NCERT Exemplar Q39).",
      "a": "Both have $\\text{BO} = 2.5$, but:\n- $\\ce{N2+}$ has fewer antibonding electrons ($N_a = 4$, removed $e^-$ from bonding $\\sigma_{2p_z}$).\n- $\\ce{N2-}$ adds an electron into an **antibonding** $\\pi^*_{2p}$ orbital ($N_a = 5$), increasing repulsion.\n\nTherefore: **$\\ce{N2+ > N2-}$** in stability. Full order: $\\ce{N2 > N2+ > N2- > N2^{2-}}$.",
      "trap": "Tie-breaker for equal bond order: the species with **fewer antibonding electrons** is more stable!",
      "id": "chem-13-101"
    },
    {
      "type": "concept",
      "q": "Explain why the **$\\ce{C2}$ molecule** is unique in MOT.",
      "a": "$\\ce{C2}$ ($12\\,e^-$) has configuration $\\sigma_{1s}^2\\sigma^*_{1s}{}^2\\sigma_{2s}^2\\sigma^*_{2s}{}^2\\pi_{2p_x}^2\\pi_{2p_y}^2$:\n- **Bond order = 2**, **diamagnetic** (0 unpaired $e^-$).\n- Remarkably, BOTH bonds in $\\ce{C2}$ are **$\\pi$-bonds** (there is no $\\sigma_{2p}$ bond because $\\sigma_{2s}$ and $\\sigma^*_{2s}$ cancel)!",
      "trap": "Unlike an organic $\\ce{C=C}$ double bond ($1\\sigma + 1\\pi$), vapour-phase $\\ce{C2}$ has a double bond made of **two $\\pi$-bonds**.",
      "id": "chem-13-102"
    },
    {
      "type": "problem",
      "q": "Which species are **diamagnetic** among $\\ce{N2, N2^{2-}, O2, O2^{2-}}$? (NCERT Exemplar Q28)",
      "a": "- **$\\ce{N2}$ ($14\\,e^-$):** diamagnetic (0 unpaired).\n- $\\ce{N2^{2-}}$ ($16\\,e^-$): $\\pi^*_{2p_x}{}^1\\pi^*_{2p_y}{}^1$ $\\implies$ **paramagnetic** (2 unpaired).\n- $\\ce{O2}$ ($16\\,e^-$): paramagnetic (2 unpaired).\n- **$\\ce{O2^{2-}}$ ($18\\,e^-$):** $\\pi^*_{2p_x}{}^2\\pi^*_{2p_y}{}^2$ $\\implies$ **diamagnetic** (0 unpaired).\n\nAnswer: **$\\ce{N2}$ and $\\ce{O2^{2-}}$**.",
      "trap": "Do NOT assume every even-electron diatomic is diamagnetic — $10\\,e^-$ ($\\ce{B2}$) and $16\\,e^-$ ($\\ce{O2, N2^{2-}}$) have 2 unpaired electrons!",
      "id": "chem-13-103"
    },
    {
      "type": "problem",
      "q": "Match each species with its **bond order**: (i) $\\ce{NO}$, (ii) $\\ce{CO}$, (iii) $\\ce{O2-}$, (iv) $\\ce{O2}$ (NCERT Exemplar Q54).",
      "a": "- **$\\ce{NO}$** ($15\\,e^-$): **2.5**\n- **$\\ce{CO}$** ($14\\,e^-$): **3.0**\n- **$\\ce{O2-}$** ($17\\,e^-$): **1.5**\n- **$\\ce{O2}$** ($16\\,e^-$): **2.0**",
      "trap": "Quick shortcut for $10$–$20\\,e^-$ diatomics: BO peaks at $14\\,e^-$ (3.0) and drops by $0.5$ for every $1\\,e^-$ away from 14!",
      "id": "chem-13-104"
    },
    {
      "type": "problem",
      "q": "Why does **$\\ce{He2}$** not exist while **$\\ce{He2+}$** is observed spectroscopically? (NCERT Exemplar Q19)",
      "a": "- **$\\ce{He2}$ ($4\\,e^-$):** $\\sigma_{1s}^2\\sigma^*_{1s}{}^2 \\implies \\text{BO} = \\frac{2-2}{2} = 0$ (unstable, does not exist).\n- **$\\ce{He2+}$ ($3\\,e^-$):** $\\sigma_{1s}^2\\sigma^*_{1s}{}^1 \\implies \\text{BO} = \\frac{2-1}{2} = \\mathbf{0.5}$ (positive BO, paramagnetic, exists in gas phase).",
      "trap": "Similarly, $\\ce{Be2}$ ($8\\,e^-$) and $\\ce{Ne2}$ ($20\\,e^-$) have $\\text{BO} = 0$ and do not exist.",
      "id": "chem-13-105"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (6 Apr S1)",
      "q": "Match the species with their property/shape: A. $\\ce{SO2Cl2}$, B. $\\ce{NO}$, C. $\\ce{NO2-}$, D. $\\ce{I3-}$.",
      "a": "- **$\\ce{SO2Cl2}$:** $sp^3$ (0 lp on S) $\\implies$ **Tetrahedral**\n- **$\\ce{NO}$:** $15\\,e^-$ (1 unpaired) $\\implies$ **Paramagnetic**\n- **$\\ce{NO2-}$:** $18$ valence $e^-$ (all paired) $\\implies$ **Diamagnetic**\n- **$\\ce{I3-}$:** $sp^3d$ (2 bp + 3 lp) $\\implies$ **Linear**",
      "trap": "$\\ce{NO}$ is odd-electron (paramagnetic), while $\\ce{NO2-}$ is even-electron (diamagnetic).",
      "id": "chem-13-106"
    },
    {
      "type": "concept",
      "q": "What is a **Hydrogen Bond**, and which atoms form strong H-bonds in JEE syllabus?",
      "a": "An attractive electrostatic interaction between a hydrogen atom covalently bonded to a highly electronegative small atom (**F, O, or N**) and a lone pair on another F, O, or N atom.\n- Strength order: $\\ce{H\\cdots F > H\\cdots O > H\\cdots N}$ ($10$–$40\\,\\text{kJ/mol}$, weaker than covalent bonds but much stronger than van der Waals forces).",
      "trap": "Cl has nearly the same electronegativity as N ($3.0$), yet $\\ce{HCl}$ does NOT form significant H-bonds because Cl is too large (diffuse lone pairs) — exception: chloral hydrate $\\ce{CCl3CH(OH)2}$.",
      "id": "chem-13-107"
    },
    {
      "type": "problem",
      "q": "Arrange **$\\ce{H2O}$, $\\ce{HF}$, and $\\ce{NH3}$** in decreasing order of **boiling point** and explain why (NCERT Exemplar Q4).",
      "a": "$$\\ce{H2O}\\,(373\\,\\text{K}) > \\ce{HF}\\,(293\\,\\text{K}) > \\ce{NH3}\\,(240\\,\\text{K})$$\nAlthough individual $\\ce{H\\cdots F}$ H-bonds are stronger than $\\ce{H\\cdots O}$, each **$\\ce{H2O}$ molecule forms up to 4 H-bonds** (2 H donors + 2 O lone pairs) in a 3D network, whereas $\\ce{HF}$ forms only **2 H-bonds** per molecule (zig-zag chains).",
      "trap": "Never put $\\ce{HF > H2O}$ for boiling point — the **number of H-bonds per molecule** (4 vs 2) makes $\\ce{H2O}$ win by $80\\,\\text{K}$!",
      "id": "chem-13-108"
    },
    {
      "type": "problem",
      "pyq": "JEE Main 2024 (1 Feb S2)",
      "q": "Select the compound that shows **intramolecular hydrogen bonding**: $\\ce{H2O}$, $\\ce{NH3}$, $\\ce{C2H5OH}$, or **$o$-nitrophenol**.",
      "a": "- $\\ce{H2O, NH3, C2H5OH}$ show **intermolecular** H-bonding.\n- **$o$-nitrophenol** has $-\\ce{OH}$ and $-\\ce{NO2}$ on adjacent ring carbons, forming a 6-membered chelate ring via **intramolecular H-bonding**.\n\nAnswer: **$o$-nitrophenol**.",
      "trap": "Intramolecular H-bonding forms a 5- or 6-membered ring within the same molecule (also seen in salicylaldehyde, $o$-hydroxybenzoic acid, enol form of acetylacetone).",
      "id": "chem-13-109"
    },
    {
      "type": "concept",
      "q": "Compare **$o$-nitrophenol** vs **$p$-nitrophenol** in terms of boiling point, steam volatility, and water solubility (NCERT Exemplar Q34).",
      "a": "- **$o$-nitrophenol** (intramolecular H-bond): exists as discrete molecules $\\implies$ **lower melting/boiling point**, **steam-volatile**, **less soluble in water**.\n- **$p$-nitrophenol** (intermolecular H-bond): molecules associate into chains $\\implies$ **higher melting/boiling point**, **less steam-volatile**, **more soluble in water** (easily H-bonds with $\\ce{H2O}$).",
      "trap": "Steam distillation separates $o$-nitrophenol (distils over first) from $p$-nitrophenol!",
      "id": "chem-13-110"
    },
    {
      "type": "concept",
      "q": "Why does **ice float on liquid water**, and why does water have **maximum density at $4^\\circ\\text{C}$**?",
      "a": "In ice, every $\\ce{H2O}$ molecule forms **4 tetrahedral H-bonds**, creating an open cage-like structure with large empty voids $\\implies$ lower density than liquid water ($0.917$ vs $1.00\\,\\text{g/cm}^3$).\nOn melting from $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$, cage collapse increases density; above $4^\\circ\\text{C}$, thermal expansion dominates.",
      "trap": "Each O atom in ice is surrounded tetrahedrally by 4 H atoms (2 covalent at $100\\,\\text{pm}$ + 2 H-bonded at $176\\,\\text{pm}$).",
      "id": "chem-13-111"
    },
    {
      "type": "concept",
      "q": "Why does **$\\ce{KHF2}$** exist while **$\\ce{KHCl2}$**, **$\\ce{KHBr2}$**, and **$\\ce{KHI2}$** do not?",
      "a": "In $\\ce{KHF2}$, the strong **symmetrical hydrogen bond** $[\\ce{F\\cdots H\\cdots F}]^-$ stabilises the $\\ce{HF2-}$ anion (one of the strongest H-bonds known, $\\approx 163\\,\\text{kJ/mol}$). $\\ce{Cl, Br, I}$ cannot form such strong H-bonds, so $\\ce{KHCl2}$ does not exist.",
      "trap": "$\\ce{HF2-}$ is linear and symmetric — both F–H distances are equal!",
      "id": "chem-13-112"
    },
    {
      "type": "concept",
      "q": "Give the **boiling point order** of Group 15, Group 16, and Group 17 hydrides.",
      "a": "- **Group 16:** $\\ce{H2O > H2Te > H2Se > H2S}$ (H-bonding lifts $\\ce{H2O}$ to #1; others follow molar mass / London forces).\n- **Group 17:** $\\ce{HF > HI > HBr > HCl}$ (H-bonding lifts $\\ce{HF}$ to #1).\n- **Group 15:** $\\ce{BiH3 > SbH3 > NH3 > AsH3 > PH3}$ (note: $\\ce{SbH3}$ and $\\ce{BiH3}$ have higher bp than $\\ce{NH3}$ due to large molar mass!).",
      "trap": "Watch Group 15 carefully: $\\ce{NH3}$ is NOT the highest-boiling hydride of Group 15 — $\\ce{SbH3}$ ($256\\,\\text{K}$) > $\\ce{NH3}$ ($240\\,\\text{K}$)!",
      "id": "chem-13-113"
    },
    {
      "type": "concept",
      "q": "Why does **acetic acid ($\\ce{CH3COOH}$)** show an apparent molar mass of **$120\\,\\text{g/mol}$** (double of $60$) in benzene?",
      "a": "In non-polar solvents like benzene (and in the vapour phase), acetic acid forms a cyclic **8-membered H-bonded dimer** via two strong intermolecular $\\ce{O-H\\cdots O=C}$ hydrogen bonds, doubling its apparent molar mass (van 't Hoff factor $i \\approx 0.5$).",
      "trap": "In water, $\\ce{CH3COOH}$ H-bonds with water instead of dimerising, so it does NOT dimerise in aqueous solution.",
      "id": "chem-13-114"
    },
    {
      "type": "problem",
      "q": "In which substance is hydrogen bonding strongest: $\\ce{HCl, H2O, HI, H2S}$? (NCERT Exemplar Q11)",
      "a": "$\\ce{HCl, HI, H2S}$ do not form H-bonds. Only **$\\ce{H2O}$** forms strong 3D intermolecular hydrogen bonds (4 per molecule).\n\nAnswer: **$\\ce{H2O}$**.",
      "trap": "Do not confuse acidic strength ($\\ce{HI > HCl}$) with hydrogen-bonding ability ($\\ce{H2O}$ only).",
      "id": "chem-13-115"
    },
    {
      "type": "concept",
      "q": "Why is **ethanol ($\\ce{C2H5OH}$)** completely miscible with water and higher-boiling than its isomer **dimethyl ether ($\\ce{CH3OCH3}$)**?",
      "a": "Ethanol has an $-\\ce{OH}$ group that forms **intermolecular H-bonds** both with itself (raising bp to $78^\\circ\\text{C}$ vs $-24^\\circ\\text{C}$ for $\\ce{CH3OCH3}$) and with water molecules (giving complete miscibility). Dimethyl ether has no O–H donor bond.",
      "trap": "Isomers with identical molar mass ($46\\,\\text{g/mol}$) can differ by $>100^\\circ\\text{C}$ in boiling point solely due to H-bonding!",
      "id": "chem-13-116"
    },
    {
      "type": "problem",
      "q": "Predict the shape and hybridisation of **$\\ce{I3-}$, $\\ce{I3+}$, and $\\ce{I5-}$** (frequently paired in JEE Main).",
      "a": "- **$\\ce{I3-}$:** $H = \\frac{7+2+1}{2} = 5$ ($sp^3d$, 2 bp + 3 lp) $\\implies$ **Linear**.\n- **$\\ce{I3+}$:** $H = \\frac{7+2-1}{2} = 4$ ($sp^3$, 2 bp + 2 lp) $\\implies$ **Bent (V-shaped)**.\n- **$\\ce{I5-}$:** consists of central $\\ce{I-}$ bridged to two $\\ce{I2}$ units in a **V-shaped (bent)** arrangement.",
      "trap": "$\\ce{I3-}$ is linear, $\\ce{I3+}$ is bent — never swap their charges!",
      "id": "chem-13-117"
    },
    {
      "type": "problem",
      "q": "Find the hybridisation and number of **$\\pi$-bonds** of type $p\\pi\\text{–}p\\pi$ vs $p\\pi\\text{–}d\\pi$ in **$\\ce{SO2}$** and **$\\ce{SO3}$**.",
      "a": "- **$\\ce{SO2}$** ($sp^2$): 2 $\\sigma$ bonds, 1 lp, **one $p\\pi\\text{–}p\\pi$** and **one $p\\pi\\text{–}d\\pi$** bond.\n- **$\\ce{SO3}$** ($sp^2$): 3 $\\sigma$ bonds, 0 lp, **one $p\\pi\\text{–}p\\pi$** and **two $p\\pi\\text{–}d\\pi$** bonds.",
      "trap": "In $sp^2$ sulphur, only ONE unhybridised $3p$ orbital remains for $p\\pi\\text{–}p\\pi$ bonding; every additional $\\pi$-bond must use $3d$ orbitals ($p\\pi\\text{–}d\\pi$)!",
      "id": "chem-13-118"
    },
    {
      "type": "problem",
      "q": "Find the number of **$p\\pi\\text{–}d\\pi$ bonds** in **$\\ce{SO4^{2-}}$, $\\ce{PO4^{3-}}$, and $\\ce{ClO4-}$**.",
      "a": "All three central atoms are **$sp^3$** (so ZERO unhybridised $p$-orbitals remain — ALL $\\pi$-bonds are $p\\pi\\text{–}d\\pi$):\n- **$\\ce{PO4^{3-}}$:** $1\\,p\\pi\\text{–}d\\pi$ bond.\n- **$\\ce{SO4^{2-}}$:** $2\\,p\\pi\\text{–}d\\pi$ bonds.\n- **$\\ce{ClO4-}$:** $3\\,p\\pi\\text{–}d\\pi$ bonds.",
      "trap": "Because $sp^3$ uses all three $p$-orbitals ($p_x, p_y, p_z$), $p\\pi\\text{–}p\\pi$ bonding is IMPOSSIBLE in $\\ce{PO4^{3-}, SO4^{2-}, ClO4-}$!",
      "id": "chem-13-119"
    },
    {
      "type": "concept",
      "q": "Why is **trisilylamine $\\ce{N(SiH3)3}$** trigonal planar ($sp^2$) and a weak base, whereas **trimethylamine $\\ce{N(CH3)3}$** is pyramidal ($sp^3$) and a strong base?",
      "a": "In $\\ce{N(SiH3)3}$, the lone pair on N delocalises into the **vacant $3d$ orbitals of Si** via **$p\\pi\\text{–}d\\pi$ back-bonding**, re-hybridising N from $sp^3$ to **$sp^2$** (planar, $120^\\circ$) and making the lone pair unavailable for donation. Carbon in $\\ce{N(CH3)3}$ has no $2d$ orbitals.",
      "trap": "Back-bonding requires a lone-pair donor (2nd period: N, O, F) adjacent to a vacant orbital ($2p$ on B, or $3d$ on Si/P/S/Cl).",
      "id": "chem-13-120"
    },
    {
      "type": "concept",
      "q": "Explain the **Lewis acidity order** of boron trihalides: **$\\ce{BI3 > BBr3 > BCl3 > BF3}$**.",
      "a": "Contrary to electronegativity, $\\ce{BF3}$ is the **weakest** Lewis acid because the $2p$ orbital of F and vacant $2p$ orbital of B match closely in size and energy, giving strong **$2p\\pi\\text{–}2p\\pi$ back-bonding** that reduces electron deficiency on B. Back-bonding weakens down the group ($2p\\text{–}2p > 2p\\text{–}3p > 2p\\text{–}4p > 2p\\text{–}5p$).",
      "trap": "This is one of the highest-yield exceptions in all of JEE Inorganic Chemistry!",
      "id": "chem-13-121"
    },
    {
      "type": "concept",
      "q": "Why does **$\\ce{BF3}$** stay monomeric while **$\\ce{BH3}$** dimerises to $\\ce{B2H6}$ and **$\\ce{AlCl3}$** dimerises to $\\ce{Al2Cl6}$?",
      "a": "- **$\\ce{BF3}$:** strong intramolecular $2p\\pi\\text{–}2p\\pi$ back-bonding from F satisfies B's electron deficiency $\\implies$ monomer.\n- **$\\ce{BH3}$:** H has no lone pairs, so it dimerises via $3c\\text{–}2e^-$ banana bonds ($\\ce{B2H6}$).\n- **$\\ce{AlCl3}$:** Al ($3p$)–Cl ($3p$) back-bonding is weak, so Cl donates a lone pair via coordinate ($3c\\text{–}4e^-$) bridges to form **$\\ce{Al2Cl6}$** (Al is $sp^3$ tetrahedral).",
      "trap": "Notice the bridge difference: $\\ce{B2H6}$ has $3c\\text{–}2e^-$ bridges, while $\\ce{Al2Cl6}$ has normal $3c\\text{–}4e^-$ coordinate Cl bridges!",
      "id": "chem-13-122"
    },
    {
      "type": "problem",
      "q": "Compare the **$\\ce{C-C}$ bond lengths** and **coplanarity** in **ethane ($\\ce{C2H6}$), ethene ($\\ce{C2H4}$), ethyne ($\\ce{C2H2}$), and allene ($\\ce{CH2=C=CH2}$)**.",
      "a": "- Bond lengths: $\\ce{C2H2}$ ($120\\,\\text{pm}$) < $\\ce{C2H4}$ ($134\\,\\text{pm}$) < $\\ce{C2H6}$ ($154\\,\\text{pm}$).\n- **Allene ($\\ce{CH2=C=CH2}$):** central C is $sp$; its two $\\pi$-bonds use perpendicular $p_x$ and $p_y$ orbitals $\\implies$ the two terminal $\\ce{CH2}$ planes are **perpendicular ($90^\\circ$)**, so allene is **non-planar**!",
      "trap": "Even number of cumulated double bonds ($\\ce{CH2=C=CH2}$) $\\implies$ terminal groups are PERPENDICULAR; odd number ($\\ce{CH2=C=C=CH2}$) $\\implies$ COPLANAR!",
      "id": "chem-13-123"
    },
    {
      "type": "problem",
      "q": "Determine the **shape, hybridisation, and dipole moment** of **$\\ce{XeF4}$**, **$\\ce{XeF5-}$**, and **$\\ce{XeF5+}$**.",
      "a": "- **$\\ce{XeF4}$:** $H = 6$ ($sp^3d^2$, 4 bp + 2 lp) $\\implies$ **Square planar**, $\\mu = 0$.\n- **$\\ce{XeF5-}$:** $H = 7$ ($sp^3d^3$, 5 bp + 2 lp) $\\implies$ **Pentagonal planar**, $\\mu = 0$.\n- **$\\ce{XeF5+}$:** $H = 6$ ($sp^3d^2$, 5 bp + 1 lp) $\\implies$ **Square pyramidal**, $\\mu \\ne 0$.",
      "trap": "$\\ce{XeF5-}$ is the famous **pentagonal planar** ion (both lone pairs sit axially, $180^\\circ$ apart)!",
      "id": "chem-13-124"
    },
    {
      "type": "problem",
      "q": "Identify the **bond order and magnetism** of **$\\ce{KO2}$** (potassium superoxide) and **$\\ce{Na2O2}$** (sodium peroxide).",
      "a": "- **$\\ce{KO2}$** contains $\\ce{O2-}$ ($17\\,e^-$): **BO = 1.5**, 1 unpaired $e^-$ $\\implies$ **paramagnetic** (yellow-orange).\n- **$\\ce{Na2O2}$** contains $\\ce{O2^{2-}}$ ($18\\,e^-$): **BO = 1.0**, 0 unpaired $e^-$ $\\implies$ **diamagnetic**.",
      "trap": "$\\ce{KO2}$ is paramagnetic purely because of the superoxide anion $\\ce{O2-}$, NOT $\\ce{K+}$.",
      "id": "chem-13-125"
    },
    {
      "type": "problem",
      "q": "Count the number of **$\\text{P–O–P}$** and **$\\text{P=O}$** bonds in **$\\ce{P4O6}$** and **$\\ce{P4O10}$**.",
      "a": "Both have a tetrahedral $\\ce{P4}$ core with 6 edges bridged by O:\n- **$\\ce{P4O6}$:** $6$ $\\text{P–O–P}$ bridges, $0$ $\\text{P=O}$ bonds, $4$ lone pairs on P ($16$ total lone pairs).\n- **$\\ce{P4O10}$:** $6$ $\\text{P–O–P}$ bridges, $4$ terminal $\\text{P=O}$ bonds, $0$ lone pairs on P ($20$ total lone pairs on O).",
      "trap": "In $\\ce{P4O10}$, each P is $sp^3$ bonded to 4 O atoms (3 bridging + 1 terminal $\\text{P=O}$), giving 16 $\\sigma$ + 4 $\\pi$ bonds total.",
      "id": "chem-13-126"
    },
    {
      "type": "problem",
      "q": "Find the **hybridisation of C, N, O** in $\\ce{HCONH2}$ (formamide) and explain why the $\\ce{C-N}$ bond has partial double-bond character.",
      "a": "Because the lone pair on N delocalises into the carbonyl $\\pi^*$-orbital ($\\ce{O=CH-NH2 <-> ^-O-CH=NH2+}$), **N re-hybridises from $sp^3$ to $sp^2$** so its lone pair sits in a $p$-orbital parallel to the $\\ce{C=O}$ $\\pi$-system. Thus C, N, and O are all **$sp^2$** and formamide is planar.",
      "trap": "Whenever a lone pair participates in resonance (amides, aniline, pyrrole, furan), it is NOT counted in the steric number for hybridisation!",
      "id": "chem-13-127"
    },
    {
      "type": "problem",
      "q": "How many **equatorial and axial** bonds are in $\\ce{SF6}$ and $\\ce{IF7}$, and are all bonds equal in $\\ce{SF6}$?",
      "a": "- **$\\ce{SF6}$** ($sp^3d^2$, octahedral): **ALL 6 S–F bonds are 100% identical** ($156\\,\\text{pm}$, all angles $90^\\circ$/$180^\\circ$) — there is no axial/equatorial distinction in a regular octahedron.\n- **$\\ce{IF7}$** ($sp^3d^3$, PBP): 2 axial bonds (shorter) and 5 equatorial bonds (longer, at $72^\\circ$).",
      "trap": "Students often mistakenly think octahedral $\\ce{SF6}$ has longer axial bonds like $\\ce{PCl5}$ — in regular octahedral $\\ce{SF6}$, all 6 bonds are strictly equivalent!",
      "id": "chem-13-128"
    },
    {
      "type": "concept",
      "q": "Why is **$\\ce{CO}$** a better $\\sigma$-donor through **carbon** rather than oxygen despite oxygen being more electronegative?",
      "a": "In $\\ce{CO}$ ($14\\,e^-$), the HOMO is a slightly antibonding $\\sigma$ orbital localised predominantly on the **less electronegative carbon atom** (and formal charge on C in $:^{-}\\ce{C#O}^+:$ is $-1$). Hence $\\ce{CO}$ donates its carbon lone pair to metals in carbonyls.",
      "trap": "Carbonyls ALWAYS bind $\\ce{M<-C#O}$ through carbon, reinforced by $\\pi$ back-donation into $\\pi^*$ of $\\ce{CO}$.",
      "id": "chem-13-129"
    },
    {
      "type": "problem",
      "q": "Arrange the following in **increasing order of ionic character**: $\\ce{C-H, N-H, O-H, F-H}$ (NCERT Exemplar Q43).",
      "a": "Electronegativity values: $\\text{H}(2.1), \\text{C}(2.5), \\text{N}(3.0), \\text{O}(3.5), \\text{F}(4.0)$.\nElectronegativity differences $\\Delta\\text{EN}$:\n- $\\ce{C-H}$: $0.4$ · $\\ce{N-H}$: $0.9$ · $\\ce{O-H}$: $1.4$ · $\\ce{F-H}$: $1.9$.\n\nIncreasing ionic character: **$\\ce{C-H < N-H < O-H < F-H}$**.",
      "trap": "Greater $\\Delta\\text{EN}$ between two bonded atoms directly gives greater bond polarity and ionic character.",
      "id": "chem-13-130"
    }
  ]
});
