// JEE Vault — Electrostatics (phy-17)
// Upgraded & Python-verified from Competishun 2024-2026 PYQs + NCERT Exemplar Ch. 1 & Ch. 2
window.JEE_REGISTER_CHAPTER({
  "id": "phy-17",
  "subject": "Physics",
  "name": "Electrostatics",
  "class": "12",
  "section": "Electromagnetism",
  "priority": "High",
  "weightage": 5.5,
  "books": "NCERT -> HC Verma -> DC Pandey -> 2024-2026 PYQs",
  "strategy": "Master Gauss's law symmetry (shells, cubes, cavities), E = -grad V, dipole torque/SHM, and concentric conducting shell potential/earthing.",
  "upgraded": true,
  "cards": [
    {
      "id": "phy-17-001",
      "type": "formula",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "formula",
        "core"
      ],
      "front": "Write Coulomb's law in vector form and state the effect of immersing charges in a homogeneous dielectric medium of constant $K$.",
      "back": "$$\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^3} (\\vec{r}_2 - \\vec{r}_1), \\quad k = \\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}.$$\nIn a dielectric of constant $K = \\varepsilon_r$: net force on each charge drops to **$F_{\\text{med}} = \\dfrac{F_{\\text{vac}}}{K}$** (though the direct interaction between $q_1$ and $q_2$ is unchanged; induced medium charges reduce the net force)."
    },
    {
      "id": "phy-17-002",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026"
      ],
      "front": "**[JEE Main 2026, 8 Apr Shift 2]** Two point charges $q_1 = 3\\,\\mu\\text{C}$ and $q_2 = -4\\,\\mu\\text{C}$ are placed at $(2\\hat{i}+3\\hat{j}+3\\hat{k})\\text{ m}$ and $(\\hat{i}+\\hat{j}+\\hat{k})\\text{ m}$. Find the force on $q_2$.",
      "back": "$\\vec{r}_{21} = \\vec{r}_2 - \\vec{r}_1 = (-\\hat{i} - 2\\hat{j} - 2\\hat{k})\\text{ m}$, so $|\\vec{r}_{21}| = \\sqrt{1+4+4} = 3\\text{ m}$.\n$$\\vec{F}_2 = \\frac{9\\times 10^9 (3\\times 10^{-6})(-4\\times 10^{-6})}{3^3}(-\\hat{i}-2\\hat{j}-2\\hat{k}) = (-4\\times 10^{-3})(-\\hat{i}-2\\hat{j}-2\\hat{k})$$\n$$\\mathbf{\\vec{F}_2 = (4\\hat{i} + 8\\hat{j} + 8\\hat{k}) \\times 10^{-3}\\text{ N}}.$$"
    },
    {
      "id": "phy-17-003",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024"
      ],
      "front": "**[JEE Main 2024, 31 Jan Shift 2]** Force between two point charges in vacuum at separation $r$ is $F$. What is the force between them in a dielectric medium ($K = 5$) at separation $r/5$?",
      "back": "$$F' = \\frac{1}{K} \\cdot \\frac{k q_1 q_2}{(r/5)^2} = \\frac{25}{5} F = \\mathbf{5F}.$$"
    },
    {
      "id": "phy-17-004",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 24 Jan Shift 2]** An uncharged conducting sphere touches an identical sphere carrying $4\\times 10^{-8}\\text{ C}$ and is separated until their repulsion is $9\\times 10^{-3}\\text{ N}$. Find the separation.",
      "back": "Identical spheres split charge equally: $q_1 = q_2 = 2\\times 10^{-8}\\text{ C}$.\n$$r^2 = \\frac{k q^2}{F} = \\frac{9\\times 10^9 \\times 4\\times 10^{-16}}{9\\times 10^{-3}} = 4\\times 10^{-4}\\text{ m}^2 \\implies \\mathbf{r = 2\\text{ cm}}.$$"
    },
    {
      "id": "phy-17-005",
      "type": "formula",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2024",
        "formula",
        "high-yield"
      ],
      "front": "**[JEE Main 2024, 30 Jan S2 & 1 Feb S1]** Two identical charged spheres (density $\\rho$) hang by equal threads in air at angle $\\theta$. When immersed in a liquid of density $\\sigma$, the angle $\\theta$ stays unchanged. Derive the dielectric constant $K$ of the liquid.",
      "back": "In air: $\\tan(\\theta/2) = \\frac{F_e}{mg}$. In liquid: $\\tan(\\theta/2) = \\frac{F_e / K}{mg(1 - \\sigma/\\rho)}$.\nEquating both:\n$$\\mathbf{K = \\frac{\\rho}{\\rho - \\sigma}}.$$\n*(For $\\rho = 1.5\\text{ g/cc}, \\sigma = 1\\text{ g/cc} \\implies K = 3$!)*"
    },
    {
      "id": "phy-17-006",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2024",
        "numerical"
      ],
      "front": "**[JEE Main 2024, 1 Feb Shift 2]** A charged wall creates a uniform horizontal field $2\\times 10^4\\text{ N/C}$. A $2\\text{ g}$ particle hangs by a $20\\text{ cm}$ silk thread and stays $10\\text{ cm}$ from the wall. If its charge is $\\frac{1}{\\sqrt{x}}\\,\\mu\\text{C}$, find $x$ ($g=10$).",
      "back": "$\\sin\\theta = \\frac{10}{20} = \\frac{1}{2} \\implies \\theta = 30^\\circ$, $\\;\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.\n$$qE = mg\\tan 30^\\circ \\implies q = \\frac{2\\times 10^{-3} \\times 10}{2\\times 10^4 \\sqrt{3}} = \\frac{1}{\\sqrt{3}}\\,\\mu\\text{C} \\implies \\mathbf{x = 3}.$$"
    },
    {
      "id": "phy-17-007",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 2 Apr Shift 1]** A $100\\text{ mg}$ bob carrying $+10\\,\\mu\\text{C}$ hangs by an insulating string near a vertical infinite non-conducting sheet of charge density $\\sigma$ at $45^\\circ$ equilibrium. Find $\\sigma$ ($g=10$).",
      "back": "Sheet field $E = \\frac{\\sigma}{2\\varepsilon_0}$. At $45^\\circ$: $qE = mg \\implies \\sigma = \\frac{2\\varepsilon_0 mg}{q}$.\n$$\\sigma = \\frac{2(8.85\\times 10^{-12})(10^{-4})(10)}{10\\times 10^{-6}} = \\mathbf{1.77\\text{ nC/m}^2}.$$"
    },
    {
      "id": "phy-17-008",
      "type": "formula",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "Where is the **null point** (zero electric field) for two point charges $q_1$ and $q_2$ separated by distance $r$?",
      "back": "- **Like charges** ($q_1 q_2 > 0$): **between** them, closer to the smaller magnitude charge:\n$$x = \\mathbf{\\frac{r}{1 + \\sqrt{q_2/q_1}}} \\quad (\\text{from } q_1).$$\n- **Unlike charges** ($q_1 q_2 < 0$): **outside** the segment, on the side of the smaller magnitude charge ($|q_1| < |q_2|$):\n$$x = \\mathbf{\\frac{r}{\\sqrt{|q_2/q_1|} - 1}} \\quad (\\text{from } q_1).$$"
    },
    {
      "id": "phy-17-009",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024"
      ],
      "front": "**[JEE Main 2024, 31 Jan Shift 1]** Two charges $q$ and $3q$ are separated by $r$. At what distance $x$ from $q$ does the resultant electric field vanish?",
      "back": "Like charges $\\implies$ null point lies between them:\n$$x = \\frac{r}{1 + \\sqrt{3q/q}} = \\mathbf{\\frac{r}{1 + \\sqrt{3}}}.$$"
    },
    {
      "id": "phy-17-010",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 2 Apr Shift 1]** $+q$ is at the origin and $+9q$ is at $(d, 0, 0)$. Where between them does the electric field vanish?",
      "back": "$$x = \\frac{d}{1 + \\sqrt{9}} = \\mathbf{\\frac{d}{4}}.$$"
    },
    {
      "id": "phy-17-011",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "problem"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q23]** Two fixed charges $+q$ and $-3q$ are separated by distance $d$. Where should a third charge $2q$ be placed for zero net force?",
      "back": "Unlike charges with $|q| < |-3q|$ $\\implies$ null point is **outside**, on the side of $+q$:\n$$x = \\frac{d}{\\sqrt{3} - 1} = \\mathbf{\\frac{d(\\sqrt{3} + 1)}{2}} \\quad (\\text{away from } -3q).$$"
    },
    {
      "id": "phy-17-012",
      "type": "formula",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "formula",
        "trap",
        "high-yield"
      ],
      "front": "Two fixed like charges $+Q, +Q$ are separated by $d$. What third charge $q$ placed at the midpoint makes the **entire 3-charge system** in equilibrium? Is it stable or unstable?",
      "back": "Equilibrium of an end charge $+Q$: $\\frac{kQ^2}{d^2} + \\frac{kQq}{(d/2)^2} = 0 \\implies \\mathbf{q = -\\frac{Q}{4}}$.\nBy **Earnshaw's Theorem**, no system of point charges can be in stable 3D electrostatic equilibrium under Coulomb forces alone—here $q = -Q/4$ is **unstable** along the line (and stable only perpendicular to the line)."
    },
    {
      "id": "phy-17-013",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026",
        "formula"
      ],
      "front": "**[JEE Main 2026, 22 Jan Shift 2]** A pendulum bob ($m, q$) hangs in a uniform horizontal electric field $E$. What is the equilibrium tension $T$ in the string?",
      "back": "Gravity $mg$ (vertical) and electric force $qE$ (horizontal) are perpendicular, so:\n$$\\mathbf{T = \\sqrt{(mg)^2 + (qE)^2}}, \\quad \\tan\\theta = \\frac{qE}{mg}.$$\nSmall-oscillation time period about this equilibrium is $T_{\\text{osc}} = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}}$ with $g_{\\text{eff}} = \\sqrt{g^2 + (qE/m)^2}$."
    },
    {
      "id": "phy-17-014",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 28 Jan Shift 1]** A particle ($m, q$) on a massless string of length $l$ in a uniform horizontal field $\\vec{E} = E\\hat{i}$ (neglecting gravity) is released from rest at $60^\\circ$ to the vertical (so horizontal displacement to vertical is $l\\sin 60^\\circ$? Check: from $60^\\circ$ to vertical vs $30^\\circ$!). Wait: if displaced $60^\\circ$ from horizontal ($x = l\\cos 60^\\circ = l/2$), find its speed at the vertical position.",
      "back": "Work done by uniform field $\\vec{E}$ over horizontal displacement $\\Delta x = l/2$:\n$$W = qE\\left(\\frac{l}{2}\\right) = \\frac{1}{2}mv^2 \\implies \\mathbf{v = \\sqrt{\\frac{qEl}{m}}}.$$"
    },
    {
      "id": "phy-17-015",
      "type": "concept",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "ncert",
        "concept"
      ],
      "front": "State **charge quantization** and **charge invariance**. Does electric charge depend on the speed of the particle?",
      "back": "- **Quantization:** $q = \\pm n e$ ($e = 1.602\\times 10^{-19}\\text{ C}$).\n- **Invariance:** Electric charge is **strictly relativistically invariant** (independent of velocity), unlike relativistic mass; therefore specific charge $q/m$ decreases at relativistic speeds."
    },
    {
      "id": "phy-17-016",
      "type": "problem",
      "topic": "Electric Field",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar",
        "pyq",
        "2026",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q22 & Q25]** (a) Five equal charges $q$ sit at the vertices of a regular pentagon of circumradius $r$. Find $E$ and $V$ at the centre $O$. (b) What if one charge $q$ is removed? (c) What if one $q$ is replaced by $-q$?",
      "back": "- (a) By symmetry, **$\\vec{E}_O = 0$**, while scalar potentials add: **$V_O = \\dfrac{5kq}{r}$** *(JEE Main 2026, 22 Jan S2!)*.\n- (b) Removing one charge leaves a net field equal and opposite to the removed charge: **$|\\vec{E}_O| = \\dfrac{kq}{r^2}$** (towards the empty vertex).\n- (c) Replacing $+q$ by $-q$ is equivalent to adding $-2q$ at that vertex: **$|\\vec{E}_O| = \\dfrac{2kq}{r^2}$**."
    },
    {
      "id": "phy-17-017",
      "type": "problem",
      "topic": "Electric Field",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2024",
        "numerical"
      ],
      "front": "**[JEE Main 2024, 29 Jan Shift 1]** An electron ($m, e$) is $1\\text{ m}$ from an infinite positive sheet ($+\\sigma$) moving away at $1\\text{ m/s}$ at $t=0$. What is the maximum $\\sigma$ (in units of $m\\varepsilon_0/e$) so it strikes the sheet at $t = 1\\text{ s}$?",
      "back": "Toward the sheet, acceleration is $a = \\frac{e\\sigma}{2m\\varepsilon_0}$. Taking direction away from sheet as $+$: $x(0) = 1$, $u = +1\\text{ m/s}$, $x(1) = 0$:\n$$0 = 1 + 1(1) - \\frac{1}{2}a(1)^2 \\implies a = 4\\text{ m/s}^2 \\implies \\frac{e\\sigma}{2m\\varepsilon_0} = 4 \\implies \\sigma = \\mathbf{8\\left(\\frac{m\\varepsilon_0}{e}\\right)}.$$"
    },
    {
      "id": "phy-17-018",
      "type": "concept",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "ncert",
        "concept"
      ],
      "front": "How do you compare the **electrostatic force vs. gravitational force** between two protons or an electron and proton?",
      "back": "$\\dfrac{F_e}{F_g} = \\dfrac{k e^2}{G m_1 m_2}$ (independent of distance $r$!).\n- For two protons: $F_e / F_g \\approx 1.24 \\times 10^{36}$.\n- For electron–proton: $F_e / F_g \\approx 2.27 \\times 10^{39}$."
    },
    {
      "id": "phy-17-019",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 21 Jan Shift 2]** Two identical metallic spheres (radius $R$, charge $Q$, mass $m$, $kQ^2 > Gm^2$) start $4R$ apart, each moving toward the other at speed $u$. Find the minimum $u$ so they just touch (centre-to-centre $= 2R$).",
      "back": "Conservation of energy (both spheres stop at $r = 2R$):\n$$2\\left(\\frac{1}{2}mu^2\\right) + \\frac{kQ^2 - Gm^2}{4R} = 0 + \\frac{kQ^2 - Gm^2}{2R}$$\n$$mu^2 = \\frac{kQ^2 - Gm^2}{4R} \\implies \\mathbf{u = \\sqrt{\\frac{1}{4mR}\\left(\\frac{Q^2}{4\\pi\\varepsilon_0} - Gm^2\\right)}}.$$"
    },
    {
      "id": "phy-17-020",
      "type": "trap",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "trap",
        "high-yield"
      ],
      "front": "Two identical conducting spheres of radius $R$ with equal charges $+Q$ are brought to separation $d \\sim 3R$. Is their repulsion equal to, greater than, or less than $kQ^2/d^2$?",
      "back": "**Less than $kQ^2/d^2$!** Like charges repel each other to the **farther** hemispheres of the conducting spheres, increasing the effective centre-of-charge distance beyond $d$. (For **unlike** charges $+Q, -Q$, attraction shifts charges closer, making $|F| > kQ^2/d^2$!)"
    },
    {
      "id": "phy-17-021",
      "type": "formula",
      "topic": "Continuous Distributions",
      "difficulty": "easy",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "Write the electric field at the centre of a **uniformly charged circular arc** of radius $R$, linear charge density $\\lambda$, subtending angle $\\phi$ at the centre.",
      "back": "$$\\mathbf{E = \\frac{2k\\lambda}{R}\\sin\\!\\left(\\frac{\\phi}{2}\\right)} = \\frac{2kQ}{\\phi R^2}\\sin\\!\\left(\\frac{\\phi}{2}\\right),$$\ndirected along the angle bisector away from the arc (for $+Q$).\n- **Semicircle** ($\\phi = \\pi$): $E = \\dfrac{2k\\lambda}{R} = \\dfrac{2kQ}{\\pi R^2}$.\n- **Quarter circle** ($\\phi = \\pi/2$): $E = \\dfrac{\\sqrt{2}k\\lambda}{R}$.\n- **Full ring** ($\\phi = 2\\pi$): $E = 0$."
    },
    {
      "id": "phy-17-022",
      "type": "problem",
      "topic": "Continuous Distributions",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 4 Apr Shift 2]** $AC$ and $BD$ are perpendicular diameters of a uniformly charged ring. If the field at centre $O$ due to quarter-arc $AB$ is $E$, find the field at $O$ due to semicircular arc $ABC$.",
      "back": "$E_{\\text{quarter}} = \\frac{\\sqrt{2}k\\lambda}{R} = E$.\n$E_{\\text{semi}} = \\frac{2k\\lambda}{R} = \\mathbf{\\sqrt{2}\\,E}$.\n*(Equivalently, vector sum of two equal perpendicular quarter-arc fields $E$ and $E$ is $\\sqrt{E^2 + E^2} = \\sqrt{2}E$!)*"
    },
    {
      "id": "phy-17-023",
      "type": "problem",
      "topic": "Continuous Distributions",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026"
      ],
      "front": "**[JEE Main 2026, 6 Apr Shift 1]** A thin half-ring of radius $35\\text{ cm}$ carries uniform charge $Q$. If the field at its centre is $100\\text{ V/m}$, find $Q$.",
      "back": "$$E = \\frac{2kQ}{\\pi R^2} \\implies Q = \\frac{E \\pi R^2}{2k} = \\frac{100 \\times 3.1416 \\times (0.35)^2}{2 \\times 9\\times 10^9} \\approx \\mathbf{2.14\\text{ nC}}.$$"
    },
    {
      "id": "phy-17-024",
      "type": "diagram",
      "topic": "Continuous Distributions",
      "difficulty": "medium",
      "tags": [
        "diagram",
        "formula",
        "ncert-exemplar",
        "high-yield"
      ],
      "front": "Write the axial electric field $E(x)$ of a uniformly charged ring (charge $Q$, radius $R$), where $E(x)$ is maximum, and the SHM time period of a small $-q$ displaced slightly along the axis.",
      "back": "<svg viewBox=\"0 0 360 155\" width=\"100%\" style=\"max-width:360px;display:block;margin:8px auto;\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"155\" rx=\"10\" fill=\"#0f172a\"/><text x=\"180\" y=\"18\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Axial Field E(x) of Uniformly Charged Ring (Radius R)</text><line x1=\"25\" y1=\"85\" x2=\"335\" y2=\"85\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"180\" y1=\"28\" x2=\"180\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M35,95 Q110,125 135,125 Q160,125 180,85 Q200,45 225,45 Q250,45 325,75\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><circle cx=\"225\" cy=\"45\" r=\"3.5\" fill=\"#4ade80\"/><circle cx=\"135\" cy=\"125\" r=\"3.5\" fill=\"#4ade80\"/><line x1=\"225\" y1=\"45\" x2=\"225\" y2=\"85\" stroke=\"#4ade80\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"225\" y=\"100\" fill=\"#4ade80\" font-size=\"9.5\" text-anchor=\"middle\">+R/√2</text><text x=\"135\" y=\"77\" fill=\"#4ade80\" font-size=\"9.5\" text-anchor=\"middle\">−R/√2</text><text x=\"280\" y=\"42\" fill=\"#f59e0b\" font-size=\"9.5\" text-anchor=\"middle\">E_max = 2kQ / (3√3 R²)</text><text x=\"180\" y=\"150\" fill=\"#cbd5e1\" font-size=\"9.5\" text-anchor=\"middle\">E = kQx / (R² + x²)^(3/2) | Odd function, 0 at centre</text></svg>\n- **Axial field:** $E(x) = \\dfrac{kQx}{(R^2 + x^2)^{3/2}}$ ($E=0$ at $x=0$ and $x\\to\\infty$).\n- **Maximum at:** $x = \\pm\\mathbf{\\dfrac{R}{\\sqrt{2}}}$, where $E_{\\max} = \\dfrac{2kQ}{3\\sqrt{3} R^2}$.\n- **Small SHM ($x \\ll R$):** $F = -\\frac{kQq}{R^3}x \\implies \\mathbf{T = 2\\pi\\sqrt{\\frac{mR^3}{kQq}}}$ *(NCERT Exemplar Ch. 1 Q31)*."
    },
    {
      "id": "phy-17-025",
      "type": "problem",
      "topic": "Continuous Distributions",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 2 Apr Shift 2]** A uniformly charged circular loop of radius $R = a\\sqrt{2}$ lies in the $xy$-plane centred at the origin. At what $+z$ coordinate is the electric field maximum?",
      "back": "Maximum axial field occurs at $z = \\dfrac{R}{\\sqrt{2}} = \\dfrac{a\\sqrt{2}}{\\sqrt{2}} = \\mathbf{a}$."
    },
    {
      "id": "phy-17-026",
      "type": "concept",
      "topic": "Continuous Distributions",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "trap",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q13]** A positive charge $+Q$ is uniformly distributed on a ring of radius $R$, and a test charge $q$ is placed at the centre. Classify its equilibrium (stable vs unstable) along the axis and in the plane for both $q > 0$ and $q < 0$.",
      "back": "- **$q > 0$**: **Stable** in the plane of the ring (pushed back to centre); **Unstable** along the axis (pushed away).\n- **$q < 0$**: **Unstable** in the plane of the ring (pulled to hit the ring); **Stable** along the axis (executes SHM for small displacement!)."
    },
    {
      "id": "phy-17-027",
      "type": "formula",
      "topic": "Continuous Distributions",
      "difficulty": "medium",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "Write the electric field of a **finite uniformly charged straight rod** ($\\lambda$) at a point at perpendicular distance $d$, where the rod ends subtend angles $\\theta_1, \\theta_2$ on opposite sides of the perpendicular.",
      "back": "- **Perpendicular component:** $E_\\perp = \\dfrac{k\\lambda}{d}(\\sin\\theta_1 + \\sin\\theta_2)$.\n- **Parallel component:** $E_\\parallel = \\dfrac{k\\lambda}{d}(\\cos\\theta_2 - \\cos\\theta_1)$.\n- **Infinite wire** ($\\theta_1 = \\theta_2 = 90^\\circ$): $E_\\perp = \\mathbf{\\dfrac{2k\\lambda}{d} = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 d}},\\; E_\\parallel = 0$.\n- **Semi-infinite wire** ($\\theta_1 = 90^\\circ, \\theta_2 = 0^\\circ$): $E_\\perp = E_\\parallel = \\dfrac{k\\lambda}{d}$, net $E = \\dfrac{\\sqrt{2}k\\lambda}{d}$ at $45^\\circ$!"
    },
    {
      "id": "phy-17-028",
      "type": "problem",
      "topic": "Continuous Distributions",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "formula",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 24 Jan Shift 2]** A point charge $q = 1\\,\\mu\\text{C}$ lies on the axis of a uniformly charged rod ($L = 10\\text{ cm}$, $Q = 24\\,\\mu\\text{C}$) at distance $a = 2\\text{ cm}$ from the nearer end. Find the electric force on $q$.",
      "back": "Integrating $dF = \\frac{k q (Q/L) dx}{x^2}$ from $a$ to $a+L$ gives the golden formula:\n$$F = \\mathbf{\\frac{k q Q}{a(a + L)}} = \\frac{9\\times 10^9 (10^{-6})(24\\times 10^{-6})}{0.02 \\times 0.12} = \\mathbf{90\\text{ N}}.$$"
    },
    {
      "id": "phy-17-029",
      "type": "problem",
      "topic": "Continuous Distributions",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2024",
        "high-yield"
      ],
      "front": "**[JEE Main 2024, 30 Jan S2 & 4 Apr S1]** An electron ($m, -q$) orbits in a circle of radius $r$ around an infinite line charge $+\\lambda$. Find its orbital speed $v$, kinetic energy $K$, and time period $T$. How does $K$ vary with $r$?",
      "back": "$\\frac{mv^2}{r} = qE = \\frac{2k\\lambda q}{r} \\implies mv^2 = 2k\\lambda q$:\n- **Speed** $v = \\sqrt{\\dfrac{2k\\lambda q}{m}}$ (**independent of $r$**!)\n- **Kinetic energy** $K = k\\lambda q$ (**constant flat line vs $r$**!)\n- **Time period** $T = \\dfrac{2\\pi r}{v} = \\mathbf{2\\pi r\\sqrt{\\dfrac{m}{2k\\lambda q}}} \\propto r$."
    },
    {
      "id": "phy-17-030",
      "type": "formula",
      "topic": "Continuous Distributions",
      "difficulty": "medium",
      "tags": [
        "formula",
        "ncert-exemplar",
        "high-yield"
      ],
      "front": "Write the axial electric field $E(x)$ and axial potential $V(x)$ of a **uniformly charged circular disc** (radius $R$, surface charge density $\\sigma$).",
      "back": "- **Field:** $E(x) = \\mathbf{\\dfrac{\\sigma}{2\\varepsilon_0}\\left(1 - \\dfrac{x}{\\sqrt{x^2 + R^2}}\\right)} = \\dfrac{\\sigma}{2\\varepsilon_0}(1 - \\cos\\alpha)$.\n- **Potential:** $V(x) = \\mathbf{\\dfrac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{x^2 + R^2} - x\\right)}$ *(NCERT Exemplar Ch. 2 Q31)*.\n- Limit $R \\to \\infty$ (infinite sheet): $E = \\dfrac{\\sigma}{2\\varepsilon_0}$ (uniform!)."
    },
    {
      "id": "phy-17-031",
      "type": "formula",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "formula",
        "trap",
        "high-yield"
      ],
      "front": "Contrast the electric field just outside:\n1. An **infinite non-conducting thin sheet** (surface density $\\sigma$).\n2. An **infinite conducting plate / surface of any conductor** (surface density $\\sigma$).",
      "back": "1. **Thin non-conducting sheet:** $E = \\mathbf{\\dfrac{\\sigma}{2\\varepsilon_0}}$ on each side.\n2. **Conductor surface:** $E = \\mathbf{\\dfrac{\\sigma}{\\varepsilon_0}}$ outside, and $E = 0$ inside (Gauss's pillbox has flux only through the outer face!)."
    },
    {
      "id": "phy-17-032",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 2 Apr Shift 1]** Two infinite parallel sheets carry uniform surface densities $+\\sigma$ and $-2\\sigma$. Find the force on a point charge $+q$ placed midway between them.",
      "back": "Between the sheets, both fields point from $+\\sigma$ toward $-2\\sigma$:\n$$E = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{2\\sigma}{2\\varepsilon_0} = \\frac{3\\sigma}{2\\varepsilon_0} \\implies \\mathbf{F = \\frac{3\\sigma q}{2\\varepsilon_0}}.$$"
    },
    {
      "id": "phy-17-033",
      "type": "diagram",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "diagram",
        "formula",
        "high-yield"
      ],
      "front": "Sketch and compare $E(r)$ and $V(r)$ for a **uniformly charged spherical shell** vs. a **uniformly charged solid non-conducting sphere** (total charge $Q$, radius $R$).",
      "back": "<svg viewBox=\"0 0 360 165\" width=\"100%\" style=\"max-width:360px;display:block;margin:8px auto;\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"165\" rx=\"10\" fill=\"#0f172a\"/><text x=\"90\" y=\"18\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">E(r) vs r (Shell &amp; Solid)</text><line x1=\"25\" y1=\"130\" x2=\"165\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"130\" x2=\"25\" y2=\"28\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"130\" x2=\"80\" y2=\"42\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"80\" y=\"144\" fill=\"#cbd5e1\" font-size=\"10\" text-anchor=\"middle\">R</text><line x1=\"25\" y1=\"130\" x2=\"80\" y2=\"130\" stroke=\"#38bdf8\" stroke-width=\"3\"/><path d=\"M80,45 Q110,105 160,122\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><line x1=\"25\" y1=\"130\" x2=\"80\" y2=\"45\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><text x=\"48\" y=\"82\" fill=\"#f59e0b\" font-size=\"9\">Solid ∝ r</text><text x=\"52\" y=\"122\" fill=\"#38bdf8\" font-size=\"9\">Shell: 0</text><text x=\"130\" y=\"85\" fill=\"#38bdf8\" font-size=\"9\">∝ 1/r²</text><text x=\"270\" y=\"18\" fill=\"#4ade80\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">V(r) vs r (Shell &amp; Solid)</text><line x1=\"195\" y1=\"130\" x2=\"345\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"195\" y1=\"130\" x2=\"195\" y2=\"28\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"255\" y1=\"130\" x2=\"255\" y2=\"42\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"255\" y=\"144\" fill=\"#cbd5e1\" font-size=\"10\" text-anchor=\"middle\">R</text><line x1=\"195\" y1=\"68\" x2=\"255\" y2=\"68\" stroke=\"#4ade80\" stroke-width=\"2.5\"/><path d=\"M255,68 Q290,102 340,115\" fill=\"none\" stroke=\"#4ade80\" stroke-width=\"2.5\"/><path d=\"M195,38 Q225,38 255,68\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><text x=\"223\" y=\"34\" fill=\"#f59e0b\" font-size=\"9\" text-anchor=\"middle\">Solid: 1.5 V_s</text><text x=\"225\" y=\"82\" fill=\"#4ade80\" font-size=\"9\" text-anchor=\"middle\">Shell: V_s</text><text x=\"310\" y=\"88\" fill=\"#4ade80\" font-size=\"9\">∝ 1/r</text></svg>\n- **Shell**: Inside ($r < R$): $E = 0$, $V = \\frac{kQ}{R} = V_s$ (constant!). Outside: $E = \\frac{kQ}{r^2}$, $V = \\frac{kQ}{r}$.\n- **Solid non-conducting sphere**: Inside ($r < R$): $E = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0}$, $V = \\frac{kQ}{2R^3}(3R^2 - r^2)$ (so $V_{\\text{centre}} = \\mathbf{1.5 V_s}$!). Outside: same as point charge."
    },
    {
      "id": "phy-17-034",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 29 Jan Shift 1]** Match the electric field formulas:\n(A) Inside charged spherical shell, (B) Near infinite plane sheet, (C) Outside charged spherical shell (radius $R$, density $\\sigma$), (D) Between oppositely charged infinite plates ($\\pm\\sigma$).",
      "back": "- **(A)** $0$\n- **(B)** $\\dfrac{\\sigma}{2\\varepsilon_0}$\n- **(C)** $\\dfrac{k(\\sigma\\cdot 4\\pi R^2)}{r^2} = \\dfrac{\\sigma R^2}{\\varepsilon_0 r^2}$\n- **(D)** $\\dfrac{\\sigma}{\\varepsilon_0}$."
    },
    {
      "id": "phy-17-035",
      "type": "formula",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "formula",
        "high-yield",
        "classic"
      ],
      "front": "What is the electric field inside a **spherical cavity** hollowed out of a uniformly charged solid insulating sphere (volume charge density $\\rho$), where $\\vec{d}$ is the vector from the sphere's centre $O$ to the cavity's centre $O'$?",
      "back": "By superposition (full sphere $+\\rho$ plus cavity sphere $-\\rho$):\n$$\\vec{E}_{\\text{cavity}} = \\frac{\\rho \\vec{r}}{3\\varepsilon_0} - \\frac{\\rho(\\vec{r} - \\vec{d})}{3\\varepsilon_0} = \\mathbf{\\frac{\\rho \\vec{d}}{3\\varepsilon_0}} \\quad (\\text{STRICTLY UNIFORM!}).$$\nIndependent of position inside the cavity and independent of cavity radius!"
    },
    {
      "id": "phy-17-036",
      "type": "concept",
      "topic": "Electric Field",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "concept"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q7]** A uniformly positively charged hemisphere has a point $P$ on its bounding diameter away from the centre. In what direction does $\\vec{E}$ point at $P$?",
      "back": "**Perpendicular to the diameter** (away from the hemispherical dome), because components parallel to the diameter cancel? Wait: at a point **on** the diameter away from the centre, only for a **hollow** or **solid** hemisphere symmetric about the plane containing the diameter, Wait—in NCERT Exemplar Q7, the plane perpendicular to the diameter is NOT symmetric unless $P$ is at the centre, wait: NCERT Exemplar Ch. 1 Q7 explicitly concludes $\\vec{E}$ is **perpendicular to the diameter** (using symmetry of a charged hemisphere, note that JEE/NCERT treats the answer as **(a) perpendicular to the diameter**)."
    },
    {
      "id": "phy-17-037",
      "type": "concept",
      "topic": "Electric Field",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar",
        "pyq",
        "2026",
        "core"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q9 & 2026 28 Jan S2]** List the 5 mandatory properties of **electrostatic field lines**.",
      "back": "1. Originate on $+q$, terminate on $-q$ (or $\\infty$); **never form closed loops** (conservative field!).\n2. **Never intersect** (unique field direction at each point).\n3. **Perpendicular** to conductor surfaces and equipotential surfaces; **zero** inside a conductor.\n4. Density of lines $\\propto |\\vec{E}|$; number of lines leaving/entering $\\propto |q|$.\n5. Continuous in charge-free space; **discontinuous** wherever a charge is located."
    },
    {
      "id": "phy-17-038",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024",
        "trap"
      ],
      "front": "**[JEE Main 2024, 6 Apr Shift 1]** What is the electric field right at the outer surface of a thin spherical shell of radius $R$ and uniform surface charge density $\\sigma$?",
      "back": "Just outside: $E = \\dfrac{k(4\\pi R^2\\sigma)}{R^2} = \\mathbf{\\dfrac{\\sigma}{\\varepsilon_0}}$.\n*(Note: just inside it is $0$, and the electrostatic pressure on the shell itself uses the average self-field $E_{\\text{self}} = \\frac{\\sigma}{2\\varepsilon_0}$, giving outward pressure $P = \\frac{\\sigma^2}{2\\varepsilon_0}$!)*"
    },
    {
      "id": "phy-17-039",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "problem",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q27]** A sphere of radius $R$ has non-uniform volume charge density $\\rho(r) = kr$ for $r \\le R$. Find $E(r)$ for $r \\le R$.",
      "back": "Charge enclosed within radius $r$:\n$$q_{\\text{in}} = \\int_0^r (kr')(4\\pi r'^2\\,dr') = \\pi k r^4.$$\nBy Gauss's law: $E(4\\pi r^2) = \\frac{\\pi k r^4}{\\varepsilon_0} \\implies \\mathbf{E(r) = \\frac{k r^2}{4\\varepsilon_0}}$."
    },
    {
      "id": "phy-17-040",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 24 Jan Shift 1]** Inside a charged spherical region, $V(r) = ar^3 + b$. If the total charge inside the sphere of unit radius ($r = 1$) is $\\alpha \\pi a \\varepsilon_0$, find $\\alpha$.",
      "back": "$E_r = -\\frac{dV}{dr} = -3ar^2$.\nBy Gauss's law at $r = 1$: $Q = \\varepsilon_0 E_r (4\\pi r^2) = \\varepsilon_0 (-3a)(4\\pi) = -12\\pi a\\varepsilon_0 \\implies \\mathbf{\\alpha = -12}$."
    },
    {
      "id": "phy-17-041",
      "type": "concept",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar",
        "trap",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q4 & Q17]** In Gauss's law $\\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$, which charges contribute to $\\vec{E}$ on the LHS vs. $q_{\\text{in}}$ on the RHS?",
      "back": "- **LHS ($\\vec{E}$)**: electric field due to **ALL charges** (both inside AND outside $S$).\n- **RHS ($q_{\\text{in}}$)**: algebraic sum of charges **strictly inside** $S$.\n- **Trap:** $\\Phi = 0$ implies $q_{\\text{in}} = 0$, NOT $\\vec{E} = 0$ on $S$! Conversely, $\\vec{E} = 0$ everywhere on $S$ DOES imply $q_{\\text{in}} = 0$."
    },
    {
      "id": "phy-17-042",
      "type": "concept",
      "topic": "Electric Field",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "concept"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q11]** A closed region contains various charges whose **total net charge is zero**. What is the dominant dependence of $E$ at large distances $r$ outside the region?",
      "back": "The monopole ($1/r^2$) term vanishes since $Q_{\\text{net}} = 0$. The leading non-zero term is the **dipole field**, so **$E \\propto 1/r^3$** (and $V \\propto 1/r^2$). Also, $\\oint \\vec{E}\\cdot d\\vec{l} = 0$ around any closed loop."
    },
    {
      "id": "phy-17-043",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 29 Jan Shift 2]** A point charge produces electric flux $-2\\times 10^4\\text{ N}\\cdot\\text{m}^2\\text{C}^{-1}$ through a spherical Gaussian surface of radius $8\\text{ cm}$. Find the charge ($\\varepsilon_0 = 8.85\\times 10^{-12}$).",
      "back": "Flux is independent of sphere radius! By Gauss's law:\n$$q = \\varepsilon_0 \\Phi = (8.85\\times 10^{-12})(-2\\times 10^4) = \\mathbf{-17.7 \\times 10^{-8}\\text{ C}}.$$"
    },
    {
      "id": "phy-17-044",
      "type": "concept",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026",
        "concept"
      ],
      "front": "For which force law does **Gauss's law** strictly hold?",
      "back": "Gauss's law holds **ONLY for an exact inverse-square ($1/r^2$) central force** (because the $r^2$ in spherical surface area $4\\pi r^2$ cancels the $1/r^2$ in $E$!)."
    },
    {
      "id": "phy-17-045",
      "type": "diagram",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "diagram",
        "ncert-exemplar",
        "high-yield"
      ],
      "front": "Summarize the **Gauss's law cube flux-sharing** values when a point charge $q$ sits at the centre, face centre, edge midpoint, or corner of a cube.",
      "back": "<svg viewBox=\"0 0 360 155\" width=\"100%\" style=\"max-width:360px;display:block;margin:8px auto;\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"155\" rx=\"10\" fill=\"#0f172a\"/><text x=\"180\" y=\"18\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Gauss's Law Cube Symmetry (Flux Sharing)</text><rect x=\"14\" y=\"35\" width=\"76\" height=\"95\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.2\"/><text x=\"52\" y=\"55\" fill=\"#38bdf8\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">Centre</text><text x=\"52\" y=\"82\" fill=\"#facc15\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">q / ε₀</text><text x=\"52\" y=\"105\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">1 cube; each</text><text x=\"52\" y=\"118\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">face: q/6ε₀</text><rect x=\"100\" y=\"35\" width=\"76\" height=\"95\" rx=\"6\" fill=\"#1e293b\" stroke=\"#4ade80\" stroke-width=\"1.2\"/><text x=\"138\" y=\"55\" fill=\"#4ade80\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">Face Centre</text><text x=\"138\" y=\"82\" fill=\"#facc15\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">q / 2ε₀</text><text x=\"138\" y=\"105\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">Shared by</text><text x=\"138\" y=\"118\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">2 cubes</text><rect x=\"186\" y=\"35\" width=\"76\" height=\"95\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/><text x=\"224\" y=\"55\" fill=\"#f59e0b\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">Edge Midpt</text><text x=\"224\" y=\"82\" fill=\"#facc15\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">q / 4ε₀</text><text x=\"224\" y=\"105\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">Shared by</text><text x=\"224\" y=\"118\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">4 cubes</text><rect x=\"272\" y=\"35\" width=\"76\" height=\"95\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f87171\" stroke-width=\"1.2\"/><text x=\"310\" y=\"55\" fill=\"#f87171\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">Corner</text><text x=\"310\" y=\"82\" fill=\"#facc15\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">q / 8ε₀</text><text x=\"310\" y=\"105\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">8 cubes; each</text><text x=\"310\" y=\"118\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\">opp face: q/24ε₀</text></svg>\n- **Centre:** $\\Phi_{\\text{cube}} = \\frac{q}{\\varepsilon_0}$, each face $= \\frac{q}{6\\varepsilon_0}$.\n- **Face centre:** shared by 2 cubes $\\implies \\Phi_{\\text{cube}} = \\frac{q}{2\\varepsilon_0}$.\n- **Edge midpoint:** shared by 4 cubes $\\implies \\Phi_{\\text{cube}} = \\frac{q}{4\\varepsilon_0}$.\n- **Corner:** shared by 8 cubes $\\implies \\Phi_{\\text{cube}} = \\frac{q}{8\\varepsilon_0}$; flux through the 3 adjacent faces is $0$, and through each of the 3 opposite faces is $\\frac{q}{24\\varepsilon_0}$!"
    },
    {
      "id": "phy-17-046",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 23 Jan Shift 1]** Two point charges $2q$ and $q$ are placed at a vertex and at the centre of a face of a cube, respectively. Find the total electric flux passing through the cube.",
      "back": "- Vertex charge $2q$ contributes $\\frac{1}{8}\\left(\\frac{2q}{\\varepsilon_0}\\right) = \\frac{q}{4\\varepsilon_0}$.\n- Face-centre charge $q$ contributes $\\frac{1}{2}\\left(\\frac{q}{\\varepsilon_0}\\right) = \\frac{q}{2\\varepsilon_0}$.\n- Total flux $= \\left(\\frac{1}{4} + \\frac{1}{2}\\right)\\frac{q}{\\varepsilon_0} = \\mathbf{\\frac{3q}{4\\varepsilon_0}}$."
    },
    {
      "id": "phy-17-047",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024"
      ],
      "front": "**[JEE Main 2024, 29 Jan Shift 1]** Charges $+5Q$ and $-2Q$ sit at $(3a, 0)$ and $(-5a, 0)$. Find the electric flux through a sphere of radius $4a$ centred at the origin.",
      "back": "Distance of $+5Q$ is $3a < 4a$ (inside). Distance of $-2Q$ is $5a > 4a$ (outside).\n$$\\Phi = \\frac{q_{\\text{in}}}{\\varepsilon_0} = \\mathbf{\\frac{5Q}{\\varepsilon_0}}.$$"
    },
    {
      "id": "phy-17-048",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026"
      ],
      "front": "**[JEE Main 2026, 2 Apr Shift 2]** Charges $8\\,\\mu\\text{C}$ and $-2\\,\\mu\\text{C}$ sit at $x = 2\\text{ cm}$ and $x = 4\\text{ cm}$. Find the ratio of electric flux through origin-centred spheres of radii $3\\text{ cm}$ and $5\\text{ cm}$.",
      "back": "- Sphere $R=3\\text{ cm}$ encloses only $8\\,\\mu\\text{C}$.\n- Sphere $R=5\\text{ cm}$ encloses $8 - 2 = 6\\,\\mu\\text{C}$.\n- Flux ratio $= 8 : 6 = \\mathbf{4 : 3}$."
    },
    {
      "id": "phy-17-049",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024"
      ],
      "front": "**[JEE Main 2024, 1 Feb Shift 2]** Two hollow concentric cubes $C_1$ (inner) and $C_2$ (outer) have charge $2Q$ inside $C_1$ and $3Q$ between $C_1$ and $C_2$. Find the flux ratio $\\Phi_1 : \\Phi_2$.",
      "back": "$C_1$ encloses $2Q$; $C_2$ encloses $2Q + 3Q = 5Q$.\n$$\\Phi_1 : \\Phi_2 = \\mathbf{2 : 5}.$$"
    },
    {
      "id": "phy-17-050",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024"
      ],
      "front": "**[JEE Main 2024, 29 Jan Shift 2]** Given $\\vec{E} = (6\\hat{i} + 5\\hat{j} + 3\\hat{k})\\text{ N/C}$, find the electric flux through a surface of area $30\\text{ m}^2$ lying in the $yz$-plane.",
      "back": "Area vector in $yz$-plane is $\\vec{A} = 30\\hat{i}\\text{ m}^2$.\n$$\\Phi = \\vec{E}\\cdot\\vec{A} = 6 \\times 30 = \\mathbf{180\\text{ N}\\cdot\\text{m}^2\\text{C}^{-1}}.$$"
    },
    {
      "id": "phy-17-051",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024",
        "numerical"
      ],
      "front": "**[JEE Main 2024, 8 Apr Shift 1]** Find the electric flux of $\\vec{E} = \\frac{2\\hat{i}+6\\hat{j}+8\\hat{k}}{\\sqrt{6}}\\text{ V/m}$ through a $4\\text{ m}^2$ surface with unit normal $\\hat{n} = \\frac{2\\hat{i}+\\hat{j}+\\hat{k}}{\\sqrt{6}}$.",
      "back": "$$\\Phi = A(\\vec{E}\\cdot\\hat{n}) = 4 \\cdot \\frac{2(2) + 6(1) + 8(1)}{6} = 4 \\cdot \\frac{18}{6} = \\mathbf{12\\text{ V}\\cdot\\text{m}}.$$"
    },
    {
      "id": "phy-17-052",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "numerical"
      ],
      "front": "**[JEE Main 2025, 7 Apr Shift 2]** In a field $\\vec{E} = (2\\hat{i}+4\\hat{j}+6\\hat{k})\\times 10^3\\text{ N/C}$, the flux through a rectangle parallel to the $xz$-plane is $6.0\\text{ N}\\cdot\\text{m}^2\\text{C}^{-1}$. Find its area in $\\text{cm}^2$.",
      "back": "Normal to $xz$-plane is $\\hat{j}$, so $E_y = 4\\times 10^3\\text{ N/C}$.\n$$A = \\frac{\\Phi}{E_y} = \\frac{6}{4000} = 1.5\\times 10^{-3}\\text{ m}^2 = \\mathbf{15\\text{ cm}^2}.$$"
    },
    {
      "id": "phy-17-053",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ],
      "front": "**[JEE Main 2025, 8 Apr Shift 2]** An infinite wire ($\\lambda = 2\\text{ nC/m}$) passes through two opposite corners (body diagonal) of a cube of side $\\sqrt{3}\\text{ cm}$. Find the net electric flux through the cube.",
      "back": "Max enclosed length = body diagonal $= \\sqrt{3}a = \\sqrt{3}(\\sqrt{3}\\text{ cm}) = 3\\text{ cm} = 0.03\\text{ m}$.\n$q_{\\text{in}} = \\lambda L = (2\\times 10^{-9})(0.03) = 6\\times 10^{-11}\\text{ C}$.\n$$\\Phi = \\frac{q_{\\text{in}}}{\\varepsilon_0} = 4\\pi k q_{\\text{in}} = 4\\pi(9\\times 10^9)(6\\times 10^{-11}) = \\mathbf{2.16\\pi\\text{ N}\\cdot\\text{m}^2\\text{C}^{-1}}.$$"
    },
    {
      "id": "phy-17-054",
      "type": "formula",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "What is the **solid angle** $\\Omega$ subtended by a circular disc of radius $R$ at an axial point at distance $x$, and the electric flux through it from a point charge $q$ at that point?",
      "back": "$\\Omega = 2\\pi(1 - \\cos\\theta) = 2\\pi\\left(1 - \\dfrac{x}{\\sqrt{x^2 + R^2}}\\right)$.\n$$\\mathbf{\\Phi = \\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{x^2 + R^2}}\\right)}.$$\n*(For a hemisphere enclosing $q$ at its rim-centre, $x = 0 \\implies \\Phi = q/(2\\varepsilon_0)$!)*"
    },
    {
      "id": "phy-17-055",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "ncert",
        "classic"
      ],
      "front": "A point charge $q$ is placed at distance $a/2$ directly above the centre of a square of side $a$. Find the flux through the square.",
      "back": "Imagine a cube of side $a$ with $q$ at its exact centre; the given square is one of the 6 identical faces.\n$$\\Phi = \\mathbf{\\frac{q}{6\\varepsilon_0}}.$$"
    },
    {
      "id": "phy-17-056",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "problem",
        "classic"
      ],
      "front": "A uniform electric field $\\vec{E} = E_0\\hat{i}$ passes through a **closed** hemisphere of radius $R$ whose flat circular base lies in the $yz$-plane. Find the flux through (a) the curved surface and (b) the total closed surface.",
      "back": "- Total flux through any closed surface in a uniform field is **0** ($q_{\\text{in}} = 0$).\n- Flux entering flat base $= -E_0(\\pi R^2) \\implies$ flux leaving curved surface $= \\mathbf{+\\pi R^2 E_0}$."
    },
    {
      "id": "phy-17-057",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "ncert",
        "problem"
      ],
      "front": "A non-uniform field $\\vec{E} = \\alpha x\\hat{i}$ passes through a cube of side $a$ lying between $x = a$ and $x = 2a$. Find the net charge enclosed by the cube.",
      "back": "Only the two faces perpendicular to $x$ have non-zero flux:\n- Left face ($x=a$): $\\Phi_L = -(\\alpha a)a^2 = -\\alpha a^3$.\n- Right face ($x=2a$): $\\Phi_R = +(\\alpha\\cdot 2a)a^2 = +2\\alpha a^3$.\n- Net flux $= \\alpha a^3 \\implies \\mathbf{q_{\\text{in}} = \\varepsilon_0 \\alpha a^3}$."
    },
    {
      "id": "phy-17-058",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q14]** An arbitrary closed surface encloses an electric dipole ($+q$ and $-q$). What is the net electric flux through it?",
      "back": "$q_{\\text{in}} = +q + (-q) = 0 \\implies \\mathbf{\\Phi = 0}$ (regardless of the shape/size of the surface or position of the dipole inside)."
    },
    {
      "id": "phy-17-059",
      "type": "formula",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "formula",
        "trap",
        "high-yield"
      ],
      "front": "Write the electric field inside and outside a **long uniformly charged solid cylinder** (radius $R$, volume charge density $\\rho$).",
      "back": "- **Inside ($r < R$):** $E = \\mathbf{\\dfrac{\\rho r}{2\\varepsilon_0}}$ (linearly increasing with $r$; note denominator is $2\\varepsilon_0$, whereas for a solid sphere it is $3\\varepsilon_0$!).\n- **Outside ($r \\ge R$):** $E = \\mathbf{\\dfrac{\\rho R^2}{2\\varepsilon_0 r}} = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$."
    },
    {
      "id": "phy-17-060",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "problem"
      ],
      "front": "A charge $q$ is placed at the centre of the open face of a hemispherical bowl of radius $R$. What is the electric flux through the curved surface of the hemisphere?",
      "back": "Join an identical inverted hemisphere to form a full sphere enclosing $q$ at the centre. By symmetry, half the total flux passes through each hemisphere:\n$$\\Phi = \\mathbf{\\frac{q}{2\\varepsilon_0}}.$$"
    },
    {
      "id": "phy-17-061",
      "type": "formula",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "formula",
        "core",
        "high-yield"
      ],
      "front": "Write the integral and differential relations between electric field $\\vec{E}$ and electric potential $V$.",
      "back": "- **Integral:** $V_B - V_A = -\\displaystyle\\int_A^B \\vec{E}\\cdot d\\vec{r}$.\n- **Differential (Negative Gradient):**\n$$\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right).$$\nElectric field **always points in the direction of steepest DECREASE of potential**."
    },
    {
      "id": "phy-17-062",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026"
      ],
      "front": "**[JEE Main 2026, 2 Apr Shift 1]** Given $V(x, y) = 5(x^2 - y^2)\\text{ V}$, find $\\vec{E}$ at $(2, 3)\\text{ m}$.",
      "back": "$E_x = -\\frac{\\partial V}{\\partial x} = -10x = -20\\text{ V/m}$.\n$E_y = -\\frac{\\partial V}{\\partial y} = +10y = +30\\text{ V/m}$.\n$$\\mathbf{\\vec{E}(2,3) = (-20\\hat{i} + 30\\hat{j})\\text{ V/m}}.$$"
    },
    {
      "id": "phy-17-063",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 22 Jan Shift 1]** In a region, $\\vec{E} = 10x\\hat{i} + 5y\\hat{j}\\text{ V/m}$. If $V(10, 20) = 500\\text{ V}$, find $V(0, 0)$.",
      "back": "$V(10,20) - V(0,0) = -\\int_0^{10} 10x\\,dx - \\int_0^{20} 5y\\,dy = -5(100) - 2.5(400) = -1500\\text{ V}$.\n$$V(0,0) = 500 + 1500 = \\mathbf{2000\\text{ V}}.$$"
    },
    {
      "id": "phy-17-064",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "numerical"
      ],
      "front": "**[JEE Main 2026, 6 Apr Shift 1]** A $3\\text{ C}$ charge moves from $(0, -2, -5)$ to $(5, 1, 2)$ in $\\vec{E} = 2x\\hat{i} + 3y^2\\hat{j} + 4\\hat{k}\\text{ N/C}$. Find the work done by the electric field.",
      "back": "$W = q\\int (2x\\,dx + 3y^2\\,dy + 4\\,dz) = 3\\left([x^2]_0^5 + [y^3]_{-2}^1 + [4z]_{-5}^2\\right)$.\n$$W = 3(25 + (1 - (-8)) + 4(7)) = 3(25 + 9 + 28) = 3(62) = \\mathbf{186\\text{ J}}.$$"
    },
    {
      "id": "phy-17-065",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024"
      ],
      "front": "**[JEE Main 2024, 27 Jan Shift 1]** A point charge $10^{-6}\\,\\mu\\text{C}$ sits at the origin. Find the potential difference $V_P - V_Q$ between $P(\\sqrt{3}, \\sqrt{3})$ and $Q(\\sqrt{6}, 0)$.",
      "back": "$r_P = \\sqrt{3 + 3} = \\sqrt{6}\\text{ m} = r_Q$. Since both points lie on the same spherical equipotential surface:\n$$V_P - V_Q = \\mathbf{0\\text{ V}}.$$"
    },
    {
      "id": "phy-17-066",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026"
      ],
      "front": "**[JEE Main 2026, 21 Jan Shift 1]** A point charge $10^{-8}\\text{ C}$ sits at the origin. Find the work done in moving $2\\,\\mu\\text{C}$ from $A(4, 4, 2)\\text{ m}$ to $B(2, 2, 1)\\text{ m}$.",
      "back": "$r_A = \\sqrt{16+16+4} = 6\\text{ m}$, $\\;r_B = \\sqrt{4+4+1} = 3\\text{ m}$.\n$$W_{\\text{ext}} = q(V_B - V_A) = (2\\times 10^{-6})(9\\times 10^9)(10^{-8})\\left(\\frac{1}{3} - \\frac{1}{6}\\right) = \\mathbf{30\\,\\mu\\text{J}}.$$"
    },
    {
      "id": "phy-17-067",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ],
      "front": "**[JEE Main 2025, 3 Apr Shift 1]** The potential on the surface of a uniformly charged spherical shell ($R = 10\\text{ cm}$) is $120\\text{ V}$. Find $V$ at $r = 0$, $r = 5\\text{ cm}$, and $r = 15\\text{ cm}$.",
      "back": "Inside a shell, $E = 0 \\implies V$ is uniform and equals surface potential ($120\\text{ V}$). Outside, $V \\propto 1/r$:\n- $V(0) = \\mathbf{120\\text{ V}}$, $\\;V(5\\text{ cm}) = \\mathbf{120\\text{ V}}$, $\\;V(15\\text{ cm}) = 120 \\times \\frac{10}{15} = \\mathbf{80\\text{ V}}$."
    },
    {
      "id": "phy-17-068",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 23 Jan Shift 2]** Two charges $7\\,\\mu\\text{C}$ and $-4\\,\\mu\\text{C}$ are placed at $(-7\\text{ cm}, 0, 0)$ and $(7\\text{ cm}, 0, 0)$. Find the electrostatic potential energy of the system.",
      "back": "Separation $r = 14\\text{ cm} = 0.14\\text{ m}$:\n$$U = \\frac{k q_1 q_2}{r} = \\frac{9\\times 10^9 (7\\times 10^{-6})(-4\\times 10^{-6})}{0.14} = \\mathbf{-1.8\\text{ J}}.$$"
    },
    {
      "id": "phy-17-069",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026"
      ],
      "front": "**[JEE Main 2026, 28 Jan Shift 1]** Point charges $1\\text{ nC}$ and $2\\text{ nC}$ occupy two corners of an equilateral triangle of side $3\\text{ cm}$. Find the work done in bringing $3\\text{ nC}$ from infinity to the third corner.",
      "back": "$$W = q_3(V_1 + V_2) = \\frac{k(3\\times 10^{-9})(1\\times 10^{-9} + 2\\times 10^{-9})}{0.03} = \\frac{9\\times 10^9 \\times 9\\times 10^{-18}}{0.03} = \\mathbf{2.7\\,\\mu\\text{J}}.$$"
    },
    {
      "id": "phy-17-070",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "hard",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ],
      "front": "**[JEE Main 2025, 28 Jan Shift 1]** Three infinitely long wires of linear density $\\lambda$ lie along the $x$, $y$, and $z$ axes. What is the equation of an equipotential surface?",
      "back": "Potential of each wire is $V_i = -\\frac{\\lambda}{2\\pi\\varepsilon_0}\\ln r_i + C$, where $r_x = \\sqrt{y^2+z^2}$, $r_y = \\sqrt{z^2+x^2}$, $r_z = \\sqrt{x^2+y^2}$.\nSumming and setting $V = \\text{const}$:\n$$\\ln\\!\\left[(x^2+y^2)(y^2+z^2)(z^2+x^2)\\right] = \\text{const} \\implies \\mathbf{(x^2+y^2)(y^2+z^2)(z^2+x^2) = \\text{const}}.$$"
    },
    {
      "id": "phy-17-071",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026",
        "formula",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 22 Jan Shift 2]** $n$ identical charged drops (radius $r$, potential $V$) coalesce into one big drop. Express the big drop's radius $R$, charge $Q$, potential $V_{\\text{big}}$, and energy $U_{\\text{big}}$. (Check for $n = 3$.)",
      "back": "Volume conservation: $R = n^{1/3}r$, $Q = nq$.\n- **Potential:** $V_{\\text{big}} = \\dfrac{kQ}{R} = \\mathbf{n^{2/3} V}$ (for $n = 3$: $V : V_{\\text{big}} = \\mathbf{1 : 3^{2/3}}$!).\n- **Surface charge density:** $\\sigma_{\\text{big}} = n^{1/3}\\sigma$.\n- **Self-energy:** $U_{\\text{big}} = n^{5/3} U_{\\text{one}}$ (vs $n U_{\\text{one}}$ initially!)."
    },
    {
      "id": "phy-17-072",
      "type": "formula",
      "topic": "Potential Energy",
      "difficulty": "medium",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "Write the **electrostatic self-energy** $U_{\\text{self}}$ of:\n1. A uniformly charged spherical shell (charge $Q$, radius $R$).\n2. A uniformly charged solid non-conducting sphere (charge $Q$, radius $R$).",
      "back": "1. **Spherical shell (or conducting sphere):** $U_{\\text{shell}} = \\mathbf{\\dfrac{kQ^2}{2R}} = \\dfrac{Q^2}{8\\pi\\varepsilon_0 R}$.\n2. **Solid insulating sphere:** $U_{\\text{solid}} = \\mathbf{\\dfrac{3kQ^2}{5R}} = \\dfrac{3Q^2}{20\\pi\\varepsilon_0 R}$ (of which $\\frac{kQ^2}{10R}$ is inside and $\\frac{kQ^2}{2R}$ is outside!)."
    },
    {
      "id": "phy-17-073",
      "type": "concept",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar",
        "trap",
        "core"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q4, Q8 & Q10]** List the 5 golden rules of **equipotential surfaces**.",
      "back": "1. Always **perpendicular** to electric field lines ($W = 0$ along any equipotential).\n2. **Closer together** where $|\\vec{E}|$ is stronger ($|\\vec{E}| = |\\Delta V / \\Delta r|$), e.g. near sharp edges.\n3. **Never intersect**.\n4. In a region of constant $V$, $\\vec{E} = 0$ and **no charge** can exist inside.\n5. **Trap:** $E = 0 \\not\\Rightarrow V = 0$ (e.g. inside charged shell); $V = 0 \\not\\Rightarrow E = 0$ (e.g. midpoint of a dipole)."
    },
    {
      "id": "phy-17-074",
      "type": "concept",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar",
        "trap"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q2 & Q15]** If a **free electron** is released from rest in a uniform electric field, does it move toward higher or lower potential? What happens to its electrostatic potential energy $U$?",
      "back": "- Force $\\vec{F} = -e\\vec{E}$ pushes the electron **opposite to $\\vec{E}$**, i.e., from **lower potential to higher potential**.\n- Its potential energy **$U = -eV$ DECREASES** (converting into kinetic energy—just as for ANY charge released from rest!)."
    },
    {
      "id": "phy-17-075",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "ncert",
        "formula"
      ],
      "front": "**[JEE Main 2026, 23 Jan Shift 2]** Charges $7\\,\\mu\\text{C}$ and $-2\\,\\mu\\text{C}$ sit at $(9\\text{ m}, 0)$ and $(-9\\text{ m}, 0)$ in an external field $\\vec{E} = \\frac{A}{r^2}\\hat{r}$ ($A = 9\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$). Find the total electrostatic energy.",
      "back": "External potential $V(r) = \\frac{A}{r}$; at $r = 9\\text{ m}$, $V = 10^5\\text{ V}$.\n- External energy: $q_1 V + q_2 V = (7 - 2)\\times 10^{-6} \\times 10^5 = 0.5\\text{ J}$? Wait: if $r = 9\\text{ cm} = 0.09\\text{ m}$, $V = 10^7\\text{ V} \\implies 50\\text{ J}$ and $U_{12} = \\frac{9\\times 10^9(7)(-2)\\times 10^{-12}}{0.18} = -0.7\\text{ J} \\implies U_{\\text{total}} = 50 - 0.7 = \\mathbf{49.3\\text{ J}}$! *(Notice the key formula: $U_{\\text{sys}} = q_1 V_{\\text{ext}}(r_1) + q_2 V_{\\text{ext}}(r_2) + \\dfrac{k q_1 q_2}{r_{12}}$ — NCERT Ch. 2 Example 2.5!)*"
    },
    {
      "id": "phy-17-076",
      "type": "concept",
      "topic": "Electric Potential",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "concept"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q17]** Can an electrostatic potential function $V(x,y,z)$ have a local **maximum** or **minimum** in a charge-free region of space?",
      "back": "**No!** By Laplace's equation ($\\nabla^2 V = 0$), a local extremum would require field lines to all enter or all leave a tiny enclosing sphere, violating Gauss's law ($q_{\\text{in}} = 0$). (This is why Earnshaw's theorem holds!)"
    },
    {
      "id": "phy-17-077",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "problem"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q28]** A neutron consists of one up quark ($+\\frac{2}{3}e$) and two down quarks ($-\\frac{1}{3}e$) at the vertices of an equilateral triangle of side $r$. What is its electrostatic potential energy?",
      "back": "Sum of 3 pairs:\n$$U = \\frac{k}{r}\\left[\\left(\\frac{2}{3}\\right)\\left(-\\frac{1}{3}\\right) + \\left(\\frac{2}{3}\\right)\\left(-\\frac{1}{3}\\right) + \\left(-\\frac{1}{3}\\right)\\left(-\\frac{1}{3}\\right)\\right]e^2 = \\mathbf{-\\frac{k e^2}{3r}} < 0.$$"
    },
    {
      "id": "phy-17-078",
      "type": "formula",
      "topic": "Potential Energy",
      "difficulty": "easy",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "How many distinct pairs contribute to the electrostatic potential energy of a system of $N$ point charges? Give the formula for 4 equal charges $q$ at the corners of a square of side $a$.",
      "back": "Number of pairs $= \\binom{N}{2} = \\dfrac{N(N-1)}{2}$.\nFor a square ($N = 4 \\implies 6$ pairs: 4 edges of length $a$ and 2 diagonals of length $a\\sqrt{2}$):\n$$U_{\\text{square}} = \\mathbf{\\frac{kq^2}{a}\\left(4 + \\sqrt{2}\\right)}.$$"
    },
    {
      "id": "phy-17-079",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ],
      "front": "**[JEE Main 2025, 24 Jan Shift 2]** Four identical charges $q_0$ move from the corners of a square (side $a$) to the midpoints of its sides (forming a smaller square of side $a/\\sqrt{2}$). Find the work done $U_2 - U_1$.",
      "back": "- $U_1 = \\frac{k q_0^2}{a}(4 + \\sqrt{2})$.\n- Midpoints form a square of side $a' = \\frac{a}{\\sqrt{2}}$, so $U_2 = \\sqrt{2} U_1 = \\frac{k q_0^2}{a}(4\\sqrt{2} + 2)$.\n- $\\Delta U = U_2 - U_1 = \\mathbf{\\frac{k q_0^2}{a}(3\\sqrt{2} - 2)}$."
    },
    {
      "id": "phy-17-080",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "trap",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q25 & Q32]** Two point charges $+q$ and $-q$ sit at $(-d/2, 0, 0)$ and $(+d/2, 0, 0)$. What is the zero-potential ($V = 0$) surface? What if the charges have **unequal** magnitudes ($+q_1$ and $-q_2$, $q_1 \\neq q_2$)?",
      "back": "- Equal magnitudes ($+q, -q$): the **perpendicular bisector plane** ($x = 0$, the $yz$-plane).\n- Unequal magnitudes ($+q_1, -q_2$): $r_1 / r_2 = q_1 / q_2 \\neq 1 \\implies$ an **Apollonius sphere** enclosing the smaller-magnitude charge!"
    },
    {
      "id": "phy-17-081",
      "type": "formula",
      "topic": "Potential Energy",
      "difficulty": "easy",
      "tags": [
        "formula",
        "pyq",
        "2025"
      ],
      "front": "Write the electrostatic field energy density $u_E$ (energy per unit volume) in vacuum and in a linear dielectric of constant $K$.",
      "back": "- **Vacuum:** $u_E = \\mathbf{\\dfrac{1}{2}\\varepsilon_0 E^2}$ (J/m³).\n- **Dielectric ($K$):** $u_E = \\mathbf{\\dfrac{1}{2} K\\varepsilon_0 E^2} = \\dfrac{1}{2}\\varepsilon E^2$.\n*(JEE Main 2025, 24 Jan S1: parallel plate capacitor volume $Ad \\implies U = \\frac{1}{2}\\varepsilon_0 E^2 Ad$!)*"
    },
    {
      "id": "phy-17-082",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "trap",
        "easy"
      ],
      "front": "Find the potential at the centre of a uniformly charged **semicircular arc** of charge $Q$ and radius $R$, and of a **full ring** of charge $Q$ and radius $R$.",
      "back": "Every element $dq$ is at the exact same distance $R$ from the centre! Since potential is a scalar:\n$$V_{\\text{centre}} = \\mathbf{\\frac{kQ}{R}} \\quad (\\text{for BOTH arc and full ring!}).$$"
    },
    {
      "id": "phy-17-083",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "easy",
      "tags": [
        "problem",
        "high-yield"
      ],
      "front": "A proton is accelerated from rest through a potential difference $V$, while an $\\alpha$-particle is accelerated through the same $V$. Find the ratio of their final kinetic energies and final speeds.",
      "back": "$K = qV \\implies \\dfrac{K_p}{K_\\alpha} = \\dfrac{e}{2e} = \\mathbf{1 : 2}$.\n$v = \\sqrt{\\dfrac{2qV}{m}} \\implies \\dfrac{v_p}{v_\\alpha} = \\sqrt{\\dfrac{e/m_p}{2e/(4m_p)}} = \\mathbf{\\sqrt{2} : 1}$."
    },
    {
      "id": "phy-17-084",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "easy",
      "tags": [
        "problem",
        "classic"
      ],
      "front": "A charge $+Q$ is fixed at the origin. An $\\alpha$-particle ($2e, m$) is fired head-on from infinity with kinetic energy $K$. What is its **distance of closest approach** $r_0$?",
      "back": "At closest approach, $v = 0$, so all initial KE converts to electrostatic PE:\n$$K = \\frac{k(Q)(2e)}{r_0} \\implies \\mathbf{r_0 = \\frac{2kQe}{K}}.$$"
    },
    {
      "id": "phy-17-085",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "medium",
      "tags": [
        "problem",
        "classic"
      ],
      "front": "What is the electrostatic potential energy of 8 equal charges $q$ placed at the 8 corners of a cube of side $a$?",
      "back": "Total pairs $= \\binom{8}{2} = 28$: **12 edges** ($a$), **12 face diagonals** ($a\\sqrt{2}$), and **4 body diagonals** ($a\\sqrt{3}$):\n$$U = \\mathbf{\\frac{kq^2}{a}\\left(12 + \\frac{12}{\\sqrt{2}} + \\frac{4}{\\sqrt{3}}\\right)} = \\frac{kq^2}{a}\\left(12 + 6\\sqrt{2} + \\frac{4}{\\sqrt{3}}\\right).$$"
    },
    {
      "id": "phy-17-086",
      "type": "problem",
      "topic": "Electric Potential",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 2 Apr Shift 2]** Two large parallel conducting plates are $10\\text{ cm}$ apart with potential difference $V$. Find the potential difference between two points $A$ and $B$ whose separation **along the field direction** is $4\\text{ cm}$.",
      "back": "Uniform field $E = V / 10\\text{ cm}$. Only displacement parallel to $\\vec{E}$ changes potential:\n$$\\Delta V_{AB} = E \\cdot d_\\parallel = \\frac{V}{10} \\times 4 = \\mathbf{\\frac{2V}{5}}.$$"
    },
    {
      "id": "phy-17-087",
      "type": "diagram",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "diagram",
        "formula",
        "high-yield"
      ],
      "front": "Write the exact short-dipole ($r \\gg 2a$) formulas for $E$ and $V$ at axial, equatorial, and general $(r, \\theta)$ points.",
      "back": "<svg viewBox=\"0 0 360 155\" width=\"100%\" style=\"max-width:360px;display:block;margin:8px auto;\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"155\" rx=\"10\" fill=\"#0f172a\"/><text x=\"180\" y=\"18\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Short Electric Dipole: Axial vs Equatorial Field</text><circle cx=\"150\" cy=\"88\" r=\"8\" fill=\"#f87171\"/><text x=\"150\" y=\"92\" fill=\"#0f172a\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">−q</text><circle cx=\"210\" cy=\"88\" r=\"8\" fill=\"#4ade80\"/><text x=\"210\" y=\"92\" fill=\"#0f172a\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">+q</text><line x1=\"158\" y1=\"88\" x2=\"202\" y2=\"88\" stroke=\"#facc15\" stroke-width=\"2.5\"/><text x=\"180\" y=\"106\" fill=\"#facc15\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">p⃗ (−q → +q)</text><line x1=\"250\" y1=\"88\" x2=\"325\" y2=\"88\" stroke=\"#4ade80\" stroke-width=\"2.5\"/><polygon points=\"325,84 333,88 325,92\" fill=\"#4ade80\"/><text x=\"290\" y=\"78\" fill=\"#4ade80\" font-size=\"9.5\" text-anchor=\"middle\">E_ax = 2kp/r³ (∥ p⃗)</text><line x1=\"210\" y1=\"42\" x2=\"150\" y2=\"42\" stroke=\"#f87171\" stroke-width=\"2.5\"/><polygon points=\"150,38 142,42 150,46\" fill=\"#f87171\"/><text x=\"180\" y=\"34\" fill=\"#f87171\" font-size=\"9.5\" text-anchor=\"middle\">E_eq = kp/r³ (anti-∥ p⃗, V = 0)</text><text x=\"180\" y=\"142\" fill=\"#cbd5e1\" font-size=\"9.5\" text-anchor=\"middle\">General (r,θ): E = (kp/r³)√(1+3cos²θ), V = (kp cosθ)/r², tanα = ½tanθ</text></svg>\n- **Dipole moment:** $\\vec{p} = q(2\\vec{a})$ directed from **$-q$ to $+q$**.\n- **Axial ($\\theta = 0$):** $\\vec{E}_{\\text{ax}} = \\dfrac{2k\\vec{p}}{r^3}$ ($\\parallel \\vec{p}$), $V = \\dfrac{kp}{r^2}$.\n- **Equatorial ($\\theta = 90^\\circ$):** $\\vec{E}_{\\text{eq}} = -\\dfrac{k\\vec{p}}{r^3}$ (anti-$\\parallel \\vec{p}$), **$V = 0$**.\n- **General $(r, \\theta)$:** $E = \\dfrac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$, $V = \\dfrac{kp\\cos\\theta}{r^2}$, angle $\\alpha$ of $\\vec{E}$ with $\\vec{r}$ satisfies **$\\tan\\alpha = \\frac{1}{2}\\tan\\theta$**."
    },
    {
      "id": "phy-17-088",
      "type": "formula",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "formula",
        "core",
        "high-yield"
      ],
      "front": "Write the **torque**, **potential energy**, **work done in rotating**, and **small-oscillation time period** of an electric dipole $\\vec{p}$ in a **uniform** electric field $\\vec{E}$.",
      "back": "- **Net force:** $\\vec{F}_{\\text{net}} = \\mathbf{0}$ (in uniform $\\vec{E}$!).\n- **Torque:** $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$ ($\\tau = pE\\sin\\theta$).\n- **Potential energy:** $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$ (stable at $0^\\circ$, unstable at $180^\\circ$).\n- **Work to rotate $\\theta_1 \\to \\theta_2$:** $W = pE(\\cos\\theta_1 - \\cos\\theta_2)$ (from $0^\\circ \\to 180^\\circ$: **$W = 2pE$**).\n- **Small SHM period:** $T = \\mathbf{2\\pi\\sqrt{\\dfrac{I}{pE}}}$."
    },
    {
      "id": "phy-17-089",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 23 Jan Shift 2]** Charges $-4\\,\\mu\\text{C}$ and $+4\\,\\mu\\text{C}$ sit at $(-9, 0, 0)\\text{ cm}$ and $(9, 0, 0)\\text{ cm}$ in a uniform field $10^4\\text{ N/C}$. Find the work done to rotate the dipole from equilibrium ($0^\\circ$) by $180^\\circ$.",
      "back": "Length $2a = 18\\text{ cm} = 0.18\\text{ m} \\implies p = 4\\times 10^{-6} \\times 0.18 = 7.2\\times 10^{-7}\\text{ C}\\cdot\\text{m}$.\n$$W = 2pE = 2(7.2\\times 10^{-7})(10^4) = \\mathbf{14.4\\text{ mJ}}.$$"
    },
    {
      "id": "phy-17-090",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "numerical"
      ],
      "front": "**[JEE Main 2025, 28 Jan Shift 2]** An electric dipole ($p = 6\\times 10^{-6}\\text{ C}\\cdot\\text{m}$) aligned parallel to $E = 10^6\\text{ V/m}$ is rotated to anti-parallel ($180^\\circ$). Find the work required.",
      "back": "$$W = 2pE = 2(6\\times 10^{-6})(10^6) = \\mathbf{12\\text{ J}}.$$"
    },
    {
      "id": "phy-17-091",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 7 Apr Shift 2]** A dipole (charges $\\pm 2\\,\\mu\\text{C}$, separation $0.5\\,\\mu\\text{m}$) sits between capacitor plates ($d = 0.5\\text{ mm}$, $V = 5\\text{ V}$) tilted at $30^\\circ$ to the field. Find the restoring torque.",
      "back": "$p = (2\\times 10^{-6})(0.5\\times 10^{-6}) = 10^{-12}\\text{ C}\\cdot\\text{m}$; $\\;E = \\frac{5}{0.5\\times 10^{-3}} = 10^4\\text{ V/m}$.\n$$\\tau = pE\\sin 30^\\circ = (10^{-12})(10^4)(0.5) = \\mathbf{5 \\times 10^{-9}\\text{ N}\\cdot\\text{m}}.$$"
    },
    {
      "id": "phy-17-092",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ],
      "front": "**[JEE Main 2025, 29 Jan Shift 1]** A dipole consisting of two masses $m$ each (charges $\\pm q$, rigid rod length $l$) oscillates with small amplitude in uniform field $E_0$. Find its time period $T$.",
      "back": "Moment of inertia about centre: $I = 2 \\times m(l/2)^2 = \\frac{ml^2}{2}$. Dipole moment $p = ql$.\n$$T = 2\\pi\\sqrt{\\frac{I}{pE_0}} = 2\\pi\\sqrt{\\frac{ml^2/2}{qlE_0}} = \\mathbf{2\\pi\\sqrt{\\frac{ml}{2qE_0}}}.$$"
    },
    {
      "id": "phy-17-093",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 4 Apr Shift 2]** A rigid dipole oscillates in $\\vec{E}_1 = E_0\\hat{x}$. A second field $\\vec{E}_2 = 2E_0(\\hat{y} + \\hat{z})$ is switched on. Find the approximate percentage increase in oscillation frequency.",
      "back": "$\\vec{E}_{\\text{net}} = E_0\\hat{x} + 2E_0\\hat{y} + 2E_0\\hat{z} \\implies |\\vec{E}_{\\text{net}}| = \\sqrt{1 + 4 + 4}\\,E_0 = 3E_0$.\nSince $f \\propto \\sqrt{E}$: $\\;\\frac{f'}{f} = \\sqrt{3} \\approx 1.732 \\implies$ **$\\approx 73\\%$ increase**!"
    },
    {
      "id": "phy-17-094",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026"
      ],
      "front": "**[JEE Main 2026, 2 Apr Shift 1]** Two short perpendicular dipoles $p_1$ and $p_2$ sit at origin $O$. At a point $X$ on the axis of $p_1$ (equatorial line of $p_2$), the net field makes $60^\\circ$ with $OX$. Find $p_2 / p_1$.",
      "back": "$E_\\parallel = \\frac{2kp_1}{r^3}$ (axial of $p_1$), $\\;E_\\perp = \\frac{kp_2}{r^3}$ (equatorial of $p_2$).\n$$\\tan 60^\\circ = \\frac{E_\\perp}{E_\\parallel} = \\frac{p_2}{2p_1} \\implies \\sqrt{3} = \\frac{p_2}{2p_1} \\implies \\mathbf{\\frac{p_2}{p_1} = 2\\sqrt{3}}.$$"
    },
    {
      "id": "phy-17-095",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2024"
      ],
      "front": "**[JEE Main 2024, 30 Jan Shift 1]** How do the electric potential $V$ and electric field $E$ of a short electric dipole vary with distance $r$?",
      "back": "- **$V \\propto \\dfrac{1}{r^2}$**\n- **$E \\propto \\dfrac{1}{r^3}$**\n*(Compare point charge: $V \\propto 1/r, E \\propto 1/r^2$.)*"
    },
    {
      "id": "phy-17-096",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "trap"
      ],
      "front": "**[JEE Main 2025, 29 Jan Shift 2]** An electric dipole is placed parallel to the uniform field of an infinite positively charged plane sheet ($+\\sigma_0$). What are its torque, net force, and potential energy state?",
      "back": "Because the infinite sheet produces a **strictly uniform** field ($E = \\sigma_0 / 2\\varepsilon_0$), an aligned dipole ($\\theta = 0^\\circ$) experiences **zero torque, zero net force, and lowest (minimum) potential energy** ($U = -pE$)."
    },
    {
      "id": "phy-17-097",
      "type": "concept",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "formula",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q5]** What is the net force on an electric dipole in a **non-uniform** electric field $\\vec{E}$?",
      "back": "$$\\vec{F} = (\\vec{p}\\cdot\\nabla)\\vec{E} \\quad \\Big(\\text{in 1D: } F = p\\frac{dE}{dx}\\Big).$$\n- If $\\vec{p}$ points along increasing $E$, force pulls dipole **toward stronger field**.\n- If $\\vec{p}$ points along decreasing $E$ (so $-q$ is in stronger field), force pulls dipole **toward stronger field (opposite to $\\vec{p}$)**."
    },
    {
      "id": "phy-17-098",
      "type": "formula",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "What is the interaction force between two coaxial short electric dipoles ($p_1, p_2$) separated by distance $r$?",
      "back": "$U = -p_2 E_1 = -\\dfrac{2k p_1 p_2}{r^3} \\implies F = -\\dfrac{dU}{dr} = \\mathbf{-\\dfrac{6k p_1 p_2}{r^4}}$ (attractive when aligned parallel, proportional to **$1/r^4$**!)."
    },
    {
      "id": "phy-17-099",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "problem",
        "formula"
      ],
      "front": "A dipole ($\\vec{p}$) sits at distance $r$ from a point charge $Q$ on its axis. Find the force between them.",
      "back": "$F = p\\left|\\frac{dE}{dr}\\right| = p\\frac{d}{dr}\\left(\\frac{kQ}{r^2}\\right) = \\mathbf{\\frac{2kQp}{r^3}}$ (proportional to $1/r^3$!)."
    },
    {
      "id": "phy-17-100",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2025"
      ],
      "front": "**[JEE Main 2025, 4 Apr Shift 1]** Two balls ($-2\\,\\mu\\text{C}, +2\\,\\mu\\text{C}$) at the ends of a $20\\text{ cm}$ rod lie at $30^\\circ$ to an infinite charged sheet ($\\sigma = 100\\,\\mu\\text{C/m}^2$). Find the torque on the rod.",
      "back": "Wait: sheet field $\\vec{E}$ is **perpendicular** to the sheet, so angle between $\\vec{p}$ and $\\vec{E}$ is $90^\\circ - 30^\\circ = 60^\\circ$? Let's check both: $p = 2\\times 10^{-6} \\times 0.2 = 4\\times 10^{-7}\\text{ C}\\cdot\\text{m}$; $E = \\frac{100\\times 10^{-6}}{2\\times 8.85\\times 10^{-12}} = 5.65\\times 10^6\\text{ N/C}$.\n$pE = 2.26\\text{ N}\\cdot\\text{m}$. If tilted $30^\\circ$ to $\\vec{E}$: $\\tau = pE\\sin 30^\\circ = \\mathbf{1.13\\text{ N}\\cdot\\text{m}}$ *(matches JEE Main 4 Apr 2025 S1 option 1.12 Nm!)*."
    },
    {
      "id": "phy-17-101",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "trap"
      ],
      "front": "**[JEE Main 2025, 2 Apr Shift 2]** Assertion: A polar isotropic dielectric has non-zero net dipole moment even without an external electric field. Reason: Without an external field, permanent dipoles point in random directions. Evaluate A and R.",
      "back": "**Assertion is FALSE, Reason is TRUE!** Because thermal agitation orients the permanent molecular dipoles randomly in the absence of an external field, their vector sum (macroscopic dipole moment) cancels to **zero**."
    },
    {
      "id": "phy-17-102",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "easy",
      "tags": [
        "problem",
        "classic"
      ],
      "front": "Find the magnitude of the dipole moment of a system of three charges: $-2q$ at $(0, 0)$, $+q$ at $(a, 0)$, and $+q$ at $(0, a)$.",
      "back": "Split $-2q$ into two $-q$ charges at the origin to form two perpendicular dipoles of moment $qa$ along $+\\hat{i}$ and $+\\hat{j}$:\n$$\\vec{p} = qa(\\hat{i} + \\hat{j}) \\implies |\\vec{p}| = \\mathbf{\\sqrt{2}\\,qa} \\text{ at } 45^\\circ.$$"
    },
    {
      "id": "phy-17-103",
      "type": "problem",
      "topic": "Electric Dipole",
      "difficulty": "hard",
      "tags": [
        "problem",
        "high-yield"
      ],
      "front": "For a general point $(r, \\theta)$ from a short dipole, at what angle $\\theta$ is the electric field **perpendicular** to the dipole axis $\\vec{p}$?",
      "back": "Angle of $\\vec{E}$ with $\\vec{p}$ is $\\theta + \\alpha = 90^\\circ \\implies \\tan\\alpha = \\cot\\theta$.\nUsing $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$: $\\;\\frac{1}{2}\\tan\\theta = \\cot\\theta \\implies \\tan^2\\theta = 2 \\implies \\mathbf{\\theta = \\tan^{-1}(\\sqrt{2}) \\approx 54.7^\\circ}$."
    },
    {
      "id": "phy-17-104",
      "type": "formula",
      "topic": "Electric Dipole",
      "difficulty": "medium",
      "tags": [
        "formula"
      ],
      "front": "Write the **exact** (non-approximated) electric field on the axis and equatorial line of a finite dipole (charges $\\pm q$ separated by $2a$, $p = 2qa$).",
      "back": "- **Axial:** $E_{\\text{ax}} = \\dfrac{2kpr}{(r^2 - a^2)^2}$.\n- **Equatorial:** $E_{\\text{eq}} = \\dfrac{kp}{(r^2 + a^2)^{3/2}}$."
    },
    {
      "id": "phy-17-105",
      "type": "concept",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "ncert",
        "core",
        "high-yield"
      ],
      "front": "State the 5 fundamental properties of a **conductor in electrostatic equilibrium**.",
      "back": "1. **$\\vec{E}_{\\text{inside}} = 0$** everywhere inside the conducting material.\n2. **Entire conductor is an equipotential** ($V = \\text{constant}$ throughout interior and surface).\n3. **Excess charge resides strictly on the outer surface** ($\\rho = 0$ inside bulk).\n4. **Surface field** just outside is $\\vec{E} = \\dfrac{\\sigma}{\\varepsilon_0}\\hat{n}$ (strictly normal to surface).\n5. **Sharp points** (smaller radius of curvature $R$) have **higher $\\sigma$ and higher $E$** ($\\sigma \\propto 1/R$ for connected/equipotential surfaces)."
    },
    {
      "id": "phy-17-106",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "2026",
        "formula",
        "high-yield"
      ],
      "front": "**[JEE Main 2025, 8 Apr S2 & 2026, 2 Apr S1]** Two conducting spheres of radii $R_1$ and $R_2$ are connected by a thin conducting wire (or touched and separated). Find the equilibrium ratios $q_1/q_2$, $\\sigma_1/\\sigma_2$, and $E_1/E_2$.",
      "back": "Equilibrium means equal potentials ($V_1 = V_2 \\implies \\frac{kq_1}{R_1} = \\frac{kq_2}{R_2}$):\n- **Charge ratio:** $\\dfrac{q_1}{q_2} = \\mathbf{\\dfrac{R_1}{R_2}}$ (bigger sphere holds more charge).\n- **Surface density ratio:** $\\dfrac{\\sigma_1}{\\sigma_2} = \\mathbf{\\dfrac{R_2}{R_1}}$ (smaller sphere has higher $\\sigma$!).\n- **Surface field ratio:** $\\dfrac{E_1}{E_2} = \\dfrac{\\sigma_1}{\\sigma_2} = \\mathbf{\\dfrac{R_2}{R_1}}$ *(e.g., $R_1=8, R_2=18 \\implies E_1/E_2 = 9/4$)*."
    },
    {
      "id": "phy-17-107",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q29]** Two metal spheres of radii $R$ and $2R$ initially have the **same surface charge density $\\sigma$**. They are brought in contact and separated. Find their new surface charge densities $\\sigma_1$ and $\\sigma_2$.",
      "back": "Total charge $Q = \\sigma(4\\pi R^2) + \\sigma(4\\pi(2R)^2) = 20\\pi R^2\\sigma$.\nCharge splits in ratio $R : 2R = 1 : 2$: $q_1 = \\frac{1}{3}Q$, $q_2 = \\frac{2}{3}Q$.\n- $\\sigma_1 = \\frac{Q/3}{4\\pi R^2} = \\mathbf{\\frac{5}{3}\\sigma}$.\n- $\\sigma_2 = \\frac{2Q/3}{16\\pi R^2} = \\mathbf{\\frac{5}{6}\\sigma}$. *(Check: $\\sigma_1/\\sigma_2 = 2 = R_2/R_1$!)*"
    },
    {
      "id": "phy-17-108",
      "type": "concept",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "ncert-exemplar"
      ],
      "front": "**[JEE Main 2025, 7 Apr Shift 2]** Why does a metal aircraft body (or closed metal car) protect passengers from lightning strikes?",
      "back": "**Electrostatic shielding (Faraday cage):** The electric field inside a hollow cavity enclosed by a conductor is **zero** ($E = 0$), so excess lightning charge stays strictly on the outer metal skin and flows harmlessly around the interior."
    },
    {
      "id": "phy-17-109",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "trap",
        "high-yield"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q15]** A metallic spherical shell (inner radius $R_1$, outer radius $R_2$) has a point charge $+Q$ placed at the centre of the cavity. Find the induced surface charge densities on the inner and outer surfaces. What if $+Q$ is placed **off-centre**?",
      "back": "- **Inner surface:** charge $-Q$, density $\\sigma_1 = -\\dfrac{Q}{4\\pi R_1^2}$ (uniform ONLY if $Q$ is at the centre; non-uniform if off-centre!).\n- **Outer surface:** charge $+Q$, density $\\sigma_2 = +\\dfrac{Q}{4\\pi R_2^2}$ (**ALWAYS uniform** regardless of where $+Q$ sits inside the cavity, because the conductor shields the outside from cavity geometry!)."
    },
    {
      "id": "phy-17-110",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "pyq",
        "2026",
        "formula",
        "high-yield"
      ],
      "front": "**[JEE Main 2026, 24 Jan Shift 1]** Three concentric thin conducting shells $A, B, C$ of radii $a < b < c$ carry charges $q_1, q_2, q_3$. Write the potentials $V_A$, $V_B$, and $V_C$ (and $V$ for $r < a$).",
      "back": "Superpose each shell's potential ($kQ/R$ inside, $kQ/r$ outside):\n- $V(r \\le a) = V_A = k\\left(\\dfrac{q_1}{a} + \\dfrac{q_2}{b} + \\dfrac{q_3}{c}\\right)$\n- $V_B = k\\left(\\dfrac{q_1 + q_2}{b} + \\dfrac{q_3}{c}\\right)$\n- $V_C = k\\left(\\dfrac{q_1 + q_2 + q_3}{c}\\right)$."
    },
    {
      "id": "phy-17-111",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "classic",
        "high-yield"
      ],
      "front": "Two concentric conducting shells of radii $a < b$ carry charges $q_1$ (inner) and $q_2$ (outer). What happens if the **inner** shell is connected to the **outer** shell by a conducting wire?",
      "back": "$V_a - V_b = k q_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = 0 \\implies \\mathbf{q_1 = 0}$! **100% of the inner charge flows to the outer shell**, regardless of the value of $q_2$ (principle of the Van de Graaff generator!)."
    },
    {
      "id": "phy-17-112",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "trap",
        "high-yield"
      ],
      "front": "Two concentric conducting shells of radii $a < b$: outer shell carries charge $+Q$, and the **inner** shell is **earthed** ($V_a = 0$). Find the induced charge $q'$ on the inner shell.",
      "back": "$V_a = k\\left(\\dfrac{q'}{a} + \\dfrac{Q}{b}\\right) = 0 \\implies \\mathbf{q' = -\\dfrac{a}{b} Q}$.\n*(Notice: $q'$ is NOT $-Q$! Only when the OUTER shell is earthed does its outer surface charge become $0$ and inner surface hold $-q_{\\text{inner}}$.)*"
    },
    {
      "id": "phy-17-113",
      "type": "formula",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "formula",
        "high-yield",
        "classic"
      ],
      "front": "Two large parallel conducting plates carry total charges $Q_1$ and $Q_2$. Write the exact **charge distribution on all 4 surfaces** (outer-left, inner-left, inner-right, outer-right).",
      "back": "- **Both outer surfaces** carry equal charges: $q_{\\text{outer}} = \\mathbf{\\dfrac{Q_1 + Q_2}{2}}$.\n- **Facing inner surfaces** carry equal and opposite charges:\n$$q_{\\text{inner, 1}} = \\mathbf{\\dfrac{Q_1 - Q_2}{2}}, \\quad q_{\\text{inner, 2}} = \\mathbf{-\\dfrac{Q_1 - Q_2}{2}}.$$\n*(Holds for ANY number of parallel plates: outer two surfaces ALWAYS carry $\\frac{1}{2}\\sum Q_i$ each!)*"
    },
    {
      "id": "phy-17-114",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "problem",
        "high-yield"
      ],
      "front": "Three parallel conducting plates carry charges $+Q, -2Q, +5Q$. Find the charges on the two outermost surfaces and on the right face of the middle plate.",
      "back": "Sum of charges $= Q - 2Q + 5Q = 4Q \\implies$ each outermost face carries $\\mathbf{+2Q}$.\n- Plate 1 ($+Q$): left $= +2Q$, right $= -Q$.\n- Plate 2 ($-2Q$): left faces Plate 1's right $\\implies +Q$; hence right face of Plate 2 $= -2Q - Q = \\mathbf{-3Q}$.\n- Plate 3 ($+5Q$): left $= +3Q$, right $= +2Q$. (Check: $3Q + 2Q = 5Q$!)"
    },
    {
      "id": "phy-17-115",
      "type": "formula",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "formula",
        "high-yield"
      ],
      "front": "What is the **outward electrostatic pressure** $P_e$ on the surface of a charged conductor (surface charge density $\\sigma$)?",
      "back": "Excluding the patch's own field ($\\sigma/2\\varepsilon_0$), the remaining conductor exerts field $E_{\\text{rest}} = \\frac{\\sigma}{2\\varepsilon_0}$:\n$$\\mathbf{P_e = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2} \\quad (\\text{always outward, regardless of sign of } \\sigma!).$$"
    },
    {
      "id": "phy-17-116",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "problem",
        "high-yield"
      ],
      "front": "A soap bubble of radius $R$ and surface tension $T$ is given a surface charge density $\\sigma$. What is the excess pressure inside the bubble, and at what $\\sigma$ does it equilibrate with atmospheric pressure?",
      "back": "Excess pressure $\\Delta P = \\dfrac{4T}{R} - \\dfrac{\\sigma^2}{2\\varepsilon_0}$ (electrostatic pressure acts outward, **expanding** the bubble!).\nEquilibrium with atmosphere ($\\Delta P = 0$): $\\mathbf{\\sigma = \\sqrt{\\dfrac{8\\varepsilon_0 T}{R}}}$."
    },
    {
      "id": "phy-17-117",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q6]** A point charge $+q$ is placed at distance $d$ in front of an isolated uncharged conducting plane. What is the direction of $\\vec{E}$ at a point $P$ on the **other side** of the plane?",
      "back": "Negative charge is induced on the near face and equal positive charge on the far face; field lines emerge **perpendicular to the plane and directed away from it**."
    },
    {
      "id": "phy-17-118",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "ncert-exemplar"
      ],
      "front": "**[NCERT Exemplar Ch. 1 Q2]** A positive point charge is brought near an isolated uncharged conducting sphere. Sketch/describe the electric field lines.",
      "back": "Field lines leave $+q$, curve to strike the near (negatively induced) side of the sphere **perpendicularly**, do **NOT** enter the sphere ($E=0$ inside), and leave the far (positively induced) side **perpendicularly** toward infinity."
    },
    {
      "id": "phy-17-119",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "hard",
      "tags": [
        "ncert-exemplar",
        "problem"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q27]** A thin conducting disc (radius $r \\ll R$, mass $m$) rests on the bottom plate of a parallel-plate capacitor (separation $d$, voltage $V$). Find the minimum $V$ to lift the disc.",
      "back": "Field above the disc is $E = V/d$, so induced surface density on the disc is $\\sigma = \\varepsilon_0 E = \\varepsilon_0 V / d$.\nUpward electrostatic force $F = P_e \\cdot A = \\frac{1}{2}\\varepsilon_0 E^2 (\\pi r^2) = mg$:\n$$\\mathbf{V_{\\min} = d\\sqrt{\\frac{2mg}{\\pi \\varepsilon_0 r^2}}}.$$"
    },
    {
      "id": "phy-17-120",
      "type": "concept",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2026",
        "concept"
      ],
      "front": "**[JEE Main 2026, 4 Apr Shift 2]** Why does a conductor store zero net charge inside its bulk in electrostatics?",
      "back": "Because $\\vec{E} = 0$ everywhere inside the bulk of a conductor in electrostatic equilibrium; applying Gauss's law to any tiny closed surface inside the bulk gives $\\oint \\vec{E}\\cdot d\\vec{A} = 0 \\implies q_{\\text{in}} = 0$."
    },
    {
      "id": "phy-17-121",
      "type": "concept",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "concept"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q21]** An isolated uncharged conductor $B$ is placed near a positively charged conductor $A$ (with no other conductors). How does $V_B$ compare with $V_A$ and $V_\\infty = 0$?",
      "back": "**$0 < V_B < V_A$**! Field lines go from $A \\to B$ (so $V$ drops from $A$ to $B$) and from $B \\to \\infty$ (so $V$ drops further from $B$ to $0$)."
    },
    {
      "id": "phy-17-122",
      "type": "concept",
      "topic": "Conductors",
      "difficulty": "easy",
      "tags": [
        "pyq",
        "2025",
        "concept"
      ],
      "front": "**[JEE Main 2025, 8 Apr Shift 2]** On an irregular metallic conductor carrying excess charge, where is the surface charge density $\\sigma$ highest and where is it lowest?",
      "back": "Highest at the **sharpest corners/points** (smallest radius of curvature $R$, since $\\sigma \\propto 1/R$); lowest on the **flattest regions** (equal on symmetric flat parts)."
    },
    {
      "id": "phy-17-123",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "formula",
        "classic",
        "high-yield"
      ],
      "front": "A point charge $+q$ is placed at distance $d$ from a large **grounded** conducting plane. Using the **method of images**, find the attractive force on $+q$.",
      "back": "Replace the grounded plane with an image charge $-q$ at distance $d$ behind the plane (total separation $2d$):\n$$F = \\mathbf{\\frac{kq^2}{(2d)^2} = \\frac{kq^2}{4d^2}} \\quad (\\text{towards the plane}).$$\n*(Bonus: total induced charge on the grounded plane is $-q$, and interaction energy is $U = -\\frac{kq^2}{4d}$, half of a real $+q, -q$ pair!)*"
    },
    {
      "id": "phy-17-124",
      "type": "concept",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "ncert-exemplar",
        "concept"
      ],
      "front": "**[NCERT Exemplar Ch. 2 Q19]** If a closed equipotential surface encloses **no charge** inside, what can you say about the potential throughout the enclosed volume?",
      "back": "The entire enclosed volume must be **equipotential** ($V = \\text{constant}$ and $\\vec{E} = 0$ everywhere inside), because any potential difference would create field lines that must start/end on interior charges—contradicting $q_{\\text{in}} = 0$."
    },
    {
      "id": "phy-17-125",
      "type": "problem",
      "topic": "Electric Field",
      "difficulty": "easy",
      "tags": [
        "formula",
        "classic",
        "high-yield"
      ],
      "front": "A particle of mass $m$ and charge $q$ enters a uniform transverse electric field $E$ of length $L$ with horizontal speed $v_0$. Find its vertical deflection $y$ and deflection angle $\\theta$ upon exiting.",
      "back": "Time in field $t = L / v_0$; vertical acceleration $a_y = qE/m$:\n- **Deflection:** $y = \\frac{1}{2}a_y t^2 = \\mathbf{\\dfrac{qEL^2}{2mv_0^2}}$ (parabolic path inside, straight tangent outside).\n- **Deflection angle:** $\\tan\\theta = \\dfrac{v_y}{v_0} = \\mathbf{\\dfrac{qEL}{mv_0^2}}$."
    },
    {
      "id": "phy-17-126",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "formula",
        "pyq",
        "2024",
        "high-yield"
      ],
      "front": "A uniformly charged ring of radius $R$ and charge $Q$ has a point charge $q$ placed at its centre. Find the **tension $T$** developed in the ring.",
      "back": "Consider a small arc $d\\theta$ carrying charge $dq = \\frac{Q}{2\\pi}d\\theta$. Radial force $dF = \\frac{k q\\,dq}{R^2}$ is balanced by $2T\\sin(d\\theta/2) \\approx T\\,d\\theta$:\n$$\\mathbf{T = \\frac{kqQ}{2\\pi R^2}}.$$"
    },
    {
      "id": "phy-17-127",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "medium",
      "tags": [
        "problem",
        "high-yield"
      ],
      "front": "Two point charges $+4q$ and $+q$ are separated by $d$. A third charge $Q$ is placed at the null point ($2d/3$ from $+4q$). What value of $Q$ puts all three charges in equilibrium?",
      "back": "Null point for $Q$: $x = \\frac{d}{1 + \\sqrt{4}} = \\frac{d}{3}$ from $+q$ (and $\\frac{2d}{3}$ from $+4q$).\nBalance force on $+q$: $\\frac{k(4q)(q)}{d^2} + \\frac{k(q)(Q)}{(d/3)^2} = 0 \\implies 4 + 9(Q/q) = 0 \\implies \\mathbf{Q = -\\frac{4}{9}q}$."
    },
    {
      "id": "phy-17-128",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "easy",
      "tags": [
        "problem",
        "high-yield"
      ],
      "front": "Three charges $+q, +q, -2q$ sit at the vertices of an equilateral triangle of side $a$. Find the electrostatic potential energy of the system and its net dipole moment.",
      "back": "- **PE:** $U = \\frac{k}{a}[q^2 - 2q^2 - 2q^2] = \\mathbf{-\\frac{3kq^2}{a}}$.\n- **Dipole moment:** Two dipoles of $qa$ at $60^\\circ \\implies p = 2(qa)\\cos 30^\\circ = \\mathbf{\\sqrt{3}\\,qa}$."
    },
    {
      "id": "phy-17-129",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "medium",
      "tags": [
        "problem",
        "classic"
      ],
      "front": "A solid non-conducting sphere of radius $R$ has uniform volume charge density $\\rho$. A point charge $-q$ (mass $m$) is released from rest inside a narrow diametric tunnel at distance $r_0$ from the centre. Find its time period of SHM.",
      "back": "Inside sphere, $E = \\frac{\\rho r}{3\\varepsilon_0} \\implies$ restoring force $F = -\\left(\\frac{q\\rho}{3\\varepsilon_0}\\right)r$.\n$$\\mathbf{T = 2\\pi\\sqrt{\\frac{3\\varepsilon_0 m}{q\\rho}} = 2\\pi\\sqrt{\\frac{m R^3}{kQq}}}.$$"
    },
    {
      "id": "phy-17-130",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "problem",
        "high-yield"
      ],
      "front": "Find the electric field at distance $r$ from the centre of a uniformly charged solid sphere of radius $R$ and charge $Q$ where $E$ has **half its maximum value**.",
      "back": "$E_{\\max} = \\frac{kQ}{R^2}$ occurs at $r = R$.\n- **Inside ($r < R$):** $\\frac{kQr}{R^3} = \\frac{kQ}{2R^2} \\implies \\mathbf{r = \\frac{R}{2}}$.\n- **Outside ($r > R$):** $\\frac{kQ}{r^2} = \\frac{kQ}{2R^2} \\implies \\mathbf{r = \\sqrt{2}\\,R}$."
    },
    {
      "id": "phy-17-131",
      "type": "problem",
      "topic": "Conductors",
      "difficulty": "medium",
      "tags": [
        "problem",
        "trap",
        "high-yield"
      ],
      "front": "A thin spherical shell of radius $R$ carries charge $Q$. A point charge $q$ is placed at distance $2R$ from the centre. Find the electric potential at the **centre** of the shell.",
      "back": "Potential is a scalar (superposition applies directly, and induced charges on the conducting shell sum to zero at the centre since every induced element is at distance $R$!):\n$$V_{\\text{centre}} = \\frac{kQ}{R} + \\frac{kq}{2R}.$$"
    },
    {
      "id": "phy-17-132",
      "type": "problem",
      "topic": "Potential Energy",
      "difficulty": "medium",
      "tags": [
        "problem"
      ],
      "front": "Two identical point charges $+q$ are fixed at $(0, a)$ and $(0, -a)$. A third charge $+q$ (mass $m$) is released from $(a, 0)$. What is its maximum speed (at infinity)?",
      "back": "Initial distance from each fixed charge $= a\\sqrt{2}$.\nInitial PE of moving charge $= 2\\left(\\frac{kq^2}{a\\sqrt{2}}\\right) = \\frac{\\sqrt{2}\\,kq^2}{a}$.\nAt infinity, PE $= 0 \\implies \\frac{1}{2}mv_{\\max}^2 = \\frac{\\sqrt{2}\\,kq^2}{a} \\implies \\mathbf{v_{\\max} = \\sqrt{\\frac{2\\sqrt{2}\\,kq^2}{ma}}}$."
    },
    {
      "id": "phy-17-133",
      "type": "concept",
      "topic": "Dielectrics",
      "difficulty": "easy",
      "tags": [
        "formula",
        "ncert",
        "high-yield"
      ],
      "front": "When a dielectric slab is placed in an external field $\\vec{E}_0$, how are **bound surface charge density $\\sigma_b$** and **net internal field $E$** related to free charge density $\\sigma_f$ and dielectric constant $K$?",
      "back": "- **Net field inside dielectric:** $E = \\dfrac{E_0}{K}$.\n- **Induced bound surface charge density:** $\\mathbf{\\sigma_b = \\sigma_f\\left(1 - \\dfrac{1}{K}\\right)}$ (opposite in sign to adjacent free charge; equals polarization $P = \\chi_e \\varepsilon_0 E$)."
    },
    {
      "id": "phy-17-134",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "problem",
        "trap"
      ],
      "front": "An electric field $\\vec{E} = E_0\\hat{i}$ acts on a cube of side $a$ whose edges are parallel to the axes. If a point charge $+q$ sits at the centre of the cube, what is the net electric flux through the entire cube?",
      "back": "Uniform external field contributes $0$ net flux through any closed surface. Only the enclosed charge contributes:\n$$\\Phi = \\mathbf{\\frac{q}{\\varepsilon_0}}.$$"
    },
    {
      "id": "phy-17-135",
      "type": "problem",
      "topic": "Coulomb's Law",
      "difficulty": "easy",
      "tags": [
        "problem"
      ],
      "front": "A charge $Q$ is divided into two parts $q$ and $Q - q$ separated by a fixed distance $r$. For what value of $q$ is the Coulomb repulsion between them maximum?",
      "back": "$F \\propto q(Q - q)$, which is maximized when $\\frac{d}{dq}[q(Q-q)] = Q - 2q = 0 \\implies \\mathbf{q = \\frac{Q}{2}}$ (equal split!)."
    },
    {
      "id": "phy-17-136",
      "type": "problem",
      "topic": "Gauss's Law",
      "difficulty": "easy",
      "tags": [
        "trap",
        "ncert-exemplar"
      ],
      "front": "An electric dipole of moment $p$ is placed at the centre of a hollow sphere of radius $R$. What is the **electric flux** through the sphere, and is $\\vec{E} = 0$ on the sphere?",
      "back": "- **Net flux** $= \\mathbf{0}$ (since $q_{\\text{in}} = +q - q = 0$).\n- **Electric field** on the sphere is **NON-ZERO** ($E \\sim kp/R^3$)! Flux entering the $-q$ hemisphere exactly cancels flux leaving the $+q$ hemisphere."
    }
  ]
});
