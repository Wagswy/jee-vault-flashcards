// JEE Vault v3 — Mathematics: Three-Dimensional Geometry (105 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "math-26",
  "subject": "Mathematics",
  "name": "Three-Dimensional Geometry",
  "class": "12",
  "section": "Vectors & 3D",
  "priority": "High",
  "weightage": 7.3,
  "upgraded": true,
  "books": "Rationalised NCERT Class 12 Ch. 11 -> NCERT Exemplar Ch. 11 -> 2024-2026 JEE Main PYQs",
  "strategy": "#2 overall (#1 Maths) JEE Main unit (1.8 Q/paper across all 58/58 shifts in 2024-2026). Planes are REMOVED — master Skew/Parallel Shortest Distance (38.5%), Foot/Image in Line (34%), Intersection/Coplanarity (18.5%), and DCs/DRs (9%).",
  "cards": [
    {
      "id": "math-26-001",
      "type": "diagram",
      "subtopic": "2.1",
      "q": "State the vector formula for the **shortest distance ($d$)** between two skew lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$, and explain its geometric meaning.",
      "a": "$$d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$$\n- $\\vec{a}_1, \\vec{a}_2$: position vectors of fixed points on $L_1, L_2$.\n- $\\vec{b}_1, \\vec{b}_2$: direction vectors ($\\vec{b}_1 \\times \\vec{b}_2 \\ne \\vec{0}$).\n- **Geometric meaning:** The projection length of $\\vec{a}_2 - \\vec{a}_1$ along the common perpendicular unit vector $\\frac{\\vec{b}_1 \\times \\vec{b}_2}{|\\vec{b}_1 \\times \\vec{b}_2|}$.",
      "trap": "Validity: Requires non-parallel lines ($\\vec{b}_1 \\times \\vec{b}_2 \\ne \\vec{0}$). If $L_1 \\parallel L_2$, this formula gives $0/0$!",
      "diagramSvg": "<svg viewBox=\"0 0 420 175\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"210\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Shortest Distance Between Two Skew Lines (L1 &amp; L2)</text>\n  <!-- Upper plane hint -->\n  <polygon points=\"45,58 310,36 375,68 110,90\" fill=\"#8b5cf6\" fill-opacity=\"0.08\" stroke=\"#475569\" stroke-dasharray=\"3 2\"/>\n  <!-- Lower plane hint -->\n  <polygon points=\"45,126 310,104 375,136 110,158\" fill=\"#38bdf8\" fill-opacity=\"0.08\" stroke=\"#475569\" stroke-dasharray=\"3 2\"/>\n  <!-- Line L1 -->\n  <line x1=\"70\" y1=\"74\" x2=\"345\" y2=\"50\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>\n  <text x=\"355\" y=\"52\" fill=\"#c4b5fd\" font-size=\"10\" font-weight=\"700\">L1 (b1)</text>\n  <!-- Line L2 -->\n  <line x1=\"85\" y1=\"114\" x2=\"335\" y2=\"148\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/>\n  <text x=\"345\" y=\"152\" fill=\"#7dd3fc\" font-size=\"10\" font-weight=\"700\">L2 (b2)</text>\n  <!-- Shortest distance segment PQ -->\n  <line x1=\"205\" y1=\"62\" x2=\"205\" y2=\"130\" stroke=\"#10b981\" stroke-width=\"2.5\"/>\n  <circle cx=\"205\" cy=\"62\" r=\"4\" fill=\"#10b981\"/>\n  <circle cx=\"205\" cy=\"130\" r=\"4\" fill=\"#10b981\"/>\n  <!-- Right angle boxes -->\n  <polyline points=\"205,72 215,71 215,61\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.3\"/>\n  <polyline points=\"205,120 215,121 215,131\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.3\"/>\n  <text x=\"192\" y=\"56\" fill=\"#f8fafc\" font-size=\"10\" font-weight=\"700\">P</text>\n  <text x=\"192\" y=\"144\" fill=\"#f8fafc\" font-size=\"10\" font-weight=\"700\">Q</text>\n  <text x=\"262\" y=\"99\" fill=\"#34d399\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">d ∥ (b1 × b2)</text>\n  <text x=\"210\" y=\"168\" fill=\"#94a3b8\" font-size=\"8.8\" text-anchor=\"middle\">d = |(a2 − a1) · (b1 × b2)| / |b1 × b2|  (0 iff coplanar &amp; intersecting)</text>\n</svg>"
    },
    {
      "id": "math-26-002",
      "type": "formula",
      "subtopic": "2.1",
      "q": "Write the **Cartesian determinant formula** for the shortest distance between $\\frac{x-x_1}{a_1}=\\frac{y-y_1}{b_1}=\\frac{z-z_1}{c_1}$ and $\\frac{x-x_2}{a_2}=\\frac{y-y_2}{b_2}=\\frac{z-z_2}{c_2}$.",
      "a": "$$d = \\frac{\\left|\\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix}\\right|}{\\sqrt{(b_1c_2-b_2c_1)^2 + (c_1a_2-c_2a_1)^2 + (a_1b_2-a_2b_1)^2}}$$\n**Shortcut:** The denominator is simply $|\\vec{b}_1 \\times \\vec{b}_2|$ and the numerator is $|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|$.",
      "trap": "ALWAYS verify that coefficients of $x, y, z$ in the numerators are $+1$ before reading $(x_i,y_i,z_i)$ and $(a_i,b_i,c_i)$!"
    },
    {
      "id": "math-26-003",
      "type": "formula",
      "subtopic": "2.1",
      "q": "Write the formula for the **distance between two parallel lines** $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}$.",
      "a": "$$d_{\\parallel} = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$$\nEquivalently, using Pythagoras with $\\vec{u} = \\vec{a}_2 - \\vec{a}_1$:\n$$d_{\\parallel}^2 = |\\vec{u}|^2 - \\frac{(\\vec{u}\\cdot\\vec{b})^2}{|\\vec{b}|^2}$$",
      "trap": "Never plug proportional direction vectors into the skew-line formula — check $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$ FIRST!"
    },
    {
      "id": "math-26-004",
      "type": "concept",
      "subtopic": "2.1",
      "q": "Define **Skew Lines** and classify all four possible relative positions of two lines in 3D space.",
      "a": "**Skew lines** are **non-coplanar** lines in 3D space — they are neither parallel nor intersecting ($d > 0$).\n\n**All 4 cases in 3D:**\n1. **Coincident:** $\\vec{b}_1 \\parallel \\vec{b}_2$ and $d_{\\parallel} = 0$.\n2. **Parallel (distinct):** $\\vec{b}_1 \\parallel \\vec{b}_2$ and $d_{\\parallel} > 0$ (coplanar).\n3. **Intersecting:** $\\vec{b}_1 \\nparallel \\vec{b}_2$ and $[\\vec{a}_2-\\vec{a}_1\\;\\vec{b}_1\\;\\vec{b}_2] = 0$ (coplanar, $d = 0$).\n4. **Skew:** $\\vec{b}_1 \\nparallel \\vec{b}_2$ and $[\\vec{a}_2-\\vec{a}_1\\;\\vec{b}_1\\;\\vec{b}_2] \\ne 0$ (non-coplanar, $d > 0$).",
      "trap": "In 2D, non-parallel lines ALWAYS intersect; in 3D, non-parallel lines are usually **skew** unless their box product is zero!"
    },
    {
      "id": "math-26-005",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between $L_1: \\vec{r} = (\\hat{i}+\\hat{j}+\\hat{k}) + \\lambda(\\hat{i}+2\\hat{j}+2\\hat{k})$ and $L_2: \\vec{r} = (2\\hat{i}+3\\hat{j}+4\\hat{k}) + \\mu(2\\hat{i}+3\\hat{j}+6\\hat{k})$ (NCERT Worked Example).",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (1, 2, 3)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (1,2,2)\\times(2,3,6) = (12-6,\\; -(6-4),\\; 3-4) = (6, -2, -1)$.\n3. $|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{36 + 4 + 1} = \\sqrt{41}$.\n4. $(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2) = 1(6) + 2(-2) + 3(-1) = -1$.\n$$d = \\frac{|-1|}{\\sqrt{41}} = \\frac{1}{\\sqrt{41}}$$",
      "trap": "Double-check the middle $\\hat{j}$ component of the cross product: $-(a_1c_2 - c_1a_2) = -(6-4) = -2$."
    },
    {
      "id": "math-26-006",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between $L_1$ through $(7,6,2)$ parallel to $(-3,2,4)$ and $L_2$ through $(5,3,4)$ parallel to $(2,1,3)$ (JEE Main).",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (-2, -3, 2)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (-3,2,4)\\times(2,1,3) = (6-4,\\; -(-9-8),\\; -3-4) = (2, 17, -7)$.\n3. $|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{4 + 289 + 49} = \\sqrt{342} = 3\\sqrt{38}$.\n4. $(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2) = -4 - 51 - 14 = -69$.\n$$d = \\frac{69}{3\\sqrt{38}} = \\frac{23}{\\sqrt{38}}$$",
      "trap": "Always factor out perfect squares from the surd ($342 = 9 \\times 38$) so common factors cancel with the numerator!"
    },
    {
      "id": "math-26-007",
      "type": "problem",
      "subtopic": "2.1",
      "q": "If the shortest distance between $\\frac{x-3}{3} = \\frac{y-\\alpha}{-1} = \\frac{z-3}{1}$ and $\\frac{x+3}{-3} = \\frac{y+7}{2} = \\frac{z-\\beta}{4}$ is $3\\sqrt{30}$, find the positive value of $5\\alpha + \\beta$ (JEE Main).",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (-6, -7-\\alpha, \\beta-3)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (3,-1,1)\\times(-3,2,4) = (-6, -15, 3)$, $|\\vec{b}_1\\times\\vec{b}_2| = \\sqrt{270} = 3\\sqrt{30}$.\n3. Dot product: $(-6)(-6) + (-7-\\alpha)(-15) + (\\beta-3)(3) = 132 + 15\\alpha + 3\\beta$.\n4. $\\frac{|132 + 15\\alpha + 3\\beta|}{3\\sqrt{30}} = 3\\sqrt{30} \\implies |132 + 3(5\\alpha+\\beta)| = 270$.\n5. Positive branch: $132 + 3(5\\alpha+\\beta) = 270 \\implies 3(5\\alpha+\\beta) = 138 \\implies \\mathbf{5\\alpha + \\beta = 46}$.",
      "trap": "Notice $\\alpha$ and $\\beta$ appear directly as $3(5\\alpha+\\beta)$ — you never need $\\alpha$ and $\\beta$ separately! Always check BOTH $\\pm$ branches ($46$ and $-134$)."
    },
    {
      "id": "math-26-008",
      "type": "problem",
      "subtopic": "2.1",
      "q": "If the shortest distance between $\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z-3}{4}$ and $\\frac{x}{1} = \\frac{y}{\\alpha} = \\frac{z-5}{1}$ is $\\frac{5}{\\sqrt{6}}$, find the sum of all possible values of $\\alpha$ (JEE Main).",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (-1, -2, 2)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (2,3,4)\\times(1,\\alpha,1) = (3-4\\alpha,\\; 2,\\; 2\\alpha-3)$.\n3. Numerator $= -(3-4\\alpha) - 4 + 2(2\\alpha-3) = 8\\alpha - 13$.\n4. $|\\vec{b}_1\\times\\vec{b}_2|^2 = (3-4\\alpha)^2 + 4 + (2\\alpha-3)^2 = 20\\alpha^2 - 36\\alpha + 22$.\n5. Squaring $d = \\frac{5}{\\sqrt{6}}$: $6(8\\alpha-13)^2 = 25(20\\alpha^2-36\\alpha+22)$\n$$116\\alpha^2 + 348\\alpha - 464 = 0 \\implies \\alpha^2 + 3\\alpha - 4 = 0$$\nSum of roots (Vieta) $= -3$ (roots $1, -4$).",
      "trap": "When the unknown sits inside $\\vec{b}_2$, **square both sides** instead of splitting $|\\cdot|$ into cases, then read $-b/a$ via Vieta!"
    },
    {
      "id": "math-26-009",
      "type": "problem",
      "subtopic": "2.1",
      "q": "If the square of the shortest distance between $\\frac{x-2}{1} = \\frac{y-1}{2} = \\frac{z+3}{-3}$ and $\\frac{x+1}{2} = \\frac{y+3}{4} = \\frac{z+5}{-5}$ is $\\frac{m}{n}$ (coprime), find $m + n$ (JEE Main).",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (-3, -4, -2)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (1,2,-3)\\times(2,4,-5) = (-10+12,\\; -(-5+6),\\; 4-4) = (2, -1, 0)$.\n3. $|\\vec{b}_1\\times\\vec{b}_2|^2 = 4 + 1 + 0 = 5$.\n4. Numerator $= (-3)(2) + (-4)(-1) + (-2)(0) = -2$.\n5. $d^2 = \\frac{(-2)^2}{5} = \\frac{4}{5} \\implies m = 4, n = 5 \\implies \\mathbf{m + n = 9}$.",
      "trap": "When $d^2$ is asked, never take a square root — keep everything as exact integers!"
    },
    {
      "id": "math-26-010",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between $\\frac{x-3}{2} = \\frac{y+15}{-7} = \\frac{z-9}{5}$ and $\\frac{x+1}{2} = \\frac{y-1}{1} = \\frac{z-9}{-3}$ (JEE Main).",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (-1-3,\\; 1-(-15),\\; 9-9) = (-4, 16, 0)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (2,-7,5)\\times(2,1,-3) = (16, 16, 16) = 16(1,1,1)$.\n3. Cancel the common scalar $16$ immediately! Unit direction $\\frac{(1,1,1)}{\\sqrt{3}}$:\n$$d = \\frac{|(-4)(1) + (16)(1) + 0|}{\\sqrt{3}} = \\frac{12}{\\sqrt{3}} = 4\\sqrt{3}$$",
      "trap": "Always factor out a common scalar $k$ from $\\vec{b}_1\\times\\vec{b}_2$ BEFORE dotting — it cancels from numerator and denominator!"
    },
    {
      "id": "math-26-011",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between $L_1: \\vec{r} = (\\hat{i}+2\\hat{j}+\\hat{k}) + \\lambda(\\hat{i}-\\hat{j}+\\hat{k})$ and $L_2: \\vec{r} = (2\\hat{i}-\\hat{j}-\\hat{k}) + \\mu(2\\hat{i}+\\hat{j}+2\\hat{k})$ (NCERT Ex. 11.2).",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (1, -3, -2)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (1,-1,1)\\times(2,1,2) = (-2-1,\\; -(2-2),\\; 1+2) = (-3, 0, 3) = 3(-1, 0, 1)$.\n3. Cancel the factor $3$: unit normal $\\frac{(-1,0,1)}{\\sqrt{2}}$.\n$$d = \\frac{|(1)(-1) + (-3)(0) + (-2)(1)|}{\\sqrt{2}} = \\frac{3}{\\sqrt{2}} = \\frac{3\\sqrt{2}}{2}$$",
      "trap": "Always factor out the $3$ from $(-3,0,3)$ before computing the dot product!"
    },
    {
      "id": "math-26-012",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the distance between the parallel lines $\\vec{r} = (\\hat{i}+2\\hat{j}-4\\hat{k}) + \\lambda(2\\hat{i}+3\\hat{j}+6\\hat{k})$ and $\\vec{r} = (3\\hat{i}+3\\hat{j}-5\\hat{k}) + \\mu(2\\hat{i}+3\\hat{j}+6\\hat{k})$ (NCERT).",
      "a": "1. Same direction vector $\\vec{b} = (2, 3, 6) \\implies |\\vec{b}| = \\sqrt{4+9+36} = 7$.\n2. $\\vec{a}_2 - \\vec{a}_1 = (2, 1, -1)$.\n3. $(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b} = (2,1,-1)\\times(2,3,6) = (6+3,\\; -(12+2),\\; 6-2) = (9, -14, 4)$.\n4. $|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}| = \\sqrt{81 + 196 + 16} = \\sqrt{293}$.\n$$d = \\frac{\\sqrt{293}}{7}$$",
      "trap": "Watch for disguised parallel lines like $\\vec{b}_1 = (2,3,6)$ and $\\vec{b}_2 = (-4,-6,-12)$ — they are still parallel!"
    },
    {
      "id": "math-26-013",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between a **body diagonal** and a **skew edge** of a cube of side $a$.",
      "a": "Place cube vertices at $(0,0,0)$ to $(a,a,a)$.\n- Body diagonal $L_1$: through $(0,0,0)$ with $\\vec{b}_1 = (1,1,1)$.\n- Skew edge $L_2$: through $(a,0,0)$ parallel to $y$-axis, $\\vec{b}_2 = (0,1,0)$.\n1. $\\vec{a}_2 - \\vec{a}_1 = (a, 0, 0)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (1,1,1)\\times(0,1,0) = (-1, 0, 1)$, $|\\vec{b}_1\\times\\vec{b}_2| = \\sqrt{2}$.\n$$d = \\frac{|(a,0,0)\\cdot(-1,0,1)|}{\\sqrt{2}} = \\frac{a}{\\sqrt{2}}$$",
      "trap": "Memorise this high-yield JEE shortcut: SD(body diagonal, skew edge) $= \\frac{a}{\\sqrt{2}}$!"
    },
    {
      "id": "math-26-014",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between **two skew face diagonals** on adjacent faces of a cube of side $a$ (joining $(0,0,0)\\to(a,a,0)$ and $(a,0,0)\\to(a,a,a)$).",
      "a": "Take two skew face diagonals on adjacent faces:\n- $L_1$: $(0,0,0)\\to(a,a,0)$, so $\\vec{a}_1=(0,0,0), \\vec{b}_1=(1,1,0)$.\n- $L_2$: $(a,0,0)\\to(a,a,a)$, so $\\vec{a}_2=(a,0,0), \\vec{b}_2=(0,1,1)$.\n1. $\\vec{a}_2-\\vec{a}_1 = (a,0,0)$.\n2. $\\vec{b}_1\\times\\vec{b}_2 = (1,1,0)\\times(0,1,1) = (1,-1,1)$, $|\\vec{b}_1\\times\\vec{b}_2|=\\sqrt{3}$.\n$$d = \\frac{|(a,0,0)\\cdot(1,-1,1)|}{\\sqrt{3}} = \\frac{a}{\\sqrt{3}}$$",
      "trap": "Two skew face diagonals on adjacent faces have SD $= \\frac{a}{\\sqrt{3}}$; two perpendicular skew face diagonals on opposite faces have SD $= a$!"
    },
    {
      "id": "math-26-015",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between the lines $\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z-3}{4}$ and $\\frac{x-2}{3} = \\frac{y-4}{4} = \\frac{z-5}{5}$.",
      "a": "1. $\\vec{a}_2 - \\vec{a}_1 = (1, 2, 2)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (2,3,4)\\times(3,4,5) = (15-16,\\; -(10-12),\\; 8-9) = (-1, 2, -1)$.\n3. $|\\vec{b}_1\\times\\vec{b}_2| = \\sqrt{1+4+1} = \\sqrt{6}$.\n4. Numerator $= (1)(-1) + (2)(2) + (2)(-1) = 1$.\n$$d = \\frac{1}{\\sqrt{6}}$$",
      "trap": "Whenever $\\vec{b}_1 = (k, k+1, k+2)$ and $\\vec{b}_2 = (m, m+1, m+2)$ are in AP with step 1, $\\vec{b}_1\\times\\vec{b}_2$ is ALWAYS parallel to $(1, -2, 1)$!"
    },
    {
      "id": "math-26-016",
      "type": "trap",
      "subtopic": "2.1",
      "q": "A student computes the shortest distance between $\\frac{x-1}{1} = \\frac{y-2}{-2} = \\frac{z-3}{3}$ and $\\frac{x+1}{-2} = \\frac{y-1}{4} = \\frac{z}{-6}$ using the skew-line formula and gets $0/0$. What went wrong and what is the true distance?",
      "a": "Notice $\\vec{b}_2 = (-2, 4, -6) = -2(1, -2, 3) = -2\\vec{b}_1 \\implies$ the lines are **PARALLEL**, not skew!\n\nUse $\\vec{b} = (1,-2,3)$ ($|\\vec{b}| = \\sqrt{14}$) and $\\vec{a}_2 - \\vec{a}_1 = (-2, -1, -3)$:\n$$(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b} = (-2,-1,-3)\\times(1,-2,3) = (-9, 3, 5)$$\n$$d = \\frac{\\sqrt{81+9+25}}{\\sqrt{14}} = \\sqrt{\\frac{115}{14}}$$",
      "trap": "Always check if $\\vec{b}_2 = k\\vec{b}_1$ (even with negative $k$!) before applying the skew-line formula."
    },
    {
      "id": "math-26-017",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between the $z$-axis and the line $\\frac{x-2}{1} = \\frac{y-3}{2} = \\frac{z-4}{3}$.",
      "a": "The $z$-axis is $\\vec{a}_1 = (0,0,0), \\vec{b}_1 = (0,0,1)$. Given line: $\\vec{a}_2 = (2,3,4), \\vec{b}_2 = (1,2,3)$.\n1. $\\vec{b}_1 \\times \\vec{b}_2 = (0,0,1)\\times(1,2,3) = (-2, 1, 0)$, $|\\vec{b}_1\\times\\vec{b}_2| = \\sqrt{5}$.\n2. Numerator $= |(2)(-2) + (3)(1) + (4)(0)| = |-1| = 1$.\n$$d = \\frac{1}{\\sqrt{5}}$$",
      "trap": "**Fastest shortcut:** The shortest distance from the $z$-axis to a 3D line equals the 2D perpendicular distance from $(0,0)$ to the line's projection in the $xy$-plane: $\\frac{x-2}{1}=\\frac{y-3}{2} \\iff 2x-y-1=0 \\implies d = \\frac{|-1|}{\\sqrt{5}}$!"
    },
    {
      "id": "math-26-018",
      "type": "concept",
      "subtopic": "2.1",
      "q": "How do you find the **endpoints $P(\\lambda)$ and $Q(\\mu)$** of the shortest-distance segment between two skew lines $L_1$ and $L_2$?",
      "a": "1. Write general points $P(\\lambda) = \\vec{a}_1 + \\lambda\\vec{b}_1$ on $L_1$ and $Q(\\mu) = \\vec{a}_2 + \\mu\\vec{b}_2$ on $L_2$.\n2. Form $\\overrightarrow{PQ} = Q(\\mu) - P(\\lambda)$.\n3. Enforce perpendicularity to BOTH lines:\n$$\\overrightarrow{PQ}\\cdot\\vec{b}_1 = 0 \\quad \\text{and} \\quad \\overrightarrow{PQ}\\cdot\\vec{b}_2 = 0$$\n4. Solve the $2\\times 2$ linear system for $(\\lambda, \\mu)$ to get exact points $P, Q$ and $d = |\\overrightarrow{PQ}|$.",
      "trap": "Use this method whenever the question asks for the **feet** $P, Q$, the **midpoint** of the shortest-distance segment, or the **equation of the line of shortest distance**!"
    },
    {
      "id": "math-26-019",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the endpoints $P, Q$ of the shortest-distance segment between $L_1: \\frac{x}{1} = \\frac{y}{0} = \\frac{z}{0}$ ($x$-axis) and $L_2: \\frac{x-1}{0} = \\frac{y-2}{1} = \\frac{z-3}{1}$.",
      "a": "1. $P(\\lambda) = (\\lambda, 0, 0)$ with $\\vec{b}_1 = (1,0,0)$; $Q(\\mu) = (1, 2+\\mu, 3+\\mu)$ with $\\vec{b}_2 = (0,1,1)$.\n2. $\\overrightarrow{PQ} = (1-\\lambda,\\; 2+\\mu,\\; 3+\\mu)$.\n3. $\\overrightarrow{PQ}\\cdot\\vec{b}_1 = 0 \\implies 1 - \\lambda = 0 \\implies \\lambda = 1 \\implies P = (1, 0, 0)$.\n4. $\\overrightarrow{PQ}\\cdot\\vec{b}_2 = 0 \\implies (2+\\mu)+(3+\\mu) = 0 \\implies \\mu = -\\frac{5}{2} \\implies Q = \\left(1, -\\frac{1}{2}, \\frac{1}{2}\\right)$.\n5. $d = |\\overrightarrow{PQ}| = \\sqrt{0 + \\frac{1}{4} + \\frac{1}{4}} = \\frac{1}{\\sqrt{2}}$.",
      "trap": "Check: $\\overrightarrow{PQ} = (0, -\\frac{1}{2}, \\frac{1}{2})$ is perpendicular to both $(1,0,0)$ and $(0,1,1)$!"
    },
    {
      "id": "math-26-020",
      "type": "problem",
      "subtopic": "2.1",
      "q": "For what value of $k$ is the shortest distance between $\\frac{x-1}{1} = \\frac{y-2}{2} = \\frac{z-k}{3}$ and $\\frac{x-2}{2} = \\frac{y-3}{3} = \\frac{z-4}{4}$ equal to $0$?",
      "a": "Since $\\vec{b}_1 = (1,2,3) \\nparallel (2,3,4) = \\vec{b}_2$, $d = 0$ iff $[\\vec{a}_2-\\vec{a}_1\\;\\vec{b}_1\\;\\vec{b}_2] = 0$.\n1. $\\vec{a}_2 - \\vec{a}_1 = (1, 1, 4-k)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (-1, 2, -1)$.\n3. $(1)(-1) + (1)(2) + (4-k)(-1) = 0 \\implies 1 - 4 + k = 0 \\implies \\mathbf{k = 3}$.",
      "trap": "Zero shortest distance between non-parallel lines is the exact condition for **coplanar / intersecting lines**!"
    },
    {
      "id": "math-26-021",
      "type": "problem",
      "subtopic": "2.1",
      "q": "Find the shortest distance between the lines $\\vec{r} = (1-t)\\hat{i} + (t-2)\\hat{j} + (3-2t)\\hat{k}$ and $\\vec{r} = (s+1)\\hat{i} + (2s-1)\\hat{j} - (2s+1)\\hat{k}$ (NCERT).",
      "a": "Rewrite in standard $\\vec{a} + t\\vec{b}$ form:\n- $L_1: \\vec{a}_1 = (1,-2,3),\\; \\vec{b}_1 = (-1,1,-2)$.\n- $L_2: \\vec{a}_2 = (1,-1,-1),\\; \\vec{b}_2 = (1,2,-2)$.\n1. $\\vec{a}_2 - \\vec{a}_1 = (0, 1, -4)$.\n2. $\\vec{b}_1 \\times \\vec{b}_2 = (-2+4,\\; -(2+2),\\; -2-1) = (2, -4, -3)$, $|\\vec{b}_1\\times\\vec{b}_2| = \\sqrt{29}$.\n3. Numerator $= |0 - 4 + 12| = 8$.\n$$d = \\frac{8}{\\sqrt{29}}$$",
      "trap": "Careful with the minus sign on $-(2s+1)\\hat{k} = -1\\hat{k} - 2s\\hat{k}$!"
    },
    {
      "id": "math-26-022",
      "type": "trap",
      "subtopic": "2.1",
      "q": "Why does scaling a direction vector $\\vec{b}_1 \\to c\\vec{b}_1$ ($c \\ne 0$) NOT change the shortest distance formula?",
      "a": "Replacing $\\vec{b}_1$ with $c\\vec{b}_1$ multiplies BOTH the numerator $|(\\vec{a}_2-\\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|$ and the denominator $|\\vec{b}_1\\times\\vec{b}_2|$ by $|c|$, which **cancels identically**.\n\n**Exam shortcut:** Always clear fractions or divide out GCDs from $\\vec{b}_1$, $\\vec{b}_2$, and $\\vec{b}_1\\times\\vec{b}_2$ immediately to keep arithmetic tiny!",
      "trap": "You can scale $\\vec{b}_1$ or $\\vec{b}_2$ freely, but NEVER scale $\\vec{a}_2 - \\vec{a}_1$!"
    },
    {
      "id": "math-26-023",
      "type": "diagram",
      "subtopic": "2.2",
      "q": "State the 3-step parametric workflow to find the **foot of perpendicular ($M$)**, **perpendicular distance ($d$)**, and **mirror image ($P'$)** of point $P(\\alpha,\\beta,\\gamma)$ in line $L: \\frac{x-x_1}{a}=\\frac{y-y_1}{b}=\\frac{z-z_1}{c}$.",
      "a": "1. General point on $L$: $M(\\lambda) = (x_1+a\\lambda,\\; y_1+b\\lambda,\\; z_1+c\\lambda)$.\n2. Impose $\\overrightarrow{PM}\\cdot\\vec{b} = 0$ where $\\vec{b} = (a,b,c)$:\n$$\\lambda = -\\frac{a(x_1-\\alpha) + b(y_1-\\beta) + c(z_1-\\gamma)}{a^2 + b^2 + c^2}$$\n3. Plug $\\lambda$ into $M(\\lambda)$ for the **foot**; distance $d = |\\overrightarrow{PM}|$; **mirror image:**\n$$P' = 2M - P$$",
      "trap": "Never re-solve for $P'$ — since $M$ is the midpoint of $PP'$, $P' = 2M - P$ gives the image in 5 seconds!",
      "diagramSvg": "<svg viewBox=\"0 0 420 175\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"210\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Foot of Perpendicular (M) &amp; Mirror Image (P′) in Line L</text>\n  <!-- Line L -->\n  <line x1=\"40\" y1=\"92\" x2=\"380\" y2=\"92\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/>\n  <text x=\"368\" y=\"84\" fill=\"#c4b5fd\" font-size=\"10\" font-weight=\"700\">L (b)</text>\n  <!-- Point P, Foot M, Image P' -->\n  <line x1=\"210\" y1=\"40\" x2=\"210\" y2=\"144\" stroke=\"#10b981\" stroke-width=\"2\" stroke-dasharray=\"4 2\"/>\n  <polyline points=\"210,82 220,82 220,92\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <circle cx=\"210\" cy=\"40\" r=\"5\" fill=\"#f59e0b\"/>\n  <circle cx=\"210\" cy=\"92\" r=\"5\" fill=\"#10b981\"/>\n  <circle cx=\"210\" cy=\"144\" r=\"5\" fill=\"#38bdf8\"/>\n  <text x=\"224\" y=\"44\" fill=\"#fbbf24\" font-size=\"10.5\" font-weight=\"700\">P(α, β, γ)</text>\n  <text x=\"224\" y=\"108\" fill=\"#34d399\" font-size=\"10.5\" font-weight=\"700\">M(λ) — Foot (PM · b = 0)</text>\n  <text x=\"224\" y=\"148\" fill=\"#38bdf8\" font-size=\"10.5\" font-weight=\"700\">P′ = 2M − P (Image)</text>\n  <text x=\"165\" y=\"70\" fill=\"#cbd5e1\" font-size=\"9.5\">d = |PM|</text>\n  <text x=\"165\" y=\"122\" fill=\"#cbd5e1\" font-size=\"9.5\">d = |MP′|</text>\n  <text x=\"210\" y=\"168\" fill=\"#94a3b8\" font-size=\"8.8\" text-anchor=\"middle\">M is the exact midpoint of P and P′  ⇒  r_P′ = 2 r_M − r_P</text>\n</svg>"
    },
    {
      "id": "math-26-024",
      "type": "formula",
      "subtopic": "2.2",
      "q": "Write the **direct vector formula** for the perpendicular distance of a point $P(\\vec{p})$ from a line $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$ (without finding the foot).",
      "a": "$$d = \\frac{|(\\vec{p} - \\vec{a}) \\times \\vec{b}|}{|\\vec{b}|}$$\nOr via Pythagoras (often faster when $d^2$ is needed):\n$$d^2 = |\\vec{p} - \\vec{a}|^2 - \\left(\\frac{(\\vec{p}-\\vec{a})\\cdot\\vec{b}}{|\\vec{b}|}\\right)^2$$",
      "trap": "Use the direct formula when you ONLY need distance $d$; use the parametric $M(\\lambda)$ method when you need the foot or image!"
    },
    {
      "id": "math-26-025",
      "type": "problem",
      "subtopic": "2.2",
      "pyq": "JEE Main 4 Apr 2024 S2",
      "q": "Consider line $L$ passing through $P(1,2,1)$ and $Q(2,1,-1)$. If the mirror image of $A(2,2,2)$ in $L$ is $(\\alpha,\\beta,\\gamma)$, find $\\alpha + \\beta + 6\\gamma$.",
      "a": "1. Direction of $L$: $\\vec{d} = Q - P = (1, -1, -2)$, $|\\vec{d}|^2 = 6$.\n2. Foot $N = P + t\\vec{d}$: $(A - P)\\cdot\\vec{d} = t|\\vec{d}|^2$.\n   $A - P = (1, 0, 1) \\implies (A-P)\\cdot\\vec{d} = 1 + 0 - 2 = -1 \\implies t = -\\frac{1}{6}$.\n3. $N = \\left(1-\\frac{1}{6},\\; 2+\\frac{1}{6},\\; 1+\\frac{1}{3}\\right) = \\left(\\frac{5}{6}, \\frac{13}{6}, \\frac{4}{3}\\right)$.\n4. Image $(\\alpha,\\beta,\\gamma) = 2N - A = \\left(-\\frac{1}{3}, \\frac{7}{3}, \\frac{2}{3}\\right)$.\n$$\\alpha + \\beta + 6\\gamma = -\\frac{1}{3} + \\frac{7}{3} + 4 = 6$$",
      "trap": "Check $N$ is the midpoint: $\\frac{A + P'}{2} = \\left(\\frac{5}{6}, \\frac{13}{6}, \\frac{4}{3}\\right) = N$!"
    },
    {
      "id": "math-26-026",
      "type": "problem",
      "subtopic": "2.2",
      "pyq": "JEE Main 21 Jan 2026 S2",
      "q": "Line $L$ passes through $P(-3, 5, 2)$ and makes equal angles with the positive coordinate axes. If the distance of $L$ from $Q(-2, r, 1)$ is $\\sqrt{\\frac{14}{3}}$, find the sum of all possible values of $r$.",
      "a": "1. Equal angles with positive axes $\\implies \\vec{d} = (1, 1, 1)$, $|\\vec{d}|^2 = 3$.\n2. $\\overrightarrow{PQ} = (1, r-5, -1)$.\n3. $\\overrightarrow{PQ}\\times\\vec{d} = (r-5+1,\\; -1-1,\\; 1-r+5) = (r-4,\\; -2,\\; 6-r)$.\n4. $d^2 = \\frac{|\\overrightarrow{PQ}\\times\\vec{d}|^2}{3} = \\frac{14}{3} \\implies (r-4)^2 + 4 + (6-r)^2 = 14$.\n5. $2r^2 - 20r + 56 = 14 \\implies r^2 - 10r + 21 = 0$.\n**Sum of all values of $r$ = $10$** (roots $3, 7$).",
      "trap": "Don't solve for $r$ individually if only the sum is asked — Vieta gives $-(-10)/1 = 10$ immediately!"
    },
    {
      "id": "math-26-027",
      "type": "problem",
      "subtopic": "2.2",
      "pyq": "JEE Main 2 Apr 2026 S1",
      "q": "Line $L$ passes through $(1,1,1)$ and is perpendicular to both $2\\hat{i}+2\\hat{j}+\\hat{k}$ and $\\hat{i}+2\\hat{j}+2\\hat{k}$. If $P(a,b,c)$ is the foot of perpendicular from the origin on $L$, find $34(a+b+c)$.",
      "a": "1. $\\vec{d} = (2,2,1)\\times(1,2,2) = (4-2,\\; -(4-1),\\; 4-2) = (2, -3, 2)$, $|\\vec{d}|^2 = 17$.\n2. General point $P(\\lambda) = (1+2\\lambda,\\; 1-3\\lambda,\\; 1+2\\lambda)$.\n3. $\\overrightarrow{OP}\\cdot\\vec{d} = 0 \\implies 2(1+2\\lambda) - 3(1-3\\lambda) + 2(1+2\\lambda) = 0$.\n4. $17\\lambda + 1 = 0 \\implies \\lambda = -\\frac{1}{17}$.\n5. $a+b+c = 3 + (2-3+2)\\lambda = 3 + \\lambda = 3 - \\frac{1}{17} = \\frac{50}{17}$.\n$$34(a+b+c) = 34 \\times \\frac{50}{17} = 100$$",
      "trap": "Notice you don't even need $a, b, c$ individually — sum the coordinates parametrically: $a+b+c = 3 + \\lambda$!"
    },
    {
      "id": "math-26-028",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Find the foot of perpendicular and perpendicular distance from $P(2, 3, -8)$ to the line $\\frac{4-x}{2} = \\frac{y}{6} = \\frac{1-z}{3}$ (NCERT Exemplar).",
      "a": "1. Rewrite in standard form: $\\frac{x-4}{-2} = \\frac{y}{6} = \\frac{z-1}{-3} = \\lambda$.\n2. $M(\\lambda) = (4-2\\lambda,\\; 6\\lambda,\\; 1-3\\lambda)$; $\\overrightarrow{PM} = (2-2\\lambda,\\; 6\\lambda-3,\\; 9-3\\lambda)$.\n3. $\\overrightarrow{PM}\\cdot(-2,6,-3) = 0 \\implies -2(2-2\\lambda) + 6(6\\lambda-3) - 3(9-3\\lambda) = 0$.\n4. $49\\lambda - 49 = 0 \\implies \\lambda = 1 \\implies M = (2, 6, -2)$.\n5. Distance $PM = \\sqrt{0^2 + 3^2 + 6^2} = \\sqrt{45} = 3\\sqrt{5}$.",
      "trap": "Notice $\\frac{4-x}{2}$ has DR $-2$ (NOT $+2$) and $\\frac{1-z}{3}$ has DR $-3$ (NOT $+3$)!"
    },
    {
      "id": "math-26-029",
      "type": "problem",
      "subtopic": "2.2",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "Let $P = (10,-2,-1)$ and $Q$ be the foot of perpendicular from $R(1,7,6)$ on the line through $(2,-5,11)$ and $(-6,7,-5)$. Find the length $PQ$.",
      "a": "1. Direction of line: $(-8, 12, -16) \\parallel (2, -3, 4)$ (divide by $-4$!).\n2. $Q(\\lambda) = (2+2\\lambda,\\; -5-3\\lambda,\\; 11+4\\lambda)$.\n3. $\\overrightarrow{RQ} = (1+2\\lambda,\\; -12-3\\lambda,\\; 5+4\\lambda)$.\n4. $\\overrightarrow{RQ}\\cdot(2,-3,4) = 0 \\implies 2+4\\lambda + 36+9\\lambda + 20+16\\lambda = 0 \\implies 29\\lambda = -58 \\implies \\lambda = -2$.\n5. $Q = (-2, 1, 3) \\implies PQ = \\sqrt{12^2 + (-3)^2 + (-4)^2} = \\sqrt{144+9+16} = \\mathbf{13}$.",
      "trap": "Dividing direction vector $(-8, 12, -16)$ by $-4$ to $(2,-3,4)$ cuts your arithmetic by 16×!"
    },
    {
      "id": "math-26-030",
      "type": "problem",
      "subtopic": "2.2",
      "pyq": "JEE Main 31 Jan 2024 S1",
      "q": "Let $Q$ and $R$ be the feet of perpendiculars from $P(a,a,a)$ on the lines $L_1: x=y, z=1$ and $L_2: x=-y, z=-1$ respectively. If $\\angle QPR = 90^\\circ$, find $12a^2$.",
      "a": "1. $L_1$: $(t, t, 1)$, $\\vec{b}_1 = (1,1,0)$. $\\overrightarrow{PQ}\\cdot\\vec{b}_1 = 0 \\implies (t-a)+(t-a)=0 \\implies t=a \\implies Q=(a,a,1)$.\n2. $L_2$: $(s, -s, -1)$, $\\vec{b}_2 = (1,-1,0)$. $\\overrightarrow{PR}\\cdot\\vec{b}_2 = 0 \\implies (s-a)-(-s-a)=0 \\implies 2s=0 \\implies s=0 \\implies R=(0,0,-1)$.\n3. $\\overrightarrow{PQ} = (0, 0, 1-a)$, $\\overrightarrow{PR} = (-a, -a, -1-a)$.\n4. $\\overrightarrow{PQ}\\cdot\\overrightarrow{PR} = 0 \\implies (1-a)(-1-a) = 0 \\implies a^2 - 1 = 0 \\implies a^2 = 1 \\implies \\mathbf{12a^2 = 12}$.",
      "trap": "Read $x=y, z=1$ cleanly as parametric $(t, t, 1)$ — no need for fractions!"
    },
    {
      "id": "math-26-031",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Find the mirror image of $P(1, 6, 3)$ in the line $\\frac{x}{1} = \\frac{y-1}{2} = \\frac{z-2}{3}$ (NCERT Misc.).",
      "a": "1. $M(\\lambda) = (\\lambda, 1+2\\lambda, 2+3\\lambda)$; $\\overrightarrow{PM} = (\\lambda-1, 2\\lambda-5, 3\\lambda-1)$.\n2. $\\overrightarrow{PM}\\cdot(1,2,3) = 0 \\implies (\\lambda-1) + 2(2\\lambda-5) + 3(3\\lambda-1) = 0 \\implies 14\\lambda = 14 \\implies \\lambda = 1$.\n3. Foot $M = (1, 3, 5)$.\n4. Image $P' = 2M - P = (2-1, 6-6, 10-3) = \\mathbf{(1, 0, 7)}$.",
      "trap": "Quick sanity check: $|PM| = \\sqrt{0+9+4}=\\sqrt{13}$ and $|P'M| = \\sqrt{0+9+4}=\\sqrt{13}$!"
    },
    {
      "id": "math-26-032",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Find the distance of point $P(3, -1, 11)$ from the line $\\frac{x}{2} = \\frac{y-2}{3} = \\frac{z-3}{4}$.",
      "a": "1. $M(\\lambda) = (2\\lambda, 2+3\\lambda, 3+4\\lambda)$; $\\overrightarrow{PM} = (2\\lambda-3, 3\\lambda+3, 4\\lambda-8)$.\n2. $\\overrightarrow{PM}\\cdot(2,3,4) = 0 \\implies 4\\lambda-6 + 9\\lambda+9 + 16\\lambda-32 = 0 \\implies 29\\lambda = 29 \\implies \\lambda = 1$.\n3. $M = (2, 5, 7) \\implies \\overrightarrow{PM} = (-1, 6, -4)$.\n$$d = \\sqrt{1 + 36 + 16} = \\sqrt{53}$$",
      "trap": "Cross-check: $(-1)(2) + (6)(3) + (-4)(4) = -2 + 18 - 16 = 0$."
    },
    {
      "id": "math-26-033",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Find the image of the point $P(1, 2, 3)$ in the $x$-axis, $y$-axis, and $z$-axis respectively.",
      "a": "- In **$x$-axis** (foot $(1,0,0)$): **$(1, -2, -3)$**\n- In **$y$-axis** (foot $(0,2,0)$): **$(-1, 2, -3)$**\n- In **$z$-axis** (foot $(0,0,3)$): **$(-1, -2, 3)$**\n\n**Rule:** Reflection in a coordinate axis keeps that axis's coordinate unchanged and **negates the other two**!",
      "trap": "Compare with reflection in a coordinate **plane**: in the $xy$-plane, only $z$ changes sign: $(1,2,-3)$."
    },
    {
      "id": "math-26-034",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Find the perpendicular distance of point $P(x_1, y_1, z_1)$ from the $x$-axis, $y$-axis, and $z$-axis.",
      "a": "- From $x$-axis: $\\sqrt{y_1^2 + z_1^2}$\n- From $y$-axis: $\\sqrt{x_1^2 + z_1^2}$\n- From $z$-axis: $\\sqrt{x_1^2 + y_1^2}$",
      "trap": "Distance from the $x$-axis does NOT involve $x_1$! (Students often confuse distance from $x$-axis with distance from $yz$-plane $= |x_1|$.)"
    },
    {
      "id": "math-26-035",
      "type": "concept",
      "subtopic": "2.2",
      "q": "How do you find the **reflection (image) of a line $L_1$** in another intersecting line $L_2$?",
      "a": "1. Find the **point of intersection** $I$ of $L_1$ and $L_2$ (this point stays fixed on the reflected line $L_1'$).\n2. Pick any other convenient point $P$ on $L_1$ and find its **mirror image $P'$** in $L_2$.\n3. The reflected line $L_1'$ is simply the line joining $I$ and $P'$.",
      "trap": "If $L_1 \\parallel L_2$, reflect any one point $P \\in L_1$ to $P'$ in $L_2$, and draw $L_1'$ through $P'$ with the same direction vector $\\vec{b}$!"
    },
    {
      "id": "math-26-036",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Points $A$ and $B$ lie on line $L: \\frac{x-1}{2} = \\frac{y+1}{1} = \\frac{z-2}{2}$, each at distance $5$ units from the foot of perpendicular $M$ drawn from $P(4, 1, 5)$ to $L$. Find the area of $\\triangle PAB$.",
      "a": "1. Compute altitude $h = |\\overrightarrow{PM}|$ directly via cross product:\n   $\\vec{p}-\\vec{a} = (4-1, 1-(-1), 5-2) = (3, 2, 3)$, $\\vec{b} = (2, 1, 2)$, $|\\vec{b}| = 3$.\n2. $(\\vec{p}-\\vec{a})\\times\\vec{b} = (4-3,\\; -(6-6),\\; 3-4) = (1, 0, -1) \\implies h = \\frac{\\sqrt{2}}{3}$.\n3. Base $AB = 5 + 5 = 10$ units (since $A, B$ are on opposite sides of $M$ at distance $5$).\n$$\\text{Area}(\\triangle PAB) = \\frac{1}{2} \\times AB \\times h = \\frac{1}{2} \\times 10 \\times \\frac{\\sqrt{2}}{3} = \\frac{5\\sqrt{2}}{3}$$",
      "trap": "You NEVER need the coordinates of $A, B$, or $M$! $\\text{Area} = \\frac{1}{2} \\cdot (2\\cdot 5) \\cdot h = 5h$ where $h = \\frac{|(\\vec{p}-\\vec{a})\\times\\vec{b}|}{|\\vec{b}|}$!"
    },
    {
      "id": "math-26-037",
      "type": "problem",
      "subtopic": "2.2",
      "pyq": "JEE Main 31 Jan 2024 S1",
      "q": "Find the distance of $Q(0,2,-2)$ from the line passing through $P(5,-4,3)$ and perpendicular to $\\vec{b}_1 = (2,3,5)$ and $\\vec{b}_2 = (-1,3,2)$.",
      "a": "1. Direction of line: $\\vec{d} = \\vec{b}_1\\times\\vec{b}_2 = (6-15,\\; -(4+5),\\; 6+3) = (-9, -9, 9) \\parallel (1, 1, -1)$, $|\\vec{d}| = \\sqrt{3}$.\n2. $\\overrightarrow{PQ} = Q - P = (-5, 6, -5)$.\n3. $\\overrightarrow{PQ}\\times\\vec{d} = (-5,6,-5)\\times(1,1,-1) = (-6+5,\\; -(5+5),\\; -5-6) = (-1, -10, -11)$.\n$$d = \\frac{\\sqrt{1 + 100 + 121}}{\\sqrt{3}} = \\sqrt{\\frac{222}{3}} = \\sqrt{74}$$",
      "trap": "Dividing $(-9,-9,9)$ by $-9$ to $(1,1,-1)$ makes the cross product trivial!"
    },
    {
      "id": "math-26-038",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Find the coordinates of the two points on the line $\\frac{x-1}{2} = \\frac{y+2}{1} = \\frac{z-3}{2}$ at a distance of $9$ units from $P(1,-2,3)$.",
      "a": "1. Direction vector $\\vec{b} = (2,1,2)$ has $|\\vec{b}| = \\sqrt{4+1+4} = 3$.\n2. Unit direction vector $\\hat{b} = \\left(\\frac{2}{3}, \\frac{1}{3}, \\frac{2}{3}\\right)$.\n3. Points at distance $r = \\pm 9$ from $P$:\n$$P \\pm 9\\hat{b} = (1,-2,3) \\pm (6, 3, 6) = (7, 1, 9) \\text{ and } (-5, -5, -3)$$",
      "trap": "Always convert $\\vec{b}$ to a **unit vector $\\hat{b}$** before adding $\\pm r\\hat{b}$!"
    },
    {
      "id": "math-26-039",
      "type": "problem",
      "subtopic": "2.2",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "Find the point $(\\alpha,\\beta,\\gamma)$ on the line passing through $P(1,-2,3)$ and $Q(5,-4,7)$ that is at a distance of $9$ units from $P$ and **farther from the origin**, then compute $\\alpha^2+\\beta^2+\\gamma^2$.",
      "a": "1. $\\overrightarrow{PQ} = (4, -2, 4) \\parallel (2, -1, 2)$, unit vector $\\hat{b} = \\left(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3}\\right)$.\n2. Two points at distance $9$ from $P$: $P \\pm 9\\hat{b} = (1,-2,3) \\pm (6,-3,6)$:\n   - $A = (7, -5, 9) \\implies |OA|^2 = 49 + 25 + 81 = 155$\n   - $B = (-5, 1, -3) \\implies |OB|^2 = 25 + 1 + 9 = 35$\n3. Farther from origin is $A(7,-5,9) \\implies \\mathbf{\\alpha^2 + \\beta^2 + \\gamma^2 = 155}$.",
      "trap": "Always check BOTH $+r$ and $-r$ points to see which is farther/nearer to the origin!"
    },
    {
      "id": "math-26-040",
      "type": "problem",
      "subtopic": "2.2",
      "q": "Find the distance from the origin $O(0,0,0)$ to the line $\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z-3}{6}$.",
      "a": "$\\vec{a} = (1,2,3)$, $\\vec{b} = (2,3,6)$, $|\\vec{b}| = \\sqrt{4+9+36} = 7$.\n$$\\vec{a}\\times\\vec{b} = (12-9,\\; -(6-6),\\; 3-4) = (3, 0, -1)$$\n$$d = \\frac{\\sqrt{9 + 0 + 1}}{7} = \\frac{\\sqrt{10}}{7}$$",
      "trap": "Distance from origin is simply $\\frac{|\\vec{a}\\times\\vec{b}|}{|\\vec{b}|}$."
    },
    {
      "id": "math-26-041",
      "type": "trap",
      "subtopic": "2.2",
      "q": "If $M$ is the foot of perpendicular from $P$ to line $L$, what is the locus of all points $X$ on $L$ such that $\\angle PXM$ is $45^\\circ$?",
      "a": "In right $\\triangle PMX$ ($\\angle PMX = 90^\\circ$), $\\tan 45^\\circ = \\frac{PM}{MX} = 1 \\implies MX = PM = d$.\n\nSo there are **exactly two points** on $L$: $X = M \\pm d\\,\\hat{b}$.",
      "trap": "Similarly, for an equilateral $\\triangle PAB$ with vertex $P$ and base $AB$ on $L$, half-base $MA = MB = \\frac{d}{\\sqrt{3}}$ and side $a = \\frac{2d}{\\sqrt{3}}$!"
    },
    {
      "id": "math-26-042",
      "type": "problem",
      "subtopic": "2.2",
      "q": "An equilateral triangle $PAB$ has vertex $P(1,2,3)$ and base $AB$ lying on a line $L$ at perpendicular distance $d = 3\\sqrt{3}$ from $P$. Find the area of $\\triangle PAB$.",
      "a": "For an equilateral triangle of altitude $h = d$:\n$$h = \\frac{\\sqrt{3}}{2}a \\implies a = \\frac{2h}{\\sqrt{3}}, \\qquad \\text{Area} = \\frac{h^2}{\\sqrt{3}}$$\nWith $h = 3\\sqrt{3}$:\n$$\\text{Area} = \\frac{(3\\sqrt{3})^2}{\\sqrt{3}} = \\frac{27}{\\sqrt{3}} = 9\\sqrt{3}$$",
      "trap": "Memorise $\\text{Area}_{\\text{equilateral}} = \\frac{h^2}{\\sqrt{3}}$ — saves 60 seconds in JEE 3D triangle questions!"
    },
    {
      "id": "math-26-043",
      "type": "concept",
      "subtopic": "2.3",
      "q": "State the exact 3-step procedure to test whether two 3D lines $L_1$ and $L_2$ **intersect** and find their intersection point.",
      "a": "1. Parameterise with **two DIFFERENT letters**: $P(\\lambda) = (x_1+a_1\\lambda, y_1+b_1\\lambda, z_1+c_1\\lambda)$ and $Q(\\mu) = (x_2+a_2\\mu, y_2+b_2\\mu, z_2+c_2\\mu)$.\n2. Solve any **two** coordinate equations (e.g., $x$ and $y$) for $(\\lambda, \\mu)$.\n3. **Substitute $(\\lambda, \\mu)$ into the third ($z$) equation:**\n   - If satisfied $\\implies$ lines **intersect** at $P(\\lambda)$.\n   - If not satisfied $\\implies$ lines are **skew** (no intersection).",
      "trap": "Never skip Step 3! Two non-parallel skew lines ALWAYS yield a unique $(\\lambda,\\mu)$ from $x$ and $y$, only failing in $z$."
    },
    {
      "id": "math-26-044",
      "type": "formula",
      "subtopic": "2.3",
      "q": "State the **coplanarity condition** for two lines $\\vec{r}=\\vec{a}_1+\\lambda\\vec{b}_1$ and $\\vec{r}=\\vec{a}_2+\\mu\\vec{b}_2$ (without using planes).",
      "a": "Two lines are **coplanar** iff they are either **parallel** ($\\vec{b}_1\\times\\vec{b}_2 = \\vec{0}$) OR **intersecting**, both of which satisfy the scalar triple product condition:\n$$[\\vec{a}_2 - \\vec{a}_1 \\quad \\vec{b}_1 \\quad \\vec{b}_2] = \\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} = 0$$",
      "trap": "Even though Planes are removed from JEE Main 2027, **coplanarity of two lines** is STILL tested directly via this determinant $= 0$!"
    },
    {
      "id": "math-26-045",
      "type": "problem",
      "subtopic": "2.3",
      "q": "Let $d$ be the distance of the point of intersection of $\\frac{x+6}{3}=\\frac{y}{2}=\\frac{z+1}{1}$ and $\\frac{x-7}{4}=\\frac{y-9}{3}=\\frac{z-4}{2}$ from $(7,8,9)$. Find $d^2 + 6$ (JEE Main).",
      "a": "1. $L_1: (-6+3t, 2t, -1+t)$ and $L_2: (7+4s, 9+3s, 4+2s)$.\n2. From $z$: $t - 2s = 5 \\implies t = 5 + 2s$.\n3. Put in $y$: $2(5+2s) = 9+3s \\implies s = -1, t = 3$.\n4. Verify $x$: $-6 + 9 = 3$ and $7 - 4 = 3$ ✓ $\\implies R = (3, 6, 2)$.\n5. $d^2 = (7-3)^2 + (8-6)^2 + (9-2)^2 = 16 + 4 + 49 = 69$.\n$$d^2 + 6 = 75$$",
      "trap": "Don't stop at $d^2 = 69$ — re-read the final asked expression ($d^2 + 6 = 75$)!"
    },
    {
      "id": "math-26-046",
      "type": "problem",
      "subtopic": "2.3",
      "pyq": "JEE Main 5 Apr 2026 S1",
      "q": "Find the square of the distance from the origin to the point of intersection of $\\vec{r} = (\\hat{i}+\\hat{j}-\\hat{k}) + \\lambda(a\\hat{i}-\\hat{j})$ ($a\\ne 0$) and $\\vec{r} = (4\\hat{i}-\\hat{k}) + \\mu(2\\hat{i}+a\\hat{k})$.",
      "a": "1. Equate $y$: $1 - \\lambda = 0 \\implies \\lambda = 1$.\n2. Equate $z$: $-1 = -1 + a\\mu \\implies a\\mu = 0 \\implies \\mu = 0$ (since $a \\ne 0$).\n3. Plug $\\mu = 0$ into $L_2$: intersection point is $R = (4, 0, -1)$ (which also fixes $1+a=4 \\implies a=3$).\n$$|OR|^2 = 4^2 + 0^2 + (-1)^2 = 17$$",
      "trap": "Always inspect the simplest coordinate equations ($y$ and $z$ here) first — they gave $\\lambda=1, \\mu=0$ in two lines!"
    },
    {
      "id": "math-26-047",
      "type": "problem",
      "subtopic": "2.3",
      "q": "Prove that the line through $A(0,-1,-1)$ and $B(4,5,1)$ intersects the line through $C(3,9,4)$ and $D(-4,4,4)$ and find their intersection point (NCERT Exemplar).",
      "a": "1. $L_1$ ($AB$): $\\vec{a}_1 = (0,-1,-1)$, $\\vec{b}_1 = (4,6,2) \\parallel (2,3,1) \\implies (2\\lambda, -1+3\\lambda, -1+\\lambda)$.\n2. $L_2$ ($CD$): $\\vec{a}_2 = (3,9,4)$, $\\vec{b}_2 = (-7,-5,0) \\implies (3-7\\mu, 9-5\\mu, 4)$.\n3. From $z$: $-1+\\lambda = 4 \\implies \\lambda = 5 \\implies P = (10, 14, 4)$.\n4. Check in $L_2$: $3-7\\mu = 10 \\implies \\mu = -1$, and $y = 9 - 5(-1) = 14$ ✓!\n**Intersection point:** $(10, 14, 4)$.",
      "trap": "When one coordinate is constant ($z = 4$ on $CD$), equate $z$ first to get $\\lambda$ instantaneously!"
    },
    {
      "id": "math-26-048",
      "type": "formula",
      "subtopic": "2.3",
      "q": "Write the 3D vector formulas for the **area of a triangle** $ABC$ and **area of a parallelogram** with adjacent sides $\\vec{u}, \\vec{v}$ (or diagonals $\\vec{d}_1, \\vec{d}_2$).",
      "a": "- **Area of $\\triangle ABC$:** $\\frac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|$\n- **Area of parallelogram (sides $\\vec{u}, \\vec{v}$):** $|\\vec{u} \\times \\vec{v}|$\n- **Area of parallelogram (diagonals $\\vec{d}_1, \\vec{d}_2$):** $\\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|$",
      "trap": "Never forget the $\\frac{1}{2}$ factor for a triangle or for parallelogram diagonals!"
    },
    {
      "id": "math-26-049",
      "type": "problem",
      "subtopic": "2.3",
      "pyq": "JEE Main 23 Jan 2026 S1",
      "q": "Vertices $B(4, 9, \\alpha)$ and $C$ of $\\triangle ABC$ lie on a line $L$ such that the foot of perpendicular from $A(1,6,3)$ on $L$ is $D(1,3,5)$ and $BC = 10$. Find the area of $\\triangle ABC$.",
      "a": "1. Altitude from $A$ to base $BC$ (which lies along line $L$) is $AD$:\n$$AD = \\sqrt{(1-1)^2 + (6-3)^2 + (3-5)^2} = \\sqrt{0 + 9 + 4} = \\sqrt{13}$$\n2. Base $BC = 10$.\n$$\\text{Area}(\\triangle ABC) = \\frac{1}{2} \\times BC \\times AD = \\frac{1}{2} \\times 10 \\times \\sqrt{13} = 5\\sqrt{13}$$",
      "trap": "You don't need $\\alpha$ or the coordinates of $C$ once you know the altitude $AD$ and base length $BC$!"
    },
    {
      "id": "math-26-050",
      "type": "problem",
      "subtopic": "2.3",
      "q": "Find the value of $k$ such that the lines $\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z-3}{k}$ and $\\frac{x-4}{5} = \\frac{y-1}{2} = \\frac{z}{1}$ intersect.",
      "a": "Set $[\\vec{a}_2-\\vec{a}_1\\;\\vec{b}_1\\;\\vec{b}_2] = 0$ with $\\vec{a}_2 - \\vec{a}_1 = (3, -1, -3)$:\n$$\\begin{vmatrix} 3 & -1 & -3 \\\\ 2 & 3 & k \\\\ 5 & 2 & 1 \\end{vmatrix} = 0$$\nExpand: $3(3 - 2k) + 1(2 - 5k) - 3(4 - 15) = 0$\n$$9 - 6k + 2 - 5k + 33 = 0 \\implies 11k = 44 \\implies \\mathbf{k = 4}$$",
      "trap": "Always check that for $k=4$, $\\vec{b}_1 = (2,3,4)$ is not parallel to $(5,2,1)$ — confirmed, so they truly intersect!"
    },
    {
      "id": "math-26-051",
      "type": "problem",
      "subtopic": "2.3",
      "q": "Find the point where the line $\\frac{x-2}{3} = \\frac{y+1}{4} = \\frac{z-2}{12}$ intersects the $xy$-plane, $yz$-plane, and $zx$-plane.",
      "a": "General point: $(2+3\\lambda,\\; -1+4\\lambda,\\; 2+12\\lambda)$.\n- **$xy$-plane ($z=0$):** $\\lambda = -\\frac{1}{6} \\implies \\left(\\frac{3}{2}, -\\frac{5}{3}, 0\\right)$.\n- **$yz$-plane ($x=0$):** $\\lambda = -\\frac{2}{3} \\implies \\left(0, -\\frac{11}{3}, -6\\right)$.\n- **$zx$-plane ($y=0$):** $\\lambda = \\frac{1}{4} \\implies \\left(\\frac{11}{4}, 0, 5\\right)$.",
      "trap": "Memory cue: The letter **missing** from the coordinate plane's name is the coordinate equal to $0$!"
    },
    {
      "id": "math-26-052",
      "type": "problem",
      "subtopic": "2.3",
      "q": "How do you find the equation of a line $L$ passing through a given point $P(x_0,y_0,z_0)$ that intersects **two given skew lines** $L_1$ and $L_2$ (without using planes)?",
      "a": "**General 3D Method (No Planes Needed!):**\n1. Take general points $A(\\lambda) \\in L_1$ and $B(\\mu) \\in L_2$.\n2. Since $P, A, B$ are collinear, $\\overrightarrow{PA} \\parallel \\overrightarrow{PB}$:\n$$\\frac{x_A - x_P}{x_B - x_P} = \\frac{y_A - y_P}{y_B - y_P} = \\frac{z_A - z_P}{z_B - z_P}$$\n3. Cross-multiply to get 2 equations in $(\\lambda, \\mu)$, solve, and write line $PA$.",
      "trap": "This collinearity method works cleanly without ever needing the deleted Plane syllabus!"
    },
    {
      "id": "math-26-053",
      "type": "problem",
      "subtopic": "2.3",
      "q": "Find the area of the triangle formed by vertices $A(1,1,1)$, $B(1,2,3)$, and $C(2,3,1)$ (NCERT).",
      "a": "1. $\\overrightarrow{AB} = (0, 1, 2)$, $\\overrightarrow{AC} = (1, 2, 0)$.\n2. $\\overrightarrow{AB}\\times\\overrightarrow{AC} = (0-4,\\; -(0-2),\\; 0-1) = (-4, 2, -1)$.\n3. $|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = \\sqrt{16 + 4 + 1} = \\sqrt{21}$.\n$$\\text{Area} = \\frac{\\sqrt{21}}{2}$$",
      "trap": "Make sure both vectors start from the **same vertex** ($A$) before taking the cross product!"
    },
    {
      "id": "math-26-054",
      "type": "problem",
      "subtopic": "2.3",
      "q": "Find the equation of the line through $P(1,2,-1)$ intersecting $L_1: \\frac{x}{1}=\\frac{y}{0}=\\frac{z}{0}$ ($x$-axis) and $L_2: \\frac{x}{0}=\\frac{y-2}{0}=\\frac{z}{1}$ ($x=0, y=2$).",
      "a": "1. $A(\\lambda) = (\\lambda, 0, 0) \\in L_1$; $B(\\mu) = (0, 2, \\mu) \\in L_2$.\n2. $\\overrightarrow{PA} = (\\lambda-1, -2, 1)$ and $\\overrightarrow{PB} = (-1, 0, \\mu+1)$.\n3. Notice the $y$-component of $\\overrightarrow{PB}$ is $0$ while $\\overrightarrow{PA}$ has $-2 \\ne 0 \\implies$ **NO such line exists** (because $P$ and $L_2$ both lie in the plane $y=2$, which is parallel to the $x$-axis $y=0$!).",
      "trap": "Always check zero components when solving collinearity ratios — if a denominator is $0$, the corresponding numerator MUST also be $0$!"
    },
    {
      "id": "math-26-055",
      "type": "concept",
      "subtopic": "2.3",
      "q": "Given two intersecting lines $L_1: \\vec{r}=\\vec{a}+\\lambda\\vec{b}_1$ and $L_2: \\vec{r}=\\vec{a}+\\mu\\vec{b}_2$, write the equations of their **angle bisectors**.",
      "a": "Convert $\\vec{b}_1, \\vec{b}_2$ to **unit vectors** $\\hat{b}_1, \\hat{b}_2$. The two angle bisectors passing through intersection $\\vec{a}$ are:\n$$\\vec{r} = \\vec{a} + t(\\hat{b}_1 + \\hat{b}_2) \\quad \\text{and} \\quad \\vec{r} = \\vec{a} + s(\\hat{b}_1 - \\hat{b}_2)$$\n- If $\\hat{b}_1\\cdot\\hat{b}_2 > 0$: $\\hat{b}_1 + \\hat{b}_2$ bisects the **acute** angle.\n- If $\\hat{b}_1\\cdot\\hat{b}_2 < 0$: $\\hat{b}_1 - \\hat{b}_2$ bisects the **acute** angle.",
      "trap": "NEVER add $\\vec{b}_1 + \\vec{b}_2$ without normalising to unit vectors first — unequal lengths skew the bisector toward the longer vector!"
    },
    {
      "id": "math-26-056",
      "type": "problem",
      "subtopic": "2.3",
      "q": "Find the acute angle bisector of the lines $\\vec{r} = t(1,2,2)$ and $\\vec{r} = s(2,3,6)$ passing through the origin.",
      "a": "1. Unit vectors: $\\hat{b}_1 = \\frac{1}{3}(1,2,2)$ and $\\hat{b}_2 = \\frac{1}{7}(2,3,6)$.\n2. Dot product: $\\hat{b}_1\\cdot\\hat{b}_2 = \\frac{2+6+12}{21} = \\frac{20}{21} > 0 \\implies$ acute bisector is along $\\hat{b}_1 + \\hat{b}_2$.\n3. $21(\\hat{b}_1 + \\hat{b}_2) = 7(1,2,2) + 3(2,3,6) = (13, 23, 32)$.\n**Acute bisector:** $\\frac{x}{13} = \\frac{y}{23} = \\frac{z}{32}$.",
      "trap": "Multiply $\\hat{b}_1 + \\hat{b}_2$ by $\\text{LCM}(|\\vec{b}_1|, |\\vec{b}_2|)$ to get clean integer DRs immediately."
    },
    {
      "id": "math-26-057",
      "type": "formula",
      "subtopic": "2.4",
      "q": "What is the direction vector of a line $L$ that is **perpendicular to two non-parallel lines** with directions $\\vec{b}_1$ and $\\vec{b}_2$?",
      "a": "$$\\vec{b}_L = \\vec{b}_1 \\times \\vec{b}_2$$\nIf $L$ passes through point $P(\\vec{a})$, its vector equation is:\n$$\\vec{r} = \\vec{a} + t(\\vec{b}_1 \\times \\vec{b}_2)$$",
      "trap": "Always pull out common scalar factors from $\\vec{b}_1\\times\\vec{b}_2$ before writing the parametric coordinates of $L$!"
    },
    {
      "id": "math-26-058",
      "type": "problem",
      "subtopic": "2.4",
      "q": "Line $L$ passes through $P(2,-1,3)$ and is perpendicular to $\\frac{x-1}{2}=\\frac{y+1}{1}=\\frac{z-3}{-2}$ and $\\frac{x-3}{1}=\\frac{y-2}{3}=\\frac{z+2}{4}$. If $L$ meets the $yz$-plane at $Q$, find $PQ$ (JEE Main).",
      "a": "1. $\\vec{d}_L = (2,1,-2)\\times(1,3,4) = (10,-10,5) \\parallel (2,-2,1)$.\n2. $L: (2+2t,\\; -1-2t,\\; 3+t)$.\n3. Meets $yz$-plane ($x=0$): $2+2t = 0 \\implies t = -1 \\implies Q = (0, 1, 2)$.\n$$PQ = \\sqrt{(2-0)^2 + (-1-1)^2 + (3-2)^2} = \\sqrt{4+4+1} = 3$$",
      "trap": "Shortcut: $PQ = |t|\\cdot|\\vec{d}_L| = |-1|\\sqrt{2^2+(-2)^2+1^2} = 3$ — you don't even need the coordinates of $Q$!"
    },
    {
      "id": "math-26-059",
      "type": "problem",
      "subtopic": "2.4",
      "q": "Let $L_1: \\frac{x-1}{1}=\\frac{y-2}{-1}=\\frac{z-1}{2}$ and $L_2: \\frac{x+1}{-1}=\\frac{y-2}{2}=\\frac{z}{1}$. Line $L_3$ passes through $(\\alpha,\\beta,\\gamma)$, is perpendicular to both $L_1$ and $L_2$, and intersects $L_1$. Find $|5\\alpha - 11\\beta - 8\\gamma|$ (JEE Main).",
      "a": "1. $\\vec{d}_3 = (1,-1,2)\\times(-1,2,1) = (-5,-3,1) \\parallel (5,3,-1)$.\n2. Since $L_3$ meets $L_1$ at $(1+t, 2-t, 1+2t)$:\n   $(\\alpha,\\beta,\\gamma) = (1+t+5r,\\; 2-t+3r,\\; 1+2t-r)$.\n3. Substitute into $5\\alpha - 11\\beta - 8\\gamma$:\n   $= (5 - 22 - 8) + (5 + 11 - 16)t + (25 - 33 + 8)r = -25$.\n$$|5\\alpha - 11\\beta - 8\\gamma| = 25$$",
      "trap": "When an expression has a unique numerical answer despite free parameters $t, r$, all $t$ and $r$ coefficients MUST cancel to $0$ — built-in arithmetic check!"
    },
    {
      "id": "math-26-060",
      "type": "problem",
      "subtopic": "2.4",
      "q": "Find the vector equation of the line passing through $(1,2,-4)$ and perpendicular to $\\frac{x-8}{3}=\\frac{y+19}{-16}=\\frac{z-10}{7}$ and $\\frac{x-15}{3}=\\frac{y-29}{8}=\\frac{z-5}{-5}$ (NCERT Misc.).",
      "a": "1. $\\vec{b}_1 = (3,-16,7)$, $\\vec{b}_2 = (3,8,-5)$.\n2. $\\vec{b}_1\\times\\vec{b}_2 = (80-56,\\; -(-15-21),\\; 24+48) = (24, 36, 72) = 12(2, 3, 6)$.\n3. Equation:\n$$\\vec{r} = (\\hat{i}+2\\hat{j}-4\\hat{k}) + \\lambda(2\\hat{i}+3\\hat{j}+6\\hat{k})$$",
      "trap": "Always divide $(24,36,72)$ by $12$ to get $(2,3,6)$."
    },
    {
      "id": "math-26-061",
      "type": "problem",
      "subtopic": "2.4",
      "q": "Find the equation of the **line of shortest distance** between $L_1: \\frac{x-1}{1}=\\frac{y}{0}=\\frac{z}{0}$ and $L_2: \\frac{x}{0}=\\frac{y-2}{1}=\\frac{z-3}{0}$.",
      "a": "1. $P(\\lambda) = (1+\\lambda, 0, 0)$ on $L_1$ ($\\vec{b}_1=(1,0,0)$); $Q(\\mu) = (0, 2+\\mu, 3)$ on $L_2$ ($\\vec{b}_2=(0,1,0)$).\n2. $\\overrightarrow{PQ} = (-1-\\lambda, 2+\\mu, 3)$.\n3. $\\overrightarrow{PQ}\\cdot\\vec{b}_1 = 0 \\implies \\lambda = -1 \\implies P = (0,0,0)$.\n4. $\\overrightarrow{PQ}\\cdot\\vec{b}_2 = 0 \\implies \\mu = -2 \\implies Q = (0,0,3)$.\n5. Line of shortest distance is the $z$-axis: $\\frac{x}{0} = \\frac{y}{0} = \\frac{z}{1}$.",
      "trap": "The line of shortest distance is uniquely determined by joining the two feet $P(\\lambda)$ and $Q(\\mu)$!"
    },
    {
      "id": "math-26-062",
      "type": "problem",
      "subtopic": "2.4",
      "q": "A line $L$ passes through the origin and is perpendicular to both $L_1: \\vec{r}=(1,-11,-7)+\\lambda(1,2,3)$ and $L_2: \\vec{r}=(-1,0,1)+\\mu(2,2,1)$. Find the intersection point $P$ of $L$ and $L_1$ (JEE Main 2024).",
      "a": "1. $\\vec{d}_L = (1,2,3)\\times(2,2,1) = (2-6,\\; -(1-6),\\; 2-4) = (-4, 5, -2)$.\n2. $L: (-4t, 5t, -2t)$ meets $L_1: (1+\\lambda, -11+2\\lambda, -7+3\\lambda)$.\n3. Equate $x, z$: $-4t = 1+\\lambda$ and $-2t = -7+3\\lambda$. Multiply 2nd by 2: $-4t = -14+6\\lambda$.\n4. $1+\\lambda = -14+6\\lambda \\implies 5\\lambda = 15 \\implies \\lambda = 3$, $t = -1$.\n5. Verify $y$: $5(-1) = -5$ and $-11+2(3) = -5$ ✓ $\\implies P = (4, -5, 2)$.",
      "trap": "Always verify the 3rd coordinate ($y = -5$) to confirm $L$ genuinely intersects $L_1$!"
    },
    {
      "id": "math-26-063",
      "type": "concept",
      "subtopic": "2.4",
      "q": "How many lines in 3D space can be **simultaneously perpendicular to two skew lines** AND **intersect both** of them?",
      "a": "**Exactly ONE** — the unique **line of shortest distance** (common transversal perpendicular to both $L_1$ and $L_2$).\n\nIn contrast, there are **infinitely many** lines perpendicular to both $L_1$ and $L_2$ if they don't have to intersect both (all parallel to $\\vec{b}_1\\times\\vec{b}_2$).",
      "trap": "If $L_1 \\parallel L_2$, there are infinitely many common perpendiculars intersecting both (every segment between them perpendicular to $\\vec{b}$)."
    },
    {
      "id": "math-26-064",
      "type": "problem",
      "subtopic": "2.4",
      "q": "Find the unit vector perpendicular to both lines $\\frac{x-1}{2}=\\frac{y-2}{3}=\\frac{z-3}{6}$ and $\\frac{x}{1}=\\frac{y}{-2}=\\frac{z}{2}$.",
      "a": "1. $\\vec{b}_1 \\times \\vec{b}_2 = (2,3,6)\\times(1,-2,2) = (6+12,\\; -(4-6),\\; -4-3) = (18, 2, -7)$.\n2. $|\\vec{b}_1\\times\\vec{b}_2| = \\sqrt{324 + 4 + 49} = \\sqrt{377}$.\n$$\\hat{n} = \\pm\\frac{18\\hat{i} + 2\\hat{j} - 7\\hat{k}}{\\sqrt{377}}$$",
      "trap": "Notice there are TWO opposite unit vectors ($\\pm\\hat{n}$) perpendicular to both lines."
    },
    {
      "id": "math-26-065",
      "type": "problem",
      "subtopic": "2.4",
      "q": "Find the line through $P(1,0,-1)$ perpendicular to both the $x$-axis and the line $\\frac{x}{1}=\\frac{y}{2}=\\frac{z}{3}$.",
      "a": "1. $\\vec{b}_1 = (1,0,0)$, $\\vec{b}_2 = (1,2,3)$.\n2. $\\vec{b}_1\\times\\vec{b}_2 = (0, -3, 2)$.\n3. Equation: $x = 1,\\; \\frac{y}{-3} = \\frac{z+1}{2}$ (or $\\vec{r} = (1,0,-1) + t(0,-3,2)$).",
      "trap": "Since $a = 0$, write $x = 1$ separately (or $\\frac{x-1}{0} = \\frac{y}{-3} = \\frac{z+1}{2}$ in shorthand)."
    },
    {
      "id": "math-26-066",
      "type": "problem",
      "subtopic": "2.4",
      "q": "Line $L$ through $P(0,0,0)$ is perpendicular to $\\vec{b}_1=(1,1,0)$ and $\\vec{b}_2=(0,1,1)$. Find the acute angle $L$ makes with the $z$-axis.",
      "a": "1. $\\vec{d}_L = (1,1,0)\\times(0,1,1) = (1, -1, 1)$, $|\\vec{d}_L| = \\sqrt{3}$.\n2. $z$-axis direction $\\hat{k} = (0,0,1)$.\n$$\\cos\\gamma = \\frac{|1|}{\\sqrt{3}} \\implies \\gamma = \\cos^{-1}\\!\\left(\\frac{1}{\\sqrt{3}}\\right)$$",
      "trap": "Always take absolute value for the acute angle!"
    },
    {
      "id": "math-26-067",
      "type": "formula",
      "subtopic": "2.5",
      "q": "Write all four standard forms of a 3D straight line passing through $A(x_1,y_1,z_1)$ parallel to $\\vec{b} = (a,b,c)$.",
      "a": "1. **Vector form:** $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$\n2. **Parametric form:** $x = x_1 + a\\lambda,\\; y = y_1 + b\\lambda,\\; z = z_1 + c\\lambda$\n3. **Cartesian (symmetric) form ($a,b,c\\ne 0$):** $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = \\frac{z-z_1}{c}$\n4. **Two-point form** through $A(\\vec{a}), B(\\vec{b})$: $\\vec{r} = \\vec{a} + \\lambda(\\vec{b}-\\vec{a})$ or $\\frac{x-x_1}{x_2-x_1} = \\frac{y-y_1}{y_2-y_1} = \\frac{z-z_1}{z_2-z_1}$.",
      "trap": "A single linear equation $ax+by+cz=d$ is a PLANE, not a line; a 3D line needs TWO independent equations (like symmetric form)."
    },
    {
      "id": "math-26-068",
      "type": "trap",
      "subtopic": "2.5",
      "q": "Convert the non-standard line $\\frac{2-x}{3} = \\frac{3y-2}{4\\lambda+1} = 4-z$ into standard symmetric form and read its exact point and direction ratios (JEE Main).",
      "a": "Force every numerator variable coefficient to **$+1$**:\n- $\\frac{2-x}{3} = \\frac{x-2}{-3}$\n- $\\frac{3y-2}{4\\lambda+1} = \\frac{y - 2/3}{(4\\lambda+1)/3}$\n- $4-z = \\frac{z-4}{-1}$\n\n**Point:** $\\left(2, \\frac{2}{3}, 4\\right)$ · **DRs:** $\\left(-3, \\frac{4\\lambda+1}{3}, -1\\right) \\parallel (-9, 4\\lambda+1, -3)$.",
      "trap": "NTA's #1 sign trap! Never read $4\\lambda+1$ directly when $y$ has a coefficient of $3$."
    },
    {
      "id": "math-26-069",
      "type": "problem",
      "subtopic": "2.5",
      "q": "If $\\frac{2-x}{3} = \\frac{3y-2}{4\\lambda+1} = 4-z$ is perpendicular to $\\frac{x+3}{3\\mu} = \\frac{1-2y}{6} = \\frac{5-z}{7}$, find $4\\lambda + 9\\mu$ (JEE Main).",
      "a": "1. Standardise $L_1$: $\\vec{b}_1 = \\left(-3, \\frac{4\\lambda+1}{3}, -1\\right) \\parallel (-9, 4\\lambda+1, -3)$.\n2. Standardise $L_2$: $\\frac{x+3}{3\\mu} = \\frac{y-1/2}{-3} = \\frac{z-5}{-7} \\implies \\vec{b}_2 = (3\\mu, -3, -7)$.\n3. $\\vec{b}_1\\cdot\\vec{b}_2 = 0 \\implies -27\\mu - 3(4\\lambda+1) + 21 = 0$\n$$-27\\mu - 12\\lambda + 18 = 0 \\implies \\mathbf{4\\lambda + 9\\mu = 6}$$",
      "trap": "Notice $\\frac{1-2y}{6} = \\frac{y - 1/2}{-3}$ — both the minus sign AND the factor of $2$ move into the denominator!"
    },
    {
      "id": "math-26-070",
      "type": "problem",
      "subtopic": "2.5",
      "q": "Rewrite the line given by $x = py + q$ and $z = ry + s$ in symmetric form, and state the perpendicularity condition with $x = p'y + q',\\; z = r'y + s'$ (NCERT Exemplar).",
      "a": "Solve both equations for $y$:\n$$\\frac{x-q}{p} = \\frac{y-0}{1} = \\frac{z-s}{r} \\implies \\vec{b}_1 = (p, 1, r)$$\nSimilarly $\\vec{b}_2 = (p', 1, r')$.\n**Perpendicularity condition ($\\vec{b}_1\\cdot\\vec{b}_2 = 0$):**\n$$pp' + rr' + 1 = 0$$",
      "trap": "Don't forget the $+1$ from the $y$-direction ratio ($1\\times 1 = 1$)!"
    },
    {
      "id": "math-26-071",
      "type": "concept",
      "subtopic": "2.5",
      "q": "What does a **zero in the denominator** of a Cartesian line equation like $\\frac{x-2}{3} = \\frac{y+1}{0} = \\frac{z-4}{-5}$ mean?",
      "a": "It is shorthand for **direction ratio $b = 0$**, meaning **$y = -1$ is constant** everywhere on the line (the line lies parallel to the $zx$-plane):\n$$x = 2 + 3\\lambda, \\quad y = -1, \\quad z = 4 - 5\\lambda$$",
      "trap": "It is NOT division by zero — it simply sets the numerator $y + 1 = 0$!"
    },
    {
      "id": "math-26-072",
      "type": "problem",
      "subtopic": "2.5",
      "q": "Convert $6x - 2 = 3y + 1 = 2z - 2$ into standard symmetric form and find its direction cosines.",
      "a": "Divide through by $\\text{LCM}(6,3,2) = 6$:\n$$\\frac{x - 1/3}{1} = \\frac{y + 1/3}{2} = \\frac{z - 1}{3}$$\nDRs $= (1, 2, 3)$, $|\\vec{b}| = \\sqrt{1+4+9} = \\sqrt{14}$.\n**Direction cosines:** $\\pm\\left(\\frac{1}{\\sqrt{14}}, \\frac{2}{\\sqrt{14}}, \\frac{3}{\\sqrt{14}}\\right)$.",
      "trap": "Dividing $ax+b = cy+d = ez+f$ by $\\text{LCM}(a,c,e)$ immediately converts it into standard form with integer DRs!"
    },
    {
      "id": "math-26-073",
      "type": "problem",
      "subtopic": "2.5",
      "q": "Write the symmetric and vector equations of the line passing through $(5, -4, 6)$ parallel to the $y$-axis.",
      "a": "Direction of $y$-axis is $(0, 1, 0)$:\n- **Vector form:** $\\vec{r} = (5\\hat{i} - 4\\hat{j} + 6\\hat{k}) + \\lambda\\hat{j}$\n- **Cartesian form:** $x = 5,\\; z = 6$ (or $\\frac{x-5}{0} = \\frac{y+4}{1} = \\frac{z-6}{0}$).",
      "trap": "A line parallel to the $y$-axis has $x$ and $z$ constant, while $y$ varies freely."
    },
    {
      "id": "math-26-074",
      "type": "problem",
      "subtopic": "2.5",
      "q": "Write the equation of the line passing through $A(-1, 0, 2)$ and $B(3, 4, 6)$ in vector and Cartesian forms (NCERT).",
      "a": "Direction vector $\\overrightarrow{AB} = (4, 4, 4) \\parallel (1, 1, 1)$.\n- **Vector:** $\\vec{r} = (-\\hat{i} + 2\\hat{k}) + \\lambda(\\hat{i} + \\hat{j} + \\hat{k})$\n- **Cartesian:** $\\frac{x+1}{1} = \\frac{y}{1} = \\frac{z-2}{1}$.",
      "trap": "You may use either $A$ or $B$ as the base point — both give the exact same line!"
    },
    {
      "id": "math-26-075",
      "type": "concept",
      "subtopic": "2.5",
      "q": "When is the **parametric form** $\\vec{r} = \\vec{a} + r\\hat{b}$ (using a **unit** direction vector $\\hat{b}$) especially useful?",
      "a": "When $\\hat{b} = (l, m, n)$ is a unit vector ($l^2+m^2+n^2=1$), the parameter $|r|$ equals the **exact Euclidean distance** from the fixed point $(x_1,y_1,z_1)$ to the point $(x_1+lr, y_1+mr, z_1+nr)$!",
      "trap": "If you use non-unit DRs $(a,b,c)$, distance from $(x_1,y_1,z_1)$ is $|\\lambda|\\sqrt{a^2+b^2+c^2}$, NOT $|\\lambda|$!"
    },
    {
      "id": "math-26-076",
      "type": "problem",
      "subtopic": "2.5",
      "q": "Check whether the point $P(7, -1, 5)$ lies on the line $\\frac{x-1}{3} = \\frac{y-3}{-2} = \\frac{z+1}{3}$.",
      "a": "Substitute $x=7, y=-1, z=5$:\n$$\\frac{7-1}{3} = 2, \\quad \\frac{-1-3}{-2} = 2, \\quad \\frac{5+1}{3} = 2$$\nAll three ratios equal $2 \\implies$ **YES, $P$ lies on the line** (at $\\lambda = 2$).",
      "trap": "Even if two ratios match, always verify the third!"
    },
    {
      "id": "math-26-077",
      "type": "problem",
      "subtopic": "2.5",
      "q": "Find the equation of the line through $P(1,2,3)$ parallel to the line $\\vec{r} = (2\\hat{i}-\\hat{j}+4\\hat{k}) + \\lambda(\\hat{i}+2\\hat{j}-2\\hat{k})$.",
      "a": "Parallel lines share the same direction vector $\\vec{b} = (1, 2, -2)$:\n$$\\vec{r} = (\\hat{i}+2\\hat{j}+3\\hat{k}) + \\mu(\\hat{i}+2\\hat{j}-2\\hat{k}), \\quad \\text{or} \\quad \\frac{x-1}{1} = \\frac{y-2}{2} = \\frac{z-3}{-2}$$",
      "trap": "Never copy the base point $(2,-1,4)$ — only copy the direction vector $(1,2,-2)$!"
    },
    {
      "id": "math-26-078",
      "type": "diagram",
      "subtopic": "2.6",
      "q": "Define **Direction Angles ($\\alpha,\\beta,\\gamma$)**, **Direction Cosines ($l,m,n$)**, and **Direction Ratios ($a,b,c$)** with their fundamental identities.",
      "a": "- **Direction angles:** $\\alpha, \\beta, \\gamma \\in [0,\\pi]$ made by a directed line with positive $x, y, z$ axes.\n- **Direction cosines:** $l = \\cos\\alpha,\\; m = \\cos\\beta,\\; n = \\cos\\gamma$.\n$$l^2 + m^2 + n^2 = 1 \\iff \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$$\n$$\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2, \\qquad \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1$$\n- **From DRs $(a,b,c)$:** $l = \\pm\\frac{a}{\\sqrt{a^2+b^2+c^2}}$ (same sign for $l,m,n$).",
      "trap": "An undirected line has **2 sets** of DCs ($\\pm(l,m,n)$) and **infinitely many** sets of DRs ($k(a,b,c), k\\ne 0$).",
      "diagramSvg": "<svg viewBox=\"0 0 420 175\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"210\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Direction Angles (α, β, γ) &amp; Direction Cosines (l, m, n)</text>\n  <!-- Origin O -->\n  <line x1=\"160\" y1=\"125\" x2=\"160\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  <line x1=\"160\" y1=\"125\" x2=\"310\" y2=\"125\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  <line x1=\"160\" y1=\"125\" x2=\"95\" y2=\"158\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  <text x=\"155\" y=\"28\" fill=\"#cbd5e1\" font-size=\"10\" font-weight=\"700\">Z</text>\n  <text x=\"316\" y=\"129\" fill=\"#cbd5e1\" font-size=\"10\" font-weight=\"700\">Y</text>\n  <text x=\"82\" y=\"162\" fill=\"#cbd5e1\" font-size=\"10\" font-weight=\"700\">X</text>\n  <!-- Vector OP -->\n  <line x1=\"160\" y1=\"125\" x2=\"275\" y2=\"55\" stroke=\"#10b981\" stroke-width=\"2.5\"/>\n  <circle cx=\"275\" cy=\"55\" r=\"4.5\" fill=\"#10b981\"/>\n  <text x=\"285\" y=\"54\" fill=\"#34d399\" font-size=\"10.5\" font-weight=\"700\">P(x, y, z)</text>\n  <!-- Angle arcs hints -->\n  <path d=\"M 160 88 A 37 37 0 0 1 190 107\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"179\" y=\"88\" fill=\"#fbbf24\" font-size=\"9.5\" font-weight=\"700\">γ</text>\n  <path d=\"M 200 125 A 40 40 0 0 0 194 104\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"208\" y=\"114\" fill=\"#38bdf8\" font-size=\"9.5\" font-weight=\"700\">β</text>\n  <text x=\"128\" y=\"132\" fill=\"#f472b6\" font-size=\"9.5\" font-weight=\"700\">α</text>\n  <!-- Identity box -->\n  <text x=\"345\" y=\"85\" fill=\"#f8fafc\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">l = cos α = x/r</text>\n  <text x=\"345\" y=\"100\" fill=\"#f8fafc\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">m = cos β = y/r</text>\n  <text x=\"345\" y=\"115\" fill=\"#f8fafc\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">n = cos γ = z/r</text>\n  <text x=\"210\" y=\"168\" fill=\"#a78bfa\" font-size=\"9.2\" font-weight=\"700\" text-anchor=\"middle\">l² + m² + n² = 1   ·   sin²α + sin²β + sin²γ = 2</text>\n</svg>"
    },
    {
      "id": "math-26-079",
      "type": "diagram",
      "subtopic": "2.6",
      "q": "State the two classic **Cube Diagonal identities** frequently tested in JEE Main.",
      "a": "The 4 body diagonals of a cube have direction vectors $(1,1,1), (1,1,-1), (1,-1,1), (-1,1,1)$ (unit vectors $\\frac{1}{\\sqrt{3}}(\\pm 1,\\pm 1,\\pm 1)$).\n\n1. **Acute angle between any two body diagonals:**\n$$\\cos\\theta = \\frac{|1+1-1|}{3} = \\frac{1}{3} \\implies \\theta = \\cos^{-1}\\!\\left(\\frac{1}{3}\\right)$$\n2. **Any line making angles $\\theta_1,\\theta_2,\\theta_3,\\theta_4$ with the 4 diagonals:**\n$$\\sum_{i=1}^4 \\cos^2\\theta_i = \\frac{4}{3}, \\qquad \\sum_{i=1}^4 \\sin^2\\theta_i = \\frac{8}{3}$$",
      "trap": "Proof in 1 line: $\\sum \\frac{(l\\pm m\\pm n)^2}{3} = \\frac{4(l^2+m^2+n^2)}{3} = \\frac{4}{3}$ (all cross terms $2lm$ cancel!).",
      "diagramSvg": "<svg viewBox=\"0 0 420 175\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"210\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Four Body Diagonals of a Cube — Classic JEE Identities</text>\n  <!-- Cube wireframe -->\n  <rect x=\"80\" y=\"55\" width=\"75\" height=\"75\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <rect x=\"115\" y=\"32\" width=\"75\" height=\"75\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"80\" y1=\"55\" x2=\"115\" y2=\"32\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"155\" y1=\"55\" x2=\"190\" y2=\"32\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"80\" y1=\"130\" x2=\"115\" y2=\"107\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"155\" y1=\"130\" x2=\"190\" y2=\"107\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <!-- 2 body diagonals highlighted -->\n  <line x1=\"80\" y1=\"130\" x2=\"190\" y2=\"32\" stroke=\"#10b981\" stroke-width=\"2.2\"/>\n  <line x1=\"155\" y1=\"130\" x2=\"115\" y2=\"32\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/>\n  <!-- Text formulas -->\n  <text x=\"305\" y=\"58\" fill=\"#34d399\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">4 Diagonals: (±1, ±1, ±1)</text>\n  <text x=\"305\" y=\"78\" fill=\"#f8fafc\" font-size=\"9.5\" text-anchor=\"middle\">Angle between any 2 diagonals:</text>\n  <text x=\"305\" y=\"94\" fill=\"#fbbf24\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">cos θ = 1/3  (θ = cos⁻¹(1/3))</text>\n  <text x=\"305\" y=\"118\" fill=\"#f8fafc\" font-size=\"9.5\" text-anchor=\"middle\">Any line with angles θ1..θ4:</text>\n  <text x=\"305\" y=\"135\" fill=\"#38bdf8\" font-size=\"10.5\" font-weight=\"700\" text-anchor=\"middle\">Σ cos²θi = 4/3 · Σ sin²θi = 8/3</text>\n  <text x=\"210\" y=\"165\" fill=\"#94a3b8\" font-size=\"8.8\" text-anchor=\"middle\">SD between body diagonal &amp; skew edge of side a = a / √2</text>\n</svg>"
    },
    {
      "id": "math-26-080",
      "type": "problem",
      "subtopic": "2.6",
      "q": "Each of the angles $\\beta$ and $\\gamma$ that a line makes with the positive $y$- and $z$-axes is half the angle $\\alpha$ it makes with the positive $x$-axis. Find the sum of all possible values of $\\beta$ (JEE Main).",
      "a": "Let $c = \\cos\\beta = \\cos\\gamma$, so $\\alpha = 2\\beta \\implies \\cos\\alpha = 2c^2 - 1$.\n1. $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1 \\implies (2c^2-1)^2 + 2c^2 = 1$\n2. $4c^4 - 2c^2 = 0 \\implies 2c^2(2c^2-1) = 0 \\implies c = 0, +\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}$.\n3. **Domain check:** $\\alpha = 2\\beta \\le \\pi \\implies \\beta \\le \\frac{\\pi}{2} \\implies c = \\cos\\beta \\ge 0$! Reject $c = -\\frac{1}{\\sqrt{2}}$.\n4. Valid values: $\\beta = \\frac{\\pi}{2}$ ($c=0$) and $\\beta = \\frac{\\pi}{4}$ ($c=\\frac{1}{\\sqrt{2}}$).\n$$\\text{Sum} = \\frac{\\pi}{2} + \\frac{\\pi}{4} = \\frac{3\\pi}{4}$$",
      "trap": "Classic domain trap! Adding the rejected root $\\frac{3\\pi}{4}$ gives $\\frac{3\\pi}{2}$ — ALWAYS verify $\\alpha = 2\\beta \\in [0,\\pi]$!"
    },
    {
      "id": "math-26-081",
      "type": "problem",
      "subtopic": "2.6",
      "q": "A line makes equal angles with all three positive coordinate axes. Find its direction cosines and the angle it makes with each axis (NCERT).",
      "a": "$l = m = n > 0$ and $l^2 + m^2 + n^2 = 1 \\implies 3l^2 = 1 \\implies l = m = n = \\frac{1}{\\sqrt{3}}$.\n$$\\alpha = \\beta = \\gamma = \\cos^{-1}\\!\\left(\\frac{1}{\\sqrt{3}}\\right)$$\n(For an undirected line equally inclined to the axes in any octant, there are **4 lines** with DCs $\\left(\\pm\\frac{1}{\\sqrt{3}}, \\pm\\frac{1}{\\sqrt{3}}, \\pm\\frac{1}{\\sqrt{3}}\\right)$.)",
      "trap": "Notice 'makes equal angles with the **positive** axes' gives 1 direction $(1,1,1)$; 'equally inclined to the coordinate axes' gives **4** distinct lines (the 4 cube diagonals)!"
    },
    {
      "id": "math-26-082",
      "type": "problem",
      "subtopic": "2.6",
      "q": "Find the position vector of a point $A$ in space such that $\\overrightarrow{OA}$ has length $10$ units and is inclined at $60^\\circ$ to $OX$ and $45^\\circ$ to $OY$ (with acute $\\gamma$) (NCERT Exemplar).",
      "a": "1. $\\cos^2 60^\\circ + \\cos^2 45^\\circ + \\cos^2\\gamma = 1 \\implies \\frac{1}{4} + \\frac{1}{2} + \\cos^2\\gamma = 1 \\implies \\cos^2\\gamma = \\frac{1}{4}$.\n2. Acute $\\gamma \\implies \\cos\\gamma = +\\frac{1}{2}$ ($\\gamma = 60^\\circ$).\n3. $\\overrightarrow{OA} = 10\\left(\\frac{1}{2}\\hat{i} + \\frac{1}{\\sqrt{2}}\\hat{j} + \\frac{1}{2}\\hat{k}\\right) = 5\\hat{i} + 5\\sqrt{2}\\hat{j} + 5\\hat{k}$.",
      "trap": "Can a line make $\\alpha = 45^\\circ$ and $\\beta = 30^\\circ$? Check: $\\cos^2 45^\\circ + \\cos^2 30^\\circ = \\frac{1}{2} + \\frac{3}{4} = \\frac{5}{4} > 1 \\implies$ IMPOSSIBLE!"
    },
    {
      "id": "math-26-083",
      "type": "problem",
      "subtopic": "2.6",
      "q": "Show whether the points $A(2,3,-4)$, $B(1,-2,3)$, and $C(3,8,-11)$ are collinear (NCERT Example 5).",
      "a": "1. DRs of $AB$: $(1-2, -2-3, 3+4) = (-1, -5, 7)$.\n2. DRs of $BC$: $(3-1, 8+2, -11-3) = (2, 10, -14) = -2(-1, -5, 7)$.\n3. Proportional DRs $\\implies AB \\parallel BC$; sharing common point $B \\implies$ **$A, B, C$ are collinear**.",
      "trap": "Collinearity check via DRs is much faster than computing three distances!"
    },
    {
      "id": "math-26-084",
      "type": "problem",
      "subtopic": "2.6",
      "q": "Find the direction cosines of the line joining $P(1,2,3)$ and $Q(4,6,7)$ (NCERT).",
      "a": "1. DRs $= (4-1, 6-2, 7-3) = (3, 4, 4)$.\n2. $PQ = \\sqrt{3^2 + 4^2 + 4^2} = \\sqrt{41}$.\n3. Direction cosines of $\\overrightarrow{PQ}$: $\\left(\\frac{3}{\\sqrt{41}}, \\frac{4}{\\sqrt{41}}, \\frac{4}{\\sqrt{41}}\\right)$.",
      "trap": "Always subtract in the SAME order ($Q - P$) for all three coordinates."
    },
    {
      "id": "math-26-085",
      "type": "concept",
      "subtopic": "2.6",
      "q": "What are the direction cosines of the $x$-axis, $y$-axis, and $z$-axis?",
      "a": "- **$x$-axis:** $(1, 0, 0)$ ($\\alpha=0^\\circ, \\beta=90^\\circ, \\gamma=90^\\circ$)\n- **$y$-axis:** $(0, 1, 0)$\n- **$z$-axis:** $(0, 0, 1)$",
      "trap": "Any line parallel to the $xy$-plane has $\\gamma = 90^\\circ \\implies n = 0$ and $l^2 + m^2 = 1$."
    },
    {
      "id": "math-26-086",
      "type": "problem",
      "subtopic": "2.6",
      "q": "If a line makes angles $90^\\circ$, $135^\\circ$, and $45^\\circ$ with the positive $x, y, z$-axes, find its direction cosines (NCERT).",
      "a": "$$l = \\cos 90^\\circ = 0, \\quad m = \\cos 135^\\circ = -\\frac{1}{\\sqrt{2}}, \\quad n = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}}$$\nVerify: $0^2 + \\frac{1}{2} + \\frac{1}{2} = 1$ ✓.",
      "trap": "Direction cosines CAN be negative (whenever the direction angle is obtuse, $\\in (90^\\circ, 180^\\circ]$)."
    },
    {
      "id": "math-26-087",
      "type": "problem",
      "subtopic": "2.6",
      "q": "If a variable line in two adjacent positions has direction cosines $(l,m,n)$ and $(l+\\delta l, m+\\delta m, n+\\delta n)$, what is $(\\delta\\theta)^2$ for the small angle $\\delta\\theta$ between them (NCERT Exemplar)?",
      "a": "Using $\\cos(\\delta\\theta) \\approx 1 - \\frac{(\\delta\\theta)^2}{2} = l(l+\\delta l) + m(m+\\delta m) + n(n+\\delta n)$ and expanding $(l+\\delta l)^2 + (m+\\delta m)^2 + (n+\\delta n)^2 = 1$:\n$$(\\delta\\theta)^2 = (\\delta l)^2 + (\\delta m)^2 + (\\delta n)^2$$",
      "trap": "Classic NCERT Exemplar result — remember $2(l\\delta l + m\\delta m + n\\delta n) = -(\\delta l^2 + \\delta m^2 + \\delta n^2)$."
    },
    {
      "id": "math-26-088",
      "type": "concept",
      "subtopic": "2.6",
      "q": "If the projections of a line segment $PQ$ on the $x, y, z$ axes are $p_1, p_2, p_3$, what is the length $PQ$ and its direction cosines?",
      "a": "$$PQ = \\sqrt{p_1^2 + p_2^2 + p_3^2}$$\n$$l = \\frac{p_1}{PQ}, \\quad m = \\frac{p_2}{PQ}, \\quad n = \\frac{p_3}{PQ}$$",
      "trap": "Projections on the three coordinate axes are literally the signed differences $(x_2-x_1, y_2-y_1, z_2-z_1)$."
    },
    {
      "id": "math-26-089",
      "type": "problem",
      "subtopic": "2.6",
      "q": "The projections of a directed line segment on the coordinate axes are $12, 4, 3$. Find its length and direction cosines.",
      "a": "1. Length $= \\sqrt{12^2 + 4^2 + 3^2} = \\sqrt{144 + 16 + 9} = \\sqrt{169} = 13$.\n2. Direction cosines $= \\left(\\frac{12}{13}, \\frac{4}{13}, \\frac{3}{13}\\right)$.",
      "trap": "Memorise common 3D Pythagorean quadruples to save time: $(1,2,2\\to 3)$, $(2,3,6\\to 7)$, $(3,4,12\\to 13)$, $(4,4,7\\to 9)$, $(12,4,3\\to 13)$!"
    },
    {
      "id": "math-26-090",
      "type": "formula",
      "subtopic": "2.7",
      "q": "Write the formulas for the **acute angle $\\theta$** between two lines in terms of DRs, DCs, and vectors, plus the parallel & perpendicular conditions.",
      "a": "$$\\cos\\theta = \\left|\\frac{a_1a_2 + b_1b_2 + c_1c_2}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}\\right| = |l_1l_2 + m_1m_2 + n_1n_2| = \\left|\\frac{\\vec{b}_1\\cdot\\vec{b}_2}{|\\vec{b}_1||\\vec{b}_2|}\\right|$$\n- **Perpendicular:** $a_1a_2 + b_1b_2 + c_1c_2 = 0$ (holds for skew perpendicular lines too!).\n- **Parallel:** $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$.",
      "trap": "Always keep the modulus $|\\cdot|$ so $\\cos\\theta \\ge 0$ (acute angle $\\theta \\in [0, \\pi/2]$)."
    },
    {
      "id": "math-26-091",
      "type": "problem",
      "subtopic": "2.7",
      "pyq": "JEE Main 23 Jan 2026 S1",
      "q": "The direction cosines of two lines satisfy $4l + m - n = 0$ and $2mn + 10nl + 3lm = 0$. Find $\\cos\\theta$ for the acute angle $\\theta$ between them.",
      "a": "1. From linear eq: $n = 4l + m$. Substitute into quadratic eq:\n   $2m(4l+m) + 10l(4l+m) + 3lm = 0 \\implies 40l^2 + 21lm + 2m^2 = 0$.\n2. Factor $(8l + m)(5l + 2m) = 0$:\n   - Case 1: $m = -8l \\implies n = -4l \\implies \\vec{b}_1 = (1, -8, -4)$, $|\\vec{b}_1| = 9$.\n   - Case 2: $m = -\\frac{5}{2}l \\implies \\vec{b}_2 = (2, -5, 3)$, $|\\vec{b}_2| = \\sqrt{38}$.\n3. $$\\cos\\theta = \\frac{|2 + 40 - 12|}{9\\sqrt{38}} = \\frac{30}{9\\sqrt{38}} = \\frac{10}{3\\sqrt{38}}$$",
      "trap": "Always eliminate one variable from the linear equation into the homogeneous quadratic to get two exact DR vectors!"
    },
    {
      "id": "math-26-092",
      "type": "problem",
      "subtopic": "2.7",
      "q": "Find the angle between the two lines whose direction cosines satisfy $l + m + n = 0$ and $l^2 + m^2 - n^2 = 0$ (NCERT Exemplar).",
      "a": "1. $n = -(l+m) \\implies l^2 + m^2 - (l+m)^2 = 0 \\implies -2lm = 0 \\implies l = 0$ or $m = 0$.\n2. If $l = 0$: $m = -n \\implies \\vec{b}_1 = (0, 1, -1)$.\n3. If $m = 0$: $l = -n \\implies \\vec{b}_2 = (1, 0, -1)$.\n4. $$\\cos\\theta = \\frac{|0 + 0 + 1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3} \\; (60^\\circ)$$",
      "trap": "Super-frequent JEE shortcut: $l+m+n=0$ and $al^2+bm^2+cn^2=0$ gives **perpendicular** lines iff $a + b + c = 0$!"
    },
    {
      "id": "math-26-093",
      "type": "formula",
      "subtopic": "2.7",
      "q": "State the **JEE Shortcut** for when the two lines given by $al + bm + cn = 0$ and $fmn + gnl + hlm = 0$ are **perpendicular**.",
      "a": "The two lines are perpendicular iff:\n$$\\frac{f}{a} + \\frac{g}{b} + \\frac{h}{c} = 0$$\nAnd for $l + m + n = 0$ with $ul^2 + vm^2 + wn^2 = 0$, the two lines are perpendicular iff:\n$$u + v + w = 0$$",
      "trap": "Saves 2 full minutes in JEE Main MCQs asking 'for what value of $k$ are the two lines perpendicular?'"
    },
    {
      "id": "math-26-094",
      "type": "problem",
      "subtopic": "2.7",
      "q": "Find the equations of the two lines through the origin which intersect the line $\\frac{x-3}{2} = \\frac{y-3}{1} = \\frac{z}{1}$ at an angle of $\\frac{\\pi}{3}$ each (NCERT Exemplar).",
      "a": "1. Any point on the line: $P(\\lambda) = (2\\lambda+3,\\; \\lambda+3,\\; \\lambda)$. DRs of $OP = (2\\lambda+3, \\lambda+3, \\lambda)$.\n2. Line DRs $= (2, 1, 1)$, $|\\vec{b}| = \\sqrt{6}$. Angle $= \\frac{\\pi}{3} \\implies \\cos\\frac{\\pi}{3} = \\frac{1}{2}$:\n$$\\frac{2(2\\lambda+3) + 1(\\lambda+3) + 1(\\lambda)}{\\sqrt{6}\\sqrt{(2\\lambda+3)^2 + (\\lambda+3)^2 + \\lambda^2}} = \\frac{1}{2}$$\n3. Simplify: $\\frac{6\\lambda+9}{\\sqrt{6}\\sqrt{6\\lambda^2+18\\lambda+18}} = \\frac{1}{2} \\implies 2(2\\lambda+3)^2 = 2(2\\lambda^2+6\\lambda+6) \\implies \\lambda^2 + 3\\lambda + 2 = 0$.\n4. $\\lambda = -1 \\implies P(1,2,-1)$ and $\\lambda = -2 \\implies P(-1,1,-2)$.\n**Lines:** $\\frac{x}{1}=\\frac{y}{2}=\\frac{z}{-1}$ and $\\frac{x}{-1}=\\frac{y}{1}=\\frac{z}{-2}$.",
      "trap": "Notice $6\\lambda+9 = 3(2\\lambda+3)$ and $6\\lambda^2+18\\lambda+18 = 6(\\lambda^2+3\\lambda+3)$ — factor out constants BEFORE squaring!"
    },
    {
      "id": "math-26-095",
      "type": "problem",
      "subtopic": "2.7",
      "q": "Find $p$ so that $\\frac{x-1}{3} = \\frac{y+2}{4} = \\frac{z-1}{p}$ and $\\frac{x-3}{2} = \\frac{y-1}{1} = \\frac{z+4}{-5}$ are perpendicular (NCERT).",
      "a": "Apply $a_1a_2 + b_1b_2 + c_1c_2 = 0$:\n$$3(2) + 4(1) + p(-5) = 0 \\implies 10 - 5p = 0 \\implies p = 2$$",
      "trap": "Always verify numerators are $(x-x_1), (y-y_1), (z-z_1)$ with $+1$ coefficients first."
    },
    {
      "id": "math-26-096",
      "type": "formula",
      "subtopic": "2.7",
      "q": "Write the **Lagrange Identity** expression for $\\sin\\theta$ between two lines with DRs $(a_1,b_1,c_1)$ and $(a_2,b_2,c_2)$.",
      "a": "$$\\sin\\theta = \\frac{\\sqrt{(a_1b_2-a_2b_1)^2 + (b_1c_2-b_2c_1)^2 + (c_1a_2-c_2a_1)^2}}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}} = \\frac{|\\vec{b}_1\\times\\vec{b}_2|}{|\\vec{b}_1||\\vec{b}_2|}$$",
      "trap": "If two lines are parallel, $\\sin\\theta = 0 \\iff \\vec{b}_1\\times\\vec{b}_2 = \\vec{0}$."
    },
    {
      "id": "math-26-097",
      "type": "problem",
      "subtopic": "2.7",
      "q": "Find the acute angle between the lines $\\frac{x-2}{2} = \\frac{y-1}{5} = \\frac{z+3}{-3}$ and $\\frac{x+2}{-1} = \\frac{y-4}{8} = \\frac{z-5}{4}$ (NCERT).",
      "a": "1. $\\vec{b}_1 = (2,5,-3)$, $|\\vec{b}_1| = \\sqrt{38}$.\n2. $\\vec{b}_2 = (-1,8,4)$, $|\\vec{b}_2| = \\sqrt{81} = 9$.\n3. $\\vec{b}_1\\cdot\\vec{b}_2 = -2 + 40 - 12 = 26$.\n$$\\cos\\theta = \\frac{26}{9\\sqrt{38}} \\implies \\theta = \\cos^{-1}\\!\\left(\\frac{26}{9\\sqrt{38}}\\right)$$",
      "trap": "Check the sign of every product in $\\vec{b}_1\\cdot\\vec{b}_2$."
    },
    {
      "id": "math-26-098",
      "type": "concept",
      "subtopic": "2.7",
      "q": "How is the **angle between two skew lines** defined?",
      "a": "Since skew lines do not meet, draw two lines through the **origin** parallel to each skew line (with the same direction vectors $\\vec{b}_1, \\vec{b}_2$) and take the **acute angle** between them:\n$$\\cos\\theta = \\frac{|\\vec{b}_1\\cdot\\vec{b}_2|}{|\\vec{b}_1||\\vec{b}_2|}$$",
      "trap": "Two skew lines CAN be perpendicular (orthogonal) — e.g., the $x$-axis and the line $x=0, y=1$ (parallel to $z$-axis)!"
    },
    {
      "id": "math-26-099",
      "type": "problem",
      "subtopic": "2.7",
      "q": "If three mutually perpendicular lines have direction cosines $(l_1,m_1,n_1)$, $(l_2,m_2,n_2)$, $(l_3,m_3,n_3)$, what is the value of $\\det\\begin{pmatrix}l_1&m_1&n_1\\\\l_2&m_2&n_2\\\\l_3&m_3&n_3\\end{pmatrix}$ and $l_1^2 + l_2^2 + l_3^2$?",
      "a": "The matrix $M$ is an **orthogonal matrix** ($M M^T = I$):\n1. $\\det(M) = \\mathbf{\\pm 1}$ ($+1$ for right-handed, $-1$ for left-handed).\n2. Columns are also unit vectors: **$l_1^2 + l_2^2 + l_3^2 = 1$** and $l_1m_1 + l_2m_2 + l_3m_3 = 0$.",
      "trap": "A line equally inclined to three mutually perpendicular lines has DCs $\\frac{l_1+l_2+l_3}{\\sqrt{3}}$, $\\frac{m_1+m_2+m_3}{\\sqrt{3}}$, $\\frac{n_1+n_2+n_3}{\\sqrt{3}}$!"
    },
    {
      "id": "math-26-100",
      "type": "formula",
      "subtopic": "2.8",
      "q": "Write the 3D **Section Formula**, **Centroid of Triangle**, and **Centroid of Tetrahedron**.",
      "a": "- **Section formula** ($m:n$ internally / externally): $\\left(\\frac{mx_2\\pm nx_1}{m\\pm n},\\; \\frac{my_2\\pm ny_1}{m\\pm n},\\; \\frac{mz_2\\pm nz_1}{m\\pm n}\\right)$.\n- **Centroid of $\\triangle ABC$:** $\\left(\\frac{\\sum x_i}{3}, \\frac{\\sum y_i}{3}, \\frac{\\sum z_i}{3}\\right)$.\n- **Centroid of Tetrahedron $ABCD$:** $\\left(\\frac{\\sum x_i}{4}, \\frac{\\sum y_i}{4}, \\frac{\\sum z_i}{4}\\right)$.",
      "trap": "Ratio in which the **$xy$-plane** divides $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ is **$-z_1 : z_2$** (positive = internal, negative = external)!"
    },
    {
      "id": "math-26-101",
      "type": "concept",
      "subtopic": "2.8",
      "q": "How do you find the **distance of a point $P$ from a line $L$ measured ALONG another given direction $\\vec{d}$** (frequent 2024–2026 JEE Main pattern)?",
      "a": "1. Write the ray from $P$ along direction $\\vec{d}$: $L': \\vec{r} = \\vec{p} + t\\vec{d}$.\n2. Find the **point of intersection** $Q$ of $L'$ with the target line $L$ (equate $P + t\\vec{d} = \\vec{a} + \\lambda\\vec{b}$).\n3. Required distance $= PQ = |t|\\cdot|\\vec{d}|$.",
      "trap": "Do NOT use the perpendicular distance formula — 'along a line with DRs $(a,b,c)$' means oblique intersection along $\\vec{d}$!"
    },
    {
      "id": "math-26-102",
      "type": "problem",
      "subtopic": "2.8",
      "q": "Find the distance of point $P(1, -2, 3)$ from the line $L: \\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z-3}{4}$ measured along the direction $\\vec{d} = (2, 7, 4)$.",
      "a": "1. Line through $P$ along $\\vec{d}$: $Q(t) = (1+2t,\\; -2+7t,\\; 3+4t)$.\n2. Intersect with $L: (1+2\\lambda,\\; 2+3\\lambda,\\; 3+4\\lambda)$:\n   - From $x$: $1+2t = 1+2\\lambda \\implies t = \\lambda$.\n   - From $y$: $-2+7t = 2+3t \\implies 4t = 4 \\implies t = 1, \\lambda = 1$.\n   - Check $z$: $3+4(1) = 7$ and $3+4(1) = 7$ ✓!\n3. Distance $PQ = |t|\\cdot|\\vec{d}| = 1\\cdot\\sqrt{4+49+16} = \\mathbf{\\sqrt{69}}$.",
      "trap": "Verify in the third coordinate ($z$) so you're certain the ray actually hits $L$!"
    },
    {
      "id": "math-26-103",
      "type": "formula",
      "subtopic": "2.8",
      "q": "Write the formula for the **length of projection** of a segment joining $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ onto a line with direction cosines $(l, m, n)$.",
      "a": "$$\\text{Projection length} = |(x_2-x_1)l + (y_2-y_1)m + (z_2-z_1)n| = |\\overrightarrow{PQ}\\cdot\\hat{b}|$$",
      "trap": "Always divide by $\\sqrt{a^2+b^2+c^2}$ if direction **ratios** $(a,b,c)$ are given instead of direction **cosines**!"
    },
    {
      "id": "math-26-104",
      "type": "problem",
      "subtopic": "2.8",
      "q": "Find the length of projection of the line segment joining $P(1,2,3)$ and $Q(4,6,5)$ on the line $\\frac{x}{2} = \\frac{y}{1} = \\frac{z}{-2}$.",
      "a": "1. $\\overrightarrow{PQ} = (3, 4, 2)$.\n2. Unit direction vector of line: $\\hat{b} = \\frac{1}{3}(2, 1, -2)$.\n$$\\text{Projection} = \\left|\\frac{3(2) + 4(1) + 2(-2)}{3}\\right| = \\frac{|6+4-4|}{3} = 2$$",
      "trap": "Projection length is always non-negative (take $|\\cdot|$)."
    },
    {
      "id": "math-26-105",
      "type": "problem",
      "subtopic": "2.8",
      "q": "Find the ratio in which the $yz$-plane divides the segment joining $A(-2, 4, 7)$ and $B(3, -5, 8)$, and find the point of intersection (NCERT Class 11).",
      "a": "1. On the $yz$-plane, $x = 0$.\n2. Ratio $= -x_1 : x_2 = -(-2) : 3 = \\mathbf{2 : 3}$ (internally).\n3. Point $= \\left(0,\\; \\frac{2(-5)+3(4)}{5},\\; \\frac{2(8)+3(7)}{5}\\right) = \\left(0, \\frac{2}{5}, \\frac{37}{5}\\right)$.",
      "trap": "For the $yz$-plane ($x=0$), ratio is $-x_1:x_2$; for $zx$-plane ($y=0$), $-y_1:y_2$; for $xy$-plane ($z=0$), $-z_1:z_2$!"
    }
  ]
});
