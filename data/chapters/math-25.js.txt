window.JEE_REGISTER_CHAPTER({
  "id": "math-25",
  "subject": "Mathematics",
  "name": "Vector Algebra",
  "shortName": "Vector Algebra",
  "priority": "high",
  "upgraded": true,
  "cards": [
    {
      "id": "math-25-001",
      "type": "formula",
      "subtopic": "Basics & Direction Cosines",
      "q": "State the fundamental **direction cosines** identity and the **unit vector** formula for $\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}$.",
      "a": "- **Direction cosines:** $l = \\cos\\alpha = \\frac{a_1}{|\\vec{a}|},\\; m = \\cos\\beta = \\frac{a_2}{|\\vec{a}|},\\; n = \\cos\\gamma = \\frac{a_3}{|\\vec{a}|}$.\n- **Fundamental identities:**\n  $$l^2 + m^2 + n^2 = 1 \\iff \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$$\n  $$\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1$$\n- **Unit vector:** $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|} = l\\hat{i} + m\\hat{j} + n\\hat{k}$.",
      "trap": "Watch for **equal angles with positive coordinate axes**: $l = m = n = \\pm\\frac{1}{\\sqrt{3}}$ (direction ratios $1:1:1$, angle $\\cos^{-1}(1/\\sqrt{3})$)."
    },
    {
      "id": "math-25-002",
      "type": "problem",
      "subtopic": "Basics & Direction Cosines",
      "q": "**[JEE Main 3 Apr 2025, Shift 2]** Each of the angles $\\beta$ and $\\gamma$ that a line makes with the positive $y$- and $z$-axes is **half** the angle $\\alpha$ it makes with the positive $x$-axis. Find the **sum of all possible values of $\\beta$**.",
      "a": "**$\\frac{3\\pi}{4}$.**\n- Given $\\beta = \\gamma = \\alpha/2$. From $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$:\n  $$\\cos^2\\alpha + 2\\cos^2(\\alpha/2) = 1 \\implies \\cos^2\\alpha + (1 + \\cos\\alpha) = 1 \\implies \\cos\\alpha(\\cos\\alpha + 1) = 0$$\n- Thus $\\cos\\alpha = 0$ ($\\alpha = \\pi/2 \\implies \\beta = \\pi/4$) or $\\cos\\alpha = -1$ ($\\alpha = \\pi \\implies \\beta = \\pi/2$).\n- Sum of values of $\\beta = \\frac{\\pi}{4} + \\frac{\\pi}{2} = \\mathbf{\\frac{3\\pi}{4}}$.",
      "trap": "Don't discard $\\alpha = \\pi$! A line can make angle $\\pi$ with the $+x$-axis (pointing along $-x$)."
    },
    {
      "id": "math-25-003",
      "type": "formula",
      "subtopic": "Section Formula & Triangle Centres",
      "q": "Write the position vectors of the **Centroid ($G$)**, **Incentre ($I$)**, and the **Euler Line relation** connecting Orthocentre ($H$), Centroid ($G$), and Circumcentre ($O$).",
      "a": "For $\\triangle ABC$ with vertices $\\vec{a}, \\vec{b}, \\vec{c}$ and opposite side lengths $a, b, c$:\n- **Section formula ($m:n$ internal):** $\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}$\n- **Centroid:** $\\vec{G} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}$\n- **Incentre:** $\\vec{I} = \\frac{a\\vec{a} + b\\vec{b} + c\\vec{c}}{a + b + c}$\n- **Euler Line ($HG : GO = 2 : 1$):** $\\vec{H} + 2\\vec{O} = 3\\vec{G} \\iff \\vec{H} = 3\\vec{G} - 2\\vec{O}$ (if $O$ is the origin, $\\vec{H} = \\vec{a} + \\vec{b} + \\vec{c}$!).",
      "trap": "If the circumcentre $O$ is taken as the origin, then $\\vec{OH} = \\vec{OA} + \\vec{OB} + \\vec{OC}$ — an instant 2-second shortcut!",
      "diagramSvg": "<svg viewBox=\"0 0 420 205\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"416\" height=\"201\" rx=\"10\" fill=\"rgba(245,158,11,0.06)\" stroke=\"rgba(245,158,11,0.28)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"currentColor\">Angle Bisector &amp; Euler Line Vector Identities</text><polygon points=\"36,148 188,148 134,54\" fill=\"rgba(99,102,241,0.10)\" stroke=\"#6366f1\" stroke-width=\"1.6\"/><line x1=\"36\" y1=\"148\" x2=\"154\" y2=\"89\" stroke=\"#10b981\" stroke-width=\"2\"/><circle cx=\"154\" cy=\"89\" r=\"3\" fill=\"#10b981\"/><text x=\"28\" y=\"152\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">O</text><text x=\"194\" y=\"152\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">A (a)</text><text x=\"134\" y=\"47\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">B (b)</text><text x=\"162\" y=\"88\" text-anchor=\"start\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">C</text><text x=\"112\" y=\"170\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"600\" fill=\"currentColor\">AC : CB = |a| : |b|</text><text x=\"112\" y=\"186\" text-anchor=\"middle\" font-size=\"8.6\" font-weight=\"700\" fill=\"#10b981\">Bisector dir: â + b̂</text><line x1=\"226\" y1=\"34\" x2=\"226\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.22\"/><text x=\"322\" y=\"56\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">Euler Line (HG : GO = 2 : 1)</text><line x1=\"250\" y1=\"98\" x2=\"394\" y2=\"98\" stroke=\"#f59e0b\" stroke-width=\"2.6\"/><circle cx=\"250\" cy=\"98\" r=\"4.5\" fill=\"#ef4444\"/><circle cx=\"346\" cy=\"98\" r=\"4.5\" fill=\"#6366f1\"/><circle cx=\"394\" cy=\"98\" r=\"4.5\" fill=\"#10b981\"/><text x=\"250\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#ef4444\">H</text><text x=\"346\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#6366f1\">G</text><text x=\"394\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">O</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" fill=\"#d97706\">2</text><text x=\"370\" y=\"114\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" fill=\"#d97706\">1</text><text x=\"322\" y=\"142\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">H + 2O = 3G</text><text x=\"322\" y=\"164\" text-anchor=\"middle\" font-size=\"8.4\" fill=\"currentColor\">G = (a + b + c) / 3</text><text x=\"322\" y=\"182\" text-anchor=\"middle\" font-size=\"8.4\" fill=\"currentColor\">Incentre I = (aa + bb + cc)/(a+b+c)</text></svg>"
    },
    {
      "id": "math-25-004",
      "type": "problem",
      "subtopic": "Section Formula & Triangle Centres",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** Vertices of a triangle are $4\\vec{p}+\\vec{q}-3\\vec{r}$, $-5\\vec{p}+\\vec{q}+2\\vec{r}$, and $2\\vec{p}-\\vec{q}+2\\vec{r}$. If the orthocentre is $\\frac{\\vec{p}+\\vec{q}+\\vec{r}}{4}$ and circumcentre is $\\alpha\\vec{p}+\\beta\\vec{q}+\\gamma\\vec{r}$, find $\\alpha + 2\\beta + 5\\gamma$.",
      "a": "**$3$.**\n1. Centroid $\\vec{G} = \\frac{(4-5+2)\\vec{p} + (1+1-1)\\vec{q} + (-3+2+2)\\vec{r}}{3} = \\frac{\\vec{p}+\\vec{q}+\\vec{r}}{3}$.\n2. Euler line $\\vec{H} = 3\\vec{G} - 2\\vec{O} \\implies \\frac{1}{4}(\\vec{p}+\\vec{q}+\\vec{r}) = (\\vec{p}+\\vec{q}+\\vec{r}) - 2\\vec{O}$.\n3. $2\\vec{O} = \\frac{3}{4}(\\vec{p}+\\vec{q}+\\vec{r}) \\implies \\vec{O} = \\frac{3}{8}(\\vec{p}+\\vec{q}+\\vec{r})$.\n4. $\\alpha = \\beta = \\gamma = \\frac{3}{8} \\implies \\alpha + 2\\beta + 5\\gamma = 8 \\times \\frac{3}{8} = \\mathbf{3}$.",
      "trap": "Never mix up $2:1$ vs $1:2$: $G$ is closer to $O$ than to $H$ ($HG : GO = 2 : 1$), so $\\vec{G} = \\frac{\\vec{H} + 2\\vec{O}}{3}$!"
    },
    {
      "id": "math-25-005",
      "type": "problem",
      "subtopic": "Angle Bisectors",
      "q": "**[JEE Main 29 Jan 2024, Shift 1]** Let $O$ be the origin and $\\vec{OA} = 2\\hat{i}+2\\hat{j}+\\hat{k}$, $\\vec{OB} = 2\\hat{i}+4\\hat{j}+4\\hat{k}$. If the **internal bisector of $\\angle AOB$** meets $AB$ at $C$, find $|\\vec{OC}|$.",
      "a": "**$\\frac{2}{3}\\sqrt{34}$.**\n1. $|\\vec{OA}| = \\sqrt{4+4+1} = 3$, $|\\vec{OB}| = \\sqrt{4+16+16} = 6$.\n2. By the internal angle bisector theorem, $C$ divides $AB$ in ratio $AC : CB = |OA| : |OB| = 3 : 6 = 1 : 2$.\n3. $\\vec{OC} = \\frac{2\\vec{OA} + 1\\vec{OB}}{3} = \\frac{(4,4,2) + (2,4,4)}{3} = \\left(2, \\frac{8}{3}, 2\\right)$.\n4. $|\\vec{OC}| = \\sqrt{4 + \\frac{64}{9} + 4} = \\sqrt{\\frac{136}{9}} = \\mathbf{\\frac{2}{3}\\sqrt{34}}$.",
      "trap": "Direction of internal angle bisector of $\\vec{a}$ and $\\vec{b}$ is $\\lambda(\\hat{a} + \\hat{b})$, NOT $\\lambda(\\vec{a} + \\vec{b})$ (unless $|\\vec{a}| = |\\vec{b}|$)!"
    },
    {
      "id": "math-25-006",
      "type": "problem",
      "subtopic": "Angle Bisectors",
      "q": "**[JEE Main 29 Jan 2024, Shift 2]** Vertices of $\\triangle ABC$ are $A(2,-3,3)$, $B(2,2,3)$, and $C(-1,1,3)$. If $l$ is the length of the **angle bisector $AD$** of $\\angle BAC$ ($D$ on $BC$), find $2l^2$.",
      "a": "**$45$.**\n1. $\\vec{AB} = (0, 5, 0) \\implies |AB| = 5$; $\\vec{AC} = (-3, 4, 0) \\implies |AC| = 5$.\n2. Since $AB = AC$, $\\triangle ABC$ is isosceles, so $D$ is simply the **midpoint of $BC$**: $D = \\left(\\frac{1}{2}, \\frac{3}{2}, 3\\right)$.\n3. $\\vec{AD} = \\left(-\\frac{3}{2}, \\frac{9}{2}, 0\\right) \\implies l^2 = \\frac{9}{4} + \\frac{81}{4} = \\frac{90}{4} = \\frac{45}{2} \\implies 2l^2 = \\mathbf{45}$.",
      "trap": "Always compute $|AB|$ and $|AC|$ first — when they are equal, the bisector hits the **midpoint**!"
    },
    {
      "id": "math-25-007",
      "type": "problem",
      "subtopic": "Centroid & Side-Length Identity",
      "q": "**[JEE Main 4 Apr 2025, Shift 2]** The three sides of $\\triangle ABC$ are given by vectors $2\\hat{i}-\\hat{j}+\\hat{k}$, $\\hat{i}-3\\hat{j}-5\\hat{k}$, and $3\\hat{i}-4\\hat{j}-4\\hat{k}$. If $G$ is the centroid, find $6(|AG|^2 + |BG|^2 + |CG|^2)$.",
      "a": "**$164$.**\n- **Identity:** For any triangle with side lengths $a, b, c$,\n  $$|AG|^2 + |BG|^2 + |CG|^2 = \\frac{1}{3}(a^2 + b^2 + c^2)$$\n- Here $a^2 = 4+1+1 = 6$, $b^2 = 1+9+25 = 35$, $c^2 = 9+16+16 = 41$.\n- $6(|AG|^2 + |BG|^2 + |CG|^2) = 2(6 + 35 + 41) = 2(82) = \\mathbf{164}$.",
      "trap": "Also remember **Apollonius's theorem**: sum of squares of the 3 medians $= \\frac{3}{4}(a^2 + b^2 + c^2)$, and since $AG = \\frac{2}{3}m_a$, $\\sum AG^2 = \\frac{4}{9} \\cdot \\frac{3}{4}\\sum a^2 = \\frac{1}{3}\\sum a^2$!"
    },
    {
      "id": "math-25-008",
      "type": "problem",
      "subtopic": "Triangle Centres",
      "q": "**[JEE Main 29 Jan 2024, Shift 2]** Vertices of $\\triangle ABC$ are $(2,2,1)$, $(1,2,2)$, and $(2,1,2)$. If $l_1, l_2, l_3$ are the perpendiculars from the **orthocentre** to the three sides, find $l_1^2 + l_2^2 + l_3^2$.",
      "a": "**$\\frac{1}{2}$.**\n- Side lengths: $|AB| = |BC| = |CA| = \\sqrt{2}$ $\\implies$ **equilateral triangle**!\n- Hence orthocentre = centroid = incentre, so each perpendicular $l_i = r = \\frac{a}{2\\sqrt{3}} = \\frac{\\sqrt{2}}{2\\sqrt{3}} = \\frac{1}{\\sqrt{6}}$.\n- $l_1^2 + l_2^2 + l_3^2 = 3 \\times \\frac{1}{6} = \\mathbf{\\frac{1}{2}}$.",
      "trap": "Spot cyclic coordinates $(2,2,1), (1,2,2), (2,1,2)$ immediately — they ALWAYS form an **equilateral triangle**!"
    },
    {
      "id": "math-25-009",
      "type": "problem",
      "subtopic": "Collinearity & Linear Dependence",
      "q": "**[JEE Main 29 Jan 2024, Shift 1]** Let $\\vec{a}, \\vec{b}, \\vec{c}$ be non-zero vectors with $\\vec{b}, \\vec{c}$ non-collinear. If $\\vec{a} + 5\\vec{b}$ is collinear with $\\vec{c}$, $\\vec{b} + 6\\vec{c}$ is collinear with $\\vec{a}$, and $\\vec{a} + \\alpha\\vec{b} + \\beta\\vec{c} = \\vec{0}$, find $\\alpha$ and $\\beta$.",
      "a": "**$\\alpha = 5,\\; \\beta = 30$** (so $\\alpha + \\beta = 35$).\n1. $\\vec{a} + 5\\vec{b} = \\lambda\\vec{c}$ and $\\vec{b} + 6\\vec{c} = \\mu\\vec{a} \\implies \\vec{a} = \\frac{1}{\\mu}(\\vec{b} + 6\\vec{c})$.\n2. Substitute into eq. 1: $\\left(\\frac{1}{\\mu} + 5\\right)\\vec{b} + \\left(\\frac{6}{\\mu} - \\lambda\\right)\\vec{c} = \\vec{0}$.\n3. Since $\\vec{b}, \\vec{c}$ are non-collinear, both coefficients are $0$: $\\mu = -\\frac{1}{5}$ and $\\lambda = -30$.\n4. Thus $\\vec{a} + 5\\vec{b} + 30\\vec{c} = \\vec{0} \\implies \\alpha = 5, \\beta = 30$.",
      "trap": "Key principle: if $\\vec{b}, \\vec{c}$ are non-collinear and $x\\vec{b} + y\\vec{c} = \\vec{0}$, then $x = 0$ AND $y = 0$."
    },
    {
      "id": "math-25-010",
      "type": "problem",
      "subtopic": "Section Formula & Dot/Cross Mix",
      "q": "**[JEE Main 23 Jan 2025, Shift 2]** Point $A$ divides the join of $P(-1,-1,2)$ and $Q(5,5,10)$ internally in ratio $r:1$ ($r>0$). If $(\\vec{OQ}\\cdot\\vec{OA}) - \\frac{1}{5}|\\vec{OP}\\times\\vec{OA}|^2 = 10$, find $r$.",
      "a": "**$r = 7$.**\n1. $\\vec{OA} = \\frac{r\\vec{OQ} + \\vec{OP}}{r+1}$.\n2. $\\vec{OP}\\times\\vec{OA} = \\frac{r}{r+1}(\\vec{OP}\\times\\vec{OQ})$. Compute $\\vec{OP}\\times\\vec{OQ} = (-1,-1,2)\\times(5,5,10) = (-20, 20, 0) \\implies |\\vec{OP}\\times\\vec{OQ}|^2 = 800$.\n3. $\\vec{OQ}\\cdot\\vec{OA} = \\frac{r|OQ|^2 + \\vec{OQ}\\cdot\\vec{OP}}{r+1} = \\frac{150r + 10}{r+1}$.\n4. Plugging in: $\\frac{150r+10}{r+1} - \\frac{160r^2}{(r+1)^2} = 10 \\implies 20r^2 - 140r = 0 \\implies r = \\mathbf{7}$ ($r>0$).",
      "trap": "Shortcut: NEVER expand $\\vec{OP}\\times\\vec{OA}$ component-wise before substituting $\\vec{OA} = \\frac{r\\vec{OQ}+\\vec{OP}}{r+1}$ — $\\vec{OP}\\times\\vec{OP} = \\vec{0}$ kills half the algebra!"
    },
    {
      "id": "math-25-011",
      "type": "formula",
      "subtopic": "Dot Product & Projection",
      "q": "Write the formulas for **scalar projection**, **vector projection**, and **perpendicular component** of $\\vec{a}$ relative to $\\vec{b}$.",
      "a": "- **Dot product:** $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1b_1 + a_2b_2 + a_3b_3$.\n- **Scalar projection** of $\\vec{a}$ on $\\vec{b}$: $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ (length $= \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{b}|}$).\n- **Vector projection** (component along $\\vec{b}$): $\\vec{a}_\\parallel = \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$.\n- **Component perpendicular to $\\vec{b}$:** $\\vec{a}_\\perp = \\vec{a} - \\vec{a}_\\parallel$, satisfying $|\\vec{a}_\\parallel|^2 + |\\vec{a}_\\perp|^2 = |\\vec{a}|^2$.",
      "trap": "Huge trap: **projection of $\\vec{a}$ ON $\\vec{b}$** divides by $|\\vec{b}|$ (for scalar) or $|\\vec{b}|^2$ (for vector) — always divide by the vector you are projecting **ON**!",
      "diagramSvg": "<svg viewBox=\"0 0 420 205\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"416\" height=\"201\" rx=\"10\" fill=\"rgba(99,102,241,0.06)\" stroke=\"rgba(99,102,241,0.28)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"currentColor\">Orthogonal Decomposition: Projection &amp; Perpendicular Component</text><line x1=\"65\" y1=\"155\" x2=\"360\" y2=\"155\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"365,155 354,150 354,160\" fill=\"#64748b\"/><line x1=\"65\" y1=\"155\" x2=\"245\" y2=\"52\" stroke=\"#6366f1\" stroke-width=\"2.6\"/><polygon points=\"249,50 237,51 242,59\" fill=\"#6366f1\"/><line x1=\"65\" y1=\"155\" x2=\"242\" y2=\"155\" stroke=\"#10b981\" stroke-width=\"3.2\"/><polygon points=\"245,155 235,150 235,160\" fill=\"#10b981\"/><line x1=\"245\" y1=\"155\" x2=\"245\" y2=\"57\" stroke=\"#f59e0b\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><polygon points=\"245,53 240,63 250,63\" fill=\"#f59e0b\"/><polyline points=\"233,155 233,143 245,143\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"0.65\"/><path d=\"M 108 155 A 43 43 0 0 0 101 134\" fill=\"none\" stroke=\"#6366f1\" stroke-width=\"1.4\"/><text x=\"116\" y=\"146\" text-anchor=\"start\" font-size=\"10.5\" font-weight=\"700\" fill=\"#6366f1\">θ</text><text x=\"140\" y=\"92\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#6366f1\">a</text><text x=\"368\" y=\"159\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">b</text><text x=\"155\" y=\"174\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"700\" fill=\"#10b981\">a∥ = [(a·b)/|b|²] b</text><text x=\"255\" y=\"106\" text-anchor=\"start\" font-size=\"9.2\" font-weight=\"700\" fill=\"#d97706\">a⊥ = a − a∥</text><text x=\"210\" y=\"194\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"600\" fill=\"currentColor\">Scalar Projection = (a·b)/|b|   |   Pythagoras: |a|² = |a∥|² + |a⊥|²</text></svg>"
    },
    {
      "id": "math-25-012",
      "type": "problem",
      "subtopic": "Dot Product & Acute/Obtuse Angle",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** Find the **least positive integral value** of $\\alpha$ for which the angle between $\\alpha\\hat{i} - 2\\hat{j} + 2\\hat{k}$ and $\\alpha\\hat{i} + 2\\alpha\\hat{j} - 2\\hat{k}$ is **acute**.",
      "a": "**$\\alpha = 5$.**\n- Acute angle $\\iff \\vec{a}\\cdot\\vec{b} > 0$ (and not parallel):\n  $$\\alpha^2 - 4\\alpha - 4 > 0 \\implies (\\alpha - 2)^2 > 8 \\implies \\alpha > 2 + 2\\sqrt{2} \\approx 4.83$$\n- Least positive integer is **$\\alpha = 5$**.",
      "trap": "For **obtuse** angle, require $\\vec{a}\\cdot\\vec{b} < 0$ AND check that the vectors are **not anti-parallel** ($\\theta \\neq \\pi$, i.e. $\\vec{a} \\neq -k\\vec{b}$ for $k>0$)!"
    },
    {
      "id": "math-25-013",
      "type": "problem",
      "subtopic": "Dot Product & Obtuse Angle for All t",
      "q": "**[JEE Main 8 Apr 2024, Shift 1]** Find the set of all $\\alpha$ for which $\\vec{a} = \\alpha t\\hat{i} + 6\\hat{j} - 3\\hat{k}$ and $\\vec{b} = t\\hat{i} - 2\\hat{j} - 2\\alpha t\\hat{k}$ are inclined at an **obtuse angle for all $t \\in \\mathbb{R}$**.",
      "a": "**$\\alpha \\in \\left(-\\frac{4}{3},\\, 0\\right]$.**\n- $\\vec{a}\\cdot\\vec{b} = \\alpha t^2 + 6\\alpha t - 12 < 0$ for all $t \\in \\mathbb{R}$.\n- **Case 1 ($\\alpha = 0$):** $\\vec{a}\\cdot\\vec{b} = -12 < 0$ (always true!) $\\implies \\alpha = 0$ is **included**.\n- **Case 2 ($\\alpha \\neq 0$):** Need leading coeff $\\alpha < 0$ AND discriminant $D = 36\\alpha^2 + 48\\alpha < 0 \\implies 12\\alpha(3\\alpha + 4) < 0 \\implies -\\frac{4}{3} < \\alpha < 0$.\n- Combining both cases: **$\\left(-\\frac{4}{3}, 0\\right]$**.",
      "trap": "NEVER forget to test the boundary case where the leading quadratic coefficient is **$0$** ($\\alpha = 0$)!"
    },
    {
      "id": "math-25-014",
      "type": "problem",
      "subtopic": "Dot Product & Obtuse Angle",
      "q": "**[JEE Main 22 Jan 2026, Shift 2]** Let $\\vec{a} = \\sqrt{2}\\hat{i} - \\hat{j} + \\lambda\\hat{k}$ ($\\lambda > 0$) make an obtuse angle with $\\vec{b} = -\\lambda^2\\hat{i} + 4\\sqrt{2}\\hat{j} + 4\\sqrt{2}\\hat{k}$ and an angle $\\theta \\in (\\pi/6, \\pi/2)$ with the $+z$-axis. If the set of $\\lambda$ is $(\\alpha, \\beta) - \\{\\gamma\\}$, find $\\alpha + \\beta + \\gamma$.",
      "a": "**$5$.**\n1. Obtuse angle: $\\vec{a}\\cdot\\vec{b} = -\\sqrt{2}\\lambda^2 - 4\\sqrt{2} + 4\\sqrt{2}\\lambda = -\\sqrt{2}(\\lambda - 2)^2 < 0 \\implies \\lambda \\neq 2$.\n2. Angle with $+z$-axis: $0 < \\cos\\theta = \\frac{\\lambda}{\\sqrt{3 + \\lambda^2}} < \\frac{\\sqrt{3}}{2} \\implies \\frac{\\lambda^2}{3+\\lambda^2} < \\frac{3}{4} \\implies \\lambda^2 < 9 \\implies 0 < \\lambda < 3$.\n3. Set is $(0, 3) - \\{2\\} \\implies \\alpha + \\beta + \\gamma = 0 + 3 + 2 = \\mathbf{5}$.",
      "trap": "Notice the squared factor $-\\sqrt{2}(\\lambda - 2)^2 < 0$ excludes ONLY the single point $\\lambda = 2$!"
    },
    {
      "id": "math-25-015",
      "type": "problem",
      "subtopic": "Dot Product & Orthogonal Decomposition",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** If the components of $\\vec{a} = \\alpha\\hat{i}+\\beta\\hat{j}+\\gamma\\hat{k}$ **along** and **perpendicular** to $\\vec{b} = 3\\hat{i}+\\hat{j}-\\hat{k}$ are $\\frac{16}{11}(3\\hat{i}+\\hat{j}-\\hat{k})$ and $\\frac{1}{11}(-4\\hat{i}-5\\hat{j}-17\\hat{k})$ respectively, find $\\alpha^2 + \\beta^2 + \\gamma^2$.",
      "a": "**$26$.**\n- Simply add the two components: $\\vec{a} = \\vec{a}_\\parallel + \\vec{a}_\\perp$!\n  $$\\vec{a} = \\frac{1}{11}(48-4,\\; 16-5,\\; -16-17) = \\frac{1}{11}(44, 11, -33) = (4, 1, -3)$$\n- $\\alpha^2 + \\beta^2 + \\gamma^2 = 16 + 1 + 9 = \\mathbf{26}$.",
      "trap": "Don't overcomplicate it — $\\vec{a} = \\vec{a}_\\parallel + \\vec{a}_\\perp$ directly recovers $\\vec{a}$ in 5 seconds!"
    },
    {
      "id": "math-25-016",
      "type": "problem",
      "subtopic": "Dot Product & Projection",
      "q": "**[JEE Main 22 Jan 2025, Shift 1]** Let $\\vec{c}$ be the projection vector of $\\vec{b} = \\lambda\\hat{i} + 4\\hat{k}$ ($\\lambda > 0$) on $\\vec{a} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$. If $|\\vec{a} + \\vec{c}| = 7$, find the area of the parallelogram formed by $\\vec{b}$ and $\\vec{c}$.",
      "a": "**$16$.**\n1. $|\\vec{a}| = 3$, $\\vec{c} = \\frac{\\vec{b}\\cdot\\vec{a}}{|\\vec{a}|^2}\\vec{a} = \\frac{\\lambda + 8}{9}\\vec{a}$.\n2. $\\vec{a} + \\vec{c} = \\left(1 + \\frac{\\lambda + 8}{9}\\right)\\vec{a} = \\frac{\\lambda + 17}{9}\\vec{a} \\implies |\\vec{a} + \\vec{c}| = \\frac{\\lambda + 17}{3} = 7 \\implies \\lambda = 4$.\n3. Thus $\\vec{b} = (4, 0, 4)$ and $\\vec{c} = \\frac{4}{3}\\vec{a}$.\n4. Area $= |\\vec{b}\\times\\vec{c}| = \\frac{4}{3}|(4,0,4)\\times(1,2,2)| = \\frac{4}{3}|(-8,-4,8)| = \\frac{4}{3}(12) = \\mathbf{16}$.",
      "trap": "Since $\\vec{c}$ is parallel to $\\vec{a}$, $|\\vec{a}+\\vec{c}| = |1 + k|\\,|\\vec{a}|$ — no squaring needed!"
    },
    {
      "id": "math-25-017",
      "type": "problem",
      "subtopic": "Dot Product & Projection",
      "q": "**[JEE Main 2 Apr 2025, Shift 1]** If a non-zero vector $\\vec{a}$ has **equal projections** on $2\\hat{i}-\\hat{j}+2\\hat{k}$, $\\hat{i}+2\\hat{j}-2\\hat{k}$, and $\\hat{k}$, find a unit vector along $\\vec{a}$.",
      "a": "**$\\frac{1}{\\sqrt{155}}(7\\hat{i} + 9\\hat{j} + 5\\hat{k})$.**\n- Magnitudes of the three vectors are $3, 3, 1$. Equal projections on $\\vec{a} = (x,y,z)$ give:\n  $$\\frac{2x - y + 2z}{3} = \\frac{x + 2y - 2z}{3} = \\frac{z}{1}$$\n- Thus $2x - y - z = 0$ and $x + 2y - 5z = 0 \\implies x : y : z = 7 : 9 : 5$.\n- Unit vector $= \\mathbf{\\frac{7\\hat{i} + 9\\hat{j} + 5\\hat{k}}{\\sqrt{49+81+25}}} = \\mathbf{\\frac{7\\hat{i}+9\\hat{j}+5\\hat{k}}{\\sqrt{155}}}$.",
      "trap": "Always divide each dot product by the **magnitude** of the target vector ($3, 3, 1$) — don't just equate dot products!"
    },
    {
      "id": "math-25-018",
      "type": "problem",
      "subtopic": "Dot Product & Perpendicularity",
      "q": "**[JEE Main 5 Apr 2024, Shift 2]** Let $\\theta$ be the angle between $\\vec{a} = \\hat{i} + \\lambda\\hat{j} - 3\\hat{k}$ ($\\lambda > 0$) and $\\vec{b} = 3\\hat{i} - \\hat{j} + 2\\hat{k}$. If $\\vec{a}+\\vec{b}$ and $\\vec{a}-\\vec{b}$ are **mutually perpendicular**, find $(14\\cos\\theta)^2$.",
      "a": "**$25$.**\n1. $(\\vec{a}+\\vec{b})\\cdot(\\vec{a}-\\vec{b}) = 0 \\implies |\\vec{a}|^2 = |\\vec{b}|^2 \\implies 1 + \\lambda^2 + 9 = 9 + 1 + 4 = 14 \\implies \\lambda = 2$ ($\\lambda > 0$).\n2. $\\vec{a}\\cdot\\vec{b} = 3 - 2 - 6 = -5$, and $|\\vec{a}| = |\\vec{b}| = \\sqrt{14}$.\n3. $\\cos\\theta = \\frac{-5}{14} \\implies (14\\cos\\theta)^2 = (-5)^2 = \\mathbf{25}$.",
      "trap": "Memorize: $(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b}) \\iff |\\vec{a}| = |\\vec{b}|$ (the diagonals of a rhombus are perpendicular!)."
    },
    {
      "id": "math-25-019",
      "type": "problem",
      "subtopic": "Unit Vector Identities",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** Three **unit vectors** $\\hat{a}, \\hat{b}, \\hat{c}$ satisfy $|\\hat{a}-\\hat{b}|^2 + |\\hat{b}-\\hat{c}|^2 + |\\hat{c}-\\hat{a}|^2 = 9$ and $|2\\hat{a} + k\\hat{b} + k\\hat{c}| = 3$. Find the positive value of $k$.",
      "a": "**$k = 5$.**\n1. Expand: $2(|\\hat{a}|^2+|\\hat{b}|^2+|\\hat{c}|^2) - 2(\\hat{a}\\cdot\\hat{b}+\\hat{b}\\cdot\\hat{c}+\\hat{c}\\cdot\\hat{a}) = 9 \\implies \\hat{a}\\cdot\\hat{b}+\\hat{b}\\cdot\\hat{c}+\\hat{c}\\cdot\\hat{a} = -\\frac{3}{2}$.\n2. Therefore $|\\hat{a}+\\hat{b}+\\hat{c}|^2 = 3 + 2(-\\frac{3}{2}) = 0 \\implies \\hat{a}+\\hat{b}+\\hat{c} = \\vec{0} \\implies \\hat{b}+\\hat{c} = -\\hat{a}$.\n3. $|2\\hat{a} + k(-\\hat{a})| = |2 - k|\\,|\\hat{a}| = |2 - k| = 3 \\implies k = 5$ or $-1$. Positive value: **$k = 5$**.",
      "trap": "Ultra-famous JEE identity: for unit vectors, $|\\hat{a}-\\hat{b}|^2 + |\\hat{b}-\\hat{c}|^2 + |\\hat{c}-\\hat{a}|^2 \\le 9$, with equality **iff $\\hat{a}+\\hat{b}+\\hat{c} = \\vec{0}$** (equilateral $120^\\circ$ star)!"
    },
    {
      "id": "math-25-020",
      "type": "problem",
      "subtopic": "Unit Vector Identities",
      "q": "**[JEE Main 7 Apr 2025, Shift 2]** Let $\\vec{a}$ and $\\vec{b}$ have the **same magnitude** such that $\\frac{|\\vec{a}+\\vec{b}| + |\\vec{a}-\\vec{b}|}{|\\vec{a}+\\vec{b}| - |\\vec{a}-\\vec{b}|} = \\sqrt{2} + 1$. Find $\\frac{|\\vec{a}+\\vec{b}|^2}{|\\vec{a}|^2}$.",
      "a": "**$2 + \\sqrt{2}$.**\n1. Let $p = |\\vec{a}+\\vec{b}|$, $q = |\\vec{a}-\\vec{b}|$. By componendo-dividendo: $\\frac{p}{q} = \\frac{\\sqrt{2}+2}{\\sqrt{2}} = 1 + \\sqrt{2}$.\n2. Parallelogram law: $p^2 + q^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2) = 4|\\vec{a}|^2$.\n3. Since $q = \\frac{p}{\\sqrt{2}+1} = (\\sqrt{2}-1)p$, $p^2(1 + 3 - 2\\sqrt{2}) = 4|\\vec{a}|^2 \\implies \\frac{p^2}{|\\vec{a}|^2} = \\frac{4}{4 - 2\\sqrt{2}} = \\frac{2}{2-\\sqrt{2}} = \\mathbf{2 + \\sqrt{2}}$.",
      "trap": "Parallelogram law $|\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$ is a massive time-saver!"
    },
    {
      "id": "math-25-021",
      "type": "problem",
      "subtopic": "Unit Vector Angles",
      "q": "**[JEE Main 7 Apr 2025, Shift 1]** Let the acute angle $\\theta$ between unit vectors $\\hat{a}, \\hat{b}$ be $\\sin^{-1}\\left(\\frac{\\sqrt{65}}{9}\\right)$. If $\\vec{c} = 3\\hat{a} + 6\\hat{b} + 9(\\hat{a}\\times\\hat{b})$, find $9(\\vec{c}\\cdot\\hat{a}) - 3(\\vec{c}\\cdot\\hat{b})$.",
      "a": "**$29$.**\n1. $\\cos\\theta = \\sqrt{1 - \\frac{65}{81}} = \\frac{4}{9}$.\n2. Dot with $\\hat{a}$ (using $(\\hat{a}\\times\\hat{b})\\cdot\\hat{a} = 0$): $\\vec{c}\\cdot\\hat{a} = 3 + 6\\cos\\theta = 3 + \\frac{8}{3} = \\frac{17}{3}$.\n3. Dot with $\\hat{b}$: $\\vec{c}\\cdot\\hat{b} = 3\\cos\\theta + 6 = \\frac{4}{3} + 6 = \\frac{22}{3}$.\n4. $9(\\vec{c}\\cdot\\hat{a}) - 3(\\vec{c}\\cdot\\hat{b}) = 51 - 22 = \\mathbf{29}$.",
      "trap": "Notice how the messy cross-product term $9(\\hat{a}\\times\\hat{b})$ vanishes immediately when dotted with $\\hat{a}$ or $\\hat{b}$!"
    },
    {
      "id": "math-25-022",
      "type": "problem",
      "subtopic": "Dot Product & Unit Vector Equations",
      "q": "**[JEE Main 22 Jan 2025, Shift 2]** Let $\\hat{a}, \\hat{b}$ be two unit vectors with angle $\\frac{\\pi}{3}$ between them. Find the number of values of $\\lambda \\in [-1, 3]$ for which $\\lambda\\hat{a} + 2\\hat{b}$ and $3\\hat{a} - \\lambda\\hat{b}$ are **perpendicular**.",
      "a": "**$0$ values.**\n- $(\\lambda\\hat{a}+2\\hat{b})\\cdot(3\\hat{a}-\\lambda\\hat{b}) = 3\\lambda + (6 - \\lambda^2)\\cos(\\pi/3) - 2\\lambda = 0$.\n- $\\lambda + 3 - \\frac{\\lambda^2}{2} = 0 \\implies \\lambda^2 - 2\\lambda - 6 = 0 \\implies \\lambda = 1 \\pm \\sqrt{7} \\approx 3.65,\\; -1.65$.\n- Neither root lies in $[-1, 3] \\implies \\mathbf{0}$ values.",
      "trap": "Always check the given interval $[-1, 3]$ at the end!"
    },
    {
      "id": "math-25-023",
      "type": "problem",
      "subtopic": "Dot Product & Coplanarity",
      "q": "**[JEE Main 24 Jan 2025, Shift 1]** Let $\\vec{a} = \\hat{i}+2\\hat{j}+3\\hat{k}$ and $\\vec{b} = 3\\hat{i}+\\hat{j}-\\hat{k}$. If $\\vec{c}$ is **coplanar** with $\\vec{a}$ and $\\vec{b}$, perpendicular to $\\vec{b}$, and $\\vec{a}\\cdot\\vec{c} = 5$, find $|\\vec{c}|$.",
      "a": "**$\\sqrt{\\frac{11}{6}}$.**\n1. Write $\\vec{c} = \\alpha\\vec{a} + \\beta\\vec{b}$. Compute $|\\vec{a}|^2 = 14$, $|\\vec{b}|^2 = 11$, $\\vec{a}\\cdot\\vec{b} = 2$.\n2. $\\vec{c}\\cdot\\vec{b} = 0 \\implies 2\\alpha + 11\\beta = 0 \\implies \\beta = -\\frac{2}{11}\\alpha$.\n3. $\\vec{a}\\cdot\\vec{c} = 5 \\implies 14\\alpha + 2\\beta = 5 \\implies \\frac{150}{11}\\alpha = 5 \\implies \\alpha = \\frac{11}{30},\\; \\beta = -\\frac{1}{15}$.\n4. $|\\vec{c}|^2 = \\vec{c}\\cdot(\\alpha\\vec{a} + \\beta\\vec{b}) = \\alpha(5) + 0 = \\frac{55}{30} = \\frac{11}{6} \\implies |\\vec{c}| = \\mathbf{\\sqrt{\\frac{11}{6}}}$.",
      "trap": "Look at Step 4's shortcut: $|\\vec{c}|^2 = \\vec{c}\\cdot(\\alpha\\vec{a}+\\beta\\vec{b}) = \\alpha(\\vec{a}\\cdot\\vec{c}) + \\beta(\\vec{b}\\cdot\\vec{c}) = 5\\alpha$ — no need to compute components of $\\vec{c}$!"
    },
    {
      "id": "math-25-024",
      "type": "problem",
      "subtopic": "Dot Product & Projection",
      "q": "**[JEE Main 4 Apr 2025, Shift 1]** Vectors $\\vec{u} = 3\\hat{i}-\\hat{j}$ and $\\vec{v} = 2\\hat{i}+\\hat{j}-\\lambda\\hat{k}$ ($\\lambda > 0$) have angle $\\cos^{-1}\\left(\\frac{\\sqrt{5}}{2\\sqrt{7}}\\right)$. If $\\vec{v} = \\vec{v}_1 + \\vec{v}_2$ with $\\vec{v}_1 \\parallel \\vec{u}$ and $\\vec{v}_2 \\perp \\vec{u}$, find $|\\vec{v}_1|^2 + |\\vec{v}_2|^2$.",
      "a": "**$14$.**\n- Since $\\vec{v}_1 \\perp \\vec{v}_2$, $|\\vec{v}_1|^2 + |\\vec{v}_2|^2 = |\\vec{v}|^2 = 5 + \\lambda^2$!\n- From $\\cos\\theta = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|} = \\frac{5}{\\sqrt{10}\\sqrt{5+\\lambda^2}} = \\frac{\\sqrt{5}}{2\\sqrt{7}} \\implies \\sqrt{5+\\lambda^2} = \\sqrt{14} \\implies |\\vec{v}|^2 = \\mathbf{14}$.",
      "trap": "Never waste time finding $\\vec{v}_1$ and $\\vec{v}_2$ separately when Pythagoras gives $|\\vec{v}_1|^2 + |\\vec{v}_2|^2 = |\\vec{v}|^2$ directly!"
    },
    {
      "id": "math-25-025",
      "type": "problem",
      "subtopic": "Dot Product & Maximization",
      "q": "**[JEE Main 22 Jan 2026, Shift 2]** Let $\\vec{a} = 2\\hat{i}-\\hat{j}+\\hat{k}$, $\\vec{b} = \\lambda\\hat{j}+2\\hat{k}$ ($\\lambda \\in \\mathbb{Z}$), and $\\vec{c} = \\vec{a}\\times\\vec{b}$ with $|\\vec{c}| = \\sqrt{53}$. If $\\vec{d}$ is a vector of magnitude $2$ in the **$yz$-plane**, find the maximum value of $(\\vec{c}\\cdot\\vec{d})^2$.",
      "a": "**$208$.**\n1. $\\vec{c} = (-2-\\lambda,\\; -4,\\; 2\\lambda) \\implies |\\vec{c}|^2 = (\\lambda+2)^2 + 16 + 4\\lambda^2 = 5\\lambda^2 + 4\\lambda + 20 = 53 \\implies 5\\lambda^2 + 4\\lambda - 33 = 0 \\implies (5\\lambda - 11)(\\lambda + 3) = 0$.\n2. Since $\\lambda \\in \\mathbb{Z}$, $\\lambda = -3 \\implies \\vec{c} = (1, -4, -6)$.\n3. For $\\vec{d}$ in the $yz$-plane ($|\\vec{d}| = 2$), $\\max|\\vec{c}\\cdot\\vec{d}| = |\\vec{d}|\\,\\sqrt{c_y^2 + c_z^2} = 2\\sqrt{16 + 36} = 2\\sqrt{52} \\implies \\max(\\vec{c}\\cdot\\vec{d})^2 = 4 \\times 52 = \\mathbf{208}$.",
      "trap": "When $\\vec{d}$ is constrained to the $yz$-plane, drop $c_x$ and apply Cauchy-Schwarz to $(c_y, c_z)$ only!"
    },
    {
      "id": "math-25-026",
      "type": "formula",
      "subtopic": "Cross Product & Lagrange's Identity",
      "q": "State **Lagrange's Identity** and the **area formulas** for triangles, parallelograms, and quadrilaterals using cross products.",
      "a": "- **Lagrange's Identity:** $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$.\n- **Area of $\\triangle ABC$:** $\\frac{1}{2}|\\vec{AB}\\times\\vec{AC}| = \\frac{1}{2}|\\vec{a}\\times\\vec{b} + \\vec{b}\\times\\vec{c} + \\vec{c}\\times\\vec{a}|$.\n- **Area of parallelogram** with adjacent sides $\\vec{a}, \\vec{b}$: $|\\vec{a}\\times\\vec{b}|$.\n- **Area of ANY planar quadrilateral (or parallelogram)** with diagonals $\\vec{d}_1, \\vec{d}_2$: $\\mathbf{\\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|}$.",
      "trap": "Don't forget the factor of **$\\frac{1}{2}$** when given **diagonals** of a parallelogram (vs adjacent sides, which has NO $\\frac{1}{2}$)!",
      "diagramSvg": "<svg viewBox=\"0 0 420 205\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"416\" height=\"201\" rx=\"10\" fill=\"rgba(16,185,129,0.06)\" stroke=\"rgba(16,185,129,0.28)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"currentColor\">Cross Product Geometry: Parallelogram, Triangle &amp; Normal</text><polygon points=\"95,152 255,152 315,92 155,92\" fill=\"rgba(16,185,129,0.16)\" stroke=\"#10b981\" stroke-width=\"1.6\"/><line x1=\"255\" y1=\"152\" x2=\"155\" y2=\"92\" stroke=\"#f59e0b\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><line x1=\"95\" y1=\"152\" x2=\"250\" y2=\"152\" stroke=\"#6366f1\" stroke-width=\"2.5\"/><polygon points=\"255,152 245,147 245,157\" fill=\"#6366f1\"/><line x1=\"95\" y1=\"152\" x2=\"152\" y2=\"95\" stroke=\"#6366f1\" stroke-width=\"2.5\"/><polygon points=\"155,92 145,95 152,102\" fill=\"#6366f1\"/><line x1=\"95\" y1=\"152\" x2=\"95\" y2=\"52\" stroke=\"#ef4444\" stroke-width=\"2.6\"/><polygon points=\"95,46 90,56 100,56\" fill=\"#ef4444\"/><text x=\"95\" y=\"40\" text-anchor=\"middle\" font-size=\"9.8\" font-weight=\"700\" fill=\"#ef4444\">a × b (⊥ to plane)</text><text x=\"175\" y=\"168\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#6366f1\">a</text><text x=\"116\" y=\"114\" text-anchor=\"end\" font-size=\"10.5\" font-weight=\"700\" fill=\"#6366f1\">b</text><text x=\"206\" y=\"126\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"700\" fill=\"#059669\">Area = |a × b|</text><text x=\"330\" y=\"118\" text-anchor=\"start\" font-size=\"8.6\" font-weight=\"600\" fill=\"#d97706\">Triangle:</text><text x=\"330\" y=\"132\" text-anchor=\"start\" font-size=\"8.6\" font-weight=\"600\" fill=\"#d97706\">½|a × b|</text><text x=\"210\" y=\"191\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"600\" fill=\"currentColor\">Diagonals d1, d2: Area = ½|d1 × d2|   |   Lagrange: |a×b|² + (a·b)² = |a|²|b|²</text></svg>"
    },
    {
      "id": "math-25-027",
      "type": "problem",
      "subtopic": "Cross Product & Lagrange's Identity",
      "q": "**[JEE Main 30 Jan 2024, Shift 2]** Let $|\\vec{b}| = 1$ and $|\\vec{b}\\times\\vec{a}| = 2$. Find $|(\\vec{b}\\times\\vec{a}) - \\vec{b}|^2$.",
      "a": "**$5$.**\n- Since $\\vec{b}\\times\\vec{a}$ is **perpendicular** to $\\vec{b}$, $(\\vec{b}\\times\\vec{a})\\cdot\\vec{b} = 0$.\n- $|(\\vec{b}\\times\\vec{a}) - \\vec{b}|^2 = |\\vec{b}\\times\\vec{a}|^2 + |\\vec{b}|^2 - 0 = 2^2 + 1^2 = \\mathbf{5}$.",
      "trap": "Whenever you see $(\\vec{a}\\times\\vec{b}) \\pm k\\vec{b}$, immediately use $(\\vec{a}\\times\\vec{b}) \\perp \\vec{b}$!"
    },
    {
      "id": "math-25-028",
      "type": "problem",
      "subtopic": "Cross Product & Lagrange's Identity",
      "q": "**[JEE Main 30 Jan 2024 S1 & 31 Jan 2024 S1]** Let $|\\vec{a}| = 1$, $|\\vec{b}| = 4$, and $\\vec{a}\\cdot\\vec{b} = 2$. If $\\vec{c} = 2(\\vec{a}\\times\\vec{b}) - 3\\vec{b}$ and $\\alpha$ is the angle between $\\vec{b}$ and $\\vec{c}$, find $\\cos\\alpha$ and $192\\sin^2\\alpha$.",
      "a": "**$\\cos\\alpha = -\\frac{\\sqrt{3}}{2}$** and **$192\\sin^2\\alpha = 48$**.\n1. Lagrange: $|\\vec{a}\\times\\vec{b}|^2 = 1^2(4^2) - 2^2 = 12$.\n2. Since $(\\vec{a}\\times\\vec{b}) \\perp \\vec{b}$: $|\\vec{c}|^2 = 4(12) + 9(16) = 48 + 144 = 192 \\implies |\\vec{c}| = 8\\sqrt{3}$.\n3. $\\vec{b}\\cdot\\vec{c} = 0 - 3|\\vec{b}|^2 = -48$.\n4. $\\cos\\alpha = \\frac{-48}{4 \\times 8\\sqrt{3}} = -\\frac{\\sqrt{3}}{2} \\implies \\sin^2\\alpha = \\frac{1}{4} \\implies 192\\sin^2\\alpha = \\mathbf{48}$.",
      "trap": "Repeated in TWO consecutive shifts in Jan 2024! Notice how cleanly $\\vec{b}\\perp(\\vec{a}\\times\\vec{b})$ solves both $|\\vec{c}|^2$ and $\\vec{b}\\cdot\\vec{c}$."
    },
    {
      "id": "math-25-029",
      "type": "problem",
      "subtopic": "Cross Product & Lagrange's Identity",
      "q": "**[JEE Main 30 Jan 2024, Shift 2]** Let $\\vec{a} = \\hat{i} + \\alpha\\hat{j} + \\beta\\hat{k}$. Vector $\\vec{b}$ makes angle $\\frac{\\pi}{4}$ with $\\vec{a}$, $|\\vec{b}|^2 = 6$, and $\\vec{a}\\cdot\\vec{b} = 3\\sqrt{2}$. Find $(\\alpha^2 + \\beta^2)|\\vec{a}\\times\\vec{b}|^2$.",
      "a": "**$90$.**\n1. $\\vec{a}\\cdot\\vec{b} = |\\vec{a}|\\sqrt{6}\\cos(\\pi/4) = |\\vec{a}|\\sqrt{3} = 3\\sqrt{2} \\implies |\\vec{a}|^2 = 6$.\n2. $1 + \\alpha^2 + \\beta^2 = 6 \\implies \\alpha^2 + \\beta^2 = 5$.\n3. Lagrange: $|\\vec{a}\\times\\vec{b}|^2 = |\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2 = 36 - 18 = 18$.\n4. Product $= 5 \\times 18 = \\mathbf{90}$.",
      "trap": "At $\\theta = \\frac{\\pi}{4}$, $|\\vec{a}\\times\\vec{b}| = |\\vec{a}\\cdot\\vec{b}|$, so $|\\vec{a}\\times\\vec{b}|^2 = (3\\sqrt{2})^2 = 18$ directly!"
    },
    {
      "id": "math-25-030",
      "type": "concept",
      "subtopic": "Vector Equations Master Trick",
      "q": "How do you solve the two most common JEE Main vector equations:\n(1) $\\vec{r}\\times\\vec{a} = \\vec{b}\\times\\vec{a}$ with $\\vec{r}\\cdot\\vec{c} = k$, and\n(2) $\\vec{a}\\times\\vec{r} = \\vec{b}$ with $\\vec{a}\\cdot\\vec{r} = k$?",
      "a": "1. **Type 1 ($\\vec{r}\\times\\vec{a} = \\vec{b}\\times\\vec{a}$):**\n   Rewrite as $(\\vec{r} - \\vec{b})\\times\\vec{a} = \\vec{0} \\implies \\mathbf{\\vec{r} = \\vec{b} + t\\vec{a}}$.\n   Then dot with $\\vec{c}$: $\\vec{b}\\cdot\\vec{c} + t(\\vec{a}\\cdot\\vec{c}) = k \\implies t = \\frac{k - \\vec{b}\\cdot\\vec{c}}{\\vec{a}\\cdot\\vec{c}}$.\n2. **Type 2 ($\\vec{a}\\times\\vec{r} = \\vec{b}$, requiring $\\vec{a}\\cdot\\vec{b} = 0$):**\n   Cross on the left with $\\vec{a}$:\n   $$\\vec{a}\\times(\\vec{a}\\times\\vec{r}) = \\vec{a}\\times\\vec{b} \\implies k\\vec{a} - |\\vec{a}|^2\\vec{r} = \\vec{a}\\times\\vec{b} \\implies \\mathbf{\\vec{r} = \\frac{k\\vec{a} - \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}}$$",
      "trap": "These TWO tricks alone solve over 15 JEE Main 2024–2026 PYQs in under 45 seconds each!"
    },
    {
      "id": "math-25-031",
      "type": "problem",
      "subtopic": "Vector Equations (Type 1)",
      "q": "**[JEE Main 31 Jan 2024, Shift 1]** Let $\\vec{a} = (3,1,-2)$, $\\vec{b} = (4,1,7)$, $\\vec{c} = (1,-3,4)$. If $\\vec{p}\\times\\vec{b} = \\vec{c}\\times\\vec{b}$ and $\\vec{p}\\cdot\\vec{a} = 0$, find $\\vec{p}\\cdot(\\hat{i}-\\hat{j}-\\hat{k})$.",
      "a": "**$32$.**\n1. $(\\vec{p} - \\vec{c})\\times\\vec{b} = \\vec{0} \\implies \\vec{p} = \\vec{c} + t\\vec{b}$.\n2. $\\vec{p}\\cdot\\vec{a} = 0 \\implies \\vec{c}\\cdot\\vec{a} + t(\\vec{b}\\cdot\\vec{a}) = 0 \\implies (3-3-8) + t(12+1-14) = 0 \\implies -8 - t = 0 \\implies t = -8$.\n3. $\\vec{p} = (1,-3,4) - 8(4,1,7) = (-31, -11, -52)$.\n4. $\\vec{p}\\cdot(1,-1,-1) = -31 + 11 + 52 = \\mathbf{32}$.",
      "trap": "Check arithmetic on $\\vec{b}\\cdot\\vec{a} = 12 + 1 - 14 = -1$ carefully — sign errors here are the #1 mistake!"
    },
    {
      "id": "math-25-032",
      "type": "problem",
      "subtopic": "Vector Equations (Type 1)",
      "q": "**[JEE Main 8 Apr 2024, Shift 1]** Let $\\vec{a} = (9,-13,25)$, $\\vec{b} = (3,7,-13)$, $\\vec{c} = (17,-2,1)$. If $\\vec{r}\\times\\vec{a} = (\\vec{b}+\\vec{c})\\times\\vec{a}$ and $\\vec{r}\\cdot(\\vec{b}-\\vec{c}) = 0$, find $\\frac{|593\\vec{r} + 67\\vec{a}|^2}{593^2}$.",
      "a": "**$569$.**\n1. $\\vec{r} = (\\vec{b}+\\vec{c}) + t\\vec{a}$ where $\\vec{b}+\\vec{c} = (20, 5, -12)$ and $\\vec{b}-\\vec{c} = (-14, 9, -14)$.\n2. $\\vec{r}\\cdot(\\vec{b}-\\vec{c}) = 0 \\implies (-280 + 45 + 168) + t(-126 - 117 - 350) = 0 \\implies -67 - 593t = 0 \\implies t = -\\frac{67}{593}$.\n3. Thus $593\\vec{r} + 67\\vec{a} = 593(\\vec{b}+\\vec{c}) \\implies \\text{answer} = |\\vec{b}+\\vec{c}|^2 = 400 + 25 + 144 = \\mathbf{569}$.",
      "trap": "Look at the huge numbers $593$ and $67$ in the question stem — that's your clue that $t = -67/593$ cancels out cleanly!"
    },
    {
      "id": "math-25-033",
      "type": "problem",
      "subtopic": "Vector Equations (Type 1)",
      "q": "**[JEE Main 3 Apr 2025, Shift 2]** Let $\\vec{a} = (1,2,1)$, $\\vec{b} = (3,-3,3)$, $\\vec{c} = (2,-1,2)$. If $\\vec{b}\\times\\vec{d} = \\vec{c}\\times\\vec{d}$ and $\\vec{a}\\cdot\\vec{d} = 4$, find $|\\vec{a}\\times\\vec{d}|^2$.",
      "a": "**$128$.**\n1. $(\\vec{b} - \\vec{c})\\times\\vec{d} = \\vec{0} \\implies \\vec{d} = t(\\vec{b} - \\vec{c}) = t(1, -2, 1)$.\n2. $\\vec{a}\\cdot\\vec{d} = t(1 - 4 + 1) = -2t = 4 \\implies t = -2 \\implies \\vec{d} = (-2, 4, -2)$.\n3. $\\vec{a}\\times\\vec{d} = (-8, 0, 8) \\implies |\\vec{a}\\times\\vec{d}|^2 = 64 + 64 = \\mathbf{128}$.",
      "trap": "Or via Lagrange: $|\\vec{a}|^2 = 6$, $|\\vec{d}|^2 = 24$, $\\vec{a}\\cdot\\vec{d} = 4 \\implies |\\vec{a}\\times\\vec{d}|^2 = 6(24) - 16 = 144 - 16 = 128$!"
    },
    {
      "id": "math-25-034",
      "type": "problem",
      "subtopic": "Vector Equations (Type 1)",
      "q": "**[JEE Main 24 Jan 2026, Shift 2]** Let $\\vec{a} = (2,-5,5)$ and $\\vec{b} = (1,-1,3)$. If $2(\\vec{a}\\times\\vec{c}) + 3(\\vec{b}\\times\\vec{c}) = \\vec{0}$ and $(\\vec{a}-\\vec{b})\\cdot\\vec{c} = -97$, find $|\\vec{c}\\times\\hat{k}|^2$.",
      "a": "**$218$.**\n1. $(2\\vec{a} + 3\\vec{b})\\times\\vec{c} = \\vec{0} \\implies \\vec{c} = t(2\\vec{a}+3\\vec{b}) = t(7, -13, 19)$.\n2. $(\\vec{a}-\\vec{b}) = (1, -4, 2) \\implies (\\vec{a}-\\vec{b})\\cdot\\vec{c} = t(7 + 52 + 38) = 97t = -97 \\implies t = -1$.\n3. $\\vec{c} = (-7, 13, -19)$. Since $|\\vec{c}\\times\\hat{k}|^2 = c_x^2 + c_y^2$, answer $= (-7)^2 + 13^2 = 49 + 169 = \\mathbf{218}$.",
      "trap": "Quick identity: $|\\vec{c}\\times\\hat{i}|^2 = c_y^2+c_z^2$, $|\\vec{c}\\times\\hat{j}|^2 = c_x^2+c_z^2$, $|\\vec{c}\\times\\hat{k}|^2 = c_x^2+c_y^2$, and their sum $= 2|\\vec{c}|^2$!"
    },
    {
      "id": "math-25-035",
      "type": "problem",
      "subtopic": "Vector Equations (Type 1)",
      "q": "**[JEE Main 29 Jan 2025, Shift 1]** Let $\\vec{a} = (2,-1,3)$, $\\vec{b} = (3,-5,1)$, and $\\vec{a}\\times\\vec{c} = \\vec{c}\\times\\vec{b}$ with $(\\vec{a}+\\vec{c})\\cdot(\\vec{b}+\\vec{c}) = 168$. Find the **maximum value of $|\\vec{c}|^2$**.",
      "a": "**$308$.**\n1. $\\vec{a}\\times\\vec{c} = -\\vec{b}\\times\\vec{c} \\implies (\\vec{a}+\\vec{b})\\times\\vec{c} = \\vec{0} \\implies \\vec{c} = t(\\vec{a}+\\vec{b}) = t(5, -6, 4)$.\n2. Note $|\\vec{a}+\\vec{b}|^2 = 25+36+16 = 77$, and $\\vec{a}\\cdot\\vec{b} = 6+5+3 = 14$.\n3. $(\\vec{a}+\\vec{c})\\cdot(\\vec{b}+\\vec{c}) = \\vec{a}\\cdot\\vec{b} + (\\vec{a}+\\vec{b})\\cdot\\vec{c} + |\\vec{c}|^2 = 14 + 77t + 77t^2 = 168$.\n4. $77t^2 + 77t - 154 = 0 \\implies t^2 + t - 2 = 0 \\implies t = 1$ or $-2$.\n5. Max $|\\vec{c}|^2 = (-2)^2(77) = \\mathbf{308}$.",
      "trap": "Watch the sign in $\\vec{a}\\times\\vec{c} = \\vec{c}\\times\\vec{b}$! Moving $\\vec{c}\\times\\vec{b}$ to the left gives $(\\vec{a}+\\vec{b})\\times\\vec{c} = \\vec{0}$ (PLUS, not minus!)."
    },
    {
      "id": "math-25-036",
      "type": "problem",
      "subtopic": "Vector Equations (Type 2)",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** Let $\\vec{a} = (1,2,1)$ and $\\vec{b} = (3,-3,3)$. If $\\vec{a}\\times\\vec{c} = \\vec{b}$ and $\\vec{a}\\cdot\\vec{c} = 3$, find $\\vec{a}\\cdot((\\vec{c}\\times\\vec{b}) - \\vec{b} - \\vec{c})$.",
      "a": "**$24$.**\n1. First check $\\vec{a}\\cdot\\vec{b} = 3 - 6 + 3 = 0$, $|\\vec{a}|^2 = 6$, $|\\vec{b}|^2 = 27$.\n2. Lagrange: $|\\vec{a}\\times\\vec{c}|^2 + (\\vec{a}\\cdot\\vec{c})^2 = |\\vec{a}|^2|\\vec{c}|^2 \\implies 27 + 9 = 6|\\vec{c}|^2 \\implies |\\vec{c}|^2 = 6$.\n3. $\\vec{a}\\cdot(\\vec{c}\\times\\vec{b}) = (\\vec{a}\\times\\vec{c})\\cdot\\vec{b} = \\vec{b}\\cdot\\vec{b} = |\\vec{b}|^2 = 27$!\n4. Required value $= 27 - 0 - 3 = \\mathbf{24}$.",
      "trap": "Look at Step 3: using cyclic scalar triple product $\\vec{a}\\cdot(\\vec{c}\\times\\vec{b}) = (\\vec{a}\\times\\vec{c})\\cdot\\vec{b} = |\\vec{b}|^2 = 27$ skips finding $\\vec{c}$ altogether!"
    },
    {
      "id": "math-25-037",
      "type": "problem",
      "subtopic": "Vector Equations (Type 2)",
      "q": "**[JEE Main 21 Jan 2026, Shift 1]** Let $\\vec{a} = (-1,2,2)$ and $\\vec{b} = (8,7,-3)$. If $\\vec{a}\\times\\vec{c} = \\vec{b}$ and $\\vec{c}\\cdot(1,1,1) = 4$, find $|\\vec{a}+\\vec{c}|^2$.",
      "a": "**$27$.**\n1. Let $\\vec{a}\\cdot\\vec{c} = k$. From Type 2 formula: $\\vec{c} = \\frac{k\\vec{a} - \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$.\n2. $|\\vec{a}|^2 = 9$ and $\\vec{a}\\times\\vec{b} = (-20, 13, -23)$, so $\\vec{c} = \\frac{1}{9}(-k+20,\\; 2k-13,\\; 2k+23)$.\n3. $\\vec{c}\\cdot(1,1,1) = \\frac{3k + 30}{9} = 4 \\implies k = 2$.\n4. Thus $\\vec{c} = (2, -1, 3) \\implies \\vec{a}+\\vec{c} = (1, 1, 5) \\implies |\\vec{a}+\\vec{c}|^2 = \\mathbf{27}$.",
      "trap": "Or even faster: once you find $k = \\vec{a}\\cdot\\vec{c} = 2$, $|\\vec{c}|^2 = (|\\vec{b}|^2+k^2)/|\\vec{a}|^2 = (122+4)/9 = 14$, so $|\\vec{a}+\\vec{c}|^2 = 9 + 14 + 2(2) = 27$!"
    },
    {
      "id": "math-25-038",
      "type": "problem",
      "subtopic": "Vector Equations (Cross Product)",
      "q": "**[JEE Main 2 Apr 2025, Shift 2]** Let $\\vec{a} = (2,-3,1)$, $\\vec{b} = (3,2,5)$, $(\\vec{a}-\\vec{c})\\times\\vec{b} = (-18,-3,12)$, and $\\vec{a}\\cdot\\vec{c} = 3$. If $\\vec{d} = \\vec{b}\\times\\vec{c}$, find $|\\vec{a}\\cdot\\vec{d}|$.",
      "a": "**$15$.**\n1. $\\vec{a}\\times\\vec{b} = (-17, -7, 13)$.\n2. $\\vec{c}\\times\\vec{b} = \\vec{a}\\times\\vec{b} - (-18,-3,12) = (1, -4, 1) \\implies \\vec{d} = \\vec{b}\\times\\vec{c} = (-1, 4, -1)$.\n3. $|\\vec{a}\\cdot\\vec{d}| = |-2 - 12 - 1| = \\mathbf{15}$.",
      "trap": "Notice that $\\vec{a}\\cdot\\vec{c} = 3$ is completely redundant — you get $\\vec{d} = \\vec{b}\\times\\vec{c}$ directly in 2 lines!"
    },
    {
      "id": "math-25-039",
      "type": "problem",
      "subtopic": "Areas of Triangles & Quadrilaterals",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** Let $\\vec{OA} = 2\\vec{a}$, $\\vec{OB} = 6\\vec{a} + 5\\vec{b}$, $\\vec{OC} = 3\\vec{b}$. If the parallelogram with adjacent sides $OA$ and $OC$ has area $15$, find the area of quadrilateral $OABC$.",
      "a": "**$35\\text{ sq. units}$.**\n1. Parallelogram area $= |\\vec{OA}\\times\\vec{OC}| = 6|\\vec{a}\\times\\vec{b}| = 15 \\implies |\\vec{a}\\times\\vec{b}| = \\frac{5}{2}$.\n2. Split $OABC$ along diagonal $OB$: $\\text{Area}(OABC) = \\frac{1}{2}|\\vec{OA}\\times\\vec{OB}| + \\frac{1}{2}|\\vec{OB}\\times\\vec{OC}|$.\n3. $\\frac{1}{2}|2\\vec{a}\\times(6\\vec{a}+5\\vec{b})| + \\frac{1}{2}|(6\\vec{a}+5\\vec{b})\\times 3\\vec{b}| = 5|\\vec{a}\\times\\vec{b}| + 9|\\vec{a}\\times\\vec{b}| = 14\\left(\\frac{5}{2}\\right) = \\mathbf{35}$.",
      "trap": "Same trick as 29 Jan 2024 S2 Q15: $\\text{Area}(OABC) = \\frac{1}{2}|\\vec{OB}\\times(\\vec{OC}-\\vec{OA})| = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$!"
    },
    {
      "id": "math-25-040",
      "type": "problem",
      "subtopic": "Areas of Triangles & Quadrilaterals",
      "q": "**[JEE Main 9 Apr 2024, Shift 2]** Let $\\vec{a} = (2,\\alpha,1)$, $\\vec{b} = (-1,0,1)$, $\\vec{c} = (0,\\beta,-1)$ with $\\alpha, \\beta \\in \\mathbb{Z}$ and $\\alpha\\beta = -6$. If the parallelogram with **diagonals** $\\vec{a}+\\vec{b}$ and $\\vec{b}+\\vec{c}$ has area $\\frac{\\sqrt{21}}{2}$, find $\\alpha_1^2 + \\beta_1^2 - \\alpha_2\\beta_2$ for the two integer pairs $(\\alpha_i, \\beta_i)$.",
      "a": "**$19$.**\n1. Area $= \\frac{1}{2}|(\\vec{a}+\\vec{b})\\times(\\vec{b}+\\vec{c})| = \\frac{\\sqrt{21}}{2} \\implies |(1,\\alpha,2)\\times(-1,\\beta,0)|^2 = 21$.\n2. Cross product $= (-2\\beta,\\; -2,\\; \\alpha+\\beta) \\implies 4\\beta^2 + 4 + (\\alpha+\\beta)^2 = 21$.\n3. With $\\alpha\\beta = -6$, integer solutions are $(3,-2)$ and $(-3,2)$.\n4. $\\alpha_1^2 + \\beta_1^2 - \\alpha_2\\beta_2 = 9 + 4 - (-6) = \\mathbf{19}$.",
      "trap": "Check BOTH sign pairs: $(3,-2)$ and $(-3,2)$ both satisfy $4(4) + 4 + 1 = 21$!"
    },
    {
      "id": "math-25-041",
      "type": "problem",
      "subtopic": "Areas & Cross Product",
      "q": "**[JEE Main 4 Apr 2024, Shift 1]** $\\triangle ABC$ has area $15\\sqrt{2}$, $\\vec{AB} = (1,2,-7)$, and $\\vec{AC} = (6,d,-2)$ with $d > 0$. Find the **square of the length of the largest side**.",
      "a": "**$54$.**\n1. $\\vec{AB}\\times\\vec{AC} = (-4+7d,\\; -40,\\; d-12)$.\n2. $|\\vec{AB}\\times\\vec{AC}|^2 = (30\\sqrt{2})^2 = 1800 \\implies (7d-4)^2 + 1600 + (d-12)^2 = 1800 \\implies 50d^2 - 80d - 40 = 0 \\implies 5d^2 - 8d - 4 = 0 \\implies d = 2$ ($d>0$).\n3. $|AB|^2 = 54$, $|AC|^2 = 44$, $|BC|^2 = |(5,0,5)|^2 = 50 \\implies$ largest side squared $= \\mathbf{54}$.",
      "trap": "Always compute ALL three sides ($AB, AC, BC = AC - AB$) before picking the largest!"
    },
    {
      "id": "math-25-042",
      "type": "problem",
      "subtopic": "Areas & Cross Product",
      "q": "**[JEE Main 5 Apr 2024, Shift 1]** Find the area of quadrilateral $ABCD$ with vertices $A(1,-1,2)$, $B(5,7,-6)$, $C(3,4,-10)$, $D(-1,-4,-2)$.",
      "a": "**$12\\sqrt{29}$.**\n1. Check opposite sides: $\\vec{AB} = (4, 8, -8)$ and $\\vec{DC} = (4, 8, -8) \\implies ABCD$ is a **parallelogram**!\n2. $\\vec{AD} = (-2, -3, -4) \\implies \\vec{AB}\\times\\vec{AD} = (-56, 32, 4) = 4(-14, 8, 1)$.\n3. Area $= 4\\sqrt{196 + 64 + 1} = 4\\sqrt{261} = \\mathbf{12\\sqrt{29}}$.",
      "trap": "Factoring out $4$ from $(-56, 32, 4)$ before squaring prevents arithmetic errors!"
    },
    {
      "id": "math-25-043",
      "type": "problem",
      "subtopic": "Trirectangular Tetrahedron (De Gua's Theorem)",
      "q": "**[JEE Main 2 Apr 2025, Shift 1]** In tetrahedron $ABCD$, edges $AB, AC, AD$ are **mutually perpendicular**. If the areas of $\\triangle ABC, \\triangle ACD, \\triangle ADB$ are $5, 6, 7$, find the area of $\\triangle BCD$.",
      "a": "**$\\sqrt{110}$.**\n- **De Gua's Theorem (3D Pythagoras for Areas):**\n  $$\\Delta_{BCD}^2 = \\Delta_{ABC}^2 + \\Delta_{ACD}^2 + \\Delta_{ADB}^2 = 5^2 + 6^2 + 7^2 = 25 + 36 + 49 = 110$$\n- Hence $\\Delta_{BCD} = \\mathbf{\\sqrt{110}}$.",
      "trap": "Proof in 1 line: $\\vec{BC}\\times\\vec{BD} = (\\vec{c}-\\vec{b})\\times(\\vec{d}-\\vec{b}) = (\\vec{b}\\times\\vec{c}) + (\\vec{c}\\times\\vec{d}) + (\\vec{d}\\times\\vec{b})$, which are mutually orthogonal vectors!"
    },
    {
      "id": "math-25-044",
      "type": "problem",
      "subtopic": "Cross Product & Triangle Sides",
      "q": "**[JEE Main 21 Jan 2026, Shift 2]** In $\\triangle ABC$, let $\\vec{p} = \\vec{BC}$, $\\vec{q} = \\vec{CA}$, $\\vec{r} = \\vec{BA}$. If $|\\vec{p}| = 2\\sqrt{3}$, $|\\vec{q}| = 2$, and $\\cos\\theta = \\frac{1}{\\sqrt{3}}$ ($\\theta$ between $\\vec{p}, \\vec{q}$), find $|\\vec{p}\\times(\\vec{q}-3\\vec{r})|^2 + 3|\\vec{r}|^2$.",
      "a": "**$200$.**\n1. $\\vec{BA} = \\vec{BC} + \\vec{CA} \\implies \\vec{r} = \\vec{p} + \\vec{q}$ (careful with direction!).\n2. $\\vec{p}\\cdot\\vec{q} = (2\\sqrt{3})(2)\\frac{1}{\\sqrt{3}} = 4 \\implies |\\vec{r}|^2 = 12 + 4 + 8 = 24$.\n3. $\\vec{p}\\times(\\vec{q} - 3(\\vec{p}+\\vec{q})) = -2(\\vec{p}\\times\\vec{q}) \\implies |\\vec{p}\\times(\\vec{q}-3\\vec{r})|^2 = 4(12\\times 4 - 16) = 128$.\n4. Total $= 128 + 3(24) = \\mathbf{200}$.",
      "trap": "Trap check: $\\vec{BC} + \\vec{CA} = \\vec{BA}$ (NOT $-\\vec{BA}$)! Always draw the arrows head-to-tail."
    },
    {
      "id": "math-25-045",
      "type": "problem",
      "subtopic": "Cross Product Optimization",
      "q": "**[JEE Main 5 Apr 2024, Shift 2]** Let $|\\vec{a}| = 2$, $|\\vec{b}| = 3$, $\\vec{a} = \\vec{b}\\times\\vec{c}$, and let $\\alpha \\in [0, \\pi/3]$ be the angle between $\\vec{b}$ and $\\vec{c}$. Find the **minimum value** of $27|\\vec{c} - \\vec{a}|^2$.",
      "a": "**$124$.**\n1. $|\\vec{a}| = |\\vec{b}||\\vec{c}|\\sin\\alpha \\implies 2 = 3|\\vec{c}|\\sin\\alpha \\implies |\\vec{c}| = \\frac{2}{3\\sin\\alpha}$.\n2. Since $\\vec{a} = \\vec{b}\\times\\vec{c} \\implies \\vec{a}\\perp\\vec{c}$: $|\\vec{c}-\\vec{a}|^2 = |\\vec{c}|^2 + |\\vec{a}|^2 = \\frac{4}{9\\sin^2\\alpha} + 4$.\n3. Minimized when $\\sin\\alpha$ is **maximum** on $[0, \\pi/3]$, i.e., $\\alpha = \\frac{\\pi}{3}$ ($\\sin^2\\alpha = \\frac{3}{4}$):\n   $$27|\\vec{c}-\\vec{a}|^2 = 27\\left(\\frac{16}{27} + 4\\right) = 16 + 108 = \\mathbf{124}$$",
      "trap": "Don't forget $\\vec{a}\\cdot\\vec{c} = 0$ because $\\vec{a} = \\vec{b}\\times\\vec{c}$!"
    },
    {
      "id": "math-25-046",
      "type": "formula",
      "subtopic": "Scalar Triple Product (STP)",
      "q": "State all key properties of the **Scalar Triple Product** $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$.",
      "a": "- **Determinant form:** $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\det\\begin{pmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{pmatrix}$.\n- **Volume of parallelepiped:** $|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$; **Volume of tetrahedron:** $\\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.\n- **Coplanarity:** $\\vec{a}, \\vec{b}, \\vec{c}$ are coplanar $\\iff [\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$.\n- **Key identities:**\n  - $[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = \\mathbf{2}[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$\n  - $[\\vec{a}-\\vec{b}\\;\\;\\vec{b}-\\vec{c}\\;\\;\\vec{c}-\\vec{a}] = \\mathbf{0}$\n  - $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$.",
      "trap": "Even though STP is officially lightened in NCERT, **coplanarity**, **tetrahedron volume**, and **cyclic dot-cross swapping** appear repeatedly in 2024–2026 JEE Main!"
    },
    {
      "id": "math-25-047",
      "type": "formula",
      "subtopic": "Vector Triple Product (VTP)",
      "q": "State the **BAC–CAB rule** for Vector Triple Product and the formula for a vector **in the plane of $\\vec{a}, \\vec{b}$ and perpendicular to $\\vec{a}$**.",
      "a": "- **BAC–CAB rule:**\n  $$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$$\n  $$(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$$\n- **Vector in plane of $\\vec{a}, \\vec{b}$ and $\\perp \\vec{a}$:**\n  $$\\vec{a}\\times(\\vec{b}\\times\\vec{a}) = |\\vec{a}|^2\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{a} \\quad \\text{(or simply } \\vec{b} - \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|^2}\\vec{a}\\text{)}$$",
      "trap": "VTP is **NOT associative**: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) \\neq (\\vec{a}\\times\\vec{b})\\times\\vec{c}$ in general! Always expand as `(outer·far)middle − (outer·near)far`."
    },
    {
      "id": "math-25-048",
      "type": "problem",
      "subtopic": "Vector Triple Product (VTP)",
      "q": "**[JEE Main 8 Apr 2025, Shift 2]** Let $\\vec{a} = \\hat{i}+2\\hat{j}+\\hat{k}$ and $\\vec{b} = 2\\hat{i}+\\hat{j}-\\hat{k}$. Find a **unit vector $\\hat{c}$** in the plane of $\\vec{a}$ and $\\vec{b}$ that is **perpendicular to $\\vec{a}$**.",
      "a": "**$\\pm\\frac{1}{\\sqrt{2}}(-\\hat{i} + \\hat{k})$.**\n- Use $\\vec{v} = \\vec{b} - \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|^2}\\vec{a}$:\n  - $\\vec{a}\\cdot\\vec{b} = 2 + 2 - 1 = 3$, $|\\vec{a}|^2 = 6 \\implies \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|^2} = \\frac{1}{2}$.\n  - $\\vec{v} = (2,1,-1) - \\frac{1}{2}(1,2,1) = \\left(\\frac{3}{2}, 0, -\\frac{3}{2}\\right) \\parallel (1, 0, -1)$.\n- Unit vector: $\\hat{c} = \\mathbf{\\frac{1}{\\sqrt{2}}(-\\hat{i} + \\hat{k})}$ (or $\\frac{1}{\\sqrt{2}}(\\hat{i}-\\hat{k})$).",
      "trap": "Fastest verification: check $\\hat{c}\\cdot\\vec{a} = -1 + 0 + 1 = 0$ and $|\\hat{c}| = 1$!"
    },
    {
      "id": "math-25-049",
      "type": "problem",
      "subtopic": "Vector Triple Product (Repeated Cross)",
      "q": "**[JEE Main 1 Feb 2024, Shift 1]** Let $\\vec{a} = (-5,1,-3)$, $\\vec{b} = (1,2,-4)$, and $\\vec{c} = (((\\vec{a}\\times\\vec{b})\\times\\hat{i})\\times\\hat{i})\\times\\hat{i}$. Find $\\vec{c}\\cdot(-\\hat{i}+\\hat{j}+\\hat{k})$.",
      "a": "**$-12$.**\n1. $\\vec{v} = \\vec{a}\\times\\vec{b} = (2, -23, -11)$.\n2. Crossing any vector $\\vec{v} = (v_x, v_y, v_z)$ with $\\hat{i}$ rotates its $yz$-part by $90^\\circ$ and kills $v_x$:\n   - $\\vec{v}\\times\\hat{i} = (0, -11, 23)$\n   - $(\\vec{v}\\times\\hat{i})\\times\\hat{i} = (0, 23, 11) = -(0, v_y, v_z)$\n   - $(((\\vec{v}\\times\\hat{i})\\times\\hat{i})\\times\\hat{i}) = (0, 11, -23) = -(\\vec{v}\\times\\hat{i})$!\n3. $\\vec{c}\\cdot(-1,1,1) = 0 + 11 - 23 = \\mathbf{-12}$.",
      "trap": "Pattern to memorize: $(\\vec{v}\\times\\hat{i})\\times\\hat{i} = -(v_y\\hat{j}+v_z\\hat{k})$, so **3 crosses with $\\hat{i}$** simply equals **$-(\\vec{v}\\times\\hat{i})$**!"
    },
    {
      "id": "math-25-050",
      "type": "problem",
      "subtopic": "Vector Triple Product",
      "q": "**[JEE Main 23 Jan 2026, Shift 1]** Let $\\vec{a} = (-1,1,2)$, $\\vec{b} = (1,-1,-3)$, $\\vec{c} = \\vec{a}\\times\\vec{b}$, and $\\vec{d} = \\vec{c}\\times\\vec{a}$. Find $(\\vec{a}-\\vec{b})\\cdot\\vec{d}$.",
      "a": "**$-2$.**\n1. $\\vec{c} = \\vec{a}\\times\\vec{b} = (-1, -1, 0)$.\n2. $\\vec{d} = \\vec{c}\\times\\vec{a} = (-2, 2, -2)$.\n3. $\\vec{a}-\\vec{b} = (-2, 2, 5) \\implies (\\vec{a}-\\vec{b})\\cdot\\vec{d} = 4 + 4 - 10 = \\mathbf{-2}$.",
      "trap": "Shortcut via VTP: $\\vec{d} = (\\vec{a}\\times\\vec{b})\\times\\vec{a} = |\\vec{a}|^2\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{a} = 6\\vec{b} + 8\\vec{a}$; also $\\vec{a}\\cdot\\vec{d} = 0$, so $(\\vec{a}-\\vec{b})\\cdot\\vec{d} = -\\vec{b}\\cdot\\vec{d} = -|\\vec{a}\\times\\vec{b}|^2 = -2$!"
    },
    {
      "id": "math-25-051",
      "type": "problem",
      "subtopic": "Vector Triple Product",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** Let $\\vec{a} = (3,-1,2)$, $\\vec{b} = \\vec{a}\\times(\\hat{i}-2\\hat{k})$, and $\\vec{c} = \\vec{b}\\times\\hat{k}$. Find the **projection of $\\vec{c} - 2\\hat{j}$ on $\\vec{a}$**.",
      "a": "**$2\\sqrt{14}$.**\n1. $\\vec{b} = (3,-1,2)\\times(1,0,-2) = (2, 8, 1)$.\n2. $\\vec{c} = (2,8,1)\\times(0,0,1) = (8, -2, 0)$.\n3. $\\vec{c} - 2\\hat{j} = (8, -4, 0)$.\n4. Projection on $\\vec{a}$ $= \\frac{(8,-4,0)\\cdot(3,-1,2)}{\\sqrt{9+1+4}} = \\frac{24+4}{\\sqrt{14}} = \\frac{28}{\\sqrt{14}} = \\mathbf{2\\sqrt{14}}$.",
      "trap": "Quick cross with $\\hat{k}$: $(x, y, z)\\times\\hat{k} = (y, -x, 0)$!"
    },
    {
      "id": "math-25-052",
      "type": "problem",
      "subtopic": "Tetrahedron Volume & Altitude",
      "q": "**[JEE Main 23 Jan 2025, Shift 1]** Tetrahedron $ABCD$ has $A(1,2,1)$, $B(1,3,-2)$, $C(2,1,-1)$, $|AD| = \\frac{\\sqrt{110}}{3}$, and volume $\\frac{\\sqrt{805}}{6\\sqrt{2}}$. The altitude from $D$ meets median $AM$ of $\\triangle ABC$ at $E$. Find position vector of $E$.",
      "a": "**$\\frac{1}{6}(7\\hat{i} + 12\\hat{j} + \\hat{k})$.**\n1. $\\vec{AB} = (0,1,-3)$, $\\vec{AC} = (1,-1,-2) \\implies |\\vec{AB}\\times\\vec{AC}| = |(-5,-3,-1)| = \\sqrt{35} \\implies \\text{Area}(\\triangle ABC) = \\frac{\\sqrt{35}}{2}$.\n2. $V = \\frac{1}{3}(\\text{Area})h \\implies h = \\frac{3V}{\\text{Area}} = \\frac{\\sqrt{805}}{\\sqrt{70}} = \\frac{\\sqrt{23}}{\\sqrt{2}} = \\frac{\\sqrt{46}}{2}$.\n3. In right $\\triangle AED$: $AE^2 = AD^2 - h^2 = \\frac{110}{9} - \\frac{46}{4} = \\frac{13}{18}$.\n4. Midpoint $M$ of $BC$ is $(\\frac{3}{2}, 2, -\\frac{3}{2})$, so $AM^2 = \\frac{1}{4} + 0 + \\frac{25}{4} = \\frac{13}{2} \\implies \\frac{AE}{AM} = \\frac{1}{3}$.\n5. $E = A + \\frac{1}{3}\\vec{AM} = (1,2,1) + \\frac{1}{3}(\\frac{1}{2}, 0, -\\frac{5}{2}) = \\mathbf{\\frac{1}{6}(7, 12, 1)}$.",
      "trap": "Remember: Volume of tetrahedron $= \\frac{1}{3} \\times (\\text{Base Area}) \\times h = \\frac{1}{6}|[\\vec{AB}\\;\\vec{AC}\\;\\vec{AD}]|$!"
    },
    {
      "id": "math-25-053",
      "type": "problem",
      "subtopic": "Scalar Triple Product",
      "q": "**[JEE Main 23 Jan 2026, Shift 2]** Let $\\vec{a} = (1,-2,3)$, $\\vec{b} = (2,1,-1)$, $\\vec{c} = (\\lambda, 1, 1)$, and $\\vec{v} = \\vec{a}\\times\\vec{b}$. If $\\vec{v}\\cdot\\vec{c} = 11$ and the projection of $\\vec{b}$ on $\\vec{c}$ is $p$, find $9p^2$.",
      "a": "**$12$.**\n1. $\\vec{v} = \\vec{a}\\times\\vec{b} = (-1, 7, 5)$.\n2. $\\vec{v}\\cdot\\vec{c} = -\\lambda + 7 + 5 = 11 \\implies \\lambda = 1 \\implies \\vec{c} = (1, 1, 1)$.\n3. $p = \\frac{\\vec{b}\\cdot\\vec{c}}{|\\vec{c}|} = \\frac{2+1-1}{\\sqrt{3}} = \\frac{2}{\\sqrt{3}} \\implies 9p^2 = 9\\left(\\frac{4}{3}\\right) = \\mathbf{12}$.",
      "trap": "Check every determinant sign in $\\vec{a}\\times\\vec{b}$ — verify $\\vec{v}\\cdot\\vec{a} = -1 - 14 + 15 = 0$ in 2 seconds!"
    },
    {
      "id": "math-25-054",
      "type": "problem",
      "subtopic": "Unit Vector Perpendicular to Two Vectors",
      "q": "**[JEE Main 29 Jan 2025, Shift 2]** Let $\\hat{a}$ be a unit vector perpendicular to $\\vec{b} = (1,-2,3)$ and $\\vec{c} = (2,3,-1)$, making angle $\\cos^{-1}(-1/3)$ with $(1,1,1)$. If $\\hat{a}$ makes angle $\\frac{\\pi}{3}$ with $\\hat{i}+\\alpha\\hat{j}+\\hat{k}$, find $\\alpha$.",
      "a": "**$\\alpha = -\\sqrt{6}$.**\n1. $\\vec{b}\\times\\vec{c} = (-7, 7, 7) \\parallel (-1, 1, 1) \\implies \\hat{a} = \\pm\\frac{1}{\\sqrt{3}}(-1, 1, 1)$.\n2. Angle with $(1,1,1)$ has $\\cos = -\\frac{1}{3} \\implies \\hat{a}\\cdot(1,1,1) = -\\frac{\\sqrt{3}}{3} < 0 \\implies \\hat{a} = \\frac{1}{\\sqrt{3}}(1, -1, -1)$.\n3. $\\cos(\\pi/3) = \\frac{1}{2} = \\frac{1 - \\alpha - 1}{\\sqrt{3}\\sqrt{2+\\alpha^2}} = \\frac{-\\alpha}{\\sqrt{3(2+\\alpha^2)}} \\implies \\alpha < 0$ and $4\\alpha^2 = 6 + 3\\alpha^2 \\implies \\alpha = \\mathbf{-\\sqrt{6}}$.",
      "trap": "Never ignore the sign of the numerator when squaring: $\\frac{-\\alpha}{\\dots} = +\\frac{1}{2}$ forces $\\alpha < 0$!"
    },
    {
      "id": "math-25-055",
      "type": "problem",
      "subtopic": "Unit Vector with Given Angles",
      "q": "**[JEE Main 29 Jan 2024, Shift 2]** Unit vector $\\hat{u} = (x,y,z)$ makes angles $\\frac{\\pi}{2}, \\frac{\\pi}{3}, \\frac{2\\pi}{3}$ with $\\frac{\\hat{i}+\\hat{k}}{\\sqrt{2}}$, $\\frac{\\hat{j}+\\hat{k}}{\\sqrt{2}}$, and $\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$. If $\\vec{v} = \\frac{\\hat{i}+\\hat{j}+\\hat{k}}{\\sqrt{2}}$, find $|\\hat{u} - \\vec{v}|^2$.",
      "a": "**$\\frac{5}{2}$.**\n1. Dot products give: $x + z = 0$, $y + z = \\frac{1}{\\sqrt{2}}$, $x + y = -\\frac{1}{\\sqrt{2}}$.\n2. Adding all three: $2(x+y+z) = 0 \\implies x + y + z = 0$, hence $\\hat{u}\\cdot\\vec{v} = 0$!\n3. Therefore $|\\hat{u} - \\vec{v}|^2 = |\\hat{u}|^2 + |\\vec{v}|^2 - 0 = 1 + \\frac{3}{2} = \\mathbf{\\frac{5}{2}}$.",
      "trap": "Look how adding the 3 equations gave $\\hat{u}\\cdot\\vec{v} = 0$ instantly without solving for $x, y, z$!"
    },
    {
      "id": "math-25-056",
      "type": "problem",
      "subtopic": "Vector Equations & Parallelism",
      "q": "**[JEE Main 5 Apr 2024, Shift 1]** Let $\\vec{a} = (1,-3,7)$, $\\vec{b} = (2,-1,1)$, $(\\vec{a}+2\\vec{b})\\times\\vec{c} = 3(\\vec{c}\\times\\vec{a})$, and $\\vec{a}\\cdot\\vec{c} = 130$. Find $\\vec{b}\\cdot\\vec{c}$.",
      "a": "**$30$.**\n1. Move RHS left: $(\\vec{a} + 2\\vec{b} + 3\\vec{a})\\times\\vec{c} = \\vec{0} \\implies (4\\vec{a}+2\\vec{b})\\times\\vec{c} = \\vec{0} \\implies \\vec{c} = t(2\\vec{a}+\\vec{b}) = t(4, -7, 15)$.\n2. $\\vec{a}\\cdot\\vec{c} = t(4 + 21 + 105) = 130t = 130 \\implies t = 1 \\implies \\vec{c} = (4, -7, 15)$.\n3. $\\vec{b}\\cdot\\vec{c} = 8 + 7 + 15 = \\mathbf{30}$.",
      "trap": "Remember: $-3(\\vec{c}\\times\\vec{a}) = +3(\\vec{a}\\times\\vec{c})$, so moving it left adds $+3\\vec{a}$!"
    },
    {
      "id": "math-25-057",
      "type": "problem",
      "subtopic": "Vector Equations & Cross Product",
      "q": "**[JEE Main 6 Apr 2024, Shift 1]** Let $\\vec{a} = (2,-3,4)$, $\\vec{b} = (3,4,-5)$, $\\vec{a}\\times(\\vec{b}+\\vec{c}) + \\vec{b}\\times\\vec{c} = (1,8,13)$, and $\\vec{a}\\cdot\\vec{c} = 13$. Find $24 - \\vec{b}\\cdot\\vec{c}$.",
      "a": "**$46$.**\n1. $\\vec{a}\\times\\vec{b} = (-1, 22, 17)$, so $(\\vec{a}+\\vec{b})\\times\\vec{c} = (1,8,13) - (-1,22,17) = (2, -14, -4)$.\n2. Here $\\vec{a}+\\vec{b} = (5, 1, -1)$. Let $\\vec{c} = (x,y,z)$: $(-z-y, -x+5z, 5y-x) = (2,-14,-4)$ and $2x-3y+4z = 13$.\n3. Solving gives $\\vec{c} = (-1, -1, 3) \\implies \\vec{b}\\cdot\\vec{c} = -3 - 4 - 15 = -22 \\implies 24 - (-22) = \\mathbf{46}$.",
      "trap": "Check $\\vec{a}\\cdot\\vec{c} = -2 + 3 + 12 = 13$ to confirm $\\vec{c} = (-1,-1,3)$ immediately!"
    },
    {
      "id": "math-25-058",
      "type": "problem",
      "subtopic": "Vector Equations & Linear Combination",
      "q": "**[JEE Main 2 Apr 2026, Shift 2]** Let $\\vec{a} = (-1,1,3)$, $\\vec{b} = (1,3,1)$, and $\\vec{c} = \\lambda\\vec{a} + \\mu\\vec{b}$. If $\\vec{c}\\cdot(3,-6,2) = 10$ and $\\vec{c}\\cdot(1,1,1) = -2$, find $|\\vec{c}|^2$.",
      "a": "**$12$.**\n1. $\\vec{a}\\cdot(3,-6,2) = -3$, $\\vec{b}\\cdot(3,-6,2) = -13 \\implies -3\\lambda - 13\\mu = 10$.\n2. $\\vec{a}\\cdot(1,1,1) = 3$, $\\vec{b}\\cdot(1,1,1) = 5 \\implies 3\\lambda + 5\\mu = -2$.\n3. Adding: $-8\\mu = 8 \\implies \\mu = -1,\\; \\lambda = 1 \\implies \\vec{c} = \\vec{a} - \\vec{b} = (-2, -2, 2) \\implies |\\vec{c}|^2 = \\mathbf{12}$.",
      "trap": "Notice how adding the two dot-product equations cancels $\\lambda$ cleanly!"
    },
    {
      "id": "math-25-059",
      "type": "problem",
      "subtopic": "Vector Equations & Cross Product",
      "q": "**[JEE Main 23 Jan 2026, Shift 2]** Three vectors satisfy $\\vec{a}\\times\\vec{b} = 2(\\vec{a}\\times\\vec{c})$, $|\\vec{a}| = 1$, $|\\vec{b}| = 4$, $|\\vec{c}| = 2$, and angle between $\\vec{b}, \\vec{c}$ is $60^\\circ$. Find $|\\vec{a}\\cdot\\vec{c}|$.",
      "a": "**$1$.**\n1. $\\vec{a}\\times(\\vec{b} - 2\\vec{c}) = \\vec{0} \\implies \\vec{b} - 2\\vec{c} = \\lambda\\vec{a}$.\n2. Compute $|\\vec{b} - 2\\vec{c}|^2 = 16 + 16 - 4(4)(2)\\cos 60^\\circ = 32 - 16 = 16 \\implies |\\lambda| = 4$ (so $\\vec{b} - 2\\vec{c} = \\pm 4\\vec{a}$).\n3. Dot with $\\vec{c}$: $\\vec{b}\\cdot\\vec{c} - 2|\\vec{c}|^2 = \\pm 4(\\vec{a}\\cdot\\vec{c}) \\implies 4 - 8 = \\pm 4(\\vec{a}\\cdot\\vec{c}) \\implies |\\vec{a}\\cdot\\vec{c}| = \\mathbf{1}$.",
      "trap": "Look how fast $\\vec{b} - 2\\vec{c} = \\pm 4\\vec{a}$ followed by dotting with $\\vec{c}$ is!"
    },
    {
      "id": "math-25-060",
      "type": "problem",
      "subtopic": "Vector Equations & Unit Vectors",
      "q": "**[JEE Main 3 Apr 2025, Shift 1]** Let $\\vec{a} = (1,1,1)$, $\\vec{b} = (3,2,-1)$, $\\vec{c} = (0,\\lambda,\\mu)$, and unit vector $\\hat{d}$ satisfy $\\vec{a}\\times\\hat{d} = \\vec{b}\\times\\hat{d}$, $\\vec{c}\\cdot\\hat{d} = 1$, and $\\vec{c}\\perp\\vec{a}$. Find $|3\\lambda\\hat{d} + \\mu\\vec{c}|^2$.",
      "a": "**$5$.**\n1. $\\hat{d} \\parallel (\\vec{a}-\\vec{b}) = (-2,-1,2) \\implies \\hat{d} = \\pm\\frac{1}{3}(-2,-1,2)$.\n2. $\\vec{c}\\perp\\vec{a} \\implies \\lambda + \\mu = 0 \\implies \\mu = -\\lambda$, so $\\vec{c} = (0, \\lambda, -\\lambda)$.\n3. $\\vec{c}\\cdot\\hat{d} = 1 \\implies \\mp\\lambda = 1$: choosing $\\hat{d} = \\frac{1}{3}(-2,-1,2)$ gives $\\lambda = -1, \\mu = 1$ (opposite sign gives the exact same value of $|3\\lambda\\hat{d} + \\mu\\vec{c}|^2$!).\n4. $3\\lambda\\hat{d} + \\mu\\vec{c} = (2, 1, -2) + (0, -1, 1) = (2, 0, -1) \\implies$ norm squared $= \\mathbf{5}$.",
      "trap": "Always verify sign invariance: flipping $\\hat{d} \\to -\\hat{d}$ flips $(\\lambda, \\mu) \\to (-\\lambda, -\\mu)$, leaving $|3\\lambda\\hat{d}+\\mu\\vec{c}|^2$ unchanged!"
    },
    {
      "id": "math-25-061",
      "type": "problem",
      "subtopic": "Cross Product & Dot Product Mix",
      "q": "**[JEE Main 24 Jan 2026, Shift 1]** Let $\\vec{a} = (2,1,-2)$, $\\vec{b} = (1,1,0)$, $\\vec{c} = \\vec{a}\\times\\vec{b}$. Vector $\\vec{d}$ satisfies $|\\vec{d}-\\vec{a}| = \\sqrt{11}$, $|\\vec{c}\\times\\vec{d}| = 3$, and angle between $\\vec{c}, \\vec{d}$ is $\\frac{\\pi}{4}$. Find $\\vec{a}\\cdot\\vec{d}$.",
      "a": "**$0$.**\n1. $\\vec{c} = (2,-2,1) \\implies |\\vec{c}| = 3$.\n2. $|\\vec{c}\\times\\vec{d}| = 3|\\vec{d}|\\sin(\\pi/4) = 3 \\implies |\\vec{d}| = \\sqrt{2}$.\n3. $|\\vec{d}-\\vec{a}|^2 = |\\vec{d}|^2 + |\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{d} \\implies 11 = 2 + 9 - 2\\vec{a}\\cdot\\vec{d} \\implies \\vec{a}\\cdot\\vec{d} = \\mathbf{0}$.",
      "trap": "Purely scalar! No components of $\\vec{d}$ ever needed."
    },
    {
      "id": "math-25-062",
      "type": "problem",
      "subtopic": "Vector Rotation in a Plane",
      "q": "**[JEE Main 2 Apr 2026, Shift 2]** Adjacent sides of parallelogram $PQRS$ are $\\vec{PQ} = (0,1,1)$ and $\\vec{PS} = (1,-1,0)$. Side $PS$ is rotated about $P$ by acute angle $\\alpha$ in the plane to become perpendicular to $PQ$. Find $\\sin^2(5\\alpha/2) - \\sin^2(\\alpha/2)$.",
      "a": "**$\\frac{\\sqrt{3}}{2}$.**\n1. $\\cos\\theta = \\frac{\\vec{PQ}\\cdot\\vec{PS}}{|\\vec{PQ}||\\vec{PS}|} = \\frac{-1}{\\sqrt{2}\\sqrt{2}} = -\\frac{1}{2} \\implies \\theta = 120^\\circ$.\n2. To become $90^\\circ$, rotate by acute angle $\\alpha = 120^\\circ - 90^\\circ = 30^\\circ$.\n3. $\\sin^2(5\\alpha/2) - \\sin^2(\\alpha/2) = \\sin(3\\alpha)\\sin(2\\alpha) = \\sin 90^\\circ \\sin 60^\\circ = \\mathbf{\\frac{\\sqrt{3}}{2}}$.",
      "trap": "Trig shortcut: $\\sin^2 A - \\sin^2 B = \\sin(A+B)\\sin(A-B)$!"
    },
    {
      "id": "math-25-063",
      "type": "problem",
      "subtopic": "Angle Bisector Area",
      "q": "**[JEE Main 28 Jan 2026, Shift 2]** Point $P$ lies in the plane of $\\vec{AB} = (3,1,-1)$ and $\\vec{AC} = (1,-1,3)$, equidistant from lines $AB$ and $AC$ (on the internal bisector). If $|\\vec{AP}| = \\frac{\\sqrt{5}}{2}$, find the area of $\\triangle ABP$.",
      "a": "**$\\frac{\\sqrt{30}}{4}$.**\n1. $|\\vec{AB}| = |\\vec{AC}| = \\sqrt{11}$, and $\\cos\\theta = \\frac{3-1-3}{11} = -\\frac{1}{11}$.\n2. Angle between $AB$ and bisector $AP$ is $\\frac{\\theta}{2}$, so $\\sin(\\theta/2) = \\sqrt{\\frac{1 - \\cos\\theta}{2}} = \\sqrt{\\frac{6}{11}}$.\n3. $\\text{Area}(\\triangle ABP) = \\frac{1}{2}|AB||AP|\\sin(\\theta/2) = \\frac{1}{2}\\sqrt{11}\\cdot\\frac{\\sqrt{5}}{2}\\cdot\\sqrt{\\frac{6}{11}} = \\mathbf{\\frac{\\sqrt{30}}{4}}$.",
      "trap": "Half-angle formula $\\sin(\\theta/2) = \\sqrt{\\frac{1-\\cos\\theta}{2}}$ cancels $\\sqrt{11}$ cleanly!"
    },
    {
      "id": "math-25-064",
      "type": "problem",
      "subtopic": "Vector Sum & Circle Cross-Topic",
      "q": "**[JEE Main 21 Jan 2026, Shift 1]** Let $|\\vec{c}+\\vec{d}| = \\sqrt{29}$ and $\\vec{c}\\times(2,3,4) = (2,3,4)\\times\\vec{d}$. If $\\lambda_1 > \\lambda_2$ are the possible values of $(\\vec{c}+\\vec{d})\\cdot(-7,2,3)$, find $K$ such that $K^2 x^2 + (K^2-5K+\\lambda_1)xy + (3K+\\lambda_2/2)y^2 - 8x + 12y + \\lambda_2 = 0$ is a circle.",
      "a": "**$K = 1$.**\n1. $(\\vec{c}+\\vec{d})\\times(2,3,4) = \\vec{0}$ and $|(2,3,4)| = \\sqrt{29} \\implies \\vec{c}+\\vec{d} = \\pm(2,3,4)$.\n2. $(\\vec{c}+\\vec{d})\\cdot(-7,2,3) = \\pm(-14 + 6 + 12) = \\pm 4 \\implies \\lambda_1 = 4,\\; \\lambda_2 = -4$.\n3. Circle conditions: coeff of $xy = 0 \\implies K^2 - 5K + 4 = 0 \\implies K \\in \\{1, 4\\}$; and coeff of $x^2 =$ coeff of $y^2 \\implies K^2 = 3K - 2 \\implies K \\in \\{1, 2\\}$.\n4. Common root: **$K = 1$**.",
      "trap": "Always check BOTH circle conditions: $h = 0$ (no $xy$ term) AND $a = b$ (equal $x^2, y^2$ coefficients)!"
    },
    {
      "id": "math-25-065",
      "type": "problem",
      "subtopic": "Vector Equations with Tangent",
      "q": "**[JEE Main 1 Feb 2024, Shift 2]** Let $\\vec{a} = (1,1,1)$, $\\vec{b} = (-1,-8,2)$, $\\vec{c} = (4,c_2,c_3)$ with $\\vec{b}\\times\\vec{a} = \\vec{c}\\times\\vec{a}$. If $\\theta$ is the angle between $\\vec{c}$ and $(3,4,1)$, find $\\lfloor \\tan^2\\theta \\rfloor$.",
      "a": "**$38$.**\n1. $\\vec{c} = \\vec{b} + t\\vec{a} = (-1+t, -8+t, 2+t)$. Matching $x$-coord: $-1+t = 4 \\implies t = 5 \\implies \\vec{c} = (4, -3, 7)$.\n2. $\\cos\\theta = \\frac{12-12+7}{\\sqrt{74}\\sqrt{26}} = \\frac{7}{\\sqrt{1924}}$.\n3. $\\tan^2\\theta = \\sec^2\\theta - 1 = \\frac{1924}{49} - 1 = \\frac{1875}{49} \\approx 38.265 \\implies \\lfloor \\tan^2\\theta \\rfloor = \\mathbf{38}$.",
      "trap": "Using $\\tan^2\\theta = \\frac{|\\vec{u}|^2|\\vec{v}|^2}{(\\vec{u}\\cdot\\vec{v})^2} - 1$ avoids square roots completely!"
    },
    {
      "id": "math-25-066",
      "type": "problem",
      "subtopic": "Vector Projection & Diagonal",
      "q": "**[JEE Main 22 Jan 2026, Shift 1]** Parallelogram $ABCD$ has $\\vec{AB} = (2,4,-5)$ and $\\vec{AD} = (1,2,\\lambda)$. The projection of $\\vec{v} = (1,1,1)$ on diagonal $\\vec{AC}$ has length $1$. If $\\alpha > \\beta$ are roots of $\\lambda^2 x^2 - 6\\lambda x + 5 = 0$, find $2\\alpha - \\beta$.",
      "a": "**$3$.**\n1. $\\vec{AC} = \\vec{AB} + \\vec{AD} = (3, 6, \\lambda - 5)$.\n2. Projection $= \\frac{|3 + 6 + \\lambda - 5|}{\\sqrt{9 + 36 + (\\lambda-5)^2}} = 1 \\implies (\\lambda+4)^2 = 45 + (\\lambda-5)^2 \\implies 18\\lambda = 54 \\implies \\lambda = 3$.\n3. Quadratic: $9x^2 - 18x + 5 = 0 \\implies (3x-5)(3x-1) = 0 \\implies \\alpha = \\frac{5}{3},\\; \\beta = \\frac{1}{3} \\implies 2\\alpha - \\beta = \\mathbf{3}$.",
      "trap": "Notice that $\\lambda^2$ cancels out cleanly when squaring $(\\lambda+4)^2 = 45 + (\\lambda-5)^2$!"
    },
    {
      "id": "math-25-067",
      "type": "problem",
      "subtopic": "Vector Inequalities & Bounds",
      "q": "**[JEE Practice]** For any two vectors $\\vec{a}, \\vec{b}$ and three unit vectors $\\hat{a}, \\hat{b}, \\hat{c}$, state the **Triangle Inequality**, **Cauchy–Schwarz Inequality**, and the **bounds on $\\hat{a}\\cdot\\hat{b} + \\hat{b}\\cdot\\hat{c} + \\hat{c}\\cdot\\hat{a}$**.",
      "a": "- **Triangle inequality:** $\\big||\\vec{a}| - |\\vec{b}|\\big| \\le |\\vec{a} \\pm \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$.\n- **Cauchy–Schwarz:** $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}||\\vec{b}|$ (equality iff collinear).\n- **Three unit vectors:** Since $|\\hat{a}+\\hat{b}+\\hat{c}|^2 = 3 + 2(\\hat{a}\\cdot\\hat{b}+\\hat{b}\\cdot\\hat{c}+\\hat{c}\\cdot\\hat{a}) \\ge 0$:\n  $$-\\frac{3}{2} \\le \\hat{a}\\cdot\\hat{b} + \\hat{b}\\cdot\\hat{c} + \\hat{c}\\cdot\\hat{a} \\le 3$$",
      "trap": "Generalization for $n$ unit vectors: $\\sum_{i<j} \\hat{u}_i\\cdot\\hat{u}_j \\ge -\\frac{n}{2}$, with equality iff $\\sum \\hat{u}_i = \\vec{0}$!"
    },
    {
      "id": "math-25-068",
      "type": "problem",
      "subtopic": "Reciprocal System of Vectors",
      "q": "**[JEE Practice]** Define the **reciprocal system** $\\vec{a}', \\vec{b}', \\vec{c}'$ of three non-coplanar vectors $\\vec{a}, \\vec{b}, \\vec{c}$ and state their 3 key properties.",
      "a": "- **Definition:** $\\vec{a}' = \\frac{\\vec{b}\\times\\vec{c}}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]},\\; \\vec{b}' = \\frac{\\vec{c}\\times\\vec{a}}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]},\\; \\vec{c}' = \\frac{\\vec{a}\\times\\vec{b}}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$.\n- **Key properties:**\n  1. $\\vec{a}\\cdot\\vec{a}' = \\vec{b}\\cdot\\vec{b}' = \\vec{c}\\cdot\\vec{c}' = 1$, and all cross-dots ($\\vec{a}\\cdot\\vec{b}'$, etc.) $= 0$.\n  2. $[\\vec{a}'\\;\\vec{b}'\\;\\vec{c}'] = \\frac{1}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$.\n  3. Any vector $\\vec{r}$ expands as $\\vec{r} = (\\vec{r}\\cdot\\vec{a}')\\vec{a} + (\\vec{r}\\cdot\\vec{b}')\\vec{b} + (\\vec{r}\\cdot\\vec{c}')\\vec{c}$.",
      "trap": "Also $\\vec{a}\\times\\vec{a}' + \\vec{b}\\times\\vec{b}' + \\vec{c}\\times\\vec{c}' = \\vec{0}$!"
    },
    {
      "id": "math-25-069",
      "type": "problem",
      "subtopic": "Coplanarity of Four Points",
      "q": "**[JEE Practice]** State the two standard conditions for **four points $A(\\vec{a}), B(\\vec{b}), C(\\vec{c}), D(\\vec{d})$ to be coplanar**.",
      "a": "1. **STP condition:** $[\\vec{AB}\\;\\;\\vec{AC}\\;\\;\\vec{AD}] = [\\vec{b}-\\vec{a}\\;\\;\\vec{c}-\\vec{a}\\;\\;\\vec{d}-\\vec{a}] = 0$.\n2. **Linear combination condition:** There exist scalars $x, y, z, w$ (not all zero) such that\n   $$x\\vec{a} + y\\vec{b} + z\\vec{c} + w\\vec{d} = \\vec{0} \\quad \\text{AND} \\quad x + y + z + w = 0$$",
      "trap": "Similarly, **three points $A, B, C$ are collinear** iff $x\\vec{a} + y\\vec{b} + z\\vec{c} = \\vec{0}$ with $x + y + z = 0$ (not all zero)!"
    },
    {
      "id": "math-25-070",
      "type": "problem",
      "subtopic": "Lagrange & Vector Quadruple Product",
      "q": "**[JEE Practice]** State the **Scalar Product of 4 Vectors** and **Vector Product of 4 Vectors** identities.",
      "a": "- **Scalar quadruple product:**\n  $$(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = \\begin{vmatrix} \\vec{a}\\cdot\\vec{c} & \\vec{a}\\cdot\\vec{d} \\\\ \\vec{b}\\cdot\\vec{c} & \\vec{b}\\cdot\\vec{d} \\end{vmatrix} = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$$\n- **Vector quadruple product:**\n  $$(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a}\\;\\vec{b}\\;\\vec{d}]\\vec{c} - [\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\vec{d} = [\\vec{a}\\;\\vec{c}\\;\\vec{d}]\\vec{b} - [\\vec{b}\\;\\vec{c}\\;\\vec{d}]\\vec{a}$$",
      "trap": "Note: $(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d})$ is parallel to the **line of intersection** of the plane of $(\\vec{a},\\vec{b})$ and the plane of $(\\vec{c},\\vec{d})$!"
    },
    {
      "id": "math-25-071",
      "type": "problem",
      "subtopic": "Jacobi Identity",
      "q": "**[JEE Practice]** Simplify $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) + \\vec{b}\\times(\\vec{c}\\times\\vec{a}) + \\vec{c}\\times(\\vec{a}\\times\\vec{b})$.",
      "a": "**$\\vec{0}$ (Jacobi's Identity).**\n- Expanding each term via BAC–CAB gives six terms that cancel pairwise identically.\n- Consequence: the three vectors $\\vec{a}\\times(\\vec{b}\\times\\vec{c})$, $\\vec{b}\\times(\\vec{c}\\times\\vec{a})$, and $\\vec{c}\\times(\\vec{a}\\times\\vec{b})$ are **always coplanar**!",
      "trap": "Also remember: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\times\\vec{b})\\times\\vec{c} \\iff \\vec{b}\\times(\\vec{c}\\times\\vec{a}) = \\vec{0} \\iff \\vec{a}, \\vec{c}$ are collinear OR $\\vec{b} \\perp \\text{both } \\vec{a}, \\vec{c}$!"
    },
    {
      "id": "math-25-072",
      "type": "problem",
      "subtopic": "Work Done & Torque (Physics Bridge)",
      "q": "**[JEE Practice]** A force $\\vec{F} = 3\\hat{i}+2\\hat{j}-4\\hat{k}$ acts at point $P(1,-1,2)$. Find (a) the **work done** in moving a particle from $A(2,-1,3)$ to $B(4,1,-1)$, and (b) the **torque (moment)** about point $Q(2,-1,3)$.",
      "a": "- **(a) Work done:** $\\vec{d} = \\vec{AB} = (2, 2, -4) \\implies W = \\vec{F}\\cdot\\vec{d} = 6 + 4 + 16 = \\mathbf{26\\text{ units}}$.\n- **(b) Torque about $Q$:** $\\vec{r} = \\vec{QP} = P - Q = (-1, 0, -1)$.\n  $$\\vec{\\tau} = \\vec{r}\\times\\vec{F} = (-1,0,-1)\\times(3,2,-4) = \\mathbf{2\\hat{i} - 7\\hat{j} - 2\\hat{k}}$$",
      "trap": "Huge sign trap in torque: $\\vec{r} = \\vec{P} - \\vec{Q}$ (from pivot $Q$ **TO** point of application $P$), and $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ (NOT $\\vec{F}\\times\\vec{r}$)!"
    },
    {
      "id": "math-25-073",
      "type": "problem",
      "subtopic": "Orthogonal Basis Identity",
      "q": "**[JEE Practice]** For any vector $\\vec{r}$, simplify:\n(a) $(\\vec{r}\\cdot\\hat{i})\\hat{i} + (\\vec{r}\\cdot\\hat{j})\\hat{j} + (\\vec{r}\\cdot\\hat{k})\\hat{k}$\n(b) $\\hat{i}\\times(\\vec{r}\\times\\hat{i}) + \\hat{j}\\times(\\vec{r}\\times\\hat{j}) + \\hat{k}\\times(\\vec{r}\\times\\hat{k})$\n(c) $|\\vec{r}\\times\\hat{i}|^2 + |\\vec{r}\\times\\hat{j}|^2 + |\\vec{r}\\times\\hat{k}|^2$",
      "a": "- **(a)** $\\mathbf{\\vec{r}}$\n- **(b)** $\\mathbf{2\\vec{r}}$ (since $\\hat{i}\\times(\\vec{r}\\times\\hat{i}) = \\vec{r} - (\\vec{r}\\cdot\\hat{i})\\hat{i}$, summing gives $3\\vec{r} - \\vec{r} = 2\\vec{r}$)\n- **(c)** $\\mathbf{2|\\vec{r}|^2}$ (since $(r_y^2+r_z^2) + (r_x^2+r_z^2) + (r_x^2+r_y^2) = 2|\\vec{r}|^2$).",
      "trap": "All three identities hold for **ANY** right-handed orthonormal triad $(\\hat{e}_1, \\hat{e}_2, \\hat{e}_3)$, not just $(\\hat{i},\\hat{j},\\hat{k})$!"
    },
    {
      "id": "math-25-074",
      "type": "problem",
      "subtopic": "Unit Vector Sum Magnitude",
      "q": "**[JEE Practice]** If $\\hat{a}$ and $\\hat{b}$ are unit vectors inclined at angle $\\theta$, express $|\\hat{a} + \\hat{b}|$, $|\\hat{a} - \\hat{b}|$, and $\\frac{|\\hat{a}-\\hat{b}|}{|\\hat{a}+\\hat{b}|}$ in terms of $\\frac{\\theta}{2}$.",
      "a": "- $|\\hat{a} + \\hat{b}| = \\mathbf{2\\cos(\\theta/2)}$\n- $|\\hat{a} - \\hat{b}| = \\mathbf{2\\sin(\\theta/2)}$\n- $\\frac{|\\hat{a} - \\hat{b}|}{|\\hat{a} + \\hat{b}|} = \\mathbf{\\tan(\\theta/2)}$",
      "trap": "Instant check: if $\\hat{a} + \\hat{b}$ is ALSO a unit vector, then $2\\cos(\\theta/2) = 1 \\implies \\theta = 120^\\circ$, and $|\\hat{a} - \\hat{b}| = \\sqrt{3}$!"
    },
    {
      "id": "math-25-075",
      "type": "problem",
      "subtopic": "Angle Between Diagonal & Edge of Cube",
      "q": "**[JEE Practice]** Find the angle between (a) a **body diagonal** and an **edge** of a cube, and (b) **two body diagonals** of a cube.",
      "a": "- **(a) Body diagonal $(1,1,1)$ & edge $(1,0,0)$:** $\\cos\\theta = \\frac{1}{\\sqrt{3}} \\implies \\theta = \\mathbf{\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)}$.\n- **(b) Two body diagonals $(1,1,1)$ & $(1,1,-1)$:** $\\cos\\theta = \\frac{|1+1-1|}{3} = \\frac{1}{3} \\implies \\theta = \\mathbf{\\cos^{-1}\\left(\\frac{1}{3}\\right)}$.",
      "trap": "Also remember: if a line makes angles $\\alpha, \\beta, \\gamma, \\delta$ with the **4 body diagonals** of a cube, then $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\mathbf{\\frac{4}{3}}$!"
    },
    {
      "id": "math-25-076",
      "type": "problem",
      "subtopic": "Spherical Coordinates Distance",
      "q": "**[JEE Main 8 Apr 2024, Shift 1]** Point $P(x,y,z)$ in the first octant has $OP = \\gamma$, angle between $OP$ and $+z$-axis $= \\phi$, and angle between its $xy$-projection $OQ$ and $+x$-axis $= \\theta$. Find the distance of $P$ from the **$x$-axis**.",
      "a": "**$\\gamma\\sqrt{1 - \\sin^2\\phi\\cos^2\\theta}$.**\n- Coordinates of $P$: $x = \\gamma\\sin\\phi\\cos\\theta$, $y = \\gamma\\sin\\phi\\sin\\theta$, $z = \\gamma\\cos\\phi$.\n- Distance from $x$-axis $= \\sqrt{y^2 + z^2} = \\sqrt{\\gamma^2 - x^2} = \\mathbf{\\gamma\\sqrt{1 - \\sin^2\\phi\\cos^2\\theta}}$.",
      "trap": "Distance of $(x,y,z)$ from the $x$-axis is $\\sqrt{y^2+z^2} = \\sqrt{r^2 - x^2}$ — way faster than expanding $y^2 + z^2$!"
    },
    {
      "id": "math-25-077",
      "type": "problem",
      "subtopic": "Vector Proof of Cosine & Sine Rules",
      "q": "**[JEE Practice]** In $\\triangle ABC$ with $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ (sides $\\vec{BC}=\\vec{a}, \\vec{CA}=\\vec{b}, \\vec{AB}=\\vec{c}$), how do you derive the **Sine Rule** and **Cosine Rule** in 1 line?",
      "a": "- **Sine Rule:** Cross $\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}$ with $\\vec{a}$ and $\\vec{b}$ $\\implies \\vec{a}\\times\\vec{b} = \\vec{b}\\times\\vec{c} = \\vec{c}\\times\\vec{a} \\implies ab\\sin C = bc\\sin A = ca\\sin B \\implies \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.\n- **Cosine Rule:** $|\\vec{c}|^2 = |-\\vec{a}-\\vec{b}|^2 = a^2 + b^2 + 2ab\\cos(\\pi - C) = a^2 + b^2 - 2ab\\cos C$.",
      "trap": "Careful! The angle between $\\vec{BC}$ and $\\vec{CA}$ (tail-to-tail) is **$\\pi - C$** (the exterior angle), NOT $C$!"
    },
    {
      "id": "math-25-078",
      "type": "problem",
      "subtopic": "Orthocentre Vector Condition",
      "q": "**[JEE Practice]** If $O$ is the circumcentre of $\\triangle ABC$ with position vectors $\\vec{a}, \\vec{b}, \\vec{c}$ ($|\\vec{a}|=|\\vec{b}|=|\\vec{c}|=R$), prove that the **orthocentre** is $\\vec{H} = \\vec{a} + \\vec{b} + \\vec{c}$.",
      "a": "- Check $\\vec{AH} \\perp \\vec{BC}$:\n  $$\\vec{AH}\\cdot\\vec{BC} = (\\vec{b}+\\vec{c})\\cdot(\\vec{c}-\\vec{b}) = |\\vec{c}|^2 - |\\vec{b}|^2 = R^2 - R^2 = 0$$\n- Symmetrically $\\vec{BH} \\perp \\vec{CA}$ and $\\vec{CH} \\perp \\vec{AB} \\implies \\vec{H} = \\vec{a}+\\vec{b}+\\vec{c}$ is the orthocentre!",
      "trap": "Direct corollary: if $|\\vec{a}| = |\\vec{b}| = |\\vec{c}|$, then $\\vec{a}+\\vec{b}+\\vec{c}$ is the orthocentre AND $\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}$ is the centroid!"
    },
    {
      "id": "math-25-079",
      "type": "problem",
      "subtopic": "Reflection of a Vector in a Plane",
      "q": "**[JEE Practice]** Write the vector formula for the **reflection** of a vector $\\vec{v}$ in a plane with unit normal $\\hat{n}$ (passing through the origin).",
      "a": "$$\\vec{v}' = \\vec{v} - 2(\\vec{v}\\cdot\\hat{n})\\hat{n}$$\n- **Reason:** The component perpendicular to the plane is $(\\vec{v}\\cdot\\hat{n})\\hat{n}$; reflecting reverses this normal component while keeping the in-plane component unchanged.",
      "trap": "This exact formula also gives the **reflected light ray** $\\hat{r} = \\hat{i} - 2(\\hat{i}\\cdot\\hat{n})\\hat{n}$ in 3D Ray Optics!"
    },
    {
      "id": "math-25-080",
      "type": "problem",
      "subtopic": "Sum of Vectors Along Regular Polygon",
      "q": "**[JEE Practice]** If $A_1 A_2 \\dots A_n$ is a regular $n$-gon with centre $O$, what is $\\sum_{k=1}^{n} \\vec{OA_k}$?",
      "a": "**$\\vec{0}$.**\n- By rotational symmetry, rotating the sum by $\\frac{2\\pi}{n}$ leaves it unchanged, so the sum must be the zero vector.\n- For a regular hexagon $ABCDEF$ with $\\vec{AB} = \\vec{a}, \\vec{BC} = \\vec{b}$: $\\vec{CD} = \\vec{b}-\\vec{a}$, $\\vec{DE} = -\\vec{a}$, $\\vec{EF} = -\\vec{b}$, $\\vec{FA} = \\vec{a}-\\vec{b}$, and $\\vec{AD} = 2\\vec{b}$.",
      "trap": "Regular hexagon vector relations ($\\vec{AD} = 2\\vec{BC}$, $\\vec{AB}+\\vec{AC}+\\vec{AD}+\\vec{AE}+\\vec{AF} = 3\\vec{AD} = 6\\vec{AO}$) are classic JEE quick-hitters!"
    },
    {
      "id": "math-25-081",
      "type": "problem",
      "subtopic": "Maximum Value of a·b + b·c + c·a",
      "q": "**[JEE Practice]** Let $\\vec{a}, \\vec{b}, \\vec{c}$ be three vectors with $|\\vec{a}| = 3$, $|\\vec{b}| = 4$, $|\\vec{c}| = 5$, and $\\vec{a} \\perp (\\vec{b}+\\vec{c})$, $\\vec{b} \\perp (\\vec{c}+\\vec{a})$, $\\vec{c} \\perp (\\vec{a}+\\vec{b})$. Find $|\\vec{a} + \\vec{b} + \\vec{c}|$.",
      "a": "**$5\\sqrt{2}$.**\n- Adding the three perpendicularity conditions gives $2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$.\n- Hence $|\\vec{a}+\\vec{b}+\\vec{c}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 0 = 9 + 16 + 25 = 50 \\implies |\\vec{a}+\\vec{b}+\\vec{c}| = \\mathbf{5\\sqrt{2}}$.",
      "trap": "Classic NCERT Exemplar & JEE Main problem — the three conditions imply $\\vec{a}, \\vec{b}, \\vec{c}$ are mutually perpendicular!"
    },
    {
      "id": "math-25-082",
      "type": "problem",
      "subtopic": "Collinearity of Midpoints / Diagonals",
      "q": "**[JEE Practice]** Prove using vectors that the **diagonals of a parallelogram bisect each other**, and that the **line joining midpoints of two sides of a triangle** is parallel to the third side and half its length.",
      "a": "- **Parallelogram $OACB$** ($\\vec{OC} = \\vec{a}+\\vec{b}$): Midpoint of $OC$ is $\\frac{\\vec{a}+\\vec{b}}{2}$; midpoint of $AB$ is $\\frac{\\vec{a}+\\vec{b}}{2}$ (identical!).\n- **Midpoint theorem:** If $D = \\frac{\\vec{a}+\\vec{b}}{2}$ and $E = \\frac{\\vec{a}+\\vec{c}}{2}$, then $\\vec{DE} = E - D = \\frac{\\vec{c}-\\vec{b}}{2} = \\frac{1}{2}\\vec{BC}$.",
      "trap": "Also: in ANY quadrilateral (even non-planar / skew in 3D!), joining the midpoints of the 4 sides ALWAYS forms a **parallelogram** (Varignon's theorem)!"
    },
    {
      "id": "math-25-083",
      "type": "problem",
      "subtopic": "Unit Vector Perpendicular to Plane of Triangle",
      "q": "**[JEE Practice]** Find a **unit vector perpendicular to the plane** of $\\triangle ABC$ where $A(1,1,1)$, $B(1,2,3)$, $C(2,3,1)$.",
      "a": "**$\\pm\\frac{1}{\\sqrt{21}}(-4\\hat{i} + 2\\hat{j} - \\hat{k})$.**\n1. $\\vec{AB} = (0, 1, 2)$, $\\vec{AC} = (1, 2, 0)$.\n2. $\\vec{AB}\\times\\vec{AC} = (1\\cdot 0 - 2\\cdot 2,\\; 2\\cdot 1 - 0\\cdot 0,\\; 0\\cdot 2 - 1\\cdot 1) = (-4, 2, -1)$.\n3. Magnitude $= \\sqrt{16 + 4 + 1} = \\sqrt{21} \\implies \\hat{n} = \\mathbf{\\pm\\frac{1}{\\sqrt{21}}(-4\\hat{i} + 2\\hat{j} - \\hat{k})}$.",
      "trap": "Always verify with dot products: $(-4,2,-1)\\cdot(0,1,2) = 0$ and $(-4,2,-1)\\cdot(1,2,0) = 0$ — caught the $z$-sign instantly!"
    },
    {
      "id": "math-25-084",
      "type": "problem",
      "subtopic": "Condition for Four Coplanar Vectors",
      "q": "**[JEE Practice]** Find $\\lambda$ such that the vectors $\\vec{a} = (1,2,3)$, $\\vec{b} = (2,\\lambda,1)$, and $\\vec{c} = (3,1,2)$ are **coplanar**.",
      "a": "**$\\lambda = \\frac{3}{7}$.**\n- Set $\\det\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & \\lambda & 1 \\\\ 3 & 1 & 2 \\end{pmatrix} = 0$:\n  $$1(2\\lambda - 1) - 2(4 - 3) + 3(2 - 3\\lambda) = 0 \\implies 3 - 7\\lambda = 0 \\implies \\lambda = \\mathbf{\\frac{3}{7}}$$",
      "trap": "NEVER eyeball determinants — expand explicitly and re-check the sign of the middle cofactor!"
    },
    {
      "id": "math-25-085",
      "type": "problem",
      "subtopic": "Maximum & Minimum of a·b",
      "q": "**[JEE Practice]** If $\\vec{a}$ and $\\vec{b}$ are unit vectors and $\\theta$ is the angle between them, find the value of $\\theta$ for which $|\\vec{a} - 2\\vec{b}| = \\sqrt{7}$.",
      "a": "**$\\theta = \\frac{2\\pi}{3}$ ($120^\\circ$).**\n- $|\\vec{a} - 2\\vec{b}|^2 = 1 + 4 - 4\\cos\\theta = 7 \\implies -4\\cos\\theta = 2 \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\theta = \\mathbf{120^\\circ}$.",
      "trap": "Remember: angle between two vectors ALWAYS lies in $[0, \\pi]$!"
    },
    {
      "id": "math-25-086",
      "type": "problem",
      "subtopic": "Component Form of Cross Product",
      "q": "**[JEE Practice]** If $\\vec{a}\\times\\vec{b} = \\vec{c}\\times\\vec{d}$ and $\\vec{a}\\times\\vec{c} = \\vec{b}\\times\\vec{d}$, what can you conclude about $\\vec{a} - \\vec{d}$ and $\\vec{b} - \\vec{c}$?",
      "a": "**$\\vec{a} - \\vec{d}$ is parallel to $\\vec{b} - \\vec{c}$** (assuming $\\vec{a}\\neq\\vec{d}$ and $\\vec{b}\\neq\\vec{c}$).\n- Subtract the two equations: $\\vec{a}\\times(\\vec{b}-\\vec{c}) = (\\vec{c}-\\vec{b})\\times\\vec{d} = \\vec{d}\\times(\\vec{b}-\\vec{c}) \\implies (\\vec{a}-\\vec{d})\\times(\\vec{b}-\\vec{c}) = \\vec{0}$.",
      "trap": "Classic JEE identity! Remember $\\vec{u}\\times\\vec{v} = -\\vec{v}\\times\\vec{u}$ when flipping $(\\vec{c}-\\vec{b})\\times\\vec{d} = \\vec{d}\\times(\\vec{b}-\\vec{c})$."
    },
    {
      "id": "math-25-087",
      "type": "problem",
      "subtopic": "Vector Triple Product Identity",
      "q": "**[JEE Practice]** Simplify $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}]$ and find its value if $\\vec{a}, \\vec{b}, \\vec{c}$ are mutually perpendicular unit vectors.",
      "a": "- **Identity:** $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$.\n- If $\\vec{a}, \\vec{b}, \\vec{c}$ are mutually perpendicular unit vectors, $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\pm 1 \\implies [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2 = \\mathbf{1}$.",
      "trap": "Notice that $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] \\ge 0$ ALWAYS (never negative)!"
    },
    {
      "id": "math-25-088",
      "type": "problem",
      "subtopic": "Dot Product with Unit Vectors Along Axes",
      "q": "**[JEE Practice]** If a vector $\\vec{r}$ has magnitude $14$ and direction ratios $2, 3, -6$, find the components of $\\vec{r}$ assuming it makes an **acute angle with the $+x$-axis**.",
      "a": "**$4\\hat{i} + 6\\hat{j} - 12\\hat{k}$.**\n- Unit vector along $(2,3,-6)$ is $\\pm\\frac{1}{\\sqrt{4+9+36}}(2,3,-6) = \\pm\\frac{1}{7}(2,3,-6)$.\n- Acute angle with $+x$-axis requires $x > 0$, so pick $+$ sign: $\\vec{r} = 14 \\cdot \\frac{1}{7}(2,3,-6) = \\mathbf{(4, 6, -12)}$.",
      "trap": "Always check the sign condition ('acute angle with $+x$-axis') — without it, BOTH $\\pm(4,6,-12)$ are valid!"
    },
    {
      "id": "math-25-089",
      "type": "problem",
      "subtopic": "Linear Independence in 3D",
      "q": "**[JEE Practice]** Are the three vectors $\\vec{a} = (1, 1, 0)$, $\\vec{b} = (0, 1, 1)$, $\\vec{c} = (1, 0, 1)$ linearly independent? Express $\\vec{r} = (2, 3, 1)$ as a linear combination of $\\vec{a}, \\vec{b}, \\vec{c}$.",
      "a": "**Yes**, since $\\det\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{pmatrix} = 2 \\neq 0$.\n- Solve $x+z=2,\\; x+y=3,\\; y+z=1 \\implies x+y+z = 3 \\implies x = 2,\\; y = 1,\\; z = 0$.\n- Thus $\\vec{r} = \\mathbf{2\\vec{a} + \\vec{b}}$.",
      "trap": "Three vectors in $\\mathbb{R}^3$ are linearly independent $\\iff$ non-coplanar $\\iff [\\vec{a}\\;\\vec{b}\\;\\vec{c}] \\neq 0$."
    },
    {
      "id": "math-25-090",
      "type": "problem",
      "subtopic": "Angle Between Two Vectors (Triangle)",
      "q": "**[JEE Main 29 Jan 2024, Shift 2]** Vertices of $\\triangle PQR$ are $P(3,2,3)$, $Q(4,6,2)$, $R(7,3,2)$. Find $\\angle QPR$.",
      "a": "**$\\frac{\\pi}{3}$ ($60^\\circ$).**\n- $\\vec{PQ} = (1, 4, -1) \\implies |PQ| = \\sqrt{18}$.\n- $\\vec{PR} = (4, 1, -1) \\implies |PR| = \\sqrt{18}$.\n- $\\cos(\\angle QPR) = \\frac{4 + 4 + 1}{18} = \\frac{9}{18} = \\frac{1}{2} \\implies \\angle QPR = \\mathbf{\\frac{\\pi}{3}}$.",
      "trap": "Make sure BOTH vectors originate from vertex $P$ ($\\vec{PQ}$ and $\\vec{PR}$), not $\\vec{QP}$ and $\\vec{PR}$!"
    },
    {
      "id": "math-25-091",
      "type": "problem",
      "subtopic": "Vector Algebra + Arc Division",
      "q": "**[JEE Main 23 Jan 2025, Shift 1]** Arc $AC$ of a circle subtends $90^\\circ$ at centre $O$. Point $B$ on arc $AC$ satisfies $\\frac{\\text{arc } AB}{\\text{arc } BC} = \\frac{1}{5}$. If $\\vec{OC} = \\alpha\\vec{OA} + \\beta\\vec{OB}$, find $\\alpha + \\sqrt{2}(\\sqrt{3}-1)\\beta$.",
      "a": "**$2 - \\sqrt{3}$.**\n1. Place $OA$ along $+x$: $\\vec{OA} = (1,0)$, $\\vec{OC} = (0,1)$, and $\\angle AOB = \\frac{90^\\circ}{6} = 15^\\circ \\implies \\vec{OB} = (\\cos 15^\\circ, \\sin 15^\\circ)$.\n2. $(0,1) = (\\alpha + \\beta\\cos 15^\\circ,\\; \\beta\\sin 15^\\circ) \\implies \\beta = \\frac{1}{\\sin 15^\\circ},\\; \\alpha = -\\cot 15^\\circ = -(2+\\sqrt{3})$.\n3. Since $\\sin 15^\\circ = \\frac{\\sqrt{3}-1}{2\\sqrt{2}}$, $\\sqrt{2}(\\sqrt{3}-1)\\beta = 4 \\implies \\text{answer} = -(2+\\sqrt{3}) + 4 = \\mathbf{2 - \\sqrt{3}}$.",
      "trap": "Choosing a convenient coordinate frame ($\u000bec{OA} = (1,0), \u000bec{OC} = (0,1)$) turns geometric vector problems into 2-line trig!"
    },
    {
      "id": "math-25-092",
      "type": "problem",
      "subtopic": "Unit Vector Angle Bisector in 2D",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** Let $A(\\sqrt{3}, 1)$, $B(1, \\sqrt{3})$, and $C(a, 1-a)$. If the distance of $C$ from the **angle bisector of $\\angle AOB$** is $\\frac{9}{\\sqrt{2}}$, find the **sum of all possible values of $a$**.",
      "a": "**$1$.**\n1. $|OA| = |OB| = 2$, so the angle bisector is along $\\vec{OA} + \\vec{OB} = (\\sqrt{3}+1, \\sqrt{3}+1)$, i.e., the line **$y = x$** ($x - y = 0$).\n2. Distance of $C(a, 1-a)$ from $x - y = 0$ is $\\frac{|2a - 1|}{\\sqrt{2}} = \\frac{9}{\\sqrt{2}} \\implies 2a - 1 = \\pm 9 \\implies a = 5$ or $-4$.\n3. Sum $= 5 + (-4) = \\mathbf{1}$.",
      "trap": "Shortcut: for $|2a - 1| = 9$, the two roots are symmetric about $a = \\frac{1}{2}$, so their sum is ALWAYS $2 \\times \\frac{1}{2} = 1$!"
    },
    {
      "id": "math-25-093",
      "type": "problem",
      "subtopic": "Projection & Unit Vector",
      "q": "**[JEE Main 28 Jan 2025, Shift 1]** Let $\\vec{a} = (1,1,1)$, $\\vec{b} = (2,2,1)$, $\\vec{d} = \\vec{a}\\times\\vec{b}$. Vector $\\vec{c}$ satisfies $\\vec{a}\\cdot\\vec{c} = |\\vec{c}|$, $|\\vec{c} - 2\\vec{a}|^2 = 8$, and angle between $\\vec{d}, \\vec{c}$ is $\\frac{\\pi}{4}$. Find $|10 - 3\\vec{b}\\cdot\\vec{c}| + |\\vec{d}\\times\\vec{c}|^2$.",
      "a": "**$6$.**\n1. $|\\vec{c}-2\\vec{a}|^2 = |\\vec{c}|^2 + 4(3) - 4|\\vec{c}| = 8 \\implies (|\\vec{c}| - 2)^2 = 0 \\implies |\\vec{c}| = 2$.\n2. $\\vec{d} = (-1, 1, 0) \\implies |\\vec{d}| = \\sqrt{2} \\implies |\\vec{d}\\times\\vec{c}|^2 = (\\sqrt{2}\\cdot 2\\cdot\\frac{1}{\\sqrt{2}})^2 = 4$.\n3. From $\\vec{a}\\cdot\\vec{c} = 2$ and $\\vec{d}\\cdot\\vec{c} = \\pm 2$ with $|\\vec{c}| = 2$, solving gives $\\vec{b}\\cdot\\vec{c} = \\frac{8}{3}$ or $4 \\implies |10 - 3\\vec{b}\\cdot\\vec{c}| = 2$ in BOTH cases!\n4. Total $= 2 + 4 = \\mathbf{6}$.",
      "trap": "Notice the perfect square $(|\\vec{c}|-2)^2 = 0$ — always check for a repeated root!"
    },
    {
      "id": "math-25-094",
      "type": "problem",
      "subtopic": "Internal Angle Bisector Vector",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** In $\\triangle PQR$, $\\vec{PQ} = (-2,-1,2)$ and $\\vec{PR} = (a,b,-4)$ ($a,b\\in\\mathbb{Z}$) with $|\\vec{PR}| = 9$. Point $S$ on $QR$ is equidistant from lines $PQ$ and $PR$, and $\\vec{PS} = (1,-7,2)$. Find $3a - 4b$.",
      "a": "**$37$.**\n1. $|\\vec{PQ}| = 3$, $|\\vec{PR}| = 9$. Internal bisector direction is $\\hat{PQ} + \\hat{PR} = \\frac{1}{3}(-2,-1,2) + \\frac{1}{9}(a,b,-4) = \\frac{1}{9}(a-6,\\; b-3,\\; 2)$.\n2. Parallel to $\\vec{PS} = (1, -7, 2)$ (matching $z=2$!): $a - 6 = 1 \\implies a = 7$, and $b - 3 = -7 \\implies b = -4$.\n3. Check $|\\vec{PR}|^2 = 49 + 16 + 16 = 81 = 9^2$ (verified!).\n4. $3a - 4b = 21 + 16 = \\mathbf{37}$.",
      "trap": "Matching the known $z$-component ($2 = 2$) gives $a$ and $b$ in 5 seconds!"
    },
    {
      "id": "math-25-095",
      "type": "problem",
      "subtopic": "Vector Geometry: Orthocentre vs Circumcentre",
      "q": "**[JEE Practice]** For any triangle $ABC$ with circumcentre $O$ and orthocentre $H$, simplify $\\vec{OA} + \\vec{OB} + \\vec{OC}$ and $\\vec{HA} + \\vec{HB} + \\vec{HC}$.",
      "a": "- $\\vec{OA} + \\vec{OB} + \\vec{OC} = \\mathbf{\\vec{OH}}$\n- $\\vec{HA} + \\vec{HB} + \\vec{HC} = 3\\vec{HG} = \\mathbf{2\\vec{HO}}$ (since $HG : GO = 2 : 1$!).",
      "trap": "Also remember $\\vec{GA} + \\vec{GB} + \\vec{GC} = \\vec{0}$ for the centroid $G$!"
    },
    {
      "id": "math-25-096",
      "type": "problem",
      "subtopic": "Vector Area of Regular Tetrahedron",
      "q": "**[JEE Practice]** Find the **volume** and **height** of a regular tetrahedron of edge length $a$ using vectors.",
      "a": "- Place one vertex at $O$; the 3 edges have length $a$ and mutual angle $60^\\circ$ ($\\vec{u}\\cdot\\vec{v} = \\frac{a^2}{2}$).\n- Using Gram determinant $[\\vec{u}\\;\\vec{v}\\;\\vec{w}]^2 = \\det\\begin{pmatrix}a^2 & a^2/2 & a^2/2\\\\a^2/2 & a^2 & a^2/2\\\\a^2/2 & a^2/2 & a^2\\end{pmatrix} = \\frac{a^6}{2} \\implies [\\vec{u}\\;\\vec{v}\\;\\vec{w}] = \\frac{a^3}{\\sqrt{2}}$.\n- **Volume:** $V = \\frac{1}{6}\\frac{a^3}{\\sqrt{2}} = \\mathbf{\\frac{a^3}{6\\sqrt{2}}}$.\n- **Height:** $h = \\frac{3V}{\\frac{\\sqrt{3}}{4}a^2} = \\mathbf{a\\sqrt{\\frac{2}{3}}}$.",
      "trap": "Memorize both: regular tetrahedron volume $= \\frac{a^3}{6\\sqrt{2}}$, height $= a\\sqrt{\\frac{2}{3}}$, angle between any two faces $= \\cos^{-1}(1/3)$!"
    },
    {
      "id": "math-25-097",
      "type": "problem",
      "subtopic": "Gram Determinant Identity",
      "q": "**[JEE Practice]** How do you compute $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$ when you only know the **magnitudes** and **mutual angles** (dot products) of $\\vec{a}, \\vec{b}, \\vec{c}$?",
      "a": "$$[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2 = \\begin{vmatrix} \\vec{a}\\cdot\\vec{a} & \\vec{a}\\cdot\\vec{b} & \\vec{a}\\cdot\\vec{c} \\\\ \\vec{b}\\cdot\\vec{a} & \\vec{b}\\cdot\\vec{b} & \\vec{b}\\cdot\\vec{c} \\\\ \\vec{c}\\cdot\\vec{a} & \\vec{c}\\cdot\\vec{b} & \\vec{c}\\cdot\\vec{c} \\end{vmatrix}$$\n- For three unit vectors with equal mutual angle $\\theta$: $[\\hat{a}\\;\\hat{b}\\;\\hat{c}]^2 = (1 - \\cos\\theta)^2(1 + 2\\cos\\theta)$.",
      "trap": "Since $[\\hat{a}\\;\\hat{b}\\;\\hat{c}]^2 \\ge 0$, three unit vectors with equal mutual angle $\\theta$ exist in $\\mathbb{R}^3$ iff $\\cos\\theta \\ge -\\frac{1}{2}$ (i.e., $\\theta \\le 120^\\circ$)!"
    },
    {
      "id": "math-25-098",
      "type": "problem",
      "subtopic": "Shortest Distance Between Skew Lines (Vector Form)",
      "q": "**[JEE Practice]** Write the **vector formula** for the shortest distance between (a) two **skew lines** $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$, and (b) two **parallel lines** $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}$.",
      "a": "- **(a) Skew lines:** $d = \\mathbf{\\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}}$ (zero iff lines intersect/coplanar).\n- **(b) Parallel lines:** $d = \\mathbf{\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}}$.",
      "trap": "Always check first whether $\\vec{b}_1 \\parallel \\vec{b}_2$! If they are parallel, $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$ gives $0/0$ — switch immediately to the parallel-lines formula!"
    },
    {
      "id": "math-25-099",
      "type": "problem",
      "subtopic": "Distance of a Point from a Line (Vector Form)",
      "q": "**[JEE Practice]** Find the perpendicular distance of point $P(5,6,7)$ from the line $\\frac{x-2}{2} = \\frac{y-5}{3} = \\frac{z-2}{4}$ using the cross-product formula. *(JEE Main 5 Apr 2026, Shift 1)*",
      "a": "**$\\sqrt{6}$** (squared distance $= \\mathbf{6}$).\n- Point on line $A(2,5,2)$, direction $\\vec{b} = (2,3,4)$, $\\vec{AP} = (3,1,5)$.\n- $\\vec{AP}\\times\\vec{b} = (-11, -2, 7) \\implies |\\vec{AP}\\times\\vec{b}|^2 = 121 + 4 + 49 = 174$.\n- $d^2 = \\frac{|\\vec{AP}\\times\\vec{b}|^2}{|\\vec{b}|^2} = \\frac{174}{29} = \\mathbf{6}$.",
      "trap": "Cross-product distance formula $d = \\frac{|\\vec{AP}\\times\\vec{b}|}{|\\vec{b}|}$ is faster than finding the foot of perpendicular when you ONLY need the distance!"
    },
    {
      "id": "math-25-100",
      "type": "problem",
      "subtopic": "Vector Equation of Line & Midpoint",
      "q": "**[JEE Practice]** Find the **angle between the diagonals** of a parallelogram whose adjacent sides are $\\vec{a} = 2\\hat{i}-\\hat{j}+\\hat{k}$ and $\\vec{b} = \\hat{i}+3\\hat{j}-\\hat{k}$.",
      "a": "**$\\cos^{-1}\\left(\\frac{5}{\\sqrt{273}}\\right)$** (acute angle).\n- Diagonals: $\\vec{d}_1 = \\vec{a}+\\vec{b} = (3,2,0)$ ($|\\vec{d}_1| = \\sqrt{13}$), $\\vec{d}_2 = \\vec{a}-\\vec{b} = (1,-4,2)$ ($|\\vec{d}_2| = \\sqrt{21}$).\n- $\\vec{d}_1\\cdot\\vec{d}_2 = 3 - 8 + 0 = -5$.\n- Acute angle: $\\cos\\theta = \\frac{|-5|}{\\sqrt{13}\\sqrt{21}} = \\mathbf{\\frac{5}{\\sqrt{273}}}$.",
      "trap": "Shortcut check: $\\vec{d}_1\\cdot\\vec{d}_2 = |\\vec{a}|^2 - |\\vec{b}|^2 = 6 - 11 = -5$! That's a 1-second verification."
    },
    {
      "id": "math-25-101",
      "type": "problem",
      "subtopic": "Vector Projection & Triangle Altitude",
      "q": "**[JEE Practice]** Find the **length of the altitude** from $A(1,2,3)$ to side $BC$ in $\\triangle ABC$ with $B(2,-1,1)$ and $C(4,1,3)$.",
      "a": "**$\\sqrt{\\frac{26}{3}}$.**\n- $\\vec{BC} = (2, 2, 2) \\parallel (1, 1, 1)$, $\\vec{BA} = (-1, 3, 2)$.\n- $\\vec{BA}\\times(1,1,1) = (1, 3, -4) \\implies$ norm squared $= 1 + 9 + 16 = 26$.\n- Altitude $= \\frac{|\\vec{BA}\\times\\vec{BC}|}{|\\vec{BC}|} = \\frac{\\sqrt{26}}{\\sqrt{3}} = \\mathbf{\\sqrt{\\frac{26}{3}}}$.",
      "trap": "Notice we replaced $\\vec{BC} = (2,2,2)$ with its parallel reduced vector $(1,1,1)$ — scaling the line's direction vector NEVER changes the distance!"
    },
    {
      "id": "math-25-102",
      "type": "problem",
      "subtopic": "Perpendicular Vector with Given Magnitude",
      "q": "**[JEE Practice]** Find a vector of magnitude **$9$** perpendicular to both $\\vec{a} = 4\\hat{i}-\\hat{j}+3\\hat{k}$ and $\\vec{b} = -2\\hat{i}+\\hat{j}-2\\hat{k}$.",
      "a": "**$\\pm(-3\\hat{i} + 6\\hat{j} + 6\\hat{k})$.**\n- $\\vec{a}\\times\\vec{b} = (2-3,\\; -6+8,\\; 4-2) = (-1, 2, 2)$, whose magnitude is $\\sqrt{1+4+4} = 3$.\n- Scaling to magnitude $9$: $\\pm 9 \\cdot \\frac{(-1,2,2)}{3} = \\mathbf{\\pm(-3\\hat{i} + 6\\hat{j} + 6\\hat{k})}$.",
      "trap": "Always include $\\pm$ unless a dot-product or acute-angle condition fixes the sign!"
    },
    {
      "id": "math-25-103",
      "type": "problem",
      "subtopic": "Coplanarity of Three Linear Combinations",
      "q": "**[JEE Practice]** If $\\vec{a}, \\vec{b}, \\vec{c}$ are non-coplanar, test whether $\\vec{a}-2\\vec{b}+3\\vec{c}$, $-2\\vec{a}+3\\vec{b}-4\\vec{c}$, and $\\vec{a}-3\\vec{b}+5\\vec{c}$ are **coplanar**.",
      "a": "**Yes, they are coplanar.**\n- Coefficient determinant:\n  $$\\begin{vmatrix} 1 & -2 & 3 \\\\ -2 & 3 & -4 \\\\ 1 & -3 & 5 \\end{vmatrix} = 1(15-12) + 2(-10+4) + 3(6-3) = 3 - 12 + 9 = 0$$\n- Since $[\\vec{u}\\;\\vec{v}\\;\\vec{w}] = (\\det M)[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$, the three vectors are **coplanar**.",
      "trap": "For ANY linear combinations of $(\\vec{a},\\vec{b},\\vec{c})$, $[\\vec{u}\\;\\vec{v}\\;\\vec{w}] = (\\det\\text{ of coeff matrix})\\,[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$!"
    },
    {
      "id": "math-25-104",
      "type": "problem",
      "subtopic": "Equilateral Triangle in Vectors",
      "q": "**[JEE Practice]** If $|\\vec{a}| = |\\vec{b}| = |\\vec{c}|$ and $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, find the angle between any two of the vectors.",
      "a": "**$120^\\circ$ ($\\frac{2\\pi}{3}$).**\n- $|\\vec{a} + \\vec{b}|^2 = |-\\vec{c}|^2 \\implies a^2 + a^2 + 2a^2\\cos\\theta = a^2 \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\theta = \\mathbf{120^\\circ}$.",
      "trap": "Geometrically, three equal-length vectors summing to $\\vec{0}$ form a closed equilateral triangle (exterior angle $= 120^\\circ$)."
    },
    {
      "id": "math-25-105",
      "type": "problem",
      "subtopic": "Scalar Triple Product Swap",
      "q": "**[JEE Practice]** If $\\vec{a}, \\vec{b}, \\vec{c}$ satisfy $\\vec{a}\\cdot\\vec{b} = 0$, $\\vec{a}\\cdot\\vec{c} = 0$, $|\\vec{a}| = 2$, $|\\vec{b}| = 3$, $|\\vec{c}| = 4$, and angle between $\\vec{b}, \\vec{c}$ is $\\frac{\\pi}{6}$, find $|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.",
      "a": "**$12$.**\n- Since $\\vec{a} \\perp \\vec{b}$ and $\\vec{a} \\perp \\vec{c}$, $\\vec{a}$ is **parallel** to $\\vec{b}\\times\\vec{c}$!\n- Hence $|\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})| = |\\vec{a}|\\,|\\vec{b}\\times\\vec{c}| = 2 \\times (3 \\times 4 \\times \\sin 30^\\circ) = 2 \\times 6 = \\mathbf{12}$.",
      "trap": "Watch for $\\vec{a}\\perp\\vec{b}$ and $\\vec{a}\\perp\\vec{c}$ — it forces $\\vec{a} \\parallel (\\vec{b}\\times\\vec{c})$ immediately!"
    },
    {
      "id": "math-25-106",
      "type": "problem",
      "subtopic": "Vector Triple Product Expansion",
      "q": "**[JEE Practice]** If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors such that $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = \\frac{1}{2}\\vec{b}$ and $\\vec{b}, \\vec{c}$ are non-parallel, find the angles $\\vec{a}$ makes with $\\vec{b}$ and $\\vec{c}$.",
      "a": "**Angle with $\\vec{b}$ is $90^\\circ$ ($\\frac{\\pi}{2}$); angle with $\\vec{c}$ is $60^\\circ$ ($\\frac{\\pi}{3}$).**\n- Expand via BAC–CAB: $(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c} = \\frac{1}{2}\\vec{b} + 0\\vec{c}$.\n- Since $\\vec{b}, \\vec{c}$ are non-parallel, equate coefficients: $\\vec{a}\\cdot\\vec{c} = \\frac{1}{2}$ ($60^\\circ$) and $\\vec{a}\\cdot\\vec{b} = 0$ ($90^\\circ$).",
      "trap": "Classic NCERT Exemplar & JEE Main favourite — non-parallelism lets you equate coefficients of $\\vec{b}$ and $\\vec{c}$ directly!"
    },
    {
      "id": "math-25-107",
      "type": "problem",
      "subtopic": "Maximum Value of a·x + b·y",
      "q": "**[JEE Practice]** If $\\vec{a} = \\hat{i}+\\hat{j}+\\hat{k}$ and $\\vec{b} = \\hat{j}-\\hat{k}$, find a vector $\\vec{c}$ such that $\\vec{a}\\times\\vec{c} = \\vec{b}$ and $\\vec{a}\\cdot\\vec{c} = 3$.",
      "a": "**$\\frac{5}{3}\\hat{i} + \\frac{2}{3}\\hat{j} + \\frac{2}{3}\\hat{k}$.**\n- Use Type 2 closed form $\\vec{c} = \\frac{(\\vec{a}\\cdot\\vec{c})\\vec{a} - \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$:\n  - $\\vec{a}\\times\\vec{b} = (-2, 1, 1)$, $|\\vec{a}|^2 = 3$.\n  - $\\vec{c} = \\frac{3(1,1,1) - (-2,1,1)}{3} = \\mathbf{\\frac{1}{3}(5, 2, 2)}$.",
      "trap": "Verify in 3 seconds: $\\vec{a}\\cdot\\vec{c} = \\frac{5+2+2}{3} = 3$ and $\\vec{a}\\times\\vec{c} = \\frac{1}{3}(0, 3, -3) = \\hat{j}-\\hat{k} = \\vec{b}$!"
    },
    {
      "id": "math-25-108",
      "type": "problem",
      "subtopic": "Vector Projection & Right Triangle",
      "q": "**[JEE Practice]** Show that the points $A(2,-1,1)$, $B(1,-3,-5)$, $C(3,-4,-4)$ form a **right-angled triangle** and find its area.",
      "a": "**Right-angled at $C$; Area $= \\frac{\\sqrt{210}}{2}$.**\n- $\\vec{AB} = (-1,-2,-6)$ ($|AB|^2 = 41$), $\\vec{BC} = (2,-1,1)$ ($|BC|^2 = 6$), $\\vec{CA} = (-1,3,5)$ ($|CA|^2 = 35$).\n- Check: $6 + 35 = 41 \\implies |BC|^2 + |CA|^2 = |AB|^2 \\implies \\angle C = 90^\\circ$.\n- Area $= \\frac{1}{2}|BC||CA| = \\frac{1}{2}\\sqrt{6}\\sqrt{35} = \\mathbf{\\frac{\\sqrt{210}}{2}}$.",
      "trap": "Checking Pythagoras ($a^2 + b^2 = c^2$) is faster than computing a cross product for area!"
    },
    {
      "id": "math-25-109",
      "type": "problem",
      "subtopic": "Shortest Distance & Parallel Lines",
      "q": "**[JEE Practice]** Find the distance between the parallel lines $\\vec{r} = (1,2,-4) + \\lambda(2,3,6)$ and $\\vec{r} = (3,3,-5) + \\mu(2,3,6)$.",
      "a": "**$\\frac{\\sqrt{293}}{7}$.**\n- $\\vec{a}_2 - \\vec{a}_1 = (2, 1, -1)$, $\\vec{b} = (2, 3, 6)$ ($|\\vec{b}| = 7$).\n- $(\\vec{a}_2-\\vec{a}_1)\\times\\vec{b} = (9, -14, 4) \\implies$ norm $= \\sqrt{81 + 196 + 16} = \\sqrt{293}$.\n- Distance $= \\mathbf{\\frac{\\sqrt{293}}{7}}$.",
      "trap": "Standard NCERT Ch. 11 / Vector Algebra classic — note $(2,3,6)$ has neat Pythagorean length $7$!"
    },
    {
      "id": "math-25-110",
      "type": "problem",
      "subtopic": "Unit Vector Coplanar Condition",
      "q": "**[JEE Practice]** Let $\\vec{a}, \\vec{b}$ be unit vectors with angle $\\theta$. If $\\hat{a} + 2\\hat{b}$ and $5\\hat{a} - 4\\hat{b}$ are **perpendicular**, find $\\theta$.",
      "a": "**$\\theta = 60^\\circ$ ($\\frac{\\pi}{3}$).**\n- $(\\hat{a}+2\\hat{b})\\cdot(5\\hat{a}-4\\hat{b}) = 5 + 6\\cos\\theta - 8 = 0 \\implies 6\\cos\\theta = 3 \\implies \\cos\\theta = \\frac{1}{2} \\implies \\theta = \\mathbf{60^\\circ}$.",
      "trap": "Check: $5(1) + (10 - 4)\\cos\\theta - 8(1) = 0$ — quick mental expansion!"
    },
    {
      "id": "math-25-111",
      "type": "problem",
      "subtopic": "Sum of Projections on Coordinate Axes",
      "q": "**[JEE Practice]** If a vector $\\vec{v}$ makes angles $\\alpha, \\beta, \\gamma$ with the $x, y, z$ axes, express $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma$ and $\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma$.",
      "a": "- $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 3 - (\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma) = 3 - 1 = \\mathbf{2}$.\n- $\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = 2(\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma) - 3 = 2 - 3 = \\mathbf{-1}$.",
      "trap": "Direct 5-second MCQ identity — never re-derive from scratch in the exam!"
    },
    {
      "id": "math-25-112",
      "type": "concept",
      "subtopic": "Master Revision Summary",
      "q": "List the **6 highest-frequency JEE Main 2024–2026 Vector Algebra tricks**.",
      "a": "1. **Type 1 Equation:** $\\vec{r}\\times\\vec{a} = \\vec{b}\\times\\vec{a} \\implies \\vec{r} = \\vec{b} + t\\vec{a}$, then dot to find $t$.\n2. **Type 2 Equation:** $\\vec{a}\\times\\vec{r} = \\vec{b}$ with $\\vec{a}\\cdot\\vec{r} = k \\implies \\vec{r} = \\frac{k\\vec{a} - \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$.\n3. **Orthogonal Decomposition:** $\\vec{v} = \\vec{v}_\\parallel + \\vec{v}_\\perp$ with $|\\vec{v}_\\parallel|^2 + |\\vec{v}_\\perp|^2 = |\\vec{v}|^2$; unit vector in plane of $\\vec{a},\\vec{b}$ and $\\perp\\vec{a}$ is along $\\vec{b} - \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|^2}\\vec{a}$.\n4. **Unit Vector Bound:** $|\\hat{a}-\\hat{b}|^2 + |\\hat{b}-\\hat{c}|^2 + |\\hat{c}-\\hat{a}|^2 = 9 \\iff \\hat{a}+\\hat{b}+\\hat{c} = \\vec{0}$.\n5. **Areas:** Parallelogram sides $= |\\vec{a}\\times\\vec{b}|$; diagonals $= \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$; trirectangular tetrahedron $\\Delta_{BCD}^2 = \\sum\\Delta_i^2$.\n6. **Triangle Centres:** Euler line $\\vec{H} = 3\\vec{G} - 2\\vec{O}$; internal bisector divides opposite side in ratio $|OA|:|OB|$; $\\sum |AG|^2 = \\frac{1}{3}(a^2+b^2+c^2)$.",
      "trap": "Master these 6 identities and you can clear almost every JEE Main Vector Algebra question in under 90 seconds!"
    }
  ]
});
