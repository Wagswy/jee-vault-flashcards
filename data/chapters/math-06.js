// JEE Vault v3 — Mathematics: Sequence & Series (110 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "math-06",
  "subject": "Mathematics",
  "name": "Sequence & Series",
  "class": "11",
  "section": "Algebra",
  "priority": "High",
  "weightage": 7.0,
  "upgraded": true,
  "books": "Rationalised NCERT Class 11 Ch. 8 -> 2024-2026 JEE Main PYQs (Competishun, Canvas Classes)",
  "strategy": "#4 overall JEE Main unit (1.7 Q/paper across 57/58 shifts in 2024-2026; share rose to 7.0%). Despite NTA trimming special series/AGP from the syllabus bullet list, telescoping (Vn), Sophie Germain biquadratics, and infinite AGP were heavily tested across 2024-2026 alongside AP symmetry and GP.",
  "cards": [
    {
      "type": "formula",
      "subtopic": "4.1",
      "q": "State the **$n$-th term ($a_n$)**, **$k$-th term from the end**, and **sum of $n$ terms ($S_n$)** of an Arithmetic Progression (AP) with first term $a$, common difference $d$, and last term $l$.",
      "a": "$$a_n = a + (n-1)d, \\qquad a_k^{\\text{end}} = l - (k-1)d$$\n$$S_n = \\frac{n}{2}\\big[2a + (n-1)d\\big] = \\frac{n}{2}(a + l) = n \\cdot a_{\\text{mid}}$$\n- **Validity:** All $a, d \\in \\mathbb{R}$, $n \\in \\mathbb{N}$.\n- **Midpoint shortcut:** When $n$ is odd, $S_n = n \\cdot a_{(n+1)/2}$ (e.g., $S_7 = 7a_4$, $S_{15} = 15a_8$).",
      "trap": "Don't forget $S_{2m-1} = (2m-1)a_m$: JEE Main loves giving $S_7 = 7$ to hide $a_4 = 1$ in one step!",
      "id": "math-06-001"
    },
    {
      "type": "formula",
      "subtopic": "4.1",
      "q": "If the sum of the first $n$ terms of an AP is written as a quadratic **$S_n = An^2 + Bn$**, how do you read off $a_1$, $d$, and $a_n$ in **2 seconds**?",
      "a": "- **First term:** $a_1 = S_1 = A + B$\n- **Common difference:** $d = 2A$ (twice the coefficient of $n^2$)\n- **General term:** $a_n = S_n - S_{n-1} = 2An + (B - A)$\n- **Ratio of $n$-th terms from ratio of sums:** If $\\frac{S_n}{S'_n} = f(n)$, replace $n \\to 2n-1$ to get $\\frac{a_n}{a'_n} = f(2n-1)$.",
      "trap": "The $n \\to 2n-1$ trick works ONLY for ratios of sums of two APs (since $\\frac{S_{2n-1}}{S'_{2n-1}} = \\frac{(2n-1)a_n}{(2n-1)a'_n} = \\frac{a_n}{a'_n}$).",
      "id": "math-06-002"
    },
    {
      "type": "exception",
      "subtopic": "4.1",
      "q": "**Classic NCERT / JEE Trap:** Is a sequence with **$S_n = An^2 + Bn + C$** (where $C \\ne 0$) an Arithmetic Progression?",
      "a": "**NO!** A sequence is an AP **if and only if $S_n = An^2 + Bn$ with zero constant term ($C = 0$)**.\n- When $C \\ne 0$: $a_1 = S_1 = A + B + C$, whereas for $n \\ge 2$, $a_n = S_n - S_{n-1} = 2An + (B - A)$.\n- Thus $a_2, a_3, a_4, \\dots$ form an AP (from the **2nd term onward**), but $a_1$ breaks the common difference by $C$.",
      "trap": "Never blindly plug $n=1$ into $a_n = S_n - S_{n-1}$ without checking whether $S_0 = 0$!",
      "id": "math-06-003"
    },
    {
      "type": "concept",
      "subtopic": "4.1",
      "q": "What are the **symmetric term choices** for 3, 4, or 5 terms in AP, and when should you use them?",
      "a": "- **3 terms:** $a-d,\\; a,\\; a+d$ (common difference $d$, sum $= 3a$)\n- **4 terms:** $a-3d,\\; a-d,\\; a+d,\\; a+3d$ (common difference **$2d$**, sum $= 4a$)\n- **5 terms:** $a-2d,\\; a-d,\\; a,\\; a+d,\\; a+2d$ (common difference $d$, sum $= 5a$)\n- **When to use:** Whenever the **sum** of the terms is given (immediately fixes $a$!).",
      "trap": "For 4 symmetric terms, the common difference is $2d$, NOT $d$! Don't report $d$ when asked for the common difference.",
      "id": "math-06-004"
    },
    {
      "type": "concept",
      "subtopic": "4.1",
      "q": "What are the **4 core structural properties of an AP** tested repeatedly in JEE Main 2024–2026?",
      "a": "1. **Equidistant pair sum:** $a_k + a_{n+1-k} = a_1 + a_n$ for all $1 \\le k \\le n$.\n2. **Linearity:** Adding/subtracting a constant or multiplying/dividing by a non-zero constant preserves AP.\n3. **Block sums:** If an AP has $2k$ terms, $S_{\\text{even}} - S_{\\text{odd}} = k d$ and $l - a = (2k-1)d$.\n4. **Maximum/Minimum $S_n$:** For a decreasing AP ($a>0, d<0$), $S_n$ is maximized at the largest $n$ with $a_n \\ge 0$ (if $a_m = 0$, both $S_{m-1}$ and $S_m$ are equal maxima).",
      "trap": "If $a_m = 0$, there are **two** values of $n$ ($m-1$ and $m$) giving the exact same maximum sum.",
      "id": "math-06-005"
    },
    {
      "type": "formula",
      "subtopic": "4.1",
      "q": "State the **standard AP sum identities**: (i) if $S_p = S_q$ ($p \\ne q$), what is $S_{p+q}$? (ii) if $p a_p = q a_q$ ($p \\ne q$), what is $a_{p+q}$? (iii) if $a_p = 1/q$ and $a_q = 1/p$, what is $S_{pq}$?",
      "a": "1. $S_p = S_q \\;(p \\ne q) \\implies S_{p+q} = 0$.\n2. $p a_p = q a_q \\;(p \\ne q) \\implies a_{p+q} = 0$.\n3. $a_p = \\frac{1}{q},\\; a_q = \\frac{1}{p} \\;(p \\ne q) \\implies a = d = \\frac{1}{pq},\\; a_{pq} = 1,\\; S_{pq} = \\frac{pq+1}{2}$.\n4. $S_p = q,\\; S_q = p \\;(p \\ne q) \\implies S_{p+q} = -(p+q)$.",
      "trap": "All four identities require $p \\ne q$ so you can legally divide by $(p - q)$.",
      "id": "math-06-006"
    },
    {
      "type": "diagram",
      "subtopic": "4.1",
      "q": "Visualise **AP Equidistant Pair Symmetry** and how it collapses block sums like $S_{30} - S_{10}$ in terms of $S_{40}$.",
      "a": "Every pair symmetric around the midpoint has the same sum $a_1 + a_n$:\n- $S_{30} - S_{10} = a_{11} + a_{12} + \\dots + a_{30}$ has $20$ terms $= 10$ pairs.\n- Each pair $(a_{11}+a_{30}) = (a_1+a_{40})$, so $S_{30} - S_{10} = 10(a_1+a_{40}) = \\frac{1}{2}\\cdot 20(a_1+a_{40}) = \\frac{1}{2}S_{40}$.",
      "diagramSvg": "<svg viewBox=\"0 0 420 155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:8px auto;\"><rect x=\"4\" y=\"4\" width=\"412\" height=\"147\" rx=\"10\" fill=\"rgba(139,92,246,0.08)\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/><text x=\"210\" y=\"24\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#a78bfa\">AP Equidistant Pair Symmetry: a_k + a_(n+1-k) = a_1 + a_n</text><g font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\"><circle cx=\"48\" cy=\"108\" r=\"18\" fill=\"rgba(139,92,246,0.22)\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/><text x=\"48\" y=\"112\" fill=\"currentColor\">a₁</text><circle cx=\"112\" cy=\"108\" r=\"18\" fill=\"rgba(59,130,246,0.20)\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><text x=\"112\" y=\"112\" fill=\"currentColor\">a₂</text><circle cx=\"176\" cy=\"108\" r=\"18\" fill=\"rgba(16,185,129,0.20)\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"176\" y=\"112\" fill=\"currentColor\">a₃</text><text x=\"214\" y=\"112\" font-size=\"15\" fill=\"currentColor\">…</text><circle cx=\"252\" cy=\"108\" r=\"18\" fill=\"rgba(16,185,129,0.20)\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"252\" y=\"112\" fill=\"currentColor\">aₙ₋₂</text><circle cx=\"316\" cy=\"108\" r=\"18\" fill=\"rgba(59,130,246,0.20)\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><text x=\"316\" y=\"112\" fill=\"currentColor\">aₙ₋₁</text><circle cx=\"376\" cy=\"108\" r=\"18\" fill=\"rgba(139,92,246,0.22)\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/><text x=\"376\" y=\"112\" fill=\"currentColor\">aₙ</text></g><path d=\"M48,90 Q212,26 376,90\" fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"2\"/><path d=\"M112,90 Q214,46 316,90\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><path d=\"M176,90 Q214,66 252,90\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.8\"/><text x=\"210\" y=\"143\" text-anchor=\"middle\" font-size=\"11\" fill=\"#a78bfa\">Middle block trick: S₃₀ − S₁₀ = ½ S₄₀ (all 10 pairs sum to a₁ + a₄₀)</text></svg>",
      "trap": "Spot index symmetry ($11 + 30 = 1 + 40 = 41$) before writing simultaneous equations in $a$ and $d$!",
      "id": "math-06-007"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2026 (22 Jan S1)",
      "q": "**JEE Main 2026 (22 Jan S1):** In an AP, if $S_4 = 6$ and $S_6 = 4$, find **$S_{12}$**.",
      "a": "**Answer: $-22$**\n- Write $S_n = An^2 + Bn$:\n  - $S_4 = 16A + 4B = 6 \\implies 4A + B = \\frac{3}{2}$.\n  - $S_6 = 36A + 6B = 4 \\implies 6A + B = \\frac{2}{3}$.\n- Subtract: $2A = \\frac{2}{3} - \\frac{3}{2} = -\\frac{5}{6} \\implies A = -\\frac{5}{12}$, $B = \\frac{3}{2} + \\frac{5}{3} = \\frac{19}{6}$.\n- Therefore $S_{12} = 144\\left(-\\frac{5}{12}\\right) + 12\\left(\\frac{19}{6}\\right) = -60 + 38 = -22$.",
      "trap": "Using $S_n = An^2 + Bn$ is faster and less error-prone than solving for $a$ and $d$ separately.",
      "id": "math-06-008"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2026 (23 Jan S2)",
      "q": "**JEE Main 2026 (23 Jan S2):** For an AP with sum $S_n = \\alpha n^2 + \\beta n$, if $a_{10} = 59$ and $a_6 = 7a_1$, find **$\\alpha + \\beta$**.",
      "a": "**Answer: $5$**\n- Notice $\\alpha + \\beta = S_1 = a_1$.\n- From $a_6 = 7a_1$: $a_1 + 5d = 7a_1 \\implies d = \\frac{6}{5}a_1$.\n- Plug into $a_{10} = 59$: $a_1 + 9\\left(\\frac{6}{5}a_1\\right) = \\frac{59}{5}a_1 = 59 \\implies a_1 = 5$.\n- Hence $\\alpha + \\beta = a_1 = 5$.",
      "trap": "You don't even need $\\alpha$ and $\\beta$ individually — recognize $\\alpha + \\beta = S_1 = a_1$ immediately!",
      "id": "math-06-009"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2026 (24 Jan S1)",
      "q": "**JEE Main 2026 (24 Jan S1):** An AP has $a_1 > 0$, common difference $d = -\\frac{3}{4}$, $a_n = \\frac{a_1}{4}$, and $S_n = \\frac{525}{2}$. Find **$S_{17}$**.",
      "a": "**Answer: $238$**\n- $a_n = a_1 + (n-1)\\left(-\\frac{3}{4}\\right) = \\frac{a_1}{4} \\implies \\frac{3}{4}a_1 = \\frac{3}{4}(n-1) \\implies a_1 = n - 1$.\n- $S_n = \\frac{n}{2}\\left(a_1 + \\frac{a_1}{4}\\right) = \\frac{5n(n-1)}{8} = \\frac{525}{2} \\implies n(n-1) = 420 = 21 \\times 20 \\implies n = 21$, $a_1 = 20$.\n- Therefore $S_{17} = \\frac{17}{2}\\left[2(20) + 16\\left(-\\frac{3}{4}\\right)\\right] = \\frac{17}{2}(40 - 12) = 17 \\times 14 = 238$.",
      "trap": "Factor $420 = 21 \\times 20$ by inspection instead of using the quadratic formula.",
      "id": "math-06-010"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2026 (28 Jan S1)",
      "q": "**JEE Main 2026 (28 Jan S1):** Two APs $\\{a_n\\}$ and $\\{b_n\\}$ satisfy $d_a = d_b + 13$, $b_{31} = -277$, $b_{43} = -385$, and $a_{78} = 327$. Find **$a_1$**.",
      "a": "**Answer: $19$**\n- From $\\{b_n\\}$: $d_b = \\frac{b_{43} - b_{31}}{43 - 31} = \\frac{-385 - (-277)}{12} = \\frac{-108}{12} = -9$.\n- Hence $d_a = -9 + 13 = 4$.\n- From $a_{78} = a_1 + 77d_a = 327$: $a_1 = 327 - 77(4) = 327 - 308 = 19$.",
      "trap": "Always use $d = \\frac{b_m - b_k}{m - k}$ directly; never waste time finding $b_1$.",
      "id": "math-06-011"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2026 (4 Apr S1)",
      "q": "**JEE Main 2026 (4 Apr S1):** An AP of 30 non-negative terms has first term $a_1 = \\frac{10}{3}$ and sum $S_{30} = (a_{30})^3$. Find the common difference **$d$**.",
      "a": "**Answer: $\\frac{5}{87}$**\n- Let $L = a_{30} \\ge 0$. Then $S_{30} = \\frac{30}{2}\\left(\\frac{10}{3} + L\\right) = 50 + 15L$.\n- Given $L^3 = 15L + 50 \\implies L^3 - 15L - 50 = 0 \\implies (L - 5)(L^2 + 5L + 10) = 0$.\n- Since $L^2 + 5L + 10 > 0$ for all real $L$, the unique real root is $L = 5$.\n- Thus $d = \\frac{a_{30} - a_1}{29} = \\frac{5 - 10/3}{29} = \\frac{5}{87}$.",
      "trap": "Divide by $29$ (not $30$) when finding $d$ from $a_1$ and $a_{30}$!",
      "id": "math-06-012"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2026 (5 Apr S1)",
      "q": "**JEE Main 2026 (5 Apr S1):** If the sum of the first $n$ terms of an AP is $S_n = 3n^2 + 5n$, find **$\\sum_{k=1}^{10} a_k^2$**.",
      "a": "**Answer: $15220$**\n- Read off directly: $a_1 = 3+5 = 8$, $d = 2(3) = 6 \\implies a_k = 6k + 2$.\n- Expand: $\\sum_{k=1}^{10} (36k^2 + 24k + 4) = 36\\sum k^2 + 24\\sum k + 40$.\n- Using $\\sum_{1}^{10} k = 55$ and $\\sum_{1}^{10} k^2 = 385$:\n  $$36(385) + 24(55) + 40 = 13860 + 1320 + 40 = 15220$$",
      "trap": "Memorize $\\sum_{1}^{10} k = 55$, $\\sum_{1}^{10} k^2 = 385$, $\\sum_{1}^{10} k^3 = 3025$ — they appear constantly in Section B!",
      "id": "math-06-013"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2025 (24 Jan S2)",
      "q": "**JEE Main 2025 (24 Jan S2):** For an AP, $S_{40} = 1030$ and $S_{12} = 57$. Find **$S_{30} - S_{10}$**.",
      "a": "**Answer: $515$**\n- By AP equidistant symmetry:\n  $$S_{30} - S_{10} = a_{11} + a_{12} + \\dots + a_{30} = 10(a_{11} + a_{30})$$\n- Since $11 + 30 = 1 + 40 = 41$, we have $a_{11} + a_{30} = a_1 + a_{40}$.\n- Meanwhile $S_{40} = 20(a_1 + a_{40}) = 1030 \\implies S_{30} - S_{10} = \\frac{S_{40}}{2} = 515$.",
      "trap": "$S_{12} = 57$ is a complete **distractor**! Always check pair symmetry before solving a $2 \\times 2$ system.",
      "id": "math-06-014"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2025 (23 Jan S1)",
      "q": "**JEE Main 2025 (23 Jan S1):** In an AP with first term $a = 3$, the sum of the first 4 terms is $\\frac{1}{5}$ of the sum of the next 4 terms ($S_4 = \\frac{1}{5}(S_8 - S_4)$). Find **$S_{20}$**.",
      "a": "**Answer: $-1080$**\n- Given $6S_4 = S_8$: $6 \\cdot 2(6 + 3d) = 4(6 + 7d) \\implies 72 + 36d = 24 + 28d \\implies 8d = -48 \\implies d = -6$.\n- Therefore $S_{20} = \\frac{20}{2}\\big[2(3) + 19(-6)\\big] = 10(6 - 114) = -1080$.",
      "trap": "Read carefully: \"sum of the **next** 4 terms\" is $S_8 - S_4$, NOT $S_8$!",
      "id": "math-06-015"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2025 (29 Jan S1)",
      "q": "**JEE Main 2025 (29 Jan S1):** An AP of positive integers has $S_3 = 54$ and $1600 < S_{20} < 1800$. Find **$a_{11}$**.",
      "a": "**Answer: $90$**\n- $S_3 = 3a_2 = 54 \\implies a_2 = 18 \\implies a_1 = 18 - d$.\n- $S_{20} = 10\\big[2(18-d) + 19d\\big] = 360 + 170d$.\n- Inequality: $1600 < 360 + 170d < 1800 \\implies 1240 < 170d < 1440 \\implies 7.29 < d < 8.47$.\n- Since terms are integers, $d = 8$ and $a_1 = 10$, giving $a_{11} = 10 + 10(8) = 90$.",
      "trap": "Use $S_3 = 3a_2$ immediately so $S_{20}$ becomes a single-variable inequality in $d$.",
      "id": "math-06-016"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2025 (2 Apr S1)",
      "q": "**JEE Main 2025 (2 Apr S1):** In an AP with $a_1 \\ne 0$, $\\sum_{k=1}^{12} a_{2k-1} = -\\frac{72}{5}a_1$. If $S_n = 0$ ($n > 0$), find **$n$**.",
      "a": "**Answer: $11$**\n- The 12 odd-indexed terms $a_1, a_3, \\dots, a_{23}$ form an AP with common difference $2d$, so:\n  $$\\sum_{k=1}^{12} a_{2k-1} = \\frac{12}{2}(a_1 + a_{23}) = 12(a_1 + 11d) = -\\frac{72}{5}a_1$$\n- Divide by 12: $a_1 + 11d = -\\frac{6}{5}a_1 \\implies 11d = -\\frac{11}{5}a_1 \\implies d = -\\frac{a_1}{5}$.\n- Now $S_n = \\frac{n}{2}\\left[2a_1 + (n-1)\\left(-\\frac{a_1}{5}\\right)\\right] = 0 \\implies 2 = \\frac{n-1}{5} \\implies n = 11$.",
      "trap": "The common difference of odd-indexed terms $a_{2k-1}$ is $2d$, not $d$.",
      "id": "math-06-017"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2025 (7 Apr S2)",
      "q": "**JEE Main 2025 (7 Apr S2):** In an AP, $S_n = 700$, $a_6 = 7$, and $S_7 = 7$. Find **$a_n$**.",
      "a": "**Answer: $64$**\n- From $S_7 = 7a_4 = 7 \\implies a_4 = 1$.\n- With $a_6 = 7$: $2d = a_6 - a_4 = 6 \\implies d = 3$, and $a_1 = 1 - 3(3) = -8$.\n- $S_n = \\frac{n}{2}\\big[-16 + 3(n-1)\\big] = 700 \\implies 3n^2 - 19n - 1400 = 0 \\implies (n - 25)(3n + 56) = 0 \\implies n = 25$.\n- Hence $a_{25} = -8 + 24(3) = 64$.",
      "trap": "Always check $a_n$ (not $n$) at the end — many students stop at $n = 25$!",
      "id": "math-06-018"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2024 (27 Jan S2)",
      "q": "**JEE Main 2024 (27 Jan S2):** Find the **20th term from the end** of the AP $20,\\; 19\\frac{1}{4},\\; 18\\frac{1}{2},\\; \\dots,\\; -129\\frac{1}{4}$.",
      "a": "**Answer: $-115$**\n- Common difference $d = 19\\frac{1}{4} - 20 = -\\frac{3}{4}$, last term $l = -129\\frac{1}{4} = -\\frac{517}{4}$.\n- 20th term from the end:\n  $$a_{20}^{\\text{end}} = l - 19d = -\\frac{517}{4} - 19\\left(-\\frac{3}{4}\\right) = \\frac{-517 + 57}{4} = \\frac{-460}{4} = -115$$",
      "trap": "Watch the double minus in $l - (k-1)d$ when $d < 0$! You don't need the total number of terms.",
      "id": "math-06-019"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2025 (22 Jan S2)",
      "q": "**JEE Main 2025 (22 Jan S2):** An AP has an even number of terms ($2k$). The sum of odd-placed terms is $40$, the sum of even-placed terms is $55$, and the last term exceeds the first by $27$. Find **$k$** (or total terms $2k$).",
      "a": "**Answer: $k = 5$ (total $10$ terms)**\n- $S_{\\text{even}} - S_{\\text{odd}} = kd = 55 - 40 = 15$.\n- $l - a = (2k - 1)d = 27$.\n- Divide the two equations: $\\frac{2k - 1}{k} = \\frac{27}{15} = \\frac{9}{5} \\implies 10k - 5 = 9k \\implies k = 5$ (and $d = 3$).",
      "trap": "Memorize $S_{\\text{even}} - S_{\\text{odd}} = kd$ for a $2k$-term AP — solves this classic problem in 10 seconds.",
      "id": "math-06-020"
    },
    {
      "type": "pyq",
      "subtopic": "4.1",
      "year": "2025 (29 Jan S2)",
      "q": "**JEE Main 2025 (29 Jan S2):** For an AP $\\{a_n\\}$, if $a_1 + (a_5 + a_{10} + a_{15} + \\dots + a_{2020}) + a_{2024} = 2233$, find **$S_{2024}$**.",
      "a": "**Answer: $11132$**\n- Count terms in the sum: $5, 10, \\dots, 2020$ has $\\frac{2020}{5} = 404$ terms, plus $a_1$ and $a_{2024}$ gives **$406$ terms** ($203$ pairs).\n- Pair them symmetrically: $(a_1 + a_{2024})$, $(a_5 + a_{2020})$, $(a_{10} + a_{2015}), \\dots$ — every pair has index sum $2025$, so each equals $a_1 + a_{2024}$!\n- Thus $203(a_1 + a_{2024}) = 2233 \\implies a_1 + a_{2024} = 11$.\n- Hence $S_{2024} = \\frac{2024}{2}(a_1 + a_{2024}) = 1012 \\times 11 = 11132$.",
      "trap": "Don't forget to include $a_1$ and $a_{2024}$ in the term count ($404 + 2 = 406$ terms = $203$ pairs)!",
      "id": "math-06-021"
    },
    {
      "type": "problem",
      "subtopic": "4.1",
      "q": "Find the **maximum possible sum** of the decreasing AP $50, 47, 44, \\dots$.",
      "a": "**Answer: $442$ (at $n = 17$)**\n- Here $a = 50$, $d = -3$. Require $a_n \\ge 0$: $50 - 3(n-1) \\ge 0 \\implies n - 1 \\le \\frac{50}{3} = 16.67 \\implies n = 17$.\n- $S_{17} = \\frac{17}{2}\\big[2(50) + 16(-3)\\big] = \\frac{17}{2}(52) = 17 \\times 26 = 442$.",
      "trap": "Since $a_{17} = 2 > 0$ and $a_{18} = -1 < 0$, the maximum occurs uniquely at $n = 17$.",
      "id": "math-06-022"
    },
    {
      "type": "formula",
      "subtopic": "4.2",
      "q": "How do you find the **common terms** of two finite APs (with common differences $d_1, d_2$ and last terms $L_1, L_2$)?",
      "a": "1. **Find the first common term $c_1$** by listing a few terms of the AP with the larger $d$ and checking membership in the other.\n2. **Common difference of common AP:** $D = \\operatorname{lcm}(d_1, d_2)$.\n3. **Upper bound:** $c_1 + (k - 1)D \\le \\min(L_1, L_2)$.\n4. **Count of common terms:** $k = \\left\\lfloor \\frac{\\min(L_1, L_2) - c_1}{D} \\right\\rfloor + 1$ (if $c_1 \\le \\min(L_1, L_2)$).",
      "trap": "NEVER take $\\operatorname{lcm}(a_1, a_2)$ as the first common term! Only the common difference uses $\\operatorname{lcm}(d_1, d_2)$.",
      "id": "math-06-023"
    },
    {
      "type": "formula",
      "subtopic": "4.2",
      "q": "Write the **Inclusion–Exclusion formula** for counting integers in $[A, B]$ divisible by $p$ or $q$, and for finding $|A \\cup B|$ of two finite APs.",
      "a": "- **Union size:** $|A \\cup B| = |A| + |B| - |A \\cap B|$.\n- **Multiples of $m$ in $[A, B]$:** $N(m) = \\left\\lfloor \\frac{B}{m} \\right\\rfloor - \\left\\lfloor \\frac{A - 1}{m} \\right\\rfloor$.\n- **Neither divisible by $p$ nor $q$:** $(B - A + 1) - N(p) - N(q) + N(\\operatorname{lcm}(p, q))$.",
      "trap": "Use $\\lfloor (A-1)/m \\rfloor$ (not $\\lfloor A/m \\rfloor$) so you don't accidentally drop $A$ when $m \\mid A$!",
      "id": "math-06-024"
    },
    {
      "type": "exception",
      "subtopic": "4.2",
      "q": "What is the #1 trap when counting common terms of two APs given by their **number of terms** (e.g., 101 terms and 71 terms)?",
      "a": "You MUST compute **both last terms** $L_1$ and $L_2$ and cap the common AP at **$\\min(L_1, L_2)$** — the AP with fewer terms can still have a LARGER last term if its common difference is bigger!\n- Example: $1, 6, 11, \\dots$ (101 terms $\\implies L_1 = 501$) vs $9, 16, 23, \\dots$ (71 terms $\\implies L_2 = 499$). Here $\\min(L_1, L_2) = 499$.",
      "trap": "Always compare actual last values $L_1$ and $L_2$, never term counts $n_1$ and $n_2$.",
      "id": "math-06-025"
    },
    {
      "type": "pyq",
      "subtopic": "4.2",
      "year": "2024 (27 Jan S1)",
      "q": "**JEE Main 2024 (27 Jan S1):** Find the number of **common terms** between the APs $4, 9, 14, \\dots$ (up to 25 terms) and $3, 6, 9, \\dots$ (up to 37 terms).",
      "a": "**Answer: $7$**\n- Last terms: $L_1 = 4 + 24(5) = 124$; $L_2 = 3 + 36(3) = 111 \\implies \\min(L_1, L_2) = 111$.\n- First common term: $c_1 = 9$. Common difference: $D = \\operatorname{lcm}(5, 3) = 15$.\n- $9 + (k-1)(15) \\le 111 \\implies 15(k-1) \\le 102 \\implies k - 1 \\le 6 \\implies k = 7$ (terms: $9, 24, 39, 54, 69, 84, 99$).",
      "trap": "Using $L_1 = 124$ instead of $\\min(124, 111) = 111$ would wrongly include $114$ and give $8$.",
      "id": "math-06-026"
    },
    {
      "type": "pyq",
      "subtopic": "4.2",
      "year": "2024 (1 Feb S1)",
      "q": "**JEE Main 2024 (1 Feb S1):** Find the **sum of all common terms** of the two APs $3, 7, 11, \\dots, 403$ and $2, 5, 8, \\dots, 404$.",
      "a": "**Answer: $6699$**\n- First common term: listing $3, 7, 11$ vs $2, 5, 8, 11$ gives $c_1 = 11$.\n- $D = \\operatorname{lcm}(4, 3) = 12$, upper bound $\\min(403, 404) = 403$.\n- $11 + 12(k-1) \\le 403 \\implies 12(k-1) \\le 392 \\implies k - 1 \\le 32 \\implies k = 33$, last common term $c_{33} = 395$.\n- Sum $= \\frac{33}{2}(11 + 395) = 33 \\times 203 = 6699$.",
      "trap": "Always check the last common term $11 + 32(12) = 395 \\le 403$ so you can use $\\frac{k}{2}(c_1 + c_k)$ cleanly.",
      "id": "math-06-027"
    },
    {
      "type": "pyq",
      "subtopic": "4.2",
      "year": "2025 (4 Apr S1)",
      "q": "**JEE Main 2025 (4 Apr S1):** Let $A$ be the first 2025 terms of $1, 6, 11, \\dots$ and $B$ be the first 2025 terms of $9, 16, 23, \\dots$. Find **$n(A \\cup B)$**.",
      "a": "**Answer: $3761$**\n- Last terms: $L_A = 1 + 2024(5) = 10121$; $L_B = 9 + 2024(7) = 14177 \\implies \\min = 10121$.\n- First common term: $1, 6, 11, 16 \\to c_1 = 16$; $D = \\operatorname{lcm}(5, 7) = 35$.\n- $16 + 35(k-1) \\le 10121 \\implies 35(k-1) \\le 10105 \\implies k - 1 \\le 288 \\implies |A \\cap B| = 289$.\n- Therefore $n(A \\cup B) = 2025 + 2025 - 289 = 3761$.",
      "trap": "Don't forget to subtract $|A \\cap B|$ from $|A| + |B|$ — the question asks for the union, not the intersection!",
      "id": "math-06-028"
    },
    {
      "type": "pyq",
      "subtopic": "4.2",
      "year": "2026 (2 Apr S1)",
      "q": "**JEE Main 2026 (2 Apr S1):** How many **common terms** of $1, 6, 11, \\dots$ (101 terms) and $9, 16, 23, \\dots$ (71 terms) are **divisible by 3**?",
      "a": "**Answer: $5$**\n- Last terms: $L_1 = 1 + 100(5) = 501$; $L_2 = 9 + 70(7) = 499 \\implies \\min = 499$.\n- Common AP of the two sequences: $c_1 = 16$, $D = \\operatorname{lcm}(5, 7) = 35 \\implies 16, 51, 86, 121, \\dots$\n- Terms divisible by $3$: first is $51$, new step is $\\operatorname{lcm}(35, 3) = 105$.\n- $51 + 105(m-1) \\le 499 \\implies 105(m-1) \\le 448 \\implies m - 1 \\le 4 \\implies m = 5$ ($51, 156, 261, 366, 471$).",
      "trap": "Imposing divisibility by 3 simply intersects with a 3rd AP ($d_3 = 3$), multiplying the step to $\\operatorname{lcm}(35, 3) = 105$.",
      "id": "math-06-029"
    },
    {
      "type": "pyq",
      "subtopic": "4.2",
      "year": "2024 (6 Apr S1)",
      "q": "**JEE Main 2024 (6 Apr S1):** How many integers in **$[100, 700]$** are divisible by **neither 3 nor 4**?",
      "a": "**Answer: $300$**\n- Total integers in $[100, 700]$: $700 - 100 + 1 = 601$.\n- $N(3) = \\lfloor 700/3 \\rfloor - \\lfloor 99/3 \\rfloor = 233 - 33 = 200$.\n- $N(4) = \\lfloor 700/4 \\rfloor - \\lfloor 99/4 \\rfloor = 175 - 24 = 151$.\n- $N(12) = \\lfloor 700/12 \\rfloor - \\lfloor 99/12 \\rfloor = 58 - 8 = 50$.\n- Neither 3 nor 4: $601 - (200 + 151 - 50) = 601 - 301 = 300$.",
      "trap": "Check endpoint $100$: $4 \\mid 100$, so using $\\lfloor 100/4 \\rfloor = 25$ instead of $\\lfloor 99/4 \\rfloor = 24$ gives an off-by-1 error!",
      "id": "math-06-030"
    },
    {
      "type": "problem",
      "subtopic": "4.2",
      "q": "Find all **common terms** of the three finite APs: $2, 5, 8, \\dots, 101$; $3, 7, 11, \\dots, 103$; and $1, 6, 11, \\dots, 101$.",
      "a": "**Answer: $2$ terms ($11$ and $71$)**\n- Upper bound: $\\min(101, 103, 101) = 101$.\n- Common difference: $\\operatorname{lcm}(3, 4, 5) = 60$.\n- Check small terms of the largest-step AP ($1, 6, 11, \\dots$): $11 \\equiv 2 \\pmod 3$ and $11 \\equiv 3 \\pmod 4$, so $c_1 = 11$.\n- Terms $\\le 101$: $11$ and $11 + 60 = 71$ (next is $131 > 101$).",
      "trap": "Always start testing candidates from the AP with the **largest** common difference to minimize trial work.",
      "id": "math-06-031"
    },
    {
      "type": "problem",
      "subtopic": "4.2",
      "q": "Find the **sum of all integers from $1$ to $200$** that are divisible by **$3$ or $5$**.",
      "a": "**Answer: $9368$**\n- Multiples of 3 ($66$ terms: $3$ to $198$): $S_3 = \\frac{66}{2}(3 + 198) = 33 \\times 201 = 6633$.\n- Multiples of 5 ($40$ terms: $5$ to $200$): $S_5 = \\frac{40}{2}(5 + 200) = 20 \\times 205 = 4100$.\n- Multiples of 15 ($13$ terms: $15$ to $195$): $S_{15} = \\frac{13}{2}(15 + 195) = 13 \\times 105 = 1365$.\n- By Inclusion–Exclusion: $S_3 + S_5 - S_{15} = 6633 + 4100 - 1365 = 9368$.",
      "trap": "Never forget to subtract the multiples of $\\operatorname{lcm}(3, 5) = 15$ which were counted twice.",
      "id": "math-06-032"
    },
    {
      "type": "formula",
      "subtopic": "4.3",
      "q": "State the **$n$-th term ($a_n$)**, **finite sum ($S_n$)**, and **infinite sum ($S_\\infty$)** of a Geometric Progression (GP) with first term $a \\ne 0$ and common ratio $r$ (NCERT Class 11 Ch. 8).",
      "a": "$$a_n = a r^{n-1}$$\n$$S_n = \\begin{cases} \\dfrac{a(r^n - 1)}{r - 1} = \\dfrac{a(1 - r^n)}{1 - r}, & r \\ne 1 \\\\[6pt] n a, & r = 1 \\end{cases}$$\n$$S_\\infty = \\frac{a}{1 - r} \\quad \\text{iff } |r| < 1$$\n- **Power-sum shortcut:** $\\sum_{n=0}^{\\infty} (a r^n)^k = \\frac{a^k}{1 - r^k}$ (valid for $|r| < 1$).",
      "trap": "Forgetting the $r = 1$ branch in $S_n$ or applying $S_\\infty = \\frac{a}{1-r}$ when $|r| \\ge 1$ are top NCERT traps.",
      "id": "math-06-033"
    },
    {
      "type": "formula",
      "subtopic": "4.3",
      "q": "What are the **product of $n$ terms ($P_n$)** and **symmetric term choices** for 3, 4, or 5 terms in a GP?",
      "a": "- **Product of $n$ terms:** $P_n = a^n r^{n(n-1)/2} = (a_1 a_n)^{n/2} = (a_{\\text{mid}})^n$ (when $n$ is odd).\n- **Equidistant pair product:** $a_k \\cdot a_{n+1-k} = a_1 a_n$ (e.g., $a_1 a_5 = a_2 a_4 = a_3^2$).\n- **3 terms:** $\\frac{a}{r},\\; a,\\; ar$ (product $= a^3$, ratio $r$).\n- **4 terms:** $\\frac{a}{r^3},\\; \\frac{a}{r},\\; ar,\\; ar^3$ (product $= a^4$, ratio **$r^2$**).\n- **5 terms:** $\\frac{a}{r^2},\\; \\frac{a}{r},\\; a,\\; ar,\\; ar^2$ (product $= a^5$, ratio $r$).",
      "trap": "For 4 symmetric GP terms, the common ratio is $r^2$, NOT $r$ — and $r^2 > 0$ cannot represent a negative-ratio GP!",
      "id": "math-06-034"
    },
    {
      "type": "exception",
      "subtopic": "4.3",
      "q": "**Major 2026 JEE Trap:** If three non-zero real numbers in GP have product $a^3$ ($a > 0$), what is the **complete range** of their sum $S = \\frac{a}{r} + a + ar$ for $r \\in \\mathbb{R} \\setminus \\{0\\}$?",
      "a": "**Range:** $S \\in (-\\infty, -a] \\cup [3a, \\infty) = \\mathbb{R} \\setminus (-a, 3a)$.\n- **Case $r > 0$:** $r + \\frac{1}{r} \\ge 2 \\implies S = a\\left(1 + r + \\frac{1}{r}\\right) \\ge 3a$.\n- **Case $r < 0$:** $r + \\frac{1}{r} \\le -2 \\implies S = a\\left(1 + r + \\frac{1}{r}\\right) \\le -a$.",
      "trap": "Never forget the $r < 0$ branch! Assuming $r > 0$ blindly misses $(-\\infty, -a]$ (tested directly in 28 Jan 2026 S1).",
      "id": "math-06-035"
    },
    {
      "type": "exception",
      "subtopic": "4.3",
      "q": "In a GP of **positive** real numbers forming the **sides of a triangle**, what is the exact allowed interval for the common ratio $r$?",
      "a": "Let sides be $a, ar, ar^2$ ($a > 0$).\n- If $r > 1$: triangle inequality requires $a + ar > ar^2 \\implies r^2 - r - 1 < 0 \\implies 1 < r < \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$.\n- If $0 < r < 1$: requires $ar^2 + ar > a \\implies r^2 + r - 1 > 0 \\implies \\frac{\\sqrt{5} - 1}{2} < r < 1$.\n- Combined (all $r > 0$): $r \\in \\left(\\frac{\\sqrt{5}-1}{2},\\; \\frac{\\sqrt{5}+1}{2}\\right)$ (the golden-ratio window!).",
      "trap": "You only need the sum of the two **smaller** sides to exceed the **largest** side; the other two inequalities hold automatically.",
      "id": "math-06-036"
    },
    {
      "type": "concept",
      "subtopic": "4.3",
      "q": "How do **odd-indexed and even-indexed sums** relate in a $2n$-term GP ($a_1, a_2, \\dots, a_{2n}$)?",
      "a": "- $S_{\\text{even}} = a_2 + a_4 + \\dots + a_{2n} = r(a_1 + a_3 + \\dots + a_{2n-1}) = r \\cdot S_{\\text{odd}}$.\n- Total sum: $S_{2n} = S_{\\text{odd}} + S_{\\text{even}} = (1 + r) S_{\\text{odd}}$.\n- Therefore **$\\dfrac{S_{2n}}{S_{\\text{odd}}} = 1 + r$** and **$\\dfrac{S_{\\text{even}}}{S_{\\text{odd}}} = r$** — completely independent of $a$ and $n$!",
      "trap": "This holds ONLY when the total number of terms is **even** ($2n$). For an odd number of terms, $S_{\\text{odd}}$ has one extra term.",
      "id": "math-06-037"
    },
    {
      "type": "concept",
      "subtopic": "4.3",
      "q": "State the **5 key structural properties of a GP** ($a_k \\ne 0$).",
      "a": "1. **Scaling/Powers/Reciprocals:** $\\{k a_n\\}$, $\\{a_n^p\\}$, and $\\{1/a_n\\}$ are all GPs (ratios $r$, $r^p$, $1/r$).\n2. **Termwise product/quotient:** If $\\{a_n\\}, \\{b_n\\}$ are GPs, so are $\\{a_n b_n\\}$ and $\\{a_n / b_n\\}$ (ratios $r_1 r_2$, $r_1/r_2$).\n3. **Logarithm bridge:** For positive terms, $\\{a_n\\}$ is a GP $\\iff \\{\\log a_n\\}$ is an AP.\n4. **Regularly spaced terms:** $a_k, a_{k+m}, a_{k+2m}, \\dots$ form a GP with ratio $r^m$.\n5. **Ratio of shifted sums:** $\\frac{a_{k+m} + a_{k+m+2} + \\dots}{a_k + a_{k+2} + \\dots} = r^m$.",
      "trap": "Adding a non-zero constant to every term of a GP **destroys** the GP (unlike AP).",
      "id": "math-06-038"
    },
    {
      "type": "formula",
      "subtopic": "4.3",
      "q": "How do you sum **repunit-type series** like $7 + 77 + 777 + \\dots$ ($n$ terms) and **bouncing-ball infinite distance** problems?",
      "a": "- **Repunit sum ($d + dd + ddd + \\dots$ to $n$ terms):**\n  $$S_n = \\frac{d}{9}\\big(9 + 99 + \\dots\\big) = \\frac{d}{9}\\sum_{k=1}^n (10^k - 1) = \\frac{d}{9}\\left[\\frac{10(10^n - 1)}{9} - n\\right]$$\n- **Bouncing ball** dropped from height $H$ rebounding to fraction $e$ ($0 < e < 1$):\n  $$D_{\\text{total}} = H + 2(eH + e^2 H + \\dots) = H\\left(\\frac{1 + e}{1 - e}\\right)$$",
      "trap": "In the bouncing-ball problem, the initial drop $H$ happens **once**, while every subsequent rebound goes up AND down ($2\\times$).",
      "id": "math-06-039"
    },
    {
      "type": "diagram",
      "subtopic": "4.3",
      "q": "Visualise **GP convergence vs. divergence** across the real common-ratio number line $r \\in \\mathbb{R}$.",
      "a": "- **$|r| < 1$ (open interval $(-1, 1)$):** $r^n \\to 0$, so $S_\\infty = \\frac{a}{1 - r}$ converges.\n- **$r = 1$:** Constant sequence $a, a, a, \\dots$; $S_n = na$ (diverges to $\\pm\\infty$).\n- **$r = -1$:** Alternates $a, -a, a, -a, \\dots$; partial sums oscillate between $a$ and $0$ (diverges).\n- **$|r| > 1$:** Terms blow up in magnitude; $S_n$ diverges.",
      "diagramSvg": "<svg viewBox=\"0 0 420 155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:8px auto;\"><rect x=\"4\" y=\"4\" width=\"412\" height=\"147\" rx=\"10\" fill=\"rgba(139,92,246,0.08)\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/><text x=\"210\" y=\"24\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#a78bfa\">GP Behaviour by Common Ratio r (Number Line)</text><line x1=\"26\" y1=\"82\" x2=\"394\" y2=\"82\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\"0.6\"/><rect x=\"135\" y=\"72\" width=\"150\" height=\"20\" rx=\"4\" fill=\"rgba(16,185,129,0.28)\" stroke=\"#10b981\" stroke-width=\"1.5\"/><circle cx=\"135\" cy=\"82\" r=\"5\" fill=\"#ef4444\"/><circle cx=\"285\" cy=\"82\" r=\"5\" fill=\"#ef4444\"/><circle cx=\"210\" cy=\"82\" r=\"4\" fill=\"#a78bfa\"/><text x=\"135\" y=\"108\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ef4444\">−1</text><text x=\"210\" y=\"108\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\">0</text><text x=\"285\" y=\"108\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ef4444\">+1</text><text x=\"210\" y=\"56\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#10b981\">Converges: |r| &lt; 1 ⇒ S∞ = a / (1 − r)</text><text x=\"78\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#f59e0b\">r ≤ −1: Oscillates</text><text x=\"342\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#f59e0b\">r ≥ 1: Diverges</text><text x=\"210\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ef4444\">Trap: At r = 1, Sₙ = na (NOT a(rⁿ−1)/(r−1)); at r = ±1, S∞ does NOT exist</text></svg>",
      "trap": "Endpoints $r = -1$ and $r = +1$ are **NOT** included in the convergence interval!",
      "id": "math-06-040"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2026 (21 Jan S1)",
      "q": "**JEE Main 2026 (21 Jan S1):** In an increasing GP of positive terms, $a_2 a_3 a_4 = 64$ and $a_1 + a_3 + a_5 = \\frac{813}{7}$. Find **$a_3 + a_5 + a_7$**.",
      "a": "**Answer: $3252$**\n- $a_2 a_3 a_4 = a_3^3 = 64 \\implies a_3 = 4$.\n- Express $a_1 + a_3 + a_5 = 4\\left(\\frac{1}{r^2} + 1 + r^2\\right) = \\frac{813}{7} \\implies r^2 + \\frac{1}{r^2} = \\frac{785}{28} = 28 + \\frac{1}{28}$.\n- Since the GP is increasing ($r > 1$), $r^2 = 28$.\n- Therefore $a_3 + a_5 + a_7 = r^2(a_1 + a_3 + a_5) = 28 \\times \\frac{813}{7} = 4 \\times 813 = 3252$.",
      "trap": "Spot $\\frac{785}{28} = 28 + \\frac{1}{28}$ directly instead of solving a messy quadratic in $r^2$!",
      "id": "math-06-041"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2026 (21 Jan S2)",
      "q": "**JEE Main 2026 (21 Jan S2):** If $a_1, \\frac{a_2}{2}, \\frac{a_3}{2^2}, \\dots, \\frac{a_{10}}{2^9}$ form a GP with common ratio $\\frac{1}{\\sqrt{2}}$ and $\\sum_{k=1}^{10} a_k = 62$, find **$a_1$**.",
      "a": "**Answer: $2(\\sqrt{2} - 1)$**\n- Since $\\frac{a_k}{2^{k-1}} = a_1\\left(\\frac{1}{\\sqrt{2}}\\right)^{k-1}$, we get $a_k = a_1(\\sqrt{2})^{k-1}$ — a GP with ratio $\\sqrt{2}$!\n- Sum of 10 terms: $\\sum_{k=1}^{10} a_k = a_1 \\frac{(\\sqrt{2})^{10} - 1}{\\sqrt{2} - 1} = a_1 \\frac{32 - 1}{\\sqrt{2} - 1} = \\frac{31 a_1}{\\sqrt{2} - 1} = 62$.\n- Solving gives $a_1 = 2(\\sqrt{2} - 1)$.",
      "trap": "Multiplying $2^{k-1} \\cdot (1/\\sqrt{2})^{k-1} = (\\sqrt{2})^{k-1}$ immediately turns $\\{a_k\\}$ into a clean GP.",
      "id": "math-06-042"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2026 (28 Jan S1)",
      "q": "**JEE Main 2026 (28 Jan S1):** Three real numbers in GP have product $27$. If their sum $S$ can take all real values **except** those in $(a, b)$, find **$a^2 + b^2$**.",
      "a": "**Answer: $90$**\n- Take the GP as $\\frac{3}{r}, 3, 3r$ (product $= 27$).\n- Sum $S = 3\\left(1 + r + \\frac{1}{r}\\right)$.\n- For $r > 0$, $r + \\frac{1}{r} \\ge 2 \\implies S \\ge 9$; for $r < 0$, $r + \\frac{1}{r} \\le -2 \\implies S \\le -3$.\n- Excluded interval is $(-3, 9) \\implies a = -3, b = 9 \\implies a^2 + b^2 = 9 + 81 = 90$.",
      "trap": "The excluded interval is $(-3, 9)$, NOT $(0, 9)$ — remember the $r < 0$ branch!",
      "id": "math-06-043"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2026 (5 Apr S2)",
      "q": "**JEE Main 2026 (5 Apr S2):** Let $\\alpha, \\beta$ be roots of $x^2 - x + p = 0$ and $\\gamma, \\delta$ be roots of $x^2 - 4x + q = 0$. If $\\alpha, \\beta, \\gamma, \\delta$ are in GP (with integer $p, q$), find **$|p + q|$**.",
      "a": "**Answer: $34$**\n- Let the GP be $a, ar, ar^2, ar^3$. Then $\\alpha + \\beta = a(1+r) = 1$ and $\\gamma + \\delta = ar^2(1+r) = 4$.\n- Divide: $r^2 = 4 \\implies r = 2$ or $r = -2$.\n- If $r = 2$: $a = \\frac{1}{3} \\implies p = \\frac{2}{9}$ (not an integer). If $r = -2$: $a(1 - 2) = 1 \\implies a = -1$.\n- Roots are $-1, 2, -4, 8 \\implies p = (-1)(2) = -2$, $q = (-4)(8) = -32 \\implies |p + q| = |-34| = 34$.",
      "trap": "Don't reject $r = -2$! Negative common ratios often yield the exact integer solution in JEE Main.",
      "id": "math-06-044"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2025 (22 Jan S1)",
      "q": "**JEE Main 2025 (22 Jan S1):** In an increasing GP of positive terms, $a_1 a_5 = 28$ and $a_2 + a_4 = 29$. Find **$a_6$**.",
      "a": "**Answer: $784$**\n- By GP pair symmetry, $a_2 a_4 = a_1 a_5 = 28$.\n- With $a_2 + a_4 = 29$ and $a_2 < a_4$ (increasing): $a_2 = 1$ and $a_4 = 28$.\n- Hence $r^2 = \\frac{a_4}{a_2} = 28$, and $a_6 = a_4 r^2 = 28 \\times 28 = 784$.",
      "trap": "Notice $r = \\sqrt{28}$ is irrational, but you only ever need $r^2 = 28$!",
      "id": "math-06-045"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2025 (3 Apr S1)",
      "q": "**JEE Main 2025 (3 Apr S1):** In a GP of positive terms, $a_3 a_5 = 729$ and $a_2 + a_4 = \\frac{111}{4}$. Find **$24(a_1 + a_2 + a_3)$**.",
      "a": "**Answer: $129$**\n- $a_3 a_5 = a_4^2 = 729 \\implies a_4 = 27$ (positive terms).\n- $a_2 = \\frac{111}{4} - 27 = \\frac{3}{4} \\implies r^2 = \\frac{a_4}{a_2} = \\frac{27}{3/4} = 36 \\implies r = 6$.\n- Then $a_1 = \\frac{a_2}{6} = \\frac{1}{8}$, $a_2 = \\frac{3}{4}$, $a_3 = \\frac{9}{2}$.\n- $24(a_1 + a_2 + a_3) = 24\\left(\\frac{1}{8} + \\frac{3}{4} + \\frac{9}{2}\\right) = 3 + 18 + 108 = 129$.",
      "trap": "Distribute $24$ across each fraction directly to avoid common-denominator arithmetic slips.",
      "id": "math-06-046"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2025 (7 Apr S2)",
      "q": "**JEE Main 2025 (7 Apr S2):** In a GP of positive terms, $a_2 + a_4 + a_6 = 21$ and $a_8 + a_{10} + a_{12} = 15309$. Find **$S_9$**.",
      "a": "**Answer: $757$**\n- Divide the two equations: $r^6 = \\frac{a_8 + a_{10} + a_{12}}{a_2 + a_4 + a_6} = \\frac{15309}{21} = 729 = 3^6 \\implies r = 3$.\n- Plug into $a_1(3 + 27 + 243) = 21 \\implies 273 a_1 = 21 \\implies a_1 = \\frac{1}{13}$.\n- $S_9 = \\frac{1}{13} \\cdot \\frac{3^9 - 1}{3 - 1} = \\frac{19682}{26} = 757$.",
      "trap": "Memorize $3^6 = 729$ and $3^9 = 19683$ — powers of 2 and 3 save precious minutes in GP numericals.",
      "id": "math-06-047"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2024 (29 Jan S1)",
      "q": "**JEE Main 2024 (29 Jan S1):** In a 64-term GP, the sum of all terms is $7$ times the sum of its odd-indexed terms. Find the common ratio **$r$**.",
      "a": "**Answer: $6$**\n- Since $64$ is even, $S_{64} = (1 + r) S_{\\text{odd}}$.\n- Given $S_{64} = 7 S_{\\text{odd}} \\implies 1 + r = 7 \\implies r = 6$.",
      "trap": "The number 64 is only there to guarantee an **even** number of terms — don't expand $r^{64}$!",
      "id": "math-06-048"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2024 (29 Jan S2)",
      "q": "**JEE Main 2024 (29 Jan S2):** In a non-constant GP with $a_1 = \\frac{1}{8}$, every term is the arithmetic mean of the next two terms. Find **$S_{20} - S_{18}$**.",
      "a": "**Answer: $-2^{15}$**\n- $a_n = \\frac{a_{n+1} + a_{n+2}}{2} \\implies 2 = r + r^2 \\implies (r + 2)(r - 1) = 0$.\n- Since the GP is non-constant, $r = -2$.\n- $S_{20} - S_{18} = a_{19} + a_{20} = a_1 r^{18}(1 + r) = \\frac{1}{8}(-2)^{18}(1 - 2) = -2^{18-3} = -2^{15}$.",
      "trap": "Be careful with the sign: $(-2)^{18} = +2^{18}$, while $(1 + r) = -1$ gives the final minus sign.",
      "id": "math-06-049"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2024 (1 Feb S2)",
      "q": "**JEE Main 2024 (1 Feb S2):** Three consecutive terms of a GP with $r > 1$ form the sides of a triangle. Find **$3[r] + [-r]$**, where $[\\cdot]$ is the greatest integer function.",
      "a": "**Answer: $1$**\n- Since $r > 1$, the triangle inequality gives $1 + r > r^2 \\implies r^2 - r - 1 < 0 \\implies 1 < r < \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$.\n- Therefore $[r] = 1$ and $-1.618 < -r < -1 \\implies [-r] = -2$.\n- Hence $3[r] + [-r] = 3(1) + (-2) = 1$.",
      "trap": "For any non-integer $x$, $[x] + [-x] = -1$ (so $[-1.5] = -2$, NOT $-1$!).",
      "id": "math-06-050"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2024 (9 Apr S2)",
      "q": "**JEE Main 2024 (9 Apr S2):** For an infinite GP with $|r| < 1$, $\\sum_{n=0}^{\\infty} a r^n = 57$ and $\\sum_{n=0}^{\\infty} a^3 r^{3n} = 9747$. Find **$a + 18r$**.",
      "a": "**Answer: $31$**\n- Given $\\frac{a}{1 - r} = 57$ and $\\frac{a^3}{1 - r^3} = 9747$.\n- Divide the second by the cube of the first:\n  $$\\frac{(1 - r)^3}{1 - r^3} = \\frac{(1 - r)^2}{1 + r + r^2} = \\frac{9747}{57^3} = \\frac{9747}{185193} = \\frac{1}{19}$$\n- Cross-multiply: $19(1 - 2r + r^2) = 1 + r + r^2 \\implies 18r^2 - 39r + 18 = 0 \\implies (3r - 2)(2r - 3) = 0$.\n- Since $|r| < 1$, $r = \\frac{2}{3}$, $a = 57\\left(1 - \\frac{2}{3}\\right) = 19$, so $a + 18r = 19 + 12 = 31$.",
      "trap": "Always check $9747 / 57 = 171$ and $171 / 57 = 3$, so $9747 / 57^3 = 3 / 57 = 1 / 19$ — zero bulky arithmetic!",
      "id": "math-06-051"
    },
    {
      "type": "pyq",
      "subtopic": "4.3",
      "year": "2026 (4 Apr S2)",
      "q": "**JEE Main 2026 (4 Apr S2):** If two infinite GP sums evaluate to $\\alpha = \\frac{1}{2}$ and $\\beta = \\frac{1}{2}$, compute **$(0.2)^{\\log_{\\sqrt{5}} \\alpha} + (0.04)^{\\log_5 \\beta}$**.",
      "a": "**Answer: $8$**\n- First term: $(0.2)^{\\log_{\\sqrt{5}}(1/2)} = (5^{-1})^{2\\log_5(2^{-1})} = 5^{2\\log_5 2} = 2^2 = 4$.\n- Second term: $(0.04)^{\\log_5(1/2)} = (5^{-2})^{-\\log_5 2} = 5^{2\\log_5 2} = 4$.\n- Total $= 4 + 4 = 8$.",
      "trap": "Use $\\log_{b^k} x = \\frac{1}{k}\\log_b x$, so $\\log_{\\sqrt{5}} x = 2\\log_5 x$.",
      "id": "math-06-052"
    },
    {
      "type": "problem",
      "subtopic": "4.3",
      "q": "Express the recurring decimal **$0.4\\overline{23}$** as a reduced rational fraction using infinite GP.",
      "a": "**Answer: $\\frac{419}{990}$**\n- Split: $0.4 + 0.023 + 0.00023 + \\dots = \\frac{4}{10} + \\frac{23/1000}{1 - 1/100} = \\frac{4}{10} + \\frac{23}{990} = \\frac{396 + 23}{990} = \\frac{419}{990}$.",
      "trap": "Shortcut check: $\\frac{423 - 4}{990} = \\frac{419}{990}$ (one $9$ per repeating digit, one $0$ per non-repeating decimal digit).",
      "id": "math-06-053"
    },
    {
      "type": "problem",
      "subtopic": "4.3",
      "q": "A ball is dropped from **$12\\text{ m}$** and rebounds to **$\\frac{2}{3}$** of its previous height on every bounce. Find the total vertical distance travelled before coming to rest.",
      "a": "**Answer: $60\\text{ m}$**\n- $D = H\\left(\\frac{1 + e}{1 - e}\\right) = 12 \\cdot \\frac{1 + 2/3}{1 - 2/3} = 12 \\cdot \\frac{5/3}{1/3} = 60\\text{ m}$.",
      "trap": "Don't forget the factor of $2$ on all rebound heights (up + down) — omitting it gives $36\\text{ m}$ instead of $60\\text{ m}$.",
      "id": "math-06-054"
    },
    {
      "type": "formula",
      "subtopic": "4.4",
      "q": "If the **$p$-th, $q$-th, and $r$-th terms** of a non-constant AP are in **GP**, what is the **instant formula** for the common ratio $R$ of the GP?",
      "a": "$$R = \\frac{a_r - a_q}{a_q - a_p} = \\frac{(r - q)d}{(q - p)d} = \\frac{r - q}{q - p}$$\n- **Validity:** $d \\ne 0$ (non-constant AP). Derived from $\\frac{a_q}{a_p} = \\frac{a_r}{a_q} = \\frac{a_r - a_q}{a_q - a_p}$ by componendo/dividendo!",
      "trap": "This 1-line shortcut cracks 31 Jan 2024 S2 and 4 Apr 2024 S1 in under 15 seconds — no quadratic needed!",
      "id": "math-06-055"
    },
    {
      "type": "formula",
      "subtopic": "4.4",
      "q": "How do **AP, GP, and Logarithms** convert into each other for positive real numbers $a, b, c$?",
      "a": "- $a, b, c > 0$ are in **GP** $\\iff \\log_k a,\\; \\log_k b,\\; \\log_k c$ are in **AP** (any base $k > 0, k \\ne 1$).\n- If $a, b, c > 0$ are in GP and $a^{1/x} = b^{1/y} = c^{1/z} = \\lambda > 0$, then $x, y, z$ are in **AP** (since $a = \\lambda^x, b = \\lambda^y, c = \\lambda^z \\implies 2y = x + z$).",
      "trap": "All terms $a, b, c$ MUST be strictly positive before taking logarithms!",
      "id": "math-06-056"
    },
    {
      "type": "concept",
      "subtopic": "4.4",
      "q": "When three numbers $a, b, c$ are simultaneously in **AP and GP**, what can you immediately conclude?",
      "a": "**$a = b = c$** (all three numbers must be equal)!\n- Proof: $2b = a + c$ and $b^2 = ac \\implies (a + c)^2 = 4ac \\implies (a - c)^2 = 0 \\implies a = c = b$.",
      "trap": "Useful whenever a JEE problem asks for a *non-constant* AP whose consecutive terms form a GP — that forces you to pick non-consecutive indices or shifted terms.",
      "id": "math-06-057"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2026 (22 Jan S2)",
      "q": "**JEE Main 2026 (22 Jan S2):** If real numbers $a, b, c$ are in AP with $a + b + c = 1$, and $a^2, 2b^2, c^2$ are in GP, find **$9(a^2 + b^2 + c^2)$**.",
      "a": "**Answer: $9$**\n- Since $a, b, c$ are in AP with sum $1$, $b = \\frac{1}{3}$, $a = b - d$, $c = b + d$.\n- GP condition: $(2b^2)^2 = a^2 c^2 = (b^2 - d^2)^2 \\implies b^2 - d^2 = \\pm 2b^2$.\n- For real $d$, $b^2 - d^2 = -2b^2 \\implies d^2 = 3b^2 = \\frac{1}{3}$.\n- Hence $a^2 + b^2 + c^2 = 3b^2 + 2d^2 = \\frac{1}{3} + \\frac{2}{3} = 1 \\implies 9(a^2 + b^2 + c^2) = 9$.",
      "trap": "Taking only the $+$ sign ($b^2 - d^2 = +2b^2$) gives $d^2 = -b^2 < 0$ (no real solution); always keep $\\pm$!",
      "id": "math-06-058"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2026 (2 Apr S2)",
      "q": "**JEE Main 2026 (2 Apr S2):** Let $\\{a_n\\}$ be an AP and $\\{g_n\\}$ be a GP with $a_1 = g_1 = 1$, $a_2 + g_2 = 1$, and $a_3 + g_3 = 4$ ($r > 0$). Find **$a_{10} + g_5$**.",
      "a": "**Answer: $55$**\n- $a_2 + g_2 = (1 + d) + r = 1 \\implies d = -r$.\n- $a_3 + g_3 = (1 + 2d) + r^2 = 4 \\implies r^2 - 2r - 3 = 0 \\implies (r - 3)(r + 1) = 0$.\n- With $r > 0$, $r = 3$ and $d = -3$.\n- Therefore $a_{10} + g_5 = \\big(1 + 9(-3)\\big) + 3^4 = -26 + 81 = 55$.",
      "trap": "Always substitute $d = -r$ immediately so the second equation becomes a 1-variable quadratic.",
      "id": "math-06-059"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2026 (6 Apr S1)",
      "q": "**JEE Main 2026 (6 Apr S1):** An AP has first term $r$ and common difference $b$, while a GP has first term $b$ and common ratio $r$. If $S_{10}^{\\text{AP}} = 160$ and $S_2^{\\text{GP}} = 8$, find the **sum of all possible values of $b$**.",
      "a": "**Answer: $\\frac{34}{9}$**\n- $S_{10}^{\\text{AP}} = 5(2r + 9b) = 160 \\implies 2r + 9b = 32 \\implies r = 16 - \\frac{9}{2}b$.\n- $S_2^{\\text{GP}} = b(1 + r) = 8 \\implies b\\left(17 - \\frac{9}{2}b\\right) = 8 \\implies 9b^2 - 34b + 16 = 0$.\n- Discriminant $\\Delta = 34^2 - 4(9)(16) = 580 > 0$ (both roots real), so sum of values of $b = \\frac{34}{9}$.",
      "trap": "Always check $\\Delta \\ge 0$ before quoting Vieta's formula $-B/A$!",
      "id": "math-06-060"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2024 (29 Jan S2)",
      "q": "**JEE Main 2024 (29 Jan S2):** For $a, b, c > 0$, if $\\ln a, \\ln b, \\ln c$ are in AP and $(\\ln a - \\ln 2b),\\; (\\ln 2b - \\ln 3c),\\; (\\ln 3c - \\ln a)$ are also in AP, find **$a : b : c$**.",
      "a": "**Answer: $9 : 6 : 4$**\n- From the second AP: $2(\\ln 2b - \\ln 3c) = (\\ln a - \\ln 2b) + (\\ln 3c - \\ln a) = \\ln 3c - \\ln 2b$.\n- Rearrange: $3\\ln(2b) = 3\\ln(3c) \\implies 2b = 3c \\implies \\frac{b}{c} = \\frac{3}{2}$.\n- From the first AP: $a, b, c$ are in GP $\\implies \\frac{a}{b} = \\frac{b}{c} = \\frac{3}{2}$.\n- Hence $a : b : c = 9 : 6 : 4$.",
      "trap": "Notice $\\ln a$ cancels completely in the second AP condition — don't expand everything into ratios first!",
      "id": "math-06-061"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2024 (31 Jan S2)",
      "q": "**JEE Main 2024 (31 Jan S2):** The 2nd, 8th, and 44th terms of a non-constant AP with $a_1 = 1$ are in GP. Find **$S_{20}$** of the AP.",
      "a": "**Answer: $970$**\n- By the instant ratio formula: $R = \\frac{44 - 8}{8 - 2} = \\frac{36}{6} = 6$.\n- Thus $\\frac{a_8}{a_2} = \\frac{1 + 7d}{1 + d} = 6 \\implies 1 + 7d = 6 + 6d \\implies d = 5$.\n- $S_{20} = \\frac{20}{2}\\big[2(1) + 19(5)\\big] = 10(97) = 970$.",
      "trap": "Using $R = \\frac{44-8}{8-2} = 6$ avoids solving $(1+7d)^2 = (1+d)(1+43d)$ completely!",
      "id": "math-06-062"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2024 (1 Feb S1)",
      "q": "**JEE Main 2024 (1 Feb S1):** If $3, a, b, c$ are in AP and $3, a-1, b+1, c+9$ are in GP, find the **arithmetic mean of $a, b, c$**.",
      "a": "**Answer: $11$**\n- Let $a = 3+d, b = 3+2d, c = 3+3d$. GP terms: $3,\\; 2+d,\\; 4+2d,\\; 12+3d$.\n- First three in GP: $(2+d)^2 = 3(4+2d) \\implies d^2 - 2d - 8 = 0 \\implies d = 4$ or $d = -2$.\n- Check the 4th term: for $d = -2$, GP becomes $3, 0, 0, 6$ (invalid!). For $d = 4$, GP is $3, 6, 12, 24$ (valid!).\n- Hence $a = 7, b = 11, c = 15 \\implies \\text{AM}(a, b, c) = b = 11$.",
      "trap": "ALWAYS test both roots against the 4th term — $d = -2$ satisfies the first 3 terms' equation only because $0^2 = 3 \\cdot 0$!",
      "id": "math-06-063"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2024 (4 Apr S1)",
      "q": "**JEE Main 2024 (4 Apr S1):** The terms $2, p, q$ in GP are the 7th, 8th, and 13th terms of an AP. Which term of the AP equals the **5th term of the GP**?",
      "a": "**Answer: $163\\text{rd}$ term**\n- GP common ratio: $R = \\frac{13 - 8}{8 - 7} = 5$.\n- Thus $p = a_8 = 10$ (so AP common difference $d = a_8 - a_7 = 10 - 2 = 8$) and $g_5 = 2 \\cdot 5^4 = 1250$.\n- Solve $a_n = a_7 + (n - 7)d = 2 + 8(n - 7) = 1250 \\implies 8(n - 7) = 1248 \\implies n - 7 = 156 \\implies n = 163$.",
      "trap": "Write $a_n = a_7 + (n - 7)d$ directly — no need to compute $a_1$!",
      "id": "math-06-064"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2024 (4 Apr S2)",
      "q": "**JEE Main 2024 (4 Apr S2):** Let $a, b, c$ be in AP with $\\text{AM}(a, b, c) = 8$ and $a > 10$. If $a+1, b, c+3$ are in GP, find **$abc$**.",
      "a": "**Answer: $120$**\n- $\\text{AM}(a, b, c) = b = 8$, so $a = 8 - d$, $c = 8 + d$.\n- GP condition: $(a + 1)(c + 3) = b^2 \\implies (9 - d)(11 + d) = 64 \\implies d^2 + 2d - 35 = 0 \\implies d = -7$ or $5$.\n- Since $a = 8 - d > 10$, we need $d = -7$, giving $a = 15, b = 8, c = 1$.\n- Therefore $abc = 15 \\times 8 \\times 1 = 120$.",
      "trap": "Check the sign of $d$ carefully against $a > 10$: $d = 5$ gives $a = 3 < 10$ (rejected).",
      "id": "math-06-065"
    },
    {
      "type": "pyq",
      "subtopic": "4.4",
      "year": "2025 (7 Apr S1)",
      "q": "**JEE Main 2025 (7 Apr S1):** Let $x_1, x_2, x_3, x_4$ be in GP. If $x_1 - 2,\\; x_2 - 7,\\; x_3 - 9,\\; x_4 - 5$ are in AP, find **$\\frac{1}{24} x_1 x_2 x_3 x_4$**.",
      "a": "**Answer: $216$**\n- Let GP be $a, ar, ar^2, ar^3$. Equal AP differences give:\n  1. $(ar - 7) - (a - 2) = (ar^2 - 9) - (ar - 7) \\implies a(r - 1)^2 = -3$.\n  2. $(ar^2 - 9) - (ar - 7) = (ar^3 - 5) - (ar^2 - 9) \\implies ar(r - 1)^2 = -6$.\n- Divide (2) by (1): $r = 2$, so $a(1)^2 = -3 \\implies a = -3$.\n- GP is $-3, -6, -12, -24 \\implies \\frac{1}{24}(-3)(-6)(-12)(-24) = 3 \\times 6 \\times 12 = 216$.",
      "trap": "Subtracting consecutive differences cancels $d$ and isolates $a(r-1)^2$ and $ar(r-1)^2$ in two lines!",
      "id": "math-06-066"
    },
    {
      "type": "problem",
      "subtopic": "4.4",
      "q": "If $\\sin x, \\cos x, \\tan x$ are in **GP**, find the value of **$\\cot^6 x - \\cot^2 x$**.",
      "a": "**Answer: $1$**\n- GP condition: $\\cos^2 x = \\sin x \\tan x = \\frac{\\sin^2 x}{\\cos x} \\implies \\cos^3 x = \\sin^2 x$.\n- Therefore $\\cot^2 x = \\frac{\\cos^2 x}{\\sin^2 x} = \\frac{\\cos^2 x}{\\cos^3 x} = \\frac{1}{\\cos x}$.\n- Substitute: $\\cot^6 x - \\cot^2 x = \\frac{1}{\\cos^3 x} - \\frac{1}{\\cos x} = \\frac{1 - \\cos^2 x}{\\cos^3 x} = \\frac{\\sin^2 x}{\\cos^3 x} = 1$.",
      "trap": "Rewrite $\\cot^2 x = \\sec x$ directly from $\\cos^3 x = \\sin^2 x$ instead of solving the cubic for $\\cos x$.",
      "id": "math-06-067"
    },
    {
      "type": "problem",
      "subtopic": "4.4",
      "q": "If $a, b, c > 0$ are in GP and $a^{1/x} = b^{1/y} = c^{1/z} = \\lambda > 0$ ($\\lambda \\ne 1$), what progression do $x, y, z$ form?",
      "a": "**Answer: Arithmetic Progression (AP)**\n- Write $a = \\lambda^x$, $b = \\lambda^y$, $c = \\lambda^z$.\n- Since $b^2 = ac$, we get $\\lambda^{2y} = \\lambda^{x+z} \\implies 2y = x + z$.\n- Hence $x, y, z$ are in AP.",
      "trap": "If $\\lambda = 1$, then $a = b = c = 1$ and $x, y, z$ can be arbitrary non-zero reals!",
      "id": "math-06-068"
    },
    {
      "type": "formula",
      "subtopic": "4.5",
      "q": "State the formulas for **inserting $n$ Arithmetic Means ($A_1, \\dots, A_n$)** and **$n$ Geometric Means ($G_1, \\dots, G_n$)** between $a$ and $b$ (NCERT Ch. 8).",
      "a": "- **$n$ AMs between $a$ and $b$:**\n  $$d = \\frac{b - a}{n + 1}, \\quad A_k = a + k d, \\quad \\sum_{k=1}^n A_k = n\\left(\\frac{a + b}{2}\\right)$$\n- **$n$ GMs between $a > 0$ and $b > 0$:**\n  $$r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}, \\quad G_k = a r^k, \\quad \\prod_{k=1}^n G_k = (\\sqrt{ab})^n$$",
      "trap": "There are **$n + 2$** total terms ($a, A_1, \\dots, A_n, b$), so the denominator in $d$ and the root index in $r$ is **$n + 1$**, NOT $n$!",
      "id": "math-06-069"
    },
    {
      "type": "formula",
      "subtopic": "4.5",
      "q": "State the **AM–GM Inequality** and the **Weighted AM–GM Inequality** with their exact validity and equality conditions (NCERT Ch. 8).",
      "a": "- **Standard AM–GM** (for $x_1, \\dots, x_n > 0$):\n  $$\\frac{x_1 + x_2 + \\dots + x_n}{n} \\ge (x_1 x_2 \\cdots x_n)^{1/n}$$\n- **Weighted AM–GM** (for $x_i > 0$ and weights $w_i > 0$ with $W = \\sum w_i$):\n  $$\\frac{\\sum w_i x_i}{W} \\ge \\left(\\prod x_i^{w_i}\\right)^{1/W}$$\n- **Equality holds iff** $x_1 = x_2 = \\dots = x_n$.",
      "trap": "Always verify TWO things: (1) every term is **strictly positive**, and (2) the equality point $x_1 = \\dots = x_n$ actually lies inside the allowed domain!",
      "id": "math-06-070"
    },
    {
      "type": "formula",
      "subtopic": "4.5",
      "q": "If $A$ and $G$ are the AM and GM of two positive numbers $a$ and $b$, how do you recover $a$ and $b$ from $A$ and $G$?",
      "a": "$$a, b = A \\pm \\sqrt{A^2 - G^2}$$\n- Derived from the quadratic $t^2 - 2At + G^2 = 0$ (since $a + b = 2A$ and $ab = G^2$).\n- Real positive roots exist iff $A \\ge G > 0$.",
      "trap": "If a question gives $A : G = m : n$ ($m > n > 0$), then $\\frac{a}{b} = \\frac{m + \\sqrt{m^2 - n^2}}{m - \\sqrt{m^2 - n^2}}$.",
      "id": "math-06-071"
    },
    {
      "type": "concept",
      "subtopic": "4.5",
      "q": "What is the **splitting trick** for maximizing $x^p y^q$ subject to $cx + dy = k$ ($x, y > 0$) using AM–GM?",
      "a": "Split $cx$ into **$p$ equal copies** of $\\frac{cx}{p}$ and $dy$ into **$q$ equal copies** of $\\frac{dy}{q}$:\n$$\\frac{p\\left(\\frac{cx}{p}\\right) + q\\left(\\frac{dy}{q}\\right)}{p + q} \\ge \\left[\\left(\\frac{cx}{p}\\right)^p \\left(\\frac{dy}{q}\\right)^q\\right]^{\\frac{1}{p+q}}$$\n- Equality occurs at **$\\frac{cx}{p} = \\frac{dy}{q} = \\frac{k}{p + q}$** — gives the exact maximum in 10 seconds without calculus!",
      "trap": "Do NOT apply AM–GM to $cx + dy$ directly without splitting — that forces $cx = dy$, which only maximizes $xy$, NOT $x^p y^q$!",
      "id": "math-06-072"
    },
    {
      "type": "exception",
      "subtopic": "4.5",
      "q": "**Classic AM–GM Domain Trap:** Why is the minimum of $f(x) = \\sin x + \\frac{4}{\\sin x}$ for $x \\in (0, \\pi)$ **NOT $4$**?",
      "a": "- Applying AM–GM blindly gives $\\sin x + \\frac{4}{\\sin x} \\ge 2\\sqrt{4} = 4$, which requires equality at $\\sin x = \\frac{4}{\\sin x} \\implies \\sin x = 2$ — **IMPOSSIBLE** since $\\sin x \\in (0, 1]$!\n- Since $g(t) = t + \\frac{4}{t}$ is strictly decreasing on $(0, 2]$, its true minimum on $(0, 1]$ occurs at the boundary $\\sin x = 1$: **$f_{\\min} = 1 + 4 = 5$**.",
      "trap": "NEVER report an AM–GM bound without checking that the equality condition is achievable in the domain!",
      "id": "math-06-073"
    },
    {
      "type": "exception",
      "subtopic": "4.5",
      "q": "**Sign Trap:** What is the range of $x + \\frac{1}{x}$ for $x \\in \\mathbb{R} \\setminus \\{0\\}$, and what is the GM of two negative numbers $-4$ and $-9$?",
      "a": "- For $x > 0$: $x + \\frac{1}{x} \\ge 2$. For $x < 0$: set $x = -t$ ($t > 0$) $\\implies x + \\frac{1}{x} = -\\left(t + \\frac{1}{t}\\right) \\le -2$.\n- Thus $x + \\frac{1}{x} \\in (-\\infty, -2] \\cup [2, \\infty)$.\n- For two negative numbers $-4$ and $-9$, the geometric mean inserted in a real GP is **$-\\sqrt{(-4)(-9)} = -6$** (whereas NCERT's $A \\ge G$ theorem is stated strictly for positive reals).",
      "trap": "Applying AM–GM directly to negative numbers flips or breaks the inequality.",
      "id": "math-06-074"
    },
    {
      "type": "diagram",
      "subtopic": "4.5",
      "q": "Visualise the **geometric proof of $A \\ge G$** for two positive numbers $a, b > 0$ on a semicircle.",
      "a": "- Draw a semicircle on diameter $a + b$. Its radius is $R = \\frac{a + b}{2} = \\text{AM}$.\n- At the join of segments $a$ and $b$, the perpendicular chord height to the semicircle is $h = \\sqrt{ab} = \\text{GM}$ (by right-triangle similarity).\n- Clearly $h \\le R$, with equality iff the join is at the centre ($a = b$).",
      "diagramSvg": "<svg viewBox=\"0 0 420 165\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:8px auto;\"><rect x=\"4\" y=\"4\" width=\"412\" height=\"157\" rx=\"10\" fill=\"rgba(139,92,246,0.08)\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/><text x=\"210\" y=\"23\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#a78bfa\">Geometric Proof of AM ≥ GM (Semicircle of Diameter a + b)</text><path d=\"M 70 125 A 140 140 0 0 1 350 125\" fill=\"rgba(139,92,246,0.12)\" stroke=\"#8b5cf6\" stroke-width=\"2\"/><line x1=\"70\" y1=\"125\" x2=\"350\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"210\" y1=\"125\" x2=\"210\" y2=\"32\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><line x1=\"150\" y1=\"125\" x2=\"150\" y2=\"38\" stroke=\"#10b981\" stroke-width=\"2.5\"/><circle cx=\"210\" cy=\"125\" r=\"3.5\" fill=\"#3b82f6\"/><circle cx=\"150\" cy=\"125\" r=\"3.5\" fill=\"#10b981\"/><text x=\"110\" y=\"142\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\">a</text><text x=\"250\" y=\"142\" text-anchor=\"middle\" font-size=\"12\" fill=\"currentColor\">b</text><text x=\"256\" y=\"78\" font-size=\"11.5\" font-weight=\"700\" fill=\"#3b82f6\">Radius = AM = (a+b)/2</text><text x=\"82\" y=\"78\" font-size=\"11.5\" font-weight=\"700\" fill=\"#10b981\">GM = √(ab)</text><text x=\"210\" y=\"156\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#a78bfa\">Chord height √(ab) ≤ Radius (a+b)/2, with equality iff a = b (centre)</text></svg>",
      "trap": "This picture makes it unforgettable why $A = G \\iff a = b$.",
      "id": "math-06-075"
    },
    {
      "type": "pyq",
      "subtopic": "4.5",
      "year": "2026 (5 Apr S2)",
      "q": "**JEE Main 2026 (5 Apr S2):** If 39 arithmetic means $A_1, A_2, \\dots, A_{39}$ are inserted between $59$ and $159$, find the **mean of $A_{25}, A_{28}, A_{31}, A_{36}$**.",
      "a": "**Answer: $134$**\n- Common difference: $d = \\frac{159 - 59}{39 + 1} = \\frac{100}{40} = 2.5$.\n- Average of the 4 indices: $\\frac{25 + 28 + 31 + 36}{4} = \\frac{120}{4} = 30$.\n- By linearity of AP, the mean equals $A_{30} = 59 + 30(2.5) = 59 + 75 = 134$.",
      "trap": "Averaging the indices first ($30$) computes only ONE term ($A_{30}$) instead of four!",
      "id": "math-06-076"
    },
    {
      "type": "pyq",
      "subtopic": "4.5",
      "year": "2026 (6 Apr S1)",
      "q": "**JEE Main 2026 (6 Apr S1):** For $\\alpha > \\beta > 0$, if $\\min_{\\theta}(\\alpha \\tan^2\\theta + \\beta \\cot^2\\theta) = \\max_{\\theta}(\\alpha \\sin^2\\theta + \\beta \\cos^2\\theta)$, find the ratio **$\\alpha / \\beta$**.",
      "a": "**Answer: $4$**\n- By AM–GM (with $\\tan^2\\theta > 0$): $\\alpha \\tan^2\\theta + \\beta \\cot^2\\theta \\ge 2\\sqrt{\\alpha \\beta}$ (equality at $\\tan^2\\theta = \\sqrt{\\beta/\\alpha} > 0$, achievable!).\n- For $\\alpha > \\beta > 0$: $\\alpha \\sin^2\\theta + \\beta \\cos^2\\theta = \\beta + (\\alpha - \\beta)\\sin^2\\theta \\le \\alpha$ (at $\\sin^2\\theta = 1$).\n- Equating: $2\\sqrt{\\alpha\\beta} = \\alpha \\implies 4\\alpha\\beta = \\alpha^2 \\implies \\frac{\\alpha}{\\beta} = 4$.",
      "trap": "Always verify that $\\tan^2\\theta = \\sqrt{\\beta/\\alpha}$ is achievable (it is, since $\\tan^2\\theta$ spans $(0, \\infty)$).",
      "id": "math-06-077"
    },
    {
      "type": "pyq",
      "subtopic": "4.5",
      "year": "2024 (5 Apr S2)",
      "q": "**JEE Main 2024 (5 Apr S2):** Find the **least real value of $K$** such that $4^{1+x} + 4^{1-x},\\; \\frac{K}{2},\\; 16^x + 16^{-x}$ are in AP for some $x \\in \\mathbb{R}$.",
      "a": "**Answer: $10$**\n- AP condition: $K = 4(4^x + 4^{-x}) + (16^x + 16^{-x})$.\n- Let $t = 4^x + 4^{-x}$. By AM–GM (since $4^x > 0$), $t \\ge 2$ (attained at $x = 0$), and $16^x + 16^{-x} = t^2 - 2$.\n- Thus $K = t^2 + 4t - 2$. Since $t^2 + 4t - 2$ is strictly increasing on $[2, \\infty)$, $K_{\\min}$ occurs at $t = 2$: $4 + 8 - 2 = 10$.",
      "trap": "Don't apply AM–GM separately to $4(4^x+4^{-x}) \\ge 8$ and $16^x+16^{-x} \\ge 2$ without checking that BOTH attain equality at the SAME $x$ (here both hit equality at $x = 0$, so $8 + 2 = 10$ works!).",
      "id": "math-06-078"
    },
    {
      "type": "problem",
      "subtopic": "4.5",
      "q": "Find the **maximum value of $x^3 y^2$** for $x, y > 0$ subject to **$2x + 3y = 10$**.",
      "a": "**Answer: $48$**\n- Split $2x$ into 3 parts ($\\frac{2x}{3}$) and $3y$ into 2 parts ($\\frac{3y}{2}$); total 5 parts sum to $10$, so average $= 2$.\n- By AM–GM: $\\left(\\frac{2x}{3}\\right)^3 \\left(\\frac{3y}{2}\\right)^2 \\le 2^5 = 32 \\implies \\frac{8}{27} \\cdot \\frac{9}{4} x^3 y^2 \\le 32 \\implies \\frac{2}{3} x^3 y^2 \\le 32 \\implies x^3 y^2 \\le 48$.\n- Attained at $\\frac{2x}{3} = \\frac{3y}{2} = 2 \\implies x = 3, y = \\frac{4}{3}$.",
      "trap": "Keep track of the coefficient $\\frac{8}{27}\\cdot\\frac{9}{4} = \\frac{2}{3}$ before multiplying $32$ by $\\frac{3}{2}$.",
      "id": "math-06-079"
    },
    {
      "type": "problem",
      "subtopic": "4.5",
      "q": "Insert **4 Geometric Means** between $2$ and $486$, and find their **product**.",
      "a": "**Answer: GMs are $6, 18, 54, 162$; product $= 944784$**\n- $r = \\left(\\frac{486}{2}\\right)^{1/(4+1)} = 243^{1/5} = 3$.\n- GMs: $6, 18, 54, 162$.\n- Product $= (\\sqrt{2 \\times 486})^4 = 972^2 = 944784$.",
      "trap": "Shortcut: $(\\sqrt{ab})^n = (ab)^{n/2}$ computes the product even when $r$ is ugly or irrational!",
      "id": "math-06-080"
    },
    {
      "type": "formula",
      "subtopic": "4.6",
      "q": "List the **4 must-know biquadratic factorizations** used in JEE Main 2024–2026 telescoping ($V_n$) sums!",
      "a": "1. $r^4 + r^2 + 1 = (r^2 - r + 1)(r^2 + r + 1)$ *(diff $= 2r$)* — **28 Jan 2026 S2**\n2. $1 + 4k^4 = (2k^2 - 2k + 1)(2k^2 + 2k + 1)$ *(Sophie Germain; diff $= 4k$)* — **2 Apr 2025 S2, 5 Apr 2026 S2**\n3. $k^4 + 3k^2 + 4 = (k^2 - k + 2)(k^2 + k + 2)$ *(diff $= 2k$)* — **4 Apr 2025 S2**\n4. $k^4 - 3k^2 + 1 = (k^2 - k - 1)(k^2 + k - 1)$ *(diff $= 2k$)* — **31 Jan 2024 S1**",
      "trap": "Notice ALL four factor as $A(k) \\cdot A(k+1)$! Verify by checking $A(k+1) - A(k)$ matches the numerator.",
      "id": "math-06-081"
    },
    {
      "type": "formula",
      "subtopic": "4.6",
      "q": "State the **3 standard telescoping ($V_n$) closed-form formulas** for consecutive products, reciprocals, and AP denominators.",
      "a": "1. **Consecutive product:** $\\sum_{r=1}^n r(r+1)\\cdots(r+k-1) = \\frac{n(n+1)\\cdots(n+k)}{k+1}$.\n2. **Consecutive reciprocal:** $\\sum_{r=1}^n \\frac{1}{r(r+1)\\cdots(r+k)} = \\frac{1}{k}\\left[\\frac{1}{k!} - \\frac{1}{(n+1)\\cdots(n+k)}\\right]$.\n3. **AP denominator:** $\\sum_{k=1}^n \\frac{1}{a_k a_{k+1}} = \\frac{1}{d}\\left(\\frac{1}{a_1} - \\frac{1}{a_{n+1}}\\right) = \\frac{n}{a_1 a_{n+1}}$.",
      "trap": "In formula (3), $\\frac{n}{a_1 a_{n+1}}$ works for ANY AP regardless of $d$ — check by noting $a_{n+1} - a_1 = nd$!",
      "id": "math-06-082"
    },
    {
      "type": "formula",
      "subtopic": "4.6",
      "q": "How does the **Method of Differences** find the general term $T_n$ when first differences form an AP (or GP)?",
      "a": "- Write $S_n = T_1 + T_2 + \\dots + T_n$ and shift by one term: $S_n = \\quad T_1 + \\dots + T_{n-1} + T_n$.\n- Subtract: $T_n = T_1 + \\sum_{k=1}^{n-1} (T_{k+1} - T_k)$.\n- **Polynomial shortcut:**\n  - If **1st differences** are in AP (constant 2nd diff $= c$), then $T_n = An^2 + Bn + C$ with $A = \\frac{c}{2}$.\n  - If **2nd differences** are in AP, $T_n$ is cubic; if differences are in GP with ratio $r$, $T_n = A r^{n-1} + Bn + C$.",
      "trap": "Using $T_n = An^2 + Bn + C$ and plugging $n = 1, 2, 3$ is 3x faster and less error-prone than shifting sums!",
      "id": "math-06-083"
    },
    {
      "type": "concept",
      "subtopic": "4.6",
      "q": "Why did **NTA still ask 15+ Telescoping ($V_n$) and Special Series questions in 2024–2026** despite trimming them from the NCERT syllabus bullet list?",
      "a": "- Partial-fraction splitting and algebraic identities ($r^4 + r^2 + 1$, $1 + 4k^4$, $\\frac{1}{a_k a_{k+1}}$) require only basic algebra, so NTA treats them as **fair game** under Sequences & Series.\n- Skipping $V_n$ telescoping and Method of Differences leaves **~20–25% of Sequences & Series JEE Main marks** on the table!",
      "trap": "Never skip telescoping ($V_n$) or AGP just because they aren't printed as a separate NCERT heading.",
      "id": "math-06-084"
    },
    {
      "type": "diagram",
      "subtopic": "4.6",
      "q": "Visualise **Telescoping ($V_n$) Cancellation** for gap-1 ($f(r) - f(r+1)$) vs. gap-2 ($f(r) - f(r+2)$) series.",
      "a": "- **Gap 1:** $\\sum_{r=1}^n [f(r) - f(r+1)] = f(1) - f(n+1)$.\n- **Gap 2:** $\\sum_{r=1}^n [f(r) - f(r+2)] = f(1) + f(2) - f(n+1) - f(n+2)$.\n- **Gap $m$:** First $m$ positive terms minus last $m$ negative terms.",
      "diagramSvg": "<svg viewBox=\"0 0 420 155\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;max-width:420px;height:auto;display:block;margin:8px auto;\"><rect x=\"4\" y=\"4\" width=\"412\" height=\"147\" rx=\"10\" fill=\"rgba(139,92,246,0.08)\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/><text x=\"210\" y=\"24\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#a78bfa\">Telescoping Cancellation (Vₙ Method): Tᵣ = f(r) − f(r+1)</text><g font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\"><rect x=\"24\" y=\"44\" width=\"90\" height=\"32\" rx=\"6\" fill=\"rgba(16,185,129,0.22)\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"69\" y=\"64\" fill=\"#10b981\">f(1) − f(2)</text><rect x=\"130\" y=\"44\" width=\"90\" height=\"32\" rx=\"6\" fill=\"rgba(139,92,246,0.16)\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/><text x=\"175\" y=\"64\" fill=\"currentColor\">f(2) − f(3)</text><text x=\"244\" y=\"64\" font-size=\"15\" fill=\"currentColor\">… +</text><rect x=\"268\" y=\"44\" width=\"128\" height=\"32\" rx=\"6\" fill=\"rgba(59,130,246,0.22)\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/><text x=\"332\" y=\"64\" fill=\"#3b82f6\">f(n) − f(n+1)</text></g><line x1=\"88\" y1=\"48\" x2=\"154\" y2=\"72\" stroke=\"#ef4444\" stroke-width=\"2\"/><line x1=\"194\" y1=\"48\" x2=\"294\" y2=\"72\" stroke=\"#ef4444\" stroke-width=\"2\"/><text x=\"210\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"currentColor\">∑ Tᵣ = f(1) − f(n+1)</text><text x=\"210\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" fill=\"#a78bfa\">Gap-2 version: f(r) − f(r+2) leaves FIRST TWO minus LAST TWO terms!</text></svg>",
      "trap": "When $T_r = \\frac{1}{k!} - \\frac{1}{(k+3)!}$ (gap 3, 29 Jan 2025 S1), **THREE** initial terms survive: $\\frac{1}{1!} + \\frac{1}{2!} + \\frac{1}{3!} = \\frac{5}{3}$!",
      "id": "math-06-085"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2026 (28 Jan S2)",
      "q": "**JEE Main 2026 (28 Jan S2):** If $\\sum_{r=1}^{25} \\frac{r}{r^4 + r^2 + 1} = \\frac{p}{q}$ with $\\gcd(p, q) = 1$, find **$p + q$**.",
      "a": "**Answer: $976$**\n- Split $\\frac{r}{r^4 + r^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{r^2 - r + 1} - \\frac{1}{r^2 + r + 1}\\right)$.\n- Notice $(r+1)^2 - (r+1) + 1 = r^2 + r + 1$ (gap-1 telescope!).\n- Sum $= \\frac{1}{2}\\left(1 - \\frac{1}{25^2 + 25 + 1}\\right) = \\frac{1}{2}\\left(1 - \\frac{1}{651}\\right) = \\frac{325}{651}$.\n- Since $\\gcd(325, 651) = 1$, $p + q = 325 + 651 = 976$.",
      "trap": "Memorize the general result: $\\sum_{r=1}^n \\frac{r}{r^4+r^2+1} = \\frac{n(n+1)}{2(n^2+n+1)}$!",
      "id": "math-06-086"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2026 (5 Apr S2)",
      "q": "**JEE Main 2026 (5 Apr S2):** If $\\sum_{k=1}^{10} \\frac{k}{1 + 4k^4} = \\frac{m}{n}$ with $\\gcd(m, n) = 1$, find **$m + n$**.",
      "a": "**Answer: $276$**\n- Sophie Germain identity: $1 + 4k^4 = (2k^2 - 2k + 1)(2k^2 + 2k + 1)$.\n- Difference of factors $= 4k$, so $\\frac{k}{1 + 4k^4} = \\frac{1}{4}\\left(\\frac{1}{2k^2 - 2k + 1} - \\frac{1}{2k^2 + 2k + 1}\\right)$.\n- Telescoping from $k = 1$ to $10$: $\\frac{1}{4}\\left(1 - \\frac{1}{2(100) + 20 + 1}\\right) = \\frac{1}{4}\\left(1 - \\frac{1}{221}\\right) = \\frac{55}{221}$.\n- Hence $m + n = 55 + 221 = 276$.",
      "trap": "Check the numerator! With $k$ on top you get $\\frac{1}{4}(\\dots) = \\frac{55}{221}$; with $4k$ on top (2 Apr 2025 S2) you get $\\frac{220}{221}$.",
      "id": "math-06-087"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2025 (2 Apr S2)",
      "q": "**JEE Main 2025 (2 Apr S2):** If $\\sum_{k=1}^{10} \\frac{4k}{1 + 4k^4} = \\frac{m}{n}$ with $\\gcd(m, n) = 1$, find **$m + n$**.",
      "a": "**Answer: $441$**\n- $\\frac{4k}{1 + 4k^4} = \\frac{1}{2k^2 - 2k + 1} - \\frac{1}{2k^2 + 2k + 1}$.\n- Telescoping gives $1 - \\frac{1}{2(10)^2 + 2(10) + 1} = 1 - \\frac{1}{221} = \\frac{220}{221}$.\n- Since $\\gcd(220, 221) = 1$, $m + n = 220 + 221 = 441$.",
      "trap": "General formula: $\\sum_{k=1}^n \\frac{4k}{1 + 4k^4} = \\frac{2n(n+1)}{2n^2 + 2n + 1}$ — always already in lowest terms!",
      "id": "math-06-088"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2025 (4 Apr S2)",
      "q": "**JEE Main 2025 (4 Apr S2):** If $\\sum_{k=1}^{20} \\frac{4k}{4 + 3k^2 + k^4} = \\frac{m}{n}$ with $\\gcd(m, n) = 1$, find **$m + n$**.",
      "a": "**Answer: $421$**\n- Factor $k^4 + 3k^2 + 4 = (k^2 + 2)^2 - k^2 = (k^2 - k + 2)(k^2 + k + 2)$.\n- Difference $= 2k$, so $\\frac{4k}{k^4 + 3k^2 + 4} = 2\\left(\\frac{1}{k^2 - k + 2} - \\frac{1}{k^2 + k + 2}\\right)$.\n- Telescopes to $2\\left(\\frac{1}{2} - \\frac{1}{20^2 + 20 + 2}\\right) = 1 - \\frac{2}{422} = 1 - \\frac{1}{211} = \\frac{210}{211}$.\n- Hence $m + n = 210 + 211 = 421$.",
      "trap": "Don't forget to reduce $\\frac{2}{422} = \\frac{1}{211}$ before adding $m + n$!",
      "id": "math-06-089"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2026 (5 Apr S1)",
      "q": "**JEE Main 2026 (5 Apr S1):** Evaluate **$\\sum_{n=1}^{10} \\frac{528}{n(n+1)(n+2)}$**.",
      "a": "**Answer: $130$**\n- Use $\\frac{1}{n(n+1)(n+2)} = \\frac{1}{2}\\left(\\frac{1}{n(n+1)} - \\frac{1}{(n+1)(n+2)}\\right)$.\n- Sum $= 264\\left(\\frac{1}{1 \\cdot 2} - \\frac{1}{11 \\cdot 12}\\right) = 264\\left(\\frac{66 - 1}{132}\\right) = 2 \\times 65 = 130$.",
      "trap": "Notice $264 = 2 \\times 132$, designed by NTA to cancel $11 \\times 12 = 132$ cleanly!",
      "id": "math-06-090"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2025 (29 Jan S1)",
      "q": "**JEE Main 2025 (29 Jan S1):** Find **$\\lim_{n \\to \\infty} \\sum_{k=1}^n \\frac{k^3 + 6k^2 + 11k + 5}{(k + 3)!}$**.",
      "a": "**Answer: $\\frac{5}{3}$**\n- Recognize $(k+1)(k+2)(k+3) = k^3 + 6k^2 + 11k + 6$, so numerator $= (k+1)(k+2)(k+3) - 1$.\n- Divide by $(k+3)!$: $T_k = \\frac{1}{k!} - \\frac{1}{(k+3)!}$ (gap-3 telescope!).\n- As $n \\to \\infty$, the tail vanishes and the first 3 terms survive:\n  $$\\frac{1}{1!} + \\frac{1}{2!} + \\frac{1}{3!} = 1 + \\frac{1}{2} + \\frac{1}{6} = \\frac{5}{3}$$",
      "trap": "Whenever a cubic sits over $(k+3)!$, immediately test $(k+1)(k+2)(k+3)$!",
      "id": "math-06-091"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2024 (31 Jan S1)",
      "q": "**JEE Main 2024 (31 Jan S1):** Evaluate **$\\sum_{k=1}^{10} \\frac{k}{k^4 - 3k^2 + 1}$**.",
      "a": "**Answer: $-\\frac{55}{109}$**\n- Factor $k^4 - 3k^2 + 1 = (k^2 - 1)^2 - k^2 = (k^2 - k - 1)(k^2 + k - 1)$.\n- Split: $\\frac{k}{k^4 - 3k^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{k^2 - k - 1} - \\frac{1}{k^2 + k - 1}\\right)$.\n- Telescoping from $k = 1$ to $10$: $\\frac{1}{2}\\left(\\frac{1}{-1} - \\frac{1}{100 + 10 - 1}\\right) = \\frac{1}{2}\\left(-1 - \\frac{1}{109}\\right) = -\\frac{55}{109}$.",
      "trap": "At $k = 1$, $k^2 - k - 1 = -1$ (negative!), so the entire sum is negative.",
      "id": "math-06-092"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2024 (9 Apr S1)",
      "q": "**JEE Main 2024 (9 Apr S1):** If $\\sum_{k=0}^{9} \\frac{1}{(1 + kd)(1 + (k+1)d)} = 5$ ($d > 0$), find **$50d$**.",
      "a": "**Answer: $5$**\n- By the AP-denominator shortcut ($10$ terms, $a_1 = 1$, $a_{11} = 1 + 10d$):\n  $$\\frac{10}{1 \\cdot (1 + 10d)} = 5 \\implies 1 + 10d = 2 \\implies d = \\frac{1}{10}$$\n- Therefore $50d = 5$.",
      "trap": "Check index bounds carefully: $k = 0$ to $9$ has **$10$ terms** (not $9$!).",
      "id": "math-06-093"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2024 (5 Apr S1)",
      "q": "**JEE Main 2024 (5 Apr S1):** Let $m = \\sum_{k=1}^{99} \\frac{1}{\\sqrt{k} + \\sqrt{k+1}}$ and $n = \\sum_{k=1}^{99} \\frac{1}{k(k+1)}$. Which linear relation $Ax + By = 0$ does $(m, n)$ satisfy?",
      "a": "**Answer: $11m - 100n = 0$** (since $m = 9,\\; n = \\frac{99}{100}$)\n- Rationalize: $\\frac{1}{\\sqrt{k}+\\sqrt{k+1}} = \\sqrt{k+1} - \\sqrt{k} \\implies m = \\sqrt{100} - \\sqrt{1} = 9$.\n- Partial fractions: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1} \\implies n = 1 - \\frac{1}{100} = \\frac{99}{100}$.\n- Hence $\\frac{m}{n} = \\frac{9}{99/100} = \\frac{100}{11} \\implies 11m - 100n = 0$.",
      "trap": "Always rationalize $\\frac{1}{\\sqrt{a_k} + \\sqrt{a_{k+1}}} = \\frac{\\sqrt{a_{k+1}} - \\sqrt{a_k}}{d}$ to telescope square-root AP sums.",
      "id": "math-06-094"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2025 (3 Apr S1)",
      "q": "**JEE Main 2025 (3 Apr S1):** Find the sum of the first **20 terms** of the series $1 + 3 + 11 + 25 + 45 + 71 + \\dots$",
      "a": "**Answer: $7240$**\n- First differences: $2, 8, 14, 20, 26, \\dots$ (AP with constant 2nd difference $= 6$).\n- Thus $T_k = 3k^2 + Bk + C$. Plugging $k = 1, 2$: $3+B+C=1$ and $12+2B+C=3 \\implies B = -7, C = 5 \\implies T_k = 3k^2 - 7k + 5$.\n- Sum to 20 terms: $3\\left(\\frac{20 \\cdot 21 \\cdot 41}{6}\\right) - 7\\left(\\frac{20 \\cdot 21}{2}\\right) + 5(20) = 8610 - 1470 + 100 = 7240$.",
      "trap": "Always verify $T_3 = 3(9) - 21 + 5 = 11$ and $T_4 = 48 - 28 + 5 = 25$ before summing!",
      "id": "math-06-095"
    },
    {
      "type": "pyq",
      "subtopic": "4.6",
      "year": "2024 (8 Apr S1)",
      "q": "**JEE Main 2024 (8 Apr S1):** Natural numbers are grouped into rows: Row 1: $(1)$; Row 2: $(2, 3)$; Row 3: $(4, 5, 6)$; etc. In which **row** does **$5310$** appear?",
      "a": "**Answer: Row $103$**\n- The last number in Row $n$ is the $n$-th triangular number $T_n = \\frac{n(n+1)}{2}$.\n- Solve $\\frac{n(n+1)}{2} \\approx 5310 \\implies n(n+1) \\approx 10620 \\approx 103^2$.\n- Check boundaries: $T_{102} = \\frac{102 \\times 103}{2} = 5253 < 5310 \\le T_{103} = \\frac{103 \\times 104}{2} = 5356$.\n- Thus $5310$ lies in **Row 103**.",
      "trap": "Remember the sum of all numbers in Row $n$ is $\\frac{n(n^2 + 1)}{2}$ — another frequent JEE Main variant!",
      "id": "math-06-096"
    },
    {
      "type": "formula",
      "subtopic": "4.7",
      "q": "State the **finite sum ($S_n$)** and **infinite sum ($S_\\infty$)** of an Arithmetico-Geometric Progression (AGP): $a + (a+d)r + (a+2d)r^2 + \\dots$",
      "a": "- **Finite sum ($r \\ne 1$):**\n  $$S_n = \\frac{a}{1 - r} + \\frac{dr(1 - r^{n-1})}{(1 - r)^2} - \\frac{\\big(a + (n-1)d\\big)r^n}{1 - r}$$\n- **Infinite sum (iff $|r| < 1$):**\n  $$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2}$$\n- **Derivation rule:** Write $S$, multiply by $r$, shift right, and subtract $(1 - r)S$.",
      "trap": "Check whether the first term has $r^0$! If the series starts with $a + \\frac{a+d}{r} + \\dots$, identify the ratio as $1/r$.",
      "id": "math-06-097"
    },
    {
      "type": "formula",
      "subtopic": "4.7",
      "q": "State the **standard power-sum formulas** $\\sum_{k=1}^n k$, $\\sum_{k=1}^n k^2$, $\\sum_{k=1}^n k^3$, and the sum of the first $n$ odd integers.",
      "a": "$$\\sum_{k=1}^n k = \\frac{n(n+1)}{2}, \\qquad \\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$$\n$$\\sum_{k=1}^n k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2, \\qquad \\sum_{k=1}^n (2k-1) = n^2$$\n- **Quick benchmarks ($n=10$):** $\\sum k = 55$, $\\sum k^2 = 385$, $\\sum k^3 = 3025$.",
      "trap": "For alternating sums like $1^3 - 2^3 + 3^3 - \\dots + (2m-1)^3$, write $\\text{Total} - 2(\\text{Even terms}) = \\sum_{1}^{2m-1} k^3 - 16\\sum_{1}^{m-1} k^3$!",
      "id": "math-06-098"
    },
    {
      "type": "formula",
      "subtopic": "4.7",
      "q": "State **Newton's Sum Recurrence** for $S_n = \\alpha^n + \\beta^n$ when $\\alpha, \\beta$ are roots of $ax^2 + bx + c = 0$.",
      "a": "$$a S_{n+2} + b S_{n+1} + c S_n = 0 \\quad \\text{for all } n \\in \\mathbb{Z}$$\n- **Generalization:** Also holds for $P_n = p\\alpha^n + q\\beta^n$ for ANY constants $p, q$ (including $\\alpha^n - \\beta^n$).\n- **Starting values:** $S_0 = 2$, $S_1 = \\alpha + \\beta = -b/a$.",
      "trap": "You NEVER need to compute $\\alpha$ or $\\beta$ — just multiply the quadratic by $x^n$ and sum over the roots!",
      "id": "math-06-099"
    },
    {
      "type": "concept",
      "subtopic": "4.7",
      "q": "How do you solve a **first-order linear recurrence** $a_{n+1} = r a_n + g(n)$ or **second-order** $p a_{n+2} + q a_{n+1} + s a_n = 0$ in JEE Main?",
      "a": "- **When $g(n) = f(n+1) - r f(n)$:** Substitute $b_n = a_n - f(n) \\implies b_{n+1} = r b_n$ (instant GP!).\n- **Second-order with $p + q + s = 0$:** Rewrite as $p(a_{n+2} - a_{n+1}) = s(a_{n+1} - a_n)$, so first differences form a GP with ratio $s/p$!\n- **Sum shortcut:** Sum the recurrence directly from $k = 1$ to $N$ to relate $\\sum a_k$ to boundary terms.",
      "trap": "Always check if coefficients sum to zero ($p+q+s=0$) — that immediately turns a 2nd-order recurrence into a GP of differences!",
      "id": "math-06-100"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2024 (27 Jan S1)",
      "q": "**JEE Main 2024 (27 Jan S1):** If $8 = 3 + \\frac{3 + p}{4} + \\frac{3 + 2p}{4^2} + \\frac{3 + 3p}{4^3} + \\dots \\infty$, find **$p$**.",
      "a": "**Answer: $9$**\n- Infinite AGP with $a = 3$, $d = p$, $r = \\frac{1}{4}$ ($|r| < 1$):\n  $$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2} = \\frac{3}{3/4} + \\frac{p(1/4)}{(3/4)^2} = 4 + \\frac{4p}{9}$$\n- Set $4 + \\frac{4p}{9} = 8 \\implies \\frac{4p}{9} = 4 \\implies p = 9$.",
      "trap": "Plugging straight into $\\frac{a}{1-r} + \\frac{dr}{(1-r)^2}$ solves this in 10 seconds.",
      "id": "math-06-101"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2025 (24 Jan S2)",
      "q": "**JEE Main 2025 (24 Jan S2):** If $7 = 5 + \\frac{5 + \\alpha}{7} + \\frac{5 + 2\\alpha}{7^2} + \\frac{5 + 3\\alpha}{7^3} + \\dots \\infty$, find **$\\alpha$**.",
      "a": "**Answer: $6$**\n- Infinite AGP with $a = 5$, $d = \\alpha$, $r = \\frac{1}{7}$:\n  $$S_\\infty = \\frac{5}{6/7} + \\frac{\\alpha(1/7)}{36/49} = \\frac{35}{6} + \\frac{7\\alpha}{36} = 7$$\n- Subtract $\\frac{35}{6}$: $\\frac{7\\alpha}{36} = \\frac{7}{6} \\implies \\alpha = 6$.",
      "trap": "Notice this is the exact same template as 27 Jan 2024 S1 — NTA repeats infinite AGP templates across years!",
      "id": "math-06-102"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2026 (21 Jan S1)",
      "q": "**JEE Main 2026 (21 Jan S1):** A sequence satisfies $a_1 = 1$ and $a_{n+1} = \\frac{1}{2}a_n + \\frac{n^2 - 2n - 1}{n^2(n+1)^2}$. Find **$\\left|\\sum_{n=1}^{\\infty} \\left(a_n - \\frac{2}{n^2}\\right)\\right|$**.",
      "a": "**Answer: $2$**\n- Split the fraction: $\\frac{n^2 - 2n - 1}{n^2(n+1)^2} = \\frac{2n^2 - (n+1)^2}{n^2(n+1)^2} = \\frac{2}{(n+1)^2} - \\frac{1}{n^2}$.\n- Rewrite the recurrence: $a_{n+1} - \\frac{2}{(n+1)^2} = \\frac{1}{2}\\left(a_n - \\frac{2}{n^2}\\right)$!\n- Let $b_n = a_n - \\frac{2}{n^2}$. Then $b_1 = 1 - 2 = -1$ and $b_n = -\\left(\\frac{1}{2}\\right)^{n-1}$.\n- Sum $= \\frac{-1}{1 - 1/2} = -2 \\implies |\\text{sum}| = 2$.",
      "trap": "The target expression $a_n - \\frac{2}{n^2}$ literally tells you the exact substitution $b_n = a_n - \\frac{2}{n^2}$!",
      "id": "math-06-103"
    },
    {
      "type": "problem",
      "subtopic": "4.7",
      "q": "A sequence satisfies $a_1 = 1$, $a_2 = 2$, and $2a_{n+2} = 5a_{n+1} - 3a_n$. Express **$\\sum_{k=1}^{100} a_k$** in terms of $a_{100}$.",
      "a": "**Answer: $3a_{100} - 101$**\n- Since $2 - 5 + 3 = 0$, rewrite as $2(a_{n+2} - a_{n+1}) = 3(a_{n+1} - a_n)$.\n- First differences form a GP: $a_{n+1} - a_n = (a_2 - a_1)\\left(\\frac{3}{2}\\right)^{n-1} = \\left(\\frac{3}{2}\\right)^{n-1}$.\n- Telescope to get $a_k = 1 + \\sum_{j=0}^{k-2}\\left(\\frac{3}{2}\\right)^j = 2\\left(\\frac{3}{2}\\right)^{k-1} - 1$.\n- Sum: $\\sum_{k=1}^{100} a_k = 2 \\cdot \\frac{(3/2)^{100} - 1}{3/2 - 1} - 100 = 4\\left(\\frac{3}{2}\\right)^{100} - 104 = 6\\left(\\frac{3}{2}\\right)^{99} - 104$.\n- Substitute $2\\left(\\frac{3}{2}\\right)^{99} = a_{100} + 1$: $\\sum_{k=1}^{100} a_k = 3(a_{100} + 1) - 104 = 3a_{100} - 101$.",
      "trap": "Always check the constant term at $n = 2$: $a_1 = 1, a_2 = 2 \\implies S_2 = 3$, and $3a_2 - 3 = 3$ (pattern $3a_n - (n+1)$)!",
      "id": "math-06-104"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2024 (27 Jan S2)",
      "q": "**JEE Main 2024 (27 Jan S2):** Let $\\alpha, \\beta$ be the roots of $x^2 - x - 1 = 0$ and $S_n = \\alpha^n + \\beta^n$. Find **$S_{12}$** in terms of $S_{11}$ and $S_{10}$ (and its numeric value).",
      "a": "**Answer: $S_{12} = S_{11} + S_{10} = 322$**\n- By Newton's sum for $x^2 - x - 1 = 0$: $S_{n+2} - S_{n+1} - S_n = 0 \\implies S_{12} = S_{11} + S_{10}$.\n- Starting from $S_0 = 2, S_1 = 1$ (Lucas numbers): $2, 1, 3, 4, 7, 11, 18, 29, 47, 76, 123, 199, 322$.",
      "trap": "Remember $S_0 = \\alpha^0 + \\beta^0 = 2$, NOT $1$!",
      "id": "math-06-105"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2026 (2 Apr S1)",
      "q": "**JEE Main 2026 (2 Apr S1):** If $\\sum_{k=1}^n a_k = 6n^3$ for all $n \\ge 1$, evaluate **$\\sum_{k=1}^{6} \\left(\\frac{a_{k+1} - a_k}{36}\\right)^2$**.",
      "a": "**Answer: $91$**\n- $a_k = S_k - S_{k-1} = 6\\big(k^3 - (k-1)^3\\big) = 6(3k^2 - 3k + 1) = 18k^2 - 18k + 6$.\n- Compute the difference: $a_{k+1} - a_k = 18\\big[(k+1)^2 - k^2\\big] - 18 = 18(2k + 1) - 18 = 36k$.\n- Thus $\\sum_{k=1}^6 \\left(\\frac{36k}{36}\\right)^2 = \\sum_{k=1}^6 k^2 = \\frac{6 \\cdot 7 \\cdot 13}{6} = 91$.",
      "trap": "Keep $a_k = 6(k^3 - (k-1)^3)$ clean; $a_{k+1} - a_k$ simplifies immediately to $36k$!",
      "id": "math-06-106"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2026 (2 Apr S2)",
      "q": "**JEE Main 2026 (2 Apr S2):** Evaluate **$\\sum_{k=1}^{8} \\frac{1^3 + 2^3 + \\dots + k^3}{1 + 3 + 5 + \\dots + (2k - 1)}$**.",
      "a": "**Answer: $71$**\n- Numerator $= \\left[\\frac{k(k+1)}{2}\\right]^2$, denominator $= k^2$.\n- Term simplifies to $\\frac{(k+1)^2}{4}$!\n- Sum $= \\frac{1}{4}\\sum_{k=1}^8 (k+1)^2 = \\frac{1}{4}\\left(\\sum_{m=1}^9 m^2 - 1^2\\right) = \\frac{1}{4}\\left(\\frac{9 \\cdot 10 \\cdot 19}{6} - 1\\right) = \\frac{285 - 1}{4} = 71$.",
      "trap": "Watch the shifted index: $(k+1)^2$ for $k = 1 \\dots 8$ is $2^2 + 3^2 + \\dots + 9^2$, so subtract $1^2$!",
      "id": "math-06-107"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2026 (6 Apr S2)",
      "q": "**JEE Main 2026 (6 Apr S2):** Evaluate **$\\sum_{k=1}^{10} \\frac{1}{k} \\left(\\sum_{j=1}^k j^2\\right)$**.",
      "a": "**Answer: $\\frac{315}{2}$**\n- Inner sum divided by $k$: $\\frac{1}{k} \\cdot \\frac{k(k+1)(2k+1)}{6} = \\frac{2k^2 + 3k + 1}{6}$.\n- Sum from $k = 1$ to $10$:\n  $$\\frac{1}{6}\\left(2\\sum_{1}^{10} k^2 + 3\\sum_{1}^{10} k + 10\\right) = \\frac{2(385) + 3(55) + 10}{6} = \\frac{770 + 165 + 10}{6} = \\frac{945}{6} = \\frac{315}{2}$$",
      "trap": "Reduce $\\frac{945}{6} = \\frac{315}{2}$ by dividing numerator and denominator by $3$.",
      "id": "math-06-108"
    },
    {
      "type": "pyq",
      "subtopic": "4.7",
      "year": "2026 (6 Apr S1)",
      "q": "**JEE Main 2026 (6 Apr S1):** Evaluate the alternating cube sum **$1^3 - 2^3 + 3^3 - 4^3 + \\dots + 15^3$**.",
      "a": "**Answer: $1856$**\n- Rewrite as $(\\text{all cubes } 1 \\text{ to } 15) - 2(\\text{even cubes } 2 \\text{ to } 14)$:\n  $$\\sum_{k=1}^{15} k^3 - 2\\sum_{m=1}^{7} (2m)^3 = \\left(\\frac{15 \\cdot 16}{2}\\right)^2 - 16\\left(\\frac{7 \\cdot 8}{2}\\right)^2$$\n- Compute: $120^2 - 16(28^2) = 14400 - 16(784) = 14400 - 12544 = 1856$.",
      "trap": "Pulling $2^3 = 8$ out of $(2m)^3$ combines with the $-2$ in front to give **$-16$** (not $-4$ or $-8$!).",
      "id": "math-06-109"
    },
    {
      "type": "problem",
      "subtopic": "4.7",
      "q": "Find the finite AGP sum **$S = 1 + 2\\left(\\frac{1}{2}\\right) + 3\\left(\\frac{1}{2}\\right)^2 + 4\\left(\\frac{1}{2}\\right)^3 + 5\\left(\\frac{1}{2}\\right)^4$**.",
      "a": "**Answer: $\\frac{57}{16}$**\n- Use the finite AGP formula with $a = 1, d = 1, r = \\frac{1}{2}, n = 5$:\n  $$S = \\frac{1 - 6(1/2)^5 + 5(1/2)^6}{(1 - 1/2)^2} = 4\\left(1 - \\frac{6}{32} + \\frac{5}{64}\\right) = 4 \\cdot \\frac{64 - 12 + 5}{64} = \\frac{57}{16}$$",
      "trap": "Verify small-$n$ AGP sums directly: $1 + 1 + \\frac{3}{4} + \\frac{1}{2} + \\frac{5}{16} = \\frac{16+16+12+8+5}{16} = \\frac{57}{16}$.",
      "id": "math-06-110"
    }
  ]
});
