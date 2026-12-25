window.JEE_REGISTER_CHAPTER({
  "id": "math-21",
  "subject": "Mathematics",
  "name": "Indefinite Integration",
  "shortName": "Indefinite Integration",
  "priority": "high",
  "upgraded": true,
  "cards": [
    {
      "id": "math-21-001",
      "type": "formula",
      "subtopic": "Master Pattern Decision Map",
      "q": "What are the **5 core JEE Main Indefinite Integration templates** to check first?",
      "a": "1. **$e^x[f(x) + f'(x)] \\to e^x f(x) + C$** (and $f(x)+xf'(x) \\to xf(x)+C$).\n2. **Quadratic/Quartic:** $\\frac{x^2\\pm 1}{x^4+kx^2+1}$ — divide by $x^2$, substitute $t = x \\mp \\frac{1}{x}$.\n3. **Trig powers $\\sin^m x\\cos^n x$:** if $m+n$ is a negative even integer, substitute $t = \\tan x$ or $\\cot x$.\n4. **Irrational $\\frac{dx}{L\\sqrt{Q}}$:** $L = 1/t$; $\\frac{dx}{Q\\sqrt{Q}}$: $x = 1/t$.\n5. **By Parts (ILATE):** Inverse $\\to$ Log $\\to$ Algebraic $\\to$ Trig $\\to$ Exponential.",
      "trap": "Always differentiate your final answer (or test one clean point) to verify the sign and constant factor!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 290\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"290\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">Indefinite Integration — JEE Pattern Decision Map</text>\n  <!-- Row 1 -->\n  <rect x=\"16\" y=\"42\" width=\"196\" height=\"106\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"114\" y=\"64\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">1. eˣ[f(x) + f'(x)]</text>\n  <text x=\"114\" y=\"88\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">∫ eˣ(f + f') dx = eˣ f(x) + C</text>\n  <text x=\"114\" y=\"110\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">Also: ∫ [f(x) + x f'(x)] dx</text>\n  <text x=\"114\" y=\"128\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"10\" font-family=\"sans-serif\">= x f(x) + C</text>\n\n  <rect x=\"222\" y=\"42\" width=\"196\" height=\"106\" rx=\"8\" fill=\"#1e293b\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n  <text x=\"320\" y=\"64\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">2. Quadratic / Quartic</text>\n  <text x=\"320\" y=\"88\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">∫ (x² ± 1) / (x⁴ + kx² + 1) dx</text>\n  <text x=\"320\" y=\"110\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">Divide num &amp; den by x²</text>\n  <text x=\"320\" y=\"128\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"10\" font-family=\"sans-serif\">Put t = x ∓ 1/x</text>\n\n  <rect x=\"428\" y=\"42\" width=\"196\" height=\"106\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"526\" y=\"64\" text-anchor=\"middle\" fill=\"#fcd34d\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">3. Trig Rational / Powers</text>\n  <text x=\"526\" y=\"88\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">sinᵐx cosⁿx (m+n even -ve)</text>\n  <text x=\"526\" y=\"110\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">Divide by cos^(m+n)x</text>\n  <text x=\"526\" y=\"128\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"10\" font-family=\"sans-serif\">Put t = tan x (or cot x)</text>\n\n  <!-- Row 2 -->\n  <rect x=\"16\" y=\"164\" width=\"296\" height=\"110\" rx=\"8\" fill=\"#1e293b\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/>\n  <text x=\"164\" y=\"186\" text-anchor=\"middle\" fill=\"#c4b5fd\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">4. Irrational Forms: dx / (L √Q)</text>\n  <text x=\"164\" y=\"210\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">• Linear · √(Linear) → put √L = t</text>\n  <text x=\"164\" y=\"232\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">• Linear · √(Quad) → put L = 1/t</text>\n  <text x=\"164\" y=\"254\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">• Quad · √(Quad) → put x = 1/t</text>\n\n  <rect x=\"328\" y=\"164\" width=\"296\" height=\"110\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f43f5e\" stroke-width=\"1.5\"/>\n  <text x=\"476\" y=\"186\" text-anchor=\"middle\" fill=\"#fda4af\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">5. Integration by Parts (ILATE)</text>\n  <text x=\"476\" y=\"210\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"11\" font-family=\"sans-serif\">I (Inv) · L (Log) · A (Alg) · T (Trig) · E (Exp)</text>\n  <text x=\"476\" y=\"232\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-family=\"sans-serif\">∫ u dv = u v − ∫ v du</text>\n  <text x=\"476\" y=\"254\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"10\" font-family=\"sans-serif\">Always pick u earlier in ILATE (e.g. ln x, tan⁻¹x)</text>\n</svg>"
    },
    {
      "id": "math-21-002",
      "type": "formula",
      "subtopic": "Standard Radical & Rational Integrals",
      "q": "State the 6 standard NCERT radical/quadratic integral formulas.",
      "a": "1. $\\int \\frac{dx}{x^2+a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C$\n2. $\\int \\frac{dx}{x^2-a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right| + C$, $\\;\\int \\frac{dx}{a^2-x^2} = \\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right| + C$\n3. $\\int \\frac{dx}{\\sqrt{a^2-x^2}} = \\sin^{-1}\\frac{x}{a} + C$\n4. $\\int \\frac{dx}{\\sqrt{x^2\\pm a^2}} = \\ln\\left|x + \\sqrt{x^2\\pm a^2}\\right| + C$\n5. $\\int \\sqrt{a^2-x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2-x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a} + C$\n6. $\\int \\sqrt{x^2\\pm a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2\\pm a^2} \\pm \\frac{a^2}{2}\\ln\\left|x + \\sqrt{x^2\\pm a^2}\\right| + C$.",
      "trap": "Watch the sign in #6: $\\sqrt{x^2 - a^2}$ has **MINUS** $\\frac{a^2}{2}\\ln|\\dots|$, while $\\sqrt{x^2 + a^2}$ has **PLUS**!",
      "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 240\" width=\"100%\">\n  <rect x=\"0\" y=\"0\" width=\"640\" height=\"240\" rx=\"12\" fill=\"#0f172a\"/>\n  <text x=\"320\" y=\"26\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"15\" font-weight=\"bold\" font-family=\"sans-serif\">Standard Radical Substitutions &amp; Core 6 Formulas</text>\n  <rect x=\"16\" y=\"42\" width=\"194\" height=\"182\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"113\" y=\"66\" text-anchor=\"middle\" fill=\"#7dd3fc\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">√(a² − x²)</text>\n  <text x=\"113\" y=\"92\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"11\" font-family=\"sans-serif\">Put x = a sinθ</text>\n  <text x=\"113\" y=\"122\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-family=\"sans-serif\">∫ dx / √(a² − x²)</text>\n  <text x=\"113\" y=\"144\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">= sin⁻¹(x/a) + C</text>\n  <text x=\"113\" y=\"176\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"10\" font-family=\"sans-serif\">∫ √(a²−x²) dx = (x/2)√</text>\n  <text x=\"113\" y=\"196\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"sans-serif\">+ (a²/2) sin⁻¹(x/a) + C</text>\n\n  <rect x=\"223\" y=\"42\" width=\"194\" height=\"182\" rx=\"8\" fill=\"#1e293b\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n  <text x=\"320\" y=\"66\" text-anchor=\"middle\" fill=\"#6ee7b7\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">√(a² + x²)</text>\n  <text x=\"320\" y=\"92\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"11\" font-family=\"sans-serif\">Put x = a tanθ</text>\n  <text x=\"320\" y=\"122\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-family=\"sans-serif\">∫ dx / √(a² + x²)</text>\n  <text x=\"320\" y=\"144\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">= ln|x + √(x²+a²)| + C</text>\n  <text x=\"320\" y=\"176\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"10\" font-family=\"sans-serif\">∫ dx / (a² + x²)</text>\n  <text x=\"320\" y=\"196\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">= (1/a) tan⁻¹(x/a) + C</text>\n\n  <rect x=\"430\" y=\"42\" width=\"194\" height=\"182\" rx=\"8\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"527\" y=\"66\" text-anchor=\"middle\" fill=\"#fcd34d\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\">√(x² − a²)</text>\n  <text x=\"527\" y=\"92\" text-anchor=\"middle\" fill=\"#facc15\" font-size=\"11\" font-family=\"sans-serif\">Put x = a secθ</text>\n  <text x=\"527\" y=\"122\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"11\" font-family=\"sans-serif\">∫ dx / √(x² − a²)</text>\n  <text x=\"527\" y=\"144\" text-anchor=\"middle\" fill=\"#34d399\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\">= ln|x + √(x²−a²)| + C</text>\n  <text x=\"527\" y=\"176\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"10\" font-family=\"sans-serif\">∫ dx / (x² − a²)</text>\n  <text x=\"527\" y=\"196\" text-anchor=\"middle\" fill=\"#f59e0b\" font-size=\"10\" font-weight=\"bold\" font-family=\"sans-serif\">= (1/2a) ln|(x−a)/(x+a)|</text>\n</svg>"
    },
    {
      "id": "math-21-003",
      "type": "formula",
      "subtopic": "Essential Trig Antiderivatives",
      "q": "State the antiderivatives of $\\tan x$, $\\cot x$, $\\sec x$, and $\\csc x$.",
      "a": "- $\\int \\tan x\\,dx = \\ln|\\sec x| + C = -\\ln|\\cos x| + C$\n- $\\int \\cot x\\,dx = \\ln|\\sin x| + C$\n- $\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C = \\ln\\left|\\tan\\left(\\frac{\\pi}{4}+\\frac{x}{2}\\right)\\right| + C$\n- $\\int \\csc x\\,dx = \\ln|\\csc x - \\cot x| + C = \\ln\\left|\\tan\\frac{x}{2}\\right| + C$.",
      "trap": "The half-angle $\\tan(x/2)$ and $\\tan(\\pi/4 + x/2)$ forms appear frequently in JEE Main options!",
      "diagramSvg": null
    },
    {
      "id": "math-21-004",
      "type": "formula",
      "subtopic": "Classic $e^{ax}\\sin(bx)$ and $e^{ax}\\cos(bx)$ Formulas",
      "q": "State the closed-form integrals of $e^{ax}\\sin(bx)$ and $e^{ax}\\cos(bx)$.",
      "a": "- $\\int e^{ax}\\sin(bx)\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\sin bx - b\\cos bx) + C$\n- $\\int e^{ax}\\cos(bx)\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\cos bx + b\\sin bx) + C$.",
      "trap": "Mnemonic: $(a \\cdot \\text{same} - b \\cdot \\text{derivative})$ divided by $(a^2+b^2)$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-005",
      "type": "formula",
      "subtopic": "Linear Over Trig: $\\frac{p\\sin x + q\\cos x}{a\\sin x + b\\cos x}$",
      "q": "How do you integrate $\\int \\frac{p\\sin x + q\\cos x}{a\\sin x + b\\cos x}\\,dx$ in 2 lines?",
      "a": "- Write Numerator $= A(\\text{Den}) + B(\\text{Den}')$.\n- Solve $Aa - Bb = p$ and $Ab + Ba = q$ for $A, B$.\n- Answer is immediately **$Ax + B\\ln|a\\sin x + b\\cos x| + C$**.",
      "trap": "Shortcut: $A = \\frac{pa + qb}{a^2 + b^2}$ and $B = \\frac{qa - pb}{a^2 + b^2}$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-006",
      "type": "formula",
      "subtopic": "Weierstrass Half-Angle Substitution",
      "q": "When integrating $\\int \\frac{dx}{a + b\\sin x + c\\cos x}$, what substitution converts it to a rational function?",
      "a": "- Put $t = \\tan(x/2) \\implies dx = \\frac{2\\,dt}{1+t^2}$, $\\sin x = \\frac{2t}{1+t^2}$, $\\cos x = \\frac{1-t^2}{1+t^2}$.\n- For $\\int \\frac{dx}{a + b\\sin^2 x + c\\cos^2 x}$, divide num & den by $\\cos^2 x$ and put $t = \\tan x$ instead!",
      "trap": "Never use $\\tan(x/2)$ when the integrand only has $\\sin^2 x, \\cos^2 x, \\sin x\\cos x$ — dividing by $\\cos^2 x$ is 3x faster!",
      "diagramSvg": null
    },
    {
      "id": "math-21-007",
      "type": "formula",
      "subtopic": "Euler's Generalised $e^{kx}$ & $e^{f(x)}$ Templates",
      "q": "State the generalised $e^x[f(x)+f'(x)]$ forms.",
      "a": "1. $\\int e^{kx}[k f(x) + f'(x)]\\,dx = e^{kx} f(x) + C$.\n2. $\\int e^{g(x)}[g'(x)f(x) + f'(x)]\\,dx = e^{g(x)} f(x) + C$.\n3. $\\int [f(x) + x f'(x)]\\,dx = x f(x) + C$.\n4. $\\int [x f'(x) - f(x)]/x^2\\,dx = \\frac{f(x)}{x} + C$.",
      "trap": "When you see $e^x$ multiplied by a messy fraction, ALWAYS try splitting into $f(x) + f'(x)$ first!",
      "diagramSvg": null
    },
    {
      "id": "math-21-008",
      "type": "formula",
      "subtopic": "Linear / Quadratic-Radical Template",
      "q": "How do you integrate $\\int \\frac{px+q}{ax^2+bx+c}\\,dx$ and $\\int \\frac{px+q}{\\sqrt{ax^2+bx+c}}\\,dx$?",
      "a": "- Write $px + q = A(2ax + b) + B$, where $A = \\frac{p}{2a}$ and $B = q - \\frac{pb}{2a}$.\n- First part integrates directly via $u = ax^2+bx+c$ (giving $\\ln|Q|$ or $2\\sqrt{Q}$).\n- Second part completes the square in $ax^2+bx+c$ and uses the standard $\\tan^{-1}, \\sin^{-1},$ or $\\ln$ formula.",
      "trap": "For $\\frac{\\text{Quad}}{\\sqrt{\\text{Quad}}}$, write $N = A(Q) + B(Q') + C$ (tested in 24 Jan 2025 S2!).",
      "diagramSvg": null
    },
    {
      "id": "math-21-009",
      "type": "formula",
      "subtopic": "Partial Fractions Quick Rules",
      "q": "State the partial fraction decompositions for linear, repeated linear, and irreducible quadratic factors.",
      "a": "- $\\frac{P(x)}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}$ (Cover-up rule: $A = \\frac{P(a)}{a-b}$).\n- $\\frac{P(x)}{(x-a)^2(x-b)} = \\frac{A}{x-a} + \\frac{B}{(x-a)^2} + \\frac{C}{x-b}$.\n- $\\frac{P(x)}{(x-a)(x^2+px+q)} = \\frac{A}{x-a} + \\frac{Bx+C}{x^2+px+q}$.",
      "trap": "FIRST check if $\\deg(\\text{Num}) \\ge \\deg(\\text{Den})$ — if so, perform polynomial long division before partial fractions!",
      "diagramSvg": null
    },
    {
      "id": "math-21-010",
      "type": "formula",
      "subtopic": "Chebyshev's Binomial Differential $\\int x^m(a+bx^n)^p\\,dx$",
      "q": "What are the 3 cases where $\\int x^m(a+bx^n)^p\\,dx$ is elementary, and what substitution works in each?",
      "a": "1. **$p$ integer:** expand directly.\n2. **$\\frac{m+1}{n}$ integer:** put $a + bx^n = t^s$ (where $s$ is denominator of $p$).\n3. **$\\frac{m+1}{n} + p$ integer:** pull $x^n$ out of the bracket to get $a x^{-n} + b = t^s$!",
      "trap": "Case 3 (pulling highest power $x^n$ out of a fractional root) is a HUGE JEE Main 2024–2026 favorite!",
      "diagramSvg": null
    },
    {
      "id": "math-21-011",
      "type": "problem",
      "subtopic": "eˣ[f(x)+f'(x)] with Radical (2026 S1)",
      "q": "**[JEE Main 23 Jan 2026, Shift 1]** Let $f(x) = \\int \\frac{(2-x^2)e^x}{\\sqrt{1+x}(1-x)^{3/2}}\\,dx$ with $f(0) = 0$. Find $f(1/2)$.",
      "a": "**$\\sqrt{3e} - 1$.**\n- Rewrite $\\frac{2-x^2}{(1+x)^{1/2}(1-x)^{3/2}} = \\frac{(1-x^2) + 1}{(1+x)^{1/2}(1-x)^{3/2}} = \\sqrt{\\frac{1+x}{1-x}} + \\frac{1}{(1+x)^{1/2}(1-x)^{3/2}}$.\n- Check derivative of $g(x) = \\sqrt{\\frac{1+x}{1-x}}$: $g'(x) = \\frac{1}{(1+x)^{1/2}(1-x)^{3/2}}$!\n- Hence $f(x) = e^x\\sqrt{\\frac{1+x}{1-x}} + C$. $f(0) = 0 \\implies C = -1$.\n- $f(1/2) = e^{1/2}\\sqrt{\\frac{3/2}{1/2}} - 1 = \\mathbf{\\sqrt{3e} - 1}$.",
      "trap": "Splitting $2 - x^2 = (1 - x^2) + 1$ immediately exposes $\\sqrt{\\frac{1+x}{1-x}}$ and its exact derivative!",
      "diagramSvg": null
    },
    {
      "id": "math-21-012",
      "type": "problem",
      "subtopic": "eˣ[f(x)+f'(x)] Classic with sin⁻¹x",
      "q": "**[JEE Practice]** Evaluate $\\int e^x\\left(\\frac{\\sin^{-1}x}{\\sqrt{1-x^2}} + \\frac{1}{1-x^2} + \\frac{x\\sin^{-1}x}{(1-x^2)^{3/2}}\\right)dx$.",
      "a": "**$e^x\\frac{\\sin^{-1}x}{\\sqrt{1-x^2}} + C$.**\n- Let $f(x) = \\frac{\\sin^{-1}x}{\\sqrt{1-x^2}}$.\n- Differentiate: $f'(x) = \\frac{\\frac{1}{\\sqrt{1-x^2}}\\sqrt{1-x^2} - \\sin^{-1}x\\left(\\frac{-x}{\\sqrt{1-x^2}}\\right)}{1-x^2} = \\frac{1}{1-x^2} + \\frac{x\\sin^{-1}x}{(1-x^2)^{3/2}}$.\n- Hence the integral is directly $e^x f(x) + C = \\mathbf{e^x\\frac{\\sin^{-1}x}{\\sqrt{1-x^2}} + C}$.",
      "trap": "Whenever $(1-x^2)^{3/2}$ appears with $e^x$, immediately test $f(x) = \\frac{\\text{something}}{\\sqrt{1-x^2}}$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-013",
      "type": "problem",
      "subtopic": "Algebraic Substitution with tan⁻¹(x³ + 1/x³) (2024 S2)",
      "q": "**[JEE Main 27 Jan 2024, Shift 2]** Evaluate $\\int \\frac{x^8 - x^2}{(x^{12}+3x^6+1)\\tan^{-1}\\left(x^3+\\frac{1}{x^3}\\right)}\\,dx$.",
      "a": "**$\\frac{1}{3}\\ln\\left|\\tan^{-1}\\left(x^3+\\frac{1}{x^3}\\right)\\right| + C$.**\n- Divide num & den by $x^6$: $\\frac{x^2 - x^{-4}}{((x^3+x^{-3})^2 + 1)\\tan^{-1}(x^3+x^{-3})}$.\n- Put $u = x^3 + x^{-3} \\implies du = 3(x^2 - x^{-4})\\,dx$.\n- Integral becomes $\\frac{1}{3}\\int \\frac{du}{(u^2+1)\\tan^{-1}u} = \\mathbf{\\frac{1}{3}\\ln\\left|\\tan^{-1}\\left(x^3+\\frac{1}{x^3}\\right)\\right| + C}$.",
      "trap": "Notice $x^{12}+3x^6+1 = x^6[(x^3+x^{-3})^2 + 1]$ — dividing by $x^6$ unlocks the entire problem!",
      "diagramSvg": null
    },
    {
      "id": "math-21-014",
      "type": "problem",
      "subtopic": "Trig Power Integral with cot x Substitution (2026 S1)",
      "q": "**[JEE Main 22 Jan 2026, Shift 1]** Evaluate $\\int (\\sin x)^{-11/2}(\\cos x)^{-5/2}\\,dx$ by choosing the right trig substitution.",
      "a": "**$-\\frac{2}{9}\\cot^{9/2}x - \\frac{6}{5}\\cot^{5/2}x - 2\\cot^{1/2}x + \\frac{2}{3}\\cot^{-3/2}x + C$.**\n- Sum of exponents $= -\\frac{11}{2} - \\frac{5}{2} = -8$ (even negative integer!).\n- Rewrite with $\\csc^2 x\\,dx = -dt$ ($t = \\cot x$): $\\csc^8 x (\\cot x)^{-5/2}\\,dx = -(1+t^2)^3 t^{-5/2}\\,dt$.\n- Expand $(1+3t^2+3t^4+t^6)t^{-5/2} = t^{-5/2}+3t^{-1/2}+3t^{3/2}+t^{7/2}$ and integrate term-by-term!",
      "trap": "For $\\sin^m x\\cos^n x$ with $m+n = -2k$, put $t = \\tan x$ (using $\\sec^2 x$) OR $t = \\cot x$ (using $-\\csc^2 x$) depending on which matches the options!",
      "diagramSvg": null
    },
    {
      "id": "math-21-015",
      "type": "problem",
      "subtopic": "Fractional Power Substitution x = t⁶ (2026 S2)",
      "q": "**[JEE Main 28 Jan 2026, Shift 2]** Let $f(x) = \\int \\frac{dx}{x^{2/3} + 2x^{1/2}}$ with $f(0) = -26 + 24\\ln 2$. If $f(1) = a + b\\ln 3$, find $a + b$.",
      "a": "**$a + b = -11$.**\n- LCM of denominators $(3, 2)$ is $6$: put $x = t^6 \\implies dx = 6t^5\\,dt$.\n- $\\int \\frac{6t^5\\,dt}{t^4 + 2t^3} = 6\\int \\frac{t^2\\,dt}{t + 2} = 6\\int \\left(t - 2 + \\frac{4}{t+2}\\right)dt = 3t^2 - 12t + 24\\ln(t+2) + C$.\n- $f(0) = 24\\ln 2 + C = -26 + 24\\ln 2 \\implies C = -26$.\n- $f(1) = 3 - 12 + 24\\ln 3 - 26 = -35 + 24\\ln 3 \\implies a + b = -35 + 24 = \\mathbf{-11}$.",
      "trap": "Always put $x = t^{\\text{LCM}}$ when fractional powers of $x$ appear in the denominator!",
      "diagramSvg": null
    },
    {
      "id": "math-21-016",
      "type": "problem",
      "subtopic": "Fractional Power Substitution x = t⁴ (2025 S2)",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** Let $f(x) = \\int \\frac{dx}{x^{1/4}(1+x^{1/4})}$ with $f(0) = -6$. Find $f(1)$.",
      "a": "**$4(\\ln 2 - 2)$.**\n- Put $x = t^4 \\implies dx = 4t^3\\,dt$: $\\int \\frac{4t^3\\,dt}{t(1+t)} = 4\\int \\frac{t^2\\,dt}{t+1} = 4\\int \\left(t - 1 + \\frac{1}{t+1}\\right)dt$.\n- $f(x) = 2t^2 - 4t + 4\\ln(t+1) + C$. $f(0) = C = -6$.\n- $f(1) = 2 - 4 + 4\\ln 2 - 6 = 4\\ln 2 - 8 = \\mathbf{4(\\ln 2 - 2)}$.",
      "trap": "Dividing $t^2$ by $(t+1)$ via $t^2 = (t^2-1)+1 = (t-1)(t+1)+1$ avoids long division!",
      "diagramSvg": null
    },
    {
      "id": "math-21-017",
      "type": "problem",
      "subtopic": "Quadratic Over Square Root of Quadratic (2025 S2)",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** If $\\int \\frac{2x^2+5x+9}{\\sqrt{x^2+x+1}}\\,dx = x\\sqrt{x^2+x+1} + \\alpha\\sqrt{x^2+x+1} + \\beta\\ln\\left|x+\\frac{1}{2}+\\sqrt{x^2+x+1}\\right| + C$, find $\\alpha + 2\\beta$.",
      "a": "**$16$.**\n- Differentiate the RHS: $\\frac{d}{dx}\\left[(x+\\alpha)\\sqrt{x^2+x+1}\\right] = \\frac{2(x^2+x+1) + (x+\\alpha)(2x+1)}{2\\sqrt{x^2+x+1}} = \\frac{4x^2 + (3+2\\alpha)x + (2+\\alpha)}{2\\sqrt{x^2+x+1}}$.\n- Adding the $\\beta\\ln\\left|x+\\frac{1}{2}+\\sqrt{x^2+x+1}\\right|$ derivative $\\frac{\\beta}{\\sqrt{x^2+x+1}}$ and matching numerator to $2x^2 + 5x + 9$:\n  $\\frac{3+2\\alpha}{2} = 5 \\implies \\alpha = \\frac{7}{2}$, and $\\frac{2+\\alpha}{2} + \\beta = 9 \\implies \\beta = 9 - \\frac{11}{4} = \\frac{25}{4}$.\n- Hence $\\alpha + 2\\beta = \\frac{7}{2} + \\frac{25}{2} = \\mathbf{16}$.",
      "trap": "Differentiating the given RHS template and matching numerator coefficients is 3x faster and less error-prone than integrating from scratch!",
      "diagramSvg": null
    },
    {
      "id": "math-21-018",
      "type": "problem",
      "subtopic": "Partial Fractions + Log Combination (2026 S2)",
      "q": "**[JEE Main 2 Apr 2026, Shift 2]** Let $f(x) = \\int \\frac{16x+24}{x^2+2x-15}\\,dx$ with $f(4) = 14\\ln 3$. If $f(7) = \\ln(2^\\alpha \\cdot 3^\\beta)$, find $\\alpha + \\beta$.",
      "a": "**$39$.**\n- Factor $x^2+2x-15 = (x+5)(x-3)$.\n- Partial fractions: $\\frac{16x+24}{(x+5)(x-3)} = \\frac{7}{x+5} + \\frac{9}{x-3}$.\n- $f(x) = 7\\ln|x+5| + 9\\ln|x-3| + C$. At $x=4$: $7\\ln 9 + 0 + C = 14\\ln 3 \\implies C = 0$.\n- At $x=7$: $7\\ln 12 + 9\\ln 4 = 7(2\\ln 2 + \\ln 3) + 18\\ln 2 = 32\\ln 2 + 7\\ln 3 \\implies \\alpha+\\beta = 32+7 = \\mathbf{39}$.",
      "trap": "Cover-up method finds $A = \\frac{16(-5)+24}{-8} = 7$ and $B = \\frac{16(3)+24}{8} = 9$ in 5 seconds!",
      "diagramSvg": null
    },
    {
      "id": "math-21-019",
      "type": "problem",
      "subtopic": "Substitution u = 1 − cot x (2024 S1)",
      "q": "**[JEE Main 8 Apr 2024, Shift 1]** Let $I(x) = \\int \\frac{6}{\\sin^2 x(1-\\cot x)^2}\\,dx$ with $I(0) = 3$. Find $I(\\pi/12)$.",
      "a": "**$3\\sqrt{3}$.**\n- Put $u = 1 - \\cot x \\implies du = \\csc^2 x\\,dx = \\frac{dx}{\\sin^2 x}$.\n- $I(x) = \\int \\frac{6\\,du}{u^2} = -\\frac{6}{1-\\cot x} + C = \\frac{6\\tan x}{1-\\tan x} + C$.\n- $I(0) = C = 3$. At $x = \\pi/12$, $\\tan 15^\\circ = 2 - \\sqrt{3}$:\n- $I(\\pi/12) = \\frac{6(2-\\sqrt{3})}{\\sqrt{3}-1} + 3 = 3\\frac{2-\\sqrt{3}}{\\sqrt{3}-1}\\cdot 2 + 3 = 3(\\sqrt{3}-1) + 3 = \\mathbf{3\\sqrt{3}}$.",
      "trap": "Memorize $\\tan 15^\\circ = 2 - \\sqrt{3}$ and $\\tan 75^\\circ = 2 + \\sqrt{3}$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-020",
      "type": "problem",
      "subtopic": "Linear Over tan x Template (2024 S1)",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** If $\\int \\frac{2-\\tan x}{3+\\tan x}\\,dx = \\frac{1}{2}(\\alpha x + \\ln|\\beta\\sin x + \\gamma\\cos x|) + C$, find $\\alpha + \\frac{\\gamma}{\\beta}$.",
      "a": "**$4$.**\n- Rewrite $\\frac{2\\cos x - \\sin x}{3\\cos x + \\sin x}$.\n- Match $2\\cos x - \\sin x = A(3\\cos x + \\sin x) + B(-3\\sin x + \\cos x) \\implies 3A+B=2, A-3B=-1 \\implies A = \\frac{1}{2}, B = \\frac{1}{2}$.\n- Integral $= \\frac{1}{2}(x + \\ln|\\sin x + 3\\cos x|) + C \\implies \\alpha = 1, \\beta = 1, \\gamma = 3 \\implies 1 + \\frac{3}{1} = \\mathbf{4}$.",
      "trap": "Convert $\\tan x$ to $\\sin x/\\cos x$ to apply the $A(\\text{Den}) + B(\\text{Den}')$ shortcut cleanly!",
      "diagramSvg": null
    },
    {
      "id": "math-21-021",
      "type": "problem",
      "subtopic": "Repeated Integration by Parts: ∫ x³ sin x dx (2025 S2)",
      "q": "**[JEE Main 23 Jan 2025, Shift 2]** Let $\\int x^3\\sin x\\,dx = g(x) + C$ (with $C = 0$). If $8(g(\\pi/2) + g'(\\pi/2)) = \\alpha\\pi^3 + \\beta\\pi^2 + \\gamma$, find $\\alpha + \\beta - \\gamma$.",
      "a": "**$55$.**\n- Tabular by parts (DI method): $g(x) = -x^3\\cos x + 3x^2\\sin x + 6x\\cos x - 6\\sin x$.\n- $g(\\pi/2) = \\frac{3\\pi^2}{4} - 6$; $g'(\\pi/2) = (\\pi/2)^3\\sin(\\pi/2) = \\frac{\\pi^3}{8}$.\n- $8(g(\\pi/2)+g'(\\pi/2)) = \\pi^3 + 6\\pi^2 - 48 \\implies \\alpha = 1, \\beta = 6, \\gamma = -48 \\implies 1 + 6 - (-48) = \\mathbf{55}$.",
      "trap": "Watch the minus sign in $\\alpha + \\beta - \\gamma$: subtracting $-48$ ADDS $48$! And $g'(x)$ is just the original integrand $x^3\\sin x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-022",
      "type": "problem",
      "subtopic": "Algebraic Radical Substitution 3 − x² = t² (2025 S1)",
      "q": "**[JEE Main 3 Apr 2025, Shift 1]** Let $f(x) = \\int x^3\\sqrt{3-x^2}\\,dx$ with $5f(\\sqrt{2}) = -4$. Find $f(1)$.",
      "a": "**$-\\frac{6\\sqrt{2}}{5}$.**\n- Put $3 - x^2 = t^2 \\implies x\\,dx = -t\\,dt$, $x^2 = 3 - t^2$.\n- $f(x) = -\\int (3-t^2)t^2\\,dt = \\frac{t^5}{5} - t^3 + C$.\n- At $x=\\sqrt{2}$ ($t=1$): $f(\\sqrt{2}) = \\frac{1}{5} - 1 + C = -\\frac{4}{5} \\implies C = 0$.\n- At $x=1$ ($t=\\sqrt{2}$): $f(1) = \\frac{4\\sqrt{2}}{5} - 2\\sqrt{2} = \\mathbf{-\\frac{6\\sqrt{2}}{5}}$.",
      "trap": "Whenever an odd power $x^{2k+1}$ multiplies $\\sqrt{a^2-x^2}$, put $a^2-x^2 = t^2$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-023",
      "type": "problem",
      "subtopic": "Pulling Out Highest Power (Chebyshev Case 3 Classic)",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{x^2(x^4+1)^{3/4}}$.",
      "a": "**$-\\left(1 + \\frac{1}{x^4}\\right)^{1/4} + C$.**\n- Pull $x^4$ out of $(x^4+1)^{3/4}$ as $x^3$: denominator becomes $x^5(1+x^{-4})^{3/4}$.\n- Put $t = 1 + x^{-4} \\implies dt = -4x^{-5}\\,dx$.\n- Integral $= -\\frac{1}{4}\\int t^{-3/4}\\,dt = -t^{1/4} + C = \\mathbf{-\\left(1+x^{-4}\\right)^{1/4} + C}$.",
      "trap": "Pulling $x^n$ out of $(x^n+1)^p$ works whenever $m + np = -n - 1$ — here $-2 - 3 = -5$ matches $d(x^{-4})$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-024",
      "type": "problem",
      "subtopic": "Trig Power with tan x Substitution (2026 S1)",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** Evaluate $\\int \\frac{1 - 5\\cos^2 x}{\\sin^5 x\\cos^2 x}\\,dx$.",
      "a": "**$\\frac{1}{\\sin^4 x\\cos x} + C$.**\n- Write $1 - 5\\cos^2 x = (\\sin^2 x + \\cos^2 x) - 5\\cos^2 x = \\sin^2 x - 4\\cos^2 x$.\n- Then $\\frac{\\sin^2 x - 4\\cos^2 x}{\\sin^5 x\\cos^2 x} = \\frac{-(-\\sin x)\\sin^4 x - \\cos x(4\\sin^3 x\\cos x)}{(\\sin^4 x\\cos x)^2} = \\frac{d}{dx}\\left(\\frac{1}{\\sin^4 x\\cos x}\\right)$.\n- Integrating directly gives $\\mathbf{\\frac{1}{\\sin^4 x\\cos x} + C}$.",
      "trap": "MIND-BLOWING 2026 SHORTCUT: $\\left(\\frac{1}{\\sin^4 x\\cos x}\\right)' = \\frac{-4\\cos^2 x + \\sin^2 x}{\\sin^5 x\\cos^2 x} = \\frac{1 - 5\\cos^2 x}{\\sin^5 x\\cos^2 x}$! Always check $( \\sin^a x \\cos^b x )'$ first!",
      "diagramSvg": null
    },
    {
      "id": "math-21-025",
      "type": "problem",
      "subtopic": "Evaluating 28 Jan 2026 S1 at π/6 and π/4",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** Using $f(x) = \\int \\frac{1-5\\cos^2 x}{\\sin^5 x\\cos^2 x}\\,dx = \\frac{1}{\\sin^4 x\\cos x} + C$, compute $f(\\pi/6) - f(\\pi/4)$.",
      "a": "**$\\frac{4}{\\sqrt{3}}(8 - \\sqrt{6})$.**\n- $f(\\pi/6) = \\frac{1}{(1/2)^4(\\sqrt{3}/2)} = \\frac{32}{\\sqrt{3}}$.\n- $f(\\pi/4) = \\frac{1}{(1/\\sqrt{2})^4(1/\\sqrt{2})} = 4\\sqrt{2} = \\frac{4\\sqrt{6}}{\\sqrt{3}}$.\n- $f(\\pi/6) - f(\\pi/4) = \\frac{32 - 4\\sqrt{6}}{\\sqrt{3}} = \\mathbf{\\frac{4}{\\sqrt{3}}(8 - \\sqrt{6})}$.",
      "trap": "Recognizing the exact derivative $\\frac{1}{\\sin^4 x\\cos x}$ turns a 5-minute monster into a 20-second slam dunk!",
      "diagramSvg": null
    },
    {
      "id": "math-21-026",
      "type": "problem",
      "subtopic": "Logarithmic Inverse-Hyperbolic Integral (2024 S2)",
      "q": "**[JEE Main 9 Apr 2024, Shift 2]** Evaluate $\\int \\ln\\left(x + \\sqrt{x^2+1}\\right)\\,dx$.",
      "a": "**$x\\ln\\left(x + \\sqrt{x^2+1}\\right) - \\sqrt{x^2+1} + C$.**\n- Integrate by parts with $u = \\ln(x+\\sqrt{x^2+1})$, $dv = dx \\implies du = \\frac{dx}{\\sqrt{x^2+1}}$.\n- $I = x\\ln(x+\\sqrt{x^2+1}) - \\int \\frac{x\\,dx}{\\sqrt{x^2+1}} = \\mathbf{x\\ln\\left(x+\\sqrt{x^2+1}\\right) - \\sqrt{x^2+1} + C}$.",
      "trap": "Memorize $\\frac{d}{dx}\\ln(x+\\sqrt{x^2+a^2}) = \\frac{1}{\\sqrt{x^2+a^2}}$ — it cancels immediately in by-parts!",
      "diagramSvg": null
    },
    {
      "id": "math-21-027",
      "type": "problem",
      "subtopic": "Log-Trig Integral with t = e^u (2026 S1)",
      "q": "**[JEE Main 24 Jan 2026, Shift 1]** Let $f(t) = \\int \\frac{1 - \\sin(\\ln t)}{1 - \\cos(\\ln t)}\\,dt$ ($t > 1$) with $f(e^{\\pi/2}) = -e^{\\pi/2}$. Find $\\alpha$ if $f(e^{\\pi/4}) = \\alpha e^{\\pi/4}$.",
      "a": "**$\\alpha = -1 - \\sqrt{2}$** (with initial condition $f(e^{\\pi/2}) = -e^{\\pi/2}$).\n- Substitute $\\ln t = u \\implies dt = e^u\\,du$: $\\int e^u\\frac{1-\\sin u}{1-\\cos u}\\,du = \\int e^u\\left(\\frac{1}{2}\\csc^2\\frac{u}{2} - \\cot\\frac{u}{2}\\right)du$.\n- This matches $\\int e^u[g(u) + g'(u)]\\,du = e^u g(u) + C$ with $g(u) = -\\cot(u/2)$ and $g'(u) = \\frac{1}{2}\\csc^2(u/2)$.\n- Thus $f(t) = -t\\cot\\left(\\frac{\\ln t}{2}\\right) + C$; using $f(e^{\\pi/2}) = -e^{\\pi/2}$ gives $C = 0$, so $f(e^{\\pi/4}) = -e^{\\pi/4}\\cot(\\pi/8) = \\mathbf{(-1 - \\sqrt{2})e^{\\pi/4}}$.",
      "trap": "Classic NCERT identity: $\\int e^x\\left(\\frac{1-\\sin x}{1-\\cos x}\\right)dx = -e^x\\cot(x/2) + C$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-028",
      "type": "problem",
      "subtopic": "Quadratic Over Quartic: ∫ (x²+1)/(x⁴+1) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2+1}{x^4+1}\\,dx$.",
      "a": "**$\\frac{1}{\\sqrt{2}}\\tan^{-1}\\left(\\frac{x^2-1}{\\sqrt{2}x}\\right) + C$.**\n- Divide num & den by $x^2$: $\\int \\frac{1+1/x^2}{(x-1/x)^2 + 2}\\,dx$.\n- Put $t = x - 1/x \\implies dt = (1+1/x^2)\\,dx \\implies \\frac{1}{\\sqrt{2}}\\tan^{-1}\\left(\\frac{t}{\\sqrt{2}}\\right) + C$.",
      "trap": "Always match the sign: $x^2 + 1$ in numerator $\\implies$ complete $(x - 1/x)^2$; $x^2 - 1$ $\\implies$ complete $(x + 1/x)^2$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-029",
      "type": "problem",
      "subtopic": "Quadratic Over Quartic: ∫ (x²−1)/(x⁴+x²+1) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2-1}{x^4+x^2+1}\\,dx$.",
      "a": "**$\\frac{1}{2}\\ln\\left|\\frac{x^2-x+1}{x^2+x+1}\\right| + C$.**\n- Divide by $x^2$: $\\int \\frac{1-1/x^2}{(x+1/x)^2 - 1}\\,dx$.\n- Put $t = x + 1/x \\implies \\int \\frac{dt}{t^2-1} = \\frac{1}{2}\\ln\\left|\\frac{t-1}{t+1}\\right| + C = \\mathbf{\\frac{1}{2}\\ln\\left|\\frac{x^2-x+1}{x^2+x+1}\\right| + C}$.",
      "trap": "Notice $x^4+x^2+1 = (x^2+x+1)(x^2-x+1)$ — also works by partial fractions!",
      "diagramSvg": null
    },
    {
      "id": "math-21-030",
      "type": "problem",
      "subtopic": "Algebraic Twins: ∫ √(tan x) dx",
      "q": "**[JEE Practice]** Outline the exact trick to evaluate $\\int \\sqrt{\\tan x}\\,dx$ (and $\\int (\\sqrt{\\tan x} + \\sqrt{\\cot x})\\,dx$).",
      "a": "- **Pair $\\sqrt{\\tan x} + \\sqrt{\\cot x}$:** $= \\frac{\\sin x+\\cos x}{\\sqrt{\\sin x\\cos x}} = \\sqrt{2}\\frac{\\sin x+\\cos x}{\\sqrt{1-(\\sin x-\\cos x)^2}} \\implies \\mathbf{\\sqrt{2}\\sin^{-1}(\\sin x - \\cos x) + C}$.\n- **Difference $\\sqrt{\\tan x} - \\sqrt{\\cot x}$:** put $t = \\sin x + \\cos x \\implies \\mathbf{-\\sqrt{2}\\ln\\left|(\\sin x+\\cos x)+\\sqrt{\\sin 2x}\\right| + C}$.\n- **Single $\\sqrt{\\tan x}$:** put $\\tan x = t^2 \\implies \\int \\frac{2t^2\\,dt}{t^4+1} = \\int \\frac{(t^2+1)+(t^2-1)}{t^4+1}\\,dt$!",
      "trap": "The sum $\\sqrt{\\tan x}+\\sqrt{\\cot x}$ is a 10-second JEE favorite using $u = \\sin x - \\cos x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-031",
      "type": "problem",
      "subtopic": "Classic NCERT: ∫ dx / (sin²x cos²x)",
      "q": "**[NCERT Ex 7.2 Q39]** Evaluate $\\int \\frac{dx}{\\sin^2 x\\cos^2 x}$.",
      "a": "**$\\tan x - \\cot x + C$.**\n- Replace $1 = \\sin^2 x + \\cos^2 x$: $\\int (\\sec^2 x + \\csc^2 x)\\,dx = \\mathbf{\\tan x - \\cot x + C}$.",
      "trap": "Also equals $-2\\cot(2x) + C$ since $\\frac{1}{\\sin^2 x\\cos^2 x} = 4\\csc^2(2x)$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-032",
      "type": "problem",
      "subtopic": "Classic NCERT: ∫ eˣ(1+x)/cos²(x eˣ) dx",
      "q": "**[NCERT Ex 7.3]** Evaluate $\\int \\frac{e^x(1+x)}{\\cos^2(x e^x)}\\,dx$.",
      "a": "**$\\tan(x e^x) + C$.**\n- Put $t = x e^x \\implies dt = e^x(1+x)\\,dx$.\n- $\\int \\sec^2 t\\,dt = \\tan t + C = \\mathbf{\\tan(x e^x) + C}$.",
      "trap": "Spot the product rule $d(x e^x) = e^x(1+x)\\,dx$ immediately!",
      "diagramSvg": null
    },
    {
      "id": "math-21-033",
      "type": "problem",
      "subtopic": "Classic NCERT: ∫ (10x⁹ + 10ˣ ln 10) / (x¹⁰ + 10ˣ) dx",
      "q": "**[NCERT Ex 7.2 Q38]** Evaluate $\\int \\frac{10x^9 + 10^x \\ln 10}{x^{10} + 10^x}\\,dx$.",
      "a": "**$\\ln(x^{10} + 10^x) + C$.**\n- Numerator is the exact derivative of the denominator: $\\int \\frac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$.",
      "trap": "Always check if the numerator is $f'(x)$ before trying anything fancy!",
      "diagramSvg": null
    },
    {
      "id": "math-21-034",
      "type": "problem",
      "subtopic": "Substitution: ∫ dx / (x(xⁿ + 1))",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{x(x^n + 1)}$.",
      "a": "**$\\frac{1}{n}\\ln\\left|\\frac{x^n}{x^n + 1}\\right| + C$.**\n- Multiply num & den by $x^{n-1}$ and put $t = x^n \\implies \\frac{1}{n}\\int \\frac{dt}{t(t+1)} = \\frac{1}{n}\\ln\\left|\\frac{t}{t+1}\\right| + C$.",
      "trap": "Works for ANY $n$ (even $n = 7$ or $n = 2026$): multiply by $x^{n-1}$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-035",
      "type": "problem",
      "subtopic": "By Parts: ∫ ln x dx and ∫ tan⁻¹x dx",
      "q": "State the exact antiderivatives of $\\ln x$, $\\sin^{-1}x$, and $\\tan^{-1}x$.",
      "a": "- $\\int \\ln x\\,dx = x\\ln x - x + C$\n- $\\int \\tan^{-1}x\\,dx = x\\tan^{-1}x - \\frac{1}{2}\\ln(1+x^2) + C$\n- $\\int \\sin^{-1}x\\,dx = x\\sin^{-1}x + \\sqrt{1-x^2} + C$.",
      "trap": "Use $dv = 1\\,dx$ in integration by parts — memorize these three to save 30 seconds each!",
      "diagramSvg": null
    },
    {
      "id": "math-21-036",
      "type": "problem",
      "subtopic": "By Parts: ∫ sec³x dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\sec^3 x\\,dx$.",
      "a": "**$\\frac{1}{2}\\sec x\\tan x + \\frac{1}{2}\\ln|\\sec x + \\tan x| + C$.**\n- Write $\\sec x \\cdot \\sec^2 x\\,dx$, integrate by parts ($u = \\sec x, dv = \\sec^2 x\\,dx$), replace $\\tan^2 x = \\sec^2 x - 1$, and solve $2I = \\sec x\\tan x + \\int \\sec x\\,dx$.",
      "trap": "This exact integral pops up whenever you substitute $x = a\\tan\\theta$ in $\\int \\sqrt{x^2+a^2}\\,dx$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-037",
      "type": "problem",
      "subtopic": "Partial Fractions: ∫ dx / (x⁴ − 1)",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{x^4 - 1}$.",
      "a": "**$\\frac{1}{4}\\ln\\left|\\frac{x-1}{x+1}\\right| - \\frac{1}{2}\\tan^{-1}x + C$.**\n- Split $\\frac{1}{x^4-1} = \\frac{1}{2}\\left(\\frac{1}{x^2-1} - \\frac{1}{x^2+1}\\right)$ and integrate each term directly!",
      "trap": "Grouping into $x^2-1$ and $x^2+1$ skips solving 4 simultaneous equations!",
      "diagramSvg": null
    },
    {
      "id": "math-21-038",
      "type": "problem",
      "subtopic": "Irrational Linear · √Quadratic: ∫ dx / (x √(x²+x+1))",
      "q": "**[JEE Practice]** What substitution solves $\\int \\frac{dx}{(px+q)\\sqrt{ax^2+bx+c}}$?",
      "a": "- Put **$px + q = \\frac{1}{t}$** (so $dx = -\\frac{dt}{pt^2}$).\n- The $t$ from $px+q$ cancels one $t$ from $dt/t^2$, leaving $\\int \\frac{dt}{\\sqrt{At^2+Bt+C}}$, which is a standard quadratic radical!",
      "trap": "For $\\int \\frac{dx}{(ax^2+b)\\sqrt{cx^2+d}}$, put $x = \\frac{1}{t}$ first, then $c + dt^2 = u^2$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-039",
      "type": "problem",
      "subtopic": "Cancellation Trick: ∫ [ln(ln x) + 1/(ln x)²] dx",
      "q": "**[NCERT Classic]** Evaluate $\\int \\left[\\ln(\\ln x) + \\frac{1}{(\\ln x)^2}\\right]dx$.",
      "a": "**$x\\ln(\\ln x) - \\frac{x}{\\ln x} + C$.**\n- Integrate $\\ln(\\ln x)$ by parts TWICE (or put $x = e^t \\implies \\int e^t(\\ln t + t^{-2})dt = \\int e^t[(\\ln t - t^{-1}) + (t^{-1} + t^{-2})]dt$!).\n- Directly gives $e^t(\\ln t - t^{-1}) + C = \\mathbf{x\\ln(\\ln x) - \\frac{x}{\\ln x} + C}$.",
      "trap": "Putting $x = e^t$ turns every $\\ln x$ cancellation problem into an instant $e^t[f(t)+f'(t)]$ template!",
      "diagramSvg": null
    },
    {
      "id": "math-21-040",
      "type": "problem",
      "subtopic": "eˣ Fraction Split: ∫ eˣ (x − 1) / (x + 1)³ dx",
      "q": "**[JEE Practice]** Evaluate $\\int e^x \\frac{x - 1}{(x + 1)^3}\\,dx$.",
      "a": "**$\\frac{e^x}{(x + 1)^2} + C$.**\n- Rewrite numerator: $x - 1 = (x + 1) - 2$.\n- $\\frac{x-1}{(x+1)^3} = \\frac{1}{(x+1)^2} - \\frac{2}{(x+1)^3} = f(x) + f'(x)$ where $f(x) = \\frac{1}{(x+1)^2}$!",
      "trap": "Always write the numerator in powers of the denominator's linear factor $(x+1)$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-041",
      "type": "problem",
      "subtopic": "eˣ Trig Split: ∫ eˣ (1 + sin x) / (1 + cos x) dx",
      "q": "**[NCERT Classic]** Evaluate $\\int e^x \\frac{1 + \\sin x}{1 + \\cos x}\\,dx$.",
      "a": "**$e^x \\tan\\frac{x}{2} + C$.**\n- Use half-angle identities: $\\frac{1 + 2\\sin(x/2)\\cos(x/2)}{2\\cos^2(x/2)} = \\frac{1}{2}\\sec^2\\frac{x}{2} + \\tan\\frac{x}{2} = f'(x) + f(x)$!",
      "trap": "Compare with $\\frac{1-\\sin x}{1-\\cos x} \\to -e^x\\cot(x/2)$ (tested in 24 Jan 2026 S1!).",
      "diagramSvg": null
    },
    {
      "id": "math-21-042",
      "type": "problem",
      "subtopic": "∫ sin(x − a) / sin(x + a) dx",
      "q": "**[NCERT Classic]** Evaluate $\\int \\frac{\\sin(x - a)}{\\sin(x + a)}\\,dx$.",
      "a": "**$x\\cos 2a - \\sin 2a\\ln|\\sin(x+a)| + C$.**\n- Put $t = x + a \\implies \\frac{\\sin(t-2a)}{\\sin t} = \\cos 2a - \\sin 2a\\cot t$.\n- Integrate term-by-term: $t\\cos 2a - \\sin 2a\\ln|\\sin t| + C$ (absorbing $a\\cos 2a$ into $C$).",
      "trap": "Always substitute the denominator's argument $t = x + a$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-043",
      "type": "problem",
      "subtopic": "∫ dx / (sin(x − a) sin(x − b))",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{\\sin(x-a)\\sin(x-b)}$ ($a \\neq b$).",
      "a": "**$\\frac{1}{\\sin(a-b)}\\ln\\left|\\frac{\\sin(x-a)}{\\sin(x-b)}\\right| + C$.**\n- Multiply & divide by $\\sin(a-b) = \\sin[(x-b)-(x-a)]$.\n- Expand numerator to get $\\cot(x-a) - \\cot(x-b)$ and integrate!",
      "trap": "Rule for $\\frac{1}{\\text{trig}(x-a)\\text{trig}(x-b)}$: same trig ($\\sin\\sin$ or $\\cos\\cos$) $\\to$ multiply by $\\sin(a-b)$; mixed ($\\sin\\cos$) $\\to$ multiply by $\\cos(a-b)$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-044",
      "type": "problem",
      "subtopic": "∫ dx / (a + b cos x) Standard Cases",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{5 + 4\\cos x}$.",
      "a": "**$\\frac{2}{3}\\tan^{-1}\\left(\\frac{1}{3}\\tan\\frac{x}{2}\\right) + C$.**\n- Put $t = \\tan(x/2)$: $\\int \\frac{2\\,dt}{5(1+t^2) + 4(1-t^2)} = \\int \\frac{2\\,dt}{9 + t^2} = \\mathbf{\\frac{2}{3}\\tan^{-1}\\left(\\frac{\\tan(x/2)}{3}\\right) + C}$.",
      "trap": "When $a > |b|$, denominator gives $\\tan^{-1}$; when $a < |b|$, denominator gives $\\ln\\left|\\frac{\\cdot}{\\cdot}\\right|$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-045",
      "type": "problem",
      "subtopic": "∫ dx / (1 + sin x + cos x)",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{1 + \\sin x + \\cos x}$.",
      "a": "**$\\ln\\left|1 + \\tan\\frac{x}{2}\\right| + C$.**\n- Put $t = \\tan(x/2)$: $\\int \\frac{2\\,dt}{(1+t^2) + 2t + (1-t^2)} = \\int \\frac{2\\,dt}{2 + 2t} = \\ln|1+t| + C$.",
      "trap": "Notice the $t^2$ terms cancel completely when the coefficients of $1$ and $\\cos x$ are equal!",
      "diagramSvg": null
    },
    {
      "id": "math-21-046",
      "type": "problem",
      "subtopic": "∫ sin x / sin(3x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\sin x}{\\sin 3x}\\,dx$.",
      "a": "**$\\frac{1}{2\\sqrt{3}}\\ln\\left|\\frac{\\sqrt{3}+\\tan x}{\\sqrt{3}-\\tan x}\\right| + C$.**\n- $\\frac{\\sin x}{3\\sin x - 4\\sin^3 x} = \\frac{1}{3 - 4\\sin^2 x} = \\frac{\\sec^2 x}{3\\sec^2 x - 4\\tan^2 x} = \\frac{\\sec^2 x}{3 - \\tan^2 x}$.\n- Put $t = \\tan x \\implies \\frac{1}{2\\sqrt{3}}\\ln\\left|\\frac{\\sqrt{3}+t}{\\sqrt{3}-t}\\right| + C$.",
      "trap": "Dividing num & den by $\\cos^2 x$ turns $3 - 4\\sin^2 x$ into $3 - \\tan^2 x$ instantly!",
      "diagramSvg": null
    },
    {
      "id": "math-21-047",
      "type": "problem",
      "subtopic": "∫ dx / (eˣ + e⁻ˣ)",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{e^x + e^{-x}}$.",
      "a": "**$\\tan^{-1}(e^x) + C$.**\n- Multiply num & den by $e^x$: $\\int \\frac{e^x\\,dx}{e^{2x} + 1}$. Put $t = e^x \\implies \\tan^{-1}(e^x) + C$.",
      "trap": "Similarly, $\\int \\frac{dx}{e^x - e^{-x}} = \\frac{1}{2}\\ln\\left|\\frac{e^x-1}{e^x+1}\\right| + C$.",
      "diagramSvg": null
    },
    {
      "id": "math-21-048",
      "type": "problem",
      "subtopic": "∫ (x² + 1) eˣ / (x + 1)² dx",
      "q": "**[NCERT Classic]** Evaluate $\\int \\frac{(x^2+1)e^x}{(x+1)^2}\\,dx$.",
      "a": "**$e^x\\frac{x-1}{x+1} + C$.**\n- Rewrite $\\frac{x^2+1}{(x+1)^2} = \\frac{(x^2-1)+2}{(x+1)^2} = \\frac{x-1}{x+1} + \\frac{2}{(x+1)^2} = f(x) + f'(x)$!",
      "trap": "Subtract and add $1$ to $x^2+1$ to factor out $(x+1)$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-049",
      "type": "problem",
      "subtopic": "∫ (sin x + cos x) / √(sin 2x) dx",
      "q": "**[NCERT Classic]** Evaluate $\\int \\frac{\\sin x + \\cos x}{\\sqrt{\\sin 2x}}\\,dx$.",
      "a": "**$\\sin^{-1}(\\sin x - \\cos x) + C$.**\n- Let $t = \\sin x - \\cos x \\implies dt = (\\cos x + \\sin x)\\,dx$ and $t^2 = 1 - \\sin 2x \\implies \\sin 2x = 1 - t^2$.\n- Integral $= \\int \\frac{dt}{\\sqrt{1-t^2}} = \\mathbf{\\sin^{-1}(\\sin x - \\cos x) + C}$.",
      "trap": "Golden JEE trig pair: $(\\sin x + \\cos x)\\,dx \\leftrightarrow t = \\sin x - \\cos x$; $(\\sin x - \\cos x)\\,dx \\leftrightarrow t = \\sin x + \\cos x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-050",
      "type": "problem",
      "subtopic": "∫ (sin x − cos x) / (9 + 16 sin 2x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\sin x - \\cos x}{9 + 16\\sin 2x}\\,dx$.",
      "a": "**$\\frac{1}{8\\sqrt{7}}\\ln\\left|\\frac{4(\\sin x+\\cos x)+\\sqrt{7}}{4(\\sin x+\\cos x)-\\sqrt{7}}\\right| + C$.**\n- Put $t = \\sin x + \\cos x \\implies dt = (\\cos x - \\sin x)\\,dx$ and $\\sin 2x = t^2 - 1$.\n- Denominator: $9 + 16(t^2 - 1) = 16t^2 - 7$.\n- Integral $= -\\int \\frac{dt}{16t^2 - 7} = \\frac{1}{16}\\int \\frac{dt}{7/16 - t^2} = \\mathbf{\\frac{1}{8\\sqrt{7}}\\ln\\left|\\frac{4(\\sin x+\\cos x)+\\sqrt{7}}{4(\\sin x+\\cos x)-\\sqrt{7}}\\right| + C}$.",
      "trap": "Always verify $t^2 = 1 + \\sin 2x$ (for $\\sin+\\cos$) vs $t^2 = 1 - \\sin 2x$ (for $\\sin-\\cos$) — signs matter!",
      "diagramSvg": null
    },
    {
      "id": "math-21-051",
      "type": "problem",
      "subtopic": "∫ cos x / (cos 3x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\cos x}{\\cos 3x}\\,dx$.",
      "a": "**$\\frac{1}{2\\sqrt{3}}\\ln\\left|\\frac{1 + \\sqrt{3}\\tan x}{1 - \\sqrt{3}\\tan x}\\right| + C$.**\n- $\\frac{\\cos x}{4\\cos^3 x - 3\\cos x} = \\frac{1}{4\\cos^2 x - 3} = \\frac{\\sec^2 x}{4 - 3\\sec^2 x} = \\frac{\\sec^2 x}{1 - 3\\tan^2 x}$.\n- Put $t = \\tan x \\implies \\int \\frac{dt}{1 - (\\sqrt{3}t)^2} = \\mathbf{\\frac{1}{2\\sqrt{3}}\\ln\\left|\\frac{1 + \\sqrt{3}\\tan x}{1 - \\sqrt{3}\\tan x}\\right| + C}$.",
      "trap": "Dividing by $\\cos^2 x$ turns $4\\cos^2 x - 3$ into $1 - 3\\tan^2 x$ immediately!",
      "diagramSvg": null
    },
    {
      "id": "math-21-052",
      "type": "problem",
      "subtopic": "∫ (x⁴ + 1) / (x⁶ + 1) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^4 + 1}{x^6 + 1}\\,dx$.",
      "a": "**$\\tan^{-1}x + \\frac{1}{3}\\tan^{-1}(x^3) + C$.**\n- Rewrite $x^4 + 1 = (x^4 - x^2 + 1) + x^2$ and factor $x^6 + 1 = (x^2+1)(x^4-x^2+1)$.\n- $\\frac{x^4+1}{x^6+1} = \\frac{1}{x^2+1} + \\frac{x^2}{1 + (x^3)^2}$.\n- Integrating directly gives $\\mathbf{\\tan^{-1}x + \\frac{1}{3}\\tan^{-1}(x^3) + C}$.",
      "trap": "Adding and subtracting $x^2$ splits $\\frac{x^4+1}{x^6+1}$ in ONE step!",
      "diagramSvg": null
    },
    {
      "id": "math-21-053",
      "type": "problem",
      "subtopic": "∫ √(x / (a − x)) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\sqrt{\\frac{x}{a-x}}\\,dx$ ($a > 0$).",
      "a": "**$a\\sin^{-1}\\sqrt{\\frac{x}{a}} - \\sqrt{x(a-x)} + C$.**\n- Put $x = a\\sin^2\\theta \\implies dx = 2a\\sin\\theta\\cos\\theta\\,d\\theta$.\n- Integral $= \\int \\tan\\theta \\cdot 2a\\sin\\theta\\cos\\theta\\,d\\theta = a\\int (1 - \\cos 2\\theta)\\,d\\theta = a\\theta - \\frac{a}{2}\\sin 2\\theta + C$.",
      "trap": "Whenever you see $\\sqrt{\\frac{x}{a-x}}$ or $\\sqrt{x(a-x)}$, substitute $x = a\\sin^2\\theta$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-054",
      "type": "problem",
      "subtopic": "∫ dx / √((x − a)(b − x))",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{\\sqrt{(x-a)(b-x)}}$ ($a < x < b$).",
      "a": "**$2\\sin^{-1}\\sqrt{\\frac{x-a}{b-a}} + C$.**\n- Put $x = a\\cos^2\\theta + b\\sin^2\\theta \\implies x-a = (b-a)\\sin^2\\theta$, $b-x = (b-a)\\cos^2\\theta$, $dx = 2(b-a)\\sin\\theta\\cos\\theta\\,d\\theta$.\n- Integral $= \\int 2\\,d\\theta = 2\\theta + C = \\mathbf{2\\sin^{-1}\\sqrt{\\frac{x-a}{b-a}} + C}$.",
      "trap": "Definite corollary: $\\int_a^b \\frac{dx}{\\sqrt{(x-a)(b-x)}} = \\pi$ (independent of $a$ and $b$!)",
      "diagramSvg": null
    },
    {
      "id": "math-21-055",
      "type": "problem",
      "subtopic": "∫ (x² + 1) / (x⁴ + x² + 1) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2+1}{x^4+x^2+1}\\,dx$.",
      "a": "**$\\frac{1}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{x^2-1}{\\sqrt{3}x}\\right) + C$.**\n- Divide by $x^2$: $\\int \\frac{1 + 1/x^2}{(x - 1/x)^2 + 3}\\,dx$.\n- Put $t = x - 1/x \\implies \\frac{1}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{t}{\\sqrt{3}}\\right) + C$.",
      "trap": "Compare with $\\frac{x^2-1}{x^4+x^2+1}$ which gives a logarithm instead of $\\tan^{-1}$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-056",
      "type": "problem",
      "subtopic": "∫ dx / (1 + eˣ)",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{1 + e^x}$.",
      "a": "**$x - \\ln(1 + e^x) + C$** (equivalently $-\\ln(1 + e^{-x}) + C$).\n- Multiply num & den by $e^{-x}$: $\\int \\frac{e^{-x}\\,dx}{e^{-x} + 1} = -\\ln(1+e^{-x}) + C$.",
      "trap": "Multiplying by $e^{-x}$ solves $\\frac{1}{a + b e^x}$ in 1 line without partial fractions!",
      "diagramSvg": null
    },
    {
      "id": "math-21-057",
      "type": "problem",
      "subtopic": "∫ sin⁻¹√(x/(a+x)) dx",
      "q": "**[JEE Practice]** What substitution simplifies $\\int \\sin^{-1}\\sqrt{\\frac{x}{a+x}}\\,dx$?",
      "a": "- Put **$x = a\\tan^2\\theta$** ($\\theta = \\tan^{-1}\\sqrt{x/a}$), so $\\sqrt{\\frac{x}{a+x}} = \\sin\\theta$ and $\\sin^{-1}(\\sin\\theta) = \\theta$.\n- Integral becomes $\\int \\theta \\cdot 2a\\tan\\theta\\sec^2\\theta\\,d\\theta = a\\theta\\tan^2\\theta - a\\int (\\sec^2\\theta - 1)\\,d\\theta = (x+a)\\tan^{-1}\\sqrt{\\frac{x}{a}} - \\sqrt{ax} + C$.",
      "trap": "Notice $d(\\tan^2\\theta) = 2\\tan\\theta\\sec^2\\theta\\,d\\theta$ makes the by-parts step effortless!",
      "diagramSvg": null
    },
    {
      "id": "math-21-058",
      "type": "problem",
      "subtopic": "∫ (2x + 3) / (x² + 4x + 13) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{2x+3}{x^2+4x+13}\\,dx$.",
      "a": "**$\\ln(x^2+4x+13) - \\frac{1}{3}\\tan^{-1}\\left(\\frac{x+2}{3}\\right) + C$.**\n- Write $2x + 3 = (2x + 4) - 1$.\n- $\\int \\frac{2x+4}{x^2+4x+13}\\,dx - \\int \\frac{dx}{(x+2)^2 + 3^2} = \\mathbf{\\ln(x^2+4x+13) - \\frac{1}{3}\\tan^{-1}\\left(\\frac{x+2}{3}\\right) + C}$.",
      "trap": "Completing the square: $x^2+4x+13 = (x+2)^2 + 9$.",
      "diagramSvg": null
    },
    {
      "id": "math-21-059",
      "type": "problem",
      "subtopic": "∫ dx / (sin x + √3 cos x)",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{\\sin x + \\sqrt{3}\\cos x}$.",
      "a": "**$\\frac{1}{2}\\ln\\left|\\tan\\left(\\frac{x}{2} + \\frac{\\pi}{6}\\right)\\right| + C$.**\n- Combine denominator: $\\sin x + \\sqrt{3}\\cos x = 2\\sin\\left(x + \\frac{\\pi}{3}\\right)$.\n- $\\frac{1}{2}\\int \\csc\\left(x + \\frac{\\pi}{3}\\right)\\,dx = \\mathbf{\\frac{1}{2}\\ln\\left|\\tan\\left(\\frac{x}{2}+\\frac{\\pi}{6}\\right)\\right| + C}$.",
      "trap": "Combining $a\\sin x + b\\cos x = \\sqrt{a^2+b^2}\\sin(x+\\alpha)$ is 5x faster than Weierstrass $t = \\tan(x/2)$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-060",
      "type": "problem",
      "subtopic": "∫ x² / (x⁶ + 2x³ + 5) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2}{x^6 + 2x^3 + 5}\\,dx$.",
      "a": "**$\\frac{1}{6}\\tan^{-1}\\left(\\frac{x^3+1}{2}\\right) + C$.**\n- Put $t = x^3 \\implies dt = 3x^2\\,dx$.\n- $\\frac{1}{3}\\int \\frac{dt}{(t+1)^2 + 4} = \\mathbf{\\frac{1}{6}\\tan^{-1}\\left(\\frac{x^3+1}{2}\\right) + C}$.",
      "trap": "Always scan for $x^{k-1}\\,dx$ paired with a polynomial in $x^k$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-061",
      "type": "problem",
      "subtopic": "∫ cos(2x) / (cos x + sin x)² dx",
      "q": "**[NCERT Ex 7.3]** Evaluate $\\int \\frac{\\cos 2x}{(\\cos x + \\sin x)^2}\\,dx$.",
      "a": "**$\\ln|\\cos x + \\sin x| + C$.**\n- Factor $\\cos 2x = (\\cos x - \\sin x)(\\cos x + \\sin x)$.\n- Cancels to $\\int \\frac{\\cos x - \\sin x}{\\cos x + \\sin x}\\,dx = \\mathbf{\\ln|\\cos x + \\sin x| + C}$.",
      "trap": "Numerator is the exact derivative of $\\sin x + \\cos x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-062",
      "type": "problem",
      "subtopic": "∫ dx / (cos(x − a) cos(x − b))",
      "q": "**[NCERT Ex 7.3]** Evaluate $\\int \\frac{dx}{\\cos(x-a)\\cos(x-b)}$.",
      "a": "**$\\frac{1}{\\sin(a-b)}\\ln\\left|\\frac{\\cos(x-a)}{\\cos(x-b)}\\right| + C$.**\n- Write $\\sin(a-b) = \\sin[(x-b)-(x-a)]$.\n- Divide by $\\cos(x-a)\\cos(x-b)$ to get $\\tan(x-b) - \\tan(x-a)$.\n- Integrate: $\\frac{1}{\\sin(a-b)}[-\\ln|\\cos(x-b)| + \\ln|\\cos(x-a)|] = \\mathbf{\\frac{1}{\\sin(a-b)}\\ln\\left|\\frac{\\cos(x-a)}{\\cos(x-b)}\\right| + C}$.",
      "trap": "Double-check the sign of $\\int\\tan u\\,du = -\\ln|\\cos u|$ — swapping $a$ and $b$ flips the sign!",
      "diagramSvg": null
    },
    {
      "id": "math-21-063",
      "type": "problem",
      "subtopic": "∫ x / (1 + x⁴) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x}{1 + x^4}\\,dx$.",
      "a": "**$\\frac{1}{2}\\tan^{-1}(x^2) + C$.**\n- Put $t = x^2 \\implies x\\,dx = \\frac{1}{2}dt \\implies \\frac{1}{2}\\int \\frac{dt}{1+t^2} = \\mathbf{\\frac{1}{2}\\tan^{-1}(x^2) + C}$.",
      "trap": "Don't forget the factor $\\frac{1}{2}$ from $dt = 2x\\,dx$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-064",
      "type": "problem",
      "subtopic": "∫ (x³ + x) / (x⁴ + 9) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^3 + x}{x^4 + 9}\\,dx$.",
      "a": "**$\\frac{1}{4}\\ln(x^4+9) + \\frac{1}{6}\\tan^{-1}\\left(\\frac{x^2}{3}\\right) + C$.**\n- Split: $\\int \\frac{x^3}{x^4+9}\\,dx + \\int \\frac{x}{(x^2)^2 + 3^2}\\,dx = \\frac{1}{4}\\ln(x^4+9) + \\frac{1}{2}\\cdot\\frac{1}{3}\\tan^{-1}\\left(\\frac{x^2}{3}\\right) + C$.",
      "trap": "Splitting the numerator immediately yields two 1-step standard integrals!",
      "diagramSvg": null
    },
    {
      "id": "math-21-065",
      "type": "problem",
      "subtopic": "∫ e^(2x) sin(3x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int e^{2x}\\sin(3x)\\,dx$.",
      "a": "**$\\frac{e^{2x}}{13}(2\\sin 3x - 3\\cos 3x) + C$.**\n- Direct formula with $a = 2, b = 3$: $a^2+b^2 = 13$.",
      "trap": "Verify by differentiating: $\\frac{e^{2x}}{13}[(4\\sin 3x - 6\\cos 3x) + (6\\cos 3x + 9\\sin 3x)] = e^{2x}\\sin 3x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-066",
      "type": "problem",
      "subtopic": "∫ x tan⁻¹x dx",
      "q": "**[NCERT Ex 7.6]** Evaluate $\\int x\\tan^{-1}x\\,dx$.",
      "a": "**$\\frac{x^2+1}{2}\\tan^{-1}x - \\frac{x}{2} + C$.**\n- By parts ($u = \\tan^{-1}x, dv = x\\,dx$): $\\frac{x^2}{2}\\tan^{-1}x - \\frac{1}{2}\\int \\frac{x^2}{1+x^2}\\,dx$.\n- Write $\\frac{x^2}{1+x^2} = 1 - \\frac{1}{1+x^2} \\implies \\frac{x^2}{2}\\tan^{-1}x - \\frac{x}{2} + \\frac{1}{2}\\tan^{-1}x + C$.",
      "trap": "Choosing $v = \\frac{x^2+1}{2}$ instead of $\\frac{x^2}{2}$ cancels $(1+x^2)$ in ONE step!",
      "diagramSvg": null
    },
    {
      "id": "math-21-067",
      "type": "problem",
      "subtopic": "∫ dx / (x(ln x)ᵐ)",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{x(\\ln x)^3}$.",
      "a": "**$-\\frac{1}{2(\\ln x)^2} + C$.**\n- Put $t = \\ln x \\implies dt = \\frac{dx}{x} \\implies \\int t^{-3}\\,dt = -\\frac{1}{2t^2} + C$.",
      "trap": "For $m = 1$, $\\int \\frac{dx}{x\\ln x} = \\ln|\\ln x| + C$.",
      "diagramSvg": null
    },
    {
      "id": "math-21-068",
      "type": "problem",
      "subtopic": "∫ √(1 + x²) / x⁴ dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\sqrt{1+x^2}}{x^4}\\,dx$ ($x > 0$).",
      "a": "**$-\\frac{(1+x^2)^{3/2}}{3x^3} + C$.**\n- Pull $x^2$ out of root: $\\frac{x\\sqrt{x^{-2}+1}}{x^4} = x^{-3}\\sqrt{1+x^{-2}}$.\n- Put $t = 1 + x^{-2} \\implies dt = -2x^{-3}\\,dx \\implies -\\frac{1}{2}\\int t^{1/2}\\,dt = -\\frac{1}{3}t^{3/2} + C$.",
      "trap": "Another Chebyshev Case 3 slam dunk: pull $x^2$ out of the square root!",
      "diagramSvg": null
    },
    {
      "id": "math-21-069",
      "type": "problem",
      "subtopic": "∫ dx / (sin x + cos x)²",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{dx}{(\\sin x + \\cos x)^2}$.",
      "a": "**$\\frac{1}{2}\\tan\\left(x - \\frac{\\pi}{4}\\right) + C$** (or $-\\frac{1}{1+\\tan x} + C$).\n- Divide num & den by $\\cos^2 x$: $\\int \\frac{\\sec^2 x\\,dx}{(\\tan x + 1)^2} = -\\frac{1}{\\tan x + 1} + C$.",
      "trap": "Both forms differ only by a constant: $-\\frac{1}{1+\\tan x} = \\frac{1}{2}\\tan(x-\\pi/4) - \\frac{1}{2}$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-070",
      "type": "problem",
      "subtopic": "∫ (x² − 1) / (x⁴ + 1) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2-1}{x^4+1}\\,dx$.",
      "a": "**$\\frac{1}{2\\sqrt{2}}\\ln\\left|\\frac{x^2 - \\sqrt{2}x + 1}{x^2 + \\sqrt{2}x + 1}\\right| + C$.**\n- Divide by $x^2$: $\\int \\frac{1 - 1/x^2}{(x + 1/x)^2 - 2}\\,dx$.\n- Put $t = x + 1/x \\implies \\frac{1}{2\\sqrt{2}}\\ln\\left|\\frac{t-\\sqrt{2}}{t+\\sqrt{2}}\\right| + C$.",
      "trap": "Compare with $\\frac{x^2+1}{x^4+1}$ ($\\tan^{-1}$) vs $\\frac{x^2-1}{x^4+1}$ ($\\ln$)!",
      "diagramSvg": null
    },
    {
      "id": "math-21-071",
      "type": "problem",
      "subtopic": "∫ (1 − x²) / (x(1 − 2x)) dx (NCERT Ex 7.5)",
      "q": "**[NCERT Ex 7.5]** Evaluate $\\int \\frac{1 - x^2}{x(1 - 2x)}\\,dx$.",
      "a": "**$\\frac{x}{2} + \\ln|x| - \\frac{3}{4}\\ln|1 - 2x| + C$.**\n- Improper fraction (deg 2 / deg 2): long divide first $\\to \\frac{1}{2} + \\frac{1 - x/2}{x(1-2x)}$.\n- Partial fractions: $\\frac{1 - x/2}{x(1-2x)} = \\frac{1}{x} + \\frac{3/2}{1-2x} \\implies \\frac{x}{2} + \\ln|x| - \\frac{3}{4}\\ln|1-2x| + C$.",
      "trap": "Forgetting long division on an improper rational function is the #1 partial-fractions error!",
      "diagramSvg": null
    },
    {
      "id": "math-21-072",
      "type": "problem",
      "subtopic": "∫ √(1 + sin x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\sqrt{1 + \\sin x}\\,dx$ on $x \\in (-\\pi/2, \\pi/2)$.",
      "a": "**$2\\left(\\sin\\frac{x}{2} - \\cos\\frac{x}{2}\\right) + C$.**\n- $1 + \\sin x = \\left(\\cos\\frac{x}{2} + \\sin\\frac{x}{2}\\right)^2$ (positive on $(-\\pi/2, \\pi/2)$).\n- Integrate $\\cos(x/2) + \\sin(x/2)$ directly to get $2\\sin(x/2) - 2\\cos(x/2) + C$.",
      "trap": "In definite integrals, ALWAYS write $\\sqrt{1\\pm\\sin x} = |\\cos(x/2) \\pm \\sin(x/2)|$ and check signs!",
      "diagramSvg": null
    },
    {
      "id": "math-21-073",
      "type": "problem",
      "subtopic": "∫ sin⁻¹(2x / (1 + x²)) dx",
      "q": "**[NCERT Classic]** Evaluate $\\int \\sin^{-1}\\left(\\frac{2x}{1+x^2}\\right)\\,dx$ for $|x| \\le 1$.",
      "a": "**$2x\\tan^{-1}x - \\ln(1+x^2) + C$.**\n- For $|x| \\le 1$, $\\sin^{-1}\\left(\\frac{2x}{1+x^2}\\right) = 2\\tan^{-1}x$.\n- Integrate $2\\tan^{-1}x$ by parts to get $2x\\tan^{-1}x - \\ln(1+x^2) + C$.",
      "trap": "Domain trap: for $x > 1$, $\\sin^{-1}\\left(\\frac{2x}{1+x^2}\\right) = \\pi - 2\\tan^{-1}x$, NOT $2\\tan^{-1}x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-074",
      "type": "problem",
      "subtopic": "∫ (x² + 1) / (x² + 4) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2+1}{x^2+4}\\,dx$.",
      "a": "**$x - \\frac{3}{2}\\tan^{-1}\\left(\\frac{x}{2}\\right) + C$.**\n- Write $\\frac{(x^2+4) - 3}{x^2+4} = 1 - \\frac{3}{x^2+4}$ and integrate!",
      "trap": "Adding and subtracting the denominator constant avoids polynomial long division!",
      "diagramSvg": null
    },
    {
      "id": "math-21-075",
      "type": "problem",
      "subtopic": "∫ e^(3 ln x) (x⁴ + 1)⁻¹ dx",
      "q": "**[NCERT Misc]** Evaluate $\\int e^{3\\ln x}(x^4 + 1)^{-1}\\,dx$.",
      "a": "**$\\frac{1}{4}\\ln(x^4 + 1) + C$.**\n- Simplify $e^{3\\ln x} = x^3 \\implies \\int \\frac{x^3}{x^4+1}\\,dx = \\mathbf{\\frac{1}{4}\\ln(x^4+1) + C}$.",
      "trap": "Always simplify $e^{k\\ln x} = x^k$ before integrating!",
      "diagramSvg": null
    },
    {
      "id": "math-21-076",
      "type": "problem",
      "subtopic": "∫ (cos 2x − cos 2α) / (cos x − cos α) dx",
      "q": "**[NCERT Ex 7.3]** Evaluate $\\int \\frac{\\cos 2x - \\cos 2\\alpha}{\\cos x - \\cos\\alpha}\\,dx$.",
      "a": "**$2(\\sin x + x\\cos\\alpha) + C$.**\n- $\\cos 2x - \\cos 2\\alpha = 2(\\cos^2 x - \\cos^2\\alpha) = 2(\\cos x - \\cos\\alpha)(\\cos x + \\cos\\alpha)$.\n- Cancels to $2\\int (\\cos x + \\cos\\alpha)\\,dx = \\mathbf{2(\\sin x + x\\cos\\alpha) + C}$.",
      "trap": "Trap: $\\cos\\alpha$ is a **constant**, so $\\int \\cos\\alpha\\,dx = x\\cos\\alpha$, NOT $\\sin\\alpha$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-077",
      "type": "problem",
      "subtopic": "∫ sin x cos x / (a² sin²x + b² cos²x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\sin x\\cos x}{a^2\\sin^2 x + b^2\\cos^2 x}\\,dx$ ($a \\neq b$).",
      "a": "**$\\frac{1}{2(a^2 - b^2)}\\ln(a^2\\sin^2 x + b^2\\cos^2 x) + C$.**\n- Put $t = a^2\\sin^2 x + b^2\\cos^2 x \\implies dt = 2(a^2-b^2)\\sin x\\cos x\\,dx$.",
      "trap": "Direct $\\frac{dt}{t}$ substitution — 5 seconds!",
      "diagramSvg": null
    },
    {
      "id": "math-21-078",
      "type": "problem",
      "subtopic": "∫ (1 + x + x²)/(1 + x²) · e^(tan⁻¹x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{1 + x + x^2}{1 + x^2} e^{\\tan^{-1}x}\\,dx$.",
      "a": "**$x e^{\\tan^{-1}x} + C$.**\n- Rewrite $\\frac{1+x+x^2}{1+x^2} = 1 + \\frac{x}{1+x^2}$.\n- Notice $\\frac{d}{dx}\\left(x e^{\\tan^{-1}x}\\right) = e^{\\tan^{-1}x}\\left(1 + \\frac{x}{1+x^2}\\right)$!",
      "trap": "Matches the generalised template $\\int e^{g(x)}[f'(x) + g'(x)f(x)]\\,dx = f(x)e^{g(x)} + C$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-079",
      "type": "problem",
      "subtopic": "∫ dx / (x² + 2x + 2) (NCERT Ex 7.4)",
      "q": "**[NCERT Ex 7.4 Q24]** Evaluate $\\int \\frac{dx}{x^2 + 2x + 2}$.",
      "a": "**$\\tan^{-1}(x + 1) + C$.**\n- Complete square: $x^2 + 2x + 2 = (x+1)^2 + 1$.",
      "trap": "Direct 3-second NCERT MCQ!",
      "diagramSvg": null
    },
    {
      "id": "math-21-080",
      "type": "problem",
      "subtopic": "∫ (x + 2) / √(4x − x²) dx",
      "q": "**[NCERT Ex 7.4 Q20]** Evaluate $\\int \\frac{x + 2}{\\sqrt{4x - x^2}}\\,dx$.",
      "a": "**$-\\sqrt{4x - x^2} + 4\\sin^{-1}\\left(\\frac{x - 2}{2}\\right) + C$.**\n- Write $x + 2 = -\\frac{1}{2}(4 - 2x) + 4$.\n- First part: $-\\sqrt{4x-x^2}$; second part: $4\\int \\frac{dx}{\\sqrt{4-(x-2)^2}} = 4\\sin^{-1}\\left(\\frac{x-2}{2}\\right)$.",
      "trap": "Match $4 - 2x = (4x - x^2)'$ carefully with the minus sign!",
      "diagramSvg": null
    },
    {
      "id": "math-21-081",
      "type": "problem",
      "subtopic": "∫ sec²x / √(tan²x + 4) dx",
      "q": "**[NCERT Ex 7.4]** Evaluate $\\int \\frac{\\sec^2 x}{\\sqrt{\\tan^2 x + 4}}\\,dx$.",
      "a": "**$\\ln\\left|\\tan x + \\sqrt{\\tan^2 x + 4}\\right| + C$.**\n- Put $t = \\tan x \\implies \\int \\frac{dt}{\\sqrt{t^2+2^2}} = \\ln|t + \\sqrt{t^2+4}| + C$.",
      "trap": "Standard $\\frac{dt}{\\sqrt{t^2+a^2}}$ form!",
      "diagramSvg": null
    },
    {
      "id": "math-21-082",
      "type": "problem",
      "subtopic": "∫ dx / (1 + tan x)",
      "q": "**[NCERT Ex 7.2]** Evaluate $\\int \\frac{dx}{1 + \\tan x}$.",
      "a": "**$\\frac{x}{2} + \\frac{1}{2}\\ln|\\cos x + \\sin x| + C$.**\n- Write $\\frac{\\cos x}{\\cos x + \\sin x} = \\frac{1}{2}\\frac{(\\cos x+\\sin x) + (\\cos x-\\sin x)}{\\cos x + \\sin x} = \\frac{1}{2} + \\frac{1}{2}\\frac{\\cos x - \\sin x}{\\cos x + \\sin x}$.",
      "trap": "One of the most repeated NCERT tricks: $2\\cos x = (\\cos x+\\sin x) + (\\cos x-\\sin x)$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-083",
      "type": "problem",
      "subtopic": "∫ √(1 + x²) dx (NCERT Ex 7.7)",
      "q": "**[NCERT Ex 7.7 Q10]** Evaluate $\\int \\sqrt{1 + x^2}\\,dx$.",
      "a": "**$\\frac{x}{2}\\sqrt{1+x^2} + \\frac{1}{2}\\ln\\left|x + \\sqrt{1+x^2}\\right| + C$.**",
      "trap": "Direct application of $\\int\\sqrt{x^2+a^2}\\,dx$ with $a = 1$.",
      "diagramSvg": null
    },
    {
      "id": "math-21-084",
      "type": "problem",
      "subtopic": "∫ dx / √(9x − 4x²) (NCERT Ex 7.4)",
      "q": "**[NCERT Ex 7.4]** Evaluate $\\int \\frac{dx}{\\sqrt{9x - 4x^2}}$.",
      "a": "**$\\frac{1}{2}\\sin^{-1}\\left(\\frac{8x - 9}{9}\\right) + C$.**\n- Factor out $4$ inside root ($2$ outside): $\\frac{1}{2}\\int \\frac{dx}{\\sqrt{\\frac{9}{4}x - x^2}} = \\frac{1}{2}\\int \\frac{dx}{\\sqrt{(9/8)^2 - (x-9/8)^2}}$.\n- Result: $\\frac{1}{2}\\sin^{-1}\\left(\\frac{x - 9/8}{9/8}\\right) + C = \\mathbf{\\frac{1}{2}\\sin^{-1}\\left(\\frac{8x - 9}{9}\\right) + C}$.",
      "trap": "Always factor out the leading coefficient $a = 4$ FIRST before completing the square!",
      "diagramSvg": null
    },
    {
      "id": "math-21-085",
      "type": "problem",
      "subtopic": "∫ (x² + 1) / (x⁴ − x² + 1) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2 + 1}{x^4 - x^2 + 1}\\,dx$.",
      "a": "**$\\tan^{-1}\\left(x - \\frac{1}{x}\\right) + C$.**\n- Divide by $x^2$: $\\int \\frac{1 + 1/x^2}{(x - 1/x)^2 + 1}\\,dx = \\mathbf{\\tan^{-1}\\left(x - \\frac{1}{x}\\right) + C}$.",
      "trap": "Here $(x - 1/x)^2 = x^2 - 2 + x^{-2}$, so $x^2 - 1 + x^{-2} = (x-1/x)^2 + 1$ — no $\\sqrt{}$ needed!",
      "diagramSvg": null
    },
    {
      "id": "math-21-086",
      "type": "problem",
      "subtopic": "∫ (x² − 1) / (x⁴ − x² + 1) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x^2 - 1}{x^4 - x^2 + 1}\\,dx$.",
      "a": "**$\\frac{1}{2\\sqrt{3}}\\ln\\left|\\frac{x^2 - \\sqrt{3}x + 1}{x^2 + \\sqrt{3}x + 1}\\right| + C$.**\n- Divide by $x^2$: $\\int \\frac{1 - 1/x^2}{(x + 1/x)^2 - 3}\\,dx = \\frac{1}{2\\sqrt{3}}\\ln\\left|\\frac{t-\\sqrt{3}}{t+\\sqrt{3}}\\right| + C$.",
      "trap": "Always check the constant after completing $(x \\pm 1/x)^2$ carefully!",
      "diagramSvg": null
    },
    {
      "id": "math-21-087",
      "type": "problem",
      "subtopic": "∫ (x + sin x) / (1 + cos x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{x + \\sin x}{1 + \\cos x}\\,dx$.",
      "a": "**$x\\tan\\frac{x}{2} + C$.**\n- Split: $\\int \\left(\\frac{x}{2}\\sec^2\\frac{x}{2} + \\tan\\frac{x}{2}\\right)dx = \\int \\left(x\\cdot\\left(\\tan\\frac{x}{2}\\right)' + \\tan\\frac{x}{2}\\right)dx = \\mathbf{x\\tan\\frac{x}{2} + C}$.",
      "trap": "Matches $\\int [f(x) + x f'(x)]\\,dx = x f(x) + C$ in 1 line!",
      "diagramSvg": null
    },
    {
      "id": "math-21-088",
      "type": "problem",
      "subtopic": "∫ (sin 2x) / (a cos²x + b sin²x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\sin 2x}{a\\cos^2 x + b\\sin^2 x}\\,dx$ ($a \\neq b$).",
      "a": "**$\\frac{1}{b - a}\\ln|a\\cos^2 x + b\\sin^2 x| + C$.**\n- Derivative of $a\\cos^2 x + b\\sin^2 x$ is $(b - a)\\sin 2x$.",
      "trap": "Direct $\\frac{f'}{f}$ substitution!",
      "diagramSvg": null
    },
    {
      "id": "math-21-089",
      "type": "problem",
      "subtopic": "∫ dx / (x(x⁴ − 1))",
      "q": "**[NCERT Ex 7.5]** Evaluate $\\int \\frac{dx}{x(x^4 - 1)}$.",
      "a": "**$\\frac{1}{4}\\ln\\left|\\frac{x^4 - 1}{x^4}\\right| + C$.**\n- Put $t = x^4 \\implies \\frac{1}{4}\\int \\frac{dt}{t(t-1)} = \\frac{1}{4}\\ln\\left|\\frac{t-1}{t}\\right| + C$.",
      "trap": "Compare signs with $\\frac{1}{x(x^n+1)}$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-090",
      "type": "problem",
      "subtopic": "∫ sin³x cos²x dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\sin^3 x\\cos^2 x\\,dx$.",
      "a": "**$-\\frac{\\cos^3 x}{3} + \\frac{\\cos^5 x}{5} + C$.**\n- Odd power of $\\sin x$: save $\\sin x\\,dx$, write $\\sin^2 x = 1 - \\cos^2 x$, put $t = \\cos x$.\n- $-\\int (1-t^2)t^2\\,dt = -\\frac{t^3}{3} + \\frac{t^5}{5} + C$.",
      "trap": "Rule for $\\sin^m x\\cos^n x$: if $m$ is odd, put $t = \\cos x$; if $n$ is odd, put $t = \\sin x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-091",
      "type": "problem",
      "subtopic": "∫ cos x / √(4 − sin²x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\cos x}{\\sqrt{4 - \\sin^2 x}}\\,dx$.",
      "a": "**$\\sin^{-1}\\left(\\frac{\\sin x}{2}\\right) + C$.**\n- Put $t = \\sin x \\implies \\int \\frac{dt}{\\sqrt{2^2 - t^2}} = \\sin^{-1}(t/2) + C$.",
      "trap": "Direct 3-second substitution!",
      "diagramSvg": null
    },
    {
      "id": "math-21-092",
      "type": "problem",
      "subtopic": "∫ (x − 3) eˣ / (x − 1)³ dx",
      "q": "**[NCERT Ex 7.6]** Evaluate $\\int \\frac{(x-3)e^x}{(x-1)^3}\\,dx$.",
      "a": "**$\\frac{e^x}{(x-1)^2} + C$.**\n- Rewrite $x - 3 = (x - 1) - 2 \\implies \\frac{1}{(x-1)^2} - \\frac{2}{(x-1)^3} = f(x) + f'(x)$!",
      "trap": "Identical template to $\\frac{x-1}{(x+1)^3}e^x$!",
      "diagramSvg": null
    },
    {
      "id": "math-21-093",
      "type": "problem",
      "subtopic": "∫ dx / √(x² + 2x + 2)",
      "q": "**[NCERT Ex 7.4]** Evaluate $\\int \\frac{dx}{\\sqrt{x^2 + 2x + 2}}$.",
      "a": "**$\\ln\\left|(x+1) + \\sqrt{x^2+2x+2}\\right| + C$.**\n- Complete square: $\\sqrt{(x+1)^2 + 1}$ and apply $\\int \\frac{dt}{\\sqrt{t^2+1}}$.",
      "trap": "Keep the original quadratic $x^2+2x+2$ inside the square root in your final answer!",
      "diagramSvg": null
    },
    {
      "id": "math-21-094",
      "type": "problem",
      "subtopic": "∫ (1 + ln x)² / x dx",
      "q": "**[NCERT Ex 7.2]** Evaluate $\\int \\frac{(1 + \\ln x)^2}{x}\\,dx$.",
      "a": "**$\\frac{(1 + \\ln x)^3}{3} + C$.**\n- Put $t = 1 + \\ln x \\implies dt = \\frac{dx}{x}$.",
      "trap": "Always absorb constants ($+1$) into $t$ when substituting!",
      "diagramSvg": null
    },
    {
      "id": "math-21-095",
      "type": "problem",
      "subtopic": "∫ sec x / (sec x + tan x) dx",
      "q": "**[JEE Practice]** Evaluate $\\int \\frac{\\sec x}{\\sec x + \\tan x}\\,dx$.",
      "a": "**$\\tan x - \\sec x + C$.**\n- Rationalise with $(\\sec x - \\tan x)$: since $\\sec^2 x - \\tan^2 x = 1$, integrand $= \\sec^2 x - \\sec x\\tan x$.\n- Integrate directly: $\\mathbf{\\tan x - \\sec x + C}$.",
      "trap": "Rationalising $\\sec x \\pm \\tan x$ or $\\csc x \\pm \\cot x$ eliminates the denominator completely!",
      "diagramSvg": null
    },
    {
      "id": "math-21-096",
      "type": "problem",
      "subtopic": "∫ (2x − 1) / ((x−1)(x+2)(x−3)) dx",
      "q": "**[JEE Practice]** Find the partial fraction coefficients $A, B, C$ for $\\frac{2x-1}{(x-1)(x+2)(x-3)} = \\frac{A}{x-1} + \\frac{B}{x+2} + \\frac{C}{x-3}$.",
      "a": "**$A = -\\frac{1}{6},\\; B = -\\frac{1}{3},\\; C = \\frac{1}{2}$.**\n- Cover-up rule:\n  - $A = \\frac{2(1)-1}{(3)(-2)} = -\\frac{1}{6}$\n  - $B = \\frac{2(-2)-1}{(-3)(-5)} = -\\frac{1}{3}$\n  - $C = \\frac{2(3)-1}{(2)(5)} = \\frac{1}{2}$.\n- Quick check: $A + B + C = -\\frac{1}{6} - \\frac{1}{3} + \\frac{1}{2} = 0$ (matches $x^2$ coeff $= 0$!).",
      "trap": "Always check $A + B + C = 0$ (when $\\deg(\\text{Num}) \\le \\deg(\\text{Den}) - 2$) in 2 seconds!",
      "diagramSvg": null
    },
    {
      "id": "math-21-097",
      "type": "concept",
      "subtopic": "Indefinite Integration — Master Verification Trick",
      "q": "What is the fastest way to avoid silly sign/factor errors on an Indefinite Integration MCQ in JEE Main?",
      "a": "1. **Differentiate the options** when the integrand is messy (often 2x faster than integrating!).\n2. **Test $x = 0$ or $x = 1$** on $F'(x)$ vs the integrand $f(x)$.\n3. **Use the given initial condition** $f(x_0) = y_0$ immediately to pin down $+C$ before simplifying.",
      "trap": "Remember: two valid antiderivatives can look different by a constant (e.g., $\\sin^2 x$ vs $-\\cos^2 x$ vs $-\\frac{1}{2}\\cos 2x$)!",
      "diagramSvg": null
    }
  ]
});
