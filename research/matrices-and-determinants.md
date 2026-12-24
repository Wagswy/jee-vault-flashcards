# Unit #3 Research Notes: Matrices & Determinants (`math-09`)

**Priority Rank:** #3 overall (1.7–1.8 Q/shift across 58 shifts in 2024–2026; 105 total questions: 40 in 2024, 32 in 2025, 33 in 2026 — 78 MCQs + 27 Section B numericals)  
**Syllabus Alignment:** Official NTA JEE Main 2027 Mathematics Unit 4 (unchanged from 2024–2026 rationalised syllabus; NCERT Class 12 Part I Ch. 3 Matrices & Ch. 4 Determinants)

---

## 1. Official NTA JEE Main 2027 Scope & Deleted Sub-Topics

- **Included:** Matrices, algebra of matrices, types of matrices (row, column, square, diagonal, scalar, identity, zero, symmetric, skew-symmetric, orthogonal, idempotent, nilpotent, involutory, triangular); determinants and matrices of order 2 and 3; evaluation of determinants; area of a triangle and collinearity using determinants; minors, cofactors, adjoint, and inverse of a square matrix using determinants; test of consistency and solution of simultaneous linear equations in 2 or 3 variables using matrices.
- **Removed (Excluded from dedicated standalone cards):** Elementary row/column operations to find $A^{-1}$ (removed in NCERT 2023–24 rationalisation and NTA 2024–2027).
- **Important Exam Reality (Cross-Checked Across 2024–2026 Papers):**
  1. **"Properties of determinants"** was removed as an explicit syllabus bullet in 2024, yet 2024–2026 papers still test determinant evaluation of functions/parameters (9/105 questions, e.g., 29 Jan 2025 S1, 24 Jan 2025 S2, 8 Apr 2024 S2) where $R_i \to R_i - R_1$ collapses the determinant in 2 lines. We teach practical evaluation shortcuts without bloated outdated proof exercises.
  2. **Cayley–Hamilton theorem** is not named in the syllabus, yet 2024–2026 papers routinely give or use $A^2 - (\operatorname{tr} A)A + |A|I = O$ for $2\times 2$ matrices and cubic relations like $A^3 = 4A^2 - A - 21I$ for $3\times 3$ matrices (e.g., 22 Jan 2026 S1, 8 Apr 2024 S1, 2 Apr 2025 S2, 4 Apr 2026 S1). Treated as standard matrix algebra + $2\times 2$/$3\times 3$ characteristic polynomial shortcut.

---

## 2. 2024–2026 Frequency & Pattern Breakdown (105 Questions Across 58 Shifts)

| Sub-Topic | 2024 | 2025 | 2026 | Total (of 105) | Share | Core Exam Archetypes |
|---|---:|---:|---:|---:|---:|---|
| 1. Systems of Linear Equations & Consistency | 14 | 11 | 10 | 35 | 33.3% | Infinitely many solutions ($\lambda, \mu$ via row-combination), no solution ($D=0, D_k\ne 0$), homogeneous non-trivial solutions ($D=0$ with trig/vectors), counting integer solutions |
| 2. Adjoint, Inverse & Determinant Chains | 9 | 9 | 9 | 27 | 25.7% | Nested chains like $|\operatorname{adj}(3\operatorname{adj}(A^2\operatorname{adj}(2A)))| = 2^m 3^n$, $\operatorname{adj}(\operatorname{adj}(kA)) = |kA|^{n-2}(kA)$, $|\operatorname{adj}(A) + B|$, $(A(\operatorname{adj} A^{-1} + \operatorname{adj} B^{-1})^{-1}B)^{-1}$ |
| 3. Matrix Powers, Algebra & Characteristic Polynomials | 7 | 7 | 7 | 21 | 20.0% | High powers ($A^{13}, A^{50}, A^{99}, A^{100}, A^{2025}$) via $A = I + N$ (nilpotent), idempotent ($A^2 = A$), $2\times 2$ Cayley–Hamilton $A^2 - (\operatorname{tr} A)A + |A|I = O$, cyclic powers, recurrence $A^n = A^{n-2} + A^2 - I$, similarity $P^{-1}AP$ |
| 4. Determinant Evaluation (Trig, Limits, Functions, Sums) | 4 | 2 | 3 | 9 | 8.6% | Row/column reduction ($R_2 - R_1, R_3 - R_1$), $\lim_{x\to 0}\det f(x)$, max/min of trigonometric determinant, summation $\sum_{n=1}^k f(n)$, symmetric/circulant determinants |
| 5. Special Matrices & Matrix Counting | 4 | 2 | 3 | 9 | 8.6% | Symmetric/skew-symmetric ($X^T A X = O \iff A^T = -A$), Cayley transform $B = (I+A)(I-A)^{-1}$ orthogonal, $AA^T = I$, Householder $I - 2MM^T$, counting singular/symmetric/trace-zero matrices from a finite set |
| 6. Reconstructing Matrix from Column Action | 2 | 1 | 1 | 4 | 3.8% | Given $M e_i$ or $M v_i$, recover columns of $M$ or solve $MX = B$ |
| 7. Area of Triangle, Collinearity & Line Equation (NCERT Core) | — | — | — | NCERT | — | $\Delta = \frac{1}{2}|\det|$, $\pm$ trap when area is given, collinearity $\Delta = 0$ |

**Top 3 Pillars = 83/105 (79.0%) of all JEE Main 2024–2026 questions.**

---

## 3. Verified 2024–2026 Shift-Tagged PYQs Selected for Cards

Every PYQ below was cross-checked across Competishun and Chitti, and will be independently re-solved in Python with exact arithmetic (`fractions.Fraction`):

1. **8 Apr 2026 S2** — Infinitely many solutions: $x+y+z=6,\; x+2y+5z=10,\; 2x+3y+\lambda z=\mu \implies \lambda=6,\;\mu=16,\;\lambda+\mu=22$.
2. **4 Apr 2026 S2** — AP row shortcut: $x+y+z=5,\; x+2y+3z=9,\; x+3y+\lambda z=\mu \implies \lambda=5,\;\mu=13,\;\lambda+\mu=18$.
3. **23 Jan 2026 S2** — Consistency options: $x+y+z=6,\; 2x+5y+az=36,\; x+2y+3z=b \implies$ infinite solutions at $a=8, b=14$.
4. **21 Jan 2026 S2** — No solution: $3x+y+4z=3,\; 2x+\alpha y-z=-3,\; x+2y+z=4 \implies \alpha=19$.
5. **2 Apr 2026 S1** — Ratio for no solution: $x+2y+z=5,\; 2x+y+\alpha z=5,\; 8x+4y+\beta z=18 \implies \beta/\alpha = 4$.
6. **6 Apr 2026 S2** — Homogeneous trig system: $x\cos 3\theta - 8y - 12z = 0,\; x\cos 2\theta + 3y + 3z = 0,\; x+y+3z=0 \implies \sum \theta = 4\pi$.
7. **23 Jan 2025 S2** — No solution condition: $x+y+z=6,\; x+2y+5z=9,\; x+5y+\lambda z=\mu \implies \lambda=17,\;\mu\ne 18$.
8. **29 Jan 2025 S2** — Always $D=0$ system: $x+y+z=1,\; x+2y+4z=m,\; x+4y+10z=m^2 \implies m\in\{1,2\},\; \sum_{n=1}^{10}(n^1+n^2)=440$.
9. **7 Apr 2025 S2** — Counting integer solutions in infinite-solution system $\implies 3$ solutions.
10. **6 Apr 2024 S1** — Homogeneous linear dependence of vectors with $\alpha\beta\gamma=45 \implies 6\alpha+4\beta+\gamma=55$.
11. **30 Jan 2024** — Trap on $D = -(2\lambda+1)(\lambda-1)$: $\lambda \ne 1$ does NOT guarantee unique solution because $\lambda = -1/2$ also gives $D = 0$.
12. **23 Jan 2026 S1** — Adjoint chain: $|A|=6$ ($3\times 3$), $|\operatorname{adj}(3\operatorname{adj}(A^2\operatorname{adj}(2A)))| = 2^m 3^n \implies m=40, n=22, m+n=62$.
13. **4 Apr 2026 S1** — Double adjoint of inverse: $\operatorname{adj}(\operatorname{adj}(2(\operatorname{adj} A)^{-1})) = -\frac{1}{4}A$, element sum $= -3$.
14. **24 Jan 2026 S2** — Row/column scaling $q_{ij}=2^{i+j-1}p_{ij}$, $|Q|=2^{10} \implies |P|=2,\; |\operatorname{adj}(\operatorname{adj} P)|=16$.
15. **8 Apr 2026 S2** — $B = \operatorname{diag/sparse} + \operatorname{adj}(A)$, $|B|=66 \implies \alpha=1,\; |\operatorname{adj} A|=441$.
16. **3 Apr 2025 S1** — $|A|=5$ ($3\times 3$), $|2\operatorname{adj}(3A\operatorname{adj}(2A))| = 2^\alpha 3^\beta 5^\gamma \implies \alpha+\beta+\gamma = 15+6+6 = 27$.
17. **22 Jan 2025 S2** — $B = \operatorname{adj}(\operatorname{adj}(2A))$ with $|A|=1/2, \operatorname{tr}(A)=3 \implies |B|+\operatorname{tr}(B) = 256+24 = 280$.
18. **23 Jan 2025 S1** — $(A(\operatorname{adj} A^{-1} + \operatorname{adj} B^{-1})^{-1}B)^{-1} = \frac{1}{|AB|}(\operatorname{adj} A + \operatorname{adj} B)$.
19. **31 Jan 2024 S2** — 2024-fold adjoint of $3\times 3$ matrix with $|A|=2$: $2^{2^{2024}} \bmod 9 = 7$.
20. **22 Jan 2026 S1** — $A = \begin{pmatrix}2&3\\3&5\end{pmatrix}$, $|A^{2025}-3A^{2024}+A^{2023}| = |4A^{2024}| = 16$.
21. **6 Apr 2026 S2** — Nilpotent $N^3=O$: $A = I+N$, $B = A^{99}-I \implies (b_{31}-b_{21})/b_{32} = 149$.
22. **28 Jan 2026 S2** — Nilpotent $N^2=O$: $A = \begin{pmatrix}3&-4\\1&-1\end{pmatrix}$, $A^{100}=100B+I \implies \text{sum}(B^{100}) = 0$.
23. **2 Apr 2025 S2** — Cubic reduction $A^3 = 2A^2+4A-4I \implies A^5 = 20A^2+24A-32I \implies \alpha+\beta+\gamma = 12$.
24. **4 Apr 2025 S2** — Recurrence $A^n = A^{n-2}+A^2-I \implies \text{sum}(A^{50}) = 53$.
25. **8 Apr 2024 S1** — Cyclic power $A = \begin{pmatrix}2&-1\\1&1\end{pmatrix} \implies \operatorname{tr}(A^{13}) = 3^7 \implies n=7$.
26. **8 Apr 2024 S1** — $3\times 3$ Cayley–Hamilton $A^3 = 4A^2 - A - 21I \implies 2a+3b = -13$.
27. **2 Apr 2025 S1** — Idempotent $A^2 = A \implies (I+A)^8 = I + 255A$.
28. **29 Jan 2025 S1** — Max/min of trigonometric determinant $f(x) = 2 + 4\sin 4x \implies M^4 - m^4 = 1280$.
29. **24 Jan 2025 S2** — Limit of determinant as $x\to 0$ with $\frac{\sin x}{x} \to 1 \implies (\lambda+\mu+\nu)^2 = 16$.
30. **23 Jan 2026 S2** — Cayley transform $B = (I+A)(I-A)^{-1}$ for skew-symmetric $A \implies B^TB=I,\; \operatorname{tr}(B^TB)=3$.
31. **7 Apr 2025 S1** — Counting $2\times 2$ singular matrices from $\{2,3,6,9\} \implies 36$.
32. **29 Jan 2024 S1** — Orthogonal $AA^T=I \implies \frac{1}{2}A[(A+A^T)^2+(A-A^T)^2] = A^3 + A^T$.
33. **29 Jan 2024 S2** — Similarity invariance $|P^{-1}AP - 2I| = |A - 2I| = 69 = 3\times 23 \implies 3+23 = 26$.
34. **1 Feb 2024 S2** — Householder reflection $A = I_2 - 2MM^T$ ($M^TM = 1$) $\implies \lambda \in \{1,-1\},\; \sum \lambda^2 = 2$.
35. **24 Jan 2025 S1** — Quadratic form $X^TAX = O\;\forall X \implies A$ skew-symmetric; $|\operatorname{adj}(2(A+I))| = 2^6 3^2 5^2 \implies \alpha^2+\beta^2+\gamma^2 = 44$.
36. **5 Apr 2026 S2** — Reconstructing $M$ from $Me_1, Me_2, Me_3$ and solving $MX = (1,7,11)^T \implies x+y+z = 5$.

---

## 4. NCERT vs. Second-Source Cross-Checks & Common Traps

- **Cross-Check Discrepancy Found & Resolved (Following NCERT):**
  - Some coaching summary snippets (e.g., BYJU'S formula list snippet) contain a typographical error writing $(AB)^T = A^T B^T$. **NCERT Class 12 Ch. 3 (§3.5) and Collegedunia NCERT Formula Sheet confirm the reversal law: $(AB)^T = B^T A^T$.** Always follow NCERT.
  - On consistency of $AX = B$ when $|A| = 0$ and $(\operatorname{adj} A)B = O$: NCERT Class 12 Ch. 4 (§4.6, p. 103, via LearnCBSE) explicitly warns that $|A|=0$ and $(\operatorname{adj} A)B = O$ means the system **"may be either consistent (infinitely many solutions) or inconsistent"** (e.g., three parallel planes $x+y+z=1,\; x+y+z=2,\; x+y+z=3$ have $D = D_1 = D_2 = D_3 = 0$ and $(\operatorname{adj} A)B = O$, yet NO solution!). Many shortcuts wrongly claim $D=D_1=D_2=D_3=0 \implies$ infinitely many solutions. Our cards explicitly teach the NCERT rule and the parallel-planes counterexample.
- **Top Exam Traps Verified from 2024–2026 Papers:**
  1. Forgetting the order $n$ in $|kA| = k^n |A|$ and $\operatorname{adj}(kA) = k^{n-1}\operatorname{adj} A$.
  2. Confusing $|\operatorname{adj}(\operatorname{adj} A)| = |A|^{(n-1)^2}$ ($|A|^4$ for $3\times 3$) with $|A|^2$.
  3. Scaling $\operatorname{tr}(kA)$ by $k^n$ instead of $k$ ($\operatorname{tr}$ is linear!).
  4. Writing $\operatorname{adj} A$ as the cofactor matrix without transposing.
  5. Stopping at $D = 0$ without checking constants ($\mu$ or $D_1, D_2, D_3$), or missing a second root of $D = 0$.
  6. Treating $AB = O$ as $A = O$ or $B = O$, or assuming $AB = BA$ in $(A+B)^2$.
  7. Placing $M e_i$ outputs as rows of $M$ instead of columns.
  8. Forgetting $\pm$ when triangle area is given (NCERT Ex. 4.2 trap).

---

## 5. Sources Actually Opened & Verified

1. **Competishun — JEE Main Matrices & Determinants PYQs (2024, 2025, 2026):** https://competishun.com/jee-main-matrices-determinants-pyq-2024-2025-2026/
2. **Chitti Blog — Matrices and Determinants JEE Main PYQs (2024–2026) Solved & Shift Analysis:** https://blog.chitti.app/matrices-and-determinants-jee-main-pyqs/
3. **LearnCBSE — Rationalised NCERT Class 12 Maths Ch. 4 Determinants Formulas:** https://www.learncbse.net/maths-formulas/class-12/determinants/
4. **Collegedunia — 2026–27 NCERT Class 12 Maths Ch. 3 Matrices Formula Sheet:** https://collegedunia.com/articles/e-1731-ncert-formula-sheet-class-12-maths-chapter-3-matrices
5. **BYJU'S — NCERT Exemplar Class 12 Maths Ch. 4 Determinants Solutions:** https://byjus.com/ncert-exemplar-class-12-maths-chapter-4-determinants/
6. **Note on Unopened URL:** `https://www.learncbse.net/maths-formulas/class-12/matrices/` returned an access error during browsing and was NOT cited; Collegedunia's 2026–27 NCERT Ch. 3 formula sheet was opened instead.
