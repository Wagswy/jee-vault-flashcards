# Research Notes — Unit #2: Three-Dimensional Geometry (`math-26`)

> **Exam Weightage (2024–2026, 58 Shifts):** **#2 highest-frequency chapter overall (#1 in Mathematics)** — **1.8 questions/paper**, appearing in **58 of 58 shifts** (every single JEE Main paper!) [Source 1].  
> **Syllabus Alignment:** Official NTA JEE Main 2027 Mathematics Unit 11 (Rationalised NCERT Class 12 Maths Part II, Chapter 11: *Three Dimensional Geometry*).  
> **Critical Syllabus Note (Post-2024 Cut):** **Planes are completely REMOVED from JEE Main 2024–2027** (equation of a plane, angle between planes, line-plane angle/intersection, foot/image in a plane). 100% of JEE Main 3D Geometry questions now test **3D Straight Lines, Direction Cosines/Ratios, Angles, Skew/Parallel Shortest Distance, Foot/Image in a Line, and Intersection/Coplanarity** [Source 2, Source 3].

---

## 1. Sources Actually Opened & Cross-Checked

1. **2024–2026 Weightage (58 Shifts):** RankToCollege — [JEE Main Chapter-Wise Weightage](https://www.ranktocollege.com/jee-main-chapter-wise-weightage).
2. **Rationalised NCERT Ch. 11 Formula & Examples Reference:** LearnCBSE — [Three Dimensional Geometry Class 12 Formulas (NCERT Ch. 11)](https://www.learncbse.net/maths-formulas/class-12/three-dimensional-geometry/).
3. **2024–2026 JEE Main Topic Breakdown, Traps & Worked PYQs (331 Shift PYQs):** Canvas Classes — [3D Geometry JEE Main & BITSAT 2027 Weightage, Notes & PYQs](https://www.canvasclasses.in/blog/three-dimensional-geometry-jee-main-bitsat-weightage-pyqs-and-notes).
4. **NCERT Exemplar Ch. 11 Solutions (Line & DC/DR subset):** BYJU'S — [NCERT Exemplar Class 12 Maths Chapter 11 Three Dimensional Geometry](https://byjus.com/ncert-exemplar-class-12-maths-chapter-11-three-dimensional-geometry/).
5. **Verified 2024 Shift-Tagged PYQ:** Vedemy — [JEE Main 4 April 2024 Shift 2 Q29 (Mirror Image in a 3D Line)](https://vedemy.com/pyq/pq-jee-main-2024-apr04-s2/q/29).

---

## 2. Most-Asked Concepts in 2024–2026 JEE Main (Post-Plane-Removal Share)

| Priority | Topic Archetype | Post-2024 Share | Key Patterns Tested |
|---:|---|---:|---|
| 1 | **Shortest Distance Between Skew & Parallel Lines** | **38.5%** | Direct $d$ or $d^2$, reverse-solve unknown $\alpha, \beta$ with modulus ($\pm$ branches), Vieta sum of roots, parallel line trap ($|\vec{b}_1 \times \vec{b}_2|=0$), line of shortest distance |
| 2 | **Foot of Perpendicular, Distance & Mirror Image in a Line** | **34.0%** | Parametric $M(\lambda)$ via $\overrightarrow{PM}\cdot\vec{b}=0$, reflection $P' = 2M - P$ (4 Apr 2024 S2 Q29), distance $d = |(\vec{p}-\vec{a})\times\vec{b}|/|\vec{b}|$, distance along a given direction |
| 3 | **Intersection of Two 3D Lines, Coplanarity & Triangle/Parallelogram Areas** | **18.5%** | Two-parameter system $(\lambda,\mu)$ with 3rd-coordinate check, coplanarity box product $[(\vec{a}_2-\vec{a}_1)\;\vec{b}_1\;\vec{b}_2]=0$, line perpendicular to two skew lines ($\vec{b}_1\times\vec{b}_2$), triangle area $\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|$ |
| 4 | **Direction Cosines, Direction Ratios & Angles Between Lines** | **9.0%** | $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$, angle-domain filtering ($\alpha\in[0,\pi]$), non-standard symmetric form $(2-x)/3 = (3y-2)/(4\lambda+1)$, cube diagonals ($\sum\cos^2\theta_i = 4/3$), quadratic DC relations ($l+m+n=0$, $l^2+m^2-n^2=0$) |

---

## 3. NCERT vs. Second-Source Cross-Check

| Concept | NCERT Class 12 Ch. 11 | Canvas Classes / Exemplar | Resolution |
|---|---|---|---|
| **Angle Between Two Lines** | Always quotes the **acute angle** using modulus: $\cos\theta = \left|\frac{\vec{b}_1\cdot\vec{b}_2}{|\vec{b}_1||\vec{b}_2|}\right|$. | Matches NCERT; warns that dropping $|\cdot|$ gives obtuse supplement $\pi-\theta$. | Strictly use modulus for acute angle $\theta\in[0,\pi/2]$. |
| **Zero Direction Ratio in Cartesian Form** | NCERT notes Cartesian form $\frac{x-x_1}{a}=\frac{y-y_1}{b}=\frac{z-z_1}{c}$ requires $a,b,c\ne 0$; if a DR is $0$, use parametric form (or conventional shorthand $\frac{z-z_1}{0}$ meaning $z=z_1$). | JEE papers routinely write $\frac{z-z_1}{0}$ or $x=y, z=1$. | Teach both NCERT parametric form and how to read $\frac{z-z_1}{0} \iff z=z_1$ safely. |
| **Direction Cosines Sign** | A directed line has 1 set $(l,m,n)$; an undirected line has **2 sets** $\pm(l,m,n)$ using the **same sign** for all three. | Matches NCERT. | Emphasize same-sign rule. |

---

## 4. High-Yield Exam Traps (NTA's Favorite Mistakes)

1. **Non-Standard Symmetric Form Trap:** Before reading $(x_1,y_1,z_1)$ and $(a,b,c)$, make sure coefficients of $x, y, z$ in the numerators are **$+1$**! E.g. $\frac{2-x}{3} = \frac{3y-2}{4\lambda+1} = 4-z \implies \frac{x-2}{-3} = \frac{y-2/3}{(4\lambda+1)/3} = \frac{z-4}{-1}$.
2. **Parallel Lines in Skew Formula:** If $\vec{b}_1 \parallel \vec{b}_2$, then $\vec{b}_1\times\vec{b}_2 = \vec{0}$, giving $0/0$! Always check proportionality of DRs first; if parallel, use $d = \frac{|(\vec{a}_2-\vec{a}_1)\times\vec{b}|}{|\vec{b}|}$.
3. **Cross-Product Middle Sign:** $\vec{b}_1\times\vec{b}_2 = (b_{1y}b_{2z}-b_{1z}b_{2y})\hat{i} \mathbf{-} (b_{1x}b_{2z}-b_{1z}b_{2x})\hat{j} + (b_{1x}b_{2y}-b_{1y}b_{2x})\hat{k}$.
4. **Modulus $\pm$ Branches:** When a given shortest distance $d = k$ contains an unknown in the numerator, $|E| = c \implies E = +c$ **or** $E = -c$. When unknown sits in BOTH numerator and denominator, square both sides once and use Vieta's formula!
5. **Same Parameter Trap:** Never use $\lambda$ for BOTH lines when finding intersection — use $\lambda$ for $L_1$ and $\mu$ for $L_2$, solve from $x,y$, and **verify in $z$**.
6. **Angle Domain Trap:** Direction angles satisfy $\alpha,\beta,\gamma\in[0,\pi]$. Always reject algebraic roots that force an angle outside $[0,\pi]$.
7. **Coordinate Plane Shorthand:** $xy$-plane $\iff z=0$; $yz$-plane $\iff x=0$; $zx$-plane $\iff y=0$ (the missing letter is zero!).
