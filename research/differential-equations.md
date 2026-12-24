# Differential Equations (`math-24`) — JEE Main 2027 Deep Research

## 1. Syllabus Scope & NTA Weightage (JEE Main 2024–2027)
- **Official NTA Unit**: Unit 9 — *Differential Equations* (mapped to `math-24` in JEE Vault).
- **Official Syllabus**: Ordinary differential equations, their order and degree; solution of differential equations by the method of separation of variables; solution of homogeneous and linear differential equations of the type $\dfrac{dy}{dx} + P(x)y = Q(x)$ (and linear in $x$: $\dfrac{dx}{dy} + P(y)x = Q(y)$), plus reducible/Bernoulli/exact forms and geometric/growth-decay applications that appear routinely in JEE Main.
- **Frequency & Exam Profile** (Canvas Classes + Edurack + Competishun):
  - **220 JEE Main shift PYQs (2019–2026)** (Canvas Classes): 35 in 2024, 22 in 2025, 23 in 2026 (~1.2–1.5 Qs/shift).
  - **Edurack 2022–2026 Tracker**: 160 questions (4.6% of Maths in 2024–2026, stable momentum); Linear DE alone accounts for ~50% (79 of 160).
  - **Format Split (2026)**: 74% Single-Correct MCQs (Section A), 26% Compulsory Numerical Value Questions (Section B).
  - **Competishun Verified 2024–2026 Archive**: **63 PYQs** (34 in 2024, 17 in 2025, 12 in 2026).

## 2. Sub-Topic Distribution & Solving Hierarchy
1. **Linear First-Order DE ($\frac{dy}{dx}+P(x)y=Q(x)$ and Linear in $x$: $\frac{dx}{dy}+P(y)x=Q(y)$) (~40–50%)**:
   - Integrating Factor $\text{IF} = e^{\int P(x)\,dx}$; solution $y \cdot \text{IF} = \int Q(x)\cdot\text{IF}\,dx + C$.
   - Always check degrees first: if $x$ is linear while $y$ has higher powers (e.g. $(2x-10y^3)dy + ydx = 0$), flip to $\frac{dx}{dy} + P(y)x = Q(y)$.
2. **Variable Separable & Reducible to Separable (~25–30%)**:
   - Factoring by grouping ($xy + ax + by + ab = (x+b)(y+a)$), linear substitution $t = ax+by+c$, trigonometric/inverse-trig separation.
3. **Homogeneous & Reducible to Homogeneous (~12–15%)**:
   - Degree check $f(tx, ty) = f(x, y) \implies y = vx$ (or $x = vy$); shifted origin $X=x-h, Y=y-k$ for $\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$.
4. **Bernoulli & Reducible to Linear + Exact Differentials (~10–15%)**:
   - Bernoulli: $\frac{dy}{dx} + P(x)y = Q(x)y^n \implies$ divide by $y^n$, set $v = y^{1-n}$.
   - General substitution: $f'(y)\frac{dy}{dx} + P(x)f(y) = Q(x) \implies v = f(y)$ (e.g., $\sec^2 y \frac{dy}{dx} \to t = \tan y$, $\sin y \to -\cos y$).
   - Exact differential shortcuts: $d(xy) = xdy+ydx$, $d(y/x) = \frac{xdy-ydx}{x^2}$, $d(\ln(y/x))$, $d(\tan^{-1}(y/x)) = \frac{xdy-ydx}{x^2+y^2}$, $d(x^n y) = x^n dy + n x^{n-1} y dx$.
5. **Integral/Limit-Defined ODEs, Order & Degree, Formation & Applications (~15%)**:
   - Differentiating Leibniz integral equations $\int_0^x g(t)\,dt$ or evaluating derivative limits $\lim_{t\to x}$ to form an ODE.
   - Newton's law of cooling $\frac{dT}{dt} = -k(T-T_0)$, exponential growth/decay, tangent/normal geometric curves, orthogonal trajectories ($y' \to -1/y'$).

## 3. Common Exam Traps
1. **Degree of a DE**: Defined **only** when the DE is a **polynomial** in derivatives ($y', y'', \dots$). If $\sin(y')$, $e^{y'}$, or $\ln(y'')$ appears, degree is **NOT DEFINED** (even though order IS defined!). Fractional powers on derivatives must be cleared before reading degree.
2. **Dropping the constant $C$ or forgetting to multiply $C$ by $\frac{1}{\text{IF}}$**: Write $y\cdot\text{IF} = \int Q\cdot\text{IF}\,dx + C$ BEFORE dividing by $\text{IF}$.
3. **Missing the $\alpha = \beta$ case** in $\frac{dy}{dx} + \alpha y = \gamma e^{-\beta x}$.
4. **Sign of $\ln|\cdot|$ and domain checks**: E.g., $\lim_{x\to 0^+} x e^{-1/x} = 0$ (watch the negative sign in $-1/x \to -\infty$), and $\sqrt{1-x^2} \ge 0$ even when $x < 0$.

## 4. Opened & Verified Primary Sources
1. Competishun — *JEE Main Differential Equations PYQ 2024, 2025, 2026*: https://competishun.com/jee-main-differential-equations-pyq-2024-2025-2026/
2. Canvas Classes — *Top Multi-Concept Differential Equations Questions (JEE Main & Advanced)*: https://www.canvasclasses.in/blog/differential-equations-top-multi-concept-jee-main-advanced-pyqs-exact-differentials-bernoulli-orthogonal
3. Edurack — *JEE Main Differential Equations: Weightage, Key Concepts and Study Plan*: https://www.edurack.in/blog/jee-main-differential-equations-weightage-guide
