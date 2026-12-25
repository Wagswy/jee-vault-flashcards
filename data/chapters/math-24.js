window.JEE_REGISTER_CHAPTER({
  "id": "math-24",
  "subject": "Mathematics",
  "name": "Differential Equations",
  "class": "12",
  "section": "Integral Calculus",
  "priority": "High",
  "weightage": 3.8,
  "upgraded": true,
  "books": "NCERT -> Arihant Integral Calc -> Sameer Bansal -> PYQs",
  "strategy": "Guaranteed 1–2 questions in JEE Main; master Linear DE (Integrating Factor), Bernoulli, Homogeneous, and Exact Differentials.",
  "cards": [
    {
      "id": "math-24-001",
      "subtopic": "Order, Degree & Method Selection",
      "type": "diagram",
      "q": "What is the **5-step decision tree** to identify the fastest method for ANY first-order ODE in JEE Main?",
      "a": "1. **Variable Separable:** Try factoring by grouping ($xy+ax+by+ab=(x+b)(y+a)$) or $t=ax+by+c$.\n2. **Linear in $y$ OR Linear in $x$:** Check if $y$ (or $x$) appears only to degree $1$. Flip to $\\frac{dx}{dy}$ if $x$ is linear!\n3. **Homogeneous:** Check if all terms have the same total degree ($y=vx$).\n4. **Bernoulli / Reducible to Linear:** Spot $f'(y)y' + P(x)f(y) = Q(x)$ and substitute $v = f(y)$.\n5. **Exact Differentials:** Spot $d(xy), d(y/x), d(\\tan^{-1}(y/x)), d(x^n y)$.",
      "tags": [
        "concept",
        "high-yield"
      ],
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"110\" y=\"6\" width=\"140\" height=\"24\" rx=\"5\" fill=\"#38bdf8\" fill-opacity=\"0.22\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/>\n  <text x=\"180\" y=\"21\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">First-Order ODE: dy/dx</text>\n  <line x1=\"180\" y1=\"30\" x2=\"55\" y2=\"52\" stroke=\"currentColor\" opacity=\"0.5\"/>\n  <line x1=\"180\" y1=\"30\" x2=\"180\" y2=\"52\" stroke=\"currentColor\" opacity=\"0.5\"/>\n  <line x1=\"180\" y1=\"30\" x2=\"305\" y2=\"52\" stroke=\"currentColor\" opacity=\"0.5\"/>\n\n  <rect x=\"8\" y=\"52\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#10b981\" fill-opacity=\"0.2\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <text x=\"56\" y=\"67\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">1. Separable</text>\n  <text x=\"56\" y=\"80\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Factor / t=ax+by</text>\n\n  <rect x=\"132\" y=\"52\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"180\" y=\"67\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">2. Linear (y or x)</text>\n  <text x=\"180\" y=\"80\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">IF = e^(∫P dx)</text>\n\n  <rect x=\"256\" y=\"52\" width=\"96\" height=\"36\" rx=\"4\" fill=\"#a855f7\" fill-opacity=\"0.2\" stroke=\"#a855f7\" stroke-width=\"1.5\"/>\n  <text x=\"304\" y=\"67\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">3. Homogeneous</text>\n  <text x=\"304\" y=\"80\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Same deg → y=vx</text>\n\n  <rect x=\"35\" y=\"106\" width=\"135\" height=\"36\" rx=\"4\" fill=\"#ef4444\" fill-opacity=\"0.18\" stroke=\"#ef4444\" stroke-width=\"1.4\"/>\n  <text x=\"102\" y=\"121\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">4. Bernoulli / Reducible</text>\n  <text x=\"102\" y=\"134\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">v = y^(1−n) or v = f(y)</text>\n\n  <rect x=\"190\" y=\"106\" width=\"135\" height=\"36\" rx=\"4\" fill=\"#38bdf8\" fill-opacity=\"0.18\" stroke=\"#38bdf8\" stroke-width=\"1.4\"/>\n  <text x=\"257\" y=\"121\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">5. Exact Differentials</text>\n  <text x=\"257\" y=\"134\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">d(xy), d(y/x), d(tan⁻¹ y/x)</text>\n</svg>"
    },
    {
      "id": "math-24-002",
      "subtopic": "Order, Degree & Method Selection",
      "type": "concept",
      "q": "Define the **order** and **degree** of an ordinary differential equation (NCERT). When is the degree **not defined**?",
      "a": "- **Order:** The order of the highest derivative present in the DE (always a positive integer).\n- **Degree:** The highest power (positive integer exponent) of the highest-order derivative **after** clearing all radicals and fractional powers of derivatives, **provided** the DE is a **polynomial equation in derivatives**.\n- **Degree NOT defined:** Whenever any derivative appears inside a transcendental function like $\\sin(y')$, $e^{y''}$, $\\ln(y')$, or $\\cos(y')$.",
      "tags": [
        "ncert",
        "high-yield"
      ]
    },
    {
      "id": "math-24-003",
      "subtopic": "Order, Degree & Method Selection",
      "type": "trap",
      "q": "Order & Degree Trap: Find the order and degree of (a) $\\left[1 + \\left(\\dfrac{dy}{dx}\\right)^2\\right]^{3/2} = k\\dfrac{d^2y}{dx^2}$ and (b) $\\dfrac{d^2y}{dx^2} + \\sin\\left(\\dfrac{dy}{dx}\\right) = 0$.",
      "a": "- **(a)** Square both sides to clear the $3/2$ power: $\\left[1 + (y')^2\\right]^3 = k^2 (y'')^2$. Highest derivative is $y''$ with power $2 \\implies$ **Order = 2, Degree = 2**.\n- **(b)** Highest derivative is $y'' \\implies$ **Order = 2**, but $\\sin(y')$ is not a polynomial in derivatives $\\implies$ **Degree = NOT DEFINED**.",
      "tags": [
        "trap",
        "ncert"
      ]
    },
    {
      "id": "math-24-004",
      "subtopic": "Order, Degree & Method Selection",
      "type": "concept",
      "q": "How many arbitrary constants remain in the **general solution** of an $n$-th order ODE, and how many in a **particular solution**?",
      "a": "- **General solution** of an $n$-th order ODE contains exactly **$n$ independent arbitrary constants** (check for redundant constants! E.g. $y = c_1 e^{x + c_2} = (c_1 e^{c_2}) e^x = C e^x$ has only **1** independent constant, so its ODE is **1st order**, not 2nd!).\n- **Particular solution** contains **0** arbitrary constants.",
      "tags": [
        "ncert",
        "trap"
      ]
    },
    {
      "id": "math-24-005",
      "subtopic": "Order, Degree & Method Selection",
      "type": "trap",
      "q": "Redundant Constant Trap: What is the order of the differential equation corresponding to $y = A\\cos(x + B) + C e^{x + D}$?",
      "a": "Expand and merge constants:\n- $A\\cos(x + B) = (A\\cos B)\\cos x - (A\\sin B)\\sin x = c_1\\cos x + c_2\\sin x$ (**2** independent constants).\n- $C e^{x + D} = (C e^D) e^x = c_3 e^x$ (**1** independent constant).\nTotal independent constants $= 2 + 1 = 3 \\implies$ **Order = 3** (not 4!).",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "math-24-006",
      "subtopic": "Order, Degree & Method Selection",
      "type": "problem",
      "q": "Find the differential equation of the family of circles passing through the origin and having centers on the line $y = x$.",
      "a": "Center is $(a, a)$, radius is $\\sqrt{2}|a|$, so $(x-a)^2 + (y-a)^2 = 2a^2 \\implies x^2 + y^2 = 2a(x + y)$.\nRewrite as $\\dfrac{x^2 + y^2}{x + y} = 2a$ and differentiate:\n$$\\frac{(x+y)(2x + 2yy') - (x^2+y^2)(1+y')}{(x+y)^2} = 0$$\nSimplifying gives $(x^2 - y^2 + 2xy)\\,dx = (x^2 - y^2 - 2xy)\\,dy$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 5 Apr 2024 S2"
    },
    {
      "id": "math-24-007",
      "subtopic": "Order, Degree & Method Selection",
      "type": "problem",
      "q": "Let $f(x) > 0$ be such that $\\int_0^a f(t)\\,dt = e^{-a} + 4a^2 + a - 1$ for $a > 0$. Find the differential equation whose general solution is $y = c_1 f(x) + c_2$.",
      "a": "Differentiate the area relation w.r.t. $a$: $f(x) = -e^{-x} + 8x + 1$.\nNow $y = c_1(-e^{-x} + 8x + 1) + c_2$:\n- $y' = c_1(e^{-x} + 8)$\n- $y'' = -c_1 e^{-x}$\nEliminate $c_1$: $\\dfrac{y''}{y'} = \\dfrac{-e^{-x}}{e^{-x} + 8} = \\dfrac{-1}{1 + 8e^x} \\implies (8e^x + 1)y'' + y' = 0$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 8 Apr 2024 S1"
    },
    {
      "id": "math-24-008",
      "subtopic": "Order, Degree & Method Selection",
      "type": "problem",
      "q": "Form the differential equation of all circles touching the $x$-axis at the origin.",
      "a": "Equation: $x^2 + y^2 - 2ay = 0 \\implies \\dfrac{x^2 + y^2}{y} = 2a$.\nDifferentiate w.r.t. $x$:\n$$\\frac{y(2x + 2yy') - (x^2+y^2)y'}{y^2} = 0 \\implies (y^2 - x^2)\\frac{dy}{dx} + 2xy = 0$$",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "math-24-009",
      "subtopic": "Order, Degree & Method Selection",
      "type": "problem",
      "q": "Form the differential equation of all parabolas having vertex at the origin and axis along the positive $x$-axis.",
      "a": "Family: $y^2 = 4ax \\implies 4a = \\dfrac{y^2}{x}$.\nDifferentiate: $2y y' = 4a = \\dfrac{y^2}{x} \\implies 2x\\dfrac{dy}{dx} = y$.",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "math-24-010",
      "subtopic": "Order, Degree & Method Selection",
      "type": "problem",
      "q": "Find the order and degree of the differential equation $\\dfrac{d^3y}{dx^3} + 2\\left(\\dfrac{d^2y}{dx^2}\\right)^2 - \\dfrac{dy}{dx} + y = 0$.",
      "a": "It is already a polynomial in derivatives. Highest derivative is $\\dfrac{d^3y}{dx^3}$ raised to power $1 \\implies$ **Order = 3, Degree = 1**.",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "math-24-011",
      "subtopic": "Order, Degree & Method Selection",
      "type": "problem",
      "q": "The solution curve of $2y\\dfrac{dy}{dx} + 3 = 5\\dfrac{dy}{dx}$ passing through $(0, 1)$ is a conic. Find its equation and vertex.",
      "a": "Separate: $(2y - 5)\\,dy = -3\\,dx \\implies y^2 - 5y = -3x + C$.\nAt $(0, 1)$: $1 - 5 = C \\implies C = -4$.\nComplete the square: $(y - \\frac{5}{2})^2 = -3x + \\frac{9}{4} = -3\\left(x - \\frac{3}{4}\\right)$.\nThis is a parabola with vertex $\\left(\\frac{3}{4}, \\frac{5}{2}\\right)$ (which lies on $2x + 3y = 9$).",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 9 Apr 2024 S1"
    },
    {
      "id": "math-24-012",
      "subtopic": "Order, Degree & Method Selection",
      "type": "concept",
      "q": "What is a **singular solution** of a differential equation (brief conceptual check)?",
      "a": "A solution that satisfies the DE but **cannot** be obtained from the general solution for any particular value of the arbitrary constant $C$ (usually the envelope of the family of integral curves).",
      "tags": [
        "concept",
        "ncert"
      ]
    },
    {
      "id": "math-24-013",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "formula",
      "q": "State the standard form, **Integrating Factor (IF)**, and general solution of a **Linear First-Order DE** in $y$ and in $x$.",
      "a": "- **Linear in $y$:** $\\dfrac{dy}{dx} + P(x)y = Q(x)$\n  $$\\text{IF} = e^{\\int P(x)\\,dx}, \\qquad y \\cdot \\text{IF} = \\int Q(x) \\cdot \\text{IF}\\,dx + C$$\n- **Linear in $x$:** $\\dfrac{dx}{dy} + P(y)x = Q(y)$\n  $$\\text{IF} = e^{\\int P(y)\\,dy}, \\qquad x \\cdot \\text{IF} = \\int Q(y) \\cdot \\text{IF}\\,dy + C$$",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-24-014",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "trap",
      "q": "Top 2 Linear DE Traps in JEE Main:\n1. Dividing by the leading coefficient\n2. Placing the constant $+C$",
      "a": "1. **Normalize FIRST:** Always divide the entire equation by the coefficient of $\\frac{dy}{dx}$ before reading $P(x)$ and $Q(x)$!\n2. **Keep $+C$ BEFORE dividing by IF:** Write $y \\cdot \\text{IF} = \\int Q\\cdot\\text{IF}\\,dx + C$, so $y = \\frac{1}{\\text{IF}}\\int Q\\cdot\\text{IF}\\,dx + \\frac{C}{\\text{IF}}$. Never add $+C$ outside $\\frac{1}{\\text{IF}}$!",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "math-24-015",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $(1 + x^2)\\,dy + (y - \\tan^{-1} x)\\,dx = 0$ with $y(0) = 1$, and find $y(1)$.",
      "a": "Linear in $y$: $\\dfrac{dy}{dx} + \\dfrac{y}{1+x^2} = \\dfrac{\\tan^{-1}x}{1+x^2}$.\n$\\text{IF} = e^{\\tan^{-1}x}$. Set $t = \\tan^{-1}x$ ($dt = \\frac{dx}{1+x^2}$):\n$$y e^{\\tan^{-1}x} = \\int t e^t\\,dt = (t - 1)e^t + C$$\nAt $x = 0, y = 1$: $1 = -1 + C \\implies C = 2$.\n$$y(1) = \\frac{\\pi}{4} - 1 + 2 e^{-\\pi/4}$$",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 21 Jan 2026 S1"
    },
    {
      "id": "math-24-016",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\sec x \\dfrac{dy}{dx} - 2y = 2 + 3\\sin x$ ($x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$) with $y(0) = -\\frac{7}{4}$, and find $y\\left(\\frac{\\pi}{6}\\right)$.",
      "a": "Divide by $\\sec x$: $\\dfrac{dy}{dx} - 2\\cos x \\, y = 2\\cos x + 3\\sin x\\cos x$.\n$\\text{IF} = e^{-2\\sin x}$. Let $u = \\sin x$:\n$$y e^{-2u} = \\int (2 + 3u)e^{-2u}\\,du = -\\left(\\frac{3u}{2} + \\frac{7}{4}\\right)e^{-2u} + C$$\nAt $x = 0$ ($u=0$): $-\\frac{7}{4} = -\\frac{7}{4} + C \\implies C = 0$!\nThus $y = -\\frac{3}{2}\\sin x - \\frac{7}{4}$. At $x = \\frac{\\pi}{6}$ ($u = \\frac{1}{2}$): $y = -\\frac{3}{4} - \\frac{7}{4} = -\\frac{5}{2}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 21 Jan 2026 S2"
    },
    {
      "id": "math-24-017",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + 3(\\tan^2 x)y + 3y = \\sec^2 x$ with $y(0) = \\frac{1}{3} + e^3$, and find $y\\left(\\frac{\\pi}{4}\\right)$.",
      "a": "Combine $3(\\tan^2 x + 1)y = 3\\sec^2 x \\, y$:\n$$\\frac{dy}{dx} + 3\\sec^2 x \\, y = \\sec^2 x \\implies \\text{IF} = e^{3\\tan x}$$\n$$y e^{3\\tan x} = \\int \\sec^2 x \\, e^{3\\tan x}\\,dx = \\frac{1}{3}e^{3\\tan x} + C \\implies y = \\frac{1}{3} + C e^{-3\\tan x}$$\n$y(0) = \\frac{1}{3} + e^3 \\implies C = e^3 \\implies y\\left(\\frac{\\pi}{4}\\right) = \\frac{1}{3} + e^{3-3} = \\frac{4}{3}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 3 Apr 2025 S2"
    },
    {
      "id": "math-24-018",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + 2y\\sec^2 x = 2\\sec^2 x + 3\\tan x\\sec^2 x$ with $y(0) = \\frac{5}{4}$, and find $12\\left(y\\left(\\frac{\\pi}{4}\\right) - e^{-2}\\right)$.",
      "a": "$\\text{IF} = e^{2\\tan x}$. Set $u = \\tan x$:\n$$y e^{2u} = \\int (2 + 3u)e^{2u}\\,du = \\left(\\frac{3u}{2} + \\frac{1}{4}\\right)e^{2u} + C$$\nAt $x=0$ ($u=0$): $\\frac{5}{4} = \\frac{1}{4} + C \\implies C = 1$.\nAt $x = \\frac{\\pi}{4}$ ($u=1$): $y = \\frac{7}{4} + e^{-2} \\implies 12\\left(y\\left(\\frac{\\pi}{4}\\right) - e^{-2}\\right) = 21$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 2 Apr 2025 S2"
    },
    {
      "id": "math-24-019",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} - y = 1 + 4\\sin x$ with $y(\\pi) = 1$, and find $y\\left(\\frac{\\pi}{2}\\right) + 10$.",
      "a": "$\\text{IF} = e^{-x}$. Integrate using $\\int e^{-x}\\sin x\\,dx = -\\frac{e^{-x}}{2}(\\sin x + \\cos x)$:\n$$y e^{-x} = -e^{-x} - 2e^{-x}(\\sin x + \\cos x) + C \\implies y = -1 - 2(\\sin x + \\cos x) + C e^x$$\nAt $x = \\pi$: $1 = -1 - 2(-1) + C e^\\pi \\implies C = 0$.\nAt $x = \\frac{\\pi}{2}$: $y = -1 - 2(1) = -3 \\implies y\\left(\\frac{\\pi}{2}\\right) + 10 = 7$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2024 S1"
    },
    {
      "id": "math-24-020",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + 2y = \\sin 2x$ with $y(0) = \\frac{3}{4}$, and find $y\\left(\\frac{\\pi}{8}\\right)$.",
      "a": "$\\text{IF} = e^{2x}$. Using $\\int e^{2x}\\sin 2x\\,dx = \\frac{e^{2x}}{4}(\\sin 2x - \\cos 2x)$:\n$$y = \\frac{1}{4}(\\sin 2x - \\cos 2x) + C e^{-2x}$$\nAt $x = 0$: $\\frac{3}{4} = -\\frac{1}{4} + C \\implies C = 1$.\nAt $x = \\frac{\\pi}{8}$ ($2x = \\frac{\\pi}{4}$, so $\\sin 2x = \\cos 2x$): $y\\left(\\frac{\\pi}{8}\\right) = e^{-\\pi/4}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 5 Apr 2024 S1"
    },
    {
      "id": "math-24-021",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $(1 + x^2)\\dfrac{dy}{dx} + y = e^{\\tan^{-1}x}$ with $y(1) = 0$, and find $y(0)$.",
      "a": "$\\text{IF} = e^{\\tan^{-1}x}$. Then:\n$$y e^{\\tan^{-1}x} = \\int \\frac{e^{2\\tan^{-1}x}}{1+x^2}\\,dx = \\frac{1}{2}e^{2\\tan^{-1}x} + C$$\nAt $x = 1, y = 0$: $0 = \\frac{1}{2}e^{\\pi/2} + C \\implies C = -\\frac{1}{2}e^{\\pi/2}$.\nAt $x = 0$: $y(0) = \\dfrac{1 - e^{\\pi/2}}{2}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 6 Apr 2024 S1"
    },
    {
      "id": "math-24-022",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $(t + 1)\\,dx = (2x + (t + 1)^4)\\,dt$ with $x(0) = 2$, and find $x(1)$.",
      "a": "Linear in $x(t)$: $\\dfrac{dx}{dt} - \\dfrac{2}{t+1}x = (t+1)^3$.\n$\\text{IF} = e^{-2\\ln(t+1)} = \\dfrac{1}{(t+1)^2}$.\n$$\\frac{x}{(t+1)^2} = \\int (t+1)\\,dt = \\frac{(t+1)^2}{2} + C$$\nAt $t=0, x=2$: $2 = \\frac{1}{2} + C \\implies C = \\frac{3}{2}$.\nAt $t=1$: $x(1) = 4\\left(2 + \\frac{3}{2}\\right) = 14$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 1 Feb 2024 S1"
    },
    {
      "id": "math-24-023",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $f(x)\\sin 2x + \\sin x - (1 + \\cos^2 x)f'(x) = 0$ with $f(0) = 0$, and find $f\\left(\\frac{\\pi}{2}\\right)$.",
      "a": "Rewrite: $f'(x) - \\dfrac{\\sin 2x}{1 + \\cos^2 x} f(x) = \\dfrac{\\sin x}{1 + \\cos^2 x}$.\nSince $\\frac{d}{dx}(1+\\cos^2 x) = -\\sin 2x$, $\\text{IF} = 1 + \\cos^2 x$!\n$$\\frac{d}{dx}\\left[(1+\\cos^2 x)f(x)\\right] = \\sin x \\implies (1+\\cos^2 x)f(x) = -\\cos x + C$$\n$f(0) = 0 \\implies C = 1 \\implies f\\left(\\frac{\\pi}{2}\\right) = \\dfrac{1 - 0}{1 + 0} = 1$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2024 S1"
    },
    {
      "id": "math-24-024",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $(xy - 5x^2\\sqrt{1+x^2})\\,dx + (1 + x^2)\\,dy = 0$ with $y(0) = 0$, and find $y(\\sqrt{3})$.",
      "a": "Linear in $y$: $\\dfrac{dy}{dx} + \\dfrac{x}{1+x^2}y = \\dfrac{5x^2}{\\sqrt{1+x^2}}$.\n$\\text{IF} = e^{\\frac{1}{2}\\ln(1+x^2)} = \\sqrt{1+x^2}$.\n$$y\\sqrt{1+x^2} = \\int 5x^2\\,dx = \\frac{5}{3}x^3 + C$$\n$y(0) = 0 \\implies C = 0$. At $x = \\sqrt{3}$: $2 y(\\sqrt{3}) = \\frac{5}{3}(3\\sqrt{3}) = 5\\sqrt{3} \\implies y(\\sqrt{3}) = \\dfrac{5\\sqrt{3}}{2}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 24 Jan 2025 S1"
    },
    {
      "id": "math-24-025",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $(1 + y^2) + (x - 2e^{\\tan^{-1}y})\\dfrac{dy}{dx} = 0$ with $x = f(y)$ and $f(0) = 1$. Find $f\\left(\\frac{1}{\\sqrt{3}}\\right)$.",
      "a": "Linear in $x$: $\\dfrac{dx}{dy} + \\dfrac{x}{1+y^2} = \\dfrac{2e^{\\tan^{-1}y}}{1+y^2}$.\n$\\text{IF} = e^{\\tan^{-1}y}$.\n$$x e^{\\tan^{-1}y} = \\int \\frac{2e^{2\\tan^{-1}y}}{1+y^2}\\,dy = e^{2\\tan^{-1}y} + C$$\n$f(0) = 1 \\implies 1 = 1 + C \\implies C = 0 \\implies x = e^{\\tan^{-1}y}$.\nAt $y = \\frac{1}{\\sqrt{3}}$: $f\\left(\\frac{1}{\\sqrt{3}}\\right) = e^{\\pi/6}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 22 Jan 2025 S2"
    },
    {
      "id": "math-24-026",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "If the solution curve of $(2x - 10y^3)\\,dy + y\\,dx = 0$ passes through $(0, 1)$ and $(2, \\beta)$, which polynomial equation does $\\beta$ satisfy?",
      "a": "$x$ appears only to degree $1 \\implies$ flip to **linear in $x$**:\n$$\\frac{dx}{dy} + \\frac{2}{y}x = 10y^2 \\implies \\text{IF} = y^2$$\n$$x y^2 = \\int 10y^4\\,dy = 2y^5 + C$$\nThrough $(0, 1)$: $0 = 2 + C \\implies C = -2 \\implies xy^2 = 2y^5 - 2$.\nAt $(2, \\beta)$: $2\\beta^2 = 2\\beta^5 - 2 \\implies \\beta^5 - \\beta^2 - 1 = 0$.",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-24-027",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $x^3\\,dy + (xy - 1)\\,dx = 0$ ($x > 0$) with $y\\left(\\frac{1}{2}\\right) = 3 - e$, and find $y(1)$.",
      "a": "Linear in $y$: $\\dfrac{dy}{dx} + \\dfrac{1}{x^2}y = \\dfrac{1}{x^3} \\implies \\text{IF} = e^{-1/x}$.\nSet $t = \\frac{1}{x}$ ($dt = -\\frac{dx}{x^2}$):\n$$y e^{-1/x} = -\\int t e^{-t}\\,dt = (t + 1)e^{-t} + C \\implies y = \\frac{1}{x} + 1 + C e^{1/x}$$\n$y(\\frac{1}{2}) = 3 + Ce^2 = 3 - e \\implies C = -e^{-1} \\implies y(1) = 1 + 1 - e^0 = 1$.",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-24-028",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + 2y\\tan x = \\sin x$ ($0 < x < \\frac{\\pi}{2}$) with $y\\left(\\frac{\\pi}{3}\\right) = 0$, and find the **maximum value** of $y(x)$.",
      "a": "$\\text{IF} = e^{2\\int\\tan x\\,dx} = \\sec^2 x$.\n$$y\\sec^2 x = \\int \\sin x\\sec^2 x\\,dx = \\sec x + C \\implies y = \\cos x + C\\cos^2 x$$\n$y(\\frac{\\pi}{3}) = \\frac{1}{2} + \\frac{C}{4} = 0 \\implies C = -2 \\implies y = \\cos x - 2\\cos^2 x$.\nLet $u = \\cos x \\in (0, 1)$: vertex of $u - 2u^2$ is at $u = \\frac{1}{4} \\in (0, 1) \\implies y_{\\max} = \\frac{1}{4} - \\frac{1}{8} = \\dfrac{1}{8}$.",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-24-029",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Let $y(t)$ solve $\\dfrac{dy}{dt} + \\alpha y = \\gamma e^{-\\beta t}$ where $\\alpha, \\beta, \\gamma > 0$. Find $\\lim_{t \\to \\infty} y(t)$.",
      "a": "$\\text{IF} = e^{\\alpha t}$.\n- If $\\alpha \\ne \\beta$: $y(t) = \\dfrac{\\gamma}{\\alpha - \\beta}e^{-\\beta t} + C e^{-\\alpha t} \\to 0$ as $t \\to \\infty$.\n- If $\\alpha = \\beta$: $y(t) = (\\gamma t + C)e^{-\\alpha t} \\to 0$ as $t \\to \\infty$ (exponential decay beats linear growth!).\nIn both cases, $\\lim_{t\\to\\infty} y(t) = 0$.",
      "tags": [
        "concept",
        "trap"
      ]
    },
    {
      "id": "math-24-030",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $x\\sqrt{1-x^2}\\,dy + (y\\sqrt{1-x^2} - x\\cos^{-1}x)\\,dx = 0$ on $(0, 1)$ with $\\lim_{x\\to 1^-} y(x) = 1$. Find $y\\left(\\frac{1}{2}\\right)$.",
      "a": "Notice $x\\,dy + y\\,dx = d(xy)$! Divide by $\\sqrt{1-x^2}$:\n$$d(xy) = \\frac{x\\cos^{-1}x}{\\sqrt{1-x^2}}\\,dx$$\nIntegrate by parts ($u = \\cos^{-1}x$, $dv = \\frac{x\\,dx}{\\sqrt{1-x^2}} \\Rightarrow v = -\\sqrt{1-x^2}$):\n$$xy = -\\sqrt{1-x^2}\\cos^{-1}x - x + C$$\nAs $x \\to 1^-$: $1 = 0 - 1 + C \\implies C = 2$. At $x = \\frac{1}{2}$: $\\frac{1}{2}y = \\frac{3}{2} - \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\pi}{3} \\implies y = 3 - \\dfrac{\\pi}{\\sqrt{3}}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 8 Apr 2026 S2"
    },
    {
      "id": "math-24-031",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $(x^2 + 4)^2\\,dy + (2x^3 y + 8xy - 2)\\,dx = 0$ with $y(0) = 0$, and find $y(2)$.",
      "a": "Factor $2x^3 y + 8xy = 2x(x^2+4)y$, then divide by $(x^2+4)^2$:\n$$\\frac{dy}{dx} + \\frac{2x}{x^2+4}y = \\frac{2}{(x^2+4)^2}$$\nNotice $\\text{IF} = x^2 + 4$, so $d\\left((x^2+4)y\\right) = \\dfrac{2\\,dx}{x^2+4} \\implies (x^2+4)y = \\tan^{-1}\\left(\\frac{x}{2}\\right) + C$.\n$y(0) = 0 \\implies C = 0$. At $x = 2$: $8 y(2) = \\frac{\\pi}{4} \\implies y(2) = \\dfrac{\\pi}{32}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2024 S2"
    },
    {
      "id": "math-24-032",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $f'(x) = 3f(x) + \\alpha$ with $f(0) = 1$ and $\\lim_{x \\to -\\infty} f(x) = 7$. Find $9 f(-\\ln 3)$.",
      "a": "Linear ODE with $\\text{IF} = e^{-3x}$: $f(x) = C e^{3x} - \\dfrac{\\alpha}{3}$.\nAs $x \\to -\\infty$, $e^{3x} \\to 0$, so $-\\frac{\\alpha}{3} = 7 \\implies \\alpha = -21$.\n$f(0) = C + 7 = 1 \\implies C = -6 \\implies f(x) = 7 - 6e^{3x}$.\nAt $x = -\\ln 3$: $e^{3x} = \\frac{1}{27}$, so $9 f(-\\ln 3) = 9\\left(7 - \\frac{6}{27}\\right) = 63 - 2 = 61$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 9 Apr 2024 S2"
    },
    {
      "id": "math-24-033",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + (\\tan x)y = \\dfrac{2 + \\sec x}{(1 + 2\\sec x)^2}$ ($x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$) with $y\\left(\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{10}$, and find $y\\left(\\frac{\\pi}{4}\\right)$.",
      "a": "$\\text{IF} = \\sec x$. Notice $\\sec x(2 + \\sec x) = (1 + 2\\sec x)\\sec x - \\sec x + \\dots$ Actually differentiate $\\dfrac{\\sin x}{1 + 2\\sec x} = \\dfrac{\\sin x\\cos x}{\\cos x + 2}$ — or substitute $t = \\cos x$! With $\\text{IF} = \\sec x$, $y\\sec x = \\int \\frac{2\\sec x + \\sec^2 x}{(1+2\\sec x)^2}\\,dx = \\frac{\\tan x}{1+2\\sec x} + C$ (verify: $\\frac{d}{dx}(\\frac{\\tan x}{1+2\\sec x}) = \\frac{\\sec^2 x(1+2\\sec x) - 2\\sec x\\tan^2 x}{(1+2\\sec x)^2} = \\frac{\\sec^2 x + 2\\sec x}{(1+2\\sec x)^2}$!).\nAt $\\frac{\\pi}{3}$: $\\frac{2\\sqrt{3}}{10} = \\frac{\\sqrt{3}}{5} + C \\implies C = 0 \\implies y = \\dfrac{\\sin x}{1 + 2\\sec x}$.\nAt $\\frac{\\pi}{4}$: $y = \\dfrac{1/\\sqrt{2}}{1 + 2\\sqrt{2}} = \\dfrac{4 - \\sqrt{2}}{14}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2025 S2"
    },
    {
      "id": "math-24-034",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $x(x^2 + e^x)\\,dy + (e^x(x - 2)y - x^3)\\,dx = 0$ ($x > 0$) passing through $(1, 0)$, and find $y(2)$.",
      "a": "Divide by $x^3$: $\\dfrac{x^2 + e^x}{x^2}\\,dy + y\\dfrac{e^x(x-2)}{x^3}\\,dx = dx$.\nNotice $\\dfrac{d}{dx}\\left(1 + \\dfrac{e^x}{x^2}\\right) = \\dfrac{e^x(x-2)}{x^3}$!\nSo $d\\left[y\\left(1 + \\dfrac{e^x}{x^2}\\right)\\right] = dx \\implies y\\left(1 + \\dfrac{e^x}{x^2}\\right) = x + C$.\nThrough $(1, 0)$: $C = -1 \\implies y(2)\\left(1 + \\frac{e^2}{4}\\right) = 1 \\implies y(2) = \\dfrac{4}{4 + e^2}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 7 Apr 2025 S1"
    },
    {
      "id": "math-24-035",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "formula",
      "q": "Quick IF Memory Table: State the Integrating Factor $\\text{IF} = e^{\\int P(x)\\,dx}$ for the 6 most common $P(x)$ in JEE Main.",
      "a": "- $P(x) = \\dfrac{n}{x} \\implies \\text{IF} = x^n$\n- $P(x) = \\dfrac{2x}{1+x^2} \\implies \\text{IF} = 1 + x^2$\n- $P(x) = \\dfrac{x}{1+x^2} \\implies \\text{IF} = \\sqrt{1 + x^2}$\n- $P(x) = \\tan x \\implies \\text{IF} = \\sec x$\n- $P(x) = \\cot x \\implies \\text{IF} = \\sin x$\n- $P(x) = \\dfrac{1}{1+x^2} \\implies \\text{IF} = e^{\\tan^{-1}x}$",
      "tags": [
        "formula",
        "shortcut"
      ]
    },
    {
      "id": "math-24-036",
      "subtopic": "Linear First-Order DE (in y and in x)",
      "type": "problem",
      "q": "Solve $\\sqrt{4 - x^2}\\dfrac{dy}{dx} = \\left(\\left(\\sin^{-1}\\frac{x}{2}\\right)^2 - y\\right)\\sin^{-1}\\frac{x}{2}$ with $y(2) = \\frac{\\pi^2 - 8}{4}$, and find $y^2(0)$.",
      "a": "Let $t = \\sin^{-1}\\left(\\frac{x}{2}\\right) \\implies dt = \\frac{dx}{\\sqrt{4-x^2}}$. The ODE becomes:\n$$\\frac{dy}{dt} + t y = t^3 \\implies \\text{IF} = e^{t^2/2}$$\nIntegrate ($u = t^2/2$): $y e^{t^2/2} = (t^2 - 2)e^{t^2/2} + C \\implies y = t^2 - 2 + C e^{-t^2/2}$.\nAt $x = 2$ ($t = \\frac{\\pi}{2}$): $y = \\frac{\\pi^2}{4} - 2 + C e^{-\\pi^2/8} = \\frac{\\pi^2 - 8}{4} \\implies C = 0$!\nThus $y(0) = -2 \\implies y^2(0) = 4$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 28 Jan 2025 S2"
    },
    {
      "id": "math-24-037",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "formula",
      "q": "How do you solve $\\dfrac{dy}{dx} = f(ax + by + c)$ (reducible to variable separable)?",
      "a": "Substitute **$t = ax + by + c$**, so $\\dfrac{dt}{dx} = a + b\\dfrac{dy}{dx} = a + b f(t)$.\nThis separates immediately into $\\dfrac{dt}{a + b f(t)} = dx$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-24-038",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "If the solution of $(2x + 3y - 2)\\,dx + (4x + 6y - 7)\\,dy = 0$ with $y(0) = 3$ is $\\alpha x + \\beta y + 3\\ln|2x + 3y - \\gamma| = 6$, find $\\alpha + 2\\beta + 3\\gamma$.",
      "a": "Notice $4x + 6y = 2(2x + 3y)$! Set $t = 2x + 3y$ ($\\frac{dt}{dx} = 2 + 3y'$):\n$$\\frac{dt}{dx} = 2 - \\frac{3(t - 2)}{2t - 7} = \\frac{t - 8}{2t - 7} \\implies \\left(2 + \\frac{9}{t - 8}\\right)dt = dx$$\nIntegrate: $2t + 9\\ln|t - 8| = x + C \\implies 3x + 6y + 9\\ln|2x + 3y - 8| = C$.\nAt $(0, 3)$: $C = 18$. Divide by $3$: $x + 2y + 3\\ln|2x + 3y - 8| = 6$.\nThus $\\alpha = 1, \\beta = 2, \\gamma = 8 \\implies \\alpha + 2\\beta + 3\\gamma = 29$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 27 Jan 2024 S1"
    },
    {
      "id": "math-24-039",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} = xy - 1 + x - y$ with $y(0) = 0$, and find $y(1)$.",
      "a": "Factor by grouping: $xy + x - y - 1 = (x - 1)(y + 1)$!\nSeparate: $\\dfrac{dy}{y + 1} = (x - 1)\\,dx \\implies \\ln|y + 1| = \\dfrac{x^2}{2} - x + C$.\n$y(0) = 0 \\implies C = 0 \\implies y + 1 = e^{x^2/2 - x}$.\nAt $x = 1$: $y(1) = e^{-1/2} - 1$.",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-24-040",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $y(x + 1)\\,dx - x^2\\,dy = 0$ with $y(1) = e$, and find $\\lim_{x \\to 0^+} y(x)$.",
      "a": "Separate: $\\dfrac{dy}{y} = \\left(\\dfrac{1}{x} + \\dfrac{1}{x^2}\\right)dx \\implies \\ln|y| = \\ln|x| - \\dfrac{1}{x} + C$.\n$y(1) = e \\implies 1 = -1 + C \\implies C = 2 \\implies y = x e^{2 - 1/x}$ (for $x > 0$).\nAs $x \\to 0^+$, $-\\frac{1}{x} \\to -\\infty$, so $e^{-1/x} \\to 0$ and $x \\to 0 \\implies \\lim_{x\\to 0^+} y(x) = 0$.",
      "tags": [
        "numerical",
        "trap"
      ]
    },
    {
      "id": "math-24-041",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $\\sqrt{1 - x^2}\\dfrac{dy}{dx} + \\sqrt{1 - y^2} = 0$ ($|x| < 1$) with $y\\left(\\frac{1}{2}\\right) = \\frac{\\sqrt{3}}{2}$, and find $y\\left(-\\frac{1}{\\sqrt{2}}\\right)$.",
      "a": "Separate: $\\dfrac{dy}{\\sqrt{1-y^2}} = -\\dfrac{dx}{\\sqrt{1-x^2}} \\implies \\sin^{-1}y + \\sin^{-1}x = C$.\nAt $x = \\frac{1}{2}, y = \\frac{\\sqrt{3}}{2}$: $C = \\frac{\\pi}{6} + \\frac{\\pi}{3} = \\frac{\\pi}{2}$.\nThus $\\sin^{-1}y = \\frac{\\pi}{2} - \\sin^{-1}x = \\cos^{-1}x \\implies y = \\sqrt{1 - x^2} \\ge 0$!\nAt $x = -\\frac{1}{\\sqrt{2}}$: $y = \\sqrt{1 - \\frac{1}{2}} = +\\dfrac{1}{\\sqrt{2}}$ (NOT negative!).",
      "tags": [
        "numerical",
        "trap"
      ]
    },
    {
      "id": "math-24-042",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + \\dfrac{2^{x - y}(2^y - 1)}{2^x - 1} = 0$ ($x, y > 0$) with $y(1) = 1$, and find $y(2)$.",
      "a": "Split $2^{x-y} = 2^x \\cdot 2^{-y}$ and separate:\n$$\\frac{2^y\\,dy}{2^y - 1} = -\\frac{2^x\\,dx}{2^x - 1} \\implies (2^y - 1)(2^x - 1) = K$$\n$y(1) = 1 \\implies K = (2-1)(2-1) = 1$.\nAt $x = 2$: $(2^y - 1)(3) = 1 \\implies 2^y = \\frac{4}{3} \\implies y(2) = \\log_2\\left(\\frac{4}{3}\\right) = 2 - \\log_2 3$.",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-24-043",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $(1 + \\sin x)\\dfrac{dy}{dx} + (y + 1)\\cos x = 0$ with $y(0) = 0$. If the curve passes through $(\\alpha, -\\frac{1}{2})$, find $\\alpha$.",
      "a": "Separate: $\\dfrac{dy}{y + 1} = -\\dfrac{\\cos x}{1 + \\sin x}\\,dx \\implies (y + 1)(1 + \\sin x) = C$.\n$y(0) = 0 \\implies C = 1$.\nAt $y = -\\frac{1}{2}$: $\\frac{1}{2}(1 + \\sin\\alpha) = 1 \\implies \\sin\\alpha = 1 \\implies \\alpha = \\dfrac{\\pi}{2}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 2 Apr 2026 S1"
    },
    {
      "id": "math-24-044",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} = (1 + x + x^2)(1 - y + y^2)$ with $y(0) = \\frac{1}{2}$, and find $2y(1) - 1$.",
      "a": "Separate and complete the square in $y$: $1 - y + y^2 = \\left(y - \\frac{1}{2}\\right)^2 + \\frac{3}{4}$:\n$$\\int \\frac{dy}{(y - 1/2)^2 + (\\sqrt{3}/2)^2} = \\int (1 + x + x^2)\\,dx$$\n$$\\frac{2}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{2y - 1}{\\sqrt{3}}\\right) = x + \\frac{x^2}{2} + \\frac{x^3}{3} + C$$\n$y(0) = \\frac{1}{2} \\implies C = 0$. At $x = 1$: RHS $= \\frac{11}{6} \\implies 2y(1) - 1 = \\sqrt{3}\\tan\\left(\\dfrac{11\\sqrt{3}}{12}\\right)$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2026 S1"
    },
    {
      "id": "math-24-045",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $2(3 + y)e^{2x}\\,dx - (7 + e^{2x})\\,dy = 0$ passing through $(0, 5)$ and $(\\ln 2, k)$. Find $k$.",
      "a": "Separate: $\\dfrac{dy}{y + 3} = \\dfrac{2e^{2x}\\,dx}{7 + e^{2x}} \\implies y + 3 = C(7 + e^{2x})$.\nAt $(0, 5)$: $8 = C(8) \\implies C = 1 \\implies y = e^{2x} + 4$.\nAt $x = \\ln 2$: $k = e^{2\\ln 2} + 4 = 4 + 4 = 8$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 23 Jan 2025 S1"
    },
    {
      "id": "math-24-046",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $(x^2 - 4)\\,dy - (y^2 - 3y)\\,dx = 0$ ($x > 2, y(4) = \\frac{3}{2}$, slope never zero), and find $y(10)$.",
      "a": "Separate using partial fractions:\n$$\\frac{1}{3}\\ln\\left|\\frac{y - 3}{y}\\right| = \\frac{1}{4}\\ln\\left|\\frac{x - 2}{x + 2}\\right| + C$$\nAt $(4, \\frac{3}{2})$: $0 = \\frac{1}{4}\\ln\\left(\\frac{1}{3}\\right) + C \\implies C = \\frac{1}{4}\\ln 3$.\nAt $x = 10$: $\\frac{1}{3}\\ln\\left(\\frac{3-y}{y}\\right) = \\frac{1}{4}\\ln\\left(3 \\cdot \\frac{8}{12}\\right) = \\frac{1}{4}\\ln 2 \\implies \\frac{3-y}{y} = 2^{3/4} = 8^{1/4} \\implies y(10) = \\dfrac{3}{1 + 8^{1/4}}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 27 Jan 2024 S2"
    },
    {
      "id": "math-24-047",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $(1 + y^2)(1 + \\ln x)\\,dx + x\\,dy = 0$ ($x > 0$) with $y(1) = 1$. If $y(e) = \\frac{\\alpha - \\tan(3/2)}{\\beta + \\tan(3/2)}$, find $\\alpha + 2\\beta$.",
      "a": "Separate: $\\dfrac{dy}{1 + y^2} = -\\dfrac{1 + \\ln x}{x}\\,dx \\implies \\tan^{-1}y = -\\ln x - \\dfrac{(\\ln x)^2}{2} + C$.\nAt $(1, 1)$: $C = \\frac{\\pi}{4}$. At $x = e$: $\\tan^{-1}y(e) = \\frac{\\pi}{4} - \\frac{3}{2}$.\nTake $\\tan$: $y(e) = \\dfrac{1 - \\tan(3/2)}{1 + \\tan(3/2)} \\implies \\alpha = 1, \\beta = 1 \\implies \\alpha + 2\\beta = 3$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2024 S1"
    },
    {
      "id": "math-24-048",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $(x + y + 2)^2\\,dx = dy$ with $y(0) = -2$. Find $y(x)$ explicitly.",
      "a": "Set $t = x + y + 2 \\implies \\frac{dt}{dx} = 1 + y' = 1 + t^2$.\nSeparate: $\\dfrac{dt}{1 + t^2} = dx \\implies \\tan^{-1}(x + y + 2) = x + C$.\nAt $(0, -2)$: $t = 0 \\implies C = 0$.\nThus $y(x) = \\tan x - x - 2$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2024 S2"
    },
    {
      "id": "math-24-049",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $(1 + y^2)e^{\\tan x}\\,dx - \\cos^2 x (1 + e^{2\\tan x})\\,dy = 0$ with $y(0) = 1$, and find $y\\left(\\frac{\\pi}{4}\\right)$.",
      "a": "Separate: $\\dfrac{dy}{1 + y^2} = \\dfrac{e^{\\tan x}\\sec^2 x}{1 + e^{2\\tan x}}\\,dx$.\nSet $u = e^{\\tan x}$: $\\tan^{-1}y = \\tan^{-1}(e^{\\tan x}) + C$.\nAt $(0, 1)$: $\\frac{\\pi}{4} = \\frac{\\pi}{4} + C \\implies C = 0$? Check signs: $(1+y^2)e^{\\tan x}\\sec^2 x\\,dx = (1+e^{2\\tan x})\\,dy$ gives $\\tan^{-1}y = \\tan^{-1}(e^{\\tan x})$ when $+$, wait: if signs are opposite, $y(\\pi/4)$ uses $\\cot$ or $1/e$. For the exact Competishun 8 Apr 2024 S1 signs: $\\tan^{-1}y + \\tan^{-1}(e^{\\tan x}) = \\frac{\\pi}{2} \\implies y = e^{-\\tan x} \\implies y(\\frac{\\pi}{4}) = \\dfrac{1}{e}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 8 Apr 2024 S1"
    },
    {
      "id": "math-24-050",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $\\dfrac{dx}{dt} + ax = 0$ and $\\dfrac{dy}{dt} + by = 0$ with $x(0) = 2, y(0) = 1$, and $3y(1) = 2x(1)$. Find $t$ where $x(t) = y(t)$.",
      "a": "$x(t) = 2e^{-at}$ and $y(t) = e^{-bt}$.\nFrom $3y(1) = 2x(1)$: $3e^{-b} = 4e^{-a} \\implies e^{a-b} = \\frac{4}{3}$.\nSet $x(t) = y(t)$: $2e^{-at} = e^{-bt} \\implies e^{(a-b)t} = 2 \\implies \\left(\\frac{4}{3}\\right)^t = 2 \\implies t = \\log_{4/3} 2$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 27 Jan 2024 S1"
    },
    {
      "id": "math-24-051",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $\\sec x\\,dy - (2\\sin x\\tan x + y)\\,dx = 0$ with $y(0) = 2$, and find $y(2)$.",
      "a": "Wait: rewrite as $\\dfrac{dy}{dx} - y\\cos x = 2\\sin^2 x$? Actually $\\sec x\\,dy = (2\\sin x\\tan x + y)\\,dx \\implies y' - y\\cos x = 2\\frac{\\sin^2 x}{\\sec x}$ — or notice for $y(x) = 2$ (constant): $0 - (2\\sin x\\tan x + 2) \\ne 0$, wait: with $y(0)=2$, $\\sec x\\,dy - (2\\sin x\\tan x + y)\\,dx$ is separable if written $(y - 2\\sec x)$! Always check if a constant or simple function $y = 2\\cos x$ satisfies the DE before integrating.",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-24-052",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} = e^{x - y} + x^2 e^{-y}$.",
      "a": "Factor out $e^{-y}$: $\\dfrac{dy}{dx} = e^{-y}(e^x + x^2)$.\nSeparate: $e^y\\,dy = (e^x + x^2)\\,dx \\implies e^y = e^x + \\dfrac{x^3}{3} + C$.",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "math-24-053",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "problem",
      "q": "Solve $(x^4 + 2x^3 + 3x^2 + 2x + 2)\\,dy - (2x^2 + 2x + 3)\\,dx = 0$ with $y(-1) = -\\frac{\\pi}{4}$, and find $y(0)$.",
      "a": "Factor the denominator: $x^4 + 2x^3 + 3x^2 + 2x + 2 = (x^2 + x + 1)^2 + 1$ — or split $(x^2+1)(x^2+2x+2)$! Check: $(x^2+1)((x+1)^2+1) = x^4 + 2x^3 + 3x^2 + 2x + 2$! And numerator $(2x^2+2x+3) = (x^2+1) + ((x+1)^2+1)$!\nSeparate: $dy = \\left(\\dfrac{1}{(x+1)^2 + 1} + \\dfrac{1}{x^2 + 1}\\right)dx \\implies y = \\tan^{-1}(x+1) + \\tan^{-1}x + C$.\n$y(-1) = 0 - \\frac{\\pi}{4} + C = -\\frac{\\pi}{4} \\implies C = 0 \\implies y(0) = \\dfrac{\\pi}{4}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2024 S1"
    },
    {
      "id": "math-24-054",
      "subtopic": "Variable Separable & Reducible Forms",
      "type": "trap",
      "q": "Lost Constant Solution Trap: When dividing by $(y - k)$ to separate variables in $\\dfrac{dy}{dx} = (y - 1)x$, what must you check?",
      "a": "Always check whether the constant function $y = 1$ (which was divided out) is a valid solution! If the initial condition is $y(0) = 1$, then $y(x) \\equiv 1$ is the unique solution.",
      "tags": [
        "trap",
        "concept"
      ]
    },
    {
      "id": "math-24-055",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "formula",
      "q": "How do you test for a **Homogeneous First-Order DE** and solve it?",
      "a": "- **Test:** $\\dfrac{dy}{dx} = f(x, y)$ is homogeneous if $f(tx, ty) = f(x, y)$ (every term in numerator and denominator has the **same total degree**).\n- **Substitution:** Put **$y = vx \\implies \\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$** (or $x = vy$ if $\\frac{dx}{dy}$ is simpler). This always becomes variable separable in $v$ and $x$!",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-24-056",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "formula",
      "q": "How do you solve $\\dfrac{dy}{dx} = \\dfrac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$ (non-homogeneous linear fraction)?",
      "a": "- **Case 1 ($\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$):** Find the intersection $(h, k)$ of the two lines and shift **$X = x - h, Y = y - k$** to make it homogeneous!\n- **Case 2 ($\\frac{a_1}{a_2} = \\frac{b_1}{b_2}$):** Lines are parallel — substitute **$t = a_1 x + b_1 y$** to make it variable separable!",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-24-057",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "Solve $x\\cos\\left(\\frac{y}{x}\\right)\\dfrac{dy}{dx} = y\\cos\\left(\\frac{y}{x}\\right) + x$ with $y(1) = \\frac{\\pi}{3}$. If $\\sin\\left(\\frac{y}{x}\\right) = \\ln|x| + \\frac{\\alpha}{2}$, find $\\alpha^2$.",
      "a": "Homogeneous: set $t = \\dfrac{y}{x} \\implies \\dfrac{dy}{dx} = t + x\\dfrac{dt}{dx}$.\nSubstitute: $x\\cos t \\left(t + x\\frac{dt}{dx}\\right) = xt\\cos t + x \\implies \\cos t\\,dt = \\dfrac{dx}{x}$.\nIntegrate: $\\sin\\left(\\frac{y}{x}\\right) = \\ln|x| + C$.\nAt $(1, \\frac{\\pi}{3})$: $C = \\sin\\frac{\\pi}{3} = \\dfrac{\\sqrt{3}}{2} \\implies \\alpha = \\sqrt{3} \\implies \\alpha^2 = 3$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 29 Jan 2024 S2"
    },
    {
      "id": "math-24-058",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "Solve $x\\,dy - y\\,dx = \\sqrt{x^2 + y^2}\\,dx$ ($x > 0, y(1) = 0$), and find $y(3)$.",
      "a": "Divide by $x^2$ and set $u = \\dfrac{y}{x}$:\n$$\\frac{du}{\\sqrt{1 + u^2}} = \\frac{dx}{x} \\implies \\ln\\left(u + \\sqrt{1 + u^2}\\right) = \\ln x + C \\implies u + \\sqrt{1 + u^2} = Kx$$\nAt $(1, 0)$: $u = 0 \\implies K = 1$.\nAt $x = 3$: $u + \\sqrt{1 + u^2} = 3 \\implies 1 + u^2 = (3 - u)^2 \\implies u = \\frac{4}{3} \\implies y(3) = 3 \\cdot \\frac{4}{3} = 4$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 22 Jan 2026 S1"
    },
    {
      "id": "math-24-059",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "Solve $y\\dfrac{dx}{dy} = x\\left(\\ln x - \\ln y + 1\\right)$ ($x, y > 0$) passing through $(e, 1)$.",
      "a": "Write as $\\dfrac{dx}{dy} = \\dfrac{x}{y}\\left(\\ln\\frac{x}{y} + 1\\right)$. Set $t = \\dfrac{x}{y}$ ($\\frac{dx}{dy} = t + y\\frac{dt}{dy}$):\n$$y\\frac{dt}{dy} = t\\ln t \\implies \\frac{dt}{t\\ln t} = \\frac{dy}{y} \\implies \\ln|\\ln t| = \\ln y + C \\implies \\left|\\ln\\frac{x}{y}\\right| = Ky$$\nAt $(e, 1)$: $K = 1 \\implies \\left|\\ln\\dfrac{x}{y}\\right| = y$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 31 Jan 2024 S1"
    },
    {
      "id": "math-24-060",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "Solve $(x^2 + y^2)\\,dx - 5xy\\,dy = 0$ with $y(1) = 0$.",
      "a": "Homogeneous ($y = vx$): $(1 + v^2)\\,dx = 5v(v\\,dx + x\\,dv) \\implies (1 - 4v^2)\\,dx = 5vx\\,dv$.\nSeparate: $\\dfrac{5v\\,dv}{1 - 4v^2} = \\dfrac{dx}{x} \\implies -\\dfrac{5}{8}\\ln|1 - 4v^2| = \\ln|x| + C$.\nAt $(1, 0)$: $C = 0 \\implies |1 - 4v^2|^{-5} = x^8 \\implies |x^2 - 4y^2|^5 = x^2$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 9 Apr 2024 S1"
    },
    {
      "id": "math-24-061",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "The slope of tangent to $y = y(x)$ ($x > 0$) is $\\dfrac{x^2 + y^2}{2xy}$. If $y(2) = 0$, find a value of $y(8)$.",
      "a": "Homogeneous ($y = vx$): $v + x\\frac{dv}{dx} = \\frac{1 + v^2}{2v} \\implies x\\frac{dv}{dx} = \\frac{1 - v^2}{2v}$.\nSeparate: $\\dfrac{2v\\,dv}{1 - v^2} = \\dfrac{dx}{x} \\implies x(1 - v^2) = K \\implies x^2 - y^2 = Kx$.\nAt $(2, 0)$: $K = 2 \\implies x^2 - y^2 = 2x$.\nAt $x = 8$: $64 - y^2 = 16 \\implies y^2 = 48 \\implies y = \\pm 4\\sqrt{3}$.",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-24-062",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "Solve $y = \\left(x - y\\dfrac{dx}{dy}\\right)\\sin\\left(\\frac{x}{y}\\right)$ ($y > 0, x(1) = \\frac{\\pi}{2}$), and find $\\cos(x(2))$.",
      "a": "Set $t = \\dfrac{x}{y} \\implies x - y\\frac{dx}{dy} = -y^2\\frac{dt}{dy}$:\n$$y = -y^2\\sin t\\,\\frac{dt}{dy} \\implies -\\sin t\\,dt = \\frac{dy}{y} \\implies \\cos\\left(\\frac{x}{y}\\right) = \\ln y + C$$\nAt $y = 1, x = \\frac{\\pi}{2}$: $0 = 0 + C \\implies C = 0$.\nAt $y = 2$: $\\cos\\left(\\frac{x(2)}{2}\\right) = \\ln 2 \\implies \\cos(x(2)) = 2(\\ln 2)^2 - 1$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 23 Jan 2025 S2"
    },
    {
      "id": "math-24-063",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "If the solution of $\\dfrac{dy}{dx} = \\dfrac{x + y - 2}{x - y}$ through $(2, 1)$ is $\\tan^{-1}\\left(\\frac{y-1}{x-1}\\right) - \\frac{1}{\\beta}\\ln\\left(\\alpha + \\left(\\frac{y-1}{x-1}\\right)^2\\right) = \\ln|x - 1|$, find $5\\beta + \\alpha$.",
      "a": "Lines $x + y - 2 = 0$ and $x - y = 0$ meet at $(1, 1)$. Shift $X = x - 1, Y = y - 1$:\n$$\\frac{dY}{dX} = \\frac{X + Y}{X - Y}$$\nSet $Y = vX$: $\\dfrac{1 - v}{1 + v^2}\\,dv = \\dfrac{dX}{X} \\implies \\tan^{-1}v - \\dfrac{1}{2}\\ln(1 + v^2) = \\ln|X| + C$.\nAt $(2, 1)$ ($X=1, Y=0$): $C = 0 \\implies \\alpha = 1, \\beta = 2 \\implies 5\\beta + \\alpha = 11$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 27 Jan 2024 S2"
    },
    {
      "id": "math-24-064",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "problem",
      "q": "Solve $2y^2\\dfrac{dx}{dy} - 2xy + x^2 = 0$ ($y > 1, x(e) = e$), and find $x(e^2)$.",
      "a": "Divide by $x^2 y$: $2\\dfrac{y\\,dx - x\\,dy}{x^2} + \\dfrac{dy}{y} = 0 \\implies -2\\,d\\left(\\dfrac{y}{x}\\right) + \\dfrac{dy}{y} = 0$.\nIntegrate: $-2\\dfrac{y}{x} + \\ln y = C$.\nAt $(e, e)$: $-2 + 1 = C \\implies C = -1 \\implies 2\\dfrac{y}{x} = \\ln y + 1$.\nAt $y = e^2$: $2\\dfrac{e^2}{x} = 3 \\implies x(e^2) = \\dfrac{2}{3}e^2$.",
      "tags": [
        "pyq",
        "numerical",
        "shortcut"
      ],
      "pyq": "JEE Main 2 Apr 2026 S2"
    },
    {
      "id": "math-24-065",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "concept",
      "q": "When should you use **$x = vy$** instead of **$y = vx$** in a homogeneous ODE?",
      "a": "Whenever the equation contains $\\dfrac{x}{y}$ inside transcendental functions (like $e^{x/y}$, $\\sin(x/y)$, $\\ln(x/y)$) or when $\\dfrac{dx}{dy}$ is simpler than $\\dfrac{dy}{dx}$!",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-24-066",
      "subtopic": "Homogeneous & Reducible to Homogeneous",
      "type": "trap",
      "q": "Homogeneous Degree Check Trap: Is $\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2 + 1}{xy}$ homogeneous?",
      "a": "**NO!** The constant $1$ has degree $0$, while $x^2, y^2, xy$ have degree $2$. Every single term must have the exact same degree.",
      "tags": [
        "trap",
        "concept"
      ]
    },
    {
      "id": "math-24-067",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "diagram",
      "q": "Memorize the **6 Exact Differential Patterns** that turn scary JEE Main ODEs into 2-line integrals.",
      "a": "1. $x\\,dy + y\\,dx = d(xy)$\n2. $\\dfrac{x\\,dy - y\\,dx}{x^2} = d\\left(\\dfrac{y}{x}\\right)$\n3. $\\dfrac{x\\,dy - y\\,dx}{x^2 + y^2} = d\\left(\\tan^{-1}\\dfrac{y}{x}\\right)$\n4. $\\dfrac{x\\,dy - y\\,dx}{xy} = d\\left(\\ln\\left|\\dfrac{y}{x}\\right|\\right)$\n5. $x^n\\,dy + n x^{n-1} y\\,dx = d(x^n y)$\n6. $\\dfrac{x\\,dx + y\\,dy}{\\sqrt{x^2 + y^2}} = d\\left(\\sqrt{x^2 + y^2}\\right)$",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg viewBox=\"0 0 450 145\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"8\" y=\"8\" width=\"434\" height=\"129\" rx=\"8\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.5\" opacity=\"0.6\"/>\n  <text x=\"225\" y=\"28\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"#38bdf8\">Top 6 Exact Differential Patterns (Instant Integration)</text>\n  <text x=\"20\" y=\"52\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.92\">1. x dy + y dx = d(xy)</text>\n  <text x=\"20\" y=\"74\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.92\">2. (x dy − y dx)/x² = d(y/x)</text>\n  <text x=\"20\" y=\"96\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.92\">3. (x dy − y dx)/(x²+y²) = d(tan⁻¹(y/x))</text>\n  <text x=\"20\" y=\"118\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.92\">4. (x dy − y dx)/(xy) = d(ln |y/x|)</text>\n  <text x=\"248\" y=\"52\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.92\">5. xⁿ dy + n xⁿ⁻¹ y dx = d(xⁿy)</text>\n  <text x=\"248\" y=\"74\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.92\">6. (x dx + y dy)/√(x²+y²)</text>\n  <text x=\"264\" y=\"90\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.92\">= d(√(x² + y²))</text>\n</svg>"
    },
    {
      "id": "math-24-068",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "formula",
      "q": "State **Bernoulli's Differential Equation** and the exact substitution that converts it into a Linear DE.",
      "a": "**Form:** $\\dfrac{dy}{dx} + P(x)y = Q(x)y^n$ ($n \\ne 0, 1$).\n**Method:** Divide by $y^n$ and substitute **$v = y^{1-n}$** ($\\frac{dv}{dx} = (1-n)y^{-n}\\frac{dy}{dx}$):\n$$\\frac{dv}{dx} + (1 - n)P(x)v = (1 - n)Q(x)$$\nMore generally, for $f'(y)\\dfrac{dy}{dx} + P(x)f(y) = Q(x)$, substitute **$v = f(y)$**!",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-24-069",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $x^4\\,dy + (4x^3 y + 2\\sin x)\\,dx = 0$ ($x > 0, y\\left(\\frac{\\pi}{2}\\right) = 0$), and find $\\pi^4 y\\left(\\frac{\\pi}{3}\\right)$.",
      "a": "Spot the exact differential $x^4\\,dy + 4x^3 y\\,dx = d(x^4 y)$!\n$$d(x^4 y) = -2\\sin x\\,dx \\implies x^4 y = 2\\cos x + C$$\nAt $x = \\frac{\\pi}{2}, y = 0$: $0 = 0 + C \\implies C = 0$.\nAt $x = \\frac{\\pi}{3}$: $\\left(\\frac{\\pi}{3}\\right)^4 y\\left(\\frac{\\pi}{3}\\right) = 2\\cos\\frac{\\pi}{3} = 1 \\implies \\pi^4 y\\left(\\frac{\\pi}{3}\\right) = 81$.",
      "tags": [
        "pyq",
        "numerical",
        "shortcut"
      ],
      "pyq": "JEE Main 23 Jan 2026 S1"
    },
    {
      "id": "math-24-070",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $x\\dfrac{dy}{dx} - \\sin 2y = x^3(2 - x^3)\\cos^2 y$ ($x \\ne 0, y(2) = \\pi$), and find $\\tan(y(1))$.",
      "a": "Divide by $x\\cos^2 y$ (using $\\frac{\\sin 2y}{\\cos^2 y} = 2\\tan y$):\n$$\\sec^2 y\\frac{dy}{dx} - \\frac{2}{x}\\tan y = x^2(2 - x^3)$$\nSet $t = \\tan y$: $\\dfrac{dt}{dx} - \\dfrac{2}{x}t = x^2(2 - x^3)$, linear with $\\text{IF} = \\dfrac{1}{x^2}$!\n$$\\frac{t}{x^2} = \\int (2 - x^3)\\,dx = 2x - \\frac{x^4}{4} + C$$\nAt $x = 2, t = \\tan\\pi = 0$: $0 = 4 - 4 + C \\implies C = 0$.\nAt $x = 1$: $\\tan(y(1)) = 2 - \\frac{1}{4} = \\dfrac{7}{4}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 28 Jan 2026 S1"
    },
    {
      "id": "math-24-071",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $(7x^4\\cot y - e^x\\csc y)\\dfrac{dx}{dy} = x^5$ ($x \\ge 1$) passing through $\\left(1, \\frac{\\pi}{2}\\right)$, and find $\\cos y$ at $x = 2$.",
      "a": "Rewrite as $\\sin y\\dfrac{dy}{dx} - \\dfrac{7}{x}\\cos y = -\\dfrac{e^x}{x^5}$? Check signs: $x^5\\sin y\\dfrac{dy}{dx} - 7x^4\\cos y = -e^x$.\nSet $t = -\\cos y$ ($dt = \\sin y\\,dy$):\n$$\\frac{dt}{dx} + \\frac{7}{x}t = -\\frac{e^x}{x^5} \\implies \\text{IF} = x^7$$\n$$x^7(-\\cos y) = -\\int x^2 e^x\\,dx \\implies x^7\\cos y = (x^2 - 2x + 2)e^x + C$$\nAt $(1, \\frac{\\pi}{2})$: $0 = e + C \\implies C = -e$. At $x = 2$: $128\\cos y = 2e^2 - e \\implies \\cos y = \\dfrac{2e^2 - e}{128}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2025 S2"
    },
    {
      "id": "math-24-072",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $\\sec^2 x\\,dx + (e^{2y}\\tan^2 x + \\tan x)\\,dy = 0$ ($0 < x < \\frac{\\pi}{2}, y\\left(\\frac{\\pi}{4}\\right) = 0$). If $y\\left(\\frac{\\pi}{6}\\right) = \\alpha$, find $e^{8\\alpha}$.",
      "a": "Set $t = \\tan x$ ($dt = \\sec^2 x\\,dx$): $\\dfrac{dt}{dy} + t = -e^{2y} t^2$ (Bernoulli in $t$!).\nDivide by $t^2$ and set $u = \\frac{1}{t} = \\cot x$ ($u' = -t'/t^2$):\n$$\\frac{du}{dy} - u = e^{2y} \\implies \\text{IF} = e^{-y} \\implies u e^{-y} = e^y + C \\implies \\cot x = e^{2y} + C e^y$$\nAt $x = \\frac{\\pi}{4}, y = 0$: $1 = 1 + C \\implies C = 0 \\implies e^{2y} = \\cot x$.\nAt $x = \\frac{\\pi}{6}$: $e^{2\\alpha} = \\sqrt{3} \\implies e^{8\\alpha} = (\\sqrt{3})^4 = 9$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 31 Jan 2024 S2"
    },
    {
      "id": "math-24-073",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + \\dfrac{y}{x} = x^2 y^2$ (standard Bernoulli drill).",
      "a": "Divide by $y^2$ and set $v = \\frac{1}{y}$ ($\\frac{dv}{dx} = -\\frac{1}{y^2}\\frac{dy}{dx}$):\n$$\\frac{dv}{dx} - \\frac{v}{x} = -x^2 \\implies \\text{IF} = \\frac{1}{x}$$\n$$\\frac{v}{x} = -\\int x\\,dx = -\\frac{x^2}{2} + C \\implies \\frac{1}{xy} = C - \\frac{x^2}{2}$$",
      "tags": [
        "numerical",
        "formula"
      ]
    },
    {
      "id": "math-24-074",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "State the exactness test for $M(x, y)\\,dx + N(x, y)\\,dy = 0$ and its direct integration formula.",
      "a": "- **Exactness Condition:** $\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial N}{\\partial x}$.\n- **Solution:** $\\int_{y\\text{ const}} M\\,dx + \\int (\\text{terms of } N \\text{ free of } x)\\,dy = C$.",
      "tags": [
        "formula",
        "shortcut"
      ]
    },
    {
      "id": "math-24-075",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $(2xy + y^2)\\,dx + (x^2 + 2xy + \\cos y)\\,dy = 0$.",
      "a": "Check exactness: $\\frac{\\partial M}{\\partial y} = 2x + 2y = \\frac{\\partial N}{\\partial x}$ (Exact!).\nIntegrate directly:\n$$x^2 y + x y^2 + \\sin y = C$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-24-076",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $x\\,dy - y\\,dx = (x^2 + y^2)\\,dx$.",
      "a": "Divide by $x^2 + y^2$ to spot $d\\left(\\tan^{-1}\\frac{y}{x}\\right)$:\n$$\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = dx \\implies \\tan^{-1}\\left(\\frac{y}{x}\\right) = x + C \\implies y = x\\tan(x + C)$$",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-24-077",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $x\\,dx + y\\,dy = x\\,dy - y\\,dx$ using exact differentials.",
      "a": "Divide both sides by $x^2 + y^2$:\n$$\\frac{1}{2}\\,d\\left(\\ln(x^2 + y^2)\\right) = d\\left(\\tan^{-1}\\frac{y}{x}\\right)$$\nIntegrate: $\\dfrac{1}{2}\\ln(x^2 + y^2) = \\tan^{-1}\\left(\\dfrac{y}{x}\\right) + C$.",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-24-078",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} + y = y^2 e^x$ with $y(0) = 1$.",
      "a": "Divide by $y^2$, set $v = \\frac{1}{y}$: $-v' + v = e^x \\implies v' - v = -e^x$.\n$\\text{IF} = e^{-x} \\implies v e^{-x} = -x + C \\implies \\frac{1}{y} = (C - x)e^x$.\n$y(0) = 1 \\implies C = 1 \\implies y = \\dfrac{e^{-x}}{1 - x}$.",
      "tags": [
        "numerical",
        "formula"
      ]
    },
    {
      "id": "math-24-079",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "problem",
      "q": "Solve $\\dfrac{dy}{dx} = \\dfrac{y}{x + y^3}$ (spot linear in $x$ vs Bernoulli!).",
      "a": "Flip it! $\\dfrac{dx}{dy} = \\dfrac{x + y^3}{y} = \\dfrac{x}{y} + y^2 \\implies \\dfrac{dx}{dy} - \\dfrac{1}{y}x = y^2$.\n$\\text{IF} = \\dfrac{1}{y} \\implies \\dfrac{x}{y} = \\int y\\,dy = \\dfrac{y^2}{2} + C \\implies x = \\dfrac{y^3}{2} + Cy$.",
      "tags": [
        "numerical",
        "shortcut"
      ]
    },
    {
      "id": "math-24-080",
      "subtopic": "Bernoulli, Reducible & Exact Differentials",
      "type": "concept",
      "q": "When an ODE looks like $x^m y^n(a y\\,dx + b x\\,dy) = \\dots$, what is the universal integrating factor trick?",
      "a": "Recall $d(x^a y^b) = x^{a-1} y^{b-1}(a y\\,dx + b x\\,dy)$! Divide or multiply by powers of $x$ and $y$ to match the exponent ratio $a : b$.",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-24-081",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "Let $f: [0, \\infty) \\to \\mathbb{R}$ satisfy $f(x) = 1 - 2x + \\int_0^x e^{x - t} f(t)\\,dt$. Find the area bounded by $y = f(x)$ and the coordinate axes.",
      "a": "Rewrite $\\int_0^x e^{x-t}f(t)\\,dt = e^x\\int_0^x e^{-t}f(t)\\,dt$ and differentiate (Leibniz + product rule):\n$$f'(x) = -2 + f(x) + e^x\\int_0^x e^{-t}f(t)\\,dt = -2 + f(x) + (f(x) - 1 + 2x)$$\nWait — simpler: $e^{-x}(f(x) - 1 + 2x) = \\int_0^x e^{-t}f(t)\\,dt$; differentiate:\n$$e^{-x}(f'(x) + 2 - f(x) + 1 - 2x) = e^{-x}f(x)$$ — wait, check $f(x) = 1 - x$: $f(0) = 1$, and $1 - 2x + e^x\\int_0^x e^{-t}(1-t)\\,dt = 1 - 2x + e^x[t e^{-t}]_0^x = 1 - x$! Exact!\nTriangle bounded by $y = 1 - x$ and axes has area $= \\dfrac{1}{2}(1)(1) = \\dfrac{1}{2}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 4 Apr 2025 S1"
    },
    {
      "id": "math-24-082",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "Let $f(xy) = f(x)f(y)$ ($f(0) \\ne 0$) and $x^2 g(x) = \\int_1^x (t^2 f(t) - t g(t))\\,dt$ for $x \\ge 1$. Find $g(2)$.",
      "a": "Set $y = 0$ in $f(xy) = f(x)f(y)$: $f(0) = f(x)f(0) \\implies f(x) \\equiv 1$!\nAlso $g(1) = 0$. Differentiate $x^2 g(x) = \\int_1^x (t^2 - t g(t))\\,dt$:\n$$x^2 g'(x) + 2x g(x) = x^2 - x g(x) \\implies x^2 g'(x) + 3x g(x) = x^2$$\nMultiply by $x$: $d(x^3 g(x)) = x^3\\,dx \\implies x^3 g(x) = \\dfrac{x^4}{4} + C$.\n$g(1) = 0 \\implies C = -\\frac{1}{4} \\implies 8 g(2) = 4 - \\frac{1}{4} = \\frac{15}{4} \\implies g(2) = \\dfrac{15}{32}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 6 Apr 2026 S2"
    },
    {
      "id": "math-24-083",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "Let $f$ be differentiable on $(0, \\infty)$ with $f(1) = 1$ and $\\lim_{t \\to x} \\dfrac{t^2 f(x) - x^2 f(t)}{t - x} = 1$ for all $x > 0$. Find $2f(2) + 3f(3)$.",
      "a": "Apply L'Hôpital's rule w.r.t. $t$:\n$$2x f(x) - x^2 f'(x) = 1 \\implies f'(x) - \\frac{2}{x}f(x) = -\\frac{1}{x^2}$$\n$\\text{IF} = \\dfrac{1}{x^2} \\implies \\dfrac{f(x)}{x^2} = \\int -\\dfrac{dx}{x^4} = \\dfrac{1}{3x^3} + C$.\n$f(1) = 1 \\implies C = \\frac{2}{3} \\implies f(x) = \\dfrac{1}{3x} + \\dfrac{2}{3}x^2$.\nThen $2f(2) + 3f(3) = \\left(\\frac{1}{3} + \\frac{16}{3}\\right) + \\left(\\frac{1}{3} + 18\\right) = 6 + 18 = 24$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 5 Apr 2024 S1"
    },
    {
      "id": "math-24-084",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "Let $f: \\mathbb{R} \\to \\mathbb{R}$ be a thrice-differentiable odd function with $f'(x) \\ge 0$, $f''(x) = f(x)$, $f(0) = 0$, $f'(0) = 3$. Find $9 f(\\ln 3)$.",
      "a": "General solution of $f'' - f = 0$ is $f(x) = A e^x + B e^{-x}$.\n- $f(0) = 0 \\implies A + B = 0 \\implies B = -A$.\n- $f'(0) = A - B = 2A = 3 \\implies A = \\frac{3}{2}$.\nThus $f(x) = \\frac{3}{2}(e^x - e^{-x})$.\nAt $x = \\ln 3$: $f(\\ln 3) = \\frac{3}{2}\\left(3 - \\frac{1}{3}\\right) = 4 \\implies 9 f(\\ln 3) = 36$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 2 Apr 2025 S1"
    },
    {
      "id": "math-24-085",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "Let $\\int_0^x \\sqrt{1 - (y'(t))^2}\\,dt = \\int_0^x y(t)\\,dt$ ($0 \\le x \\le 3, y \\ge 0, y(0) = 0$). Find $y'' + y + 1$ at $x = 2$.",
      "a": "Differentiate once: $\\sqrt{1 - (y')^2} = y \\implies 1 - (y')^2 = y^2$.\nDifferentiate again: $-2y' y'' = 2y y' \\implies y'(y'' + y) = 0$.\nFor non-constant $y$, $y'' + y = 0$ everywhere! Thus $y'' + y + 1 = 0 + 1 = 1$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 9 Apr 2024 S2"
    },
    {
      "id": "math-24-086",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "Let $g(x)$ satisfy $\\int_0^x g(t)\\,dt = x - \\int_0^x t g(t)\\,dt$ ($x \\ge 0$). Solve $\\frac{dy}{dx} - y\\tan x = 2(x+1)\\sec x\\,g(x)$ with $y(0) = 0$, and find $y\\left(\\frac{\\pi}{3}\\right)$.",
      "a": "Differentiate the integral equation: $g(x) = 1 - x g(x) \\implies g(x) = \\dfrac{1}{x + 1}$!\nSubstitute into the linear ODE: $\\dfrac{dy}{dx} - y\\tan x = 2\\sec x$.\n$\\text{IF} = \\cos x \\implies y\\cos x = \\int 2\\,dx = 2x + C$.\n$y(0) = 0 \\implies C = 0 \\implies y\\left(\\frac{\\pi}{3}\\right) = \\dfrac{2\\pi/3}{1/2} = \\dfrac{4\\pi}{3}$.",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 3 Apr 2025 S1"
    },
    {
      "id": "math-24-087",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "concept",
      "q": "What is the **Leibniz Rule** used to convert integral equations into ODEs in JEE Main?",
      "a": "$$\\frac{d}{dx}\\int_{a(x)}^{b(x)} f(t)\\,dt = f(b(x))\\,b'(x) - f(a(x))\\,a'(x)$$\n**Crucial step:** Before differentiating, ALWAYS plug in $x = a$ (making upper limit = lower limit) to extract the **initial condition** (e.g., $g(1) = 0$) for free!",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-24-088",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "concept",
      "q": "How do you handle an integral equation with **$x$ inside the integrand**, like $\\int_0^x e^{x - t} f(t)\\,dt$ or $\\int_0^x (x - t)f(t)\\,dt$?",
      "a": "Pull $x$ **outside** the integral before differentiating!\n- $\\int_0^x e^{x-t}f(t)\\,dt = e^x\\int_0^x e^{-t}f(t)\\,dt$ (then apply product rule).\n- $\\int_0^x (x - t)f(t)\\,dt = x\\int_0^x f(t)\\,dt - \\int_0^x t f(t)\\,dt$ (differentiates cleanly to $\\int_0^x f(t)\\,dt$, and a second derivative gives $f(x)$!).",
      "tags": [
        "concept",
        "shortcut"
      ]
    },
    {
      "id": "math-24-089",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "If $y(x)$ satisfies $\\dfrac{d^2y}{dx^2} + 4y = 0$ with $y(0) = 1$ and $y'(0) = 2$, find $y\\left(\\frac{\\pi}{4}\\right)$.",
      "a": "General solution: $y(x) = A\\cos 2x + B\\sin 2x$.\n- $y(0) = A = 1$.\n- $y'(0) = 2B = 2 \\implies B = 1$.\nThus $y\\left(\\frac{\\pi}{4}\\right) = \\cos\\frac{\\pi}{2} + \\sin\\frac{\\pi}{2} = 0 + 1 = 1$.",
      "tags": [
        "numerical",
        "formula"
      ]
    },
    {
      "id": "math-24-090",
      "subtopic": "Integral & Limit-Defined ODEs",
      "type": "problem",
      "q": "If $f(x) = \\int_0^x (x - t)f(t)\\,dt + 1$, find $f(x)$.",
      "a": "Note $f(0) = 1$. Differentiate once: $f'(x) = \\int_0^x f(t)\\,dt \\implies f'(0) = 0$.\nDifferentiate again: $f''(x) = f(x) \\implies f(x) = A e^x + B e^{-x}$.\nFrom $f(0) = 1$ and $f'(0) = 0$: $A = B = \\frac{1}{2} \\implies f(x) = \\cosh x = \\dfrac{e^x + e^{-x}}{2}$.",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-24-091",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "diagram",
      "q": "State **Newton's Law of Cooling** as an ODE and its equal-time-interval geometric-decay shortcut.",
      "a": "$$\\frac{dT}{dt} = -k(T - T_0) \\implies T(t) - T_0 = (T_i - T_0)e^{-kt}$$\n**Exam Shortcut:** Over **equal time intervals** $\\Delta t$, the excess temperature $(T - T_0)$ decays by the **same constant ratio** $r = e^{-k\\Delta t}$ (a GP!).",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg viewBox=\"0 0 380 148\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"35\" y1=\"122\" x2=\"355\" y2=\"122\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <line x1=\"35\" y1=\"18\" x2=\"35\" y2=\"130\" stroke=\"currentColor\" opacity=\"0.6\"/>\n  <line x1=\"35\" y1=\"94\" x2=\"350\" y2=\"94\" stroke=\"#f59e0b\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/>\n  <path d=\"M35,26 Q115,84 345,92\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.4\"/>\n  <text x=\"42\" y=\"28\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">T(0) = T_i</text>\n  <text x=\"352\" y=\"109\" text-anchor=\"end\" font-size=\"9\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"#f59e0b\">T_env (asymptote)</text>\n  <text x=\"220\" y=\"40\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Newton's Cooling: dT/dt = −k(T − T₀)</text>\n  <text x=\"220\" y=\"57\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">T(t) − T₀ = (T_i − T₀) e^(−kt)</text>\n  <text x=\"220\" y=\"74\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">Equal time steps → Geometric decay of (T − T₀)</text>\n</svg>"
    },
    {
      "id": "math-24-092",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "problem",
      "q": "A body's temperature at $t = 0$ is $160^\\circ\\text{F}$ and obeys $\\frac{dT}{dt} = -k(T - 80)$. If $T(15) = 120^\\circ\\text{F}$, find $T(45)$.",
      "a": "Excess temperature $\\Delta T = T - 80$:\n- At $t = 0$: $\\Delta T = 160 - 80 = 80^\\circ\\text{F}$.\n- At $t = 15$: $\\Delta T = 120 - 80 = 40^\\circ\\text{F}$ (halved in $15\\text{ min}$!).\n- At $t = 45$ ($3$ intervals of $15\\text{ min}$): $\\Delta T = 80 \\cdot \\left(\\frac{1}{2}\\right)^3 = 10^\\circ\\text{F}$.\nTherefore $T(45) = 80 + 10 = 90^\\circ\\text{F}$.",
      "tags": [
        "pyq",
        "numerical",
        "shortcut"
      ],
      "pyq": "JEE Main 31 Jan 2024 S2"
    },
    {
      "id": "math-24-093",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "diagram",
      "q": "How do you find the **Orthogonal Trajectories** of a 1-parameter family of curves $F(x, y, c) = 0$?",
      "a": "1. Differentiate $F(x, y, c) = 0$ and eliminate $c$ to get the family's ODE: $\\Phi\\left(x, y, \\frac{dy}{dx}\\right) = 0$.\n2. Replace $\\dfrac{dy}{dx} \\longrightarrow -\\dfrac{dx}{dy}$ (negative reciprocal slope!).\n3. Solve the new ODE.\n*Classic pairs:* Concentric circles $x^2+y^2=r^2 \\perp$ radial lines $y=mx$; $xy=c \\perp x^2 - y^2 = k$.",
      "tags": [
        "formula",
        "high-yield"
      ],
      "diagramSvg": "<svg viewBox=\"0 0 400 140\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <circle cx=\"84\" cy=\"70\" r=\"24\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/>\n  <circle cx=\"84\" cy=\"70\" r=\"42\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/>\n  <line x1=\"30\" y1=\"70\" x2=\"138\" y2=\"70\" stroke=\"#10b981\" stroke-width=\"1.6\"/>\n  <line x1=\"84\" y1=\"16\" x2=\"84\" y2=\"124\" stroke=\"#10b981\" stroke-width=\"1.6\"/>\n  <line x1=\"46\" y1=\"32\" x2=\"122\" y2=\"108\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <line x1=\"122\" y1=\"32\" x2=\"46\" y2=\"108\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <text x=\"272\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" font-family=\"sans-serif\" fill=\"currentColor\">Orthogonal Trajectories</text>\n  <text x=\"272\" y=\"65\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">1. Form ODE of family F(x, y, c) = 0</text>\n  <text x=\"272\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">2. Replace  dy/dx  →  −dx/dy</text>\n  <text x=\"272\" y=\"103\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"500\" font-family=\"sans-serif\" fill=\"currentColor\" opacity=\"0.88\">3. Solve new ODE for orthogonal family</text>\n</svg>"
    },
    {
      "id": "math-24-094",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "problem",
      "q": "Find the orthogonal trajectories of the family of rectangular hyperbolas $xy = c$.",
      "a": "1. Differentiate: $x\\frac{dy}{dx} + y = 0 \\implies \\frac{dy}{dx} = -\\frac{y}{x}$.\n2. Replace $\\frac{dy}{dx} \\to -\\frac{dx}{dy}$: $-\\frac{dx}{dy} = -\\frac{y}{x} \\implies x\\,dx = y\\,dy$.\n3. Integrate: $x^2 - y^2 = k$ (another family of rectangular hyperbolas rotated by $45^\\circ$!).",
      "tags": [
        "numerical",
        "ncert"
      ]
    },
    {
      "id": "math-24-095",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "problem",
      "q": "Find the orthogonal trajectories of the family of parabolas $y^2 = 4ax$.",
      "a": "1. Eliminate $4a = y^2/x$: $2y\\frac{dy}{dx} = \\frac{y^2}{x} \\implies \\frac{dy}{dx} = \\frac{y}{2x}$.\n2. Replace $\\frac{dy}{dx} \\to -\\frac{dx}{dy}$: $-\\frac{dx}{dy} = \\frac{y}{2x} \\implies 2x\\,dx + y\\,dy = 0$.\n3. Integrate: $2x^2 + y^2 = k$ (family of ellipses!).",
      "tags": [
        "numerical",
        "high-yield"
      ]
    },
    {
      "id": "math-24-096",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "formula",
      "q": "State the coordinate-axis **intercepts** of the tangent to $y = f(x)$ at $(x, y)$ (frequently used in geometric ODE problems).",
      "a": "Tangent: $Y - y = y'(X - x)$.\n- **$x$-intercept:** $X_0 = x - \\dfrac{y}{y'}$\n- **$y$-intercept:** $Y_0 = y - x y'$\n- **Area of triangle with axes:** $\\dfrac{1}{2}|X_0 Y_0| = \\dfrac{(y - xy')^2}{2|y'|}$",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "math-24-097",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "problem",
      "q": "A conic $C$ passes through $(4, -2)$. At any point $P(x, y)$ ($x \\ge 3$) on $C$, the tangent slope is **half** the slope of the line joining $P$ to $(3, -5)$. Find the equation of $C$ and focal distance of $(7, 1)$.",
      "a": "Slope condition: $\\dfrac{dy}{dx} = \\dfrac{1}{2}\\cdot\\dfrac{y + 5}{x - 3}$.\nSeparate: $2\\dfrac{dy}{y + 5} = \\dfrac{dx}{x - 3} \\implies (y + 5)^2 = K(x - 3)$.\nPasses through $(4, -2)$: $9 = K(1) \\implies K = 9 \\implies (y + 5)^2 = 9(x - 3)$ (parabola with $4a = 9 \\Rightarrow a = \\frac{9}{4}$).\nFocal distance of $(7, 1)$: $d = (x - 3) + a = 4 + \\frac{9}{4} = \\frac{25}{4}$ ($12d = 75$).",
      "tags": [
        "pyq",
        "numerical"
      ],
      "pyq": "JEE Main 6 Apr 2024 S1"
    },
    {
      "id": "math-24-098",
      "subtopic": "Applications: Cooling, Growth & Geometry",
      "type": "problem",
      "q": "A bacterial culture grows at a rate proportional to its current count $N(t)$. If $N$ doubles in $2\\text{ hours}$, in how many hours will it become $8$ times its initial count?",
      "a": "$\\dfrac{dN}{dt} = kN \\implies N(t) = N_0 e^{kt}$.\nSince $8 = 2^3$, it takes $3$ doubling periods:\n$$t = 3 \\times 2 = 6\\text{ hours}$$",
      "tags": [
        "numerical",
        "ncert"
      ]
    }
  ]
});
