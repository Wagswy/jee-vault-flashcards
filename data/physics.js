// JEE Vault — Physics Complete Data Module (8 Books, 30 Chapters, 210 Flashcards)
window.JEE_DATA = window.JEE_DATA || [];
window.JEE_DATA.push({
  "subject": "Physics",
  "books": [
    {
      "id": "phy-ncert",
      "title": "NCERT Physics (Class 11 & 12)",
      "author": "NCERT",
      "subject": "Physics",
      "branch": "All Physics",
      "level": "Foundation / Main",
      "bestFor": "Exact definitions, standard graphs, NCERT blue boxes, and assertion-reason / statement MCQs.",
      "shines": "Semiconductors, EM Waves, Modern Physics, Wave Optics (Diffraction/Polarization), Properties of Matter, Units & Errors.",
      "trap": "Insufficient numerical variety for JEE Advanced; students routinely skip 'Points to Ponder' where direct JEE Main statement questions originate."
    },
    {
      "id": "phy-hcv",
      "title": "Concepts of Physics (Vol. 1 & 2)",
      "author": "H.C. Verma",
      "subject": "Physics",
      "branch": "All Physics",
      "level": "Main + Adv",
      "bestFor": "Building deep physical intuition before formulas; conceptual Objective I & II and graded worked examples.",
      "shines": "Kinematics, Laws of Motion, Work-Energy, Rotation, Electrostatics, Ray Optics, SHM, Waves.",
      "trap": "Light on Semiconductors, EM Waves, and modern NTA numerical patterns; Objective II is deceptive if rushed without checking all options."
    },
    {
      "id": "phy-dcp",
      "title": "Understanding Physics (5-Vol Series)",
      "author": "D.C. Pandey (Arihant)",
      "subject": "Physics",
      "branch": "All Physics",
      "level": "Main + Adv",
      "bestFor": "Structured self-study progression (Introductory -> Level 1 -> Level 2) with full topic-wise solutions.",
      "shines": "Mechanics Vol 1 & 2, Electrostatics, Current Electricity, Magnetism, Optics.",
      "trap": "Solving every single question is repetitive and slow; occasional answer-key typos; theory is less intuitive than H.C. Verma."
    },
    {
      "id": "phy-pg",
      "title": "Physics Galaxy (5-Vol + 700+ Adv Illustrations)",
      "author": "Ashish Arora",
      "subject": "Physics",
      "branch": "All Physics",
      "level": "Main + Adv",
      "bestFor": "Full derivations, visualization, and multi-concept Advanced synthesis via 700+ Advanced Illustrations.",
      "shines": "Thermodynamics & KTG, Modern Physics, EMI/AC, Electrostatics, Rotational Motion.",
      "trap": "Voluminous if started late; use the 700+ Illustrations book ONLY after finishing core syllabus and PYQs, not as first exposure."
    },
    {
      "id": "phy-irodov",
      "title": "Problems in General Physics",
      "author": "I.E. Irodov",
      "subject": "Physics",
      "branch": "Mechanics, Thermo, Electrodynamics",
      "level": "Advanced Rank-Booster",
      "bestFor": "Calculus-driven, multi-variable analytical rigor to bridge coaching modules to Top-1000 JEE Advanced.",
      "shines": "Mechanics (1.1–1.300), Electrodynamics, Thermodynamics & Molecular Physics.",
      "trap": "~30–40% of problems are off-syllabus or excessively calculus-heavy; unselective grinding eats time needed for Maths/Chemistry and Main speed."
    },
    {
      "id": "phy-krotov",
      "title": "Aptitude Test Problems in Physics",
      "author": "S.S. Krotov",
      "subject": "Physics",
      "branch": "Mechanics, Electrodynamics, Optics",
      "level": "Advanced Rank-Booster",
      "bestFor": "Minimal-math physical intuition and clever symmetry/logic setups for JEE Advanced Multiple-Correct questions.",
      "shines": "Mechanics, Electrostatics, Magnetism, Optics, Fluids.",
      "trap": "Very hard non-standard phrasing; huge frustration trap unless you have already mastered HCV + PYQs + selected Irodov."
    },
    {
      "id": "phy-pathfinder",
      "title": "Pathfinder for Olympiad & JEE Advanced",
      "author": "Arvind Tiwari & Sachin Singh",
      "subject": "Physics",
      "branch": "All Physics",
      "level": "Advanced Rank-Booster",
      "bestFor": "Breaking Top-500 score plateaus via 'Build Up Your Understanding' and 'Check Your Understanding' multi-concept sets.",
      "shines": "Rotation, Electrostatics, Capacitors, Magnetism, EMI, Wave Optics.",
      "trap": "Well past standard JEE Advanced median difficulty; zero value for JEE Main; avoid until scoring 99.5%+ accuracy on PYQs."
    },
    {
      "id": "phy-pyq",
      "title": "Official Chapter-wise PYQs (Main 2019–26 & Adv 2005–26)",
      "author": "NTA / IITs",
      "subject": "Physics",
      "branch": "All Physics",
      "level": "Main + Adv",
      "bestFor": "Real exam calibration, speed drills, NTA statement wording, and multi-concept Advanced twists.",
      "shines": "Every chapter—especially Modern Physics, Current Electricity, Units/Errors, Semiconductors, Thermodynamics.",
      "trap": "Filter out pre-2024 deleted Main topics (Communication Systems, Potentiometer, Transistor, Cyclotron) when practicing for Main."
    }
  ],
  "chapters": [
    {
      "id": "phy-01",
      "name": "Units, Dimensions & Errors",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.0,
      "books": "NCERT -> HCV (Ch 1–2) -> PG/DCP -> PYQs",
      "strategy": "Guaranteed high-ROI marks; master % error propagation and Vernier/screw gauge zero-error signs.",
      "cards": [
        {
          "q": "Maximum relative & percentage error for Z = Aᵃ Bᵇ / Cᶜ?",
          "a": "ΔZ/Z = |a|(ΔA/A) + |b|(ΔB/B) + |c|(ΔC/C). Multiply by 100 for % error.",
          "trap": "Never subtract errors for terms in the denominator (Cᶜ); fractional errors always add."
        },
        {
          "q": "Vernier caliper & screw gauge least count (LC) and corrected reading?",
          "a": "LC_v = 1 MSD − 1 VSD; LC_s = Pitch / N_circular. True Reading = Observed − (Zero Error with sign).",
          "trap": "Adding a positive zero error instead of subtracting it flips the answer."
        },
        {
          "q": "Significant figure rules for addition/subtraction vs multiplication/division?",
          "a": "Add/Sub: keep least decimal places. Mul/Div: keep least significant figures.",
          "trap": "Rounding intermediate steps too early; always carry 1–2 extra digits until the final step."
        },
        {
          "q": "Exact dimensional formulas of ε₀, μ₀, h, G, R, k_B, σ (Stefan), and η (viscosity)?",
          "a": "ε₀=[M⁻¹L⁻³T⁴A²]; μ₀=[MLT⁻²A⁻²]; h=[ML²T⁻¹]; G=[M⁻¹L³T⁻²]; R=[ML²T⁻²mol⁻¹K⁻¹]; k_B=[ML²T⁻²K⁻¹]; σ=[MT⁻³K⁻⁴]; η=[ML⁻¹T⁻¹].",
          "trap": "Confusing R and k_B (mol⁻¹ is only in R), or forgetting A² in ε₀/μ₀ (Q = AT)."
        },
        {
          "q": "High-yield dimensionless groups & identical-dimension pairs in JEE Main PYQs?",
          "a": "RC = L/R = √(LC) = [T]; 1/√(μ₀ε₀) = E/B = c = [LT⁻¹]; h/e = magnetic flux [ML²T⁻²A⁻¹]; Stress = Pressure = Y = Energy Density [ML⁻¹T⁻²].",
          "trap": "Plane angle (rad) and solid angle (sr) have SI units but NO dimensions!"
        },
        {
          "q": "Screw gauge pitch, backlash error, and order-of-magnitude rule?",
          "a": "Pitch = distance / rotations; LC = Pitch / CSD. Backlash error = thread play (avoid by rotating screw in ONE direction only). Order of magnitude: N = a×10ᵇ (if a ≤ 5 → 10ᵇ; if a > 5 → 10ᵇ⁺¹).",
          "trap": "Positive zero error is SUBTRACTED; negative zero error is ADDED to observed reading."
        },
        {
          "q": "Percentage error in simple pendulum g = 4π²L/T² & sphere volume V = 4/3 πr³?",
          "a": "Δg/g = ΔL/L + 2(ΔT/T) = ΔL/L + 2(Δt/t) (for n oscillations, ΔT/T = Δt/t). ΔV/V = 3(Δr/r).",
          "trap": "Measuring n oscillations reduces fractional error in T by factor n: ΔT = Δt_stopwatch / n."
        }
      ]
    },
    {
      "id": "phy-02",
      "name": "Kinematics (1D, 2D & Relative Motion)",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.8,
      "books": "HCV (Ch 3) -> DCP Mech 1 -> Irodov (1.1–1.55) -> PYQs",
      "strategy": "Translate word problems into v–t graphs or components; rotate axes for projectile on an incline.",
      "cards": [
        {
          "q": "Projectile on level ground: Time of flight (T), Max height (H), Range (R), Trajectory?",
          "a": "T = 2u sinθ / g; H = u² sin²θ / (2g); R = u² sin2θ / g; y = x tanθ (1 − x/R).",
          "trap": "On an incline angle β, R_max is at θ = 45° − β/2 (upward) or 45° + β/2 (downward) from horizontal, NOT 45°."
        },
        {
          "q": "River–boat shortest time vs shortest path (boat v_b, river v_r)?",
          "a": "Shortest time: row ⊥ river, t = d/v_b. Zero drift: requires v_b > v_r, sinα = v_r/v_b upstream.",
          "trap": "If v_b < v_r, zero drift is impossible; min drift is d√(v_r²/v_b² − 1) at sinα = v_b/v_r."
        },
        {
          "q": "Graph calculus relations for x–t, v–t, a–t, and v–x curves?",
          "a": "Area(a–t) = Δv; Area(v–t) = Δx; Slope(v–t) = a; From v–x graph: a = v (dv/dx).",
          "trap": "Using s = ut + ½at² for distance when velocity reverses sign (t_turn = −u/a); always split intervals."
        },
        {
          "q": "Rain-man relative velocity & wind-airplane drift equations?",
          "a": "v⃗_r,m = v⃗_r − v⃗_m (rain appears vertical when v_m = v_rx). Aircraft: v⃗_ground = v⃗_air + v⃗_wind; drift = v_wind,⊥ · t.",
          "trap": "If rain falls vertically and man walks forward at v_m, hold umbrella tilted FORWARD at tanθ = v_m / v_r from vertical."
        },
        {
          "q": "Projectile launched from height h at angle θ above horizontal with speed u?",
          "a": "h = −u sinθ·T + ½gT² → T = [u sinθ + √(u²sin²θ + 2gh)]/g; landing speed v = √(u² + 2gh) (independent of θ!).",
          "trap": "Max range from height h occurs at θ < 45° given by sinθ = 1/√(2 + 2gh/u²), NOT 45°."
        },
        {
          "q": "Alternate trajectory relation tanθ = tanα + tanβ & two-projectile relative path?",
          "a": "For any point (x,y) on trajectory making elevation α from start and β from landing point: tanθ = tanα + tanβ. Relative acceleration between two projectiles in air is ZERO (straight-line relative path!).",
          "trap": "Because a⃗_rel = 0, minimum distance between two projectiles is simply d_min = |r⃗_rel × v̂_rel|."
        },
        {
          "q": "Stopping distance with reaction time t_r & Galileo's odd-number ratio?",
          "a": "d_total = u·t_r + u²/(2a). From rest with constant a, distances in equal time intervals are in ratio 1 : 3 : 5 : 7…",
          "trap": "Doubling speed quadruples braking distance (u²/2a) but only doubles reaction distance (u·t_r)."
        }
      ]
    },
    {
      "id": "phy-03",
      "name": "Laws of Motion & Friction",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.2,
      "books": "HCV (Ch 5–6) -> DCP Mech 1 -> Irodov (1.60–1.100) -> PYQs",
      "strategy": "Draw isolated FBDs for every mass, use virtual work Σ(T⃗·a⃗)=0 for pulley constraints, and test static friction before assuming slipping.",
      "cards": [
        {
          "q": "String/pulley constraint via Virtual Work?",
          "a": "Σ (T⃗ · x⃗) = 0, Σ (T⃗ · v⃗) = 0, Σ (T⃗ · a⃗) = 0 for massless, inextensible strings.",
          "trap": "Keep sign convention strict: tension pulling away from a block is positive along its displacement."
        },
        {
          "q": "Static vs kinetic friction and angle of repose?",
          "a": "0 ≤ f_s ≤ μ_s N (self-adjusting); f_k = μ_k N (μ_k < μ_s). Angle of repose: tanθ_r = μ_s.",
          "trap": "Setting f_s = μ_s N blindly without checking whether required friction for no-slip is smaller than μ_s N."
        },
        {
          "q": "Pseudo force in a non-inertial frame accelerating at a⃗₀?",
          "a": "F⃗_pseudo = −m a⃗₀, acting opposite to the frame's acceleration at the center of mass.",
          "trap": "Never include pseudo force when analyzing motion from an inertial (ground) frame."
        },
        {
          "q": "Instantaneous acceleration when cutting a string vs cutting a spring?",
          "a": "String tension vanishes INSTANTLY (t = 0⁺). Spring force F = kx CANNOT jump instantaneously (extension x stays unchanged at t = 0⁺).",
          "trap": "When a top string holding two spring-linked blocks is cut, lower block has a = 0 at t = 0⁺ while upper block gets a = (m₁+m₂)g/m₁!"
        },
        {
          "q": "Minimum force F_min to pull a block of mass m on rough floor (coeff μ)?",
          "a": "F = μmg / (cosθ + μ sinθ). F_min = μmg / √(1 + μ²) = mg sinφ at angle θ = φ = tan⁻¹(μ) above horizontal.",
          "trap": "Pushing downward at angle θ cannot move the block at ANY force if cotθ ≤ μ (self-locking!)."
        },
        {
          "q": "Wedge-block constraint & monkey climbing rope / chain on table?",
          "a": "Smooth wedge (M) on smooth floor: a_b,⊥ = a_w sinθ and horizontal COM fixed (m x_b + M x_w = const). Monkey: T = m(g ± a). Chain length L on rough table: max hanging length l_max = μL/(1+μ).",
          "trap": "Do not use a = g sinθ for a block on a movable wedge; wedge recoil reduces normal force N."
        },
        {
          "q": "Impulse-Momentum theorem & oblique elastic bounce from wall?",
          "a": "J⃗ = ∫F⃗ dt = Δp⃗ = Area under F–t graph. Ball bouncing elastically at angle θ to normal: |Δp| = 2mv cosθ (along normal).",
          "trap": "Angle θ measured from the WALL (not normal) flips cosθ to sinθ — read angle definition carefully!"
        }
      ]
    },
    {
      "id": "phy-04",
      "name": "Circular Motion Dynamics",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 1.6,
      "books": "HCV (Ch 7) -> DCP Mech 1 -> PYQs",
      "strategy": "Resolve all forces strictly along radial inward (mv²/r = mω²r) and tangential (m dv/dt) axes.",
      "cards": [
        {
          "q": "Net acceleration in non-uniform circular motion?",
          "a": "a_net = √(a_c² + a_t²), where a_c = v²/r = ω²r (inward) and a_t = d|v|/dt (tangential).",
          "trap": "Writing a_t = |dv⃗/dt| — that is total acceleration magnitude, NOT tangential acceleration."
        },
        {
          "q": "Safe speed range on a banked road (angle θ, friction μ, radius r)?",
          "a": "v_min = √[rg(tanθ − μ)/(1 + μ tanθ)]; v_max = √[rg(tanθ + μ)/(1 − μ tanθ)]; ideal (μ=0): v = √(rg tanθ).",
          "trap": "If μ tanθ ≥ 1, denominator ≤ 0 so v_max → ∞ (friction prevents outward skidding at any speed)."
        },
        {
          "q": "Time period of a conical pendulum (string length L, half-angle θ)?",
          "a": "T = 2π√(L cosθ / g) = 2π√(h / g), where h is vertical depth below the pivot.",
          "trap": "Using L instead of L cosθ in the period formula."
        },
        {
          "q": "Death-well / rotor minimum angular speed to stick to vertical wall (radius R, friction μ)?",
          "a": "N = mω²R and mg ≤ μN → ω_min = √(g / (μR)) or v_min = √(gR/μ).",
          "trap": "Independent of rider's mass m; increasing R or μ decreases required ω_min."
        },
        {
          "q": "Vertical circle tension difference T_bottom − T_top (string or rod)?",
          "a": "T_bottom − T_top = 6mg (independent of radius R and launch speed, provided it completes the loop!).",
          "trap": "For a string with √(2gR) < u < √(5gR), it slacks in upper half at cosθ = (u²−2gR)/(3gR) and follows a parabola."
        },
        {
          "q": "Level circular road max speed vs overturning speed of a vehicle (track width 2a, CG height h)?",
          "a": "Skidding: v_skid = √(μRg). Overturning (toppling): v_topple = √(Rg·a/h). Vehicle skids before toppling if μ < a/h.",
          "trap": "Raising CG height h lowers overturning speed — overloaded tall trucks topple before skidding."
        },
        {
          "q": "Centrifugal force in rotating frame & bead on rotating smooth hoop?",
          "a": "Outward pseudo-force F_cf = mω²r (use ONLY in rotating frame). Bead on vertical hoop of radius R rotating at ω: equilibrium angle cosθ = g/(ω²R) exists only if ω > √(g/R).",
          "trap": "Never include both centripetal AND centrifugal force on the same FBD!"
        }
      ]
    },
    {
      "id": "phy-05",
      "name": "Work, Energy & Power",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.9,
      "books": "HCV (Ch 8) -> DCP Mech 1 -> Irodov (1.115–1.150) -> PYQs",
      "strategy": "Apply W_all = ΔK across any frame (include W_pseudo in accelerating frames); classify equilibrium directly from U(x).",
      "cards": [
        {
          "q": "Work-Energy Theorem & Conservative Force relation?",
          "a": "W_cons + W_non-cons + W_ext + W_pseudo = ΔK. For conservative force: F⃗ = −∇U (1D: F_x = −dU/dx).",
          "trap": "Forgetting work done by pseudo force when applying WET in an accelerating frame."
        },
        {
          "q": "Equilibrium stability from Potential Energy U(x)?",
          "a": "Equilibrium: dU/dx = 0. Stable: d²U/dx² > 0 (min); Unstable: d²U/dx² < 0 (max); Neutral: d²U/dx² = 0.",
          "trap": "Confusing F = 0 with U = 0; potential energy zero is arbitrary, force depends only on slope."
        },
        {
          "q": "Minimum bottom speed to complete a vertical circle (radius R)?",
          "a": "Massless string: v_min = √(5gR) (T_top = 0, v_top = √gR). Rigid rod: v_min = √(4gR) (v_top = 0).",
          "trap": "Confusing string (√5gR) vs rod (√4gR). String slacks at cosθ = (u²−2gR)/(3gR) when √(2gR) < u < √(5gR)."
        },
        {
          "q": "Work done by spring & sudden drop vs slow lowering of mass m onto vertical spring?",
          "a": "W_spring = −½k(x₂² − x₁²). Slow lowering equilibrium: x_eq = mg/k. Sudden drop from rest: max compression x_max = 2mg/k (twice x_eq!).",
          "trap": "At x = mg/k during a sudden drop, the mass has maximum speed v_max = g√(m/k), so it overshoots to 2mg/k."
        },
        {
          "q": "Work to pull hanging chain (length L/n, total mass M) onto smooth table & sliding off speed?",
          "a": "Pulling up: W = MgL / (2n²). Chain of length L with l₀ initially hanging slides off smooth table: v = √[g(L² − l₀²)/L].",
          "trap": "Center of mass of hanging length l is at depth l/2 below table, NOT l!"
        },
        {
          "q": "Water pump power formula (kinetic + gravitational lift)?",
          "a": "P_out = ½ρAv³ + ρAvgh (A = pipe area, v = exit speed, h = lift height). Input power = P_out / η.",
          "trap": "For horizontal jet (h = 0), P ∝ v³ — doubling water speed requires 8× power (not 4×)!"
        },
        {
          "q": "Curl test for conservative 2D/3D force field F⃗ = F_x î + F_y ĵ + F_z k̂?",
          "a": "Conservative iff ∂F_x/∂y = ∂F_y/∂x, ∂F_y/∂z = ∂F_z/∂y, and ∂F_z/∂x = ∂F_x/∂z (i.e. ∇ × F⃗ = 0).",
          "trap": "F⃗ = y î − x ĵ is NON-conservative (∂F_x/∂y = 1 ≠ −1 = ∂F_y/∂x), whereas F⃗ = y î + x ĵ IS conservative (U = −xy)."
        }
      ]
    },
    {
      "id": "phy-06",
      "name": "Centre of Mass & Collisions",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.6,
      "books": "HCV (Ch 9) -> DCP Mech 2 -> Irodov (1.155–1.195) -> PYQs",
      "strategy": "Resolve oblique collisions along Line of Impact (LOI) and ⊥ LOI; use zero-momentum (COM) frame for springs.",
      "cards": [
        {
          "q": "Coefficient of restitution (e) and KE loss in head-on collision?",
          "a": "e = (v₂ − v₁)_after / (u₁ − u₂)_before along LOI. ΔK_loss = ½ μ (u₁ − u₂)² (1 − e²), μ = m₁m₂/(m₁+m₂).",
          "trap": "Never apply e perpendicular to the LOI; velocity components ⊥ LOI remain unchanged for smooth spheres."
        },
        {
          "q": "COM with cavity removed & shift when F_ext = 0?",
          "a": "r⃗_COM = (M₁r⃗₁ − M₂r⃗₂)/(M₁ − M₂). If F_ext = 0 and initially at rest: Σ mᵢ Δr⃗ᵢ = 0.",
          "trap": "For thin plates use area ratio (σA); for 3D solids use volume ratio (ρV) — never mix R² and R³."
        },
        {
          "q": "Variable-mass (rocket) thrust equation?",
          "a": "m (dv/dt) = F_ext + v_rel (dm/dt), where v_rel is exhaust/accreted velocity relative to the rocket.",
          "trap": "Plugging ground-frame exhaust velocity instead of relative velocity v_rel."
        },
        {
          "q": "COM positions of all 6 standard symmetric continuous bodies?",
          "a": "Semicircular wire: 2R/π | Semicircular disc: 4R/(3π) | Hollow hemisphere: R/2 | Solid hemisphere: 3R/8 | Hollow cone (from base): h/3 | Solid cone (from base): h/4.",
          "trap": "Cone COM is from BASE (from vertex it is 2h/3 hollow, 3h/4 solid)."
        },
        {
          "q": "Oblique elastic collision of two equal masses (m₁ = m₂, m₂ at rest)?",
          "a": "After non-head-on elastic collision, v⃗₁ ⊥ v⃗₂ so angle between final velocities is ALWAYS θ₁ + θ₂ = 90°.",
          "trap": "Fails if collision is inelastic (e < 1 → θ₁ + θ₂ < 90°) or masses are unequal."
        },
        {
          "q": "Ballistic pendulum max height h & fraction of KE lost in embedding?",
          "a": "v_sys = mu/(M+m); u = [(M+m)/m]√(2gh). Fraction of KE lost = M / (M + m).",
          "trap": "Mechanical energy is NOT conserved during embedding — conserve momentum during impact, then energy during swing."
        },
        {
          "q": "Maximum compression of spring between two blocks (m₁ at u₁, m₂ at rest)?",
          "a": "½k x_max² = ½ μ u₁² where reduced mass μ = m₁m₂/(m₁+m₂) → x_max = u₁√(μ/k).",
          "trap": "Never set ½k x_max² = ½m₁u₁² — the COM kinetic energy ½(m₁+m₂)v_com² is never stored in the spring."
        }
      ]
    },
    {
      "id": "phy-07",
      "name": "Rotational Motion & Rigid Bodies",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.9,
      "books": "HCV (Ch 10) -> Physics Galaxy -> Irodov (1.230–1.275) -> PYQs",
      "strategy": "Anchor chapter for JEE Advanced (~8.2% Adv); master I_COM table, ICR, and conservation of L about stationary pivots.",
      "cards": [
        {
          "q": "Standard Moments of Inertia I_COM?",
          "a": "Ring: mR² | Disc/Solid cyl: ½mR² | Solid sphere: ⅖mR² | Hollow sphere: ⅔mR² | Rod (center): mL²/12 | Rod (end): mL²/3.",
          "trap": "Perpendicular Axis Theorem (I_z = I_x + I_y) applies STRICTLY to planar 2D bodies, never 3D spheres/cylinders."
        },
        {
          "q": "Pure rolling down an incline (angle θ, shape factor c = I_COM / mR²)?",
          "a": "a = g sinθ / (1 + c); minimum friction μ_min = tanθ / (1 + 1/c); K_rot / K_trans = c.",
          "trap": "Static friction during pure rolling is mg sinθ · c/(1+c), NOT μN unless on the verge of slipping."
        },
        {
          "q": "General angular momentum L⃗_O of a rigid body about a fixed point O?",
          "a": "L⃗_O = I_COM ω⃗ + m (r⃗_COM × v⃗_COM). Conserved whenever Σ τ⃗_ext,O = 0.",
          "trap": "Applying L = I_O ω when O is not a fixed pivot or instantaneous center of rotation (ICR)."
        },
        {
          "q": "Toppling vs slipping condition for block (width b, height h) on rough incline (angle θ)?",
          "a": "Slips at tanθ = μ_s; Topples at tanθ = b/h. Slips first if μ_s < b/h; topples first if μ_s > b/h.",
          "trap": "For a cube (b = h), μ_s < 1 slips first, μ_s > 1 topples first. For horizontal force F at height y: topples when F·y > mg(b/2)."
        },
        {
          "q": "Rolling race order down an incline & rolling on a smooth incline?",
          "a": "a = g sinθ / (1 + k²/R²). Fastest→slowest: Solid sphere (2/5) > Disc/Solid cyl (1/2) > Hollow sphere (2/3) > Ring/Hollow cyl (1).",
          "trap": "Rolling UP a frictionless incline: ω stays constant (no friction torque!), so ONLY translational KE converts to mgh (lower max height than rough incline!)."
        },
        {
          "q": "Angular impulse & hinged-rod collision conservation law?",
          "a": "Angular impulse J_ang = ∫τ dt = ΔL = I(ω_f − ω_i). Linear impulse J at distance d gives ΔL = J·d.",
          "trap": "When a bullet hits a hinged rod, linear momentum is NOT conserved (hinge impulse!), but angular momentum ABOUT THE HINGE IS conserved."
        },
        {
          "q": "Rolling on a moving plank (plank velocity v_p, acceleration a_p) & IAOR speed?",
          "a": "No-slip condition: v_com − ωR = v_p and a_com − αR = a_p. On stationary ground, bottom contact P is IAOR so any point Q at distance r_Q from P has v_Q = ω·r_Q (top = 2v_com).",
          "trap": "Center of percussion (zero hinge impulse on uniform rod of length L hinged at end) is at d = 2L/3 from hinge."
        }
      ]
    },
    {
      "id": "phy-08",
      "name": "Gravitation",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.6,
      "books": "HCV (Ch 11) -> DCP Mech 2 -> PYQs",
      "strategy": "Use Electrostatics analogy (E <-> g, k <-> −G, q <-> m) to solve shell/cavity potentials rapidly.",
      "cards": [
        {
          "q": "Variation of g with altitude h and depth d (Earth radius R)?",
          "a": "Altitude (exact): g' = g [R/(R+h)]²; (h≪R): g(1 − 2h/R). Depth (uniform): g' = g(1 − d/R).",
          "trap": "Using g(1 − 2h/R) when h is comparable to R (e.g., h = R/2 or h = R)."
        },
        {
          "q": "Gravitational field & potential inside a uniform solid sphere (M, R)?",
          "a": "Inside (r < R): g = GMr/R³; V = −GM(3R² − r²)/(2R³). Center: V_0 = −3GM/(2R) = 1.5 V_surface.",
          "trap": "Only a hollow spherical shell has g_in = 0 and constant V_in = −GM/R."
        },
        {
          "q": "Satellite orbital speed, escape speed, energy & Kepler's 3rd law?",
          "a": "v_o = √(GM/r); v_e = √(2GM/R) = √2 v_o; E = −GMm/(2r) = −K = U/2. Kepler: T² = (4π²/GM) a³.",
          "trap": "In elliptical orbits, 'a' is the semi-major axis (r_max + r_min)/2, NOT instantaneous radius r."
        },
        {
          "q": "Double-star system (masses m₁, m₂ separated by d) period & orbital radii?",
          "a": "r₁ = m₂d/(m₁+m₂), r₂ = m₁d/(m₁+m₂). Period T = 2π√[d³ / (G(m₁+m₂))].",
          "trap": "Use total separation d³ and total mass (m₁+m₂), NOT r₁³ or r₂³."
        },
        {
          "q": "Variation of g with Earth's rotation at latitude λ?",
          "a": "g' = g − ω²R cos²λ. At poles (λ = 90°): g' = g (unaffected). At equator (λ = 0°): g' = g − ω²R.",
          "trap": "Weightlessness at equator would occur if ω = √(g/R) (i.e. Earth's day shortened to ~1.4 hours, ~17× faster)."
        },
        {
          "q": "Geostationary vs Polar satellite parameters & Binding Energy?",
          "a": "Binding Energy = +GMm/(2r) = K = −E_total. Geostationary: T = 24 h, equatorial, h ≈ 35,800 km (r ≈ 6.6 R_E). Polar: low h (500–800 km), scans entire Earth.",
          "trap": "Higher orbit radius r → LOWER orbital speed v ∝ 1/√r, LOWER K, but HIGHER (less negative) total energy E!"
        },
        {
          "q": "Gravitational potential energy of an N-particle system & tunnel through Earth?",
          "a": "U = −Σ G m_i m_j / r_ij over all N(N−1)/2 pairs. Particle dropped in smooth tunnel through Earth executes SHM with T = 2π√(R/g) ≈ 84.6 min (same even for a chord tunnel!).",
          "trap": "Time period through ANY straight chord tunnel in uniform Earth is 84.6 min — independent of tunnel length!"
        }
      ]
    },
    {
      "id": "phy-09",
      "name": "Elasticity & Properties of Solids",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.2,
      "books": "NCERT -> HCV (Ch 14) -> PYQs",
      "strategy": "Model every elastic wire as a spring with k = YA/L; memorize self-weight elongation and energy density.",
      "cards": [
        {
          "q": "Young's modulus (Y) & elastic potential energy density (u)?",
          "a": "Y = (F/A)/(ΔL/L); k_eq = YA/L. Energy density u = ½ × Stress × Strain = ½ Y ε² = σ²/(2Y) (J/m³).",
          "trap": "Confusing total elastic energy (½ F ΔL) with energy density u (energy per unit volume)."
        },
        {
          "q": "Elongation of a uniform hanging rod (mass M, length L, area A) under its own weight?",
          "a": "ΔL = MgL / (2YA) = ρgL² / (2Y).",
          "trap": "Forgetting the factor of ½ (average tension across the rod is Mg/2, not Mg)."
        },
        {
          "q": "Bulk modulus B & ideal gas isothermal vs adiabatic bulk moduli?",
          "a": "B = −ΔP / (ΔV/V); Compressibility β = 1/B. Ideal gas: B_iso = P, B_adi = γP.",
          "trap": "Forgetting the minus sign in B (increase in pressure causes decrease in volume)."
        },
        {
          "q": "Poisson's ratio (σ) limits & exact relations linking Y, K, η, σ?",
          "a": "σ = −(Δd/d)/(ΔL/L); theoretical: −1 < σ < 0.5, practical: 0 < σ < 0.5. Relations: Y = 3K(1−2σ) = 2η(1+σ); 9/Y = 3/η + 1/K.",
          "trap": "At σ = 0.5 (rubber/incompressible), ΔV/V = (1−2σ)(ΔL/L) = 0 and Bulk modulus K → ∞."
        },
        {
          "q": "Stress-strain curve regions (ductile vs brittle) & elastomer hysteresis?",
          "a": "Proportional limit → Elastic/Yield limit → Ultimate Tensile Strength (UTS) → Fracture. Brittle materials (glass, cast iron) break right after elastic limit with no plastic necking.",
          "trap": "Area of stress-strain hysteresis loop = heat energy dissipated per unit volume per load-unload cycle."
        },
        {
          "q": "Shear modulus (η) & torsion twisting of a solid cylinder (L, r)?",
          "a": "η = (F/A)/φ. Twisting torque τ = (πηr⁴ / 2L)θ; shear angle φ = rθ/L.",
          "trap": "Torsional stiffness scales as r⁴ — a hollow shaft is stronger per unit mass than a solid shaft of equal mass."
        },
        {
          "q": "Elongation of a conical / tapered rod vs uniform rod & thermal force?",
          "a": "Tapered circular rod (end radii r₁, r₂): ΔL = FL / (π r₁ r₂ Y). Clamped rod thermal force F = YAαΔT (independent of L).",
          "trap": "When two wires of different materials are joined in series, tension F is same; in parallel (rigid bar), strain ΔL/L is same."
        }
      ]
    },
    {
      "id": "phy-10",
      "name": "Fluids, Viscosity & Surface Tension",
      "class": "11",
      "section": "General & Mechanics",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.0,
      "books": "HCV (Ch 13–14) -> DCP Mech 2 -> PG -> PYQs",
      "strategy": "High JEE Main weightage (~7.2% with Solids); nail Bernoulli area-ratio correction, Stokes' terminal speed, and 2T/R vs 4T/R.",
      "cards": [
        {
          "q": "Bernoulli's equation & Torricelli's efflux velocity with finite hole area a vs tank A?",
          "a": "P + ½ρv² + ρgh = const. Exact efflux speed: v = √[2gh / (1 − a²/A²)] (reduces to √2gh when a ≪ A).",
          "trap": "Ignoring the (1 − a²/A²) factor when hole diameter is significant compared to tank diameter."
        },
        {
          "q": "Terminal velocity v_t of a sphere (radius r, density ρ) in viscous fluid (σ, η)?",
          "a": "v_t = 2r²(ρ − σ)g / (9η); Stokes' viscous drag F_v = 6πηrv.",
          "trap": "Omitting buoyancy (writing ρ instead of ρ − σ); air bubbles rise because ρ < σ."
        },
        {
          "q": "Excess pressure ΔP for drops/bubbles & capillary rise height h?",
          "a": "Drop / air bubble in liquid (1 surface): ΔP = 2T/R. Soap bubble (2 surfaces): ΔP = 4T/R. Capillary: h = 2T cosθ / (ρgr).",
          "trap": "If capillary tube length L < h, water does NOT overflow; meniscus flattens to radius R' = Rh/L."
        },
        {
          "q": "Accelerating fluid tank surface tilt & hydrostatic pressure?",
          "a": "Horizontal acceleration a: tanθ = a/g (free surface slopes DOWN in direction of a⃗). Vertical acceleration: P = ρh(g ± a).",
          "trap": "In a completely filled closed tank accelerating horizontally by a, back-to-front pressure diff is ΔP = ρaL."
        },
        {
          "q": "Ice melting in water, brine, oil, or with embedded stone/air bubble?",
          "a": "Pure ice in pure water: level UNCHANGED. Ice with air bubble: UNCHANGED. Ice with dense stone: level FALLS. Ice in denser brine: level RISES. Ice in lighter oil: level FALLS.",
          "trap": "Compare displaced volume (m_ice / ρ_liquid) vs melted water volume (m_ice / ρ_water)."
        },
        {
          "q": "Poiseuille's Law, Venturimeter, and Torricelli efflux range?",
          "a": "Poiseuille: Q = πΔPr⁴/(8ηl) (R_f = 8ηl/πr⁴). Venturimeter: v₁ = A₂√[2gh/(A₁²−A₂²)]. Tank depth H, hole at depth h: R = 2√[h(H−h)], R_max = H at h = H/2.",
          "trap": "Poiseuille flow scales as r⁴ — halving radius increases flow resistance by 16×!"
        },
        {
          "q": "Surface energy of coalescing/splitting n identical drops & angle of contact?",
          "a": "n drops (r) → 1 drop (R = n¹/³r): heat released ΔU = 4πR²T(n¹/³ − 1) = 4πR³T(1/r − 1/R). θ < 90°: concave/rise (adhesive > cohesive); θ > 90°: convex/depression (Hg-glass ≈ 135°).",
          "trap": "Adding detergent/soap LOWERS surface tension T (reduces capillary rise); heating also lowers T (zero at critical temp)."
        }
      ]
    },
    {
      "id": "phy-11",
      "name": "Thermal Expansion & Calorimetry",
      "class": "11",
      "section": "Thermal Physics",
      "scope": "Both",
      "priority": "Low",
      "weightage": 1.4,
      "books": "NCERT -> HCV (Ch 23, 25) -> PYQs",
      "strategy": "In ice-water mixing problems, check phase-change heat budgets step-by-step before solving for final T.",
      "cards": [
        {
          "q": "Relation between linear (α), areal (β), volumetric (γ) expansion & cavity behavior?",
          "a": "For isotropic solids: β = 2α, γ = 3α. Apparent liquid expansion: γ_app = γ_liq − 3α_vessel.",
          "trap": "A cavity inside a heated solid EXPANDS at the exact same rate as the solid material (it never shrinks)."
        },
        {
          "q": "Fractional time error in a pendulum clock due to temperature change ΔT?",
          "a": "ΔT_period / T = +½ α ΔT. Time lost per day (runs slow when heated) = ½ α ΔT × 86400 s.",
          "trap": "Forgetting the factor of ½ coming from T ∝ L^(1/2)."
        },
        {
          "q": "Thermal stress in a rigidly clamped rod heated by ΔT?",
          "a": "Thermal strain = αΔT; Compressive stress σ = Y α ΔT; Force F = Y A α ΔT (independent of length L).",
          "trap": "Thinking thermal force depends on rod length L — L cancels out in ΔL/L."
        },
        {
          "q": "Bimetallic strip radius of curvature R upon heating by ΔT?",
          "a": "Each strip thickness d, coeffs α₁ > α₂: R ≈ d / [(α₁ − α₂)ΔT]. Larger-α metal forms the OUTER (convex) arc.",
          "trap": "On cooling (ΔT < 0), curvature reverses — larger-α metal shrinks more and lies on the inner side."
        },
        {
          "q": "Density variation with temperature & liquid level rise/fall in vessel?",
          "a": "ρ' = ρ/(1 + γΔT) ≈ ρ(1 − γΔT). Liquid level rises on heating if γ_liquid > 3α_vessel, falls if γ_liquid < 3α_vessel.",
          "trap": "γ_real = γ_apparent + 3α_vessel — always add 3α_vessel (not α_vessel!)."
        },
        {
          "q": "Anomalous expansion of water (0°C to 4°C)?",
          "a": "Water contracts on heating from 0°C to 4°C (γ < 0); density peaks at 4°C (1000 kg/m³).",
          "trap": "Lakes freeze from top down because 4°C water is densest and sinks to the bottom."
        },
        {
          "q": "Ice–water–steam calorimetry mixing budget shortcut?",
          "a": "1 g ice (0°C) → water (100°C) needs 80 + 100 = 180 cal; 1 g steam (100°C) → water (100°C) releases 540 cal.",
          "trap": "Always check if heat available is enough to finish phase change BEFORE solving a single T_mix equation!"
        }
      ]
    },
    {
      "id": "phy-12",
      "name": "Heat Transfer & Radiation",
      "class": "11",
      "section": "Thermal Physics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.0,
      "books": "HCV (Ch 28) -> Physics Galaxy -> PYQs",
      "strategy": "Use R_th = L/(kA) like resistors; Newton's Law of Cooling & Blackbody laws are heavily tested in JEE Advanced.",
      "cards": [
        {
          "q": "Fourier's law of conduction & thermal resistance R_th?",
          "a": "dQ/dt = kA ΔT / L = ΔT / R_th, where R_th = L/(kA). Series: R_eq = R₁ + R₂; Parallel: 1/R_eq = 1/R₁ + 1/R₂.",
          "trap": "Using electrical conductivity scaling blindly without accounting for different lengths and areas."
        },
        {
          "q": "Stefan–Boltzmann Law & Wien's Displacement Law [Adv Key]?",
          "a": "P_net = e σ A (T⁴ − T₀⁴), σ = 5.67×10⁻⁸ W/m²K⁴ (T in Kelvin!). Wien: λ_m T = b ≈ 2.898×10⁻³ m·K.",
          "trap": "Plugging °C instead of Kelvin into T⁴; forgetting surrounding temperature T₀."
        },
        {
          "q": "Newton's Law of Cooling [Adv Only]?",
          "a": "−dT/dt = k(T − T₀) for (T − T₀) ≪ T₀. Discrete average form: (T₁ − T₂)/t = k[(T₁ + T₂)/2 − T₀].",
          "trap": "Using T₁ instead of average temperature (T₁ + T₂)/2 in discrete cooling intervals."
        },
        {
          "q": "Growth of ice layer thickness x on a frozen pond?",
          "a": "Time from 0 to x: t = (ρL / 2kΔθ) x² → t ∝ x². From x₁ to x₂: t₁₂ ∝ (x₂² − x₁²).",
          "trap": "0→1 cm takes t, then 1→2 cm takes 3t (NOT t!) because heat must conduct through existing ice."
        },
        {
          "q": "Composite slabs in series vs parallel & Ingen-Hausz law?",
          "a": "Series (same A): k_eq = (L₁+L₂)/(L₁/k₁ + L₂/k₂). Parallel (same L): k_eq = (k₁A₁+k₂A₂)/(A₁+A₂). Ingen-Hausz: k₁/k₂ = l₁²/l₂².",
          "trap": "For equal lengths in series, k_eq = 2k₁k₂/(k₁+k₂) (harmonic mean); in parallel, k_eq = (k₁+k₂)/2 (arithmetic mean)."
        },
        {
          "q": "Kirchhoff's Law of Radiation & Prevost's Theory?",
          "a": "Kirchhoff: e_λ / a_λ = E_λ (blackbody emissive power at same T) — good absorbers are good emitters. Prevost: every body above 0 K radiates continuously.",
          "trap": "A polished metal ball heated in the dark glows DIMMER than a blackened ball at the same T (lower emissivity e)."
        },
        {
          "q": "Solar constant S & radiation equilibrium temperature of a planet?",
          "a": "S = (σ T_sun⁴ R_sun²) / d² ≈ 1360 W/m². Absorbed power (πR_p² S) = emitted power (4πR_p² σ T_p⁴) → T_p ∝ 1/√d.",
          "trap": "Absorption uses cross-sectional area πR², while emission uses full spherical surface area 4πR² (factor of 4!)."
        }
      ]
    },
    {
      "id": "phy-13",
      "name": "Kinetic Theory of Gases (KTG)",
      "class": "11",
      "section": "Thermal Physics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.1,
      "books": "NCERT -> HCV (Ch 24) -> PG -> PYQs",
      "strategy": "Fast ratio-based scoring chapter; memorize v_rms/v_avg/v_mp and gas-mixture C_v formulas.",
      "cards": [
        {
          "q": "Molecular speeds of an ideal gas (molar mass M in kg/mol, T in K)?",
          "a": "v_rms = √(3RT/M); v_avg = √(8RT/πM); v_mp = √(2RT/M). Ratio v_mp : v_avg : v_rms ≈ 1 : 1.13 : 1.22.",
          "trap": "Plugging M in g/mol (e.g. 32) instead of kg/mol (32×10⁻³) with R = 8.314 J/mol·K."
        },
        {
          "q": "Degrees of freedom f, internal energy U, C_v, C_p, γ?",
          "a": "U = (f/2)nRT; C_v = (f/2)R; C_p = (f/2 + 1)R; γ = 1 + 2/f. Mono (f=3): γ=5/3; Rigid Diatomic (f=5): γ=7/5.",
          "trap": "Including vibrational modes at room temperature (ignore unless explicitly stated high T)."
        },
        {
          "q": "Non-reacting ideal gas mixture (n₁, C_v1 and n₂, C_v2)?",
          "a": "C_v,mix = (n₁C_v1 + n₂C_v2)/(n₁ + n₂); C_p,mix = C_v,mix + R; γ_mix = C_p,mix / C_v,mix.",
          "trap": "Averaging γ₁ and γ₂ directly instead of computing C_v,mix and C_p,mix first."
        },
        {
          "q": "KTG Pressure equation & translational KE per mole / per molecule?",
          "a": "P = ⅓ ρ v_rms² = (1/3)(Nm/V)v_rms². Translational KE = (3/2)k_B T per molecule = (3/2)RT per mole (depends ONLY on T, independent of gas identity!).",
          "trap": "At the same temperature, H₂ and O₂ have the EXACT same average translational KE per molecule, even though v_rms(H₂) = 4 v_rms(O₂)."
        },
        {
          "q": "Mean free path λ & collision frequency?",
          "a": "λ = 1 / (√2 π d² n) = k_B T / (√2 π d² P), where d = molecular diameter, n = N/V.",
          "trap": "At constant volume (n fixed), λ is INDEPENDENT of temperature; at constant pressure, λ ∝ T."
        },
        {
          "q": "Maxwell–Boltzmann speed distribution curve shift with temperature T?",
          "a": "As T increases, peak shifts RIGHT (higher v_mp = √(2RT/M)) and drops LOWER (curve broadens while total area = 1 stays constant).",
          "trap": "Peak height corresponds to v_mp (most probable speed), NOT v_avg or v_rms (v_mp < v_avg < v_rms)."
        },
        {
          "q": "Graham's Law of Effusion/Diffusion & Dalton's Law of Partial Pressures?",
          "a": "Effusion rate r ∝ 1/√M (at same P, T) or r ∝ P/√(MT). Dalton: P_total = Σ P_i = (Σ n_i) RT/V (for non-reacting ideal gases).",
          "trap": "When two gas vessels at (P₁,V₁,T₁) and (P₂,V₂,T₂) are connected adiabatically with no work, conserve total internal energy U₁ + U₂ = U_f!"
        }
      ]
    },
    {
      "id": "phy-14",
      "name": "Thermodynamics",
      "class": "11",
      "section": "Thermal Physics",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.8,
      "books": "HCV (Ch 26–27) -> PG -> Irodov (2.1–2.100 sel) -> PYQs",
      "strategy": "Huge ROI in both Main & Adv (~7.1% Adv); lock in Physics sign convention (ΔQ = ΔU + W) vs Chemistry.",
      "cards": [
        {
          "q": "First Law & Work in Isothermal, Adiabatic, and Polytropic (PVˣ = C) processes?",
          "a": "ΔQ = ΔU + W (ΔU = nC_vΔT always). Iso: W = nRT ln(V₂/V₁). Adi: W = (P₁V₁ − P₂V₂)/(γ−1). Polytropic: C = C_v + R/(1−x).",
          "trap": "Mixing Physics sign convention (W = +∫PdV by gas) with Chemistry sign convention (w = −∫PdV on gas)."
        },
        {
          "q": "Slope comparison on P–V diagram at the same state (P, V)?",
          "a": "(dP/dV)_adi = −γP/V = γ × (dP/dV)_iso. Adiabatic curve is always steeper by factor γ > 1.",
          "trap": "Reversing which curve lies higher during expansion vs compression."
        },
        {
          "q": "Carnot Engine efficiency η & Refrigerator COP [Adv Only]?",
          "a": "η = 1 − T_cold/T_hot = W/Q_in (T in Kelvin); COP_ref = Q_c/W = T_c/(T_h − T_c).",
          "trap": "Leaving T in °C or applying η = 1 − T_c/T_h to an irreversible cycle."
        },
        {
          "q": "General molar heat capacity C for any process & free expansion?",
          "a": "C = C_v + (P dV)/(n dT). Free expansion (into vacuum, insulated): Q = 0, W = 0, ΔU = 0 → ΔT = 0 for ideal gas (irreversible!).",
          "trap": "Even though T_i = T_f in free expansion of an ideal gas, it is NOT a quasistatic isothermal process — intermediate P, V are undefined!"
        },
        {
          "q": "Cyclic process work, efficiency η, and clockwise vs anticlockwise P–V loop?",
          "a": "ΔU_cycle = 0 → Q_net = W_net = enclosed area on P–V graph (+ve if clockwise, −ve if anticlockwise). Efficiency η = W_net / Q_absorbed (ONLY positive heat-in segments!).",
          "trap": "Dividing W_net by Q_net (= W_net) gives η = 1! Always divide by Q_absorbed (sum of ONLY +ve Q steps)."
        },
        {
          "q": "Adiabatic equations in (P,V), (T,V), and (P,T) forms?",
          "a": "PV^γ = const; T V^(γ−1) = const; P^(1−γ) T^γ = const (reversible adiabatic).",
          "trap": "For irreversible adiabatic against constant P_ext: DO NOT use PV^γ = const! Use nC_v(T₂−T₁) = −P_ext(V₂−V₁)."
        },
        {
          "q": "Second Law of Thermodynamics (Kelvin–Planck & Clausius) & Entropy?",
          "a": "Kelvin-Planck: no cyclic heat engine has 100% efficiency. Clausius: heat cannot flow spontaneously from cold to hot without external work. ΔS = ∫dQ_rev/T = nC_v ln(T₂/T₁) + nR ln(V₂/V₁).",
          "trap": "For a reversible adiabatic process, ΔS = 0 (isentropic), whereas for an IRREVERSIBLE adiabatic (like free expansion), ΔS = nR ln(V₂/V₁) > 0!"
        }
      ]
    },
    {
      "id": "phy-15",
      "name": "Simple Harmonic Motion (SHM)",
      "class": "11",
      "section": "Waves & SHM",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.0,
      "books": "HCV (Ch 12) -> DCP Waves -> Irodov (4.1–4.45) -> PYQs",
      "strategy": "Use phasor circle projections for time intervals; Damped/Forced SHM is Advanced-only.",
      "cards": [
        {
          "q": "Standard SHM kinematics & phase relations?",
          "a": "x = A sin(ωt + φ); v = ω√(A² − x²); a = −ω²x. Velocity leads x by π/2; acceleration leads x by π.",
          "trap": "Time from x = 0 to x = A/2 is T/12 (phasor π/6), NOT T/8!"
        },
        {
          "q": "Periods of Spring–mass, Simple pendulum, and Physical pendulum?",
          "a": "Spring: T = 2π√(m/k). Simple: T = 2π√(L/g_eff). Physical: T = 2π√(I / mgd).",
          "trap": "In an accelerating lift/car, replace g with g_eff = |g⃗ − a⃗_frame|."
        },
        {
          "q": "Mechanical energy in SHM & Damped SHM [Adv Only]?",
          "a": "K = ½mω²(A²−x²), U = ½mω²x², E = ½mω²A². K and U oscillate at frequency 2f. Damped: A(t) = A₀ e^(−bt/2m).",
          "trap": "K = U occurs at x = ±A/√2, NOT x = ±A/2."
        },
        {
          "q": "Series/parallel spring combinations & cutting a spring?",
          "a": "Parallel: k_eq = k₁ + k₂. Series: 1/k_eq = 1/k₁ + 1/k₂. Cutting a spring of length L into l₁:l₂ gives k ∝ 1/l (e.g. halving length DOUBLES k!).",
          "trap": "For a block between two springs on opposite sides, they act in PARALLEL (k_eq = k₁ + k₂), not series!"
        },
        {
          "q": "Two-block spring SHM (reduced mass μ) & liquid U-tube / floating cylinder SHM?",
          "a": "Two blocks (m₁, m₂) on spring k: T = 2π√(μ/k), μ = m₁m₂/(m₁+m₂). U-tube (total liquid length L): T = 2π√(L/2g). Floating cylinder (submerged depth h): T = 2π√(h/g).",
          "trap": "In a U-tube, displacing one arm by x creates height difference 2x (restoring force 2ρAgx), hence the 2g in denominator!"
        },
        {
          "q": "Superposition of two collinear SHMs vs perpendicular SHMs (Lissajous)?",
          "a": "Collinear (same ω): A_net = √(A₁² + A₂² + 2A₁A₂ cosΔφ). Perpendicular (same ω): Δφ = 0 or π → straight line; Δφ = π/2 → ellipse (circle if A₁ = A₂).",
          "trap": "Two SHMs with DIFFERENT frequencies do NOT produce an SHM (if f₁/f₂ is rational, motion is periodic but not SHM)."
        },
        {
          "q": "Simple pendulum of very large length L comparable to Earth radius R?",
          "a": "T = 2π√[1 / (g(1/L + 1/R))]. As L → ∞ (infinite pendulum), T → 2π√(R/g) ≈ 84.6 min (NOT ∞!).",
          "trap": "Seconds pendulum has T = 2 s (half-swing = 1 s), length L ≈ 1 m on Earth."
        }
      ]
    },
    {
      "id": "phy-16",
      "name": "Waves & Sound",
      "class": "11",
      "section": "Waves & SHM",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.7,
      "books": "HCV (Ch 15–16) -> DCP Waves -> PYQs",
      "strategy": "Master standing waves on strings & organ pipes (end correction!); Doppler Effect & Beats are Adv-only focus.",
      "cards": [
        {
          "q": "Wave speed on string vs longitudinal sound in gas?",
          "a": "String: v = √(T/μ). Sound in gas: v = √(γRT/M) = √(γP/ρ) (Laplace correction).",
          "trap": "Sound speed in an ideal gas is independent of pressure at constant temperature (P/ρ = RT/M)."
        },
        {
          "q": "Fundamental & harmonics in Open vs Closed Organ Pipes (length L, end correction e)?",
          "a": "Open pipe: f_n = n v / [2(L + 2e)] (all harmonics). Closed pipe: f_n = (2n−1) v / [4(L + e)] (odd harmonics only).",
          "trap": "Forgetting that a closed pipe has 1 end correction (L+e) while an open pipe has 2 (L+2e)."
        },
        {
          "q": "Doppler Effect formula [Adv Key] & Beat frequency?",
          "a": "f' = f · (v ± v_o)/(v ∓ v_s) (top signs approach, bottom separation). Beats: f_beat = |f₁ − f₂|.",
          "trap": "Putting v_s in numerator instead of denominator; remember observer on top, source on bottom."
        },
        {
          "q": "Progressive wave equation & particle velocity vs wave velocity?",
          "a": "y = A sin(ωt − kx + φ), wave speed v = ω/k = fλ. Particle velocity v_p = ∂y/∂t = −v (∂y/∂x) = −v × (slope of wave!).",
          "trap": "Same sign in (ωt + kx) travels along −x; opposite sign (ωt − kx) travels along +x."
        },
        {
          "q": "Wave intensity I, loudness in decibels (dB), and spherical vs cylindrical decay?",
          "a": "I = 2π²f²A²ρv (I ∝ A²f²). Loudness L = 10 log₁₀(I / I₀) dB (I₀ = 10⁻¹² W/m²). Point source: I ∝ 1/r², A ∝ 1/r. Line source: I ∝ 1/r, A ∝ 1/√r.",
          "trap": "Doubling sound intensity adds +3 dB (10 log₁₀ 2 ≈ 3 dB); 10× intensity adds +10 dB."
        },
        {
          "q": "Reflection at rigid vs free boundary & Sonometer wire laws?",
          "a": "Rigid/denser boundary: phase change of π (wave inverts). Free/rarer boundary: phase change of 0 (no inversion). Sonometer: f = [1/(2L)]√(T/μ) = [1/(LD)]√(T/(πρ)).",
          "trap": "Frequency f NEVER changes when a wave crosses into a new medium — only v and λ change!"
        },
        {
          "q": "Effect of Temperature, Pressure, and Humidity on speed of sound in air?",
          "a": "v = √(γRT/M) → v ∝ √T (K), ≈ +0.61 m/s per °C. Independent of pressure at constant T. Moist air has LOWER average molar mass M (H₂O = 18 < N₂/O₂ ≈ 29) → sound travels FASTER in humid air!",
          "trap": "Many students falsely think humid air is 'heavier' and slows sound — moist air is LESS dense so sound is FASTER!"
        }
      ]
    },
    {
      "id": "phy-17",
      "name": "Electrostatics",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.5,
      "books": "HCV (Ch 29–30) -> DCP Elec -> Irodov (3.1–3.90) -> PYQs",
      "strategy": "Top-tier weightage in both Main & Adv; master Gauss's Law symmetry, conductor earthing/shielding, and dipole torque/energy.",
      "cards": [
        {
          "q": "Gauss's Law & E-field of standard symmetric distributions?",
          "a": "∮ E⃗·dA⃗ = q_in/ε₀. Line: λ/(2πε₀r). Sheet: σ/(2ε₀). Conductor: σ/ε₀. Solid sphere (r<R): ρr/(3ε₀).",
          "trap": "E⃗ on LHS is NET field of ALL charges (inside + outside), while q_in on RHS is only enclosed charge."
        },
        {
          "q": "Electric dipole field (axial vs equatorial), torque, and potential energy?",
          "a": "E_axial = 2kp/r³; E_eq = kp/r³ (antiparallel to p⃗). τ⃗ = p⃗ × E⃗; U = −p⃗ · E⃗.",
          "trap": "Equatorial electric field points OPPOSITE to dipole moment p⃗ (from +q to −q)."
        },
        {
          "q": "Conducting shells, earthing, and electrostatic pressure?",
          "a": "E_inside conductor = 0; V = const throughout. Earthing forces V_shell = 0 (NOT q = 0!). Pressure P = σ²/(2ε₀).",
          "trap": "Assuming earthing an outer shell makes its net charge zero — it makes its POTENTIAL zero."
        },
        {
          "q": "Electric field on axis of Uniform Ring, Disc, and Circular Arc (angle α)?",
          "a": "Ring (Q, R): E = kQx/(R²+x²)^(3/2) (max at x = ±R/√2). Disc (σ, R): E = (σ/2ε₀)[1 − x/√(R²+x²)]. Arc (λ, R, angle α): E = (2kλ/R) sin(α/2).",
          "trap": "Electric field of a ring is ZERO at center and peaks at x = ±R/√2."
        },
        {
          "q": "Electric flux through a cube face, hemisphere, and cone?",
          "a": "Charge q at center of cube: Φ_face = q/(6ε₀). At corner of cube: q/(24ε₀) per non-adjacent face (8 cubes enclose it → total q/(8ε₀) across 3 far faces). Uniform E through hemisphere: Φ = πR²E.",
          "trap": "Charge placed on a cube face/corner gives ZERO flux through the faces touching that charge!"
        },
        {
          "q": "Dipole potential V(r,θ), field magnitude, and work to rotate dipole?",
          "a": "V = kp cosθ / r²; |E| = (kp/r³)√(1 + 3cos²θ); tanα = ½ tanθ (angle of E with r⃗). Work by external agent from θ₁ to θ₂: W_ext = pE(cosθ₁ − cosθ₂).",
          "trap": "Equatorial plane of a dipole is an equipotential surface with V = 0, yet E ≠ 0!"
        },
        {
          "q": "Electrostatic self-energy of hollow shell vs solid uniform sphere?",
          "a": "Hollow conducting/non-conducting shell (Q, R): U = kQ²/(2R). Uniformly charged solid non-conducting sphere: U = (3/5) kQ²/R.",
          "trap": "Energy density u = ½ε₀E² — integrate over ALL space (inside + outside) to get the 3/5 factor for a solid sphere."
        }
      ]
    },
    {
      "id": "phy-18",
      "name": "Capacitance & Dielectrics",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.5,
      "books": "HCV (Ch 31) -> DCP Elec -> Physics Galaxy -> PYQs",
      "strategy": "Always check whether the battery stays CONNECTED (V = const) or DISCONNECTED (Q = const) before inserting a dielectric.",
      "cards": [
        {
          "q": "Parallel-plate capacitance with partial dielectric slab (thickness t, constant K)?",
          "a": "C = ε₀A / [d − t + t/K]. Energy U = ½CV² = Q²/(2C) = ½QV.",
          "trap": "Battery-connected (V const -> C, Q, U × K) vs disconnected (Q const -> V, U ÷ K)."
        },
        {
          "q": "Heat dissipated when two charged capacitors (C₁,V₁) and (C₂,V₂) are connected?",
          "a": "H = ½ [C₁C₂/(C₁+C₂)] (V₁ ∓ V₂)² (− same polarity plates connected, + opposite polarity).",
          "trap": "Using ΔU directly when a battery is connected: H = W_battery − ΔU."
        },
        {
          "q": "RC circuit charging & discharging transients [Adv Key]?",
          "a": "Charging: q(t) = CV(1 − e^(−t/RC)), i(t) = (V/R)e^(−t/RC). Time constant τ = R_eq C.",
          "trap": "At t = 0 uncharged capacitor acts as short circuit; at t → ∞ it acts as open circuit."
        },
        {
          "q": "Spherical & Cylindrical Capacitor formulas?",
          "a": "Isolated sphere: C = 4πε₀R. Concentric spheres (a < b): C = 4πε₀ ab/(b−a) (outer earthed); if inner earthed: +4πε₀b! Cylindrical (a < b, length L): C = 2πε₀L / ln(b/a).",
          "trap": "Earthing the INNER sphere instead of outer adds the outer sphere's self-capacitance 4πε₀b in parallel!"
        },
        {
          "q": "Force between capacitor plates & force pulling a dielectric slab inside?",
          "a": "Plate attraction: F = Q²/(2Aε₀) = ½ C V² / d (independent of d at fixed Q!). Dielectric force: F = (ε₀ b V² (K−1))/(2d) (constant V) or F = [Q²/(2C²)](dC/dx) (constant Q).",
          "trap": "Plate force is Q·E_one_plate = Q·(σ/2ε₀) = Q²/(2Aε₀), NOT Q·(σ/ε₀) — a plate cannot exert force on itself!"
        },
        {
          "q": "Series & parallel dielectric slabs inside a parallel-plate capacitor?",
          "a": "Split along thickness (d₁,K₁ & d₂,K₂): SERIES → 1/C = 1/C₁ + 1/C₂. Split along area (A₁,K₁ & A₂,K₂): PARALLEL → C = C₁ + C₂.",
          "trap": "Check which axis is sliced! Slicing parallel to plates = Series; slicing perpendicular to plates = Parallel."
        },
        {
          "q": "Charge redistribution & RC steady-state current?",
          "a": "Common potential V_c = (C₁V₁ ± C₂V₂)/(C₁+C₂). In DC steady state (t → ∞), capacitor branch draws ZERO current and acts as open circuit (voltage across it = branch node potential difference).",
          "trap": "In RC charging, half of the battery's work (½CV²) is ALWAYS lost as heat in the resistor, regardless of R!"
        }
      ]
    },
    {
      "id": "phy-19",
      "name": "Current Electricity",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "High",
      "weightage": 6.6,
      "books": "HCV (Ch 32) -> DCP Elec -> PYQs",
      "strategy": "Highest-ROI JEE Main chapter; master nodal analysis, symmetry folding, ammeter/voltmeter shunts, and Meter Bridge.",
      "cards": [
        {
          "q": "Drift velocity (v_d), current density (J), and resistivity temperature relation?",
          "a": "I = n e A v_d; J = σE; ρ = m/(n e² τ). ρ(T) = ρ₀(1 + αΔT) (α > 0 metals, α < 0 semiconductors).",
          "trap": "Stretching a wire to n times its length keeps volume constant: R_new = n² R_old (NOT n R_old)."
        },
        {
          "q": "Ammeter & Voltmeter conversion from Galvanometer (R_g, I_g)?",
          "a": "Ammeter (parallel shunt S): S = I_g R_g / (I − I_g). Voltmeter (series R): R = (V/I_g) − R_g.",
          "trap": "Ideal ammeter has R = 0; ideal voltmeter has R = ∞."
        },
        {
          "q": "Maximum power transfer & parallel cells equivalent EMF?",
          "a": "Max power to external R when R = r_internal (P_max = E²/4r, efficiency 50%). Parallel cells: E_eq = (Σ Eᵢ/rᵢ)/(Σ 1/rᵢ).",
          "trap": "Forgetting sign of reversed cell EMF in Σ Eᵢ/rᵢ."
        },
        {
          "q": "Microscopic Ohm's law, mobility (μ), and temperature coeff α for alloys/semiconductors?",
          "a": "J⃗ = σE⃗; v_d = μE where mobility μ = eτ/m. Metals: α > 0; Semiconductors/insulators: α < 0; Manganin/Constantan alloys: α ≈ 0 (used for standard resistors).",
          "trap": "Mobility μ is always positive; drift velocity v_d ~ 10⁻⁴ m/s is tiny, while electric field signal travels at ~c."
        },
        {
          "q": "Balanced Wheatstone Bridge & Symmetric Circuit folding (Mirror vs Folding symmetry)?",
          "a": "Balanced bridge: P/Q = R/S (zero current in middle branch). Equipotential nodes can be shorted or split without changing R_eq.",
          "trap": "In a cube of 12 identical resistors R: across body diagonal = 5R/6; across face diagonal = 3R/4; across adjacent edge = 7R/12."
        },
        {
          "q": "Electric bulb power ratings (P_rated, V_rated) in Series vs Parallel?",
          "a": "Bulb resistance R = V_rated² / P_rated (LOWER wattage bulb has HIGHER resistance!). Series (same I): lower-wattage bulb glows BRIGHTER (P = I²R). Parallel (same V): higher-wattage bulb glows BRIGHTER (P = V²/R).",
          "trap": "A 25W bulb and 100W bulb in series on 440V: the 25W bulb takes 80% of the voltage and FUSES first!"
        },
        {
          "q": "Meter Bridge end correction & Kirchhoff's KCL/KVL conservation laws?",
          "a": "With end corrections e₁, e₂: R/S = (l + e₁) / (100 − l + e₂). KCL = conservation of charge; KVL = conservation of energy.",
          "trap": "To minimize percentage error in Meter Bridge, balance near the midpoint l ≈ 50 cm (ΔR/R ∝ 1/[l(100−l)])."
        }
      ]
    },
    {
      "id": "phy-20",
      "name": "Magnetic Effects of Current",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.9,
      "books": "HCV (Ch 34–35) -> DCP Mag -> Irodov (3.210–3.260) -> PYQs",
      "strategy": "Nail Biot–Savart standard fields (finite wire, arc, solenoid), Ampere's Law, and helical charged-particle motion.",
      "cards": [
        {
          "q": "Magnetic field of finite straight wire, circular arc (angle α), and long solenoid?",
          "a": "Wire: B = (μ₀I/4πd)(sinθ₁ + sinθ₂). Arc: B = (μ₀I/4πR)α. Solenoid: B_in = μ₀nI, B_end = ½μ₀nI.",
          "trap": "For a point outside the perpendicular projection of a finite wire, one angle is negative: (sinθ₁ − sinθ₂)."
        },
        {
          "q": "Charged particle in uniform B⃗ (radius, period, pitch of helix)?",
          "a": "R = mv⊥/(qB); T = 2πm/(qB) (independent of v!); Helical pitch p = v∥ · T = (2πm v cosθ)/(qB).",
          "trap": "Magnetic force F⃗ = q(v⃗ × B⃗) ALWAYS does zero work (speed and KE stay constant)."
        },
        {
          "q": "Force between parallel current-carrying wires & magnetic dipole torque?",
          "a": "F/L = μ₀ I₁ I₂ / (2πd) (same direction -> attract; opposite -> repel). τ⃗ = M⃗ × B⃗ (M = NIA); U = −M⃗·B⃗.",
          "trap": "Parallel currents ATTRACT (opposite of like electric charges which repel!)."
        },
        {
          "q": "Biot-Savart on axis of circular loop & Ampere's law for solid/hollow wire?",
          "a": "Loop axis (radius R, dist x): B = μ₀NIR² / [2(R²+x²)^(3/2)]. Solid wire (radius R, uniform I): inside (r<R) B = μ₀Ir/(2πR²) ∝ r; outside B = μ₀I/(2πr) ∝ 1/r. Hollow pipe: B_inside = 0!",
          "trap": "Field of a solid wire peaks right at the surface r = R."
        },
        {
          "q": "Toroid magnetic field & Velocity Selector (crossed E⃗ and B⃗)?",
          "a": "Toroid: B = μ₀NI/(2πr) inside core, 0 in central hollow & outside. Velocity selector (undeflected): qE = qvB → v = E/B (independent of q and m!).",
          "trap": "If E⃗ ∥ B⃗, particle moves in a helix with INCREASING pitch (accelerates along E⃗)."
        },
        {
          "q": "Moving Coil Galvanometer (MCG) current & voltage sensitivity?",
          "a": "N I A B = k θ → Current sensitivity S_I = θ/I = NAB/k; Voltage sensitivity S_V = θ/V = NAB/(kR_g) = S_I / R_g.",
          "trap": "Doubling turns N doubles S_I, BUT also doubles coil resistance R_g — so Voltage Sensitivity S_V stays UNCHANGED!"
        },
        {
          "q": "Magnetic dipole moment of a revolving charge (electron) & gyromagnetic ratio?",
          "a": "M = I·A = (qv / 2πr)(πr²) = qvr/2 = (q / 2m) L. For electron in Bohr orbit n: M = n (eh / 4πm) = n · μ_B (Bohr magneton = 9.27×10⁻²⁴ A·m²).",
          "trap": "For a negatively charged electron, M⃗ points OPPOSITE to angular momentum L⃗."
        }
      ]
    },
    {
      "id": "phy-21",
      "name": "Magnetism & Matter",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "Low",
      "weightage": 1.0,
      "books": "NCERT -> HCV (Ch 36) -> PYQs",
      "strategy": "Short NCERT-driven chapter; focus on Dia/Para/Ferro susceptibility and bar magnet oscillation.",
      "cards": [
        {
          "q": "Susceptibility χ and μ_r for Dia-, Para-, and Ferromagnetic materials?",
          "a": "μ_r = 1 + χ. Dia: −1 ≤ χ < 0 (independent of T). Para: small +ve χ ∝ 1/T (Curie's law). Ferro: very large +ve χ.",
          "trap": "Superconductors are perfect diamagnets (χ = −1, μ_r = 0, Meissner effect)."
        },
        {
          "q": "Time period of a bar magnet oscillating in uniform magnetic field B?",
          "a": "T = 2π√(I / MB), where I = mL²/12 and M = pole strength × L.",
          "trap": "Cutting longitudinally halves M & I (T unchanged); cutting transversely halves M & divides I by 8 (T halves)."
        },
        {
          "q": "Magnetic field of a short bar magnet (dipole moment M) at axial & equatorial points?",
          "a": "B_axial = (μ₀/4π)(2M/r³); B_eq = (μ₀/4π)(M/r³) (antiparallel to M⃗).",
          "trap": "Confusing μ₀/4π (= 10⁻⁷ T·m/A) with k = 1/(4πε₀) (= 9×10⁹)."
        },
        {
          "q": "Relation between B, H (magnetizing field), I (magnetization), and χ?",
          "a": "B = μ₀(H + I) = μ₀(1 + χ)H = μ₀μ_r H, where χ = I/H.",
          "trap": "Inside a solenoid with core, H = nI depends ONLY on free current, while B = μ₀μ_r nI depends on the core material."
        },
        {
          "q": "Work to rotate a magnetic dipole M in uniform B & Curie-Weiss law?",
          "a": "U = −MB cosθ; W_ext(θ₁→θ₂) = MB(cosθ₁ − cosθ₂). Curie's law (para): χ = C/T. Curie-Weiss (ferro above T_c): χ = C/(T − T_c).",
          "trap": "Stable equilibrium is θ = 0° (U = −MB); unstable equilibrium is θ = 180° (U = +MB)."
        },
        {
          "q": "Neutral points of a bar magnet in Earth's horizontal field B_H?",
          "a": "North pole facing North: 2 neutral points on EQUATORIAL line (B_eq = B_H). North pole facing South: 2 neutral points on AXIAL line (B_axial = B_H).",
          "trap": "At a neutral point, net horizontal magnetic field is ZERO (compass needle can point in any direction)."
        },
        {
          "q": "Magnetic moment of bent/cut bar magnets & circular wire?",
          "a": "M_new = m × (straight-line distance between S and N poles!). Semicircular arc of length L: M_new = 2M/π. Bent at 90° at midpoint: M_new = M/√2.",
          "trap": "Always compute M = pole strength × straight vector distance from S-pole to N-pole — works for ANY bend or arc!"
        }
      ]
    },
    {
      "id": "phy-22",
      "name": "Electromagnetic Induction (EMI)",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.5,
      "books": "HCV (Ch 38) -> PG / DCP -> Irodov (3.290–3.335) -> PYQs",
      "strategy": "Master motional EMF (Blv & ½BωL²), Lenz's law energy conservation, and LR circuit transients (Adv favorite).",
      "cards": [
        {
          "q": "Faraday's Law, induced charge Δq, and motional EMF?",
          "a": "ε = −dΦ/dt; Δq = |ΔΦ|/R (independent of time!). Straight rod: ε = B v L. Rotating rod: ε = ½ B ω L².",
          "trap": "Total induced charge Δq depends ONLY on ΔΦ and R, NOT on how fast the flux changes."
        },
        {
          "q": "Induced non-conservative electric field inside a cylindrical region of changing B(t)?",
          "a": "∮ E⃗·dl⃗ = −dΦ/dt. Inside (r < R): E = (r/2)|dB/dt|. Outside (r > R): E = (R²/2r)|dB/dt|.",
          "trap": "Induced E-field is non-conservative (closed-loop work ≠ 0), so scalar potential V is undefined."
        },
        {
          "q": "LR circuit current growth/decay & mutual inductance?",
          "a": "Growth: i(t) = (E/R)(1 − e^(−Rt/L)), τ = L/R. Energy U = ½ L i². Coaxial solenoids: M = μ₀ n₁ n₂ A_inner l.",
          "trap": "At t = 0 an inductor acts as open circuit; at t → ∞ it acts as zero-resistance wire."
        },
        {
          "q": "Motional EMF in curved wire & Faraday rotating copper disc?",
          "a": "Curved wire moving in uniform B: ε = B⃗ · (v⃗ × L⃗_eff), where L⃗_eff is straight vector joining endpoints! Rotating conducting disc (radius R, ω): ε = ½ B ω R² (center to rim).",
          "trap": "A closed rigid loop translating in a UNIFORM B-field has ZERO net EMF (L⃗_eff = 0), even though opposite sides each develop Blv."
        },
        {
          "q": "AC Generator EMF & Eddy Currents?",
          "a": "ε = NBAω sin(ωt) (peak ε₀ = NBAω). Eddy currents induced in bulk conductors oppose motion (used in electromagnetic brakes, induction furnaces; minimized by laminating cores).",
          "trap": "Peak EMF occurs when coil plane is PARALLEL to B⃗ (flux Φ = 0, rate of change dΦ/dt is maximum!)."
        },
        {
          "q": "Self-inductance of solenoid & coupling coefficient k for mutual inductance?",
          "a": "Solenoid: L = μ₀μ_r n² A l = μ₀μ_r N² A / l. Mutual inductance M = k√(L₁L₂) (0 ≤ k ≤ 1; k = 1 tight coupling).",
          "trap": "Series inductors with mutual inductance: L_eq = L₁ + L₂ ± 2M (+ if fluxes aid, − if fluxes oppose)."
        },
        {
          "q": "LC circuit undamped oscillations (analogous to spring-block SHM)?",
          "a": "ω = 1/√(LC); q(t) = q₀ cos(ωt); i_max = ω q₀. Energy conservation: ½Li² + q²/(2C) = q₀²/(2C) = ½Li_max².",
          "trap": "Maximum current occurs when capacitor charge q = 0 (just like max speed at x = 0 in SHM)."
        }
      ]
    },
    {
      "id": "phy-23",
      "name": "Alternating Current (AC)",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.6,
      "books": "NCERT -> HCV (Ch 39) -> PYQs",
      "strategy": "Use phasor diagrams for every LCR problem; memorize RMS values, resonance, power factor, and transformer losses.",
      "cards": [
        {
          "q": "Series LCR impedance (Z), phase angle (φ), and resonance frequency (ω₀)?",
          "a": "Z = √[R² + (X_L − X_C)²], X_L = ωL, X_C = 1/(ωC). tanφ = (X_L − X_C)/R. Resonance: ω₀ = 1/√(LC).",
          "trap": "Adding voltages algebraically instead of vectorially: V = √[V_R² + (V_L − V_C)²]."
        },
        {
          "q": "Average power in AC circuit & wattless current?",
          "a": "P_avg = V_rms I_rms cosφ, where power factor cosφ = R/Z. Wattless current = I_rms sinφ.",
          "trap": "Ideal inductor or capacitor consumes ZERO average power over a full cycle (cos(±π/2) = 0)."
        },
        {
          "q": "RMS value of composite AC current i = I₀ + I₁ sinωt + I₂ cosωt?",
          "a": "I_rms = √(I₀² + I₁²/2 + I₂²/2).",
          "trap": "Cross-terms between DC, sinωt, and cosωt average to zero over a full cycle."
        },
        {
          "q": "Phase relations & reactance vs frequency graphs for Pure R, L, and C?",
          "a": "Pure R: V & I in phase (φ=0). Pure L: V LEADS I by π/2 (X_L = ωL ∝ f, linear). Pure C: I LEADS V by π/2 (X_C = 1/ωC ∝ 1/f, rectangular hyperbola).",
          "trap": "Mnemonic 'CIVIL': in C, I leads V; in L, V leads I."
        },
        {
          "q": "Half-power frequencies (ω₁, ω₂), Bandwidth, and Sharpness?",
          "a": "At half-power (P = P_max/2, I = I_max/√2): Δω = ω₂ − ω₁ = R/L; ω₀ = √(ω₁ω₂). Smaller R → sharper resonance peak.",
          "trap": "Power drops to HALF when current drops to 1/√2 (NOT 1/2!)."
        },
        {
          "q": "Transformer turns ratio, efficiency, and 4 energy losses?",
          "a": "Ideal: V_s/V_p = N_s/N_p = I_p/I_s. Efficiency η = (V_s I_s)/(V_p I_p). Losses: Flux leakage, Copper/Joule (I²R), Eddy currents (laminated core), Hysteresis (soft iron core).",
          "trap": "A transformer NEVER works on steady DC (dΦ/dt = 0; primary coil may burn out due to low resistance!)."
        },
        {
          "q": "Choke coil principle & average value of half-cycle AC?",
          "a": "Choke coil uses high L, low R to limit AC current with minimal power loss (cosφ = R/Z ≈ 0). Average of sinusoidal AC over FULL cycle = 0; over HALF cycle = 2I₀/π ≈ 0.637 I₀.",
          "trap": "RMS over half-cycle OR full-cycle of a pure sine wave is BOTH I₀/√2 (squaring makes both halves identical!)."
        }
      ]
    },
    {
      "id": "phy-24",
      "name": "Electromagnetic Waves",
      "class": "12",
      "section": "Electrodynamics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.0,
      "books": "NCERT -> PYQs (2019–2026)",
      "strategy": "Tiny chapter with 1 guaranteed easy question in JEE Main; memorize E/B = c, E⃗ × B⃗ direction, radiation pressure, and spectrum order.",
      "cards": [
        {
          "q": "EM wave speed, E–B amplitude relation, and propagation direction?",
          "a": "c = 1/√(μ₀ε₀) = E₀/B₀. Propagation is along E⃗ × B⃗. In medium: v = c/√(μ_r ε_r).",
          "trap": "Mixing up E⃗ × B⃗ with B⃗ × E⃗ — always use right-hand rule from E⃗ to B⃗."
        },
        {
          "q": "Average intensity I, energy density u, and radiation pressure P_rad?",
          "a": "u_avg = ½ε₀E₀² = B₀²/(2μ₀). I = u_avg · c. Absorbing: P_rad = I/c; Reflecting: P_rad = 2I/c.",
          "trap": "Forgetting the factor of 2 for a perfectly reflecting surface (momentum change is 2p)."
        },
        {
          "q": "Displacement current & EM spectrum order (increasing frequency)?",
          "a": "I_d = ε₀ (dΦ_E/dt). Order: Radio < Micro < IR < Visible < UV < X-rays < Gamma rays.",
          "trap": "Wavelength goes in REVERSE order (Radio longest, Gamma shortest)."
        },
        {
          "q": "Ampere-Maxwell modified law & Poynting vector S⃗?",
          "a": "∮ B⃗·dl⃗ = μ₀(I_c + ε₀ dΦ_E/dt). Poynting vector S⃗ = (E⃗ × B⃗)/μ₀ gives instantaneous energy flux (W/m²); average intensity I = E₀B₀/(2μ₀).",
          "trap": "Between charging capacitor plates, I_c = 0 and I_d = I_circuit (continuity of total current!)."
        },
        {
          "q": "Production & NCERT uses of Radio, Micro, IR, and UV waves?",
          "a": "Radio: accelerating charges in LC/antennas (AM/FM/TV). Micro: klystron/magnetron (radar, ovens, Wi-Fi). IR: vibrating atoms/molecules (greenhouse, remotes, night vision). UV: inner-shell e⁻ transitions/welding arcs (water purifiers, LASIK, absorbed by ozone).",
          "trap": "Microwave ovens match the resonant rotational frequency of WATER molecules (not glass/porcelain)."
        },
        {
          "q": "Production & NCERT uses of X-rays and Gamma rays?",
          "a": "X-rays: fast electrons decelerating on metal target (medical imaging, crystallography). Gamma: nuclear radioactive decay (cancer radiotherapy, food sterilization).",
          "trap": "Gamma rays originate from the NUCLEUS, whereas X-rays originate from orbital electrons / bremsstrahlung outside the nucleus."
        },
        {
          "q": "Electric & magnetic wave phase and medium refractive index?",
          "a": "E⃗ and B⃗ oscillate IN PHASE (Δφ = 0) and mutually perpendicular to propagation k̂. Refractive index n = c/v = √(μ_r ε_r).",
          "trap": "Many students mistakenly think E and B are 90° out of phase — they reach peaks and zeroes AT THE SAME TIME!"
        }
      ]
    },
    {
      "id": "phy-25",
      "name": "Ray Optics & Optical Instruments",
      "class": "12",
      "section": "Optics",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.2,
      "books": "HCV (Ch 18–19) -> DCP Optics -> Physics Galaxy -> PYQs",
      "strategy": "Highest weightage single unit in JEE Main (~8.1% with Wave Optics); follow strict Cartesian sign convention.",
      "cards": [
        {
          "q": "Mirror, Lens, and Spherical Refraction formulas (Cartesian sign convention)?",
          "a": "Mirror: 1/v + 1/u = 1/f (m = −v/u). Lens: 1/v − 1/u = 1/f (m = v/u). Single surface: n₂/v − n₁/u = (n₂ − n₁)/R.",
          "trap": "When media on two sides of a lens differ, use n₃/v − n₁/u = (n₂−n₁)/R₁ + (n₃−n₂)/R₂."
        },
        {
          "q": "Lens Maker's formula & silvered lens equivalent power?",
          "a": "1/f = (n_lens/n_med − 1)(1/R₁ − 1/R₂). Silvered lens acts as a mirror: 1/f_eq = 1/f_m − 2/f_l.",
          "trap": "Immersing a glass lens (n=1.5) in a liquid with n_liq > 1.5 FLIPS its nature (converging -> diverging)."
        },
        {
          "q": "Prism deviation, minimum deviation, and TIR critical angle?",
          "a": "δ = i + e − A; A = r₁ + r₂. At δ_min: i = e, r₁ = r₂ = A/2, n = sin[(A+δ_m)/2]/sin(A/2). TIR: sinθ_c = n_r/n_d.",
          "trap": "Condition for NO emergent ray from a prism for ANY incidence angle is A > 2θ_c."
        },
        {
          "q": "Number of images in two inclined plane mirrors (angle θ)?",
          "a": "Let n = 360°/θ. If n is EVEN: images = n − 1 (always). If n is ODD: n − 1 if object is on angle bisector (symmetric), else n (asymmetric).",
          "trap": "If 360°/θ is fractional, count sequentially by adding θ until angle ≥ 180°."
        },
        {
          "q": "Velocity of image in plane mirror, spherical mirror, and thin lens?",
          "a": "Plane mirror: v_I,⊥ = 2v_M − v_O; v_I,∥ = v_O. Spherical mirror (along axis): v_I = −m² v_O (relative to mirror). Thin lens (along axis): v_I = +m² v_O (relative to lens).",
          "trap": "Notice the MINUS sign for mirrors (image moves opposite to object along axis) vs PLUS sign for lenses (same direction)!"
        },
        {
          "q": "Apparent depth, glass slab normal shift, and Lens Displacement Method?",
          "a": "Apparent depth d_app = d/μ (observer in air); Slab shift Δx = t(1 − 1/μ) toward slab. Displacement method (screen distance D > 4f, lens shift d): f = (D² − d²)/(4D), and object size O = √(I₁ I₂).",
          "trap": "For displacement method, real image forms for two lens positions ONLY if D > 4f!"
        },
        {
          "q": "Two thin lenses separated by d, Dispersive Power, and Microscope/Telescope magnification?",
          "a": "Separated lenses: 1/f_eq = 1/f₁ + 1/f₂ − d/(f₁f₂). Dispersive power ω = (n_v − n_r)/(n_y − 1). Compound microscope: M ≈ (L/f_o)(D/f_e) (∞) or (1+D/f_e) (near pt). Telescope: M = f_o/f_e (normal adj, length L = f_o + f_e).",
          "trap": "Achromatic doublet in contact (zero net dispersion): ω₁/f₁ + ω₂/f₂ = 0 (one convex, one concave!)."
        }
      ]
    },
    {
      "id": "phy-26",
      "name": "Wave Optics",
      "class": "12",
      "section": "Optics",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.9,
      "books": "NCERT -> HCV (Ch 17) -> DCP Optics -> PYQs",
      "strategy": "Nail YDSE thin-slab shift, single-slit diffraction minima vs maxima, and Malus's/Brewster's polarization laws.",
      "cards": [
        {
          "q": "YDSE fringe width (β), resultant intensity, and thin-slab shift?",
          "a": "β = λD/d; I = I₁ + I₂ + 2√(I₁I₂)cosφ (if I₁=I₂=I₀: 4I₀ cos²(φ/2)). Slab (t, μ) shifts fringes toward slab by Δy = (μ−1)t D/d.",
          "trap": "In medium of index μ, wavelength becomes λ/μ so fringe width shrinks to β/μ."
        },
        {
          "q": "Single-slit Fraunhofer Diffraction minima & central maximum width?",
          "a": "Minima: a sinθ = nλ (n = ±1, ±2...). Central maximum linear width = 2λD/a (double secondary maxima).",
          "trap": "Confusing YDSE maxima (d sinθ = nλ) with Single-Slit Diffraction MINIMA (a sinθ = nλ)!"
        },
        {
          "q": "Malus's Law & Brewster's Law of Polarization?",
          "a": "Malus: I = I₀ cos²θ. Brewster: tanθ_p = n₂/n₁ (reflected ⊥ refracted).",
          "trap": "Unpolarized light passing through the FIRST polarizer drops to I₀/2 before applying cos²θ."
        },
        {
          "q": "Fringe visibility, I_max/I_min ratio, and angular fringe width in YDSE?",
          "a": "I_max/I_min = [(√I₁ + √I₂)/(√I₁ − √I₂)]² = [(A₁+A₂)/(A₁−A₂)]². Angular fringe width θ = β/D = λ/d (independent of screen distance D!).",
          "trap": "For a single slit of width w₁ vs w₂, intensity I ∝ slit width w (so A ∝ √w, NOT w!)."
        },
        {
          "q": "YDSE with white light & oblique incidence (angle α)?",
          "a": "White light: central fringe is WHITE, flanked by a few colored fringes (violet closest, red farthest), then uniform white illumination. Oblique incidence: central max shifts to path diff d sinα = d sinθ (θ = α).",
          "trap": "Missing wavelengths at position y on screen satisfy (2n−1)λ/2 = yd/D (destructive interference condition)."
        },
        {
          "q": "Fresnel distance Z_F & Single-slit secondary maxima positions?",
          "a": "Fresnel distance Z_F = a²/λ (distance where diffraction spread equals slit width a; ray optics valid for z ≪ Z_F). Secondary maxima: a sinθ ≈ (2n+1)λ/2 (n = 1, 2…; intensity drops rapidly ~1/22, 1/62 of central).",
          "trap": "Linear width of central maximum = 2λD/a (TWICE the width λD/a of every secondary maximum)."
        },
        {
          "q": "Polarization by reflection (Brewster's Law) & scattering?",
          "a": "At Brewster angle tanθ_p = n₂/n₁, reflected ray is 100% plane polarized ⊥ to plane of incidence, and θ_p + r = 90° (reflected ⊥ refracted). Rayleigh scattering intensity I ∝ 1/λ⁴ (blue sky!).",
          "trap": "At Brewster angle, the REFRACTED ray is only partially polarized, NOT completely unpolarized or 100% polarized."
        }
      ]
    },
    {
      "id": "phy-27",
      "name": "Dual Nature of Radiation & Matter",
      "class": "12",
      "section": "Modern Physics",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.8,
      "books": "NCERT -> HCV (Ch 42) -> PYQs",
      "strategy": "Super high-ROI formula chapter; memorize hc = 12400 eV·Å and de Broglie shortcuts.",
      "cards": [
        {
          "q": "Einstein's Photoelectric Equation & stopping potential V₀?",
          "a": "K_max = eV₀ = hν − φ₀ = hc/λ − φ₀ (use hc ≈ 12400 eV·Å or 1240 eV·nm).",
          "trap": "Increasing intensity increases photocurrent ONLY; K_max and V₀ depend solely on frequency ν."
        },
        {
          "q": "de Broglie wavelength λ for particle accelerated through potential V?",
          "a": "λ = h/p = h/√(2mK) = h/√(2mqV). For electron: λ ≈ 12.27 / √V Å.",
          "trap": "Forgetting to convert eV to Joules when using SI h = 6.626×10⁻³⁴ J·s."
        },
        {
          "q": "Photons emitted per second by a source of power P and wavelength λ?",
          "a": "dn/dt = P / (hc/λ) = Pλ / (hc).",
          "trap": "Using total power instead of effective power when quantum efficiency η < 100% is specified."
        },
        {
          "q": "Photoelectric current vs anode potential & vs frequency graphs?",
          "a": "Higher intensity (same ν): higher saturation current, SAME stopping potential V₀. Higher frequency (same intensity): MORE negative V₀ (eV₀ = hν − φ₀), slightly lower saturation current (fewer photons per watt!).",
          "trap": "Slope of V₀ vs ν graph is ALWAYS h/e (universal constant, independent of metal!); y-intercept is −φ₀/e."
        },
        {
          "q": "Radiation force on flat surface vs sphere of radius R (intensity I)?",
          "a": "Flat normal: F = IA/c (absorbing), F = 2IA/c (reflecting). At incidence angle θ: F_normal = (IA/c)(1+r)cos²θ. Sphere (absorbing OR perfectly reflecting!): F = I(πR²)/c!",
          "trap": "Surprisingly, a perfectly reflecting sphere experiences the EXACT same radiation force I(πR²)/c as an absorbing sphere!"
        },
        {
          "q": "de Broglie wavelength of proton, α-particle, and thermal neutron/gas molecule?",
          "a": "λ = h/√(2mqV): for same V, λ_p/λ_α = √8 = 2√2; λ_e/λ_p ≈ 42.8. Thermal particle at temp T (K): λ = h / √(3 m k_B T) (approx 30.8/√T Å for thermal neutron).",
          "trap": "For a charged particle in uniform magnetic field B, λ = h/(qBR) since p = qBR."
        },
        {
          "q": "Photon momentum & energy-wavelength conversions?",
          "a": "E = hν = hc/λ; p = E/c = h/λ. Rest mass of photon = 0. Useful constants: hc = 12400 eV·Å = 1240 eV·nm.",
          "trap": "Using E = ½mv² for a photon is invalid — photons always obey E = pc."
        }
      ]
    },
    {
      "id": "phy-28",
      "name": "Atomic Physics & X-Rays",
      "class": "12",
      "section": "Modern Physics",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.0,
      "books": "NCERT -> HCV (Ch 43–44) -> PYQs",
      "strategy": "Memorize Bohr scaling laws (r, v, E, T) and spectral series; X-rays & Moseley's Law are crucial for JEE Advanced.",
      "cards": [
        {
          "q": "Bohr model radius, speed, energy, and transition lines for hydrogen-like atom (Z)?",
          "a": "r_n = 0.529 (n²/Z) Å; v_n = 2.18×10⁶ (Z/n) m/s; E_n = −13.6 (Z²/n²) eV. Max emission lines from n: n(n−1)/2.",
          "trap": "For a SINGLE atom in level n, max photons emitted in one cascade is (n−1), NOT n(n−1)/2."
        },
        {
          "q": "Rydberg formula & spectral series of Hydrogen?",
          "a": "1/λ = R Z² (1/n₁² − 1/n₂²), R ≈ 1.097×10⁷ m⁻¹. Lyman (1, UV), Balmer (2, Vis), Paschen (3, IR), Brackett (4), Pfund (5).",
          "trap": "Series limit (shortest λ) is n₂ = ∞; first line (longest λ) is n₂ = n₁ + 1."
        },
        {
          "q": "X-ray cutoff wavelength & Moseley's Law [Adv Key]?",
          "a": "λ_min = hc/(eV) ≈ 12400/V Å (depends ONLY on voltage V). Moseley: √ν = a(Z − b) (b=1 for K_α).",
          "trap": "Characteristic X-ray λ depends ONLY on target Z, whereas λ_min depends ONLY on voltage V."
        },
        {
          "q": "Rutherford distance of closest approach (r₀) & impact parameter (b)?",
          "a": "Head-on α-particle (charge 2e, KE = K) hitting nucleus (Ze): r₀ = k(2e)(Ze)/K = 2kZe²/K. Impact parameter b = [kZe² cot(θ/2)] / K.",
          "trap": "For head-on collision (θ = 180°), cot(90°) = 0 → b = 0; smaller b gives larger scattering angle θ."
        },
        {
          "q": "Bohr model scaling laws for T, f, current I, and magnetic field B at nucleus?",
          "a": "r ∝ n²/Z; v ∝ Z/n; T = 2πr/v ∝ n³/Z²; f ∝ Z²/n³; Current I = ef ∝ Z²/n³; Magnetic field at center B = μ₀I/(2r) ∝ Z³/n⁵!",
          "trap": "B_center ∝ Z³/n⁵ is a favorite JEE Main ratio question — derive from I/r ∝ (Z²/n³)/(n²/Z)."
        },
        {
          "q": "Recoil speed of an emitting H-atom & Excitation vs Ionization potential?",
          "a": "Momentum conservation: M v_recoil = ΔE/c → recoil KE = (ΔE)²/(2Mc²). First excitation potential of H = 10.2 V (n=1→2); Ionization potential = 13.6 V (n=1→∞).",
          "trap": "In a head-on collision of an electron/neutron with stationary H-atom, max energy available for excitation is reduced-mass KE: ½ μ v² (for H–H collision, only ½ of incident KE is available → needs 20.4 eV!)."
        },
        {
          "q": "Continuous vs Characteristic X-ray spectrum?",
          "a": "Continuous (Bremsstrahlung): smooth curve starting at λ_min = 12400/V Å. Characteristic (K_α, K_β spikes): sharp peaks at wavelengths fixed ONLY by target Z (K_α: n=2→1; K_β: n=3→1).",
          "trap": "Increasing filament current raises X-ray INTENSITY only (λ_min unchanged); increasing tube voltage lowers λ_min AND raises intensity."
        }
      ]
    },
    {
      "id": "phy-29",
      "name": "Nuclear Physics & Radioactivity",
      "class": "12",
      "section": "Modern Physics",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.6,
      "books": "NCERT -> HCV (Ch 46) -> PYQs",
      "strategy": "Q-value & binding energy are in both Main & Adv; Radioactive Decay Law (N = N₀e⁻λt) is Advanced-only.",
      "cards": [
        {
          "q": "Nuclear radius, density, and Q-value of a nuclear reaction?",
          "a": "R = R₀ A^(1/3) (R₀ ≈ 1.2 fm); density is constant (~2.3×10¹⁷ kg/m³). Q = (m_R − m_P)c² = BE_products − BE_reactants.",
          "trap": "Reversing BE subtraction: Q = BE_products − BE_reactants (opposite of mass defect m_R − m_P!)."
        },
        {
          "q": "Radioactive decay law, half-life, mean life & parallel decay [Adv Key]?",
          "a": "N = N₀ e^(−λt); A = λN; t_1/2 = 0.693/λ; τ_mean = 1/λ. Parallel paths: λ_eff = λ₁ + λ₂.",
          "trap": "In parallel decay, 1/T_eff = 1/T₁ + 1/T₂ (half-lives combine like parallel resistors!)."
        },
        {
          "q": "Mass & atomic number changes in α, β⁻, β⁺, and γ decays?",
          "a": "α: (A−4, Z−2); β⁻: (A, Z+1) + ν̄; β⁺: (A, Z−1) + ν; γ: (A, Z) unchanged.",
          "trap": "In β⁺ decay with atomic masses, subtract 2m_e: Q = [m_atom(X) − m_atom(Y) − 2m_e]c²."
        },
        {
          "q": "Binding Energy per Nucleon (BE/A) curve & Fe-56 peak?",
          "a": "BE/A rises sharply for light nuclei (peaks at He-4, C-12, O-16), reaches maximum ~8.8 MeV at Fe-56 (A≈56), and slowly drops to ~7.6 MeV for U-238.",
          "trap": "Both FUSION of light nuclei and FISSION of heavy nuclei move products toward Fe-56, INCREASING total BE and releasing energy!"
        },
        {
          "q": "Properties of Strong Nuclear Force?",
          "a": "Short-range (~1–2 fm, zero beyond ~3 fm), charge-independent (n–n ≈ p–p ≈ n–p), spin-dependent, saturated (interacts only with nearest neighbors), strongly repulsive below ~0.8 fm.",
          "trap": "Because nuclear force saturates, BE/A is roughly constant (~8 MeV) for A = 30 to 170 rather than growing as A."
        },
        {
          "q": "Mass-energy equivalence (1 u), U-235 Fission, and p-p Fusion energy?",
          "a": "1 u = 931.5 MeV/c². One U-235 fission releases ~200 MeV. Solar p-p cycle (4 ¹H → ⁴He + 2e⁺ + 2ν) releases ~26.7 MeV (much higher energy PER KG than fission!).",
          "trap": "Pair production (γ → e⁻ + e⁺) requires minimum photon energy 2m_e c² = 1.022 MeV near a heavy nucleus (to conserve momentum)."
        },
        {
          "q": "Activity units (Bq, Ci, Rd) & fraction remaining after n half-lives?",
          "a": "1 Bq = 1 decay/s; 1 Ci = 3.7×10¹⁰ Bq; 1 Rd = 10⁶ Bq. After t = n·T_1/2: N/N₀ = (1/2)ⁿ; fraction decayed = 1 − (1/2)ⁿ.",
          "trap": "Mean life τ = 1/λ = 1.44 T_1/2 — after one mean life, 37% (1/e) remains and 63% has decayed."
        }
      ]
    },
    {
      "id": "phy-30",
      "name": "Semiconductors, Logic Gates & Experimental Skills",
      "class": "12",
      "section": "Electronics & Labs",
      "scope": "Main Only",
      "priority": "High",
      "weightage": 5.5,
      "books": "NCERT Class 12 Ch 14 -> Lab Manual -> JEE Main PYQs",
      "strategy": "100% JEE Main goldmine (~4.1% Semiconductors + ~1.4% Experimental Skills); not in JEE Advanced.",
      "cards": [
        {
          "q": "Mass-action law for semiconductors & Zener diode voltage regulator?",
          "a": "n_e · n_h = n_i². Zener in breakdown keeps V_out = V_Z; I_series = (V_in − V_Z)/R_s = I_Z + I_L.",
          "trap": "Always check if open-circuit voltage V_in·R_L/(R_s+R_L) ≥ V_Z first — if not, Zener does NOT break down (I_Z = 0)!"
        },
        {
          "q": "De Morgan's Theorems & Universal Logic Gates?",
          "a": "(A + B)' = A' · B'; (A · B)' = A' + B'. Universal gates: NAND and NOR. XOR: Y = A'B + AB'.",
          "trap": "A single NAND or NOR with tied inputs acts as a NOT gate."
        },
        {
          "q": "Key JEE Main Experimental Skills formulas (Meter bridge, Resonance tube)?",
          "a": "Meter bridge: R/S = l/(100−l). Resonance tube: v = 2f(l₂ − l₁) (eliminates end correction e = (l₂−3l₁)/2!).",
          "trap": "Using v = 4fl₁ directly ignores end correction; always use 2f(l₂ − l₁) when two lengths are given."
        },
        {
          "q": "Intrinsic vs n-type & p-type semiconductors + Forward/Reverse Bias depletion layer?",
          "a": "n-type: pentavalent donor (P, As, Sb), n_e ≫ n_h, donor level just below CB. p-type: trivalent acceptor (B, Al, In), n_h ≫ n_e, acceptor level just above VB. Forward bias: narrows depletion width & lowers barrier. Reverse bias: widens depletion layer.",
          "trap": "Both n-type and p-type semiconductors are ELECTRICALLY NEUTRAL overall (fixed donor/acceptor ions balance free carriers)!"
        },
        {
          "q": "Half-wave vs Full-wave Rectifier output ripple frequency & efficiency?",
          "a": "Input AC freq f: Half-wave output ripple freq = f (max η = 40.6%). Full-wave output ripple freq = 2f (max η = 81.2%).",
          "trap": "Forgetting the 2f ripple frequency for a full-wave rectifier (e.g., 50 Hz input → 100 Hz output ripple)."
        },
        {
          "q": "LED, Photodiode, and Solar Cell biasing & I–V operating quadrant?",
          "a": "LED: FORWARD biased (Q1, heavily doped direct-bandgap GaAsP). Photodiode: REVERSE biased (Q3, fractional change in minority current is huge!). Solar cell: NO external bias (Q4, generates EMF).",
          "trap": "Photodiode is operated in REVERSE bias because fractional change in reverse saturation current upon illumination is vastly easier to detect than in forward bias!"
        },
        {
          "q": "ALL 7 Logic Gates & Key Experimental Skills (u-v, Searle's, Prism, Sonometer)?",
          "a": "Gates: NOT(A'), AND(AB), OR(A+B), NAND((AB)'), NOR((A+B)'), XOR(A'B+AB'), XNOR(AB+A'B'). Lab: Searle's Y = MgL/(πr²l); Prism n = sin[(A+δ_m)/2]/sin(A/2); Glass slab n = real/apparent depth; Concave mirror/convex lens 1/v ± 1/u = 1/f.",
          "trap": "In Ohm's law / diode I–V lab, dynamic resistance r_d = ΔV/ΔI (slope inverse) differs from static resistance V/I!"
        }
      ]
    }
  ]
});
