window.JEE_REGISTER_CHAPTER({
  "id": "math-22",
  "subject": "Mathematics",
  "name": "Definite Integration",
  "shortName": "Definite Integration",
  "priority": "high",
  "upgraded": true,
  "cards": [
    {
      "id": "math-22-001",
      "type": "formula",
      "subtopic": "King's Property & Symmetric Pairing",
      "q": "State **King's Property** and its 3 highest-frequency JEE Main corollaries.",
      "a": "- **King's Rule:** $\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$.\n- **Corollary 1:** $\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx = \\mathbf{\\frac{b - a}{2}}$.\n- **Corollary 2 (Exponential Pairing):** If $g$ is even and $h$ is odd, $\\int_{-a}^a \\frac{g(x)}{1 + b^{h(x)}}\\,dx = \\mathbf{\\int_0^a g(x)\\,dx}$.\n- **Corollary 3 ($x$-killer):** If $f(a+b-x) = f(x)$, then $\\int_a^b x f(x)\\,dx = \\mathbf{\\frac{a+b}{2}\\int_a^b f(x)\\,dx}$.",
      "trap": "King's Property + Exponential Pairing appear in 15+ shifts EVERY SINGLE YEAR in JEE Main!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 270\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"270\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">King's Property &amp; Symmetric Pairing (Highest-Yield JEE Main Tool)</text>\n  <!-- Left: King's reflection -->\n  <rect x=\"16\" y=\"42\" width=\"298\" height=\"212\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"165\" y=\"64\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">King's Rule: x → a + b − x</text>\n  <line x1=\"40\" y1=\"168\" x2=\"290\" y2=\"168\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <path d=\"M 60 168 L 60 120 Q 140 72 270 142 L 270 168 Z\" fill=\"#38bdf8\" fill-opacity=\"0.22\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"165\" y1=\"80\" x2=\"165\" y2=\"176\" stroke=\"#facc15\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>\n  <text x=\"60\" y=\"186\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-family=\"sans-serif\">a</text>\n  <text x=\"165\" y=\"186\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"10\" font-family=\"sans-serif\">(a+b)/2</text>\n  <text x=\"270\" y=\"186\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-family=\"sans-serif\">b</text>\n  <text x=\"165\" y=\"212\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">∫ₐᵇ f(x) / [f(x) + f(a+b−x)] dx</text>\n  <text x=\"165\" y=\"234\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">= (b − a) / 2</text>\n  <!-- Right: Exponential pairing -->\n  <rect x=\"326\" y=\"42\" width=\"298\" height=\"212\" rx=\"8\" fill=\"#1e293b\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/>\n  <text x=\"475\" y=\"64\" text-anchor=\"middle\" fill=\"#c4b5fd\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Symmetric Pairing on [−a, a]</text>\n  <text x=\"475\" y=\"96\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">When g(x) is EVEN &amp; h(x) is ODD:</text>\n  <text x=\"475\" y=\"124\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">∫₋ₐᵃ g(x) / (1 + b^h(x)) dx</text>\n  <text x=\"475\" y=\"150\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">= ∫₀ᵃ g(x) dx</text>\n  <text x=\"475\" y=\"182\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">Because 1/(1+b^h) + 1/(1+b^−h) = 1!</text>\n  <text x=\"475\" y=\"208\" text-anchor=\"middle\" fill=\"#fda4af\" font-size=\"10\" font-family=\"sans-serif\">Also kills x in ∫ₐᵇ x f(x) dx when f(a+b−x)=f(x):</text>\n  <text x=\"475\" y=\"230\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">I₁ / I₂ = (a + b) / 2</text>\n</svg>"
    },
    {
      "id": "math-22-002",
      "type": "formula",
      "subtopic": "Queen's Property, Periodicity & Odd/Even",
      "q": "State **Queen's Property**, **Even/Odd Property**, and **Periodicity Property** of definite integrals.",
      "a": "- **Queen's Rule:** $\\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x) + f(2a-x)]\\,dx$ ($= 2\\int_0^a f(x)\\,dx$ if $f(2a-x)=f(x)$; $= 0$ if $f(2a-x)=-f(x)$).\n- **Even/Odd:** $\\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx$ (even) or $0$ (odd).\n- **Periodicity (period $T$):** $\\int_0^{nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$, and $\\int_a^{a+nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$.",
      "trap": "Watch out: ALWAYS check if the integrand is bounded/continuous on $[-a, a]$ before claiming an odd integral is $0$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-003",
      "type": "formula",
      "subtopic": "Newton–Leibniz Rule & Limit of a Sum",
      "q": "State the **Newton–Leibniz differentiation rule** and the **Riemann sum (Limit of a Sum)** conversion.",
      "a": "- **Newton–Leibniz:** $\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h'(x) - f(g(x))g'(x)$.\n- **Riemann Sum:** $\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=an}^{bn} f\\left(\\frac{r}{n}\\right) = \\int_a^b f(x)\\,dx$.",
      "trap": "If $x$ ALSO appears inside the integrand (e.g., $\\int_0^x (x-t)f(t)\\,dt$), pull $x$ outside BEFORE differentiating!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 250\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"250\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">Newton–Leibniz Rule &amp; Limit of a Sum (Riemann Integral)</text>\n  <rect x=\"16\" y=\"42\" width=\"298\" height=\"192\" rx=\"8\" fill=\"#1e293b\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n  <text x=\"165\" y=\"66\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Newton–Leibniz Differentiation</text>\n  <text x=\"165\" y=\"96\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">F(x) = ∫_{g(x)}^{h(x)} f(t) dt</text>\n  <text x=\"165\" y=\"128\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">F'(x) = f(h(x))·h'(x) − f(g(x))·g'(x)</text>\n  <text x=\"165\" y=\"162\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">1. For limits: 0/0 form → L'Hôpital + Leibniz</text>\n  <text x=\"165\" y=\"184\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">2. For local extrema: sign chart of F'(x)</text>\n  <text x=\"165\" y=\"206\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">3. For integral eqns: differentiate → ODE!</text>\n\n  <rect x=\"326\" y=\"42\" width=\"298\" height=\"192\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"475\" y=\"66\" text-anchor=\"middle\" fill=\"#fcd34d\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Limit of a Sum (Riemann Sum)</text>\n  <text x=\"475\" y=\"96\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">lim_{n→∞} (1/n) Σ_{r=an}^{bn} f(r/n)</text>\n  <text x=\"475\" y=\"128\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"13\" font-weight=\"bold\" font-family=\"sans-serif\">= ∫ₐᵇ f(x) dx</text>\n  <text x=\"475\" y=\"162\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">• Replace (r/n) → x</text>\n  <text x=\"475\" y=\"184\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">• Replace (1/n) → dx</text>\n  <text x=\"475\" y=\"206\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">• Limits: lim(r_min/n) to lim(r_max/n)</text>\n</svg>"
    },
    {
      "id": "math-22-004",
      "type": "formula",
      "subtopic": "Walli's Formula & Beta/Gamma Function",
      "q": "State **Walli's formula** for $\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx$ and the **Beta–Gamma identity**.",
      "a": "- **Beta Function:** $B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)} = \\frac{(m-1)!(n-1)!}{(m+n-1)!}$ (for $m, n \\in \\mathbb{N}$).\n- **Trig form:** $\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx = \\frac{1}{2}B\\left(\\frac{m+1}{2}, \\frac{n+1}{2}\\right)$.\n- **Walli's shortcut:** $\\frac{(m-1)(m-3)\\cdots \\times (n-1)(n-3)\\cdots}{(m+n)(m+n-2)\\cdots} \\times k$, where $k = \\frac{\\pi}{2}$ ONLY if **both $m$ and $n$ are even**, else $k = 1$.",
      "trap": "Also memorize the Beta identity $B(m+1, n) + B(m, n+1) = B(m, n)$ (tested directly in 24 Jan 2025!).",
      "diagramSvg": null
    },
    {
      "id": "math-22-005",
      "type": "formula",
      "subtopic": "Inverse-Function Integral Identity",
      "q": "State the **Inverse-Function Integral Identity** for a strictly monotonic function $f$ on $[a, b]$.",
      "a": "$$\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b\\,f(b) - a\\,f(a)$$",
      "trap": "Look for two integrals whose integrands are inverses AND whose limits match $f(a), f(b)$ — 5-second answer!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 240\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"240\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">Inverse-Function Integral Identity (2026 PYQ Classic)</text>\n  <!-- Visual rectangle -->\n  <rect x=\"40\" y=\"48\" width=\"220\" height=\"160\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <path d=\"M 80 180 Q 140 160 230 72\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/>\n  <rect x=\"40\" y=\"180\" width=\"40\" height=\"28\" fill=\"#475569\" fill-opacity=\"0.6\" stroke=\"#94a3b8\" stroke-width=\"1\"/>\n  <line x1=\"80\" y1=\"180\" x2=\"80\" y2=\"208\" stroke=\"#facc15\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"230\" y1=\"72\" x2=\"230\" y2=\"208\" stroke=\"#34d399\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"40\" y1=\"72\" x2=\"230\" y2=\"72\" stroke=\"#34d399\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"40\" y1=\"180\" x2=\"80\" y2=\"180\" stroke=\"#facc15\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>\n  <text x=\"80\" y=\"224\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"11\" font-family=\"sans-serif\">a</text>\n  <text x=\"230\" y=\"224\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">b</text>\n  <text x=\"26\" y=\"184\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"10\" font-family=\"sans-serif\">f(a)</text>\n  <text x=\"26\" y=\"76\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"10\" font-family=\"sans-serif\">f(b)</text>\n  <text x=\"165\" y=\"162\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">∫ f(x) dx</text>\n  <text x=\"118\" y=\"114\" text-anchor=\"middle\" fill=\"#c4b5fd\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">∫ f⁻¹(y) dy</text>\n  <!-- Formula box -->\n  <rect x=\"284\" y=\"48\" width=\"336\" height=\"160\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"452\" y=\"78\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">Geometric Rectangle Identity</text>\n  <text x=\"452\" y=\"110\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">∫ₐᵇ f(x) dx + ∫_{f(a)}^{f(b)} f⁻¹(y) dy</text>\n  <text x=\"452\" y=\"138\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"14\" font-weight=\"bold\" font-family=\"sans-serif\">= b·f(b) − a·f(a)</text>\n  <text x=\"452\" y=\"172\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"10\" font-family=\"sans-serif\">2 Apr 2026 S1: f(x)=log₂(x²+4), f⁻¹(y)=√(2ʸ−4)</text>\n  <text x=\"452\" y=\"192\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">Instant 5-sec answer: 2√3·4 − 0·2 = 8√3!</text>\n</svg>"
    },
    {
      "id": "math-22-006",
      "type": "formula",
      "subtopic": "Must-Know Standard Definite Integrals",
      "q": "Memorize these **6 standard JEE definite integral values**.",
      "a": "1. $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx = -\\frac{\\pi}{2}\\ln 2$.\n2. $\\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx = \\frac{\\pi}{8}\\ln 2$.\n3. $\\int_0^\\pi \\frac{x\\sin x}{1+\\cos^2 x}\\,dx = \\frac{\\pi^2}{4}$.\n4. $\\int_0^\\infty \\frac{\\ln x}{x^2 + a^2}\\,dx = \\frac{\\pi\\ln a}{2a}$ ($a > 0$; equals $0$ when $a = 1$!).\n5. $\\int_0^{\\pi/2} \\frac{dx}{a^2\\cos^2 x + b^2\\sin^2 x} = \\frac{\\pi}{2ab}$ ($a,b > 0$).\n6. $\\int_0^\\pi \\frac{dx}{1 - 2a\\cos x + a^2} = \\frac{\\pi}{|1 - a^2|}$ ($a \\neq \\pm 1$).",
      "trap": "Formula #4 appeared in 5 Apr 2026 S1, #5 in 3 Apr 2025 S2, and #6 in 27 Jan 2024 S2!",
      "diagramSvg": null
    },
    {
      "id": "math-22-007",
      "type": "formula",
      "subtopic": "Estimation & Integral Inequalities",
      "q": "State the two key definite integral inequalities used in JEE Main.",
      "a": "1. **Min–Max Bound:** If $m \\le f(x) \\le M$ on $[a, b]$, then $m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)$.\n2. **Cauchy–Schwarz for Integrals:** $\\left(\\int_a^b f(x)g(x)\\,dx\\right)^2 \\le \\left(\\int_a^b f(x)^2\\,dx\\right)\\left(\\int_a^b g(x)^2\\,dx\\right)$.",
      "trap": "Equality in Cauchy–Schwarz holds iff $f(x) = k g(x)$ identically on $[a, b]$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-008",
      "type": "problem",
      "subtopic": "Orthocentre + King's Rule (2024 S1)",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** Let $(a, b)$ be the orthocentre of the triangle with vertices $(1,2),(2,3),(3,1)$. If $I_1 = \\int_a^b x\\sin(4x-x^2)\\,dx$ and $I_2 = \\int_a^b \\sin(4x-x^2)\\,dx$, find $36\\frac{I_1}{I_2}$.",
      "a": "**$72$.**\n- Computing orthocentre gives $a + b = 4$ (note $4x - x^2 = x(4-x)$ is symmetric under $x \\to 4 - x$!).\n- By King's rule, $I_1 = \\frac{a+b}{2}I_2 = 2 I_2 \\implies 36\\frac{I_1}{I_2} = \\mathbf{72}$.",
      "trap": "Even before finishing the orthocentre, notice $4x - x^2$ screams $a + b = 4$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-009",
      "type": "problem",
      "subtopic": "Rationalising Square Roots (2024 S1)",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** If $\\int_0^1 \\frac{dx}{\\sqrt{3+x}+\\sqrt{1+x}} = a + b\\sqrt{2} + c\\sqrt{3}$ ($a,b,c\\in\\mathbb{Q}$), find $2a + 3b - 4c$.",
      "a": "**$8$.**\n- Rationalise: $\\frac{1}{2}\\int_0^1 (\\sqrt{3+x} - \\sqrt{1+x})\\,dx = \\frac{1}{3}\\left[(3+x)^{3/2}-(1+x)^{3/2}\\right]_0^1$.\n- Evaluate: $\\frac{1}{3}[(8 - 2\\sqrt{2}) - (3\\sqrt{3} - 1)] = 3 - \\frac{2}{3}\\sqrt{2} - \\sqrt{3}$.\n- Thus $a = 3, b = -\\frac{2}{3}, c = -1 \\implies 2(3) + 3(-\\frac{2}{3}) - 4(-1) = 6 - 2 + 4 = \\mathbf{8}$.",
      "trap": "Always verify $(3+1) - (1+1) = 2$ in the rationalised denominator!",
      "diagramSvg": null
    },
    {
      "id": "math-22-010",
      "type": "problem",
      "subtopic": "Poisson Integral ∫₀^π dx/(1 − 2a cos x + a²) (2024 S2)",
      "q": "**[JEE Main 27 Jan 2024, Shift 2]** For $0 < a < 1$, evaluate $\\int_0^\\pi \\frac{dx}{1 - 2a\\cos x + a^2}$.",
      "a": "**$\\frac{\\pi}{1 - a^2}$.**\n- Put $t = \\tan(x/2)$ ($x: 0\\to\\pi \\implies t: 0\\to\\infty$):\n- $\\int_0^\\infty \\frac{2\\,dt}{(1+a^2)(1+t^2) - 2a(1-t^2)} = \\int_0^\\infty \\frac{2\\,dt}{(1-a)^2 + (1+a)^2 t^2} = \\frac{2}{(1-a)(1+a)}\\cdot\\frac{\\pi}{2} = \\mathbf{\\frac{\\pi}{1 - a^2}}$.",
      "trap": "For $a > 1$, the answer is $\\frac{\\pi}{a^2 - 1}$ — in general $\\frac{\\pi}{|1 - a^2|}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-011",
      "type": "problem",
      "subtopic": "Exponential Pairing + Odd/Even Split (2024 S1)",
      "q": "**[JEE Main 29 Jan 2024, Shift 1]** If $\\int_{-\\pi/2}^{\\pi/2}\\left[\\frac{x^2\\cos x}{1+\\pi^x} + \\frac{1+\\sin^2 x}{1+e^{\\sin x^{2023}}}\\right]dx = \\frac{\\pi}{4}(\\pi + a) - 2$, find $a$.",
      "a": "**$a = 3$.**\n- Both denominators have $1 + b^{\\text{odd}(x)}$ with even numerators!\n- Integral collapses to $\\int_0^{\\pi/2} (x^2\\cos x + 1 + \\sin^2 x)\\,dx$.\n- $\\int_0^{\\pi/2} x^2\\cos x\\,dx = \\frac{\\pi^2}{4} - 2$; $\\int_0^{\\pi/2}(1+\\sin^2 x)\\,dx = \\frac{\\pi}{2} + \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.\n- Total $= \\frac{\\pi}{4}(\\pi + 3) - 2 \\implies a = \\mathbf{3}$.",
      "trap": "Exponential pairing kills BOTH $1+\\pi^x$ and $1+e^{\\sin x^{2023}}$ in 1 second!",
      "diagramSvg": null
    },
    {
      "id": "math-22-012",
      "type": "problem",
      "subtopic": "Modulus Split of √(1 − sin 2x) (2024 S2)",
      "q": "**[JEE Main 29 Jan 2024, Shift 2]** If $\\int_{\\pi/6}^{\\pi/3} \\sqrt{1 - \\sin 2x}\\,dx = \\alpha + \\beta\\sqrt{2} + \\gamma\\sqrt{3}$ ($\\alpha,\\beta,\\gamma\\in\\mathbb{Q}$), find $3\\alpha + 4\\beta - \\gamma$.",
      "a": "**$6$.**\n- $\\sqrt{1 - \\sin 2x} = |\\sin x - \\cos x|$, which changes sign at $x = \\frac{\\pi}{4}$.\n- $\\int_{\\pi/6}^{\\pi/4}(\\cos x - \\sin x)\\,dx + \\int_{\\pi/4}^{\\pi/3}(\\sin x - \\cos x)\\,dx = 2\\left(\\sqrt{2} - \\frac{1+\\sqrt{3}}{2}\\right) = -1 + 2\\sqrt{2} - \\sqrt{3}$.\n- $3(-1) + 4(2) - (-1) = \\mathbf{6}$.",
      "trap": "NEVER drop the absolute value on $\\sqrt{(\\sin x - \\cos x)^2}$ — without $|\\cdot|$, the integral would wrongly cancel to $0$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-013",
      "type": "problem",
      "subtopic": "Limit of a Sum with Partial Fractions (2024 S1)",
      "q": "**[JEE Main 30 Jan 2024, Shift 1]** Evaluate $\\lim_{n\\to\\infty} \\sum_{k=1}^n \\frac{n^3}{(n^2+k^2)(n^2+3k^2)}$.",
      "a": "**$\\frac{13\\pi}{8(4\\sqrt{3}+3)}$** (equivalently $\\frac{\\pi(4\\sqrt{3}-3)}{24}$).\n- Rewrite as $\\frac{1}{n}\\sum_{k=1}^n \\frac{1}{(1+(k/n)^2)(1+3(k/n)^2)} = \\int_0^1 \\frac{dx}{(1+x^2)(1+3x^2)}$.\n- Partial fractions: $\\frac{1}{(1+x^2)(1+3x^2)} = \\frac{1}{2}\\left(\\frac{3}{1+3x^2} - \\frac{1}{1+x^2}\\right)$.\n- Integrate: $\\frac{1}{2}\\left[\\sqrt{3}\\tan^{-1}(\\sqrt{3}x) - \\tan^{-1}x\\right]_0^1 = \\frac{1}{2}\\left(\\frac{\\pi}{\\sqrt{3}} - \\frac{\\pi}{4}\\right) = \\frac{\\pi(4\\sqrt{3}-3)}{24} = \\mathbf{\\frac{13\\pi}{8(4\\sqrt{3}+3)}}$.",
      "trap": "Rationalising $(4\\sqrt{3}-3) = \\frac{48-9}{4\\sqrt{3}+3} = \\frac{39}{4\\sqrt{3}+3}$ matches NTA's exact option B!",
      "diagramSvg": null
    },
    {
      "id": "math-22-014",
      "type": "problem",
      "subtopic": "Greatest Integer Integral of √(10x/(x+1)) (2024 S1)",
      "q": "**[JEE Main 30 Jan 2024, Shift 1]** Evaluate $9\\int_0^9 \\left[\\sqrt{\\frac{10x}{x+1}}\\right]\\,dx$, where $[\\cdot]$ is the greatest integer function.",
      "a": "**$155$.**\n- $u(x) = \\sqrt{\\frac{10x}{x+1}}$ increases from $0$ (at $x=0$) to $3$ (at $x=9$).\n- Breakpoints: $u = 1 \\implies \\frac{10x}{x+1} = 1 \\implies x = \\frac{1}{9}$; $u = 2 \\implies \\frac{10x}{x+1} = 4 \\implies x = \\frac{2}{3}$.\n- $\\int_0^9 [u]\\,dx = 0\\cdot\\frac{1}{9} + 1\\cdot\\left(\\frac{2}{3} - \\frac{1}{9}\\right) + 2\\cdot\\left(9 - \\frac{2}{3}\\right) = \\frac{5}{9} + \\frac{50}{3} = \\frac{155}{9} \\implies 9I = \\mathbf{155}$.",
      "trap": "For $[f(x)]$ with monotonic $f(x)$, just find where $f(x)$ hits integers $1, 2, 3, \\dots$ and sum rectangle areas!",
      "diagramSvg": null
    },
    {
      "id": "math-22-015",
      "type": "problem",
      "subtopic": "Newton–Leibniz Local Extrema Sign Chart (2024 S1)",
      "q": "**[JEE Main 31 Jan 2024, Shift 1]** Let $f(x) = \\int_{-1}^x (e^t-1)^{11}(2t-1)^5(t-2)^7(t-3)^{12}(2t-10)^{61}\\,dt$. Let $p$ = sum of squares of local maxima $x$, $q$ = sum of local minima $x$. Find $p^2 + 2q$.",
      "a": "**$27$.**\n- $f'(x) = (e^x-1)^{11}(2x-1)^5(x-2)^7(x-3)^{12}(2x-10)^{61}$.\n- Odd-power roots (sign changes): $x = 0, \\frac{1}{2}, 2, 5$ ($x=3$ has even power $12$, no sign change!).\n- Sign of $f'$: $+ \\;(-\\infty,0)\\; - \\;(0,1/2)\\; + \\;(1/2,2)\\; - \\;(2,5)\\; + \\;(5,\\infty)$.\n- Local maxima ($+ \\to -$): $x = 0, 2 \\implies p = 0^2 + 2^2 = 4$.\n- Local minima ($- \\to +$): $x = \\frac{1}{2}, 5 \\implies q = \\frac{11}{2}$.\n- $p^2 + 2q = 16 + 11 = \\mathbf{27}$.",
      "trap": "Even exponents like $(t-3)^{12}$ NEVER produce a local extremum!",
      "diagramSvg": null
    },
    {
      "id": "math-22-016",
      "type": "problem",
      "subtopic": "King's Rule with Functional Property f(a)+f(1−a)=1 (2024 S1)",
      "q": "**[JEE Main 31 Jan 2024, Shift 1]** Let $f(x) = \\frac{4^x}{4^x + 2}$ ($a \\neq 1/2$). If $M = \\int_{f(a)}^{f(1-a)} x\\sin^4(x(1-x))\\,dx$ and $N = \\int_{f(a)}^{f(1-a)} \\sin^4(x(1-x))\\,dx$ satisfy $\\alpha M = \\beta N$ ($\\alpha,\\beta\\in\\mathbb{N}$), find least $\\alpha^2 + \\beta^2$.",
      "a": "**$5$.**\n- Classic identity: $f(a) + f(1-a) = \\frac{4^a}{4^a+2} + \\frac{4/4^a}{4/4^a+2} = \\frac{4^a}{4^a+2} + \\frac{2}{2+4^a} = 1$.\n- By King's rule, $M = \\frac{f(a)+f(1-a)}{2}N = \\frac{1}{2}N \\implies 2M = N$.\n- Least $\\alpha = 2, \\beta = 1 \\implies \\alpha^2 + \\beta^2 = \\mathbf{5}$.",
      "trap": "Memorize $f(x) = \\frac{a^x}{a^x + \\sqrt{a}} \\implies f(x) + f(1-x) = 1$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-017",
      "type": "problem",
      "subtopic": "King's Rule + tan Substitution (1 Feb 2024 S1)",
      "q": "**[JEE Main 1 Feb 2024, Shift 1]** Evaluate $\\int_0^{\\pi/4} \\frac{x\\,dx}{\\sin^4(2x) + \\cos^4(2x)}$.",
      "a": "**$\\frac{\\sqrt{2}\\pi^2}{32}$.**\n- King's rule ($x \\to \\frac{\\pi}{4} - x$): $I = \\frac{\\pi}{8}\\int_0^{\\pi/4} \\frac{dx}{\\sin^4 2x + \\cos^4 2x} = \\frac{\\pi}{16}\\int_0^{\\pi/2} \\frac{du}{\\sin^4 u + \\cos^4 u}$.\n- Divide by $\\cos^4 u$, put $t = \\tan u$: $\\int_0^\\infty \\frac{(1+t^2)\\,dt}{t^4+1} = \\frac{\\pi}{\\sqrt{2}}$.\n- Thus $I = \\frac{\\pi}{16}\\cdot\\frac{\\pi}{\\sqrt{2}} = \\mathbf{\\frac{\\sqrt{2}\\pi^2}{32}}$.",
      "trap": "Memorize $\\int_0^{\\pi/2} \\frac{dx}{\\sin^4 x + \\cos^4 x} = \\frac{\\pi}{\\sqrt{2}}$ — it saves 2 minutes in JEE Main!",
      "diagramSvg": null
    },
    {
      "id": "math-22-018",
      "type": "problem",
      "subtopic": "Symmetric Cubic Cancels to Zero (1 Feb 2024 S2)",
      "q": "**[JEE Main 1 Feb 2024, Shift 2]** Evaluate $\\int_0^1 (2x^3 - 3x^2 - x + 1)^{1/3}\\,dx$.",
      "a": "**$0$.**\n- Apply King's rule $x \\to 1 - x$: $2(1-x)^3 - 3(1-x)^2 - (1-x) + 1 = -(2x^3 - 3x^2 - x + 1)$!\n- Since $f(1-x) = -f(x)$, $I = -I \\implies I = \\mathbf{0}$.",
      "trap": "Whenever a messy cube-root polynomial appears on $[0, 1]$, ALWAYS check $f(1-x) = -f(x)$ first!",
      "diagramSvg": null
    },
    {
      "id": "math-22-019",
      "type": "problem",
      "subtopic": "Power Reduction of cos⁴x on [0, π/3] (1 Feb 2024 S2)",
      "q": "**[JEE Main 1 Feb 2024, Shift 2]** If $\\int_0^{\\pi/3} \\cos^4 x\\,dx = a\\pi + b\\sqrt{3}$ ($a, b \\in \\mathbb{Q}$), find $9a + 8b$.",
      "a": "**$2$.**\n- $\\cos^4 x = \\left(\\frac{1+\\cos 2x}{2}\\right)^2 = \\frac{3}{8} + \\frac{1}{2}\\cos 2x + \\frac{1}{8}\\cos 4x$.\n- Integrate on $[0, \\pi/3]$: $\\frac{\\pi}{8} + \\frac{1}{4}\\cdot\\frac{\\sqrt{3}}{2} + \\frac{1}{32}\\left(-\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{8} + \\frac{7\\sqrt{3}}{64}$.\n- $9\\left(\\frac{1}{8}\\right) + 8\\left(\\frac{7}{64}\\right) = \\frac{9}{8} + \\frac{7}{8} = \\mathbf{2}$.",
      "trap": "Notice $\\sin(4\\pi/3) = -\\frac{\\sqrt{3}}{2}$ (negative in Q-III!) — watch that sign!",
      "diagramSvg": null
    },
    {
      "id": "math-22-020",
      "type": "problem",
      "subtopic": "Newton–Leibniz Functional Identity F(x²) = x⁴ + x⁵ (1 Feb 2024 S2)",
      "q": "**[JEE Main 1 Feb 2024, Shift 2]** Let $F(x) = \\int_0^x t f(t)\\,dt$. If $F(x^2) = x^4 + x^5$ for $x > 0$, find $\\sum_{r=1}^{12} f(r^2)$.",
      "a": "**$219$.**\n- Differentiate $F(x^2) = x^4 + x^5$: $F'(x^2)\\cdot 2x = 4x^3 + 5x^4$.\n- Since $F'(u) = u f(u)$, $x^2 f(x^2)\\cdot 2x = 4x^3 + 5x^4 \\implies f(x^2) = 2 + \\frac{5}{2}x$.\n- $\\sum_{r=1}^{12} \\left(2 + \\frac{5}{2}r\\right) = 24 + \\frac{5}{2}\\cdot\\frac{12\\times 13}{2} = 24 + 195 = \\mathbf{219}$.",
      "trap": "Identical template repeated in **28 Jan 2025 S2** with $g(x^3) = x^6 + x^7$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-021",
      "type": "problem",
      "subtopic": "Newton–Leibniz + L'Hôpital Limit (4 Apr 2024 S2)",
      "q": "**[JEE Main 4 Apr 2024, Shift 2]** Let $f(x) = \\int_0^x (t + \\sin(1 - e^t))\\,dt$. Find $\\lim_{x\\to 0} \\frac{f(x)}{x^3}$.",
      "a": "**$-\\frac{1}{6}$.**\n- Apply L'Hôpital's rule + Newton–Leibniz once: $\\lim_{x\\to 0} \\frac{x + \\sin(1 - e^x)}{3x^2}$.\n- Expand $1 - e^x = -x - \\frac{x^2}{2} + O(x^3)$, so $\\sin(1 - e^x) = -x - \\frac{x^2}{2} + O(x^3)$.\n- Thus $x + \\sin(1 - e^x) = -\\frac{x^2}{2} + O(x^3) \\implies \\lim_{x\\to 0} \\frac{-x^2/2}{3x^2} = \\mathbf{-\\frac{1}{6}}$.",
      "trap": "After ONE L'Hôpital + Leibniz step, Taylor expansion is much cleaner than differentiating $\\sin(1-e^x)$ twice more!",
      "diagramSvg": null
    },
    {
      "id": "math-22-022",
      "type": "problem",
      "subtopic": "Exponential Pairing with cos(αx) (4 Apr 2024)",
      "q": "**[JEE Main 4 Apr 2024]** If $\\int_{-1}^1 \\frac{\\cos(\\alpha x)}{1 + 3^x}\\,dx = \\frac{2}{\\pi}$, find a value of $\\alpha$.",
      "a": "**$\\alpha = \\frac{\\pi}{2}$.**\n- Exponential pairing ($\\cos\\alpha x$ is even): $I = \\int_0^1 \\cos(\\alpha x)\\,dx = \\frac{\\sin\\alpha}{\\alpha} = \\frac{2}{\\pi}$.\n- Test $\\alpha = \\frac{\\pi}{2}$: $\\frac{\\sin(\\pi/2)}{\\pi/2} = \\mathbf{\\frac{2}{\\pi}}$!",
      "trap": "Pairing kills $1 + 3^x$ in 1 second!",
      "diagramSvg": null
    },
    {
      "id": "math-22-023",
      "type": "problem",
      "subtopic": "Symmetric Odd/Even Split on [−π, π] (5 Apr 2024 S1)",
      "q": "**[JEE Main 5 Apr 2024, Shift 1]** Evaluate $\\int_{-\\pi}^{\\pi} \\frac{2y(1 + \\sin y)}{1 + \\cos^2 y}\\,dy$.",
      "a": "**$\\pi^2$.**\n- Split: $\\frac{2y}{1+\\cos^2 y}$ is **odd** (integrates to $0$!), while $\\frac{2y\\sin y}{1+\\cos^2 y}$ is **even**.\n- $I = 4\\int_0^\\pi \\frac{y\\sin y}{1+\\cos^2 y}\\,dy = 4\\cdot\\frac{\\pi}{2}\\int_0^\\pi \\frac{\\sin y}{1+\\cos^2 y}\\,dy$ (King's rule).\n- Put $t = \\cos y$: $2\\pi\\int_{-1}^1 \\frac{dt}{1+t^2} = 2\\pi\\left(\\frac{\\pi}{2}\\right) = \\mathbf{\\pi^2}$.",
      "trap": "Always split into odd + even parts BEFORE applying King's rule!",
      "diagramSvg": null
    },
    {
      "id": "math-22-024",
      "type": "problem",
      "subtopic": "Beta Function Substitution (5 Apr 2024 S2)",
      "q": "**[JEE Main 5 Apr 2024, Shift 2]** Given $B(m,n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx$, if $\\int_0^1 (1 - x^{10})^{20}\\,dx = a\\cdot B(b, c)$, find $100(a + b + c)$.",
      "a": "**$2120$.**\n- Put $t = x^{10} \\implies x = t^{1/10},\\; dx = \\frac{1}{10}t^{-9/10}\\,dt$.\n- Integral $= \\frac{1}{10}\\int_0^1 t^{1/10 - 1}(1-t)^{21 - 1}\\,dt = \\frac{1}{10}B\\left(\\frac{1}{10}, 21\\right)$.\n- $a = 0.1, b = 0.1, c = 21 \\implies 100(0.1 + 0.1 + 21) = \\mathbf{2120}$.",
      "trap": "Beta-function substitution $t = x^k$ repeated across THREE April 2024 shifts (5 Apr, 6 Apr, 8 Apr)!",
      "diagramSvg": null
    },
    {
      "id": "math-22-025",
      "type": "problem",
      "subtopic": "Consecutive Beta Ratio (8 Apr 2024 S1)",
      "q": "**[JEE Main 8 Apr 2024, Shift 1]** Let $I_n = \\int_0^1 (1 - x^k)^n\\,dx$. If $147 I_{20} = 148 I_{21}$, find $k$.",
      "a": "**$k = 7$.**\n- By parts (or Beta ratio): $\\frac{I_n}{I_{n-1}} = \\frac{nk}{nk + 1}$.\n- For $n = 21$: $\\frac{I_{21}}{I_{20}} = \\frac{21k}{21k + 1} = \\frac{147}{148} \\implies 21k = 147 \\implies k = \\mathbf{7}$.",
      "trap": "Memorize this Beta-reduction ratio: for $I_n = \\int_0^1 (1-x^k)^n\\,dx$, $\\frac{I_n}{I_{n-1}} = \\frac{nk}{nk+1}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-026",
      "type": "problem",
      "subtopic": "King's Rule After ln x Substitution (23 Jan 2025 S1)",
      "q": "**[JEE Main 23 Jan 2025, Shift 1]** Evaluate $\\int_{e^2}^{e^4} \\frac{1}{x}\\frac{e^{((\\ln x)^2+1)^{-1}}}{e^{((\\ln x)^2+1)^{-1}} + e^{((6-\\ln x)^2+1)^{-1}}}\\,dx$.",
      "a": "**$1$.**\n- Put $t = \\ln x \\implies dt = \\frac{dx}{x}$, limits become $t \\in [2, 4]$.\n- Integrand is $\\frac{g(t)}{g(t) + g(6-t)}$ where $2 + 4 = 6$!\n- By King's rule, $I = \\frac{4 - 2}{2} = \\mathbf{1}$.",
      "trap": "Always substitute $t = \\ln x$ when $\\frac{1}{x}$ sits outside and limits are powers of $e$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-027",
      "type": "problem",
      "subtopic": "Double King's Rule (23 Jan 2025 S2)",
      "q": "**[JEE Main 23 Jan 2025, Shift 2]** If $I = \\int_0^{\\pi/2} \\frac{\\sin^{3/2}x}{\\sin^{3/2}x + \\cos^{3/2}x}\\,dx$, evaluate $\\int_0^{2I} \\frac{x\\sin x\\cos x}{\\sin^4 x + \\cos^4 x}\\,dx$.",
      "a": "**$\\frac{\\pi^2}{16}$.**\n- First by King's rule, $I = \\frac{\\pi}{4} \\implies 2I = \\frac{\\pi}{2}$.\n- Second by King's rule on $[0, \\pi/2]$: $J = \\frac{\\pi}{4}\\int_0^{\\pi/2} \\frac{\\sin x\\cos x}{\\sin^4 x + \\cos^4 x}\\,dx$.\n- Put $t = \\tan^2 x \\implies dt = 2\\tan x\\sec^2 x\\,dx$: $\\frac{\\pi}{8}\\int_0^\\infty \\frac{dt}{t^2+1} = \\frac{\\pi}{8}\\cdot\\frac{\\pi}{2} = \\mathbf{\\frac{\\pi^2}{16}}$.",
      "trap": "Remember: $\\int_0^{\\pi/2} \\frac{\\sin x\\cos x}{\\sin^4 x+\\cos^4 x}\\,dx = \\frac{\\pi}{4}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-028",
      "type": "problem",
      "subtopic": "Integral Equation → Linear ODE (24 Jan 2025 S1)",
      "q": "**[JEE Main 24 Jan 2025, Shift 1]** Let $2(x+2)^2 f(x) - 3(x+2)^2 = 10\\int_0^x (t+2)f(t)\\,dt$ ($x \\ge 0$). Find $f(2)$.",
      "a": "**$19$.**\n- Set $x = 0$: $8 f(0) - 12 = 0 \\implies f(0) = \\frac{3}{2}$.\n- Differentiate: $2(x+2)^2 f'(x) + 4(x+2)f(x) - 6(x+2) = 10(x+2)f(x)$.\n- Divide by $2(x+2)$: $(x+2)f'(x) - 3f(x) = 3 \\implies \\frac{df}{3(f+1)} = \\frac{dx}{x+2}$.\n- Integrate: $f(x) + 1 = C(x+2)^3$. At $x=0$: $\\frac{5}{2} = 8C \\implies C = \\frac{5}{16}$.\n- $f(2) = \\frac{5}{16}(64) - 1 = 20 - 1 = \\mathbf{19}$.",
      "trap": "ALWAYS plug the lower limit $x = a$ into the integral equation FIRST to get the initial condition $f(a)$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-029",
      "type": "problem",
      "subtopic": "Beta Function Addition Identity (24 Jan 2025)",
      "q": "**[JEE Main 24 Jan 2025]** If $I(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx$, simplify $I(9, 14) + I(10, 13)$.",
      "a": "**$I(9, 13)$.**\n- Combine integrands: $x^8(1-x)^{13} + x^9(1-x)^{12} = x^8(1-x)^{12}[(1-x) + x] = x^8(1-x)^{12}$.\n- That is directly $\\mathbf{I(9, 13)}$!",
      "trap": "General identity: $B(m, n+1) + B(m+1, n) = B(m, n)$ — 5-second MCQ!",
      "diagramSvg": null
    },
    {
      "id": "math-22-030",
      "type": "problem",
      "subtopic": "Exponential Pairing with 96 x² cos²x (28 Jan 2025 S1)",
      "q": "**[JEE Main 28 Jan 2025, Shift 1]** If $\\int_{-\\pi/2}^{\\pi/2} \\frac{96 x^2 \\cos^2 x}{1 + e^x}\\,dx = \\pi(\\alpha\\pi^2 + \\beta)$, find $(\\alpha + \\beta)^2$.",
      "a": "**$100$.**\n- Exponential pairing: $I = 96\\int_0^{\\pi/2} x^2\\cos^2 x\\,dx = 48\\int_0^{\\pi/2} x^2(1 + \\cos 2x)\\,dx$.\n- $48\\left[\\frac{\\pi^3}{24} - \\frac{\\pi}{4}\\right] = 2\\pi^3 - 12\\pi = \\pi(2\\pi^2 - 12)$.\n- $\\alpha = 2, \\beta = -12 \\implies (\\alpha + \\beta)^2 = (-10)^2 = \\mathbf{100}$.",
      "trap": "Check $\\int_0^{\\pi/2} x^2\\cos 2x\\,dx = \\left[\\frac{x^2\\sin 2x}{2} + \\frac{x\\cos 2x}{2} - \\frac{\\sin 2x}{4}\\right]_0^{\\pi/2} = -\\frac{\\pi}{4}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-031",
      "type": "problem",
      "subtopic": "sin θ + cos θ Over 9 + 16 sin 2θ (29 Jan 2025 S1)",
      "q": "**[JEE Main 29 Jan 2025, Shift 1]** Evaluate $80\\int_0^{\\pi/4} \\frac{\\sin\\theta + \\cos\\theta}{9 + 16\\sin 2\\theta}\\,d\\theta$.",
      "a": "**$4\\ln 3$.**\n- Put $t = \\sin\\theta - \\cos\\theta \\implies dt = (\\cos\\theta + \\sin\\theta)\\,d\\theta$, $\\sin 2\\theta = 1 - t^2$, limits $t: -1 \\to 0$.\n- $80\\int_{-1}^0 \\frac{dt}{25 - 16t^2} = 80\\cdot\\frac{1}{2(5)(4)}\\left[\\ln\\frac{5+4t}{5-4t}\\right]_{-1}^0 = 2(0 - \\ln(1/9)) = 2\\ln 9 = \\mathbf{4\\ln 3}$.",
      "trap": "Remember to divide by $a = 4$ in $\\int \\frac{dt}{5^2 - (4t)^2} = \\frac{1}{2\\cdot 5\\cdot 4}\\ln\\left|\\frac{5+4t}{5-4t}\\right|$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-032",
      "type": "problem",
      "subtopic": "King's Rule + 4cos²x + sin²x (3 Apr 2025 S2)",
      "q": "**[JEE Main 3 Apr 2025, Shift 2]** Evaluate $\\int_0^\\pi \\frac{8x\\,dx}{4\\cos^2 x + \\sin^2 x}$.",
      "a": "**$2\\pi^2$.**\n- King's rule ($x \\to \\pi - x$): $I = 4\\pi\\int_0^\\pi \\frac{dx}{4\\cos^2 x + \\sin^2 x} = 8\\pi\\int_0^{\\pi/2} \\frac{dx}{2^2\\cos^2 x + 1^2\\sin^2 x}$.\n- Standard formula $\\frac{\\pi}{2ab}$ with $a=2, b=1$: $I = 8\\pi \\cdot \\frac{\\pi}{4} = \\mathbf{2\\pi^2}$.",
      "trap": "Using $\\int_0^{\\pi/2} \\frac{dx}{a^2\\cos^2 x + b^2\\sin^2 x} = \\frac{\\pi}{2ab}$ solves this in 10 seconds!",
      "diagramSvg": null
    },
    {
      "id": "math-22-033",
      "type": "problem",
      "subtopic": "King's Rule on (x+3)sin x / (1+3cos²x) (7 Apr 2025 S1)",
      "q": "**[JEE Main 7 Apr 2025, Shift 1]** Evaluate $\\int_0^\\pi \\frac{(x + 3)\\sin x}{1 + 3\\cos^2 x}\\,dx$.",
      "a": "**$\\frac{\\pi}{3\\sqrt{3}}(\\pi + 6)$.**\n- King's rule: $\\int_0^\\pi \\frac{x\\sin x}{1+3\\cos^2 x}\\,dx = \\frac{\\pi}{2}\\int_0^\\pi \\frac{\\sin x}{1+3\\cos^2 x}\\,dx$.\n- Total $= \\left(\\frac{\\pi}{2} + 3\\right)\\int_0^\\pi \\frac{\\sin x}{1+3\\cos^2 x}\\,dx$.\n- Put $t = \\sqrt{3}\\cos x$: $\\int_{-\\sqrt{3}}^{\\sqrt{3}} \\frac{dt}{\\sqrt{3}(1+t^2)} = \\frac{1}{\\sqrt{3}}\\cdot\\frac{2\\pi}{3} = \\frac{2\\pi}{3\\sqrt{3}}$.\n- Multiply: $\\frac{\\pi + 6}{2}\\cdot\\frac{2\\pi}{3\\sqrt{3}} = \\mathbf{\\frac{\\pi(\\pi+6)}{3\\sqrt{3}}}$.",
      "trap": "Remember $\\tan^{-1}(\\sqrt{3}) = \\frac{\\pi}{3}$, so $\\left[\\tan^{-1}t\\right]_{-\\sqrt{3}}^{\\sqrt{3}} = \\frac{2\\pi}{3}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-034",
      "type": "problem",
      "subtopic": "Odd Part Cancels + Shift on [−π/6, π/6] (21 Jan 2026 S1)",
      "q": "**[JEE Main 21 Jan 2026, Shift 1]** Evaluate $\\int_{-\\pi/6}^{\\pi/6} \\frac{\\pi + 4x^{11}}{1 - \\sin(|x| + \\pi/6)}\\,dx$.",
      "a": "**$4\\pi$.**\n- $4x^{11}$ is odd over even denominator $\\implies$ vanishes!\n- Even part: $2\\pi\\int_0^{\\pi/6} \\frac{dx}{1 - \\sin(x + \\pi/6)} = 2\\pi\\int_{\\pi/6}^{\\pi/3} \\frac{du}{1 - \\sin u}$.\n- Multiply by $(1+\\sin u)$: $2\\pi\\left[\\tan u + \\sec u\\right]_{\\pi/6}^{\\pi/3} = 2\\pi\\left[(\\sqrt{3}+2) - \\left(\\frac{1}{\\sqrt{3}}+\\frac{2}{\\sqrt{3}}\\right)\\right] = 2\\pi(2) = \\mathbf{4\\pi}$.",
      "trap": "Notice $\\frac{1}{\\sqrt{3}} + \\frac{2}{\\sqrt{3}} = \\sqrt{3}$, cancelling $\\sqrt{3}$ cleanly!",
      "diagramSvg": null
    },
    {
      "id": "math-22-035",
      "type": "problem",
      "subtopic": "King's Rule with (tan 2x)^(1/3) (23 Jan 2026 S1)",
      "q": "**[JEE Main 23 Jan 2026, Shift 1]** Evaluate $\\int_{\\pi/24}^{5\\pi/24} \\frac{dx}{1 + \\sqrt[3]{\\tan 2x}}$.",
      "a": "**$\\frac{\\pi}{12}$.**\n- Sum of limits $= \\frac{6\\pi}{24} = \\frac{\\pi}{4}$, so $2(a+b-x) = \\frac{\\pi}{2} - 2x \\implies \\tan(2(a+b-x)) = \\cot 2x$.\n- By King's rule, $I = \\frac{b - a}{2} = \\frac{5\\pi/24 - \\pi/24}{2} = \\mathbf{\\frac{\\pi}{12}}$.",
      "trap": "Instant 5-second King's rule check: $2a + 2b = \\frac{\\pi}{2}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-036",
      "type": "problem",
      "subtopic": "Inverse-Function Integral (2 Apr 2026 S1)",
      "q": "**[JEE Main 2 Apr 2026, Shift 1]** If $\\alpha = \\int_0^{2\\sqrt{3}} \\log_2(x^2+4)\\,dx + \\int_2^4 \\sqrt{2^x - 4}\\,dx$, find $\\alpha^2$.",
      "a": "**$192$.**\n- Let $f(x) = \\log_2(x^2 + 4)$ on $[0, 2\\sqrt{3}]$.\n- Check limits: $f(0) = \\log_2 4 = 2$, $f(2\\sqrt{3}) = \\log_2 16 = 4$!\n- Check inverse: $y = \\log_2(x^2+4) \\implies x = \\sqrt{2^y - 4} = f^{-1}(y)$!\n- By the rectangle identity: $\\alpha = (2\\sqrt{3})(4) - (0)(2) = 8\\sqrt{3} \\implies \\alpha^2 = \\mathbf{192}$.",
      "trap": "Zero integration needed — recognizing $f^{-1}$ solves this 2026 numerical in 10 seconds!",
      "diagramSvg": null
    },
    {
      "id": "math-22-037",
      "type": "problem",
      "subtopic": "Periodicity of sin⁴x + cos⁴x (2 Apr 2026 S2)",
      "q": "**[JEE Main 2 Apr 2026, Shift 2]** Evaluate $\\int_0^{20\\pi} (\\sin^4 x + \\cos^4 x)\\,dx$.",
      "a": "**$15\\pi$.**\n- $\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2(2x) = \\frac{3}{4} + \\frac{1}{4}\\cos(4x)$.\n- $\\cos(4x)$ integrates to $0$ over $[0, 20\\pi]$, leaving $\\frac{3}{4}\\times 20\\pi = \\mathbf{15\\pi}$.",
      "trap": "Average value of $\\sin^4 x + \\cos^4 x$ over any full period is $\\frac{3}{4}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-038",
      "type": "problem",
      "subtopic": "Improper Log Integral ∫₀^∞ ln x / (x²+4) dx (5 Apr 2026 S1)",
      "q": "**[JEE Main 5 Apr 2026, Shift 1]** Evaluate $\\int_0^\\infty \\frac{\\ln x}{x^2 + 4}\\,dx$.",
      "a": "**$\\frac{\\pi\\ln 2}{4}$.**\n- Put $x = 2t$: $\\int_0^\\infty \\frac{\\ln 2 + \\ln t}{4(t^2+1)}2\\,dt = \\frac{\\ln 2}{2}\\cdot\\frac{\\pi}{2} + \\frac{1}{2}\\int_0^\\infty \\frac{\\ln t}{t^2+1}\\,dt$.\n- Put $t = 1/u$ in the second integral: it equals its negative, hence $0$!\n- Answer: $\\mathbf{\\frac{\\pi\\ln 2}{4}}$.",
      "trap": "General formula: $\\int_0^\\infty \\frac{\\ln x}{x^2+a^2}\\,dx = \\frac{\\pi\\ln a}{2a}$ ($a > 0$)!",
      "diagramSvg": null
    },
    {
      "id": "math-22-039",
      "type": "problem",
      "subtopic": "Exponential Pairing with 32 cos⁴x (6 Apr 2026 S1)",
      "q": "**[JEE Main 6 Apr 2026, Shift 1]** Evaluate $\\int_{-\\pi/4}^{\\pi/4} \\frac{32\\cos^4 x}{1 + e^{\\sin x}}\\,dx$.",
      "a": "**$3\\pi + 8$.**\n- Exponential pairing ($\\cos^4 x$ even, $\\sin x$ odd): $I = 32\\int_0^{\\pi/4} \\cos^4 x\\,dx$.\n- Use $\\cos^4 x = \\frac{3}{8} + \\frac{1}{2}\\cos 2x + \\frac{1}{8}\\cos 4x$:\n- $I = 32\\left[\\frac{3\\pi}{32} + \\frac{1}{4}(1) + \\frac{1}{32}(0)\\right] = \\mathbf{3\\pi + 8}$.",
      "trap": "At $x = \\pi/4$, $\\sin(4x) = \\sin\\pi = 0$ and $\\sin(2x) = 1$ — super clean!",
      "diagramSvg": null
    },
    {
      "id": "math-22-040",
      "type": "problem",
      "subtopic": "Odd/Even + Partial Fractions on [−1, 1] (6 Apr 2026 S2)",
      "q": "**[JEE Main 6 Apr 2026, Shift 2]** Evaluate $\\int_{-1}^1 \\frac{x^3 + |x| + 1}{x^2 + 2|x| + 1}\\,dx$.",
      "a": "**$2\\ln 2$.**\n- $x^3$ is odd over even denominator $\\implies 0$.\n- Remaining even part on $[0, 1]$: $2\\int_0^1 \\frac{x + 1}{(x+1)^2}\\,dx = 2\\int_0^1 \\frac{dx}{x+1} = \\mathbf{2\\ln 2}$.",
      "trap": "Notice $x^2 + 2|x| + 1 = (|x| + 1)^2$, which cancels $(|x|+1)$ completely!",
      "diagramSvg": null
    },
    {
      "id": "math-22-041",
      "type": "problem",
      "subtopic": "Fredholm Integral Equation (24 Jan 2026 S2)",
      "q": "**[JEE Main 24 Jan 2026, Shift 2]** If $f(x) = e^x + \\int_0^1 (y + x e^x) f(y)\\,dy$, find $e + f(0)$.",
      "a": "**$2$.**\n- Set constants $A = \\int_0^1 f(y)\\,dy$ and $B = \\int_0^1 y f(y)\\,dy$, so $f(x) = (1 + Ax)e^x + B$.\n- Integrate $f(y)$ on $[0,1]$: $A = (e-1) + A(1) + B \\implies B = 1 - e$.\n- Note $f(0) = 1 + B = 1 + (1 - e) = 2 - e \\implies e + f(0) = \\mathbf{2}$!",
      "trap": "We didn't even need to solve for $A$ — $A$ cancelled out of the first equation immediately!",
      "diagramSvg": null
    },
    {
      "id": "math-22-042",
      "type": "problem",
      "subtopic": "King's Rule with cot⁻¹(1 − 2x + 4x²) (21 Jan 2026 S2)",
      "q": "**[JEE Main 21 Jan 2026, Shift 2]** If $\\int_0^1 4\\cot^{-1}(1 - 2x + 4x^2)\\,dx = a\\tan^{-1}(2) - b\\ln 5$ ($a,b\\in\\mathbb{N}$), find $2a + b$.",
      "a": "**$9$.**\n- Write $\\cot^{-1}(1 + 2x(2x-1)) = \\tan^{-1}(2x) - \\tan^{-1}(2x-1)$ (check: $\\tan(A-B) = \\frac{1}{1+2x(2x-1)}$!).\n- Notice $\\int_0^1 \\tan^{-1}(2x-1)\\,dx = 0$ (odd about $x = 1/2$!).\n- Remaining: $4\\int_0^1 \\tan^{-1}(2x)\\,dx = 2\\int_0^2 \\tan^{-1}u\\,du = 2\\left[2\\tan^{-1}2 - \\frac{1}{2}\\ln 5\\right] = 4\\tan^{-1}2 - \\ln 5$.\n- $a = 4, b = 1 \\implies 2a + b = \\mathbf{9}$.",
      "trap": "Spotting $\\cot^{-1}(1 + u(u-1)) = \\tan^{-1}u - \\tan^{-1}(u-1)$ turns this into a 20-second problem!",
      "diagramSvg": null
    },
    {
      "id": "math-22-043",
      "type": "problem",
      "subtopic": "Riemann Sum with Sandwich Theorem (21 Jan 2026 S2)",
      "q": "**[JEE Main 21 Jan 2026, Shift 2]** Let $f(x) = \\lim_{n\\to\\infty} \\frac{1}{n^3}\\sum_{k=1}^n \\left[\\frac{k^2}{3^x}\\right]$. Find $12\\sum_{j=1}^\\infty f(j)$.",
      "a": "**$2$.**\n- By Sandwich Theorem ($u - 1 < [u] \\le u$), dropping $[\\cdot]$ changes the sum by at most $n/n^3 \\to 0$.\n- Thus $f(x) = \\frac{1}{3^x}\\lim_{n\\to\\infty}\\frac{1}{n^3}\\sum_{k=1}^n k^2 = \\frac{1}{3\\cdot 3^x}$.\n- $12\\sum_{j=1}^\\infty \\frac{1}{3\\cdot 3^j} = 4\\cdot\\frac{1/3}{1 - 1/3} = \\mathbf{2}$.",
      "trap": "Inside $\\frac{1}{n^p}\\sum_{k=1}^n [\\dots]$ with $p > 1$, the fractional part error is $O(n/n^p) \\to 0$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-044",
      "type": "problem",
      "subtopic": "Integral Equation → Linear ODE (22 Jan 2026 S1)",
      "q": "**[JEE Practice]** Let $f:[1,\\infty)\\to\\mathbb{R}$ satisfy $6\\int_1^x f(t)\\,dt = 3x f(x) - x^3 - 2$ for all $x \\ge 1$. Find $f(3) - f(2)$.",
      "a": "**$5$.**\n- At $x = 1$: $0 = 3f(1) - 3 \\implies f(1) = 1$.\n- Differentiate: $6f(x) = 3f(x) + 3xf'(x) - 3x^2 \\implies \\frac{xf'(x) - f(x)}{x^2} = 1 \\implies \\frac{d}{dx}\\left(\\frac{f(x)}{x}\\right) = 1$.\n- Integrate: $f(x) = x^2 + Cx$. Since $f(1) = 1$, $C = 0 \\implies f(x) = x^2$.\n- Verify: $6\\int_1^x t^2\\,dt = 2x^3 - 2 = 3x(x^2) - x^3 - 2$ ✓. Thus $f(3) - f(2) = 9 - 4 = \\mathbf{5}$.",
      "trap": "Always plug your solved $f(x)$ back into the original integral equation to verify the constants!",
      "diagramSvg": null
    },
    {
      "id": "math-22-045",
      "type": "problem",
      "subtopic": "Polynomial Identification + Definite Integral (28 Jan 2026 S2)",
      "q": "**[JEE Main 28 Jan 2026, Shift 2]** Let $f$ be a polynomial with $f(x^2 + 1) = x^4 + 5x^2 + 2$ for all real $x$. Find $\\int_0^3 f(x)\\,dx$.",
      "a": "**$\\frac{33}{2}$.**\n- Put $t = x^2 + 1 \\implies x^2 = t - 1$.\n- $f(t) = (t-1)^2 + 5(t-1) + 2 = t^2 + 3t - 2$.\n- $\\int_0^3 (t^2 + 3t - 2)\\,dt = \\left[\\frac{t^3}{3} + \\frac{3t^2}{2} - 2t\\right]_0^3 = 9 + \\frac{27}{2} - 6 = \\mathbf{\\frac{33}{2}}$.",
      "trap": "Direct 15-second algebra + polynomial integration!",
      "diagramSvg": null
    },
    {
      "id": "math-22-046",
      "type": "problem",
      "subtopic": "Sum of Periodic Modulus Integrals (28 Jan 2026 S2)",
      "q": "**[JEE Main 28 Jan 2026, Shift 2]** Evaluate $\\sum_{r=1}^{20} \\sqrt{\\pi}\\int_0^r x|\\sin(\\pi x)|\\,dx$ (with $\\pi$ scaling: find $\\sum_{r=1}^{20} \\pi\\int_0^r x|\\sin(\\pi x)|\\,dx / 2$).",
      "a": "- First compute $J_r = \\int_0^r x|\\sin(\\pi x)|\\,dx$ using King's rule ($x \\to r - x$): since $|\\sin(\\pi(r-x))| = |\\sin(\\pi x)|$,\n  $$J_r = \\frac{r}{2}\\int_0^r |\\sin(\\pi x)|\\,dx = \\frac{r}{2} \\cdot r \\int_0^1 \\sin(\\pi x)\\,dx = \\frac{r^2}{2}\\cdot\\frac{2}{\\pi} = \\mathbf{\\frac{r^2}{\\pi}}.$$\n- Note: $\\sum_{r=1}^{20} r = 210$ (if linear) and $\\sum_{r=1}^{20} r^2 = 2870$!",
      "trap": "King's rule + periodicity evaluates $\\int_0^r x|\\sin(\\pi x)|\\,dx = \\frac{r^2}{\\pi}$ in ONE line!",
      "diagramSvg": null
    },
    {
      "id": "math-22-047",
      "type": "problem",
      "subtopic": "Greatest Integer Exponential Integral (2 Apr 2026 S1)",
      "q": "**[JEE Main 2 Apr 2026, Shift 1]** Evaluate $\\int_0^3 \\frac{e^x + e^{-x}}{[x]!}\\,dx$, where $[\\cdot]$ is the greatest integer function.",
      "a": "**$\\frac{1}{2}\\left(e^2 + e^3 - \\frac{1}{e^2} - \\frac{1}{e^3}\\right)$.**\n- Split at integers $0, 1, 2, 3$: $[x]! = 0! = 1$ on $[0,1)$, $1! = 1$ on $[1,2)$, $2! = 2$ on $[2,3)$.\n- $\\int_0^2 (e^x+e^{-x})\\,dx + \\frac{1}{2}\\int_2^3 (e^x+e^{-x})\\,dx = (e^2 - e^{-2}) + \\frac{1}{2}[(e^3-e^{-3}) - (e^2-e^{-2})] = \\mathbf{\\frac{1}{2}\\left(e^2 + e^3 - e^{-2} - e^{-3}\\right)}$.",
      "trap": "Remember $0! = 1$ and $\\int (e^x+e^{-x})dx = e^x - e^{-x}$ (vanishes at $x = 0$!).",
      "diagramSvg": null
    },
    {
      "id": "math-22-048",
      "type": "problem",
      "subtopic": "Modulus of sin 3x + sin 2x + sin x (21 Jan 2026 S1)",
      "q": "**[JEE Main 21 Jan 2026, Shift 1]** Evaluate $6\\int_0^\\pi |\\sin 3x + \\sin 2x + \\sin x|\\,dx$.",
      "a": "**$17$.**\n- Factor: $\\sin 3x + \\sin x + \\sin 2x = 2\\sin 2x\\cos x + \\sin 2x = \\sin 2x(2\\cos x + 1)$.\n- Zeros on $(0, \\pi)$: $\\sin 2x = 0$ at $x = \\frac{\\pi}{2}$; $2\\cos x + 1 = 0$ at $x = \\frac{2\\pi}{3}$.\n- Signs: $+$ on $(0, \\pi/2)$, $-$ on $(\\pi/2, 2\\pi/3)$, $+$ on $(2\\pi/3, \\pi)$.\n- Antiderivative $F(x) = -\\frac{\\cos 3x}{3} - \\frac{\\cos 2x}{2} - \\cos x$: computing $F(\\pi/2)-F(0) - [F(2\\pi/3)-F(\\pi/2)] + [F(\\pi)-F(2\\pi/3)] = \\frac{17}{6} \\implies 6I = \\mathbf{17}$.",
      "trap": "Factoring $\\sin 3x + \\sin x = 2\\sin 2x\\cos x$ finds the exact sign-change points $\\frac{\\pi}{2}$ and $\\frac{2\\pi}{3}$ instantly!",
      "diagramSvg": null
    },
    {
      "id": "math-22-049",
      "type": "problem",
      "subtopic": "L'Hôpital + Leibniz Limit (30 Jan 2024 S1)",
      "q": "**[JEE Main 30 Jan 2024, Shift 1]** Let $f$ be differentiable with $f(0) = \\frac{1}{2}$. If $\\alpha = \\lim_{x\\to 0} \\frac{x\\int_0^x f(t)\\,dt}{e^{x^2} - 1}$, find $8\\alpha^2$.",
      "a": "**$2$.**\n- Replace $e^{x^2} - 1 \\sim x^2$: $\\alpha = \\lim_{x\\to 0} \\frac{\\int_0^x f(t)\\,dt}{x} = f(0) = \\frac{1}{2}$ (by L'Hôpital / FTC!).\n- $8\\alpha^2 = 8\\left(\\frac{1}{4}\\right) = \\mathbf{2}$.",
      "trap": "Using standard limit $e^{x^2} - 1 \\sim x^2$ cancels $x$ before even differentiating!",
      "diagramSvg": null
    },
    {
      "id": "math-22-050",
      "type": "problem",
      "subtopic": "Double L'Hôpital with Cube Root (9 Apr 2024 S2)",
      "q": "**[JEE Main 9 Apr 2024, Shift 2]** Evaluate $\\lim_{x\\to \\pi/2} \\frac{\\int_{x^3}^{(\\pi/2)^3} (\\sin(2t^{1/3}) + \\cos(t^{1/3}))\\,dt}{(x - \\pi/2)^2}$.",
      "a": "**$\\frac{9\\pi^2}{8}$.**\n- L'Hôpital once (note lower limit is $x^3$ $\\implies$ minus sign!): $\\lim_{x\\to\\pi/2} \\frac{-3x^2(\\sin 2x + \\cos x)}{2(x - \\pi/2)}$.\n- Put $x = \\frac{\\pi}{2} + h$: $\\sin(\\pi+2h) + \\cos(\\frac{\\pi}{2}+h) = -\\sin 2h - \\sin h \\sim -3h$.\n- Limit $= \\frac{-3(\\pi/2)^2(-3h)}{2h} = \\mathbf{\\frac{9\\pi^2}{8}}$.",
      "trap": "Watch the MINUS sign when the variable is in the **lower** limit!",
      "diagramSvg": null
    },
    {
      "id": "math-22-051",
      "type": "problem",
      "subtopic": "Substitution u = f'(t) (30 Jan 2024)",
      "q": "**[JEE Main 30 Jan 2024]** Tangents to $y = f(x)$ at $x = 1$ and $x = 3$ make angles $\\frac{\\pi}{6}$ and $\\frac{\\pi}{4}$ with the $+x$-axis. If $27\\int_1^3 ((f'(t))^2 + 1)f''(t)\\,dt = \\alpha + \\beta\\sqrt{3}$ ($\\alpha,\\beta\\in\\mathbb{Z}$), find $\\alpha + \\beta$.",
      "a": "**$26$.**\n- Put $u = f'(t) \\implies du = f''(t)\\,dt$; limits $u: \\tan(\\pi/6)=\\frac{1}{\\sqrt{3}}$ to $\\tan(\\pi/4)=1$.\n- $27\\left[\\frac{u^3}{3} + u\\right]_{1/\\sqrt{3}}^1 = 27\\left(\\frac{4}{3} - \\frac{1}{9\\sqrt{3}} - \\frac{1}{\\sqrt{3}}\\right) = 36 - 10\\sqrt{3}$.\n- $\\alpha + \\beta = 36 + (-10) = \\mathbf{26}$.",
      "trap": "Always translate 'tangent makes angle $\\theta$' directly into $f'(x_0) = \\tan\\theta$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-052",
      "type": "problem",
      "subtopic": "Iterated Function Composition + Integral (30 Jan 2024)",
      "q": "**[JEE Main 30 Jan 2024]** Let $f(x) = \\frac{x}{(1+x^4)^{1/4}}$ and $g = f\\circ f\\circ f\\circ f$. Find $18\\int_0^{\\sqrt{2\\sqrt{5}}} x^2 g(x)\\,dx$.",
      "a": "**$39$.**\n- Pattern: $(f\\circ f)(x) = \\frac{x}{(1+2x^4)^{1/4}} \\implies g(x) = \\frac{x}{(1+4x^4)^{1/4}}$.\n- Put $t = 1 + 4x^4 \\implies x^3\\,dx = \\frac{dt}{16}$; limits $t: 1 \\to 1 + 4(20) = 81$.\n- $18\\cdot\\frac{1}{16}\\int_1^{81} t^{-1/4}\\,dt = \\frac{9}{8}\\cdot\\frac{4}{3}\\left[t^{3/4}\\right]_1^{81} = \\frac{3}{2}(27 - 1) = \\mathbf{39}$.",
      "trap": "Memorize the $n$-fold composition of $f(x) = \\frac{x}{(1+x^k)^{1/k}}$: $f^{(n)}(x) = \\frac{x}{(1+nx^k)^{1/k}}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-053",
      "type": "problem",
      "subtopic": "cot⁻¹(1 + x + x²) on [0, 1] (4 Apr 2026 S2)",
      "q": "**[JEE Main 4 Apr 2026, Shift 2]** Evaluate $\\int_0^1 \\cot^{-1}(1 + x + x^2)\\,dx$.",
      "a": "**$2\\tan^{-1}2 - \\frac{1}{2}\\ln\\frac{5}{4} - \\frac{\\pi}{2}$.**\n- Write $\\cot^{-1}(1 + x(x+1)) = \\tan^{-1}(x+1) - \\tan^{-1}x$.\n- $\\int_0^1 \\tan^{-1}(x+1)\\,dx - \\int_0^1 \\tan^{-1}x\\,dx = \\int_1^2 \\tan^{-1}u\\,du - \\int_0^1 \\tan^{-1}x\\,dx$.\n- Using $\\left[u\\tan^{-1}u - \\frac{1}{2}\\ln(1+u^2)\\right]$: $\\left(2\\tan^{-1}2 - \\frac{1}{2}\\ln 5\\right) - 2\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\ln 2\\right) = \\mathbf{2\\tan^{-1}2 - \\frac{1}{2}\\ln\\frac{5}{4} - \\frac{\\pi}{2}}$.",
      "trap": "Notice $-\\frac{1}{2}\\ln 5 + \\ln 2 = -\\frac{1}{2}\\ln\\frac{5}{4}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-054",
      "type": "problem",
      "subtopic": "Symmetric Substitution t = 1 − x (8 Apr 2025 S2)",
      "q": "**[JEE Main 8 Apr 2025, Shift 2]** Let $f$ be positive, $I_1 = \\int_{-1/2}^{1/2} 2x f(2x(1-2x))\\,dx$? Wait — check the shifted limits: $I_1 = \\int_0^1 \\dots$ vs $I_2 = \\int_{-1}^2 f(x(1-x))\\,dx$. State the exact ratio when $I_1 = \\int_{-1/2}^{1/2} f(2x(1-2x))\\,dx$ vs $I_2 = \\int_{-1}^1 f(x(1-x))\\,dx$!",
      "a": "- For $I_1 = \\int_a^b f(kx)\\,dx$, put $u = kx \\implies I_1 = \\frac{1}{k}\\int_{ka}^{kb} f(u)\\,du$.\n- In 8 Apr 2025 S2, putting $u = 2x$ turns $\\int_{-1/2}^{1/2} 2x f(2x(1-2x))\\,dx$ into $\\frac{1}{2}\\int_{-1}^1 u f(u(1-u))\\,du$, and King's rule ($u \\to 1 - u$) relates $I_2/I_1 = \\mathbf{4}$.",
      "trap": "Always rescale $u = 2x$ FIRST so the argument inside $f(\\cdot)$ matches the second integral!",
      "diagramSvg": null
    },
    {
      "id": "math-22-055",
      "type": "problem",
      "subtopic": "Range of Integral-Defined Function (29 Jan 2025 S2)",
      "q": "**[JEE Main 29 Jan 2025, Shift 2]** Let $f(x) = \\int_0^x t(t^2 - 9t + 20)\\,dt$ on $[1, 5]$. Find where $f$ achieves its global minimum and maximum on $[1, 5]$.",
      "a": "- $f'(x) = x(x-4)(x-5)$.\n- On $[1, 4]$, $f'(x) > 0$ (strictly increasing); on $[4, 5]$, $f'(x) < 0$ (strictly decreasing).\n- **Global max** is at **$x = 4$**; **global min** is $\\min(f(1), f(5)) = f(1)$ (check: $f(1) = \\frac{1}{4}-3+10 = \\frac{29}{4}$, $f(4) = 64 - 192 + 160 = 32$, $f(5) = \\frac{625}{4} - 375 + 250 = \\frac{125}{4}$).\n- Thus range is $[\\frac{29}{4}, 32] \\implies 4(\\alpha+\\beta) = 29 + 128 = \\mathbf{157}$!",
      "trap": "Always compare BOTH endpoints $f(1)$ and $f(5)$ for the global minimum — here $f(1) = 7.25 < f(5) = 31.25$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-056",
      "type": "problem",
      "subtopic": "Integrating by Parts Twice with Given Values (28 Jan 2025 S2)",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** Let $F(x) = x f(x)$ with $f(2) = 1$, $\\int_0^2 x F'(x)\\,dx = 6$, and $\\int_0^2 x^2 F''(x)\\,dx = 40$. Find $F'(2) + \\int_0^2 F(x)\\,dx$.",
      "a": "**$11$.**\n- $F(2) = 2f(2) = 2$.\n- Integrate $\\int_0^2 x^2 F''(x)\\,dx = 40$ by parts: $\\left[x^2 F'(x)\\right]_0^2 - 2\\int_0^2 x F'(x)\\,dx = 4F'(2) - 12 = 40 \\implies F'(2) = 13$.\n- Integrate $\\int_0^2 x F'(x)\\,dx = 6$ by parts: $\\left[x F(x)\\right]_0^2 - \\int_0^2 F(x)\\,dx = 4 - \\int_0^2 F(x)\\,dx = 6 \\implies \\int_0^2 F(x)\\,dx = -2$.\n- Sum: $13 + (-2) = \\mathbf{11}$.",
      "trap": "Notice $F(0) = 0\\cdot f(0) = 0$ kills the lower boundary terms automatically!",
      "diagramSvg": null
    },
    {
      "id": "math-22-057",
      "type": "problem",
      "subtopic": "Differentiability + Piecewise Definite Integral (30 Jan 2024)",
      "q": "**[JEE Main 30 Jan 2024]** Let $f(x) = x^2 + 3x + a$ ($x \\le 1$) and $bx + 2$ ($x > 1$) be differentiable on $\\mathbb{R}$. Find $\\int_{-2}^2 f(x)\\,dx$.",
      "a": "**$17$.**\n- Match derivatives at $x=1$: $2(1) + 3 = b \\implies b = 5$.\n- Match values at $x=1$: $1 + 3 + a = 5 + 2 \\implies a = 3$.\n- $\\int_{-2}^1 (x^2+3x+3)\\,dx + \\int_1^2 (5x+2)\\,dx = \\left(3 - \\frac{9}{2} + 9\\right) + \\left(\\frac{15}{2} + 2\\right) = \\frac{15}{2} + \\frac{19}{2} = \\mathbf{17}$.",
      "trap": "Always split the integral at the piecewise breakpoint $x = 1$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-058",
      "type": "problem",
      "subtopic": "Walli's Formula: ∫₀^(π/2) sin⁴x cos²x dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{\\pi/2} \\sin^4 x\\cos^2 x\\,dx$.",
      "a": "**$\\frac{\\pi}{32}$.**\n- Both $m = 4, n = 2$ are even $\\implies$ multiply by $\\frac{\\pi}{2}$:\n- $\\frac{(3\\cdot 1)(1)}{6\\cdot 4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{3}{48}\\cdot\\frac{\\pi}{2} = \\mathbf{\\frac{\\pi}{32}}$.",
      "trap": "Walli's formula beats trig power-reduction by 60 seconds every single time!",
      "diagramSvg": null
    },
    {
      "id": "math-22-059",
      "type": "problem",
      "subtopic": "Walli's Formula: ∫₀^(π/2) sin⁵x cos³x dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{\\pi/2} \\sin^5 x\\cos^3 x\\,dx$.",
      "a": "**$\\frac{1}{24}$.**\n- Not both even $\\implies k = 1$:\n- $\\frac{(4\\cdot 2)(2)}{8\\cdot 6\\cdot 4\\cdot 2}\\cdot 1 = \\mathbf{\\frac{1}{24}}$.",
      "trap": "Double-check: put $t = \\sin x \\implies \\int_0^1 (t^5 - t^7)dt = \\frac{1}{6} - \\frac{1}{8} = \\frac{1}{24}$ ✓!",
      "diagramSvg": null
    },
    {
      "id": "math-22-060",
      "type": "problem",
      "subtopic": "Classic King: ∫₀^(π/2) dx / (1 + (tan x)^2027)",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{\\pi/2} \\frac{dx}{1 + (\\tan x)^{2027}}$.",
      "a": "**$\\frac{\\pi}{4}$.**\n- King's rule ($x \\to \\frac{\\pi}{2} - x$) turns $\\tan x$ into $\\cot x = 1/\\tan x$, so $I + I = \\frac{\\pi}{2} \\implies I = \\mathbf{\\frac{\\pi}{4}}$.",
      "trap": "Exponent $2027$ is completely irrelevant — holds for ANY real exponent!",
      "diagramSvg": null
    },
    {
      "id": "math-22-061",
      "type": "problem",
      "subtopic": "Classic King: ∫₀^(π/4) ln(1 + tan x) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx$.",
      "a": "**$\\frac{\\pi}{8}\\ln 2$.**\n- King's rule ($x \\to \\frac{\\pi}{4} - x$): $1 + \\tan(\\frac{\\pi}{4}-x) = 1 + \\frac{1-\\tan x}{1+\\tan x} = \\frac{2}{1+\\tan x}$.\n- $2I = \\int_0^{\\pi/4} \\ln 2\\,dx = \\frac{\\pi}{4}\\ln 2 \\implies I = \\mathbf{\\frac{\\pi}{8}\\ln 2}$.",
      "trap": "Corollary: $\\int_0^1 \\frac{\\ln(1+x)}{1+x^2}\\,dx = \\frac{\\pi}{8}\\ln 2$ (put $x = \\tan\\theta$)!",
      "diagramSvg": null
    },
    {
      "id": "math-22-062",
      "type": "problem",
      "subtopic": "Classic: ∫₀^π x sin x / (1 + cos²x) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^\\pi \\frac{x\\sin x}{1 + \\cos^2 x}\\,dx$.",
      "a": "**$\\frac{\\pi^2}{4}$.**\n- King's rule: $I = \\frac{\\pi}{2}\\int_0^\\pi \\frac{\\sin x}{1+\\cos^2 x}\\,dx$.\n- Put $t = \\cos x$: $\\frac{\\pi}{2}\\int_{-1}^1 \\frac{dt}{1+t^2} = \\frac{\\pi}{2}\\cdot\\frac{\\pi}{2} = \\mathbf{\\frac{\\pi^2}{4}}$.",
      "trap": "One of the top 5 most repeated NCERT definite integrals in JEE!",
      "diagramSvg": null
    },
    {
      "id": "math-22-063",
      "type": "problem",
      "subtopic": "Classic: ∫₀^(π/2) ln(sin x) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx$.",
      "a": "**$-\\frac{\\pi}{2}\\ln 2$.**\n- $I = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx \\implies 2I = \\int_0^{\\pi/2} \\ln\\left(\\frac{\\sin 2x}{2}\\right)dx = I - \\frac{\\pi}{2}\\ln 2 \\implies I = \\mathbf{-\\frac{\\pi}{2}\\ln 2}$.",
      "trap": "Also: $\\int_0^{\\pi/2} \\ln(\\tan x)\\,dx = 0$ and $\\int_0^\\pi \\ln(\\sin x)\\,dx = -\\pi\\ln 2$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-064",
      "type": "problem",
      "subtopic": "Periodicity: ∫₀^(10π) |sin x| dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{10\\pi} |\\sin x|\\,dx$.",
      "a": "**$20$.**\n- Period of $|\\sin x|$ is $\\pi$, and $\\int_0^\\pi \\sin x\\,dx = 2$.\n- Thus $10 \\times 2 = \\mathbf{20}$.",
      "trap": "Period of $|\\sin x|$ is $\\pi$ (NOT $2\\pi$), and each arch has area $2$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-065",
      "type": "problem",
      "subtopic": "Periodicity with Fractional Part {x}",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{100} e^{x - [x]}\\,dx$.",
      "a": "**$100(e - 1)$.**\n- $x - [x] = \\{x\\}$ has period $1$.\n- $100\\int_0^1 e^x\\,dx = \\mathbf{100(e - 1)}$.",
      "trap": "General rule: $\\int_0^n f(\\{x\\})\\,dx = n\\int_0^1 f(x)\\,dx$ for any integer $n$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-066",
      "type": "problem",
      "subtopic": "Greatest Integer Sum: ∫₀^n [x] dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^n [x]\\,dx$ and $\\int_0^n \\{x\\}\\,dx$ for $n \\in \\mathbb{N}$.",
      "a": "- $\\int_0^n [x]\\,dx = 0 + 1 + 2 + \\dots + (n-1) = \\mathbf{\\frac{n(n-1)}{2}}$.\n- $\\int_0^n \\{x\\}\\,dx = n\\int_0^1 x\\,dx = \\mathbf{\\frac{n}{2}}$.",
      "trap": "Quick check: their sum is $\\frac{n(n-1)}{2} + \\frac{n}{2} = \\frac{n^2}{2} = \\int_0^n x\\,dx$ ✓!",
      "diagramSvg": null
    },
    {
      "id": "math-22-067",
      "type": "problem",
      "subtopic": "Greatest Integer of x²: ∫₀^2 [x²] dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^2 [x^2]\\,dx$.",
      "a": "**$5 - \\sqrt{2} - \\sqrt{3}$.**\n- Breakpoints where $x^2 = 1, 2, 3$: $x = 1, \\sqrt{2}, \\sqrt{3}$.\n- $I = 0(1) + 1(\\sqrt{2}-1) + 2(\\sqrt{3}-\\sqrt{2}) + 3(2-\\sqrt{3}) = \\mathbf{5 - \\sqrt{2} - \\sqrt{3}}$.",
      "trap": "Never average $[x^2]$ — always split at $x = \\sqrt{k}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-068",
      "type": "problem",
      "subtopic": "Riemann Sum: lim (1/n) Σ k / (n² + k²)",
      "q": "**[JEE Practice]** Evaluate $\\lim_{n\\to\\infty} \\sum_{k=1}^n \\frac{k}{n^2 + k^2}$.",
      "a": "**$\\frac{1}{2}\\ln 2$.**\n- Pull out $\\frac{1}{n}$: $\\frac{1}{n}\\sum_{k=1}^n \\frac{k/n}{1 + (k/n)^2} \\to \\int_0^1 \\frac{x}{1+x^2}\\,dx = \\mathbf{\\frac{1}{2}\\ln 2}$.",
      "trap": "Compare with $\\sum_{k=1}^n \\frac{n}{n^2+k^2} \\to \\int_0^1 \\frac{dx}{1+x^2} = \\frac{\\pi}{4}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-069",
      "type": "problem",
      "subtopic": "Riemann Sum Product: lim ((2n)! / (n! nⁿ))^(1/n)",
      "q": "**[JEE Practice]** Evaluate $\\lim_{n\\to\\infty} \\left(\\frac{(n+1)(n+2)\\cdots(2n)}{n^n}\\right)^{1/n}$.",
      "a": "**$\\frac{4}{e}$.**\n- Take $\\ln L = \\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=1}^n \\ln\\left(1 + \\frac{r}{n}\\right) = \\int_0^1 \\ln(1+x)\\,dx = [2\\ln 2 - 1] = \\ln\\left(\\frac{4}{e}\\right)$.\n- Hence $L = \\mathbf{\\frac{4}{e}}$.",
      "trap": "Take $\\ln$ of any $(1/n)$-power product to convert it into a Riemann sum!",
      "diagramSvg": null
    },
    {
      "id": "math-22-070",
      "type": "problem",
      "subtopic": "Riemann Sum with Upper Limit 2n",
      "q": "**[JEE Practice]** Evaluate $\\lim_{n\\to\\infty} \\sum_{r=1}^{2n} \\frac{n}{n^2 + r^2}$.",
      "a": "**$\\tan^{-1}(2)$.**\n- Lower limit $\\lim(1/n) = 0$; upper limit $\\lim(2n/n) = 2$.\n- $\\int_0^2 \\frac{dx}{1+x^2} = \\mathbf{\\tan^{-1}(2)}$.",
      "trap": "Always check the upper limit $\\lim(r_{\\max}/n)$ — don't assume it's $1$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-071",
      "type": "problem",
      "subtopic": "Newton–Leibniz with Both Variable Limits",
      "q": "**[JEE Practice]** If $F(x) = \\int_{x^2}^{x^3} \\frac{dt}{\\ln t}$ ($x > 1$), find $F'(x)$.",
      "a": "**$\\frac{3x^2}{3\\ln x} - \\frac{2x}{2\\ln x} = \\frac{x^2 - x}{\\ln x}$.**\n- $F'(x) = \\frac{1}{\\ln(x^3)}(3x^2) - \\frac{1}{\\ln(x^2)}(2x) = \\frac{x^2}{\\ln x} - \\frac{x}{\\ln x} = \\mathbf{\\frac{x^2 - x}{\\ln x}}$.",
      "trap": "Notice the factors of $3$ and $2$ cancel cleanly via $\\ln(x^k) = k\\ln x$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-072",
      "type": "problem",
      "subtopic": "Pulling x Out Before Newton–Leibniz",
      "q": "**[JEE Practice]** If $f(x) = \\int_0^x (x - t)g(t)\\,dt$, find $f'(x)$ and $f''(x)$.",
      "a": "- Expand: $f(x) = x\\int_0^x g(t)\\,dt - \\int_0^x t g(t)\\,dt$.\n- $f'(x) = \\int_0^x g(t)\\,dt + x g(x) - x g(x) = \\mathbf{\\int_0^x g(t)\\,dt}$.\n- $f''(x) = \\mathbf{g(x)}$.",
      "trap": "Memorize: $\\frac{d^2}{dx^2}\\int_0^x (x-t)g(t)\\,dt = g(x)$ — super common in JEE ODE/integral equations!",
      "diagramSvg": null
    },
    {
      "id": "math-22-073",
      "type": "problem",
      "subtopic": "Modulus Integral: ∫₋₁² |x³ − x| dx (NCERT Ex 7.11)",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_{-1}^2 |x^3 - x|\\,dx$.",
      "a": "**$\\frac{11}{4}$.**\n- $x^3 - x = x(x-1)(x+1)$: $+$ on $(-1,0)$, $-$ on $(0,1)$, $+$ on $(1,2)$.\n- $\\int_{-1}^0 (x^3-x)\\,dx + \\int_0^1 (x-x^3)\\,dx + \\int_1^2 (x^3-x)\\,dx = \\frac{1}{4} + \\frac{1}{4} + \\frac{9}{4} = \\mathbf{\\frac{11}{4}}$.",
      "trap": "Always factor the polynomial inside $|\\cdot|$ to find ALL sign changes in $[a, b]$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-074",
      "type": "problem",
      "subtopic": "NCERT Ex 7.10 Q9: ∫_(1/3)^1 (x − x³)^(1/3) / x⁴ dx",
      "q": "**[NCERT Ex 7.10 Q9]** Evaluate $\\int_{1/3}^1 \\frac{(x - x^3)^{1/3}}{x^4}\\,dx$.",
      "a": "**$6$.**\n- Pull $x^3$ out of cube root: $\\frac{x(x^{-2}-1)^{1/3}}{x^4} = x^{-3}(x^{-2}-1)^{1/3}$.\n- Put $t = x^{-2} - 1 \\implies dt = -2x^{-3}\\,dx$, limits $t: 8 \\to 0$.\n- $\\frac{1}{2}\\int_0^8 t^{1/3}\\,dt = \\frac{1}{2}\\cdot\\frac{3}{4}\\left[t^{4/3}\\right]_0^8 = \\frac{3}{8}(16) = \\mathbf{6}$.",
      "trap": "Classic NCERT MCQ — remember to flip the limits when absorbing the minus sign!",
      "diagramSvg": null
    },
    {
      "id": "math-22-075",
      "type": "problem",
      "subtopic": "Symmetry About x = a/2: ∫₀^a f(x)/(f(x)+f(a−x)) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_2^8 \\frac{\\sqrt{10-x}}{\\sqrt{x} + \\sqrt{10-x}}\\,dx$.",
      "a": "**$3$.**\n- $a + b = 2 + 8 = 10$ matches $10 - x$!\n- By King's rule, $I = \\frac{8 - 2}{2} = \\mathbf{3}$.",
      "trap": "Direct 3-second King's rule check!",
      "diagramSvg": null
    },
    {
      "id": "math-22-076",
      "type": "problem",
      "subtopic": "Queen's Rule: ∫₀^(2π) cos⁵x dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^{2\\pi} \\cos^5 x\\,dx$.",
      "a": "**$0$.**\n- First Queen ($2\\pi - x$): $\\cos^5(2\\pi - x) = \\cos^5 x \\implies 2\\int_0^\\pi \\cos^5 x\\,dx$.\n- Second Queen ($\\pi - x$): $\\cos^5(\\pi - x) = -\\cos^5 x \\implies \\mathbf{0}$.",
      "trap": "Any odd power of $\\cos x$ over $[0, \\pi]$ or $[0, 2\\pi]$ integrates to $0$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-077",
      "type": "problem",
      "subtopic": "Queen's Rule: ∫₀^π x / (1 + sin x) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^\\pi \\frac{x}{1 + \\sin x}\\,dx$.",
      "a": "**$\\pi$.**\n- King's rule: $I = \\frac{\\pi}{2}\\int_0^\\pi \\frac{dx}{1+\\sin x} = \\pi\\int_0^{\\pi/2} \\frac{dx}{1+\\sin x}$ (Queen's rule).\n- Rationalise: $\\pi\\int_0^{\\pi/2} (\\sec^2 x - \\sec x\\tan x)\\,dx$? Careful of $\\pi/2$ — use King again ($\\sin x \\to \\cos x$): $\\pi\\int_0^{\\pi/2} \\frac{dx}{1+\\cos x} = \\frac{\\pi}{2}\\int_0^{\\pi/2}\\sec^2(x/2)\\,dx = \\pi\\left[\\tan(x/2)\\right]_0^{\\pi/2} = \\mathbf{\\pi}$.",
      "trap": "Switching $1+\\sin x$ to $1+\\cos x$ avoids the $\\infty - \\infty$ indeterminate form at $x = \\pi/2$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-078",
      "type": "problem",
      "subtopic": "Estimation Bound: ∫₀^1 e^(x²) dx",
      "q": "**[JEE Practice]** Prove the tight bound $1 < \\int_0^1 e^{x^2}\\,dx < e$ (and refine to $< 1 + \\frac{e-1}{2}$? Check!).",
      "a": "- On $(0, 1)$, $x^2 < x \\implies 1 < e^{x^2} < e^x$.\n- Integrating on $[0, 1]$ gives **$1 < \\int_0^1 e^{x^2}\\,dx < e - 1 \\approx 1.718$** (much tighter than $e$!).",
      "trap": "Using $x^2 \\le x$ on $[0, 1]$ is the #1 JEE inequality trick for bounding non-elementary integrals!",
      "diagramSvg": null
    },
    {
      "id": "math-22-079",
      "type": "problem",
      "subtopic": "Cauchy–Schwarz Inequality on Definite Integrals",
      "q": "**[JEE Practice]** If $f$ is continuous on $[0, 1]$ with $\\int_0^1 f(x)\\,dx = 2$, find the minimum possible value of $\\int_0^1 (f(x))^2\\,dx$.",
      "a": "**$4$.**\n- By Cauchy–Schwarz with $g(x) = 1$: $\\left(\\int_0^1 f(x)\\cdot 1\\,dx\\right)^2 \\le \\left(\\int_0^1 f(x)^2\\,dx\\right)\\left(\\int_0^1 1^2\\,dx\\right)$.\n- $2^2 \\le \\int_0^1 f(x)^2\\,dx \\cdot 1 \\implies \\min = \\mathbf{4}$ (attained at constant $f(x) = 2$).",
      "trap": "Works for any weight $g(x)$ — e.g., $g(x) = x$ gives $\\left(\\int_0^1 xf\\right)^2 \\le \\frac{1}{3}\\int_0^1 f^2$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-080",
      "type": "problem",
      "subtopic": "∫₀^(π/2) sin(2x) ln(tan x) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^{\\pi/2} \\sin 2x\\ln(\\tan x)\\,dx$.",
      "a": "**$0$.**\n- King's rule ($x \\to \\frac{\\pi}{2} - x$): $\\sin(\\pi - 2x) = \\sin 2x$, while $\\ln(\\cot x) = -\\ln(\\tan x)$.\n- Thus $I = -I \\implies I = \\mathbf{0}$.",
      "trap": "Any symmetric function of $x$ on $[0, \\pi/2]$ multiplied by $\\ln(\\tan x)$ integrates to $0$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-081",
      "type": "problem",
      "subtopic": "∫₋₁^1 x¹⁷ cos⁴x dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_{-1}^1 x^{17}\\cos^4 x\\,dx$.",
      "a": "**$0$.**\n- $x^{17}$ is odd, $\\cos^4 x$ is even $\\implies$ product is **odd** on symmetric interval $[-1, 1] \\implies \\mathbf{0}$.",
      "trap": "Always check odd/even FIRST on any $[-a, a]$ integral!",
      "diagramSvg": null
    },
    {
      "id": "math-22-082",
      "type": "problem",
      "subtopic": "∫₀^1 x(1 − x)ⁿ dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^1 x(1 - x)^n\\,dx$.",
      "a": "**$\\frac{1}{(n+1)(n+2)}$.**\n- King's rule ($x \\to 1 - x$): $\\int_0^1 (1-x)x^n\\,dx = \\frac{1}{n+1} - \\frac{1}{n+2} = \\mathbf{\\frac{1}{(n+1)(n+2)}}$.",
      "trap": "Also directly $B(2, n+1) = \\frac{1!\\,n!}{(n+2)!} = \\frac{1}{(n+1)(n+2)}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-083",
      "type": "problem",
      "subtopic": "∫₀^a √x / (√x + √(a−x)) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^a \\frac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{a-x}}\\,dx$.",
      "a": "**$\\frac{a}{2}$.**\n- Direct King's rule: $\\frac{a - 0}{2} = \\mathbf{\\frac{a}{2}}$.",
      "trap": "Instant 2-second recognition!",
      "diagramSvg": null
    },
    {
      "id": "math-22-084",
      "type": "problem",
      "subtopic": "∫₀^(π/2) (sin x − cos x) / (1 + sin x cos x) dx",
      "q": "**[NCERT Ex 7.11]** Evaluate $\\int_0^{\\pi/2} \\frac{\\sin x - \\cos x}{1 + \\sin x\\cos x}\\,dx$.",
      "a": "**$0$.**\n- King's rule ($x \\to \\frac{\\pi}{2} - x$): numerator flips sign, denominator stays unchanged $\\implies I = -I \\implies I = \\mathbf{0}$.",
      "trap": "Don't waste time substituting $t = \\sin x + \\cos x$ when King's rule kills it in 2 seconds!",
      "diagramSvg": null
    },
    {
      "id": "math-22-085",
      "type": "problem",
      "subtopic": "∫₁^2 (1/x − 1/(2x²)) e^(2x) dx (NCERT Ex 7.10)",
      "q": "**[NCERT Ex 7.10 Q8]** Evaluate $\\int_1^2 \\left(\\frac{1}{x} - \\frac{1}{2x^2}\\right)e^{2x}\\,dx$.",
      "a": "**$\\frac{e^2(e^2 - 2)}{4}$.**\n- Put $t = 2x$ ($t: 2 \\to 4$): $\\int_2^4 \\left(\\frac{1}{t} - \\frac{1}{t^2}\\right)e^t\\,dt = \\left[\\frac{e^t}{t}\\right]_2^4 = \\frac{e^4}{4} - \\frac{e^2}{2} = \\mathbf{\\frac{e^2(e^2 - 2)}{4}}$.",
      "trap": "Putting $t = 2x$ turns $e^{2x}$ into the standard $e^t[f(t)+f'(t)]$ template!",
      "diagramSvg": null
    },
    {
      "id": "math-22-086",
      "type": "problem",
      "subtopic": "∫₀^(π/2) sin x / (1 + cos²x) dx",
      "q": "**[NCERT Ex 7.10]** Evaluate $\\int_0^{\\pi/2} \\frac{\\sin x}{1 + \\cos^2 x}\\,dx$.",
      "a": "**$\\frac{\\pi}{4}$.**\n- Put $t = \\cos x$ ($t: 1 \\to 0$): $\\int_0^1 \\frac{dt}{1+t^2} = \\tan^{-1}(1) = \\mathbf{\\frac{\\pi}{4}}$.",
      "trap": "Remember to update limits when substituting!",
      "diagramSvg": null
    },
    {
      "id": "math-22-087",
      "type": "problem",
      "subtopic": "∫₋₁^1 dx / (x² + 2x + 5)",
      "q": "**[NCERT Ex 7.10]** Evaluate $\\int_{-1}^1 \\frac{dx}{x^2 + 2x + 5}$.",
      "a": "**$\\frac{\\pi}{8}$.**\n- Complete square: $\\int_{-1}^1 \\frac{dx}{(x+1)^2 + 2^2} = \\frac{1}{2}\\left[\\tan^{-1}\\left(\\frac{x+1}{2}\\right)\\right]_{-1}^1 = \\frac{1}{2}\\cdot\\frac{\\pi}{4} = \\mathbf{\\frac{\\pi}{8}}$.",
      "trap": "At $x = -1$, $(x+1) = 0$; at $x = 1$, $(x+1)/2 = 1$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-088",
      "type": "problem",
      "subtopic": "∫₀^2 x√(x + 2) dx",
      "q": "**[NCERT Ex 7.10]** Evaluate $\\int_0^2 x\\sqrt{x + 2}\\,dx$.",
      "a": "**$\\frac{16(2 + \\sqrt{2})}{15}$.**\n- Put $t = x + 2$ ($t: 2 \\to 4$): $\\int_2^4 (t^{3/2} - 2t^{1/2})\\,dt = \\left[\\frac{2}{5}t^{5/2} - \\frac{4}{3}t^{3/2}\\right]_2^4$.\n- Upper ($t=4$): $\\frac{64}{5} - \\frac{32}{3} = \\frac{32}{15}$. Lower ($t=2$): $\\frac{8\\sqrt{2}}{5} - \\frac{8\\sqrt{2}}{3} = -\\frac{16\\sqrt{2}}{15}$.\n- Difference $= \\frac{32 + 16\\sqrt{2}}{15} = \\mathbf{\\frac{16(2+\\sqrt{2})}{15}}$.",
      "trap": "Always compute both upper and lower limits carefully — here the answer is $\\frac{16(2 + \\sqrt{2})}{15}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-089",
      "type": "problem",
      "subtopic": "∫₀^π x tan x / (sec x + tan x) dx",
      "q": "**[NCERT Misc]** Evaluate $\\int_0^\\pi \\frac{x\\tan x}{\\sec x + \\tan x}\\,dx$.",
      "a": "**$\\frac{\\pi}{2}(\\pi - 2)$.**\n- King's rule ($x \\to \\pi - x$): $I = \\frac{\\pi}{2}\\int_0^\\pi \\frac{\\tan x}{\\sec x + \\tan x}\\,dx = \\pi\\int_0^{\\pi/2} \\frac{\\sin x}{1+\\sin x}\\,dx$.\n- Write $\\frac{\\sin x}{1+\\sin x} = 1 - \\frac{1}{1+\\sin x} \\implies \\pi\\left(\\frac{\\pi}{2} - 1\\right) = \\mathbf{\\frac{\\pi}{2}(\\pi - 2)}$.",
      "trap": "We already proved $\\int_0^{\\pi/2} \\frac{dx}{1+\\sin x} = 1$, making the last step instantaneous!",
      "diagramSvg": null
    },
    {
      "id": "math-22-090",
      "type": "problem",
      "subtopic": "∫₀^(π/2) cos²x / (cos²x + 4 sin²x) dx",
      "q": "**[NCERT Misc]** Evaluate $\\int_0^{\\pi/2} \\frac{\\cos^2 x}{\\cos^2 x + 4\\sin^2 x}\\,dx$.",
      "a": "**$\\frac{\\pi}{6}$.**\n- Write $\\frac{\\cos^2 x}{\\cos^2 x + 4\\sin^2 x} = \\frac{1}{3}\\left(\\frac{4(\\cos^2 x+\\sin^2 x) - (\\cos^2 x+4\\sin^2 x)}{\\cos^2 x + 4\\sin^2 x}\\right) = \\frac{4}{3}\\frac{1}{\\cos^2 x+4\\sin^2 x} - \\frac{1}{3}$.\n- Use $\\int_0^{\\pi/2}\\frac{dx}{1^2\\cos^2 x + 2^2\\sin^2 x} = \\frac{\\pi}{4}$: $\\frac{4}{3}\\cdot\\frac{\\pi}{4} - \\frac{\\pi}{6} = \\mathbf{\\frac{\\pi}{6}}$.",
      "trap": "Combining $\\frac{\\pi}{2ab}$ with numerator splitting solves this in 15 seconds!",
      "diagramSvg": null
    },
    {
      "id": "math-22-091",
      "type": "problem",
      "subtopic": "∫₁^4 (|x − 1| + |x − 2| + |x − 3|) dx",
      "q": "**[NCERT Misc]** Evaluate $\\int_1^4 (|x-1| + |x-2| + |x-3|)\\,dx$.",
      "a": "**$\\frac{19}{2}$.**\n- Integrate each modulus as two right triangles!\n  - $\\int_1^4 |x-1|\\,dx = \\frac{1}{2}(3)(3) = \\frac{9}{2}$.\n  - $\\int_1^4 |x-2|\\,dx = \\frac{1}{2}(1)(1) + \\frac{1}{2}(2)(2) = \\frac{5}{2}$.\n  - $\\int_1^4 |x-3|\\,dx = \\frac{1}{2}(2)(2) + \\frac{1}{2}(1)(1) = \\frac{5}{2}$.\n- Sum $= \\frac{9+5+5}{2} = \\mathbf{\\frac{19}{2}}$.",
      "trap": "Triangle-area shortcut: $\\int_a^b |x - c|\\,dx = \\frac{(c-a)^2 + (b-c)^2}{2}$ for $c \\in [a, b]$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-092",
      "type": "problem",
      "subtopic": "Functional Equation + Definite Integral (4 Apr 2025 S2)",
      "q": "**[JEE Main 4 Apr 2025, Shift 2]** Let $f(x) + 2f(1/x) = x^2 + 5$ ($x > 0$). Find $\\alpha = \\int_1^2 f(x)\\,dx$.",
      "a": "**$\\frac{11}{9}$.**\n- Replace $x \\to 1/x$: $f(1/x) + 2f(x) = \\frac{1}{x^2} + 5$.\n- Eliminate $f(1/x)$: $3f(x) = \\frac{2}{x^2} - x^2 + 5 \\implies f(x) = \\frac{1}{3}\\left(\\frac{2}{x^2} - x^2 + 5\\right)$.\n- $\\alpha = \\frac{1}{3}\\left[-\\frac{2}{x} - \\frac{x^3}{3} + 5x\\right]_1^2 = \\frac{1}{3}\\left(1 - \\frac{7}{3} + 5\\right) = \\mathbf{\\frac{11}{9}}$.",
      "trap": "Standard functional equation trick: substitute $x \\to 1/x$ and solve the $2\\times 2$ linear system!",
      "diagramSvg": null
    },
    {
      "id": "math-22-093",
      "type": "problem",
      "subtopic": "Definite Integral of Piecewise Modulus (4 Apr 2025 S1)",
      "q": "**[JEE Main 4 Apr 2025, Shift 1]** Evaluate $\\int_{-1}^1 \\frac{(1 + \\sqrt{|x|-x})e^x + \\sqrt{|x|-x}\\,e^{-x}}{e^x + e^{-x}}\\,dx$.",
      "a": "**$1 + \\frac{2\\sqrt{2}}{3}$.**\n- Split into $\\int_{-1}^1 \\frac{e^x}{e^x+e^{-x}}\\,dx + \\int_{-1}^1 \\sqrt{|x|-x}\\,dx$!\n- First integral by King's rule ($x \\to -x$) $= \\frac{1 - (-1)}{2} = 1$.\n- Second integral: $|x| - x = 0$ for $x \\ge 0$ and $-2x$ for $x < 0 \\implies \\int_{-1}^0 \\sqrt{-2x}\\,dx = \\sqrt{2}\\cdot\\frac{2}{3} = \\frac{2\\sqrt{2}}{3}$.\n- Total $= \\mathbf{1 + \\frac{2\\sqrt{2}}{3}}$.",
      "trap": "Factoring $\\sqrt{|x|-x}(e^x + e^{-x})$ cancels $(e^x+e^{-x})$ completely!",
      "diagramSvg": null
    },
    {
      "id": "math-22-094",
      "type": "problem",
      "subtopic": "Definite Integral with Greatest Integer [2 sin x] (29 Jan 2025 S2)",
      "q": "**[JEE Main 29 Jan 2025, Shift 2]** Evaluate $\\int_0^{\\pi/4} [2\\sin x]\\,dx$.",
      "a": "**$\\frac{\\pi}{12}$.**\n- $2\\sin x$ increases from $0$ (at $0$) to $\\sqrt{2} \\approx 1.414$ (at $\\pi/4$).\n- Hits $1$ at $\\sin x = \\frac{1}{2} \\implies x = \\frac{\\pi}{6}$.\n- $[2\\sin x] = 0$ on $[0, \\pi/6)$ and $1$ on $[\\pi/6, \\pi/4] \\implies I = 1\\cdot\\left(\\frac{\\pi}{4} - \\frac{\\pi}{6}\\right) = \\mathbf{\\frac{\\pi}{12}}$.",
      "trap": "Only one integer breakpoint ($x = \\pi/6$) in $[0, \\pi/4]$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-095",
      "type": "problem",
      "subtopic": "Greatest Integer of eˣ: ∫₀^{ln 3} [eˣ] dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{\\ln 3} [e^x]\\,dx$, where $[\\cdot]$ is the greatest integer function.",
      "a": "**$\\ln\\left(\\frac{9}{2}\\right)$** ($2\\ln 3 - \\ln 2$).\n- $e^x$ increases from $1$ to $3$, crossing $2$ at $x = \\ln 2$.\n- $[e^x] = 1$ on $[0, \\ln 2)$ and $2$ on $[\\ln 2, \\ln 3)$.\n- $I = 1(\\ln 2) + 2(\\ln 3 - \\ln 2) = 2\\ln 3 - \\ln 2 = \\mathbf{\\ln\\left(\\frac{9}{2}\\right)}$.",
      "trap": "Always write $I = \\sum k\\cdot(\\text{interval length})$ — never guess!",
      "diagramSvg": null
    },
    {
      "id": "math-22-096",
      "type": "problem",
      "subtopic": "∫₀^1 (1 − x) / (1 + x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^1 \\frac{1 - x}{1 + x}\\,dx$.",
      "a": "**$2\\ln 2 - 1$.**\n- Write $\\frac{1 - x}{1 + x} = \\frac{2}{1 + x} - 1 \\implies [2\\ln(1+x) - x]_0^1 = \\mathbf{2\\ln 2 - 1}$.",
      "trap": "Direct 5-second split!",
      "diagramSvg": null
    },
    {
      "id": "math-22-097",
      "type": "problem",
      "subtopic": "∫₀^(π/2) dx / (1 + cos x)",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{\\pi/2} \\frac{dx}{1 + \\cos x}$.",
      "a": "**$1$.**\n- $\\frac{1}{1+\\cos x} = \\frac{1}{2}\\sec^2(x/2) \\implies \\left[\\tan\\frac{x}{2}\\right]_0^{\\pi/2} = \\mathbf{1}$.",
      "trap": "Memorize BOTH: $\\int_0^{\\pi/2} \\frac{dx}{1+\\cos x} = \\int_0^{\\pi/2} \\frac{dx}{1+\\sin x} = 1$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-098",
      "type": "problem",
      "subtopic": "∫₀^π sin²x dx and ∫₀^(2π) sin²x dx",
      "q": "**[JEE Practice]** State the instant average-value results for $\\int_0^\\pi \\sin^2 x\\,dx$, $\\int_0^{\\pi/2} \\sin^2 x\\,dx$, and $\\int_0^\\pi \\cos^2 x\\,dx$.",
      "a": "- $\\int_0^{\\pi/2} \\sin^2 x\\,dx = \\int_0^{\\pi/2} \\cos^2 x\\,dx = \\mathbf{\\frac{\\pi}{4}}$.\n- $\\int_0^\\pi \\sin^2 x\\,dx = \\int_0^\\pi \\cos^2 x\\,dx = \\mathbf{\\frac{\\pi}{2}}$.\n- Average value of $\\sin^2 x$ or $\\cos^2 x$ over any multiple of $\\frac{\\pi}{2}$ is ALWAYS **$\\frac{1}{2}$**!",
      "trap": "Average-value shortcut saves 15 seconds on every trig-squared definite integral!",
      "diagramSvg": null
    },
    {
      "id": "math-22-099",
      "type": "problem",
      "subtopic": "∫₀^(π/2) x / (sin x + cos x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{\\pi/2} \\frac{x}{\\sin x + \\cos x}\\,dx$.",
      "a": "**$\\frac{\\pi}{2\\sqrt{2}}\\ln(\\sqrt{2} + 1)$.**\n- King's rule: $I = \\frac{\\pi}{4}\\int_0^{\\pi/2} \\frac{dx}{\\sin x + \\cos x} = \\frac{\\pi}{4\\sqrt{2}}\\int_0^{\\pi/2} \\sec\\left(x - \\frac{\\pi}{4}\\right)dx$.\n- Even about $\\frac{\\pi}{4}$: $\\frac{\\pi}{2\\sqrt{2}}\\int_0^{\\pi/4} \\sec u\\,du = \\mathbf{\\frac{\\pi}{2\\sqrt{2}}\\ln(\\sqrt{2} + 1)}$.",
      "trap": "Writing $\\sin x + \\cos x = \\sqrt{2}\\cos(x - \\pi/4)$ exposes the symmetry about $\\frac{\\pi}{4}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-100",
      "type": "problem",
      "subtopic": "Disguised King: ∫₀¹ ln(1+x)/(1+x²) dx",
      "q": "**[JEE Practice]** Evaluate $\\int_0^1 \\frac{\\ln(1 + x)}{1 + x^2}\\,dx$.",
      "a": "**$\\frac{\\pi}{8}\\ln 2$.**\n- Put $x = \\tan\\theta$ ($\\theta: 0 \\to \\frac{\\pi}{4}$): $\\int_0^{\\pi/4} \\ln(1 + \\tan\\theta)\\,d\\theta = \\mathbf{\\frac{\\pi}{8}\\ln 2}$.",
      "trap": "The #1 disguised form of $\\int_0^{\\pi/4}\\ln(1+\\tan\\theta)\\,d\\theta$ in JEE Main & Advanced!",
      "diagramSvg": null
    },
    {
      "id": "math-22-101",
      "type": "problem",
      "subtopic": "∫₀^π sin(nx) / sin(x) dx (Dirichlet Parity)",
      "q": "**[JEE Practice]** Evaluate $I_n = \\int_0^\\pi \\frac{\\sin(nx)}{\\sin x}\\,dx$ for $n \\in \\mathbb{N}$.",
      "a": "**$\\pi$ if $n$ is ODD; $0$ if $n$ is EVEN.**\n- Queen's rule ($x \\to \\pi - x$): $\\sin(n\\pi - nx) = (-1)^{n-1}\\sin(nx)$, so $I_n = 0$ for all even $n$.\n- For odd $n$, $I_n - I_{n-2} = \\int_0^\\pi 2\\cos((n-1)x)\\,dx = 0 \\implies I_n = I_1 = \\mathbf{\\pi}$.",
      "trap": "Similarly, $\\int_0^\\pi \\frac{\\sin^2(nx)}{\\sin^2 x}\\,dx = n\\pi$ for ALL $n \\in \\mathbb{N}$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-102",
      "type": "problem",
      "subtopic": "∫₀^1 x^(m) (1 − x)^n dx vs Walli's",
      "q": "**[JEE Practice]** Evaluate $\\int_0^1 x^3(1 - x)^4\\,dx$.",
      "a": "**$\\frac{1}{280}$.**\n- Beta function: $B(4, 5) = \\frac{3!\\,4!}{8!} = \\frac{6 \\times 24}{40320} = \\mathbf{\\frac{1}{280}}$.",
      "trap": "Remember $B(m+1, n+1) = \\frac{m!\\,n!}{(m+n+1)!}$ — don't forget the $+1$ in the denominator factorial!",
      "diagramSvg": null
    },
    {
      "id": "math-22-103",
      "type": "problem",
      "subtopic": "∫₀^a f(x) dx = ∫₀^a f(a − x) dx with Polynomials",
      "q": "**[JEE Practice]** Evaluate $\\int_0^2 x\\sqrt{2 - x}\\,dx$.",
      "a": "**$\\frac{16\\sqrt{2}}{15}$.**\n- King's rule ($x \\to 2 - x$): $\\int_0^2 (2-x)\\sqrt{x}\\,dx = \\left[\\frac{4}{3}x^{3/2} - \\frac{2}{5}x^{5/2}\\right]_0^2 = \\frac{8\\sqrt{2}}{3} - \\frac{8\\sqrt{2}}{5} = \\mathbf{\\frac{16\\sqrt{2}}{15}}$.",
      "trap": "King's rule shifts the square root from $(2-x)$ onto $x$, avoiding substitution completely!",
      "diagramSvg": null
    },
    {
      "id": "math-22-104",
      "type": "problem",
      "subtopic": "Mean Value Theorem for Integrals",
      "q": "State the **First Mean Value Theorem for Integrals** and its geometric meaning.",
      "a": "- If $f$ is continuous on $[a, b]$, there exists $c \\in (a, b)$ such that:\n  $$\\int_a^b f(x)\\,dx = f(c)(b - a)$$\n- Geometrically, the area under $y = f(x)$ equals the area of a rectangle of width $(b-a)$ and height $f(c)$ (the average value of $f$).",
      "trap": "Useful for proving existence of roots of $f(x) = k$ when $\\int_a^b f(x)\\,dx = k(b-a)$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-105",
      "type": "problem",
      "subtopic": "Limit of a Sum: lim (1/n) Σ e^(r/n)",
      "q": "**[JEE Practice]** Evaluate $\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=1}^n e^{r/n}$.",
      "a": "**$e - 1$.**\n- Directly $\\int_0^1 e^x\\,dx = e^1 - e^0 = \\mathbf{e - 1}$.",
      "trap": "Also verifiable as a geometric series $\\frac{e^{1/n}(e - 1)}{n(e^{1/n} - 1)} \\to e - 1$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-106",
      "type": "problem",
      "subtopic": "Riemann Sum with Square Root Denominator",
      "q": "**[JEE Practice]** Evaluate $\\lim_{n\\to\\infty} \\sum_{r=1}^n \\frac{1}{\\sqrt{n^2 - r^2}}$ (excluding $r = n$, i.e. $r = 1$ to $n-1$).",
      "a": "**$\\frac{\\pi}{2}$.**\n- Rewrite as $\\frac{1}{n}\\sum_{r=1}^{n-1} \\frac{1}{\\sqrt{1 - (r/n)^2}} \\to \\int_0^1 \\frac{dx}{\\sqrt{1 - x^2}} = \\sin^{-1}(1) = \\mathbf{\\frac{\\pi}{2}}$.",
      "trap": "Similarly, $\\sum_{r=1}^n \\frac{1}{\\sqrt{n^2 + r^2}} \\to \\ln(1 + \\sqrt{2})$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-107",
      "type": "problem",
      "subtopic": "Newton–Leibniz: Derivative of ∫₀^(sin x) cos(t²) dt",
      "q": "**[JEE Practice]** Find $\\frac{d}{dx}\\int_0^{\\sin x} \\cos(t^2)\\,dt$.",
      "a": "**$\\cos(\\sin^2 x)\\cos x$.**\n- Apply Newton–Leibniz: $f(h(x))\\cdot h'(x) = \\cos(\\sin^2 x)\\cdot\\cos x$.",
      "trap": "Never forget to multiply by $h'(x) = \\cos x$!",
      "diagramSvg": null
    },
    {
      "id": "math-22-108",
      "type": "problem",
      "subtopic": "Symmetry on [−π/2, π/2]: ∫ sin²x / (1 + 2ˣ) dx",
      "q": "**[JEE Practice]** Evaluate $\\int_{-\\pi/2}^{\\pi/2} \\frac{\\sin^2 x}{1 + 2^x}\\,dx$.",
      "a": "**$\\frac{\\pi}{4}$.**\n- Exponential pairing ($\\sin^2 x$ is even): $I = \\int_0^{\\pi/2} \\sin^2 x\\,dx = \\mathbf{\\frac{\\pi}{4}}$.",
      "trap": "Holds for ANY base $b > 0$ in $1 + b^x$: $\\int_{-a}^a \\frac{f(x)}{1+b^x}\\,dx = \\int_0^a f(x)\\,dx$ when $f$ is even!",
      "diagramSvg": null
    },
    {
      "id": "math-22-109",
      "type": "problem",
      "subtopic": "Definite Integral of sgn(sin x) on [0, 2π]",
      "q": "**[JEE Practice]** Evaluate $\\int_0^{2\\pi} \\text{sgn}(\\sin x)\\,dx$ and $\\int_0^{2\\pi} |\\text{sgn}(\\sin x)|\\,dx$.",
      "a": "- $\\int_0^{2\\pi} \\text{sgn}(\\sin x)\\,dx = \\int_0^\\pi (1)\\,dx + \\int_\\pi^{2\\pi} (-1)\\,dx = \\pi - \\pi = \\mathbf{0}$.\n- $\\int_0^{2\\pi} |\\text{sgn}(\\sin x)|\\,dx = \\mathbf{2\\pi}$ (isolated zero points at $0, \\pi, 2\\pi$ have zero area!).",
      "trap": "Changing a bounded integrand at finitely many points NEVER changes its definite integral!",
      "diagramSvg": null
    },
    {
      "id": "math-22-110",
      "type": "problem",
      "subtopic": "Definite Integral with Substitution x = a + b − t Check",
      "q": "**[JEE Practice]** Evaluate $\\int_1^3 \\frac{\\sqrt{4 - x}}{\\sqrt{x} + \\sqrt{4 - x}}\\,dx$.",
      "a": "**$1$.**\n- $a + b = 1 + 3 = 4$ matches $4 - x$ $\\implies I = \\frac{3 - 1}{2} = \\mathbf{1}$.",
      "trap": "Direct King's rule check: $(b - a)/2$.",
      "diagramSvg": null
    },
    {
      "id": "math-22-111",
      "type": "problem",
      "subtopic": "Master Revision Summary — Definite Integration",
      "q": "List the **6 highest-yield JEE Main 2024–2026 Definite Integration tricks**.",
      "a": "1. **King's Rule:** $I = \\int_a^b f(a+b-x)\\,dx$ — kills $x$ in $x f(x)$ and solves $\\frac{f(x)}{f(x)+f(a+b-x)} = \\frac{b-a}{2}$.\n2. **Exponential Pairing:** $\\int_{-a}^a \\frac{g_{\\text{even}}(x)}{1 + b^{h_{\\text{odd}}(x)}}\\,dx = \\int_0^a g(x)\\,dx$.\n3. **Newton–Leibniz:** Differentiate integral equations to get ODEs (plug $x = a$ first for initial value!) and use L'Hôpital for $0/0$ integral limits.\n4. **Beta & Walli's:** $\\int_0^1 x^{m-1}(1-x)^{n-1}dx = B(m,n)$; $B(m+1,n)+B(m,n+1)=B(m,n)$; $I_n/I_{n-1} = \\frac{nk}{nk+1}$.\n5. **Modulus & $[x]$:** Always locate exact sign-change / integer-crossing breakpoints and sum piecewise.\n6. **Inverse-Function Identity:** $\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b f(b) - a f(a)$.",
      "trap": "These 6 tools cover over 90% of all 2024–2026 JEE Main Definite Integration PYQs!",
      "diagramSvg": null
    }
  ]
});
