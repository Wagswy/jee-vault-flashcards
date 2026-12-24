# Unit #4: Sequences and Series (`math-06`) — Deep Research Notes

**NTA JEE Main 2027 Syllabus Unit**: Mathematics Unit 6 — *Sequence and Series*  
**Priority Rank**: #4 overall (1.7 Q/paper, appeared in 57/58 shifts across 2024–2026; share rose from 5.4% in 2022–23 to 7.0% in 2024–26) [Edurack, Canvas Classes]  
**App Chapter ID**: `math-06`  
**NCERT Reference**: Class 11 Mathematics, Chapter 8 (*Sequences and Series*, Rationalised 2026–27 Edition; formerly Chapter 9)

---

## 1. Official Syllabus vs. 2024–2026 Exam Reality

### Official NTA JEE Main Syllabus Topics
- Arithmetic and Geometric progressions (AP and GP)
- Insertion of arithmetic and geometric means between two given numbers
- Relation between A.M. and G.M. ($A \ge G$ for positive real numbers)

### Critical Exam Reality (2024–2026 PYQ Audit)
Although the rationalised NCERT Class 11 Chapter 8 dropped **Arithmetic Progression (AP)** (moved to Class 10), **Special Series ($\sum n, \sum n^2, \sum n^3$)**, **Method of Differences / Telescoping ($V_n$)**, and **Arithmetico-Geometric Progression (AGP)** from the syllabus bullet list:
1. **AP remains the single highest-weightage sub-topic** in JEE Main 2024–2026 (~60% of core progression questions).
2. **Telescoping ($V_n$), Special Sigma Sums, and AGP were heavily tested across 2024, 2025, and 2026** (e.g., $\sum \frac{r}{r^4+r^2+1}$ in 28 Jan 2026 S2, $\sum \frac{k}{1+4k^4}$ in 5 Apr 2026 S2 and 2 Apr 2025 S2, $\sum \frac{528}{n(n+1)(n+2)}$ in 5 Apr 2026 S1, infinite AGPs in 27 Jan 2024 S1 and 24 Jan 2025 S2, and Method of Differences in 3 Apr 2025 S1).
3. **GP & Infinite GP rebounded sharply in 2026** alongside mixed AP–GP + Logarithmic/Trigonometric progressions.
4. **Question Format**: ~80% MCQs and ~20% Section B numerical-value questions (Canvas Classes 2019–2026 audit of 272 PYQs: 36 in 2024, 30 in 2025, 30 in 2026).

---

## 2. Sub-Topic Weightage & Most-Asked Concepts (2024–2026)

1. **AP Core, $S_n$ Symmetry & Parameter Extraction** (Highest Frequency)
   - Quadratic sum form $S_n = An^2 + Bn \implies a_1 = A+B,\; d = 2A$ (23 Jan 2026 S2, 5 Apr 2026 S1).
   - Equidistant pair symmetry $a_k + a_{n+1-k} = a_1 + a_n$ and midpoint sum $S_{30}-S_{10} = \frac{1}{2}S_{40}$ (24 Jan 2025 S2, 29 Jan 2025 S2).
   - Finding $a, d, n$ from two sum/term equations or inequalities (22 Jan 2026 S1, 24 Jan 2026 S1, 28 Jan 2026 S1, 4 Apr 2026 S1, 23 Jan 2025 S1, 29 Jan 2025 S1, 2 Apr 2025 S1, 7 Apr 2025 S2, 22 Jan 2025 S2, 27 Jan 2024 S2).
2. **Common Terms of Two APs & Inclusion-Exclusion** (~13% of AP questions)
   - Common terms form a new AP with $d_{\text{common}} = \operatorname{lcm}(d_1, d_2)$ and last term $\le \min(L_1, L_2)$ (27 Jan 2024 S1, 1 Feb 2024 S1, 4 Apr 2025 S1, 2 Apr 2026 S1).
   - Divisibility / neither-nor counting in $[A, B]$ via $|A \cup B| = |A| + |B| - |A \cap B|$ (6 Apr 2024 S1).
3. **GP, Infinite GP & Product/Sum Relations** (Major 2026 Surge)
   - Symmetric 3-term GP $a/r, a, ar$ with product $a^3$, and range of $a/r + a + ar$ for $r \in \mathbb{R}\setminus\{0\}$ (21 Jan 2026 S1, 28 Jan 2026 S1, 22 Jan 2025 S1, 3 Apr 2025 S1).
   - Infinite GP $S_\infty = \frac{a}{1-r}$ ($|r|<1$) and cube/square power sums $\sum a^k r^{kn} = \frac{a^k}{1-r^k}$ (9 Apr 2024 S2, 4 Apr 2026 S2).
   - Odd/even indexed GP sums, roots of quadratics in GP, geometric mean products $P_n^{1/n}$, and triangle-inequality bounds on $r$ (21 Jan 2026 S2, 24 Jan 2026 S1, 5 Apr 2026 S2, 7 Apr 2025 S2, 29 Jan 2024 S1, 29 Jan 2024 S2, 1 Feb 2024 S2).
4. **Mixed AP–GP, Logarithmic & Trigonometric Progressions** (~13%)
   - Selected AP terms ($a_p, a_q, a_r$) in GP $\implies r = \frac{r-q}{q-p}$ when $d \ne 0$ (31 Jan 2024 S2, 4 Apr 2024 S1).
   - Simultaneous AP & GP shifts / quadratic-AP-GP constraints (22 Jan 2026 S2, 2 Apr 2026 S2, 6 Apr 2026 S1, 1 Feb 2024 S1, 4 Apr 2024 S2, 7 Apr 2025 S1).
   - Positive terms $a, b, c$ in GP $\iff \log a, \log b, \log c$ in AP (29 Jan 2024 S2).
5. **AM, GM, Insertion of Means & AM–GM Inequality**
   - Inserting $n$ AMs: $d = \frac{b-a}{n+1}$, sum of $n$ AMs $= n \cdot \frac{a+b}{2}$ (5 Apr 2026 S2).
   - Inserting $n$ GMs: $r = (b/a)^{1/(n+1)}$, product of $n$ GMs $= (\sqrt{ab})^n$.
   - AM–GM ($A \ge G$ for $x_i > 0$, equality iff all equal) and weighted AM–GM for trigonometric / exponential extrema (6 Apr 2026 S1, 5 Apr 2024 S2).
6. **Telescoping ($V_n$) & Method of Differences**
   - Sophie Germain & biquadratic splittings:
     - $r^4 + r^2 + 1 = (r^2 - r + 1)(r^2 + r + 1)$ (28 Jan 2026 S2)
     - $1 + 4k^4 = (2k^2 - 2k + 1)(2k^2 + 2k + 1)$ (5 Apr 2026 S2, 2 Apr 2025 S2)
     - $k^4 + 3k^2 + 4$ and $k^4 - 3k^2 + 1$ biquadratic splits (4 Apr 2025 S2, 31 Jan 2024 S1)
   - Factorial telescoping $\frac{1}{n(n+1)(n+2)}$ and $\frac{k^3+6k^2+11k+5}{(k+3)!}$ (5 Apr 2026 S1, 29 Jan 2025 S1).
   - AP-denominator telescoping $\sum \frac{1}{a_k a_{k+1}} = \frac{n}{a_1 a_{n+1}}$ (9 Apr 2024 S1, 5 Apr 2024 S1).
   - Method of differences when first/second differences form AP or GP (3 Apr 2025 S1, 8 Apr 2024 S1).
7. **AGP, Linear Recurrences & Special Sigma Sums**
   - Infinite AGP $S_\infty = \frac{a}{1-r} + \frac{dr}{(1-r)^2}$ for $|r|<1$ (27 Jan 2024 S1, 24 Jan 2025 S2).
   - Linear recurrences & Newton's sums (21 Jan 2026 S1, 28 Jan 2025 S1, 27 Jan 2024 S2).
   - Standard power sums $\sum k, \sum k^2, \sum k^3$, alternating cube sums, and nested double sums (2 Apr 2026 S1, 2 Apr 2026 S2, 6 Apr 2026 S2, 6 Apr 2026 S1).

---

## 3. Common Traps, Exceptions & Edge Cases

1. **Constant term in $S_n$**: $S_n = An^2 + Bn + C$ is an AP **only if $C = 0$**. If $C \ne 0$, $a_1 = S_1 = A+B+C$ while $a_n = S_n - S_{n-1} = 2An + (B-A)$ for $n \ge 2$ (AP from the 2nd term onward, NOT the 1st).
2. **GP $r = 1$ singularity**: $S_n = a\frac{r^n - 1}{r - 1}$ is invalid at $r = 1$; use $S_n = na$. Also $S_\infty = \frac{a}{1-r}$ holds **strictly** for $|r| < 1$ (diverges at $r = \pm 1$).
3. **Sign of $r$ in GP**: $b^2 = ac$ allows both $r > 0$ and $r < 0$. For $a/r + a + ar$ with $a > 0$, the range over $r \in \mathbb{R}\setminus\{0\}$ is $(-\infty, -a] \cup [3a, \infty)$, NOT $[3a, \infty)$ (28 Jan 2026 S1 trap!).
4. **AM–GM Positivity Requirement**: $A \ge G$ requires **strictly positive** terms ($x_i > 0$). Applying AM–GM to $t + 1/t$ when $t < 0$ gives the wrong bound (for $t < 0$, $t + 1/t \le -2$).
5. **AM–GM Equality Check**: Always verify that the equality condition ($x_1 = x_2 = \dots = x_n$) is actually achievable inside the domain of the variable (e.g., $\sin^2\theta \in [0,1]$, $4^x > 0$).
6. **Common Terms of Two APs**: The first common term must be found by listing/congruence (NOT by taking $\operatorname{lcm}(a_1, a_2)$). And the upper bound is $\min(L_1, L_2)$, NOT the number of terms of the shorter AP.
7. **GM of Two Negative Numbers**: By NCERT convention, for $a, b > 0$, $G = \sqrt{ab}$; if both $a, b < 0$, the geometric mean inserted between them in a real GP is $-\sqrt{ab}$, whereas AM–GM ($A \ge G$) is stated only for positive real numbers.
8. **Disputed NTA Answer Keys Flagged in 2024–2026**:
   - *28 Jan 2025 S2* (`507 * S_2025`): Mathematical value is `675`, whereas official key listed `540` (excluded from PYQ cards to avoid confusion).
   - *28 Jan 2026 S2* (alternating/power sum): Mathematical value is `2^26`, whereas official key listed `2^36` (excluded from PYQ cards).

---

## 4. Opened Primary Sources (Verified & Accessed)

1. **Competishun — JEE Main 2024, 2025 & 2026 Sequences and Series PYQs (90 questions with dates, shifts & solutions)**  
   https://competishun.com/jee-main-sequences-and-series-pyq-2024-2025-2026/
2. **Canvas Classes — Sequences & Series Top Multi-Concept JEE Main PYQs, Shift Weightage (2019–2026), Method of Differences & Weighted AM–GM**  
   https://www.canvasclasses.in/blog/sequences-and-series-top-multi-concept-jee-main-advanced-pyqs-method-of-differences-weighted-am-gm
3. **Collegedunia — NCERT Class 11 Maths Chapter 8 (Sequences and Series) 2026–27 Formula Sheet**  
   https://collegedunia.com/articles/e-1731-ncert-formula-sheet-class-11-maths-chapter-8-sequences-and-series
4. **Edurack — JEE Main Sequence and Series Weightage Guide (2022–2026 Trend & Repeated Concepts)**  
   https://www.edurack.in/blog/jee-main-sequence-and-series-weightage-guide

*(Note: NCERT Class 11 Exemplar Ch. 9 was not separately browsed as all core formulas, traps, and 90 recent PYQs were cross-checked across the 4 primary sources above and independently verified via exact Python rational arithmetic.)*
