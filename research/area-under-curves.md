# Area Under Curves (`math-23`) — JEE Main 2027 Deep Research

## 1. Syllabus Scope & NTA Weightage (JEE Main 2024–2027)
- **Official NTA Unit**: Unit 8 (Integral Calculus) — *Application of Definite Integrals in finding areas bounded by simple curves* (mapped to `math-23`: *Area Under Curves* in JEE Vault).
- **Frequency & Exam Profile** (Canvas Classes 2019–2026 Archive + Competishun 2024–2026 Archive):
  - **148 JEE Main shift PYQs (2019–2026)**: 21 in 2024, 19 in 2025, 19 in 2026 (~1 question per shift; range 0–3 Qs/shift).
  - **Format Split (2026)**: 84% Single-Correct MCQs (Section A), 16% Compulsory Numerical Value Questions (Section B).
  - **Competishun Verified Shift Archive**: **52 PYQs** across 2024–2026 (17 in 2024, 21 in 2025, 14 in 2026).
- **Sub-Topic Distribution** (Canvas Classes):
  1. **Area involving Line & Curve (40%)**: Parabola–line, hyperbola–line, ellipse–line, tangent–parabola, region split by a line in ratio $m:n$.
  2. **Area involving Modulus / $\max$ / $\min$ (33%)**: $|x-y| \le y \le 4\sqrt{x}$, $|4-x^2| \le y \le x^2$, $\min\{2x, 6x-x^2\}$, $\max\{\sin x, \cos x\}$, $|y| = 1-x^2$, $y = x|x|$ vs $y = x-|x|$.
  3. **Area involving Two Parabolas (13%)**: Standard $y^2 = 4ax$ & $x^2 = 4by$ ($\frac{16ab}{3}$), shifted/vertex-sharing parabolas, lens capped by a horizontal line, optimizing parameter $k$ for max area.
  4. **Area involving Circle / Ellipse & Parabola / Line (7%)**: Circular segments ($\frac{1}{2}r^2(\theta - \sin\theta)$), inside circle & outside parabola, ellipse minus rhombus.
  5. **Curve Tracing & Multi-Concept (7%)**: Exponential/logarithmic regions ($e^{|x|}, e^{-x}, \ln x$), functional equation + area, inscribed max rectangle in a region.

## 2. Core Formulas & High-Speed Shortcuts (Cross-Checked)
1. **Standard Quadratic Cap Shortcut (Most Repeated!)**:
   If a parabola and line (or two parabolas) yield integrand $k(x-\alpha)(\beta-x)$ on $[\alpha, \beta]$, then:
   $$A = \frac{k(\beta - \alpha)^3}{6}$$
   Equivalently for $y^2 = 4ax$ and $y = mx$: $A = \dfrac{8a^2}{3m^3}$.
2. **Two Orthogonal Parabolas**: $y^2 = 4ax$ and $x^2 = 4by$ enclose $A = \dfrac{16ab}{3}$ (exact $1/3$ of the bounding rectangle of area $16ab$).
3. **Ellipse Area**: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1 \implies A = \pi ab$. Quarter-circle/ellipse integral: $\int_0^r \sqrt{r^2 - x^2}\,dx = \dfrac{\pi r^2}{4}$ on sight!
4. **Circular Segment (Chord cutting circle of radius $r$ at central angle $\theta$)**:
   $$A_{\text{minor segment}} = \frac{r^2}{2}(\theta - \sin\theta)$$
5. **Archimedes' Parabolic Segment Theorem**: Area enclosed by a parabola and any chord $PQ$ equals $\dfrac{4}{3}$ times the area of $\triangle PQR$ where $R$ is the point on the parabola whose tangent is parallel to $PQ$.
6. **Horizontal Strip ($dy$) Rule**: Whenever curves are already given as $x = f(y)$ (e.g., $y^2 = 4ax$, $x(1+y^2)=1$), integrate in $y$ to avoid splitting square roots into $\pm$ branches!

## 3. Verified 2024–2026 JEE Main Shift PYQs (Selected High-Yield Set)
- *27 Jan 2024 S1*: $\{x-2y+4\ge 0, x+2y^2\ge 0, x+4y^2\le 8, y\ge 0\} \implies A = 107/12 \implies m+n=119$.
- *27 Jan 2024 S2*: $0 \le y \le \min\{2x, 6x-x^2\} \implies A = 76/3 \implies 12A = 304$.
- *30 Jan 2024*: $(y-2)^2 = x-1$, $x-2y+4=0$, positive axes $\implies A = 5$.
- *31 Jan 2024 S1*: $y^2 \le 4x, x<4, xy(x-1)(x-2)(x-3)(x-4)>0 \implies A = 32/3$.
- *31 Jan 2024 S2*: $y = 4x-x^2$ and $3y = (x-4)^2 \implies A = 6$.
- *1 Feb 2024 S1*: $xy+4y=16$ and $x+y=6 \implies A = 30 - 32\ln 2$.
- *1 Feb 2024 S2*: Max area between $2y^2 = kx$ and $ky^2 = 2(y-x) \implies k = \pm 2 \implies \sum k^2 = 8$.
- *1 Feb 2024 S2*: $O(0,0), P(a,a^2), Q(-b,b^2)$ on $y=x^2 \implies \min(S_1/S_2) = 4/3 \implies m+n=7$.
- *4 Apr 2024*: $y^2 \le 2x, y \ge 4x-1 \implies A = 9/32$.
- *5 Apr 2024 S1*: $y = x^2-5x$ and $y = 7x-x^2 \implies A = 72$.
- *5 Apr 2024 S2*: $y = x|x|$ and $y = x-|x| \implies A = 4/3$.
- *6 Apr 2024 S1*: $y = 3x, 2y = 27-3x, y = 3x - x\sqrt{x} \implies A = 81/5 \implies 10A = 162$.
- *8 Apr 2024 S1*: $y = \min\{\sin x, \cos x\}$ on $[-\pi, \pi] \implies A = 4, A^2 = 16$.
- *9 Apr 2024 S1*: $y^2=4x$ divides $x^2+y^2=5 \implies$ smaller part $= \frac{2}{3} + 5\sin^{-1}(2/\sqrt{5})$.
- *9 Apr 2024 S2*: $x^2+3y^2=18$ in 1st quadrant below $y=x \implies A = \sqrt{3}\pi$.
- *22 Jan 2025 S1*: Inside $(x-2\sqrt{3})^2 + y^2 = 12$ and outside $y^2 = 2\sqrt{3}x \implies A = 6\pi - 16$.
- *22 Jan 2025 S2*: $y = x^2-4x+4$ and $y^2 = 16-8x \implies A = 8/3$.
- *23 Jan 2025 S1*: Larger portion between $x^2+y^2=25$ and $y=|x-1| \implies \frac{1}{4}(75\pi + 2) \implies b+c=77$.
- *23 Jan 2025 S2*: $-1 \le x \le 1, 0 \le y \le a + e^{|x|} - e^{-x}$ has area $(e^2+8e+1)/e \implies a = 5$.
- *24 Jan 2025 S1*: $x^2+4x+2 \le y \le |x+2| \implies A = 20/3$.
- *24 Jan 2025 S2*: $y=e^x, y=|e^x-1|, y$-axis $\implies A = 1 - \ln 2$.
- *28 Jan 2025 S1*: $0 \le y \le 2|x|+1, 0 \le y \le x^2+1, |x| \le 3 \implies A = 64/3$.
- *28 Jan 2025 S2*: $x(1+y^2)=1$ and $y^2=2x \implies A = \frac{\pi}{2} - \frac{1}{3}$.
- *29 Jan 2025 S1*: $2y \le x^2+3, y+|x| \le 3, y \ge |x-1| \implies A = 7/3 \implies 6A = 14$.
- *29 Jan 2025 S2*: $|y| = 1-x^2$ and $x^2+y^2 = 1 \implies \alpha = \pi - 8/3 \implies 9\alpha = 9\pi - 24 \implies |\beta-\gamma|=33$.
- *2 Apr 2025 S1*: $|4-x^2| \le y \le x^2, y \le 4, x \ge 0 \implies A = \frac{40\sqrt{2}}{3} - 16 = \frac{80\sqrt{2}}{6} - 16 \implies \alpha+\beta=22$.
- *3 Apr 2025 S1*: $y = \max\{|x|, x|x-2|\}$ on $[-2, 4] \implies A = 12$.
- *3 Apr 2025 S2*: $|x-y| \le y \le 4\sqrt{x} \implies A = 1024/3$.
- *4 Apr 2025 S1*: $|x-5| \le y \le 4\sqrt{x} \implies A = 368/3 \implies 3A = 368$.
- *4 Apr 2025 S2*: Tangent from $A(-2,0)$ to $y^2=x-2$ at $B(6,2)$ + $x$-axis $\implies A = 8/3$.
- *7 Apr 2025 S1*: $y = 4 - x^2/4$ and $y = (x-4)/2 \implies \alpha = 125/3 \implies 6\alpha = 250$.
- *7 Apr 2025 S2*: $1+x^2 \le y \le \min\{x+7, 11-3x\} \implies A = 50/3 \implies 3A = 50$.
- *8 Apr 2025 S2*: $0 \le 9x \le y^2, y \ge 3x-6 \implies A = 5/2 \implies 6A = 15$.
- *21 Jan 2026 S1*: Inside $x^2+4y^2=4$ and outside $y=|x|-1, y=1-|x| \implies A = 2(\pi - 1)$.
- *21 Jan 2026 S2*: $1-2x \le y \le 4-x^2, x \ge 0, y \ge 0 \implies A = 61/12 \implies \alpha+\beta=73$.
- *22 Jan 2026 S1*: $x=-1$ divides $1+x^2 \le y \le 3-x$ in ratio $7:20 \implies m+n=27$.
- *22 Jan 2026 S2*: $4x^2+y^2 \le 8$ and $y^2 \le 4x \implies A = \pi + 2/3$.
- *23 Jan 2026 S1*: $y = \max\{\sin x, \cos x\}$ on $[0, 3\pi/2]$ with $x$-axis $\implies A = 3, A+A^2=12$.
- *24 Jan 2026 S1*: $A_1 - A_2 = \frac{2}{3}(2\sqrt{2}+1)$.
- *2 Apr 2026 S2*: $16x^2-9y^2=144$ and $8x-3y=24 \implies A = 8 - 6\ln 3 \implies 3(A+6\ln 3)=24$.
- *4 Apr 2026 S1*: $0 \le y \le \min(\pi-|x|, |x\sin x|) \implies A = 2 + \pi^2/4$.
- *4 Apr 2026 S2*: $x+3y^2=0$ and $x+4y^2=1 \implies A = 4/3$.
- *5 Apr 2026 S1*: $xy \le 27, 1 \le y \le x^2 \implies A = 54\ln 3 - 52/3$.
- *6 Apr 2026 S1*: $0 \le y \le 6-x, y^2 \ge 4x-3, x \ge 0 \implies A = 9$.
- *6 Apr 2026 S2*: $x^2-8x \le y \le -x \implies A = 343/6$.

## 4. Common Exam Traps
1. **Hidden sign condition in $|A| \le B$**: Always expand $|A| \le B \iff B \ge 0 \text{ AND } -B \le A \le B$. Missing $B \ge 0$ causes double counting below the axis.
2. **Signed integral vs. geometric area**: When a curve crosses the $x$-axis (e.g., $\max\{\sin x, \cos x\}$ on $[0, 3\pi/2]$), split at zeros and take $|y|$!
3. **Forgetting to double after symmetry**: Whenever using even symmetry ($2\int_0^a$), options almost always include the un-doubled half-area as a distractor.
4. **Extra domain cut-off**: Conditions like $|x| \le 3$ or $y \le 7$ may extend beyond or slice off an intersection lens — check EVERY inequality in the set definition.

## 5. Opened & Verified Primary Sources
1. Competishun — *JEE Main Area Under Curves PYQs 2024, 2025 and 2026*: https://competishun.com/jee-main-area-under-curves-pyq-2024-2025-2026/
2. Canvas Classes — *Area Under Curves JEE Main & BITSAT Notes, Weightage & PYQs*: https://www.canvasclasses.in/blog/area-under-curves-jee-main-bitsat-weightage-pyqs-and-notes
