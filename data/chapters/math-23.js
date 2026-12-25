window.JEE_REGISTER_CHAPTER({
  "id": "math-23",
  "subject": "Mathematics",
  "name": "Area Under Curves",
  "class": "12",
  "section": "Integral Calculus",
  "priority": "High",
  "weightage": 2.5,
  "upgraded": true,
  "books": "NCERT -> Arihant Integral Calc -> PYQs",
  "strategy": "Always sketch curves roughly first, find exact intersection points, and choose dx vs dy strip to minimize splits.",
  "cards": [
    {
      "id": "math-23-001",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "diagram",
      "q": "When should you use a **vertical strip ($dx$)** versus a **horizontal strip ($dy$)** to compute area between two curves?",
      "a": "- **Vertical strip ($dx$):** $A = \\int_a^b (y_{\\text{top}} - y_{\\text{bottom}})\\,dx$. Best when both curves are given as $y = f(x)$ and top/bottom boundaries don't split into multiple pieces.\n- **Horizontal strip ($dy$):** $A = \\int_c^d (x_{\\text{right}} - x_{\\text{left}})\\,dy$. Best whenever curves are naturally $x = g(y)$ (e.g., $y^2 = 4ax$, $x(1+y^2)=1$), avoiding ugly square roots and $\\pm$ branches!",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"20\" y1=\"120\" x2=\"165\" y2=\"120\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"132\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <path d=\"M45,95 Q95,18 150,78\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/>\n  <path d=\"M45,95 Q95,112 150,78\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/>\n  <rect x=\"88\" y=\"49\" width=\"12\" height=\"53\" fill=\"#10b981\" fill-opacity=\"0.35\" stroke=\"#10b981\" stroke-width=\"1.3\"/>\n  <text x=\"95\" y=\"138\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Vertical Strip (dx)</text>\n  <text x=\"95\" y=\"34\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">∫(y_top - y_bot) dx</text>\n\n  <line x1=\"195\" y1=\"120\" x2=\"345\" y2=\"120\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <line x1=\"210\" y1=\"15\" x2=\"210\" y2=\"132\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <path d=\"M225,108 Q255,65 225,24\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/>\n  <line x1=\"225\" y1=\"108\" x2=\"325\" y2=\"24\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/>\n  <rect x=\"242\" y=\"60\" width=\"43\" height=\"11\" fill=\"#a855f7\" fill-opacity=\"0.35\" stroke=\"#a855f7\" stroke-width=\"1.3\"/>\n  <text x=\"275\" y=\"138\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Horizontal Strip (dy)</text>\n  <text x=\"275\" y=\"18\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">∫(x_right - x_left) dy</text>\n</svg>"
    },
    {
      "id": "math-23-002",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "diagram",
      "q": "State the two highest-ROI JEE Main **parabola area shortcuts**: (1) Quadratic Cap Formula and (2) Two Orthogonal Parabolas.",
      "a": "1. **Quadratic Cap Shortcut:** If the integrand between a parabola and a line (or two parabolas) is $k(x-\\alpha)(\\beta-x)$ on $[\\alpha, \\beta]$, then:\n   $$A = \\frac{k(\\beta - \\alpha)^3}{6}$$\n   In particular, for $y^2 = 4ax$ and $y = mx$: $A = \\dfrac{8a^2}{3m^3}$.\n2. **Two Orthogonal Parabolas:** $y^2 = 4ax$ and $x^2 = 4by$ enclose:\n   $$A = \\frac{16ab}{3}$$ (exact $\\frac{1}{3}$ of the bounding rectangle of area $16ab$).",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"25\" y1=\"122\" x2=\"170\" y2=\"122\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <line x1=\"40\" y1=\"18\" x2=\"40\" y2=\"135\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <path d=\"M40,122 Q55,48 135,34 Q122,108 40,122 Z\" fill=\"#10b981\" fill-opacity=\"0.25\" stroke=\"none\"/>\n  <path d=\"M40,122 Q55,48 155,30\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/>\n  <path d=\"M40,122 Q122,108 140,22\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/>\n  <circle cx=\"135\" cy=\"34\" r=\"3\" fill=\"#ef4444\"/>\n  <text x=\"95\" y=\"84\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">16ab / 3</text>\n  <text x=\"95\" y=\"140\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">y²=4ax &amp; x²=4by</text>\n\n  <line x1=\"195\" y1=\"122\" x2=\"345\" y2=\"122\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <path d=\"M215,105 Q270,12 325,105 Z\" fill=\"#38bdf8\" fill-opacity=\"0.22\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/>\n  <line x1=\"215\" y1=\"105\" x2=\"325\" y2=\"105\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n  <text x=\"270\" y=\"84\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">k(β − α)³ / 6</text>\n  <text x=\"270\" y=\"140\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Quadratic Cap Shortcut</text>\n</svg>"
    },
    {
      "id": "math-23-003",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "formula",
      "q": "State **Archimedes' Parabolic Segment Theorem** and how it gives the area between a parabola and any chord $PQ$ in seconds.",
      "a": "The area enclosed by a parabola and any chord $PQ$ is:\n$$A_{\\text{segment}} = \\frac{4}{3} \\, \\text{Area}(\\triangle PQR)$$\nwhere $R$ is the point on the parabola whose tangent is parallel to $PQ$ (its $x$-coordinate for $y=ax^2+bx+c$ is simply the midpoint $\\frac{x_P + x_Q}{2}$).",
      "tags": [
        "formula",
        "shortcut"
      ]
    },
    {
      "id": "math-23-004",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "diagram",
      "q": "State the **Circular Segment**, **Quarter-Circle**, and **Ellipse** area shortcuts that save minutes of trig-substitution in JEE Main.",
      "a": "- **Minor circular segment** (radius $r$, central angle $\\theta$ in radians): $A = \\dfrac{r^2}{2}(\\theta - \\sin\\theta)$.\n- **Quarter-circle integral (on sight!):** $\\int_0^r \\sqrt{r^2 - x^2}\\,dx = \\dfrac{\\pi r^2}{4}$.\n- **Ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$:** Total area $= \\pi ab$; one quadrant $= \\dfrac{\\pi ab}{4}$.",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg viewBox=\"0 0 410 150\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <circle cx=\"90\" cy=\"75\" r=\"50\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <path d=\"M90,75 L125,40 A50,50 0 0,1 125,110 Z\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/>\n  <path d=\"M125,40 A50,50 0 0,1 125,110 Z\" fill=\"#10b981\" fill-opacity=\"0.38\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <line x1=\"125\" y1=\"40\" x2=\"125\" y2=\"110\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n  <text x=\"103\" y=\"79\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.85\">θ</text>\n  <text x=\"275\" y=\"48\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Circular Segment Formula</text>\n  <text x=\"275\" y=\"72\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">A_minor = ½ r² (θ − sin θ)</text>\n  <text x=\"275\" y=\"94\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Quarter circle: ∫₀ʳ √(r²−x²) dx = πr²/4</text>\n  <text x=\"275\" y=\"116\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Ellipse: πab</text>\n</svg>"
    },
    {
      "id": "math-23-005",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "formula",
      "q": "State the exact antiderivative of $\\sqrt{a^2 - x^2}$ and $\\sqrt{x^2 - a^2}$ (needed for circle, ellipse, and hyperbola areas).",
      "a": "- $\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\left(\\dfrac{x}{a}\\right) + C$\n- $\\int \\sqrt{x^2 - a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 - a^2} - \\dfrac{a^2}{2}\\ln\\left|x + \\sqrt{x^2 - a^2}\\right| + C$",
      "tags": [
        "formula",
        "ncert"
      ]
    },
    {
      "id": "math-23-006",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "formula",
      "q": "What is the area of the diamond (rhombus) $|ax| + |by| \\le c$ ($a, b, c > 0$)?",
      "a": "The vertices are $(\\pm c/a, 0)$ and $(0, \\pm c/b)$, so the diagonals have lengths $d_1 = \\frac{2c}{a}$ and $d_2 = \\frac{2c}{b}$:\n$$A = \\frac{1}{2} d_1 d_2 = \\frac{2c^2}{ab}$$\nExample: $|x| + |y| \\le 1$ has area $2$.",
      "tags": [
        "formula",
        "shortcut"
      ]
    },
    {
      "id": "math-23-007",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "formula",
      "q": "What is the area of one arch of $y = \\sin x$ or $y = \\cos x$, and the general arch of $y = A\\sin(kx)$?",
      "a": "- One arch of $y = \\sin x$ on $[0, \\pi]$: $\\int_0^\\pi \\sin x\\,dx = 2$.\n- Half arch on $[0, \\pi/2]$: $1$.\n- One arch of $y = A\\sin(kx)$ on $[0, \\pi/k]$: $\\dfrac{2|A|}{|k|}$.",
      "tags": [
        "formula",
        "shortcut"
      ]
    },
    {
      "id": "math-23-008",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "concept",
      "q": "How does **shifting the origin** (translation $u = x - h, v = y - k$) simplify Area Under Curves problems?",
      "a": "Area is **invariant under translation**! Whenever two curves share a vertex or symmetry center $(h, k)$ — e.g., $y = (x-2)^2$ and $y^2 = -8(x-2)$ — shifting $u = x - 2$ converts them immediately to $y = u^2$ and $y^2 = -8u$, eliminating messy binomial expansions.",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-23-009",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "concept",
      "q": "How do you expand the inequality $|A| \\le B$ cleanly without drawing errors?",
      "a": "$$|A| \\le B \\iff B \\ge 0 \\quad \\text{AND} \\quad -B \\le A \\le B$$\nExample: $|x - y| \\le y \\iff y \\ge 0$ and $-y \\le x - y \\le y \\iff 0 \\le x \\le 2y$. Never forget the hidden condition $B \\ge 0$!",
      "tags": [
        "concept",
        "trap"
      ]
    },
    {
      "id": "math-23-010",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "trap",
      "q": "Signed Integral vs. Geometric Area Trap: Why is $\\int_0^{2\\pi} \\sin x\\,dx = 0$ NOT the area bounded by $y = \\sin x$ and the $x$-axis on $[0, 2\\pi]$?",
      "a": "Definite integrals count area below the $x$-axis as **negative**. Geometric area is always $\\int_a^b |f(x)|\\,dx$: split at every root where $f(x) = 0$ and take absolute values. For $\\sin x$ on $[0, 2\\pi]$, area $= 2 + 2 = 4$.",
      "tags": [
        "trap",
        "ncert"
      ]
    },
    {
      "id": "math-23-011",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "trap",
      "q": "Symmetry Trap: What is the #1 arithmetic error students make when using even symmetry ($A = 2\\int_0^a \\dots$)?",
      "a": "Forgetting to **multiply by 2** at the final step! JEE Main MCQ options routinely include the un-doubled half-area (e.g., $\\frac{\\pi}{4} - \\frac{1}{6}$ alongside the true answer $\\frac{\\pi}{2} - \\frac{1}{3}$). Always write $A = 2 A_+$ on the first line.",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "math-23-012",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "concept",
      "q": "If $y = f(x)$ is strictly increasing with $f(a) = c, f(b) = d$, what is the geometric identity linking $\\int_a^b f(x)\\,dx$ and $\\int_c^d f^{-1}(y)\\,dy$?",
      "a": "$$\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b f(b) - a f(a)$$\nGeometrically, the two areas partition the L-shaped region between the big rectangle $b f(b)$ and small rectangle $a f(a)$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-23-013",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "concept",
      "q": "How do you quickly verify which curve is on **top** ($y_{\\text{top}}$) or on the **right** ($x_{\\text{right}}$) between two intersection points?",
      "a": "Plug in a single **interior test point** (e.g., the midpoint between intersections) into both equations! Do not guess from a rough hand sketch.",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-23-014",
      "subtopic": "Core Formulas, Strip Choice & Shortcuts",
      "type": "trap",
      "q": "Extra-Boundary Trap: In set-builder regions like $\\{(x,y): 0 \\le y \\le 2|x|+1, 0 \\le y \\le x^2+1, |x| \\le 3\\}$, why must you check EVERY inequality?",
      "a": "Students often stop integrating at the curve intersection ($x = 2$) and ignore $|x| \\le 3$ (which extends the region to $x=3$), OR fail to check whether a horizontal cap like $y \\le 7$ actually slices the lens. Read every inequality in the set before setting limits.",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "math-23-015",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area of the region $\\{(x, y): x^2 - 8x \\le y \\le -x\\}$.",
      "a": "Intersection: $x^2 - 8x = -x \\implies x(x - 7) = 0 \\implies x = 0, 7$.\nIntegrand is $(-x) - (x^2 - 8x) = 7x - x^2 = 1 \\cdot x(7 - x)$.\nBy the quadratic cap shortcut $\\frac{k(\\beta - \\alpha)^3}{6}$:\n$$A = \\frac{1 \\cdot (7 - 0)^3}{6} = \\frac{343}{6}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 6 Apr 2026 S2"
    },
    {
      "id": "math-23-016",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area (in sq. units) of the region $\\{(x, y): y^2 \\le 2x \\text{ and } y \\ge 4x - 1\\}$.",
      "a": "Rewrite in $y$: $\\dfrac{y^2}{2} \\le x \\le \\dfrac{y+1}{4}$.\nIntersection: $2y^2 = y + 1 \\implies (2y+1)(y-1) = 0 \\implies y = -\\frac{1}{2}, 1$.\nIntegrand $= \\frac{y+1}{4} - \\frac{y^2}{2} = \\frac{1}{2}(1-y)(y + \\frac{1}{2})$.\nUsing $\\frac{k(y_2 - y_1)^3}{6}$ with $k = \\frac{1}{2}, y_2 - y_1 = \\frac{3}{2}$:\n$$A = \\frac{1}{2} \\cdot \\frac{(3/2)^3}{6} = \\frac{27}{96} = \\frac{9}{32}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2024"
    },
    {
      "id": "math-23-017",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "If the area bounded by $y = 4 - \\dfrac{x^2}{4}$ and $y = \\dfrac{x - 4}{2}$ is $\\alpha$, find $6\\alpha$.",
      "a": "Intersection: $4 - \\frac{x^2}{4} = \\frac{x-4}{2} \\implies x^2 + 2x - 24 = 0 \\implies (x+6)(x-4) = 0 \\implies x = -6, 4$.\nIntegrand $= 6 - \\frac{x}{2} - \\frac{x^2}{4} = \\frac{1}{4}(4 - x)(x + 6)$.\nBy the shortcut ($k = \\frac{1}{4}, \\beta - \\alpha = 10$):\n$$\\alpha = \\frac{1}{4} \\cdot \\frac{10^3}{6} = \\frac{125}{3} \\implies 6\\alpha = 250$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 7 Apr 2025 S1"
    },
    {
      "id": "math-23-018",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area bounded by the parabola $y^2 = 4(x - 2)$ and the line $y = 2x - 8$.",
      "a": "Rewrite in $y$: parabola $x = \\frac{y^2}{4} + 2$, line $x = \\frac{y+8}{2}$.\nIntersection: $y^2 - 2y - 8 = 0 \\implies y = -2, 4$.\nIntegrand $= \\frac{1}{4}(4 - y)(y + 2)$.\nBy the shortcut ($k = \\frac{1}{4}, \\Delta y = 6$):\n$$A = \\frac{1}{4} \\cdot \\frac{6^3}{6} = \\frac{36}{4} = 9$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-019",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Let the line $x = -1$ divide the area of $\\{(x, y): 1 + x^2 \\le y \\le 3 - x\\}$ in the ratio $m : n$ ($\\gcd(m,n)=1$). Find $m + n$.",
      "a": "Intersection: $1 + x^2 = 3 - x \\implies x^2 + x - 2 = 0 \\implies x = -2, 1$.\n- Left piece ($[-2, -1]$): $A_1 = \\int_{-2}^{-1} (2 - x - x^2)\\,dx = \\left[2x - \\frac{x^2}{2} - \\frac{x^3}{3}\\right]_{-2}^{-1} = \\frac{7}{6}$.\n- Total area: $\\frac{1 \\cdot 3^3}{6} = \\frac{9}{2} = \\frac{27}{6}$, so right piece $A_2 = \\frac{20}{6} = \\frac{10}{3}$.\n- Ratio $A_1 : A_2 = 7 : 20 \\implies m + n = 27$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 22 Jan 2026 S1"
    },
    {
      "id": "math-23-020",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area enclosed by the curves $xy + 4y = 16$ and $x + y = 6$.",
      "a": "Rewrite as $y = \\dfrac{16}{x+4}$ and $y = 6 - x$.\nIntersection: $(6-x)(x+4) = 16 \\implies x^2 - 2x - 8 = 0 \\implies x = -2, 4$.\nLine is above hyperbola on $[-2, 4]$:\n$$A = \\int_{-2}^{4} \\left(6 - x - \\frac{16}{x+4}\\right)dx = \\left[6x - \\frac{x^2}{2} - 16\\ln|x+4|\\right]_{-2}^{4}$$\n$$= (24 - 8 - 16\\ln 8) - (-12 - 2 - 16\\ln 2) = 30 - 32\\ln 2$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 1 Feb 2024 S1"
    },
    {
      "id": "math-23-021",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area of the region enclosed by $(y - 2)^2 = x - 1$, the line $x - 2y + 4 = 0$, and the positive coordinate axes.",
      "a": "The line $x = 2y - 4$ touches the parabola $x = (y-2)^2 + 1$ at $(2, 3)$ and hits the $y$-axis at $(0, 2)$. The parabola hits the $x$-axis at $(5, 0)$.\nIntegrate in $y$:\n- For $0 \\le y \\le 2$: $x$ runs from $0$ to $(y-2)^2 + 1 \\implies \\int_0^2 ((y-2)^2+1)\\,dy = \\frac{8}{3} + 2 = \\frac{14}{3}$.\n- For $2 \\le y \\le 3$: $x$ runs from $2y-4$ to $(y-2)^2+1 \\implies \\int_2^3 (y-3)^2\\,dy = \\frac{1}{3}$.\nTotal area $= \\frac{14}{3} + \\frac{1}{3} = 5$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 30 Jan 2024"
    },
    {
      "id": "math-23-022",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "If the area of $\\{(x, y): 1 - 2x \\le y \\le 4 - x^2, x \\ge 0, y \\ge 0\\}$ is $\\alpha/\\beta$ ($\\gcd(\\alpha,\\beta)=1$), find $\\alpha + \\beta$.",
      "a": "On $[0, 2]$, top is $4 - x^2$ and bottom is $\\max(1 - 2x, 0)$: equals $1 - 2x$ on $[0, \\frac{1}{2}]$ and $0$ on $[\\frac{1}{2}, 2]$.\n$$A = \\int_0^2 (4 - x^2)\\,dx - \\int_0^{1/2} (1 - 2x)\\,dx = \\left(8 - \\frac{8}{3}\\right) - \\frac{1}{4} = \\frac{16}{3} - \\frac{1}{4} = \\frac{61}{12}$$\nThus $\\alpha = 61, \\beta = 12 \\implies \\alpha + \\beta = 73$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 21 Jan 2026 S2"
    },
    {
      "id": "math-23-023",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "A line through $A(-2, 0)$ touches the parabola $y^2 = x - 2$ at $B$ in the first quadrant. Find the area bounded by line $AB$, the parabola, and the $x$-axis.",
      "a": "Tangent to $y^2 = x - 2$ at $(2+t^2, t)$ is $ty = \\frac{1}{2}(x - 2 + t^2)$. Passing through $(-2, 0)$ gives $0 = -4 + t^2 \\implies t = 2$, so $B = (6, 2)$ and line $AB$ is $y = \\frac{x+2}{4}$.\nArea $= \\text{Area}(\\triangle) - \\int_2^6 \\sqrt{x-2}\\,dx$:\n$$A = \\frac{1}{2}(8)(2) - \\left[\\frac{2}{3}(x-2)^{3/2}\\right]_2^6 = 8 - \\frac{16}{3} = \\frac{8}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2025 S2"
    },
    {
      "id": "math-23-024",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area $A$ of the bounded region $\\{(x, y): 0 \\le 9x \\le y^2, y \\ge 3x - 6\\}$, and compute $6A$.",
      "a": "The line $y = 3x - 6$ meets $y^2 = 9x$ at $(1, -3)$ and $(4, 6)$. Above $y = 3\\sqrt{x}$ the region $y^2 \\ge 9x$ is unbounded; the only **bounded** piece is cut off by $x = 0$ in Q4 ($0 \\le x \\le 1$), where $3x - 6 \\le y \\le -3\\sqrt{x}$:\n$$A = \\int_0^1 (-3\\sqrt{x} - (3x - 6))\\,dx = \\left[-2x^{3/2} - \\frac{3x^2}{2} + 6x\\right]_0^1 = -2 - \\frac{3}{2} + 6 = \\frac{5}{2}$$\nHence $6A = 15$.",
      "tags": [
        "pyq",
        "numerical",
        "trap"
      ],
      "pyq": "JEE Main 8 Apr 2025 S2"
    },
    {
      "id": "math-23-025",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area of the region $\\{(x, y): 0 \\le y \\le 6 - x, y^2 \\ge 4x - 3, x \\ge 0\\}$.",
      "a": "Line $x = 6 - y$ meets parabola $x = \\frac{y^2 + 3}{4}$ at $y^2 + 4y - 21 = 0 \\implies y = 3$ (for $y \\ge 0$).\nIntegrate in $y$:\n- For $0 \\le y \\le 3$: $0 \\le x \\le \\frac{y^2+3}{4} \\implies \\int_0^3 \\frac{y^2+3}{4}\\,dy = \\frac{9 + 9}{4} = \\frac{9}{2}$.\n- For $3 \\le y \\le 6$: $0 \\le x \\le 6 - y \\implies \\frac{1}{2}(3)(3) = \\frac{9}{2}$.\nTotal area $= \\frac{9}{2} + \\frac{9}{2} = 9$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 6 Apr 2026 S1"
    },
    {
      "id": "math-23-026",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "If the area bounded by the hyperbola $16x^2 - 9y^2 = 144$ and the line $8x - 3y = 24$ is $A$, find $3(A + 6\\ln 3)$.",
      "a": "Hyperbola: $y = \\frac{4}{3}\\sqrt{x^2 - 9}$; Line: $y = \\frac{8x - 24}{3}$.\nIntersections: $16x^2 - (8x-24)^2 = 144 \\implies x = 3, 5$.\n$$A = \\int_3^5 \\left(\\frac{4}{3}\\sqrt{x^2 - 9} - \\frac{8x - 24}{3}\\right)dx$$\nUsing $\\int_3^5 \\sqrt{x^2 - 9}\\,dx = 10 - \\frac{9}{2}\\ln 3$, and triangle under line $= \\frac{1}{2}(2)(\\frac{16}{3}) = \\frac{16}{3}$:\n$$A = \\frac{4}{3}\\left(10 - \\frac{9}{2}\\ln 3\\right) - \\frac{16}{3} = 8 - 6\\ln 3 \\implies 3(A + 6\\ln 3) = 24$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 2 Apr 2026 S2"
    },
    {
      "id": "math-23-027",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area of the region $R = \\{(x, y): xy \\le 27, 1 \\le y \\le x^2\\}$.",
      "a": "Curves $y = x^2$ and $y = \\frac{27}{x}$ meet at $x^3 = 27 \\implies (3, 9)$. Also $y = \\frac{27}{x}$ meets $y = 1$ at $x = 27$, and $y = x^2$ meets $y = 1$ at $x = 1$.\n$$A = \\int_1^3 (x^2 - 1)\\,dx + \\int_3^{27} \\left(\\frac{27}{x} - 1\\right)dx$$\n$$= \\left(\\frac{26}{3} - 2\\right) + (27\\ln 9 - 24) = \\frac{20}{3} + 54\\ln 3 - 24 = 54\\ln 3 - \\frac{52}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 5 Apr 2026 S1"
    },
    {
      "id": "math-23-028",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Points $O(0,0), P(a, a^2), Q(-b, b^2)$ ($a,b>0$) lie on $y=x^2$. Let $S_1$ be the area between chord $PQ$ and the parabola, and $S_2 = \\text{Area}(\\triangle OPQ)$. If $\\min(S_1/S_2) = m/n$ (coprime), find $m + n$.",
      "a": "- By the quadratic cap shortcut: $S_1 = \\dfrac{(a - (-b))^3}{6} = \\dfrac{(a+b)^3}{6}$.\n- Triangle area via determinant: $S_2 = \\dfrac{1}{2}|a b^2 - (-b)a^2| = \\dfrac{ab(a+b)}{2}$.\n- Ratio: $\\dfrac{S_1}{S_2} = \\dfrac{(a+b)^2}{3ab} \\ge \\dfrac{4ab}{3ab} = \\dfrac{4}{3}$ (by AM–GM, equality at $a=b$).\n- Thus $m=4, n=3 \\implies m+n = 7$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 1 Feb 2024 S2"
    },
    {
      "id": "math-23-029",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Let $A$ be the area enclosed by $y = 3x$, $2y = 27 - 3x$, and $y = 3x - x\\sqrt{x}$. Find $10A$.",
      "a": "Intersections: $y=3x$ meets $y = \\frac{27-3x}{2}$ at $(3, 9)$; $y = 3x - x^{3/2}$ meets $y = \\frac{27-3x}{2}$ at $(9, 0)$.\n$$A = \\int_0^3 x^{3/2}\\,dx + \\int_3^9 \\left(\\frac{27}{2} - \\frac{9x}{2} + x^{3/2}\\right)dx = \\frac{81}{5} \\implies 10A = 162$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 6 Apr 2024 S1"
    },
    {
      "id": "math-23-030",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area of the region bounded by $x(1 + y^2) = 1$ and $y^2 = 2x$.",
      "a": "Both curves are $x = f(y)$ and symmetric about the $x$-axis!\nIntersection: $\\frac{1}{1+y^2} = \\frac{y^2}{2} \\implies y^4 + y^2 - 2 = 0 \\implies y^2 = 1 \\implies y = \\pm 1$.\n$$A = 2\\int_0^1 \\left(\\frac{1}{1+y^2} - \\frac{y^2}{2}\\right)dy = 2\\left[\\tan^{-1}y - \\frac{y^3}{6}\\right]_0^1 = 2\\left(\\frac{\\pi}{4} - \\frac{1}{6}\\right) = \\frac{\\pi}{2} - \\frac{1}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 28 Jan 2025 S2"
    },
    {
      "id": "math-23-031",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Let $A_1$ be the Q1 area bounded by $y = x^2+2, x+y=8, x=0$, and $A_2$ be the Q1 area bounded by $y=x^2+2, y^2=x, x=2, x=0$. Find $A_1 - A_2$.",
      "a": "$y = x^2+2$ meets $y = 8-x$ at $x = 2$.\n- $A_1 = \\int_0^2 (6 - x - x^2)\\,dx = 12 - 2 - \\frac{8}{3} = \\frac{22}{3}$.\n- $A_2 = \\int_0^2 (x^2 + 2 - \\sqrt{x})\\,dx = \\frac{8}{3} + 4 - \\frac{4\\sqrt{2}}{3} = \\frac{20}{3} - \\frac{4\\sqrt{2}}{3}$.\n- $A_1 - A_2 = \\dfrac{2}{3} + \\dfrac{4\\sqrt{2}}{3} = \\dfrac{2}{3}(2\\sqrt{2} + 1)$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 24 Jan 2026 S1"
    },
    {
      "id": "math-23-032",
      "subtopic": "Area Involving Line & Curve",
      "type": "problem",
      "q": "Find the area enclosed by the curves $y = 4x - x^2$ and $3y = (x - 4)^2$.",
      "a": "Intersection: $3(4x - x^2) = x^2 - 8x + 16 \\implies 4x^2 - 20x + 16 = 0 \\implies x = 1, 4$.\nIntegrand $= 4x - x^2 - \\frac{(x-4)^2}{3} = \\frac{4}{3}(x-1)(4-x)$.\nBy the quadratic cap shortcut ($k = \\frac{4}{3}, \\beta - \\alpha = 3$):\n$$A = \\frac{4}{3} \\cdot \\frac{3^3}{6} = 6$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 31 Jan 2024 S2"
    },
    {
      "id": "math-23-033",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "diagram",
      "q": "Find the area bounded by the curves $y = |x^2 - 1|$ and $y = 1$.",
      "a": "Split at $x^2 - 1 = 0 \\implies x = \\pm 1$: $y = 1 - x^2$ on $[-1, 1]$ and $y = x^2 - 1$ for $|x| \\ge 1$.\nMeets $y = 1$ at $x = \\pm\\sqrt{2}$. By even symmetry:\n$$A = 2\\left[\\int_0^1 (1 - (1-x^2))\\,dx + \\int_1^{\\sqrt{2}} (1 - (x^2-1))\\,dx\\right]$$\n$$= 2\\left[\\frac{1}{3} + \\left(2\\sqrt{2} - \\frac{2\\sqrt{2}}{3} - 2 + \\frac{1}{3}\\right)\\right] = \\frac{8}{3}(\\sqrt{2} - 1)$$",
      "tags": [
        "numerical",
        "high-yield"
      ],
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"20\" y1=\"115\" x2=\"340\" y2=\"115\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <line x1=\"180\" y1=\"15\" x2=\"180\" y2=\"135\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <path d=\"M85,35 L130,115 Q180,35 230,115 L275,35\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.3\"/>\n  <line x1=\"75\" y1=\"55\" x2=\"285\" y2=\"55\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n  <path d=\"M97,55 L130,115 Q180,35 230,115 L263,55 Z\" fill=\"#10b981\" fill-opacity=\"0.2\"/>\n  <text x=\"180\" y=\"28\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">y = |x² − 1|  bounded by  y = 1</text>\n  <text x=\"130\" y=\"130\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">x = −1</text>\n  <text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">x = +1</text>\n  <text x=\"295\" y=\"58\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"#f59e0b\">y = 1</text>\n</svg>"
    },
    {
      "id": "math-23-034",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area of the region $\\{(x, y): |x - y| \\le y \\le 4\\sqrt{x}\\}$.",
      "a": "Expand $|x - y| \\le y$: $y \\ge 0$ AND $-y \\le x - y \\le y \\implies 0 \\le x \\le 2y$.\nAlso $y \\le 4\\sqrt{x} \\implies x \\ge \\dfrac{y^2}{16}$.\nIntersections: $\\frac{y^2}{16} = 2y \\implies y = 0, 32$.\nIntegrate in $y$:\n$$A = \\int_0^{32} \\left(2y - \\frac{y^2}{16}\\right)dy = \\frac{1}{16} \\cdot \\frac{32^3}{6} = \\frac{1024}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 3 Apr 2025 S2"
    },
    {
      "id": "math-23-035",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "If the area of $\\{(x, y): 0 \\le y \\le \\min(2x, 6x - x^2)\\}$ is $A$, find $12A$.",
      "a": "Compare $2x$ and $6x - x^2$: they meet at $x = 0, 4$.\n- On $[0, 4]$: $\\min = 2x$.\n- On $[4, 6]$: $\\min = 6x - x^2$ (hits $0$ at $x = 6$).\n$$A = \\int_0^4 2x\\,dx + \\int_4^6 (6x - x^2)\\,dx = 16 + \\left[3x^2 - \\frac{x^3}{3}\\right]_4^6 = 16 + \\frac{28}{3} = \\frac{76}{3}$$\nHence $12A = 304$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 27 Jan 2024 S2"
    },
    {
      "id": "math-23-036",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area enclosed between the curves $y = x|x|$ and $y = x - |x|$.",
      "a": "Split on the sign of $x$:\n- For $x \\ge 0$: $y = x^2$ and $y = 0$ (meet only at $0$, no enclosed area).\n- For $x < 0$: $y = -x^2$ and $y = 2x$, meeting at $x = -2, 0$.\n$$A = \\int_{-2}^0 (-x^2 - 2x)\\,dx = \\frac{1 \\cdot 2^3}{6} = \\frac{4}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 5 Apr 2024 S2"
    },
    {
      "id": "math-23-037",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area of the region $\\{(x, y): x^2 + 4x + 2 \\le y \\le |x + 2|\\}$.",
      "a": "Shift $u = x + 2$: the parabola becomes $y = u^2 - 2$ and the top is $y = |u|$.\nIntersection: $u^2 - 2 = |u| \\implies |u| = 2 \\implies u = \\pm 2$.\nBy even symmetry in $u$:\n$$A = 2\\int_0^2 (u - (u^2 - 2))\\,du = 2\\left[\\frac{u^2}{2} - \\frac{u^3}{3} + 2u\\right]_0^2 = 2\\left(2 - \\frac{8}{3} + 4\\right) = \\frac{20}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 24 Jan 2025 S1"
    },
    {
      "id": "math-23-038",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area of the region $\\{(x, y): 0 \\le y \\le 2|x| + 1, 0 \\le y \\le x^2 + 1, |x| \\le 3\\}$.",
      "a": "Even symmetry about the $y$-axis! For $x \\ge 0$, compare $2x+1$ vs $x^2+1$ (meet at $x = 2$):\n- On $[0, 2]$: $x^2 + 1$ is lower.\n- On $[2, 3]$: $2x + 1$ is lower.\n$$A = 2\\left[\\int_0^2 (x^2 + 1)\\,dx + \\int_2^3 (2x + 1)\\,dx\\right] = 2\\left(\\frac{14}{3} + 6\\right) = \\frac{64}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 28 Jan 2025 S1"
    },
    {
      "id": "math-23-039",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "If the area of $\\{(x, y): |4 - x^2| \\le y \\le x^2, y \\le 4, x \\ge 0\\}$ is $\\frac{80\\sqrt{2}}{\\alpha} - \\beta$ ($\\alpha, \\beta \\in \\mathbb{N}$), find $\\alpha + \\beta$.",
      "a": "Lower curve meets $x^2$ at $4 - x^2 = x^2 \\implies x = \\sqrt{2}$. Upper curve $x^2$ hits cap $y = 4$ at $x = 2$; lower curve $x^2 - 4$ hits $y = 4$ at $x = 2\\sqrt{2}$.\n$$A = \\int_{\\sqrt{2}}^2 (x^2 - (4 - x^2))\\,dx + \\int_2^{2\\sqrt{2}} (4 - (x^2 - 4))\\,dx$$\n$$= \\frac{40\\sqrt{2}}{3} - 16 = \\frac{80\\sqrt{2}}{6} - 16 \\implies \\alpha = 6, \\beta = 16 \\implies \\alpha + \\beta = 22$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 2 Apr 2025 S1"
    },
    {
      "id": "math-23-040",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area bounded by $y = \\max\\{|x|, x|x - 2|\\}$, the $x$-axis, and $x = -2, x = 4$.",
      "a": "Identify the larger curve on each sub-interval:\n- $[-2, 0]$: $-x \\implies \\int_{-2}^0 (-x)\\,dx = 2$.\n- $[0, 1]$: $x(2-x) = 2x - x^2 \\implies \\frac{2}{3}$.\n- $[1, 3]$: $x \\implies \\frac{9-1}{2} = 4$.\n- $[3, 4]$: $x(x-2) = x^2 - 2x \\implies \\frac{64-27}{3} - (16-9) = \\frac{16}{3}$.\nTotal area $= 2 + \\frac{2}{3} + 4 + \\frac{16}{3} = 12$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 3 Apr 2025 S1"
    },
    {
      "id": "math-23-041",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "If the area of $\\{(x, y): |x - 5| \\le y \\le 4\\sqrt{x}\\}$ is $A$, find $3A$.",
      "a": "Intersection: $|x - 5| = 4\\sqrt{x}$ gives $x = 1$ (for $x<5$: $5-x=4\\sqrt{x}$) and $x = 25$ (for $x>5$: $x-5=4\\sqrt{x}$).\n$$A = \\int_1^{25} 4\\sqrt{x}\\,dx - \\int_1^5 (5-x)\\,dx - \\int_5^{25} (x-5)\\,dx$$\n$$= \\frac{8}{3}(125 - 1) - 8 - 200 = \\frac{992}{3} - 208 = \\frac{368}{3} \\implies 3A = 368$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2025 S1"
    },
    {
      "id": "math-23-042",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "If the area of $\\{(x, y): 1 + x^2 \\le y \\le \\min(x+7, 11-3x)\\}$ is $A$, find $3A$.",
      "a": "Lines $x+7$ and $11-3x$ meet at $x = 1$. Parabola $1+x^2$ meets $x+7$ at $x = -2$ and meets $11-3x$ at $x = 2$.\n$$A = \\int_{-2}^1 (6 + x - x^2)\\,dx + \\int_1^2 (10 - 3x - x^2)\\,dx = \\frac{27}{2} + \\frac{19}{6} = \\frac{50}{3}$$\nHence $3A = 50$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 7 Apr 2025 S2"
    },
    {
      "id": "math-23-043",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Let $A$ be the area of $\\{(x, y): 2y \\le x^2 + 3, y + |x| \\le 3, y \\ge |x - 1|\\}$. Find $6A$.",
      "a": "Top is $\\frac{x^2+3}{2}$ on $[-1, 1]$ and $3 - x$ on $[1, 2]$; bottom is $|x - 1|$ on $[-1, 2]$:\n$$A = \\int_{-1}^1 \\left(\\frac{x^2+3}{2} - (1-x)\\right)dx + \\int_1^2 ((3-x) - (x-1))\\,dx$$\n$$= \\int_{-1}^1 \\frac{(x+1)^2}{2}\\,dx + \\int_1^2 (4 - 2x)\\,dx = \\frac{4}{3} + 1 = \\frac{7}{3} \\implies 6A = 14$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2025 S1"
    },
    {
      "id": "math-23-044",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Let $A$ be the area enclosed by $y = \\min\\{\\sin x, \\cos x\\}$ and the $x$-axis on $[-\\pi, \\pi]$. Find $A^2$.",
      "a": "$\\sin x = \\cos x$ at $x = -\\frac{3\\pi}{4}$ and $\\frac{\\pi}{4}$:\n- On $[-\\pi, -\\frac{3\\pi}{4}]$: $\\cos x \\le 0 \\implies$ area $= 1 - \\frac{1}{\\sqrt{2}}$.\n- On $[-\\frac{3\\pi}{4}, \\frac{\\pi}{4}]$: $\\sin x$ (crosses $0$ at $0$) $\\implies$ area $= (1 + \\frac{1}{\\sqrt{2}}) + (1 - \\frac{1}{\\sqrt{2}}) = 2$.\n- On $[\\frac{\\pi}{4}, \\pi]$: $\\cos x$ (crosses $0$ at $\\frac{\\pi}{2}$) $\\implies$ area $= (1 - \\frac{1}{\\sqrt{2}}) + 1 = 2 - \\frac{1}{\\sqrt{2}}$? Wait — recheck $[-\\pi, -3\\pi/4]$: $\\int_{-\\pi}^{-3\\pi/4} (-\\cos x)\\,dx = \\frac{1}{\\sqrt{2}}$, so total $A = \\frac{1}{\\sqrt{2}} + 2 + (2 - \\frac{1}{\\sqrt{2}}) = 4 \\implies A^2 = 16$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 8 Apr 2024 S1"
    },
    {
      "id": "math-23-045",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Let $A$ be the area bounded by $y = \\max\\{\\sin x, \\cos x\\}$, $x = 0$, $x = \\frac{3\\pi}{2}$, and the $x$-axis. Find $A + A^2$.",
      "a": "Split at $\\frac{\\pi}{4}$ and $\\frac{5\\pi}{4}$ (and zero at $\\pi$):\n- $[0, \\frac{\\pi}{4}]$: $\\cos x \\implies \\frac{1}{\\sqrt{2}}$.\n- $[\\frac{\\pi}{4}, \\pi]$: $\\sin x \\implies 1 + \\frac{1}{\\sqrt{2}}$.\n- $[\\pi, \\frac{5\\pi}{4}]$: $|\\sin x| \\implies 1 - \\frac{1}{\\sqrt{2}}$.\n- $[\\frac{5\\pi}{4}, \\frac{3\\pi}{2}]$: $|\\cos x| \\implies 1 - \\frac{1}{\\sqrt{2}}$.\nSum $= 3 \\implies A + A^2 = 3 + 9 = 12$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 23 Jan 2026 S1"
    },
    {
      "id": "math-23-046",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area of the region $\\{(x, y): y \\le \\pi - |x|, y \\le |x\\sin x|, y \\ge 0\\}$.",
      "a": "Even symmetry! On $[0, \\pi]$, compare $x\\sin x$ and $\\pi - x$: they meet at $x = \\frac{\\pi}{2}$ (since $\\frac{\\pi}{2} \\cdot 1 = \\pi - \\frac{\\pi}{2}$).\n- $[0, \\frac{\\pi}{2}]$: $x\\sin x$ is smaller $\\implies \\int_0^{\\pi/2} x\\sin x\\,dx = [-x\\cos x + \\sin x]_0^{\\pi/2} = 1$.\n- $[\\frac{\\pi}{2}, \\pi]$: $\\pi - x$ is smaller $\\implies$ triangle area $= \\frac{1}{2}(\\frac{\\pi}{2})^2 = \\frac{\\pi^2}{8}$.\nDouble it: $A = 2\\left(1 + \\dfrac{\\pi^2}{8}\\right) = 2 + \\dfrac{\\pi^2}{4}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2026 S1"
    },
    {
      "id": "math-23-047",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area enclosed by $y = e^x$, $y = |e^x - 1|$, and the $y$-axis.",
      "a": "For $x \\le 0$, $e^x \\le 1$, so $|e^x - 1| = 1 - e^x$.\nIntersection: $e^x = 1 - e^x \\implies e^x = \\frac{1}{2} \\implies x = -\\ln 2$.\nOn $[-\\ln 2, 0]$, $e^x \\ge 1 - e^x$:\n$$A = \\int_{-\\ln 2}^0 (2e^x - 1)\\,dx = [2e^x - x]_{-\\ln 2}^0 = 2 - (1 + \\ln 2) = 1 - \\ln 2$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 24 Jan 2025 S2"
    },
    {
      "id": "math-23-048",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "If the area of $\\{(x, y): -1 \\le x \\le 1, 0 \\le y \\le a + e^{|x|} - e^{-x}, a > 0\\}$ is $\\dfrac{e^2 + 8e + 1}{e}$, find $a$.",
      "a": "Integrate term-by-term on $[-1, 1]$:\n- $\\int_{-1}^1 a\\,dx = 2a$\n- $\\int_{-1}^1 e^{|x|}\\,dx = 2\\int_0^1 e^x\\,dx = 2(e - 1)$\n- $-\\int_{-1}^1 e^{-x}\\,dx = [e^{-x}]_{-1}^1 = e^{-1} - e$\nSum $= 2a + e - 2 + e^{-1}$. Equating to $e + 8 + e^{-1}$ gives $2a - 2 = 8 \\implies a = 5$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 23 Jan 2025 S2"
    },
    {
      "id": "math-23-049",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area of $\\{(x, y): y^2 \\le 4x, x < 4, xy(x-1)(x-2)(x-3)(x-4) > 0, x \\ne 3\\}$.",
      "a": "For every $x \\in (0, 4) \\setminus \\{1, 2, 3\\}$, the product $x(x-1)(x-2)(x-3)(x-4)$ is non-zero with a fixed sign, so the inequality holds for **either** $y > 0$ **or** $y < 0$ (never both!). Thus at every $x$, **exactly half** of the symmetric vertical strip $[-2\\sqrt{x}, 2\\sqrt{x}]$ is included:\n$$A = \\int_0^4 2\\sqrt{x}\\,dx = \\left[\\frac{4}{3}x^{3/2}\\right]_0^4 = \\frac{32}{3}$$",
      "tags": [
        "pyq",
        "numerical",
        "shortcut"
      ],
      "pyq": "JEE Main 31 Jan 2024 S1"
    },
    {
      "id": "math-23-050",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "concept",
      "q": "How do you find the area enclosed by $|x - h| + |y - k| = c$?",
      "a": "It is a tilted square (rhombus) centered at $(h, k)$ with half-diagonals $c$ and $c$, so its area is simply $2c^2$ (independent of $h, k$).",
      "tags": [
        "formula",
        "shortcut"
      ]
    },
    {
      "id": "math-23-051",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "problem",
      "q": "Find the area bounded by $y = |x - 1| + |x - 2|$ and $y = 3$.",
      "a": "On $[1, 2]$, $y = 1$ (flat bottom of width $1$). For $x > 2$, $y = 2x - 3$ hits $y=3$ at $x = 3$; for $x < 1$, $y = 3 - 2x$ hits $y = 3$ at $x = 0$.\nThis is a **trapezium** of height $h = 3 - 1 = 2$, top base $b_1 = 3 - 0 = 3$, and bottom base $b_2 = 2 - 1 = 1$:\n$$A = \\frac{1}{2}(3 + 1)(2) = 4$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-052",
      "subtopic": "Area Involving Modulus, Max & Min",
      "type": "trap",
      "q": "Exam Trap in $y = |x^2 - a^2|$: What is the critical split point when integrating $|x^2 - a^2|$?",
      "a": "Always split at the roots $x = \\pm a$! On $[-a, a]$, $|x^2 - a^2| = a^2 - x^2$; outside, it is $x^2 - a^2$. Never drop the absolute value bars without splitting at every zero of the inside expression.",
      "tags": [
        "trap",
        "concept"
      ]
    },
    {
      "id": "math-23-053",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Find the area enclosed by the two parabolas $y = x^2 - 5x$ and $y = 7x - x^2$.",
      "a": "Intersection: $x^2 - 5x = 7x - x^2 \\implies 2x^2 - 12x = 0 \\implies x = 0, 6$.\nIntegrand $= (7x - x^2) - (x^2 - 5x) = 2x(6 - x)$.\nBy the quadratic cap shortcut ($k = 2, \\beta - \\alpha = 6$):\n$$A = \\frac{2 \\cdot 6^3}{6} = 72$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 5 Apr 2024 S1"
    },
    {
      "id": "math-23-054",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Find the area enclosed by $y = x^2 - 4x + 4$ and $y^2 = 16 - 8x$.",
      "a": "Both share the vertex $(2, 0)$: $y = (x-2)^2$ and $y^2 = 8(2 - x)$.\nSet $t = 2 - x$: curves become $y = t^2$ and $y = \\sqrt{8t}$, meeting at $t = 0, 2$ ($t^4 = 8t$).\n$$A = \\int_0^2 (\\sqrt{8t} - t^2)\\,dt = \\frac{16}{3} - \\frac{8}{3} = \\frac{8}{3}$$\n(Or by the two-parabola shortcut $16ab/3$ with $4a = 8 \\Rightarrow a=2$, $4b = 1 \\Rightarrow b=\\frac{1}{4}$: $\\frac{16(2)(1/4)}{3} = \\frac{8}{3}$!)",
      "tags": [
        "pyq",
        "numerical",
        "shortcut"
      ],
      "pyq": "JEE Main 22 Jan 2025 S2"
    },
    {
      "id": "math-23-055",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Find the area of the region bounded by $x + 3y^2 = 0$ and $x + 4y^2 = 1$.",
      "a": "Rewrite as $x = -3y^2$ and $x = 1 - 4y^2$.\nIntersection: $-3y^2 = 1 - 4y^2 \\implies y^2 = 1 \\implies y = \\pm 1$.\n$$A = \\int_{-1}^1 ((1 - 4y^2) - (-3y^2))\\,dy = \\int_{-1}^1 (1 - y^2)\\,dy = \\frac{1 \\cdot 2^3}{6} = \\frac{4}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2026 S2"
    },
    {
      "id": "math-23-056",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Find the area of the capped parabolic lens $\\{(x, y): x^2 \\le y \\le 8 - x^2, y \\le 7\\}$.",
      "a": "The two parabolas meet at $x = \\pm 2$ (top of lens is $y = 8 > 7$, so the line $y = 7$ cuts the **upper** parabola at $8 - x^2 = 7 \\implies x = \\pm 1$).\nBy symmetry about the $y$-axis:\n$$A = 2\\left[\\int_0^1 (7 - x^2)\\,dx + \\int_1^2 ((8 - x^2) - x^2)\\,dx\\right]$$\n$$= 2\\left(\\frac{20}{3} + \\frac{10}{3}\\right) = 20$$",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-23-057",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Find the sum of squares of all possible values of $k$ for which the area bounded by $2y^2 = kx$ and $ky^2 = 2(y - x)$ is maximum.",
      "a": "Rewrite in $y$: $x_1 = \\frac{2y^2}{k}$ and $x_2 = y - \\frac{ky^2}{2}$.\nIntersection: $y = 0$ and $y_0 = \\dfrac{2k}{k^2 + 4}$.\nBy the quadratic cap shortcut with leading coeff $\\frac{k^2 + 4}{2k}$:\n$$A(k) = \\frac{1}{6} \\cdot \\frac{k^2+4}{2k} \\cdot \\left(\\frac{2k}{k^2+4}\\right)^3 = \\frac{2k^2}{3(k^2 + 4)^2}$$\nBy AM–GM, $k^2 + 4 \\ge 4|k|$ with equality at $k^2 = 4 \\implies k = \\pm 2$. Sum of squares $= 4 + 4 = 8$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 1 Feb 2024 S2"
    },
    {
      "id": "math-23-058",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Let the area of $\\{(x, y): x - 2y + 4 \\ge 0, x + 2y^2 \\ge 0, x + 4y^2 \\le 8, y \\ge 0\\}$ be $m/n$ (coprime). Find $m + n$.",
      "a": "Rewrite in $y \\ge 0$: upper bound $x \\le 8 - 4y^2$; lower bound $x \\ge \\max(-2y^2, 2y - 4)$.\n$-2y^2 = 2y - 4 \\implies y = 1$; $8 - 4y^2 = 2y - 4 \\implies y = \\frac{3}{2}$.\n$$A = \\int_0^1 (8 - 2y^2)\\,dy + \\int_1^{3/2} (12 - 2y - 4y^2)\\,dy = \\frac{22}{3} + \\frac{19}{12} = \\frac{107}{12}$$\nHence $m + n = 107 + 12 = 119$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 27 Jan 2024 S1"
    },
    {
      "id": "math-23-059",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Using the standard shortcut, find the area enclosed by $y^2 = 8x$ and $x^2 = 12y$.",
      "a": "Here $4a = 8 \\implies a = 2$ and $4b = 12 \\implies b = 3$.\n$$A = \\frac{16ab}{3} = \\frac{16(2)(3)}{3} = 32$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-060",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "A parabola $y = ax^2$ ($a>0$) and $x = by^2$ ($b>0$) enclose an area of $12$ sq. units. Find the product $ab$.",
      "a": "Rewrite as $x^2 = \\frac{1}{a}y$ ($4B = \\frac{1}{a}$) and $y^2 = \\frac{1}{b}x$ ($4A = \\frac{1}{b}$).\nArea $= \\dfrac{16AB}{3} = \\dfrac{1}{3ab} = 12 \\implies ab = \\dfrac{1}{36}$.",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-061",
      "subtopic": "Area Involving Two Parabolas",
      "type": "concept",
      "q": "Why is the area between $y^2 = 4ax$ and $x^2 = 4by$ always equal to **one-third** of the bounding rectangle?",
      "a": "The intersection is at $(4a^{1/3}b^{2/3}, 4a^{2/3}b^{1/3})$, giving a rectangle of area $16ab$. Each parabola cuts off $\\frac{1}{3}$ of that rectangle on its outer side (since $\\int_0^1 x^2 dx = \\frac{1}{3}$), leaving $1 - \\frac{1}{3} - \\frac{1}{3} = \\frac{1}{3}$ in the middle: $\\dfrac{16ab}{3}$!",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-23-062",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "Find the area enclosed by $y = 2x^2$ and $y = x^2 + 4$.",
      "a": "Intersection: $2x^2 = x^2 + 4 \\implies x = \\pm 2$.\nIntegrand $= 4 - x^2 = 1 \\cdot (2-x)(x+2)$.\nBy the quadratic cap shortcut ($k = 1, \\Delta x = 4$):\n$$A = \\frac{1 \\cdot 4^3}{6} = \\frac{32}{3}$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-063",
      "subtopic": "Area Involving Two Parabolas",
      "type": "problem",
      "q": "The curves $y = x^2$ and $y = \\beta x^3$ ($\\beta > 0$) enclose area $\\frac{5}{32}$. Find $30\\beta^3$.",
      "a": "Intersection: $x^2 = \\beta x^3 \\implies x = 0, \\frac{1}{\\beta}$.\n$$A = \\int_0^{1/\\beta} (x^2 - \\beta x^3)\\,dx = \\frac{1}{3\\beta^3} - \\frac{1}{4\\beta^3} = \\frac{1}{12\\beta^3}$$\nSetting $\\dfrac{1}{12\\beta^3} = \\dfrac{5}{32} \\implies \\beta^3 = \\dfrac{8}{15} \\implies 30\\beta^3 = 16$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 5 Apr 2026 S2"
    },
    {
      "id": "math-23-064",
      "subtopic": "Area Involving Two Parabolas",
      "type": "trap",
      "q": "Lens-Cap Trap: In $\\{(x, y): x^2 \\le y \\le 8 - x^2, y \\le 7\\}$, why is solving $x^2 = 7$ wrong?",
      "a": "Inside the lens between $y = x^2$ and $y = 8 - x^2$, the lower parabola $y = x^2$ only reaches $y = 4$ (at $x = \\pm 2$). Thus $y = 7$ cuts the **upper** parabola $8 - x^2$ at $x = \\pm 1$, NOT the lower parabola!",
      "tags": [
        "trap",
        "concept"
      ]
    },
    {
      "id": "math-23-065",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Find the area of the region inside the circle $(x - 2\\sqrt{3})^2 + y^2 = 12$ and outside the parabola $y^2 = 2\\sqrt{3}\\,x$.",
      "a": "Circle has center $(2\\sqrt{3}, 0)$, radius $r = 2\\sqrt{3}$, area $= 12\\pi$.\nCurves meet at $(0, 0)$ and $(2\\sqrt{3}, \\pm 2\\sqrt{3})$.\nArea inside BOTH:\n$$A_{\\text{both}} = 2\\int_0^{2\\sqrt{3}} \\left(2\\sqrt{3} + \\sqrt{12 - y^2} - \\frac{y^2}{2\\sqrt{3}}\\right)dy = 2(12 + 3\\pi - 4) = 6\\pi + 16$$\nRequired area $= 12\\pi - (6\\pi + 16) = 6\\pi - 16$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 22 Jan 2025 S1"
    },
    {
      "id": "math-23-066",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Find the area inside the ellipse $x^2 + 4y^2 = 4$ and outside the region bounded by $y = |x| - 1$ and $y = 1 - |x|$.",
      "a": "- Ellipse $\\frac{x^2}{4} + \\frac{y^2}{1} = 1$ has $a = 2, b = 1 \\implies$ Area $= \\pi ab = 2\\pi$.\n- Curves $y = |x| - 1$ and $y = 1 - |x|$ form the rhombus $|x| + |y| \\le 1$ (diagonals $2$ and $2$) $\\implies$ Area $= \\frac{1}{2}(2)(2) = 2$.\n- Required area $= 2\\pi - 2 = 2(\\pi - 1)$.",
      "tags": [
        "pyq",
        "numerical",
        "shortcut"
      ],
      "pyq": "JEE Main 21 Jan 2026 S1"
    },
    {
      "id": "math-23-067",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Find the area of the region $A = \\{(x, y): 4x^2 + y^2 \\le 8 \\text{ and } y^2 \\le 4x\\}$.",
      "a": "Ellipse $4x^2 + y^2 = 8$ meets parabola $y^2 = 4x$ at $4x^2 + 4x = 8 \\implies x = 1, y = \\pm 2$.\nBy symmetry about the $x$-axis:\n$$A = 2\\left[\\int_0^1 2\\sqrt{x}\\,dx + \\int_1^{\\sqrt{2}} 2\\sqrt{2 - x^2}\\,dx\\right] = 2\\left[\\frac{4}{3} + \\left(\\frac{\\pi}{2} - 1\\right)\\right] = \\pi + \\frac{2}{3}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 22 Jan 2026 S2"
    },
    {
      "id": "math-23-068",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "The parabola $y^2 = 4x$ divides the circle $x^2 + y^2 = 5$ into two parts. Find the area of the smaller part.",
      "a": "Intersection: $x^2 + 4x = 5 \\implies x = 1, y = \\pm 2$.\nSmaller part lies inside the parabola ($x$ from $y^2/4$ to $\\sqrt{5-y^2}$):\n$$A = 2\\int_0^2 \\left(\\sqrt{5 - y^2} - \\frac{y^2}{4}\\right)dy$$\n$$= 2\\left[\\left(1 + \\frac{5}{2}\\sin^{-1}\\frac{2}{\\sqrt{5}}\\right) - \\frac{2}{3}\\right] = \\frac{2}{3} + 5\\sin^{-1}\\left(\\frac{2}{\\sqrt{5}}\\right)$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 9 Apr 2024 S1"
    },
    {
      "id": "math-23-069",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Find the area of the ellipse $x^2 + 3y^2 = 18$ in the **first quadrant** below the line $y = x$.",
      "a": "Ellipse $\\frac{x^2}{18} + \\frac{y^2}{6} = 1$ ($a = 3\\sqrt{2}, b = \\sqrt{6}$). Line $y = x$ meets it at $4x^2 = 18 \\implies x = \\frac{3}{\\sqrt{2}}$.\n$$A = \\int_0^{3/\\sqrt{2}} x\\,dx + \\frac{1}{\\sqrt{3}}\\int_{3/\\sqrt{2}}^{3\\sqrt{2}} \\sqrt{18 - x^2}\\,dx = \\frac{9}{4} + \\left(\\sqrt{3}\\pi - \\frac{9}{4}\\right) = \\sqrt{3}\\pi$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 9 Apr 2024 S2"
    },
    {
      "id": "math-23-070",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Let $\\alpha$ be the area enclosed between $|y| = 1 - x^2$ and $x^2 + y^2 = 1$. If $9\\alpha = \\beta\\pi + \\gamma$ ($\\beta, \\gamma \\in \\mathbb{Z}$), find $|\\beta - \\gamma|$.",
      "a": "Curves meet at $(\\pm 1, 0)$ and $(0, \\pm 1)$. By 4-fold symmetry:\n$$\\alpha = 4\\int_0^1 \\left(\\sqrt{1 - x^2} - (1 - x^2)\\right)dx = 4\\left(\\frac{\\pi}{4} - \\frac{2}{3}\\right) = \\pi - \\frac{8}{3}$$\nMultiply by $9$: $9\\alpha = 9\\pi - 24 \\implies \\beta = 9, \\gamma = -24 \\implies |\\beta - \\gamma| = 33$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2025 S2"
    },
    {
      "id": "math-23-071",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "If the area of the **larger** portion bounded between $x^2 + y^2 = 25$ and $y = |x - 1|$ is $\\frac{1}{4}(b\\pi + c)$ ($b, c \\in \\mathbb{N}$), find $b + c$.",
      "a": "$y = |x - 1|$ meets $x^2 + y^2 = 25$ at $P(4, 3)$ and $Q(-3, 4)$. Note $OP \\perp OQ$ (since $4(-3) + 3(4) = 0$!), so $\\angle POQ = \\frac{\\pi}{2}$!\n- Circular segment on chord $PQ$: $\\frac{1}{4}(25\\pi) - \\frac{1}{2}(25) = \\frac{25\\pi}{4} - \\frac{25}{2}$.\n- Triangle with vertex $(1, 0)$: $\\text{Area}(\\triangle) = \\frac{1}{2}|(4-1)(4) - (-3-1)(3)| = 12$.\n- Smaller part $= \\frac{25\\pi}{4} - \\frac{1}{2} \\implies$ Larger part $= 25\\pi - \\left(\\frac{25\\pi}{4} - \\frac{1}{2}\\right) = \\frac{75\\pi + 2}{4} \\implies b + c = 77$.",
      "tags": [
        "pyq",
        "numerical",
        "shortcut"
      ],
      "pyq": "JEE Main 23 Jan 2025 S1"
    },
    {
      "id": "math-23-072",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "The part of $x^2 + y^2 = 169$ below $5x - y = 13$ has area $\\frac{\\pi\\alpha}{2\\beta} - \\frac{65}{2} + \\frac{\\alpha}{\\beta}\\sin^{-1}(\\frac{12}{13})$ (coprime $\\alpha, \\beta$). Find $\\alpha + \\beta$.",
      "a": "Line $5x - y = 13$ meets the circle ($r = 13$) at $(0, -13)$ and $(5, 12)$.\nIntegrating or using sector geometry gives the minor segment area:\n$$A = \\frac{169\\pi}{4} - \\frac{65}{2} + \\frac{169}{2}\\sin^{-1}\\left(\\frac{12}{13}\\right)$$\nMatching $\\frac{\\pi\\alpha}{2\\beta}$ and $\\frac{\\alpha}{\\beta}$ gives $\\alpha = 169, \\beta = 2 \\implies \\alpha + \\beta = 171$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2024 S1"
    },
    {
      "id": "math-23-073",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Find the area of the smaller region bounded by the circle $x^2 + y^2 = 4$ and the line $x + y = 2$.",
      "a": "The line meets the circle at $(2, 0)$ and $(0, 2)$, subtending a central angle $\\theta = \\frac{\\pi}{2}$ at the origin ($r = 2$).\nBy the circular segment shortcut:\n$$A = \\frac{r^2}{2}(\\theta - \\sin\\theta) = \\frac{4}{2}\\left(\\frac{\\pi}{2} - 1\\right) = \\pi - 2$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-074",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Find the area of the region inside both circles $x^2 + y^2 = 4$ and $(x - 2)^2 + y^2 = 4$.",
      "a": "Both circles have radius $r = 2$ and pass through each other's centers! Their common chord subtends $\\theta = \\frac{2\\pi}{3}$ ($120^\\circ$) at each center.\nArea $= 2 \\times$ minor segment:\n$$A = 2 \\cdot \\frac{2^2}{2}\\left(\\frac{2\\pi}{3} - \\sin\\frac{2\\pi}{3}\\right) = 4\\left(\\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) = \\frac{8\\pi}{3} - 2\\sqrt{3}$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-075",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "problem",
      "q": "Find the area enclosed by the ellipse $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$ and the line $\\dfrac{x}{3} + \\dfrac{y}{2} = 1$ (smaller part).",
      "a": "Shrink the $x$-axis by $3$ and $y$-axis by $2$: the ellipse becomes the unit circle $X^2 + Y^2 = 1$ and the line becomes $X + Y = 1$, with area scaling factor $ab = 3 \\times 2 = 6$!\nUnit-circle minor segment $= \\frac{\\pi}{4} - \\frac{1}{2}$, so:\n$$A = 6\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\right) = \\frac{3\\pi}{2} - 3$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-076",
      "subtopic": "Area Involving Circle, Ellipse & Conics",
      "type": "concept",
      "q": "Affine Scaling Trick for Ellipses: How do you convert ANY ellipse + line area problem into a trivial circle problem?",
      "a": "Substitute $x = aX, y = bY$. The ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ becomes the **unit circle** $X^2 + Y^2 = 1$, lines remain lines, and every area scales by exactly **$ab$** ($dx\\,dy = ab\\,dX\\,dY$)!",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-23-077",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Consider $R = \\{(x, y): x \\le y \\le 9 - \\frac{11}{3}x^2, x \\ge 0\\}$. Find the area of the **largest rectangle** with sides parallel to the axes inscribed in $R$.",
      "a": "For maximum area, left side sits at $x = 0$, right side at $x = b > 0$, bottom at $y = b$, and top at $y = 9 - \\frac{11}{3}b^2$:\n$$A(b) = b\\left(9 - b - \\frac{11}{3}b^2\\right) = 9b - b^2 - \\frac{11}{3}b^3$$\nSet $A'(b) = 9 - 2b - 11b^2 = 0 \\implies (11b - 9)(b + 1) = 0 \\implies b = \\frac{9}{11}$.\n$$A_{\\max} = \\frac{9}{11}\\left(9 - \\frac{9}{11} - \\frac{27}{11}\\right) = \\frac{9}{11} \\cdot \\frac{63}{11} = \\frac{567}{121}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 24 Jan 2025 S1"
    },
    {
      "id": "math-23-078",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Let $f: \\mathbb{R} \\to \\mathbb{R}$ satisfy $f(x+y)=f(x)f(y)$, $f'(0)=4a$, and $f''(x) - 3af'(x) - f(x) = 0$ ($a > 0$). Find the area of $\\{0 \\le y \\le f(ax), 0 \\le x \\le 2\\}$.",
      "a": "$f(x+y)=f(x)f(y) \\implies f(x) = e^{kx}$; $f'(0) = 4a \\implies k = 4a$.\nPlug into ODE: $(16a^2 - 12a^2 - 1)e^{4ax} = 0 \\implies 4a^2 = 1 \\implies a = \\frac{1}{2}$.\nThus $f(ax) = e^{4a^2 x} = e^x$, and:\n$$A = \\int_0^2 e^x\\,dx = e^2 - 1$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 22 Jan 2025 S1"
    },
    {
      "id": "math-23-079",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Let $f(x) = \\frac{x-1}{x+1}$ for $x > 1$, $f_{i+1}(x) = f(f_i(x))$, and $g(x) + f_{26}(x) = 0$. Find the area bounded by $y = g(x)$, $2y = 2x - 3$, $y = 0$, and $x = 4$.",
      "a": "Compute iterates: $f_2(x) = -\\frac{1}{x}$, $f_4(x) = x$ (period $4$!).\nSince $26 \\equiv 2 \\pmod 4$, $f_{26}(x) = -\\frac{1}{x} \\implies g(x) = \\frac{1}{x}$.\nLine $y = x - \\frac{3}{2}$ meets $y = 0$ at $x = \\frac{3}{2}$ and meets $y = \\frac{1}{x}$ at $(2, \\frac{1}{2})$:\n$$A = \\int_{3/2}^2 \\left(x - \\frac{3}{2}\\right)dx + \\int_2^4 \\frac{1}{x}\\,dx = \\frac{1}{8} + \\ln 2$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 8 Apr 2026 S2"
    },
    {
      "id": "math-23-080",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Find the area enclosed by the curve $y = \\ln x$, the $x$-axis, and the lines $x = \\frac{1}{e}$ and $x = e$.",
      "a": "$\\ln x$ crosses $0$ at $x = 1$ (negative on $[\\frac{1}{e}, 1]$, positive on $[1, e]$):\n$$A = \\int_{1/e}^1 (-\\ln x)\\,dx + \\int_1^e \\ln x\\,dx$$\nUsing $\\int \\ln x\\,dx = x\\ln x - x$:\n$$A = \\left[-x\\ln x + x\\right]_{1/e}^1 + \\left[x\\ln x - x\\right]_1^e = \\left(1 - \\frac{2}{e}\\right) + (0 - (-1)) = 2 - \\frac{2}{e}$$",
      "tags": [
        "numerical",
        "trap"
      ]
    },
    {
      "id": "math-23-081",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Find the area enclosed by the loop of the curve $y^2 = x^2(1 - x)$.",
      "a": "Real $y$ requires $x \\le 1$; the loop lies on $x \\in [0, 1]$ and is symmetric about the $x$-axis:\n$$A = 2\\int_0^1 x\\sqrt{1 - x}\\,dx$$\nSubstitute $t = 1 - x$: $A = 2\\int_0^1 (1 - t)t^{1/2}\\,dt = 2\\left(\\frac{2}{3} - \\frac{2}{5}\\right) = \\frac{8}{15}$.",
      "tags": [
        "numerical",
        "concept"
      ]
    },
    {
      "id": "math-23-082",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Find the area bounded by $y = x^3$, the $x$-axis, and the lines $x = -2$ and $x = 1$.",
      "a": "Split at $x = 0$ because $x^3 < 0$ for $x < 0$:\n$$A = \\int_{-2}^0 (-x^3)\\,dx + \\int_0^1 x^3\\,dx = \\frac{16}{4} + \\frac{1}{4} = \\frac{17}{4}$$",
      "tags": [
        "numerical",
        "trap"
      ]
    },
    {
      "id": "math-23-083",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Find the area bounded by $y = \\sin^{-1} x$, $y = \\cos^{-1} x$, and the $x$-axis.",
      "a": "$\\sin^{-1} x$ and $\\cos^{-1} x$ meet at $x = \\frac{1}{\\sqrt{2}}$ ($y = \\frac{\\pi}{4}$), and hit $y = 0$ at $x = 0$ and $x = 1$ respectively.\nIntegrate in $y$ (horizontal strip from $x = \\sin y$ to $x = \\cos y$ on $0 \\le y \\le \\frac{\\pi}{4}$):\n$$A = \\int_0^{\\pi/4} (\\cos y - \\sin y)\\,dy = [\\sin y + \\cos y]_0^{\\pi/4} = \\sqrt{2} - 1$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-23-084",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Find the area bounded by the astroid $x^{2/3} + y^{2/3} = a^{2/3}$ ($a > 0$).",
      "a": "Parametrize $x = a\\cos^3\\theta, y = a\\sin^3\\theta$ ($0 \\le \\theta \\le \\frac{\\pi}{2}$ in Q1):\n$$A = 4\\int_0^a y\\,dx = 4\\int_{\\pi/2}^0 (a\\sin^3\\theta)(-3a\\cos^2\\theta\\sin\\theta)\\,d\\theta = 12a^2\\int_0^{\\pi/2} \\sin^4\\theta\\cos^2\\theta\\,d\\theta$$\nBy Wallis's formula: $12a^2 \\cdot \\dfrac{3 \\cdot 1 \\cdot 1}{6 \\cdot 4 \\cdot 2} \\cdot \\dfrac{\\pi}{2} = \\dfrac{3\\pi a^2}{8}$.",
      "tags": [
        "formula",
        "numerical"
      ]
    },
    {
      "id": "math-23-085",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "concept",
      "q": "What is the **4-step checklist** for solving ANY curve-tracing Area Under Curves problem in JEE Main?",
      "a": "1. **Symmetry:** Even in $x$ ($y$-axis), even in $y$ ($x$-axis), or both (4-fold).\n2. **Intersections & Zeros:** Solve boundaries simultaneously AND check where curves cross axes.\n3. **Strip Choice:** Use $dy$ if curves are $x = f(y)$; use $dx$ if $y = f(x)$; use geometry (triangle/trapezium/sector) whenever possible.\n4. **Verify Inequalities:** Check every condition in $\\{(x, y): \\dots\\}$ (including hidden $B \\ge 0$ in $|A| \\le B$).",
      "tags": [
        "concept",
        "high-yield"
      ]
    },
    {
      "id": "math-23-086",
      "subtopic": "Curve Tracing & Multi-Concept Area Problems",
      "type": "problem",
      "q": "Find the area enclosed by $y = e^x$, $y = e^{-x}$, and the line $x = 1$.",
      "a": "Curves meet at $(0, 1)$; on $[0, 1]$, $e^x \\ge e^{-x}$:\n$$A = \\int_0^1 (e^x - e^{-x})\\,dx = [e^x + e^{-x}]_0^1 = (e + e^{-1}) - 2 = e + \\frac{1}{e} - 2$$",
      "tags": [
        "numerical",
        "ncert"
      ]
    }
  ]
});
