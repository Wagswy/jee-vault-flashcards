window.JEE_REGISTER_CHAPTER({
  "id": "phy-07",
  "subject": "Physics",
  "name": "Rotational Motion & Rigid Bodies",
  "shortName": "Rotational Motion",
  "priority": "high",
  "upgraded": true,
  "cards": [
    {
      "id": "phy-07-001",
      "type": "concept",
      "subtopic": "Centre of Mass Basics",
      "q": "Define the **Centre of Mass (CM)** of a system of particles. Can the CM lie outside the physical material of a body?",
      "a": "- **Position:** $\\vec{r}_{\\text{CM}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$ (discrete) or $\\frac{1}{M}\\int \\vec{r}\\,dm$ (continuous).\n- **Motion:** $M\\vec{a}_{\\text{CM}} = \\vec{F}_{\\text{ext}}$; internal forces cancel in pairs and **cannot** alter $\\vec{v}_{\\text{CM}}$.\n- **Yes, CM can lie outside the body:** e.g., a circular ring/bangle, hollow sphere, boomerang, or L-shaped frame (NCERT Exemplar Q1).",
      "trap": "Position of CM is independent of the coordinate system chosen, and depends ONLY on mass distribution.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-002",
      "type": "formula",
      "subtopic": "Standard Centres of Mass",
      "q": "State the exact CM positions from the centre/base for: (1) Semicircular wire, (2) Semicircular disc, (3) Hemispherical shell, (4) Solid hemisphere, (5) Hollow cone, (6) Solid cone.",
      "a": "1. **Semicircular wire (ring):** $\\frac{2R}{\\pi}$\n2. **Semicircular disc:** $\\frac{4R}{3\\pi}$\n3. **Hemispherical shell:** $\\frac{R}{2}$\n4. **Solid hemisphere:** $\\frac{3R}{8}$\n5. **Hollow cone (from base):** $\\frac{h}{3}$\n6. **Solid cone (from base):** $\\frac{h}{4}$",
      "trap": "Mnemonic for shells vs solids: Hollow always has CM farther from base ($R/2 > 3R/8$, $h/3 > h/4$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-003",
      "type": "concept",
      "subtopic": "Centre of Gravity vs Centre of Mass",
      "q": "**[NCERT Exemplar Q14]** When does the **Centre of Gravity (CG)** coincide with the **Centre of Mass (CM)**, and when do they differ?",
      "a": "- **Coincide** when the gravitational field $\\vec{g}$ is uniform across the body (height $\\ll R_{\\text{Earth}}$, e.g., a building or a pond).\n- **Differ** for vertically extended objects (e.g., a tall mountain or deep lake) where $g$ decreases with height, shifting **CG slightly below CM**.",
      "trap": "CM depends only on mass distribution; CG depends on weight distribution $mg(y)$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-004",
      "type": "problem",
      "subtopic": "Missing Vertex of Regular n-Polygon",
      "q": "**[NCERT Exemplar Q22]** $(n-1)$ equal point masses $m$ are placed at $(n-1)$ vertices of a regular $n$-polygon. The vacant vertex has position vector $\\vec{a}$ from the centre. Find $\\vec{r}_{\\text{CM}}$.",
      "a": "**$\\vec{r}_{\\text{CM}} = -\\frac{\\vec{a}}{n-1}$.**\n- If all $n$ vertices had mass $m$, $\\sum_{i=1}^n m\\vec{r}_i = \\vec{0}$.\n- Removing mass $m$ at $\\vec{a}$: $(n-1)m\\vec{r}_{\\text{CM}} + m\\vec{a} = \\vec{0} \\implies \\vec{r}_{\\text{CM}} = \\mathbf{-\\frac{\\vec{a}}{n-1}}$.",
      "trap": "Negative-mass superposition works identically for CM and Moment of Inertia!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-005",
      "type": "problem",
      "subtopic": "Square Plate with Cut-Out Glued at Centre",
      "q": "**[NCERT Exemplar Q5 & Q6]** A small piece is cut from Quadrant I of a uniform square plate (centred at origin) and glued at the centre. How do (a) $I_z$ and (b) the CM quadrant change?",
      "a": "- **(a) $I_z$ decreases:** Moving mass from Quadrant I ($r > 0$) to the origin ($r = 0$) reduces $\\sum m_i r_i^2$.\n- **(b) CM shifts to Quadrant III:** Removing mass from Q-I shifts CM to the diagonally opposite **Quadrant III** (gluing it at the origin adds zero moment about the origin).",
      "trap": "Moving mass closer to the rotation axis ALWAYS decreases Moment of Inertia!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-006",
      "type": "problem",
      "subtopic": "CM of Quarter-Disc",
      "q": "**[NCERT Exemplar Q23]** Find the coordinates $(x_{\\text{CM}}, y_{\\text{CM}})$ of a uniform **quarter-disc** of radius $R$ lying in the first quadrant.",
      "a": "**$\\left(\\frac{4R}{3\\pi},\\; \\frac{4R}{3\\pi}\\right)$.**\n- By symmetry $x_{\\text{CM}} = y_{\\text{CM}}$.\n- A semicircular disc is two quarter-discs sharing the same $y_{\\text{CM}}$, so $y_{\\text{CM}} = \\frac{4R}{3\\pi}$ and hence $x_{\\text{CM}} = \\mathbf{\\frac{4R}{3\\pi}}$.",
      "trap": "Distance of CM from origin for a quarter-disc is $\\frac{4\\sqrt{2}R}{3\\pi}$, NOT $\\frac{4R}{3\\pi}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-007",
      "type": "problem",
      "subtopic": "Two-Particle CM Ratio",
      "q": "**[JEE Practice]** Two masses $m$ and $2m$ are fixed at the ends of a light rod of length $d$. Find the distance of the CM from $m$ and the MI about an axis through the CM perpendicular to the rod.",
      "a": "- **CM from $m$:** $r_1 = \\frac{2m \\cdot d}{m + 2m} = \\mathbf{\\frac{2d}{3}}$ (and $r_2 = \\frac{d}{3}$ from $2m$).\n- **MI about CM:** $I = \\mu d^2 = \\frac{m(2m)}{3m}d^2 = \\mathbf{\\frac{2}{3}md^2}$.",
      "trap": "Reduced-mass shortcut: For ANY two-body system separated by $d$, $I_{\\text{CM}} = \\frac{m_1 m_2}{m_1 + m_2} d^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-008",
      "type": "problem",
      "subtopic": "Angular Velocity of Two-Mass Rod",
      "q": "**[JEE Main 23 Jan 2026, Shift 1]** Two small balls of masses $m$ and $2m$ are attached to the ends of a light rigid rod of length $d$. If the angular momentum about the CM axis perpendicular to the rod is $L$, find $\\omega$.",
      "a": "**$\\omega = \\frac{3L}{2md^2}$.**\n- $I_{\\text{CM}} = \\mu d^2 = \\frac{m(2m)}{3m}d^2 = \\frac{2}{3}md^2$.\n- $\\omega = \\frac{L}{I_{\\text{CM}}} = \\mathbf{\\frac{3L}{2md^2}}$.",
      "trap": "Directly uses the reduced-mass formula $I_{\\text{CM}} = \\mu d^2$ — solved in 10 seconds!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-009",
      "type": "concept",
      "subtopic": "Hollow Sphere Filled with Sand",
      "q": "**[NCERT Exemplar Q2]** A hollow sphere is half-filled with sand at the bottom and air at the top. Where does the CM lie?",
      "a": "**Below the geometric centre** along the vertical diameter (closer to the heavier sand-filled lower hemisphere).",
      "trap": "CM always shifts toward the heavier mass distribution.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-010",
      "type": "concept",
      "subtopic": "Fixed-Axis Rotation & Angular Kinematics",
      "q": "Write the rotational kinematic equations for constant angular acceleration $\\alpha$ and the relation between linear and angular quantities.",
      "a": "- $\\omega = \\omega_0 + \\alpha t$, $\\;\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$, $\\;\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$.\n- $\\theta_n = \\omega_0 + \\frac{\\alpha}{2}(2n-1)$.\n- **Linear links:** $v = \\omega r$, $a_t = \\alpha r$, $a_c = \\omega^2 r$, $a_{\\text{net}} = \\sqrt{a_t^2 + a_c^2}$.\n- **RPM conversion:** $N\\text{ rpm} = \\frac{2\\pi N}{60}\\text{ rad/s}$.",
      "trap": "For uniform angular velocity, $\\alpha = 0$ and the orientation of the axis remains constant (NCERT Exemplar Q4).",
      "diagramSvg": null
    },
    {
      "id": "phy-07-011",
      "type": "formula",
      "subtopic": "Master Moment of Inertia Table",
      "q": "State $I_{\\text{CM}}$ and the rolling factor $\\beta = \\frac{I}{mR^2}$ for all 6 core JEE bodies.",
      "a": "1. **Solid Sphere (diameter):** $\\frac{2}{5}MR^2$ ($\\beta = 0.40$)\n2. **Solid Disc / Solid Cylinder (symmetry axis):** $\\frac{1}{2}MR^2$ ($\\beta = 0.50$)\n3. **Hollow Sphere (diameter):** $\\frac{2}{3}MR^2$ ($\\beta = 0.67$)\n4. **Ring / Hollow Cylinder (symmetry axis):** $MR^2$ ($\\beta = 1.00$)\n5. **Thin Rod:** $\\frac{ML^2}{12}$ (CM $\\perp$ rod), $\\frac{ML^2}{3}$ (end $\\perp$ rod)\n6. **Rectangular Plate ($a\\times b$, $\\perp$ CM):** $\\frac{M(a^2+b^2)}{12}$.",
      "trap": "Also memorize diameters: Ring $= \\frac{1}{2}MR^2$, Disc $= \\frac{1}{4}MR^2$; solid cylinder $\\perp$ axis through CM $= \\frac{MR^2}{4} + \\frac{ML^2}{12}$.",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 310\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"310\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"28\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">Standard Moments of Inertia &amp; Rolling Factor β = I / (mR²)</text>\n  <!-- Card 1: Solid Sphere -->\n  <rect x=\"16\" y=\"44\" width=\"144\" height=\"114\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <circle cx=\"88\" cy=\"86\" r=\"24\" fill=\"#0284c7\" fill-opacity=\"0.35\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"88\" y1=\"54\" x2=\"88\" y2=\"118\" stroke=\"#facc15\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <text x=\"88\" y=\"132\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">Solid Sphere</text>\n  <text x=\"88\" y=\"148\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"11\" font-family=\"sans-serif\">I = (2/5)MR² (β=0.40)</text>\n  <!-- Card 2: Disc / Solid Cyl -->\n  <rect x=\"172\" y=\"44\" width=\"144\" height=\"114\" rx=\"8\" fill=\"#1e293b\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n  <ellipse cx=\"244\" cy=\"86\" rx=\"26\" ry=\"18\" fill=\"#059669\" fill-opacity=\"0.35\" stroke=\"#34d399\" stroke-width=\"2\"/>\n  <line x1=\"244\" y1=\"54\" x2=\"244\" y2=\"118\" stroke=\"#facc15\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <text x=\"244\" y=\"132\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">Disc / Solid Cyl</text>\n  <text x=\"244\" y=\"148\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">I = (1/2)MR² (β=0.50)</text>\n  <!-- Card 3: Hollow Sphere -->\n  <rect x=\"328\" y=\"44\" width=\"144\" height=\"114\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <circle cx=\"400\" cy=\"86\" r=\"24\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n  <circle cx=\"400\" cy=\"86\" r=\"18\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"400\" y1=\"54\" x2=\"400\" y2=\"118\" stroke=\"#facc15\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <text x=\"400\" y=\"132\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">Hollow Sphere</text>\n  <text x=\"400\" y=\"148\" text-anchor=\"middle\" fill=\"#f59e0b\" font-size=\"11\" font-family=\"sans-serif\">I = (2/3)MR² (β=0.67)</text>\n  <!-- Card 4: Ring / Hollow Cyl -->\n  <rect x=\"484\" y=\"44\" width=\"140\" height=\"114\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/>\n  <circle cx=\"554\" cy=\"86\" r=\"23\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"4.5\"/>\n  <line x1=\"554\" y1=\"54\" x2=\"554\" y2=\"118\" stroke=\"#facc15\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <text x=\"554\" y=\"132\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">Ring / Hollow Cyl</text>\n  <text x=\"554\" y=\"148\" text-anchor=\"middle\" fill=\"#f43f5e\" font-size=\"11\" font-family=\"sans-serif\">I = MR² (β=1.00)</text>\n  <!-- Bottom panel: Rod + Race Order -->\n  <rect x=\"16\" y=\"172\" width=\"296\" height=\"122\" rx=\"8\" fill=\"#1e293b\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/>\n  <text x=\"164\" y=\"194\" text-anchor=\"middle\" fill=\"#c4b5fd\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Thin Uniform Rod (Mass M, Length L)</text>\n  <line x1=\"54\" y1=\"226\" x2=\"274\" y2=\"226\" stroke=\"#a78bfa\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n  <line x1=\"164\" y1=\"204\" x2=\"164\" y2=\"248\" stroke=\"#facc15\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"54\" y1=\"204\" x2=\"54\" y2=\"248\" stroke=\"#38bdf8\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <text x=\"164\" y=\"266\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"11\" font-family=\"sans-serif\">About CM: ML²/12</text>\n  <text x=\"164\" y=\"284\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"11\" font-family=\"sans-serif\">About End: ML²/3</text>\n  <rect x=\"328\" y=\"172\" width=\"296\" height=\"122\" rx=\"8\" fill=\"#1e293b\" stroke=\"#22d3ee\" stroke-width=\"1.5\"/>\n  <text x=\"476\" y=\"194\" text-anchor=\"middle\" fill=\"#67e8f9\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Incline Pure-Rolling Race (a = g sinθ / (1+β))</text>\n  <text x=\"476\" y=\"220\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">1st: Solid Sphere (β = 2/5) — Fastest</text>\n  <text x=\"476\" y=\"242\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">2nd: Disc / Solid Cyl (β = 1/2)</text>\n  <text x=\"476\" y=\"262\" text-anchor=\"middle\" fill=\"#f59e0b\" font-size=\"11\" font-family=\"sans-serif\">3rd: Hollow Sphere (β = 2/3)</text>\n  <text x=\"476\" y=\"282\" text-anchor=\"middle\" fill=\"#f43f5e\" font-size=\"11\" font-family=\"sans-serif\">4th: Ring / Hollow Cyl (β = 1) — Slowest</text>\n</svg>"
    },
    {
      "id": "phy-07-012",
      "type": "formula",
      "subtopic": "Parallel & Perpendicular Axes Theorems",
      "q": "State the **Parallel Axis Theorem** and **Perpendicular Axis Theorem** with their exact validity conditions.",
      "a": "- **Parallel Axis (ANY 1D/2D/3D body):** $I = I_{\\text{CM}} + Md^2$, where $d$ is the perpendicular distance between the parallel axes.\n- **Perpendicular Axis (ONLY flat 2D laminar bodies in $xy$-plane):** $I_z = I_x + I_y$.\n- **Radius of Gyration:** $k = \\sqrt{I/M} \\implies k^2 = k_{\\text{CM}}^2 + d^2$.",
      "trap": "Classic trap: NEVER apply $I_2 = I_1 + Md^2$ between two non-CM axes! Always go via $I_{\\text{CM}}$ first.",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 280\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"280\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">Axes Theorems &amp; Negative-Mass Cavity Method</text>\n  <!-- Panel 1: Parallel Axis -->\n  <rect x=\"14\" y=\"42\" width=\"194\" height=\"222\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"111\" y=\"64\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Parallel Axis (Any 3D)</text>\n  <ellipse cx=\"95\" cy=\"144\" rx=\"46\" ry=\"30\" fill=\"#0284c7\" fill-opacity=\"0.25\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"95\" y1=\"84\" x2=\"95\" y2=\"202\" stroke=\"#facc15\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n  <line x1=\"158\" y1=\"84\" x2=\"158\" y2=\"202\" stroke=\"#34d399\" stroke-width=\"2\"/>\n  <line x1=\"95\" y1=\"144\" x2=\"158\" y2=\"144\" stroke=\"#f8fafc\" stroke-width=\"1.5\"/>\n  <text x=\"126\" y=\"138\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">d</text>\n  <text x=\"95\" y=\"79\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"10\" font-family=\"sans-serif\">CM</text>\n  <text x=\"158\" y=\"79\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"10\" font-family=\"sans-serif\">Axis</text>\n  <text x=\"111\" y=\"228\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">I = I_CM + M d²</text>\n  <text x=\"111\" y=\"248\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">I_CM MUST pass through CM!</text>\n  <!-- Panel 2: Perpendicular Axis -->\n  <rect x=\"223\" y=\"42\" width=\"194\" height=\"222\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"320\" y=\"64\" text-anchor=\"middle\" fill=\"#fcd34d\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Perpendicular Axis (2D)</text>\n  <polygon points=\"256,162 332,130 384,154 308,186\" fill=\"#d97706\" fill-opacity=\"0.25\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n  <line x1=\"320\" y1=\"158\" x2=\"320\" y2=\"90\" stroke=\"#f43f5e\" stroke-width=\"2.2\"/>\n  <polygon points=\"320,90 315,99 325,99\" fill=\"#f43f5e\"/>\n  <line x1=\"262\" y1=\"158\" x2=\"378\" y2=\"158\" stroke=\"#34d399\" stroke-width=\"1.8\"/>\n  <line x1=\"292\" y1=\"184\" x2=\"348\" y2=\"132\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <text x=\"332\" y=\"98\" text-anchor=\"start\" fill=\"#fda4af\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">Z</text>\n  <text x=\"382\" y=\"162\" text-anchor=\"start\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">X</text>\n  <text x=\"352\" y=\"128\" text-anchor=\"start\" fill=\"#38bdf8\" font-size=\"11\" font-family=\"sans-serif\">Y</text>\n  <text x=\"320\" y=\"228\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">I_z = I_x + I_y</text>\n  <text x=\"320\" y=\"248\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">ONLY for flat 2D lamina!</text>\n  <!-- Panel 3: Cavity Method -->\n  <rect x=\"432\" y=\"42\" width=\"194\" height=\"222\" rx=\"8\" fill=\"#1e293b\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n  <text x=\"529\" y=\"64\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Cavity (Cut-Out) Method</text>\n  <circle cx=\"529\" cy=\"144\" r=\"52\" fill=\"#059669\" fill-opacity=\"0.25\" stroke=\"#34d399\" stroke-width=\"2\"/>\n  <circle cx=\"555\" cy=\"144\" r=\"26\" fill=\"#0f172a\" stroke=\"#f43f5e\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n  <circle cx=\"529\" cy=\"144\" r=\"3\" fill=\"#facc15\"/>\n  <circle cx=\"555\" cy=\"144\" r=\"3\" fill=\"#f43f5e\"/>\n  <text x=\"515\" y=\"148\" text-anchor=\"end\" fill=\"#facc15\" font-size=\"10\" font-family=\"sans-serif\">O</text>\n  <text x=\"555\" y=\"136\" text-anchor=\"middle\" fill=\"#fda4af\" font-size=\"10\" font-family=\"sans-serif\">r=R/2</text>\n  <text x=\"529\" y=\"226\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">I_rem = I_full − I_cut(about O)</text>\n  <text x=\"529\" y=\"248\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"10\" font-family=\"sans-serif\">R/2 hole: (13/32)MR² (2025 PYQ)</text>\n</svg>"
    },
    {
      "id": "phy-07-013",
      "type": "formula",
      "subtopic": "MI Scaling Laws (2025–2026 Favorite!)",
      "q": "How does Moment of Inertia $I$ scale with radius $R$ for constant density $\\rho$ in: (a) 2D Disc of fixed thickness $T$, (b) Disc of variable thickness $T$, (c) 3D Solid Sphere?",
      "a": "- **(a) Disc (fixed $T, \\rho$):** $M \\propto R^2 \\implies I = \\frac{1}{2}MR^2 \\propto \\mathbf{R^4}$.\n- **(b) Disc (variable $T$, fixed $\\rho$):** $M \\propto R^2 T \\implies I \\propto \\mathbf{R^4 T}$.\n- **(c) 3D Solid Sphere (fixed $\\rho$):** $M \\propto R^3 \\implies I = \\frac{2}{5}MR^2 \\propto \\mathbf{R^5}$.",
      "trap": "JEE Main 2025 & 2026 tested ALL THREE of these scaling laws directly as numericals!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-014",
      "type": "problem",
      "subtopic": "Four Masses at Square Corners About Vertex",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** Four particles each of mass $1\\text{ kg}$ are at the four corners of a square of side $2\\text{ m}$. Find the MI about an axis perpendicular to its plane passing through one vertex.",
      "a": "**$16\\text{ kg m}^2$.**\n- Distances from the chosen vertex: $0,\\; 2,\\; 2,\\; 2\\sqrt{2}\\text{ m}$.\n- $I = 1(0)^2 + 1(2)^2 + 1(2)^2 + 1(2\\sqrt{2})^2 = 0 + 4 + 4 + 8 = \\mathbf{16\\text{ kg m}^2}$.",
      "trap": "Remember the diagonal distance is $a\\sqrt{2}$, so its square is $2a^2 = 8$, not $4$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-015",
      "type": "problem",
      "subtopic": "Two Spheres on a Light Rod",
      "q": "**[JEE Main 31 Jan 2024, Shift 2]** Two identical solid spheres (mass $2\\text{ kg}$, radius $50\\text{ cm}$) are fixed at the ends of a light rod with centre-to-centre separation $150\\text{ cm}$. Find MI about the perpendicular bisector as $\\frac{x}{20}\\text{ kg m}^2$.",
      "a": "**$x = 53$** ($I = \\frac{53}{20}\\text{ kg m}^2$).\n- $m = 2\\text{ kg}$, $R = 0.5\\text{ m}$, $d = 0.75\\text{ m} = \\frac{3}{4}\\text{ m}$.\n- $I = 2\\left[\\frac{2}{5}mR^2 + md^2\\right] = 2\\left[\\frac{2}{5}(2)\\left(\\frac{1}{4}\\right) + 2\\left(\\frac{9}{16}\\right)\\right] = 2\\left[\\frac{1}{5} + \\frac{9}{8}\\right] = \\mathbf{\\frac{53}{20}\\text{ kg m}^2}$.",
      "trap": "Read 'separation between the centers is 150 cm' carefully — $d$ is half of $150\\text{ cm} = 75\\text{ cm}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-016",
      "type": "problem",
      "subtopic": "Radius of Gyration: Hollow Sphere vs Solid Cylinder",
      "q": "**[JEE Main 5 Apr 2024, Shift 1]** Find the ratio $k_1/k_2 = \\sqrt{8/x}$ of radius of gyration of a hollow sphere (radius $R$, about diameter) to a solid cylinder (equal mass, radius $R$, length $4R$) about a diameter of its **end face**.",
      "a": "**$x = 67$.**\n- Hollow sphere: $k_1^2 = \\frac{2}{3}R^2$.\n- Solid cylinder about end-face diameter (parallel axis by $L/2 = 2R$): $k_2^2 = \\frac{R^2}{4} + \\frac{(4R)^2}{12} + (2R)^2 = \\left(\\frac{1}{4} + \\frac{4}{3} + 4\\right)R^2 = \\frac{67}{12}R^2$.\n- $\\frac{k_1}{k_2} = \\sqrt{\\frac{2/3}{67/12}} = \\mathbf{\\sqrt{\\frac{8}{67}}} \\implies x = 67$.",
      "trap": "For a solid cylinder about an axis $\\perp$ to its length through CM, NEVER forget the $\\frac{R^2}{4}$ term alongside $\\frac{L^2}{12}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-017",
      "type": "problem",
      "subtopic": "Disc with R/2 Circular Cut-Out Touching Rim",
      "q": "**[JEE Main 22 Jan 2025, Shift 1]** A circular part of radius $R/2$ (touching the outer rim) is removed from a uniform disc of mass $M$, radius $R$. Find the MI of the remaining part about the central perpendicular axis.",
      "a": "**$\\frac{13}{32}MR^2$.**\n- Cut-out mass $m = \\frac{M}{4}$, centre distance $d = \\frac{R}{2}$.\n- $I_{\\text{cut}} = \\frac{1}{2}m\\left(\\frac{R}{2}\\right)^2 + m\\left(\\frac{R}{2}\\right)^2 = \\frac{3}{2}\\left(\\frac{M}{4}\\right)\\frac{R^2}{4} = \\frac{3}{32}MR^2$.\n- $I_{\\text{rem}} = \\frac{1}{2}MR^2 - \\frac{3}{32}MR^2 = \\mathbf{\\frac{13}{32}MR^2}$.",
      "trap": "Memorize this JEE favorite: $\\frac{1}{2} - \\frac{3}{32} = \\frac{13}{32}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-018",
      "type": "problem",
      "subtopic": "Disc with R/3 Cut-Out at Distance 2R/3",
      "q": "**[JEE Main 7 Apr 2025, Shift 2]** A small disc of radius $R/3$ (centre at $2R/3$ from $O$) is removed from a uniform disc of mass $M$, radius $R$. If $I_{\\text{rem}}$ about $O$ perpendicular to the plane is $\\frac{4}{x}MR^2$, find $x$.",
      "a": "**$x = 9$** ($I_{\\text{rem}} = \\frac{4}{9}MR^2$).\n- Cut-out mass $m = \\frac{M}{9}$, radius $r = \\frac{R}{3}$, $d = \\frac{2R}{3}$.\n- $I_{\\text{cut}} = \\frac{M}{9}\\left[\\frac{1}{2}\\left(\\frac{R}{3}\\right)^2 + \\left(\\frac{2R}{3}\\right)^2\\right] = \\frac{M}{9}\\cdot\\frac{9R^2}{18} = \\frac{MR^2}{18}$.\n- $I_{\\text{rem}} = \\frac{1}{2}MR^2 - \\frac{1}{18}MR^2 = \\mathbf{\\frac{4}{9}MR^2}$.",
      "trap": "Notice the general cut-out touching rim: $r = R/n, d = (n-1)R/n \\implies I_{\\text{cut}} = \\frac{M}{n^2}\\left(\\frac{1}{2n^2} + \\frac{(n-1)^2}{n^2}\\right)R^2$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-019",
      "type": "problem",
      "subtopic": "Disc with Two r/4 Cut-Outs at 3r/4",
      "q": "**[JEE Main 23 Jan 2026, Shift 2]** Two circular holes of radius $r/4$ (centres at $3r/4$ from centre $O$) are cut from a uniform disc of mass $M$, radius $r$. If $I_{\\text{rem}}$ about $O$ perpendicular to the disc is $\\frac{x}{256}Mr^2$, find $x$.",
      "a": "**$x = 109$.**\n- Each hole has mass $m = \\frac{M}{16}$, $I_{\\text{hole}} = \\frac{M}{16}\\left[\\frac{1}{2}\\left(\\frac{r}{4}\\right)^2 + \\left(\\frac{3r}{4}\\right)^2\\right] = \\frac{M}{16}\\cdot\\frac{19r^2}{32} = \\frac{19}{512}Mr^2$.\n- Two holes: $2 I_{\\text{hole}} = \\frac{19}{256}Mr^2$.\n- $I_{\\text{rem}} = \\frac{128}{256}Mr^2 - \\frac{19}{256}Mr^2 = \\mathbf{\\frac{109}{256}Mr^2}$.",
      "trap": "The $135^\\circ$ angle between the two holes is a distractor — MI about the central perpendicular axis depends ONLY on radial distance $d$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-020",
      "type": "problem",
      "subtopic": "Co-Centric Carved Solid Cylinder",
      "q": "**[JEE Main 24 Jan 2026, Shift 2]** A uniform solid cylinder (length $L$, radius $R$) has axial MI $I_1$. A co-centric cylinder of length $L/2$ and radius $R/3$ carved from it has axial MI $I_2$. Find $I_1/I_2$.",
      "a": "**$162$.**\n- Mass ratio: $\\frac{M_2}{M_1} = \\frac{(R/3)^2 (L/2)}{R^2 L} = \\frac{1}{18}$.\n- $\\frac{I_1}{I_2} = \\frac{\\frac{1}{2}M_1 R^2}{\\frac{1}{2}(M_1/18)(R/3)^2} = 18 \\times 9 = \\mathbf{162}$.",
      "trap": "Scaling shortcut for coaxial cylinders of same density: $I \\propto R^4 L \\implies 3^4 \\times 2 = 81 \\times 2 = 162$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-021",
      "type": "problem",
      "subtopic": "Iron Discs MI Scaling (R2 = 2R1)",
      "q": "**[JEE Main 28 Jan 2025, Shift 1]** Two iron solid discs of equal thickness have radii $R_1$ and $R_2 = 2R_1$. Find $x$ if $I_1/I_2 = 1/x$.",
      "a": "**$x = 16$.**\n- Equal thickness & material $\\implies M \\propto R^2 \\implies I = \\frac{1}{2}MR^2 \\propto R^4$.\n- $I_2/I_1 = (2)^4 = \\mathbf{16}$.",
      "trap": "Never forget that mass ALSO scales as $R^2$, turning $R^2$ into $R^4$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-022",
      "type": "problem",
      "subtopic": "Equal MI Discs with Different Radii & Thicknesses",
      "q": "**[JEE Main 22 Jan 2026, Shift 1]** Two discs of the same material have radii $R_1, R_2$ and thicknesses $T_1, T_2$. If $I_1 = I_2$ and $R_1/R_2 = 2$, find $\\alpha$ where $T_1/T_2 = 1/\\alpha$.",
      "a": "**$\\alpha = 16$.**\n- $I \\propto R^4 T$. Since $I_1 = I_2$, $\\frac{T_1}{T_2} = \\left(\\frac{R_2}{R_1}\\right)^4 = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16} \\implies \\alpha = \\mathbf{16}$.",
      "trap": "Directly $R^4 T = \\text{constant}$ — 5-second numerical!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-023",
      "type": "problem",
      "subtopic": "Disc vs Ring vs Solid Sphere About Diameter",
      "q": "**[JEE Main 28 Jan 2025, Shift 1]** Equal-mass bodies: MI of a solid disc about a diameter is $2.5$ times that of a given ring about its diameter. A solid sphere of the same radius as the disc has MI equal to $n$ times the ring's MI. Find $n$.",
      "a": "**$n = 4$.**\n- $I_{\\text{disc}} = \\frac{1}{4}MR^2 = 2.5\\,I_{\\text{ring}} \\implies I_{\\text{ring}} = \\frac{1}{10}MR^2$.\n- $I_{\\text{sphere}} = \\frac{2}{5}MR^2 \\implies n = \\frac{2/5}{1/10} = \\mathbf{4}$.",
      "trap": "Notice the ring has a different radius than the disc — don't assume $R_{\\text{ring}} = R_{\\text{disc}}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-024",
      "type": "problem",
      "subtopic": "Rod Cut & Joined into Cross Shape",
      "q": "**[JEE Main 2 Apr 2025, Shift 1]** A rod of mass $M$, length $L$ has central perpendicular MI $\\alpha$. It is cut into two equal halves and joined symmetrically as a cross ($+$). Find the MI of the cross about the centre normal to its plane.",
      "a": "**$\\frac{\\alpha}{4}$.**\n- Each half has mass $M/2$ and length $L/2$: $I_{\\text{half}} = \\frac{1}{12}\\left(\\frac{M}{2}\\right)\\left(\\frac{L}{2}\\right)^2 = \\frac{ML^2}{96}$.\n- Two perpendicular halves: $I_{\\text{cross}} = 2 \\times \\frac{ML^2}{96} = \\frac{ML^2}{48} = \\mathbf{\\frac{\\alpha}{4}}$.",
      "trap": "Cutting a rod into $n$ equal pieces and stacking/crossing them through the centre scales $I$ by $1/n^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-025",
      "type": "problem",
      "subtopic": "Ring About Tangential Axis in Its Plane",
      "q": "**[JEE Main 2 Apr 2025, Shift 2]** Find the MI of a circular ring of mass $M$ and **diameter $r$** about a tangential axis lying in the plane of the ring.",
      "a": "**$\\frac{3}{8}Mr^2$.**\n- Radius $R = \\frac{r}{2}$.\n- $I_{\\text{tangent, in-plane}} = I_{\\text{diam}} + MR^2 = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2 = \\frac{3}{2}M\\left(\\frac{r}{2}\\right)^2 = \\mathbf{\\frac{3}{8}Mr^2}$.",
      "trap": "TRAP: The question gave **diameter $r$**, NOT radius $r$! Missing $R = r/2$ gives the distractor $\\frac{3}{2}Mr^2$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-026",
      "type": "problem",
      "subtopic": "Rod Bent into Ring About Diameter",
      "q": "**[JEE Main 8 Apr 2025, Shift 2]** A uniform rod of linear mass density $\\lambda$ and length $L$ is bent into a circular ring. Find its MI about any diameter.",
      "a": "**$\\frac{\\lambda L^3}{8\\pi^2}$.**\n- $M = \\lambda L$ and $2\\pi R = L \\implies R = \\frac{L}{2\\pi}$.\n- $I_{\\text{diam}} = \\frac{1}{2}MR^2 = \\frac{1}{2}(\\lambda L)\\left(\\frac{L}{2\\pi}\\right)^2 = \\mathbf{\\frac{\\lambda L^3}{8\\pi^2}}$.",
      "trap": "About the central perpendicular axis it would be $\\frac{\\lambda L^3}{4\\pi^2}$; about a diameter divide by $2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-027",
      "type": "problem",
      "subtopic": "Three Touching Bodies (Disc + Solid Sphere + Shell)",
      "q": "**[JEE Main 7 Apr 2025, Shift 1]** A disc $A$ sits on top of a solid sphere $B$ and spherical shell $C$ (all mass $M$, radius $R$, touching each other). Vertical axis $PQ$ passes through the centre of $A$ (tangent to $B$ and $C$). If $I_{PQ} = \\frac{x}{15}I$ where $I = \\frac{1}{4}MR^2$ (disc diameter), find $x$.",
      "a": "**$x = 199$.**\n- Disc $A$ (diameter): $\\frac{1}{4}MR^2$.\n- Solid sphere $B$ (tangent): $\\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2$.\n- Hollow sphere $C$ (tangent): $\\frac{2}{3}MR^2 + MR^2 = \\frac{5}{3}MR^2$.\n- Total $= \\left(\\frac{1}{4} + \\frac{7}{5} + \\frac{5}{3}\\right)MR^2 = \\frac{199}{60}MR^2 = \\frac{199}{15}\\left(\\frac{1}{4}MR^2\\right) \\implies x = \\mathbf{199}$.",
      "trap": "Tangent MI shortcuts: Solid sphere $= \\frac{7}{5}MR^2$, Hollow sphere $= \\frac{5}{3}MR^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-028",
      "type": "problem",
      "subtopic": "T-Shaped Two Rods About Top End P",
      "q": "**[JEE Main 21 Jan 2026, Shift 1]** Two identical thin rods (mass $M$, length $L$) form an inverted T (vertical rod standing on the midpoint of a horizontal rod). Find MI about point $P$ (top of vertical rod) perpendicular to their plane as $\\frac{x}{12}ML^2$.",
      "a": "**$x = 17$.**\n- Vertical rod about its top end $P$: $\\frac{1}{3}ML^2 = \\frac{4}{12}ML^2$.\n- Horizontal rod (CM is distance $L$ below $P$): $\\frac{1}{12}ML^2 + ML^2 = \\frac{13}{12}ML^2$.\n- Total $= \\frac{4 + 13}{12}ML^2 = \\mathbf{\\frac{17}{12}ML^2} \\implies x = 17$.",
      "trap": "For the horizontal rod, $d$ is the distance from $P$ to its CM, which is simply $L$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-029",
      "type": "problem",
      "subtopic": "Two Touching Solid Spheres About Common Tangent",
      "q": "**[JEE Main 22 Jan 2026, Shift 1]** A solid sphere ($5\\text{ kg}, 10\\text{ cm}$) touches another solid sphere ($10\\text{ kg}, 20\\text{ cm}$). Find the MI of the pair about the common tangent through the point of contact.",
      "a": "**$0.63\\text{ kg m}^2$.**\n- Each sphere rotates about a tangent: $I = \\frac{7}{5}mR^2$.\n- $I_{\\text{total}} = \\frac{7}{5}\\left[5(0.1)^2 + 10(0.2)^2\\right] = \\frac{7}{5}[0.05 + 0.40] = \\frac{7}{5}(0.45) = \\mathbf{0.63\\text{ kg m}^2}$.",
      "trap": "Converting cm to m ($0.1\\text{ m}, 0.2\\text{ m}$) cleanly avoids factor-of-$10^4$ slips!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-030",
      "type": "problem",
      "subtopic": "Square Loop of Four Solid Cylinders",
      "q": "**[JEE Main 23 Jan 2026, Shift 1]** Four uniform solid cylinders (radius $R$, length $L$, total loop mass $M$) form a square loop. Find the MI about an axis passing through the midpoints of opposite sides.",
      "a": "**$\\frac{3}{8}MR^2 + \\frac{1}{6}ML^2$.**\n- Each cylinder has mass $m = M/4$.\n- Two cylinders perpendicular to axis (through their midpoints): $2\\left(\\frac{mR^2}{4} + \\frac{mL^2}{12}\\right)$.\n- Two cylinders parallel to axis (at distance $L/2$): $2\\left(\\frac{mR^2}{2} + m\\left(\\frac{L}{2}\\right)^2\\right)$.\n- Sum $= 2m\\left(\\frac{3}{4}R^2 + \\frac{1}{3}L^2\\right) = \\frac{M}{2}\\left(\\frac{3}{4}R^2 + \\frac{1}{3}L^2\\right) = \\mathbf{\\frac{3}{8}MR^2 + \\frac{1}{6}ML^2}$.",
      "trap": "Two cylinders use the transverse axis ($\\frac{R^2}{4}+\\frac{L^2}{12}$); the other two use the symmetry axis ($\\frac{R^2}{2}$) + parallel shift $(L/2)^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-031",
      "type": "problem",
      "subtopic": "Radius of Gyration of Offset Solid Sphere",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** A solid sphere of radius $10\\text{ cm}$ rotates about an axis $15\\text{ cm}$ from its centre. If its radius of gyration is $\\sqrt{n}\\text{ cm}$, find $n$.",
      "a": "**$n = 265$.**\n- $k^2 = k_{\\text{CM}}^2 + d^2 = \\frac{2}{5}R^2 + d^2 = \\frac{2}{5}(10)^2 + 15^2 = 40 + 225 = \\mathbf{265}$.",
      "trap": "Mass cancels out completely in $k^2 = k_{\\text{CM}}^2 + d^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-032",
      "type": "problem",
      "subtopic": "Rod Equal MI to Solid Sphere",
      "q": "**[JEE Main 2 Apr 2026, Shift 2]** A horizontal rod ($40\\text{ kg}$, $3\\text{ m}$) about a vertical axis $AB$ through its end has the same MI as a solid sphere ($10\\text{ kg}$, radius $R$) about its central axis parallel to $AB$. If $R = \\sqrt{\\alpha/2}$, find $\\alpha$.",
      "a": "**$\\alpha = 60$.**\n- $I_{\\text{rod}} = \\frac{1}{3}(40)(3)^2 = 120\\text{ kg m}^2$.\n- $I_{\\text{sphere}} = \\frac{2}{5}(10)R^2 = 4R^2 = 120 \\implies R^2 = 30 = \\frac{\\alpha}{2} \\implies \\alpha = \\mathbf{60}$.",
      "trap": "Read the axis of the sphere carefully: it was about its own central axis, so the $3\\text{ m}$ horizontal separation did NOT add $Md^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-033",
      "type": "problem",
      "subtopic": "Sphere Divided into Small Sphere + Disc",
      "q": "**[JEE Main 4 Apr 2026, Shift 2]** A solid sphere ($M, R$) is split into mass $M/8$ (recast into a solid sphere of radius $r$, central MI $I_1$) and mass $7M/8$ (recast into a disc of radius $2R$, diameter MI $I_2$). Find $I_2/I_1$.",
      "a": "**$70$.**\n- Same density: $r = R(1/8)^{1/3} = \\frac{R}{2} \\implies I_1 = \\frac{2}{5}\\left(\\frac{M}{8}\\right)\\left(\\frac{R}{2}\\right)^2 = \\frac{MR^2}{80}$.\n- Disc about diameter: $I_2 = \\frac{1}{4}\\left(\\frac{7M}{8}\\right)(2R)^2 = \\frac{7}{8}MR^2$.\n- $\\frac{I_2}{I_1} = \\frac{7/8}{1/80} = \\mathbf{70}$.",
      "trap": "Check the axis for the disc: 'about its diameter' means $\\frac{1}{4}MR^2$, NOT $\\frac{1}{2}MR^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-034",
      "type": "problem",
      "subtopic": "Two Discs Joined by Rod About Offset Axis",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** Two discs ($m = 600\\text{ g}, R = 10\\text{ cm}$) are joined at their centres by a rod ($m = 600\\text{ g}, L = 30\\text{ cm}$). Axis $AB$ is perpendicular to the rod, $10\\text{ cm}$ from the left disc and $20\\text{ cm}$ from the right disc. A torque $43\\times 10^5\\text{ dyne}\\cdot\\text{cm}$ acts. Find $\\alpha$.",
      "a": "**$11\\text{ rad/s}^2$.**\n- $L = 3R$, rod CM is $R/2 = 5\\text{ cm}$ from $AB$.\n- $I = \\left(\\frac{1}{4}mR^2 + mR^2\\right) + \\left(\\frac{1}{4}mR^2 + m(2R)^2\\right) + \\left(\\frac{m(3R)^2}{12} + m\\left(\\frac{R}{2}\\right)^2\\right) = \\frac{13}{2}mR^2$.\n- $I = 6.5 \\times 600 \\times 100 = 3.9\\times 10^5\\text{ g cm}^2 \\implies \\alpha = \\frac{43\\times 10^5}{3.9\\times 10^5} \\approx \\mathbf{11\\text{ rad/s}^2}$.",
      "trap": "Work consistently in CGS ($\\text{g, cm, dyne}\\cdot\\text{cm}$) here to avoid decimal errors!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-035",
      "type": "concept",
      "subtopic": "Why Hollow Cylinder Has Larger MI Than Solid Sphere",
      "q": "**[NCERT Exemplar Q15]** Why does a hollow cylinder have a larger MI than a solid sphere of the same mass and radius about their symmetry axes?",
      "a": "- $I = \\int r^2\\,dm$ weights mass by the **square of distance** from the axis.\n- In a hollow cylinder, 100% of the mass sits at the maximum distance $r = R$ ($I = MR^2$); in a solid sphere, most mass sits at $r < R$ ($I = \\frac{2}{5}MR^2$).",
      "trap": "Farther mass distribution $\\implies$ higher MI $\\implies$ harder to angularly accelerate.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-036",
      "type": "concept",
      "subtopic": "Square Plate vs Rectangular Plate MI",
      "q": "**[NCERT Exemplar Q27]** A uniform square plate (side $c$) and a rectangular plate (sides $a > b$) have equal mass and area ($ab = c^2$). Compare their MI about central perpendicular axes.",
      "a": "- $I_{\\text{rect}} = \\frac{M(a^2+b^2)}{12} > \\frac{M(2ab)}{12} = \\frac{M(2c^2)}{12} = I_{\\text{sq}}$ (by AM–GM: $a^2+b^2 > 2ab$ for $a\\neq b$).\n- Thus **$I_{\\text{rect}} > I_{\\text{sq}}$**.",
      "trap": "Stretching an area at fixed mass pushes mass farther from the centre, strictly increasing $I_z$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-037",
      "type": "problem",
      "subtopic": "MI of Triangular Plate About Base",
      "q": "**[JEE Practice]** Find the MI of a uniform triangular lamina of mass $M$ and height $h$ about its base.",
      "a": "**$I_{\\text{base}} = \\frac{1}{6}Mh^2$.**\n- Strip at height $y$ from apex has length $b(y/h)$ and mass $dm = \\frac{2M}{h^2}y\\,dy$ at distance $(h-y)$ from base.\n- $I = \\int_0^h \\frac{2M}{h^2}y(h-y)^2\\,dy = 2Mh^2\\left(\\frac{1}{2} - \\frac{2}{3} + \\frac{1}{4}\\right) = \\mathbf{\\frac{1}{6}Mh^2}$.",
      "trap": "About a parallel axis through the CM ($h/3$ from base): $I_{\\text{CM}} = \\frac{1}{6}Mh^2 - M(h/3)^2 = \\frac{1}{18}Mh^2$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-038",
      "type": "problem",
      "subtopic": "MI of Hollow Cone vs Solid Cone About Symmetry Axis",
      "q": "**[JEE Practice]** State the MI about the symmetry axis for a hollow cone and a solid cone of mass $M$ and base radius $R$.",
      "a": "- **Hollow cone:** $I = \\mathbf{\\frac{1}{2}MR^2}$ (same as a disc!).\n- **Solid cone:** $I = \\mathbf{\\frac{3}{10}MR^2}$.",
      "trap": "Notice neither depends on the cone's height $h$ — projecting mass parallel to the axis does not change $r$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-039",
      "type": "problem",
      "subtopic": "MI of Ring Sector / Arc",
      "q": "**[JEE Practice]** What is the MI of a uniform circular arc (or circular sector) of mass $M$ and radius $R$ about the axis through its centre of curvature perpendicular to its plane?",
      "a": "- **Circular arc (any angle $\\theta$):** $I = \\mathbf{MR^2}$ (every particle is at distance $R$).\n- **Circular sector (any angle $\\theta$):** $I = \\mathbf{\\frac{1}{2}MR^2}$ (same radial distribution as a full disc).",
      "trap": "As long as $M$ is the mass OF the piece itself, the formula in terms of $M$ and $R$ is identical to the full ring/disc!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-040",
      "type": "problem",
      "subtopic": "MI of Cube About Body Diagonal vs Face Axis",
      "q": "**[JEE Practice]** Find the MI of a uniform solid cube of mass $M$ and side $a$ about ANY axis passing through its centre.",
      "a": "**$I = \\frac{1}{6}Ma^2$** (same for every axis through the centre of a cube!).\n- By symmetry $I_x = I_y = I_z = \\frac{M(a^2+a^2)}{12} = \\frac{1}{6}Ma^2$, so the inertia tensor is isotropic about the centre.",
      "trap": "Because $I_x = I_y = I_z$, even the body diagonal of a cube has $I = \\frac{1}{6}Ma^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-041",
      "type": "problem",
      "subtopic": "MI of Elliptical Disc",
      "q": "**[JEE Practice]** Find the MI of a uniform elliptical lamina (mass $M$, semi-axes $a, b$) about its major axis, minor axis, and central perpendicular axis.",
      "a": "- About major axis ($x$): $I_x = \\frac{1}{4}Mb^2$.\n- About minor axis ($y$): $I_y = \\frac{1}{4}Ma^2$.\n- About central $\\perp$ axis ($z$): $I_z = I_x + I_y = \\mathbf{\\frac{1}{4}M(a^2+b^2)}$.",
      "trap": "Check $a = b = R$: recovers disc formulas $\\frac{1}{4}MR^2$ and $\\frac{1}{2}MR^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-042",
      "type": "problem",
      "subtopic": "MI of Square Plate About Diagonal",
      "q": "**[JEE Practice]** Find the MI of a uniform square plate (mass $M$, side $a$) about (a) its diagonal, and (b) an axis in its plane through CM at ANY angle $\\theta$ to a side.",
      "a": "**$\\frac{1}{12}Ma^2$ for ALL axes in the plane passing through the centre!**\n- $I_z = \\frac{1}{6}Ma^2$ and by symmetry $I_{d1} = I_{d2} \\implies I_{\\text{diag}} = \\frac{I_z}{2} = \\mathbf{\\frac{1}{12}Ma^2}$.",
      "trap": "Any regular $n$-gon lamina ($n\\ge 3$) has the SAME MI about every in-plane axis through its centre!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-043",
      "type": "problem",
      "subtopic": "MI of Thin Rod at Angle θ to Axis",
      "q": "**[JEE Practice]** A uniform rod (mass $M$, length $L$) makes an angle $\\theta$ with a rotation axis passing through one end. Find its MI about this axis.",
      "a": "**$I = \\frac{1}{3}ML^2\\sin^2\\theta$.**\n- Element $dm = \\frac{M}{L}dx$ at distance $x$ from end has perpendicular distance $r = x\\sin\\theta$.\n- $I = \\int_0^L (x\\sin\\theta)^2 \\frac{M}{L}\\,dx = \\mathbf{\\frac{1}{3}ML^2\\sin^2\\theta}$.",
      "trap": "About an axis through the CM at angle $\\theta$: $I = \\frac{1}{12}ML^2\\sin^2\\theta$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-044",
      "type": "problem",
      "subtopic": "MI of Hollow Cylinder (Thick-Walled Annular)",
      "q": "**[JEE Practice]** Find the MI of a thick-walled hollow cylinder (or annular disc) of mass $M$, inner radius $R_1$, outer radius $R_2$ about its symmetry axis.",
      "a": "**$I = \\frac{1}{2}M(R_1^2 + R_2^2)$.**\n- Note the **PLUS** sign! From $\\frac{1}{2}\\sigma\\pi(R_2^4 - R_1^4) = \\frac{1}{2}\\sigma\\pi(R_2^2 - R_1^2)(R_2^2 + R_1^2) = \\frac{1}{2}M(R_1^2 + R_2^2)$.",
      "trap": "Sanity check: $R_1 \\to 0$ gives disc $\\frac{1}{2}MR_2^2$; $R_1 \\to R_2$ gives ring $MR_2^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-045",
      "type": "formula",
      "subtopic": "Torque & Rotational Newton's 2nd Law",
      "q": "State all valid expressions for torque $\\vec{\\tau}$ and rotational power $P$.",
      "a": "- $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = \\frac{d\\vec{L}}{dt} = \\frac{d}{dt}(\\vec{r}\\times\\vec{p}) = \\vec{r}\\times\\frac{d\\vec{p}}{dt}$.\n- Fixed symmetric axis: $\\tau = I\\alpha$, work $W = \\int \\tau\\,d\\theta$, power $P = \\vec{\\tau}\\cdot\\vec{\\omega}$.\n- **NOT valid:** $\\vec{\\tau} = \\vec{r}\\times\\vec{L}$ is WRONG (JEE Main 4 Apr 2025 S1).",
      "trap": "A force produces ZERO torque about an axis if it passes through the axis, is parallel to the axis, or acts radially from a point on the axis (NCERT Exemplar Q11, Q21).",
      "diagramSvg": null
    },
    {
      "id": "phy-07-046",
      "type": "concept",
      "subtopic": "Zero Torque About One Point ≠ Zero About All Points",
      "q": "**[NCERT Exemplar Q19]** If $\\sum \\vec{F}_i \\neq \\vec{0}$ on a rigid body and $\\sum \\vec{\\tau}_i = \\vec{0}$ about point $O$, is the net torque necessarily zero about another point $O'$?",
      "a": "**No!** $\\vec{\\tau}_{O'} = \\vec{\\tau}_O + (\\vec{r}_O - \\vec{r}_{O'}) \\times \\vec{F}_{\\text{net}}$.\n- Since $\\vec{F}_{\\text{net}} \\neq \\vec{0}$, $\\vec{\\tau}_{O'}$ is zero ONLY if $O'$ lies on the line of action of $\\vec{F}_{\\text{net}}$.\n- **Special case (Couple):** When $\\vec{F}_{\\text{net}} = \\vec{0}$, torque is **identical about every point in space**.",
      "trap": "Pure couple torque is a free vector — independent of reference point!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-047",
      "type": "problem",
      "subtopic": "Torque Cross Product (2025 S2)",
      "q": "**[JEE Main 22 Jan 2025, Shift 2]** Find the torque about the origin due to force $\\vec{F} = 2\\hat{i} + \\hat{j} + 2\\hat{k}$ acting at $\\vec{r} = \\hat{i} + \\hat{j} + \\hat{k}$.",
      "a": "**$\\hat{i} - \\hat{k}$.**\n- $\\vec{\\tau} = \\vec{r}\\times\\vec{F} = \\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\1&1&1\\\\2&1&2\\end{vmatrix} = (2-1)\\hat{i} - (2-2)\\hat{j} + (1-2)\\hat{k} = \\mathbf{\\hat{i} - \\hat{k}}$.",
      "trap": "Always compute $\\vec{r}\\times\\vec{F}$, NEVER $\\vec{F}\\times\\vec{r}$ (which flips the sign)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-048",
      "type": "problem",
      "subtopic": "z-Component of Torque (2025 S1)",
      "q": "**[JEE Main 29 Jan 2025, Shift 1]** A force $\\vec{F} = \\hat{i} - \\hat{j} + \\hat{k}$ acts on a particle at $(1, 1, 1)\\text{ m}$. Find the magnitude of the $z$-component of torque about the origin.",
      "a": "**$2\\text{ N m}$.**\n- $\\tau_z = x F_y - y F_x = (1)(-1) - (1)(1) = -2 \\implies |\\tau_z| = \\mathbf{2}$.",
      "trap": "Using $\\tau_z = xF_y - yF_x$ directly saves writing the full determinant!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-049",
      "type": "problem",
      "subtopic": "Iron Bar on Shoulder (Normal Reaction)",
      "q": "**[JEE Main 27 Jan 2024, Shift 2]** A heavy uniform iron bar of weight $12\\text{ kg}$ has one end on the ground and the other on a man's shoulder, making $60^\\circ$ with the horizontal. Find the normal reaction experienced by the man.",
      "a": "**$3\\text{ kg}$.**\n- Taking the shoulder reaction $N$ perpendicular to the rod and balancing torque about the ground end:\n- $N L = W\\left(\\frac{L}{2}\\right)\\cos 60^\\circ \\implies N = \\frac{12}{2}\\left(\\frac{1}{2}\\right) = \\mathbf{3\\text{ kg}}$.",
      "trap": "Compare with 9 Apr 2024 S1: if the shoulder supports a **vertical** reaction $N_v$, then $N_v L\\cos\\theta = W(L/2)\\cos\\theta \\implies N_v = W/2$ (independent of $\\theta$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-050",
      "type": "problem",
      "subtopic": "Iron Bar on Shoulder (Vertical Weight Variant)",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** A heavy uniform iron bar of weight $W$ rests with one end on the ground and the other on a person's shoulder at angle $\\theta$ to the horizontal. What vertical weight does the person experience?",
      "a": "**$\\frac{W}{2}$** (independent of $\\theta$!).\n- Torque about ground end: $N_{\\text{vert}} \\cdot (L\\cos\\theta) = W \\cdot \\left(\\frac{L}{2}\\cos\\theta\\right) \\implies N_{\\text{vert}} = \\mathbf{\\frac{W}{2}}$.",
      "trap": "Notice the two 2024 shifts: $W/2$ for vertical support vs $(W/2)\\cos\\theta$ for reaction normal to the rod — read the options to match NTA's model!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-051",
      "type": "problem",
      "subtopic": "Knife-Edge Balanced Metre Rod",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** A uniform $100\\text{ cm}$ rod of mass $250\\text{ g}$ is balanced on a knife-edge at the $40\\text{ cm}$ mark. A $400\\text{ g}$ mass hangs at the $10\\text{ cm}$ mark. What mass at the $90\\text{ cm}$ mark maintains balance?",
      "a": "**$190\\text{ g}$.**\n- CM of rod is at $50\\text{ cm}$ (distance $10\\text{ cm}$ right of pivot).\n- Torque balance about $40\\text{ cm}$: $400(40-10) = 250(50-40) + m(90-40) \\implies 12000 = 2500 + 50m \\implies m = \\mathbf{190\\text{ g}}$.",
      "trap": "Never forget to include the rod's OWN weight acting at its midpoint ($50\\text{ cm}$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-052",
      "type": "problem",
      "subtopic": "Pivoted Square Lamina Equilibrium",
      "q": "**[JEE Main 2 Apr 2025, Shift 1]** A square lamina $OABC$ of side $10\\text{ cm}$ is pivoted at $O$. Two $10\\text{ N}$ forces act along the far edges creating a clockwise torque $10l$, balanced by an anticlockwise force $F$ at $C$ with lever arm $l$. Find $F$.",
      "a": "**$10\\text{ N}$.**\n- Rotational equilibrium about $O$: $\\sum\\tau_O = 0 \\implies F\\cdot l = 10\\cdot l \\implies F = \\mathbf{10\\text{ N}}$.",
      "trap": "Always take torques about the pivot $O$ so unknown hinge reaction forces drop out!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-053",
      "type": "problem",
      "subtopic": "Cube Tipping Match-the-Following",
      "q": "**[NCERT Exemplar Q17]** A uniform cube (mass $m$, side $a$) sits on a frictionless floor; a vertical upward force $F$ acts on its right edge (left edge is $A$). When does it stay still, tip about $A$, or lift off?",
      "a": "- **$F < mg/2$:** No motion! (At $F = mg/4$, normal reaction $N = 3mg/4$ shifts to $a/3$ from $A$: $\\tau_A = N x + Fa - mg(a/2) = 0 \\implies x = a/3$.)\n- **$mg/2 < F < mg$:** Cube begins to **rotate (tip) and slip at $A$**.\n- **$F > mg$:** Cube **lifts up** off the floor.",
      "trap": "Tipping starts when the normal reaction reaches the edge $A$ ($x = 0$), i.e., $Fa = mg(a/2) \\implies F = mg/2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-054",
      "type": "problem",
      "subtopic": "Wheel Pulled by Wrapped String (Velocity after 10 s)",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** A string wrapped on a wheel ($I = 0.40\\text{ kg m}^2, R = 10\\text{ cm}$, initially at rest) is pulled by $F = 40\\text{ N}$. Find $\\omega$ after $10\\text{ s}$.",
      "a": "**$100\\text{ rad/s}$.**\n- $\\tau = FR = 40 \\times 0.10 = 4\\text{ N m}$.\n- $\\alpha = \\frac{\\tau}{I} = \\frac{4}{0.40} = 10\\text{ rad/s}^2 \\implies \\omega = \\alpha t = 10 \\times 10 = \\mathbf{100\\text{ rad/s}}$.",
      "trap": "Convert $R = 10\\text{ cm} = 0.10\\text{ m}$ first!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-055",
      "type": "problem",
      "subtopic": "Wheel Pulled by Cord Over Distance 1 m",
      "q": "**[JEE Main 2 Apr 2025, Shift 1]** A rim wheel ($M = 10\\text{ kg}, R = 10\\text{ cm}$, massless spokes, initially at rest) is pulled by $20\\text{ N}$ on a wrapped cord. Find $\\omega$ after $1\\text{ m}$ of cord unwinds.",
      "a": "**$20\\text{ rad/s}$.**\n- $I = MR^2 = 10(0.1)^2 = 0.1\\text{ kg m}^2$.\n- Work-energy: $Fs = \\frac{1}{2}I\\omega^2 \\implies 20(1) = \\frac{1}{2}(0.1)\\omega^2 \\implies \\omega^2 = 400 \\implies \\omega = \\mathbf{20\\text{ rad/s}}$.",
      "trap": "Work-energy $Fs = \\frac{1}{2}I\\omega^2$ is faster than finding $\\alpha$ and $\\theta = s/R$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-056",
      "type": "problem",
      "subtopic": "Wheel MI from Pulling Force & α",
      "q": "**[JEE Main 2 Apr 2025, Shift 2]** A string wrapped on a wheel of radius $0.2\\text{ m}$ is pulled by $10\\text{ N}$, producing $\\alpha = 2\\text{ rad/s}^2$. Find the wheel's MI.",
      "a": "**$1\\text{ kg m}^2$.**\n- $I = \\frac{\\tau}{\\alpha} = \\frac{FR}{\\alpha} = \\frac{10 \\times 0.2}{2} = \\mathbf{1\\text{ kg m}^2}$.",
      "trap": "Direct 5-second formula check: $I = FR/\\alpha$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-057",
      "type": "problem",
      "subtopic": "Power Delivered by Torque from θ(t)",
      "q": "**[JEE Main 23 Jan 2025, Shift 2]** A uniform disc ($M, R$) rotates about its central perpendicular axis with $\\theta(t) = 5t^2 - 8t$. Find the power delivered by the applied torque at $t = 2\\text{ s}$.",
      "a": "**$60MR^2$.**\n- $\\omega(t) = \\frac{d\\theta}{dt} = 10t - 8 \\implies \\omega(2) = 12\\text{ rad/s}$.\n- $\\alpha = \\frac{d\\omega}{dt} = 10\\text{ rad/s}^2$.\n- $P = \\tau\\omega = I\\alpha\\omega = \\left(\\frac{1}{2}MR^2\\right)(10)(12) = \\mathbf{60MR^2}$.",
      "trap": "Remember $P = \\tau\\omega = I\\alpha\\omega$ — don't forget the $\\frac{1}{2}$ in $I_{\\text{disc}} = \\frac{1}{2}MR^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-058",
      "type": "problem",
      "subtopic": "RPM Increase Under Constant Torque",
      "q": "**[JEE Main 8 Apr 2025, Shift 2]** A thin solid disc ($1\\text{ kg}$) rotating about a **diameter** accelerates from $1800\\text{ rpm}$ to $2100\\text{ rpm}$ in $40\\text{ s}$ under torque $25\\pi\\text{ N m}$. Find its **diameter**.",
      "a": "**$40\\text{ m}$.**\n- $\\omega_1 = 60\\pi\\text{ rad/s}$, $\\omega_2 = 70\\pi\\text{ rad/s} \\implies \\alpha = \\frac{10\\pi}{40} = \\frac{\\pi}{4}\\text{ rad/s}^2$.\n- $I = \\frac{\\tau}{\\alpha} = \\frac{25\\pi}{\\pi/4} = 100\\text{ kg m}^2$.\n- About diameter: $\\frac{1}{4}MR^2 = 100 \\implies R = 20\\text{ m} \\implies$ Diameter $= \\mathbf{40\\text{ m}}$.",
      "trap": "TWO traps in one question: 'diameter axis' ($\\frac{1}{4}MR^2$) AND asking for **diameter** ($2R = 40\\text{ m}$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-059",
      "type": "problem",
      "subtopic": "Braking Torque & Revolutions of Solid Sphere",
      "q": "**[JEE Main 6 Apr 2026, Shift 1]** A solid sphere ($R = 4\\text{ cm}, M = 5\\text{ kg}$) spins at $1200\\text{ rpm}$ about its centre and is stopped in $10\\text{ s}$ by a constant torque. Find the torque and number of revolutions.",
      "a": "**$0.0128\\pi\\text{ N m}$ and $100$ revolutions.**\n- $I = \\frac{2}{5}(5)(0.04)^2 = 0.0032\\text{ kg m}^2$; $\\omega_0 = 40\\pi\\text{ rad/s} \\implies \\alpha = 4\\pi\\text{ rad/s}^2$.\n- $\\tau = I\\alpha = 0.0032(4\\pi) = \\mathbf{0.0128\\pi\\text{ N m}}$.\n- Revolutions $= \\frac{\\theta}{2\\pi} = \\frac{(\\omega_0/2)t}{2\\pi} = \\frac{20\\pi \\times 10}{2\\pi} = \\mathbf{100}$.",
      "trap": "Average-speed shortcut: $N_{\\text{rev}} = \\frac{\\text{rpm}_0}{2 \\times 60} \\times t = \\frac{1200}{120}\\times 10 = 100$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-060",
      "type": "problem",
      "subtopic": "String Cut on Horizontally Suspended Rod",
      "q": "**[JEE Main 21 Jan 2026, Shift 1]** A uniform horizontal rod (mass $m$, length $l$) is suspended by two vertical strings at its ends. Find the tension in the remaining string **immediately** after one string is cut.",
      "a": "**$T = \\frac{mg}{4}$.**\n- Remaining end is instantaneously at rest ($a_{\\text{end}} = 0 \\implies a_{\\text{CM}} = \\alpha\\frac{l}{2}$).\n- Translation: $mg - T = ma_{\\text{CM}}$. Rotation about CM: $T\\frac{l}{2} = \\frac{ml^2}{12}\\alpha \\implies T = \\frac{ma_{\\text{CM}}}{3}$.\n- Hence $mg - T = 3T \\implies T = \\mathbf{\\frac{mg}{4}}$ (and $a_{\\text{CM}} = \\frac{3g}{4}$).",
      "trap": "Memorize this JEE classic: before cut $T = mg/2$; immediately after cut $T = mg/4$ (drops by half)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-061",
      "type": "problem",
      "subtopic": "Atwood Machine with Heavy Pulley (General Formula)",
      "q": "Derive the acceleration $a$ of masses $m_1 > m_2$ over a heavy pulley of radius $R$ and MI $I$ (no string slipping).",
      "a": "**$a = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\frac{I}{R^2}}$.**\n- $m_1 g - T_1 = m_1 a$, $T_2 - m_2 g = m_2 a$, $(T_1 - T_2)R = I\\frac{a}{R} \\implies T_1 - T_2 = \\frac{I}{R^2}a$.\n- Adding all three gives $(m_1 - m_2)g = \\left(m_1 + m_2 + \\frac{I}{R^2}\\right)a$.",
      "trap": "The pulley simply adds an **effective mass** $m_{\\text{eff}} = \\frac{I}{R^2}$ to the denominator! (Disc: $+M/2$; Ring: $+M$.)",
      "diagramSvg": null
    },
    {
      "id": "phy-07-062",
      "type": "problem",
      "subtopic": "Atwood Pulley Made of Rim + Two Crossed Rods",
      "q": "**[JEE Main 21 Jan 2026, Shift 2]** A pulley consists of a thin rim (mass $M$, radius $R$) and two crossed diameter rods (each mass $M$, length $2R$). Blocks $M$ and $m$ hang from a string over it. Find their acceleration $a$.",
      "a": "**$a = \\frac{(M - m)g}{\\frac{8}{3}M + m}$.**\n- $I_{\\text{pulley}} = MR^2 + 2\\left[\\frac{1}{12}M(2R)^2\\right] = MR^2 + \\frac{2}{3}MR^2 = \\frac{5}{3}MR^2$.\n- $m_{\\text{eff}} = \\frac{I}{R^2} = \\frac{5}{3}M \\implies a = \\frac{(M-m)g}{M + m + \\frac{5}{3}M} = \\mathbf{\\frac{(M-m)g}{\\frac{8}{3}M + m}}$.",
      "trap": "Each rod has length $2R$, so $\\frac{1}{12}M(2R)^2 = \\frac{1}{3}MR^2$ — don't accidentally use $R$ instead of $2R$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-063",
      "type": "problem",
      "subtopic": "Atwood Machine with Heavy Disc Pulley (Speed)",
      "q": "**[JEE Main 22 Jan 2026, Shift 2]** Masses $m$ and $2m$ hang over a disc pulley of mass $30m$ and radius $0.1\\text{ m}$. Find the speed of $2m$ after it descends $3.6\\text{ m}$ from rest ($g = 10\\text{ m/s}^2$).",
      "a": "**$2\\text{ m/s}$.**\n- $m_{\\text{eff}} = \\frac{M_{\\text{disc}}}{2} = 15m$.\n- Energy: $(2m - m)gh = \\frac{1}{2}(m + 2m + 15m)v^2 \\implies 10(3.6) = 9v^2 \\implies v^2 = 4 \\implies v = \\mathbf{2\\text{ m/s}}$.",
      "trap": "Radius $r = 0.1\\text{ m}$ cancels out completely because $I/r^2 = M/2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-064",
      "type": "problem",
      "subtopic": "Finding Pulley Rotational Inertia from Descent",
      "q": "**[JEE Main 24 Jan 2026, Shift 1]** Masses $400\\text{ g}$ and $350\\text{ g}$ hang over a pulley ($r = 2\\text{ cm}$). The heavier mass falls $81\\text{ cm}$ in $9\\text{ s}$ from rest ($g = 9.8\\text{ m/s}^2$). Find $I_{\\text{pulley}}$.",
      "a": "**$9.5\\times 10^{-3}\\text{ kg m}^2$.**\n- $s = \\frac{1}{2}at^2 \\implies a = \\frac{2(0.81)}{81} = 0.02\\text{ m/s}^2$.\n- $\\frac{I}{r^2} = \\frac{(0.4-0.35)(9.8)}{0.02} - 0.75 = 24.5 - 0.75 = 23.75\\text{ kg}$.\n- $I = 23.75 \\times (0.02)^2 = \\mathbf{9.5\\times 10^{-3}\\text{ kg m}^2}$.",
      "trap": "Notice $0.81 / 9^2 = 0.01$, so $a = 0.02\\text{ m/s}^2$ — clean numbers!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-065",
      "type": "problem",
      "subtopic": "Hinged Vertical Rod Falling onto Table",
      "q": "**[JEE Main 24 Jan 2026, Shift 2]** A thin uniform rod ($M, L$) is pivoted at height $L/3$ above a table (so $2L/3$ is above the pivot) and released from vertical to fall flat horizontally. Find $\\omega$ when it hits the table.",
      "a": "**$\\omega = \\sqrt{\\frac{3g}{L}}$.**\n- CM is at $L/2$ from bottom, i.e., $d = \\frac{L}{2} - \\frac{L}{3} = \\frac{L}{6}$ above the pivot.\n- $I_{\\text{pivot}} = \\frac{ML^2}{12} + M\\left(\\frac{L}{6}\\right)^2 = \\frac{ML^2}{9}$.\n- Energy: $Mg\\left(\\frac{L}{6}\\right) = \\frac{1}{2}\\left(\\frac{ML^2}{9}\\right)\\omega^2 \\implies \\omega^2 = \\frac{3g}{L} \\implies \\omega = \\mathbf{\\sqrt{\\frac{3g}{L}}}$.",
      "trap": "If pivoted at the bottom end ($d = L/2$), $\\omega = \\sqrt{3g/L}$ too! Why? Because $\\frac{2d}{k^2+d^2}$ happens to give $\\frac{3}{L}$ for BOTH $d=L/2$ and $d=L/6$ ($d_1 d_2 = L^2/12 = k_{\\text{CM}}^2$, centre of percussion duality!).",
      "diagramSvg": null
    },
    {
      "id": "phy-07-066",
      "type": "problem",
      "subtopic": "Hinged Rod Released from Horizontal: Hinge Reaction",
      "q": "**[JEE Practice]** A uniform rod (mass $M$, length $L$) hinged at one end is released from rest in the horizontal position. Find (a) initial $\\alpha$, (b) initial vertical hinge reaction $R_v$.",
      "a": "- **(a)** $\\alpha = \\frac{\\tau}{I} = \\frac{Mg(L/2)}{ML^2/3} = \\mathbf{\\frac{3g}{2L}}$.\n- **(b)** $a_{\\text{CM}} = \\alpha\\frac{L}{2} = \\frac{3g}{4}$; $Mg - R_v = Ma_{\\text{CM}} \\implies R_v = \\mathbf{\\frac{Mg}{4}}$.",
      "trap": "Identical physics to the cut-string problem (21 Jan 2026 S1): $R_v = Mg/4$ and tip acceleration $a_{\\text{tip}} = \\alpha L = 1.5g > g$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-067",
      "type": "problem",
      "subtopic": "Hinged Rod Reaching Vertical Bottom: Tension/Hinge Force",
      "q": "**[JEE Practice]** A uniform rod ($M, L$) hinged at one end is released from horizontal. Find $\\omega$ and the hinge force $R_v$ when it passes through the vertical lowest position.",
      "a": "- **Energy:** $Mg\\frac{L}{2} = \\frac{1}{2}\\left(\\frac{ML^2}{3}\\right)\\omega^2 \\implies \\omega = \\mathbf{\\sqrt{\\frac{3g}{L}}}$.\n- **Centripetal at bottom:** $R_v - Mg = M\\omega^2\\left(\\frac{L}{2}\\right) = \\frac{3}{2}Mg \\implies R_v = \\mathbf{\\frac{5}{2}Mg}$.",
      "trap": "Compare with a point pendulum released from horizontal ($T = 3mg$); for a uniform rod it is $2.5Mg$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-068",
      "type": "problem",
      "subtopic": "Circular Motion Force Direction (2025 S1)",
      "q": "**[JEE Main 4 Apr 2025, Shift 1]** A particle of mass $m$ has position $\\vec{r} = a(\\cos\\omega t\\,\\hat{i} + \\sin\\omega t\\,\\hat{j})$. What is the direction of the net force?",
      "a": "**Opposite to $\\vec{r}$** (centripetal).\n- $\\vec{a} = \\frac{d^2\\vec{r}}{dt^2} = -\\omega^2\\vec{r} \\implies \\vec{F} = -m\\omega^2\\vec{r}$ (antiparallel to $\\vec{r}$).",
      "trap": "Notice $\\vec{\\tau} = \\vec{r}\\times\\vec{F} = \\vec{0}$, so angular momentum $\\vec{L}$ is conserved!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-069",
      "type": "problem",
      "subtopic": "Ladder Against Smooth Wall",
      "q": "**[JEE Practice]** A uniform ladder of mass $m$ leans at angle $\\theta$ to a rough floor (friction $\\mu$) against a smooth vertical wall. Find the minimum $\\mu$ for equilibrium.",
      "a": "**$\\mu_{\\min} = \\frac{1}{2\\tan\\theta} = \\frac{\\cot\\theta}{2}$.**\n- Force balance: $N_f = mg$, $N_w = f_s \\le \\mu mg$.\n- Torque about foot: $N_w L\\sin\\theta = mg\\left(\\frac{L}{2}\\right)\\cos\\theta \\implies N_w = \\frac{mg}{2\\tan\\theta} \\le \\mu mg \\implies \\mu \\ge \\mathbf{\\frac{\\cot\\theta}{2}}$.",
      "trap": "Take torque about the foot (contact with rough floor) to eliminate BOTH $N_f$ and $f_s$ in one equation!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-070",
      "type": "problem",
      "subtopic": "Physical Pendulum Time Period",
      "q": "Write the time period $T$ of small oscillations of a rigid body (mass $M$, MI $I$ about pivot at distance $d$ from CM) and the condition for minimum $T$.",
      "a": "- **$T = 2\\pi\\sqrt{\\frac{I}{Mgd}} = 2\\pi\\sqrt{\\frac{k_{\\text{CM}}^2 + d^2}{gd}}$.**\n- **Minimum $T$** occurs when **$d = k_{\\text{CM}}$**, giving $T_{\\min} = 2\\pi\\sqrt{\\frac{2k_{\\text{CM}}}{g}}$.",
      "trap": "By AM–GM, $\\frac{k^2}{d} + d \\ge 2k$ with equality at $d = k_{\\text{CM}}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-071",
      "type": "problem",
      "subtopic": "Toppling vs Sliding of a Block on Incline",
      "q": "**[JEE Practice]** A uniform rectangular block (width $b$, height $h$) sits on a rough incline of angle $\\theta$. Does it slide or topple first as $\\theta$ increases?",
      "a": "- **Sliding condition:** $\\tan\\theta > \\mu$.\n- **Toppling condition:** Line of action of $mg$ crosses the front edge $\\implies \\tan\\theta > \\frac{b}{h}$.\n- **Topples before sliding** if **$\\mu > \\frac{b}{h}$**; slides first if $\\mu < \\frac{b}{h}$.",
      "trap": "For a cube ($b = h$), toppling happens before sliding iff $\\mu > 1$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-072",
      "type": "problem",
      "subtopic": "Spool Pulled by String at Angle θ",
      "q": "**[JEE Practice]** A yo-yo/spool (inner radius $r$, outer radius $R$) rests on a rough floor and its inner string is pulled at angle $\\theta$ above the horizontal. Which way does it roll?",
      "a": "- Line of action of $F$ passes through the contact point $P$ when $\\cos\\theta_0 = \\frac{r}{R}$.\n- **$\\theta < \\theta_0$** ($\\cos\\theta > r/R$): rolls **forward** (toward the pull).\n- **$\\theta > \\theta_0$** ($\\cos\\theta < r/R$): rolls **backward** (away from the pull).\n- **$\\theta = \\theta_0$:** zero torque about $P$ (tends to slide/spin in place).",
      "trap": "Taking torque about the instantaneous contact point $P$ solves the spool direction in 3 seconds!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-073",
      "type": "problem",
      "subtopic": "Two Drums Brought into Contact (NCERT Exemplar Q26)",
      "q": "**[NCERT Exemplar Q26]** Two hollow drums (radii $R$ and $2R$, parallel fixed axes) spin in opposite senses and are brought into contact until slipping stops. What is the ratio of their final angular speeds $\\omega_1/\\omega_2$?",
      "a": "**$\\frac{\\omega_1}{\\omega_2} = 2$.**\n- Slipping ceases when rim linear speeds match: $R\\omega_1 = (2R)\\omega_2 \\implies \\frac{\\omega_1}{\\omega_2} = \\mathbf{2}$.\n- Note: Net external torque from axle supports is non-zero ($f \\cdot 3R$), so total angular momentum is NOT conserved!",
      "trap": "Axle hinge forces create a non-zero external couple of arm $3R$ — never blindly conserve $L$ when axes are fixed!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-074",
      "type": "problem",
      "subtopic": "Force on Front & Rear Wheels of a Car (NCERT Ex 7.7)",
      "q": "**[NCERT Exercise]** A $1800\\text{ kg}$ car has wheelbase $1.8\\text{ m}$ and CM $1.05\\text{ m}$ behind the front axle. Find the normal force on each front wheel and each back wheel ($g = 9.8\\text{ m/s}^2$).",
      "a": "- **Front axle:** $F_1(1.8) = 1800(9.8)(0.75) \\implies F_1 = 7350\\text{ N} \\implies \\mathbf{3675\\text{ N}}$ per front wheel.\n- **Back axle:** $F_2(1.8) = 1800(9.8)(1.05) \\implies F_2 = 10290\\text{ N} \\implies \\mathbf{5145\\text{ N}}$ per back wheel.",
      "trap": "Remember to divide the axle reaction by $2$ for EACH wheel!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-075",
      "type": "problem",
      "subtopic": "Power Required by Rotor Engine",
      "q": "**[NCERT Exercise]** To keep a rotor spinning at uniform $\\omega = 200\\text{ rad/s}$ against friction, an engine applies torque $180\\text{ N m}$. Find the power required.",
      "a": "**$36\\text{ kW}$.**\n- $P = \\tau\\omega = 180 \\times 200 = 36000\\text{ W} = \\mathbf{36\\text{ kW}}$.",
      "trap": "Uniform $\\omega$ means $\\tau_{\\text{net}} = 0$, so engine torque equals resistive friction torque!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-076",
      "type": "formula",
      "subtopic": "Angular Momentum of Particle & Rigid Body",
      "q": "Write the angular momentum formulas for (a) a single particle, (b) a rigid body about a fixed axis, and (c) a body in general planar motion (translation + rotation).",
      "a": "- **(a) Particle:** $\\vec{L} = \\vec{r}\\times\\vec{p}$, magnitude $L = mvd_\\perp$.\n- **(b) Fixed symmetric axis:** $L = I\\omega$.\n- **(c) General planar motion about origin $O$:** $\\vec{L}_O = \\vec{L}_{\\text{CM}} + \\vec{r}_{\\text{CM}} \\times (M\\vec{v}_{\\text{CM}}) = I_{\\text{CM}}\\vec{\\omega} + \\vec{r}_{\\text{CM}} \\times M\\vec{v}_{\\text{CM}}$.",
      "trap": "Always keep track of the sign (CW vs CCW) when adding $I_{\\text{CM}}\\omega$ and $Mv_{\\text{CM}}r_\\perp$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-077",
      "type": "concept",
      "subtopic": "When Are L and ω NOT Parallel? (NCERT Exemplar Q9 & Q20)",
      "q": "**[NCERT Exemplar Q9 & Q20]** Is $\\vec{L}$ always parallel to $\\vec{\\omega}$ for a rotating rigid body? Why does a half-wheel need an external torque to maintain uniform rotation about an axis through its CM?",
      "a": "- **No!** $\\vec{L} \\parallel \\vec{\\omega}$ ONLY when the rotation axis is a **principal axis of symmetry**.\n- For an asymmetric body (or tilted axis / half-wheel), $\\vec{L}$ precesses around $\\vec{\\omega}$ so $\\frac{d\\vec{L}}{dt} \\neq \\vec{0}$, requiring a continuous **external torque** from the bearings.",
      "trap": "In contrast, linear momentum $\\vec{p} = m\\vec{v}$ is ALWAYS parallel to $\\vec{v}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-078",
      "type": "problem",
      "subtopic": "Particle Moving Along y = x + 4 (2024 S2)",
      "q": "**[JEE Main 29 Jan 2024, Shift 2]** A $5\\text{ kg}$ body moves at uniform speed $3\\sqrt{2}\\text{ m/s}$ in the $xy$-plane along the line $y = x + 4$. Find its angular momentum about the origin.",
      "a": "**$60\\text{ kg m}^2/\\text{s}$.**\n- Perpendicular distance from origin to $x - y + 4 = 0$: $d_\\perp = \\frac{|4|}{\\sqrt{1^2+(-1)^2}} = 2\\sqrt{2}\\text{ m}$.\n- $L = mvd_\\perp = 5 \\times 3\\sqrt{2} \\times 2\\sqrt{2} = \\mathbf{60\\text{ kg m}^2/\\text{s}}$.",
      "trap": "For ANY particle moving at constant velocity along a straight line, $L = mvd_\\perp$ is constant throughout!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-079",
      "type": "problem",
      "subtopic": "Projectile Angular Momentum at Highest Point (2024 & 2025 Repeat!)",
      "q": "**[JEE Main 31 Jan 2024 S2 & 24 Jan 2025 S1]** A mass $m$ is projected from the origin at $45^\\circ$ to the $+x$-axis with speed $v_0$ in the $xy$-plane. Find $\\vec{L}$ about the origin at maximum height.",
      "a": "**$\\frac{mv_0^3}{4\\sqrt{2}g}(-\\hat{k})$** (along negative $z$-axis; $X = 8$ in $\\frac{\\sqrt{2}mv_0^3}{Xg}$).\n- At top: $v = v_0\\cos 45^\\circ = \\frac{v_0}{\\sqrt{2}}$ (along $+\\hat{i}$), $H = \\frac{v_0^2\\sin^2 45^\\circ}{2g} = \\frac{v_0^2}{4g}$.\n- $L = mvH = m\\left(\\frac{v_0}{\\sqrt{2}}\\right)\\left(\\frac{v_0^2}{4g}\\right) = \\mathbf{\\frac{mv_0^3}{4\\sqrt{2}g}}$; clockwise $\\implies -\\hat{k}$.",
      "trap": "This EXACT question repeated in Jan 2024 AND Jan 2025! Check the direction: moving $+x$ at height $+y$ gives $\\hat{j}\\times\\hat{i} = -\\hat{k}$.",
      "diagramSvg": null
    },
    {
      "id": "phy-07-080",
      "type": "problem",
      "subtopic": "Relative Angular Momentum of Two Moving Cars",
      "q": "**[JEE Main 21 Jan 2026, Shift 2]** Two cars $A$ and $B$ (each $10^3\\text{ kg}$) move in the same direction on parallel tracks $10\\text{ m}$ apart at $72\\text{ km/h}$ and $36\\text{ km/h}$. Find the magnitude of angular momentum of $A$ with respect to $B$.",
      "a": "**$10^5\\text{ J s}$.**\n- $v_{\\text{rel}} = 72 - 36 = 36\\text{ km/h} = 10\\text{ m/s}$.\n- $L_{A/B} = m v_{\\text{rel}} d = 10^3 \\times 10 \\times 10 = \\mathbf{10^5\\text{ J s}}$.",
      "trap": "Always convert $\\text{km/h}$ to $\\text{m/s}$ by multiplying by $\\frac{5}{18}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-081",
      "type": "problem",
      "subtopic": "Relative Angular Momentum of Two 3D Particles (2025 S1)",
      "q": "**[JEE Main 22 Jan 2025, Shift 1]** Two $1\\text{ kg}$ particles have $\\vec{r}_A = (t^2, 3nt, 2t)$ and $\\vec{r}_B = (2t, -t^2, 4pt)$. At $t = 1\\text{ s}$, $|\\vec{v}_A| = |\\vec{v}_B|$ and $\\vec{v}_A \\perp \\vec{v}_B$. Find $L$ if $|\\vec{L}_{A/B}| = \\sqrt{L}$.",
      "a": "**$L = 90$.**\n- At $t=1$: $\\vec{v}_A = (2, 3n, 2)$, $\\vec{v}_B = (2, -2, 4p)$.\n- $\\vec{v}_A\\cdot\\vec{v}_B = 4 - 6n + 8p = 0$ and $4 + 9n^2 + 4 = 4 + 4 + 16p^2 \\implies 3n = \\pm 4p$. Solving with $4-6n+8p=0$ gives $p = -\\frac{1}{4}, n = \\frac{1}{3}$.\n- $\\vec{r}_A - \\vec{r}_B = (-1, 2, 3)$, $\\vec{v}_A = (2, 1, 2) \\implies \\vec{L}_{A/B} = (-1,2,3)\\times(2,1,2) = (1, 8, -5) \\implies |\\vec{L}| = \\mathbf{\\sqrt{90}}$.",
      "trap": "Read carefully: angular momentum of $A$ with respect to the **position** of $B$ uses $(\\vec{r}_A - \\vec{r}_B)\\times m\\vec{v}_A$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-082",
      "type": "problem",
      "subtopic": "Three Masses on Equilateral Triangle Colliding",
      "q": "**[JEE Main 29 Jan 2025, Shift 2]** Three equal masses $m$ at vertices $A, B, C$ of an equilateral triangle (side $a$) get initial velocities $v_0$ along $\\widehat{AC}, \\widehat{BA}, \\widehat{CB}$ and interact gravitationally. Find the net angular momentum at collision.",
      "a": "**$\\frac{\\sqrt{3}}{2}amv_0$.**\n- Gravitational forces are purely internal $\\implies \\vec{L}$ about the centroid is conserved.\n- Distance of centroid from each side $= \\frac{a}{2\\sqrt{3}}$. All three give the same sense.\n- $L = 3 \\times m v_0 \\left(\\frac{a}{2\\sqrt{3}}\\right) = \\mathbf{\\frac{\\sqrt{3}}{2}amv_0}$.",
      "trap": "Even though the paths curve wildly under gravity, $L$ about the centroid NEVER changes!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-083",
      "type": "problem",
      "subtopic": "Two Coaxial Discs Dropped Together — Energy Lost Formula",
      "q": "**[NCERT Exemplar Q24 & JEE Main 30 Jan 2024]** Two coaxial discs ($I_1, \\omega_1$ and $I_2, \\omega_2$) are brought gently into contact until they rotate together. State $\\omega_f$ and the KE dissipated $\\Delta K$.",
      "a": "- **Common angular velocity:** $\\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$ (use signed $\\omega$ if opposite).\n- **KE dissipated (by friction):** $\\Delta K = \\mathbf{\\frac{1}{2}\\frac{I_1 I_2}{I_1 + I_2}(\\omega_1 - \\omega_2)^2}$.",
      "trap": "Exact rotational analogue of an inelastic 1D collision $\\frac{1}{2}\\mu(u_1 - u_2)^2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-084",
      "type": "problem",
      "subtopic": "Identical Disc Dropped on Rotating Disc (2024 S1)",
      "q": "**[JEE Main 30 Jan 2024, Shift 1]** A disc ($5\\text{ kg}, R = 2\\text{ m}$) spins at $10\\text{ rad/s}$. An identical stationary disc is placed gently coaxially on it. Find the energy dissipated.",
      "a": "**$250\\text{ J}$.**\n- $I = \\frac{1}{2}(5)(2)^2 = 10\\text{ kg m}^2$.\n- $\\Delta K = \\frac{1}{2}\\frac{I\\cdot I}{2I}(10 - 0)^2 = \\frac{1}{4}(10)(100) = \\mathbf{250\\text{ J}}$ (exactly half of initial $500\\text{ J}$!).",
      "trap": "When an identical stationary disc drops on a spinning disc, ALWAYS exactly **50%** of the initial KE is lost as heat!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-085",
      "type": "problem",
      "subtopic": "Two Unequal Discs Brought into Contact (2024 S2)",
      "q": "**[JEE Main 30 Jan 2024, Shift 2]** Two discs ($I_1 = 4\\text{ kg m}^2, \\omega_1 = 10\\text{ rad/s}$ and $I_2 = 2\\text{ kg m}^2, \\omega_2 = 4\\text{ rad/s}$) are brought coaxially into contact. Find the KE lost.",
      "a": "**$24\\text{ J}$.**\n- $\\Delta K = \\frac{1}{2}\\frac{4 \\times 2}{4 + 2}(10 - 4)^2 = \\frac{1}{2}\\left(\\frac{4}{3}\\right)(36) = \\mathbf{24\\text{ J}}$.",
      "trap": "Reduced-inertia formula $\\frac{1}{2}\\frac{I_1 I_2}{I_1+I_2}(\\omega_1 - \\omega_2)^2$ beats computing $K_i - K_f$ in 5 seconds!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-086",
      "type": "problem",
      "subtopic": "Shrinking Earth — New Duration of Day",
      "q": "**[JEE Main 6 Apr 2024, Shift 1]** If Earth's radius shrinks to $3/4$ of its present value with mass unchanged, find the new duration of a day.",
      "a": "**$13\\text{ hours } 30\\text{ minutes}$** ($13.5\\text{ h}$).\n- $L = \\frac{2}{5}MR^2\\left(\\frac{2\\pi}{T}\\right) = \\text{const} \\implies T \\propto R^2$.\n- $T' = \\left(\\frac{3}{4}\\right)^2 \\times 24 = \\frac{9}{16}\\times 24 = \\mathbf{13.5\\text{ h}} = 13\\text{ h } 30\\text{ min}$.",
      "trap": "For fixed mass, $T \\propto R^2$; if density were fixed instead, $I \\propto R^5$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-087",
      "type": "problem",
      "subtopic": "Sphere Losing Mass at Constant Density (2025 S2)",
      "q": "**[JEE Main 4 Apr 2025, Shift 2]** A uniform-density solid sphere (radius $R$) rotates at $\\omega_1$ and loses mass uniformly while staying spherical (no external torque). Find $x$ if $\\omega = x\\omega_1$ when radius becomes $R/2$.",
      "a": "**$x = 32$.**\n- Constant density: $M \\propto R^3 \\implies I = \\frac{2}{5}MR^2 \\propto R^5$.\n- $I\\omega = \\text{const} \\implies \\omega \\propto R^{-5} \\implies \\omega_2 = 2^5 \\omega_1 = \\mathbf{32\\omega_1}$.",
      "trap": "Careful: 'uniform density' means $M$ drops by $8$ AND $R^2$ drops by $4$, so $I$ drops by $32$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-088",
      "type": "problem",
      "subtopic": "Merry-Go-Round Radial Jump (NCERT Exemplar Q8)",
      "q": "**[NCERT Exemplar Q8]** A person of mass $M$ stands on the rim of a ring merry-go-round (mass $M$, radius $R$) rotating at $\\omega$. The person jumps off **radially** (as seen from the platform). Find the platform's new angular speed.",
      "a": "**$\\omega$ (unchanged!).**\n- Jumping radially (relative to platform) means the person carries away their own tangential velocity $\\omega R$, exerting **zero tangential impulse (zero torque)** on the ring.\n- Hence $L_{\\text{ring}}$ and $\\omega$ remain **unchanged**.",
      "trap": "Only if the person jumps so as to land with **zero** tangential velocity in the ground frame does the platform speed up to $2\\omega$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-089",
      "type": "problem",
      "subtopic": "Impulse Applied to End of Free Rod (2024 S2)",
      "q": "**[JEE Main 1 Feb 2024, Shift 2]** A uniform rod ($2\\text{ kg}$, $30\\text{ cm}$) rests on a smooth horizontal table. An impulse $J = 0.2\\text{ N s}$ hits one end perpendicular to the rod. Find $x$ if it takes $\\frac{\\pi}{x}\\text{ s}$ to turn through $90^\\circ$.",
      "a": "**$x = 4$** ($t = \\frac{\\pi}{4}\\text{ s}$).\n- Angular impulse about CM: $J\\left(\\frac{L}{2}\\right) = I_{\\text{CM}}\\omega = \\frac{ML^2}{12}\\omega \\implies \\omega = \\frac{6J}{ML} = \\frac{6(0.2)}{2(0.3)} = 2\\text{ rad/s}$.\n- Time for $\\frac{\\pi}{2}$ rotation: $t = \\frac{\\pi/2}{2} = \\mathbf{\\frac{\\pi}{4}\\text{ s}} \\implies x = 4$.",
      "trap": "A free rod rotates about its **CM**, NOT its other end — always use $I_{\\text{CM}} = \\frac{ML^2}{12}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-090",
      "type": "problem",
      "subtopic": "Two Masses Sticking to Free Horizontal Bar (2026 S2)",
      "q": "**[JEE Main 22 Jan 2026, Shift 2]** A uniform bar ($12\\text{ cm}$, mass $20m$) lies on a smooth table. Mass $2m$ hits $2\\text{ cm}$ left of CM moving down at speed $v$, and mass $m$ hits $4\\text{ cm}$ right of CM moving up at speed $v$, sticking simultaneously. Find $v/\\omega$.",
      "a": "**$33$.**\n- Conserve $L$ about bar centre: $L_i = (2m)v(2) + mv(4) = 8mv$.\n- $I_f = \\frac{(20m)(12)^2}{12} + (2m)(2)^2 + m(4)^2 = 240m + 8m + 16m = 264m$.\n- $\\omega = \\frac{8mv}{264m} \\implies \\frac{v}{\\omega} = \\frac{264}{8} = \\mathbf{33}$.",
      "trap": "Notice $2m$ going down on the left and $m$ going up on the right BOTH produce **anticlockwise** angular momentum, so they ADD!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-091",
      "type": "problem",
      "subtopic": "Bullet Embedding in Hinged Door (NCERT Exercise)",
      "q": "**[NCERT Exercise]** A $10\\text{ g}$ bullet at $500\\text{ m/s}$ embeds at the centre of a $1.0\\text{ m}$ wide, $12\\text{ kg}$ hinged door. Find $\\omega$ just after impact.",
      "a": "**$0.625\\text{ rad/s}$.**\n- Conserve $L$ about hinge: $mv\\left(\\frac{L}{2}\\right) = \\left(\\frac{ML^2}{3} + m\\left(\\frac{L}{2}\\right)^2\\right)\\omega \\approx \\frac{ML^2}{3}\\omega$.\n- $L_i = 0.01 \\times 500 \\times 0.5 = 2.5\\text{ kg m}^2/\\text{s}$; $I \\approx \\frac{12(1)^2}{3} = 4\\text{ kg m}^2 \\implies \\omega = \\frac{2.5}{4} = \\mathbf{0.625\\text{ rad/s}}$.",
      "trap": "Linear momentum is NOT conserved because the hinge exerts an impulsive reaction, but angular momentum about the hinge IS conserved!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-092",
      "type": "problem",
      "subtopic": "Two Opposite Parallel Particles (NCERT Exemplar Q10)",
      "q": "**[NCERT Exemplar Q10]** Two identical particles (mass $m$, speed $v$) move in opposite directions along parallel lines separated by $d$. What is their total angular momentum about ANY point $A$ in their plane?",
      "a": "**$mvd$ (constant, independent of $A$!).**\n- $\\vec{L}_A = m(\\vec{r}_1 - \\vec{r}_2)\\times\\vec{v}$, and the perpendicular component of $(\\vec{r}_1 - \\vec{r}_2)$ to $\\vec{v}$ is always $d$.",
      "trap": "Since total linear momentum $\\vec{P} = \\vec{0}$, the system's angular momentum is independent of the reference point — just like a force couple!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-093",
      "type": "problem",
      "subtopic": "Particle Bouncing Elastically Off Wall (NCERT Exemplar Q3)",
      "q": "**[NCERT Exemplar Q3]** A particle of mass $m$ moves in the $yz$-plane parallel to $+y$ at $z = a$ with speed $v$, and bounces elastically off a wall at $y = \\text{const}$. Find $\\Delta\\vec{L}$ about the origin.",
      "a": "**$\\Delta\\vec{L} = +2mva\\,\\hat{i}$.**\n- Initially $\\vec{L}_i = (y\\hat{j}+a\\hat{k})\\times(mv\\hat{j}) = -mva\\,\\hat{i}$.\n- After elastic bounce, $\\vec{v}_f = -v\\hat{j} \\implies \\vec{L}_f = +mva\\,\\hat{i}$.\n- $\\Delta\\vec{L} = \\vec{L}_f - \\vec{L}_i = \\mathbf{2mva\\,\\hat{i}}$.",
      "trap": "Always compute $\\vec{L}_f - \\vec{L}_i$ — reversing velocity doubles the change to $2mva$, not $0$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-094",
      "type": "problem",
      "subtopic": "Turntable Man Pulling Dumbbells In (NCERT Exercise)",
      "q": "**[NCERT Exercise]** A man on a frictionless turntable ($I_{\\text{man+table}} = 7.6\\text{ kg m}^2$) holds two $5\\text{ kg}$ weights at $0.9\\text{ m}$ from the axis spinning at $30\\text{ rpm}$, then pulls them to $0.2\\text{ m}$. Find $\\omega_f$ and whether KE changes.",
      "a": "- $I_1 = 7.6 + 2(5)(0.9)^2 = 15.7\\text{ kg m}^2$; $I_2 = 7.6 + 2(5)(0.2)^2 = 8.0\\text{ kg m}^2$.\n- $\\omega_2 = \\frac{15.7}{8.0}\\times 30 \\approx \\mathbf{58.9\\text{ rpm}}$.\n- **KE increases** ($K = \\frac{L^2}{2I}$ increases as $I$ decreases), supplied by **internal muscular work** pulling the masses inward!",
      "trap": "When $L$ is constant, $K = \\frac{L^2}{2I} \\propto \\frac{1}{I}$ — pulling arms in INCREASES kinetic energy!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-095",
      "type": "problem",
      "subtopic": "Centre of Percussion (Zero Hinge Impulse)",
      "q": "**[JEE Practice]** A uniform rod (mass $M$, length $L$) is hinged at one end. At what distance $x$ from the hinge must a perpendicular impulse $J$ strike so the **hinge experiences zero impulsive reaction**?",
      "a": "**$x = \\frac{2L}{3}$** (the Centre of Percussion).\n- Zero hinge impulse $\\implies a_{\\text{CM}} = \\frac{J}{M}$ and $\\omega = \\frac{J x}{I_{\\text{hinge}}} = \\frac{3Jx}{ML^2}$.\n- Kinematic link $v_{\\text{CM}} = \\omega\\frac{L}{2} \\implies \\frac{J}{M} = \\frac{3Jx}{2ML} \\implies x = \\mathbf{\\frac{2L}{3}}$.",
      "trap": "General formula for any hinged body: $x_{\\text{perc}} = \\frac{I_{\\text{hinge}}}{Md} = d + \\frac{k_{\\text{CM}}^2}{d}$ (same as effective length of a physical pendulum!).",
      "diagramSvg": null
    },
    {
      "id": "phy-07-096",
      "type": "problem",
      "subtopic": "Height of Impact for Instant Pure Rolling (NCERT Exemplar Q18)",
      "q": "**[NCERT Exemplar Q18]** A uniform solid sphere (radius $R$) on a rough floor is struck horizontally by a cue at height $h$ above the floor. For what $h$ does it immediately roll **without slipping** (zero friction loss)?",
      "a": "**$h = \\frac{7}{5}R$** (general formula: $h = R(1 + \\beta)$).\n- Impulse $J = Mv$, angular impulse about CM: $J(h - R) = I\\omega = \\beta MR^2(v/R)$.\n- Thus $h - R = \\beta R \\implies h = R(1 + \\beta) = \\mathbf{\\frac{7}{5}R}$.\n- $h > 7R/5$: forward spin; $h = R$: pure translation (slides first); $h < R$: backward spin.",
      "trap": "Billiard-ball classic: $h = \\frac{7}{5}R$ for solid sphere, $\\frac{3}{2}R$ for disc, $2R$ for ring!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-097",
      "type": "formula",
      "subtopic": "Pure Rolling Kinematics & Kinetic Energy",
      "q": "Write the condition for pure rolling on a stationary surface, the velocity of any rim point at angle $\\phi$ from the bottom contact point $P$, and total KE.",
      "a": "- **No-slip condition:** $v_{\\text{CM}} = \\omega R$, $a_{\\text{CM}} = \\alpha R$, $v_P = 0$ ($P$ is the Instantaneous Axis of Rotation, IAOR).\n- **Rim point speed:** $v(\\phi) = 2v_{\\text{CM}}\\sin(\\phi/2)$ $\\implies$ Bottom $= 0$, Side $= \\sqrt{2}v_{\\text{CM}}$, Top $= 2v_{\\text{CM}}$.\n- **Total KE:** $K = \\frac{1}{2}mv^2(1 + \\beta)$, where $\\beta = \\frac{I_{\\text{CM}}}{mR^2}$, and $\\frac{K_{\\text{trans}}}{K_{\\text{rot}}} = \\frac{1}{\\beta}$.",
      "trap": "Since $v_P = 0$, static friction does **ZERO work** in pure rolling — mechanical energy is conserved!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 300\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"300\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">Pure Rolling Kinematics (v = ωR) &amp; Incline Dynamics</text>\n  <!-- Left: Velocity Profile on Wheel -->\n  <rect x=\"16\" y=\"42\" width=\"300\" height=\"242\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"166\" y=\"64\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Rim Speeds (IAOR at Bottom P)</text>\n  <line x1=\"36\" y1=\"238\" x2=\"296\" y2=\"238\" stroke=\"#64748b\" stroke-width=\"2\"/>\n  <circle cx=\"136\" cy=\"170\" r=\"68\" fill=\"#0284c7\" fill-opacity=\"0.16\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/>\n  <circle cx=\"136\" cy=\"170\" r=\"4\" fill=\"#facc15\"/>\n  <circle cx=\"136\" cy=\"102\" r=\"4\" fill=\"#34d399\"/>\n  <circle cx=\"204\" cy=\"170\" r=\"4\" fill=\"#f59e0b\"/>\n  <circle cx=\"136\" cy=\"238\" r=\"4\" fill=\"#f43f5e\"/>\n  <!-- Top arrow 2v -->\n  <line x1=\"136\" y1=\"102\" x2=\"232\" y2=\"102\" stroke=\"#34d399\" stroke-width=\"2.5\"/>\n  <polygon points=\"232,102 223,97 223,107\" fill=\"#34d399\"/>\n  <text x=\"236\" y=\"96\" text-anchor=\"start\" fill=\"#34d399\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">2v (top)</text>\n  <!-- Center arrow v -->\n  <line x1=\"136\" y1=\"170\" x2=\"188\" y2=\"170\" stroke=\"#facc15\" stroke-width=\"2.5\"/>\n  <polygon points=\"188,170 179,165 179,175\" fill=\"#facc15\"/>\n  <text x=\"116\" y=\"166\" text-anchor=\"end\" fill=\"#facc15\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">CM: v</text>\n  <!-- Side arrow sqrt(2)v -->\n  <line x1=\"204\" y1=\"170\" x2=\"246\" y2=\"212\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <polygon points=\"246,212 243,202 236,209\" fill=\"#f59e0b\"/>\n  <text x=\"248\" y=\"218\" text-anchor=\"start\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">√2 v</text>\n  <!-- Bottom P -->\n  <text x=\"136\" y=\"260\" text-anchor=\"middle\" fill=\"#fda4af\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">P (IAOR): v_P = 0</text>\n  <text x=\"166\" y=\"276\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">Any rim point: v(φ) = 2v sin(φ/2)</text>\n  <!-- Right: Incline FBD -->\n  <rect x=\"328\" y=\"42\" width=\"296\" height=\"242\" rx=\"8\" fill=\"#1e293b\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/>\n  <text x=\"476\" y=\"64\" text-anchor=\"middle\" fill=\"#c4b5fd\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Pure Rolling Down Incline</text>\n  <polygon points=\"356,216 592,216 356,114\" fill=\"#334155\" fill-opacity=\"0.45\" stroke=\"#94a3b8\" stroke-width=\"2\"/>\n  <text x=\"536\" y=\"208\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"12\" font-family=\"sans-serif\">θ</text>\n  <circle cx=\"468\" cy=\"134\" r=\"28\" fill=\"#8b5cf6\" fill-opacity=\"0.25\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>\n  <circle cx=\"468\" cy=\"134\" r=\"3.5\" fill=\"#facc15\"/>\n  <!-- Friction up the incline -->\n  <line x1=\"457\" y1=\"159\" x2=\"412\" y2=\"140\" stroke=\"#34d399\" stroke-width=\"2.5\"/>\n  <polygon points=\"412,140 422,139 418,148\" fill=\"#34d399\"/>\n  <text x=\"392\" y=\"132\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">f_s (up)</text>\n  <!-- mg sin theta down incline -->\n  <line x1=\"468\" y1=\"134\" x2=\"522\" y2=\"157\" stroke=\"#f43f5e\" stroke-width=\"2.5\"/>\n  <polygon points=\"522,157 512,158 516,149\" fill=\"#f43f5e\"/>\n  <text x=\"562\" y=\"148\" text-anchor=\"middle\" fill=\"#fda4af\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">mg sinθ</text>\n  <!-- Formulas -->\n  <text x=\"476\" y=\"240\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">a = g sinθ / (1 + β),  v = √(2gh / (1 + β))</text>\n  <text x=\"476\" y=\"258\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">f_s = (β / (1 + β)) mg sinθ</text>\n  <text x=\"476\" y=\"276\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"11\" font-family=\"sans-serif\">No-slip condition: μ_s ≥ (β / (1 + β)) tanθ</text>\n</svg>"
    },
    {
      "id": "phy-07-098",
      "type": "formula",
      "subtopic": "Pure Rolling on an Inclined Plane — Master 4 Equations",
      "q": "For a body with rolling factor $\\beta = I/(mR^2)$ rolling without slipping down an incline of angle $\\theta$ and height $h$, state $a$, $v_{\\text{bottom}}$, $f_s$, and $\\mu_{s,\\min}$.",
      "a": "1. **Acceleration:** $a = \\frac{g\\sin\\theta}{1 + \\beta}$ (independent of $m$ and $R$!)\n2. **Bottom speed:** $v = \\sqrt{\\frac{2gh}{1 + \\beta}}$ (rolling UP: $h_{\\max} = \\frac{v_0^2(1 + \\beta)}{2g}$)\n3. **Static friction (UP the incline):** $f_s = \\frac{\\beta}{1 + \\beta}mg\\sin\\theta$\n4. **No-slip condition:** $\\mu_s \\ge \\frac{\\beta}{1 + \\beta}\\tan\\theta$.",
      "trap": "Notice that $f_s$ acts **UP the incline** BOTH when rolling down AND when rolling up freely!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-099",
      "type": "problem",
      "subtopic": "Rim Point Speeds of a Rolling Wheel (2025 S2)",
      "q": "**[JEE Main 4 Apr 2025, Shift 2]** A wheel rolls without slipping on a plane. The highest point has speed $8\\text{ m/s}$. Find the speed of a rim point at the same horizontal level as the centre.",
      "a": "**$4\\sqrt{2}\\text{ m/s}$.**\n- $v_{\\text{top}} = 2v_{\\text{CM}} = 8 \\implies v_{\\text{CM}} = 4\\text{ m/s}$.\n- Side point: $v_{\\text{side}} = \\sqrt{v_{\\text{CM}}^2 + (\\omega R)^2} = \\sqrt{2}v_{\\text{CM}} = \\mathbf{4\\sqrt{2}\\text{ m/s}}$.",
      "trap": "Direct ratio: $v_{\\text{side}} = \\frac{v_{\\text{top}}}{\\sqrt{2}} = \\frac{8}{\\sqrt{2}} = 4\\sqrt{2}\\text{ m/s}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-100",
      "type": "problem",
      "subtopic": "Work Done to Stop a Rolling Disc (2024 S1)",
      "q": "**[JEE Main 31 Jan 2024, Shift 1]** A solid circular disc of mass $50\\text{ kg}$ rolls without slipping at $v_{\\text{CM}} = 0.4\\text{ m/s}$. Find the magnitude of work done to stop it.",
      "a": "**$6\\text{ J}$.**\n- $W = K_{\\text{total}} = \\frac{1}{2}mv^2(1 + \\beta) = \\frac{1}{2}(50)(0.4)^2\\left(1 + \\frac{1}{2}\\right) = 25(0.16)(1.5) = \\mathbf{6\\text{ J}}$.",
      "trap": "Forgetting the rotational KE ($+\\frac{1}{2}$) gives $4\\text{ J}$ — classic trap!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-101",
      "type": "problem",
      "subtopic": "Ratio of Translational to Rotational KE of Solid Sphere",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** A solid sphere rolls without slipping on a horizontal plane. Find the ratio $K_{\\text{trans}} : K_{\\text{rot}}$.",
      "a": "**$5 : 2$.**\n- $\\frac{K_{\\text{trans}}}{K_{\\text{rot}}} = \\frac{1}{\\beta} = \\frac{1}{2/5} = \\mathbf{\\frac{5}{2}}$.",
      "trap": "Check the order asked: $K_{\\text{trans}} / K_{\\text{rot}} = 5/2$, whereas $K_{\\text{rot}} / K_{\\text{trans}} = 2/5$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-102",
      "type": "problem",
      "subtopic": "Ring vs Solid Sphere KE at Bottom of Incline (2024 S2)",
      "q": "**[JEE Main 27 Jan 2024, Shift 2]** A ring and a solid sphere of equal mass and radius roll from rest down the same incline without slipping. If the ratio of their bottom kinetic energies is $7/x$, find $x$.",
      "a": "**$x = 7$** (ratio $= 1$!).\n- Static friction does zero work in pure rolling $\\implies K_{\\text{bottom}} = mgh$ for **both** bodies!\n- $\\frac{K_{\\text{ring}}}{K_{\\text{sphere}}} = 1 = \\frac{7}{x} \\implies x = \\mathbf{7}$.",
      "trap": "TRAP: Their *speeds* differ, but their *total kinetic energies* are identical ($= mgh$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-103",
      "type": "problem",
      "subtopic": "Solid Cylinder Rolling Down 60° Incline (2024 S1)",
      "q": "**[JEE Main 29 Jan 2024, Shift 1]** A solid cylinder rolls without slipping down a $60^\\circ$ incline ($g = 10\\text{ m/s}^2$). If its acceleration is $\\frac{x}{\\sqrt{3}}\\text{ m/s}^2$, find $x$.",
      "a": "**$x = 10$.**\n- $a = \\frac{g\\sin 60^\\circ}{1 + 1/2} = \\frac{10(\\sqrt{3}/2)}{3/2} = \\frac{10}{\\sqrt{3}} \\implies x = \\mathbf{10}$.",
      "trap": "For a solid cylinder ($\\beta = 1/2$), always $a = \\frac{2}{3}g\\sin\\theta$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-104",
      "type": "problem",
      "subtopic": "Solid Cylinder Rolling Down 45° Incline (2025 S1)",
      "q": "**[JEE Main 24 Jan 2025, Shift 1]** A uniform solid cylinder rolls from rest down a rough $45^\\circ$ incline. Find the linear acceleration of its axis.",
      "a": "**$\\frac{\\sqrt{2}g}{3}$.**\n- $a = \\frac{g\\sin 45^\\circ}{1 + 1/2} = \\frac{g/\\sqrt{2}}{3/2} = \\mathbf{\\frac{\\sqrt{2}g}{3}}$.",
      "trap": "Identical formula $\\frac{2}{3}g\\sin\\theta$ repeated from 2024!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-105",
      "type": "problem",
      "subtopic": "Solid Sphere Rolling Down 30° vs 45° Incline (Same Length L)",
      "q": "**[JEE Main 23 Jan 2025, Shift 1]** A solid sphere rolls from rest down an incline of fixed length $L$ at $30^\\circ$ (bottom speed $v_1$) and then at $45^\\circ$ (bottom speed $v_2$). Find $v_1^2 : v_2^2$.",
      "a": "**$1 : \\sqrt{2}$.**\n- $v^2 = \\frac{2g(L\\sin\\theta)}{1 + \\beta} \\propto \\sin\\theta$.\n- $\\frac{v_1^2}{v_2^2} = \\frac{\\sin 30^\\circ}{\\sin 45^\\circ} = \\frac{1/2}{1/\\sqrt{2}} = \\mathbf{\\frac{1}{\\sqrt{2}}}$.",
      "trap": "If height $h$ were fixed instead of length $L$, then $v_1 = v_2$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-106",
      "type": "problem",
      "subtopic": "Solid Sphere vs Hollow Sphere Time Down Incline (2025 S2)",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** A solid sphere ($t_1$) and a hollow sphere ($t_2$) of equal mass and radius roll from rest down the same incline. Compare $t_1$ and $t_2$.",
      "a": "**$t_1 < t_2$.**\n- $t = \\sqrt{\\frac{2L(1+\\beta)}{g\\sin\\theta}} \\propto \\sqrt{1 + \\beta}$.\n- Solid sphere ($\\beta = 0.40$) $<$ Hollow sphere ($\\beta = 0.67$) $\\implies \\mathbf{t_1 < t_2}$.",
      "trap": "Smaller $\\beta$ ALWAYS wins the rolling race: Solid Sphere $\\to$ Disc $\\to$ Hollow Sphere $\\to$ Ring!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-107",
      "type": "problem",
      "subtopic": "Ring vs Solid Sphere Bottom Speed Ratio (2025 S1)",
      "q": "**[JEE Main 4 Apr 2025, Shift 1]** A ring and a solid sphere roll from rest down the same incline without slipping. Find the exact ratio $v_{\\text{ring}} / v_{\\text{sphere}}$.",
      "a": "**$\\sqrt{\\frac{7}{10}}$** (note: in the integer-type 4 Apr 2025 S1 paper, $\\sqrt{7/10} = \\sqrt{x/5}$ gave $x = 3.5$, rounded to $4$).\n- $\\frac{v_{\\text{ring}}}{v_{\\text{sphere}}} = \\sqrt{\\frac{1 + 2/5}{1 + 1}} = \\sqrt{\\frac{7/5}{2}} = \\mathbf{\\sqrt{\\frac{7}{10}}}$.",
      "trap": "Speed is inversely proportional to $\\sqrt{1+\\beta}$, so the solid sphere is faster by $\\sqrt{10/7}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-108",
      "type": "problem",
      "subtopic": "Rolling Up Incline — Max Height Ratio (2024 S1)",
      "q": "**[JEE Main 4 Apr 2024, Shift 1]** A solid sphere and a hollow cylinder roll up the same incline without slipping with the same initial speed $v$. If $h_1 : h_2 = n : 10$, find $n$.",
      "a": "**$n = 7$.**\n- $h_{\\max} = \\frac{v^2(1 + \\beta)}{2g} \\propto (1 + \\beta)$.\n- $\\frac{h_1}{h_2} = \\frac{1 + 2/5}{1 + 1} = \\frac{7/5}{2} = \\mathbf{\\frac{7}{10}} \\implies n = 7$.",
      "trap": "Going UP with the same $v$, the body with LARGER $\\beta$ (more stored rotational KE) climbs HIGHER!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-109",
      "type": "problem",
      "subtopic": "Identifying Rolling Body from Max Height (2026 S2)",
      "q": "**[JEE Main 5 Apr 2026, Shift 2]** A uniform body rolls up a curved path with initial speed $v_0$ and reaches max height $h_{\\max} = \\frac{7v_0^2}{10g}$. Identify the body.",
      "a": "**Solid sphere.**\n- $h_{\\max} = \\frac{(1 + \\beta)v_0^2}{2g} = \\frac{7v_0^2}{10g} \\implies 1 + \\beta = \\frac{7}{5} \\implies \\beta = \\frac{2}{5} \\implies$ **Solid sphere**.",
      "trap": "Memorize $h_{\\max}/(v_0^2/g)$: Solid sphere $7/10$, Disc $3/4$, Hollow sphere $5/6$, Ring $1$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-110",
      "type": "formula",
      "subtopic": "Force Applied Horizontally at Height h on Rolling Body",
      "q": "A horizontal force $F$ acts at distance $h$ **above the centre** ($h = R$ is the top, $h = 0$ is the centre) of a rolling body ($m, R, \\beta$) on a rough floor. Find $a$ and $f_s$ (forward positive).",
      "a": "- **Torque about bottom contact point $P$:** $F(R + h) = (I_{\\text{CM}} + mR^2)\\alpha = mR^2(1 + \\beta)\\frac{a}{R}$.\n- **Acceleration:** $a = \\mathbf{\\frac{F(1 + h/R)}{m(1 + \\beta)}}$.\n- **Static friction (forward):** $f_s = ma - F = \\mathbf{F\\frac{h/R - \\beta}{1 + \\beta}}$.\n- **Zero friction condition:** $h = \\beta R$!",
      "trap": "Magical sign rule for friction: $h > \\beta R \\implies f_s$ acts **forward**; $h < \\beta R \\implies f_s$ acts **backward**; $h = \\beta R \\implies f_s = 0$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-111",
      "type": "problem",
      "subtopic": "Tangential Force at Top of Solid Sphere (2025 S1)",
      "q": "**[JEE Main 3 Apr 2025, Shift 1]** A tangential force $F = 49\\text{ N}$ acts at the highest point of a $20\\text{ kg}$ solid sphere on a rough horizontal floor (rolls without slipping). Find $a_{\\text{CM}}$.",
      "a": "**$3.5\\text{ m/s}^2$.**\n- At the top ($h = R$): $a = \\frac{2F}{m(1 + \\beta)} = \\frac{2(49)}{20(7/5)} = \\frac{98}{28} = \\mathbf{3.5\\text{ m/s}^2}$.",
      "trap": "Notice static friction acts **forward** here ($f_s = \\frac{3}{7}F = 21\\text{ N}$), helping accelerate the sphere!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-112",
      "type": "problem",
      "subtopic": "Top Force on Solid Sphere vs Spherical Shell (2026 S2)",
      "q": "**[JEE Main 6 Apr 2026, Shift 2]** Equal tangential force $F$ acts at the top of a solid sphere $A$ (mass $5m$) and a spherical shell $B$ (mass $m$) of equal radius on a rough floor (pure rolling). Find $a_A : a_B$.",
      "a": "**$5 : 21$.**\n- $a = \\frac{2F}{M(1 + \\beta)}$.\n- $a_A = \\frac{2F}{5m(7/5)} = \\frac{2F}{7m}$; $a_B = \\frac{2F}{m(5/3)} = \\frac{6F}{5m}$.\n- $\\frac{a_A}{a_B} = \\frac{2/7}{6/5} = \\mathbf{\\frac{5}{21}}$.",
      "trap": "Exact repeat of the $a = \\frac{2F}{M(1+\\beta)}$ pattern from 2025!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-113",
      "type": "problem",
      "subtopic": "Max Force at Centre for Pure Rolling of Disc (NCERT Exemplar Q28)",
      "q": "**[NCERT Exemplar Q28]** A uniform disc ($m, R$) on a rough floor (friction $\\mu$) is pulled horizontally at its **centre** by force $F$. Find $F_{\\max}$ for pure rolling.",
      "a": "**$F_{\\max} = 3\\mu mg$.**\n- At $h = 0$: backward friction $f_s = F\\frac{\\beta}{1+\\beta} = \\frac{1}{3}F$.\n- For no slipping: $\\frac{1}{3}F \\le \\mu mg \\implies F \\le \\mathbf{3\\mu mg}$.",
      "trap": "General formula for central pull: $F_{\\max} = \\frac{1 + \\beta}{\\beta}\\mu mg$ (Sphere: $\\frac{7}{2}\\mu mg$, Disc: $3\\mu mg$, Ring: $2\\mu mg$).",
      "diagramSvg": null
    },
    {
      "id": "phy-07-114",
      "type": "problem",
      "subtopic": "Slipping to Pure Rolling Transition (2026 S2)",
      "q": "**[JEE Main 8 Apr 2026, Shift 2]** A solid cylinder slips on a rough floor ($\\mu_k = 0.25, g = 9.8\\text{ m/s}^2$) with initial $v_0 = 49\\text{ m/s}$ and $\\omega_0 = \\frac{v_0}{4R}$. Find the time until pure rolling begins.",
      "a": "**$5\\text{ s}$.**\n- Kinetic friction $f_k = \\mu_k mg$ gives $a = -\\mu_k g = -2.45\\text{ m/s}^2$ and $\\alpha = \\frac{\\mu_k mgR}{\\frac{1}{2}mR^2} = \\frac{2\\mu_k g}{R} = \\frac{4.9}{R}$.\n- Pure rolling when $v(t) = \\omega(t)R$: $49 - 2.45t = 12.25 + 4.9t \\implies 7.35t = 36.75 \\implies t = \\mathbf{5\\text{ s}}$.",
      "trap": "General time formula: $t = \\frac{\\beta(v_0 - \\omega_0 R)}{(1 + \\beta)\\mu_k g}$! Check: $\\frac{0.5(36.75)}{1.5(2.45)} = 5\\text{ s}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-115",
      "type": "problem",
      "subtopic": "Purely Spinning Disc Placed on Rough Table (NCERT Exemplar Q25)",
      "q": "**[NCERT Exemplar Q25]** A uniform disc ($R$) spinning at $\\omega_0$ ($v_0 = 0$) is placed gently on a rough table ($\\mu_k$). Find the time $t$ and final speed $v_f$ when pure rolling begins.",
      "a": "- **Time:** $t = \\frac{\\beta \\omega_0 R}{(1 + \\beta)\\mu_k g} = \\mathbf{\\frac{\\omega_0 R}{3\\mu_k g}}$.\n- **Final speed:** $v_f = a t = \\mu_k g t = \\mathbf{\\frac{\\omega_0 R}{3}}$.\n- Note: Friction acts **forward** to accelerate CM and decelerate spin!",
      "trap": "You can also get $v_f$ in 1 line by conserving $L$ about the floor contact point: $I\\omega_0 = (I + mR^2)\\frac{v_f}{R} \\implies v_f = \\frac{\\beta}{1+\\beta}\\omega_0 R$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-116",
      "type": "problem",
      "subtopic": "Purely Sliding Sphere Placed on Rough Floor",
      "q": "**[JEE Practice]** A solid sphere ($R$) is launched with pure translation $v_0$ ($\\omega_0 = 0$) on a rough floor ($\\mu_k$). Find its final pure-rolling speed $v_f$ and fraction of KE lost.",
      "a": "- **Conserve $L$ about floor contact line:** $mv_0 R = \\left(mR^2 + \\frac{2}{5}mR^2\\right)\\frac{v_f}{R} \\implies v_f = \\mathbf{\\frac{5}{7}v_0}$.\n- **Fraction of KE lost:** $1 - \\frac{\\frac{1}{2}m(5v_0/7)^2(7/5)}{\\frac{1}{2}mv_0^2} = 1 - \\frac{5}{7} = \\mathbf{\\frac{2}{7}}$ (independent of $\\mu_k$!).",
      "trap": "General pure-slide ($\\omega_0=0$) shortcut: $v_f = \\frac{v_0}{1 + \\beta}$, and fraction of KE lost $= \\frac{\\beta}{1 + \\beta}$ (independent of $\\mu_k$!)",
      "diagramSvg": null
    },
    {
      "id": "phy-07-117",
      "type": "problem",
      "subtopic": "Backspin Ball Returning to Sender",
      "q": "**[JEE Practice]** A solid sphere is thrown forward at speed $v_0$ with **backward** spin $\\omega_0$ on a rough floor. What condition ensures it eventually rolls **backward**?",
      "a": "**$\\omega_0 R > \\frac{5}{2}v_0$** (general: $\\omega_0 R > \\frac{v_0}{\\beta}$).\n- Conserve $L$ about floor line: $L_i = mv_0 R - \\beta mR^2\\omega_0$.\n- For final velocity $v_f < 0$, we need $L_i < 0 \\implies \\mathbf{\\omega_0 R > \\frac{v_0}{\\beta}}$.",
      "trap": "If $\\omega_0 R = v_0 / \\beta$, the sphere comes to a **complete dead stop** ($v_f = 0, \\omega_f = 0$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-118",
      "type": "problem",
      "subtopic": "Rolling on a Moving Plank",
      "q": "**[JEE Practice]** What is the no-slip (pure rolling) condition for a wheel of radius $R$ on top of a horizontal plank moving with acceleration $a_p$?",
      "a": "**$a_{\\text{CM}} - \\alpha R = a_p$** (and $v_{\\text{CM}} - \\omega R = v_p$).\n- The velocity/acceleration of the bottom contact point of the wheel must match that of the plank, NOT zero!",
      "trap": "Never set $v_{\\text{CM}} = \\omega R$ when the supporting surface is moving!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-119",
      "type": "problem",
      "subtopic": "Rolling Down vs Sliding Down Smooth Incline",
      "q": "**[JEE Practice]** A solid sphere rolls down a rough incline of height $h$, while an identical sphere slides down a frictionless incline of the same height $h$. Compare their bottom speeds and times.",
      "a": "- **Speed ratio:** $\\frac{v_{\\text{roll}}}{v_{\\text{slide}}} = \\frac{1}{\\sqrt{1 + \\beta}} = \\mathbf{\\sqrt{\\frac{5}{7}}}$.\n- **Time ratio:** $\\frac{t_{\\text{roll}}}{t_{\\text{slide}}} = \\sqrt{1 + \\beta} = \\mathbf{\\sqrt{\\frac{7}{5}}}$.",
      "trap": "Sliding is always faster than pure rolling because none of the potential energy goes into rotation!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-120",
      "type": "problem",
      "subtopic": "Minimum Friction Coefficient for Incline Pure Rolling",
      "q": "**[JEE Practice]** Compare the minimum coefficient of static friction $\\mu_{\\min}$ needed for pure rolling down an incline of angle $\\theta$ for a solid sphere, disc, and ring.",
      "a": "- **Solid sphere ($\\beta = 2/5$):** $\\mu_{\\min} = \\mathbf{\\frac{2}{7}\\tan\\theta}$.\n- **Disc / Solid cylinder ($\\beta = 1/2$):** $\\mu_{\\min} = \\mathbf{\\frac{1}{3}\\tan\\theta}$.\n- **Ring / Hollow cylinder ($\\beta = 1$):** $\\mu_{\\min} = \\mathbf{\\frac{1}{2}\\tan\\theta}$.",
      "trap": "A ring needs the MOST friction ($\\frac{1}{2}\\tan\\theta$) to avoid slipping; a solid sphere needs the LEAST ($\\frac{2}{7}\\tan\\theta$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-121",
      "type": "problem",
      "subtopic": "Hollow Cylinder Rolling Down — What If μ < (1/2)tanθ?",
      "q": "**[JEE Practice]** A ring rolls down an incline where $\\mu < \\frac{1}{2}\\tan\\theta$. What are $a$ and $\\alpha$?",
      "a": "- It **slips while rolling** ($a > \\alpha R$), so friction is kinetic: $f_k = \\mu mg\\cos\\theta$.\n- **$a = g(\\sin\\theta - \\mu\\cos\\theta)$** and **$\\alpha = \\frac{f_k R}{mR^2} = \\frac{\\mu g\\cos\\theta}{R}$**.",
      "trap": "Once slipping occurs, you CANNOT use $a = \\alpha R$ or $a = \\frac{g\\sin\\theta}{1+\\beta}$ — solve $F = ma$ and $\\tau = I\\alpha$ separately with $f = \\mu mg\\cos\\theta$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-122",
      "type": "problem",
      "subtopic": "Instantaneous Acceleration of Bottom Contact Point",
      "q": "**[JEE Practice]** In pure rolling on a flat horizontal road with constant speed $v$, what is the **acceleration** of the bottom contact point $P$?",
      "a": "**$\\vec{a}_P = \\frac{v^2}{R}$ directed vertically UPWARD (toward the centre)!**\n- Even though $\\vec{v}_P = \\vec{0}$, point $P$ still has centripetal acceleration $\\omega^2 R = \\frac{v^2}{R}$ upward (and zero tangential acceleration if $a_{\\text{CM}} = \\alpha R$ cancels).",
      "trap": "Classic conceptual trap: zero velocity at IAOR does NOT mean zero acceleration!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-123",
      "type": "problem",
      "subtopic": "Yo-Yo Falling Vertically Under Gravity",
      "q": "**[JEE Practice]** A uniform solid cylinder (mass $M$, radius $R$) unwinds from a fixed vertical string wrapped around its rim. Find its downward acceleration $a$ and string tension $T$.",
      "a": "- Same as rolling down a $90^\\circ$ incline ($\\beta = 1/2$): **$a = \\frac{g}{1 + 1/2} = \\frac{2g}{3}$**.\n- **$T = M(g - a) = \\frac{Mg}{3}$**.",
      "trap": "Think of a falling yo-yo as pure rolling down a $\\theta = 90^\\circ$ vertical incline: $a = \\frac{g}{1+\\beta}$ and $T = \\frac{\\beta}{1+\\beta}Mg$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-124",
      "type": "problem",
      "subtopic": "Cylinder Rolling Inside a Large Concave Track",
      "q": "**[JEE Practice]** A small solid sphere (radius $r$) rolls without slipping from rest near the bottom of a large spherical bowl of radius $R$. Find its small-oscillation time period $T$.",
      "a": "**$T = 2\\pi\\sqrt{\\frac{7(R - r)}{5g}}$.**\n- CM moves on a circle of radius $(R - r)$ with effective tangential acceleration $a_t = \\frac{g\\sin\\theta}{1 + \\beta} = \\frac{5}{7}g\\theta$.\n- Thus $\\omega_{\\text{SHM}}^2 = \\frac{5g}{7(R-r)} \\implies T = \\mathbf{2\\pi\\sqrt{\\frac{7(R-r)}{5g}}}$.",
      "trap": "General formula: $T = 2\\pi\\sqrt{\\frac{(1+\\beta)(R-r)}{g}}$ — replace $g$ by $g_{\\text{eff}} = \\frac{g}{1+\\beta}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-07-125",
      "type": "concept",
      "subtopic": "Master Revision Summary — Rotational Motion",
      "q": "List the **6 highest-yield JEE Main 2024–2026 Rotational Motion shortcuts**.",
      "a": "1. **Rolling Factor $\\beta = I/(mR^2)$:** Sphere $2/5$, Disc $1/2$, Shell $2/3$, Ring $1$ $\\implies a = \\frac{g\\sin\\theta}{1+\\beta}$, $h_{\\max} = \\frac{v_0^2(1+\\beta)}{2g}$, $K = \\frac{1}{2}mv^2(1+\\beta)$.\n2. **Scaling Laws:** Fixed-$T$ disc $I \\propto R^4$; variable-$T$ disc $I \\propto R^4 T$; uniform-density sphere $I \\propto R^5$.\n3. **Cavity Method:** $I_{\\text{rem}} = I_{\\text{full}} - (I_{\\text{cut,CM}} + m_{\\text{cut}}d^2)$ (e.g., $R/2$ hole touching rim $= \\frac{13}{32}MR^2$).\n4. **Heavy Atwood Pulley:** Just add $m_{\\text{eff}} = I/R^2$ to the denominator: $a = \\frac{(m_1-m_2)g}{m_1+m_2+I/R^2}$.\n5. **Top-Force Rolling:** $a = \\frac{2F}{m(1+\\beta)}$; general height $h$: $f_s = F\\frac{h/R-\\beta}{1+\\beta}$ (zero at $h = \\beta R$).\n6. **Slipping $\\to$ Rolling & Coaxial Discs:** $t = \\frac{\\beta(v_0 - \\omega_0 R)}{(1+\\beta)\\mu_k g}$; coaxial discs $\\Delta K = \\frac{1}{2}\\frac{I_1 I_2}{I_1+I_2}(\\omega_1 - \\omega_2)^2$.",
      "trap": "These 6 formulas alone solve over 80% of all 2024–2026 JEE Main Rotational Motion questions!",
      "diagramSvg": null
    }
  ]
});
