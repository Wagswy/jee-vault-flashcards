# Research Notes: Vector Algebra (`math-25`) — JEE Main 2027

## Sources Opened & Verified
1. **Competishun — JEE Main Vector Algebra PYQs 2024, 2025 & 2026 (169 verified shift-tagged questions: 65 from 2024, 57 from 2025, 47 from 2026)**:
   - `https://competishun.com/jee-main-vector-algebra-pyq-2024-2025-2026/`

## High-Yield Pattern Analysis (2024–2026, Rank 12, ~1.3 Q/paper, 56/58 shifts)
1. **Vector Equations with Cross & Dot Products** ($\vec{a} \times \vec{r} = \vec{a} \times \vec{b}$, $\vec{a} \times \vec{c} = \vec{b}$, $\vec{a} \cdot \vec{c} = k$):
   - Most frequent JEE Main Vector Algebra pattern (27 Jan 2024 S1, 31 Jan 2024 S1/S2, 1 Feb 2024 S2, 5 Apr 2024 S1/S2, 6 Apr 2024 S1, 8 Apr 2024 S1, 9 Apr 2024 S2, 29 Jan 2025 S1, 2 Apr 2025 S2, 3 Apr 2025 S1/S2, 21 Jan 2026 S1, 23 Jan 2026 S2, 24 Jan 2026 S2).
   - Key trick: $\vec{r} \times \vec{a} = \vec{b} \times \vec{a} \implies (\vec{r} - \vec{b}) \times \vec{a} = \vec{0} \implies \vec{r} = \vec{b} + t\vec{a}$; then find scalar $t$ using the given dot-product condition!
   - Also: $\vec{a} \times \vec{c} = \vec{b}$ with $\vec{a} \cdot \vec{c} = k$ $\implies$ take $\vec{a} \times (\vec{a} \times \vec{c}) = \vec{a} \times \vec{b} \implies (\vec{a}\cdot\vec{c})\vec{a} - |\vec{a}|^2 \vec{c} = \vec{a} \times \vec{b}$ (exact closed-form formula for $\vec{c}$!).
   - Also Lagrange's identity: $|\vec{a} \times \vec{b}|^2 + (\vec{a}\cdot\vec{b})^2 = |\vec{a}|^2 |\vec{b}|^2$.

2. **Dot Product, Angles, Acute/Obtuse Conditions & Unit Vector Identities**:
   - Acute angle $\iff \vec{a}\cdot\vec{b} > 0$ (and not parallel); obtuse $\iff \vec{a}\cdot\vec{b} < 0$ (27 Jan 2024 S1, 8 Apr 2024 S1, 22 Jan 2026 S2).
   - $(\vec{a} + \vec{b}) \perp (\vec{a} - \vec{b}) \iff |\vec{a}| = |\vec{b}|$ (5 Apr 2024 S2).
   - Unit vector identity: $|\hat{a}-\hat{b}|^2 + |\hat{b}-\hat{c}|^2 + |\hat{c}-\hat{a}|^2 = 9 \implies \hat{a}+\hat{b}+\hat{c} = \vec{0}$ (28 Jan 2026 S1).
   - Component decomposition: $\vec{v} = \vec{v}_\parallel + \vec{v}_\perp$ where $\vec{v}_\parallel = \frac{\vec{v}\cdot\vec{u}}{|\vec{u}|^2}\vec{u}$ and $|\vec{v}_\parallel|^2 + |\vec{v}_\perp|^2 = |\vec{v}|^2$ (28 Jan 2025 S2, 4 Apr 2025 S1).
   - Projection length: $\text{proj}_{\vec{b}}(\vec{a}) = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$ (22 Jan 2025 S1, 24 Jan 2025 S2, 2 Apr 2025 S1, 21 Jan 2026 S1, 22 Jan 2026 S1, 23 Jan 2026 S2).

3. **Cross Product, Areas of Triangles, Parallelograms & Quadrilaterals**:
   - Triangle area $= \frac{1}{2}|\vec{AB} \times \vec{AC}|$; parallelogram area (sides) $= |\vec{a}\times\vec{b}|$; parallelogram/quadrilateral area (diagonals) $= \frac{1}{2}|\vec{d}_1 \times \vec{d}_2|$ (29 Jan 2024 S2, 4 Apr 2024 S1, 5 Apr 2024 S1, 6 Apr 2024 S1, 9 Apr 2024 S1/S2, 22 Jan 2025 S1/S2, 24 Jan 2025 S2, 8 Apr 2025 S2, 24 Jan 2026 S1, 6 Apr 2026 S2).
   - Trirectangular tetrahedron (De Gua's theorem): $\Delta_{BCD}^2 = \Delta_{ABC}^2 + \Delta_{ACD}^2 + \Delta_{ADB}^2$ (2 Apr 2025 S1).
   - Tetrahedron volume $= \frac{1}{6}|[\vec{a}\;\vec{b}\;\vec{c}]|$ (23 Jan 2025 S1).

4. **Section Formula, Angle Bisectors, Triangle Centres & Collinearity**:
   - Internal angle bisector of $\angle AOB$ meets $AB$ in ratio $|OA|:|OB|$ (29 Jan 2024 S1/S2, 1 Feb 2024 S2, 28 Jan 2026 S1/S2).
   - Euler line relation: $\vec{H} = 3\vec{G} - 2\vec{O}$ (24 Jan 2025 S2).
   - Centroid & median identity: $|AG|^2 + |BG|^2 + |CG|^2 = \frac{1}{3}(a^2 + b^2 + c^2)$ (4 Apr 2025 S2).
   - Coplanarity: $\vec{c} = \alpha\vec{a} + \beta\vec{b}$ (24 Jan 2025 S1, 8 Apr 2025 S2, 2 Apr 2026 S2).

5. **Vector Triple Product (VTP) & Repeated Cross Products**:
   - $\vec{a}\times(\vec{b}\times\vec{c}) = (\vec{a}\cdot\vec{c})\vec{b} - (\vec{a}\cdot\vec{b})\vec{c}$ (27 Jan 2024 S1, 1 Feb 2024 S1, 23 Jan 2026 S1, 21 Jan 2026 S2).
   - Unit vector in plane of $\vec{a},\vec{b}$ perpendicular to $\vec{a}$ is parallel to $\vec{a}\times(\vec{b}\times\vec{a}) = |\vec{a}|^2\vec{b} - (\vec{a}\cdot\vec{b})\vec{a}$ (8 Apr 2025 S2).
   - Repeated cross product with $\hat{i}$: $((\vec{v}\times\hat{i})\times\hat{i}) = -(v_y\hat{j} + v_z\hat{k})$ (1 Feb 2024 S1).
