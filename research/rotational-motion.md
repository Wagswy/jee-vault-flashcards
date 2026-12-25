# Rotational Motion (Rigid Body Dynamics) (`phy-07`) — JEE Main 2027 Research Notes

## Verified Opened Sources
1. **Competishun — JEE Main Rigid Body Dynamics PYQs 2024, 2025 and 2026 (67 shift-tagged questions: 16 from 2024, 29 from 2025, 22 from 2026)**  
   URL: `https://competishun.com/jee-main-rigid-body-dynamics-pyq-2024-2025-2026/`
2. **LearnCBSE — NCERT Exemplar Class 11 Physics Chapter 6: System of Particles and Rotational Motion (MCQs, Multi-correct, VSA, SA, LA)**  
   URL: `https://www.learncbse.in/ncert-exemplar-problems-class-11-physics-chapter-6-system-particles-rotational-motion/`

---

## Weightage & Exam Profile (2024–2026)
- **Rank:** #14 overall (Physics High-Priority Big Unit: 1.3 Q/paper, appeared in 51/58 shifts).
- **Competishun 2024–2026 PYQ count:** 67 verified shift-tagged questions (2024: 16, 2025: 29, 2026: 22).
- **Highest-frequency repeating patterns (confirmed across 2024, 2025, 2026):**
  1. **Moment of Inertia (MI), Parallel & Perpendicular Axes, Cut-out Discs/Cylinders & Composite Bodies** (~40% of PYQs):
     - Discrete point masses (square corners about vertex, 27 Jan 2024 S1; dumbbell spheres about midpoint, 31 Jan 2024 S2).
     - Scaling laws: same thickness & density disc $I \propto R^4$ (28 Jan 2025 S1), general $I \propto R^4 T$ (22 Jan 2026 S1), uniform-density sphere losing mass $I \propto R^5$ (4 Apr 2025 S2), rod bent into ring $I_{\text{diam}} = \frac{\lambda L^3}{8\pi^2}$ (8 Apr 2025 S2).
     - Cut-out / cavity problems using negative mass + parallel axis theorem: disc with $R/2$ cut-out touching rim $\frac{13}{32}MR^2$ (22 Jan 2025 S1), disc with $R/3$ cut-out at $2R/3$ $\frac{4}{9}MR^2$ (7 Apr 2025 S2), disc with two $r/4$ cut-outs at $3r/4$ $\frac{109}{256}Mr^2$ (23 Jan 2026 S2), co-centric carved cylinder ratio $I_1/I_2 = 162$ (24 Jan 2026 S2).
     - Composite bodies: T-shaped rods $\frac{17}{12}ML^2$ (21 Jan 2026 S1), cross-shaped cut rod $\alpha/4$ (2 Apr 2025 S1), touching disc + solid sphere + hollow sphere $\frac{199}{15}I$ (7 Apr 2025 S1), two touching solid spheres about common tangent $0.63\text{ kg m}^2$ (22 Jan 2026 S1), square loop of 4 solid cylinders $\frac{3}{8}MR^2 + \frac{1}{6}ML^2$ (23 Jan 2026 S1), dumbbell discs joined by rod (28 Jan 2026 S1), hollow sphere vs solid cylinder radius of gyration ratio $\sqrt{8/67}$ (5 Apr 2024 S1), solid sphere radius of gyration at offset $d$ (28 Jan 2026 S1), sphere divided into small sphere + disc $I_2/I_1 = 70$ (4 Apr 2026 S2).
  2. **Torque, Rotational Equilibrium & Fixed-Axis Dynamics ($\tau = r \times F = I\alpha$, Pulleys, Hinged Rods)** (~25% of PYQs):
     - Cross-product torque $\vec{\tau} = \vec{r}\times\vec{F}$ (22 Jan 2025 S2, 29 Jan 2025 S1), torque definitions (4 Apr 2025 S1).
     - Static equilibrium: iron bar on shoulder (27 Jan 2024 S2 & 9 Apr 2024 S1), metre rod balanced on knife-edge (28 Jan 2025 S2), pivoted square lamina (2 Apr 2025 S1).
     - String wrapped on wheel/pulley: constant force pull $\omega = \alpha t$ (9 Apr 2024 S1), work-energy $Fs = \frac{1}{2}I\omega^2$ (2 Apr 2025 S1), finding $I = \tau/\alpha$ (2 Apr 2025 S2), Atwood machine with heavy pulley/spoked rim (21 Jan 2026 S2, 22 Jan 2026 S2, 24 Jan 2026 S1).
     - Instantaneous cutting of string supporting horizontal rod $T = mg/4$ (21 Jan 2026 S1), hinged rod falling from vertical pivot at $L/3$ $\omega = \sqrt{3g/L}$ (24 Jan 2026 S2), rotational power $P = \tau\omega$ from $\theta(t)$ (23 Jan 2025 S2), braking torque and revolutions from rpm (8 Apr 2025 S2, 6 Apr 2026 S1).
  3. **Angular Momentum & Conservation ($L = r \times p = I\omega$, Collisions, Impulse)** (~18% of PYQs):
     - Particle along straight line $L = mvd_\perp$ (29 Jan 2024 S2), relative angular momentum of two moving particles/cars (22 Jan 2025 S1, 21 Jan 2026 S2), projectile at max height $L = \frac{mv_0^3}{4\sqrt{2}g}(-\hat{k})$ (31 Jan 2024 S2, 24 Jan 2025 S1), 3 masses on equilateral triangle (29 Jan 2025 S2).
     - Two discs dropped coaxially: $\omega_f = \frac{I_1\omega_1+I_2\omega_2}{I_1+I_2}$ and $\Delta K = \frac{1}{2}\frac{I_1I_2}{I_1+I_2}(\omega_1-\omega_2)^2$ (30 Jan 2024 S1, 30 Jan 2024 S2, NCERT Exemplar Q24).
     - Shrinking Earth duration of day $T' = (3/4)^2 \times 24 = 13.5\text{ h}$ (6 Apr 2024 S1); sphere losing mass at constant density $\omega \propto R^{-5}$ (4 Apr 2025 S2).
     - Impulse on free rod on smooth table $t = \pi/4\text{ s}$ (1 Feb 2024 S2); two masses sticking to free horizontal bar (22 Jan 2026 S2); merry-go-round radial jump (NCERT Exemplar Q8).
  4. **Pure Rolling, Inclined Plane Rolling, Top-Force Rolling & Transition from Slipping to Rolling** (~17% of PYQs):
     - Rolling KE $K = \frac{1}{2}mv^2(1+\beta)$ where $\beta = \frac{I}{mR^2}$: work to stop disc (31 Jan 2024 S1), $K_{\text{trans}}/K_{\text{rot}} = 1/\beta$ (24 Jan 2025 S2), rim point speeds $v_{\text{top}}=2v_{cm}, v_{\text{side}}=\sqrt{2}v_{cm}$ (4 Apr 2025 S2).
     - Rolling down/up incline: $a = \frac{g\sin\theta}{1+\beta}$ (29 Jan 2024 S1, 24 Jan 2025 S1), $v^2 = \frac{2gh}{1+\beta}$ (23 Jan 2025 S1, 4 Apr 2025 S1), $h_{\max} = \frac{v_0^2(1+\beta)}{2g}$ (4 Apr 2024 S1, 5 Apr 2026 S2), equal KE at bottom for equal mass/height (27 Jan 2024 S2), time comparison $t_1 < t_2$ for smaller $\beta$ (24 Jan 2025 S2).
     - Tangential force $F$ at top of rolling sphere/shell: $a = \frac{2F}{(1+\beta)m}$ (3 Apr 2025 S1, 6 Apr 2026 S2).
     - Slipping to pure rolling transition on rough horizontal surface: $v(t) = v_0 - \mu_k g t$, $\omega(t) = \omega_0 + \frac{\mu_k g t}{\beta R}$ (8 Apr 2026 S2, NCERT Exemplar Q25).
     - NCERT Exemplar classics: height of impact for instant pure rolling $h = R(1+\beta) = \frac{7}{5}R$ for solid sphere (Q18), CG vs CM for extended bodies (Q14), $\vec{L}$ not parallel to $\vec{\omega}$ for asymmetric axis (Q9, Q20), cube tipping conditions (Q17), Centre of Mass of half-disc $\frac{4R}{3\pi}$ and missing vertex of $n$-polygon $-\frac{\vec{a}}{n-1}$ (Q22, Q23).

## Planned Visual SVGs (3 Geometry-Verified Diagrams)
1. **Standard Moments of Inertia & $\beta = I/(mR^2)$ Visual Reference** (Ring, Hollow Cylinder, Disc/Solid Cylinder, Hollow Sphere, Solid Sphere, Rod about CM & End — showing $\beta$ values and inclined-plane race order).
2. **Pure Rolling Kinematics & Instantaneous Axis of Rotation (IAOR)** (Velocity vectors at top $2v_{cm}$, side $\sqrt{2}v_{cm}$, centre $v_{cm}$, bottom $0$, plus incline FBD with $mg\sin\theta$ and static friction $f_s$).
3. **Parallel & Perpendicular Axes Theorems + Cavity (Negative Mass) Method** (Visualizing $I = I_{cm} + Md^2$, $I_z = I_x + I_y$ for lamina, and disc with off-centre circular cut-out).
