// JEE Vault v3 — Physics: Electromagnetic Waves (70 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "phy-24",
  "subject": "Physics",
  "name": "Electromagnetic Waves",
  "class": "12",
  "section": "Electrodynamics",
  "priority": "Med",
  "weightage": 3.0,
  "upgraded": true,
  "books": "NCERT Class 12 Ch. 8 -> 2024-2026 JEE Main PYQs (Competishun, Canvas Classes)",
  "strategy": "Low-input, high-output JEE Main goldmine (~1 Q/shift, 38 verified 2024-2026 PYQs). Master E x B direction, E0/B0 = c, Z0 = 377 ohm intensity shortcut, Id = C dV/dt, medium radiation pressure I/v, and NCERT Table 8.1 spectrum.",
  "cards": [
    {
      "type": "formula",
      "subtopic": "EM.1",
      "q": "Write **Maxwell's four equations** in integral form (NCERT Class 12 Ch. 8) and name each law.",
      "a": "1. **Gauss's Law for Electricity:** $\\oint \\vec{E}\\cdot d\\vec{A} = \\dfrac{Q_{\\text{enc}}}{\\varepsilon_0}$\n2. **Gauss's Law for Magnetism:** $\\oint \\vec{B}\\cdot d\\vec{A} = 0$ *(no magnetic monopoles)*\n3. **Faraday's Law of EMI:** $\\oint \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d\\Phi_B}{dt}$\n4. **Ampere–Maxwell Law:** $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0 \\varepsilon_0 \\dfrac{d\\Phi_E}{dt}$",
      "trap": "Direct Matrix-Match favorite! Tested verbatim in **29 Jan 2024 S1**, **30 Jan 2024 S2**, and **23 Jan 2026 S1**.",
      "id": "phy-24-001"
    },
    {
      "type": "formula",
      "subtopic": "EM.1",
      "q": "Define **displacement current ($I_d$)** and give all 3 equivalent forms inside a parallel-plate capacitor.",
      "a": "$$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = \\varepsilon_0 A \\frac{dE}{dt} = C \\frac{dV}{dt}$$\n- With a dielectric of constant $K$: $I_d = K\\varepsilon_0 \\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt}$.\n- **Partial area $A_0$ parallel to plates of area $A$:** $I_d(A_0) = I_c \\cdot \\dfrac{A_0}{A}$.\n- **SI Unit & Dimensions:** Ampere ($\\text{A}$), $[M^0 L^0 T^0 A^1]$.",
      "trap": "In a charging capacitor, $I_c$ flows in the wires ($I_d = 0$) and $I_d$ flows between the plates ($I_c = 0$), with $I_c + I_d$ continuous everywhere!",
      "id": "phy-24-002"
    },
    {
      "type": "concept",
      "subtopic": "EM.1",
      "q": "Why did Maxwell modify Ampere's circuital law, and what is the **physical source** of displacement current?",
      "a": "- **Inconsistency:** Applying $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c$ to two surfaces bounded by the same loop around a charging capacitor wire gave $\\mu_0 I$ for the flat surface (pierced by wire) and $0$ for the pot-shaped surface passing between the plates!\n- **Source:** A **time-varying electric field** ($d\\Phi_E/dt \\ne 0$) produces a magnetic field just like a conduction current.\n- **Consequence:** Time-varying $\\vec{E}$ generates $\\vec{B}$ and time-varying $\\vec{B}$ generates $\\vec{E}$ — predicting self-sustaining **EM waves**!",
      "trap": "Displacement current is NOT a flow of real charges; it exists even in pure vacuum whenever $\\vec{E}$ changes with time.",
      "id": "phy-24-003"
    },
    {
      "type": "formula",
      "subtopic": "EM.1",
      "q": "How do you find the **magnetic field $B(r)$** inside and outside a circular parallel-plate capacitor of radius $R$ carrying charging current $I$?",
      "a": "- **Inside the plates ($r < R$):** Enclosed displacement current is $I_{\\text{enc}} = I\\frac{r^2}{R^2}$, so:\n  $$B(r) = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r$$\n- **At the rim ($r = R$):** $B_{\\max} = \\dfrac{\\mu_0 I}{2\\pi R}$.\n- **Outside the plates ($r > R$):** $B(r) = \\dfrac{\\mu_0 I}{2\\pi r} \\propto \\dfrac{1}{r}$ (identical to a long straight wire!).",
      "trap": "Notice $B$ is **maximum at the edge $r = R$** and zero on the axis $r = 0$, with $B(R/2) = B(2R) = \\frac{1}{2}B_{\\max}$.",
      "id": "phy-24-004"
    },
    {
      "type": "diagram",
      "subtopic": "EM.1",
      "q": "Visualise **conduction current $I_c$ vs. displacement current $I_d$** across a charging parallel-plate capacitor.",
      "a": "- In the connecting wires: $I_c = \\frac{dq}{dt} = I$, $I_d = 0$.\n- Between the plates: $I_c = 0$, $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt} = I$.\n- Across any closed surface, $I_c + I_d$ is strictly conserved.",
      "diagramSvg": "<svg viewBox=\"0 0 420 155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:8px auto;\"><rect x=\"4\" y=\"4\" width=\"412\" height=\"147\" rx=\"10\" fill=\"rgba(59,130,246,0.08)\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><text x=\"210\" y=\"23\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#60a5fa\">Charging Capacitor: Conduction Current Ic = Displacement Current Id</text><line x1=\"36\" y1=\"84\" x2=\"155\" y2=\"84\" stroke=\"#f59e0b\" stroke-width=\"2.8\"/><line x1=\"265\" y1=\"84\" x2=\"384\" y2=\"84\" stroke=\"#f59e0b\" stroke-width=\"2.8\"/><rect x=\"155\" y=\"44\" width=\"10\" height=\"80\" rx=\"2\" fill=\"#3b82f6\"/><rect x=\"255\" y=\"44\" width=\"10\" height=\"80\" rx=\"2\" fill=\"#3b82f6\"/><line x1=\"172\" y1=\"58\" x2=\"248\" y2=\"58\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><line x1=\"172\" y1=\"84\" x2=\"248\" y2=\"84\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><line x1=\"172\" y1=\"110\" x2=\"248\" y2=\"110\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><text x=\"92\" y=\"72\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f59e0b\">Ic = dq/dt</text><text x=\"210\" y=\"74\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#10b981\">Id = ε₀ dΦE/dt</text><text x=\"328\" y=\"72\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f59e0b\">Ic</text><text x=\"210\" y=\"141\" text-anchor=\"middle\" font-size=\"11\" fill=\"#60a5fa\">In wire: Ic = I, Id = 0  |  Between plates: Ic = 0, Id = C dV/dt = I</text></svg>",
      "trap": "For a DC battery after steady state ($t \\to \\infty$), $dV/dt = 0 \\implies I_d = 0$.",
      "id": "phy-24-005"
    },
    {
      "type": "pyq",
      "subtopic": "EM.1",
      "year": "2024 (29 Jan S1)",
      "q": "**JEE Main 2024 (29 Jan S1):** Match each equation to its law: (A) $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$, (B) $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$, (C) $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q}{\\varepsilon_0}$, (D) $\\oint \\vec{B}\\cdot d\\vec{A} = 0$.",
      "a": "**Answer:**\n- (A) $\\to$ **Ampere–Maxwell law**\n- (B) $\\to$ **Faraday's law of electromagnetic induction**\n- (C) $\\to$ **Gauss's law for electricity**\n- (D) $\\to$ **Gauss's law for magnetism**",
      "trap": "Check the difference between Ampere's law ($\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I$) and Ampere–Maxwell law (adds $\\mu_0\\varepsilon_0 d\\Phi_E/dt$).",
      "id": "phy-24-006"
    },
    {
      "type": "pyq",
      "subtopic": "EM.1",
      "year": "2024 (5 Apr S1)",
      "q": "**JEE Main 2024 (5 Apr S1):** An alternating voltage of amplitude $40\\text{ V}$ and frequency $4\\text{ kHz}$ is applied directly across a $12\\,\\mu\\text{F}$ capacitor. Find the **maximum displacement current** between the plates (nearest integer).",
      "a": "**Answer: $12\\text{ A}$**\n- $I_{d,\\max} = I_{c,\\max} = V_0 \\omega C = V_0 (2\\pi f) C$.\n- Plug in: $40 \\times (2\\pi \\times 4 \\times 10^3) \\times (12 \\times 10^{-6}) = 40 \\times 0.3016 \\approx 12.06\\text{ A} \\approx 12\\text{ A}$.",
      "trap": "Never forget the $2\\pi$ in $\\omega = 2\\pi f$ — omitting it gives $1.92\\text{ A}$!",
      "id": "phy-24-007"
    },
    {
      "type": "pyq",
      "subtopic": "EM.1",
      "year": "2025 (22 Jan S2)",
      "q": "**JEE Main 2025 (22 Jan S2):** A parallel-plate capacitor of plate area $A = 16\\text{ cm}^2$ and separation $10\\text{ cm}$ carries a charging current of $6\\text{ A}$. Find the **displacement current** through a parallel hypothetical area $A_0 = 3.2\\text{ cm}^2$ inside the capacitor (in $\\text{mA}$).",
      "a": "**Answer: $1200\\text{ mA}$**\n- Since $\\vec{E}$ is uniform between the plates, displacement current scales linearly with area:\n  $$I_d(A_0) = I \\cdot \\frac{A_0}{A} = 6 \\times \\frac{3.2}{16} = 1.2\\text{ A} = 1200\\text{ mA}$$",
      "trap": "The plate separation ($10\\text{ cm}$) is a **distractor**! Always watch for units: answer asked in **mA**, not A.",
      "id": "phy-24-008"
    },
    {
      "type": "pyq",
      "subtopic": "EM.1",
      "year": "2025 (23 Jan S2)",
      "q": "**JEE Main 2025 (23 Jan S2):** A time-varying potential difference across a $2.5\\,\\mu\\text{F}$ air capacitor produces an instantaneous displacement current of $0.25\\text{ mA}$. Find **$|dV/dt|$** (in $\\text{V s}^{-1}$).",
      "a": "**Answer: $100\\text{ V s}^{-1}$**\n- From $I_d = C\\frac{dV}{dt}$:\n  $$\\left|\\frac{dV}{dt}\\right| = \\frac{I_d}{C} = \\frac{0.25 \\times 10^{-3}}{2.5 \\times 10^{-6}} = 100\\text{ V s}^{-1}$$",
      "trap": "Convert both $\\text{mA}$ ($10^{-3}$) and $\\mu\\text{F}$ ($10^{-6}$) carefully to SI units.",
      "id": "phy-24-009"
    },
    {
      "type": "pyq",
      "subtopic": "EM.1",
      "year": "2025 (7 Apr S1)",
      "q": "**JEE Main 2025 (7 Apr S1):** What are the dimensions of **$\\varepsilon_0 \\dfrac{d\\Phi_E}{dt}$**?",
      "a": "**Answer: Electric current ($[A]$)**\n- Recognize $\\varepsilon_0\\frac{d\\Phi_E}{dt} = I_d$, which is displacement current and therefore has the exact dimensions of **electric current**.",
      "trap": "Don't waste time expanding $\\varepsilon_0$ and $\\Phi_E$ into $[M, L, T, A]$ — recognize $I_d$ instantly!",
      "id": "phy-24-010"
    },
    {
      "type": "pyq",
      "subtopic": "EM.1",
      "year": "2026 (21 Jan S2)",
      "q": "**JEE Main 2026 (21 Jan S2):** An EM wave of frequency $100\\text{ MHz}$ propagates through a medium of conductivity $\\sigma = 10\\text{ S m}^{-1}$. Find the ratio of **maximum conduction current density to maximum displacement current density** ($J_{c,\\max}/J_{d,\\max}$). *(Take $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9$ SI)*",
      "a": "**Answer: $1800$**\n- $J_c = \\sigma E_0 \\sin(\\omega t)$ and $J_d = \\varepsilon_0 \\frac{\\partial E}{\\partial t} = \\omega \\varepsilon_0 E_0 \\cos(\\omega t)$.\n- Ratio: $\\frac{J_{c,\\max}}{J_{d,\\max}} = \\frac{\\sigma}{\\omega \\varepsilon_0} = \\frac{\\sigma}{2\\pi f \\varepsilon_0}$.\n- Using $\\varepsilon_0 = \\frac{1}{36\\pi \\times 10^9}$: $\\frac{10 \\times 36\\pi \\times 10^9}{2\\pi \\times 10^8} = 10 \\times 180 = 1800$.",
      "trap": "Using $\\varepsilon_0 = \\frac{1}{36\\pi \\times 10^9}$ cancels $\\pi$ cleanly and gives the exact integer **1800**!",
      "id": "phy-24-011"
    },
    {
      "type": "pyq",
      "subtopic": "EM.1",
      "year": "2026 (5 Apr S1)",
      "q": "**JEE Main 2026 (5 Apr S1):** A displacement current of $4.0\\text{ A}$ is set up in a $6\\,\\mu\\text{F}$ parallel-plate capacitor. If $|dV/dt| = \\alpha \\times 10^6\\text{ V/s}$, find **$\\alpha$**.",
      "a": "**Answer: $0.67$** (exact $\\frac{2}{3}$)\n- $\\frac{dV}{dt} = \\frac{I_d}{C} = \\frac{4.0}{6 \\times 10^{-6}} = \\frac{2}{3} \\times 10^6 \\approx 0.67 \\times 10^6\\text{ V/s}$.",
      "trap": "Double-check whether the question asks for $\\alpha$ (here $0.67$) vs. $100\\alpha$.",
      "id": "phy-24-012"
    },
    {
      "type": "formula",
      "subtopic": "EM.2",
      "q": "State the **3 golden rules** linking $\\vec{E}$, $\\vec{B}$, and propagation direction $\\hat{k}$ of a plane EM wave in vacuum.",
      "a": "1. **Magnitude:** $\\dfrac{E_0}{B_0} = \\dfrac{E(r,t)}{B(r,t)} = c$ *(in a medium, replace $c$ by $v = c/n$)*.\n2. **Direction (right-hand rule):** $\\hat{E} \\times \\hat{B} = \\hat{k}$, equivalently:\n   $$\\vec{B} = \\frac{\\hat{k} \\times \\vec{E}}{c} = \\frac{\\vec{k} \\times \\vec{E}}{\\omega}, \\qquad \\vec{E} = -c(\\hat{k} \\times \\vec{B}) = c(\\vec{B} \\times \\hat{k})$$\n3. **Phase:** $\\vec{E}$ and $\\vec{B}$ have the **EXACT same phase** $(\\omega t - \\vec{k}\\cdot\\vec{r})$ — they reach maxima and zeros simultaneously!",
      "trap": "Always check **order** in the cross product: $\\vec{E} \\times \\vec{B}$ (never $\\vec{B} \\times \\vec{E}$), and remember the **minus sign** in $\\vec{E} = -c(\\hat{k} \\times \\vec{B})$!",
      "id": "phy-24-013"
    },
    {
      "type": "concept",
      "subtopic": "EM.2",
      "q": "How do you read the **propagation direction $\\hat{k}$** directly from the phase bracket of a plane EM wave?",
      "a": "- **Opposite signs** on $\\omega t$ and $kx$ — i.e., $(\\omega t - kx)$ or $(kx - \\omega t)$ — propagates along **$+\\hat{i}$**.\n- **Same signs** on $\\omega t$ and $kx$ — i.e., $(\\omega t + kx)$ — propagates along **$-\\hat{i}$**.\n- **Oblique wave** $\\cos[\\omega t - k_0(ax + by + cz)]$: propagation unit vector is $\\hat{k} = \\dfrac{a\\hat{i} + b\\hat{j} + c\\hat{k}}{\\sqrt{a^2 + b^2 + c^2}}$, and wave number is $k = k_0\\sqrt{a^2 + b^2 + c^2}$.",
      "trap": "Forgetting to normalize $(a\\hat{i} + b\\hat{j})$ when taking $\\hat{k} \\times \\vec{E}$ causes a factor-of-$\\sqrt{a^2+b^2}$ error!",
      "id": "phy-24-014"
    },
    {
      "type": "exception",
      "subtopic": "EM.2",
      "q": "**Major 2025 JEE Trap:** In $\\vec{E} = 57\\cos[\\omega t - 5\\times 10^{-3}(3x + 4y)](4\\hat{i} - 3\\hat{j})\\text{ N/C}$, why is $E_0 \\ne 57\\text{ N/C}$?",
      "a": "Because $(4\\hat{i} - 3\\hat{j})$ is **NOT a unit vector** — its magnitude is $\\sqrt{4^2 + (-3)^2} = 5$!\n- True amplitude: $E_0 = 57 \\times 5 = 285\\text{ N/C}$, so $B_0 = \\frac{285}{3 \\times 10^8}\\text{ T}$.\n- Always check $\\vec{k} \\cdot \\vec{E} = 0$ as a sanity check: $(3\\hat{i} + 4\\hat{j}) \\cdot (4\\hat{i} - 3\\hat{j}) = 12 - 12 = 0$ ✓.",
      "trap": "Whenever a vector like $(4\\hat{i}-3\\hat{j})$ or $(\\hat{i}+\\hat{j})$ multiplies a scalar, ALWAYS compute its norm before finding $E_0$ or $B_0$!",
      "id": "phy-24-015"
    },
    {
      "type": "concept",
      "subtopic": "EM.2",
      "q": "What is the **source** of electromagnetic waves, and what does an oscillating charge of frequency $\\nu$ emit?",
      "a": "- **Source:** **Accelerated charges** (e.g., oscillating electric dipoles, electrons decelerating in X-ray tubes, charges in circular orbits).\n- A stationary charge produces only $\\vec{E}$; a charge moving with **constant velocity** produces steady $\\vec{E}$ and $\\vec{B}$ but **NO EM wave**.\n- A charge oscillating with frequency $\\nu$ radiates an EM wave of the **exact same frequency $\\nu$**.",
      "trap": "Uniformly moving charges do NOT radiate EM waves — acceleration is strictly required!",
      "id": "phy-24-016"
    },
    {
      "type": "diagram",
      "subtopic": "EM.2",
      "q": "Visualise a **plane transverse EM wave** propagating along $+x$ with $\\vec{E}$ along $y$ and $\\vec{B}$ along $z$.",
      "a": "- $\\vec{E} = E_0\\sin(kx - \\omega t)\\hat{j}$ and $\\vec{B} = B_0\\sin(kx - \\omega t)\\hat{k}$.\n- Cyclic check: $\\hat{j} \\times \\hat{k} = +\\hat{i}$ (propagation along $+x$).\n- Both fields vanish and peak at the exact same $(x, t)$ (zero phase difference).",
      "diagramSvg": "<svg viewBox=\"0 0 420 165\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:8px auto;\"><rect x=\"4\" y=\"4\" width=\"412\" height=\"157\" rx=\"10\" fill=\"rgba(59,130,246,0.08)\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><text x=\"210\" y=\"23\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#60a5fa\">Transverse Plane EM Wave: E ⊥ B ⊥ k̂  (E × B = k̂)</text><line x1=\"48\" y1=\"95\" x2=\"390\" y2=\"95\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"0.7\"/><line x1=\"48\" y1=\"35\" x2=\"48\" y2=\"145\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><line x1=\"48\" y1=\"95\" x2=\"18\" y2=\"128\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"396\" y=\"99\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">+x (k̂)</text><text x=\"54\" y=\"42\" font-size=\"11\" font-weight=\"700\" fill=\"#3b82f6\">+y (E⃗)</text><text x=\"12\" y=\"140\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">+z (B⃗)</text><path d=\"M48,95 Q90,32 132,95 T216,95 T300,95 T384,95\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2.4\"/><path d=\"M48,95 Q90,122 132,95 T216,95 T300,95 T384,95\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><text x=\"210\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" fill=\"#60a5fa\">E and B oscillate IN PHASE (same zeros &amp; peaks), with E₀ / B₀ = c</text></svg>",
      "trap": "Students often wrongly think $\\vec{E}$ and $\\vec{B}$ have a $90^\\circ$ phase difference — they are **$90^\\circ$ apart in SPACE**, NOT in phase!",
      "id": "phy-24-017"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2024 (29 Jan S2)",
      "q": "**JEE Main 2024 (29 Jan S2):** A plane EM wave of frequency $35\\text{ MHz}$ travels in free space along $+x$. At a point, $\\vec{E} = 9.6\\hat{j}\\text{ V/m}$. Find **$\\vec{B}$** at that point.",
      "a": "**Answer: $3.2 \\times 10^{-8}\\hat{k}\\text{ T}$**\n- Magnitude: $B = \\frac{E}{c} = \\frac{9.6}{3 \\times 10^8} = 3.2 \\times 10^{-8}\\text{ T}$.\n- Direction: $\\hat{k} \\times \\hat{E} = \\hat{i} \\times \\hat{j} = +\\hat{k}$.",
      "trap": "The frequency $35\\text{ MHz}$ is a distractor — $E/B = c$ holds for all frequencies in vacuum.",
      "id": "phy-24-018"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2024 (30 Jan S1)",
      "q": "**JEE Main 2024 (30 Jan S1):** If $\\vec{E} = E_0 \\cos(\\omega t - kz)\\hat{i}$ in free space, write the corresponding magnetic induction vector **$\\vec{B}$**.",
      "a": "**Answer: $\\vec{B} = \\dfrac{E_0}{c} \\cos(\\omega t - kz)\\hat{j}$**\n- Wave travels along $+\\hat{k}$ (since $\\omega t - kz$); $\\vec{E}$ is along $\\hat{i}$.\n- Direction: $\\hat{k} \\times \\hat{i} = +\\hat{j}$; amplitude $B_0 = E_0/c$; identical phase $(\\omega t - kz)$.",
      "trap": "Eliminate any option multiplying by $c$ or flipping $(\\omega t - kz)$ to $(\\omega t + kz)$ on sight!",
      "id": "phy-24-019"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2024 (4 Apr S1)",
      "q": "**JEE Main 2024 (4 Apr S1):** If $\\vec{E} = 40\\cos\\left[\\omega\\left(t - \\frac{z}{c}\\right)\\right]\\hat{i}\\text{ N C}^{-1}$, find the corresponding **$\\vec{B}$** in SI units.",
      "a": "**Answer: $\\vec{B} = \\dfrac{40}{c}\\cos\\left[\\omega\\left(t - \\frac{z}{c}\\right)\\right]\\hat{j}\\text{ T}$**\n- Propagation along $+\\hat{k}$, $\\vec{E}$ along $\\hat{i} \\implies \\vec{B}$ along $\\hat{k} \\times \\hat{i} = \\hat{j}$ with amplitude $40/c$.",
      "trap": "Option trap: watch out for the distractor $\\hat{j}\\,40\\cos\\omega(t - z/c)$ missing the $1/c$ factor!",
      "id": "phy-24-020"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2024 (9 Apr S1)",
      "q": "**JEE Main 2024 (9 Apr S1):** A plane EM wave of wavelength $4\\text{ mm}$ propagates along $+x$ with $\\vec{E}$ along $+y$ and $E_0 = 60\\text{ V m}^{-1}$. Write the equation for **$\\vec{B}$**.",
      "a": "**Answer: $\\vec{B} = 2 \\times 10^{-7}\\sin\\left[\\frac{\\pi}{2}\\times 10^3(x - 3\\times 10^8 t)\\right]\\hat{k}\\text{ T}$**\n- $B_0 = \\frac{60}{3\\times 10^8} = 2 \\times 10^{-7}\\text{ T}$.\n- $k = \\frac{2\\pi}{4\\times 10^{-3}} = 500\\pi = \\frac{\\pi}{2} \\times 10^3\\text{ m}^{-1}$, $\\omega = ck = k(3\\times 10^8)$.\n- Direction: $\\hat{i} \\times \\hat{j} = +\\hat{k}$.",
      "trap": "Convert $\\lambda = 4\\text{ mm} = 4\\times 10^{-3}\\text{ m}$! Forgetting $10^{-3}$ gives $\\frac{\\pi}{2}$ instead of $\\frac{\\pi}{2}\\times 10^3$.",
      "id": "phy-24-021"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2025 (23 Jan S1)",
      "q": "**JEE Main 2025 (23 Jan S1):** If $\\vec{E} = 57\\cos\\big[7.5\\times 10^6 t - 5\\times 10^{-3}(3x + 4y)\\big](4\\hat{i} - 3\\hat{j})\\text{ N/C}$ in free space, find the associated **$\\vec{B}$** in Tesla.",
      "a": "**Answer: $\\vec{B} = -\\dfrac{57}{3\\times 10^8}\\cos\\big[7.5\\times 10^6 t - 5\\times 10^{-3}(3x + 4y)\\big](5\\hat{k})\\text{ T}$**\n- Propagation unit vector: $\\hat{n} = \\frac{3\\hat{i} + 4\\hat{j}}{5}$.\n- Compute $\\vec{B} = \\frac{\\hat{n} \\times \\vec{E}}{c}$: $\\frac{3\\hat{i} + 4\\hat{j}}{5} \\times (4\\hat{i} - 3\\hat{j}) = \\frac{-9 - 16}{5}\\hat{k} = -5\\hat{k}$.\n- Plugging in gives the $-5\\hat{k}$ factor directly!",
      "trap": "Don't drop the factor of $5$ — $(4\\hat{i} - 3\\hat{j})$ has norm $5$, so $B_0 = \\frac{57 \\times 5}{3\\times 10^8}$!",
      "id": "phy-24-022"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2025 (23 Jan S2)",
      "q": "**JEE Main 2025 (23 Jan S2):** A $20\\text{ MHz}$ plane EM wave travels along $+x$ in free space. At a point, $E_y = 9.3\\text{ V m}^{-1}$. Find **$B_z$**.",
      "a": "**Answer: $B_z = 3.1 \\times 10^{-8}\\text{ T}$**\n- $B_z = \\frac{E_y}{c} = \\frac{9.3}{3 \\times 10^8} = 3.1 \\times 10^{-8}\\text{ T}$ (since $\\hat{i} \\times \\hat{j} = +\\hat{k}$).",
      "trap": "Notice this is the exact same template as 29 Jan 2024 S2 ($9.6 \\to 9.3$)!",
      "id": "phy-24-023"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2025 (28 Jan S2)",
      "q": "**JEE Main 2025 (28 Jan S2):** If $\\vec{B} = \\left(\\frac{\\sqrt{3}}{2}\\hat{i} + \\frac{1}{2}\\hat{j}\\right) 30\\sin\\left[\\omega\\left(t - \\frac{z}{c}\\right)\\right]$ (SI units), find the corresponding **$\\vec{E}$**.",
      "a": "**Answer: $\\vec{E} = \\left(\\frac{1}{2}\\hat{i} - \\frac{\\sqrt{3}}{2}\\hat{j}\\right) 30c\\sin\\left[\\omega\\left(t - \\frac{z}{c}\\right)\\right]$**\n- Propagation is along $+\\hat{k}$, so $\\vec{E} = -c(\\hat{k} \\times \\vec{B})$.\n- $-\\hat{k} \\times \\left(\\frac{\\sqrt{3}}{2}\\hat{i} + \\frac{1}{2}\\hat{j}\\right) = -\\frac{\\sqrt{3}}{2}\\hat{j} + \\frac{1}{2}\\hat{i}$.\n- Quick check: $\\hat{E}\\cdot\\hat{B} = 0$ and $\\hat{E} \\times \\hat{B} = \\left(\\frac{1}{4} + \\frac{3}{4}\\right)\\hat{k} = +\\hat{k}$ ✓.",
      "trap": "Always verify $\\hat{E}\\cdot\\hat{B} = 0$ first — it eliminates wrong options in 3 seconds!",
      "id": "phy-24-024"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2026 (21 Jan S1)",
      "q": "**JEE Main 2026 (21 Jan S1):** If $E_y = 69\\sin(0.6\\times 10^3 x - 1.8\\times 10^{11} t)\\text{ V/m}$, find the associated magnetic field **$\\vec{B}$**.",
      "a": "**Answer: $B_z = 2.3 \\times 10^{-7}\\sin(0.6\\times 10^3 x - 1.8\\times 10^{11} t)\\text{ T}$**\n- $B_0 = \\frac{69}{3\\times 10^8} = 2.3 \\times 10^{-7}\\text{ T}$.\n- Opposite signs on $x$ and $t \\implies$ propagation along $+x$; $\\vec{E}$ along $+y \\implies \\vec{B}$ along $+z$ with identical phase.",
      "trap": "Verify $v = \\omega/k = 1.8\\times 10^{11}/0.6\\times 10^3 = 3\\times 10^8\\text{ m/s}$ (confirms vacuum!).",
      "id": "phy-24-025"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2026 (2 Apr S2)",
      "q": "**JEE Main 2026 (2 Apr S2):** An EM wave travels in free space along $+x$. At an instant, $\\vec{B} = 2\\times 10^{-7}\\hat{j}\\text{ T}$. Find **$\\vec{E}$** (in $\\text{V/m}$).",
      "a": "**Answer: $-60\\hat{k}\\text{ V/m}$**\n- $\\vec{E} = -c(\\hat{i} \\times \\vec{B}) = -3\\times 10^8 (2\\times 10^{-7})(\\hat{i} \\times \\hat{j}) = -60\\hat{k}\\text{ V/m}$.\n- Check: $\\hat{E} \\times \\hat{B} = (-\\hat{k}) \\times \\hat{j} = +\\hat{i}$ ✓.",
      "trap": "Sign trap! $+60\\hat{k}$ gives $\\hat{k}\\times\\hat{j} = -\\hat{i}$ (wrong direction!).",
      "id": "phy-24-026"
    },
    {
      "type": "pyq",
      "subtopic": "EM.2",
      "year": "2026 (6 Apr S2)",
      "q": "**JEE Main 2026 (6 Apr S2):** For an EM wave in vacuum with propagation vector $\\vec{k}$, electric field $\\vec{E}$, and angular frequency $\\omega$, express **$\\vec{B}$** in terms of $\\vec{k}, \\vec{E}, \\omega$.",
      "a": "**Answer: $\\vec{B} = \\dfrac{\\vec{k} \\times \\vec{E}}{\\omega}$**\n- Since $\\vec{B} = \\frac{\\hat{k} \\times \\vec{E}}{c}$ and $|\\vec{k}| = \\frac{\\omega}{c} \\implies \\frac{\\hat{k}}{c} = \\frac{\\vec{k}}{\\omega}$, we get $\\vec{B} = \\frac{\\vec{k} \\times \\vec{E}}{\\omega}$.",
      "trap": "Remember $\\vec{k}$ comes **FIRST** in $\\vec{k} \\times \\vec{E}$ (reversing to $\\vec{E} \\times \\vec{k}$ flips the sign!).",
      "id": "phy-24-027"
    },
    {
      "type": "formula",
      "subtopic": "EM.3",
      "q": "State the formulas for **EM wave speed** in vacuum ($c$) and in a medium ($v$), **refractive index ($n$)**, and **wavelength change** on entering a medium.",
      "a": "$$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8\\text{ m s}^{-1}, \\qquad v = \\frac{1}{\\sqrt{\\mu \\varepsilon}} = \\frac{c}{\\sqrt{\\mu_r \\varepsilon_r}} = \\frac{\\omega}{k}$$\n$$n = \\frac{c}{v} = \\sqrt{\\mu_r \\varepsilon_r}, \\qquad \\lambda_{\\text{med}} = \\frac{\\lambda_{\\text{vac}}}{n}, \\qquad f_{\\text{med}} = f_{\\text{vac}}$$\n- For a **non-magnetic** medium ($\\mu_r = 1$): $n = \\sqrt{\\varepsilon_r} = \\sqrt{K}$.",
      "trap": "When an EM wave enters a medium, **frequency $f$ NEVER changes**; speed $v$, wavelength $\\lambda$, and wave number $k = 2\\pi/\\lambda$ change ($k_{\\text{med}} = n k_{\\text{vac}}$).",
      "id": "phy-24-028"
    },
    {
      "type": "concept",
      "subtopic": "EM.3",
      "q": "Inside a dielectric medium of refractive index $n = \\sqrt{\\mu_r\\varepsilon_r}$, what is the ratio **$E_0 / B_0$** and the **wave impedance $Z$**?",
      "a": "- **Field ratio:** $\\dfrac{E_0}{B_0} = v = \\dfrac{c}{n}$ (NOT $c$!).\n- **Wave impedance:** $Z = \\sqrt{\\dfrac{\\mu}{\\varepsilon}} = Z_0 \\sqrt{\\dfrac{\\mu_r}{\\varepsilon_r}}$, where vacuum impedance $Z_0 = \\sqrt{\\dfrac{\\mu_0}{\\varepsilon_0}} \\approx 377\\,\\Omega$ ($120\\pi\\,\\Omega$).",
      "trap": "Using $E_0/B_0 = c$ inside a medium is a classic trap — always check whether $v = \\omega/k$ equals $3\\times 10^8\\text{ m/s}$ first!",
      "id": "phy-24-029"
    },
    {
      "type": "pyq",
      "subtopic": "EM.3",
      "year": "2024 (1 Feb S2)",
      "q": "**JEE Main 2024 (1 Feb S2):** If an EM wave of frequency $60\\text{ MHz}$ travels in air along the $z$-direction, find its **wavelength** (in $\\text{m}$).",
      "a": "**Answer: $5\\text{ m}$**\n- $\\lambda = \\dfrac{c}{f} = \\dfrac{3 \\times 10^8}{60 \\times 10^6} = 5\\text{ m}$.",
      "trap": "Keep $c = f\\lambda$ powers of 10 clean: $1\\text{ MHz} = 10^6\\text{ Hz}$, $1\\text{ GHz} = 10^9\\text{ Hz}$.",
      "id": "phy-24-030"
    },
    {
      "type": "pyq",
      "subtopic": "EM.3",
      "year": "2024 (6 Apr S1)",
      "q": "**JEE Main 2024 (6 Apr S1):** EM waves travel in a medium at $1.5 \\times 10^8\\text{ m s}^{-1}$. If the relative permeability is $\\mu_r = 2.0$, find the **relative permittivity $\\varepsilon_r$**.",
      "a": "**Answer: $2$**\n- $n = \\frac{c}{v} = \\frac{3\\times 10^8}{1.5\\times 10^8} = 2$.\n- Since $n = \\sqrt{\\mu_r \\varepsilon_r} \\implies \\mu_r \\varepsilon_r = 4 \\implies \\varepsilon_r = \\frac{4}{2} = 2$.",
      "trap": "Don't forget to **square** $n = c/v$ before dividing by $\\mu_r$!",
      "id": "phy-24-031"
    },
    {
      "type": "pyq",
      "subtopic": "EM.3",
      "year": "2025 (3 Apr S2)",
      "q": "**JEE Main 2025 (3 Apr S2):** Monochromatic light of frequency $5 \\times 10^{14}\\text{ Hz}$ travels from air into a medium of refractive index $2$. Find the **wavelength of the refracted light**.",
      "a": "**Answer: $300\\text{ nm}$**\n- In air: $\\lambda_{\\text{air}} = \\frac{3\\times 10^8}{5\\times 10^{14}} = 600\\text{ nm}$.\n- In the medium: $\\lambda_{\\text{med}} = \\frac{\\lambda_{\\text{air}}}{n} = \\frac{600}{2} = 300\\text{ nm}$.",
      "trap": "Frequency stays $5\\times 10^{14}\\text{ Hz}$; wavelength shrinks by factor $n$.",
      "id": "phy-24-032"
    },
    {
      "type": "pyq",
      "subtopic": "EM.3",
      "year": "2026 (22 Jan S1)",
      "q": "**JEE Main 2026 (22 Jan S1):** In an unknown non-magnetic medium, $E_y = 20\\sin(3\\times 10^6 x - 4.5\\times 10^{14} t)\\text{ V/m}$ (SI units). Find the **dielectric constant** $\\varepsilon_r$ of the medium.",
      "a": "**Answer: $4$**\n- $v = \\frac{\\omega}{k} = \\frac{4.5\\times 10^{14}}{3\\times 10^6} = 1.5\\times 10^8\\text{ m/s}$.\n- For a non-magnetic medium ($\\mu_r = 1$): $\\varepsilon_r = \\left(\\frac{c}{v}\\right)^2 = \\left(\\frac{3\\times 10^8}{1.5\\times 10^8}\\right)^2 = 4$.",
      "trap": "Read carefully: $\\varepsilon_r = n^2 = 4$, whereas refractive index is $n = 2$ — don't stop at $2$!",
      "id": "phy-24-033"
    },
    {
      "type": "pyq",
      "subtopic": "EM.3",
      "year": "2026 (23 Jan S2)",
      "q": "**JEE Main 2026 (23 Jan S2):** Find the ratio of EM wave speed in **vacuum to a medium** with dielectric constant $K = 3$ and permeability $\\mu = 2\\mu_0$.",
      "a": "**Answer: $\\sqrt{6} : 1$**\n- $\\frac{c}{v} = \\sqrt{\\mu_r \\varepsilon_r} = \\sqrt{2 \\times 3} = \\sqrt{6} \\implies c : v = \\sqrt{6} : 1$.",
      "trap": "Check the direction of the ratio requested: **vacuum : medium** ($\\sqrt{6}:1$), not medium : vacuum ($1:\\sqrt{6}$).",
      "id": "phy-24-034"
    },
    {
      "type": "pyq",
      "subtopic": "EM.3",
      "year": "2026 (28 Jan S1)",
      "q": "**JEE Main 2026 (28 Jan S1):** In a medium, $\\vec{E}(x, t) = 25\\sin(2.0\\times 10^{15} t - 10^7 x)\\hat{n}$ (SI units). Find the **refractive index** of the medium.",
      "a": "**Answer: $1.5$**\n- $v = \\frac{\\omega}{k} = \\frac{2.0\\times 10^{15}}{10^7} = 2.0\\times 10^8\\text{ m/s}$.\n- $n = \\frac{c}{v} = \\frac{3\\times 10^8}{2\\times 10^8} = 1.5$.",
      "trap": "Always identify $\\omega$ as the coefficient of $t$ and $k$ as the coefficient of $x$ — regardless of which term is written first!",
      "id": "phy-24-035"
    },
    {
      "type": "pyq",
      "subtopic": "EM.3",
      "year": "2026 (4 Apr S2)",
      "q": "**JEE Main 2026 (4 Apr S2):** If $\\vec{B} = B_0 \\sin\\left(2\\pi\\nu t - \\frac{2\\pi x}{\\lambda}\\right)\\hat{j}$, express the associated electric field **$\\vec{E}$** in terms of $\\nu, \\lambda, B_0$.",
      "a": "**Answer: $\\vec{E} = -\\nu\\lambda B_0 \\sin\\left(2\\pi\\nu t - \\frac{2\\pi x}{\\lambda}\\right)\\hat{k}$**\n- Wave travels along $+\\hat{i}$, $\\vec{B}$ along $+\\hat{j}$, so $\\vec{E} = -c(\\hat{i} \\times \\vec{B}) = -c B_0 \\sin(\\dots)\\hat{k}$.\n- Substitute $c = \\nu\\lambda$ to get $-\\nu\\lambda B_0 \\sin\\left(2\\pi\\nu t - \\frac{2\\pi x}{\\lambda}\\right)\\hat{k}$.",
      "trap": "Same sign trap as 2 Apr 2026 S2 — $\\vec{E}$ points along **$-\\hat{k}$**, not $+\\hat{k}$!",
      "id": "phy-24-036"
    },
    {
      "type": "problem",
      "subtopic": "EM.3",
      "q": "What are the **dimensions** of $\\dfrac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$, $\\sqrt{\\dfrac{\\mu_0}{\\varepsilon_0}}$, and $\\dfrac{E}{B}$?",
      "a": "- $\\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = c \\implies [L T^{-1}]$ (speed).\n- $\\dfrac{E}{B} = c \\implies [L T^{-1}]$ (speed).\n- $\\sqrt{\\dfrac{\\mu_0}{\\varepsilon_0}} = Z_0 \\approx 377\\,\\Omega \\implies [M L^2 T^{-3} A^{-2}]$ (electrical resistance / impedance).",
      "trap": "Remembering $Z_0 = \\sqrt{\\mu_0/\\varepsilon_0}$ has dimensions of **resistance ($\\Omega$)** solves Units & Dimensions + EM Waves cross-questions in 5 seconds!",
      "id": "phy-24-037"
    },
    {
      "type": "formula",
      "subtopic": "EM.4",
      "q": "State the **average electric, magnetic, and total energy densities** ($u_E, u_B, u_{\\text{avg}}$) of a plane EM wave in vacuum.",
      "a": "$$u_E = \\frac{1}{4}\\varepsilon_0 E_0^2 = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2, \\qquad u_B = \\frac{B_0^2}{4\\mu_0} = \\frac{B_{\\text{rms}}^2}{2\\mu_0}$$\n$$u_E = u_B \\quad \\text{(equally shared!)}$$\n$$u_{\\text{avg}} = u_E + u_B = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0} = \\varepsilon_0 E_{\\text{rms}}^2 = \\frac{B_{\\text{rms}}^2}{\\mu_0}$$",
      "trap": "Check whether the question gives **$E_0$ (peak/amplitude)** or **$E_{\\text{rms}}$**! With $E_0$, there is a $\\frac{1}{2}$; with $E_{\\text{rms}}$, there is NO $\\frac{1}{2}$.",
      "id": "phy-24-038"
    },
    {
      "type": "formula",
      "subtopic": "EM.4",
      "q": "State the **Poynting vector ($\\vec{S}$)** and all equivalent formulas for **average intensity ($I$)** of a plane EM wave.",
      "a": "- **Instantaneous Poynting vector:** $\\vec{S} = \\dfrac{1}{\\mu_0}(\\vec{E} \\times \\vec{B})$ (units: $\\text{W m}^{-2}$, points along propagation direction $\\hat{k}$).\n- **Average Intensity $I = |\\langle\\vec{S}\\rangle|$:**\n  $$I = u_{\\text{avg}} c = \\frac{1}{2}\\varepsilon_0 c E_0^2 = \\frac{c B_0^2}{2\\mu_0} = \\frac{E_0 B_0}{2\\mu_0} = \\frac{E_0^2}{2Z_0} = \\frac{E_{\\text{rms}}^2}{Z_0}$$\n- For an isotropic point source of power $P$ at distance $r$: $I = \\dfrac{P}{4\\pi r^2}$.",
      "trap": "Memorize $I = \\frac{E_0^2}{2Z_0}$ with $Z_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 377\\,\\Omega$ — solves 23 Jan 2026 S1 in ONE line!",
      "id": "phy-24-039"
    },
    {
      "type": "exception",
      "subtopic": "EM.4",
      "q": "**Classic Factor-of-2 Trap:** Why do wrong options in EM intensity numericals (like $53.1$ vs $106.2\\text{ W m}^{-2}$ in 27 Jan 2024 S1) almost always differ by a factor of **$2$**?",
      "a": "Because students forget the time-average $\\langle\\sin^2(\\omega t - kx)\\rangle = \\frac{1}{2}$:\n- Peak energy density $= \\varepsilon_0 E_0^2$, peak Poynting flux $= \\varepsilon_0 c E_0^2$.\n- **Average** energy density $= \\frac{1}{2}\\varepsilon_0 E_0^2$, **average** intensity $= \\frac{1}{2}\\varepsilon_0 c E_0^2$.",
      "trap": "Whenever two options differ by exactly $2\\times$, re-check whether you have $E_0$ (needs $\\frac{1}{2}$) or $E_{\\text{rms}}$ (no $\\frac{1}{2}$)!",
      "id": "phy-24-040"
    },
    {
      "type": "pyq",
      "subtopic": "EM.4",
      "year": "2024 (27 Jan S1)",
      "q": "**JEE Main 2024 (27 Jan S1):** A plane EM wave is described by $E_y = (200\\text{ V m}^{-1})\\sin[1.5\\times 10^7 t - 0.05x]$. Find its **intensity** ($\\varepsilon_0 = 8.85\\times 10^{-12}$ SI).",
      "a": "**Answer: $53.1\\text{ W m}^{-2}$**\n- Read $E_0 = 200\\text{ V m}^{-1}$.\n- $I = \\frac{1}{2}\\varepsilon_0 c E_0^2 = \\frac{1}{2}(8.85\\times 10^{-12})(3\\times 10^8)(4\\times 10^4) = 53.1\\text{ W m}^{-2}$.",
      "trap": "$\\omega = 1.5\\times 10^7$ and $k = 0.05$ are pure distractors — don't waste time finding $f$ or $\\lambda$!",
      "id": "phy-24-041"
    },
    {
      "type": "pyq",
      "subtopic": "EM.4",
      "year": "2024 (31 Jan S1)",
      "q": "**JEE Main 2024 (31 Jan S1):** In a plane EM wave, the electric field oscillates at $5\\times 10^{10}\\text{ Hz}$ with amplitude $50\\text{ V m}^{-1}$. Find the **total average energy density** ($\\varepsilon_0 = 8.85\\times 10^{-12}$ SI).",
      "a": "**Answer: $1.106 \\times 10^{-8}\\text{ J m}^{-3}$**\n- $u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{1}{2}(8.85\\times 10^{-12})(50)^2 = 1.10625 \\times 10^{-8}\\text{ J m}^{-3}$.",
      "trap": "Don't multiply by $2$ thinking you must add $u_B$ on top of $\\frac{1}{2}\\varepsilon_0 E_0^2$ — $\\frac{1}{2}\\varepsilon_0 E_0^2$ is ALREADY $u_E + u_B$ ($\\frac{1}{4} + \\frac{1}{4}$)!",
      "id": "phy-24-042"
    },
    {
      "type": "pyq",
      "subtopic": "EM.4",
      "year": "2024 (31 Jan S2)",
      "q": "**JEE Main 2024 (31 Jan S2):** Evaluate both statements:\n- **Statement I:** EM waves carry energy equally shared by electric and magnetic fields.\n- **Statement II:** EM waves exert pressure on a surface they strike.",
      "a": "**Answer: Both Statement I and Statement II are TRUE**\n- $u_E = u_B = \\frac{1}{4}\\varepsilon_0 E_0^2$ (50%–50% energy split).\n- EM waves carry linear momentum $p = U/c$, so they exert radiation pressure $P = I/c$ (absorption) to $2I/c$ (reflection).",
      "trap": "Even though $E_0 = c B_0$ makes $E_0$ numerically $3\\times 10^8$ times larger than $B_0$, their **energy densities are strictly equal**!",
      "id": "phy-24-043"
    },
    {
      "type": "pyq",
      "subtopic": "EM.4",
      "year": "2025 (28 Jan S1)",
      "q": "**JEE Main 2025 (28 Jan S1):** An EM wave $E = 100\\sin(\\omega t - kx)\\text{ N C}^{-1}$ fills a cylinder of length $200\\text{ cm}$ with energy $U$. If another cylinder of the **same length** but **half the diameter** holds the **same energy $U$**, what must $E$ be?",
      "a": "**Answer: $200\\sin(\\omega t - kx)\\text{ N C}^{-1}$**\n- Total energy $U = u_{\\text{avg}} V \\propto E_0^2 \\cdot d^2 L$.\n- Halving diameter $d \\to d/2$ reduces volume $V$ to $V/4$.\n- To keep $U$ constant, $E_0^2$ must become $4\\times \\implies E_0$ doubles: $2 \\times 100 = 200\\text{ N C}^{-1}$.",
      "trap": "Volume scales as $d^2$, NOT $d$! Halving $d$ quarters the volume.",
      "id": "phy-24-044"
    },
    {
      "type": "pyq",
      "subtopic": "EM.4",
      "year": "2026 (22 Jan S2)",
      "q": "**JEE Main 2026 (22 Jan S2):** A laser beam has intensity $4.0 \\times 10^{14}\\text{ W m}^{-2}$. Find the **magnetic field amplitude $B_0$** (in $\\text{T}$). *($\\varepsilon_0 = 8.85\\times 10^{-12}$, $c = 3\\times 10^8$)*",
      "a": "**Answer: $1.83\\text{ T}$**\n- $E_0 = \\sqrt{\\frac{2I}{\\varepsilon_0 c}} = \\sqrt{\\frac{8\\times 10^{14}}{8.85\\times 10^{-12} \\times 3\\times 10^8}} \\approx 5.49 \\times 10^8\\text{ V/m}$.\n- $B_0 = \\frac{E_0}{c} = \\frac{5.49\\times 10^8}{3\\times 10^8} \\approx 1.83\\text{ T}$.",
      "trap": "You can also use $B_0 = \\sqrt{\\frac{2\\mu_0 I}{c}} = \\sqrt{\\frac{2(4\\pi\\times 10^{-7})(4\\times 10^{14})}{3\\times 10^8}} \\approx \\sqrt{3.351} \\approx 1.83\\text{ T}$ directly!",
      "id": "phy-24-045"
    },
    {
      "type": "pyq",
      "subtopic": "EM.4",
      "year": "2026 (23 Jan S1)",
      "q": "**JEE Main 2026 (23 Jan S1):** For $E = \\sqrt{377}\\sin(6.27\\times 10^3 t - 2.09\\times 10^{-5} x)\\text{ N/C}$ in free space, the average power per unit area is $\\frac{1}{\\alpha}\\text{ W/m}^2$. Find **$\\alpha$** *(given $\\sqrt{\\mu_0/\\varepsilon_0} = 377\\,\\Omega$)*. ",
      "a": "**Answer: $\\alpha = 2$**\n- $I = \\dfrac{E_0^2}{2\\sqrt{\\mu_0/\\varepsilon_0}} = \\dfrac{377}{2 \\times 377} = \\dfrac{1}{2}\\text{ W m}^{-2} \\implies \\alpha = 2$.",
      "trap": "Seeing $\\sqrt{377}$ in $E_0$ is your instant cue to use $I = \\frac{E_0^2}{2Z_0}$!",
      "id": "phy-24-046"
    },
    {
      "type": "pyq",
      "subtopic": "EM.4",
      "year": "2026 (6 Apr S1)",
      "q": "**JEE Main 2026 (6 Apr S1):** An isotropic point light source produces intensity $I_0$ at a detector at distance $L$. The detector is moved to another point on the **same spherical surface** at an angular separation of $45^\\circ$. Find the new intensity.",
      "a": "**Answer: $I_0$**\n- For an isotropic point source, $I = \\frac{P}{4\\pi r^2}$ depends **only** on radial distance $r$.\n- Both points lie on the same sphere of radius $L$, so intensity remains **$I_0$**!",
      "trap": "Don't multiply by $\\cos 45^\\circ$ or $\\cos^2 45^\\circ$ — the $45^\\circ$ angle is a distractor for a point source!",
      "id": "phy-24-047"
    },
    {
      "type": "problem",
      "subtopic": "EM.4",
      "q": "A $100\\text{ W}$ isotropic point bulb radiates EM energy uniformly. Find the **intensity** and **$E_{\\text{rms}}$** at a distance of **$2\\text{ m}$**.",
      "a": "**Answer: $I \\approx 1.99\\text{ W m}^{-2}$, $E_{\\text{rms}} \\approx 27.4\\text{ V m}^{-1}$**\n- $I = \\frac{P}{4\\pi r^2} = \\frac{100}{4\\pi(2)^2} = \\frac{25}{4\\pi} \\approx 1.99\\text{ W m}^{-2}$.\n- $E_{\\text{rms}} = \\sqrt{I Z_0} = \\sqrt{1.99 \\times 377} \\approx 27.4\\text{ V m}^{-1}$.",
      "trap": "Note the question asks for $E_{\\text{rms}}$ (not $E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 38.7\\text{ V m}^{-1}$).",
      "id": "phy-24-048"
    },
    {
      "type": "concept",
      "subtopic": "EM.4",
      "q": "If a $100\\text{ W}$ bulb has **5% efficiency** in converting electrical power to visible light, what power $P$ do you use in $I = \\frac{P}{4\\pi r^2}$?",
      "a": "Use ONLY the **radiated EM power** $P_{\\text{rad}} = 0.05 \\times 100 = 5\\text{ W}$ (NOT $100\\text{ W}$)!\n- This is an explicit NCERT Class 12 Ch. 8 back-exercise trap.",
      "trap": "Always scan the problem statement for efficiency % before plugging power into $I = P/(4\\pi r^2)$.",
      "id": "phy-24-049"
    },
    {
      "type": "formula",
      "subtopic": "EM.5",
      "q": "State the **momentum delivered ($\\Delta p$)**, **radiation pressure ($P_{\\text{rad}}$)**, and **force ($F$)** for normal incidence on a surface with reflectivity $R$ ($0 \\le R \\le 1$) in a medium of speed $v = c/n$.",
      "a": "- **Complete Absorption ($R = 0$):** $\\Delta p = \\dfrac{U}{v}$, $P_{\\text{rad}} = \\dfrac{I}{v}$, $F = \\dfrac{IA}{v} = \\dfrac{P_{\\text{power}}}{v}$.\n- **Complete Reflection ($R = 1$):** $\\Delta p = \\dfrac{2U}{v}$, $P_{\\text{rad}} = \\dfrac{2I}{v}$, $F = \\dfrac{2IA}{v}$.\n- **Partial Reflection ($R$):**\n  $$P_{\\text{rad}} = (1 + R)\\frac{I}{v}, \\qquad F = (1 + R)\\frac{IA}{v}$$\n- **Oblique incidence at angle $\\theta$ to normal:** multiply $P_{\\text{rad}}$ by $\\cos^2\\theta$ (reflection) or $\\cos\\theta$ (absorption normal component $= \\frac{I}{v}\\cos^2\\theta$).",
      "trap": "Inside a medium of refractive index $n$, ALWAYS use $v = c/n$ (so $P_{\\text{rad}} = nI/c$ for absorption)!",
      "id": "phy-24-050"
    },
    {
      "type": "formula",
      "subtopic": "EM.5",
      "q": "Compare the **maximum electric force ($F_E$)** and **maximum magnetic force ($F_B$)** exerted by a plane EM wave on a charge $q$ moving at speed $v$.",
      "a": "$$F_{E,\\max} = q E_0, \\qquad F_{B,\\max} = q v B_0 = q v \\frac{E_0}{c}$$\n$$\\frac{F_{E,\\max}}{F_{B,\\max}} = \\frac{c}{v}$$\n- Because $v \\ll c$ for non-relativistic charges, the **electric field dominates** the force on charges (which is why $\\vec{E}$ is called the *light vector* in optics!).",
      "trap": "The ratio $c/v$ is completely independent of $q$, $E_0$, and frequency — tested directly in **2 Apr 2026 S1**!",
      "id": "phy-24-051"
    },
    {
      "type": "exception",
      "subtopic": "EM.5",
      "q": "**Radiation Pressure Force on a Sphere/Disc:** If a parallel beam of intensity $I$ falls on a perfectly **absorbing** sphere vs. a perfectly **reflecting** sphere of radius $R$, what is the force?",
      "a": "- **Both absorbing AND perfectly reflecting spheres** experience the **EXACT SAME force**:\n  $$F = \\frac{I \\cdot \\pi R^2}{c}$$\n- **Why?** For a perfectly reflecting sphere, the extra normal momentum kick $(+2\\cos^2\\theta)$ integrates over the hemisphere to cancel out against the tangential tilt, yielding $F = I(\\pi R^2)/c$ — unlike a flat mirror ($2I A/c$)!",
      "trap": "Flat mirror: $2IA/c$. Absorbing disc or sphere: $I(\\pi R^2)/c$. Reflecting **sphere**: ALSO $I(\\pi R^2)/c$!",
      "id": "phy-24-052"
    },
    {
      "type": "pyq",
      "subtopic": "EM.5",
      "year": "2024 (30 Jan S2)",
      "q": "**JEE Main 2024 (30 Jan S2):** Total EM energy $6.48 \\times 10^5\\text{ J}$ is transferred to a completely absorbing surface. Find the **total momentum delivered**.",
      "a": "**Answer: $2.16 \\times 10^{-3}\\text{ kg m s}^{-1}$**\n- For complete absorption: $p = \\dfrac{U}{c} = \\dfrac{6.48 \\times 10^5}{3 \\times 10^8} = 2.16 \\times 10^{-3}\\text{ kg m s}^{-1}$.",
      "trap": "Read carefully: **absorption** ($U/c = 2.16\\times 10^{-3}$) vs **reflection** ($2U/c = 4.32\\times 10^{-3}$, which is Option D!).",
      "id": "phy-24-053"
    },
    {
      "type": "pyq",
      "subtopic": "EM.5",
      "year": "2026 (2 Apr S1)",
      "q": "**JEE Main 2026 (2 Apr S1):** An EM wave $E_y = 300\\sin\\omega(t - x/c)$ travels along $+x$. If an electron moves along $y$ at $1.5 \\times 10^6\\text{ m/s}$, find **$F_{E,\\max} / F_{B,\\max}$**.",
      "a": "**Answer: $200$**\n- $\\dfrac{F_{E,\\max}}{F_{B,\\max}} = \\dfrac{q E_0}{q v B_0} = \\dfrac{c}{v} = \\dfrac{3 \\times 10^8}{1.5 \\times 10^6} = 200$.",
      "trap": "$E_0 = 300$ cancels out! Note $\\vec{v} \\parallel \\hat{j}$ and $\\vec{B} \\parallel \\hat{k}$, so $\\vec{v} \\perp \\vec{B}$ and $\\sin 90^\\circ = 1$.",
      "id": "phy-24-054"
    },
    {
      "type": "pyq",
      "subtopic": "EM.5",
      "year": "2026 (5 Apr S2)",
      "q": "**JEE Main 2026 (5 Apr S2):** Evaluate Assertion–Reason:\n- **Assertion (A):** EM waves exert pressure on a surface they fall on.\n- **Reason (R):** There is no mass associated with EM waves.",
      "a": "**Answer: Both (A) and (R) are TRUE, but (R) is NOT the correct explanation of (A)**\n- EM waves have zero rest mass (R is true) and exert radiation pressure (A is true).\n- However, radiation pressure arises because EM waves carry **linear momentum ($p = U/c$)**, NOT because they are massless.",
      "trap": "Zero rest mass does NOT mean zero momentum — photons have $p = h/\\lambda = E/c$!",
      "id": "phy-24-055"
    },
    {
      "type": "problem",
      "subtopic": "EM.5",
      "q": "**Canvas Crucible PYQ Pattern:** An EM wave of intensity $6 \\times 10^8\\text{ W m}^{-2}$ falls normally on a completely absorbing object placed in a **medium of refractive index $n = 3$**. Find the radiation pressure.",
      "a": "**Answer: $6\\text{ N m}^{-2}$**\n- Speed in medium: $v = \\frac{c}{n} = \\frac{3\\times 10^8}{3} = 10^8\\text{ m s}^{-1}$.\n- Radiation pressure: $P = \\dfrac{I}{v} = \\dfrac{6\\times 10^8}{10^8} = 6\\text{ N m}^{-2}$.",
      "trap": "Using $c$ instead of $v = c/n$ gives $2\\text{ N m}^{-2}$ — the #1 distractor!",
      "id": "phy-24-056"
    },
    {
      "type": "problem",
      "subtopic": "EM.5",
      "q": "A beam of intensity $1500\\text{ W m}^{-2}$ falls normally in vacuum on a flat surface of area $2\\text{ m}^2$ that reflects **40%** and absorbs **60%** of the incident energy. Find the radiation force.",
      "a": "**Answer: $1.4 \\times 10^{-5}\\text{ N}$**\n- $F = (1 + R)\\dfrac{IA}{c} = (1 + 0.4)\\dfrac{1500 \\times 2}{3 \\times 10^8} = 1.4 \\times 10^{-5}\\text{ N}$.",
      "trap": "Do NOT plug absorption fraction $0.6$ in place of reflectivity $R = 0.4$!",
      "id": "phy-24-057"
    },
    {
      "type": "concept",
      "subtopic": "EM.5",
      "q": "Are electromagnetic waves deflected by static **electric or magnetic fields**? Why or why not?",
      "a": "**NO.** Electromagnetic waves are **electrically neutral** (made of oscillating $\\vec{E}$ and $\\vec{B}$ fields / uncharged photons), so neither static $\\vec{E}$ nor static $\\vec{B}$ exerts a Lorentz force on them.",
      "trap": "Do not confuse EM waves (gamma/X-rays, undeflected) with $\\alpha$- or $\\beta$-particles (charged, deflected).",
      "id": "phy-24-058"
    },
    {
      "type": "concept",
      "subtopic": "EM.5",
      "q": "If a plane EM wave is **linearly polarized** along the $y$-axis, what does that mean for $\\vec{E}$ and $\\vec{B}$?",
      "a": "- By convention, the **direction of polarization** is the direction of the **electric field vector $\\vec{E}$** (here the $y$-axis).\n- $\\vec{B}$ oscillates perpendicular to both $\\vec{E}$ and $\\hat{k}$ (along the $z$-axis if propagating along $+x$).",
      "trap": "Polarization is ALWAYS defined by $\\vec{E}$ (the light vector), never by $\\vec{B}$.",
      "id": "phy-24-059"
    },
    {
      "type": "formula",
      "subtopic": "EM.6",
      "q": "Arrange the **7 bands of the EM spectrum** in order of **decreasing wavelength $\\lambda$** (increasing frequency $\\nu$ and photon energy $E$) with NCERT wavelength benchmarks.",
      "a": "**Radio ($>0.1\\text{ m}$) $>$ Micro ($0.1\\text{ m}$–$1\\text{ mm}$) $>$ IR ($1\\text{ mm}$–$700\\text{ nm}$) $>$ Visible ($700$–$400\\text{ nm}$) $>$ UV ($400$–$1\\text{ nm}$) $>$ X-rays ($1$–$10^{-3}\\text{ nm}$) $>$ Gamma ($<10^{-3}\\text{ nm}$)**\n- Frequency increases in the exact same left-to-right order ($<300\\text{ MHz}$ to $>3\\times 10^{19}\\text{ Hz}$).",
      "trap": "Note small textbook variations at the UV/X-ray boundary ($10\\text{ nm}$ vs $1\\text{ nm}$), since EM bands overlap slightly — JEE tests the **strict ordering** and order of magnitude.",
      "id": "phy-24-060"
    },
    {
      "type": "diagram",
      "subtopic": "EM.6",
      "q": "Visualise the **Electromagnetic Spectrum** from Radio waves to Gamma rays with wavelength cutoffs and memory mnemonic.",
      "a": "- Mnemonic (long $\\lambda \\to$ short $\\lambda$, low $\\nu \\to$ high $\\nu$): **R**aging **M**artians **I**nvaded **V**enus **U**sing **X**-ray **G**uns.\n- Visible window: **Red ($700\\text{ nm}$) $\\to$ Violet ($400\\text{ nm}$)** ($4.3\\times 10^{14}$ to $7.5\\times 10^{14}\\text{ Hz}$).",
      "diagramSvg": "<svg viewBox=\"0 0 420 155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:8px auto;\"><rect x=\"4\" y=\"4\" width=\"412\" height=\"147\" rx=\"10\" fill=\"rgba(59,130,246,0.08)\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><text x=\"210\" y=\"23\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#60a5fa\">Electromagnetic Spectrum (λ decreases →  |  ν, E increase →)</text><g font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\"><rect x=\"16\" y=\"42\" width=\"54\" height=\"44\" rx=\"4\" fill=\"rgba(239,68,68,0.22)\" stroke=\"#ef4444\"/><text x=\"43\" y=\"68\" fill=\"currentColor\">Radio</text><rect x=\"72\" y=\"42\" width=\"54\" height=\"44\" rx=\"4\" fill=\"rgba(249,115,22,0.22)\" stroke=\"#f97316\"/><text x=\"99\" y=\"68\" fill=\"currentColor\">Micro</text><rect x=\"128\" y=\"42\" width=\"52\" height=\"44\" rx=\"4\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#f59e0b\"/><text x=\"154\" y=\"68\" fill=\"currentColor\">IR</text><rect x=\"182\" y=\"42\" width=\"54\" height=\"44\" rx=\"4\" fill=\"rgba(16,185,129,0.28)\" stroke=\"#10b981\"/><text x=\"209\" y=\"68\" fill=\"currentColor\">Visible</text><rect x=\"238\" y=\"42\" width=\"52\" height=\"44\" rx=\"4\" fill=\"rgba(59,130,246,0.22)\" stroke=\"#3b82f6\"/><text x=\"264\" y=\"68\" fill=\"currentColor\">UV</text><rect x=\"292\" y=\"42\" width=\"54\" height=\"44\" rx=\"4\" fill=\"rgba(139,92,246,0.22)\" stroke=\"#8b5cf6\"/><text x=\"319\" y=\"68\" fill=\"currentColor\">X-ray</text><rect x=\"348\" y=\"42\" width=\"56\" height=\"44\" rx=\"4\" fill=\"rgba(236,72,153,0.22)\" stroke=\"#ec4899\"/><text x=\"376\" y=\"68\" fill=\"currentColor\">Gamma</text></g><text x=\"43\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">&gt; 0.1 m</text><text x=\"99\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">0.1m–1mm</text><text x=\"154\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">1mm–700nm</text><text x=\"209\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#10b981\">700–400nm</text><text x=\"264\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">400–10nm</text><text x=\"319\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">10–0.01nm</text><text x=\"376\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">&lt; 0.01nm</text><text x=\"210\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" fill=\"#60a5fa\">Mnemonic: Raging Martians Invaded Venus Using X-ray Guns</text></svg>",
      "trap": "Red has the **longest** wavelength and **lowest** frequency in visible light; Violet has the **shortest** $\\lambda$ and **highest** $\\nu$.",
      "id": "phy-24-061"
    },
    {
      "type": "concept",
      "subtopic": "EM.6",
      "q": "Summarize the **exact NCERT production mechanisms** of all 7 EM wave bands (tested in 24 Jan 2026 S1!).",
      "a": "- **Radio waves:** Rapid acceleration/deceleration of electrons in aerials / LC oscillating circuits.\n- **Microwaves:** Special vacuum tubes — **Klystron, Magnetron, Gunn diode**.\n- **Infrared (IR):** **Hot bodies** and vibrational/rotational modes of atoms & molecules.\n- **Visible light:** Valence electron transitions in atoms.\n- **Ultraviolet (UV):** Inner-shell/outer-shell transitions in very hot bodies (Sun), welding arcs, mercury lamps.\n- **X-rays:** Fast electrons striking a heavy metal target (inner-shell electron transitions / Bremsstrahlung).\n- **Gamma rays:** **Radioactive decay of atomic nuclei**.",
      "trap": "Memorize **Magnetron/Klystron/Gunn diode $\\to$ Microwaves** and **Inner-shell electrons $\\to$ X-rays** — direct NCERT Table 8.1 match!",
      "id": "phy-24-062"
    },
    {
      "type": "concept",
      "subtopic": "EM.6",
      "q": "List the **high-yield NCERT uses of Radio waves & Microwaves**.",
      "a": "- **Radio waves:** AM band ($530$–$1710\\text{ kHz}$), short-wave ($\\le 54\\text{ MHz}$), TV ($54$–$890\\text{ MHz}$), FM ($88$–$108\\text{ MHz}$), cellular phones (UHF).\n- **Microwaves:** **Radar** (aircraft navigation, speed guns for tennis/cricket/vehicles) because of short wavelength; **microwave ovens** (frequency tuned to resonant rotational frequency of water molecules so energy transfers efficiently to food).",
      "trap": "Microwave ovens work by matching the **resonant frequency of water molecules** (NOT heating the ceramic dish).",
      "id": "phy-24-063"
    },
    {
      "type": "concept",
      "subtopic": "EM.6",
      "q": "List the **high-yield NCERT uses of Infrared (IR) waves** ('heat waves').",
      "a": "- Called **heat waves** because water, $\\text{CO}_2$, and $\\text{NH}_3$ molecules readily absorb IR, increasing thermal motion.\n- **Greenhouse effect:** Traps outgoing IR radiation to keep Earth warm.\n- **Uses:** Physical therapy (muscular strain), TV/AC remote switches, infrared photography/night vision, satellite earth-resource / crop-growth monitoring, solar water heaters.",
      "trap": "IR is absorbed by $\\text{CO}_2$ and $\\text{H}_2\\text{O}$ (greenhouse); **UV** is absorbed by **ozone ($\\text{O}_3$)** — never swap them!",
      "id": "phy-24-064"
    },
    {
      "type": "concept",
      "subtopic": "EM.6",
      "q": "List the **high-yield NCERT uses & hazards of Ultraviolet (UV) rays**.",
      "a": "- **Atmospheric shield:** Absorbed by the **ozone layer** ($40$–$50\\text{ km}$ altitude); ordinary glass also absorbs UV (welders wear special glass goggles).\n- **Uses:** **LASIK eye surgery** (focused into very narrow beams), **UV water purifiers** (killing germs/sterilization), burglar alarms, forensic detection.\n- **Biological note:** Excessive UV induces melanin (tanning) and skin damage.",
      "trap": "NCERT explicitly highlights **LASIK eye surgery** and **water purifiers** under UV!",
      "id": "phy-24-065"
    },
    {
      "type": "concept",
      "subtopic": "EM.6",
      "q": "List the **high-yield NCERT uses of X-rays and Gamma rays**.",
      "a": "- **X-rays:** Medical diagnostic imaging (bone fractures), cancer radiotherapy, crystal structure analysis (X-ray diffraction).\n- **Gamma rays:** Destroying cancer cells (radiotherapy), food/medical-equipment sterilization, nuclear structure studies.",
      "trap": "X-rays originate from **atomic inner-shell electrons / decelerating electrons**; Gamma rays originate from **atomic nuclei**.",
      "id": "phy-24-066"
    },
    {
      "type": "concept",
      "subtopic": "EM.6",
      "q": "Summarize the **NCERT detection methods** for each EM band.",
      "a": "- **Radio:** Receiver's aerials.\n- **Microwaves:** Point-contact diodes.\n- **Infrared:** **Thermopiles, Bolometer**, infrared photographic film.\n- **Visible:** Human eye, photocells, photographic film.\n- **UV:** Photocells, photographic film.\n- **X-rays:** Photographic film, **Geiger tubes, Ionisation chamber**.\n- **Gamma:** Photographic film, Geiger tubes, Ionisation chamber.",
      "trap": "Bolometer & Thermopile $\\to$ **Infrared**; Point-contact diode $\\to$ **Microwaves** (favorite NCERT Matrix-Match pairs!).",
      "id": "phy-24-067"
    },
    {
      "type": "pyq",
      "subtopic": "EM.6",
      "year": "2025 (24 Jan S2)",
      "q": "**JEE Main 2025 (24 Jan S2):** Arrange in **ascending order of wavelength**: Microwaves ($\\lambda_1$), Ultraviolet ($\\lambda_2$), Infrared ($\\lambda_3$), X-rays ($\\lambda_4$).",
      "a": "**Answer: $\\lambda_4 < \\lambda_2 < \\lambda_3 < \\lambda_1$**\n- Shortest to longest wavelength: **X-rays ($\\lambda_4$) $<$ UV ($\\lambda_2$) $<$ IR ($\\lambda_3$) $<$ Microwaves ($\\lambda_1$)**.",
      "trap": "Always check whether the question asks **ascending** ($<$) or **descending** ($>$) order, and whether **wavelength** or **frequency**!",
      "id": "phy-24-068"
    },
    {
      "type": "pyq",
      "subtopic": "EM.6",
      "year": "2026 (24 Jan S1)",
      "q": "**JEE Main 2026 (24 Jan S1):** Match List-I with List-II: (A) Radio wave, (B) Microwave, (C) Infrared wave, (D) X-ray vs. (I) Magnetron valve, (II) Vibrational modes of atoms, (III) Inner-shell electron transitions, (IV) Rapid acceleration of electrons.",
      "a": "**Answer: A–IV, B–I, C–II, D–III**\n- Radio wave $\\to$ rapid acceleration of electrons (IV)\n- Microwave $\\to$ Magnetron valve (I)\n- Infrared $\\to$ vibrational modes of atoms (II)\n- X-ray $\\to$ inner-shell electron transitions (III)",
      "trap": "Word-for-word from NCERT Class 12 Physics Table 8.1!",
      "id": "phy-24-069"
    },
    {
      "type": "exception",
      "subtopic": "EM.6",
      "q": "**Vacuum Speed Trap:** Between gamma rays, visible light, and radio waves travelling in **vacuum**, which travels fastest? What about in **glass**?",
      "a": "- **In vacuum:** ALL EM waves travel at the **EXACT same speed $c = 3\\times 10^8\\text{ m/s}$** regardless of wavelength or frequency!\n- **In a dispersive medium (like glass):** Red light (longer $\\lambda$, smaller $n$) travels **faster** than violet light (shorter $\\lambda$, larger $n$) by Cauchy's relation $n(\\lambda) = A + B/\\lambda^2$.",
      "trap": "Never say gamma rays travel faster than radio waves in vacuum — higher frequency means higher **photon energy ($h\\nu$)**, NOT higher speed!",
      "id": "phy-24-070"
    }
  ]
});
