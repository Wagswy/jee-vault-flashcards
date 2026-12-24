// JEE Vault — Mathematics Complete Data Module (8 Books, 28 Chapters, 196 Flashcards)
window.JEE_DATA = window.JEE_DATA || [];
window.JEE_DATA.push({
  "subject": "Mathematics",
  "books": [
    {
      "id": "math-ncert",
      "title": "NCERT Mathematics (Class 11 & 12) + Exemplar",
      "author": "NCERT",
      "subject": "Mathematics",
      "branch": "All Mathematics",
      "level": "Foundation / Main",
      "bestFor": "Concept baseline, standard definitions, Sets/Relations, Statistics, Matrices, Vector & 3D basics.",
      "shines": "Sets & Relations, Statistics, Matrices & Determinants, Vector Basics, 3D Basics, Bayes' Probability.",
      "trap": "Far too light on multi-concept speed drills; insufficient alone even for 98 percentile in JEE Main Maths."
    },
    {
      "id": "math-cengage",
      "title": "Cengage JEE Mathematics (5-Vol Series)",
      "author": "G. Tewani",
      "subject": "Mathematics",
      "branch": "All Mathematics",
      "level": "Main + Adv",
      "bestFor": "Self-study theory + huge graded illustration bank (solved examples -> single/multi-correct -> integer).",
      "shines": "Algebra (Quadratics, Complex, P&C, Binomial, Sequences), Vectors & 3D Geometry, Calculus.",
      "trap": "Extremely voluminous; never solve every repetitive back-exercise question — prioritize illustrations + selected exercises."
    },
    {
      "id": "math-arihant",
      "title": "Skills in Mathematics (7-Vol + Play with Graphs)",
      "author": "Amit M. Agarwal & S.K. Goyal (Arihant)",
      "subject": "Mathematics",
      "branch": "All Mathematics",
      "level": "Main + Adv",
      "bestFor": "Crisp topic-wise theory, structured exercises, and unbeatable visual intuition via Play with Graphs.",
      "shines": "Coordinate Geometry (S.K. Goyal), Differential & Integral Calculus (Amit M. Agarwal), Functions & Graphs.",
      "trap": "Don't run full Cengage AND full Arihant in parallel — pick ONE main series and finish it thoroughly."
    },
    {
      "id": "math-blackbook",
      "title": "Advanced Problems in Mathematics ('Black Book')",
      "author": "Vikas Gupta & Pankaj Joshi",
      "subject": "Mathematics",
      "branch": "All Mathematics",
      "level": "Advanced Rank-Booster",
      "bestFor": "Original, non-recycled high-difficulty problems testing multi-concept synthesis under JEE Advanced framing.",
      "shines": "Matrices & Determinants, Definite Integration, Complex Numbers, Conics, Probability, P&C.",
      "trap": "Zero theory and brutally hard for beginners; touch ONLY after completing fundamentals and PYQs."
    },
    {
      "id": "math-sameer",
      "title": "1000 Challenging Problems in Calculus (Graded)",
      "author": "Sameer Bansal",
      "subject": "Mathematics",
      "branch": "Calculus",
      "level": "Advanced Rank-Booster",
      "bestFor": "Premium graphical and analytical reasoning in Functions, LCD, AOD, Definite Integration, and Differential Equations.",
      "shines": "Functions, Limits/Continuity, AOD, Definite Integration, Area Under Curves, Differential Equations.",
      "trap": "Assumes solid prior theory; focuses on analytical tricks rather than routine JEE Main speed drills."
    },
    {
      "id": "math-dasgupta",
      "title": "Problems Plus in IIT Mathematics",
      "author": "A. Das Gupta",
      "subject": "Mathematics",
      "branch": "All Mathematics",
      "level": "Advanced Rank-Booster",
      "bestFor": "Classic subjective + objective multi-step proof stamina and deep algebraic/geometric manipulation.",
      "shines": "Complex Numbers, Quadratics, Conic Sections, Definite Integration, Differential Equations.",
      "trap": "Minimal theory and includes pre-2024 deleted subtopics; use selectively for weak Advanced chapters."
    },
    {
      "id": "math-loney",
      "title": "Plane Trigonometry & Elements of Coordinate Geometry",
      "author": "S.L. Loney",
      "subject": "Mathematics",
      "branch": "Trigonometry & Coordinate Geometry",
      "level": "Foundation / Main",
      "bestFor": "Classical geometric/trigonometric derivations and rock-solid proof intuition.",
      "shines": "Straight Lines, Circles, Conics (geometric proofs), Trig Identities & Equations.",
      "trap": "Narrow scope and heavy Solution of Triangles (deleted from Adv 2023) — skip off-syllabus proofs."
    },
    {
      "id": "math-pyq",
      "title": "Official Chapter-wise PYQs (Main 2019–26 & Adv 2005–26)",
      "author": "NTA / IITs",
      "subject": "Mathematics",
      "branch": "All Mathematics",
      "level": "Main + Adv",
      "bestFor": "Calibrating to NTA's lengthy calculation style in JEE Main Maths and multi-concept elegance in JEE Advanced.",
      "shines": "3D Geometry, Matrices, Definite Integration, Sequence & Series, Binomial, Probability, Complex Numbers.",
      "trap": "Pre-2024 Main PYQs include deleted topics (Math Reasoning, PMI, Planes in 3D, Tangents in Conics) — filter carefully for Main."
    }
  ],
  "chapters": [
    {
      "id": "math-01",
      "name": "Sets & Relations",
      "class": "11",
      "section": "Algebra",
      "scope": "Both",
      "priority": "Low",
      "weightage": 1.5,
      "books": "NCERT -> PYQs (2021–26) -> Cengage (selective)",
      "strategy": "Pure scoring, low calculation time; memorize relation counting formulas and equivalence classes.",
      "cards": [
        {
          "q": "Number of reflexive, symmetric, and equivalence relations on a set of size n?",
          "a": "Reflexive: 2^(n²−n). Symmetric: 2^(n(n+1)/2). Equivalence: Bell number Bₙ (B₁=1, B₂=2, B₃=5, B₄=15, B₅=52).",
          "trap": "Antisymmetric relations count is 2ⁿ · 3^(n(n−1)/2), NOT 2^(n²−n)."
        },
        {
          "q": "Vacuous truth for empty relation ∅ & singleton {(a,a)}?",
          "a": "Empty relation ∅ is vacuously SYMMETRIC and TRANSITIVE (never reflexive for n ≥ 1). Identity relation is reflexive, symmetric, antisymmetric, and transitive.",
          "trap": "Forgetting to check transitivity vacuously when no (a,b),(b,c) chain exists."
        },
        {
          "q": "Inclusion–Exclusion for 3 sets & 'exactly two' formula?",
          "a": "n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C). Exactly two = Σn(A∩B) − 3n(A∩B∩C).",
          "trap": "Writing −n(A∩B∩C) instead of −3n(A∩B∩C) for 'exactly two'."
        },
        {
          "q": "Power set size, proper subsets, and De Morgan's + Symmetric Difference (AΔB)?",
          "a": "|P(A)| = 2ⁿ; proper subsets = 2ⁿ−1; non-empty proper = 2ⁿ−2. AΔB = (A−B)∪(B−A); n(AΔB) = n(A)+n(B)−2n(A∩B).",
          "trap": "∅ ∈ P(A) and {∅} ⊆ P(A) are BOTH true; A∩(BΔC) = (A∩B)Δ(A∩C), NOT union over Δ."
        },
        {
          "q": "Exact counts of Antisymmetric, Reflexive+Symmetric, and Transitive relations (small n)?",
          "a": "Antisymmetric = 2ⁿ·3^(n(n−1)/2); Refl+Sym = 2^(n(n−1)/2). Transitive has NO closed formula: n=1→2, n=2→13, n=3→171.",
          "trap": "Never use 2^(n(n−1)/2) for transitive relations — count minimum missing pairs directly on small sets!"
        },
        {
          "q": "Equivalence classes partition & Partial Order (POSET) definition?",
          "a": "Equivalence classes are disjoint non-empty subsets whose union is A. POSET = Reflexive + Antisymmetric + Transitive (n=1→1, n=2→3, n=3→19).",
          "trap": "Identity relation {(a,a)} is simultaneously symmetric, antisymmetric, equivalence, AND partial order."
        },
        {
          "q": "Number of relations from set A (|A|=m) to set B (|B|=n) & domain/range?",
          "a": "Total relations = 2^(mn). Non-empty relations = 2^(mn) − 1. Inverse R⁻¹ swaps every (a,b) → (b,a).",
          "trap": "When testing equivalence on Z×Z or R×R, check (0,0) or denominator = 0 edge cases carefully!"
        }
      ]
    },
    {
      "id": "math-02",
      "name": "Functions & Graphs",
      "class": "12",
      "section": "Algebra",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.5,
      "books": "Play with Graphs -> Cengage/Arihant -> Sameer Bansal -> PYQs",
      "strategy": "Gateway to all Calculus; master domain/range, bijectivity, functional equations, and periodicity.",
      "cards": [
        {
          "q": "Number of onto (surjective) functions from A (|A|=m) to B (|B|=n), m ≥ n?",
          "a": "Σ_{r=0}^{n} (−1)ʳ C(n,r) (n−r)ᵐ. Total functions = nᵐ. One-one (m ≤ n) = P(n,m).",
          "trap": "If m < n, onto count = 0; if m > n, one-one count = 0."
        },
        {
          "q": "Standard continuous Cauchy functional equations?",
          "a": "f(x+y)=f(x)+f(y) -> cx; f(xy)=f(x)+f(y) -> c ln x; f(x+y)=f(x)f(y) -> aˣ; f(xy)=f(x)f(y) -> xᵏ (or 0).",
          "trap": "Always test constant solution f(x) = 0 and check domain (x > 0 for ln x)."
        },
        {
          "q": "Period of f(ax+b) and LCM rule for g(x) + h(x)?",
          "a": "Period of f(ax+b) is T/|a|. LCM(p/q, r/s) = LCM(p,r)/HCF(q,s).",
          "trap": "LCM gives A period, NOT always the fundamental period (e.g. |sin x| + |cos x| has fundamental period π/2, not π!)."
        },
        {
          "q": "Combined domain checklist for √f, logₐ(f), sin⁻¹(f), 1/f, and f(x)^g(x)?",
          "a": "√f: f≥0; logₐ(f): f>0, a>0, a≠1; sin⁻¹/cos⁻¹(f): −1≤f≤1; 1/f: f≠0; f^g (non-const g): f>0.",
          "trap": "Compute domain BEFORE simplifying algebraically (e.g. √(x²) = |x|, never x; ln(x²) = 2ln|x|)."
        },
        {
          "q": "Range of rational quadratic y = (a₁x²+b₁x+c₁)/(a₂x²+b₂x+c₂)?",
          "a": "Cross-multiply into quadratic in x and set D ≥ 0; check leading coeff = 0 separately!",
          "trap": "Cancel any common linear factor FIRST and exclude the removable hole's y-value from the range."
        },
        {
          "q": "Graphical transformations: f(|x|), |f(x)|, |y| = f(x), and f(x ± a)?",
          "a": "f(|x|): delete x<0, mirror x≥0 across y-axis. |f(x)|: reflect y<0 across x-axis. |y|=f(x): delete f<0, mirror f≥0 across x-axis.",
          "trap": "f(x+a) shifts LEFT by a; f(x−a) shifts RIGHT by a."
        },
        {
          "q": "GIF [x], Fractional part {x} = x−[x], and Hermite's Identity?",
          "a": "[x]+[−x] = 0 (x∈ℤ) else −1; {x}+{−x} = 0 (x∈ℤ) else 1. Hermite: Σ_{k=0}^{n−1} [x + k/n] = [nx] ∀x∈ℝ.",
          "trap": "Never assume [x+y] = [x]+[y] — it equals [x]+[y] OR [x]+[y]+1."
        }
      ]
    },
    {
      "id": "math-03",
      "name": "Logarithms & Basic Inequalities",
      "class": "11",
      "section": "Algebra",
      "scope": "Both",
      "priority": "Low",
      "weightage": 0.8,
      "books": "NCERT -> Cengage Algebra Ch 1 -> PYQs",
      "strategy": "Embedded across Calculus & Algebra; nail log base restrictions and wavy-curve sign charts.",
      "cards": [
        {
          "q": "Domain & inequality-flip rule for logₐ(f(x)) > logₐ(g(x))?",
          "a": "Domain: a > 0, a ≠ 1, f(x) > 0, g(x) > 0. If a > 1: f(x) > g(x). If 0 < a < 1: FLIP sign to f(x) < g(x).",
          "trap": "Forgetting to intersect the inequality solution with f(x) > 0 and g(x) > 0."
        },
        {
          "q": "Key power-log swap identity & log(x²)?",
          "a": "a^(log_b c) = c^(log_b a). Base change: logₐ b = (log_c b)/(log_c a).",
          "trap": "Writing log(x²) = 2 log x instead of 2 log|x| when x < 0 is in domain."
        },
        {
          "q": "Wavy Curve method for P(x)/Q(x) ≥ 0?",
          "a": "Make leading coeffs positive; flip sign across odd-multiplicity roots, keep sign across even-multiplicity roots.",
          "trap": "Denominator roots are ALWAYS excluded (open circle) even for ≥ or ≤; check isolated even-multiplicity numerator roots!"
        },
        {
          "q": "Modulus triangle inequality & exact equality conditions?",
          "a": "||a|−|b|| ≤ |a±b| ≤ |a|+|b|. |a+b| = |a|+|b| ⇔ ab ≥ 0; |a−b| = |a|+|b| ⇔ ab ≤ 0.",
          "trap": "Use geometric distance interpretation for |x−a| + |x−b| = k: min value is |b−a| for ALL x ∈ [a, b]!"
        },
        {
          "q": "Minimizing Σ |x − aᵢ| for ordered real numbers a₁ ≤ a₂ ≤ … ≤ aₙ?",
          "a": "Minimized at the MEDIAN: x = a_{(n+1)/2} (odd n) or ANY x ∈ [a_{n/2}, a_{n/2+1}] (even n).",
          "trap": "For |x−a| − |x−b| = b−a (a < b), the solution is the entire ray [b, ∞), not a single point!"
        },
        {
          "q": "Irrational inequalities √f(x) > g(x) and √f(x) < g(x) exact splits?",
          "a": "√f > g ⇔ (g < 0 ∧ f ≥ 0) OR (g ≥ 0 ∧ f > g²). √f < g ⇔ g > 0 ∧ f ≥ 0 ∧ f < g².",
          "trap": "Never square both sides before checking sign of g(x) — squaring when g < 0 drops valid solutions!"
        },
        {
          "q": "Cauchy–Schwarz Inequality (works for ALL real numbers, even negative!)?",
          "a": "(Σ aᵢ²)(Σ bᵢ²) ≥ (Σ aᵢbᵢ)², equality iff aᵢ/bᵢ = constant.",
          "trap": "Unlike AM–GM (which needs aᵢ > 0), Cauchy–Schwarz holds for negative reals too!"
        }
      ]
    },
    {
      "id": "math-04",
      "name": "Quadratic Equations",
      "class": "11",
      "section": "Algebra",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.3,
      "books": "Cengage Algebra -> Black Book (sel) -> PYQs",
      "strategy": "Master Location of Roots, Common Root conditions, and Newton's Sum recurrence for high powers.",
      "cards": [
        {
          "q": "Conditions for both roots of ax²+bx+c=0 (a>0) to lie strictly in (k₁, k₂)?",
          "a": "(1) D ≥ 0, (2) k₁ < −b/(2a) < k₂, (3) f(k₁) > 0 and f(k₂) > 0.",
          "trap": "For 'exactly one root in (k₁, k₂)', simply check f(k₁)f(k₂) < 0 (plus boundary cases f(k₁)=0 or f(k₂)=0)."
        },
        {
          "q": "Common root condition for a₁x²+b₁x+c₁=0 and a₂x²+b₂x+c₂=0?",
          "a": "One common root: (c₁a₂ − c₂a₁)² = (a₁b₂ − a₂b₁)(b₁c₂ − b₂c₁). Both common: a₁/a₂ = b₁/b₂ = c₁/c₂.",
          "trap": "If coefficients are REAL and one quadratic has D < 0 (complex roots), one common root forces BOTH roots to be common."
        },
        {
          "q": "Newton's Sum recurrence for Sₙ = αⁿ + βⁿ?",
          "a": "a Sₙ + b Sₙ₋₁ + c Sₙ₋₂ = 0 (n ≥ 2), with S₀ = 2 and S₁ = −b/a.",
          "trap": "Never expand α⁷ + β⁷ binomially when Newton's recurrence solves it in 3 lines."
        },
        {
          "q": "Sign of ax²+bx+c for all x∈ℝ & Max/Min vertex value?",
          "a": "f(x) > 0 ∀x∈ℝ ⇔ a > 0 ∧ D < 0; f(x) < 0 ∀x∈ℝ ⇔ a < 0 ∧ D < 0. Vertex value = −D/(4a) at x = −b/(2a).",
          "trap": "If parameter multiplies x², ALWAYS check the degenerate linear case a = 0 separately!"
        },
        {
          "q": "Transformation of roots shortcuts (1/α, −α, α+k, kα, α²)?",
          "a": "Replace x by: 1/x (for 1/α), −x (for −α), x−k (for α+k), x/k (for kα), √x (for α²).",
          "trap": "For 1/α, verify constant term c ≠ 0 so 0 is not a root."
        },
        {
          "q": "Vieta's formulas for Cubic (ax³+bx²+cx+d=0) & Quartic?",
          "a": "Cubic: Σα = −b/a, Σαβ = c/a, αβγ = −d/a. Quartic: −b/a, +c/a, −d/a, +e/a.",
          "trap": "If a power is missing (e.g. no x² term), its corresponding symmetric sum is ZERO, not skipped!"
        },
        {
          "q": "Condition for ax²+2hxy+by²+2gx+2fy+c = 0 to factor into two linear factors?",
          "a": "Δ = abc + 2fgh − af² − bg² − ch² = 0 (plus h² ≥ ab for real lines).",
          "trap": "Δ = 0 alone can give two imaginary lines meeting at a real point (e.g. x² + y² = 0)."
        }
      ]
    },
    {
      "id": "math-05",
      "name": "Complex Numbers",
      "class": "11",
      "section": "Algebra",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.8,
      "books": "Cengage Algebra -> A. Das Gupta -> Black Book -> PYQs",
      "strategy": "Top-3 JEE Advanced chapter (~6.5% Adv); always visualize loci in the Argand plane first. (Triangle inequality emphasized in Adv.)",
      "cards": [
        {
          "q": "Rotation Theorem (Coni's Formula) in Argand plane?",
          "a": "(z₃ − z₁)/(z₂ − z₁) = |(z₃ − z₁)/(z₂ − z₁)| · e^(iθ), where θ is counterclockwise angle from ray z₁→z₂ to z₁→z₃.",
          "trap": "Swapping numerator and denominator negates θ."
        },
        {
          "q": "Cube roots of unity (1, ω, ω²) & Apollonius circle locus?",
          "a": "1 + ω + ω² = 0, ω³ = 1, ω² = ω̄. |z − z₁| = |z − z₂| is perpendicular bisector; |(z−z₁)/(z−z₂)| = k ≠ 1 is a CIRCLE.",
          "trap": "Arg(z₁z₂) ≠ Arg(z₁) + Arg(z₂) in general — adjust by ±2π to stay in principal interval (−π, π]."
        },
        {
          "q": "Triangle Inequality [Adv Key] & Parallelogram Law?",
          "a": "||z₁| − |z₂|| ≤ |z₁ ± z₂| ≤ |z₁| + |z₂|. Parallelogram: |z₁+z₂|² + |z₁−z₂|² = 2(|z₁|² + |z₂|²).",
          "trap": "Equality |z₁+z₂| = |z₁|+|z₂| holds iff arg(z₁) = arg(z₂) (same ray from origin)."
        },
        {
          "q": "Euler form, De Moivre's Theorem & nth roots of unity?",
          "a": "z = r e^(iθ); (cosθ+i sinθ)ⁿ = cos(nθ)+i sin(nθ). Roots of zⁿ=1: sum = 0 (n≥2); product = (−1)^(n−1); Σ ωₖᵖ = n if n|p else 0.",
          "trap": "Sum of roots is 0, whereas sum of their MODULI is n."
        },
        {
          "q": "Equilateral triangle condition & Orthocentre in Argand plane?",
          "a": "Equilateral iff z₁²+z₂²+z₃² = z₁z₂+z₂z₃+z₃z₁. Centroid G = (z₁+z₂+z₃)/3. Orthocentre H = z₁+z₂+z₃ ONLY when circumcentre O = 0.",
          "trap": "z₁²+z₂²+z₃² = z₁z₂+z₂z₃+z₃z₁ holds for ANY origin; H = z₁+z₂+z₃ requires O = 0!"
        },
        {
          "q": "General Circle equation in Argand plane?",
          "a": "z z̄ + ā z + a z̄ + b = 0 (b ∈ ℝ) → center = −a, radius = √(|a|² − b) (requires |a|² > b).",
          "trap": "Coefficients of z and z̄ MUST be complex conjugates and b must be real."
        },
        {
          "q": "Locus of arg((z−z₁)/(z−z₂)) = θ (0 < θ < π) & Ellipse/Hyperbola loci?",
          "a": "0<θ<π/2: major arc; θ=π/2: semicircle; π/2<θ<π: minor arc; θ=π: segment z₁z₂. |z−z₁|+|z−z₂| = 2a is ellipse iff 2a > |z₁−z₂| (segment if equal!).",
          "trap": "arg((z−z₁)/(z−z₂)) = ±π/2 is the FULL circle minus z₁, z₂; single sign (+π/2) is ONLY one semicircle!"
        }
      ]
    },
    {
      "id": "math-06",
      "name": "Sequence & Series",
      "class": "11",
      "section": "Algebra",
      "scope": "Both",
      "priority": "High",
      "weightage": 6.2,
      "books": "NCERT -> Cengage Algebra -> PYQs",
      "strategy": "#1 Rising JEE Main Maths chapter (~2.2 Qs/paper, 61% easy); master Telescoping (Vₙ) and AM–GM inequalities.",
      "cards": [
        {
          "q": "AM–GM–HM Inequality for positive reals a₁,…,aₙ > 0?",
          "a": "(Σaᵢ)/n ≥ (∏aᵢ)^(1/n) ≥ n/(Σ1/aᵢ), equality iff all aᵢ are equal.",
          "trap": "Strictly requires aᵢ > 0; verify that the equality point actually lies inside the given domain!"
        },
        {
          "q": "Telescoping method (Vₙ) for 1/[k(k+d)] & infinite GP?",
          "a": "1/[k(k+d)] = (1/d)[1/k − 1/(k+d)]. Infinite GP: S_∞ = a/(1−r) strictly for |r| < 1.",
          "trap": "Always write out the first 3 and last 2 terms explicitly to avoid off-by-one surviving boundary terms."
        },
        {
          "q": "Standard power sums Σk, Σk², Σk³?",
          "a": "Σk = n(n+1)/2; Σk² = n(n+1)(2n+1)/6; Σk³ = [n(n+1)/2]².",
          "trap": "Check whether the summation starts at k = 0 or k = 1 before applying closed forms."
        },
        {
          "q": "Inserting n AMs, n GMs between a and b + AGP S − rS method?",
          "a": "n AMs: d = (b−a)/(n+1), sum = n(a+b)/2. n GMs: r = (b/a)^(1/(n+1)), product = (√ab)ⁿ. AGP S_∞ = a/(1−r) + dr/(1−r)² (|r|<1).",
          "trap": "Denominator is (n+1), NOT n, because there are n+2 total terms including a and b!"
        },
        {
          "q": "Weighted AM–GM shortcut for maximizing xᵃ yᵇ zᶜ given px + qy + rz = C?",
          "a": "Split px into a equal parts (px/a), qy into b equal parts (qy/b), rz into c equal parts (rz/c) and apply AM ≥ GM!",
          "trap": "Verify all variables are positive and that the equality point lies inside the allowed domain."
        },
        {
          "q": "Exponential & Logarithmic infinite series (for JEE Main series/limits PYQs)?",
          "a": "eˣ = Σ xⁿ/n!; ln(1+x) = x − x²/2 + x³/3 − … (−1 < x ≤ 1); Σ 1/(2n)! = (e+e⁻¹)/2; Σ 1/(2n+1)! = (e−e⁻¹)/2.",
          "trap": "ln(1+x) converges at x = +1 (= ln 2) but diverges at x = −1; never use for |x| > 1."
        },
        {
          "q": "Method of differences (when 1st or 2nd differences form AP/GP)?",
          "a": "If 1st diff is AP → Tₙ = an² + bn + c (quadratic). If 1st diff is GP (ratio r) → Tₙ = a·rⁿ + b.",
          "trap": "Find constants a, b, c by plugging n = 1, 2, 3 — much faster than summing step-by-step!"
        }
      ]
    },
    {
      "id": "math-07",
      "name": "Permutations & Combinations",
      "class": "11",
      "section": "Algebra",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.5,
      "books": "NCERT -> Cengage Algebra -> Black Book -> PYQs",
      "strategy": "75% of JEE Main P&C questions are Easy-scoring; memorize stars-and-bars, derangements, and grouping formulas.",
      "cards": [
        {
          "q": "Beggar's Method (n identical objects into r distinct boxes)?",
          "a": "Non-negative (xᵢ ≥ 0): C(n+r−1, r−1). Positive (xᵢ ≥ 1): C(n−1, r−1).",
          "trap": "For UPPER bounds (xᵢ ≤ k), use generating functions or Inclusion–Exclusion — never direct stars-and-bars."
        },
        {
          "q": "Derangement formula Dₙ (no item in its original spot)?",
          "a": "Dₙ = n![1 − 1/1! + 1/2! − 1/3! + … + (−1)ⁿ/n!]. Memorize: D₁=0, D₂=1, D₃=2, D₄=9, D₅=44.",
          "trap": "Circular permutations: (n−1)! (distinct orientations) vs (n−1)!/2 (necklace/garland)."
        },
        {
          "q": "Dividing 3n distinct objects into 3 equal groups (unlabeled vs labeled)?",
          "a": "Unlabeled equal groups: (3n)! / [(n!)³ · 3!]. Labeled groups (3 distinct people): (3n)! / (n!)³.",
          "trap": "Dividing by 3! when the groups ARE labeled (or forgetting to divide when unlabeled)."
        },
        {
          "q": "Number, Sum, and Product of Divisors of N = p₁^(a₁) p₂^(a₂)…pₖ^(aₖ)?",
          "a": "Count d(N) = ∏(aᵢ+1); Sum σ(N) = ∏(pᵢ^(aᵢ+1)−1)/(pᵢ−1); Product = N^(d(N)/2). Even divisors: use a₁ (not a₁+1) for prime 2.",
          "trap": "Unordered factor pairs of N: d(N)/2 (non-square) or (d(N)+1)/2 (perfect square)."
        },
        {
          "q": "Legendre's Formula (exponent of prime p in n!) & trailing zeros?",
          "a": "v_p(n!) = [n/p] + [n/p²] + [n/p³] + … Trailing zeros in n! = v₅(n!).",
          "trap": "For composite m = pᵃqᵇ (e.g. 12 = 2²·3), exponent is min(⌊v_p/a⌋, ⌊v_q/b⌋) — NEVER divide n by m directly!"
        },
        {
          "q": "Geometry P&C counts (diagonals, lines, triangles, parallelograms)?",
          "a": "Diagonals = n(n−3)/2. Lines (m collinear) = C(n,2)−C(m,2)+1. Triangles = C(n,3)−C(m,3). Parallelograms (m ∥ × n ∥) = C(m,2)C(n,2).",
          "trap": "Remember the +1 for straight lines (the collinear line itself!), but NO +1 for triangles."
        },
        {
          "q": "Dictionary rank of a word & Selection from identical + distinct items?",
          "a": "At least 1 from p identical A, q identical B, r distinct: (p+1)(q+1)2ʳ − 1. Dictionary rank: count smaller remaining letters at each slot, add +1 at the end.",
          "trap": "With repeated letters in dictionary rank, compute each distinct smaller letter's denominator factorials separately!"
        }
      ]
    },
    {
      "id": "math-08",
      "name": "Binomial Theorem",
      "class": "11",
      "section": "Algebra",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.8,
      "books": "NCERT -> Cengage Algebra -> PYQs",
      "strategy": "Consistent 1–2 scoring questions in JEE Main; nail general term, remainder trick, and multinomial coefficients.",
      "cards": [
        {
          "q": "General term, middle term & numerically greatest term in (x+y)ⁿ?",
          "a": "T_{r+1} = C(n,r) x^(n−r) yʳ. NGT: m = (n+1)|y/x|/(1+|y/x|); if integer -> Tₘ & Tₘ₊₁; else -> T_{⌊m⌋+1}.",
          "trap": "Even n has 1 middle term (T_{n/2+1}); odd n has 2 middle terms (T_{(n+1)/2} & T_{(n+3)/2})."
        },
        {
          "q": "Standard Binomial Coefficient sums [Adv Key]?",
          "a": "ΣC(n,r) = 2ⁿ; Σr C(n,r) = n·2^(n−1); ΣC(n,r)² = C(2n,n); Vandermonde: ΣC(m,r)C(n,k−r) = C(m+n,k).",
          "trap": "Check summation limits carefully — missing r = 0 shifts the sum by 1."
        },
        {
          "q": "Remainder trick & Multinomial coefficient?",
          "a": "Write aⁿ = (kd ± 1)ⁿ to get aⁿ mod d. Coeff of x₁^(n₁)…xₖ^(nₖ) in (x₁+…+xₖ)ⁿ is n!/(n₁!…nₖ!).",
          "trap": "If remainder comes out negative (e.g., −3 mod 17), add the divisor to report +14."
        },
        {
          "q": "Binomial expansion for negative/fractional index (1+x)ⁿ (|x| < 1)?",
          "a": "(1−x)⁻¹ = Σxʳ; (1+x)⁻¹ = Σ(−1)ʳxʳ; (1−x)⁻² = Σ(r+1)xʳ; (1−x)⁻³ = Σ C(r+2,2)xʳ; (1−x)⁻ᵐ = Σ C(m+r−1, r)xʳ.",
          "trap": "Valid STRICTLY for |x| < 1!"
        },
        {
          "q": "Sum of even vs odd binomial coefficients & differentiation/integration tricks?",
          "a": "Σ even = Σ odd = 2ⁿ⁻¹ (n ≥ 1). Differentiate (1+x)ⁿ for r·Cᵣ; integrate ∫₀ˣ (1+t)ⁿdt = [(1+x)ⁿ⁺¹−1]/(n+1) for Cᵣ/(r+1).",
          "trap": "When integrating from 0 to x, NEVER forget the −1/(n+1) lower-limit term!"
        },
        {
          "q": "Integer part & fractional part of (A + √B)ⁿ trick?",
          "a": "Let I + f = (A + √B)ⁿ and f' = (A − √B)ⁿ (where 0 < A − √B < 1). Then I + f + f' = EVEN integer → f + f' = 1 (or I + f − f' = even → f = f').",
          "trap": "Check sign of (A − √B)ⁿ carefully when n is ODD vs EVEN!"
        },
        {
          "q": "Greatest binomial coefficient & coefficient of xᵏ in product of binomials?",
          "a": "Max coeff: C(n, n/2) (even n) or C(n, (n±1)/2) (odd n). For (1−x)⁻ᵐ · P(x), pair each xʲ in P(x) with C(m+k−j−1, k−j).",
          "trap": "Always enforce k − j ≥ 0 when matching powers in product expansions."
        }
      ]
    },
    {
      "id": "math-09",
      "name": "Matrices & Determinants",
      "class": "12",
      "section": "Algebra",
      "scope": "Both",
      "priority": "High",
      "weightage": 7.4,
      "books": "NCERT -> Cengage/Arihant -> Black Book -> PYQs",
      "strategy": "#1 Anchor chapter across BOTH Main (~7.4%) & Advanced (~9.4%); master adjoint powers, Cayley–Hamilton, and Cramer consistency.",
      "cards": [
        {
          "q": "Adjoint & Determinant identities for n×n matrices A, B?",
          "a": "|kA| = kⁿ|A|; |adj A| = |A|^(n−1); |adj(adj A)| = |A|^((n−1)²); adj(adj A) = |A|^(n−2) A; adj(AB) = adj(B)adj(A).",
          "trap": "For 3×3 matrix, |adj(kA)| = (k³)²|A|² = k⁶|A|² — apply scalar power n before (n−1)!"
        },
        {
          "q": "Cayley–Hamilton Theorem & Skew-Symmetric determinant?",
          "a": "Every square matrix satisfies its characteristic equation |A − λI| = 0. Determinant of ODD-order skew-symmetric matrix is ALWAYS 0.",
          "trap": "Matrix multiplication is non-commutative: (A+B)² = A² + AB + BA + B², NOT A² + 2AB + B²."
        },
        {
          "q": "Cramer's Rule / Linear system AX = B consistency?",
          "a": "Δ ≠ 0: unique solution. Δ = 0 & some Δᵢ ≠ 0: no solution. Δ = Δ₁ = Δ₂ = Δ₃ = 0: infinite OR no solution (e.g. parallel planes).",
          "trap": "Δ = Δ₁ = Δ₂ = Δ₃ = 0 does NOT guarantee infinite solutions in 3D — always check for parallel planes!"
        },
        {
          "q": "Symmetric & Skew-Symmetric decomposition and products?",
          "a": "A = ½(A+Aᵀ) + ½(A−Aᵀ). Skew-symmetric (Aᵀ=−A): diagonal = 0, |A| = 0 (odd n), |A| = perfect square (even n).",
          "trap": "If A, B are symmetric: (AB+BA) is symmetric, (AB−BA) is ALWAYS skew-symmetric, and AB is symmetric iff AB = BA!"
        },
        {
          "q": "Nested adjoint power & Special matrices (Orthogonal, Involutory, Nilpotent)?",
          "a": "|adjᵏ(A)| = |A|^((n−1)ᵏ). Orthogonal (AAᵀ=I): |A|=±1, A⁻¹=Aᵀ. Involutory (A²=I): A⁻¹=A. Nilpotent (Aᵏ=O): |A|=0, (I−A)⁻¹ = I+A+…+Aᵏ⁻¹.",
          "trap": "|adj(adj(A))| = |A|^((n−1)²), NOT |A|^(2(n−1))!"
        },
        {
          "q": "Vandermonde & Circulant 3×3 Determinant shortcuts?",
          "a": "Vandermonde det[[1,1,1],[a,b,c],[a²,b²,c²]] = (b−a)(c−a)(c−b). Circulant det[[a,b,c],[b,c,a],[c,a,b]] = −(a³+b³+c³−3abc).",
          "trap": "Check row order in circulant: [[a,b,c],[c,a,b],[b,c,a]] has PLUS sign +(a³+b³+c³−3abc)!"
        },
        {
          "q": "Area of triangle, collinearity, and homogeneous system AX = O?",
          "a": "Area = ½|det[[x₁,y₁,1],[x₂,y₂,1],[x₃,y₃,1]]|. Homogeneous AX = O has non-trivial solutions iff |A| = 0.",
          "trap": "Always take absolute value of the determinant for area; homogeneous systems are ALWAYS consistent (X = O is trivial)."
        }
      ]
    },
    {
      "id": "math-10",
      "name": "Trigonometric Ratios, Identities & Equations",
      "class": "11",
      "section": "Trigonometry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.4,
      "books": "S.L. Loney (sel) -> Cengage/Arihant -> PYQs",
      "strategy": "Used everywhere in Calculus & Coordinate Geometry; nail general solutions, range of a sinθ + b cosθ, and product series.",
      "cards": [
        {
          "q": "General solutions of sinθ = sinα, cosθ = cosα, tanθ = tanα?",
          "a": "sin: θ = nπ + (−1)ⁿα; cos: θ = 2nπ ± α; tan: θ = nπ + α (n ∈ ℤ).",
          "trap": "Squaring both sides introduces extraneous roots — ALWAYS back-substitute into the original equation!"
        },
        {
          "q": "Range of a sinθ + b cosθ & domain exclusions?",
          "a": "[−√(a²+b²), +√(a²+b²)].",
          "trap": "Exclude values making tan/sec undefined (cosθ = 0) or cot/csc undefined (sinθ = 0) from root counts."
        },
        {
          "q": "Cosine product series & triple-angle product shortcut?",
          "a": "cosθ · cos2θ · cos4θ … cos(2ⁿ⁻¹θ) = sin(2ⁿθ)/(2ⁿ sinθ). Also sin(60°−θ)sinθ sin(60°+θ) = ¼ sin3θ.",
          "trap": "If θ = kπ, formula gives 0/0; evaluate product directly as (±1)ⁿ."
        },
        {
          "q": "Product-to-sum, Sum-to-product, and tan(A+B+C) conditional identity?",
          "a": "2sinA cosB = sin(A+B)+sin(A−B); 2cosA cosB = cos(A+B)+cos(A−B); 2sinA sinB = cos(A−B)−cos(A+B). In ΔABC: tanA+tanB+tanC = tanA·tanB·tanC.",
          "trap": "In 2sinA sinB = cos(A−B) − cos(A+B), notice (A−B) comes FIRST!"
        },
        {
          "q": "Exact values of sin18°, cos36°, sin15°, tan15°?",
          "a": "sin18° = cos72° = (√5−1)/4; cos36° = sin54° = (√5+1)/4; sin15° = (√3−1)/(2√2); tan15° = 2 − √3; tan75° = 2 + √3.",
          "trap": "Memorizing 18°/36°/15°/75° saves 3 minutes on JEE Main algebra/trig numericals!"
        },
        {
          "q": "Sum of Sine/Cosine series with angles in AP (first α, diff β, n terms)?",
          "a": "Σ sin(α+kβ) = [sin(nβ/2)/sin(β/2)] · sin(α + (n−1)β/2). Same prefactor × cos(avg angle) for cosine sum.",
          "trap": "Angle inside the second trig function is simply the AVERAGE of the first and last angles!"
        },
        {
          "q": "Triple-angle & Half-angle tangent (Weierstrass) identities?",
          "a": "sin3θ = 3sinθ−4sin³θ; cos3θ = 4cos³θ−3cosθ. With t = tan(θ/2): sinθ = 2t/(1+t²), cosθ = (1−t²)/(1+t²), tanθ = 2t/(1−t²).",
          "trap": "When counting roots of trig equations in [0, 2π], sketch graphs and check boundary points explicitly!"
        }
      ]
    },
    {
      "id": "math-11",
      "name": "Inverse Trigonometric Functions (ITF)",
      "class": "12",
      "section": "Trigonometry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 1.6,
      "books": "NCERT -> Arihant Trig / Cengage -> PYQs",
      "strategy": "Never simplify an ITF expression without checking its principal value range first!",
      "cards": [
        {
          "q": "Principal value ranges of all 6 ITF?",
          "a": "sin⁻¹, csc⁻¹, tan⁻¹ ∈ [−π/2, π/2] (open for tan⁻¹, ≠0 for csc⁻¹). cos⁻¹, sec⁻¹, cot⁻¹ ∈ [0, π] (open for cot⁻¹, ≠π/2 for sec⁻¹).",
          "trap": "sin⁻¹(sin x) = x ONLY on [−π/2, π/2]; outside it, fold using the sawtooth graph (e.g. sin⁻¹(sin 3) = π − 3)."
        },
        {
          "q": "Negative-input & reciprocal identities?",
          "a": "sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2. cos⁻¹(−x) = π − cos⁻¹x; cot⁻¹(−x) = π − cot⁻¹x.",
          "trap": "tan⁻¹(1/x) = cot⁻¹x for x > 0, BUT cot⁻¹x − π for x < 0!"
        },
        {
          "q": "Piecewise rule for tan⁻¹x + tan⁻¹y?",
          "a": "tan⁻¹[(x+y)/(1−xy)] if xy < 1; +π if x>0, y>0, xy>1; −π if x<0, y<0, xy>1.",
          "trap": "Forgetting the +π shift when xy > 1 is the #1 ITF mistake in JEE."
        },
        {
          "q": "2tan⁻¹x in terms of sin⁻¹, cos⁻¹, and tan⁻¹ (EXACT domain intervals!)?",
          "a": "sin⁻¹(2x/(1+x²)) = 2tan⁻¹x for |x|≤1 (π−2tan⁻¹x for x>1; −π−2tan⁻¹x for x<−1). cos⁻¹((1−x²)/(1+x²)) = 2tan⁻¹x for x≥0 (−2tan⁻¹x for x<0).",
          "trap": "Using 2tan⁻¹x outside |x| ≤ 1 without adjusting by π is a top JEE trap!"
        },
        {
          "q": "Telescoping tan⁻¹ series trick?",
          "a": "Express term as tan⁻¹[(u_{r+1} − u_r)/(1 + u_{r+1}u_r)] = tan⁻¹(u_{r+1}) − tan⁻¹(u_r). Classic: Σ tan⁻¹(1/(1+r+r²)) = Σ[tan⁻¹(r+1) − tan⁻¹(r)].",
          "trap": "Make sure u_{r+1}·u_r > −1 (always true for positive u_r) so no ±π shift occurs."
        },
        {
          "q": "sin⁻¹x ± sin⁻¹y and cos⁻¹x ± cos⁻¹y formulas?",
          "a": "sin⁻¹x + sin⁻¹y = sin⁻¹(x√(1−y²) + y√(1−x²)) (if x²+y² ≤ 1 or xy ≤ 0). cos⁻¹x + cos⁻¹y = cos⁻¹(xy − √(1−x²)√(1−y²)) (if x+y ≥ 0).",
          "trap": "Check quadrant of sum before applying — e.g. if x,y > 0 and x²+y² > 1, sin⁻¹x + sin⁻¹y = π − sin⁻¹(…)."
        },
        {
          "q": "Sawtooth graphs of sin⁻¹(sin x) and cos⁻¹(cos x)?",
          "a": "sin⁻¹(sin x): period 2π, slope +1 on [−π/2, π/2], slope −1 on [π/2, 3π/2] (e.g. sin⁻¹(sin 5) = 5 − 2π). cos⁻¹(cos x): period 2π, V-shape in [0, π] and [π, 2π].",
          "trap": "tan⁻¹(tan x) = x − kπ (discontinuous jumps at odd multiples of π/2), period π!"
        }
      ]
    },
    {
      "id": "math-12",
      "name": "Straight Lines",
      "class": "11",
      "section": "Coordinate Geometry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.7,
      "books": "S.L. Loney (sel) -> Arihant Coord Geom (S.K. Goyal) -> PYQs",
      "strategy": "Foundation of 2D geometry; memorize foot/image shortcut and Euler line ratio (HG:GO = 2:1). (Angle bisectors/family of lines Adv-focus.)",
      "cards": [
        {
          "q": "Foot of perpendicular & image of (x₁, y₁) in line ax + by + c = 0?",
          "a": "(x − x₁)/a = (y − y₁)/b = −k(ax₁ + by₁ + c)/(a² + b²), where k = 1 for FOOT and k = 2 for IMAGE.",
          "trap": "Sign error on the leading minus sign or swapping k = 1 vs k = 2."
        },
        {
          "q": "Distance between parallel lines & Triangle Euler Line ratio?",
          "a": "d = |c₁ − c₂|/√(a² + b²). Centroid G divides Orthocentre H and Circumcentre O internally in ratio HG : GO = 2 : 1.",
          "trap": "Make coefficients (a, b) of x and y IDENTICAL in both parallel line equations before computing |c₁ − c₂|!"
        },
        {
          "q": "Angle bisector containing origin & acute/obtuse test [Adv Key]?",
          "a": "Make c₁, c₂ > 0; '+' sign gives origin-containing bisector. Acute bisector iff a₁a₂ + b₁b₂ < 0 (when c₁, c₂ > 0).",
          "trap": "Sanity-check acute bisector by verifying |tanθ| < 1 between the bisector and either line."
        },
        {
          "q": "Parametric (distance) form of a straight line?",
          "a": "(x − x₁)/cosθ = (y − y₁)/sinθ = r → any point at signed distance r from (x₁,y₁) is (x₁ + r cosθ, y₁ + r sinθ).",
          "trap": "Best form for finding intersection lengths of a line with circles/conics via Vieta's r₁+r₂ and r₁r₂!"
        },
        {
          "q": "Triangle Centers (Incentre I, Centroid G, Orthocentre H, Circumcentre O)?",
          "a": "Incentre I = [(ax₁+bx₂+cx₃)/(a+b+c), …]. Centroid G = [(x₁+x₂+x₃)/3, …]. Right triangle: H = right-angle vertex, O = midpoint of hypotenuse!",
          "trap": "In an equilateral triangle, G = I = H = O all coincide."
        },
        {
          "q": "Pair of straight lines ax² + 2hxy + by² = 0: angle, bisectors, & homogenization?",
          "a": "tanθ = 2√(h²−ab)/|a+b| (⊥ iff a+b = 0; coincident iff h² = ab). Angle bisectors: (x²−y²)/(a−b) = xy/h. Homogenize conic with line lx+my=1 to get pair of lines from origin to intersections!",
          "trap": "Perpendicularity condition a + b = 0 works even after homogenization — instant shortcut for 'chord subtends 90° at origin'!"
        },
        {
          "q": "Concurrency of 3 lines & family of lines?",
          "a": "Three lines aᵢx+bᵢy+cᵢ=0 are concurrent if det[[a₁,b₁,c₁],[a₂,b₂,c₂],[a₃,b₃,c₃]] = 0 (and not parallel). Family through L₁=0, L₂=0: L₁ + λL₂ = 0.",
          "trap": "Determinant = 0 can also mean 3 parallel lines — verify slopes aren't identical!"
        }
      ]
    },
    {
      "id": "math-13",
      "name": "Circles",
      "class": "11",
      "section": "Coordinate Geometry",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.2,
      "books": "Arihant Coord Geom (S.K. Goyal) -> Black Book -> PYQs",
      "strategy": "High-yield geometry chapter; master orthogonality, radical axis, family of circles, and director circle.",
      "cards": [
        {
          "q": "General circle center, radius, and orthogonality of two circles?",
          "a": "x²+y²+2gx+2fy+c=0 -> center (−g,−f), r = √(g²+f²−c). Orthogonality: 2g₁g₂ + 2f₁f₂ = c₁ + c₂.",
          "trap": "Forgetting to normalize coefficients of x² and y² to 1 before applying orthogonality or radical axis S₁ − S₂ = 0!"
        },
        {
          "q": "Length of tangent, chord of contact, and chord with midpoint (x₁,y₁)?",
          "a": "Tangent length = √S₁. Chord of contact: T = 0. Chord with midpoint (x₁,y₁): T = S₁. Director circle: x²+y² = 2r².",
          "trap": "Writing T = 0 instead of T = S₁ for chord bisected at (x₁, y₁)."
        },
        {
          "q": "Common tangents count between two circles (distance d, radii r₁, r₂)?",
          "a": "d > r₁+r₂: 4 | d = r₁+r₂: 3 | |r₁−r₂| < d < r₁+r₂: 2 | d = |r₁−r₂|: 1 | d < |r₁−r₂|: 0.",
          "trap": "Direct common tangent length = √[d² − (r₁−r₂)²]; transverse = √[d² − (r₁+r₂)²]."
        },
        {
          "q": "Diametric form, Axis intercepts, and Parametric form of a Circle?",
          "a": "Diametric: (x−x₁)(x−x₂)+(y−y₁)(y−y₂) = 0. x-intercept = 2√(g²−c); y-intercept = 2√(f²−c). Parametric: (h+r cosθ, k+r sinθ).",
          "trap": "Circle touches x-axis iff g² = c; touches y-axis iff f² = c."
        },
        {
          "q": "Power of a Point & Family of Circles (S + λL = 0, S₁ + λS₂ = 0)?",
          "a": "Power of P(x₁,y₁) = S₁ = PA·PB = PT². Circle through intersection of S=0 and L=0: S + λL = 0. Through two circles: S₁ + λS₂ = 0 (λ ≠ −1; λ = −1 gives Radical Axis!).",
          "trap": "For a circle touching line L at (x₁,y₁): (x−x₁)² + (y−y₁)² + λL = 0 (super fast JEE shortcut!)."
        },
        {
          "q": "Radical Axis & Radical Center properties?",
          "a": "Radical axis: S₁ − S₂ = 0 (normalize x²,y² coeffs to 1 first!), perpendicular to line joining centers. Radical axes of 3 circles meet at Radical Center (equal tangent lengths to all 3 circles).",
          "trap": "Concentric circles have NO finite radical axis."
        },
        {
          "q": "Angle between two intersecting circles & length of common chord?",
          "a": "cosθ = |(r₁² + r₂² − d²)/(2r₁r₂)|. Common chord length L = 2r₁r₂ sinθ / d (when orthogonal, L = 2r₁r₂ / √(r₁²+r₂²)).",
          "trap": "Common chord of two intersecting circles is simply their radical axis S₁ − S₂ = 0."
        }
      ]
    },
    {
      "id": "math-14",
      "name": "Parabola",
      "class": "11",
      "section": "Coordinate Geometry",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.5,
      "books": "Arihant Coord Geom (S.K. Goyal) -> Black Book -> PYQs",
      "strategy": "Parametric form (at², 2at) solves 80% of problems; Tangents/Normals dropped from Main 2024+ but vital for Advanced!",
      "cards": [
        {
          "q": "Focal chord properties of y² = 4ax (endpoints t₁, t₂)?",
          "a": "t₁ t₂ = −1; Length = a(t₁ − t₂)² = a(t + 1/t)² = 4a csc²α; Semi-latus rectum 2a is Harmonic Mean of focal segments SP & SQ.",
          "trap": "Tangents at endpoints of a focal chord intersect PERPENDICULARLY on the directrix x = −a!"
        },
        {
          "q": "Tangent & Normal to y² = 4ax [Adv Key]?",
          "a": "Slope tangent: y = mx + a/m. Parametric tangent: ty = x + at². Normal: y = mx − 2am − am³ (at most 3 normals from a point; sum of ordinates = 0).",
          "trap": "Reflection property: any ray parallel to axis reflects through the focus (a, 0)."
        },
        {
          "q": "Latus rectum, eccentricity, and focal distance?",
          "a": "e = 1; Latus rectum = 4a; Focal distance SP = x₁ + a (for y² = 4ax).",
          "trap": "Using x₁ + a for shifted parabolas — always measure perpendicular distance from the directrix."
        },
        {
          "q": "All 4 standard Parabola orientations & Parametric chord joining t₁, t₂?",
          "a": "y²=±4ax (focus (±a,0), directrix x=∓a); x²=±4ay (focus (0,±a), directrix y=∓a). Chord joining t₁, t₂ on y²=4ax: (t₁+t₂)y = 2x + 2at₁t₂.",
          "trap": "If chord passes through (c, 0) on axis, then t₁t₂ = −c/a (for focus c=a → t₁t₂ = −1!)."
        },
        {
          "q": "Tangency condition y = mx + c & Co-normal points on y² = 4ax?",
          "a": "Tangent iff c = a/m (point of contact (a/m², 2a/m)). Normal at t: y + tx = 2at + at³. For 3 co-normal points from (h,k): t₁+t₂+t₃ = 0, t₁t₂+t₂t₃+t₃t₁ = (2a−h)/a, t₁t₂t₃ = k/a.",
          "trap": "Sum of ordinates of 3 co-normal points is ZERO (y₁+y₂+y₃ = 0), and centroid of triangle lies on the parabola's axis!"
        },
        {
          "q": "Chord of contact (T = 0), Midpoint chord (T = S₁), and Tangents intersection?",
          "a": "Tangents at t₁, t₂ meet at (at₁t₂, a(t₁+t₂)) — x-coord is GM, y-coord is AM! Normals at t₁, t₂ meet at (2a + a(t₁²+t₂²+t₁t₂), −at₁t₂(t₁+t₂)).",
          "trap": "Foot of perpendicular from focus onto ANY tangent lies on the tangent at the vertex (x = 0)!"
        },
        {
          "q": "Shortest distance between a line/circle and a parabola?",
          "a": "Shortest distance always lies along the COMMON NORMAL! For line y = mx + c, find tangent parallel to it (slope m → point (a/m², 2a/m)) and take perpendicular distance.",
          "trap": "Never use calculus when the parallel-tangent trick solves it in 2 lines!"
        }
      ]
    },
    {
      "id": "math-15",
      "name": "Ellipse",
      "class": "11",
      "section": "Coordinate Geometry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.0,
      "books": "Arihant Coord Geom (S.K. Goyal) -> PYQs",
      "strategy": "Master eccentric angle (a cosθ, b sinθ), focal distances, auxiliary circle, and director circle x²+y² = a²+b².",
      "cards": [
        {
          "q": "Standard Ellipse x²/a² + y²/b² = 1 (a > b): e, foci, LR, focal distances?",
          "a": "b² = a²(1 − e²); Foci (±ae, 0); Directrices x = ±a/e; LR = 2b²/a; SP + S'P = 2a (SP = a − ex₁, S'P = a + ex₁).",
          "trap": "If b > a (vertical ellipse), swap a and b everywhere: a² = b²(1 − e²), LR = 2a²/b."
        },
        {
          "q": "Tangent, Director Circle, and Auxiliary Circle properties [Adv Key]?",
          "a": "Tangent: y = mx ± √(a²m² + b²). Director circle: x² + y² = a² + b². Product of perpendiculars from foci onto any tangent = b².",
          "trap": "Feet of perpendiculars from foci onto any tangent ALWAYS lie on the auxiliary circle x² + y² = a²!"
        },
        {
          "q": "Reflection property of Ellipse?",
          "a": "A ray emitted from one focus S reflects off the ellipse and passes directly through the other focus S'.",
          "trap": "Normal at P bisects the interior angle ∠SPS' while tangent bisects the exterior angle."
        },
        {
          "q": "Parametric form (a cosθ, b sinθ), Chord joining α, β & Auxiliary Circle?",
          "a": "Chord: (x/a)cos((α+β)/2) + (y/b)sin((α+β)/2) = cos((α−β)/2). Eccentric angle θ is the angle of the corresponding point on the auxiliary circle x²+y² = a² (NOT the central angle of P!).",
          "trap": "tan(central angle φ) = (b/a) tan(eccentric angle θ) — they are NOT equal!"
        },
        {
          "q": "Tangent, Normal & Condition of Tangency for x²/a² + y²/b² = 1?",
          "a": "Line y = mx + c is tangent iff c² = a²m² + b². Parametric tangent: (x/a)cosθ + (y/b)sinθ = 1. Normal: ax secθ − by cscθ = a² − b².",
          "trap": "Chord of contact is T = 0; chord with midpoint (x₁,y₁) is T = S₁."
        },
        {
          "q": "Focal chord relation & Maximum area inscribed triangle/rectangle?",
          "a": "Max area inscribed rectangle = 2ab (vertices (±a/√2, ±b/√2)). Max area inscribed triangle = (3√3/4)ab. Focal chord endpoints α, β: tan(α/2)tan(β/2) = (e−1)/(e+1).",
          "trap": "Scale any ellipse to unit circle (x' = x/a, y' = y/b): areas scale by factor ab!"
        },
        {
          "q": "Confocal Ellipse & Hyperbola orthogonality?",
          "a": "An ellipse and a hyperbola having the SAME foci ALWAYS intersect orthogonally (at 90°)!",
          "trap": "Product of perpendiculars from the two foci onto any tangent = b² (constant!)."
        }
      ]
    },
    {
      "id": "math-16",
      "name": "Hyperbola",
      "class": "11",
      "section": "Coordinate Geometry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.0,
      "books": "Arihant Coord Geom (S.K. Goyal) -> PYQs",
      "strategy": "Mirror of Ellipse with b² -> −b²; memorize conjugate hyperbola e₁⁻² + e₂⁻² = 1 and rectangular hyperbola xy = c².",
      "cards": [
        {
          "q": "Standard Hyperbola x²/a² − y²/b² = 1: e, foci, LR, asymptotes?",
          "a": "b² = a²(e² − 1); Foci (±ae, 0); LR = 2b²/a; |SP − S'P| = 2a; Asymptotes: y = ±(b/a)x.",
          "trap": "For conjugate hyperbola, 1/e₁² + 1/e₂² = 1. Rectangular hyperbola (a=b) has e = √2!"
        },
        {
          "q": "Director Circle & Tangent condition [Adv Key]?",
          "a": "Tangent: y = mx ± √(a²m² − b²). Director circle: x² + y² = a² − b² (exists ONLY if a > b!).",
          "trap": "If a < b (e > √2), the hyperbola has NO real director circle (no perpendicular tangents exist)."
        },
        {
          "q": "Rectangular Hyperbola xy = c² parametric form & triangle area?",
          "a": "Parametric point: (ct, c/t). Tangent: x/t + yt = 2c. Area of triangle formed by tangent with coordinate axes = 2c² (constant!).",
          "trap": "Eccentricity of xy = c² is ALWAYS √2, and its vertices are (±c, ±c)."
        },
        {
          "q": "Parametric form (a secθ, b tanθ), Tangency condition & Normal?",
          "a": "y = mx + c is tangent iff c² = a²m² − b². Parametric tangent: (x/a)secθ − (y/b)tanθ = 1. Normal: ax cosθ + by cotθ = a² + b².",
          "trap": "Notice + (a²+b²) in hyperbola normal vs − (a²−b²) in ellipse normal!"
        },
        {
          "q": "Asymptotes angle & Hyperbola–Asymptote constant difference?",
          "a": "Asymptotes: x²/a² − y²/b² = 0 (y = ±(b/a)x); angle between them = 2tan⁻¹(b/a) = 2sec⁻¹(e). Hyperbola (H), Asymptotes (A), Conjugate (C) satisfy: H + C = 2A!",
          "trap": "Any tangent intercepted between the two asymptotes is BISECTED at the point of contact, and forms a triangle of constant area ab!"
        },
        {
          "q": "Conjugate Hyperbola x²/a² − y²/b² = −1 properties?",
          "a": "Eccentricity e₂² = 1 + a²/b²; satisfies 1/e₁² + 1/e₂² = 1; foci (0, ±be₂); LR = 2a²/b.",
          "trap": "Foci of a hyperbola and its conjugate form a SQUARE (all 4 lie on circle x²+y² = a²+b²)."
        },
        {
          "q": "Rectangular Hyperbola xy = c² normals & orthocentre property?",
          "a": "Normal at t: xt³ − yt − ct⁴ + c = 0. If 4 co-normal points have parameters t₁,t₂,t₃,t₄: t₁t₂t₃t₄ = −1. Orthocentre of ANY triangle inscribed in xy = c² ALWAYS lies on xy = c²!",
          "trap": "Parametric chord joining t₁, t₂ on xy = c² is x + t₁t₂ y = c(t₁+t₂)."
        }
      ]
    },
    {
      "id": "math-17",
      "name": "Limits",
      "class": "11",
      "section": "Differential Calculus",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.5,
      "books": "Arihant Diff Calc (Amit M. Agarwal) -> Sameer Bansal -> PYQs",
      "strategy": "Use Taylor series expansions instead of blindly applying L'Hôpital's Rule — 3× faster and catches hidden cancellations!",
      "cards": [
        {
          "q": "Essential Maclaurin expansions (x -> 0)?",
          "a": "sin x = x − x³/6; cos x = 1 − x²/2 + x⁴/24; tan x = x + x³/3; eˣ = 1 + x + x²/2; ln(1+x) = x − x²/2 + x³/3.",
          "trap": "Applying sin x ≈ x inside (sin x − x)/x³ gives 0/x³ = 0 instead of −1/6! Always expand to the first non-canceling power."
        },
        {
          "q": "1^∞ Indeterminate Form shortcut?",
          "a": "lim [f(x)]^g(x) (where f -> 1, g -> ∞) = e^(lim g(x)[f(x) − 1]).",
          "trap": "Using this formula when f(x) does NOT approach 1 (e.g., 2^∞ or 0^0)."
        },
        {
          "q": "Sandwich (Squeeze) Theorem & L'Hôpital conditions?",
          "a": "L'Hôpital applies STRICTLY to 0/0 or ∞/∞ forms. If g(x) ≤ f(x) ≤ h(x) and lim g = lim h = L, then lim f = L.",
          "trap": "Differentiating numerator & denominator when the limit is NOT 0/0 or ∞/∞ gives completely wrong values."
        },
        {
          "q": "All Standard Limits (x → 0 and x → ∞)?",
          "a": "sin(x)/x = tan(x)/x = (eˣ−1)/x = ln(1+x)/x = (1+x)^(1/x) → 1 (or e). (aˣ−1)/x → ln a. (xⁿ−aⁿ)/(x−a) → n·a^(n−1). (1 + k/x)^(mx) → e^(km) as x→∞.",
          "trap": "As x → ∞, sin(x)/x → 0 (bounded/∞), NOT 1! Check what x approaches first."
        },
        {
          "q": "Indeterminate forms (0×∞, ∞−∞, 0⁰, ∞⁰) conversion rules?",
          "a": "0×∞ → 0/(1/∞); ∞−∞ → common denominator / rationalize; 0⁰ or ∞⁰ → write e^(g(x) ln f(x)) and evaluate exponent.",
          "trap": "1^∞ is indeterminate, whereas 1^n (exact constant 1, not approaching 1!) is identically 1!"
        },
        {
          "q": "Limits involving GIF [x], Modulus |x|, and Signum sgn(x)?",
          "a": "Always compute LHL (x = a − h) and RHL (x = a + h) separately! Example: lim_{x→0} [sin x / x] = 0 (since sin x / x < 1 for x ≠ 0!), whereas lim [tan x / x] = 1 (since tan x / x > 1!).",
          "trap": "NEVER pull a limit inside a discontinuous function like [f(x)] — check whether f(x) approaches the integer from ABOVE or BELOW!"
        },
        {
          "q": "Newton–Leibniz + L'Hôpital combined limits?",
          "a": "For lim_{x→a} [∫_a^{h(x)} f(t)dt] / g(x) (0/0 form), apply L'Hôpital using Leibniz: lim [f(h(x))·h'(x)] / g'(x).",
          "trap": "Check that the lower limit equals h(a) so the numerator is genuinely 0 before applying L'Hôpital!"
        }
      ]
    },
    {
      "id": "math-18",
      "name": "Continuity & Differentiability",
      "class": "12",
      "section": "Differential Calculus",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.3,
      "books": "Arihant Diff Calc -> Sameer Bansal -> PYQs",
      "strategy": "Master sharp-corner points of |f(x)|, max/min(f,g), and [x] (greatest integer function) graphically.",
      "cards": [
        {
          "q": "Continuity vs Differentiability & sharp corners?",
          "a": "Differentiable => Continuous (converse FALSE, e.g. |x| at 0). |f(x)| is non-differentiable at simple roots of f(x) = 0 where f'(x) ≠ 0.",
          "trap": "|f(x)| IS differentiable at a repeated root where f(a) = 0 AND f'(a) = 0 (e.g., |x³| is differentiable at 0)!"
        },
        {
          "q": "Product f(x)·g(x) differentiability at a point of discontinuity/non-diff?",
          "a": "If f is non-diff (continuous) at a and g(a) = 0 (diff at a), then f(x)g(x) IS differentiable at a (e.g., x|x| at 0).",
          "trap": "Assuming sum/product of two non-differentiable functions must be non-differentiable — check LHD & RHD explicitly!"
        },
        {
          "q": "Continuity of Greatest Integer [x] & Fractional Part {x}?",
          "a": "[x] and {x} are discontinuous at every integer; [f(x)] can be discontinuous wherever f(x) is an integer.",
          "trap": "At local extrema where f(x) just touches an integer without crossing (e.g. [x²] at x=0), [f(x)] CAN be continuous!"
        },
        {
          "q": "Types of Discontinuity & Intermediate Value Theorem (IVT)?",
          "a": "Removable: LHL = RHL ≠ f(a). Jump: LHL ≠ RHL (both finite). Infinite/Oscillatory: limit DNE. IVT: continuous f on [a,b] with f(a)f(b) < 0 has at least one root in (a,b).",
          "trap": "For f(x) = (e^(1/x) − 1)/(e^(1/x) + 1) at x=0: RHL = +1 (e^+∞), LHL = −1 (e^−∞ = 0) → Jump discontinuity!"
        },
        {
          "q": "Differentiability via LHD/RHD & Functional Equation derivative trick?",
          "a": "f'(a) = lim_{h→0} [f(a+h) − f(a)]/h. For f(x+y) = f(x) + f(y) + g(x,y): plug y = h, divide by h, take h→0 (or differentiate partially w.r.t. y at y = 0!).",
          "trap": "Symmetric derivative [f(a+h) − f(a−h)]/(2h) can exist even when f is NOT differentiable (e.g. |x| at 0 gives 0)!"
        },
        {
          "q": "Differentiability of max(f(x), g(x)) and min(f(x), g(x))?",
          "a": "Continuous wherever f, g are continuous; potentially non-differentiable ONLY at points where f(x) = g(x) AND f'(x) ≠ g'(x) (transverse crossings!).",
          "trap": "If f and g are TANGENT at an intersection (f(a)=g(a) and f'(a)=g'(a)), max/min IS differentiable there!"
        },
        {
          "q": "Algebra of Continuity & Differentiability traps?",
          "a": "Cont + Discont = Discont. Diff + Non-diff = Non-diff. BUT Discont + Discont, Non-diff + Non-diff, and Cont × Discont CAN be continuous/differentiable!",
          "trap": "Example: [x] + {x} = x (Discont + Discont = Smooth!). Always test directly."
        }
      ]
    },
    {
      "id": "math-19",
      "name": "Methods of Differentiation",
      "class": "12",
      "section": "Differential Calculus",
      "scope": "Both",
      "priority": "Low",
      "weightage": 1.5,
      "books": "NCERT -> Arihant Diff Calc -> PYQs",
      "strategy": "Nail implicit, parametric (d²y/dx²!), inverse-function derivatives, and Leibniz rule.",
      "cards": [
        {
          "q": "Second derivative of parametric curve x = f(t), y = g(t)?",
          "a": "dy/dx = y'/x'. Second derivative: d²y/dx² = [d/dt(dy/dx)] / (dx/dt).",
          "trap": "Forgetting to divide by dx/dt a SECOND time (writing y''/x'' is completely wrong!)."
        },
        {
          "q": "Derivative of Inverse Function g = f⁻¹?",
          "a": "g'(y) = 1 / f'(x) where y = f(x). Second derivative: g''(y) = −f''(x) / [f'(x)]³.",
          "trap": "Evaluating f' at y instead of at x = f⁻¹(y)."
        },
        {
          "q": "Differentiation of a Determinant & Logarithmic differentiation?",
          "a": "Differentiate a 3×3 determinant row-by-row (sum of 3 determinants). For [f(x)]^g(x), take ln both sides first.",
          "trap": "Never apply power rule n·x^(n−1) when BOTH base and exponent contain x!"
        },
        {
          "q": "Standard ITF derivatives & hidden |x| / sign traps?",
          "a": "d/dx(sin⁻¹x) = 1/√(1−x²); d/dx(tan⁻¹x) = 1/(1+x²); d/dx(sec⁻¹x) = 1/(|x|√(x²−1)).",
          "trap": "Missing |x| in d/dx(sec⁻¹x) gives the WRONG sign for x < −1!"
        },
        {
          "q": "Derivative of f(x) w.r.t. g(x) & Infinite nested radicals?",
          "a": "df/dg = f'(x) / g'(x). For y = √(f(x) + √(f(x) + …)): y² = f(x) + y → y' = f'(x) / (2y − 1). For y = f(x)^(f(x)^…): y' = [y² f'(x)] / [f(x)(1 − y ln f(x))].",
          "trap": "In nested power y = x^(x^…), remember to take ln both sides: ln y = y ln x."
        },
        {
          "q": "Leibniz Rule for nth derivative of a product (u·v)?",
          "a": "(u·v)^(n) = Σ_{r=0}^{n} C(n,r) u^(n−r) v^(r) (identical to Binomial expansion!).",
          "trap": "Pick v as the polynomial factor (like x²) so v^(r) vanishes for r ≥ 3!"
        },
        {
          "q": "Differentiation of implicit equations via partial derivatives?",
          "a": "For F(x, y) = 0: dy/dx = −(∂F/∂x) / (∂F/∂y) (treat y constant in numerator, x constant in denominator).",
          "trap": "Forgetting the leading MINUS sign in −F_x / F_y!"
        }
      ]
    },
    {
      "id": "math-20",
      "name": "Application of Derivatives (AOD)",
      "class": "12",
      "section": "Differential Calculus",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.6,
      "books": "Arihant Diff Calc -> Sameer Bansal -> Black Book -> PYQs",
      "strategy": "Heavyweight in both Main & Adv; master Monotonicity, Local/Global Extrema, Concavity, and (Adv) Rolle's & LMVT.",
      "cards": [
        {
          "q": "Monotonicity & Global Extrema on closed interval [a, b]?",
          "a": "Strictly increasing if f'(x) ≥ 0 and f'(x) = 0 only at isolated points. Global max/min on [a,b] occurs at critical points (f'=0 or DNE) OR endpoints a, b.",
          "trap": "Forgetting to check endpoints a, b or points where f'(x) does NOT exist (sharp corners like |x|)!"
        },
        {
          "q": "Rolle's Theorem & Lagrange's Mean Value Theorem (LMVT) [Adv Key]?",
          "a": "Continuous on [a,b], diff on (a,b): LMVT guarantees c ∈ (a,b) with f'(c) = [f(b)−f(a)]/(b−a). If f(a)=f(b), Rolle guarantees f'(c)=0.",
          "trap": "Constructing an auxiliary function g(x) (like e^(kx)f(x)) to prove existence of roots in Adv MCQs."
        },
        {
          "q": "Point of Inflection & Maxima/Minima Higher-Derivative test?",
          "a": "Inflection: concavity changes (f'' changes sign). If f'(a)=f''(a)=…=f^(n−1)(a)=0 and f^(n)(a) ≠ 0: even n -> extremum; odd n -> inflection.",
          "trap": "f''(a) = 0 alone does NOT guarantee an inflection point (e.g., x⁴ at 0 has a minimum, not inflection!)."
        },
        {
          "q": "Lengths of Tangent, Normal, Subtangent, and Subnormal?",
          "a": "With m = dy/dx: Subtangent = |y/m|; Subnormal = |y·m|; Tangent = |y√(1 + 1/m²)|; Normal = |y√(1 + m²)|.",
          "trap": "Angle of intersection of two curves: tanθ = |(m₁ − m₂)/(1 + m₁m₂)|; orthogonal iff m₁m₂ = −1."
        },
        {
          "q": "Rate of change & Linear error approximation?",
          "a": "Δy ≈ f'(x)·Δx; percentage error Δy/y ≈ [x f'(x)/f(x)] (Δx/x).",
          "trap": "In related rates (ladder sliding, cone filling), differentiate the geometric equation BEFORE plugging in the instantaneous numerical value!"
        },
        {
          "q": "Cubic polynomial f(x) = ax³+bx²+cx+d = 0 real root count?",
          "a": "Let α < β be roots of f'(x) = 0. If f(α)·f(β) < 0 → 3 distinct real roots; = 0 → repeated real root; > 0 → 1 real root (or if f' has D ≤ 0, always 1 real root).",
          "trap": "Instant JEE Main shortcut for 'number of real roots' without factoring the cubic!"
        },
        {
          "q": "Concavity & Jensen's Inequality?",
          "a": "Convex (concave up, f'' > 0): f((x₁+x₂)/2) ≤ [f(x₁)+f(x₂)]/2 (chord lies ABOVE curve). Concave down (f'' < 0): inequality reverses (chord lies BELOW curve).",
          "trap": "Points of inflection require f'' to CHANGE SIGN, not merely f'' = 0."
        }
      ]
    },
    {
      "id": "math-21",
      "name": "Indefinite Integration",
      "class": "12",
      "section": "Integral Calculus",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.0,
      "books": "NCERT -> Arihant Integral Calc (Amit M. Agarwal) -> PYQs",
      "strategy": "Speed comes from recognizing standard templates: eˣ[f(x)+f'(x)], quadratic-by-quartic (divide by x²), and algebraic twins.",
      "cards": [
        {
          "q": "Magic Integrals: eˣ[f(x) + f'(x)] and x f'(x) + f(x)?",
          "a": "∫ eˣ[f(x) + f'(x)] dx = eˣ f(x) + C. ∫[f(x) + x f'(x)] dx = x f(x) + C.",
          "trap": "Spot hidden f'(x) by splitting fractions or substituting x = ln t."
        },
        {
          "q": "Standard template ∫(x² ± 1)/(x⁴ + kx² + 1) dx?",
          "a": "Divide numerator & denominator by x²; substitute t = x ∓ 1/x (so dt = (1 ± 1/x²) dx) and complete the square in denominator.",
          "trap": "Picking the wrong sign for t: if numerator has (1 + 1/x²), choose t = x − 1/x!"
        },
        {
          "q": "Integration by Parts (ILATE) & √(a² ± x²) standard forms?",
          "a": "∫u dv = uv − ∫v du (ILATE: Inverse, Log, Algebraic, Trig, Exp). ∫√(a²−x²) dx = (x/2)√(a²−x²) + (a²/2)sin⁻¹(x/a) + C.",
          "trap": "For ∫e^(ax) sin(bx) dx = [e^(ax)/(a²+b²)](a sin bx − b cos bx) + C — memorize to save 2 minutes!"
        },
        {
          "q": "All 6 Quadratic-Denominator Standard Integrals?",
          "a": "∫dx/(x²+a²) = (1/a)tan⁻¹(x/a); ∫dx/(x²−a²) = (1/2a)ln|(x−a)/(x+a)|; ∫dx/(a²−x²) = (1/2a)ln|(a+x)/(a−x)|; ∫dx/√(a²−x²) = sin⁻¹(x/a); ∫dx/√(x²±a²) = ln|x + √(x²±a²)|.",
          "trap": "Never mix up the sign inside ln for x²−a² vs a²−x²!"
        },
        {
          "q": "Weierstrass substitution for ∫dx/(a + b sinx + c cosx) & ∫dx/(a + b sin²x + c cos²x)?",
          "a": "Linear sin/cos: put t = tan(x/2) → dx = 2dt/(1+t²), sinx = 2t/(1+t²), cosx = (1−t²)/(1+t²). Quadratic sin²/cos²: divide num & den by cos²x and put t = tanx!",
          "trap": "Using t = tan(x/2) on quadratic sin²x creates a quartic — always divide by cos²x instead!"
        },
        {
          "q": "Linear-over-Quadratic & Euler/Irrational substitutions?",
          "a": "∫(px+q)/(ax²+bx+c) dx: write px+q = A(2ax+b) + B. For ∫dx/[(px+q)√(ax²+bx+c)]: substitute px+q = 1/t! For ∫dx/[(ax²+b)√(cx²+d)]: put x = 1/t.",
          "trap": "For ∫(px+q)√(ax²+bx+c) dx, still split px+q = A(2ax+b) + B first."
        },
        {
          "q": "Reduction / Algebraic Twins integrals (√tan x ± √cot x)?",
          "a": "∫(√tanx + √cotx)dx = ∫(sinx+cosx)/√(sinx cosx) dx → put t = sinx − cosx (so dt = (cosx+sinx)dx and sinx cosx = (1−t²)/2)!",
          "trap": "Remember the twin pair: numerator (sinx + cosx) pairs with t = sinx − cosx; numerator (sinx − cosx) pairs with t = sinx + cosx!"
        }
      ]
    },
    {
      "id": "math-22",
      "name": "Definite Integration",
      "class": "12",
      "section": "Integral Calculus",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.0,
      "books": "Arihant Integral Calc -> Sameer Bansal -> Black Book -> PYQs",
      "strategy": "Crown jewel of JEE Calculus (~7% with AUC in Main, Top-3 in Adv); master King's Property, Newton–Leibniz, Walli's, and Limit-of-Sum.",
      "cards": [
        {
          "q": "King's Property & Queen's Property?",
          "a": "King: ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a+b−x) dx. Queen: ∫₀^(2a) f(x) dx = ∫₀ᵃ [f(x) + f(2a−x)] dx (= 2∫₀ᵃ f if f(2a−x)=f(x); = 0 if −f(x)).",
          "trap": "King's property + adding I + I = 2I solves ~40% of JEE Definite Integral questions in under 60 seconds!"
        },
        {
          "q": "Newton–Leibniz Rule (Differentiation under integral sign)?",
          "a": "d/dx [∫_{g(x)}^{h(x)} f(t) dt] = f(h(x))·h'(x) − f(g(x))·g'(x).",
          "trap": "Forgetting to multiply by h'(x) and g'(x), or applying when x also appears inside f(t, x) without pulling x out first!"
        },
        {
          "q": "Walli's Formula & Integral as Limit of a Sum?",
          "a": "∫₀^(π/2) sinᵐx cosⁿx dx = [(m−1)(m−3)…(n−1)(n−3)…] / [(m+n)(m+n−2)…] × K (K = π/2 ONLY if BOTH m,n are even; else 1). Limit of sum: (1/n)Σ f(r/n) -> ∫ f(x) dx.",
          "trap": "Applying K = π/2 when one of m or n is odd — K = π/2 ONLY when both are even!"
        },
        {
          "q": "Periodic & Even/Odd Definite Integral properties?",
          "a": "Even (f(−x)=f(x)): ∫_{−a}^a f = 2∫₀^a f. Odd (f(−x)=−f(x)): ∫_{−a}^a f = 0. Periodic (period T): ∫₀^(nT) f = n∫₀ᵀ f; ∫_{a+nT}^{b+nT} f = ∫ₐᵇ f.",
          "trap": "For ∫_{−a}^a f(x)/(1 + bˣ) dx with EVEN f(x): King's property instantly simplifies it to ∫₀^a f(x) dx!"
        },
        {
          "q": "Definite Integral of Inverse Function (Young's / Geometry Identity)?",
          "a": "If g = f⁻¹ (strictly monotonic): ∫ₐᵇ f(x)dx + ∫_{f(a)}^{f(b)} f⁻¹(y)dy = b·f(b) − a·f(a).",
          "trap": "Saves 5 minutes when an exam integral asks for ∫f(x)dx + ∫f⁻¹(x)dx — literally just plug in upper and lower endpoints!"
        },
        {
          "q": "Bounding / Estimation Inequality & Splitting at GIF/Modulus?",
          "a": "If m ≤ f(x) ≤ M on [a,b], then m(b−a) ≤ ∫ₐᵇ f(x)dx ≤ M(b−a). Cauchy-Schwarz: (∫fg)² ≤ (∫f²)(∫g²).",
          "trap": "For ∫ [f(x)] dx (GIF), split at EVERY point where f(x) crosses an integer — never integrate [x] directly!"
        },
        {
          "q": "Standard King's Property Hall-of-Fame results to memorize?",
          "a": "∫₀^(π/2) ln(sin x)dx = ∫₀^(π/2) ln(cos x)dx = −(π/2)ln 2. ∫₀^(π/4) ln(1 + tan x)dx = (π/8)ln 2. ∫₀^π x f(sin x)dx = (π/2)∫₀^π f(sin x)dx.",
          "trap": "Memorizing −(π/2)ln 2 and (π/8)ln 2 turns 4-minute problems into 10-second answers!"
        }
      ]
    },
    {
      "id": "math-23",
      "name": "Area Under Curves",
      "class": "12",
      "section": "Integral Calculus",
      "scope": "Both",
      "priority": "High",
      "weightage": 2.5,
      "books": "NCERT -> Arihant Integral Calc -> PYQs",
      "strategy": "Always sketch curves roughly first, find exact intersection points, and choose dx vs dy strip to minimize splits.",
      "cards": [
        {
          "q": "Standard shortcut areas (Parabola, Circle, Sine arch)?",
          "a": "Between y²=4ax and x²=4by: Area = 16ab/3. Between y²=4ax and y=mx: Area = 8a²/(3m³). One arch of y = sin x (0 to π): Area = 2.",
          "trap": "Area is ALWAYS positive — split integral wherever curves cross (use |f(x) − g(x)|)!"
        },
        {
          "q": "Area bounded by Ellipse x²/a² + y²/b² = 1 & symmetry trick?",
          "a": "Total area = πab (one quadrant = πab/4). Shifting origin (x → x−h, y → y−k) NEVER changes enclosed area.",
          "trap": "Integrating y dx across x-axis crossings without absolute value causes positive and negative areas to cancel!"
        },
        {
          "q": "Choosing horizontal (dy) vs vertical (dx) strip?",
          "a": "Use ∫(x_right − x_left) dy when curves are functions of y (like y² = 4ax and a line) to avoid splitting into 2 integrals.",
          "trap": "Forgetting to convert x-limits into y-limits when switching to dy."
        },
        {
          "q": "Area between two curves & Inequality-defined regions?",
          "a": "Area = ∫ₐᵇ |f(x) − g(x)| dx. For inequality regions (e.g., y² ≤ 4x and x+y ≤ 3), sketch boundary curves, test origin (0,0) to shade, find exact intersections.",
          "trap": "Forgetting to check which curve is ABOVE in each sub-interval causes negative area cancellation!"
        },
        {
          "q": "Circle & Ellipse sector / segment area formulas?",
          "a": "Circle x²+y²=r² from 0 to a: ∫₀ᵃ √(r²−x²)dx = (a/2)√(r²−a²) + (r²/2)sin⁻¹(a/r). Area of sector angle θ = ½r²θ.",
          "trap": "In JEE Main, circle-parabola intersection areas are fastest via (sector area + triangle + parabola integral)."
        },
        {
          "q": "Area bounded by |x|/a + |y|/b = 1 (Rhombus) & Inverse symmetry?",
          "a": "|x|/a + |y|/b = 1 encloses a rhombus of area 2ab. Area bounded by y = f(x) and y = f⁻¹(x) is symmetric about y = x (= 2 × area between f(x) and y = x).",
          "trap": "Check if f(x) and f⁻¹(x) also intersect OFF the line y = x (possible for decreasing functions!)."
        },
        {
          "q": "Parabola & Chord / Tangent area shortcuts?",
          "a": "Area between y²=4ax and x²=4by = 16ab/3. Area between y²=4ax and y=mx = 8a²/(3m³). Archimedes: parabolic segment = (2/3) × enclosing parallelogram!",
          "trap": "Verify line passes through vertex (0,0) before using 8a²/(3m³); for shifted y = mx + c, compute intersections directly."
        }
      ]
    },
    {
      "id": "math-24",
      "name": "Differential Equations",
      "class": "12",
      "section": "Integral Calculus",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.8,
      "books": "NCERT -> Arihant Integral Calc -> Sameer Bansal -> PYQs",
      "strategy": "Guaranteed 1–2 questions in JEE Main; master Linear DE (Integrating Factor), Bernoulli, Homogeneous, and Exact Differentials.",
      "cards": [
        {
          "q": "First-Order Linear DE & Integrating Factor (IF)?",
          "a": "dy/dx + P(x)y = Q(x) => IF = e^(∫P(x)dx). Solution: y · (IF) = ∫ Q(x) · (IF) dx + C.",
          "trap": "If dy/dx isn't linear in y, flip it to dx/dy + P(y)x = Q(y) — it's often linear in x!"
        },
        {
          "q": "Exact differential templates to spot instantly?",
          "a": "d(xy) = xdy+ydx; d(y/x) = (xdy−ydx)/x²; d(tan⁻¹(y/x)) = (xdy−ydx)/(x²+y²); d(ln(y/x)) = (xdy−ydx)/(xy).",
          "trap": "Forgetting the constant of integration C before plugging in the initial condition y(x₀) = y₀."
        },
        {
          "q": "Order vs Degree & Orthogonal Trajectories?",
          "a": "Order = highest derivative; Degree = power of highest derivative ONLY after clearing radicals/fractions in derivatives (if polynomial in derivatives). Orthogonal trajectory: replace dy/dx with −dx/dy.",
          "trap": "Degree of sin(dy/dx) + y = 0 is NOT DEFINED (not a polynomial in derivatives)."
        },
        {
          "q": "Variable Separable, Reducible (ax+by+c = t), and Homogeneous (y = vx)?",
          "a": "dy/dx = f(ax+by+c) → put t = ax+by+c. Homogeneous (same degree in x,y) → put y = vx, dy/dx = v + x(dv/dx).",
          "trap": "If homogeneous check fails due to constants (ax+by+c)/(a'x+b'y+c'), shift origin to intersection (h,k) (or if a/a'=b/b', use ax+by=t!)."
        },
        {
          "q": "Bernoulli's Equation dy/dx + P(x)y = Q(x)yⁿ?",
          "a": "Divide by yⁿ, substitute v = y^(1−n) → dv/dx + (1−n)P(x)v = (1−n)Q(x) (now Linear DE!).",
          "trap": "Check if y = 0 is a singular solution when dividing by yⁿ (n > 0)."
        },
        {
          "q": "Geometric DE applications (tangent/normal/subtangent/subnormal)?",
          "a": "Subtangent = y/(dy/dx); Subnormal = y(dy/dx); x-intercept of tangent = x − y/(dy/dx); y-intercept of tangent = y − x(dy/dx).",
          "trap": "Orthogonal trajectory of family f(x,y,c)=0: eliminate c to get DE, replace dy/dx with −dx/dy, then solve!"
        },
        {
          "q": "Exact differential polar & quotient templates?",
          "a": "d(x²+y²) = 2(xdx+ydy); d(ln√(x²+y²)) = (xdx+ydy)/(x²+y²); d(−1/xy) = (xdy+ydx)/(x²y²); d(eˣy) = eˣ(dy+ydx).",
          "trap": "Always multiply/divide by an integrating factor like 1/x², 1/y², or 1/(x²+y²) to spot exact differentials!"
        }
      ]
    },
    {
      "id": "math-25",
      "name": "Vector Algebra",
      "class": "12",
      "section": "Vectors & 3D",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.8,
      "books": "NCERT -> Cengage Vectors & 3D -> PYQs",
      "strategy": "High-ROI scoring unit; master dot/cross geometry, projection, and (Adv) Scalar & Vector Triple Products.",
      "cards": [
        {
          "q": "Lagrange's Identity, Projection, and Tetrahedron Volume?",
          "a": "|a⃗ × b⃗|² + (a⃗ · b⃗)² = |a⃗|²|b⃗|². Projection of a⃗ on b⃗ = (a⃗·b⃗)/|b⃗|. Tetrahedron volume = (1/6)|[a⃗ b⃗ c⃗]|.",
          "trap": "Projection vector is [(a⃗·b⃗)/|b⃗|²] b⃗ — don't confuse scalar projection with vector projection!"
        },
        {
          "q": "Vector Triple Product (VTP) & Scalar Triple Product (STP) [Adv Key]?",
          "a": "a⃗ × (b⃗ × c⃗) = (a⃗·c⃗)b⃗ − (a⃗·b⃗)c⃗ ('BAC − CAB'). Coplanar vectors iff [a⃗ b⃗ c⃗] = 0. [a⃗×b⃗, b⃗×c⃗, c⃗×a⃗] = [a⃗ b⃗ c⃗]².",
          "trap": "Cross product is NOT associative: a⃗ × (b⃗ × c⃗) ≠ (a⃗ × b⃗) × c⃗!"
        },
        {
          "q": "Angle bisector vector between a⃗ and b⃗?",
          "a": "Internal bisector along λ(â + b̂); External bisector along λ(â − b̂) (MUST use UNIT vectors â, b̂!).",
          "trap": "Writing a⃗ + b⃗ directly without normalizing to unit vectors when |a⃗| ≠ |b⃗|."
        },
        {
          "q": "Collinearity of 3 points & Coplanarity of 4 points (Position Vectors)?",
          "a": "3 points A,B,C collinear iff x a⃗ + y b⃗ + z c⃗ = 0⃗ with x+y+z = 0 (not all 0). 4 points A,B,C,D coplanar iff [AB⃗ AC⃗ AD⃗] = 0.",
          "trap": "Always test vectors STARTING FROM A COMMON VERTEX (AB⃗, AC⃗, AD⃗), NOT raw position vectors a⃗, b⃗, c⃗!"
        },
        {
          "q": "Area of Triangle & Parallelogram via Cross Product?",
          "a": "Triangle (sides a⃗, b⃗): ½|a⃗ × b⃗|. Parallelogram (sides a⃗, b⃗): |a⃗ × b⃗|. Parallelogram (diagonals d⃗₁, d⃗₂): ½|d⃗₁ × d⃗₂|!",
          "trap": "Forgetting the factor of ½ when diagonals d⃗₁, d⃗₂ are given instead of adjacent sides!"
        },
        {
          "q": "Linear Combination & Reciprocal Vector System [Adv Key]?",
          "a": "Any 3D vector r⃗ = ([r⃗ b⃗ c⃗]a⃗ + [r⃗ c⃗ a⃗]b⃗ + [r⃗ a⃗ b⃗]c⃗) / [a⃗ b⃗ c⃗]. Reciprocal: a⃗' = (b⃗×c⃗)/[a⃗ b⃗ c⃗] satisfies a⃗·a⃗' = 1, a⃗·b⃗' = 0, [a⃗' b⃗' c⃗'] = 1/[a⃗ b⃗ c⃗].",
          "trap": "Three non-coplanar vectors ([a⃗ b⃗ c⃗] ≠ 0) form a unique 3D basis."
        },
        {
          "q": "Vector equation of a line & Cross-product equations a⃗ × r⃗ = b⃗?",
          "a": "Line through a⃗ parallel to b⃗: r⃗ = a⃗ + λb⃗ (or (r⃗ − a⃗) × b⃗ = 0⃗). Solving r⃗ × a⃗ = b⃗ (needs a⃗·b⃗ = 0): take cross with another known vector or dot with given condition to fix λa⃗!",
          "trap": "a⃗ × r⃗ = b⃗ has NO solution unless a⃗ ⊥ b⃗ (a⃗·b⃗ = 0), and infinitely many solutions r⃗ = r⃗₀ + λa⃗ when solvable."
        }
      ]
    },
    {
      "id": "math-26",
      "name": "Three-Dimensional Geometry",
      "class": "12",
      "section": "Vectors & 3D",
      "scope": "Both",
      "priority": "High",
      "weightage": 7.3,
      "books": "NCERT -> Cengage Vectors & 3D -> PYQs",
      "strategy": "#2 highest weightage chapter in JEE Main (~7.3%); nail Skew Lines shortest distance & Foot/Image in line. (Planes removed from Main 2024+, retained in Adv!)",
      "cards": [
        {
          "q": "Shortest distance between two Skew Lines r⃗ = a⃗₁ + λb⃗₁ and r⃗ = a⃗₂ + μb⃗₂?",
          "a": "SD = | (a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) | / |b⃗₁ × b⃗₂|. If parallel (b⃗₁ = b⃗₂ = b⃗): SD = |(a⃗₂ − a⃗₁) × b⃗| / |b⃗|.",
          "trap": "If lines are parallel, b⃗₁ × b⃗₂ = 0 (gives 0/0 in skew formula) — switch to the parallel-line formula!"
        },
        {
          "q": "Foot of perpendicular & image of point P in a 3D Line?",
          "a": "Write general point Q(λ) on line, enforce PQ⃗ · b⃗ = 0 to solve λ -> Q is foot; Image P' = 2Q − P.",
          "trap": "Always verify direction ratios are read from standard form (x−x₁)/a = (y−y₁)/b = (z−z₁)/c (coeff of x,y,z must be +1!)."
        },
        {
          "q": "Plane equations, Foot/Image in Plane, & Coplanar lines [Adv Key]?",
          "a": "r⃗·n⃗ = d (ax+by+cz=d). Foot/Image of (x₁,y₁,z₁): (x−x₁)/a = (y−y₁)/b = (z−z₁)/c = −k(ax₁+by₁+cz₁−d)/(a²+b²+c²) (k=1 foot, k=2 image).",
          "trap": "Angle θ between line (b⃗) and plane (n⃗) uses SIN: sinθ = |b⃗·n⃗| / (|b⃗||n⃗|), NOT cosθ!"
        },
        {
          "q": "Direction Cosines (l, m, n), Direction Ratios (a, b, c) & Angle between Lines?",
          "a": "l² + m² + n² = 1 (cos²α+cos²β+cos²γ = 1; sin²α+sin²β+sin²γ = 2). l = ±a/√(a²+b²+c²). cosθ = |(a₁a₂+b₁b₂+c₁c₂)/(√Σa₁² √Σa₂²)|.",
          "trap": "Two lines are perpendicular iff a₁a₂ + b₁b₂ + c₁c₂ = 0 (even if skew!)."
        },
        {
          "q": "Condition for two 3D lines to Intersect vs be Skew?",
          "a": "Intersecting iff Shortest Distance = 0 AND lines not parallel, i.e., det[[x₂−x₁, y₂−y₁, z₂−z₁],[a₁,b₁,c₁],[a₂,b₂,c₂]] = 0.",
          "trap": "To find intersection point, equate parametric coordinates (x₁+a₁λ = x₂+a₂μ, etc.) from x, y to solve λ, μ, then VERIFY in z!"
        },
        {
          "q": "Perpendicular distance of point P from 3D line r⃗ = a⃗ + λb⃗?",
          "a": "d = |(P⃗ − a⃗) × b⃗| / |b⃗| (fastest formula!). Or find foot Q(λ) via PQ⃗·b⃗ = 0 and compute |PQ⃗|.",
          "trap": "Standard symmetric form requires +1 coefficients on x, y, z: rewrite (2x−4)/3 as (x−2)/(3/2) FIRST!"
        },
        {
          "q": "Plane Intercept form, Parallel Plane distance & Family of Planes [Adv Key]?",
          "a": "Intercept form: x/a + y/b + z/c = 1. Parallel planes ax+by+cz+d₁=0 & d₂=0: d = |d₁−d₂|/√(a²+b²+c²). Family through intersection of P₁, P₂: P₁ + λP₂ = 0.",
          "trap": "Normalize (a,b,c) to match in both parallel plane equations before taking |d₁ − d₂|!"
        }
      ]
    },
    {
      "id": "math-27",
      "name": "Probability",
      "class": "12",
      "section": "Probability & Statistics",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.0,
      "books": "NCERT -> Cengage Algebra -> Black Book -> PYQs",
      "strategy": "Consistent high-yield chapter in both Main & Adv; master Conditional Probability, Bayes' Theorem, and Binomial distribution.",
      "cards": [
        {
          "q": "Conditional Probability, Independence, and Bayes' Theorem?",
          "a": "P(A|B) = P(A∩B)/P(B). Independent iff P(A∩B) = P(A)P(B). Bayes: P(Eᵢ|A) = [P(Eᵢ)P(A|Eᵢ)] / Σ P(Eⱼ)P(A|Eⱼ).",
          "trap": "Mutually exclusive events (P(A∩B)=0) with non-zero probabilities are NEVER independent!"
        },
        {
          "q": "Binomial Distribution Mean, Variance, and Probability?",
          "a": "P(X = r) = C(n,r) pʳ q^(n−r) (q = 1−p). Mean μ = np; Variance σ² = npq (always σ² < μ!).",
          "trap": "If a question claims Mean = 4 and Variance = 5 for a Binomial distribution, it's IMPOSSIBLE since q = σ²/μ must be ≤ 1."
        },
        {
          "q": "Total Probability & Odds in favor / against?",
          "a": "P(A) = Σ P(Eᵢ)P(A|Eᵢ). Odds in favor = m:n => P(E) = m/(m+n). Odds against = m:n => P(E) = n/(m+n).",
          "trap": "For 3 events to be mutually independent, pairwise independence alone is NOT enough — must also satisfy P(A∩B∩C) = P(A)P(B)P(C)."
        },
        {
          "q": "Addition Theorem for 3 events & At-least-one / Exactly-one formulas?",
          "a": "P(A∪B∪C) = ΣP(A) − ΣP(A∩B) + P(A∩B∩C). P(at least one) = 1 − P(none). For independent events: 1 − ∏(1 − P(Aᵢ)).",
          "trap": "P(exactly one of A,B) = P(A)+P(B)−2P(A∩B)."
        },
        {
          "q": "Random Variable Mean E(X), Variance Var(X), and Linear Scaling?",
          "a": "E(X) = Σ xᵢpᵢ; Var(X) = E(X²) − [E(X)]² = Σ xᵢ²pᵢ − μ². Scaling: E(aX+b) = aE(X)+b; Var(aX+b) = a² Var(X).",
          "trap": "Always verify Σ pᵢ = 1 first — many JEE Main questions hide an unknown constant k inside Σ pᵢ = 1!"
        },
        {
          "q": "Geometric Probability (continuous length/area ratio)?",
          "a": "P(Event) = (Favorable length/area/volume) / (Total sample space length/area/volume). Example: two numbers x,y ∈ [0,1] with |x−y| ≤ c → 1 − (1−c)².",
          "trap": "Sketch the 2D unit square [0,1]×[0,1] — area ratios solve continuous probability problems in 20 seconds!"
        },
        {
          "q": "Classic Bayes' Theorem & Independent vs Mutually Exclusive trap?",
          "a": "Bayes: P(Eᵢ|A) = [P(Eᵢ)P(A|Eᵢ)] / [Σ P(Eⱼ)P(A|Eⱼ)]. Note: Independent (P(A∩B)=P(A)P(B)) vs Mutually Exclusive (P(A∩B)=0).",
          "trap": "Two events with P(A)>0, P(B)>0 CANNOT be both independent and mutually exclusive!"
        }
      ]
    },
    {
      "id": "math-28",
      "name": "Statistics",
      "class": "11",
      "section": "Probability & Statistics",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.5,
      "books": "NCERT Class 11 Ch 15 -> PYQs (2020–26)",
      "strategy": "1 guaranteed easy question in JEE Main AND added to JEE Advanced in 2023; memorize Variance, Combined Variance, and scaling rules.",
      "cards": [
        {
          "q": "Variance (σ²), Standard Deviation (σ), and Mean Deviation?",
          "a": "σ² = (1/n)Σxᵢ² − (x̄)². Mean Deviation about M = (1/n)Σ|xᵢ − M| (minimum when M = Median!).",
          "trap": "Shift of origin (y = x + b) does NOT change σ² or MD; change of scale (y = ax + b) scales σ_y = |a|σ_x and σ²_y = a²σ²_x!"
        },
        {
          "q": "Combined Variance of two datasets (n₁, x̄₁, σ₁²) and (n₂, x̄₂, σ₂²)?",
          "a": "x̄ = (n₁x̄₁ + n₂x̄₂)/(n₁+n₂); σ² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)] / (n₁ + n₂), where dᵢ = x̄ᵢ − x̄.",
          "trap": "Forgetting the d₁² and d₂² mean-shift terms when combining two datasets!"
        },
        {
          "q": "Mean & Variance of first n natural numbers (1, 2, …, n)?",
          "a": "Mean = (n+1)/2; Variance σ² = (n² − 1)/12.",
          "trap": "For first n EVEN or ODD numbers (common difference d = 2), Variance scales by d² = 4 -> (n² − 1)/3!"
        },
        {
          "q": "Empirical Mean–Median–Mode relation & Grouped Median/Mode formulas?",
          "a": "Mode ≈ 3 Median − 2 Mean. Grouped Median = l + [(N/2 − cf)/f]·h. Grouped Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)]·h.",
          "trap": "Median is the point that MINIMIZES Mean Deviation Σ|xᵢ − M|/n, while Mean minimizes Sum of Squared Deviations Σ(xᵢ − M)²!"
        },
        {
          "q": "Coefficient of Variation (CV) & Step-deviation Variance?",
          "a": "CV = (σ / x̄) × 100 (smaller CV = more consistent dataset!). Step-deviation uᵢ = (xᵢ − A)/h → x̄ = A + h·ū, σ_x² = h²·σ_u².",
          "trap": "Adding/subtracting A shifts mean by A but leaves σ unchanged; multiplying by h scales σ by |h| and σ² by h²."
        },
        {
          "q": "Effect of adding/removing/correcting one observation on Mean & Variance?",
          "a": "Compute Σxᵢ = n·x̄ and Σxᵢ² = n(σ² + x̄²) first! Then adjust Σxᵢ and Σxᵢ² directly for the added/wrong/correct value and recompute new x̄ and σ².",
          "trap": "NEVER try to tweak σ² directly — always go back to Σxᵢ and Σxᵢ², adjust them, and compute new σ² = (Σx²_new/n_new) − (x̄_new)²!"
        },
        {
          "q": "Variance of an Arithmetic Progression (a, a+d, …, a+(n−1)d)?",
          "a": "Mean = a + (n−1)d/2; Variance σ² = [(n² − 1) / 12] · d² (depends ONLY on n and common difference d, independent of first term a!).",
          "trap": "For first n natural numbers (d=1): (n²−1)/12; for first n even or odd numbers (d=2): (n²−1)/3!"
        }
      ]
    }
  ]
});
