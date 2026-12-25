window.JEE_REGISTER_CHAPTER({
  "id": "chem-03",
  "subject": "Chemistry",
  "name": "Chemical Thermodynamics & Thermochemistry",
  "class": "11",
  "section": "Physical Chemistry",
  "priority": "High",
  "weightage": 4.2,
  "books": "NCERT -> N. Awasthi -> Neeraj Kumar -> PYQs",
  "strategy": "Master IUPAC sign conventions (ΔU = q + w), isothermal/adiabatic work, ΔH = ΔU + Δn_g RT, Hess's Law & Born–Haber cycles, ΔS, ΔG = ΔH − TΔS, and ΔG° = −RT ln K.",
  "cards": [
    {
      "id": "chem-03-001",
      "type": "concept",
      "subtopic": "Open, Closed & Isolated Systems",
      "q": "Classify open, closed, and isolated thermodynamic systems by matter and energy exchange across the boundary.",
      "a": "- **Open system:** Exchanges both **matter and energy** with surroundings (e.g., reactants in an open beaker, human body).\n- **Closed system:** Exchanges **energy** (heat/work) but **not matter** (e.g., reactants in a sealed conducting steel vessel).\n- **Isolated system:** Exchanges **neither matter nor energy** (e.g., coffee in an ideal thermos flask; the universe).",
      "trap": "A sealed glass bulb with reacting gases is a CLOSED system (heat still crosses glass), NOT isolated!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-002",
      "type": "concept",
      "subtopic": "Extensive vs Intensive Properties",
      "q": "Distinguish extensive and intensive properties with key JEE examples, and state the ratio rule.",
      "a": "- **Extensive** (depend on quantity/size of matter; additive): Mass ($m$), Volume ($V$), Internal energy ($U$), Enthalpy ($H$), Entropy ($S$), Gibbs energy ($G$), Heat capacity ($C$).\n- **Intensive** (independent of size; non-additive): Temperature ($T$), Pressure ($P$), Density ($\\rho$), Molar volume ($V_m$), Specific heat ($c$), Molar heat capacity ($C_m$), Refractive index, pH, $E^\\circ_{\\text{cell}}$, Concentration ($M$, $m$, $x$).\n- **Ratio rule:** Ratio of two extensive properties is ALWAYS intensive (e.g., $\\rho = m/V$, $C_m = C/n$, $H_m = H/n$).",
      "trap": "Heat capacity ($C$) is EXTENSIVE, whereas specific heat capacity ($c$) and molar heat capacity ($C_m$) are INTENSIVE!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-003",
      "type": "trap",
      "subtopic": "State Functions vs Path Functions",
      "q": "Which thermodynamic quantities are state functions and which are path functions? What is $\\oint dX$ for each?",
      "a": "- **State functions** (depend only on initial & final states; $\\oint dX = 0$ in a cyclic process): $P, V, T, U, H, S, G$.\n- **Path functions** (depend on the process path; $\\oint \\delta X \\neq 0$ in general): Heat ($q$) and Work ($w$).\n- **Special cases:** $q_V = \\Delta U$ and $q_P = \\Delta H$ become state functions ONLY under constant-$V$ or constant-$P$ constraints; $q + w = \\Delta U$ is always a state function!",
      "trap": "NCERT Exemplar Q3: Neither $q$ nor $w$ is a state function individually, but their sum $q + w = \\Delta U$ IS a state function!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-004",
      "type": "concept",
      "subtopic": "Reversible vs Irreversible Processes",
      "q": "Compare reversible (quasi-static) and irreversible thermodynamic processes in terms of driving force, equilibrium, and work.",
      "a": "- **Reversible process:** Infinitesimally slow ($P_{\\text{ext}} = P_{\\text{int}} \\pm dP$), system stays in equilibrium at every stage, takes infinite steps/time, yields **maximum work output** in expansion ($|w_{\\text{rev}}| > |w_{\\text{irrev}}|$) and requires **minimum work input** in compression ($w_{\\text{rev}} < w_{\\text{irrev}}$).\n- **Irreversible process:** Finite driving force ($P_{\\text{ext}} \\neq P_{\\text{int}}$), rapid, real-world spontaneous processes.",
      "trap": "In expansion $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$, but in COMPRESSION you must do MORE work irreversibly: $|w_{\\text{irrev,comp}}| > |w_{\\text{rev,comp}}|$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-005",
      "type": "trap",
      "subtopic": "IUPAC Chemistry vs Physics Sign Convention",
      "q": "State the exact IUPAC Chemistry sign convention for $\\Delta U$, $q$, and $w$ used in JEE Main Chemistry.",
      "a": "- **First Law (Chemistry):** $\\Delta U = q + w$.\n- $q > 0$: heat **absorbed** by system (endothermic); $q < 0$: heat **released** (exothermic).\n- $w > 0$: work done **on** system (compression, $\\Delta V < 0$); $w < 0$: work done **by** system (expansion, $\\Delta V > 0$).\n- Pressure–volume work: $w = -\\int P_{\\text{ext}}\\,dV$.",
      "trap": "Physics uses $\\Delta U = Q - W$ with $W = +\\int P\\,dV$. Never mix Physics and Chemistry signs in the same problem!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-006",
      "type": "concept",
      "subtopic": "Internal Energy (U) of an Ideal Gas",
      "q": "For an ideal gas, what variable(s) does internal energy $U$ depend on? What about a real gas?",
      "a": "- For an **ideal gas**, intermolecular forces are zero, so $U$ (and $H = U + nRT$) depends **ONLY on temperature $T$** (for fixed moles $n$).\n- Hence for ANY isothermal process of an ideal gas: $\\Delta T = 0 \\implies \\Delta U = 0$ and $\\Delta H = 0$.\n- For a **real gas**, $U$ depends on both $T$ and $V$ (due to intermolecular potential energy).",
      "trap": "For an ideal gas, $\\Delta U = nC_V\\Delta T$ and $\\Delta H = nC_P\\Delta T$ hold for ALL processes (not just constant $V$ or constant $P$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-007",
      "type": "concept",
      "subtopic": "Zeroth Law & Thermodynamic Equilibrium",
      "q": "What does the Zeroth Law of Thermodynamics define, and what are the three conditions for complete thermodynamic equilibrium?",
      "a": "- **Zeroth Law:** If A is in thermal equilibrium with C, and B is in thermal equilibrium with C, then A and B are in thermal equilibrium with each other — defines **Temperature ($T$)**.\n- **Thermodynamic equilibrium** requires simultaneously: (1) **Thermal** (uniform $T$), (2) **Mechanical** (no unbalanced forces / uniform $P$), and (3) **Chemical** (no net reaction or diffusion) equilibrium.",
      "trap": "Thermal equilibrium alone is not enough for thermodynamic equilibrium if pressure gradients or net chemical reactions exist.",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-008",
      "type": "problem",
      "subtopic": "Extensive vs Intensive Identification (NCERT Exemplar)",
      "q": "**[NCERT Exemplar Ch. 6]** Identify which of the following are intensive properties: (i) Volume, (ii) Molar heat capacity, (iii) Gibbs free energy, (iv) Density, (v) Enthalpy, (vi) Temperature, (vii) EMF of a cell ($E^\\circ$).",
      "a": "**Intensive:** (ii) Molar heat capacity, (iv) Density, (vi) Temperature, (vii) EMF of a cell ($E^\\circ$).\n- **Extensive:** (i) Volume, (iii) Gibbs free energy, (v) Enthalpy.\n- Doubling the reaction doubles $\\Delta G^\\circ$, $\\Delta H^\\circ$, and $n$, so $E^\\circ = -\\Delta G^\\circ/(nF)$ stays unchanged (intensive!).",
      "trap": "This is why $E^\\circ$ values are NEVER multiplied by stoichiometric coefficients when balancing redox reactions!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-009",
      "type": "problem",
      "subtopic": "State Function Check (NCERT Exemplar Q1/Q3)",
      "q": "**[NCERT Exemplar Ch. 6]** In an isothermal reversible process of an ideal gas, which of the following are zero: $\\Delta U$, $\\Delta H$, $q$, $w$, $\\Delta S$?",
      "a": "**Only $\\Delta U = 0$ and $\\Delta H = 0$.**\n- Since $\\Delta T = 0$ for an ideal gas, $\\Delta U = nC_V\\Delta T = 0$ and $\\Delta H = nC_P\\Delta T = 0$.\n- $w = -nRT\\ln(V_2/V_1) \\neq 0$, $q = -w \\neq 0$, and $\\Delta S = nR\\ln(V_2/V_1) \\neq 0$ (assuming $V_2 \\neq V_1$).",
      "trap": "Students often mistakenly think isothermal means $q = 0$ — that is ADIABATIC, not isothermal!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-010",
      "type": "problem",
      "subtopic": "Cyclic Process First Law Check",
      "q": "**[JEE Practice]** An ideal gas undergoes a cyclic process $A \\to B \\to C \\to A$ in which it absorbs $350\\text{ J}$ of heat along $A \\to B$, does $120\\text{ J}$ of work along $B \\to C$, and rejects $200\\text{ J}$ of heat along $C \\to A$. Find the net work $w_{\\text{net}}$ done ON the gas in one full cycle.",
      "a": "**$-150\\text{ J}$** (i.e., $150\\text{ J}$ of net work done BY the gas).\n- For a complete cycle, $\\Delta U_{\\text{cycle}} = 0$.\n- $q_{\\text{net}} = +350 - 200 = +150\\text{ J}$.\n- From $\\Delta U = q_{\\text{net}} + w_{\\text{net}} = 0 \\implies w_{\\text{net}} = -q_{\\text{net}} = \\mathbf{-150\\text{ J}}$.",
      "trap": "Notice the $120\\text{ J}$ on $B\\to C$ is a distractor — total cycle work depends ONLY on $q_{\\text{net}}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-011",
      "type": "problem",
      "subtopic": "Unit Conversion Trap: L·atm to Joules",
      "q": "**[JEE Practice]** Express $1\\text{ L}\\cdot\\text{atm}$ and $1\\text{ L}\\cdot\\text{bar}$ in Joules.",
      "a": "- **$1\\text{ L}\\cdot\\text{atm} = 101.325\\text{ J} \\approx 101.3\\text{ J}$** (since $1\\text{ L} = 10^{-3}\\text{ m}^3$ and $1\\text{ atm} = 101325\\text{ Pa}$).\n- **$1\\text{ L}\\cdot\\text{bar} = 100\\text{ J}$** exactly (since $1\\text{ bar} = 10^5\\text{ Pa}$).\n- Also $1\\text{ dm}^3\\cdot\\text{kPa} = 10^{-3}\\text{ m}^3 \\times 10^3\\text{ Pa} = \\mathbf{1\\text{ J}}$!",
      "trap": "Memorise $1\\text{ dm}^3 \\cdot 1\\text{ kPa} = 1\\text{ J}$ — it turns 27 Jan 2024 S1 into a 3-second mental calculation!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-012",
      "type": "problem",
      "subtopic": "Extensive/Intensive Ratio Trap",
      "q": "**[JEE Practice]** If $X$ and $Y$ are two extensive properties, which of the following is/are ALWAYS intensive: (a) $X + Y$, (b) $X/Y$, (c) $dX/dY$, (d) $X \\cdot Y$?",
      "a": "**(b) $X/Y$ and (c) $dX/dY$ are intensive.**\n- Scaling the system by factor $\\lambda$: $X \\to \\lambda X$, $Y \\to \\lambda Y$.\n- $X + Y \\to \\lambda(X+Y)$ (extensive); $X\\cdot Y \\to \\lambda^2 XY$ (neither extensive nor intensive); $X/Y$ and $dX/dY$ are invariant under $\\lambda$ (intensive!).",
      "trap": "Partial molar quantities like chemical potential $\\mu_i = (\\partial G/\\partial n_i)_{T,P,n_j}$ are intensive by the $dX/dY$ rule!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-013",
      "type": "diagram",
      "subtopic": "P–V Expansion Work Comparison (SVG)",
      "q": "Compare the P–V indicator curves and magnitudes of work for isothermal reversible, adiabatic reversible, and irreversible expansion from $V_1$ to $V_2$.",
      "a": "- **Work = area under $P$–$V$ curve** ($w = -\\int P_{\\text{ext}}\\,dV$).\n- **Slope ratio at any point:** $\\left(\\frac{dP}{dV}\\right)_{\\text{adia}} = \\gamma\\left(\\frac{dP}{dV}\\right)_{\\text{iso}}$ (since $\\gamma > 1$, the adiabat is steeper).\n- **For expansion ($V_1 \\to V_2$):** $|w_{\\text{iso,rev}}| > |w_{\\text{adia,rev}}| > |w_{\\text{irrev}}|$.\n- **For compression ($V_2 \\to V_1$):** $|w_{\\text{irrev}}| > |w_{\\text{adia,rev}}| > |w_{\\text{iso,rev}}|$.",
      "trap": "In compression from the same initial state to the same final volume, the adiabat goes ABOVE the isotherm!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"100%\"><rect x=\"0\" y=\"0\" width=\"420\" height=\"240\" rx=\"10\" fill=\"#0f172a\"/><text x=\"210\" y=\"24\" text-anchor=\"middle\" fill=\"#f8fafc\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\">P–V Expansion Work: Reversible vs Irreversible</text><line x1=\"56\" y1=\"196\" x2=\"386\" y2=\"196\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><line x1=\"56\" y1=\"196\" x2=\"56\" y2=\"42\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><polygon points=\"386,196 378,192 378,200\" fill=\"#94a3b8\"/><polygon points=\"56,42 52,50 60,50\" fill=\"#94a3b8\"/><text x=\"394\" y=\"200\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">V</text><text x=\"44\" y=\"48\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">P</text><rect x=\"96\" y=\"152\" width=\"224\" height=\"44\" fill=\"#f59e0b\" fill-opacity=\"0.18\"/><path d=\"M 96 64 Q 170 108 320 126\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M 96 64 Q 152 134 320 152\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"2.5\"/><line x1=\"96\" y1=\"152\" x2=\"320\" y2=\"152\" stroke=\"#f59e0b\" stroke-width=\"2.2\" stroke-dasharray=\"6,4\"/><line x1=\"96\" y1=\"64\" x2=\"96\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"320\" y1=\"126\" x2=\"320\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><circle cx=\"96\" cy=\"64\" r=\"4\" fill=\"#f8fafc\"/><circle cx=\"320\" cy=\"126\" r=\"3.5\" fill=\"#38bdf8\"/><circle cx=\"320\" cy=\"152\" r=\"3.5\" fill=\"#34d399\"/><text x=\"96\" y=\"212\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"11\">V₁</text><text x=\"320\" y=\"212\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"11\">V₂</text><text x=\"48\" y=\"68\" text-anchor=\"end\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"11\">P₁</text><text x=\"48\" y=\"156\" text-anchor=\"end\" fill=\"#f59e0b\" font-family=\"sans-serif\" font-size=\"10\">P_ext</text><text x=\"242\" y=\"96\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Isothermal rev (PV=k)</text><text x=\"236\" y=\"142\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Adiabatic rev (PVᵞ=k)</text><text x=\"208\" y=\"178\" text-anchor=\"middle\" fill=\"#fbbf24\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Irrev Area = P_ext(V₂−V₁)</text><text x=\"210\" y=\"230\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Exp: |w_iso,rev| &gt; |w_adia,rev| &gt; |w_irrev| (Rev. for comp.)</text></svg>"
    },
    {
      "id": "chem-03-014",
      "type": "formula",
      "subtopic": "Work Formulas Master Sheet (Ideal Gas)",
      "q": "Write the exact work formulas ($w$ in IUPAC Chemistry convention) for: (1) Isochoric, (2) Isobaric, (3) Isothermal reversible, (4) Isothermal irreversible, (5) Adiabatic reversible, (6) Adiabatic irreversible.",
      "a": "1. **Isochoric ($\\Delta V = 0$):** $w = 0$, $q_V = \\Delta U = nC_V\\Delta T$.\n2. **Isobaric ($P = \\text{const}$):** $w = -P\\Delta V = -nR\\Delta T$.\n3. **Isothermal reversible:** $w = -nRT\\ln\\frac{V_2}{V_1} = -2.303 nRT\\log_{10}\\frac{V_2}{V_1} = -nRT\\ln\\frac{P_1}{P_2}$.\n4. **Isothermal irreversible:** $w = -P_{\\text{ext}}(V_2 - V_1)$.\n5. **Adiabatic reversible:** $w = \\Delta U = nC_V(T_2 - T_1) = \\frac{nR(T_2 - T_1)}{\\gamma - 1} = \\frac{P_2V_2 - P_1V_1}{\\gamma - 1}$.\n6. **Adiabatic irreversible:** $w = \\Delta U = nC_V(T_2 - T_1) = -P_{\\text{ext}}(V_2 - V_1)$.",
      "trap": "Never use $TV^{\\gamma-1} = \\text{const}$ for an IRREVERSIBLE adiabatic process — use $nC_V(T_2 - T_1) = -P_{\\text{ext}}(V_2 - V_1)$ instead!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-015",
      "type": "formula",
      "subtopic": "Adiabatic Reversible Relations (Poisson's Equations)",
      "q": "Write all three Poisson equations for a reversible adiabatic process of an ideal gas, and the values of $C_V, C_P, \\gamma$ for monoatomic, diatomic, and nonlinear polyatomic gases.",
      "a": "- **Poisson equations:** $PV^\\gamma = \\text{const}$, $TV^{\\gamma - 1} = \\text{const}$, $T^\\gamma P^{1 - \\gamma} = \\text{const}$.\n- **Monoatomic** (He, Ne, Ar): $C_V = \\frac{3}{2}R$, $C_P = \\frac{5}{2}R$, $\\gamma = \\frac{5}{3} \\approx 1.67$.\n- **Diatomic / linear** ($\text{N}_2, \text{O}_2, \text{CO}_2$ at room $T$): $C_V = \\frac{5}{2}R$, $C_P = \\frac{7}{2}R$, $\\gamma = \\frac{7}{5} = 1.40$.\n- **Nonlinear polyatomic** ($\text{CH}_4, \text{NH}_3, \text{H}_2\text{O}$): $C_V = 3R$, $C_P = 4R$, $\\gamma = \\frac{4}{3} \\approx 1.33$.",
      "trap": "Check whether the problem specifies rigid-rotor (standard room $T$) or includes vibrational modes!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-016",
      "type": "problem",
      "subtopic": "Isothermal Irreversible Expansion Heat (27 Jan 2024 S1)",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** Three moles of an ideal gas at $300\\text{ K}$ expand isothermally from $30\\text{ dm}^3$ to $45\\text{ dm}^3$ against a constant opposing pressure of $80\\text{ kPa}$. Find the amount of heat transferred (in J).",
      "a": "**$1200\\text{ J}$** (absorbed by the gas).\n- Since the process is isothermal for an ideal gas: $\\Delta U = 0 \\implies q = -w$.\n- $w = -P_{\\text{ext}}(V_2 - V_1) = -(80\\text{ kPa})(45 - 30\\text{ dm}^3) = -80 \\times 15\\text{ J} = -1200\\text{ J}$ (since $1\\text{ kPa}\\cdot\\text{dm}^3 = 1\\text{ J}$).\n- Therefore $q = -w = \\mathbf{+1200\\text{ J}}$.",
      "trap": "Notice $n = 3\\text{ mol}$ and $T = 300\\text{ K}$ are NOT needed once $V_1, V_2, P_{\\text{ext}}$ are directly given!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-017",
      "type": "problem",
      "subtopic": "Isothermal Irreversible Compression Heat (4 Apr 2024 S2)",
      "q": "**[JEE Main 4 Apr 2024, Shift 2]** Three moles of an ideal gas are compressed isothermally from $60\\text{ L}$ to $20\\text{ L}$ using a constant external pressure of $5\\text{ atm}$. Find the heat exchange $Q$ (in L·atm).",
      "a": "**$-200\\text{ L}\\cdot\\text{atm}$.**\n- Irreversible work: $w = -P_{\\text{ext}}(V_2 - V_1) = -5\\text{ atm}\\times(20 - 60)\\text{ L} = +200\\text{ L}\\cdot\\text{atm}$.\n- Isothermal ideal gas: $\\Delta U = 0 \\implies Q = -w = \\mathbf{-200\\text{ L}\\cdot\\text{atm}}$ (heat is released during compression).",
      "trap": "Sign check: compression does positive work ON the gas ($w > 0$), so to stay isothermal the gas MUST release heat ($Q < 0$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-018",
      "type": "problem",
      "subtopic": "Isothermal Reversible Expansion Work (31 Jan 2024 S2)",
      "q": "**[JEE Main 31 Jan 2024, Shift 2]** $5\\text{ mol}$ of an ideal gas expands isothermally and reversibly from $10\\text{ L}$ to $100\\text{ L}$ at $300\\text{ K}$. If work $w = -x\\text{ J}$, find $x$ (nearest integer; $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$28721$.**\n- $w = -2.303\\,nRT\\log_{10}\\frac{V_2}{V_1} = -2.302585 \\times 5 \\times 8.314 \\times 300 \\times \\log_{10}(10)$.\n- $w = -2.302585 \\times 12471 \\approx -28716\\text{ J}$ (using $2.303$: $-2.303 \\times 12471 = -28720.7 \\approx \\mathbf{-28721\\text{ J}}$).\n- Hence $x = \\mathbf{28721}$.",
      "trap": "In JEE numericals, using $2.303$ vs $\\ln 10 = 2.302585$ can shift large 5-digit answers by ~5; NTA accepts the standard $2.303$ convention!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-019",
      "type": "problem",
      "subtopic": "Adiabatic Free Expansion of Ideal Gas (1 Feb 2024 S1)",
      "q": "**[JEE Main 1 Feb 2024, Shift 1]** Choose the correct condition for free expansion of an ideal gas under adiabatic conditions: (A) $q=0, \\Delta T \\neq 0, w=0$ (B) $q=0, \\Delta T < 0, w \\neq 0$ (C) $q \\neq 0, \\Delta T < 0, w=0$ (D) $q=0, \\Delta T = 0, w=0$.",
      "a": "**(D) $q = 0,\\; \\Delta T = 0,\\; w = 0$.**\n- Adiabatic $\\implies q = 0$.\n- Free expansion (against vacuum, $P_{\\text{ext}} = 0$) $\\implies w = -P_{\\text{ext}}\\Delta V = 0$.\n- First Law: $\\Delta U = q + w = 0 \\implies \\Delta T = 0$ (for an ideal gas, $U$ depends only on $T$).",
      "trap": "Free expansion is IRREVERSIBLE ($\\Delta S = nR\\ln(V_2/V_1) > 0$) even though $q = 0$, $w = 0$, and $\\Delta T = 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-020",
      "type": "problem",
      "subtopic": "Adiabatic Irreversible Expansion Against Constant Pressure (6 Apr 2024 S1)",
      "q": "**[JEE Main 6 Apr 2024, Shift 1]** An ideal gas with $\\bar{C}_V = \\frac{5}{2}R$ expands adiabatically against a constant external pressure of $1\\text{ atm}$ until its volume doubles. If $T_1 = 298\\text{ K}$ and $P_1 = 5\\text{ atm}$, find the final temperature $T_2$ (nearest integer, in K).",
      "a": "**$274\\text{ K}$.**\n- Adiabatic irreversible ($q = 0$): $\\Delta U = w \\implies nC_V(T_2 - T_1) = -P_{\\text{ext}}(V_2 - V_1)$.\n- Since $V_2 = 2V_1$, $V_2 - V_1 = V_1 = \\frac{nRT_1}{P_1}$.\n- $\\frac{5}{2}nR(T_2 - 298) = -1 \\cdot \\frac{nR(298)}{5} \\implies T_2 - 298 = -\\frac{2}{25}(298) = -23.84\\text{ K}$.\n- $T_2 = 298 - 23.84 = 274.16 \\approx \\mathbf{274\\text{ K}}$.",
      "trap": "DO NOT apply $T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1}$ here — expansion against constant $P_{\\text{ext}} = 1\\text{ atm}$ is IRREVERSIBLE!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-021",
      "type": "problem",
      "subtopic": "Isobaric Heating of Monoatomic Argon Gas (29 Jan 2025 S1)",
      "q": "**[JEE Main 29 Jan 2025, Shift 1]** $500\\text{ J}$ of energy is transferred as heat to $0.5\\text{ mol}$ of Argon gas at $298\\text{ K}$ and constant pressure $1.00\\text{ atm}$. Find the final temperature $T_f$ and $\\Delta U$ (taking $C_P \\approx 20\\text{ J K}^{-1}\\text{mol}^{-1}$, $C_V \\approx 12\\text{ J K}^{-1}\\text{mol}^{-1}$ or $C_V/C_P = 3/5$).",
      "a": "**$348\\text{ K}$ and $300\\text{ J}$.**\n- For monoatomic Argon at constant $P$: $q_P = \\Delta H = nC_P\\Delta T = 500\\text{ J}$.\n- $\\Delta U = nC_V\\Delta T = \\frac{C_V}{C_P} q_P = \\frac{3}{5}(500) = \\mathbf{300\\text{ J}}$ (exact, independent of $R$ rounding!).\n- With $C_P = \\frac{5}{2}R \\approx 20\\text{ J K}^{-1}\\text{mol}^{-1}$ (or $20.75$ giving $346.2\\text{ K}$): $\\Delta T = \\frac{500}{0.5 \\times 20} = 50\\text{ K} \\implies T_f = 298 + 50 = \\mathbf{348\\text{ K}}$.",
      "trap": "Lock in $\\Delta U = (C_V/C_P) q_P = q_P/\\gamma$ — it gives $\\Delta U = 300\\text{ J}$ in 2 seconds and eliminates half the options!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-022",
      "type": "problem",
      "subtopic": "Adiabatic Reversible Final Temperature",
      "q": "**[JEE Practice]** $1\\text{ mol}$ of an ideal monoatomic gas ($\\gamma = 5/3$) at $400\\text{ K}$ expands reversibly and adiabatically from volume $V$ to $8V$. Find the final temperature $T_2$ and work done $w$ (in terms of $R$).",
      "a": "**$T_2 = 100\\text{ K}$, $w = -450 R$.**\n- Reversible adiabatic: $T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1} \\implies T_2 = 400 \\cdot \\left(\\frac{1}{8}\\right)^{2/3} = 400 \\cdot \\frac{1}{4} = \\mathbf{100\\text{ K}}$.\n- $w = \\Delta U = nC_V(T_2 - T_1) = 1 \\cdot \\frac{3}{2}R(100 - 400) = \\mathbf{-450 R}$.",
      "trap": "Remember $8^{2/3} = (8^{1/3})^2 = 2^2 = 4$, and $w$ is NEGATIVE for expansion!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-023",
      "type": "problem",
      "subtopic": "Reversible vs Irreversible Adiabatic Final Temperature",
      "q": "**[JEE Practice]** Two identical samples of an ideal gas expand adiabatically from the same $(P_1, V_1, T_1)$ to the same final pressure $P_2$: sample A reversibly and sample B irreversibly against constant $P_{\\text{ext}} = P_2$. Compare $T_{2,\\text{rev}}$ and $T_{2,\\text{irrev}}$.",
      "a": "**$T_{2,\\text{irrev}} > T_{2,\\text{rev}}$** (the irreversible expansion cools LESS).\n- In expansion, $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$, so the reversible gas loses MORE internal energy ($\\Delta U_{\\text{rev}}$ is more negative).\n- Hence $T_{2,\\text{rev}} < T_{2,\\text{irrev}}$ and $V_{2,\\text{irrev}} > V_{2,\\text{rev}}$ (at the same $P_2$).",
      "trap": "In COMPRESSION to the same $P_2$, $|w_{\\text{irrev}}| > |w_{\\text{rev}}|$, so $T_{2,\\text{irrev}} > T_{2,\\text{rev}}$ ALSO holds! Irreversible adiabatic ALWAYS ends hotter than reversible adiabatic!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-024",
      "type": "problem",
      "subtopic": "Two-Step Irreversible Isothermal Compression Minimum Work (JEE Adv 2026 Pattern)",
      "q": "**[JEE Advanced 2026, Paper 1]** $0.5\\text{ mol}$ of an ideal gas at $2\\text{ bar}$ and $600\\text{ K}$ is compressed isothermally in two irreversible steps: first against constant pressure $P$ ($2 < P < 8$), then against $8\\text{ bar}$ (each step ends when $P_{\\text{gas}} = P_{\\text{ext}}$). Find the minimum total work $|W|$ (in terms of $R$).",
      "a": "**$600 R\\text{ J}$.**\n- At constant $T$: $V_1 = \\frac{nRT}{2}$, $V_{\\text{mid}} = \\frac{nRT}{P}$, $V_2 = \\frac{nRT}{8}$ with $nRT = 0.5 \\times 600 R = 300 R$.\n- $W = -P(V_{\\text{mid}} - V_1) - 8(V_2 - V_{\\text{mid}}) = nRT\\left(\\frac{P}{2} - 1 + \\frac{8}{P} - 1\\right) = 300 R\\left(\\frac{P}{2} + \\frac{8}{P} - 2\\right)$.\n- By AM–GM: $\\frac{P}{2} + \\frac{8}{P} \\ge 2\\sqrt{\\frac{P}{2}\\cdot\\frac{8}{P}} = 4$ (minimum at $P = \\sqrt{2\\times 8} = 4\\text{ bar}$).\n- Thus $W_{\\min} = 300 R(4 - 2) = \\mathbf{600 R\\text{ J}}$.",
      "trap": "Geometric-mean rule: minimum irreversible compression work in 2 steps occurs at $P = \\sqrt{P_1 P_2}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-025",
      "type": "problem",
      "subtopic": "Isothermal Reversible vs Irreversible Work Ratio",
      "q": "**[JEE Practice]** $1\\text{ mol}$ of an ideal gas at $300\\text{ K}$ expands isothermally from $10\\text{ atm}$ to $1\\text{ atm}$. Compare the work done (in terms of $RT$) when expanded (a) reversibly, and (b) irreversibly in a single step against $1\\text{ atm}$.",
      "a": "- **(a) Reversible:** $w_{\\text{rev}} = -RT\\ln\\frac{10}{1} = \\mathbf{-2.303 RT}$.\n- **(b) Single-step irreversible:** $V_1 = \\frac{RT}{10}$, $V_2 = \\frac{RT}{1} \\implies w_{\\text{irrev}} = -1\\left(RT - \\frac{RT}{10}\\right) = \\mathbf{-0.9 RT}$.\n- Reversible expansion yields $2.56\\times$ more work!",
      "trap": "Notice $w_{\\text{irrev}} = -nRT(1 - P_2/P_1)$ for single-step isothermal expansion against $P_{\\text{ext}} = P_2$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-026",
      "type": "problem",
      "subtopic": "Work in Chemical Reactions (Δn_g RT)",
      "q": "**[JEE Practice]** Calculate the work done (in kJ) when $2\\text{ mol}$ of $\\text{Zn}(s)$ reacts completely with excess dilute $\\text{HCl}(aq)$ in an open beaker at $27^\\circ\\text{C}$ ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$-4.99\\text{ kJ}$** (work done BY the system).\n- Reaction: $\\text{Zn}(s) + 2\\text{HCl}(aq) \\to \\text{ZnCl}_2(aq) + \\text{H}_2(g)$.\n- $2\\text{ mol Zn}$ produces $\\Delta n_g = +2\\text{ mol H}_2(g)$ against atmospheric pressure.\n- $w = -P_{\\text{ext}}\\Delta V \\approx -\\Delta n_g RT = -2 \\times 8.314 \\times 300 = -4988.4\\text{ J} \\approx \\mathbf{-4.99\\text{ kJ}}$.",
      "trap": "In a CLOSED rigid vessel, $\\Delta V = 0 \\implies w = 0$, even though $\\text{H}_2(g)$ is produced!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-027",
      "type": "problem",
      "subtopic": "Work During Phase Change (Liquid → Vapour)",
      "q": "**[JEE Practice]** $1\\text{ mol}$ of liquid water boils at $100^\\circ\\text{C}$ and $1\\text{ atm}$. Find the work done $w$ (in kJ, ignoring liquid volume; $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$-3.10\\text{ kJ}$.**\n- $\\text{H}_2\\text{O}(l) \\to \\text{H}_2\\text{O}(g)$: $\\Delta n_g = +1\\text{ mol}$.\n- $w = -P(V_g - V_l) \\approx -\\Delta n_g RT = -1 \\times 8.314 \\times 373.15 = -3102\\text{ J} \\approx \\mathbf{-3.10\\text{ kJ}}$.",
      "trap": "Because $V_l \\approx 18\\text{ mL} \\ll V_g \\approx 30.6\\text{ L}$, neglecting $V_l$ is accurate to $<0.1\\%$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-028",
      "type": "problem",
      "subtopic": "Polytropic Process Molar Heat Capacity",
      "q": "**[JEE Practice]** An ideal monoatomic gas undergoes a process $PV^2 = \\text{constant}$. Find its molar heat capacity $C$ in this process.",
      "a": "**$C = \\frac{1}{2}R$.**\n- For a polytropic process $PV^n = \\text{const}$: $C = C_V + \\frac{R}{1 - n}$.\n- Here $C_V = \\frac{3}{2}R$ and $n = 2 \\implies C = \\frac{3}{2}R + \\frac{R}{1 - 2} = \\frac{3}{2}R - R = \\mathbf{\\frac{1}{2}R}$.",
      "trap": "Memorise $C = C_V + \\frac{R}{1-n}$! Check: $n=0$ (isobaric) gives $C_V + R = C_P$; $n=\\gamma$ (adiabatic) gives $0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-029",
      "type": "problem",
      "subtopic": "First Law Calculation with Heat & Work",
      "q": "**[NCERT Ch. 6 Exercise]** A system absorbs $701\\text{ J}$ of heat and performs $394\\text{ J}$ of work. Calculate $\\Delta U$.",
      "a": "**$+307\\text{ J}$.**\n- Heat absorbed: $q = +701\\text{ J}$.\n- Work done BY system: $w = -394\\text{ J}$.\n- $\\Delta U = q + w = 701 + (-394) = \\mathbf{+307\\text{ J}}$.",
      "trap": "Watch the wording: 'work performed by the system' means $w < 0$; 'work done on the system' means $w > 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-030",
      "type": "problem",
      "subtopic": "Isobaric vs Isochoric Heating Work",
      "q": "**[JEE Practice]** $2\\text{ mol}$ of an ideal diatomic gas is heated from $300\\text{ K}$ to $400\\text{ K}$ at constant pressure. Find $q$, $\\Delta U$, and $w$ (in terms of $R$).",
      "a": "**$q = 700 R$, $\\Delta U = 500 R$, $w = -200 R$.**\n- Diatomic: $C_V = \\frac{5}{2}R$, $C_P = \\frac{7}{2}R$, $\\Delta T = 100\\text{ K}$.\n- $q_P = \\Delta H = nC_P\\Delta T = 2 \\times \\frac{7}{2}R \\times 100 = 700 R$.\n- $\\Delta U = nC_V\\Delta T = 2 \\times \\frac{5}{2}R \\times 100 = 500 R$.\n- $w = \\Delta U - q = -nR\\Delta T = -200 R$.",
      "trap": "At constant pressure, the fraction of heat going into $\\Delta U$ is $1/\\gamma$ ($5/7$ for diatomic) and into expansion work is $1 - 1/\\gamma$ ($2/7$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-031",
      "type": "problem",
      "subtopic": "Adiabatic Expansion Against Vacuum vs Constant Pressure",
      "q": "**[NCERT Exemplar Ch. 6]** Compare $q$, $w$, $\\Delta U$, and $\\Delta T$ for adiabatic expansion of an ideal gas (i) into vacuum, and (ii) against constant external pressure $P_{\\text{ext}} > 0$.",
      "a": "- **(i) Into vacuum ($P_{\\text{ext}} = 0$):** $q = 0$, $w = 0$, $\\Delta U = 0$, $\\Delta T = 0$.\n- **(ii) Against $P_{\\text{ext}} > 0$:** $q = 0$, $w = -P_{\\text{ext}}\\Delta V < 0$, $\\Delta U = w < 0$, $\\Delta T < 0$ (gas cools!).",
      "trap": "In both cases $q = 0$, but cooling happens ONLY when the gas actually does work against an opposing pressure!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-032",
      "type": "problem",
      "subtopic": "Work from Cyclic P–V Triangle",
      "q": "**[JEE Practice]** An ideal gas executes a clockwise triangular cycle $A(2\\text{ L}, 1\\text{ atm}) \\to B(2\\text{ L}, 4\\text{ atm}) \\to C(6\\text{ L}, 1\\text{ atm}) \\to A$ on a $P$–$V$ graph. Find the net work $w$ (Chemistry convention) in L·atm.",
      "a": "**$-6\\text{ L}\\cdot\\text{atm}$.**\n- Magnitude of net work = area of triangle $= \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times (6 - 2)\\text{ L} \\times (4 - 1)\\text{ atm} = 6\\text{ L}\\cdot\\text{atm}$.\n- A **clockwise** cycle on a $P$–$V$ ($P$ on y-axis, $V$ on x-axis) diagram does net work BY the system $\\implies w = \\mathbf{-6\\text{ L}\\cdot\\text{atm}}$ (and $q_{\\text{net}} = +6\\text{ L}\\cdot\\text{atm}$).",
      "trap": "Check which axis is $P$ and which is $V$! If $V$ is on the y-axis and $P$ on the x-axis, clockwise means compression ($w > 0$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-033",
      "type": "problem",
      "subtopic": "Isothermal Reversible Compression Work",
      "q": "**[JEE Practice]** Calculate the work done on $2\\text{ mol}$ of an ideal gas compressed isothermally and reversibly from $1\\text{ bar}$ to $10\\text{ bar}$ at $300\\text{ K}$ ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$+11.49\\text{ kJ}$.**\n- $w = -2.303\\,nRT\\log_{10}\\frac{P_1}{P_2} = -2.303 \\times 2 \\times 8.314 \\times 300 \\times \\log_{10}\\frac{1}{10}$.\n- Since $\\log_{10}(0.1) = -1$: $w = +2.303 \\times 4988.4 = +11488\\text{ J} \\approx \\mathbf{+11.49\\text{ kJ}}$.",
      "trap": "Note $\\ln(V_2/V_1) = \\ln(P_1/P_2)$ — never flip $P_1/P_2$ to $P_2/P_1$ or you get the wrong sign!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-034",
      "type": "problem",
      "subtopic": "Adiabatic Mixing of Two Ideal Gases",
      "q": "**[JEE Practice]** Two rigid insulated chambers of equal volume contain $n_1 = 2\\text{ mol}$ of He at $300\\text{ K}$ and $n_2 = 1\\text{ mol}$ of He at $600\\text{ K}$. The partition is removed. Find the final equilibrium temperature $T_f$.",
      "a": "**$400\\text{ K}$.**\n- Isolated rigid system: $q = 0$, $w = 0 \\implies \\Delta U = 0$.\n- $n_1 C_V (T_f - T_1) + n_2 C_V (T_f - T_2) = 0 \\implies T_f = \\frac{n_1 T_1 + n_2 T_2}{n_1 + n_2} = \\frac{2(300) + 1(600)}{3} = \\mathbf{400\\text{ K}}$.",
      "trap": "If the two gases have DIFFERENT $C_V$ (e.g., He and $\\text{N}_2$), use $T_f = \\frac{n_1 C_{V1} T_1 + n_2 C_{V2} T_2}{n_1 C_{V1} + n_2 C_{V2}}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-035",
      "type": "formula",
      "subtopic": "Enthalpy Definition & ΔH vs ΔU Relation",
      "q": "Define enthalpy $H$ and state the relation between $\\Delta H$ and $\\Delta U$ for chemical reactions involving ideal gases.",
      "a": "- **Definition:** $H = U + PV$ (state function, extensive).\n- At constant pressure: $\\Delta H = q_P$ (heat exchanged at constant $P$).\n- At constant volume: $\\Delta U = q_V$ (heat exchanged at constant $V$).\n- **Reaction relation (at const $T$):** $\\Delta H = \\Delta U + \\Delta n_g RT$, where $\\Delta n_g = \\sum n_{\\text{gaseous products}} - \\sum n_{\\text{gaseous reactants}}$.",
      "trap": "NEVER include solids ($s$), liquids ($l$), or aqueous ($aq$) species when calculating $\\Delta n_g$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-036",
      "type": "formula",
      "subtopic": "Mayer's Relation & Heat Capacity Formulas",
      "q": "Derive and state Mayer's relation between $C_P$ and $C_V$ for $1\\text{ mol}$ of an ideal gas.",
      "a": "- For $1\\text{ mol}$ ideal gas: $H = U + RT \\implies \\frac{dH}{dT} = \\frac{dU}{dT} + R \\implies \\mathbf{C_P - C_V = R}$.\n- For $n$ moles (total heat capacities): $C_{P,\\text{total}} - C_{V,\\text{total}} = nR$.\n- In terms of specific heat capacities ($c_p, c_v$ per gram): $c_p - c_v = \\frac{R}{M}$ (where $M$ is molar mass).",
      "trap": "Check units! If $c_p - c_v$ is in $\\text{J g}^{-1}\\text{K}^{-1}$, divide $R$ by molar mass $M$ in $\\text{g mol}^{-1}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-037",
      "type": "concept",
      "subtopic": "Bomb Calorimeter vs Coffee-Cup Calorimeter",
      "q": "What thermodynamic quantity does a bomb calorimeter measure vs a coffee-cup calorimeter?",
      "a": "- **Bomb calorimeter** (sealed rigid steel vessel, constant $V$): measures $q_V = \\Delta U$ directly using $q_V = -C_{\\text{cal}}\\Delta T$.\n- **Coffee-cup calorimeter** (open to atmosphere, constant $P$): measures $q_P = \\Delta H$ directly using $q_P = -(m c \\Delta T + C_{\\text{cal}}\\Delta T)$.\n- To get $\\Delta H$ from bomb calorimetry, convert via $\\Delta H = \\Delta U + \\Delta n_g RT$.",
      "trap": "If a reaction releases heat, the calorimeter temperature RISES ($\\Delta T > 0$), so $\\Delta U_{\\text{rxn}} = -C_{\\text{cal}}\\Delta T$ is NEGATIVE!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-038",
      "type": "formula",
      "subtopic": "Kirchhoff's Equation (Temperature Dependence of ΔH)",
      "q": "Write Kirchhoff's equation for the variation of $\\Delta_r H^\\circ$ and $\\Delta_r U^\\circ$ with temperature.",
      "a": "- $\\left(\\frac{\\partial \\Delta_r H^\\circ}{\\partial T}\\right)_P = \\Delta_r C_P^\\circ \\implies \\mathbf{\\Delta_r H^\\circ(T_2) - \\Delta_r H^\\circ(T_1) = \\Delta_r C_P^\\circ (T_2 - T_1)}$ (for constant $\\Delta_r C_P^\\circ$).\n- Similarly: $\\Delta_r U^\\circ(T_2) - \\Delta_r U^\\circ(T_1) = \\Delta_r C_V^\\circ (T_2 - T_1)$.\n- Here $\\Delta_r C_P^\\circ = \\sum \\nu_i C_{P,\\text{products}}^\\circ - \\sum \\nu_i C_{P,\\text{reactants}}^\\circ$.",
      "trap": "Watch units: $\\Delta H$ is usually in $\\text{kJ mol}^{-1}$ while $C_P$ is in $\\text{J K}^{-1}\\text{mol}^{-1}$ — divide $\\Delta C_P \\Delta T$ by $1000$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-039",
      "type": "problem",
      "subtopic": "ΔU for Vapourisation of Water (8 Apr 2024 S2)",
      "q": "**[JEE Main 8 Apr 2024, Shift 2]** $\\Delta_{\\text{vap}} H^\\ominus$ for water is $+40.79\\text{ kJ mol}^{-1}$ at $1\\text{ bar}$ and $100^\\circ\\text{C}$. Find $\\Delta U$ (nearest integer, in $\\text{kJ mol}^{-1}$; $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$38\\text{ kJ mol}^{-1}$.**\n- $\\text{H}_2\\text{O}(l) \\to \\text{H}_2\\text{O}(g)$: $\\Delta n_g = 1 - 0 = +1$.\n- $\\Delta U = \\Delta H - \\Delta n_g RT = 40.79 - \\frac{1 \\times 8.3 \\times 373}{1000} = 40.79 - 3.096 = 37.69 \\approx \\mathbf{38\\text{ kJ mol}^{-1}}$.",
      "trap": "Always convert $100^\\circ\\text{C}$ to $373\\text{ K}$ and $R$ to $\\text{kJ}$ ($8.3 \\times 10^{-3}$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-040",
      "type": "problem",
      "subtopic": "Benzoic Acid Combustion ΔH vs ΔU (5 Apr 2024 S1)",
      "q": "**[JEE Main 5 Apr 2024, Shift 1]** The heat of combustion of solid benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}(s)$) at constant volume is $-321.30\\text{ kJ}$ at $27^\\circ\\text{C}$. If its heat of combustion at constant pressure is $(-321.30 - xR)\\text{ kJ}$ (with $R$ in kJ-compatible units), find $x$.",
      "a": "**$150$.**\n- Balanced combustion: $\\text{C}_6\\text{H}_5\\text{COOH}(s) + \\frac{15}{2}\\text{O}_2(g) \\to 7\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$.\n- $\\Delta n_g = 7 - \\frac{15}{2} = -\\frac{1}{2}$.\n- $\\Delta H = \\Delta U + \\Delta n_g RT = -321.30 + \\left(-\\frac{1}{2}\\right)(300)R = -321.30 - 150 R \\implies x = \\mathbf{150}$.",
      "trap": "At $27^\\circ\\text{C}$ ($300\\text{ K}$), water formed in standard combustion is LIQUID $\\text{H}_2\\text{O}(l)$, NOT gas! That's why $\\Delta n_g = -1/2$, not $+5/2$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-041",
      "type": "problem",
      "subtopic": "When Is ΔH = ΔU? (NCERT Exemplar)",
      "q": "**[NCERT Exemplar Ch. 6]** For which of the following reactions at constant $T$ is $\\Delta H = \\Delta U$?\n(a) $\\text{H}_2(g) + \\text{I}_2(g) \\to 2\\text{HI}(g)$\n(b) $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$\n(c) $\\text{C}(s) + \\text{O}_2(g) \\to \\text{CO}_2(g)$\n(d) $\\text{PCl}_5(g) \\to \\text{PCl}_3(g) + \\text{Cl}_2(g)$",
      "a": "**(a) and (c).**\n- $\\Delta H = \\Delta U$ whenever $\\Delta n_g = 0$.\n- (a) $\\Delta n_g = 2 - (1+1) = 0$ ✓\n- (b) $\\Delta n_g = 2 - 4 = -2 \\implies \\Delta H < \\Delta U$.\n- (c) $\\Delta n_g = 1 - 1 = 0$ ✓ ($\\text{C}(s)$ is solid!).\n- (d) $\\Delta n_g = 2 - 1 = +1 \\implies \\Delta H > \\Delta U$.",
      "trap": "Check physical states carefully: $\\text{I}_2(s)$ vs $\\text{I}_2(g)$ changes $\\Delta n_g$ from $+1$ to $0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-042",
      "type": "problem",
      "subtopic": "Bomb Calorimetry Numerical (NCERT Ch. 6)",
      "q": "**[JEE Practice]** Burning $1.0\\text{ g}$ of graphite in excess $\\text{O}_2$ in a bomb calorimeter (heat capacity $20.7\\text{ kJ K}^{-1}$) raises the temperature from $298.0\\text{ K}$ to $299.58\\text{ K}$. Find $\\Delta_c U$ and $\\Delta_c H$ per mole of graphite ($M = 12\\text{ g mol}^{-1}$).",
      "a": "**$\\Delta_c U = \\Delta_c H = -392.5\\text{ kJ mol}^{-1}$.**\n- Heat released by $1.0\\text{ g}$ graphite: $q_V = -20.7 \\times (299.58 - 298.0) = -32.706\\text{ kJ}$.\n- Moles of C $= 1/12\\text{ mol} \\implies \\Delta_c U = -32.706 \\times 12 = \\mathbf{-392.5\\text{ kJ mol}^{-1}}$.\n- For $\\text{C}(s) + \\text{O}_2(g) \\to \\text{CO}_2(g)$, $\\Delta n_g = 1 - 1 = 0 \\implies \\Delta_c H = \\Delta_c U$.",
      "trap": "Never forget to divide by moles of sample burned to convert total $q_V$ to molar $\\Delta_c U$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-043",
      "type": "problem",
      "subtopic": "Kirchhoff's Equation Numerical",
      "q": "**[JEE Practice]** For a reaction at $300\\text{ K}$, $\\Delta_r H^\\circ = -100\\text{ kJ mol}^{-1}$ and $\\Delta_r C_P^\\circ = +20\\text{ J K}^{-1}\\text{mol}^{-1}$ (constant). Find $\\Delta_r H^\\circ$ at $400\\text{ K}$.",
      "a": "**$-98\\text{ kJ mol}^{-1}$.**\n- $\\Delta_r H^\\circ(400) = \\Delta_r H^\\circ(300) + \\Delta_r C_P^\\circ (400 - 300)$.\n- $= -100 + \\frac{20 \\times 100}{1000} = -100 + 2 = \\mathbf{-98\\text{ kJ mol}^{-1}}$.",
      "trap": "If $\\Delta_r C_P^\\circ > 0$, $\\Delta H$ becomes MORE positive (less exothermic) as $T$ increases!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-044",
      "type": "problem",
      "subtopic": "ΔH − ΔU for Methane Combustion",
      "q": "**[JEE Practice]** Calculate $\\Delta H - \\Delta U$ (in kJ) for the complete combustion of $1\\text{ mol}$ of $\\text{CH}_4(g)$ at $298\\text{ K}$ ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$-4.96\\text{ kJ}$.**\n- $\\text{CH}_4(g) + 2\\text{O}_2(g) \\to \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$.\n- $\\Delta n_g = 1 - (1 + 2) = -2$.\n- $\\Delta H - \\Delta U = \\Delta n_g RT = -2 \\times 8.314 \\times 298 / 1000 = \\mathbf{-4.96\\text{ kJ}}$.",
      "trap": "Again, $\\text{H}_2\\text{O}$ is liquid at $298\\text{ K}$! If the problem states 'at $400\\text{ K}$', $\\text{H}_2\\text{O}$ is gaseous and $\\Delta n_g = 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-045",
      "type": "problem",
      "subtopic": "Vapourisation of CCl₄ Mass Calculation (29 Jan 2024 S2)",
      "q": "**[JEE Main 29 Jan 2024, Shift 2]** Standard enthalpy of vapourisation of $\\text{CCl}_4$ is $30.5\\text{ kJ mol}^{-1}$. Find the heat required (nearest integer, in kJ) to vapourise $284\\text{ g}$ of $\\text{CCl}_4$ at constant $T$ and $P$ ($\\text{C}=12, \\text{Cl}=35.5$).",
      "a": "**$56\\text{ kJ}$.**\n- Molar mass of $\\text{CCl}_4 = 12 + 4(35.5) = 154\\text{ g mol}^{-1}$.\n- Moles $= \\frac{284}{154} = 1.844\\text{ mol}$.\n- Heat required $= 1.844 \\times 30.5 = 56.25 \\approx \\mathbf{56\\text{ kJ}}$.",
      "trap": "Simple stoichiometry + $\\Delta_{\\text{vap}}H$: double-check $M(\\text{CCl}_4) = 154$, not $152$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-046",
      "type": "problem",
      "subtopic": "Specific Heat vs Molar Heat Capacity Trap",
      "q": "**[JEE Practice]** For an ideal gas, $c_p - c_v = 0.297\\text{ J g}^{-1}\\text{K}^{-1}$ (where $c_p, c_v$ are specific heat capacities). Identify the gas ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$\\text{N}_2$ or $\\text{CO}$ (molar mass $M = 28\\text{ g mol}^{-1}$).**\n- $c_p - c_v = \\frac{R}{M} \\implies M = \\frac{8.314}{0.297} = 27.99 \\approx \\mathbf{28\\text{ g mol}^{-1}}$.",
      "trap": "In $c_p - c_v = R/M$, watch whether $c_p, c_v$ are per gram or per kilogram!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-047",
      "type": "problem",
      "subtopic": "Enthalpy of Sublimation Relation",
      "q": "**[NCERT Ch. 6]** Relate $\\Delta_{\\text{sub}}H^\\circ$, $\\Delta_{\\text{fus}}H^\\circ$, and $\\Delta_{\\text{vap}}H^\\circ$ at the same temperature. If $\\Delta_{\\text{fus}}H^\\circ = 6.0\\text{ kJ mol}^{-1}$ and $\\Delta_{\\text{vap}}H^\\circ = 40.8\\text{ kJ mol}^{-1}$ for water at $0^\\circ\\text{C}$, find $\\Delta_{\\text{sub}}H^\\circ$.",
      "a": "**$\\Delta_{\\text{sub}}H^\\circ = \\Delta_{\\text{fus}}H^\\circ + \\Delta_{\\text{vap}}H^\\circ = 46.8\\text{ kJ mol}^{-1}$.**\n- By Hess's Law (since $H$ is a state function), $\\text{Solid} \\to \\text{Gas}$ equals $(\\text{Solid} \\to \\text{Liquid}) + (\\text{Liquid} \\to \\text{Gas})$ at the SAME temperature.",
      "trap": "Both $\\Delta_{\\text{fus}}H$ and $\\Delta_{\\text{vap}}H$ must be at the SAME temperature (otherwise apply Kirchhoff's correction first)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-048",
      "type": "problem",
      "subtopic": "Heating Aluminium Block (NCERT Ch. 6)",
      "q": "**[NCERT Ch. 6]** Calculate the heat (in kJ) required to raise the temperature of $60.0\\text{ g}$ of Al from $35^\\circ\\text{C}$ to $55^\\circ\\text{C}$ (molar heat capacity of Al $= 24\\text{ J mol}^{-1}\\text{K}^{-1}$, $M_{\\text{Al}} = 27\\text{ g mol}^{-1}$).",
      "a": "**$1.07\\text{ kJ}$.**\n- $n = \\frac{60}{27} = \\frac{20}{9}\\text{ mol}$, $\\Delta T = 55 - 35 = 20\\text{ K}$.\n- $q = n C_m \\Delta T = \\frac{20}{9} \\times 24 \\times 20 = 1066.7\\text{ J} \\approx \\mathbf{1.07\\text{ kJ}}$.",
      "trap": "Don't multiply $60\\text{ g}$ directly by $24$ — $24$ is MOLAR heat capacity, so convert grams to moles first!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-049",
      "type": "problem",
      "subtopic": "Sign of ΔH − ΔU for Gas Reactions",
      "q": "**[JEE Practice]** For $2\\text{NO}(g) + \\text{O}_2(g) \\to 2\\text{NO}_2(g)$, is $\\Delta H$ greater than, less than, or equal to $\\Delta U$?",
      "a": "**$\\Delta H < \\Delta U$** (more negative than $\\Delta U$).\n- $\\Delta n_g = 2 - (2 + 1) = -1 < 0$.\n- $\\Delta H = \\Delta U - RT < \\Delta U$.",
      "trap": "Remember: $-115 < -112$ algebraically (more negative = smaller), even though $|\\Delta H| > |\\Delta U|$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-050",
      "type": "problem",
      "subtopic": "Gas Mixture Effective γ and C_V",
      "q": "**[JEE Practice]** Find $C_V$ and $C_P$ of an equimolar mixture of a monoatomic ideal gas (He) and a diatomic ideal gas ($\\text{N}_2$).",
      "a": "**$C_{V,\\text{mix}} = 2R$, $C_{P,\\text{mix}} = 3R$, $\\gamma_{\\text{mix}} = 1.5$.**\n- $C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2} = \\frac{1(1.5R) + 1(2.5R)}{2} = 2R$.\n- $C_{P,\\text{mix}} = C_{V,\\text{mix}} + R = 3R \\implies \\gamma_{\\text{mix}} = \\frac{3}{2} = \\mathbf{1.5}$.",
      "trap": "NEVER average $\\gamma$ directly ($\\frac{5/3 + 7/5}{2} = 1.533 \\neq 1.5$)! Always average $C_V$ and $C_P$ first!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-051",
      "type": "concept",
      "subtopic": "Standard Reference States (Δ_f H° = 0)",
      "q": "List the standard reference states (most stable allotropes at $298\\text{ K}, 1\\text{ bar}$) for which $\\Delta_f H^\\circ = 0$, and the classic JEE traps where $\\Delta_f H^\\circ \\neq 0$.",
      "a": "- **$\\Delta_f H^\\circ = 0$:** $\\text{C}(\\text{graphite})$, $\\text{S}(\\text{rhombic/}\\alpha)$, $\\text{P}_4(\\text{white})$, $\\text{Br}_2(l)$, $\\text{I}_2(s)$, $\\text{O}_2(g)$, $\\text{H}_2(g)$, $\\text{Hg}(l)$, $\\text{Na}(s)$.\n- **$\\Delta_f H^\\circ \\neq 0$ (TRAPS!):** $\\text{C}(\\text{diamond})$, $\\text{S}(\\text{monoclinic})$, $\\text{P}(\\text{red/black})$, $\\text{O}_3(g)$, $\\text{Br}_2(g)$, $\\text{I}_2(g)$, $\\text{H}(g)$, $\\text{O}(g)$.",
      "trap": "BIGGEST NCERT TRAP: White phosphorus $\\text{P}_4(\\text{white})$ is the IUPAC thermodynamic reference state ($\\Delta_f H^\\circ = 0$), even though red/black P is more stable!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-052",
      "type": "formula",
      "subtopic": "Reaction Enthalpy from Δ_f H°, Δ_c H°, and Bond Enthalpies",
      "q": "Write the three master formulas for $\\Delta_r H^\\circ$ using (1) enthalpies of formation, (2) enthalpies of combustion, and (3) bond enthalpies.",
      "a": "1. **From $\\Delta_f H^\\circ$ (Products − Reactants):** $\\Delta_r H^\\circ = \\sum \\nu_P \\Delta_f H^\\circ(\\text{products}) - \\sum \\nu_R \\Delta_f H^\\circ(\\text{reactants})$.\n2. **From $\\Delta_c H^\\circ$ (Reactants − Products):** $\\Delta_r H^\\circ = \\sum \\nu_R \\Delta_c H^\\circ(\\text{reactants}) - \\sum \\nu_P \\Delta_c H^\\circ(\\text{products})$.\n3. **From Bond Enthalpies (gas phase only, Reactants − Products):** $\\Delta_r H^\\circ = \\sum \\text{BE}(\\text{bonds broken in reactants}) - \\sum \\text{BE}(\\text{bonds formed in products})$.",
      "trap": "Memory hook: **F**ormation = **P − R**; **C**ombustion & **B**ond enthalpy = **R − P**!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-053",
      "type": "concept",
      "subtopic": "Enthalpy of Neutralisation & HF Exception",
      "q": "What is the standard enthalpy of neutralisation of a strong acid with a strong base? Why is it less exothermic for weak acids, yet MORE exothermic for HF?",
      "a": "- **Strong acid + Strong base:** $\\text{H}^+(aq) + \\text{OH}^-(aq) \\to \\text{H}_2\\text{O}(l)$, $\\Delta_{\\text{neut}}H^\\circ = \\mathbf{-57.1\\text{ kJ mol}^{-1}}$ ($-13.7\\text{ kcal mol}^{-1}$).\n- **Weak acid / weak base:** Less exothermic ($|\\Delta H| < 57.1\\text{ kJ mol}^{-1}$) because part of the heat is consumed in ionising the weak electrolyte ($\\Delta_{\\text{neut}}H = -57.1 + \\Delta_{\\text{ion}}H$).\n- **HF exception:** $\\text{HF} + \\text{NaOH}$ gives $\\mathbf{-68.6\\text{ kJ mol}^{-1}}$ (MORE exothermic than $-57.1$!) because the tiny $\\text{F}^-$ ion has an unusually huge exothermic **hydration enthalpy**.",
      "trap": "JEE loves testing HF + NaOH ($|\\Delta H| > 57.1$) vs $\\text{CH}_3\\text{COOH}$ + NaOH ($|\\Delta H| < 57.1$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-054",
      "type": "diagram",
      "subtopic": "Born–Haber Cycle for Ionic Solid MX(s) (SVG)",
      "q": "Write the Born–Haber cycle equation relating $\\Delta_f H^\\circ$, $\\Delta_{\\text{sub}}H^\\circ$, $\\text{IE}$, $\\text{BE}$, $\\Delta_{eg}H^\\circ$, and $\\Delta_{\\text{lattice}}H^\\circ$ for $\\text{MX}(s)$.",
      "a": "- Forming $1\\text{ mol MX}(s)$ from $\\text{M}(s) + \\frac{1}{2}\\text{X}_2(g)$:\n  $$\\Delta_f H^\\circ = \\Delta_{\\text{sub}}H^\\circ(\\text{M}) + \\text{IE}(\\text{M}) + \\frac{1}{2}\\text{BE}(\\text{X}_2) + \\Delta_{eg}H^\\circ(\\text{X}) - \\Delta_{\\text{lattice}}H^\\circ$$\n- Here $\\Delta_{\\text{lattice}}H^\\circ > 0$ is the NCERT convention (enthalpy required to break $1\\text{ mol}$ crystal into gaseous ions: $\\text{MX}(s) \\to \\text{M}^+(g) + \\text{X}^-(g)$).",
      "trap": "ALWAYS check the sign convention of $\\Delta_{\\text{lattice}}H$ in the problem: NCERT defines it as positive (dissociation), so it is SUBTRACTED in $\\Delta_f H^\\circ$!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 250\" width=\"100%\"><rect x=\"0\" y=\"0\" width=\"420\" height=\"250\" rx=\"10\" fill=\"#0f172a\"/><text x=\"210\" y=\"22\" text-anchor=\"middle\" fill=\"#f8fafc\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\">Born–Haber Cycle for Ionic Solid MX(s)</text><rect x=\"130\" y=\"38\" width=\"160\" height=\"26\" rx=\"5\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"210\" y=\"55\" text-anchor=\"middle\" fill=\"#e0f2fe\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">M⁺(g) + X⁻(g)</text><rect x=\"24\" y=\"106\" width=\"140\" height=\"26\" rx=\"5\" fill=\"#1e293b\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/><text x=\"94\" y=\"123\" text-anchor=\"middle\" fill=\"#ede9fe\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">M(g) + X(g)</text><rect x=\"24\" y=\"174\" width=\"150\" height=\"26\" rx=\"5\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"99\" y=\"191\" text-anchor=\"middle\" fill=\"#f1f5f9\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">M(s) + ½ X₂(g)</text><rect x=\"256\" y=\"174\" width=\"136\" height=\"26\" rx=\"5\" fill=\"#1e293b\" stroke=\"#34d399\" stroke-width=\"1.5\"/><text x=\"324\" y=\"191\" text-anchor=\"middle\" fill=\"#d1fae5\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">MX(s)  (Crystal)</text><line x1=\"94\" y1=\"174\" x2=\"94\" y2=\"136\" stroke=\"#a78bfa\" stroke-width=\"2\"/><polygon points=\"94,132 90,140 98,140\" fill=\"#a78bfa\"/><text x=\"104\" y=\"159\" fill=\"#c4b5fd\" font-family=\"sans-serif\" font-size=\"10\">ΔH_sub + ½BE</text><line x1=\"126\" y1=\"106\" x2=\"174\" y2=\"68\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polygon points=\"178,64 169,67 174,73\" fill=\"#38bdf8\"/><text x=\"92\" y=\"84\" fill=\"#7dd3fc\" font-family=\"sans-serif\" font-size=\"10\">IE + ΔH_eg</text><line x1=\"252\" y1=\"64\" x2=\"320\" y2=\"169\" stroke=\"#34d399\" stroke-width=\"2.2\"/><polygon points=\"323,174 315,169 322,165\" fill=\"#34d399\"/><text x=\"298\" y=\"114\" fill=\"#6ee7b7\" font-family=\"sans-serif\" font-size=\"10\" font-weight=\"bold\">−ΔH_lattice</text><line x1=\"174\" y1=\"187\" x2=\"250\" y2=\"187\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/><polygon points=\"256,187 248,183 248,191\" fill=\"#f59e0b\"/><text x=\"215\" y=\"180\" text-anchor=\"middle\" fill=\"#fbbf24\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">ΔH_f°</text><text x=\"210\" y=\"230\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"11\">ΔH_f° = ΔH_sub + ½BE(X₂) + IE + ΔH_eg − ΔH_lattice</text></svg>"
    },
    {
      "id": "chem-03-055",
      "type": "formula",
      "subtopic": "Enthalpy of Solution, Hydration & Lattice Enthalpy",
      "q": "State the exact thermodynamic relation between $\\Delta_{\\text{sol}}H^\\circ$, $\\Delta_{\\text{lattice}}H^\\circ$, and $\\Delta_{\\text{hyd}}H^\\circ$, and for hydration of an anhydrous salt.",
      "a": "- **Ionic salt dissolution:** $\\Delta_{\\text{sol}}H^\\circ = \\Delta_{\\text{lattice}}H^\\circ + \\Delta_{\\text{hyd}}H^\\circ$ (with $\\Delta_{\\text{lattice}}H^\\circ > 0$ and $\\Delta_{\\text{hyd}}H^\\circ < 0$).\n- **Hydration of anhydrous salt** ($\\text{MX}(s) + n\\text{H}_2\\text{O}(l) \\to \\text{MX}\\cdot n\\text{H}_2\\text{O}(s)$):\n  $$\\Delta_{\\text{hyd}}H^\\circ = \\Delta_{\\text{sol}}H^\\circ(\\text{anhydrous}) - \\Delta_{\\text{sol}}H^\\circ(\\text{hydrated})$$",
      "trap": "Memorise $\\Delta_{\\text{hyd}}H = \\Delta_{\\text{sol}}H(\\text{anhydrous}) - \\Delta_{\\text{sol}}H(\\text{hydrated})$ — tested directly in 9 Apr 2024 S1!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-056",
      "type": "concept",
      "subtopic": "Resonance Energy from Heat of Hydrogenation / Combustion",
      "q": "How is resonance energy (RE) calculated from experimental and theoretical enthalpies of hydrogenation or combustion?",
      "a": "- **Definition:** $\\text{RE} = \\Delta H_{\\text{exp}} - \\Delta H_{\\text{calc}}$ (where $\\Delta H$ is formation, hydrogenation, or combustion — note sign!).\n- More reliably, **magnitude of RE** $= |\\Delta H_{\\text{hyd,calc}}| - |\\Delta H_{\\text{hyd,exp}}| = |\\Delta_c H_{\\text{calc}}| - |\\Delta_c H_{\\text{exp}}|$ (a resonance-stabilised molecule releases LESS heat than the hypothetical Kekulé structure!).\n- For benzene: $3(-119.5) - (-208.5) \\implies |\\text{RE}| \\approx 150\\text{ kJ mol}^{-1}$ ($36\\text{ kcal mol}^{-1}$).",
      "trap": "Resonance ALWAYS lowers energy (stabilises), so the real molecule is LESS exothermic on hydrogenation/combustion than the hypothetical structure!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-057",
      "type": "problem",
      "subtopic": "Ethane Enthalpy of Formation via Hess's Law (22 Jan 2025 S2)",
      "q": "**[JEE Main 22 Jan 2025, Shift 2]** Given $\\Delta_r H^\\circ$ (in $\\text{kJ mol}^{-1}$): $\\text{C}_2\\text{H}_6(g) + \\frac{7}{2}\\text{O}_2(g) \\to 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$ ($-1550$); $\\text{C}(\\text{gr}) + \\text{O}_2(g) \\to \\text{CO}_2(g)$ ($-393.5$); $\\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\to \\text{H}_2\\text{O}(l)$ ($-286$). Find $|\\Delta_f H^\\circ(\\text{C}_2\\text{H}_6)|$ (nearest integer).",
      "a": "**$95\\text{ kJ mol}^{-1}$.**\n- $\\Delta_c H^\\circ(\\text{C}_2\\text{H}_6) = 2\\Delta_f H^\\circ(\\text{CO}_2) + 3\\Delta_f H^\\circ(\\text{H}_2\\text{O}) - \\Delta_f H^\\circ(\\text{C}_2\\text{H}_6)$.\n- $-1550 = 2(-393.5) + 3(-286) - \\Delta_f H^\\circ(\\text{C}_2\\text{H}_6) = -787 - 858 - \\Delta_f H^\\circ(\\text{C}_2\\text{H}_6)$.\n- $\\Delta_f H^\\circ(\\text{C}_2\\text{H}_6) = -1645 + 1550 = -95\\text{ kJ mol}^{-1} \\implies$ magnitude $= \\mathbf{95}$.",
      "trap": "Check the sign: $-787 - 858 = -1645$, and $-1645 - (-1550) = -95$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-058",
      "type": "problem",
      "subtopic": "Diamond to Graphite Hess's Law (29 Jan 2025 S2)",
      "q": "**[JEE Main 29 Jan 2025, Shift 2]** Given: $\\text{C}(\\text{diamond}) \\to \\text{C}(\\text{graphite}) + X\\text{ kJ mol}^{-1}$; $\\text{C}(\\text{diamond}) + \\text{O}_2(g) \\to \\text{CO}_2(g) + Y\\text{ kJ mol}^{-1}$; $\\text{C}(\\text{graphite}) + \\text{O}_2(g) \\to \\text{CO}_2(g) + Z\\text{ kJ mol}^{-1}$. Relate $X, Y, Z$.",
      "a": "**$X = Y - Z$.**\n- Heat written on the RHS means $\\Delta H_1 = -X$, $\\Delta H_2 = -Y$, $\\Delta H_3 = -Z$.\n- Eq(1) = Eq(2) − Eq(3) $\\implies -X = (-Y) - (-Z) = -Y + Z \\implies \\mathbf{X = Y - Z}$.",
      "trap": "When heat is written as '$+\\,Y$' on the product side, $\\Delta H = -Y$ (exothermic)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-059",
      "type": "problem",
      "subtopic": "Heat of Formation of SO₂ (24 Jan 2025 S2)",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** Given: $\\text{S}(g) + \\frac{3}{2}\\text{O}_2(g) \\to \\text{SO}_3(g) + 2x\\text{ kcal}$ and $\\text{SO}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\to \\text{SO}_3(g) + y\\text{ kcal}$. Find the heat of formation ($\\Delta H$) of $\\text{SO}_2(g)$.",
      "a": "**$y - 2x\\text{ kcal}$.**\n- Eq(1): $\\Delta H_1 = -2x$; Eq(2): $\\Delta H_2 = -y$.\n- Target: $\\text{S} + \\text{O}_2 \\to \\text{SO}_2$ = Eq(1) − Eq(2).\n- $\\Delta H = \\Delta H_1 - \\Delta H_2 = -2x - (-y) = \\mathbf{y - 2x\\text{ kcal}}$.",
      "trap": "Careful! Writing '$+\\,2x$' on the RHS means $\\Delta H_1 = -2x$, NOT $+2x$! Don't drop the minus sign!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-060",
      "type": "problem",
      "subtopic": "Average O–H Bond Enthalpy in H₂O(g) (28 Jan 2025 S1)",
      "q": "**[JEE Main 28 Jan 2025, Shift 1]** Given $\\Delta_f H^\\ominus$ at $298\\text{ K}$: $\\text{H}(g) = +220.0$, $\\text{O}(g) = +250.0$, $\\text{H}_2\\text{O}(g) = -242.0\\text{ kJ mol}^{-1}$. Find the average $\\text{O–H}$ bond enthalpy in water (nearest integer).",
      "a": "**$466\\text{ kJ mol}^{-1}$.**\n- Atomisation: $\\text{H}_2\\text{O}(g) \\to 2\\text{H}(g) + \\text{O}(g)$ breaks two O–H bonds.\n- $\\Delta_{\\text{atom}}H^\\ominus = 2(220.0) + 250.0 - (-242.0) = 440 + 250 + 242 = 932\\text{ kJ mol}^{-1}$.\n- Average $\\text{BE}(\\text{O–H}) = \\frac{932}{2} = \\mathbf{466\\text{ kJ mol}^{-1}}$.",
      "trap": "Don't forget to divide by 2 (water has TWO O–H bonds), and subtract $(-242)$ to get $+242$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-061",
      "type": "problem",
      "subtopic": "Born–Haber Bond Dissociation Enthalpy (23 Jan 2025 S2)",
      "q": "**[JEE Main 23 Jan 2025, Shift 2]** For ionic solid $\\text{M}^+\\text{X}^-(s)$ (with diatomic $\\text{X}_2(g)$): $\\Delta H_{\\text{lattice}} = 800$, $\\Delta H_{\\text{sub}} = 100$, $\\text{IE} = 500$, $\\Delta H_{eg} = -300$, $\\Delta_f H^\\circ = -400\\text{ kJ mol}^{-1}$. Find $\\Delta H_{\\text{bond}}(\\text{X}_2)$.",
      "a": "**$200\\text{ kJ mol}^{-1}$.**\n- Born–Haber: $\\Delta_f H^\\circ = \\Delta H_{\\text{sub}} + \\text{IE} + \\frac{1}{2}\\Delta H_{\\text{bond}}(\\text{X}_2) + \\Delta H_{eg} - \\Delta H_{\\text{lattice}}$.\n- $-400 = 100 + 500 + \\frac{1}{2}\\text{BE} - 300 - 800 = -500 + \\frac{1}{2}\\text{BE}$.\n- $\\frac{1}{2}\\text{BE} = 100 \\implies \\text{BE}(\\text{X}_2) = \\mathbf{200\\text{ kJ mol}^{-1}}$.",
      "trap": "Classic trap: solving $\\frac{1}{2}\\text{BE} = 100$ and entering $100$ instead of multiplying by 2 for $1\\text{ mol X}_2$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-062",
      "type": "problem",
      "subtopic": "Hydrogenation of Ethylene via Bond Enthalpies (4 Apr 2024 S1)",
      "q": "**[JEE Main 4 Apr 2024, Shift 1]** Find the enthalpy change for $\\text{C}_2\\text{H}_4(g) + \\text{H}_2(g) \\to \\text{C}_2\\text{H}_6(g)$ given bond energies: $\\text{C–H}=414$, $\\text{C–C}=347$, $\\text{C=C}=615$, $\\text{H–H}=435\\text{ kJ mol}^{-1}$.",
      "a": "**$-125\\text{ kJ mol}^{-1}$.**\n- Net bonds broken: $1(\\text{C=C}) + 1(\\text{H–H}) = 615 + 435 = 1050\\text{ kJ}$ (the 4 C–H bonds cancel!).\n- Net bonds formed: $1(\\text{C–C}) + 2(\\text{C–H}) = 347 + 2(414) = 1175\\text{ kJ}$.\n- $\\Delta_r H = 1050 - 1175 = \\mathbf{-125\\text{ kJ mol}^{-1}}$.",
      "trap": "Cancelling unchanged bonds (4 C–H on both sides) cuts arithmetic in half and prevents silly mistakes!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-063",
      "type": "problem",
      "subtopic": "Combustion of 2 Mol Benzene (5 Apr 2024 S2)",
      "q": "**[JEE Main 5 Apr 2024, Shift 2]** Given $\\Delta_f H^\\circ$: $\\text{C}_6\\text{H}_6(l) = +48.5$, $\\text{CO}_2(g) = -393.5$, $\\text{H}_2\\text{O}(l) = -286\\text{ kJ mol}^{-1}$. If standard enthalpy of combustion of **$2\\text{ mol}$** of benzene is $-x\\text{ kJ}$, find $x$.",
      "a": "**$6535$.**\n- For $1\\text{ mol}$: $\\text{C}_6\\text{H}_6(l) + \\frac{15}{2}\\text{O}_2(g) \\to 6\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$.\n- $\\Delta_c H^\\circ(1\\text{ mol}) = 6(-393.5) + 3(-286) - 48.5 = -2361 - 858 - 48.5 = -3267.5\\text{ kJ mol}^{-1}$.\n- For $2\\text{ mol}$: $2(-3267.5) = -6535\\text{ kJ} \\implies x = \\mathbf{6535}$.",
      "trap": "Read the prompt carefully: it asks for combustion of **2 mol**, not 1 mol ($3267.5$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-064",
      "type": "problem",
      "subtopic": "Iron Oxide Reduction via Hess's Law (30 Jan 2024 S2)",
      "q": "**[JEE Main 30 Jan 2024, Shift 2]** Given $2\\text{Fe}(s) + \\frac{3}{2}\\text{O}_2(g) \\to \\text{Fe}_2\\text{O}_3(s)$ ($\\Delta H^\\circ = -822\\text{ kJ/mol}$) and $\\text{C}(s) + \\frac{1}{2}\\text{O}_2(g) \\to \\text{CO}(g)$ ($\\Delta H^\\circ = -110\\text{ kJ/mol}$). Find $\\Delta H^\\circ$ for $3\\text{C}(s) + \\text{Fe}_2\\text{O}_3(s) \\to 2\\text{Fe}(s) + 3\\text{CO}(g)$.",
      "a": "**$+492\\text{ kJ mol}^{-1}$.**\n- Target $= 3\\times\\text{Eq(2)} - \\text{Eq(1)}$.\n- $\\Delta H^\\circ = 3(-110) - (-822) = -330 + 822 = \\mathbf{+492\\text{ kJ mol}^{-1}}$.",
      "trap": "Reversing Eq(1) flips $-822$ to $+822$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-065",
      "type": "problem",
      "subtopic": "Heat of Hydration of CuSO₄ (9 Apr 2024 S1)",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** Enthalpies of solution of anhydrous $\\text{CuSO}_4(s)$ and $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}(s)$ are $-70\\text{ kJ mol}^{-1}$ and $+12\\text{ kJ mol}^{-1}$ respectively. If the enthalpy of hydration of $\\text{CuSO}_4$ to $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$ is $-x\\text{ kJ mol}^{-1}$, find $x$.",
      "a": "**$82$.**\n- $\\Delta_{\\text{hyd}}H = \\Delta_{\\text{sol}}H(\\text{anhydrous}) - \\Delta_{\\text{sol}}H(\\text{hydrated}) = -70 - (+12) = -82\\text{ kJ mol}^{-1}$.\n- Hence $x = \\mathbf{82}$.",
      "trap": "Don't add $-70 + 12 = -58$! Draw the Hess triangle: anhydrous $\\to$ hydrated $\\to$ aqueous equals anhydrous $\\to$ aqueous.",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-066",
      "type": "problem",
      "subtopic": "HCl vs H₂SO₄ Neutralisation Heat Ratio (9 Apr 2024 S1)",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** Equal volumes of $1\\text{ M HCl}$ and $1\\text{ M H}_2\\text{SO}_4$ are separately neutralised by excess $1\\text{ M NaOH}$, liberating $x\\text{ kJ}$ and $y\\text{ kJ}$ respectively. Find $y/x$.",
      "a": "**$2$.**\n- $1\\text{ M HCl}$ supplies $1\\times V$ moles of $\\text{H}^+$; $1\\text{ M H}_2\\text{SO}_4$ (dibasic strong acid) supplies $2\\times V$ moles of $\\text{H}^+$.\n- With excess $\\text{NaOH}$, heat liberated $\\propto$ moles of $\\text{H}_2\\text{O}$ formed $\\implies y/x = \\mathbf{2}$.",
      "trap": "Watch out if the problem says '$1\\text{ N}$' (normality) instead of '$1\\text{ M}$' (molarity) — equal volumes of $1\\text{ N}$ acids give $y/x = 1$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-067",
      "type": "problem",
      "subtopic": "Largest Temperature Rise on Acid–Base Mixing (24 Jan 2025 S2)",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** Which mixing of $1\\text{ M}$ acid and $1\\text{ M}$ base gives the largest temperature rise? (A) $30\\text{ mL CH}_3\\text{COOH} + 30\\text{ mL NaOH}$ (B) $45\\text{ mL CH}_3\\text{COOH} + 25\\text{ mL NaOH}$ (C) $30\\text{ mL HCl} + 30\\text{ mL NaOH}$ (D) $50\\text{ mL HCl} + 20\\text{ mL NaOH}$.",
      "a": "**(C) $30\\text{ mL HCl} + 30\\text{ mL NaOH}$.**\n- $\\Delta T = \\frac{q}{V_{\\text{total}} \\rho c} \\propto \\frac{n_{\\text{H}_2\\text{O}} \\cdot |\\Delta_{\\text{neut}}H|}{V_{\\text{total}}}$.\n- (C) forms $30\\text{ mmol H}_2\\text{O}$ (strong + strong, $57.1\\text{ kJ/mol}$) in $60\\text{ mL}$ ($0.50\\text{ mmol/mL}$).\n- (D) forms only $20\\text{ mmol}$ (limiting NaOH) in $70\\text{ mL}$ ($0.286\\text{ mmol/mL}$); (A) and (B) use weak $\\text{CH}_3\\text{COOH}$ ($|\\Delta H| < 57.1$).",
      "trap": "Temperature rise depends on heat released PER UNIT TOTAL VOLUME, not just total heat!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-068",
      "type": "problem",
      "subtopic": "Neutralisation Assertion–Reason (5 Apr 2024 S1)",
      "q": "**[JEE Main 5 Apr 2024, Shift 1]** Assertion (A): Enthalpy of neutralisation of a strong monobasic acid with a strong monoacidic base is always $-57\\text{ kJ mol}^{-1}$. Reason (R): Enthalpy of neutralisation is the heat liberated when $1\\text{ mol H}^+$ combines with $1\\text{ mol OH}^-$ to form $1\\text{ mol H}_2\\text{O}$.",
      "a": "**Both (A) and (R) are true, and (R) is the correct explanation of (A).**\n- Strong acids and strong bases are completely dissociated in dilute aqueous solution, so the net ionic reaction is always $\\text{H}^+(aq) + \\text{OH}^-(aq) \\to \\text{H}_2\\text{O}(l)$ with $\\Delta H^\\circ \\approx -57.1\\text{ kJ mol}^{-1}$.",
      "trap": "Only spectator ions differ between HCl/NaOH and $\\text{HNO}_3$/KOH — the net ionic reaction is identical!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-069",
      "type": "problem",
      "subtopic": "Standard Enthalpy of Formation of Sodium Halides (13 Apr 2023 S2)",
      "q": "**[JEE Main 13 Apr 2023, Shift 2]** Arrange $\\text{NaF}, \\text{NaCl}, \\text{NaBr}, \\text{NaI}$ in increasing order of standard enthalpy of formation $\\Delta_f H^\\circ$ (algebraic value, including sign).",
      "a": "**$\\text{NaF} < \\text{NaCl} < \\text{NaBr} < \\text{NaI}$** (algebraically: $\\text{NaF}$ is MOST negative!).\n- Values (approx): $\\text{NaF} (-574) < \\text{NaCl} (-411) < \\text{NaBr} (-361) < \\text{NaI} (-288)\\text{ kJ mol}^{-1}$.\n- Lattice enthalpy decreases sharply from $\\text{NaF}$ to $\\text{NaI}$ as anion radius increases, making $\\text{NaF}$ the most exothermic to form.",
      "trap": "Always check whether the question asks for algebraic $\\Delta_f H^\\circ$ ($\\text{NaF}$ lowest/most negative) or magnitude $|\\Delta_f H^\\circ|$ ($\\text{NaF}$ highest)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-070",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy of Weak Acid from Neutralisation",
      "q": "**[JEE Practice]** The enthalpy of neutralisation of acetic acid with $\\text{NaOH}$ is $-55.4\\text{ kJ mol}^{-1}$. If $\\Delta_{\\text{neut}}H^\\circ$ of strong acid + strong base is $-57.1\\text{ kJ mol}^{-1}$, find the enthalpy of ionisation of acetic acid.",
      "a": "**$+1.7\\text{ kJ mol}^{-1}$.**\n- $\\Delta_{\\text{neut}}H(\\text{weak}) = \\Delta_{\\text{ion}}H(\\text{weak}) + \\Delta_{\\text{neut}}H(\\text{strong})$.\n- $-55.4 = \\Delta_{\\text{ion}}H + (-57.1) \\implies \\Delta_{\\text{ion}}H = +57.1 - 55.4 = \\mathbf{+1.7\\text{ kJ mol}^{-1}}$.",
      "trap": "Ionisation of a weak acid is generally endothermic ($+1.7\\text{ kJ mol}^{-1}$), reducing the heat liberated!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-071",
      "type": "problem",
      "subtopic": "Enthalpy of Formation of CO(g) Trap (NCERT Exemplar)",
      "q": "**[NCERT Exemplar Ch. 6]** Why can't $\\Delta_f H^\\circ$ of $\\text{CO}(g)$ be measured directly by burning graphite in $\\text{O}_2$, and how is it obtained via Hess's Law?",
      "a": "- Direct burning of $\\text{C}(\\text{graphite})$ in limited $\\text{O}_2$ always produces a mixture of $\\text{CO}$ and $\\text{CO}_2$.\n- Instead, measure $\\Delta_c H^\\circ(\\text{C, gr}) = -393.5\\text{ kJ mol}^{-1}$ and $\\Delta_c H^\\circ(\\text{CO}) = -283.0\\text{ kJ mol}^{-1}$.\n- $\\Delta_f H^\\circ(\\text{CO}) = \\Delta_c H^\\circ(\\text{C}) - \\Delta_c H^\\circ(\\text{CO}) = -393.5 - (-283.0) = \\mathbf{-110.5\\text{ kJ mol}^{-1}}$.",
      "trap": "Classic Hess's Law application from NCERT: $\\Delta_r H = \\sum \\Delta_c H(R) - \\sum \\Delta_c H(P)$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-072",
      "type": "problem",
      "subtopic": "Resonance Energy of Benzene Numerical",
      "q": "**[JEE Practice]** The enthalpy of hydrogenation of cyclohexene is $-119.5\\text{ kJ mol}^{-1}$ and that of benzene is $-208.5\\text{ kJ mol}^{-1}$. Calculate the resonance energy of benzene.",
      "a": "**$-150\\text{ kJ mol}^{-1}$** (stabilisation energy $= 150\\text{ kJ mol}^{-1}$).\n- Calculated for hypothetical cyclohexatriene: $3 \\times (-119.5) = -358.5\\text{ kJ mol}^{-1}$.\n- Resonance energy $= \\Delta H_{\\text{calc}} - \\Delta H_{\\text{exp}} = -358.5 - (-208.5) = \\mathbf{-150\\text{ kJ mol}^{-1}}$ (benzene is $150\\text{ kJ mol}^{-1}$ more stable!).",
      "trap": "Do NOT confuse $-358.5$ with $+358.5$: benzene releases $150\\text{ kJ mol}^{-1}$ LESS heat than 3 isolated double bonds!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-073",
      "type": "problem",
      "subtopic": "Enthalpy of Atomisation vs Bond Enthalpy",
      "q": "**[NCERT Ch. 6]** Distinguish between enthalpy of atomisation and bond dissociation enthalpy for (a) $\\text{H}_2(g)$, (b) $\\text{CH}_4(g)$, and (c) $\\text{Na}(s)$.",
      "a": "- **(a) Diatomic gas $\\text{H}_2(g)$:** $\\Delta_a H^\\circ(\\text{H}_2) = \\text{BE}(\\text{H–H}) = 435.0\\text{ kJ mol}^{-1}$ (identical!).\n- **(b) Polyatomic $\\text{CH}_4(g)$:** $\\Delta_a H^\\circ(\\text{CH}_4) = 1665\\text{ kJ mol}^{-1} = 4 \\times \\text{Mean BE}(\\text{C–H}) \\implies \\text{Mean BE}(\\text{C–H}) = 416.25\\text{ kJ mol}^{-1}$.\n- **(c) Solid metal $\\text{Na}(s)$:** $\\Delta_a H^\\circ(\\text{Na}) = \\Delta_{\\text{sub}}H^\\circ(\\text{Na}) = 108.4\\text{ kJ mol}^{-1}$.",
      "trap": "Note $\\Delta_a H^\\circ$ of $\\text{Cl}_2(g)$ is per mole of Cl ATOMS formed in some older books vs per mole of $\\text{Cl}_2$ broken in NCERT — check the written reaction!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-074",
      "type": "problem",
      "subtopic": "Phase Change Correction in Bond Enthalpy",
      "q": "**[JEE Practice]** When computing $\\Delta_f H^\\circ$ of $\\text{CH}_3\\text{OH}(l)$ from bond enthalpies of $\\text{C–H}, \\text{C–O}, \\text{O–H}, \\text{H–H}, \\text{O=O}$, which two extra enthalpies MUST be included?",
      "a": "1. **$\\Delta_{\\text{sub}}H^\\circ(\\text{C, graphite})$** (to convert solid graphite to $\\text{C}(g)$, added as a reactant energy input).\n2. **$-\\Delta_{\\text{vap}}H^\\circ(\\text{CH}_3\\text{OH})$** (to condense $\\text{CH}_3\\text{OH}(g)$ to liquid $\\text{CH}_3\\text{OH}(l)$, exothermic!).",
      "trap": "Bond enthalpies apply ONLY to gaseous species! Always vaporise solids/liquids on the reactant side and condense gaseous products to their final state!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-075",
      "type": "problem",
      "subtopic": "Born–Haber for MgCl₂ (Stoichiometry Factor 2)",
      "q": "**[JEE Practice]** Write the Born–Haber expression for $\\Delta_f H^\\circ(\\text{MgCl}_2(s))$ carefully noting every stoichiometric factor.",
      "a": "$$\\Delta_f H^\\circ(\\text{MgCl}_2) = \\Delta_{\\text{sub}}H^\\circ(\\text{Mg}) + \\text{IE}_1(\\text{Mg}) + \\text{IE}_2(\\text{Mg}) + \\mathbf{1}\\cdot\\text{BE}(\\text{Cl}_2) + \\mathbf{2}\\cdot\\Delta_{eg}H^\\circ(\\text{Cl}) - \\Delta_{\\text{lattice}}H^\\circ$$\n- Notice: $1\\text{ mol Cl}_2$ gives $2\\text{ mol Cl}(g)$ (factor $1$ on BE, factor $2$ on $\\Delta_{eg}H^\\circ$!), and $\\text{Mg}$ needs BOTH $\\text{IE}_1$ and $\\text{IE}_2$.",
      "trap": "Most common $\\text{MX}_2$ error: multiplying $\\text{BE}(\\text{Cl}_2)$ by $1/2$ instead of $1$, or forgetting the factor $2$ on $\\Delta_{eg}H^\\circ$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-076",
      "type": "problem",
      "subtopic": "Combustion Order of Isomeric Alkanes",
      "q": "**[JEE Practice]** Between $n$-pentane, isopentane, and neopentane, which has the LEAST exothermic enthalpy of combustion ($|\\Delta_c H^\\circ|$) and why?",
      "a": "**Neopentane** has the lowest $|\\Delta_c H^\\circ|$.\n- All three isomers burn to the exact same products ($5\\text{CO}_2 + 6\\text{H}_2\\text{O}$).\n- More branching lowers internal energy (greater thermodynamic stability) $\\implies$ less heat released on combustion: $|\\Delta_c H|$ order is $n\\text{-pentane} > \\text{isopentane} > \\text{neopentane}$.",
      "trap": "Higher stability of an isomer ALWAYS means a SMALLER magnitude of $\\Delta_c H^\\circ$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-077",
      "type": "concept",
      "subtopic": "Second Law of Thermodynamics & Criterion of Spontaneity",
      "q": "State the Second Law criterion for spontaneity in terms of $\\Delta S_{\\text{total}}$ ($\\Delta S_{\\text{universe}}$), and explain why $\\Delta S_{\\text{sys}} > 0$ alone is insufficient.",
      "a": "- **Second Law:** For any spontaneous (irreversible) process, $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$.\n- For a **reversible (equilibrium)** process: $\\Delta S_{\\text{total}} = 0$.\n- For an **isolated system**, $\\Delta S_{\\text{surr}} = 0$, so $\\Delta S_{\\text{sys}} > 0$ suffices.\n- For non-isolated systems, $\\Delta S_{\\text{sys}}$ can be negative (e.g., freezing water below $0^\\circ\\text{C}$) as long as $\\Delta S_{\\text{surr}} = -\\Delta H_{\\text{sys}}/T$ is sufficiently positive so $\\Delta S_{\\text{total}} > 0$.",
      "trap": "Never say '$\\Delta S_{\\text{sys}} > 0$ is required for spontaneity' — that is ONLY true for isolated systems!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-078",
      "type": "formula",
      "subtopic": "Entropy Change Formulas for Ideal Gas & Phase Transitions",
      "q": "Write all standard $\\Delta S$ formulas: (1) definition, (2) ideal gas in $(T, V)$ and $(T, P)$, (3) isothermal ideal gas, (4) phase transition, (5) mixing of ideal gases.",
      "a": "1. **Definition:** $\\Delta S = \\int \\frac{\\delta q_{\\text{rev}}}{T}$ (state function — even for an irreversible path, integrate along a reversible path between the same two states!).\n2. **Ideal gas:**\n   $$\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}$$\n3. **Isothermal ideal gas:** $\\Delta S = nR\\ln\\frac{V_2}{V_1} = nR\\ln\\frac{P_1}{P_2}$.\n4. **Phase transition (const $T, P$):** $\\Delta S_{\\text{phase}} = \\frac{\\Delta H_{\\text{phase}}}{T_{\\text{phase}}}$.\n5. **Isothermal mixing of ideal gases:** $\\Delta S_{\\text{mix}} = -R\\sum n_i \\ln x_i > 0$.",
      "trap": "In an irreversible adiabatic expansion, $q_{\\text{irrev}} = 0$ does NOT mean $\\Delta S = 0$! Use the reversible path formula — $\\Delta S_{\\text{sys}} > 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-079",
      "type": "concept",
      "subtopic": "Third Law of Thermodynamics & Residual Entropy",
      "q": "State the Third Law of Thermodynamics, how absolute entropy $S^\\circ$ is defined, and give two examples of substances with non-zero residual entropy at $0\\text{ K}$.",
      "a": "- **Third Law:** The entropy of a **perfectly crystalline** substance approaches **zero** as $T \\to 0\\text{ K}$ ($S_{0\\text{ K}} = 0$).\n- Unlike $U$ and $H$ (where only changes $\\Delta U, \\Delta H$ are known), the Third Law allows **absolute entropies** $S^\\circ$ to be tabulated (elements do NOT have $S^\\circ = 0$ at $298\\text{ K}$!).\n- **Residual entropy ($S_0 = R\\ln W > 0$):** Imperfect crystals with orientational disorder at $0\\text{ K}$, e.g. $\\text{CO}$, $\\text{N}_2\\text{O}$, $\\text{NO}$, ice ($\\text{H}_2\\text{O}$).",
      "trap": "MAJOR TRAP: $\\Delta_f H^\\circ(\\text{O}_2) = 0$ at $298\\text{ K}$, but $S^\\circ(\\text{O}_2) \\neq 0$ at $298\\text{ K}$ ($205\\text{ J K}^{-1}\\text{mol}^{-1}$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-080",
      "type": "concept",
      "subtopic": "Trouton's Rule & Hydrogen-Bonding Exceptions",
      "q": "State Trouton's rule for $\\Delta_{\\text{vap}} S^\\circ$ and identify which liquids deviate positively.",
      "a": "- **Trouton's Rule:** For most non-associated liquids at their normal boiling point, $\\Delta_{\\text{vap}} S^\\circ = \\frac{\\Delta_{\\text{vap}} H^\\circ}{T_b} \\approx \\mathbf{88\\text{ J K}^{-1}\\text{mol}^{-1}}$ ($\\approx 21\\text{ cal K}^{-1}\\text{mol}^{-1}$).\n- **Positive deviation ($\\Delta_{\\text{vap}} S^\\circ > 88$):** Liquids with **hydrogen bonding** (e.g., $\\text{H}_2\\text{O} \\approx 109$, $\\text{NH}_3$, alcohols) have extra order in the liquid state, so vapourisation causes a larger entropy jump.",
      "trap": "Formic/acetic acid show NEGATIVE deviation because they partially dimerise even in the vapour phase!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-081",
      "type": "concept",
      "subtopic": "Predicting the Sign of ΔS in Physical & Chemical Changes",
      "q": "Predict the sign of $\\Delta S$ for: (1) boiling/melting, (2) $\\Delta n_g > 0$, (3) dissolving a solid in water, (4) stretching a rubber band, (5) boiling an egg (protein denaturation), (6) physisorption.",
      "a": "- **$\\Delta S > 0$:** (1) Melting/boiling, (2) $\\Delta n_g > 0$, (3) Dissolving most solids, (5) **Denaturation/boiling of egg** (ordered helical protein unfolds into random coils!).\n- **$\\Delta S < 0$:** (4) **Stretching rubber** (polymer chains align into ordered state), (6) **Physisorption** (gas molecules lose freedom on surface; $\\Delta H < 0, \\Delta S < 0$).",
      "trap": "JEE Advanced 2026 & NCERT Exemplar classic: Denaturation of protein has $\\Delta S > 0$ (unfolding), whereas stretching rubber has $\\Delta S < 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-082",
      "type": "problem",
      "subtopic": "Boiling Point from ΔH_vap and ΔS_vap (9 Apr 2024 S2)",
      "q": "**[JEE Main 9 Apr 2024, Shift 2]** Given $\\Delta_{\\text{vap}}H = 30\\text{ kJ mol}^{-1}$ and $\\Delta_{\\text{vap}}S = 75\\text{ J mol}^{-1}\\text{K}^{-1}$, find the boiling temperature of the liquid at $1\\text{ atm}$ (in K).",
      "a": "**$400\\text{ K}$.**\n- At the boiling point, liquid and vapour are in equilibrium: $\\Delta G = 0 \\implies T_b = \\frac{\\Delta_{\\text{vap}}H}{\\Delta_{\\text{vap}}S}$.\n- $T_b = \\frac{30000\\text{ J mol}^{-1}}{75\\text{ J mol}^{-1}\\text{K}^{-1}} = \\mathbf{400\\text{ K}}$.",
      "trap": "Always convert $\\Delta H$ from kJ to J ($\\times 1000$) before dividing by $\\Delta S$ in $\\text{J K}^{-1}\\text{mol}^{-1}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-083",
      "type": "problem",
      "subtopic": "Melting Point of NaCl from ΔH_fus and ΔS_fus (15 Apr 2023 S1)",
      "q": "**[JEE Main 15 Apr 2023, Shift 1]** $30.4\\text{ kJ}$ of heat is required to melt $1\\text{ mol}$ of NaCl and $\\Delta_{\\text{fus}}S = 28.4\\text{ J K}^{-1}\\text{mol}^{-1}$ at $1\\text{ atm}$. Find the melting point of NaCl (nearest integer, in K).",
      "a": "**$1070\\text{ K}$.**\n- At melting equilibrium, $\\Delta G = 0 \\implies T_m = \\frac{\\Delta_{\\text{fus}}H}{\\Delta_{\\text{fus}}S} = \\frac{30400}{28.4} = 1070.4 \\approx \\mathbf{1070\\text{ K}}$.",
      "trap": "Direct 1-line formula, zero ambiguity — just watch the kJ → J factor!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-084",
      "type": "problem",
      "subtopic": "Equilibrium Temperature from Standard Entropies (24 Jan 2025 S1)",
      "q": "**[JEE Main 24 Jan 2025, Shift 1]** Standard entropies of $\\text{X}_2, \\text{Y}_2, \\text{XY}_5$ are $70, 50, 110\\text{ J K}^{-1}\\text{mol}^{-1}$ respectively. Find the equilibrium temperature (in K) for $\\frac{1}{2}\\text{X}_2 + \\frac{5}{2}\\text{Y}_2 \\rightleftharpoons \\text{XY}_5$ with $\\Delta H^\\ominus = -35\\text{ kJ mol}^{-1}$.",
      "a": "**$700\\text{ K}$.**\n- $\\Delta S^\\ominus = S^\\ominus(\\text{XY}_5) - \\left[\\frac{1}{2}S^\\ominus(\\text{X}_2) + \\frac{5}{2}S^\\ominus(\\text{Y}_2)\\right] = 110 - (35 + 125) = -50\\text{ J K}^{-1}\\text{mol}^{-1}$.\n- At equilibrium ($\\Delta G^\\ominus = 0$): $T = \\frac{\\Delta H^\\ominus}{\\Delta S^\\ominus} = \\frac{-35000}{-50} = \\mathbf{700\\text{ K}}$.",
      "trap": "Remember: elements ($\\text{X}_2, \\text{Y}_2$) DO have non-zero absolute entropies $S^\\ominus$! Never set them to zero!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-085",
      "type": "problem",
      "subtopic": "ΔS_sys, ΔS_surr, ΔS_total for Reversible vs Free Isothermal Expansion",
      "q": "**[JEE Practice]** $1\\text{ mol}$ of an ideal gas expands isothermally at $300\\text{ K}$ from $10\\text{ L}$ to $20\\text{ L}$ (a) reversibly, and (b) freely into vacuum. Find $\\Delta S_{\\text{sys}}$, $\\Delta S_{\\text{surr}}$, and $\\Delta S_{\\text{total}}$ in each case.",
      "a": "- **(a) Reversible:** $\\Delta S_{\\text{sys}} = R\\ln 2$; $q_{\\text{rev}} = RT\\ln 2 \\implies \\Delta S_{\\text{surr}} = -\\frac{q_{\\text{rev}}}{T} = -R\\ln 2$; $\\Delta S_{\\text{total}} = \\mathbf{0}$.\n- **(b) Free expansion (irreversible):** Same initial & final states $\\implies \\Delta S_{\\text{sys}} = R\\ln 2$ (state function!); $q = 0 \\implies \\Delta S_{\\text{surr}} = 0$; $\\Delta S_{\\text{total}} = \\mathbf{+R\\ln 2 > 0}$.",
      "trap": "GOLD-STANDARD CONCEPT: $\\Delta S_{\\text{sys}}$ is IDENTICAL for both paths (state function), while $\\Delta S_{\\text{surr}}$ and $\\Delta S_{\\text{total}}$ differ!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-086",
      "type": "problem",
      "subtopic": "Entropy Change of Ideal Gas (Both T and V Change)",
      "q": "**[JEE Practice]** $2\\text{ mol}$ of an ideal monoatomic gas ($C_V = \\frac{3}{2}R$) is heated from $300\\text{ K}$ to $600\\text{ K}$ while its volume expands from $10\\text{ L}$ to $20\\text{ L}$. Find $\\Delta S$ in terms of $R\\ln 2$.",
      "a": "**$5 R\\ln 2$.**\n- $\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}$.\n- $= 2\\left(\\frac{3}{2}R\\right)\\ln 2 + 2R\\ln 2 = 3R\\ln 2 + 2R\\ln 2 = \\mathbf{5R\\ln 2}$.",
      "trap": "Check: if you used the $(T, P)$ form instead, $P_2 = P_1$ (isobaric!), so $\\Delta S = nC_P\\ln(T_2/T_1) = 2(2.5R)\\ln 2 = 5R\\ln 2$ — identical!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-087",
      "type": "problem",
      "subtopic": "Isothermal Entropy Change Numerical",
      "q": "**[JEE Practice]** Calculate $\\Delta S$ (in $\\text{J K}^{-1}$) when $2\\text{ mol}$ of an ideal gas expands isothermally from $10\\text{ L}$ to $100\\text{ L}$ ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$+38.29\\text{ J K}^{-1}$.**\n- $\\Delta S = 2.303\\,nR\\log_{10}\\frac{V_2}{V_1} = 2.303 \\times 2 \\times 8.314 \\times \\log_{10}(10) = \\mathbf{+38.29\\text{ J K}^{-1}}$.",
      "trap": "Isothermal $\\Delta S$ of an ideal gas is INDEPENDENT of temperature $T$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-088",
      "type": "problem",
      "subtopic": "Entropy of Reversible Adiabatic Process",
      "q": "**[JEE Practice]** What is $\\Delta S_{\\text{sys}}$ for (a) a reversible adiabatic process, and (b) an irreversible adiabatic process?",
      "a": "- **(a) Reversible adiabatic:** $\\delta q_{\\text{rev}} = 0 \\implies \\Delta S_{\\text{sys}} = 0$ (**isentropic** process!).\n- **(b) Irreversible adiabatic:** $q_{\\text{irrev}} = 0 \\implies \\Delta S_{\\text{surr}} = 0$, and by Second Law $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} > 0$ (**entropy strictly increases!**).",
      "trap": "NEVER write $\\Delta S = 0$ for an IRREVERSIBLE adiabatic process — only reversible adiabatic is isentropic!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-089",
      "type": "problem",
      "subtopic": "Entropy of Mixing Ideal Gases",
      "q": "**[JEE Practice]** $1\\text{ mol}$ of $\\text{N}_2(g)$ and $1\\text{ mol}$ of $\\text{O}_2(g)$ at the same $T$ and $P$ are mixed isothermally. Find $\\Delta S_{\\text{mix}}$ in terms of $R$.",
      "a": "**$2R\\ln 2 \\approx 1.386 R$.**\n- Mole fractions: $x_1 = x_2 = \\frac{1}{2}$.\n- $\\Delta S_{\\text{mix}} = -R(n_1\\ln x_1 + n_2\\ln x_2) = -R(1\\ln\\frac{1}{2} + 1\\ln\\frac{1}{2}) = \\mathbf{2R\\ln 2}$.",
      "trap": "If you mix two chambers of the SAME gas at the same $T$ and $P$, $\\Delta S_{\\text{mix}} = 0$ (Gibbs paradox)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-090",
      "type": "problem",
      "subtopic": "Match Processes with ΔH and ΔS Signs (JEE Adv 2026 Pattern)",
      "q": "**[JEE Advanced 2026, Paper 1]** Assign the signs of $(\\Delta H, \\Delta S)$ to: (P) Physisorption, (Q) Diamond $\\to$ Graphite, (R) Denaturation of protein, (S) Propene $\\to$ Cyclopropane.",
      "a": "- **(P) Physisorption:** $\\Delta H < 0$ (exothermic), $\\Delta S < 0$ (loss of gas freedom).\n- **(Q) Diamond $\\to$ Graphite:** $\\Delta H < 0$ (graphite more stable by $1.9\\text{ kJ/mol}$), $\\Delta S > 0$ (softer layered lattice has higher $S^\\circ$: $5.7$ vs $2.4\\text{ J K}^{-1}\\text{mol}^{-1}$).\n- **(R) Denaturation of protein:** $\\Delta H > 0$ (H-bonds broken), $\\Delta S > 0$ (unfolding).\n- **(S) Propene $\\to$ Cyclopropane:** $\\Delta H > 0$ (ring strain), $\\Delta S < 0$ (cyclic ring is more rigid/constrained).",
      "trap": "High-yield conceptual gem: Diamond $\\to$ Graphite is thermodynamically spontaneous at room $T$ ($\\Delta H < 0, \\Delta S > 0$), just kinetically ultra-slow!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-091",
      "type": "problem",
      "subtopic": "Heating Water: Entropy Change",
      "q": "**[JEE Practice]** Calculate $\\Delta S$ when $1\\text{ mol}$ of liquid water ($C_P = 75.3\\text{ J K}^{-1}\\text{mol}^{-1}$) is heated reversibly from $300\\text{ K}$ to $330\\text{ K}$ at $1\\text{ atm}$ ($\\ln(1.1) = 0.0953$).",
      "a": "**$+7.18\\text{ J K}^{-1}$.**\n- At constant $P$: $\\Delta S = nC_P\\ln\\frac{T_2}{T_1} = 1 \\times 75.3 \\times \\ln\\left(\\frac{330}{300}\\right) = 75.3 \\times 0.0953 = \\mathbf{+7.18\\text{ J K}^{-1}}$.",
      "trap": "Always use $\\ln(T_2/T_1)$ with $T$ in KELVIN — never use Celsius ratios!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-092",
      "type": "problem",
      "subtopic": "Freezing of Supercooled Water Spontaneity",
      "q": "**[JEE Practice]** Liquid water freezes spontaneously at $-10^\\circ\\text{C}$ and $1\\text{ atm}$. What are the signs of $\\Delta S_{\\text{sys}}$, $\\Delta S_{\\text{surr}}$, and $\\Delta S_{\\text{total}}$?",
      "a": "- **$\\Delta S_{\\text{sys}} < 0$** (ordered crystal forms from liquid).\n- **$\\Delta S_{\\text{surr}} > 0$** (freezing releases heat into surroundings at $263\\text{ K}$).\n- **$\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$** (since process is spontaneous at $-10^\\circ\\text{C}$!).",
      "trap": "At $0^\\circ\\text{C}$ ($273.15\\text{ K}$), freezing is at equilibrium, so $\\Delta S_{\\text{total}} = 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-093",
      "type": "problem",
      "subtopic": "Carnot Efficiency & Second Law Link",
      "q": "**[JEE Practice]** A reversible Carnot engine operates between $600\\text{ K}$ and $300\\text{ K}$ and absorbs $1000\\text{ J}$ from the hot reservoir. Find $\\eta$, work output, and $\\Delta S_{\\text{cycle}}$.",
      "a": "**$\\eta = 50\\%$, $|w| = 500\\text{ J}$, $\\Delta S_{\\text{cycle}} = 0$.**\n- $\\eta = 1 - \\frac{T_c}{T_h} = 1 - \\frac{300}{600} = 0.50$.\n- $|w| = \\eta q_h = 500\\text{ J}$, $q_c = -500\\text{ J}$.\n- $\\Delta S_{\\text{cycle}} = \\frac{+1000}{600} + \\frac{-500}{300} = 0$.",
      "trap": "Clausius theorem: $\\oint \\frac{\\delta q_{\\text{rev}}}{T} = 0$ for every reversible cycle!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-094",
      "type": "problem",
      "subtopic": "Spontaneous Reaction with ΔH > 0 (NCERT Exemplar)",
      "q": "**[NCERT Exemplar Ch. 6]** Give a familiar spontaneous endothermic process ($\\Delta H > 0$) and explain why it occurs.",
      "a": "**Dissolution of $\\text{NH}_4\\text{Cl}$ or $\\text{NH}_4\\text{NO}_3$ in water** (instant cold pack), or **evaporation of water/acetone**.\n- Both have $\\Delta H > 0$ (absorb heat), yet occur spontaneously because $\\Delta S > 0$ is large enough that $T\\Delta S > \\Delta H \\implies \\Delta G = \\Delta H - T\\Delta S < 0$.",
      "trap": "Spontaneity is NOT determined by $\\Delta H < 0$ alone — entropy drives endothermic spontaneous processes!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-095",
      "type": "diagram",
      "subtopic": "4-Quadrant Spontaneity Map: ΔG = ΔH − TΔS (SVG)",
      "q": "Summarise the 4 sign combinations of $\\Delta H$ and $\\Delta S$ in $\\Delta G = \\Delta H - T\\Delta S$ (at constant $T, P$) and give the crossover temperature.",
      "a": "- **$\\Delta H < 0, \\Delta S > 0$:** $\\Delta G < 0$ at ALL $T$ (always spontaneous).\n- **$\\Delta H > 0, \\Delta S < 0$:** $\\Delta G > 0$ at ALL $T$ (never spontaneous).\n- **$\\Delta H > 0, \\Delta S > 0$:** Spontaneous at **HIGH $T$** ($T > T_{\\text{eq}} = \\Delta H/\\Delta S$).\n- **$\\Delta H < 0, \\Delta S < 0$:** Spontaneous at **LOW $T$** ($T < T_{\\text{eq}} = \\Delta H/\\Delta S$).",
      "trap": "At $T = T_{\\text{eq}} = \\Delta H/\\Delta S$, $\\Delta G = 0$ (system is at equilibrium)!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 246\" width=\"100%\"><rect x=\"0\" y=\"0\" width=\"420\" height=\"246\" rx=\"10\" fill=\"#0f172a\"/><text x=\"210\" y=\"22\" text-anchor=\"middle\" fill=\"#f8fafc\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\">Spontaneity Map: ΔG = ΔH − TΔS</text><rect x=\"24\" y=\"42\" width=\"180\" height=\"82\" rx=\"7\" fill=\"#064e3b\" stroke=\"#34d399\" stroke-width=\"1.5\"/><text x=\"114\" y=\"64\" text-anchor=\"middle\" fill=\"#a7f3d0\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">ΔH &lt; 0 ,  ΔS &gt; 0</text><text x=\"114\" y=\"84\" text-anchor=\"middle\" fill=\"#f8fafc\" font-family=\"sans-serif\" font-size=\"11\">ΔG &lt; 0 ALWAYS</text><text x=\"114\" y=\"106\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-family=\"sans-serif\" font-size=\"10\">Spontaneous at ALL T</text><rect x=\"216\" y=\"42\" width=\"180\" height=\"82\" rx=\"7\" fill=\"#1e3a5f\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"306\" y=\"64\" text-anchor=\"middle\" fill=\"#bae6fd\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">ΔH &gt; 0 ,  ΔS &gt; 0</text><text x=\"306\" y=\"84\" text-anchor=\"middle\" fill=\"#f8fafc\" font-family=\"sans-serif\" font-size=\"11\">Spontaneous at HIGH T</text><text x=\"306\" y=\"106\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-family=\"sans-serif\" font-size=\"10\">Needs T &gt; ΔH / ΔS</text><rect x=\"24\" y=\"136\" width=\"180\" height=\"82\" rx=\"7\" fill=\"#3b2f1e\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"114\" y=\"158\" text-anchor=\"middle\" fill=\"#fde68a\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">ΔH &lt; 0 ,  ΔS &lt; 0</text><text x=\"114\" y=\"178\" text-anchor=\"middle\" fill=\"#f8fafc\" font-family=\"sans-serif\" font-size=\"11\">Spontaneous at LOW T</text><text x=\"114\" y=\"200\" text-anchor=\"middle\" fill=\"#fbbf24\" font-family=\"sans-serif\" font-size=\"10\">Needs T &lt; ΔH / ΔS</text><rect x=\"216\" y=\"136\" width=\"180\" height=\"82\" rx=\"7\" fill=\"#4c1d24\" stroke=\"#f87171\" stroke-width=\"1.5\"/><text x=\"306\" y=\"158\" text-anchor=\"middle\" fill=\"#fecaca\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">ΔH &gt; 0 ,  ΔS &lt; 0</text><text x=\"306\" y=\"178\" text-anchor=\"middle\" fill=\"#f8fafc\" font-family=\"sans-serif\" font-size=\"11\">ΔG &gt; 0 ALWAYS</text><text x=\"306\" y=\"200\" text-anchor=\"middle\" fill=\"#fca5a5\" font-family=\"sans-serif\" font-size=\"10\">Non-spontaneous at ALL T</text><text x=\"210\" y=\"236\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">At Equilibrium: ΔG = 0  ⇒  T_eq = ΔH / ΔS</text></svg>"
    },
    {
      "id": "chem-03-096",
      "type": "formula",
      "subtopic": "Gibbs Energy, Useful Work & Equilibrium Constant",
      "q": "Write the master equations linking $\\Delta G$, $\\Delta G^\\circ$, $Q$, $K$, and maximum non-PV (electrical) work.",
      "a": "- **Definition:** $G = H - TS \\implies \\Delta G = \\Delta H - T\\Delta S$ (at constant $T, P$).\n- **Useful (non-PV) work:** $-\\Delta G = w_{\\text{non-PV,max}}$ (e.g., $\\Delta G = -nFE_{\\text{cell}}$).\n- **Reaction quotient:** $\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q$.\n- **At equilibrium ($\\Delta_r G = 0, Q = K$):**\n  $$\\Delta_r G^\\circ = -RT\\ln K = -2.303 RT\\log_{10} K$$\n- **Spontaneity:** $\\Delta_r G < 0 \\iff Q < K$ (forward); $\\Delta_r G > 0 \\iff Q > K$ (backward).",
      "trap": "CRITICAL DISTINCTION: $\\Delta_r G = 0$ at equilibrium, NOT $\\Delta_r G^\\circ = 0$! $\\Delta_r G^\\circ = 0$ ONLY when $K = 1$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-097",
      "type": "formula",
      "subtopic": "Fundamental Thermodynamic Differential Relations (Maxwell Box)",
      "q": "Write the fundamental differentials $dU, dH, dA, dG$ and the four key partial derivatives tested in JEE Main 2025.",
      "a": "- $dU = T\\,dS - P\\,dV$\n- $dH = T\\,dS + V\\,dP$\n- $dA = -S\\,dT - P\\,dV$ (Helmholtz energy $A = U - TS$)\n- $dG = -S\\,dT + V\\,dP$\n- **Key Partial Derivatives:**\n  $$\\left(\\frac{\\partial G}{\\partial T}\\right)_P = -S, \\quad \\left(\\frac{\\partial G}{\\partial P}\\right)_T = V, \\quad \\left(\\frac{\\partial H}{\\partial T}\\right)_P = C_P, \\quad \\left(\\frac{\\partial U}{\\partial T}\\right)_V = C_V$$",
      "trap": "From $dG = -S\\,dT + V\\,dP$, notice $(\\partial G/\\partial T)_P = -S$ has a MINUS sign while $(\\partial G/\\partial P)_T = +V$ is POSITIVE!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-098",
      "type": "formula",
      "subtopic": "Gibbs–Helmholtz & van 't Hoff Equations",
      "q": "Write the Gibbs–Helmholtz equation and the integrated van 't Hoff equation for the temperature dependence of $K$.",
      "a": "- **Gibbs–Helmholtz:** $\\left[\\frac{\\partial (\\Delta G/T)}{\\partial T}\\right]_P = -\\frac{\\Delta H}{T^2}$.\n- **van 't Hoff equation (integrated, constant $\\Delta H^\\circ$):**\n  $$\\ln\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) \\iff \\log_{10}\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$$",
      "trap": "Endothermic ($\\Delta H^\\circ > 0$): $K$ INCREASES with $T$; Exothermic ($\\Delta H^\\circ < 0$): $K$ DECREASES with $T$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-099",
      "type": "problem",
      "subtopic": "Partial Derivatives Match List (22 Jan 2025 S2)",
      "q": "**[JEE Main 22 Jan 2025, Shift 2]** Match List-I with List-II:\n(A) $(\\partial G/\\partial T)_P$, (B) $(\\partial H/\\partial T)_P$, (C) $(\\partial G/\\partial P)_T$, (D) $(\\partial U/\\partial T)_V$\nwith (I) $C_P$, (II) $-S$, (III) $C_V$, (IV) $V$.",
      "a": "**(A)–(II), (B)–(I), (C)–(IV), (D)–(III).**\n- From $dG = -S\\,dT + V\\,dP$: $(\\partial G/\\partial T)_P = -S$ (II) and $(\\partial G/\\partial P)_T = V$ (IV).\n- By definition of heat capacities: $(\\partial H/\\partial T)_P = C_P$ (I) and $(\\partial U/\\partial T)_V = C_V$ (III).",
      "trap": "Don't confuse $(\\partial G/\\partial T)_P = -S$ with $+S$ — the minus sign comes directly from $G = H - TS$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-100",
      "type": "problem",
      "subtopic": "Endothermic Spontaneity Crossover (24 Jan 2025 S1)",
      "q": "**[JEE Main 24 Jan 2025, Shift 1]** An endothermic reaction is non-spontaneous at the freezing point of water ($0^\\circ\\text{C}$) but spontaneous at the boiling point of water ($100^\\circ\\text{C}$). What are the signs of $\\Delta H$ and $\\Delta S$?",
      "a": "**Both $\\Delta H$ and $\\Delta S$ are positive ($+$).**\n- Endothermic $\\implies \\Delta H > 0$.\n- For $\\Delta G = \\Delta H - T\\Delta S$ to switch from $> 0$ at $273\\text{ K}$ to $< 0$ at $373\\text{ K}$, we MUST have $\\Delta S > 0$ so the $-T\\Delta S$ term overtakes $\\Delta H$ at higher $T$.",
      "trap": "Endothermic reactions can ONLY become spontaneous at high temperature if $\\Delta S > 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-101",
      "type": "problem",
      "subtopic": "Minimum Temperature for Spontaneity (6 Apr 2024 S2)",
      "q": "**[JEE Main 6 Apr 2024, Shift 2]** For the reaction $2\\text{A} + \\text{B} \\to \\text{C}$ at $298\\text{ K}$, $\\Delta H = 400\\text{ kJ mol}^{-1}$ and $\\Delta S = 0.2\\text{ kJ mol}^{-1}\\text{K}^{-1}$. Above what temperature (in K) will the reaction become spontaneous?",
      "a": "**$2000\\text{ K}$.**\n- Both $\\Delta H > 0$ and $\\Delta S > 0$, so spontaneous when $T > T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S}$.\n- $T_{\\text{eq}} = \\frac{400\\text{ kJ mol}^{-1}}{0.2\\text{ kJ mol}^{-1}\\text{K}^{-1}} = \\mathbf{2000\\text{ K}}$.",
      "trap": "Notice both $\\Delta H$ and $\\Delta S$ are ALREADY in kJ here — don't multiply by $1000$ by habit!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-102",
      "type": "problem",
      "subtopic": "Gibbs Spontaneity Statement Check (29 Jan 2024 S1)",
      "q": "**[JEE Main 29 Jan 2024, Shift 1]** Which of the following is NOT correct? (A) $\\Delta G$ is negative for a spontaneous reaction (B) $\\Delta G$ is positive for a spontaneous reaction (C) $\\Delta G$ is zero for a reversible reaction (at equilibrium) (D) $\\Delta G$ is positive for a non-spontaneous reaction.",
      "a": "**(B) is NOT correct.**\n- At constant $T$ and $P$: $\\Delta G < 0$ (spontaneous), $\\Delta G = 0$ (reversible / equilibrium), $\\Delta G > 0$ (non-spontaneous).",
      "trap": "Read 'NOT correct' carefully — easy +4 marks if you don't misread the negation!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-103",
      "type": "problem",
      "subtopic": "log K from ΔH° and ΔS° (27 Jan 2024 S2)",
      "q": "**[JEE Main 27 Jan 2024, Shift 2]** For $M \\to N$ at $T = 400\\text{ K}$, $\\Delta H^\\circ = 77.2\\text{ kJ mol}^{-1}$ and $\\Delta S^\\circ = 122\\text{ J K}^{-1}\\text{mol}^{-1}$. If $\\log_{10} K = -x \\times 10^{-1}$, find $x$ (nearest integer; $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$37$.**\n- $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = 77200 - 400(122) = 77200 - 48800 = +28400\\text{ J mol}^{-1}$.\n- $\\log_{10} K = -\\frac{\\Delta G^\\circ}{2.303 RT} = -\\frac{28400}{2.303 \\times 8.314 \\times 400} = -\\frac{28400}{7658.9} = -3.708 \\approx -37 \\times 10^{-1}$.\n- Hence $x = \\mathbf{37}$.",
      "trap": "Check units: $77.2\\text{ kJ} = 77200\\text{ J}$ and $2.303 \\times 8.314 \\times 400 \\approx 7659\\text{ J}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-104",
      "type": "problem",
      "subtopic": "Δ_r G° for Ozone Formation from K_p (31 Jan 2024 S1)",
      "q": "**[JEE Main 31 Jan 2024, Shift 1]** For $\\frac{3}{2}\\text{O}_2(g) \\rightleftharpoons \\text{O}_3(g)$ at $298\\text{ K}$, $K_p = 2.47 \\times 10^{-29}$. Find $\\Delta_r G^\\circ$ (nearest integer, in $\\text{kJ mol}^{-1}$; $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$163\\text{ kJ mol}^{-1}$.**\n- $\\log_{10}(2.47 \\times 10^{-29}) = 0.3927 - 29 = -28.607$.\n- $\\Delta_r G^\\circ = -2.303 RT\\log_{10} K_p = -2.303 \\times 8.314 \\times 298 \\times (-28.607) = +163.2\\text{ kJ mol}^{-1} \\approx \\mathbf{163\\text{ kJ}}$.",
      "trap": "Shortcut: memorize $2.303 RT$ at $298\\text{ K} = \\mathbf{5.706\\text{ kJ mol}^{-1}}$! Then $5.706 \\times 28.61 = 163.2\\text{ kJ}$ in 5 seconds!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-105",
      "type": "problem",
      "subtopic": "ΔG° at 300 K for K = 10 (1 Feb 2024 S2)",
      "q": "**[JEE Main 1 Feb 2024, Shift 2]** For a reaction at $300\\text{ K}$ with $K = 10$, if $\\Delta G^\\circ = -x \\times 10^{-1}\\text{ kJ mol}^{-1}$, find $x$ (nearest integer; $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$57$.**\n- $\\Delta G^\\circ = -2.303 RT\\log_{10}(10) = -2.303 \\times 8.314 \\times 300 \\times 1 = -5744\\text{ J mol}^{-1} = -5.744\\text{ kJ mol}^{-1}$.\n- Writing as $-57.44 \\times 10^{-1}\\text{ kJ mol}^{-1} \\implies x = \\mathbf{57}$.",
      "trap": "Shortcut: $2.303 RT$ at $300\\text{ K} = \\mathbf{5.744\\text{ kJ mol}^{-1}}$ (vs $5.706$ at $298\\text{ K}$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-106",
      "type": "problem",
      "subtopic": "Equilibrium Constant K from ΔG° = 0",
      "q": "**[JEE Practice]** If $\\Delta_r G^\\circ = 0$ at temperature $T$, what is $K$? Does $\\Delta_r G^\\circ > 0$ mean NO product forms?",
      "a": "- When $\\Delta_r G^\\circ = 0$: $\\ln K = 0 \\implies \\mathbf{K = 1}$.\n- **NO!** $\\Delta_r G^\\circ > 0$ only means $K < 1$ (reactants favoured at equilibrium). Starting from pure reactants ($Q = 0$), $\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q = -\\infty < 0$, so SOME product ALWAYS forms until $Q = K$!",
      "trap": "Classic conceptual trap: $\\Delta G^\\circ > 0$ means $K < 1$, NOT 'zero reaction'!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-107",
      "type": "problem",
      "subtopic": "ΔG Change of Ideal Gas with Pressure (Isothermal)",
      "q": "**[JEE Practice]** Derive $\\Delta G$ for an isothermal reversible pressure change of $n$ moles of an ideal gas from $P_1$ to $P_2$.",
      "a": "**$\\Delta G = nRT\\ln\\frac{P_2}{P_1} = nRT\\ln\\frac{V_1}{V_2}$.**\n- From $dG = -S\\,dT + V\\,dP$ at constant $T$: $dG = V\\,dP = \\frac{nRT}{P}\\,dP$.\n- Integrating from $P_1$ to $P_2$: $\\Delta G = \\mathbf{nRT\\ln(P_2/P_1)}$.",
      "trap": "Note $\\Delta G = -T\\Delta S$ here since $\\Delta H = 0$ for an isothermal ideal gas! Check: $-T(nR\\ln(P_1/P_2)) = nRT\\ln(P_2/P_1)$ ✓",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-108",
      "type": "problem",
      "subtopic": "Coupled Reactions & Ellingham Principle",
      "q": "**[JEE Practice]** Reaction 1 has $\\Delta G_1^\\circ = +120\\text{ kJ mol}^{-1}$ (non-spontaneous) and Reaction 2 has $\\Delta G_2^\\circ = -180\\text{ kJ mol}^{-1}$. What is $\\Delta G^\\circ$ of the coupled sum reaction, and is it spontaneous?",
      "a": "**$\\Delta G_{\\text{net}}^\\circ = -60\\text{ kJ mol}^{-1}$ (spontaneous!).**\n- Because $G$ is a state function, $\\Delta G^\\circ$ values are additive: $\\Delta G_{\\text{net}}^\\circ = +120 + (-180) = -60\\text{ kJ mol}^{-1} < 0$.\n- This is the thermodynamic basis of ATP hydrolysis in biology and metal oxide reduction in metallurgy.",
      "trap": "Remember: when reactions are ADDED, $\\Delta G^\\circ$ values ADD, while equilibrium constants MULTIPLY ($K_{\\text{net}} = K_1 K_2$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-109",
      "type": "problem",
      "subtopic": "ΔG° vs ΔG at Non-Standard Concentrations",
      "q": "**[JEE Practice]** For $\\text{A}(g) \\rightleftharpoons \\text{B}(g)$ at $300\\text{ K}$, $\\Delta G^\\circ = +5.744\\text{ kJ mol}^{-1}$. If $P_A = 10\\text{ bar}$ and $P_B = 0.1\\text{ bar}$, find $\\Delta G$ and the spontaneous direction.",
      "a": "**$\\Delta G = -5.744\\text{ kJ mol}^{-1}$ (spontaneous in the FORWARD direction!).**\n- $Q = \\frac{P_B}{P_A} = \\frac{0.1}{10} = 10^{-2} \\implies \\log_{10} Q = -2$.\n- $\\Delta G = \\Delta G^\\circ + 2.303 RT\\log_{10} Q = +5.744 + 5.744(-2) = \\mathbf{-5.744\\text{ kJ mol}^{-1}} < 0$.",
      "trap": "Even with $\\Delta G^\\circ > 0$, a reaction runs forward whenever $Q < K$ (here $Q = 10^{-2} < K = 10^{-1}$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-110",
      "type": "problem",
      "subtopic": "van 't Hoff Equation Numerical",
      "q": "**[JEE Practice]** An endothermic reaction has $\\Delta H^\\circ = +57.44\\text{ kJ mol}^{-1}$. If $K_1 = 10$ at $300\\text{ K}$, find $\\log_{10} K_2$ at $600\\text{ K}$ ($2.303 R \\times 300 = 5.744\\text{ kJ mol}^{-1}$).",
      "a": "**$\\log_{10} K_2 = 6$ (i.e., $K_2 = 10^6$).**\n- $\\log_{10}\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{300} - \\frac{1}{600}\\right) = \\frac{57.44}{2.303 R \\cdot 300} \\cdot \\frac{1}{2} \\cdot 1000$? Check: $\\frac{57.44}{5.744} \\times \\frac{300}{600} = 10 \\times 0.5 = 5$.\n- Thus $\\log_{10} K_2 = \\log_{10}(10) + 5 = 1 + 5 = \\mathbf{6}$.",
      "trap": "Double-check the factor: $\\frac{1}{300} - \\frac{1}{600} = \\frac{1}{600}$, and $\\frac{57440}{2.303 \\times 8.314 \\times 600} = \\frac{57440}{11488} = 5$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-111",
      "type": "problem",
      "subtopic": "Clausius–Clapeyron Equation for Vapour Pressure",
      "q": "**[JEE Practice]** Write the Clausius–Clapeyron equation relating vapour pressure $P$ to temperature $T$ and $\\Delta_{\\text{vap}}H$, and give the slope of $\\ln P$ vs $1/T$.",
      "a": "$$\\ln\\frac{P_2}{P_1} = \\frac{\\Delta_{\\text{vap}}H}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$$\n- Plot of $\\ln P$ vs $1/T$ is a straight line with **slope $= -\\frac{\\Delta_{\\text{vap}}H}{R} < 0$**.\n- Plot of $\\log_{10} P$ vs $1/T$ has **slope $= -\\frac{\\Delta_{\\text{vap}}H}{2.303 R}$**.",
      "trap": "Since vapourisation is endothermic ($\\Delta_{\\text{vap}}H > 0$), vapour pressure ALWAYS rises with $T$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-112",
      "type": "problem",
      "subtopic": "Helmholtz Free Energy (A) & Spontaneity at Constant T, V",
      "q": "**[JEE Practice]** What is the spontaneity criterion at constant $T$ and $V$ (instead of constant $T$ and $P$)?",
      "a": "**$\\Delta A < 0$** (where Helmholtz free energy $A = U - TS$).\n- At constant $T, V$: $\\Delta A = \\Delta U - T\\Delta S = -w_{\\text{total,max}} < 0$ for a spontaneous process.\n- By contrast, $\\Delta G < 0$ is the spontaneity criterion at constant $T, P$.",
      "trap": "Memorise the pairing: constant $(T, P) \\to \\Delta G < 0$; constant $(T, V) \\to \\Delta A < 0$; isolated $(U, V) \\to \\Delta S > 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-113",
      "type": "problem",
      "subtopic": "Slope of ΔG° vs T Plot",
      "q": "**[JEE Practice]** For a reaction with constant $\\Delta H^\\circ$ and $\\Delta S^\\circ$, what are the slope and y-intercept of the straight-line plot of $\\Delta G^\\circ$ against $T$?",
      "a": "- $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$.\n- **y-intercept (at $T = 0$):** $\\Delta H^\\circ$.\n- **Slope:** $-\\Delta S^\\circ$.\n- **x-intercept (where $\\Delta G^\\circ = 0$):** $T_{\\text{eq}} = \\Delta H^\\circ / \\Delta S^\\circ$.",
      "trap": "Positive slope means $\\Delta S^\\circ < 0$ (e.g., $\\text{M}(s) + \\text{O}_2(g) \\to \\text{MO}_2(s)$ in Ellingham diagrams)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-114",
      "type": "problem",
      "subtopic": "Maxwell Relations Quick Check",
      "q": "**[JEE Practice]** From $dG = -S\\,dT + V\\,dP$, derive the Maxwell relation connecting $(\\partial S/\\partial P)_T$ and $(\\partial V/\\partial T)_P$.",
      "a": "**$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$.**\n- Since $G$ is a state function, mixed second derivatives are equal: $\\frac{\\partial}{\\partial P}\\left(\\frac{\\partial G}{\\partial T}\\right)_P = \\frac{\\partial}{\\partial T}\\left(\\frac{\\partial G}{\\partial P}\\right)_T$.\n- Substituting $(\\partial G/\\partial T)_P = -S$ and $(\\partial G/\\partial P)_T = V$ gives $-(\\partial S/\\partial P)_T = (\\partial V/\\partial T)_P$.",
      "trap": "Check for an ideal gas: $V = nRT/P \\implies (\\partial V/\\partial T)_P = nR/P$, so $(\\partial S/\\partial P)_T = -nR/P$, matching $\\Delta S = -nR\\ln(P_2/P_1)$ ✓",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-115",
      "type": "problem",
      "subtopic": "Δ_r G° of Formation of Elements",
      "q": "**[JEE Practice]** What is $\\Delta_f G^\\circ$ of $\\text{O}_2(g)$ and $\\text{C}(\\text{graphite})$ at $298\\text{ K}, 1\\text{ bar}$? Is $S^\\circ$ also zero for them?",
      "a": "- **$\\Delta_f G^\\circ = 0$** (by convention, same reference states as $\\Delta_f H^\\circ = 0$).\n- **$S^\\circ \\neq 0$** at $298\\text{ K}$ (Third Law sets $S = 0$ ONLY at $0\\text{ K}$ for a perfect crystal).",
      "trap": "Never confuse $\\Delta_f G^\\circ = 0$ with $S^\\circ = 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-116",
      "type": "problem",
      "subtopic": "Spontaneous Reaction with ΔS < 0",
      "q": "**[NCERT Exemplar Ch. 6]** Under what condition is a reaction with $\\Delta H = -40\\text{ kJ mol}^{-1}$ and $\\Delta S = -100\\text{ J K}^{-1}\\text{mol}^{-1}$ spontaneous?",
      "a": "**At temperatures below $400\\text{ K}$ ($T < 400\\text{ K}$).**\n- $\\Delta G = -40000 - T(-100) = -40000 + 100 T < 0 \\implies T < \\mathbf{400\\text{ K}}$.\n- At $T = 400\\text{ K}$, $\\Delta G = 0$ (equilibrium); above $400\\text{ K}$, non-spontaneous.",
      "trap": "Watch the inequality flip when dividing by negative $\\Delta S$: $\\Delta H < 0, \\Delta S < 0$ is spontaneous at LOW $T$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-117",
      "type": "problem",
      "subtopic": "Relationship Between ΔG° and Cell Potential E°",
      "q": "**[JEE Practice]** A galvanic cell has $n = 2$ and $E^\\circ_{\\text{cell}} = +1.10\\text{ V}$ at $298\\text{ K}$. Calculate $\\Delta G^\\circ$ (in $\\text{kJ mol}^{-1}$; $F = 96500\\text{ C mol}^{-1}$).",
      "a": "**$-212.3\\text{ kJ mol}^{-1}$.**\n- $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2 \\times 96500 \\times 1.10 = -212300\\text{ J mol}^{-1} = \\mathbf{-212.3\\text{ kJ mol}^{-1}}$.",
      "trap": "Always include the minus sign: a spontaneous galvanic cell has $E^\\circ > 0$ and $\\Delta G^\\circ < 0$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-118",
      "type": "problem",
      "subtopic": "Effect of Multiplying a Reaction on ΔH°, ΔS°, ΔG°, K",
      "q": "**[JEE Practice]** If a balanced chemical equation is multiplied by $2$, how do $\\Delta H^\\circ$, $\\Delta S^\\circ$, $\\Delta G^\\circ$, and $K$ change?",
      "a": "- **Extensive quantities double:** $\\Delta H^\\circ \\to 2\\Delta H^\\circ$, $\\Delta S^\\circ \\to 2\\Delta S^\\circ$, $\\Delta G^\\circ \\to 2\\Delta G^\\circ$.\n- **Equilibrium constant squares:** $K \\to K^2$ (since $-RT\\ln(K^2) = 2(-RT\\ln K) = 2\\Delta G^\\circ$!).\n- If the reaction is **reversed**: $\\Delta H^\\circ, \\Delta S^\\circ, \\Delta G^\\circ$ change sign, and $K \\to 1/K$.",
      "trap": "Multiplying a reaction by $n$ raises $K$ to the power $n$ ($K^n$), NOT $nK$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-119",
      "type": "trap",
      "subtopic": "Joule–Thomson Effect & Inversion Temperature",
      "q": "What is constant in a Joule–Thomson (throttling) expansion, and what is $\\mu_{JT}$ for an ideal gas vs a real gas?",
      "a": "- **Isenthalpic process:** $\\Delta H = 0$ (enthalpy $H$ stays constant!).\n- **Ideal gas:** $\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H = \\mathbf{0}$ (no heating or cooling!).\n- **Real gas:** $\\mu_{JT} > 0$ (cooling on expansion) when $T < T_i = \\frac{2a}{Rb}$; $\\mu_{JT} < 0$ (warming, e.g., $\\text{H}_2$ and He at room $T$) when $T > T_i$.",
      "trap": "Remember: $\\text{H}_2$ and $\\text{He}$ WARM UP on throttling at room temperature because their inversion temperatures ($202\\text{ K}$ and $40\\text{ K}$) are below $298\\text{ K}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-120",
      "type": "trap",
      "subtopic": "Enthalpy of Combustion Sign & Definition",
      "q": "Can enthalpy of combustion ($\\Delta_c H^\\circ$) ever be positive? What are the standard products of combustion of C, H, S, and N?",
      "a": "- **$\\Delta_c H^\\circ$ is ALWAYS negative** (exothermic) for fuels/organic compounds (rare exception: $\\text{N}_2 + \\text{O}_2 \\to 2\\text{NO}$ is endothermic).\n- Standard complete combustion of $1\\text{ mol}$ substance at $298\\text{ K}$ gives $\\text{CO}_2(g)$, $\\text{H}_2\\text{O}(l)$, $\\text{SO}_2(g)$.\n- Must be per **$1\\text{ mol}$ of substance burned**!",
      "trap": "In $2\\text{H}_2(g) + \\text{O}_2(g) \\to 2\\text{H}_2\\text{O}(l)$, $\\Delta_r H^\\circ = 2\\Delta_c H^\\circ(\\text{H}_2) = 2\\Delta_f H^\\circ(\\text{H}_2\\text{O})$ — divide by 2 for molar values!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-121",
      "type": "trap",
      "subtopic": "Enthalpy of Formation Stoichiometry Trap",
      "q": "Is $\\text{H}_2(g) + \\text{Cl}_2(g) \\to 2\\text{HCl}(g)$ the enthalpy of formation of $\\text{HCl}(g)$?",
      "a": "**NO!** That reaction forms **$2\\text{ mol}$** of $\\text{HCl}(g)$, so $\\Delta_r H^\\circ = 2\\Delta_f H^\\circ(\\text{HCl})$.\n- The formation equation MUST produce **exactly $1\\text{ mol}$** of compound from its elements in their standard reference states: $\\frac{1}{2}\\text{H}_2(g) + \\frac{1}{2}\\text{Cl}_2(g) \\to \\text{HCl}(g)$.",
      "trap": "Also check reactant states: $\\text{CaO}(s) + \\text{CO}_2(g) \\to \\text{CaCO}_3(s)$ is NOT $\\Delta_f H^\\circ(\\text{CaCO}_3)$ because reactants aren't elements!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-122",
      "type": "trap",
      "subtopic": "Heat Capacity at Phase Transition (Infinite C)",
      "q": "What is the heat capacity $C = dq/dT$ of a pure substance during melting or boiling (at constant $P$)?",
      "a": "**Infinite ($C = \\infty$).**\n- During an isothermal phase change (melting/boiling), heat $q \\neq 0$ is absorbed while $\\Delta T = 0$, so $C = q/\\Delta T = \\infty$.\n- Conversely, in an adiabatic process ($q = 0, \\Delta T \\neq 0$), $C = 0$.",
      "trap": "Heat capacity is a PATH function: $C = 0$ (adiabatic), $C = C_V$ (isochoric), $C = C_P$ (isobaric), $C = \\infty$ (isothermal)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-123",
      "type": "problem",
      "subtopic": "C_P − C_V for Solids and Liquids",
      "q": "**[NCERT Exemplar Ch. 6]** Why is $C_P \\approx C_V$ for solids and liquids, whereas $C_P - C_V = R$ for an ideal gas?",
      "a": "- Solids and liquids are nearly incompressible and have tiny thermal expansion ($\\Delta V \\approx 0$ on heating).\n- Thus negligible $P\\Delta V$ expansion work is done when heated at constant pressure, making $C_P \\approx C_V$.\n- In contrast, $1\\text{ mol}$ of an ideal gas expands significantly at constant $P$, doing $R\\Delta T$ of work.",
      "trap": "General exact relation: $C_P - C_V = TV\\alpha^2/\\kappa_T$, which reduces to $R$ for ideal gases and $\\approx 0$ for condensed phases!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-124",
      "type": "problem",
      "subtopic": "Work Done in Reversible vs Irreversible Multi-Step Expansion",
      "q": "**[JEE Practice]** Arrange $|w|$ for isothermal expansion of an ideal gas from $V_1$ to $V_2$ in: (1) 1-step irreversible, (2) 2-step irreversible, (3) infinite-step reversible.",
      "a": "**$|w_{\\text{1-step}}| < |w_{\\text{2-step}}| < |w_{\\text{rev}}|$.**\n- Each additional intermediate step adds a positive rectangle of area under the $P$–$V$ curve, approaching the smooth hyperbola area $nRT\\ln(V_2/V_1)$ as steps $\\to \\infty$.",
      "trap": "For COMPRESSION, the inequality REVERSES: $|w_{\\text{rev}}| < |w_{\\text{2-step}}| < |w_{\\text{1-step}}|$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-125",
      "type": "problem",
      "subtopic": "Adiabatic vs Isothermal Work for Same Expansion Ratio",
      "q": "**[JEE Practice]** $1\\text{ mol}$ of an ideal gas at $300\\text{ K}$ expands reversibly from $V$ to $2V$ (a) isothermally and (b) adiabatically. In which case is the final pressure lower, and in which is $|w|$ larger?",
      "a": "- **Final pressure:** Lower in **adiabatic** ($P_2 = P_1/2^\\gamma < P_1/2$ since $\\gamma > 1$).\n- **Work magnitude $|w|$:** Larger in **isothermal** (the isotherm lies above the adiabat on a $P$–$V$ plot, enclosing greater area).",
      "trap": "Remember: adiabat is steeper by factor $\\gamma$, so it drops faster in expansion and rises faster in compression!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-126",
      "type": "problem",
      "subtopic": "Standard Enthalpy of Neutralisation of H₂SO₄ + Ba(OH)₂",
      "q": "**[JEE Practice]** Why is the enthalpy of neutralisation of $\\text{H}_2\\text{SO}_4(aq)$ with $\\text{Ba(OH)}_2(aq)$ MORE exothermic than $-57.1\\text{ kJ}$ per equivalent?",
      "a": "**Because insoluble $\\text{BaSO}_4(s)$ precipitates simultaneously!**\n- In addition to $\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$ ($-57.1\\text{ kJ/eq}$), the exothermic **enthalpy of precipitation** of $\\text{BaSO}_4(s)$ adds extra released heat.",
      "trap": "Two classic '$|\\Delta_{\\text{neut}}H| > 57.1$' exceptions in JEE: (1) $\\text{HF} + \\text{NaOH}$ (hydration of $\\text{F}^-$), (2) $\\text{H}_2\\text{SO}_4 + \\text{Ba(OH)}_2$ (precipitation of $\\text{BaSO}_4$)!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-127",
      "type": "problem",
      "subtopic": "Entropy Change of Phase Transitions (Solid → Liquid → Gas)",
      "q": "**[NCERT Exemplar Ch. 6]** Why is $\\Delta_{\\text{vap}}S$ always much larger than $\\Delta_{\\text{fus}}S$ for the same substance?",
      "a": "- In melting (solid $\\to$ liquid), molecules stay closely packed with only a modest volume and disorder increase ($\\Delta_{\\text{fus}}S$ is small, e.g., $22\\text{ J K}^{-1}\\text{mol}^{-1}$ for water).\n- In vapourisation (liquid $\\to$ gas), volume expands by $\\sim 1000\\times$ and molecules gain full translational freedom ($\\Delta_{\\text{vap}}S \\approx 109\\text{ J K}^{-1}\\text{mol}^{-1}$ for water).",
      "trap": "Therefore $\\Delta_{\\text{sub}}S = \\Delta_{\\text{fus}}S + \\Delta_{\\text{vap}}S \\gg \\Delta_{\\text{fus}}S$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-128",
      "type": "problem",
      "subtopic": "Spontaneous Reaction Criterion: ΔU and ΔH",
      "q": "**[NCERT Exemplar Ch. 6]** For a spontaneous process at constant $S$ and $V$, what is the sign of $\\Delta U$? At constant $S$ and $P$, what is the sign of $\\Delta H$?",
      "a": "- At constant $(S, V)$: **$\\Delta U < 0$**.\n- At constant $(S, P)$: **$\\Delta H < 0$**.\n- Full spontaneity quartet: $(\\Delta S)_{U,V} > 0$, $(\\Delta U)_{S,V} < 0$, $(\\Delta H)_{S,P} < 0$, $(\\Delta A)_{T,V} < 0$, $(\\Delta G)_{T,P} < 0$.",
      "trap": "All five criteria come from the single Second Law inequality $dS_{\\text{total}} > 0$ under different constraints!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-129",
      "type": "problem",
      "subtopic": "Internal Energy of Ideal Gas Reaction at Constant T",
      "q": "**[JEE Practice]** For $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$ at $298\\text{ K}$, $\\Delta_r H^\\circ = -92.4\\text{ kJ mol}^{-1}$. Calculate $\\Delta_r U^\\circ$ ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "**$-87.4\\text{ kJ mol}^{-1}$.**\n- $\\Delta n_g = 2 - (1 + 3) = -2$.\n- $\\Delta_r U^\\circ = \\Delta_r H^\\circ - \\Delta n_g RT = -92.4 - (-2)(8.314 \\times 10^{-3})(298) = -92.4 + 4.96 = \\mathbf{-87.4\\text{ kJ mol}^{-1}}$.",
      "trap": "Double-negative alert: subtracting $\\Delta n_g RT$ when $\\Delta n_g = -2$ ADDS $+4.96\\text{ kJ}$!",
      "diagramSvg": ""
    },
    {
      "id": "chem-03-130",
      "type": "problem",
      "subtopic": "Bond Enthalpy of N≡N from Ammonia Formation",
      "q": "**[JEE Practice]** Given $\\Delta_f H^\\circ(\\text{NH}_3, g) = -46\\text{ kJ mol}^{-1}$, $\\text{BE}(\\text{H–H}) = 436\\text{ kJ mol}^{-1}$, and $\\text{BE}(\\text{N–H}) = 391\\text{ kJ mol}^{-1}$, calculate $\\text{BE}(\\text{N}\\equiv\\text{N})$.",
      "a": "**$946\\text{ kJ mol}^{-1}$.**\n- For $\\frac{1}{2}\\text{N}_2(g) + \\frac{3}{2}\\text{H}_2(g) \\to \\text{NH}_3(g)$:\n  $-46 = \\frac{1}{2}\\text{BE}(\\text{N}\\equiv\\text{N}) + \\frac{3}{2}(436) - 3(391)$.\n- $-46 = \\frac{1}{2}\\text{BE} + 654 - 1173 = \\frac{1}{2}\\text{BE} - 519 \\implies \\frac{1}{2}\\text{BE} = 473 \\implies \\text{BE}(\\text{N}\\equiv\\text{N}) = \\mathbf{946\\text{ kJ mol}^{-1}}$.",
      "trap": "Always verify: $946\\text{ kJ mol}^{-1}$ is the famous ultra-strong $\\text{N}\\equiv\\text{N}$ triple bond enthalpy!",
      "diagramSvg": ""
    }
  ]
});
