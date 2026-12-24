// JEE Vault v3 — Physics: Current Electricity (115 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "phy-19",
  "subject": "Physics",
  "name": "Current Electricity",
  "class": "12",
  "section": "Electrodynamics",
  "priority": "High",
  "weightage": 6.6,
  "upgraded": true,
  "books": "NCERT Class 12 Ch. 3 -> NCERT Exemplar -> 2024-2026 JEE Main PYQs",
  "strategy": "#7 overall JEE Main unit (~1.6 Q/shift, highest-ROI Electrodynamics chapter). Master galvanometer/ammeter/voltmeter conversions, Metre Bridge shunting, cell grouping & charging PD, stretching/symmetry networks, and power traps.",
  "cards": [
    {
      "id": "phy-19-001",
      "type": "formula",
      "subtopic": "19.1",
      "q": "Define **electric current $I$**, **current density $\\vec{j}$**, and their exact relation for a non-uniform cross-section.",
      "a": "- **Instantaneous current (scalar):** $I = \\dfrac{dq}{dt}$; total charge $q = \\int_{t_1}^{t_2} I(t)\\,dt$.\n- **Current density (vector, along $+\\vec{E}$):** $\\vec{j} = \\dfrac{dI}{dA_{\\perp}}\\hat{n}$ (SI unit: $\\text{A/m}^2$).\n- **Flux relation:** $I = \\int \\vec{j} \\cdot d\\vec{A}$.\n- **Steady current in a tapered wire:** $I$ is **constant** across every cross-section, so $j = I/A \\propto 1/A$, $v_d \\propto 1/A$, and $E = \\rho j \\propto 1/A$!",
      "trap": "Current $I$ has direction yet is a **scalar** because it obeys algebraic addition (not vector addition) at junctions."
    },
    {
      "id": "phy-19-002",
      "type": "formula",
      "subtopic": "19.1",
      "q": "Write the microscopic formulas for **drift velocity $v_d$**, **mobility $\\mu$**, **resistivity $\\rho$**, and **vector Ohm's law**.",
      "a": "- **Drift velocity:** $\\vec{v}_d = -\\dfrac{e\\vec{E}}{m}\\tau$ (magnitude $v_d \\sim 10^{-4}\\text{ m/s}$, opposite to $\\vec{E}$ for electrons).\n- **Current–drift relation:** $I = n e A v_d \\implies j = n e v_d$.\n- **Mobility ($\\mu > 0$):** $\\mu = \\dfrac{|v_d|}{E} = \\dfrac{e\\tau}{m}$ (SI unit: $\\text{m}^2\\text{V}^{-1}\\text{s}^{-1}$).\n- **Conductivity & Resistivity:**\n$$\\sigma = \\frac{1}{\\rho} = \\frac{n e^2 \\tau}{m} = n e \\mu \\implies \\rho = \\frac{m}{n e^2 \\tau}$$\n- **Vector Ohm's law:** $\\vec{j} = \\sigma \\vec{E}$ (or $\\vec{E} = \\rho \\vec{j}$).",
      "trap": "Free electrons have huge **thermal speed** ($\\sim 10^5\\text{ m/s}$), yet current is determined by **drift velocity alone** ($\\sim 10^{-4}\\text{ m/s}$), because random thermal velocities average to zero (NCERT Exemplar Q6)!"
    },
    {
      "id": "phy-19-003",
      "type": "concept",
      "subtopic": "19.1",
      "q": "In a circular current-carrying wire, current $I$ is constant while the direction of $\\vec{j}$ turns continuously. **What agent** bends $\\vec{j}$ along the wire? (NCERT Exemplar)",
      "a": "The **electric field produced by charges accumulated on the surface of the wire**.\n- Whenever a wire bends or changes cross-section, tiny surface charge distributions automatically build up in $\\sim 10^{-19}\\text{ s}$ to redirect the internal electric field $\\vec{E}$ parallel to the wire axis.",
      "trap": "It is NOT the battery alone pushing from behind — it is the **local surface charge** along the wire walls (NCERT Exemplar Q1)!"
    },
    {
      "id": "phy-19-004",
      "type": "concept",
      "subtopic": "19.1",
      "q": "Why does a bulb light up **almost instantaneously** when switched on even though electron drift speed is only $\\sim 10^{-4}\\text{ m/s}$?",
      "a": "- Closing the switch establishes an **electromagnetic signal / electric field** along the entire circuit at nearly the **speed of light** ($\\sim c$).\n- Free electrons already present **inside the filament** begin drifting immediately as soon as the local field arrives — electrons do NOT have to travel from the switch to the bulb!"
    },
    {
      "id": "phy-19-005",
      "type": "concept",
      "subtopic": "19.1",
      "q": "State the **3 classic limitations of Ohm's Law** given in NCERT Class 12 Ch. 3.",
      "a": "1. **$V$ ceases to be proportional to $I$** at high currents (e.g., metallic filament heats up, so $R$ increases).\n2. **Sign-dependent $I$-$V$ relation:** Reversing $V$ does NOT produce the same magnitude of $I$ (e.g., **p–n junction diode**).\n3. **Non-unique $V$ for a given $I$:** Same current corresponds to multiple voltages, with a **negative differential resistance** region ($dI/dV < 0$, e.g., **GaAs** / tunnel diode).",
      "trap": "Ohm's law is NOT a fundamental law of nature — it holds only when $\\tau$ (relaxation time) is independent of applied field $E$ at constant temperature!"
    },
    {
      "id": "phy-19-006",
      "type": "concept",
      "subtopic": "19.1",
      "q": "A steady current $I$ flows through a metallic cone whose radius decreases from $r_1$ at end $P$ to $r_2 < r_1$ at end $Q$. How do $I$, $j$, $v_d$, and $E$ change from $P$ to $Q$?",
      "a": "- **Current $I$:** **Constant** (charge conservation in steady state).\n- **Current density $j = I/A$:** **Increases** ($A$ shrinks).\n- **Drift speed $v_d = I/(neA)$:** **Increases** ($\\propto 1/r^2$).\n- **Electric field $E = \\rho j$:** **Increases** ($\\propto 1/r^2$).",
      "trap": "Because $E$ is non-uniform along the cone, Gauss's law implies a tiny **volume/surface charge** exists, yet $I$ stays strictly identical at every cross-section."
    },
    {
      "id": "phy-19-007",
      "type": "problem",
      "subtopic": "19.1",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "The electric current through a wire varies with time as $I = I_0 + \\beta t$, where $I_0 = 20\\text{ A}$ and $\\beta = 3\\text{ A/s}$. Find the total electric charge crossing a section of the wire in $20\\text{ s}$.",
      "a": "$$q = \\int_0^{20} (20 + 3t)\\,dt = \\left[20t + \\frac{3t^2}{2}\\right]_0^{20} = 400 + \\frac{3(400)}{2} = 400 + 600 = \\mathbf{1000\\text{ C}}$$"
    },
    {
      "id": "phy-19-008",
      "type": "problem",
      "subtopic": "19.1",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "The current in a conductor is $I(t) = 3t^2 + 4t^3\\text{ A}$. Find the charge flowing through a cross-section from $t = 1\\text{ s}$ to $t = 2\\text{ s}$.",
      "a": "$$q = \\int_1^2 (3t^2 + 4t^3)\\,dt = \\big[t^3 + t^4\\big]_1^2 = (8 + 16) - (1 + 1) = \\mathbf{22\\text{ C}}$$"
    },
    {
      "id": "phy-19-009",
      "type": "problem",
      "subtopic": "19.1",
      "pyq": "JEE Main 4 Apr 2025 S1",
      "q": "Current in a wire is $I(t) = 0.02t + 0.01\\text{ A}$. Find the charge that flows from $t = 1\\text{ s}$ to $t = 2\\text{ s}$.",
      "a": "$$q = \\int_1^2 (0.02t + 0.01)\\,dt = \\big[0.01t^2 + 0.01t\\big]_1^2 = (0.04 + 0.02) - (0.01 + 0.01) = \\mathbf{0.04\\text{ C}}$$"
    },
    {
      "id": "phy-19-010",
      "type": "problem",
      "subtopic": "19.1",
      "pyq": "JEE Main 22 Jan 2026 S2",
      "q": "A cylindrical conductor of length $2\\text{ m}$ and cross-section $0.2\\text{ mm}^2$ carries $I = 1.6\\text{ A}$ across a $2\\text{ V}$ battery. Taking $n = 5\\times 10^{28}\\text{ m}^{-3}$, find the **mobility** of electrons.",
      "a": "Electric field $E = \\dfrac{V}{L} = \\dfrac{2}{2} = 1\\text{ V/m}$. From $I = neA\\mu E$:\n$$\\mu = \\frac{I}{neAE} = \\frac{1.6}{(5\\times 10^{28})(1.6\\times 10^{-19})(0.2\\times 10^{-6})(1)} = \\frac{1}{10^3} = \\mathbf{1\\times 10^{-3}\\text{ m}^2/(\\text{V}\\cdot\\text{s})}$$",
      "trap": "Always convert $\\text{mm}^2 \\to 10^{-6}\\text{ m}^2$ (NOT $10^{-3}$!)."
    },
    {
      "id": "phy-19-011",
      "type": "problem",
      "subtopic": "19.1",
      "q": "A copper wire of cross-section $A = 1\\text{ mm}^2$ carries a current of $3.2\\text{ A}$. Given free electron density $n = 8\\times 10^{28}\\text{ m}^{-3}$, find the drift velocity $v_d$.",
      "a": "$$v_d = \\frac{I}{neA} = \\frac{3.2}{(8\\times 10^{28})(1.6\\times 10^{-19})(10^{-6})} = \\frac{3.2}{12.8\\times 10^3} = \\mathbf{2.5\\times 10^{-4}\\text{ m/s}} = 0.25\\text{ mm/s}$$"
    },
    {
      "id": "phy-19-012",
      "type": "problem",
      "subtopic": "19.1",
      "q": "An electron revolves in a circular orbit of radius $r$ with speed $v$ (or frequency $f$). Write the equivalent **electric current** $I$.",
      "a": "Charge $e$ passes any point once per period $T = 2\\pi r / v$:\n$$I = \\frac{e}{T} = e f = \\frac{e v}{2\\pi r} = \\frac{e\\omega}{2\\pi}$$"
    },
    {
      "id": "phy-19-013",
      "type": "problem",
      "subtopic": "19.1",
      "q": "If the potential difference $V$ across a metallic wire of length $L$ is **doubled** at constant temperature, how does the drift velocity $v_d$ change? What if $L$ is doubled keeping $V$ constant?",
      "a": "Since $v_d = \\mu E = \\mu\\dfrac{V}{L}$:\n- Doubling $V$ (fixed $L$) $\\implies v_d$ **doubles**.\n- Doubling $L$ (fixed $V$) $\\implies v_d$ **halves**.\n- Note: $v_d$ is independent of cross-sectional area $A$ when $V$ and $L$ are fixed!"
    },
    {
      "id": "phy-19-014",
      "type": "concept",
      "subtopic": "19.1",
      "q": "What are the **dimensions** of (a) Resistance $R$, (b) Resistivity $\\rho$, and (c) Mobility $\\mu$?",
      "a": "- **Resistance $R = V/I = W/(I^2 t)$:** $[M L^2 T^{-3} A^{-2}]$\n- **Resistivity $\\rho = R A / L$:** $[M L^3 T^{-3} A^{-2}]$\n- **Conductivity $\\sigma = 1/\\rho$:** $[M^{-1} L^{-3} T^3 A^2]$\n- **Mobility $\\mu = v_d / E = e\\tau/m$:** $[M^{-1} T^2 A]$"
    },
    {
      "id": "phy-19-015",
      "type": "concept",
      "subtopic": "19.1",
      "q": "How do **two wires of the same material** connected in (a) series vs. (b) parallel compare in **drift velocity** if their radii are $r_1$ and $r_2$?",
      "a": "- **Series (same $I$):** $v_d = \\dfrac{I}{ne\\pi r^2} \\implies \\dfrac{v_{d1}}{v_{d2}} = \\left(\\dfrac{r_2}{r_1}\\right)^2$ (thinner wire has higher $v_d$).\n- **Parallel (same $V$, same $L$):** $v_d = \\mu\\dfrac{V}{L}$ is **independent of radius** $\\implies v_{d1} = v_{d2}$!"
    },
    {
      "id": "phy-19-016",
      "type": "problem",
      "subtopic": "19.1",
      "q": "A wire of length $L$ and resistance $R$ carries current $I$ when connected to a battery of emf $V$. Find the **total momentum** of all free electrons in the wire.",
      "a": "Number of electrons $N = n A L$. Each has average momentum $m v_d$, so:\n$$P = N m v_d = (n A L) m \\left(\\frac{I}{n e A}\\right) = \\mathbf{\\frac{m L I}{e}}$$\nNotice $n$ and $A$ cancel completely!"
    },
    {
      "id": "phy-19-017",
      "type": "concept",
      "subtopic": "19.1",
      "q": "In a metallic conductor, why does **resistivity $\\rho$ increase** with temperature while in a **semiconductor** $\\rho$ **decreases** with temperature? (NCERT Exemplar Q9)",
      "a": "From $\\rho = \\dfrac{m}{n e^2 \\tau}$:\n- **Metals:** Free electron density $n$ is nearly constant, while higher $T$ increases lattice vibrations $\\implies$ relaxation time $\\tau$ **decreases** $\\implies \\rho$ **increases** ($\\alpha > 0$).\n- **Semiconductors:** $n$ increases **exponentially** with $T$ ($n \\propto e^{-E_g/2k_B T}$), which overwhelms the drop in $\\tau \\implies \\rho$ **decreases** ($\\alpha < 0$)."
    },
    {
      "id": "phy-19-018",
      "type": "problem",
      "subtopic": "19.1",
      "q": "Estimate the resistivity of copper given $n = 8.5\\times 10^{28}\\text{ m}^{-3}$, $\\tau = 2.5\\times 10^{-14}\\text{ s}$, $m = 9.1\\times 10^{-31}\\text{ kg}$, $e = 1.6\\times 10^{-19}\\text{ C}$.",
      "a": "$$\\rho = \\frac{m}{ne^2\\tau} = \\frac{9.1\\times 10^{-31}}{(8.5\\times 10^{28})(2.56\\times 10^{-38})(2.5\\times 10^{-14})} = \\frac{9.1\\times 10^{-31}}{5.44\\times 10^{-23}} \\approx \\mathbf{1.67\\times 10^{-8}\\,\\Omega\\cdot\\text{m}}$$"
    },
    {
      "id": "phy-19-019",
      "type": "formula",
      "subtopic": "19.2",
      "q": "Write the **stretching / recasting scaling laws** for resistance $R$ of a wire at **constant volume $V$**.",
      "a": "Since $R = \\rho\\dfrac{L}{A}$ and $V = A L = \\text{const}$:\n$$R = \\frac{\\rho L^2}{V} = \\frac{\\rho V}{A^2} = \\frac{\\rho V}{\\pi^2 r^4}$$\n- **Length $L \\to nL$:** $R' = n^2 R$\n- **Area $A \\to A/n$:** $R' = n^2 R$\n- **Radius $r \\to r/n$:** $R' = n^4 R$\n- **Small percentage stretch ($\\delta L / L \\ll 1$):** $\\dfrac{\\Delta R}{R} \\approx 2\\dfrac{\\Delta L}{L} \\approx -4\\dfrac{\\Delta r}{r}$.",
      "trap": "Use $2\\Delta L/L$ ONLY for tiny changes ($<5\\%$)! For a **10% stretch** ($L' = 1.1L$), exact $R' = (1.1)^2 R = 1.21R \\implies$ **21% increase** (NOT 20%)!"
    },
    {
      "id": "phy-19-020",
      "type": "formula",
      "subtopic": "19.2",
      "q": "Write the **temperature dependence of resistance** and the **zero-temperature-coefficient series combination** condition.",
      "a": "- **Linear approximation:** $R_T = R_0[1 + \\alpha(T - T_0)]$, so $\\alpha = \\dfrac{R_2 - R_1}{R_1(T_2 - T_1)}$.\n- **Exact differential form:** $R = R_0 e^{\\alpha \\Delta T}$ (when $\\alpha = \\frac{1}{R}\\frac{dR}{dT}$ is constant).\n- **Series combination with $\\Delta R_{\\text{eq}} = 0$ (temperature-independent resistance):**\n$$R_1 \\alpha_1 + R_2 \\alpha_2 = 0$$\n(Requires one positive-$\\alpha$ metal and one negative-$\\alpha$ carbon/semiconductor resistor!)",
      "trap": "For a **parallel** combination to be temperature-independent: $\\dfrac{\\alpha_1}{R_1} + \\dfrac{\\alpha_2}{R_2} = 0 \\iff R_1 \\alpha_2 + R_2 \\alpha_1 = 0$!"
    },
    {
      "id": "phy-19-021",
      "type": "concept",
      "subtopic": "19.2",
      "q": "Why are **manganin, constantan, and nichrome** alloys used for **standard resistance coils** and metre bridge wires? (NCERT Exemplar Q17)",
      "a": "1. **Very small temperature coefficient $\\alpha$** (nearly flat $\\rho$ vs $T$ curve $\\implies$ resistance barely changes with heating).\n2. **High resistivity $\\rho$** (compact wire gives required resistance).\n- **Household wiring** uses **Copper / Aluminium** for high conductivity, low cost, and availability (NCERT Exemplar Q16)."
    },
    {
      "id": "phy-19-022",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "A wire of resistance $R$ and length $L$ is cut into **5 equal parts**, and these parts are joined in **parallel**. Find the resultant resistance.",
      "a": "Each of the 5 equal parts has resistance $R_1 = \\dfrac{R}{5}$.\nJoining 5 identical resistors in parallel:\n$$R_{\\text{eq}} = \\frac{R_1}{5} = \\frac{R/5}{5} = \\mathbf{\\frac{R}{25}}$$\n- **General rule:** Cutting into $n$ equal parts and paralleling always gives $R_{\\text{eq}} = \\dfrac{R}{n^2}$."
    },
    {
      "id": "phy-19-023",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 27 Jan 2024 S2",
      "q": "Using a Wheatstone bridge, the specific resistance of a wire of length $L$, radius $r$, and resistance $X$ is measured as $S_1 = X\\dfrac{\\pi r^2}{L}$. If the length of the wire is **doubled**, what happens to the specific resistance?",
      "a": "It **remains unchanged ($S_1$)**.\n- Specific resistance (resistivity $\\rho$) is an **intrinsic material property** depending only on material and temperature — doubling $L$ doubles $X$, leaving $X\\pi r^2/L$ invariant!"
    },
    {
      "id": "phy-19-024",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "A wire of resistance $R$ and radius $r$ is stretched uniformly until its radius becomes $r/2$. Express the new resistance in terms of $R$.",
      "a": "At constant volume, $R \\propto \\dfrac{1}{r^4}$:\n$$R' = R\\left(\\frac{r}{r/2}\\right)^4 = \\mathbf{16R}$$"
    },
    {
      "id": "phy-19-025",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 30 Jan 2024 S1",
      "q": "An electric toaster has resistance $60\\,\\Omega$ at $27^\\circ\\text{C}$. Connected to a $220\\text{ V}$ supply, steady current is $2.75\\text{ A}$. Given $\\alpha = 2\\times 10^{-4}\\,^\\circ\\text{C}^{-1}$, find the steady temperature of the toaster.",
      "a": "1. Hot resistance: $R_T = \\dfrac{220}{2.75} = 80\\,\\Omega$.\n2. From $R_T = R_0[1 + \\alpha(T - 27)]$:\n$$80 = 60\\big[1 + 2\\times 10^{-4}(T - 27)\\big] \\implies \\frac{1}{3} = 2\\times 10^{-4}(T - 27)$$\n$$T - 27 = 1666.7^\\circ\\text{C} \\implies T \\approx \\mathbf{1694^\\circ\\text{C}}$$",
      "trap": "Don't forget to **add $27^\\circ\\text{C}$** at the end! Both $1667^\\circ\\text{C}$ and $1694^\\circ\\text{C}$ were in the options!"
    },
    {
      "id": "phy-19-026",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "A platinum resistance thermometer has resistance $8\\,\\Omega$ at the ice point ($0^\\circ\\text{C}$) and $10\\,\\Omega$ at the steam point ($100^\\circ\\text{C}$). Find its resistance in a hot bath at $400^\\circ\\text{C}$.",
      "a": "Resistance rises linearly by $10 - 8 = 2\\,\\Omega$ per $100^\\circ\\text{C}$:\n$$R_{400} = 8 + \\frac{400}{100}(2) = \\mathbf{16\\,\\Omega}$$"
    },
    {
      "id": "phy-19-027",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 8 Apr 2024 S1",
      "q": "Resistance of a wire at $0^\\circ\\text{C}$, $100^\\circ\\text{C}$, and $t^\\circ\\text{C}$ is $10\\,\\Omega$, $10.2\\,\\Omega$, and $10.95\\,\\Omega$ respectively. Find temperature $t$ in **Kelvin**.",
      "a": "$$t = \\frac{R_t - R_0}{R_{100} - R_0} \\times 100^\\circ\\text{C} = \\frac{10.95 - 10}{10.2 - 10} \\times 100 = \\frac{0.95}{0.2} \\times 100 = 475^\\circ\\text{C}$$\nIn Kelvin: $T = 475 + 273 = \\mathbf{748\\text{ K}}$."
    },
    {
      "id": "phy-19-028",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 22 Jan 2025 S1",
      "q": "Which $\\rho$ vs. $T$ graph is most suitable for making **wire-bound standard resistors**: (A) nearly flat with slight rise, (B) steeply rising, (C) steeply falling, or (D) falling linearly to zero?",
      "a": "**(A) Nearly flat curve with a slight rise** (characteristic of alloys like **manganin** and **constantan**, which have $\\alpha \\approx 10^{-5}\\,^\\circ\\text{C}^{-1}$)."
    },
    {
      "id": "phy-19-029",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 24 Jan 2025 S1",
      "q": "A uniform wire of resistance $9\\,\\Omega$ is bent to form an **equilateral triangle**. Find the equivalent resistance across any two vertices.",
      "a": "Each side has resistance $9/3 = 3\\,\\Omega$. Between two vertices, one side ($3\\,\\Omega$) is in parallel with the other two sides in series ($3 + 3 = 6\\,\\Omega$):\n$$R_{\\text{eq}} = 3 \\parallel 6 = \\frac{3 \\times 6}{3 + 6} = \\mathbf{2\\,\\Omega}$$"
    },
    {
      "id": "phy-19-030",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 28 Jan 2025 S1",
      "q": "A wire of resistance $R$ is bent into an equilateral triangle, and an identical wire of resistance $R$ is bent into a square. Find the ratio of resistance across one edge of the triangle to one edge of the square.",
      "a": "- **Triangle edge:** $(R/3) \\parallel (2R/3) = \\dfrac{2}{9}R$.\n- **Square edge:** $(R/4) \\parallel (3R/4) = \\dfrac{3}{16}R$.\n- Ratio: $\\dfrac{2R/9}{3R/16} = \\mathbf{\\dfrac{32}{27}}$."
    },
    {
      "id": "phy-19-031",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 3 Apr 2025 S1",
      "q": "A wire of length $25\\text{ m}$, cross-sectional area $5\\text{ mm}^2$, and resistivity $2\\times 10^{-6}\\,\\Omega\\cdot\\text{m}$ is bent into a complete circle. Find the resistance between **diametrically opposite points**.",
      "a": "1. Total wire resistance: $R = \\dfrac{\\rho L}{A} = \\dfrac{(2\\times 10^{-6})(25)}{5\\times 10^{-6}} = 10\\,\\Omega$.\n2. Two semicircular halves ($5\\,\\Omega$ each) are in parallel:\n$$R_{\\text{eq}} = \\frac{5}{2} = \\mathbf{2.5\\,\\Omega}$$\n*(Note: This question was marked Bonus by NTA because $2.5\\,\\Omega$ was missing from the printed options.)*"
    },
    {
      "id": "phy-19-032",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 7 Apr 2025 S1",
      "q": "A uniform wire of total resistance $R$ is cut into 6 equal segments and joined to form a **regular tetrahedron** (triangular pyramid). Find the equivalent resistance across any one edge $AB$.",
      "a": "Each of the 6 edges has resistance $r = R/6$.\n- By symmetry between $A$ and $B$, the two opposite vertices $C$ and $D$ are at **equal potential** ($V_C = V_D$), so edge $CD$ carries **zero current** and can be removed!\n- Remaining 3 parallel paths between $A$ and $B$: direct edge $r$, path $A$-$C$-$B$ ($2r$), and path $A$-$D$-$B$ ($2r$):\n$$\\frac{1}{R_{AB}} = \\frac{1}{r} + \\frac{1}{2r} + \\frac{1}{2r} = \\frac{2}{r} \\implies R_{AB} = \\frac{r}{2} = \\mathbf{\\frac{R}{12}}$$"
    },
    {
      "id": "phy-19-033",
      "type": "problem",
      "subtopic": "19.2",
      "pyq": "JEE Main 24 Jan 2026 S2",
      "q": "A regular hexagon is formed by 6 wires each of resistance $r$, and all 6 corners are connected to the center $O$ by spokes of resistance $r$ each. Find $R_{\\text{eq}}$ between **two opposite corners** $A$ and $B$.",
      "a": "Let $V_A = 1\\text{ V}, V_B = 0\\text{ V}$. By mirror & folding symmetry, $V_O = 0.5\\text{ V}$, the two corners adjacent to $A$ have potential $x$, and the two corners adjacent to $B$ have potential $1 - x$.\n- KCL at a corner adjacent to $A$:\n$$(x - 1) + (x - 0.5) + \\big(x - (1 - x)\\big) = 0 \\implies 4x = 2.5 \\implies x = \\frac{5}{8}\\text{ V}$$\n- Total current leaving $A$ (two sides + one spoke):\n$$I = \\frac{2(1 - x) + (1 - 0.5)}{r} = \\frac{2(3/8) + 1/2}{r} = \\frac{5}{4r} \\implies R_{\\text{eq}} = \\frac{1}{I} = \\mathbf{\\frac{4r}{5}}$$"
    },
    {
      "id": "phy-19-034",
      "type": "formula",
      "subtopic": "19.2",
      "q": "Memorise the **3 Resistor Cube** equivalent resistances (each of the 12 edges has resistance $R$).",
      "a": "- **Across Body Diagonal (farthest corners):** $R_{\\text{body}} = \\mathbf{\\dfrac{5}{6}R}$\n- **Across Face Diagonal:** $R_{\\text{face}} = \\mathbf{\\dfrac{3}{4}R}$\n- **Across One Edge (adjacent corners):** $R_{\\text{edge}} = \\mathbf{\\dfrac{7}{12}R}$\n- **Order:** $R_{\\text{edge}} (0.583R) < R_{\\text{face}} (0.75R) < R_{\\text{body}} (0.833R)$.",
      "trap": "Quick memory check: all three numerators/denominators are simple fractions ($7/12, 3/4, 5/6$) increasing with vertex separation!"
    },
    {
      "id": "phy-19-035",
      "type": "concept",
      "subtopic": "19.2",
      "q": "State the **two Symmetry Shortcuts** (Mirror Symmetry & Folding Symmetry) for reducing complex resistor networks.",
      "a": "1. **Perpendicular Mirror Symmetry (bisector $\\perp$ line $AB$):** Every node lying on the perpendicular bisector of $AB$ is at the **same potential** $V_{\\text{mid}} = \\frac{V_A + V_B}{2}$! Any resistor lying ON the bisector carries zero current (remove it); nodes on the bisector can be shorted or detached from symmetric crossings.\n2. **Parallel Folding Symmetry (axis along $AB$):** Symmetric mirror-image nodes above and below $AB$ have **identical potentials** — fold the circuit along $AB$ and halve every overlapping pair of resistors ($R \\parallel R = R/2$)."
    },
    {
      "id": "phy-19-036",
      "type": "problem",
      "subtopic": "19.2",
      "q": "A metal block has dimensions $10\\text{ cm} \\times 1\\text{ cm} \\times 0.5\\text{ cm}$. Across which pair of opposite faces is its resistance **maximum**, and what is the ratio $R_{\\max}/R_{\\min}$? (NCERT Exemplar Q5)",
      "a": "From $R = \\rho L/A$:\n- **Maximum $R$:** Longest length $L = 10\\text{ cm}$ and smallest area $A = 1 \\times 0.5 = 0.5\\text{ cm}^2$ (across the **$1\\text{ cm} \\times 0.5\\text{ cm}$ faces**): $R_{\\max} = 20\\rho$.\n- **Minimum $R$:** Shortest length $L = 0.5\\text{ cm}$ and largest area $A = 10 \\times 1 = 10\\text{ cm}^2$: $R_{\\min} = 0.05\\rho$.\n- Ratio: $R_{\\max}/R_{\\min} = 20 / 0.05 = \\mathbf{400}$."
    },
    {
      "id": "phy-19-037",
      "type": "problem",
      "subtopic": "19.2",
      "q": "Two conductors of the same material and length are: (A) a solid wire of diameter $1\\text{ mm}$, and (B) a hollow tube of outer diameter $2\\text{ mm}$ and inner diameter $1\\text{ mm}$. Find $R_A / R_B$. (NCERT Exemplar Q26)",
      "a": "Since $R \\propto 1/A$:\n$$\\frac{R_A}{R_B} = \\frac{A_B}{A_A} = \\frac{\\frac{\\pi}{4}(2^2 - 1^2)}{\\frac{\\pi}{4}(1^2)} = \\frac{4 - 1}{1} = \\mathbf{3}$$"
    },
    {
      "id": "phy-19-038",
      "type": "formula",
      "subtopic": "19.2",
      "q": "Find the equivalent resistance of an **infinite ladder network** where each repeated section has a series resistor $R_1$ and a shunt resistor $R_2$.",
      "a": "Let the total resistance be $X$. Removing the first section leaves the same infinite ladder of resistance $X$ in parallel with $R_2$:\n$$X = R_1 + \\frac{R_2 X}{R_2 + X} \\implies X^2 - R_1 X - R_1 R_2 = 0$$\n$$X = \\frac{R_1 + \\sqrt{R_1^2 + 4 R_1 R_2}}{2}$$\n- For $R_1 = R_2 = R$: $X = \\dfrac{1 + \\sqrt{5}}{2}R \\approx 1.618R$ (the golden ratio!)."
    },
    {
      "id": "phy-19-039",
      "type": "formula",
      "subtopic": "19.2",
      "q": "Write the **Delta ($\\Delta$) to Star ($Y$)** transformation formula for three resistors $R_{12}, R_{23}, R_{31}$ forming a triangle.",
      "a": "The star resistor at vertex $1$ is the product of the two adjacent delta arms divided by the sum of all three:\n$$R_1 = \\frac{R_{12} R_{31}}{R_{12} + R_{23} + R_{31}}$$\n(and cyclically for $R_2, R_3$).\n- **Symmetric shortcut:** If all three $\\Delta$ arms equal $R$, then each $Y$ arm equals **$R/3$** (and converting $Y \\to \\Delta$ multiplies by $3$)."
    },
    {
      "id": "phy-19-040",
      "type": "problem",
      "subtopic": "19.2",
      "q": "A wire of resistance $10\\,\\Omega$ is stretched by **10%** of its original length (keeping volume constant). Find the new resistance and percentage increase.",
      "a": "New length $L' = 1.1\\,L$. Since $R \\propto L^2$:\n$$R' = (1.1)^2 \\times 10\\,\\Omega = \\mathbf{12.1\\,\\Omega}$$\nPercentage increase $= \\mathbf{21\\%}$ (NOT $20\\%$!)."
    },
    {
      "id": "phy-19-041",
      "type": "problem",
      "subtopic": "19.2",
      "q": "Find the resistance of a **frustum (truncated cone)** of resistivity $\\rho$, length $L$, and circular end radii $a$ and $b$.",
      "a": "Radius at distance $x$ is $r(x) = a + \\frac{b-a}{L}x$. Integrating $dR = \\dfrac{\\rho\\,dx}{\\pi r(x)^2}$ from $0$ to $L$:\n$$R = \\mathbf{\\frac{\\rho L}{\\pi a b}}$$\n- **Memory hook:** Just replace $r^2$ in $\\frac{\\rho L}{\\pi r^2}$ by the **geometric mean** $ab$!"
    },
    {
      "id": "phy-19-042",
      "type": "problem",
      "subtopic": "19.2",
      "q": "Find the radial resistance between the inner radius $a$ and outer radius $b$ of (a) a **hollow cylinder** of length $L$, and (b) a **hollow sphere**, both of resistivity $\\rho$.",
      "a": "- **(a) Hollow cylinder (radial flow):** $dR = \\dfrac{\\rho\\,dr}{2\\pi r L} \\implies R = \\mathbf{\\dfrac{\\rho}{2\\pi L}\\ln\\!\\left(\\dfrac{b}{a}\\right)}$.\n- **(b) Hollow sphere (radial flow):** $dR = \\dfrac{\\rho\\,dr}{4\\pi r^2} \\implies R = \\mathbf{\\dfrac{\\rho}{4\\pi}\\left(\\dfrac{1}{a} - \\dfrac{1}{b}\\right)}$."
    },
    {
      "id": "phy-19-043",
      "type": "problem",
      "subtopic": "19.2",
      "q": "A wire of resistance $R$ is bent into a circle. Two points on the circumference subtend angle $\\theta$ (in radians) at the center. Find the equivalent resistance between these two points.",
      "a": "The two arcs have resistances $R_1 = R\\dfrac{\\theta}{2\\pi}$ and $R_2 = R\\left(1 - \\dfrac{\\theta}{2\\pi}\\right)$ in parallel:\n$$R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2} = R\\frac{\\theta}{2\\pi}\\left(1 - \\frac{\\theta}{2\\pi}\\right)$$\n- At $\\theta = \\pi$ (diameter): $R_{\\text{eq}} = R/4$. At $\\theta = \\pi/2$: $R_{\\text{eq}} = 3R/16$."
    },
    {
      "id": "phy-19-044",
      "type": "problem",
      "subtopic": "19.2",
      "q": "Two wires of the same material have lengths in the ratio $4:3$ and radii in the ratio $2:3$. If connected in **parallel** across a battery, find the ratio of currents $I_1 / I_2$.",
      "a": "Since $R = \\rho L / (\\pi r^2)$:\n$$\\frac{R_1}{R_2} = \\left(\\frac{L_1}{L_2}\\right)\\left(\\frac{r_2}{r_1}\\right)^2 = \\left(\\frac{4}{3}\\right)\\left(\\frac{3}{2}\\right)^2 = \\frac{4}{3}\\cdot\\frac{9}{4} = 3$$\nIn parallel, $I \\propto 1/R \\implies \\dfrac{I_1}{I_2} = \\dfrac{R_2}{R_1} = \\mathbf{\\dfrac{1}{3}}$."
    },
    {
      "id": "phy-19-045",
      "type": "formula",
      "subtopic": "19.3",
      "q": "Write the **terminal potential difference $V$** of a cell (emf $E$, internal resistance $r$) during **discharging**, **charging**, **open circuit**, and **short circuit**, plus the **Maximum Power Transfer Theorem**.",
      "a": "- **Discharging (current leaving $+$):** $V = E - Ir = \\dfrac{ER}{R + r} < E$.\n- **Charging (current forced into $+$):** $V = E + Ir > E$.\n- **Open circuit ($I = 0$):** $V = E$.\n- **Short circuit ($R = 0$):** $V = 0$, $I_{\\text{sc}} = E/r$.\n- **Maximum Power Transfer:** Power $P = \\dfrac{E^2 R}{(R+r)^2}$ is maximum when **$R = r$**, giving:\n$$P_{\\max} = \\frac{E^2}{4r}, \\qquad \\text{efficiency } \\eta = \\frac{R}{R+r} = 50\\%$$",
      "trap": "Internal resistance is $r = R\\left(\\dfrac{E}{V} - 1\\right)$. On a $V$ vs $I$ graph, the $y$-intercept is $E$ and the slope is **$-r$**!",
      "diagramSvg": "<svg viewBox=\"0 0 430 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cell Terminal Voltage vs Current and Maximum Power Transfer\">\n  <line x1=\"35\" y1=\"130\" x2=\"195\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n  <line x1=\"35\" y1=\"22\" x2=\"35\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n  <line x1=\"35\" y1=\"36\" x2=\"178\" y2=\"130\" stroke=\"#f59e0b\" stroke-width=\"2.4\"/>\n  <text x=\"27\" y=\"40\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">E</text>\n  <text x=\"178\" y=\"145\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#f59e0b\">E/r</text>\n  <text x=\"115\" y=\"150\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Current I →</text>\n  <text x=\"14\" y=\"80\" font-size=\"9.5\" fill=\"currentColor\" transform=\"rotate(-90 14,80)\">V</text>\n  <text x=\"118\" y=\"64\" font-size=\"9.5\" font-weight=\"700\" fill=\"#f59e0b\">slope = −r</text>\n  <text x=\"118\" y=\"78\" font-size=\"9\" fill=\"currentColor\">V = E − Ir</text>\n  <line x1=\"245\" y1=\"130\" x2=\"412\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n  <line x1=\"245\" y1=\"22\" x2=\"245\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n  <path d=\"M 245,130 Q 278,24 305,34 T 405,98\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.4\"/>\n  <line x1=\"295\" y1=\"32\" x2=\"295\" y2=\"130\" stroke=\"#10b981\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/>\n  <circle cx=\"295\" cy=\"32\" r=\"3.5\" fill=\"#10b981\"/>\n  <text x=\"295\" y=\"145\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">R = r</text>\n  <text x=\"348\" y=\"34\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">P_max = E²/4r</text>\n  <text x=\"348\" y=\"48\" font-size=\"9\" fill=\"currentColor\">(η = 50%)</text>\n  <text x=\"372\" y=\"145\" font-size=\"9.5\" fill=\"currentColor\">Load R →</text>\n  <text x=\"232\" y=\"80\" font-size=\"9.5\" fill=\"currentColor\" transform=\"rotate(-90 232,80)\">P</text>\n</svg>"
    },
    {
      "id": "phy-19-046",
      "type": "formula",
      "subtopic": "19.3",
      "q": "Write the **equivalent EMF $E_{\\text{eq}}$** and **equivalent internal resistance $r_{\\text{eq}}$** for cells in **series**, **parallel**, and **mixed ($m$ rows of $n$ cells)**.",
      "a": "- **Series:** $E_{\\text{eq}} = \\sum \\pm E_i$, $r_{\\text{eq}} = \\sum r_i$.\n  - If $k$ out of $n$ identical cells are reversed: $E_{\\text{eq}} = (n - 2k)E$, $r_{\\text{eq}} = nr$!\n- **Parallel (2 cells):**\n$$E_{\\text{eq}} = \\frac{\\dfrac{E_1}{r_1} \\pm \\dfrac{E_2}{r_2}}{\\dfrac{1}{r_1} + \\dfrac{1}{r_2}} = \\frac{E_1 r_2 \\pm E_2 r_1}{r_1 + r_2}, \\qquad r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}$$\n- **Mixed grouping ($m$ parallel rows, $n$ cells per row):** $I = \\dfrac{nE}{R + nr/m}$, maximum current when **$R = \\dfrac{nr}{m}$** (external $R$ equals total internal resistance!).",
      "trap": "Reversing **1** cell out of $n$ in series reduces net EMF by **$2E$** (not $E$!), while $r_{\\text{eq}}$ stays $nr$!"
    },
    {
      "id": "phy-19-047",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 30 Jan 2024 S1",
      "q": "Two cells are connected in **opposition** in a single loop: $E_1 = 8\\text{ V}, r_1 = 2\\,\\Omega$ and $E_2 = 2\\text{ V}, r_2 = 4\\,\\Omega$. Find the **terminal potential difference** of cell $E_2$.",
      "a": "Net EMF $= 8 - 2 = 6\\text{ V}$, total resistance $= 2 + 4 = 6\\,\\Omega \\implies I = 1\\text{ A}$.\n- Cell $E_2$ is being **charged** (current enters its $+$ terminal):\n$$V_2 = E_2 + I r_2 = 2 + (1)(4) = \\mathbf{6\\text{ V}}$$\n*(Check: $V_1 = E_1 - I r_1 = 8 - 1(2) = 6\\text{ V}$ — both cells share the exact same terminal PD!)*"
    },
    {
      "id": "phy-19-048",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "Eight identical cells (each $E = 5\\text{ V}, r = 0.2\\,\\Omega$) are connected in series in a **closed loop** (all aiding). What does an ideal voltmeter connected across **one** cell read?",
      "a": "Loop current $I = \\dfrac{8E}{8r} = \\dfrac{E}{r} = \\dfrac{5}{0.2} = 25\\text{ A}$.\nTerminal potential difference across any single cell:\n$$V = E - Ir = 5 - (25)(0.2) = \\mathbf{0\\text{ V}}$$",
      "trap": "In a closed loop of $N$ identical aiding cells, the terminal PD across **every** cell is **ZERO**! If 1 cell is reversed, $I = \\frac{(N-2)E}{Nr}$, so the reversed cell reads $E + Ir = \\frac{2(N-1)}{N}E$ and every normal cell reads $\\frac{2E}{N}$!"
    },
    {
      "id": "phy-19-049",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 8 Apr 2024 S1",
      "q": "A cell of EMF $3\\text{ V}$ and internal resistance $1\\,\\Omega$ is connected across two $4\\,\\Omega$ resistors in parallel. Find the terminal potential difference of the cell.",
      "a": "- External resistance $R = 4 \\parallel 4 = 2\\,\\Omega$.\n- Current $I = \\dfrac{3}{1 + 2} = 1\\text{ A}$.\n- Terminal PD: $V = E - Ir = 3 - (1)(1) = \\mathbf{2\\text{ V}}$."
    },
    {
      "id": "phy-19-050",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 22 Jan 2025 S1",
      "q": "Evaluate: **Statement I:** The equivalent EMF of two non-ideal batteries connected in parallel (same polarity) is smaller than either EMF. **Statement II:** Their equivalent internal resistance is smaller than either internal resistance.",
      "a": "- **Statement I is FALSE:** $E_{\\text{eq}} = \\dfrac{E_1 r_2 + E_2 r_1}{r_1 + r_2}$ is a **weighted average** that always lies **strictly between** $E_1$ and $E_2$.\n- **Statement II is TRUE:** $r_{\\text{eq}} = \\dfrac{r_1 r_2}{r_1 + r_2} < \\min(r_1, r_2)$."
    },
    {
      "id": "phy-19-051",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 3 Apr 2025 S2",
      "q": "Two cells ($1\\text{ V}, 2\\,\\Omega$ and $2\\text{ V}, 1\\,\\Omega$) are connected to an external $6\\,\\Omega$ resistor first in **series** (current $I_1$) and then in **parallel** (current $I_2$). Find the ratio $I_1 / I_2$.",
      "a": "- **Series:** $E_s = 1 + 2 = 3\\text{ V}, r_s = 3\\,\\Omega \\implies I_1 = \\dfrac{3}{3 + 6} = \\dfrac{1}{3}\\text{ A}$.\n- **Parallel:** $E_p = \\dfrac{1/2 + 2/1}{1/2 + 1/1} = \\dfrac{5}{3}\\text{ V}$, $r_p = \\dfrac{2}{3}\\,\\Omega \\implies I_2 = \\dfrac{5/3}{6 + 2/3} = \\dfrac{5}{20} = \\dfrac{1}{4}\\text{ A}$.\n- Ratio: $\\dfrac{I_1}{I_2} = \\dfrac{1/3}{1/4} = \\mathbf{\\dfrac{4}{3}}$."
    },
    {
      "id": "phy-19-052",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 21 Jan 2026 S2",
      "q": "A battery of EMF $E$ and internal resistance $r$ is connected across a variable load $R$. For what value of $R$ is the power consumed in $R$ maximum?",
      "a": "**$R = r$** (Maximum Power Transfer Theorem).\n- Proof: $P = \\dfrac{E^2 R}{(R+r)^2} \\implies \\dfrac{dP}{dR} = 0 \\iff R = r$, giving $P_{\\max} = \\dfrac{E^2}{4r}$."
    },
    {
      "id": "phy-19-053",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 28 Jan 2026 S1",
      "q": "Two identical cells (each $E, r$) send the **same current** through an external $6\\,\\Omega$ resistor whether connected in **series** or in **parallel**. Find $r$.",
      "a": "Equate $I_{\\text{series}} = I_{\\text{parallel}}$:\n$$\\frac{2E}{2r + 6} = \\frac{E}{r/2 + 6} \\implies 2\\left(\\frac{r}{2} + 6\\right) = 2r + 6 \\implies r + 12 = 2r + 6 \\implies r = \\mathbf{6\\,\\Omega}$$\n- **Shortcut:** For $n$ identical cells, $I_{\\text{series}} = I_{\\text{parallel}} \\iff r = R$!"
    },
    {
      "id": "phy-19-054",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 5 Apr 2026 S2",
      "q": "A cell sends $0.25\\text{ A}$ through a $5\\,\\Omega$ resistor and $0.5\\text{ A}$ through a $2\\,\\Omega$ resistor. Find the internal resistance $r$ of the cell.",
      "a": "Equating $E = I(R + r)$ for both cases:\n$$0.25(5 + r) = 0.5(2 + r) \\implies 1.25 + 0.25r = 1.0 + 0.5r \\implies 0.25r = 0.25 \\implies r = \\mathbf{1\\,\\Omega}$$"
    },
    {
      "id": "phy-19-055",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 6 Apr 2026 S2",
      "q": "Two cells ($1\\text{ V}, 2\\,\\Omega$ and $2\\text{ V}, 1\\,\\Omega$) in parallel send $1\\text{ A}$ through an external resistor $R$. If the polarity of one cell is **reversed**, find the new current through $R$.",
      "a": "1. Original parallel: $E_{\\text{eq}} = \\dfrac{5}{3}\\text{ V}, r_{\\text{eq}} = \\dfrac{2}{3}\\,\\Omega$. From $I = 1\\text{ A}$: $R + \\frac{2}{3} = \\frac{5}{3} \\implies R = 1\\,\\Omega$.\n2. Reversing the $1\\text{ V}$ cell: $E'_{\\text{eq}} = \\dfrac{2/1 - 1/2}{1/1 + 1/2} = \\dfrac{3/2}{3/2} = 1\\text{ V}$ ($r_{\\text{eq}} = \\frac{2}{3}\\,\\Omega$ unchanged).\n3. New current: $I' = \\dfrac{1}{1 + 2/3} = \\mathbf{\\dfrac{3}{5}\\text{ A} = 0.6\\text{ A}}$."
    },
    {
      "id": "phy-19-056",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "A cell's terminal voltage balances a potentiometer at $\\ell_1 = 500\\text{ cm}$ when shunted with $R_1 = 10\\,\\Omega$, and at $\\ell_2 = 400\\text{ cm}$ when shunted with $R_2 = 1\\,\\Omega$. Find internal resistance $r$.",
      "a": "Since balance length $\\ell \\propto V = \\dfrac{ER}{R+r}$:\n$$\\frac{\\ell_1}{\\ell_2} = \\frac{R_1(R_2 + r)}{R_2(R_1 + r)} \\implies \\frac{5}{4} = \\frac{10(1 + r)}{1(10 + r)} \\implies 50 + 5r = 40 + 40r \\implies r = \\frac{10}{35} = \\mathbf{\\frac{2}{7}\\,\\Omega \\approx 0.29\\,\\Omega}$$\n*(Note: Even though Potentiometer was trimmed from NTA's core list, NTA tested this terminal-voltage ratio twice in 2024 & 2026!)*"
    },
    {
      "id": "phy-19-057",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 28 Jan 2026 S1",
      "q": "A cell shunted with $4\\,\\Omega$ balances a potentiometer at $120\\text{ cm}$; shunted with $12\\,\\Omega$ it balances at $180\\text{ cm}$. Find its internal resistance $r$.",
      "a": "$$\\frac{V_2}{V_1} = \\frac{180}{120} = \\frac{3}{2} = \\frac{12/(12 + r)}{4/(4 + r)} = \\frac{3(4 + r)}{12 + r}$$\nCancel 3: $2(4 + r) = 12 + r \\implies r = \\mathbf{4\\,\\Omega}$."
    },
    {
      "id": "phy-19-058",
      "type": "problem",
      "subtopic": "19.3",
      "q": "Two cells of the same EMF $E$ and internal resistances $r_1, r_2$ ($r_1 > r_2$) are connected in series with external resistance $R$. Find $R$ such that the terminal PD across the **first cell is zero**. (NCERT Exemplar Q25)",
      "a": "Current $I = \\dfrac{2E}{R + r_1 + r_2}$.\nSet $V_1 = E - I r_1 = 0$:\n$$E = \\frac{2E r_1}{R + r_1 + r_2} \\implies R + r_1 + r_2 = 2r_1 \\implies R = \\mathbf{r_1 - r_2}$$"
    },
    {
      "id": "phy-19-059",
      "type": "problem",
      "subtopic": "19.3",
      "q": "Two cells ($10\\text{ V}, 10\\,\\Omega$ and $2\\text{ V}, 5\\,\\Omega$) are connected in **parallel with opposite polarities** ($+$ of $10\\text{ V}$ to $-$ of $2\\text{ V}$). Find $E_{\\text{eq}}$ and $r_{\\text{eq}}$. (NCERT Exemplar Q28)",
      "a": "- **Effective internal resistance:** $r_{\\text{eq}} = \\dfrac{10 \\times 5}{10 + 5} = \\mathbf{\\dfrac{10}{3}\\,\\Omega}$.\n- **Effective EMF:**\n$$E_{\\text{eq}} = \\frac{\\frac{10}{10} - \\frac{2}{5}}{\\frac{1}{10} + \\frac{1}{5}} = \\frac{1 - 0.4}{0.3} = \\mathbf{2\\text{ V}}$$ (same polarity as the $10\\text{ V}$ cell)."
    },
    {
      "id": "phy-19-060",
      "type": "problem",
      "subtopic": "19.3",
      "q": "A set of $n$ equal resistors $R$ in series with a battery (EMF $E$, internal resistance $R$) gives current $I$. Connected in parallel to the same battery, current increases **10 times**. Find $n$. (NCERT Exemplar Q22)",
      "a": "- Series: $I_s = \\dfrac{E}{nR + R} = \\dfrac{E}{(n+1)R}$.\n- Parallel: $I_p = \\dfrac{E}{R/n + R} = \\dfrac{nE}{(n+1)R}$.\n- Ratio: $\\dfrac{I_p}{I_s} = n = \\mathbf{10}$."
    },
    {
      "id": "phy-19-061",
      "type": "concept",
      "subtopic": "19.3",
      "q": "When does a battery supply **nearly constant current** vs. **nearly constant voltage** to a variable load $R$?",
      "a": "- **Constant-voltage source:** Internal resistance $r \\ll R$ ($V = \\frac{ER}{R+r} \\approx E$).\n- **Constant-current source:** Internal resistance $r \\gg R$ ($I = \\frac{E}{R+r} \\approx \\frac{E}{r}$)."
    },
    {
      "id": "phy-19-062",
      "type": "problem",
      "subtopic": "19.3",
      "q": "A battery gives the **same power** to two different external resistors $R_1$ and $R_2$. Express its internal resistance $r$ in terms of $R_1$ and $R_2$.",
      "a": "Equating $\\dfrac{E^2 R_1}{(R_1 + r)^2} = \\dfrac{E^2 R_2}{(R_2 + r)^2}$ and taking square roots:\n$$\\sqrt{R_1}(R_2 + r) = \\sqrt{R_2}(R_1 + r) \\implies r = \\mathbf{\\sqrt{R_1 R_2}}$$\n- **Shortcut:** Internal resistance is the **geometric mean** of $R_1$ and $R_2$!"
    },
    {
      "id": "phy-19-063",
      "type": "problem",
      "subtopic": "19.3",
      "pyq": "JEE Main 22 Jan 2025 S1",
      "q": "The sliding contact of a $1\\,\\Omega$ potentiometer wire is at its midpoint, connected to an external $2\\,\\Omega$ resistor in parallel with the upper half, powered by a $0.9\\text{ V}$ ideal battery. Find the total circuit current.",
      "a": "- Upper half ($0.5\\,\\Omega$) in parallel with $2\\,\\Omega$: $R_{\\text{top}} = \\dfrac{0.5 \\times 2}{0.5 + 2} = 0.4\\,\\Omega$.\n- Plus lower half ($0.5\\,\\Omega$) in series: $R_{\\text{eq}} = 0.4 + 0.5 = 0.9\\,\\Omega$.\n- Current: $I = \\dfrac{0.9\\text{ V}}{0.9\\,\\Omega} = \\mathbf{1.0\\text{ A}}$."
    },
    {
      "id": "phy-19-064",
      "type": "concept",
      "subtopic": "19.3",
      "q": "How does a cell's **internal resistance $r$** depend on electrolyte temperature, plate separation $d$, and immersed plate area $A$?",
      "a": "- **Directly proportional** to plate separation $d$ and electrolyte concentration.\n- **Inversely proportional** to immersed plate area $A$ and **temperature** (higher $T$ lowers electrolyte viscosity $\\implies$ ions move faster $\\implies r$ **decreases**!)."
    },
    {
      "id": "phy-19-065",
      "type": "concept",
      "subtopic": "19.4",
      "q": "State **Kirchhoff's Junction Rule (KCL)** and **Loop Rule (KVL)**, and identify the exact conservation law behind each. (NCERT Exemplar Q7, Q12)",
      "a": "- **KCL (Junction Rule):** $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ — reflects **conservation of electric charge** (no charge accumulates at a steady-state junction).\n- **KVL (Loop Rule):** $\\sum \\Delta V = 0$ around any closed loop — reflects **conservation of energy** (electrostatic field is conservative).\n- **Exemplar Trap:** Electron **momentum is NOT conserved** across a junction because surface charges exert local forces that redirect carriers!"
    },
    {
      "id": "phy-19-066",
      "type": "formula",
      "subtopic": "19.4",
      "q": "Write the **Nodal Analysis** shortcut equation for a central node $O$ connected to $n$ branches with voltages $V_1, V_2, \\dots, V_n$ and resistances $R_1, R_2, \\dots, R_n$.",
      "a": "By KCL ($\\sum \\frac{V_O - V_i}{R_i} = 0$):\n$$V_O = \\frac{\\dfrac{V_1}{R_1} + \\dfrac{V_2}{R_2} + \\dots + \\dfrac{V_n}{R_n}}{\\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots + \\dfrac{1}{R_n}}$$\n- **Pro Tip:** Ground ($0\\text{ V}$) the node with the most connections — Nodal Analysis solves 90% of JEE multi-loop circuits in 2 lines without messy simultaneous loop equations!"
    },
    {
      "id": "phy-19-067",
      "type": "formula",
      "subtopic": "19.4",
      "q": "Write the **Joule heating / Electrical Power** formulas and the **Series vs. Parallel Bulb** power rules.",
      "a": "- **Power:** $P = VI = I^2 R = \\dfrac{V^2}{R}$; Heat $H = \\int I^2 R\\,dt$.\n- **Bulb rated $(V_{\\text{rated}}, P_{\\text{rated}})$:** Its fixed resistance is $R = \\dfrac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$ (lower wattage bulb has **higher** resistance!).\n- **In SERIES across $V_{\\text{rated}}$:** $\\dfrac{1}{P_{\\text{eq}}} = \\dfrac{1}{P_1} + \\dfrac{1}{P_2}$ (lower wattage bulb glows **brighter** because $P = I^2 R \\propto R$!).\n- **In PARALLEL across $V_{\\text{rated}}$:** $P_{\\text{eq}} = P_1 + P_2$ (higher wattage bulb glows **brighter** because $P = V^2/R \\propto 1/R$!).",
      "trap": "In **series**, the **40 W** bulb glows brighter than the **100 W** bulb (and fuses first)! In **parallel**, the **100 W** bulb glows brighter."
    },
    {
      "id": "phy-19-068",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 27 Jan 2024 S2",
      "q": "Three voltmeters with **different** internal resistances are connected so that $V_1$ and $V_2$ are in series with each other, and $V_3$ is in parallel across the entire $(V_1 + V_2)$ branch. Relate their readings $V_1, V_2, V_3$.",
      "a": "**$V_1 + V_2 = V_3$.**\n- Regardless of their different internal resistances, KVL around the loop enforces that the sum of potential drops across $V_1$ and $V_2$ equals the potential difference across the parallel branch $V_3$!"
    },
    {
      "id": "phy-19-069",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 30 Jan 2024 S2",
      "q": "A wire of resistance $R$ dissipates power $W$ across a supply $V$. If it is cut into **two equal halves** and connected in **parallel** across the same supply $V$, find the new power dissipation.",
      "a": "Each half has resistance $R/2$; in parallel, $R_{\\text{eq}} = R/4$.\n$$P' = \\frac{V^2}{R/4} = 4\\left(\\frac{V^2}{R}\\right) = \\mathbf{4W}$$"
    },
    {
      "id": "phy-19-070",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 31 Jan 2024 S2",
      "q": "By what percentage does the illumination (power) of a lamp decrease if the current drops by **20%** (assuming constant resistance)?",
      "a": "Since $P = I^2 R \\propto I^2$, $I' = 0.8I \\implies P' = (0.8)^2 P = 0.64 P$.\nPercentage decrease $= (1 - 0.64) \\times 100\\% = \\mathbf{36\\%}$.",
      "trap": "Do NOT double 20% to get 40%! The $2\\Delta I/I$ approximation fails for large drops like 20%."
    },
    {
      "id": "phy-19-071",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 2 Apr 2025 S1",
      "q": "A mobile phone battery is rated **$4.2\\text{ V}, 5800\\text{ mAh}$**. Calculate the total electrical energy stored when fully charged.",
      "a": "Total charge $Q = 5.8\\text{ A} \\times 3600\\text{ s} = 20880\\text{ C}$.\n$$E = V Q = 4.2 \\times 20880 = 87696\\text{ J} \\approx \\mathbf{87.7\\text{ kJ}}$$"
    },
    {
      "id": "phy-19-072",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 4 Apr 2025 S2",
      "q": "$n$ identical electric bulbs, each rated to draw power $p$ independently from the mains, are joined in **series** across the same mains. Find the total power drawn.",
      "a": "Each bulb has resistance $R = V^2/p$. In series, $R_{\\text{eq}} = nR$:\n$$P_{\\text{total}} = \\frac{V^2}{nR} = \\mathbf{\\frac{p}{n}}$$"
    },
    {
      "id": "phy-19-073",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 2 Apr 2026 S2",
      "q": "Two resistors $200\\,\\Omega$ and $400\\,\\Omega$ are in series across $100\\text{ V}$. A bulb rated **$200\\text{ V}, 100\\text{ W}$** is connected in parallel across the $400\\,\\Omega$ resistor. Find the potential drop across the bulb.",
      "a": "1. Bulb resistance: $R_b = \\dfrac{V^2}{P} = \\dfrac{200^2}{100} = 400\\,\\Omega$.\n2. Parallel combination: $400 \\parallel 400 = 200\\,\\Omega$.\n3. Voltage divider ($200\\,\\Omega$ in series with $200\\,\\Omega$ across $100\\text{ V}$): $V_{\\text{bulb}} = \\mathbf{50\\text{ V}}$."
    },
    {
      "id": "phy-19-074",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "A $10\\text{ V}$ battery feeds a $2\\,\\Omega$ resistor, then a parallel pair of two $4\\,\\Omega$ resistors, then a $1\\,\\Omega$ resistor in series. Find the current through one of the $4\\,\\Omega$ resistors.",
      "a": "- $R_{\\text{eq}} = 2 + (4 \\parallel 4) + 1 = 2 + 2 + 1 = 5\\,\\Omega$.\n- Total current $I = 10 / 5 = 2\\text{ A}$.\n- Splits equally between the two $4\\,\\Omega$ branches: $i = \\mathbf{1\\text{ A}}$."
    },
    {
      "id": "phy-19-075",
      "type": "problem",
      "subtopic": "19.4",
      "pyq": "JEE Main 30 Jan 2024 S1",
      "q": "In a potential divider of total resistance $4000\\,\\Omega$ connected across $4\\text{ V}$, the output $V_0$ is tapped across a $500\\,\\Omega$ resistor. Find $V_0$.",
      "a": "Current $I = \\dfrac{4\\text{ V}}{4000\\,\\Omega} = 1\\text{ mA}$.\n$$V_0 = I R_{\\text{out}} = (10^{-3}\\text{ A})(500\\,\\Omega) = \\mathbf{0.5\\text{ V}}$$"
    },
    {
      "id": "phy-19-076",
      "type": "concept",
      "subtopic": "19.4",
      "q": "Why is electric power transmitted over long distances at **very high voltage**? (NCERT Exemplar Q18)",
      "a": "To deliver power $P$ at voltage $V$ through cables of resistance $R_c$, current is $I = P/V$, so cable heating loss is:\n$$P_{\\text{loss}} = I^2 R_c = \\frac{P^2 R_c}{V^2} \\propto \\frac{1}{V^2}$$\nStepping up $V$ by $10\\times$ slashes transmission heat loss by **$100\\times$**!"
    },
    {
      "id": "phy-19-077",
      "type": "problem",
      "subtopic": "19.4",
      "q": "Two bulbs rated $220\\text{ V}, 60\\text{ W}$ and $220\\text{ V}, 100\\text{ W}$ are connected in **series** across a $220\\text{ V}$ mains. Find the total power consumed and which bulb glows brighter.",
      "a": "$$P_{\\text{eq}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{60 \\times 100}{60 + 100} = \\mathbf{37.5\\text{ W}}$$\nThe **$60\\text{ W}$ bulb** has higher resistance and therefore dissipates more power ($I^2 R$) and glows **brighter**!"
    },
    {
      "id": "phy-19-078",
      "type": "problem",
      "subtopic": "19.4",
      "q": "Two electric heaters take times $t_1$ and $t_2$ individually to boil the same kettle of water across the same mains $V$. Find the boiling time when connected in (a) **series**, and (b) **parallel**.",
      "a": "Since heat $H = \\frac{V^2}{R}t$ is fixed, $t \\propto R$:\n- **Series ($R_s = R_1 + R_2$):** $t_s = t_1 + t_2$.\n- **Parallel ($\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$):** $\\dfrac{1}{t_p} = \\dfrac{1}{t_1} + \\dfrac{1}{t_2} \\implies t_p = \\dfrac{t_1 t_2}{t_1 + t_2}$."
    },
    {
      "id": "phy-19-079",
      "type": "concept",
      "subtopic": "19.4",
      "q": "If all EMFs and all resistances in a linear DC circuit are multiplied by $n$, how do the **branch currents** and **power dissipation** change? (NCERT Exemplar Q27)",
      "a": "- **Branch currents $I$:** **Unchanged** (both numerator $E$ and denominator $R$ scale by $n$).\n- **Node voltages $V$:** Scale by **$n$**.\n- **Power dissipation $P = I^2 R$:** Scales by **$n$**."
    },
    {
      "id": "phy-19-080",
      "type": "concept",
      "subtopic": "19.4",
      "q": "What is the **commercial unit of electrical energy** (1 unit / 1 kWh) in Joules?",
      "a": "$$1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = \\mathbf{3.6 \\times 10^6\\text{ J}}$$"
    },
    {
      "id": "phy-19-081",
      "type": "formula",
      "subtopic": "19.4",
      "q": "Write the **Current Divider** and **Voltage Divider** shortcuts for two resistors $R_1, R_2$.",
      "a": "- **Current Divider (parallel $R_1 \\parallel R_2$, total $I$):**\n$$I_1 = I\\left(\\frac{R_2}{R_1 + R_2}\\right), \\qquad I_2 = I\\left(\\frac{R_1}{R_1 + R_2}\\right)$$\n- **Voltage Divider (series $R_1 + R_2$, total $V$):**\n$$V_1 = V\\left(\\frac{R_1}{R_1 + R_2}\\right), \\qquad V_2 = V\\left(\\frac{R_2}{R_1 + R_2}\\right)$$"
    },
    {
      "id": "phy-19-082",
      "type": "problem",
      "subtopic": "19.4",
      "q": "A current $I = I_0(1 - t/T)$ flows through a resistor $R$ from $t = 0$ to $t = T$. Find the total **heat dissipated**.",
      "a": "$$H = \\int_0^T I_0^2\\left(1 - \\frac{t}{T}\\right)^2 R\\,dt = I_0^2 R \\left[-\\frac{T}{3}\\left(1 - \\frac{t}{T}\\right)^3\\right]_0^T = \\mathbf{\\frac{1}{3}I_0^2 R T}$$",
      "trap": "Never use $I_{\\text{avg}}^2 R T = \\frac{1}{4}I_0^2 R T$ for time-varying current — always integrate $I^2(t)$ (or use $I_{\\text{rms}}^2 R T$)!"
    },
    {
      "id": "phy-19-083",
      "type": "formula",
      "subtopic": "19.5",
      "q": "State the **Balanced Wheatstone Bridge** condition and the **Metre Bridge** formula, plus how to minimise experimental error.",
      "a": "- **Balanced Wheatstone Bridge ($I_G = 0$):**\n$$\\frac{P}{Q} = \\frac{R}{S} \\iff P S = Q R$$\n- **Metre Bridge ($100\\text{ cm}$ uniform wire, null point at $\\ell\\text{ cm}$ from left):**\n$$\\frac{R_{\\text{left}}}{S_{\\text{right}}} = \\frac{\\ell}{100 - \\ell}$$\n- **Minimum error condition (NCERT Exemplar Q3):** Choose known resistance $S \\approx R$ so the null point lies near **$\\ell = 50\\text{ cm}$** (fractional error $\\frac{\\Delta R}{R} = \\frac{100\\,\\Delta\\ell}{\\ell(100-\\ell)}$ is minimised at $\\ell = 50\\text{ cm}$!).\n- **End corrections $e_1, e_2$:** $\\dfrac{R}{S} = \\dfrac{\\ell + e_1}{100 - \\ell + e_2}$.",
      "trap": "In a balanced bridge, **swapping the battery and galvanometer** does NOT disturb the null point! Also, changing the wire's resistance-per-cm leaves $\\ell$ **unchanged**!",
      "diagramSvg": "<svg viewBox=\"0 0 430 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Metre Bridge Balanced Wheatstone Circuit\">\n  <rect x=\"45\" y=\"25\" width=\"340\" height=\"8\" fill=\"#f59e0b\" opacity=\"0.35\"/>\n  <rect x=\"95\" y=\"20\" width=\"52\" height=\"18\" rx=\"3\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n  <text x=\"121\" y=\"33\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">R (Left)</text>\n  <rect x=\"283\" y=\"20\" width=\"52\" height=\"18\" rx=\"3\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n  <text x=\"309\" y=\"33\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#3b82f6\">S (Right)</text>\n  <line x1=\"45\" y1=\"33\" x2=\"45\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <line x1=\"385\" y1=\"33\" x2=\"385\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <line x1=\"45\" y1=\"115\" x2=\"385\" y2=\"115\" stroke=\"#10b981\" stroke-width=\"3\"/>\n  <circle cx=\"215\" cy=\"29\" r=\"3.5\" fill=\"currentColor\"/>\n  <line x1=\"215\" y1=\"33\" x2=\"215\" y2=\"62\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n  <circle cx=\"215\" cy=\"74\" r=\"12\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.8\"/>\n  <text x=\"215\" y=\"78\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#ef4444\">G</text>\n  <line x1=\"215\" y1=\"86\" x2=\"180\" y2=\"115\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <polygon points=\"180,115 176,107 185,109\" fill=\"#ef4444\"/>\n  <text x=\"112\" y=\"132\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">ℓ (cm)</text>\n  <text x=\"282\" y=\"132\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">100 − ℓ (cm)</text>\n  <text x=\"215\" y=\"152\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">Null point (I_G = 0):  R / S = ℓ / (100 − ℓ)  ·  Best accuracy at ℓ ≈ 50 cm</text>\n</svg>"
    },
    {
      "id": "phy-19-084",
      "type": "concept",
      "subtopic": "19.5",
      "q": "Why does a Wheatstone bridge become **less accurate** when very large ratio-arm resistances ($1000\\,\\Omega, 500\\,\\Omega$) are used instead of moderate ones ($10\\,\\Omega, 5\\,\\Omega$)? (NCERT Exemplar Q10)",
      "a": "- Very large arm resistances make the **currents feeble**, reducing galvanometer sensitivity and making the exact null point hard to detect.\n- Maximum sensitivity occurs when all four arms are of the **same order of magnitude** ($P \\approx Q \\approx R \\approx S$)."
    },
    {
      "id": "phy-19-085",
      "type": "concept",
      "subtopic": "19.5",
      "q": "In a Metre Bridge balanced at point $D$, what direction does current flow through the galvanometer if the jockey is touched to the **right of $D$**? (NCERT Exemplar Q11)",
      "a": "Touching to the right of $D$ increases the length (and potential drop) from left end $A$ to jockey $J$, lowering $V_J$ below $V_B$. Hence current flows **from upper node $B$ to the wire ($J$) through the galvanometer**."
    },
    {
      "id": "phy-19-086",
      "type": "problem",
      "subtopic": "19.5",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "A wire of length $10\\text{ cm}$ and radius $\\sqrt{7}\\times 10^{-4}\\text{ m}$ is in the right gap of a metre bridge, with $4.5\\,\\Omega$ in the left gap. Null point is at $60\\text{ cm}$ from the left. Find the wire's resistivity ($\\pi = 22/7$).",
      "a": "1. Balance: $\\dfrac{4.5}{R} = \\dfrac{60}{40} = \\dfrac{3}{2} \\implies R = 3\\,\\Omega$.\n2. Area $A = \\dfrac{22}{7}(\\sqrt{7}\\times 10^{-4})^2 = 22\\times 10^{-8}\\text{ m}^2$.\n3. Resistivity:\n$$\\rho = \\frac{R A}{L} = \\frac{3 \\times 22\\times 10^{-8}}{0.1} = \\mathbf{66 \\times 10^{-7}\\,\\Omega\\cdot\\text{m}}$$"
    },
    {
      "id": "phy-19-087",
      "type": "problem",
      "subtopic": "19.5",
      "pyq": "JEE Main 31 Jan 2024 S2",
      "q": "A metre bridge with wire resistance $r$ per cm balances at $40\\text{ cm}$ with $X$ in the left gap and $25\\,\\Omega$ in the right gap. If the wire is replaced by one with resistance $2r$ per cm, find the new balance length.",
      "a": "**$40\\text{ cm}$ (unchanged).**\n- Resistance per unit length cancels out in $\\dfrac{X}{25} = \\dfrac{\\ell r}{(100-\\ell)r} = \\dfrac{\\ell}{100-\\ell}$."
    },
    {
      "id": "phy-19-088",
      "type": "problem",
      "subtopic": "19.5",
      "pyq": "JEE Main 1 Feb 2024 S2",
      "q": "In a metre bridge with $2\\,\\Omega$ in the left gap and unknown $X$ in the right gap, the null point is at $40\\text{ cm}$. When $X$ is shunted in parallel with $2\\,\\Omega$, by how much does the null point shift?",
      "a": "1. Initially: $\\dfrac{2}{X} = \\dfrac{40}{60} \\implies X = 3\\,\\Omega$.\n2. Shunted right gap: $R_2' = 3 \\parallel 2 = 1.2\\,\\Omega$.\n3. New null point: $\\dfrac{2}{1.2} = \\dfrac{\\ell'}{100 - \\ell'} \\implies \\ell' = \\dfrac{200}{3.2} = 62.5\\text{ cm}$.\n4. Shift $= 62.5 - 40 = \\mathbf{22.5\\text{ cm}}$."
    },
    {
      "id": "phy-19-089",
      "type": "problem",
      "subtopic": "19.5",
      "pyq": "JEE Main 22 Jan 2026 S1",
      "q": "A metre bridge with $R_1$ (left) and $R_2$ (right) balances at $40\\text{ cm}$. Connecting $16\\,\\Omega$ in parallel with $R_2$ moves the null point to $50\\text{ cm}$. Find $R_1$ and $R_2$.",
      "a": "1. Initially: $\\dfrac{R_1}{R_2} = \\dfrac{40}{60} = \\dfrac{2}{3} \\implies R_1 = \\dfrac{2}{3}R_2$.\n2. At $50\\text{ cm}$: $R_1 = \\dfrac{16 R_2}{16 + R_2} \\implies \\dfrac{2}{3} = \\dfrac{16}{16 + R_2} \\implies 16 + R_2 = 24 \\implies \\mathbf{R_2 = 8\\,\\Omega}$.\n3. Thus $\\mathbf{R_1 = \\dfrac{16}{3}\\,\\Omega}$."
    },
    {
      "id": "phy-19-090",
      "type": "problem",
      "subtopic": "19.5",
      "pyq": "JEE Main 24 Jan 2026 S1",
      "q": "Resistors $2\\,\\Omega$ (left) and $3\\,\\Omega$ (right) are in a metre bridge. Shunting the $3\\,\\Omega$ resistor with an unknown $X$ shifts the null point by $22.5\\text{ cm}$ toward the right end. Find $X$.",
      "a": "1. Initial null point: $\\dfrac{2}{3} = \\dfrac{\\ell}{100-\\ell} \\implies \\ell = 40\\text{ cm}$.\n2. New null point: $\\ell' = 40 + 22.5 = 62.5\\text{ cm}$, so $\\dfrac{2}{R'} = \\dfrac{62.5}{37.5} = \\dfrac{5}{3} \\implies R' = 1.2\\,\\Omega$.\n3. $\\dfrac{3X}{3 + X} = 1.2 \\implies 3X = 3.6 + 1.2X \\implies X = \\mathbf{2\\,\\Omega}$."
    },
    {
      "id": "phy-19-091",
      "type": "problem",
      "subtopic": "19.5",
      "pyq": "JEE Main 24 Jan 2026 S2",
      "q": "In a metre bridge with $2\\,\\Omega$ (left) and $3\\,\\Omega$ (right), connecting an unknown $x$ in parallel with $3\\,\\Omega$ shifts the null point by **$10\\text{ cm}$ to the right**. Find $x$.",
      "a": "1. Initial $\\ell = 40\\text{ cm}$; new $\\ell' = 50\\text{ cm}$.\n2. At $50\\text{ cm}$, right gap must equal $2\\,\\Omega$: $\\dfrac{3x}{3 + x} = 2 \\implies 3x = 6 + 2x \\implies x = \\mathbf{6\\,\\Omega}$."
    },
    {
      "id": "phy-19-092",
      "type": "problem",
      "subtopic": "19.5",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "A Wheatstone bridge has arms $AB = 12\\,\\Omega$, $BC = 0.5\\,\\Omega$, $AD = (6 + x)\\,\\Omega$, and $DC = 0.5\\,\\Omega$. Find $x$ for zero potential difference between $B$ and $D$.",
      "a": "Balanced bridge requires $\\dfrac{R_{AB}}{R_{BC}} = \\dfrac{R_{AD}}{R_{DC}}$:\n$$\\frac{12}{0.5} = \\frac{6 + x}{0.5} \\implies 6 + x = 12 \\implies x = \\mathbf{6\\,\\Omega}$$"
    },
    {
      "id": "phy-19-093",
      "type": "problem",
      "subtopic": "19.5",
      "q": "In a metre bridge, a student chooses $S = 100\\,\\Omega$ and gets null point at $\\ell = 2.9\\text{ cm}$. What value of $S$ should they switch to for **best accuracy**? (NCERT Exemplar Q3)",
      "a": "From $R/S = 2.9/97.1 \\approx 1/33$, the unknown resistance is $R \\approx 3\\,\\Omega$.\n- To bring the null point near **$50\\text{ cm}$** (minimum fractional error), change $S$ to **$3\\,\\Omega$**!"
    },
    {
      "id": "phy-19-094",
      "type": "concept",
      "subtopic": "19.5",
      "q": "Why are **thick copper strips** used to join the terminals and wire ends in a Metre Bridge? (NCERT Exemplar Q15)",
      "a": "Thick copper strips have **negligible resistance** compared to the alloy wire, minimising unwanted end resistance (end error) so the balance ratio depends purely on the measured wire lengths $\\ell$ and $100 - \\ell$."
    },
    {
      "id": "phy-19-095",
      "type": "problem",
      "subtopic": "19.5",
      "q": "In a metre bridge, the null point is at $40\\text{ cm}$ when $R$ and $S$ are in the left and right gaps. If $R$ and $S$ are **interchanged**, where does the new null point lie?",
      "a": "Interchanging $R$ and $S$ flips $\\ell$ and $100 - \\ell$, so the new null point is at $100 - 40 = \\mathbf{60\\text{ cm}}$ (a shift of $20\\text{ cm}$)."
    },
    {
      "id": "phy-19-096",
      "type": "concept",
      "subtopic": "19.5",
      "q": "What is the **main advantage of the null-point method** in a Wheatstone/Metre Bridge over ammeter-voltmeter measurement? (NCERT Exemplar Q14)",
      "a": "At the null point ($I_G = 0$), **zero current** flows through the galvanometer, so the **galvanometer's internal resistance** and battery internal resistance do **not affect** the balance condition at all!"
    },
    {
      "id": "phy-19-097",
      "type": "formula",
      "subtopic": "19.6",
      "q": "Write the formulas for converting a **Galvanometer ($G, I_g$)** into an **Ammeter (range $I$)** and a **Voltmeter (range $V$)**.",
      "a": "- **Ammeter (low resistance $S$ in PARALLEL):**\n$$S = \\frac{I_g G}{I - I_g} = \\frac{G}{n - 1} \\quad\\left(n = \\frac{I}{I_g}\\right), \\qquad R_A = \\frac{G S}{G + S} = \\frac{G}{n}$$\n- **Voltmeter (high resistance $R_s$ in SERIES):**\n$$R_s = \\frac{V}{I_g} - G = (n - 1)G \\quad\\left(n = \\frac{V}{V_g}\\right), \\qquad R_V = G + R_s = nG$$\n- **Ideal meters:** Ideal ammeter has $R_A = 0$; ideal voltmeter has $R_V = \\infty$.",
      "trap": "To increase an ammeter's range by $n\\times$, connect a **smaller** shunt in parallel (resistance drops by $n$). To increase a voltmeter's range by $n\\times$, add $(n-1)R_V$ in **series**!",
      "diagramSvg": "<svg viewBox=\"0 0 430 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Galvanometer Conversion to Ammeter and Voltmeter\">\n  <text x=\"105\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#10b981\">AMMETER (Low-R Shunt S)</text>\n  <line x1=\"20\" y1=\"75\" x2=\"55\" y2=\"75\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"55\" y1=\"45\" x2=\"55\" y2=\"105\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"155\" y1=\"45\" x2=\"155\" y2=\"105\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"155\" y1=\"75\" x2=\"190\" y2=\"75\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"55\" y1=\"45\" x2=\"90\" y2=\"45\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n  <circle cx=\"105\" cy=\"45\" r=\"13\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n  <text x=\"105\" y=\"49\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">G</text>\n  <line x1=\"120\" y1=\"45\" x2=\"155\" y2=\"45\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n  <line x1=\"55\" y1=\"105\" x2=\"80\" y2=\"105\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n  <rect x=\"80\" y=\"96\" width=\"50\" height=\"18\" rx=\"3\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <text x=\"105\" y=\"109\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">S</text>\n  <line x1=\"130\" y1=\"105\" x2=\"155\" y2=\"105\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n  <text x=\"105\" y=\"135\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">S = I_g G / (I − I_g)</text>\n  <text x=\"105\" y=\"149\" text-anchor=\"middle\" font-size=\"9\" fill=\"#10b981\">R_A = GS/(G+S) &lt; S</text>\n\n  <line x1=\"215\" y1=\"14\" x2=\"215\" y2=\"148\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4,3\" opacity=\"0.4\"/>\n\n  <text x=\"325\" y=\"18\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#3b82f6\">VOLTMETER (High-R Series R_s)</text>\n  <line x1=\"235\" y1=\"75\" x2=\"262\" y2=\"75\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <circle cx=\"276\" cy=\"75\" r=\"13\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n  <text x=\"276\" y=\"79\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">G</text>\n  <line x1=\"290\" y1=\"75\" x2=\"318\" y2=\"75\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <rect x=\"318\" y=\"65\" width=\"60\" height=\"20\" rx=\"3\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"1.8\"/>\n  <text x=\"348\" y=\"79\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#3b82f6\">R_s</text>\n  <line x1=\"378\" y1=\"75\" x2=\"410\" y2=\"75\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <text x=\"325\" y=\"135\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">R_s = (V / I_g) − G</text>\n  <text x=\"325\" y=\"149\" text-anchor=\"middle\" font-size=\"9\" fill=\"#3b82f6\">R_V = G + R_s (very high)</text>\n</svg>"
    },
    {
      "id": "phy-19-098",
      "type": "formula",
      "subtopic": "19.6",
      "q": "Write the **Current Sensitivity $S_I$**, **Voltage Sensitivity $S_V$**, and **Half-Deflection Method** formulas for a Moving Coil Galvanometer (MCG).",
      "a": "- **Current sensitivity:** $S_I = \\dfrac{\\theta}{I} = \\dfrac{N B A}{k}$ (where $k$ = torsional constant, dimensions $[M L^2 T^{-2}]$).\n- **Voltage sensitivity:** $S_V = \\dfrac{\\theta}{V} = \\dfrac{S_I}{R} = \\dfrac{N B A}{k R}$.\n- **Figure of merit $K$ (A/div):** $K = \\dfrac{1}{S_I} = \\dfrac{E}{(R + G)\\theta} \\implies \\dfrac{1}{\\theta} = \\dfrac{K}{E}R + \\dfrac{K}{E}G$.\n- **Half-deflection method:** With series box $R$ giving deflection $\\theta$ and shunt $S$ halving it to $\\theta/2$:\n$$G = \\frac{R S}{R - S} \\approx S \\quad (\\text{when } R \\gg S)$$",
      "trap": "**Doubling turns $N$** doubles $S_I$, but wire length & resistance $R$ also double $\\implies$ **$S_V$ remains UNCHANGED** (23 Jan 2025 S1)!"
    },
    {
      "id": "phy-19-099",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "Deflection in a moving coil galvanometer drops from $25$ divisions to $5$ divisions when a shunt of $24\\,\\Omega$ is connected. Find the galvanometer resistance $G$.",
      "a": "Galvanometer current falls to $\\dfrac{I_g}{I} = \\dfrac{5}{25} = \\dfrac{1}{5} = \\dfrac{S}{S + G}$:\n$$\\frac{24}{24 + G} = \\frac{1}{5} \\implies 24 + G = 120 \\implies G = \\mathbf{96\\,\\Omega}$$"
    },
    {
      "id": "phy-19-100",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "A galvanometer ($G = 10\\,\\Omega, I_g = 3\\text{ mA}$) is to be converted into an ammeter of range $8\\text{ A}$. Find the shunt resistance $S$.",
      "a": "$$S = \\frac{I_g G}{I - I_g} = \\frac{(3\\times 10^{-3})(10)}{8 - 0.003} \\approx \\frac{0.03}{8} = \\mathbf{3.75 \\times 10^{-3}\\,\\Omega}$$"
    },
    {
      "id": "phy-19-101",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 30 Jan 2024 S2",
      "q": "Resistors $100\\,\\Omega$ and $200\\,\\Omega$ are in series across an ideal $4\\text{ V}$ battery. A voltmeter connected across the $100\\,\\Omega$ resistor reads $1\\text{ V}$. Find the voltmeter resistance $R_v$.",
      "a": "1. Voltage across $200\\,\\Omega$ is $4 - 1 = 3\\text{ V} \\implies I = \\dfrac{3}{200} = 0.015\\text{ A}$.\n2. Effective resistance of $(100 \\parallel R_v)$ is $\\dfrac{1\\text{ V}}{0.015\\text{ A}} = \\dfrac{200}{3}\\,\\Omega$:\n$$\\frac{1}{R_v} = \\frac{3}{200} - \\frac{1}{100} = \\frac{1}{200} \\implies R_v = \\mathbf{200\\,\\Omega}$$"
    },
    {
      "id": "phy-19-102",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "A galvanometer ($G = 50\\,\\Omega, I_g = 5\\text{ mA}$) is converted into a voltmeter of range $100\\text{ V}$. Find the required series resistance $R_s$.",
      "a": "$$R_s = \\frac{V}{I_g} - G = \\frac{100}{5\\times 10^{-3}} - 50 = 20000 - 50 = \\mathbf{19950\\,\\Omega}$$"
    },
    {
      "id": "phy-19-103",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 1 Feb 2024 S2",
      "q": "In an ammeter, **5%** of the main current passes through the galvanometer of resistance $G$. Find the shunt $S$ and total resistance $R_A$ of the ammeter.",
      "a": "Here $n = I/I_g = 1/0.05 = 20$:\n- **Shunt:** $S = \\dfrac{G}{n - 1} = \\mathbf{\\dfrac{G}{19}}$.\n- **Ammeter resistance:** $R_A = \\dfrac{G}{n} = \\mathbf{\\dfrac{G}{20}}$.\n*(Note: NTA marked this question Bonus because $G/20$ was omitted from the options.)*"
    },
    {
      "id": "phy-19-104",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 5 Apr 2024 S1",
      "q": "In the half-deflection experiment with battery $E = 2\\text{ V}$, the plot of $1/\\theta$ vs. series resistance $R$ has slope $0.25\\,\\Omega^{-1}\\text{div}^{-1}$. Find the **figure of merit $K$** of the galvanometer.",
      "a": "From $I = K\\theta = \\dfrac{E}{R + G} \\implies \\dfrac{1}{\\theta} = \\dfrac{K}{E}R + \\dfrac{K}{E}G$:\n- Slope $= \\dfrac{K}{E} = 0.25 \\implies K = 0.25 \\times 2 = \\mathbf{0.5\\text{ A/div}} = 5\\times 10^{-1}\\text{ A/div}$."
    },
    {
      "id": "phy-19-105",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 9 Apr 2024 S1",
      "q": "A galvanometer ($G = 200\\,\\Omega, I_g = 20\\,\\mu\\text{A}$) is converted into an ammeter of range $0\\text{–}20\\text{ mA}$. Find the shunt resistance $S$.",
      "a": "$$S = \\frac{I_g G}{I - I_g} = \\frac{(20\\times 10^{-6})(200)}{20\\times 10^{-3} - 20\\times 10^{-6}} \\approx \\frac{4\\times 10^{-3}}{20\\times 10^{-3}} = \\mathbf{0.20\\,\\Omega}$$"
    },
    {
      "id": "phy-19-106",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 23 Jan 2025 S1",
      "q": "Which statements about a Moving Coil Galvanometer (MCG) are **TRUE**? (A) Torsional constant has dimensions $[ML^2T^{-2}]$. (B) Increasing current sensitivity need not increase voltage sensitivity. (C) Doubling turns $N$ doubles voltage sensitivity. (D) Ammeter conversion uses a *large* parallel shunt.",
      "a": "**Only (A) and (B) are TRUE.**\n- (A) True: $k = \\tau/\\theta$ has torque dimensions $[ML^2T^{-2}]$.\n- (B) True & (C) False: Doubling $N$ doubles $R$, leaving $S_V = NBA/(kR)$ unchanged.\n- (D) False: Ammeter uses a very **small** parallel shunt!"
    },
    {
      "id": "phy-19-107",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 23 Jan 2025 S2",
      "q": "A galvanometer ($G = 30\\,\\Omega, I_g = 20\\text{ mA}$) is converted to measure up to $3\\text{ A}$. Express the exact shunt resistance as $30/X\\,\\Omega$ and find $X$.",
      "a": "$$S = \\frac{I_g G}{I - I_g} = \\frac{0.02 \\times 30}{3 - 0.02} = \\frac{0.02 \\times 30}{2.98} = \\frac{30}{149}\\,\\Omega \\implies X = \\mathbf{149}$$"
    },
    {
      "id": "phy-19-108",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 2 Apr 2025 S2",
      "q": "Two MCG coils (same $k$) have: $M_1$ ($R_1=5\\,\\Omega, N_1=15, A_1=3.6\\times 10^{-3}\\text{ m}^2, B_1=0.25\\text{ T}$) and $M_2$ ($R_2=7\\,\\Omega, N_2=21, A_2=1.8\\times 10^{-3}\\text{ m}^2, B_2=0.50\\text{ T}$). Find the ratio of their **voltage sensitivities** $S_{V1}:S_{V2}$.",
      "a": "Since $S_V \\propto \\dfrac{NBA}{R}$:\n- $M_1$: $\\dfrac{15 \\times 0.25 \\times 3.6}{5} = 2.7$\n- $M_2$: $\\dfrac{21 \\times 0.50 \\times 1.8}{7} = 2.7$\n- Ratio $= \\mathbf{1 : 1}$."
    },
    {
      "id": "phy-19-109",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 3 Apr 2025 S1",
      "q": "A $150.4\\,\\Omega$ resistor is in series with an ammeter ($R_A = 240\\,\\Omega$) shunted by $10\\,\\Omega$, connected across $20\\text{ V}$. Find the reading of the ammeter.",
      "a": "1. Shunted ammeter resistance: $240 \\parallel 10 = \\dfrac{2400}{250} = 9.6\\,\\Omega$.\n2. Total resistance $= 150.4 + 9.6 = 160\\,\\Omega \\implies I_{\\text{total}} = \\dfrac{20}{160} = 0.125\\text{ A}$.\n3. Current through ammeter branch:\n$$I_A = 0.125 \\times \\frac{10}{240 + 10} = \\frac{0.125}{25} = 0.005\\text{ A} = \\mathbf{5\\text{ mA}}$$"
    },
    {
      "id": "phy-19-110",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 24 Jan 2026 S1",
      "q": "Two $100\\,\\Omega$ resistors are in series across a $9\\text{ V}$ ideal battery. A voltmeter of resistance $400\\,\\Omega$ is connected across one of them. Find the voltmeter reading.",
      "a": "- Parallel pair: $400 \\parallel 100 = 80\\,\\Omega$.\n- Total resistance $= 100 + 80 = 180\\,\\Omega \\implies I = \\dfrac{9}{180} = 0.05\\text{ A}$.\n- Reading: $V = (0.05)(80) = \\mathbf{4\\text{ V}}$ (instead of $4.5\\text{ V}$ for an ideal voltmeter!)."
    },
    {
      "id": "phy-19-111",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 24 Jan 2026 S2",
      "q": "A galvanometer ($G = 100\\,\\Omega, I_g = 1\\text{ mA}$) is to be converted into an ammeter of range $5\\text{ mA}$. Find the shunt resistance $S$.",
      "a": "$$S = \\frac{I_g G}{I - I_g} = \\frac{(1\\text{ mA})(100\\,\\Omega)}{(5 - 1)\\text{ mA}} = \\mathbf{25\\,\\Omega}$$"
    },
    {
      "id": "phy-19-112",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 4 Apr 2026 S2",
      "q": "A voltmeter of internal resistance $x\\,\\Omega$ has range $20\\text{ V}$. What modification increases its range to $30\\text{ V}$?",
      "a": "Since $I_g = 20/x$ is fixed, total resistance for $30\\text{ V}$ must be $\\dfrac{30}{20}x = 1.5x$.\n- Required addition: $R_s = 1.5x - x = \\mathbf{\\dfrac{x}{2}\\,\\Omega}$ **in series**."
    },
    {
      "id": "phy-19-113",
      "type": "problem",
      "subtopic": "19.6",
      "pyq": "JEE Main 6 Apr 2026 S2",
      "q": "A galvanometer gives full-scale deflection for $500\\text{ mA}$ when shunted with $2\\,\\Omega$, and for $10\\text{ V}$ when connected in series with $470\\,\\Omega$. Find the galvanometer resistance $G$.",
      "a": "Equate full-scale current $I_g$ from both setups:\n- Ammeter mode: $I_g = 0.5\\left(\\dfrac{2}{G + 2}\\right) = \\dfrac{1}{G + 2}$.\n- Voltmeter mode: $I_g = \\dfrac{10}{G + 470}$.\n$$\\frac{1}{G + 2} = \\frac{10}{G + 470} \\implies G + 470 = 10G + 20 \\implies 9G = 450 \\implies G = \\mathbf{50\\,\\Omega}$$"
    },
    {
      "id": "phy-19-114",
      "type": "concept",
      "subtopic": "19.6",
      "q": "How does a **real ammeter** or **real voltmeter** distort a circuit reading, and how do you convert an **ammeter into a voltmeter**?",
      "a": "- **Real ammeter** (finite $R_A > 0$ in series) increases total resistance $\\implies$ reads **slightly less** than true current.\n- **Real voltmeter** (finite $R_V < \\infty$ in parallel) lowers branch resistance $\\implies$ reads **slightly less** than true voltage.\n- **Ammeter $\\to$ Voltmeter:** Connect a **high resistance in series** with the ammeter."
    },
    {
      "id": "phy-19-115",
      "type": "concept",
      "subtopic": "19.6",
      "q": "In the **half-deflection experiment**, why must the series resistance $R$ be **much larger** than the galvanometer resistance $G$ ($R \\gg G$)?",
      "a": "When $R \\gg G$, closing the shunt key $S$ barely changes the total circuit resistance ($R + G \\parallel S \\approx R$), so the **main current $I \\approx E/R$ remains nearly constant** — ensuring that halving the galvanometer deflection truly means half the current flows through $S$ ($G \\approx S$)."
    }
  ]
});
