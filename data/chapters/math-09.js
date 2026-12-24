// JEE Vault v3 — Mathematics: Matrices & Determinants (110 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "math-09",
  "subject": "Mathematics",
  "name": "Matrices & Determinants",
  "class": "12",
  "section": "Algebra",
  "priority": "High",
  "weightage": 7.4,
  "upgraded": true,
  "books": "Rationalised NCERT Class 12 Ch. 3 & 4 -> NCERT Exemplar -> 2024-2026 JEE Main PYQs",
  "strategy": "#3 overall JEE Main unit (1.7-1.8 Q/shift across 58/58 shifts in 2024-2026; 105 Qs). Top 3 pillars = 79%: Systems of Linear Equations (33%), Adjoint/Determinant Chains (26%), Matrix Powers & Cayley-Hamilton (20%). Elementary row operations for inverse are REMOVED.",
  "cards": [
    {
      "type": "diagram",
      "subtopic": "3.1",
      "q": "State the complete **consistency decision tree** for a $3\\times 3$ non-homogeneous linear system $AX = B$ using $D = |A|$, $(\\operatorname{adj} A)B$, and Cramer's determinants $D_1, D_2, D_3$.",
      "a": "- **$D \\ne 0$:** Unique solution $X = A^{-1}B$ (Consistent); $x=\\frac{D_1}{D},\\; y=\\frac{D_2}{D},\\; z=\\frac{D_3}{D}$.\n- **$D = 0$ and $(\\operatorname{adj} A)B \\ne O$** (equivalently at least one $D_i \\ne 0$): **No solution** (Inconsistent).\n- **$D = 0$ and $(\\operatorname{adj} A)B = O$** (all $D_i = 0$): **Either infinitely many solutions OR no solution** (check the equations directly!).",
      "trap": "NCERT Ch. 4 (§4.6) explicitly warns: $D = D_1 = D_2 = D_3 = 0$ does NOT guarantee infinitely many solutions! Three parallel planes ($x+y+z=1,2,3$) have $D=D_i=0$ yet NO solution.",
      "diagramSvg": "<svg viewBox=\"0 0 430 190\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"215\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Consistency Decision Tree for AX = B (3×3)</text>\n  <rect x=\"145\" y=\"28\" width=\"140\" height=\"26\" rx=\"6\" fill=\"#1e293b\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/>\n  <text x=\"215\" y=\"45\" fill=\"#f8fafc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Compute D = |A|</text>\n  <line x1=\"175\" y1=\"54\" x2=\"95\" y2=\"82\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <line x1=\"255\" y1=\"54\" x2=\"325\" y2=\"82\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/>\n  <text x=\"112\" y=\"72\" fill=\"#34d399\" font-size=\"9.5\" font-weight=\"700\">D ≠ 0</text>\n  <text x=\"312\" y=\"72\" fill=\"#fbbf24\" font-size=\"9.5\" font-weight=\"700\">D = 0</text>\n  <rect x=\"18\" y=\"84\" width=\"150\" height=\"44\" rx=\"6\" fill=\"#064e3b\" fill-opacity=\"0.5\" stroke=\"#10b981\" stroke-width=\"1.4\"/>\n  <text x=\"93\" y=\"102\" fill=\"#34d399\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">UNIQUE SOLUTION</text>\n  <text x=\"93\" y=\"118\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">Consistent · X = A⁻¹B</text>\n  <rect x=\"235\" y=\"84\" width=\"178\" height=\"28\" rx=\"6\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/>\n  <text x=\"324\" y=\"102\" fill=\"#fef3c7\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">Check (adj A)B or D₁, D₂, D₃</text>\n  <line x1=\"280\" y1=\"112\" x2=\"235\" y2=\"138\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <line x1=\"365\" y1=\"112\" x2=\"365\" y2=\"138\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/>\n  <rect x=\"148\" y=\"138\" width=\"136\" height=\"42\" rx=\"6\" fill=\"#7f1d1d\" fill-opacity=\"0.45\" stroke=\"#ef4444\" stroke-width=\"1.4\"/>\n  <text x=\"216\" y=\"154\" fill=\"#fca5a5\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">Any Dᵢ ≠ 0 / (adj A)B ≠ O</text>\n  <text x=\"216\" y=\"170\" fill=\"#f8fafc\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">NO SOLUTION</text>\n  <rect x=\"292\" y=\"138\" width=\"128\" height=\"42\" rx=\"6\" fill=\"#0c4a6e\" fill-opacity=\"0.55\" stroke=\"#38bdf8\" stroke-width=\"1.4\"/>\n  <text x=\"356\" y=\"154\" fill=\"#7dd3fc\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">All Dᵢ = 0 / (adj A)B = O</text>\n  <text x=\"356\" y=\"170\" fill=\"#fde68a\" font-size=\"8.6\" font-weight=\"700\" text-anchor=\"middle\">∞ Sols OR Parallel Planes!</text>\n</svg>",
      "id": "math-09-001"
    },
    {
      "type": "formula",
      "subtopic": "3.1",
      "q": "What is the **Row-Combination Shortcut** to find parameters $(\\lambda, \\mu)$ for a $3\\times 3$ system to have **infinitely many solutions**?",
      "a": "When $D = 0$ and the first two equations are non-parallel, the third equation MUST be a linear combination of the first two:\n$$E_3 = p\\,E_1 + q\\,E_2$$\n1. Match $x$ and $y$ coefficients to solve for $p, q$ in 10 seconds.\n2. Apply the **exact same** $(p, q)$ to the $z$-coefficients to get $\\lambda$ and to the RHS constants to get $\\mu$.",
      "trap": "Saves 2–3 minutes over computing four $3\\times 3$ determinants $D, D_1, D_2, D_3$ — and automatically avoids the parallel-planes trap.",
      "id": "math-09-002"
    },
    {
      "type": "concept",
      "subtopic": "3.1",
      "q": "State the condition for a **homogeneous linear system** $AX = O$ to have a **non-trivial (non-zero) solution**.",
      "a": "A homogeneous system $AX = O$ is **always consistent** because $X = O$ (trivial solution) always satisfies it.\n- **$|A| \\ne 0$:** Only the trivial solution $x = y = z = 0$.\n- **$|A| = 0$:** **Infinitely many non-trivial solutions** (including non-zero solutions).",
      "trap": "Never say a homogeneous system can have 'no solution' — $(0,0,0)$ is always a solution!",
      "id": "math-09-003"
    },
    {
      "type": "exception",
      "subtopic": "3.1",
      "q": "Give a concrete counterexample proving why $D = D_1 = D_2 = D_3 = 0$ does **not** automatically imply infinitely many solutions.",
      "a": "Consider the three parallel planes:\n$$x + y + z = 1, \\quad x + y + z = 2, \\quad x + y + z = 3$$\n- Every $2\\times 2$ minor of $A$ is $0$, so $\\operatorname{adj} A = O$, $D = 0$, and $D_1 = D_2 = D_3 = 0$.\n- Yet $1 = 2 = 3$ is impossible $\\implies$ **No solution (inconsistent)**!",
      "trap": "Whenever $D=0$ and two rows of $A$ are proportional, compare their RHS ratios immediately before concluding infinite solutions.",
      "id": "math-09-004"
    },
    {
      "type": "concept",
      "subtopic": "3.1",
      "q": "How do you check **linear dependence of 3 vectors** $x\\vec{v}_1 + y\\vec{v}_2 + z\\vec{v}_3 = \\vec{0}$ ($xyz \\ne 0$) using determinants?",
      "a": "Write the component equations as a homogeneous system $A\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix}$ where the **columns** of $A$ are $\\vec{v}_1, \\vec{v}_2, \\vec{v}_3$.\n- A non-trivial solution exists $\\iff \\det(A) = 0$.\n- Since $\\det(A^T) = \\det(A)$, placing vectors as rows gives the same determinant, but the actual system has them as **columns**.",
      "trap": "If a problem asks for the actual $(x,y,z)$ ratio (not just $\\det=0$), placing vectors as rows builds $A^T$ and gives the WRONG solution.",
      "id": "math-09-005"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2026 (8 Apr S2)",
      "q": "If the system $x + y + z = 6$, $x + 2y + 5z = 10$, $2x + 3y + \\lambda z = \\mu$ has **infinitely many solutions**, find $\\lambda + \\mu$.",
      "a": "**Answer: $22$**\n- Notice LHS of $E_1 + E_2 = (x+y+z) + (x+2y+5z) = 2x + 3y + 6z$.\n- Matching $E_3$: $\\lambda = 6$.\n- For consistency, RHS must match: $\\mu = 6 + 10 = 16$.\n- Therefore $\\lambda + \\mu = 6 + 16 = 22$.",
      "trap": "Spotting $E_3 = E_1 + E_2$ solves this in 10 seconds without expanding a single determinant.",
      "id": "math-09-006"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2026 (4 Apr S2)",
      "q": "If $x + y + z = 5$, $x + 2y + 3z = 9$, $x + 3y + \\lambda z = \\mu$ has **infinitely many solutions**, find $\\lambda + \\mu$.",
      "a": "**Answer: $18$**\n- Coefficients of $x, y$ in $E_1, E_2, E_3$ are in A.P. ($1,1,1$ and $1,2,3$), so $E_3 = 2E_2 - E_1$.\n- Applying to $z$: $\\lambda = 2(3) - 1 = 5$.\n- Applying to RHS: $\\mu = 2(9) - 5 = 13$.\n- Thus $\\lambda + \\mu = 5 + 13 = 18$.",
      "trap": "Don't waste 3 minutes computing $D, D_1, D_2, D_3$ when rows form an obvious A.P.",
      "id": "math-09-007"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2026 (23 Jan S2)",
      "q": "For what values of $(a, b)$ does the system $x + y + z = 6$, $2x + 5y + az = 36$, $x + 2y + 3z = b$ have **infinitely many solutions**?",
      "a": "**Answer: $a = 8,\\; b = 14$**\n- $D = \\begin{vmatrix}1&1&1\\\\2&5&a\\\\1&2&3\\end{vmatrix} = (15-2a) - (6-a) + (4-5) = 8 - a = 0 \\implies a = 8$.\n- Write $E_2 = pE_1 + qE_3$: $p+q=2,\\; p+2q=5 \\implies q=3,\\; p=-1$ (check $z$: $-1+9=8$).\n- Match RHS: $36 = -1(6) + 3b \\implies 3b = 42 \\implies b = 14$.",
      "trap": "At $a=8, b=16$, the system has NO solution (not unique, not infinite)!",
      "id": "math-09-008"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2026 (21 Jan S2)",
      "q": "If the system $3x + y + 4z = 3$, $2x + \\alpha y - z = -3$, $x + 2y + z = 4$ has **no solution**, find $\\alpha$.",
      "a": "**Answer: $\\alpha = 19$**\n- No solution requires $D = 0$:\n$$D = 3(\\alpha + 2) - 1(2 + 1) + 4(4 - \\alpha) = 3\\alpha + 6 - 3 + 16 - 4\\alpha = 19 - \\alpha = 0 \\implies \\alpha = 19$$\n- Quick check: $D_1 = \\begin{vmatrix}3&1&4\\\\-3&19&-1\\\\4&2&1\\end{vmatrix} = -266 \\ne 0$, confirming no solution.",
      "trap": "Watch the sign of the middle cofactor: $-1(2\\cdot 1 - (-1)\\cdot 1) = -3$, NOT $-1$.",
      "id": "math-09-009"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2026 (2 Apr S1)",
      "q": "If $x + 2y + z = 5$, $2x + y + \\alpha z = 5$, $8x + 4y + \\beta z = 18$ has **no solution**, find $\\frac{\\beta}{\\alpha}$.",
      "a": "**Answer: $4$**\n- Notice $x, y$ coefficients of $E_3$ $(8,4)$ are $4\\times$ those of $E_2$ $(2,1)$.\n- $D = 3(4\\alpha - \\beta) = 0 \\implies \\beta = 4\\alpha$.\n- Then LHS of $E_3 = 4\\times$ LHS of $E_2$, while RHS is $18 \\ne 4(5) = 20$ $\\implies$ inconsistent.\n- Hence $\\frac{\\beta}{\\alpha} = 4$.",
      "trap": "No solution still requires $D = 0$; checking only the RHS constants gives nothing.",
      "id": "math-09-010"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2026 (6 Apr S2)",
      "q": "Find the **sum of all $\\theta \\in [0, 2\\pi]$** for which $x\\cos 3\\theta - 8y - 12z = 0$, $x\\cos 2\\theta + 3y + 3z = 0$, $x + y + 3z = 0$ has a **non-trivial solution**.",
      "a": "**Answer: $4\\pi$**\n- Non-trivial solution $\\iff D = 0$. Expanding along $C_1$:\n$$D = \\cos 3\\theta(9-3) - \\cos 2\\theta(-24+12) + 1(-24+36) = 6\\cos 3\\theta + 12\\cos 2\\theta + 12 = 0$$\n- Divide by $6$ and set $c = \\cos\\theta$: $(4c^3 - 3c) + 2(2c^2 - 1) + 2 = c(4c^2 + 4c - 3) = c(2c-1)(2c+3) = 0$.\n- Since $c \\in [-1,1]$, $c = 0$ or $c = \\frac{1}{2}$ $\\implies \\theta \\in \\{\\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\frac{\\pi}{3}, \\frac{5\\pi}{3}\\}$.\n- Sum $= 2\\pi + 2\\pi = 4\\pi$.",
      "trap": "Reject $\\cos\\theta = -3/2$, and don't drop the second quadrant/fourth quadrant partner of each root in $[0, 2\\pi]$.",
      "id": "math-09-011"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2025 (23 Jan S2)",
      "q": "Find the condition on $(\\lambda, \\mu)$ for $x + y + z = 6$, $x + 2y + 5z = 9$, $x + 5y + \\lambda z = \\mu$ to have **no solution**.",
      "a": "**Answer: $\\lambda = 17$ and $\\mu \\ne 18$**\n- $E_3 = pE_1 + qE_2$: $p+q=1,\\; p+2q=5 \\implies q=4,\\; p=-3$.\n- For $D = 0$: $\\lambda = -3(1) + 4(5) = 17$.\n- For consistency: $\\mu = -3(6) + 4(9) = 18$.\n- Therefore **no solution** holds iff $\\lambda = 17$ and $\\mu \\ne 18$.",
      "trap": "Read options carefully: $\\lambda \\ne 17$ gives a unique solution regardless of $\\mu$!",
      "id": "math-09-012"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2025 (29 Jan S2)",
      "q": "Let $\\alpha, \\beta$ ($\\alpha \\ne \\beta$) be values of $m$ for which $x+y+z=1$, $x+2y+4z=m$, $x+4y+10z=m^2$ has **infinitely many solutions**. Find $\\sum_{n=1}^{10}(n^\\alpha + n^\\beta)$.",
      "a": "**Answer: $440$**\n- Here $D = \\begin{vmatrix}1&1&1\\\\1&2&4\\\\1&4&10\\end{vmatrix} = 4 - 6 + 2 = 0$ identically!\n- LHS relation: $E_3 = 3E_2 - 2E_1$ (check: $3-2=1,\\; 6-2=4,\\; 12-2=10$).\n- Consistency forces RHS to match: $m^2 = 3m - 2 \\implies (m-1)(m-2) = 0 \\implies \\{\\alpha, \\beta\\} = \\{1, 2\\}$.\n- $\\sum_{n=1}^{10}(n + n^2) = \\frac{10\\cdot 11}{2} + \\frac{10\\cdot 11\\cdot 21}{6} = 55 + 385 = 440$.",
      "trap": "When $D = 0$ has no parameter, the entire condition comes from matching the RHS constants.",
      "id": "math-09-013"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2025 (7 Apr S2)",
      "q": "If $x+5y-z=1$, $4x+3y-3z=7$, $24x+y+\\lambda z=\\mu$ has **infinitely many solutions**, how many **integer solutions** $(x,y,z)$ satisfy $7 \\le x+y+z \\le 77$?",
      "a": "**Answer: $3$**\n- $D = 0 \\implies \\lambda = -17$; consistency $\\implies \\mu = 45$.\n- Solve the first two equations in terms of $z$: $4(E_1) - E_2 \\implies 17y - z = -3 \\implies y = \\frac{z-3}{17}$.\n- For $y = k \\in \\mathbb{Z}$: $z = 17k + 3$, and $x = 1 - 5k + (17k + 3) = 12k + 4$.\n- Thus $x + y + z = 30k + 7$.\n- $7 \\le 30k + 7 \\le 77 \\implies 0 \\le 30k \\le 70 \\implies k \\in \\{0, 1, 2\\}$ (**3 integer solutions**).",
      "trap": "Finding $\\lambda, \\mu$ is only step 1 — immediately parametrize $(x,y,z)$ in terms of one integer parameter $k$.",
      "id": "math-09-014"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2024 (6 Apr S1)",
      "q": "Let $\\alpha\\beta\\gamma = 45$. If $x(\\alpha,1,2) + y(1,\\beta,2) + z(2,3,\\gamma) = (0,0,0)$ for some $xyz \\ne 0$, find $6\\alpha + 4\\beta + \\gamma$.",
      "a": "**Answer: $55$**\n- Non-trivial solution $\\implies \\det\\begin{pmatrix}\\alpha&1&2\\\\1&\\beta&3\\\\2&2&\\gamma\\end{pmatrix} = 0$.\n- Expand along $R_1$: $\\alpha(\\beta\\gamma - 6) - 1(\\gamma - 6) + 2(2 - 2\\beta) = 0$.\n- $\\alpha\\beta\\gamma - 6\\alpha - 4\\beta - \\gamma + 10 = 0$.\n- Substitute $\\alpha\\beta\\gamma = 45$: $6\\alpha + 4\\beta + \\gamma = 45 + 10 = 55$.",
      "trap": "Read the coordinates carefully: the three vectors form the columns (or rows) of the $3\\times 3$ determinant.",
      "id": "math-09-015"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2024 (30 Jan)",
      "q": "For $x+y+z=5$, $x+2y+\\lambda^2 z=9$, $x+3y+\\lambda z=\\mu$, why is the statement *'Unique solution if $\\lambda \\ne 1$ and $\\mu \\ne 13$'* **FALSE**?",
      "a": "**Because $D = 0$ has TWO roots for $\\lambda$!**\n- Compute $D = \\begin{vmatrix}1&1&1\\\\1&2&\\lambda^2\\\\1&3&\\lambda\\end{vmatrix} = (2\\lambda - 3\\lambda^2) - (\\lambda - \\lambda^2) + (3 - 2) = -2\\lambda^2 + \\lambda + 1 = -(2\\lambda + 1)(\\lambda - 1)$.\n- At $\\lambda = -\\frac{1}{2}$ (where $\\lambda \\ne 1$), $D = 0$, so the system does **NOT** have a unique solution!",
      "trap": "Always factor $D$ completely — never assume a linear-looking condition like $\\lambda \\ne 1$ covers all roots of $D=0$.",
      "id": "math-09-016"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2024 (31 Jan S1)",
      "q": "If $x - 2y + z = -4$, $2x + \\alpha y + 3z = 5$, $3x - y + \\beta z = 3$ has **infinitely many solutions**, find $12\\alpha + 13\\beta$.",
      "a": "**Answer: $58$**\n- Eliminate $x$ using $E_2 - 2E_1$ and $E_3 - 3E_1$:\n  - $(\\alpha + 4)y + z = 13$\n  - $5y + (\\beta - 3)z = 15$\n- For infinite solutions, these two equations must be proportional:\n$$\\frac{\\alpha + 4}{5} = \\frac{1}{\\beta - 3} = \\frac{13}{15}$$\n- Thus $\\alpha + 4 = \\frac{13}{3} \\implies \\alpha = \\frac{1}{3}$, and $\\beta - 3 = \\frac{15}{13} \\implies \\beta = \\frac{54}{13}$.\n- $12\\alpha + 13\\beta = 4 + 54 = 58$.",
      "trap": "Eliminating one variable into a $2\\times 2$ proportional pair is often faster and less error-prone than $3\\times 3$ determinants when fractions appear.",
      "id": "math-09-017"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2024 (1 Feb S2)",
      "q": "If $x + 2y + 3z = 5$, $2x + 3y + z = 9$, $4x + 3y + \\lambda z = \\mu$ has **infinitely many solutions**, find $\\lambda + 2\\mu$.",
      "a": "**Answer: $17$**\n- Write $E_3 = pE_1 + qE_2$: $p+2q=4,\\; 2p+3q=3 \\implies q=5,\\; p=-6$.\n- Match $z$: $\\lambda = -6(3) + 5(1) = -13$.\n- Match RHS: $\\mu = -6(5) + 5(9) = 15$.\n- $\\lambda + 2\\mu = -13 + 30 = 17$.",
      "trap": "Check the signs of $p$ and $q$ by plugging back into the $x$ and $y$ coefficients.",
      "id": "math-09-018"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2024 (5 Apr S1)",
      "q": "If $11x + y + \\lambda z = -5$, $2x + 3y + 5z = 3$, $8x - 19y - 39z = \\mu$ has **infinitely many solutions**, find $\\lambda^4 - \\mu$.",
      "a": "**Answer: $47$**\n- Solve $E_3 = pE_1 + qE_2$: $11p+2q=8,\\; p+3q=-19 \\implies p=2,\\; q=-7$.\n- Match $z$: $2\\lambda - 7(5) = -39 \\implies 2\\lambda = -4 \\implies \\lambda = -2$.\n- Match RHS: $\\mu = 2(-5) - 7(3) = -31$.\n- $\\lambda^4 - \\mu = (-2)^4 - (-31) = 16 + 31 = 47$.",
      "trap": "Watch double negatives in $\\lambda^4 - \\mu$: $16 - (-31) = 47$, not $-15$.",
      "id": "math-09-019"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2024 (9 Apr S1)",
      "q": "If $3x + 5y + \\lambda z = 3$, $7x + 11y - 9z = 2$, $97x + 155y - 189z = \\mu$ has **infinitely many solutions**, find $\\mu + 2\\lambda$.",
      "a": "**Answer: $25$**\n- Large coefficients in $E_3$ scream $E_3 = pE_1 + qE_2$!\n- $3p+7q=97,\\; 5p+11q=155 \\implies p=9,\\; q=10$ (check: $27+70=97,\\; 45+110=155$).\n- Match $z$: $9\\lambda + 10(-9) = -189 \\implies 9\\lambda = -99 \\implies \\lambda = -11$.\n- Match RHS: $\\mu = 9(3) + 10(2) = 47$.\n- $\\mu + 2\\lambda = 47 - 22 = 25$.",
      "trap": "Never expand a determinant with numbers like $97, 155, -189$ — the row-combination method finds $p=9, q=10$ cleanly.",
      "id": "math-09-020"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2025 (24 Jan S1)",
      "q": "If $2x - y + z = 4$, $5x + \\lambda y + 3z = 12$, $100x - 47y + \\mu z = 212$ has **infinitely many solutions**, find $\\mu - 2\\lambda$.",
      "a": "**Answer: $57$**\n- Match $x$ and RHS for $E_3 = pE_1 + qE_2$: $2p + 5q = 100$ and $4p + 12q = 212 \\implies p + 3q = 53$.\n- Solving gives $q = 6,\\; p = 35$.\n- Match $y$: $35(-1) + 6\\lambda = -47 \\implies 6\\lambda = -12 \\implies \\lambda = -2$.\n- Match $z$: $\\mu = 35(1) + 6(3) = 53$.\n- $\\mu - 2\\lambda = 53 - 2(-2) = 57$.",
      "trap": "You can solve for $(p, q)$ using ANY two known columns — here $x$ and the RHS constants!",
      "id": "math-09-021"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2025 (22 Jan S2)",
      "q": "If $x + y + 2z = 6$, $2x + 3y + az = a + 1$, $-x - 3y + bz = 2b$ has **infinitely many solutions**, find $7a + 3b$.",
      "a": "**Answer: $16$**\n- Write $E_3 = pE_1 + qE_2$: $p+2q=-1,\\; p+3q=-3 \\implies q=-2,\\; p=3$.\n- Match $z$: $b = 3(2) - 2a = 6 - 2a$.\n- Match RHS: $2b = 3(6) - 2(a+1) = 16 - 2a \\implies b = 8 - a$.\n- Equating: $6 - 2a = 8 - a \\implies a = -2,\\; b = 10$.\n- $7a + 3b = -14 + 30 = 16$.",
      "trap": "Even when parameters appear on BOTH LHS and RHS, $E_3 = pE_1 + qE_2$ gives two instant linear equations in $a$ and $b$.",
      "id": "math-09-022"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2025 (2 Apr S1)",
      "q": "If $3x + y + \\beta z = 3$, $2x + \\alpha y - z = -3$, $x + 2y + z = 4$ has **infinitely many solutions**, find $22\\beta - 9\\alpha$.",
      "a": "**Answer: $31$**\n- Eliminate $x$: $E_1 - 3E_3 \\implies -5y + (\\beta - 3)z = -9$; $E_2 - 2E_3 \\implies (\\alpha - 4)y - 3z = -11$.\n- Proportionality:\n$$\\frac{-5}{\\alpha - 4} = \\frac{\\beta - 3}{-3} = \\frac{-9}{-11} = \\frac{9}{11}$$\n- Thus $\\alpha - 4 = -\\frac{55}{9} \\implies \\alpha = -\\frac{19}{9}$, and $\\beta - 3 = -\\frac{27}{11} \\implies \\beta = \\frac{6}{11}$.\n- $22\\beta - 9\\alpha = 12 - (-19) = 31$.",
      "trap": "Notice how the target $22\\beta - 9\\alpha$ cancels the denominators $11$ and $9$ — a great sanity check!",
      "id": "math-09-023"
    },
    {
      "type": "pyq",
      "subtopic": "3.1",
      "year": "JEE Main 2024 (29 Jan S2)",
      "q": "Lines $ax+by+c=0$ (with $a,b,c$ in A.P.) concur at $P$. If $Q(\\alpha,\\beta)$ makes $x+y+z=6$, $2x+5y+\\alpha z=\\beta$, $x+2y+3z=4$ have **infinitely many solutions**, find $(PQ)^2$.",
      "a": "**Answer: $113$**\n- $a,b,c$ in A.P. $\\implies a - 2b + c = 0$, so all lines pass through $P(1, -2)$.\n- For the system: $E_2 = pE_1 + qE_3 \\implies p+q=2,\\; p+2q=5 \\implies q=3,\\; p=-1$.\n- $\\alpha = -1(1) + 3(3) = 8$, $\\beta = -1(6) + 3(4) = 6$, so $Q = (8, 6)$.\n- $(PQ)^2 = (8-1)^2 + (6-(-2))^2 = 49 + 64 = 113$.",
      "trap": "Cross-chapter combo (Straight Lines + Systems): match $a(1) + b(-2) + c = 0$ to $2b = a + c$.",
      "id": "math-09-024"
    },
    {
      "type": "problem",
      "subtopic": "3.1",
      "q": "**NCERT Matrix Method:** Solve $3x + 4y = 18$ and $2x + 5y = 19$ using $X = A^{-1}B$.",
      "a": "**Answer: $x = 2,\\; y = 3$**\n- $A = \\begin{pmatrix}3&4\\\\2&5\\end{pmatrix} \\implies |A| = 15 - 8 = 7 \\ne 0$.\n- $\\operatorname{adj} A = \\begin{pmatrix}5&-4\\\\-2&3\\end{pmatrix}$, so $A^{-1} = \\frac{1}{7}\\begin{pmatrix}5&-4\\\\-2&3\\end{pmatrix}$.\n- $X = A^{-1}B = \\frac{1}{7}\\begin{pmatrix}5&-4\\\\-2&3\\end{pmatrix}\\begin{pmatrix}18\\\\19\\end{pmatrix} = \\frac{1}{7}\\begin{pmatrix}14\\\\21\\end{pmatrix} = \\begin{pmatrix}2\\\\3\\end{pmatrix}$.",
      "trap": "Always **pre-multiply** by $A^{-1}$: $X = A^{-1}B$, NEVER $BA^{-1}$ (which isn't even dimensionally conformable).",
      "id": "math-09-025"
    },
    {
      "type": "diagram",
      "subtopic": "3.2",
      "q": "List the **master adjoint & determinant chain formulas** for a non-singular $n\\times n$ matrix $A$ (and their exact $n=3$ and $n=2$ specializations).",
      "a": "| Formula (Order $n$) | $n=3$ | $n=2$ |\n|---|---|---|\n| $|kA| = k^n |A|$ | $k^3 |A|$ | $k^2 |A|$ |\n| $|\\operatorname{adj} A| = |A|^{n-1}$ | $|A|^2$ | $|A|$ |\n| $\\operatorname{adj}(kA) = k^{n-1}\\operatorname{adj} A$ | $k^2\\operatorname{adj} A$ | $k\\operatorname{adj} A$ |\n| $\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A$ | $|A| A$ | $A$ |\n| $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$ | $|A|^4$ | $|A|$ |\n| $|\\operatorname{adj}^k(A)| = |A|^{(n-1)^k}$ | $|A|^{2^k}$ | $|A|$ |",
      "trap": "Work every nested chain **from the inside out**, one layer per line, writing the order $n$ next to it.",
      "diagramSvg": "<svg viewBox=\"0 0 430 175\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"215\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Adjoint &amp; Determinant Power Ladder (Order n, shown for n = 3)</text>\n  <rect x=\"16\" y=\"34\" width=\"84\" height=\"52\" rx=\"7\" fill=\"#1e293b\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/>\n  <text x=\"58\" y=\"54\" fill=\"#c4b5fd\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">|A|</text>\n  <text x=\"58\" y=\"72\" fill=\"#94a3b8\" font-size=\"9\" text-anchor=\"middle\">base = d</text>\n  <line x1=\"100\" y1=\"60\" x2=\"124\" y2=\"60\" stroke=\"#a78bfa\" stroke-width=\"1.8\"/>\n  <polygon points=\"124,56 132,60 124,64\" fill=\"#a78bfa\"/>\n  <rect x=\"132\" y=\"34\" width=\"90\" height=\"52\" rx=\"7\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"177\" y=\"53\" fill=\"#7dd3fc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">|adj A|</text>\n  <text x=\"177\" y=\"69\" fill=\"#f8fafc\" font-size=\"9.5\" text-anchor=\"middle\">dⁿ⁻¹ = d²</text>\n  <line x1=\"222\" y1=\"60\" x2=\"246\" y2=\"60\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <polygon points=\"246,56 254,60 246,64\" fill=\"#38bdf8\"/>\n  <rect x=\"254\" y=\"34\" width=\"160\" height=\"52\" rx=\"7\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <text x=\"334\" y=\"53\" fill=\"#34d399\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">|adj(adj(...adj A))| (k times)</text>\n  <text x=\"334\" y=\"71\" fill=\"#f8fafc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">d^((n−1)^k) = d^(2^k)</text>\n  <rect x=\"16\" y=\"102\" width=\"192\" height=\"56\" rx=\"7\" fill=\"#312e81\" fill-opacity=\"0.45\" stroke=\"#a78bfa\" stroke-width=\"1.3\"/>\n  <text x=\"112\" y=\"121\" fill=\"#e9d5ff\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Scalar Rule (MOST MISSED!)</text>\n  <text x=\"112\" y=\"138\" fill=\"#f8fafc\" font-size=\"9.5\" text-anchor=\"middle\">|kA| = kⁿ|A|   (k³ for 3×3)</text>\n  <text x=\"112\" y=\"151\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">adj(kA) = kⁿ⁻¹ adj(A)  (k² for 3×3)</text>\n  <rect x=\"220\" y=\"102\" width=\"194\" height=\"56\" rx=\"7\" fill=\"#064e3b\" fill-opacity=\"0.4\" stroke=\"#10b981\" stroke-width=\"1.3\"/>\n  <text x=\"317\" y=\"121\" fill=\"#a7f3d0\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Matrix-Level Collapse</text>\n  <text x=\"317\" y=\"138\" fill=\"#f8fafc\" font-size=\"9.5\" text-anchor=\"middle\">adj(adj A) = |A|ⁿ⁻² A  (= |A|A)</text>\n  <text x=\"317\" y=\"151\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">tr(kA) = k·tr(A)  (LINEAR, not k³!)</text>\n</svg>",
      "id": "math-09-026"
    },
    {
      "type": "formula",
      "subtopic": "3.2",
      "q": "State the **fundamental adjoint identities** connecting $A$, $\\operatorname{adj} A$, $A^{-1}$, and products $AB$.",
      "a": "For square matrices $A, B$ of order $n$:\n1. $A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_n$ (valid even if $|A|=0$!).\n2. $A^{-1} = \\frac{1}{|A|}\\operatorname{adj} A$ (iff $|A|\\ne 0$), with $|A^{-1}| = \\frac{1}{|A|}$.\n3. **Reversal laws:** $(AB)^{-1} = B^{-1}A^{-1}$ and $\\operatorname{adj}(AB) = (\\operatorname{adj} B)(\\operatorname{adj} A)$.\n4. **Commuting ops:** $(\\operatorname{adj} A)^T = \\operatorname{adj}(A^T)$, $(\\operatorname{adj} A)^{-1} = \\operatorname{adj}(A^{-1}) = \\frac{A}{|A|}$, $\\operatorname{adj}(A^m) = (\\operatorname{adj} A)^m$.",
      "trap": "Students forget $\\operatorname{adj}(AB)$ REVERSES order to $(\\operatorname{adj} B)(\\operatorname{adj} A)$, just like $(AB)^T$ and $(AB)^{-1}$!",
      "id": "math-09-027"
    },
    {
      "type": "formula",
      "subtopic": "3.2",
      "q": "Define **Minor ($M_{ij}$)**, **Cofactor ($C_{ij}$)**, **Adjoint**, and the **Cross-Cofactor Property** (NCERT Ch. 4).",
      "a": "- **Minor $M_{ij}$:** Determinant of the $(n-1)\\times(n-1)$ submatrix after deleting row $i$ and column $j$.\n- **Cofactor $C_{ij}$:** $C_{ij} = (-1)^{i+j} M_{ij}$ (checkerboard signs: $+ - + / - + - / + - +$).\n- **Adjoint:** $\\operatorname{adj} A = [C_{ij}]^T$ (transpose of the cofactor matrix).\n- **Same row/col:** $\\sum_j a_{ij} C_{ij} = |A|$.\n- **Cross row/col ($i \\ne k$):** $\\sum_j a_{ij} C_{kj} = 0$.",
      "trap": "Never forget to TRANSPOSE the cofactor matrix when forming $\\operatorname{adj} A$! Quick check: $A(\\operatorname{adj} A)$ must equal $|A|I$.",
      "id": "math-09-028"
    },
    {
      "type": "formula",
      "subtopic": "3.2",
      "q": "What is the **2×2 Adjoint & Inverse Shortcut** (NCERT §4.5)?",
      "a": "For $A = \\begin{pmatrix}a & b \\\\ c & d\\end{pmatrix}$:\n$$\\operatorname{adj} A = \\begin{pmatrix}d & -b \\\\ -c & a\\end{pmatrix}, \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix}d & -b \\\\ -c & a\\end{pmatrix} \\; (ad \\ne bc)$$\n**Rule:** Swap the main diagonal entries; negate the off-diagonal entries.",
      "trap": "Check $ad - bc \\ne 0$ first. If $ad - bc = 0$, $A$ is singular and $A^{-1}$ does not exist.",
      "id": "math-09-029"
    },
    {
      "type": "exception",
      "subtopic": "3.2",
      "q": "Contrast how a scalar $k$ pulls out of **determinant**, **adjoint**, **inverse**, and **trace** for an $n\\times n$ matrix $A$.",
      "a": "1. **Determinant:** $|kA| = k^n |A|$ (power $n$).\n2. **Adjoint:** $\\operatorname{adj}(kA) = k^{n-1}\\operatorname{adj} A$ (power $n-1$).\n3. **Inverse:** $(kA)^{-1} = \\frac{1}{k}A^{-1}$ (power $-1$, $k \\ne 0$).\n4. **Trace:** $\\operatorname{tr}(kA) = k\\operatorname{tr}(A)$ (power $1$ — LINEAR!).",
      "trap": "In JEE Main 2025 (22 Jan S2), students who scaled $\\operatorname{tr}(8A)$ by $8^3$ instead of $8$ lost an easy +4!",
      "id": "math-09-030"
    },
    {
      "type": "concept",
      "subtopic": "3.2",
      "q": "If $A$ is a **singular** matrix ($|A| = 0$) of order $n \\ge 2$, what are $|\\operatorname{adj} A|$ and $A(\\operatorname{adj} A)$?",
      "a": "- $A(\\operatorname{adj} A) = |A|I = O$ (the zero matrix).\n- $|\\operatorname{adj} A| = |A|^{n-1} = 0$, so $\\operatorname{adj} A$ is also **singular**.\n- Note: $\\operatorname{adj} A$ itself need **NOT** be the zero matrix $O$ (only if rank$(A) \\le n-2$, all $(n-1)\\times(n-1)$ minors vanish).",
      "trap": "Do NOT assume $|A|=0 \\implies \\operatorname{adj} A = O$! Example: $\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$ has $\\operatorname{adj} A = \\begin{pmatrix}0&0\\\\0&1\\end{pmatrix} \\ne O$.",
      "id": "math-09-031"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2026 (23 Jan S1)",
      "q": "Let $A$ be a $3\\times 3$ matrix with $|A| = 6$. If $|\\operatorname{adj}(3\\operatorname{adj}(A^2\\cdot\\operatorname{adj}(2A)))| = 2^m \\cdot 3^n$, find $m + n$.",
      "a": "**Answer: $62$**\nWork strictly inside-out ($n = 3$):\n1. $|2A| = 2^3 \\cdot 6 = 48 = 2^4 \\cdot 3$.\n2. $|\\operatorname{adj}(2A)| = 48^2 = 2^8 \\cdot 3^2$.\n3. Let $X = A^2\\operatorname{adj}(2A)$: $|X| = 6^2 \\cdot 2^8 \\cdot 3^2 = 2^{10} \\cdot 3^4$.\n4. $|\\operatorname{adj} X| = |X|^2 = 2^{20} \\cdot 3^8$.\n5. $|3\\operatorname{adj} X| = 3^3 \\cdot 2^{20} \\cdot 3^8 = 2^{20} \\cdot 3^{11}$.\n6. Outer adjoint squares it: $2^{40} \\cdot 3^{22} \\implies m + n = 40 + 22 = 62$.",
      "trap": "Section B numerical — one missed $3^3$ turns $62$ into $58$ with no options to catch you. Write every layer on its own line.",
      "id": "math-09-032"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2026 (4 Apr S1)",
      "q": "Let $A = \\begin{pmatrix}1&1&2\\\\-2&0&1\\\\1&3&5\\end{pmatrix}$. Find the **sum of all elements** of $\\operatorname{adj}(\\operatorname{adj}(2(\\operatorname{adj} A)^{-1}))$.",
      "a": "**Answer: $-3$**\n- $|A| = 1(0-3) - 1(-10-1) + 2(-6-0) = -3 + 11 - 12 = -4$.\n- Use $(\\operatorname{adj} A)^{-1} = \\frac{A}{|A|} = -\\frac{A}{4}$.\n- Inner matrix $M = 2(\\operatorname{adj} A)^{-1} = -\\frac{A}{2}$, with $|M| = (-\\frac{1}{2})^3(-4) = \\frac{1}{2}$.\n- For $3\\times 3$: $\\operatorname{adj}(\\operatorname{adj} M) = |M|M = \\frac{1}{2}(-\\frac{A}{2}) = -\\frac{1}{4}A$.\n- Sum of entries of $A$ is $1+1+2-2+0+1+1+3+5 = 12 \\implies$ answer $= -\\frac{12}{4} = -3$.",
      "trap": "Never compute $\\operatorname{adj} A$ entry-by-entry! Collapse every layer to a scalar multiple of $A$ first.",
      "id": "math-09-033"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2026 (24 Jan S2)",
      "q": "Let $P=[p_{ij}]$ and $Q=[q_{ij}]$ be $3\\times 3$ matrices with $q_{ij} = 2^{i+j-1}p_{ij}$ and $|Q| = 2^{10}$. Find $|\\operatorname{adj}(\\operatorname{adj} P)|$.",
      "a": "**Answer: $16$**\n- Factor $2^{i+j-1} = 2^i \\cdot 2^{j-1}$.\n- Pull $2^i$ from row $i$ ($i=1,2,3$): factor $2^{1+2+3} = 2^6$.\n- Pull $2^{j-1}$ from col $j$ ($j=1,2,3$): factor $2^{0+1+2} = 2^3$.\n- Hence $|Q| = 2^9 |P| = 2^{10} \\implies |P| = 2$.\n- $|\\operatorname{adj}(\\operatorname{adj} P)| = |P|^{(3-1)^2} = 2^4 = 16$.",
      "trap": "Do NOT use $|P|^2$ for the double adjoint of a $3\\times 3$ matrix — it is $|P|^4$!",
      "id": "math-09-034"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2026 (8 Apr S2)",
      "q": "Let $A = \\begin{pmatrix}\\alpha&1&2\\\\2&3&0\\\\0&4&5\\end{pmatrix}$ and $B = \\begin{pmatrix}1&0&0\\\\0&-5\\alpha&0\\\\0&4\\alpha&-2\\alpha\\end{pmatrix} + \\operatorname{adj}(A)$. If $|B| = 66$, find $|\\operatorname{adj}(A)|$.",
      "a": "**Answer: $441$**\n- Compute cofactors and transpose: $\\operatorname{adj} A = \\begin{pmatrix}15&3&-6\\\\-10&5\\alpha&4\\\\8&-4\\alpha&3\\alpha-2\\end{pmatrix}$.\n- Add: $B = \\begin{pmatrix}16&3&-6\\\\-10&0&4\\\\8&0&\\alpha-2\\end{pmatrix}$.\n- Expand along $C_2$ (only one non-zero entry!): $|B| = -3(-10(\\alpha-2) - 32) = 30\\alpha + 36 = 66 \\implies \\alpha = 1$.\n- Then $|A| = 1(15) - 1(10) + 2(8) = 21 \\implies |\\operatorname{adj} A| = 21^2 = 441$.",
      "trap": "If you forget to transpose the cofactor matrix, the clean zeros in $C_2$ of $B$ never cancel!",
      "id": "math-09-035"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2025 (3 Apr S1)",
      "q": "Let $A$ be a $3\\times 3$ matrix with $|A| = 5$. If $|2\\operatorname{adj}(3A\\operatorname{adj}(2A))| = 2^\\alpha 3^\\beta 5^\\gamma$, find $\\alpha + \\beta + \\gamma$.",
      "a": "**Answer: $27$**\n- $|2A| = 2^3 \\cdot 5 = 40 \\implies |\\operatorname{adj}(2A)| = 40^2 = 2^6 \\cdot 5^2$.\n- $|3A\\operatorname{adj}(2A)| = 3^3 \\cdot 5 \\cdot (2^6 \\cdot 5^2) = 2^6 \\cdot 3^3 \\cdot 5^3$.\n- $|\\operatorname{adj}(\\cdots)| = (2^6 \\cdot 3^3 \\cdot 5^3)^2 = 2^{12} \\cdot 3^6 \\cdot 5^6$.\n- Multiply by outermost scalar $2$ (order $3 \\implies 2^3$): $2^{15} \\cdot 3^6 \\cdot 5^6$.\n- $\\alpha + \\beta + \\gamma = 15 + 6 + 6 = 27$.",
      "trap": "Forgetting $2^3$ for the outermost $2$ gives $25$ (a distractor option!).",
      "id": "math-09-036"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2025 (22 Jan S2)",
      "q": "Let $A$ be a $3\\times 3$ matrix with $|A| = \\frac{1}{2}$ and $\\operatorname{tr}(A) = 3$. If $B = \\operatorname{adj}(\\operatorname{adj}(2A))$, find $|B| + \\operatorname{tr}(B)$.",
      "a": "**Answer: $280$**\n- Let $M = 2A$. Then $|M| = 2^3 \\cdot \\frac{1}{2} = 4$.\n- For $3\\times 3$: $B = \\operatorname{adj}(\\operatorname{adj} M) = |M|M = 4(2A) = 8A$.\n- $|B| = |8A| = 8^3 \\cdot \\frac{1}{2} = 256$.\n- $\\operatorname{tr}(B) = \\operatorname{tr}(8A) = 8\\operatorname{tr}(A) = 24$.\n- $|B| + \\operatorname{tr}(B) = 256 + 24 = 280$.",
      "trap": "Determinant scales by $8^3$, while trace scales linearly by $8$.",
      "id": "math-09-037"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2025 (23 Jan S1)",
      "q": "If $A, B$ and $S = \\operatorname{adj}(A^{-1}) + \\operatorname{adj}(B^{-1})$ are non-singular of the same order, find the inverse of $A S^{-1} B$.",
      "a": "**Answer: $\\frac{1}{|AB|}(\\operatorname{adj} A + \\operatorname{adj} B)$**\n- By reversal law: $(A S^{-1} B)^{-1} = B^{-1} S A^{-1}$.\n- Substitute $\\operatorname{adj}(A^{-1}) = \\frac{A}{|A|}$ and $\\operatorname{adj}(B^{-1}) = \\frac{B}{|B|}$:\n$$B^{-1}\\left(\\frac{A}{|A|} + \\frac{B}{|B|}\\right)A^{-1} = \\frac{B^{-1}}{|A|} + \\frac{A^{-1}}{|B|} = \\frac{\\operatorname{adj} B}{|A||B|} + \\frac{\\operatorname{adj} A}{|A||B|} = \\frac{\\operatorname{adj} A + \\operatorname{adj} B}{|AB|}$$",
      "trap": "Memorize $\\operatorname{adj}(A^{-1}) = \\frac{A}{|A|}$ — it makes algebraic inverse problems collapse in 2 lines.",
      "id": "math-09-038"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2024 (31 Jan S2)",
      "q": "Let $A$ be a $3\\times 3$ matrix with $|A| = 2$. If $n = |\\operatorname{adj}(\\operatorname{adj}(\\cdots \\operatorname{adj}(A)\\cdots))|$ with $\\operatorname{adj}$ applied $2024$ times, find the remainder when $n$ is divided by $9$.",
      "a": "**Answer: $7$**\n- Each $\\operatorname{adj}$ on a $3\\times 3$ matrix squares the determinant, so $n = 2^{2^{2024}}$.\n- Powers of $2 \\pmod 9$ cycle with period $6$: $2^1\\equiv 2,\\; 2^2\\equiv 4,\\; 2^3\\equiv 8,\\; 2^4\\equiv 7,\\; 2^5\\equiv 5,\\; 2^6\\equiv 1$.\n- Find $2^{2024} \\pmod 6$: $2^1\\equiv 2,\\; 2^2\\equiv 4,\\; 2^3\\equiv 2,\\; 2^4\\equiv 4 \\pmod 6$ (even power $\\implies 4$).\n- Hence $n \\equiv 2^4 = 16 \\equiv 7 \\pmod 9$.",
      "trap": "Don't reduce the exponent modulo $9$ — reduce it modulo $\\phi(9) = 6$!",
      "id": "math-09-039"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2024 (5 Apr S1)",
      "q": "Let $A, B$ be $3\\times 3$ matrices with $|A| = 3$ and $|B| = 2$. Find $|A^T A (\\operatorname{adj}(2A))^{-1} (\\operatorname{adj}(4B)) (\\operatorname{adj}(AB))^{-1} A A^T|$.",
      "a": "**Answer: $64$**\nUse $|XY| = |X||Y|$, $|A^T|=|A|$, $|M^{-1}| = 1/|M|$, and $|\\operatorname{adj}(kM)| = (k^3|M|)^2$:\n- $|A^T A| = 9$, $|A A^T| = 9$.\n- $|\\operatorname{adj}(2A)| = (8\\cdot 3)^2 = 24^2 = 576$.\n- $|\\operatorname{adj}(4B)| = (64\\cdot 2)^2 = 128^2 = 16384$.\n- $|\\operatorname{adj}(AB)| = (3\\cdot 2)^2 = 36$.\n- Product $= \\frac{9 \\cdot 16384 \\cdot 9}{576 \\cdot 36} = \\frac{81 \\cdot 16384}{20736} = 64$.",
      "trap": "Keep everything in prime factors ($2^a 3^b$) rather than multiplying out $16384$ and $20736$.",
      "id": "math-09-040"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2024 (9 Apr S1)",
      "q": "Let $A$ be a non-singular $3\\times 3$ matrix with $|3\\operatorname{adj}(2\\operatorname{adj}((|A|)A))| = 3^{-13}\\cdot 2^{-10}$. If $|3\\operatorname{adj}(2A)| = 2^m 3^n$, find $|3m + 2n|$.",
      "a": "**Answer: $14$**\n- Let $d = |A|$. Then $|dA| = d^4 \\implies |\\operatorname{adj}(dA)| = d^8$.\n- $|2\\operatorname{adj}(dA)| = 2^3 d^8 \\implies |\\operatorname{adj}(2\\operatorname{adj}(dA))| = 2^6 d^{16}$.\n- $|3\\operatorname{adj}(\\cdots)| = 3^3 \\cdot 2^6 d^{16} = 3^{-13} 2^{-10} \\implies d^{16} = 3^{-16} 2^{-16} \\implies |d| = \\frac{1}{6}$.\n- Now $|3\\operatorname{adj}(2A)| = 3^3 (2^3 d)^2 = 27 \\cdot 64 \\cdot \\frac{1}{36} = 48 = 2^4 \\cdot 3^1$.\n- $m = 4,\\; n = 1 \\implies |3(4) + 2(1)| = 14$.",
      "trap": "Careful with $|(|A|)A|$: $|A|$ is a scalar multiplying a $3\\times 3$ matrix, so $|(|A|)A| = |A|^3 |A| = |A|^4$!",
      "id": "math-09-041"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2025 (2 Apr S1)",
      "q": "Let $A$ be a $3\\times 3$ matrix with $|A| = -4$ and $A + I = \\begin{pmatrix}1&a&1\\\\2&1&0\\\\a&1&2\\end{pmatrix}$. If $|(a+1)\\operatorname{adj}((a-1)A)| = 2^m 3^n$, find $m + n$.",
      "a": "**Answer: $16$**\n- Subtract $I$: $A = \\begin{pmatrix}0&a&1\\\\2&0&0\\\\a&1&1\\end{pmatrix}$.\n- Expand along $R_2$: $|A| = -2(a - 1) = -4 \\implies a = 3$.\n- Now $|4\\operatorname{adj}(2A)| = 4^3 \\cdot (2^3 |A|)^2 = 2^6 \\cdot (8 \\cdot (-4))^2 = 2^6 \\cdot 2^{10} = 2^{16} \\cdot 3^0$.\n- Hence $m = 16,\\; n = 0 \\implies m + n = 16$.",
      "trap": "Don't forget to subtract $I$ before computing $|A|$!",
      "id": "math-09-042"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2025 (7 Apr S1)",
      "q": "Let $A$ be a $3\\times 3$ matrix with $|\\operatorname{adj}(\\operatorname{adj}(\\operatorname{adj} A))| = 81$. If $S = \\{n\\in\\mathbb{Z} : (|\\operatorname{adj}(\\operatorname{adj} A)|)^{(n-1)^2/2} = |A|^{3n^2-5n-4}\\}$, find $\\sum_{n\\in S} |A^{n^2+n}|$.",
      "a": "**Answer: $732$**\n- $|\\operatorname{adj}^3(A)| = |A|^{2^3} = |A|^8 = 81 = 3^4 \\implies ||A|| = \\sqrt{3}$.\n- $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^4$, so the exponent equation is:\n$$4\\cdot\\frac{(n-1)^2}{2} = 3n^2 - 5n - 4 \\implies 2n^2 - 4n + 2 = 3n^2 - 5n - 4 \\implies n^2 - n - 6 = 0$$\n- Thus $S = \\{3, -2\\}$.\n- $|A^{12}| + |A^2| = (\\sqrt{3})^{12} + (\\sqrt{3})^2 = 3^6 + 3 = 729 + 3 = 732$.",
      "trap": "Since $n^2+n$ is always even, the sign of $|A| = \\pm\\sqrt{3}$ cancels out cleanly.",
      "id": "math-09-043"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2025 (8 Apr S2)",
      "q": "Let $A = \\begin{pmatrix}2 & 2+p & 2+p+q \\\\ 4 & 6+2p & 8+3p+2q \\\\ 6 & 12+3p & 20+6p+3q\\end{pmatrix}$. If $|\\operatorname{adj}(\\operatorname{adj}(3A))| = 2^m 3^n$, find $m + n$.",
      "a": "**Answer: $24$**\n- $p, q$ drop out! (Or set $p=q=0$ since answer is independent of $p,q$, or apply $R_2 \\to R_2 - 2R_1,\\; R_3 \\to R_3 - 3R_1$).\n- With $p=q=0$: $A = \\begin{pmatrix}2&2&2\\\\4&6&8\\\\6&12&20\\end{pmatrix} \\xrightarrow{R_2-2R_1, R_3-3R_1} \\begin{pmatrix}2&2&2\\\\0&2&4\\\\0&6&14\\end{pmatrix}$, so $|A| = 2(28-24) = 8$.\n- $|3A| = 27 \\cdot 8 = 2^3 3^3$.\n- $|\\operatorname{adj}(\\operatorname{adj}(3A))| = |3A|^4 = 2^{12} 3^{12} \\implies m + n = 24$.",
      "trap": "When a determinant has free parameters $p, q$ and the answer is a pure number, test $p=q=0$ to verify in 15 seconds!",
      "id": "math-09-044"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2026 (22 Jan S2)",
      "q": "If $X = (x,y,z)^T$ solves $AX = B$ where $\\operatorname{adj} A = \\begin{pmatrix}4&2&2\\\\-5&0&5\\\\1&-2&3\\end{pmatrix}$ and $B = \\begin{pmatrix}4\\\\0\\\\2\\end{pmatrix}$, find $|x + y + z|$.",
      "a": "**Answer: $2$**\n- $|\\operatorname{adj} A| = 4(0+10) - 2(-15-5) + 2(10-0) = 40 + 40 + 20 = 100$.\n- Since $|\\operatorname{adj} A| = |A|^2$, we get $||A|| = 10$.\n- $X = A^{-1}B = \\frac{1}{|A|}(\\operatorname{adj} A)B = \\frac{1}{|A|}\\begin{pmatrix}20\\\\-10\\\\10\\end{pmatrix}$.\n- Thus $|x+y+z| = \\frac{|20 - 10 + 10|}{||A||} = \\frac{20}{10} = 2$.",
      "trap": "You do NOT need to recover $A$! Use $X = \\frac{1}{|A|}(\\operatorname{adj} A)B$ directly.",
      "id": "math-09-045"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2024 (4 Apr S1)",
      "q": "Let $\\alpha > 0$ and $A = \\begin{pmatrix}1&2&\\alpha\\\\1&0&1\\\\0&1&2\\end{pmatrix}$. If $|\\operatorname{adj}(2A - A^T)\\cdot\\operatorname{adj}(A - 2A^T)| = 2^8$, find $|A|^2$.",
      "a": "**Answer: $16$**\n- Notice $A - 2A^T = -(2A - A^T)^T$, so $|A - 2A^T| = (-1)^3 |2A - A^T| = -|2A - A^T|$.\n- Compute $2A - A^T = \\begin{pmatrix}1&3&2\\alpha\\\\0&0&1\\\\-\\alpha&1&2\\end{pmatrix}$. Expand along $R_2$: $|2A - A^T| = -(1 + 3\\alpha)$.\n- Product of adjoint determinants $= (1+3\\alpha)^2 (1+3\\alpha)^2 = (1+3\\alpha)^4 = 2^8 = 4^4$.\n- Since $\\alpha > 0$, $1+3\\alpha = 4 \\implies \\alpha = 1$.\n- $|A| = 1(0-1) - 2(2-0) + 1(1-0) = -4 \\implies |A|^2 = 16$.",
      "trap": "Spotting $A - 2A^T = -(2A - A^T)^T$ cuts the determinant work in HALF!",
      "id": "math-09-046"
    },
    {
      "type": "pyq",
      "subtopic": "3.2",
      "year": "JEE Main 2024 (4 Apr S2)",
      "q": "Let $A = \\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ and $B = I + \\operatorname{adj}(A) + (\\operatorname{adj} A)^2 + \\dots + (\\operatorname{adj} A)^{10}$. Find the **sum of all elements** of $B$.",
      "a": "**Answer: $-88$**\n- $\\operatorname{adj} A = \\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}$, so $(\\operatorname{adj} A)^k = \\begin{pmatrix}1&-2k\\\\0&1\\end{pmatrix}$ for $k = 0, 1, \\dots, 10$.\n- Summing $11$ matrices ($k=0$ to $10$): $B = \\begin{pmatrix}11 & -2\\sum_{k=0}^{10} k \\\\ 0 & 11\\end{pmatrix} = \\begin{pmatrix}11 & -110 \\\\ 0 & 11\\end{pmatrix}$.\n- Sum of all elements $= 11 - 110 + 0 + 11 = -88$.",
      "trap": "Count the number of terms carefully: $I$ is $k=0$, so $k=0..10$ has **11** matrices, not 10!",
      "id": "math-09-047"
    },
    {
      "type": "diagram",
      "subtopic": "3.3",
      "q": "What are the **4 standard JEE Main shortcuts** for computing high matrix powers $A^n$ (e.g. $A^{50}, A^{99}, A^{2025}$) without brute-force multiplication?",
      "a": "1. **Nilpotent Split ($A = I + N$):** If $N^2 = O \\implies A^n = I + nN$. If $N^3 = O \\implies A^n = I + nN + \\binom{n}{2}N^2$.\n2. **2×2 Cayley–Hamilton:** $A^2 - (\\operatorname{tr} A)A + |A|I = O$ reduces any $A^k$ to $pA + qI$.\n3. **Idempotent / Involutory / Cyclic:** $A^2=A \\implies (I+A)^n = I + (2^n-1)A$; $A^2=I \\implies$ parity; or find small $k$ with $A^k = cI$.\n4. **Similarity / Rotation:** $(P^{-1}AP)^n = P^{-1}A^n P$; rotation matrix $R(\\theta)^n = R(n\\theta)$.",
      "trap": "Never multiply $A$ more than 3 times before checking which of these 4 structures is hidden!",
      "diagramSvg": "<svg viewBox=\"0 0 430 180\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"215\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">4-Shortcut Map for High Matrix Powers (Aⁿ)</text>\n  <rect x=\"14\" y=\"32\" width=\"194\" height=\"62\" rx=\"7\" fill=\"#1e293b\" stroke=\"#8b5cf6\" stroke-width=\"1.4\"/>\n  <text x=\"111\" y=\"50\" fill=\"#c4b5fd\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">1. Nilpotent Split (A = I + N)</text>\n  <text x=\"111\" y=\"66\" fill=\"#f8fafc\" font-size=\"9\" text-anchor=\"middle\">N² = O ⇒ Aⁿ = I + nN</text>\n  <text x=\"111\" y=\"81\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">N³ = O ⇒ I + nN + ⁿC₂ N²</text>\n  <rect x=\"222\" y=\"32\" width=\"194\" height=\"62\" rx=\"7\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.4\"/>\n  <text x=\"319\" y=\"50\" fill=\"#7dd3fc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">2. 2×2 Cayley–Hamilton</text>\n  <text x=\"319\" y=\"66\" fill=\"#f8fafc\" font-size=\"9\" text-anchor=\"middle\">A² − (tr A)A + |A|I = O</text>\n  <text x=\"319\" y=\"81\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">Also: A⁻¹ = (tr(A)I − A)/|A|</text>\n  <rect x=\"14\" y=\"106\" width=\"194\" height=\"62\" rx=\"7\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.4\"/>\n  <text x=\"111\" y=\"124\" fill=\"#34d399\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">3. Idempotent / Involutory</text>\n  <text x=\"111\" y=\"140\" fill=\"#f8fafc\" font-size=\"9\" text-anchor=\"middle\">A² = A ⇒ (I+A)ⁿ = I + (2ⁿ−1)A</text>\n  <text x=\"111\" y=\"155\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">A² = I ⇒ even: I, odd: A</text>\n  <rect x=\"222\" y=\"106\" width=\"194\" height=\"62\" rx=\"7\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/>\n  <text x=\"319\" y=\"124\" fill=\"#fbbf24\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">4. Similarity / Rotation</text>\n  <text x=\"319\" y=\"140\" fill=\"#f8fafc\" font-size=\"9\" text-anchor=\"middle\">(P⁻¹AP)ⁿ = P⁻¹ Aⁿ P</text>\n  <text x=\"319\" y=\"155\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">R(θ)ⁿ = R(nθ)  (angle × n)</text>\n</svg>",
      "id": "math-09-048"
    },
    {
      "type": "formula",
      "subtopic": "3.3",
      "q": "State the **Cayley–Hamilton Theorem** for $2\\times 2$ and $3\\times 3$ matrices (the fastest JEE algebra shortcut).",
      "a": "Every square matrix satisfies its own characteristic equation $|A - \\lambda I| = 0$:\n- **For $2\\times 2$:** $A^2 - (\\operatorname{tr} A)A + |A|I = O$.\n  - Instant inverse: $A^{-1} = \\frac{1}{|A|}\\big((\\operatorname{tr} A)I - A\\big)$.\n- **For $3\\times 3$:** $A^3 - (\\operatorname{tr} A)A^2 + (M_{11}+M_{22}+M_{33})A - |A|I = O$, where $M_{11}+M_{22}+M_{33}$ is the sum of principal $2\\times 2$ minors.",
      "trap": "Watch the alternating signs in $3\\times 3$: $+A^3 - (\\operatorname{tr} A)A^2 + (\\sum M_{ii})A - |A|I = O$.",
      "id": "math-09-049"
    },
    {
      "type": "formula",
      "subtopic": "3.3",
      "q": "Write the **Nilpotent Binomial Expansion** for $A = I + N$ when $N^2 = O$ or $N^3 = O$.",
      "a": "Because $I$ and $N$ commute ($IN = NI$), ordinary binomial expansion holds:\n$$A^n = (I + N)^n = I + \\binom{n}{1}N + \\binom{n}{2}N^2 + \\binom{n}{3}N^3 + \\cdots$$\n- If $N^2 = O$: $A^n = I + nN$.\n- If $N^3 = O$: $A^n = I + nN + \\frac{n(n-1)}{2}N^2$.\n- Specifically, any strictly upper/lower triangular $3\\times 3$ matrix $N$ satisfies $N^3 = O$.",
      "trap": "Binomial expansion $(X+Y)^n$ is valid for matrices ONLY when $XY = YX$! Here $I$ commutes with every matrix.",
      "id": "math-09-050"
    },
    {
      "type": "concept",
      "subtopic": "3.3",
      "q": "Define **Idempotent**, **Involutory**, **Nilpotent**, and **Periodic** matrices, and give their key determinant/power properties.",
      "a": "- **Idempotent ($A^2 = A$):** $A^n = A$ ($n \\ge 1$); $|A| \\in \\{0, 1\\}$; $(I+A)^n = I + (2^n - 1)A$.\n- **Involutory ($A^2 = I$):** $A^{-1} = A$; $|A| = \\pm 1$; $A^{2k}=I,\\; A^{2k+1}=A$.\n- **Nilpotent of index $k$ ($A^k = O,\\; A^{k-1}\\ne O$):** $|A| = 0$ and $\\operatorname{tr}(A) = 0$.\n- **Periodic of period $k$:** $A^{k+1} = A$ (idempotent is period $1$).",
      "trap": "If $A^2 = A$ and $A$ is invertible, multiplying by $A^{-1}$ forces $A = I$! Every other idempotent matrix is singular.",
      "id": "math-09-051"
    },
    {
      "type": "concept",
      "subtopic": "3.3",
      "q": "What quantities are **preserved under similarity transformation** $B = P^{-1}AP$ (and orthogonal similarity $P^TAP$)?",
      "a": "For any invertible $P$ and $B = P^{-1}AP$:\n1. **Powers:** $B^n = P^{-1}A^n P$.\n2. **Determinant:** $|B| = |A|$ and $|B - \\lambda I| = |A - \\lambda I|$ (same characteristic polynomial & eigenvalues!).\n3. **Trace:** $\\operatorname{tr}(B) = \\operatorname{tr}(A)$ and $\\operatorname{tr}(B^k) = \\operatorname{tr}(A^k)$.\n4. **Rank & Invertibility:** Identical to $A$.",
      "trap": "Whenever you see $P^{-1}AP$ or $PAP^T$ with orthogonal $P$, NEVER compute $P^{-1}$ — use similarity invariance directly!",
      "id": "math-09-052"
    },
    {
      "type": "exception",
      "subtopic": "3.3",
      "q": "Why does $(A + B)^2 \\ne A^2 + 2AB + B^2$ and $(A + B)(A - B) \\ne A^2 - B^2$ in general for matrices?",
      "a": "Because matrix multiplication is **non-commutative** ($AB \\ne BA$ in general):\n- $(A + B)^2 = A^2 + AB + BA + B^2$.\n- $(A + B)(A - B) = A^2 - AB + BA - B^2$.\n- Standard algebraic identities hold **if and only if $AB = BA$** (e.g., when $B = I$, or $B$ is a polynomial in $A$).\n- Note: $(A+B)^2 + (A-B)^2 = 2A^2 + 2B^2$ ALWAYS holds because $AB + BA$ cancels!",
      "trap": "In JEE Main 2026 (2 Apr S1), $(B-A)(B+A)$ was tested directly — always expand left-to-right without assuming $AB=BA$.",
      "id": "math-09-053"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2026 (22 Jan S1)",
      "q": "If $A = \\begin{pmatrix}2&3\\\\3&5\\end{pmatrix}$, find $\\det(A^{2025} - 3A^{2024} + A^{2023})$.",
      "a": "**Answer: $16$**\n- $\\operatorname{tr}(A) = 7$ and $|A| = 10 - 9 = 1$.\n- By $2\\times 2$ Cayley–Hamilton: $A^2 - 7A + I = O \\implies A^2 - 3A + I = 4A$.\n- Factor: $A^{2025} - 3A^{2024} + A^{2023} = A^{2023}(A^2 - 3A + I) = 4A^{2024}$.\n- Determinant (order $2$!): $|4A^{2024}| = 4^2 |A|^{2024} = 16 \\cdot 1^{2024} = 16$.",
      "trap": "Don't forget $4^2$ (order $2$) when pulling $4$ out of the determinant!",
      "id": "math-09-054"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2026 (6 Apr S2)",
      "q": "Let $A = \\begin{pmatrix}1&0&0\\\\3&1&0\\\\9&3&1\\end{pmatrix}$ and $B = [b_{ij}] = A^{99} - I$. Find $\\frac{b_{31} - b_{21}}{b_{32}}$.",
      "a": "**Answer: $149$**\n- Write $A = I + N$ with $N = \\begin{pmatrix}0&0&0\\\\3&0&0\\\\9&3&0\\end{pmatrix}$.\n- $N^2 = \\begin{pmatrix}0&0&0\\\\0&0&0\\\\9&0&0\\end{pmatrix}$, $N^3 = O$.\n- $B = A^{99} - I = 99N + \\binom{99}{2}N^2 = 99N + 4851N^2$.\n- Read entries: $b_{21} = b_{32} = 99\\cdot 3 = 297$, $b_{31} = 99\\cdot 9 + 4851\\cdot 9 = 4950\\cdot 9 = 44550$.\n- $\\frac{b_{31} - b_{21}}{b_{32}} = \\frac{44550 - 297}{297} = 150 - 1 = 149$.",
      "trap": "Do NOT drop the $\\binom{99}{2}N^2$ term — it contributes $43659$ to $b_{31}$!",
      "id": "math-09-055"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2026 (28 Jan S2)",
      "q": "Let $A = \\begin{pmatrix}3&-4\\\\1&-1\\end{pmatrix}$ and $A^{100} = 100B + I$. Find the **sum of all elements** of $B^{100}$.",
      "a": "**Answer: $0$**\n- Let $N = A - I = \\begin{pmatrix}2&-4\\\\1&-2\\end{pmatrix}$.\n- Check $N^2 = \\begin{pmatrix}4-4 & -8+8 \\\\ 2-2 & -4+4\\end{pmatrix} = O$ (nilpotent of index 2!).\n- Hence $A^{100} = (I + N)^{100} = I + 100N \\implies B = N$.\n- Since $N^2 = O$, $B^{100} = O$, so the sum of all elements is $0$.",
      "trap": "Never distrust $0$ as a Section B numerical answer — JEE Main frequently sets nilpotent numericals to $0$.",
      "id": "math-09-056"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2025 (2 Apr S2)",
      "q": "Let $A$ be a $3\\times 3$ matrix satisfying $A^2(A - 2I) - 4(A - I) = O$. If $A^5 = \\alpha A^2 + \\beta A + \\gamma I$, find $\\alpha + \\beta + \\gamma$.",
      "a": "**Answer: $12$**\n- Rearrange: $A^3 = 2A^2 + 4A - 4I$.\n- Multiply by $A$: $A^4 = 2A^3 + 4A^2 - 4A = 2(2A^2+4A-4I) + 4A^2 - 4A = 8A^2 + 4A - 8I$.\n- Multiply by $A$: $A^5 = 8A^3 + 4A^2 - 8A = 8(2A^2+4A-4I) + 4A^2 - 8A = 20A^2 + 24A - 32I$.\n- $\\alpha + \\beta + \\gamma = 20 + 24 - 32 = 12$.",
      "trap": "Quick polynomial check: put $x = 1$ in the remainder of $x^5$ divided by $x^3 - 2x^2 - 4x + 4$ — you get $20+24-32 = 12$!",
      "id": "math-09-057"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2025 (4 Apr S2)",
      "q": "Let $A = \\begin{pmatrix}1&0&0\\\\1&0&1\\\\0&1&0\\end{pmatrix}$ satisfy $A^n = A^{n-2} + A^2 - I$ for $n \\ge 3$. Find the **sum of all elements** of $A^{50}$.",
      "a": "**Answer: $53$**\n- Compute $A^2 = \\begin{pmatrix}1&0&0\\\\1&1&0\\\\1&0&1\\end{pmatrix}$, so $A^2 - I = \\begin{pmatrix}0&0&0\\\\1&0&0\\\\1&0&0\\end{pmatrix}$ (sum $= 2$).\n- Stepping by $2$ from $A^2$ to $A^{50}$ takes $\\frac{50-2}{2} = 24$ steps:\n$$A^{50} = A^2 + 24(A^2 - I)$$\n- Element sum of $A^2$ is $5$, so sum$(A^{50}) = 5 + 24(2) = 53$.",
      "trap": "From $A^2$ to $A^{50}$ is **24** steps of 2, NOT 25!",
      "id": "math-09-058"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2024 (8 Apr S1)",
      "q": "Let $A = \\begin{pmatrix}2&-1\\\\1&1\\end{pmatrix}$. If $\\operatorname{tr}(A^{13}) = 3^n$, find $n$.",
      "a": "**Answer: $7$**\n- Compute $A^2 = \\begin{pmatrix}3&-3\\\\3&0\\end{pmatrix} = 3C$, where $C = \\begin{pmatrix}1&-1\\\\1&0\\end{pmatrix}$.\n- Then $C^2 = \\begin{pmatrix}0&-1\\\\1&-1\\end{pmatrix}$ and $C^3 = -I \\implies C^6 = I$.\n- Thus $A^{12} = (A^2)^6 = 3^6 C^6 = 3^6 I \\implies A^{13} = 3^6 A$.\n- $\\operatorname{tr}(A^{13}) = 3^6 \\operatorname{tr}(A) = 3^6 \\cdot 3 = 3^7 \\implies n = 7$.",
      "trap": "Always compute $A^2, A^3$ first — JEE matrices with small integers almost always hide a cyclic factor $C^3 = \\pm I$.",
      "id": "math-09-059"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2024 (8 Apr S1)",
      "q": "Let $A = \\begin{pmatrix}2&a&0\\\\1&3&1\\\\0&5&b\\end{pmatrix}$. If $A^3 = 4A^2 - A - 21I$, find $2a + 3b$.",
      "a": "**Answer: $-13$**\n- Rewrite: $A^3 - 4A^2 + A + 21I = O$.\n- Compare with $3\\times 3$ Cayley–Hamilton $A^3 - (\\operatorname{tr} A)A^2 + (\\sum M_{ii})A - |A|I = O$:\n  - $\\operatorname{tr}(A) = 2 + 3 + b = 4 \\implies b = -1$.\n  - Sum of principal minors: $(6-a) + (2b) + (3b-5) = 1 \\implies 6 - a - 2 - 8 = 1 \\implies a = -5$.\n- Check $|A| = 2(-3-5) - (-5)(-1) = -16 - 5 = -21$ (matches $+21I$!).\n- $2a + 3b = -10 - 3 = -13$.",
      "trap": "Cayley–Hamilton solves this in 20 seconds without ever computing $A^2$ or $A^3$!",
      "id": "math-09-060"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2025 (2 Apr S1)",
      "q": "Let $A = \\begin{pmatrix}\\alpha&-1\\\\6&\\beta\\end{pmatrix}$ ($\\alpha > 0$) with $|A| = 0$ and $\\alpha + \\beta = 1$. Find $(I + A)^8$.",
      "a": "**Answer: $\\begin{pmatrix}766 & -255 \\\\ 1530 & -509\\end{pmatrix}$**\n- $|A| = \\alpha\\beta + 6 = 0$ and $\\alpha + \\beta = 1 \\implies \\alpha = 3,\\; \\beta = -2$ (since $\\alpha > 0$).\n- By $2\\times 2$ Cayley–Hamilton: $A^2 - (\\alpha+\\beta)A + |A|I = O \\implies A^2 = A$ (idempotent!).\n- Hence $(I + A)^8 = I + (2^8 - 1)A = I + 255A = \\begin{pmatrix}1+765 & -255 \\\\ 1530 & 1-510\\end{pmatrix} = \\begin{pmatrix}766&-255\\\\1530&-509\\end{pmatrix}$.",
      "trap": "Any $2\\times 2$ matrix with $\\operatorname{tr}(A) = 1$ and $|A| = 0$ is automatically idempotent ($A^2 = A$)!",
      "id": "math-09-061"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2024 (29 Jan S2)",
      "q": "Let $A = \\begin{pmatrix}2&1&2\\\\6&2&11\\\\3&3&2\\end{pmatrix}$ and $P = \\begin{pmatrix}1&2&0\\\\5&0&2\\\\7&1&5\\end{pmatrix}$. Find the **sum of prime factors** of $|P^{-1}AP - 2I|$.",
      "a": "**Answer: $26$**\n- By similarity invariance: $|P^{-1}AP - 2I| = |P^{-1}(A - 2I)P| = |A - 2I|$ ($P$ is a complete decoy!).\n- $A - 2I = \\begin{pmatrix}0&1&2\\\\6&0&11\\\\3&3&0\\end{pmatrix}$.\n- Expand along $R_1$: $-1(0 - 33) + 2(18 - 0) = 33 + 36 = 69 = 3 \\times 23$.\n- Sum of prime factors $= 3 + 23 = 26$.",
      "trap": "Never waste time inverting $P$ — write $2I = P^{-1}(2I)P$ and pull $P^{-1}, P$ outside.",
      "id": "math-09-062"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2024 (27 Jan S2)",
      "q": "Let $A$ be a $2\\times 2$ real matrix. If the roots of $|A - xI| = 0$ are $-1$ and $3$, find $\\operatorname{tr}(A^2)$.",
      "a": "**Answer: $10$**\n- The eigenvalues of $A$ are $\\lambda_1 = -1$ and $\\lambda_2 = 3$.\n- Therefore $\\operatorname{tr}(A) = \\lambda_1 + \\lambda_2 = 2$ and $|A| = \\lambda_1\\lambda_2 = -3$.\n- From $A^2 = 2A + 3I$: $\\operatorname{tr}(A^2) = 2\\operatorname{tr}(A) + 3\\operatorname{tr}(I_2) = 4 + 6 = 10$.\n- **Shortcut:** $\\operatorname{tr}(A^k) = \\lambda_1^k + \\lambda_2^k = (-1)^2 + 3^2 = 10$.",
      "trap": "Remember $\\operatorname{tr}(I_2) = 2$ (not $1$!) when taking trace of $A^2 = 2A + 3I$.",
      "id": "math-09-063"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2026 (21 Jan S1)",
      "q": "Let $A = \\begin{pmatrix}\\alpha&2\\\\1&2\\end{pmatrix}$ and $B = \\begin{pmatrix}1&1\\\\1&\\beta\\end{pmatrix}$ satisfy $A^2 - 4A + 2I = O$ and $B^2 - 3B + I = O$. Find $|\\operatorname{adj}(A^3 - B^3)|^2$.",
      "a": "**Answer: $225$**\n- Match traces: $\\alpha + 2 = 4 \\implies \\alpha = 2$; $1 + \\beta = 3 \\implies \\beta = 2$.\n- Reduce cubes using the quadratics:\n  - $A^3 = 4A^2 - 2A = 14A - 8I = \\begin{pmatrix}20&28\\\\14&20\\end{pmatrix}$.\n  - $B^3 = 3B^2 - B = 8B - 3I = \\begin{pmatrix}5&8\\\\8&13\\end{pmatrix}$.\n- $A^3 - B^3 = \\begin{pmatrix}15&20\\\\6&7\\end{pmatrix} \\implies |A^3 - B^3| = 105 - 120 = -15$.\n- For $2\\times 2$, $|\\operatorname{adj} M| = |M|$, so $|\\operatorname{adj}(A^3-B^3)|^2 = (-15)^2 = 225$.",
      "trap": "Using $A^3 = 14A - 8I$ avoids multiplying $2\\times 2$ matrices three times.",
      "id": "math-09-064"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2026 (4 Apr S1)",
      "q": "Find the number of $2\\times 2$ matrices $A = \\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ with $a,b,c,d \\in \\{0,1,2,3,4\\}$, $\\operatorname{tr}(A) = 4$, and $A^2 - 4A + 3I = O$.",
      "a": "**Answer: $19$**\n- By $2\\times 2$ Cayley–Hamilton, $A^2 - (a+d)A + (ad-bc)I = O$.\n- With $a+d=4$, matching $A^2 - 4A + 3I = O$ forces $ad - bc = 3 \\implies bc = ad - 3$.\n- List $(a,d)$ with $a+d=4$ and $ad \\ge 3$:\n  - $(1,3)$: $bc = 0 \\implies 5^2 - 4^2 = 9$ pairs $(b,c)$.\n  - $(2,2)$: $bc = 1 \\implies (1,1)$ only ($1$ pair).\n  - $(3,1)$: $bc = 0 \\implies 9$ pairs.\n- Total $= 9 + 1 + 9 = 19$.",
      "trap": "Don't forget $(b,c)$ pairs where $b=0$ OR $c=0$: out of $25$ pairs in $\\{0..4\\}^2$, $16$ have neither zero, leaving $9$.",
      "id": "math-09-065"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2026 (2 Apr S2)",
      "q": "Let $A = \\begin{pmatrix}2&-2\\\\4&-2\\end{pmatrix}$, $B = \\begin{pmatrix}3&9\\\\1&3\\end{pmatrix}$. If $PA = B$ and $AQ = B$, find $|2(\\operatorname{tr} P + \\operatorname{tr} Q)|$.",
      "a": "**Answer: $34$**\n- $P = BA^{-1}$ and $Q = A^{-1}B$.\n- **Cyclic trace shortcut:** $\\operatorname{tr}(BA^{-1}) = \\operatorname{tr}(A^{-1}B)$, so $\\operatorname{tr} P = \\operatorname{tr} Q$!\n- $|A| = -4 + 8 = 4$, $A^{-1} = \\frac{1}{4}\\begin{pmatrix}-2&2\\\\-4&2\\end{pmatrix}$.\n- Diagonal of $BA^{-1}$: $\\frac{1}{4}(-6 - 36) = -\\frac{42}{4}$ and $\\frac{1}{4}(2 + 6) = \\frac{8}{4} \\implies \\operatorname{tr} P = -\\frac{34}{4} = -\\frac{17}{2}$.\n- $|2(\\operatorname{tr} P + \\operatorname{tr} Q)| = |4 \\cdot (-\\frac{17}{2})| = 34$.",
      "trap": "$\\operatorname{tr}(BA^{-1}) = \\operatorname{tr}(A^{-1}B)$ saves computing $Q$ altogether!",
      "id": "math-09-066"
    },
    {
      "type": "pyq",
      "subtopic": "3.3",
      "year": "JEE Main 2024 (4 Apr)",
      "q": "Let $A$ be a $2\\times 2$ symmetric matrix with $|A| = 1$ and $A\\begin{pmatrix}1\\\\1\\end{pmatrix} = \\begin{pmatrix}3\\\\7\\end{pmatrix}$. If $A^{-1} = \\alpha A + \\beta I$, find $\\alpha + \\beta$.",
      "a": "**Answer: $5$**\n- Let $A = \\begin{pmatrix}a&b\\\\b&c\\end{pmatrix}$. Then $a+b=3,\\; b+c=7 \\implies a=3-b,\\; c=7-b$.\n- $|A| = (3-b)(7-b) - b^2 = 21 - 10b = 1 \\implies b = 2$, so $a = 1,\\; c = 5$, $\\operatorname{tr}(A) = 6$.\n- By $2\\times 2$ Cayley–Hamilton: $A^2 - 6A + I = O \\implies A^{-1} = -A + 6I$.\n- Thus $\\alpha = -1,\\; \\beta = 6 \\implies \\alpha + \\beta = 5$.",
      "trap": "You only needed $\\operatorname{tr}(A) = 6$ and $|A| = 1$ to get $\\alpha = -1, \\beta = 6$.",
      "id": "math-09-067"
    },
    {
      "type": "formula",
      "subtopic": "3.4",
      "q": "List the **essential row/column determinant operations** still needed for fast JEE Main evaluation.",
      "a": "1. **Transpose:** $|A^T| = |A|$.\n2. **Row/Col swap ($R_i \\leftrightarrow R_j$):** Sign flips ($\\Delta \\to -\\Delta$).\n3. **Row/Col scaling ($R_i \\to kR_i$):** $\\Delta \\to k\\Delta$ (pull common factor out of ONE row/col at a time!).\n4. **Row addition ($R_i \\to R_i + kR_j,\\; i\\ne j$):** $\\Delta$ is **UNCHANGED**.\n5. **Identical / Proportional rows or all-zero row:** $\\Delta = 0$.\n6. **Triangular / Diagonal matrix:** $\\Delta =$ product of main diagonal entries.",
      "trap": "Never write $R_1 \\to 2R_1 + R_2$ thinking $\\Delta$ is unchanged — multiplying $R_1$ by $2$ DOUBLES the determinant!",
      "id": "math-09-068"
    },
    {
      "type": "formula",
      "subtopic": "3.4",
      "q": "Memorize these **4 standard JEE determinants** (frequently tested directly or via NCERT Exemplar).",
      "a": "1. **Vandermonde:** $\\begin{vmatrix}1&1&1\\\\a&b&c\\\\a^2&b^2&c^2\\end{vmatrix} = (a-b)(b-c)(c-a)$.\n2. **Cyclic / Circulant:** $\\begin{vmatrix}a&b&c\\\\b&c&a\\\\c&a&b\\end{vmatrix} = -(a^3+b^3+c^3-3abc) = -\\frac{1}{2}(a+b+c)[(a-b)^2+(b-c)^2+(c-a)^2]$.\n3. **Sum-pair:** $\\begin{vmatrix}y+z&z&y\\\\z&z+x&x\\\\y&x&x+y\\end{vmatrix} = 4xyz$.\n4. **Odd-order skew-symmetric:** $|A| = 0$ (since $|A| = |A^T| = |-A| = (-1)^n |A|$).",
      "trap": "Watch the minus sign on the circulant determinant: $\\begin{vmatrix}a&b&c\\\\b&c&a\\\\c&a&b\\end{vmatrix}$ has leading term $-a^3$ (or $+(3abc - a^3 - b^3 - c^3)$)!",
      "id": "math-09-069"
    },
    {
      "type": "concept",
      "subtopic": "3.4",
      "q": "How do **limits**, **differentiation**, and **summation** act on a determinant $\\Delta(x)$?",
      "a": "- **Limit:** Because a determinant is a polynomial in its entries, $\\lim_{x\\to a}\\det[f_{ij}(x)] = \\det[\\lim_{x\\to a} f_{ij}(x)]$ (when entry limits exist).\n- **Derivative:** Differentiate **one row (or column) at a time** and sum: $\\Delta'(x) = \\Delta_{R_1'} + \\Delta_{R_2'} + \\Delta_{R_3'}$.\n- **Summation $\\sum_{r=1}^n \\Delta_r$:** If $r$ appears in **only ONE row (or column)**, push $\\sum_{r=1}^n$ straight inside that row/column!",
      "trap": "Do NOT push $\\sum_{r=1}^n$ inside a determinant if $r$ appears in TWO or more rows — expand or simplify first!",
      "id": "math-09-070"
    },
    {
      "type": "concept",
      "subtopic": "3.4",
      "q": "What is the **Rank-1 Perturbation Trick** for determinants of the form $|I + \\vec{u}\\vec{v}^T|$ or $\\begin{vmatrix}1+a&b&c\\\\a&1+b&c\\\\a&b&1+c\\end{vmatrix}$?",
      "a": "Subtract $R_1$ from $R_2$ and $R_3$:\n$$\\begin{vmatrix}1+a&b&c\\\\a&1+b&c\\\\a&b&1+c\\end{vmatrix} \\xrightarrow{R_2-R_1,\\; R_3-R_1} \\begin{vmatrix}1+a&b&c\\\\-1&1&0\\\\-1&0&1\\end{vmatrix} = (1+a) + b + c = 1 + a + b + c$$\nThis exact structure appeared in **both** 24 Jan 2025 S2 and 29 Jan 2025 S1!",
      "trap": "Spot rows differing only by $+1$ on the diagonal — $R_2 - R_1$ and $R_3 - R_1$ collapse it to $1+a+b+c$ in 5 seconds.",
      "id": "math-09-071"
    },
    {
      "type": "pyq",
      "subtopic": "3.4",
      "year": "JEE Main 2025 (29 Jan S1)",
      "q": "Let $M$ and $m$ be the max and min values of $f(x) = \\begin{vmatrix}1+\\sin^2 x & \\cos^2 x & 4\\sin 4x \\\\ \\sin^2 x & 1+\\cos^2 x & 4\\sin 4x \\\\ \\sin^2 x & \\cos^2 x & 1+4\\sin 4x\\end{vmatrix}$. Find $M^4 - m^4$.",
      "a": "**Answer: $1280$**\n- By the Rank-1 Perturbation Trick ($R_2 \\to R_2 - R_1,\\; R_3 \\to R_3 - R_1$):\n$$f(x) = 1 + \\sin^2 x + \\cos^2 x + 4\\sin 4x = 2 + 4\\sin 4x$$\n- Since $\\sin 4x \\in [-1, 1]$: $M = 6$ and $m = -2$.\n- $M^4 - m^4 = 6^4 - (-2)^4 = 1296 - 16 = 1280$.",
      "trap": "Expanding directly creates a huge trig mess — always check $R_2 - R_1$ and $R_3 - R_1$ first.",
      "id": "math-09-072"
    },
    {
      "type": "pyq",
      "subtopic": "3.4",
      "year": "JEE Main 2025 (24 Jan S2)",
      "q": "Let $f(x) = \\begin{vmatrix}a+\\frac{\\sin x}{x} & 1 & b \\\\ a & 1+\\frac{\\sin x}{x} & b \\\\ a & 1 & b+\\frac{\\sin x}{x}\\end{vmatrix}$ ($x\\ne 0$) and $\\lim_{x\\to 0}f(x) = \\lambda + \\mu a + \\nu b$. Find $(\\lambda + \\mu + \\nu)^2$.",
      "a": "**Answer: $16$**\n- Push limit inside: $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$, giving $\\begin{vmatrix}a+1&1&b\\\\a&2&b\\\\a&1&b+1\\end{vmatrix}$.\n- By Rank-1 Perturbation ($R_2-R_1,\\; R_3-R_1$): $\\lim_{x\\to 0} f(x) = 1 + a + 1 + b = 2 + a + b$.\n- Thus $\\lambda = 2,\\; \\mu = 1,\\; \\nu = 1 \\implies (2 + 1 + 1)^2 = 16$.",
      "trap": "Notice $a+1$ has $1$, middle has $1+1=2$, third has $b+1$, so the constant term is $1+1=2$, not $1$!",
      "id": "math-09-073"
    },
    {
      "type": "pyq",
      "subtopic": "3.4",
      "year": "JEE Main 2024 (8 Apr S2)",
      "q": "If $\\alpha\\ne a,\\; \\beta\\ne b,\\; \\gamma\\ne c$ and $\\begin{vmatrix}\\alpha&b&c\\\\a&\\beta&c\\\\a&b&\\gamma\\end{vmatrix} = 0$, find $\\frac{a}{\\alpha-a} + \\frac{b}{\\beta-b} + \\frac{\\gamma}{\\gamma-c}$.",
      "a": "**Answer: $0$**\n- Apply $R_2 \\to R_2 - R_1,\\; R_3 \\to R_3 - R_1$: $\\begin{vmatrix}\\alpha&b&c\\\\a-\\alpha&\\beta-b&0\\\\a-\\alpha&0&\\gamma-c\\end{vmatrix} = 0$.\n- Expand along $R_1$ and divide by $(\\alpha-a)(\\beta-b)(\\gamma-c)$:\n$$\\frac{\\alpha}{\\alpha-a} + \\frac{b}{\\beta-b} + \\frac{c}{\\gamma-c} = 0$$\n- Rewrite $\\frac{\\alpha}{\\alpha-a} = 1 + \\frac{a}{\\alpha-a}$ and $\\frac{c}{\\gamma-c} = \\frac{\\gamma}{\\gamma-c} - 1$. The $+1$ and $-1$ cancel, giving $0$!",
      "trap": "Check the numerators in the asked expression ($a, b, \\gamma$, NOT $\\alpha, b, c$)! Shifting both the first and third terms leaves $0$.",
      "id": "math-09-074"
    },
    {
      "type": "pyq",
      "subtopic": "3.4",
      "year": "JEE Main 2025 (29 Jan S1)",
      "q": "Let $A = \\begin{pmatrix}\\log_5 128 & \\log_4 5 \\\\ \\log_5 8 & \\log_4 25\\end{pmatrix}$. If $A_{ij}$ is the cofactor of $a_{ij}$ and $C_{ij} = \\sum_{k=1}^2 a_{ik}A_{jk}$, find $8|C|$.",
      "a": "**Answer: $242$**\n- Recognize $C_{ij} = \\sum_k a_{ik}A_{jk} = (A\\operatorname{adj} A)_{ij}$, so $C = |A|I_2$!\n- Compute $|A| = (7\\log_5 2)(2\\log_4 5) - (3\\log_5 2)(\\log_4 5) = 11(\\log_5 2)(\\log_4 5) = 11\\cdot\\frac{1}{2} = \\frac{11}{2}$.\n- $|C| = |A|^2 = \\frac{121}{4} \\implies 8|C| = 8 \\cdot \\frac{121}{4} = 242$.",
      "trap": "Recognize $\\sum_k a_{ik}A_{jk}$ immediately as $A(\\operatorname{adj} A) = |A|I$ — don't compute all 4 entries of $C$!",
      "id": "math-09-075"
    },
    {
      "type": "pyq",
      "subtopic": "3.4",
      "year": "JEE Main 2024 (5 Apr S2)",
      "q": "Let $\\alpha,\\beta\\ne 0$ and $A = \\begin{pmatrix}\\beta&\\alpha&3\\\\\\alpha&\\alpha&\\beta\\\\-\\beta&\\alpha&2\\alpha\\end{pmatrix}$. If $B = \\begin{pmatrix}3\\alpha&-9&3\\alpha\\\\-\\alpha&7&-2\\alpha\\\\-2\\alpha&5&-2\\beta\\end{pmatrix}$ is the **cofactor matrix** of $A$, find $|AB|$.",
      "a": "**Answer: $216$**\n- $B = (\\operatorname{adj} A)^T$, so $|B| = |\\operatorname{adj} A| = |A|^2$ and $|AB| = |A|^3$.\n- Match cofactors: $C_{11} = 2\\alpha^2 - \\alpha\\beta = 3\\alpha \\implies 2\\alpha - \\beta = 3$.\n- $C_{12} = -(2\\alpha^2 + \\beta^2) = -9 \\implies 2\\alpha^2 + \\beta^2 = 9$.\n- Solving with $\\beta = 2\\alpha - 3$: $6\\alpha^2 - 12\\alpha = 0 \\implies \\alpha = 2,\\; \\beta = 1$ (since $\\alpha \\ne 0$).\n- $|A| = \\beta(3\\alpha) + \\alpha(-9) + 3(3\\alpha) = 6 - 18 + 18 = 6 \\implies |AB| = 6^3 = 216$.",
      "trap": "Remember $B$ is the cofactor matrix (not transposed), so $R_1$ of $A$ dotted with $R_1$ of $B$ directly equals $|A|$!",
      "id": "math-09-076"
    },
    {
      "type": "problem",
      "subtopic": "3.4",
      "q": "**NCERT Exemplar Ch. 4 (Q24):** Solve for $x$: $\\begin{vmatrix}2x & 5 \\\\ 8 & x\\end{vmatrix} = \\begin{vmatrix}6 & -2 \\\\ 7 & 3\\end{vmatrix}$.",
      "a": "**Answer: $x = \\pm 6$**\n- LHS $= 2x^2 - 40$.\n- RHS $= 6(3) - (-2)(7) = 18 + 14 = 32$.\n- $2x^2 - 40 = 32 \\implies 2x^2 = 72 \\implies x^2 = 36 \\implies x = \\pm 6$.",
      "trap": "Classic NCERT trap: students equate corresponding entries ($2x = 6 \\implies x = 3$) as if these were matrices instead of determinants!",
      "id": "math-09-077"
    },
    {
      "type": "problem",
      "subtopic": "3.4",
      "q": "**NCERT Exemplar Ch. 4 (Q8):** Evaluate $\\Delta = \\begin{vmatrix}y+z & z & y \\\\ z & z+x & x \\\\ y & x & x+y\\end{vmatrix}$ using row/column operations.",
      "a": "**Answer: $4xyz$**\n- Apply $C_1 \\to C_1 - (C_2 + C_3)$: $C_1$ becomes $(0,\\; -2x,\\; -2x)^T$.\n- Pull $-2x$ out of $C_1$, then $R_2 \\to R_2 - R_3$: $\\Delta = -2x\\begin{vmatrix}0&z&y\\\\0&z&-y\\\\1&x&x+y\\end{vmatrix}$.\n- Expand along $C_1$: $\\Delta = -2x(1)(-zy - zy) = 4xyz$.",
      "trap": "Memorize this $4xyz$ identity — it appears as a sub-step in JEE coordinate & algebra problems.",
      "id": "math-09-078"
    },
    {
      "type": "problem",
      "subtopic": "3.4",
      "q": "**NCERT Exemplar Ch. 4 (Example 11):** Find the range of $\\Delta = \\begin{vmatrix}\\cos x & -\\sin x & 1 \\\\ \\sin x & \\cos x & 1 \\\\ \\cos(x+y) & -\\sin(x+y) & 0\\end{vmatrix}$ for $x, y \\in \\mathbb{R}$.",
      "a": "**Answer: $[-\\sqrt{2},\\; \\sqrt{2}]$**\n- Notice $\\cos(x+y) = \\cos x\\cos y - \\sin x\\sin y$ and $-\\sin(x+y) = -\\sin x\\cos y - \\cos x\\sin y$.\n- Apply $R_3 \\to R_3 - (\\cos y)R_1 + (\\sin y)R_2$: row 3 becomes $(0,\\; 0,\\; \\sin y - \\cos y)$.\n- Expand along $R_3$: $\\Delta = (\\sin y - \\cos y)(\\cos^2 x + \\sin^2 x) = \\sin y - \\cos y \\in [-\\sqrt{2}, \\sqrt{2}]$.",
      "trap": "Independent of $x$! Spotting the addition formula inside $R_3$ avoids a messy trig expansion.",
      "id": "math-09-079"
    },
    {
      "type": "diagram",
      "subtopic": "3.5",
      "q": "Summarize the definitions, independent-entry counts, and key JEE invariants of **Symmetric**, **Skew-Symmetric**, and **Orthogonal** matrices.",
      "a": "- **Symmetric ($A^T = A$):** $a_{ij}=a_{ji}$; $\\frac{n(n+1)}{2}$ independent entries ($6$ for $3\\times 3$); $A+A^T$, $AA^T$, $A^T A$, $B^T A B$ are always symmetric.\n- **Skew-Symmetric ($A^T = -A$):** $a_{ij}=-a_{ji}$, all diagonal $a_{ii}=0$; $\\frac{n(n-1)}{2}$ independent entries ($3$ for $3\\times 3$); **odd order $\\implies |A|=0$**; **even order $\\implies |A|$ is a perfect square**.\n- **Orthogonal ($AA^T = A^T A = I$):** $A^{-1} = A^T$; $|A| = \\pm 1$; rows/columns are orthonormal unit vectors.",
      "trap": "The ONLY matrix that is BOTH symmetric and skew-symmetric is the **zero matrix $O$**.",
      "diagramSvg": "<svg viewBox=\"0 0 430 175\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"215\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Special Square Matrices &amp; Key JEE Invariants</text>\n  <rect x=\"14\" y=\"30\" width=\"128\" height=\"62\" rx=\"6\" fill=\"#1e293b\" stroke=\"#8b5cf6\" stroke-width=\"1.4\"/>\n  <text x=\"78\" y=\"48\" fill=\"#c4b5fd\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Symmetric (Aᵀ = A)</text>\n  <text x=\"78\" y=\"64\" fill=\"#cbd5e1\" font-size=\"8.7\" text-anchor=\"middle\">n(n+1)/2 free entries</text>\n  <text x=\"78\" y=\"79\" fill=\"#94a3b8\" font-size=\"8.5\" text-anchor=\"middle\">A + Aᵀ, AAᵀ always sym</text>\n  <rect x=\"151\" y=\"30\" width=\"128\" height=\"62\" rx=\"6\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.4\"/>\n  <text x=\"215\" y=\"48\" fill=\"#7dd3fc\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">Skew-Sym (Aᵀ = −A)</text>\n  <text x=\"215\" y=\"64\" fill=\"#cbd5e1\" font-size=\"8.7\" text-anchor=\"middle\">aᵢᵢ = 0 · n(n−1)/2 free</text>\n  <text x=\"215\" y=\"79\" fill=\"#fde68a\" font-size=\"8.5\" text-anchor=\"middle\">Odd order ⇒ |A| = 0!</text>\n  <rect x=\"288\" y=\"30\" width=\"128\" height=\"62\" rx=\"6\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"1.4\"/>\n  <text x=\"352\" y=\"48\" fill=\"#34d399\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">Orthogonal (AAᵀ = I)</text>\n  <text x=\"352\" y=\"64\" fill=\"#cbd5e1\" font-size=\"8.7\" text-anchor=\"middle\">A⁻¹ = Aᵀ · |A| = ±1</text>\n  <text x=\"352\" y=\"79\" fill=\"#94a3b8\" font-size=\"8.5\" text-anchor=\"middle\">Cayley: (I+S)(I−S)⁻¹</text>\n  <rect x=\"14\" y=\"104\" width=\"402\" height=\"58\" rx=\"6\" fill=\"#312e81\" fill-opacity=\"0.35\" stroke=\"#6366f1\" stroke-width=\"1.3\"/>\n  <text x=\"215\" y=\"122\" fill=\"#e9d5ff\" font-size=\"9.8\" font-weight=\"700\" text-anchor=\"middle\">Unique Decomposition &amp; Quadratic Form Shortcut</text>\n  <text x=\"215\" y=\"139\" fill=\"#f8fafc\" font-size=\"9.2\" text-anchor=\"middle\">A = ½(A + Aᵀ) [Sym]  +  ½(A − Aᵀ) [Skew-Sym]</text>\n  <text x=\"215\" y=\"154\" fill=\"#34d399\" font-size=\"9\" text-anchor=\"middle\">Xᵀ A X = 0 for all X ∈ ℝⁿ  ⟺  A is Skew-Symmetric (Aᵀ = −A)</text>\n</svg>",
      "id": "math-09-080"
    },
    {
      "type": "formula",
      "subtopic": "3.5",
      "q": "State the **Unique Symmetric + Skew-Symmetric Decomposition Theorem** (NCERT Ch. 3, Theorem 2) and the symmetry of $AB \\pm BA$.",
      "a": "Every square matrix $A$ decomposes **uniquely** as $A = P + Q$:\n$$P = \\frac{1}{2}(A + A^T) \\;(\\text{symmetric}), \\qquad Q = \\frac{1}{2}(A - A^T) \\;(\\text{skew-symmetric})$$\nIf $A, B$ are both symmetric:\n- $AB + BA$ is **always symmetric**.\n- $AB - BA$ is **always skew-symmetric**.\n- $AB$ is symmetric $\\iff AB = BA$.",
      "trap": "Even if $A$ and $B$ are symmetric, their product $AB$ is NOT symmetric unless they commute!",
      "id": "math-09-081"
    },
    {
      "type": "concept",
      "subtopic": "3.5",
      "q": "State the **Cayley Transform** and the **Quadratic Form Skew-Symmetry Criterion** (both tested in JEE Main 2025–2026).",
      "a": "1. **Cayley Transform:** If $A$ is skew-symmetric ($A^T = -A$), then $I - A$ is ALWAYS invertible (over $\\mathbb{R}$) and\n$$B = (I + A)(I - A)^{-1}$$ is **orthogonal** ($B^T B = I$, $|B| = 1$, $\\operatorname{tr}(B^TB) = n$).\n2. **Quadratic Form Criterion:** For a real square matrix $A$,\n$$X^T A X = O \\;\\forall X \\in \\mathbb{R}^n \\iff A^T = -A \\;(\\text{skew-symmetric})$$",
      "trap": "Spotting the Cayley transform turns a 10-minute $3\\times 3$ inversion into a 5-second answer ($\\operatorname{tr}(B^TB) = 3$)!",
      "id": "math-09-082"
    },
    {
      "type": "concept",
      "subtopic": "3.5",
      "q": "What is a **Householder Reflection Matrix** $A = I - 2MM^T$ (where $M$ is an $n\\times 1$ unit column vector, $M^TM = 1$)?",
      "a": "For $M^T M = [1]$:\n- **Symmetric:** $A^T = I - 2(MM^T)^T = A$.\n- **Orthogonal & Involutory:** $A^2 = I - 4MM^T + 4M(M^TM)M^T = I$, so $A^{-1} = A^T = A$.\n- **Eigenvalues:** $AM = -M$ (eigenvalue $-1$, multiplicity $1$) and $AX = X$ for $X \\perp M$ (eigenvalue $+1$, multiplicity $n-1$).\n- **Determinant:** $|A| = -1$.",
      "trap": "Remember $M^TM$ is a $1\\times 1$ scalar ($1$), whereas $MM^T$ is an $n\\times n$ rank-1 matrix!",
      "id": "math-09-083"
    },
    {
      "type": "exception",
      "subtopic": "3.5",
      "q": "State the **Transpose Reversal Law** and flag the common formula-sheet typo to watch out for.",
      "a": "**NCERT Ch. 3 (§3.5):**\n$$(AB)^T = B^T A^T, \\qquad (ABC)^T = C^T B^T A^T$$\nAlso $(A^T)^T = A$, $(kA)^T = kA^T$, and $(A \\pm B)^T = A^T \\pm B^T$.",
      "trap": "Some third-party formula sheets misprint $(AB)^T = A^T B^T$ — that is FALSE! Transpose, inverse, and adjoint ALL reverse product order.",
      "id": "math-09-084"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2026 (23 Jan S2)",
      "q": "Let $A = \\begin{pmatrix}0&2&-3\\\\-2&0&1\\\\3&-1&0\\end{pmatrix}$ and $B(I - A) = I + A$. Find $\\operatorname{tr}(B^T B)$.",
      "a": "**Answer: $3$**\n- Notice $A^T = -A$ (skew-symmetric), so $B = (I+A)(I-A)^{-1}$ is the **Cayley transform**.\n- $B^T = ((I-A)^{-1})^T (I+A)^T = (I+A)^{-1}(I-A)$.\n- Since $(I-A)$ and $(I+A)$ commute: $B^T B = (I+A)^{-1}(I-A)(I+A)(I-A)^{-1} = I_3$.\n- Therefore $\\operatorname{tr}(B^T B) = \\operatorname{tr}(I_3) = 3$.",
      "trap": "Do NOT invert $I - A$ entry-by-entry — recognizing $A^T = -A$ gives $B^TB = I_3$ immediately.",
      "id": "math-09-085"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2025 (7 Apr S1)",
      "q": "Find the number of **singular $2\\times 2$ matrices** whose entries are chosen from $\\{2, 3, 6, 9\\}$.",
      "a": "**Answer: $36$**\n- $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ is singular $\\iff ad = bc$.\n- Count ordered pairs $(x,y) \\in \\{2,3,6,9\\}^2$ by product $xy$:\n  - $4$: $1$ · $6$: $2$ · $9$: $1$ · $12$: $2$ · **$18$: $4$** $(2\\cdot 9, 9\\cdot 2, 3\\cdot 6, 6\\cdot 3)$ · $27$: $2$ · $36$: $1$ · $54$: $2$ · $81$: $1$.\n- If $N$ ordered pairs give product $p$, they form $N^2$ matrices:\n$$1^2 + 2^2 + 1^2 + 2^2 + 4^2 + 2^2 + 1^2 + 2^2 + 1^2 = 36$$",
      "trap": "Don't miss that $18 = 2\\times 9 = 3\\times 6$ has **4** ordered pairs, contributing $16$ of the $36$ matrices!",
      "id": "math-09-086"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2024 (29 Jan S1)",
      "q": "Let $A$ be a square matrix such that $AA^T = I$. Simplify $\\frac{1}{2}A\\big[(A + A^T)^2 + (A - A^T)^2\\big]$.",
      "a": "**Answer: $A^3 + A^T$**\n- Expand without assuming $AA^T = A^T A$: $(A+A^T)^2 + (A-A^T)^2 = 2A^2 + 2(A^T)^2$.\n- Multiply on the left by $\\frac{1}{2}A$: $A^3 + A(A^T)^2 = A^3 + (AA^T)A^T = A^3 + I\\cdot A^T = A^3 + A^T$.",
      "trap": "Only ONE copy of $A^T$ cancels with $A$ — don't falsely turn $A(A^T)^2$ into $I$!",
      "id": "math-09-087"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2024 (1 Feb S2)",
      "q": "Let $A = I_2 - 2MM^T$, where $M$ is a $2\\times 1$ real matrix with $M^TM = [1]$. If $AX = \\lambda X$ for some non-zero $2\\times 1$ vector $X$, find the sum of squares of all possible values of $\\lambda$.",
      "a": "**Answer: $2$**\n- $A = I_2 - 2MM^T$ is a $2\\times 2$ Householder reflection ($A^2 = I_2$, $A \\ne \\pm I_2$).\n- Multiply $AX = \\lambda X$ by $A$: $X = A^2 X = \\lambda^2 X \\implies \\lambda^2 = 1 \\implies \\lambda \\in \\{1, -1\\}$.\n- Both occur ($AM = -M$ and $AX = X$ for $X \\perp M$). Sum of squares $= 1^2 + (-1)^2 = 2$.",
      "trap": "Always check that BOTH $+1$ and $-1$ are actually attained (since $A \\ne I_2$ and $A \\ne -I_2$).",
      "id": "math-09-088"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2025 (24 Jan S1)",
      "q": "Let $A$ be a $3\\times 3$ matrix with $X^T A X = O$ for all $X\\in\\mathbb{R}^3$. If $A(1,1,1)^T = (1,4,-5)^T$, $A(1,2,1)^T = (0,4,-8)^T$, and $|\\operatorname{adj}(2(A+I))| = 2^\\alpha 3^\\beta 5^\\gamma$, find $\\alpha^2 + \\beta^2 + \\gamma^2$.",
      "a": "**Answer: $44$**\n- $X^T A X = O\\;\\forall X \\implies A = \\begin{pmatrix}0&a&b\\\\-a&0&c\\\\-b&-c&0\\end{pmatrix}$ (skew-symmetric).\n- Subtracting the two equations: $A(0,1,0)^T = (-1,0,-3)^T \\implies$ col 2 is $(-1,0,-3)^T \\implies a=-1,\\; c=3$.\n- From $A(1,1,1)^T = (1,4,-5)^T$: $a+b = 1 \\implies b = 2$.\n- $|A + I| = \\begin{vmatrix}1&-1&2\\\\1&1&3\\\\-2&-3&1\\end{vmatrix} = 1 + a^2 + b^2 + c^2 = 1 + 1 + 4 + 9 = 15$.\n- $|\\operatorname{adj}(2(A+I))| = (2^3 \\cdot 15)^2 = 2^6 \\cdot 3^2 \\cdot 5^2 \\implies 6^2 + 2^2 + 2^2 = 44$.",
      "trap": "Golden identity for any $3\\times 3$ skew-symmetric $A$: $|I + A| = 1 + a^2 + b^2 + c^2$!",
      "id": "math-09-089"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2025 (28 Jan S1)",
      "q": "From $S = \\{-3,-2,-1,1,2\\}$, let $S_1$ = symmetric $3\\times 3$ matrices, $S_2$ = skew-symmetric, $S_3$ = trace-zero ($a_{11}+a_{22}+a_{33}=0$). If $n(S_1\\cup S_2\\cup S_3) = 125\\alpha$, find $\\alpha$.",
      "a": "**Answer: $1613$**\n- $0 \\notin S \\implies S_2 = \\emptyset$ (skew-symmetric requires $a_{ii} = 0$!).\n- $|S_1| = 5^6$ ($6$ independent entries).\n- Diagonals summing to $0$ from $S$: $\\{-3,1,2\\}$ ($6$ perms) + $\\{-2,1,1\\}$ ($3$ perms) + $\\{-1,-1,2\\}$ ($3$ perms) $= 12$ triples.\n- $|S_3| = 12 \\cdot 5^6$ ($6$ off-diagonal entries free); $|S_1 \\cap S_3| = 12 \\cdot 5^3$ ($3$ off-diagonal pairs).\n- $|S_1 \\cup S_3| = 13\\cdot 5^6 - 12\\cdot 5^3 = 125(13\\cdot 125 - 12) = 125 \\times 1613 \\implies \\alpha = 1613$.",
      "trap": "Always check if $0$ is in the allowed entry set before counting skew-symmetric matrices!",
      "id": "math-09-090"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2026 (22 Jan S1)",
      "q": "Let $A$ be $3\\times 3$ with $A + A^T = O$, $A(1,-1,0)^T = (3,3,2)^T$, $A^2(1,-1,0)^T = (-3,19,-24)^T$. If $|\\operatorname{adj}(2\\operatorname{adj}(A+I))| = 2^\\alpha 3^\\beta 11^\\gamma$, find $\\alpha + \\beta + \\gamma$.",
      "a": "**Answer: $18$**\n- Set $A = \\begin{pmatrix}0&a&b\\\\-a&0&c\\\\-b&-c&0\\end{pmatrix}$. $A(1,-1,0)^T = (-a,-a,-b+c)^T = (3,3,2)^T \\implies a=-3,\\; c-b=2$.\n- $A(3,3,2)^T = (3a+2b,\\; -3a+2c,\\; -3b-3c)^T = (-3,19,-24)^T \\implies b=3,\\; c=5$.\n- $|A+I| = 1 + a^2 + b^2 + c^2 = 1 + 9 + 9 + 25 = 44 = 2^2 \\cdot 11$.\n- $|\\operatorname{adj}(2\\operatorname{adj}(A+I))| = (2^3 \\cdot 44^2)^2 = 2^{14} \\cdot 3^0 \\cdot 11^4 \\implies 14 + 0 + 4 = 18$.",
      "trap": "Using $A^2 v = A(Av) = A(3,3,2)^T$ avoids ever squaring the symbolic matrix $A$!",
      "id": "math-09-091"
    },
    {
      "type": "pyq",
      "subtopic": "3.5",
      "year": "JEE Main 2025 (4 Apr S1)",
      "q": "Let $A = \\begin{pmatrix}\\cos\\theta & 0 & -\\sin\\theta \\\\ 0 & 1 & 0 \\\\ \\sin\\theta & 0 & \\cos\\theta\\end{pmatrix}$, $\\theta\\in(0,\\pi)$. If $A^2 = A^T$, find $\\operatorname{tr}((A+I)^3 + (A-I)^3 - 6A)$.",
      "a": "**Answer: $6$**\n- $A$ is a rotation matrix around the $y$-axis: $A^T = A^{-1}$, so $A^2 = A^T \\implies A^3 = I$ (i.e. $\\theta = \\frac{2\\pi}{3}$).\n- Expand (valid since $A$ and $I$ commute): $(A+I)^3 + (A-I)^3 - 6A = (2A^3 + 6A) - 6A = 2A^3 = 2I_3$.\n- $\\operatorname{tr}(2I_3) = 6$.",
      "trap": "You don't even need $\\theta = 2\\pi/3$ — $A^2 = A^T = A^{-1}$ directly gives $A^3 = I$!",
      "id": "math-09-092"
    },
    {
      "type": "concept",
      "subtopic": "3.6",
      "q": "What is the **Column-Action Rule** for reconstructing a matrix $M$ when given $M\\vec{v}_1, M\\vec{v}_2, M\\vec{v}_3$?",
      "a": "- Multiplying $M$ by the $k$-th standard unit vector $\\vec{e}_k$ extracts the **$k$-th column** of $M$:\n$$M = \\big[\\, M\\vec{e}_1 \\;\\big|\\; M\\vec{e}_2 \\;\\big|\\; M\\vec{e}_3 \\,\big]$$\n- For general vectors $\\vec{v}_1, \\vec{v}_2, \\vec{v}_3$, pack them as columns of $V$ and images as columns of $W$: $MV = W \\implies M = WV^{-1}$.",
      "trap": "Most common mistake: writing $M\\vec{e}_k$ as ROWS of $M$ instead of COLUMNS — that constructs $M^T$ instead of $M$!",
      "id": "math-09-093"
    },
    {
      "type": "pyq",
      "subtopic": "3.6",
      "year": "JEE Main 2026 (5 Apr S2)",
      "q": "Let $M$ be a $3\\times 3$ matrix with $M(1,0,0)^T = (1,2,3)^T$, $M(0,1,0)^T = (0,1,2)^T$, $M(0,0,1)^T = (-1,1,1)^T$. If $M(x,y,z)^T = (1,7,11)^T$, find $x+y+z$.",
      "a": "**Answer: $5$**\n- Columns of $M$ are the three image vectors: $M = \\begin{pmatrix}1&0&-1\\\\2&1&1\\\\3&2&1\\end{pmatrix}$.\n- System: $x - z = 1$, $2x + y + z = 7$, $3x + 2y + z = 11$.\n- Subtract $E_2$ from $E_3$: $x + y = 4$; add $E_1$ to $E_2$: $3x + y = 8 \\implies x = 2,\\; y = 2,\\; z = 1$.\n- $x + y + z = 5$.",
      "trap": "Never place the outputs as rows of $M$.",
      "id": "math-09-094"
    },
    {
      "type": "pyq",
      "subtopic": "3.6",
      "year": "JEE Main 2025 (23 Jan S2)",
      "q": "Let $A = [a_{ij}]$ be $3\\times 3$ with $A(0,1,0)^T=(0,0,1)^T$, $A(4,1,3)^T=(0,1,0)^T$, $A(2,1,2)^T=(1,0,0)^T$. Find $a_{23}$.",
      "a": "**Answer: $-1$**\n- Column 2 is directly $C_2 = (0,0,1)^T$.\n- Then $4C_1 + C_2 + 3C_3 = (0,1,0)^T$ and $2C_1 + C_2 + 2C_3 = (1,0,0)^T$.\n- Double the second and subtract the first: $C_2 + C_3 = (2,-1,0)^T \\implies C_3 = (2,-1,-1)^T$.\n- Therefore $a_{23} = -1$.",
      "trap": "Eliminating $C_1$ directly finds $C_3$ in 2 lines without inverting the full $3\\times 3$ matrix!",
      "id": "math-09-095"
    },
    {
      "type": "pyq",
      "subtopic": "3.6",
      "year": "JEE Main 2024 (27 Jan S1)",
      "q": "Let $A = \\begin{pmatrix}2&0&1\\\\1&1&0\\\\1&0&1\\end{pmatrix}$ and $B = [B_1, B_2, B_3]$ with $AB_1=(1,0,0)^T$, $AB_2=(2,3,0)^T$, $AB_3=(3,2,1)^T$. If $\\alpha = |B|$ and $\\beta = \\operatorname{tr}(B)$, find $\\alpha^3 + \\beta^3$.",
      "a": "**Answer: $28$**\n- Pack into $AB = C = \\begin{pmatrix}1&2&3\\\\0&3&2\\\\0&0&1\\end{pmatrix}$.\n- **Determinant shortcut:** $|A| = 1$, $|C| = 3 \\implies \\alpha = |B| = \\frac{|C|}{|A|} = 3$.\n- Solve $AB_i$ quickly: $B_1 = (1,-1,-1)^T$, $B_2 = (2,1,-2)^T$, $B_3 = (2,-2,-1)^T \\implies \\beta = \\operatorname{tr}(B) = 1 + 1 - 1 = 1$.\n- $\\alpha^3 + \\beta^3 = 27 + 1 = 28$.",
      "trap": "Always get $|B| = |C|/|A|$ before solving for the columns of $B$ — it doubles as a check on your $B$!",
      "id": "math-09-096"
    },
    {
      "type": "pyq",
      "subtopic": "3.6",
      "year": "JEE Main 2024 (31 Jan S2)",
      "q": "Let $A$ be $3\\times 3$ with $A(1,0,1)^T = 2(1,0,1)^T$, $A(-1,0,1)^T = 4(-1,0,1)^T$, $A(0,1,0)^T = 2(0,1,0)^T$. How many solutions does $(A - 3I)X = (1,2,3)^T$ have?",
      "a": "**Answer: Unique solution**\n- The three vectors are linearly independent eigenvectors with eigenvalues $\\lambda = 2, 4, 2$.\n- Therefore $A - 3I$ has eigenvalues $2-3=-1$, $4-3=1$, $2-3=-1$.\n- $|A - 3I| = (-1)(1)(-1) = 1 \\ne 0 \\implies A - 3I$ is invertible $\\implies$ **unique solution**.",
      "trap": "Never reconstruct $A$! Eigenvalues of $A - kI$ are simply $\\lambda_i - k$, and $|A - kI| = \\prod(\\lambda_i - k)$.",
      "id": "math-09-097"
    },
    {
      "type": "pyq",
      "subtopic": "3.6",
      "year": "JEE Main 2026 (5 Apr S1)",
      "q": "Let $A$ be $3\\times 3$ with $|A|=1$, $A^T(1,0,1)^T=(5,2,2)^T$, $A^T(0,0,1)^T=(3,1,1)^T$, $A(1,0,1)^T=(3,4,4)^T$, $A(0,0,1)^T=(1,3,1)^T$. Find $|\\operatorname{adj}(A^2 + A)|$.",
      "a": "**Answer: $64$**\n- $A(0,0,1)^T = (1,3,1)^T$ gives $C_3$; subtracting from $A(1,0,1)^T$ gives $C_1 = (2,1,3)^T$.\n- $A^T(0,0,1)^T = (3,1,1)^T$ gives $R_3$; subtracting from $A^T(1,0,1)^T$ gives $R_1 = (2,1,1)^T$.\n- Only $a_{22}$ is unknown: $A = \\begin{pmatrix}2&1&1\\\\1&a_{22}&3\\\\3&1&1\\end{pmatrix}$, and $|A| = 2(a_{22}-3) - 1(1-9) + 1(1-3a_{22}) = 3 - a_{22} = 1 \\implies a_{22} = 2$.\n- $|A + I| = \\begin{vmatrix}3&1&1\\\\1&3&3\\\\3&1&2\\end{vmatrix} = 8 \\implies |\\operatorname{adj}(A(A+I))| = (|A||A+I|)^2 = (1\\cdot 8)^2 = 64$.",
      "trap": "Remember: $A\\vec{e}_k$ gives **column $k$** of $A$, while $A^T\\vec{e}_k$ gives **row $k$** of $A$!",
      "id": "math-09-098"
    },
    {
      "type": "concept",
      "subtopic": "3.7",
      "q": "State the **conformability rules** for matrix addition, multiplication, and the **possible orders** of a matrix with $N$ elements (NCERT Ch. 3).",
      "a": "- **Addition/Subtraction ($A \\pm B$):** Defined iff $A$ and $B$ have the **exact same order** $m\\times n$.\n- **Multiplication ($AB$):** Defined iff $\\text{cols}(A) = \\text{rows}(B)$; if $A$ is $m\\times n$ and $B$ is $n\\times p$, then $AB$ is $m\\times p$ with $(AB)_{ij} = \\sum_{k=1}^n a_{ik}b_{kj}$.\n- **Possible orders for $N$ elements:** Every ordered factor pair $(m, n)$ with $mn = N$ (e.g. $N=12 \\implies 6$ orders).",
      "trap": "$AB$ may be defined while $BA$ is NOT defined (e.g., $A_{2\\times 3}$ and $B_{3\\times 4}$).",
      "id": "math-09-099"
    },
    {
      "type": "formula",
      "subtopic": "3.7",
      "q": "List the **Trace properties** $\\operatorname{tr}(A) = \\sum_{i=1}^n a_{ii}$ used heavily in JEE Main.",
      "a": "1. **Linearity:** $\\operatorname{tr}(aA + bB) = a\\operatorname{tr}(A) + b\\operatorname{tr}(B)$.\n2. **Transpose:** $\\operatorname{tr}(A^T) = \\operatorname{tr}(A)$.\n3. **Cyclic invariance:** $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ and $\\operatorname{tr}(ABC) = \\operatorname{tr}(BCA) = \\operatorname{tr}(CAB)$.\n4. **Frobenius norm:** $\\operatorname{tr}(A^T A) = \\sum_{i,j} a_{ij}^2$ (sum of squares of ALL entries of $A$!).",
      "trap": "$\\operatorname{tr}(ABC) \\ne \\operatorname{tr}(ACB)$ in general — ONLY cyclic shifts are guaranteed equal! Also $\\operatorname{tr}(AB) \\ne \\operatorname{tr}(A)\\operatorname{tr}(B)$.",
      "id": "math-09-100"
    },
    {
      "type": "exception",
      "subtopic": "3.7",
      "q": "Why do the **zero-product property** and **cancellation law** fail for matrices (NCERT §3.4.4)?",
      "a": "- **Zero divisors exist:** $AB = O$ does **NOT** imply $A = O$ or $B = O$.\n  - Example: $\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix} = \\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$.\n- **Cancellation fails:** $AB = AC$ does **NOT** imply $B = C$ unless $A$ is **invertible** ($|A| \\ne 0$).",
      "trap": "Frequent JEE Assertion–Reason trap: $AB = O$ only guarantees that at least one of $A, B$ is **singular** ($|A||B| = 0$).",
      "id": "math-09-101"
    },
    {
      "type": "pyq",
      "subtopic": "3.7",
      "year": "JEE Main 2025 (29 Jan S2)",
      "q": "Let $A = [a_{ij}]$ be a $3\\times 3$ matrix with $a_{ij} = (\\sqrt{2})^{i+j}$. If the sum of all elements in the 3rd row of $A^2$ is $\\alpha + \\beta\\sqrt{2}$ ($\\alpha,\\beta\\in\\mathbb{Z}$), find $\\alpha + \\beta$.",
      "a": "**Answer: $224$**\n- Notice $a_{ij} = u_i u_j$ where $u_k = (\\sqrt{2})^k$, so $A = \\vec{u}\\vec{u}^T$ (rank-1!).\n- Hence $A^2 = (\\vec{u}^T\\vec{u})A = (2 + 4 + 8)A = 14A$.\n- Row 3 of $A^2$ is $14\\big((\\sqrt{2})^4,\\; (\\sqrt{2})^5,\\; (\\sqrt{2})^6\\big) = 14(4,\\; 4\\sqrt{2},\\; 8)$.\n- Sum $= 56 + 56\\sqrt{2} + 112 = 168 + 56\\sqrt{2} \\implies \\alpha + \\beta = 168 + 56 = 224$.",
      "trap": "Recognizing $a_{ij} = u_i v_j \\implies A = \\vec{u}\\vec{v}^T$ gives $A^2 = (\\vec{v}^T\\vec{u})A$ in one line!",
      "id": "math-09-102"
    },
    {
      "type": "problem",
      "subtopic": "3.7",
      "q": "If $A$ is a $3\\times 3$ real matrix such that $\\operatorname{tr}(A^T A) = 0$, what can you conclude about $A$?",
      "a": "**Answer: $A = O$ (the zero matrix)**\n- $\\operatorname{tr}(A^T A) = \\sum_{i=1}^3\\sum_{j=1}^3 a_{ij}^2 = 0$.\n- Since every $a_{ij} \\in \\mathbb{R}$, $a_{ij}^2 \\ge 0$, forcing $a_{ij} = 0$ for all $i, j$.",
      "trap": "This holds only for **real** matrices! For complex entries, $\\operatorname{tr}(A^T A) = 0$ does not force $A = O$ (e.g. $A = \\begin{pmatrix}1&i\\\\0&0\\end{pmatrix}$).",
      "id": "math-09-103"
    },
    {
      "type": "problem",
      "subtopic": "3.7",
      "q": "Let $A = \\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ and $B$ be a $2\\times 2$ matrix with $B = (I + A)^{-1}$, $C = I - A$. Does $BC = CB$? Explain why.",
      "a": "**Answer: Yes, $BC = CB$**\n- Both $B = (I+A)^{-1}$ and $C = I - A$ are functions (rational/polynomial expressions) of the **same single matrix $A$**.\n- Specifically, $(I+A)(I-A) = I - A^2 = (I-A)(I+A)$, so left- and right-multiplying by $(I+A)^{-1}$ gives $(I-A)(I+A)^{-1} = (I+A)^{-1}(I-A)$, i.e. $CB = BC$.",
      "trap": "This exact observation solved JEE Main 2026 (28 Jan S1) in 15 seconds!",
      "id": "math-09-104"
    },
    {
      "type": "formula",
      "subtopic": "3.8",
      "q": "Write the determinant formulas for the **area of a triangle** with vertices $(x_1,y_1), (x_2,y_2), (x_3,y_3)$ and the **condition of collinearity** (NCERT §4.3).",
      "a": "$$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix}x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1\\end{vmatrix}\\right|$$\n- **Collinearity:** Three points are collinear $\\iff \\begin{vmatrix}x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1\\end{vmatrix} = 0$.\n- **Area is always non-negative:** Take the absolute value of the determinant.",
      "trap": "Do NOT confuse $|A|$ (determinant, can be negative) with the outer modulus bars around $\\Delta$ (area, always $\\ge 0$).",
      "id": "math-09-105"
    },
    {
      "type": "exception",
      "subtopic": "3.8",
      "q": "What is the #1 **NCERT Ex. 4.2 trap** when a problem gives you the area of a triangle and asks for an unknown coordinate $k$?",
      "a": "You MUST use **BOTH $+\\Delta$ and $-\\Delta$** for the signed determinant!\n$$\\frac{1}{2}\\begin{vmatrix}x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1\\end{vmatrix} = \\pm \\text{Area}$$\nTaking only $+\\text{Area}$ misses the second valid value of $k$ (representing the triangle on the opposite side of the base).",
      "trap": "Every single JEE/board question with given area expects BOTH roots unless restricted (e.g. $k > 0$).",
      "id": "math-09-106"
    },
    {
      "type": "formula",
      "subtopic": "3.8",
      "q": "Write the **determinant equation of the straight line** passing through two distinct points $(x_1,y_1)$ and $(x_2,y_2)$ (NCERT §4.3).",
      "a": "$$\\begin{vmatrix}x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1\\end{vmatrix} = 0$$\nDerived directly from the collinearity condition (area of $\\triangle P P_1 P_2 = 0$).",
      "trap": "Useful when quickly writing the line equation without worrying about vertical lines ($x_1 = x_2$, where slope is undefined).",
      "id": "math-09-107"
    },
    {
      "type": "problem",
      "subtopic": "3.8",
      "q": "**NCERT Worked Problem:** Find all values of $k$ if the area of the triangle with vertices $(k, 0), (6, 0), (0, 3)$ is $9\\text{ sq. units}$.",
      "a": "**Answer: $k = 0$ or $k = 12$**\n- Determinant: $\\begin{vmatrix}k&0&1\\\\6&0&1\\\\0&3&1\\end{vmatrix} = -3(k - 6) = 18 - 3k$.\n- Set $\\frac{1}{2}|18 - 3k| = 9 \\implies |18 - 3k| = 18$.\n- Case 1: $18 - 3k = 18 \\implies k = 0$.\n- Case 2: $18 - 3k = -18 \\implies k = 12$.",
      "trap": "Dropping the negative case loses $k = 12$.",
      "id": "math-09-108"
    },
    {
      "type": "problem",
      "subtopic": "3.8",
      "q": "**NCERT Exemplar Ch. 4 (Q15):** Show that the points $(a+5, a-4)$, $(a-2, a+3)$, and $(a, a)$ are **never collinear** for any $a \\in \\mathbb{R}$.",
      "a": "**Answer: Never collinear (constant area $= \\frac{7}{2}$)**\n- Form $D = \\begin{vmatrix}a+5 & a-4 & 1 \\\\ a-2 & a+3 & 1 \\\\ a & a & 1\\end{vmatrix}$.\n- Apply $R_1 \\to R_1 - R_3$ and $R_2 \\to R_2 - R_3$: $D = \\begin{vmatrix}5 & -4 & 0 \\\\ -2 & 3 & 0 \\\\ a & a & 1\\end{vmatrix}$.\n- Expand along $C_3$: $D = 5(3) - (-4)(-2) = 15 - 8 = 7 \\ne 0$ (independent of $a$).\n- Since area $= \\frac{7}{2} > 0$ for all $a \\in \\mathbb{R}$, the three points are never collinear.",
      "trap": "Always subtract one row from the other two to kill the parameter $a$ instantly!",
      "id": "math-09-109"
    },
    {
      "type": "problem",
      "subtopic": "3.8",
      "q": "**NCERT Exemplar Ch. 4 (Q11):** If $(x_1,y_1), (x_2,y_2), (x_3,y_3)$ are the vertices of an **equilateral triangle** of side $a$, find $\\begin{vmatrix}x_1 & y_1 & 2 \\\\ x_2 & y_2 & 2 \\\\ x_3 & y_3 & 2\\end{vmatrix}^2$.",
      "a": "**Answer: $3a^4$**\n- Pull $2$ out of $C_3$: $D = 2\\begin{vmatrix}x_1&y_1&1\\\\x_2&y_2&1\\\\x_3&y_3&1\\end{vmatrix} = 2(\\pm 2\\Delta) = \\pm 4\\Delta$.\n- For an equilateral triangle of side $a$, $\\Delta = \\frac{\\sqrt{3}}{4}a^2$.\n- Therefore $D^2 = 16\\Delta^2 = 16 \\cdot \\frac{3}{16}a^4 = 3a^4$.",
      "trap": "Watch the $2$ in the third column! With $1$s in $C_3$, the square is $\\frac{3}{4}a^4$; with $2$s, multiply by $2^2 = 4$ to get $3a^4$.",
      "id": "math-09-110"
    }
  ]
});
