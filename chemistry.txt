// JEE Vault — Chemistry Complete Data Module (8 Books, 29 Chapters, 203 Flashcards)
window.JEE_DATA = window.JEE_DATA || [];
window.JEE_DATA.push({
  "subject": "Chemistry",
  "books": [
    {
      "id": "chem-ncert",
      "title": "NCERT Chemistry (Class 11 & 12, All 4 Parts)",
      "author": "NCERT",
      "subject": "Chemistry",
      "branch": "All Chemistry (Bible for Inorganic & Organic)",
      "level": "Foundation / Main",
      "bestFor": "Line-by-line Inorganic facts, Organic named reactions, Biomolecules, and exact JEE Main assertion-reason statements.",
      "shines": "Coordination Compounds, d & f Block, p-Block, Biomolecules, GOC, Amines, Surface Chemistry.",
      "trap": "Skimming NCERT tables, footnotes, and in-text examples — over 85% of JEE Main Inorganic & Biomolecules questions are lifted verbatim from NCERT."
    },
    {
      "id": "chem-nawasthi",
      "title": "Problems in Physical Chemistry for JEE",
      "author": "Narendra Awasthi (Balaji)",
      "subject": "Chemistry",
      "branch": "Physical Chemistry",
      "level": "Main + Adv",
      "bestFor": "Graded numerical mastery: Level 1 (JEE Main) -> Level 2 (JEE Advanced) -> Level 3 (Multi-correct/Integer).",
      "shines": "Mole Concept, Thermodynamics, Chemical & Ionic Equilibrium, Electrochemistry, Chemical Kinetics, Solutions.",
      "trap": "Zero theory inside — pair with coaching notes/NCERT; doing all 250+ Level 1 questions per chapter wastes time if you already ace basic drills."
    },
    {
      "id": "chem-rcm",
      "title": "Modern Approach to Chemical Calculations",
      "author": "R.C. Mukherjee",
      "subject": "Chemistry",
      "branch": "Physical Chemistry",
      "level": "Main + Adv",
      "bestFor": "Stoichiometry, redox equivalent concept, back-titration, and classic numerical intuition via solved examples.",
      "shines": "Mole Concept, Redox & Volumetric Analysis, Gas Laws, Chemical Kinetics.",
      "trap": "Dated exam format (mostly subjective); use selectively for solved examples in Mole/Redox rather than replacing N. Awasthi."
    },
    {
      "id": "chem-neeraj",
      "title": "Advanced Problems in Physical Chemistry",
      "author": "Neeraj Kumar (Pearson)",
      "subject": "Chemistry",
      "branch": "Physical Chemistry",
      "level": "Advanced Rank-Booster",
      "bestFor": "Conceptual depth and tricky multi-concept JEE Advanced Physical Chemistry problems (Level 2).",
      "shines": "Thermodynamics, Ionic Equilibrium, Electrochemistry, Atomic Structure, Solid State.",
      "trap": "Too intense for JEE Main-only prep; solve only after NCERT + PYQs are rock-solid."
    },
    {
      "id": "chem-jdlee",
      "title": "Concise Inorganic Chemistry (Adapted for JEE)",
      "author": "J.D. Lee (adapted by Sudarsan Guha)",
      "subject": "Chemistry",
      "branch": "Inorganic Chemistry",
      "level": "Advanced Rank-Booster",
      "bestFor": "Explaining the 'WHY' behind Inorganic exceptions, MOT, CFT, hydrolysis mechanisms, and Qualitative Salt Analysis.",
      "shines": "Chemical Bonding, Coordination Compounds, Qualitative Salt Analysis, Metallurgy, p-Block.",
      "trap": "Do NOT read cover-to-cover before memorizing NCERT; use as a targeted reference for Advanced-only mechanisms & salt analysis."
    },
    {
      "id": "chem-vkj",
      "title": "Problems in Inorganic Chemistry",
      "author": "V.K. Jaiswal (Balaji)",
      "subject": "Chemistry",
      "branch": "Inorganic Chemistry",
      "level": "Main + Adv",
      "bestFor": "Active-recall MCQ drilling of periodic trends, coordination isomers, and NCERT exceptions.",
      "shines": "Chemical Bonding, Coordination Compounds, Periodicity, d & f Block, Salt Analysis.",
      "trap": "Contains a few out-of-NCERT/old-syllabus facts in older editions; cross-check odd exceptions against NCERT."
    },
    {
      "id": "chem-msc",
      "title": "Advanced Problems in Organic Chemistry",
      "author": "M.S. Chouhan (Balaji)",
      "subject": "Chemistry",
      "branch": "Organic Chemistry",
      "level": "Advanced Rank-Booster",
      "bestFor": "Gold-standard mechanism, stereochemistry, reagent selectivity, and multi-step synthesis practice for JEE Advanced.",
      "shines": "GOC, Isomerism, Hydrocarbons, Haloalkanes, Alcohols/Phenols, Carbonyls, Amines.",
      "trap": "Jumping into M.S. Chouhan before mastering GOC + reaction mechanisms leads to blind guessing; always verify with the solution manual."
    },
    {
      "id": "chem-sykes",
      "title": "A Guidebook to Mechanism in Organic Chemistry / Paula Bruice",
      "author": "Peter Sykes / Paula Bruice / Morrison & Boyd",
      "subject": "Chemistry",
      "branch": "Organic Chemistry",
      "level": "Advanced Rank-Booster",
      "bestFor": "Crystal-clear conceptual understanding of electronic effects, carbocation rearrangements, SN1/SN2/E1/E2, and carbonyl chemistry.",
      "shines": "GOC, Reaction Mechanisms, Aromatic Electrophilic Substitution, Carbonyl Condensations.",
      "trap": "Foreign university textbooks lack JEE MCQ drills — read ONLY targeted chapters for conceptual clarity, never as a primary practice book."
    }
  ],
  "chapters": [
    {
      "id": "chem-01",
      "name": "Mole Concept & Stoichiometry",
      "class": "11",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.9,
      "books": "NCERT -> R.C. Mukherjee (examples) -> N. Awasthi -> PYQs",
      "strategy": "Arithmetic foundation of all Chemistry; master POAC, limiting reagent, concentration conversions, and eudiometry.",
      "cards": [
        {
          "q": "Molarity (M) vs Molality (m) conversion & dilution formula?",
          "a": "m = 1000M / (1000d − M·M_solute), where d is solution density (g/mL). Dilution: M₁V₁ = M₂V₂.",
          "trap": "Molarity & Normality change with temperature (volume expands); Molality (m) and Mole Fraction (χ) are temperature-independent."
        },
        {
          "q": "Principle of Atom Conservation (POAC) & Limiting Reagent?",
          "a": "Moles of any atom in reactants = Moles of that atom in products (no need to balance full equation). Limiting reagent has minimum (moles / stoichiometric coeff).",
          "trap": "Identifying limiting reagent by smallest mass instead of smallest (moles / coeff)."
        },
        {
          "q": "Volume strength of H₂O₂ & % labeling of Oleum?",
          "a": "Volume strength = 11.2 × Molarity = 5.6 × Normality (at STP 22.4 L). Oleum (100+x)% means x g H₂O combines with free SO₃; % free SO₃ = (80/18)x.",
          "trap": "Using 22.7 L vs 22.4 L inconsistently — standard JEE convention uses 11.2 × M unless stated otherwise."
        },
        {
          "q": "Empirical vs Molecular Formula, % composition & STP molar volume convention?",
          "a": "MF = n × EF (n = M / EF_mass). Combustion CₓHᵧO_z: %C = (12/44)(m_CO₂/m)×100; %H = (2/18)(m_H₂O/m)×100. 1 atm, 0°C → 22.4 L; IUPAC 1 bar, 0°C → 22.7 L.",
          "trap": "Check which STP standard (22.4 L vs 22.7 L) the numerical question specifies."
        },
        {
          "q": "Avogadro Number (N_A) vs Loschmidt Number (N_L)?",
          "a": "N_A = 6.022×10²³ mol⁻¹. Loschmidt N_L = 2.687×10¹⁹ cm⁻³ (ideal gas molecules per cm³ at 0°C, 1 atm).",
          "trap": "N_L is per cm³ (mL), NOT per litre!"
        },
        {
          "q": "Equivalent Weight (E = M / n-factor) for acids, bases, salts, and oxyacids of P?",
          "a": "H₃PO₄: n_f = 3; H₃PO₃: n_f = 2; H₃PO₂: n_f = 1. Salts: n_f = total +ve or −ve charge (e.g. Al₂(SO₄)₃ → n_f = 6).",
          "trap": "Only H atoms bonded to Oxygen (P–OH) are replaceable acidic protons — P–H bonds are non-acidic!"
        },
        {
          "q": "Eudiometry combustion contraction ΔV for CₓHᵧ(g) + O₂(g) (water condensed)?",
          "a": "CₓHᵧ + (x + y/4)O₂ → xCO₂ + (y/2)H₂O(l). Contraction ΔV = (1 + y/4)·V_HC. KOH absorbs CO₂ = x·V_HC.",
          "trap": "If water stays gaseous (T > 100°C), ΔV = (1 − y/4)·V_HC (negative means volume expansion!)."
        }
      ]
    },
    {
      "id": "chem-02",
      "name": "Structure of Atom",
      "class": "11",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.1,
      "books": "NCERT -> N. Awasthi -> PYQs",
      "strategy": "Overlaps with Modern Physics; focus heavily on quantum numbers, radial/angular nodes, and ψ² vs r graphs.",
      "cards": [
        {
          "q": "Radial nodes, angular nodes, and total nodes for an orbital (n, l)?",
          "a": "Radial (spherical) nodes = n − l − 1; Angular (planar/conical) nodes = l; Total nodes = n − 1.",
          "trap": "Remember 3d_z² has 2 conical nodal surfaces (still l = 2 angular nodes), not planar nodes!"
        },
        {
          "q": "Heisenberg Uncertainty Principle & de Broglie for Bohr orbit?",
          "a": "Δx · Δp ≥ h/(4π) (or Δx · Δv ≥ h/(4πm)). Circumference 2πr = nλ (standing electron wave).",
          "trap": "Confusing h/(2π) with h/(4π) in Heisenberg's inequality."
        },
        {
          "q": "Orbital angular momentum vs Spin-only magnetic moment?",
          "a": "Orbital L = √[l(l+1)] · (h/2π). Spin-only μ = √[n(n+2)] BM (n = unpaired electrons).",
          "trap": "s-orbital (l=0) has ZERO orbital angular momentum, NOT h/2π!"
        },
        {
          "q": "Aufbau (n+ℓ) exceptions for 3d/4d/5d transition metals (Cr, Cu, Mo, Pd, Ag, Au)?",
          "a": "Cr: 3d⁵4s¹ | Cu: 3d¹⁰4s¹ | Mo: 4d⁵5s¹ | Pd: 4d¹⁰5s⁰ (ONLY zero s-electron exception!) | Ag: 4d¹⁰5s¹ | Au: 4f¹⁴5d¹⁰6s¹.",
          "trap": "When forming cations, electrons ALWAYS leave the outermost ns orbital first (Fe²⁺ is 3d⁶, NOT 3d⁴4s²)."
        },
        {
          "q": "Radial probability distribution 4πr²R²(r) vs r: maxima & nodes count?",
          "a": "Number of maxima = (n − ℓ); radial nodes = (n − ℓ − 1); 4πr²R² = 0 at r = 0 for ALL orbitals (including s!).",
          "trap": "R²(r) vs r starts at a non-zero peak at r = 0 for s-orbitals, whereas 4πr²R²(r) ALWAYS starts at 0!"
        },
        {
          "q": "Allowed quantum numbers, max electrons, and exchange energy pairs?",
          "a": "Shell max = 2n²; subshell = 2(2ℓ+1); orbital = 2. Exchange energy pairs for N parallel spins = N(N−1)/2 (d⁵ has 10 pairs vs d⁴ has 6).",
          "trap": "m_ℓ ranges −ℓ to +ℓ (2ℓ+1 values); m_s = ±½ only."
        },
        {
          "q": "De Broglie + Bohr quantization & Balmer/Lyman energy shortcuts?",
          "a": "2πr = nλ (n waves fit in nth orbit). H-atom energy levels: n=1 (−13.6 eV), n=2 (−3.4 eV), n=3 (−1.51 eV), n=4 (−0.85 eV).",
          "trap": "For a SINGLE atom dropping from n₂→n₁, max photons = n₂−n₁; for a bulk sample, max lines = (n₂−n₁)(n₂−n₁+1)/2."
        }
      ]
    },
    {
      "id": "chem-03",
      "name": "Chemical Thermodynamics & Thermochemistry",
      "class": "11",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.8,
      "books": "NCERT -> N. Awasthi -> Neeraj Kumar -> PYQs",
      "strategy": "Rising JEE Main weightage (~5.8%); keep Chemistry sign convention (ΔU = q + w, w = −P_ext ΔV) strictly separate from Physics!",
      "cards": [
        {
          "q": "First Law (Chemistry convention), Enthalpy, and ΔH vs ΔU?",
          "a": "ΔU = q + w (w = −∫P_ext dV; compression is +w). ΔH = ΔU + Δn_g RT (Δn_g = gaseous products − gaseous reactants).",
          "trap": "Including solids or liquids when computing Δn_g — count ONLY gaseous moles!"
        },
        {
          "q": "Gibbs Free Energy spontaneity & equilibrium link?",
          "a": "ΔG = ΔH − TΔS (< 0 spontaneous at const T,P). ΔG° = −RT ln K = −2.303 RT log₁₀ K. ΔG = ΔG° + RT ln Q.",
          "trap": "Confusing ΔG = 0 (equilibrium) with ΔG° = 0 (which means K = 1, NOT equilibrium!)."
        },
        {
          "q": "Hess's Law via Formation vs Combustion vs Bond Enthalpies?",
          "a": "ΔH_rxn = ΣΔH_f(P) − ΣΔH_f(R) = ΣΔH_comb(R) − ΣΔH_comb(P) = ΣBE(R) − ΣBE(P).",
          "trap": "Using Products − Reactants for Bond Enthalpies or Combustion Enthalpies — both are REACTANTS − PRODUCTS!"
        },
        {
          "q": "Extensive vs Intensive properties & State vs Path functions?",
          "a": "Extensive: V, U, H, S, G, C_p, C_v, m, n. Intensive: T, P, ρ, V_m, C_p,m, pH, E°_cell, μ. State: U,H,S,G,P,V,T. Path: q, w.",
          "trap": "Ratio of two extensive properties (m/V, U/n) is intensive; E°_cell is intensive, ΔG = −nFE is extensive."
        },
        {
          "q": "Kirchhoff's Equation & ΔH_neutralization HF anomaly?",
          "a": "ΔH₂ − ΔH₁ = ΔC_p(T₂ − T₁). Strong acid + strong base = −57.3 kJ/mol. Weak acid < 57.3 kJ/mol, EXCEPT HF + NaOH = −68.6 kJ/mol (huge hydration enthalpy of small F⁻!).",
          "trap": "HF is a weak acid yet releases MORE heat than HCl on neutralization — classic JEE Main assertion-reason!"
        },
        {
          "q": "Spontaneity table for ΔG = ΔH − TΔS & Third Law residual entropy?",
          "a": "(−,+): always spont. (+,−): never spont. (−,−): spont at LOW T (< ΔH/ΔS). (+,+): spont at HIGH T (> ΔH/ΔS). Third law: S = 0 at 0 K for perfect crystal.",
          "trap": "CO, NO, N₂O, and ice have non-zero residual entropy at 0 K due to orientational disorder."
        },
        {
          "q": "Work comparison for expansion: reversible isothermal vs irreversible isothermal vs adiabatic?",
          "a": "From same (P₁,V₁) to V₂: |w_rev,iso| > |w_irrev,iso| and |w_rev,iso| > |w_rev,adi|. For COMPRESSION: |w_irrev| > |w_rev|!",
          "trap": "Compression reverses the inequality — irreversible compression always requires MORE work than reversible."
        }
      ]
    },
    {
      "id": "chem-04",
      "name": "Chemical Equilibrium",
      "class": "11",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.3,
      "books": "NCERT -> N. Awasthi -> PYQs",
      "strategy": "Master Kp–Kc conversion, degree of dissociation α from vapor density, and Le Chatelier's inert gas rules.",
      "cards": [
        {
          "q": "Kp vs Kc & Van't Hoff temperature dependence?",
          "a": "Kp = Kc (RT)^Δn_g. ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂).",
          "trap": "K depends ONLY on temperature (and stoichiometry), NEVER on pressure, volume, concentration, or catalyst."
        },
        {
          "q": "Degree of dissociation α from Vapor Density (D_theo vs d_obs)?",
          "a": "α = (D − d) / [(n − 1) d], where n = moles of products per mole of reactant dissociated.",
          "trap": "Forgetting (n − 1) in the denominator when a molecule dissociates into 3+ fragments (e.g., NH₄COONH₂ -> 3 gas moles, n−1=2)."
        },
        {
          "q": "Effect of adding an inert gas at Constant Volume vs Constant Pressure?",
          "a": "Constant V: NO shift in equilibrium (partial pressures unchanged). Constant P: Volume increases -> shifts toward MORE gaseous moles (Δn_g > 0).",
          "trap": "Thinking inert gas at constant volume shifts equilibrium because total pressure rises."
        },
        {
          "q": "Equilibrium constant K arithmetic for reversing, scaling, and adding reactions?",
          "a": "Reverse: 1/K. Multiply by n: Kⁿ. Add reactions: K₁·K₂. Subtract: K₁/K₂. Match R unit: 0.0821 (L·atm) vs 0.08314 (L·bar).",
          "trap": "Mixing R = 8.314 J with atm/bar in Kp = Kc(RT)^Δn_g is a top numerical mistake."
        },
        {
          "q": "Heterogeneous equilibrium rule (e.g., CaCO₃(s) ⇌ CaO(s) + CO₂(g))?",
          "a": "Pure solids and pure liquids have activity = 1 and are omitted from Kp, Kc, and Δn_g (here Kp = P_CO₂, Δn_g = 1).",
          "trap": "Adding extra solid CaCO₃ or CaO at constant T does NOT shift equilibrium or change P_CO₂."
        },
        {
          "q": "Le Chatelier optimization for Haber (NH₃) and Contact (SO₃) processes?",
          "a": "Both exothermic (ΔH < 0) with Δn_g < 0 → favored by HIGH P and LOW T. Industrial compromise: Haber (~700 K, 200 atm, Fe/K₂O/Al₂O₃); Contact (~720 K, 2 bar, V₂O₅).",
          "trap": "Catalyst NEVER changes K or equilibrium yield — it only speeds up reaching equilibrium."
        },
        {
          "q": "Reaction Quotient Q vs K & thermodynamic spontaneity?",
          "a": "ΔG = RT ln(Q/K). Q < K → forward; Q = K → equilibrium; Q > K → reverse.",
          "trap": "At equilibrium, forward rate = backward rate (dynamic), NOT [Reactants] = [Products]!"
        }
      ]
    },
    {
      "id": "chem-05",
      "name": "Ionic Equilibrium",
      "class": "11",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.2,
      "books": "NCERT -> N. Awasthi -> Neeraj Kumar -> PYQs",
      "strategy": "Classic JEE Advanced discriminator; master Ostwald dilution, salt hydrolysis cases, Henderson buffer pH, and Ksp common-ion effect.",
      "cards": [
        {
          "q": "pH of Weak Acid, Salt Hydrolysis (WA+SB vs SA+WB vs WA+WB)?",
          "a": "Weak acid: pH = ½(pKa − log C). WA+SB: 7 + ½(pKa + log C). SA+WB: 7 − ½(pKb + log C). WA+WB: 7 + ½(pKa − pKb) (independent of C!).",
          "trap": "For very dilute strong acid (e.g., 10⁻⁸ M HCl), NEVER write pH = 8! Include H⁺ from water (10⁻⁷ M) -> pH ≈ 6.98."
        },
        {
          "q": "Henderson–Hasselbalch equation for Acidic & Basic Buffers?",
          "a": "Acidic buffer: pH = pKa + log([Salt]/[Acid]). Basic buffer: pOH = pKb + log([Salt]/[Base]). Max buffer capacity at pH = pKa.",
          "trap": "Mixing up [Salt] and [Acid] or forgetting that pH = 14 − pOH ONLY at 25°C (Kw = 10⁻¹⁴)."
        },
        {
          "q": "Solubility product Ksp for A_x B_y & precipitation condition?",
          "a": "Ksp = xˣ yʸ S^(x+y). Precipitate forms iff Ionic Product Q_sp > Ksp. Common ion suppresses solubility S.",
          "trap": "Forgetting to raise both the stoichiometric coefficient AND solubility to powers x and y (e.g. Ca₃(PO₄)₂ -> 108 S⁵)."
        },
        {
          "q": "Ostwald Dilution Law & when the (1 − α) ≈ 1 approximation fails?",
          "a": "K_a = cα²/(1−α) ≈ cα² → α = √(K_a/c), [H⁺] = √(K_a·c) (valid only if α ≤ 0.05).",
          "trap": "If K_a/c is not small (e.g. dilute weak acid), solve quadratic cα² + K_a α − K_a = 0; approximating can give α > 1!"
        },
        {
          "q": "Acid-base indicator working range & titration indicator selection?",
          "a": "Range ≈ pK_In ± 1. Methyl orange (3.1–4.4): SA+WB or SA+SB. Phenolphthalein (8.3–10.0): WA+SB or SA+SB.",
          "trap": "For Weak Acid + Weak Base titration, there is NO sharp pH jump — neither indicator works cleanly."
        },
        {
          "q": "Diprotic weak acid (H₂A, K_a1 ≫ K_a2) & ultra-dilute strong acid pH?",
          "a": "Diprotic: [H⁺] ≈ √(K_a1·c), [A²⁻] ≈ K_a2 (independent of c!). Ultra-dilute 10⁻⁸ M HCl: include water [H⁺] → pH ≈ 6.98.",
          "trap": "Adding strong acid dissolves weak-acid salts (CaCO₃, BaF₂) via protonation, but NOT AgCl, BaSO₄, or HgS."
        },
        {
          "q": "Arrhenius, Brønsted–Lowry, and Lewis acid-base classification?",
          "a": "Brønsted acid donates H⁺ (conjugate pair differs by 1 H⁺). Lewis acid accepts e⁻ pair (BF₃, AlCl₃, Fe³⁺, CO₂). Strong acid ↔ weak conjugate base.",
          "trap": "BF₃ has no H⁺ so it is a Lewis acid ONLY, not a Brønsted acid; HSO₄⁻ and HCO₃⁻ are amphiprotic."
        }
      ]
    },
    {
      "id": "chem-06",
      "name": "Redox Reactions",
      "class": "11",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 1.7,
      "books": "NCERT -> R.C. Mukherjee -> PYQs",
      "strategy": "Foundation for Electrochemistry & titrations; nail n-factor for disproportionation and KMnO₄/K₂Cr₂O₇/iodometry.",
      "cards": [
        {
          "q": "n-factor of KMnO₄ in Acidic, Neutral/Faintly Alkaline, and Strongly Alkaline media?",
          "a": "Acidic (MnO₄⁻ -> Mn²⁺): n = 5. Neutral/Weakly basic (-> MnO₂): n = 3. Strongly basic (-> MnO₄²⁻): n = 1.",
          "trap": "For K₂Cr₂O₇ in acidic medium (Cr₂O₇²⁻ -> 2Cr³⁺), n-factor is 6 (3 per Cr × 2 Cr atoms), NOT 3!"
        },
        {
          "q": "n-factor for a Disproportionation reaction (e.g., P₄ -> PH₃ + H₂PO₂⁻)?",
          "a": "1/n_total = 1/n_ox + 1/n_red, so n_total = (n_ox · n_red)/(n_ox + n_red).",
          "trap": "Adding n_ox + n_red instead of taking their harmonic combination."
        },
        {
          "q": "Famous peroxide oxidation-state exceptions (CrO₅, H₂SO₅, H₂S₂O₈)?",
          "a": "CrO₅ (butterfly, 2 peroxo): Cr = +6. H₂SO₅ (Caro's acid, 1 peroxo): S = +6. H₂S₂O₈ (Marshall's acid, 1 peroxo): S = +6.",
          "trap": "Computing +10 for Cr in CrO₅ or +8 for S in H₂SO₅ by ignoring −1 peroxide oxygen linkages."
        },
        {
          "q": "Fractional average OS vs true individual atom OS in Fe₃O₄, C₃O₂, Br₃O₈, S₄O₆²⁻?",
          "a": "Fe₃O₄: +8/3 (one Fe²⁺, two Fe³⁺). C₃O₂: +4/3 (+2, 0, +2). Br₃O₈: +16/3 (+6, +4, +6). S₄O₆²⁻: +2.5 (+5, 0, 0, +5).",
          "trap": "Average OS is arithmetic mean; bonding structure reveals actual integer oxidation numbers."
        },
        {
          "q": "Iodometry vs Iodimetry & Na₂S₂O₃ n-factor?",
          "a": "Iodimetry: direct titration with std. I₂. Iodometry: oxidant liberates I₂ from excess KI, then titrated with Na₂S₂O₃ (starch indicator near endpoint). 2S₂O₃²⁻ + I₂ → S₄O₆²⁻ + 2I⁻ → n_f(Na₂S₂O₃) = 1, n_f(I₂) = 2.",
          "trap": "Starch is added NEAR the endpoint (pale yellow) in iodometry — adding too early traps I₂ tightly in starch!"
        },
        {
          "q": "Comproportionation vs Disproportionation rules?",
          "a": "Disproportionation: intermediate OS splits into higher + lower (Cl₂+NaOH, 2H₂O₂, 2Cu⁺, P₄+NaOH). Comproportionation: high + low → intermediate (2H₂S + SO₂ → 3S + 2H₂O).",
          "trap": "Elements in maximum OS (Mn⁺⁷, Cr⁺⁶, N⁺⁵) or minimum OS (F⁻, I⁻, S²⁻) can NEVER disproportionate."
        },
        {
          "q": "Back-titration equivalence principle?",
          "a": "Equivalents of excess reagent added = Equivalents of analyte + Equivalents of back-titrant used (N·V = M·n_f·V).",
          "trap": "Used for insoluble solids (CaCO₃) or volatile bases (NH₃); never mix molarity with normality!"
        }
      ]
    },
    {
      "id": "chem-07",
      "name": "Solutions & Colligative Properties",
      "class": "12",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.4,
      "books": "NCERT -> N. Awasthi -> PYQs",
      "strategy": "Consistent 1–2 easy-moderate numericals every JEE shift; never forget the van't Hoff factor i!",
      "cards": [
        {
          "q": "All 4 Colligative Properties with van't Hoff factor i?",
          "a": "RLVP: (P°−P)/P° = i·n₂/(i·n₂+n₁); ΔT_b = i K_b m; ΔT_f = i K_f m; Osmotic pressure π = i C R T.",
          "trap": "Forgetting i! Dissociation: i = 1 + (n−1)α; Association: i = 1 − (1 − 1/n)α (e.g. benzoic acid dimer in benzene -> i = 0.5)."
        },
        {
          "q": "Raoult's Law & positive vs negative deviations (Azeotropes)?",
          "a": "P_total = P°_A X_A + P°_B X_B; vapor mole fraction Y_A = P_A/P_total. +ve dev (ΔH>0, ΔV>0) -> Min-boiling azeotrope (EtOH+H₂O). −ve dev (ΔH<0) -> Max-boiling azeotrope (HNO₃+H₂O).",
          "trap": "Confusing liquid mole fraction X_A with vapor mole fraction Y_A (use 1/P_total = Y_A/P°_A + Y_B/P°_B)."
        },
        {
          "q": "Henry's Law for gas solubility?",
          "a": "p_gas = K_H · X_gas. Higher K_H = LOWER solubility. K_H increases with temperature (aquatic life prefers cold water).",
          "trap": "Thinking higher K_H means higher solubility — K_H is inversely proportional to solubility!"
        },
        {
          "q": "Ideal vs +ve vs −ve Raoult's Law deviation examples (NCERT mandatory list)?",
          "a": "Ideal: n-hexane+n-heptane, benzene+toluene, C₂H₅Br+C₂H₅I. +ve (min-BP azeotrope): EtOH+H₂O, CS₂+acetone, EtOH+acetone. −ve (max-BP azeotrope): HNO₃+H₂O, HCl+H₂O, CHCl₃+acetone, phenol+aniline.",
          "trap": "CHCl₃ + acetone forms H-bonds (stronger A–B attraction) → NEGATIVE deviation → max-boiling azeotrope!"
        },
        {
          "q": "Thermodynamic formulas for K_b and K_f & Water values?",
          "a": "K_b = (R M₁ T_b²)/(1000 ΔH_vap); K_f = (R M₁ T_f²)/(1000 ΔH_fus). For water: K_b = 0.52, K_f = 1.86 K·kg·mol⁻¹.",
          "trap": "K_b and K_f depend ONLY on the solvent, never on the solute."
        },
        {
          "q": "Isotonic, Hypertonic, Hypotonic & Reverse Osmosis?",
          "a": "Isotonic: i₁C₁ = i₂C₂ (0.9% w/v NaCl = normal saline). Hypertonic shrinks RBCs (plasmolysis); Hypotonic swells/bursts (hemolysis). Reverse osmosis: P_ext > π on solution side.",
          "trap": "Always compare effective osmolarity (i·C), NOT raw molarity C (0.1M BaCl₂ has i=3 > 0.1M NaCl i=2 > 0.1M urea i=1)."
        },
        {
          "q": "Nernst Distribution Law & multi-step extraction?",
          "a": "K_D = C₁/C₂ (if n-mer in solvent 2: C₁/C₂^(1/n)). Remaining solute after n extractions: w_n = w₀ [V₁/(V₁ + K_D V₂)]ⁿ.",
          "trap": "Multiple small extractions always remove MORE solute than one big extraction with the same total solvent volume."
        }
      ]
    },
    {
      "id": "chem-08",
      "name": "Electrochemistry",
      "class": "12",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.6,
      "books": "NCERT -> N. Awasthi -> Neeraj Kumar -> PYQs",
      "strategy": "Always appears in both Main & Adv; master Nernst equation, ΔG° additivity for combining half-cells, Kohlrausch's Law, and Faraday electrolysis.",
      "cards": [
        {
          "q": "Nernst Equation & combining two half-cells to find E°₃?",
          "a": "E = E° − (0.0591/n) log₁₀ Q (at 298 K). Combining half-cells: E° is INTENSIVE, so NEVER add E° directly! Use n₃E°₃ = n₁E°₁ + n₂E°₂ (via ΔG° = −nFE°).",
          "trap": "Adding E°₁ + E°₂ directly when n₁ ≠ n₂ (e.g., Fe³⁺/Fe from Fe³⁺/Fe²⁺ and Fe²⁺/Fe)."
        },
        {
          "q": "Conductance (G), Conductivity (κ), Molar Conductivity (Λ_m) & Kohlrausch's Law?",
          "a": "κ = G · (l/A) = G · G*; Λ_m = (κ × 1000)/M (S cm² mol⁻¹). Λ°_m(A_x B_y) = x λ°_+ + y λ°_−. α = Λ_m / Λ°_m.",
          "trap": "On dilution, conductivity κ DECREASES (fewer ions/cm³), while molar conductivity Λ_m INCREASES!"
        },
        {
          "q": "Faraday's Laws of Electrolysis?",
          "a": "W = (E / 96500) × I × t = (M / (n·F)) × Q. 1 Faraday = 96487 ≈ 96500 C/mol e⁻.",
          "trap": "Forgetting overpotential in aqueous NaCl electrolysis: Cl₂ evolves at anode instead of O₂ despite higher E°."
        },
        {
          "q": "Electrochemical series extremes & Li's aqueous reducing-power anomaly?",
          "a": "Strongest reducer: Li (E° = −3.05 V). Strongest oxidizer: F₂ (E° = +2.87 V). SHE: Pt|H₂(1 bar)|H⁺(1M), E° = 0.00 V.",
          "trap": "Li has high ionization enthalpy, yet is the strongest aqueous reducer due to its massive exothermic hydration enthalpy!"
        },
        {
          "q": "Electrolyte & Gas Concentration Cell EMF at 298 K?",
          "a": "Electrolyte (E°=0): E = (0.0591/n) log(C_cathode / C_anode) (spontaneous if C_cathode > C_anode). H₂ gas cell: Q = (C₁² P₂)/(C₂² P₁), n = 2.",
          "trap": "In a concentration cell, the MORE concentrated half-cell is ALWAYS the cathode (reduction)!"
        },
        {
          "q": "Debye–Hückel–Onsager plot (Λ_m vs √c) for Strong vs Weak electrolytes?",
          "a": "Strong (KCl): linear Λ_m = Λ°_m − A√c (extrapolate to c=0). Weak (CH₃COOH): steep upward curve near c=0 (use Kohlrausch's Law to find Λ°_m).",
          "trap": "Conductivity κ drops on dilution, whereas molar conductivity Λ_m RISES on dilution for BOTH strong and weak electrolytes."
        },
        {
          "q": "Primary, Secondary, Fuel Cells & Rusting reactions?",
          "a": "Mercury cell: ~1.35 V CONSTANT (no ion conc change in net reaction). Lead storage (discharge): Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O (H₂SO₄ consumed; regenerated on charging). H₂–O₂ fuel cell: ~70% efficiency.",
          "trap": "In Dry (Leclanché) cell, Zn²⁺ forms [Zn(NH₃)₄]²⁺ complex with NH₃ so gas pressure doesn't burst the cell."
        }
      ]
    },
    {
      "id": "chem-09",
      "name": "Chemical Kinetics",
      "class": "12",
      "section": "Physical Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.4,
      "books": "NCERT -> N. Awasthi -> PYQs",
      "strategy": "Rising JEE Main weightage (~4.4%); master 0th/1st/2nd order half-life scaling, parallel/sequential reactions, and Arrhenius plots.",
      "cards": [
        {
          "q": "Integrated rate laws & half-lives for 0th, 1st, and nth order?",
          "a": "0th: [A]=[A]₀−kt, t_1/2=[A]₀/(2k). 1st: k=(2.303/t)log([A]₀/[A]), t_1/2=0.693/k (indep of [A]₀!). General: t_1/2 ∝ [A]₀^(1−n).",
          "trap": "Units of k for nth order: (mol L⁻¹)^(1−n) s⁻¹ — often used to identify order directly in MCQs!"
        },
        {
          "q": "Arrhenius Equation & temperature effect on rate?",
          "a": "k = A e^(−Ea/RT); ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂). Slope of ln k vs 1/T is −Ea/R; slope of log₁₀ k vs 1/T is −Ea/(2.303R).",
          "trap": "Forgetting the 2.303 factor when the graph plots log₁₀ k instead of ln k."
        },
        {
          "q": "First-order parallel reactions (A -> B with k₁, A -> C with k₂)?",
          "a": "k_eff = k₁ + k₂; %B = [k₁/(k₁+k₂)]×100; E_a,eff = (k₁Ea₁ + k₂Ea₂)/(k₁ + k₂).",
          "trap": "Assuming catalyst changes ΔH or K_eq — a catalyst lowers Ea equally for forward & backward reactions, leaving K_eq unchanged."
        },
        {
          "q": "Rate stoichiometry, Order vs Molecularity, and Pseudo-First-Order examples?",
          "a": "Rate = −(1/a)d[A]/dt = +(1/c)d[C]/dt. Order: experimental (0, +, −, fraction). Molecularity: elementary step count (1, 2, 3 only). Pseudo-1st-order: ester hydrolysis & cane-sugar inversion (excess H₂O).",
          "trap": "Rate of disappearance (−d[A]/dt) = a × Rate of reaction — always check stoichiometric coeff 'a'!"
        },
        {
          "q": "Gas-phase 1st-order pressure formula (A(g) → B(g) + C(g))?",
          "a": "k = (2.303/t) log[P₀ / (2P₀ − P_t)] (since P_t = P₀ + x → P_A = P₀ − x = 2P₀ − P_t).",
          "trap": "Using log(P₀/P_t) instead of log[P₀/(2P₀ − P_t)] is a classic JEE Main numerical error!"
        },
        {
          "q": "Collision Theory rate equation & steric factor P?",
          "a": "k = P · Z_AB · e^(−Ea/RT), where Z_AB = collision frequency and P = orientation/probability factor.",
          "trap": "Even if molecules collide with E ≥ Ea, reaction fails unless orientation matches (hence factor P)."
        },
        {
          "q": "Consecutive 1st-order reaction (A —k₁→ B —k₂→ C): time of max [B]?",
          "a": "t_max = [1 / (k₁ − k₂)] ln(k₁ / k₂). [B]_max = [A]₀ · (k₂/k₁)^(k₂/(k₁−k₂)).",
          "trap": "At t_max, d[B]/dt = 0 so k₁[A] = k₂[B] (rate of formation = rate of consumption)."
        }
      ]
    },
    {
      "id": "chem-10",
      "name": "Solid State",
      "class": "12",
      "section": "Physical Chemistry",
      "scope": "Adv Only",
      "priority": "Med",
      "weightage": 4.0,
      "books": "NCERT (Old Ch 1) -> N. Awasthi -> Neeraj Kumar -> Adv PYQs",
      "strategy": "Removed from JEE Main 2024+, but remains a ~4–5% JEE Advanced staple; master FCC/BCC/HCP packing, voids, and Schottky/Frenkel defects.",
      "cards": [
        {
          "q": "Effective atoms Z, radius relation, and packing efficiency for SC, BCC, FCC/CCP?",
          "a": "SC: Z=1, a=2r, 52.4%. BCC: Z=2, √3a=4r, 68%. FCC: Z=4, √2a=4r, 74% (same 74% for HCP). Density ρ = (Z·M)/(N_A·a³).",
          "trap": "In a unit cell with N atoms, there are N Octahedral voids (r_void/R = 0.414) and 2N Tetrahedral voids (r_void/R = 0.225)."
        },
        {
          "q": "Schottky vs Frenkel Defects?",
          "a": "Schottky: equal cations & anions missing -> density DECREASES (NaCl, KCl, CsCl, AgBr). Frenkel: small cation shifts to interstitial site -> density UNCHANGED (ZnS, AgCl, AgBr, AgI).",
          "trap": "AgBr shows BOTH Schottky and Frenkel defects!"
        },
        {
          "q": "Ionic radius ratio (r₊/r₋) & coordination number limits?",
          "a": "0.155–0.225: CN 3 (planar); 0.225–0.414: CN 4 (tetrahedral, ZnS); 0.414–0.732: CN 6 (octahedral, NaCl); 0.732–1.0: CN 8 (cubic, CsCl).",
          "trap": "Applying simple formula without checking whether r₊/r₋ crosses a coordination threshold."
        },
        {
          "q": "7 Crystal Systems & 14 Bravais Lattices (axial parameters)?",
          "a": "Cubic (a=b=c, 90°; 3 Bravais), Tetragonal (a=b≠c, 90°; 2), Orthorhombic (a≠b≠c, 90°; 4), Monoclinic (2), Hexagonal (a=b≠c, 90°,90°,120°; 1), Rhombohedral (1), Triclinic (a≠b≠c, α≠β≠γ≠90°; 1).",
          "trap": "Orthorhombic is the ONLY system having all 4 Bravais lattices (P, B, F, I)!"
        },
        {
          "q": "Classic Ionic Crystal Structures (NaCl, CsCl, ZnS, CaF₂, Na₂O)?",
          "a": "NaCl (rock salt): 6:6 (Cl⁻ fcc, Na⁺ all Oct voids). CsCl: 8:8 (bcc-like, Z=1). ZnS (blende): 4:4 (half Tet voids). CaF₂ (fluorite): 8:4 (Ca²⁺ fcc, F⁻ all Tet). Na₂O (antifluorite): 4:8.",
          "trap": "High pressure converts NaCl (6:6) → CsCl (8:8); high temperature converts CsCl (8:8) → NaCl (6:6)."
        },
        {
          "q": "F-centers (Metal Excess) vs Metal Deficiency defects?",
          "a": "Anion vacancy trapped with e⁻ = F-center (imparts color: NaCl yellow, LiCl pink, KCl violet). ZnO heated loses O₂ → yellow (interstitial Zn²⁺ + e⁻). Metal deficiency: Fe₀.₉₃O (some Fe²⁺ replaced by Fe³⁺).",
          "trap": "F-centers make the crystal PARAMAGNETIC and colored."
        },
        {
          "q": "Magnetic ordering in solids (Ferro, Antiferro, Ferrimagnetism)?",
          "a": "Ferro (↑↑↑↑): Fe, Co, Ni, CrO₂ (permanent). Antiferro (↑↓↑↓, net 0): MnO. Ferri (↑↑↓↑, unequal antiparallel): Fe₃O₄, MgFe₂O₄, ZnFe₂O₄.",
          "trap": "Ferrimagnetic Fe₃O₄ loses ferrimagnetism and becomes paramagnetic on heating at 850 K."
        }
      ]
    },
    {
      "id": "chem-11",
      "name": "Surface Chemistry",
      "class": "12",
      "section": "Physical Chemistry",
      "scope": "Adv Only",
      "priority": "Low",
      "weightage": 3.0,
      "books": "NCERT (Old Ch 5) -> Adv PYQs",
      "strategy": "Removed from JEE Main 2024+, retained in JEE Advanced (~3%); memorize Freundlich isotherm, Hardy-Schulze rule, and gold number.",
      "cards": [
        {
          "q": "Freundlich Adsorption Isotherm & Physisorption vs Chemisorption?",
          "a": "x/m = k P^(1/n) (n ≥ 1); log(x/m) = log k + (1/n) log P. Physisorption: ΔH ~20–40 kJ/mol, multilayer, decreases with T. Chemisorption: 80–240 kJ/mol, monolayer, first increases then decreases with T.",
          "trap": "Adsorption is ALWAYS exothermic (ΔH < 0) and decreases entropy (ΔS < 0), so spontaneous only when |ΔH| > |TΔS|."
        },
        {
          "q": "Hardy–Schulze Rule & Colloid Charge examples?",
          "a": "Higher valency of OPPOSITELY charged ion -> greater coagulating power (Al³⁺ > Ba²⁺ > Na⁺ for −ve sols like As₂S₃). Positively charged sols: Fe(OH)₃, Al(OH)₃, TiO₂, Haemoglobin.",
          "trap": "Confusing Gold Number: LOWER gold number means HIGHER protective power of lyophilic colloid (Gelatin is best, lowest GN)."
        },
        {
          "q": "Critical Micelle Concentration (CMC) & Kraft Temperature (T_k)?",
          "a": "Micelles form ONLY above BOTH Kraft temperature T_k AND concentration CMC (associated colloids like soaps/detergents).",
          "trap": "Thinking micelles form at any temperature above CMC — T > T_k is also mandatory."
        },
        {
          "q": "Lyophilic vs Lyophobic sols & Peptization / Bredig's Arc?",
          "a": "Lyophilic (starch, gum, gelatin): reversible, stable, self-formed. Lyophobic (Au, As₂S₃, Fe(OH)₃): irreversible, needs stabilizer, easily coagulated. Peptization: converting fresh ppt to colloid via small electrolyte with common ion.",
          "trap": "Bredig's Arc (electrical dispersion + condensation) prepares metal sols (Au, Ag, Pt)."
        },
        {
          "q": "Optical, Kinetic, and Electrical properties of Colloids?",
          "a": "Tyndall effect (scattering; requires d ~ λ and large Δn). Brownian motion (zig-zag, prevents settling). Electrophoresis (charge migration; Zeta potential = potential diff between fixed & diffused Helmholtz layers).",
          "trap": "Tyndall effect is weak in lyophilic sols (small refractive index difference) and strong in lyophobic sols."
        },
        {
          "q": "Emulsions (O/W vs W/O) & Enzyme catalysis characteristics?",
          "a": "O/W (milk, vanishing cream; emulsifiers: proteins, gums, soaps). W/O (butter, cold cream; heavy metal fatty acid salts, lampblack). Enzymes: globular proteins, highly specific, optimum T ~298–310 K, pH 5–7.",
          "trap": "Dilution test: O/W dilutes freely with water; W/O dilutes with oil."
        },
        {
          "q": "Shape-selective catalysis (Zeolites) & ZSM-5?",
          "a": "Zeolites (aluminosilicates with honeycomb pores) catalyze based on reactant/product shape. ZSM-5 converts alcohols directly into gasoline (petrol)!",
          "trap": "Remember ZSM-5 = alcohols → gasoline (frequently tested NCERT one-liner)."
        }
      ]
    },
    {
      "id": "chem-12",
      "name": "Periodicity & Classification of Elements",
      "class": "11",
      "section": "Inorganic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.4,
      "books": "NCERT -> V.K. Jaiswal -> PYQs",
      "strategy": "62.5% of JEE Main questions here are Easy-scoring; memorize every NCERT exception in Ionization Enthalpy and Electron Gain Enthalpy!",
      "cards": [
        {
          "q": "Key Ionization Enthalpy (IE₁) & Electron Gain Enthalpy (Δ_eg H) exceptions?",
          "a": "IE₁: Be > B (2s² full), N > O (2p³ half-filled), Zn > Ga, Cd > In, Hg > Tl. Most negative Δ_eg H: Cl > F > Br > I (and S > O!) due to small 2p inter-electronic repulsion.",
          "trap": "Writing F > Cl for electron affinity — Chlorine has the highest electron affinity in the entire periodic table!"
        },
        {
          "q": "Atomic/Ionic radii trends & Isoelectronic species rule?",
          "a": "Isoelectronic (N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺): radius ∝ 1/Z. Exceptions: Ga < Al (d-block contraction); Zr ≈ Hf (Lanthanoid contraction).",
          "trap": "Assuming Ga > Al down Group 13 — poor shielding by 3d¹⁰ electrons makes r(Ga) < r(Al)!"
        },
        {
          "q": "Nature of Oxides (Acidic, Basic, Amphoteric, Neutral)?",
          "a": "Neutral: CO, NO, N₂O. Amphoteric: Al₂O₃, ZnO, PbO, SnO, BeO, Cr₂O₃, V₂O₅, Ga₂O₃, As₂O₃, Sb₂O₃. Higher oxidation state -> more acidic (Mn₂O₇ acidic, MnO basic).",
          "trap": "Forgetting the 3 neutral oxides (CO, NO, N₂O) — they are frequently tested in Match-the-Following."
        },
        {
          "q": "IUPAC systematic naming for Z > 100 & Slater's Rule (Z_eff = Z − σ)?",
          "a": "0=nil, 1=un, 2=bi, 3=tri, 4=quad, 5=pent, 6=hex, 7=sept, 8=oct, 9=enn + '-ium' (e.g. 119 = Ununennium, Uue). Slater σ for ns/np: 0.35 same shell, 0.85 (n−1), 1.00 (≤n−2).",
          "trap": "Drop final 'i' in bi/tri before 'ium' (bi+ium = bium) and one 'n' in enn+nil (ennil)."
        },
        {
          "q": "Electronegativity scales (Pauling vs Mulliken) & conversion?",
          "a": "Mulliken: χ_M = (IE + EA)/2 (in eV). Pauling conversion: χ_P = χ_M / 2.8 (in eV) = (IE + EA) / 5.6. Highest: F (4.0) > O (3.5) > N ≈ Cl (3.0).",
          "trap": "Electronegativity is NOT a fixed property of an isolated atom — it varies with hybridization (sp > sp² > sp³) and oxidation state!"
        },
        {
          "q": "Hydration Enthalpy vs Ionic Mobility in aqueous Group 1 & 2?",
          "a": "Hydration enthalpy ∝ charge / ionic radius: Li⁺ > Na⁺ > K⁺ > Rb⁺ > Cs⁺. Thus hydrated radius: Li⁺(aq) is LARGEST → ionic mobility & conductance in water: Li⁺ < Na⁺ < K⁺ < Rb⁺ < Cs⁺!",
          "trap": "Smallest bare ion (Li⁺) moves SLOWEST in water due to its giant hydration shell!"
        },
        {
          "q": "Diagonal relationships & Period-2 anomalous properties?",
          "a": "Li–Mg, Be–Al, B–Si share similar charge/radius (polarizing power). Period 2 (Li to F) has max covalency 4 (no vacant d-orbitals), forms strong pπ–pπ multiple bonds.",
          "trap": "AlF₆³⁻ exists (3d orbitals available), whereas BF₆³⁻ does NOT exist (only BF₄⁻)!"
        }
      ]
    },
    {
      "id": "chem-13",
      "name": "Chemical Bonding & Molecular Structure",
      "class": "11",
      "section": "Inorganic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 6.8,
      "books": "NCERT -> J.D. Lee (Guha) -> V.K. Jaiswal -> PYQs",
      "strategy": "#2 highest weightage chapter in Chemistry; master VSEPR shapes, MOT (14 e⁻ vs >14 e⁻ mixing), Dipole Moment, and Fajans' Rules.",
      "cards": [
        {
          "q": "Molecular Orbital Theory (MOT) s–p mixing cutoff & Bond Order?",
          "a": "≤14 e⁻ (B₂, C₂, N₂): π2p_x = π2p_y < σ2p_z. >14 e⁻ (O₂, F₂): σ2p_z < π2p_x = π2p_y. BO = ½(N_b − N_a).",
          "trap": "B₂ (10 e⁻) and O₂ (16 e⁻) are PARAMAGNETIC (2 unpaired e⁻); C₂ (12 e⁻) has 2 π-bonds and NO σ-bond!"
        },
        {
          "q": "VSEPR tricky geometries & Bent's Rule?",
          "a": "SF₄ (see-saw), ClF₃ (T-shape), XeF₄ (sq planar), XeF₆ (distorted octahedral), I₃⁻ (linear). Bent's Rule: more electronegative atoms prefer orbitals with LESS s-character (axial in TBP).",
          "trap": "In PCl₃F₂, the two F atoms occupy AXIAL positions (zero dipole moment), NOT equatorial!"
        },
        {
          "q": "Fajans' Rules & Back-Bonding (Lewis acidity of BX₃)?",
          "a": "Covalent character ↑ with small/high-charge cation, large/high-charge anion, and pseudo-noble gas (d¹⁰) config. Lewis acidity: BF₃ < BCl₃ < BBr₃ < BI₃ (2pπ–2pπ back-bonding strongest in BF₃).",
          "trap": "Thinking BF₃ is the strongest Lewis acid because F is most electronegative — back-bonding reverses the order!"
        },
        {
          "q": "Born–Haber Cycle & Lattice Energy (U) factors?",
          "a": "U ∝ (q₊ · q₋) / (r₊ + r₋). Solubility requires ΔH_hyd > U. Higher charge dominates over smaller radius (MgO >> NaCl).",
          "trap": "For large anions (CO₃²⁻, SO₄²⁻, NO₃⁻), thermal stability INCREASES down the group (less polarizing cation), whereas for small/hydrides it decreases."
        },
        {
          "q": "Bond angle trends & Drago's Rule (PH₃, H₂S, AsH₃, SbH₃)?",
          "a": "NH₃ (107°) > PH₃ (93.6°) > AsH₃ (91.8°); H₂O (104.5°) > H₂S (92°). Drago's rule: Period 3+ central atoms with lone pairs & low-EN terminal atoms (H) undergo NO hybridization — bond via pure p-orbitals (~90°)!",
          "trap": "NO₂⁺ (180°, sp) > NO₂ (134°, 1 odd e⁻) > NO₂⁻ (115°, 1 lone pair) — lone pair repels more strongly than single odd electron!"
        },
        {
          "q": "Dipole moment exceptions (NH₃ vs NF₃, CH₃Cl vs CH₃F, o/m/p-dichlorobenzene)?",
          "a": "μ(NH₃) = 1.47 D > μ(NF₃) = 0.24 D (in NF₃, N–F dipoles oppose lone-pair dipole!). μ(CH₃Cl) > μ(CH₃F) (longer C–Cl bond length beats F's EN!).",
          "trap": "CO₂, BF₃, CCl₄, PCl₅, SF₆, XeF₄, trans-2-butene all have ZERO net dipole moment despite polar bonds."
        },
        {
          "q": "Hydrogen Bonding (Inter vs Intra) & Ice density anomaly?",
          "a": "Intermolecular H-bond raises BP & viscosity (H₂O, HF, NH₃, p-nitrophenol). Intramolecular H-bond lowers BP & water solubility (o-nitrophenol, salicylaldehyde). Ice has open cage (4 H-bonds/H₂O) → lower density than liquid water.",
          "trap": "Liquid HF has stronger individual H-bonds than H₂O, yet H₂O has HIGHER boiling point (100°C vs 19.5°C) because each H₂O forms 4 H-bonds (2 donors + 2 acceptors) vs only 2 in HF!"
        }
      ]
    },
    {
      "id": "chem-14",
      "name": "p-Block Elements (Groups 13 & 14)",
      "class": "11",
      "section": "Inorganic Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 1.4,
      "books": "NCERT -> J.D. Lee (selective) -> PYQs",
      "strategy": "Streamlined in Main 2024+ to general trends & anomalous first-element behavior; Adv still tests Borax/Diborane/Silicates.",
      "cards": [
        {
          "q": "Inert Pair Effect & Group 13/14 oxidation state stability?",
          "a": "Down the group, lower OS becomes more stable due to poor d/f shielding of ns²: Tl⁺ > Tl³⁺, Pb²⁺ > Pb⁴⁺ (PbO₂ is strong oxidizer, SnCl₂ is strong reducer).",
          "trap": "TlI₃ exists as Tl⁺(I₃⁻) (triiodide of Tl⁺), NOT Tl³⁺ with 3 I⁻!"
        },
        {
          "q": "Diborane (B₂H₆) structure & Boric Acid H₃BO₃ nature?",
          "a": "B₂H₆ has four 2c–2e terminal B–H bonds and two 3c–2e banana B–H–B bridges (sp³ B). H₃BO₃ is a weak MONOBASIC Lewis acid (accepts OH⁻ from water -> [B(OH)₄]⁻ + H⁺).",
          "trap": "Calling H₃BO₃ a tribasic protic acid — it does NOT donate H⁺ directly!"
        },
        {
          "q": "Allotropes of Carbon & Silicate units?",
          "a": "Diamond (sp³, 3D, insulator), Graphite (sp², 2D layers, conductor), Fullerene C₆₀ (sp², 12 pentagons + 20 hexagons). Basic silicate unit: SiO₄⁴⁻ tetrahedral.",
          "trap": "Graphite is thermodynamically MORE stable than diamond (ΔH°_f = 0 for graphite)."
        },
        {
          "q": "Borax Bead Test & Borax (Na₂B₄O₇·10H₂O) actual formula?",
          "a": "True formula: Na₂[B₄O₅(OH)₄]·8H₂O (two sp² trigonal B + two sp³ tetrahedral B, FIVE B–O–B bridges!). Bead test (Cu²⁺ blue, Co²⁺ deep blue, Cr³⁺ green, Ni²⁺ brown) forms colored metal metaborates M(BO₂)₂.",
          "trap": "Water of crystallization is 8 H₂O (not 10!) — 2 water molecules are bound as 4 −OH groups!"
        },
        {
          "q": "Anhydrous AlCl₃ dimer structure & Amphoteric Al₂O₃?",
          "a": "AlCl₃ exists as dimer Al₂Cl₆ in vapor/non-polar solvent via 3c–4e Cl lone-pair coordinate bridges (Al is sp³ tetrahedral). In water, [Al(H₂O)₆]³⁺ is acidic.",
          "trap": "B₂H₆ has 3c–2e electron-deficient bridges, whereas Al₂Cl₆ has 3c–4e coordinate bridges!"
        },
        {
          "q": "Catenation trend in Group 14 & Silicones / Zeolites?",
          "a": "Catenation: C ≫ Si > Ge ≈ Sn (Pb none). Silicones (R₂SiO)_n are water-repellent thermal insulators; R₃SiCl acts as chain-stopper, RSiCl₃ creates cross-linking.",
          "trap": "SiCl₄ hydrolyzes readily (vacant 3d orbitals), whereas CCl₄ does NOT hydrolyze in water!"
        },
        {
          "q": "CO vs CO₂, Water Gas vs Producer Gas, and Fullerenes?",
          "a": "Water gas (syngas): CO + H₂. Producer gas: CO + N₂. CO is toxic (binds haemoglobin 300× stronger than O₂). C₆₀ has 20 hexagons + 12 pentagons.",
          "trap": "Lead (Pb) does NOT form PbI₄ because Pb⁴⁺ oxidizes I⁻ to I₂ (inert pair effect)."
        }
      ]
    },
    {
      "id": "chem-15",
      "name": "p-Block Elements (Groups 15–18)",
      "class": "12",
      "section": "Inorganic Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 1.8,
      "books": "NCERT -> J.D. Lee -> PYQs",
      "strategy": "High weightage in JEE Advanced (~11–14% total p-block); memorize Oxoacids of P/S/Cl, Xenon fluorides, and disproportionation reactions.",
      "cards": [
        {
          "q": "Basicity & P–H bonds of Phosphorus Oxoacids?",
          "a": "H₃PO₂ (hypophosphorous): 1 P–OH, 2 P–H (monobasic, strong reducer). H₃PO₃: 2 P–OH, 1 P–H (dibasic). H₃PO₄: 3 P–OH, 0 P–H (tribasic).",
          "trap": "Only H atoms attached to Oxygen (P–OH) are ionizable acidic protons — P–H bonds cause reducing power!"
        },
        {
          "q": "Hydride trends of Group 15–17 (Boiling point & Acidic strength)?",
          "a": "Acid strength increases down group (HF < HCl < HBr < HI; H₂O < H₂S < H₂Se < H₂Te). Boiling point anomalies due to H-bonding: NH₃ > SbH₃ > AsH₃ > PH₃; H₂O highest; HF > HI > HBr > HCl.",
          "trap": "NH₃ is NOT higher boiling than BiH₃ (BiH₃ > SbH₃ > NH₃ > AsH₃ > PH₃), and HF is the WEAKEST hydrohalic acid in water."
        },
        {
          "q": "Xenon compounds geometries & hydrolysis?",
          "a": "XeF₂ (linear, sp³d), XeF₄ (sq planar, sp³d²), XeF₆ (distorted oct, sp³d³), XeO₃ (pyramidal), XeOF₄ (sq pyramidal). Complete hydrolysis of XeF₄ & XeF₆ gives explosive XeO₃.",
          "trap": "XeF₆ cannot be stored in glass/quartz vessels because it reacts with SiO₂ to form XeOF₄ and XeO₃."
        },
        {
          "q": "Oxides of Nitrogen: colors, paramagnetism, and N–N bond presence?",
          "a": "Paramagnetic (odd e⁻): NO (colorless) and NO₂ (brown). Diamagnetic: N₂O (laughing gas), N₂O₃ (blue solid), N₂O₄ (colorless), N₂O₅ (colorless). N₂O₅ has N–O–N bridge (NO N–N bond!).",
          "trap": "All N oxides except N₂O & NO (neutral) are ACIDIC."
        },
        {
          "q": "Reaction of Cu & Zn with Dilute vs Conc. HNO₃ (NCERT classic!)?",
          "a": "Cu + dil. HNO₃ → NO; Cu + conc. HNO₃ → NO₂. Zn + dil. HNO₃ → N₂O; Zn + conc. HNO₃ → NO₂.",
          "trap": "Zn with DILUTE HNO₃ gives N₂O (NOT NO like Cu!)."
        },
        {
          "q": "White vs Red vs Black Phosphorus & Cl₂ + NaOH disproportionation?",
          "a": "White P₄ (tetrahedral 60° angle strain): most reactive, glows (chemiluminescence), poisonous, soluble in CS₂. Black P: most stable. Cl₂ + cold dil. NaOH → NaCl + NaOCl; Cl₂ + hot conc. NaOH → NaCl + NaClO₃.",
          "trap": "F₂ + NaOH does NOT disproportionate (F has no +ve OS): gives OF₂ (dilute) or O₂ (conc)!"
        },
        {
          "q": "Interhalogen geometries & Sulfuric acid oxoacids (Marshall's vs Oleum)?",
          "a": "XX' (linear), XX'₃ (T-shape, sp³d), XX'₅ (sq pyramidal, sp³d²), XX'₇ (IF₇, pentagonal bipyramidal, sp³d³). Interhalogens are MORE reactive than halogens (except F₂) because X–X' bond is weaker.",
          "trap": "In H₂S₂O₈ (Marshall's acid), there is an S–O–O–S peroxide bridge; in H₂S₂O₇ (Oleum), it is an S–O–S bridge."
        }
      ]
    },
    {
      "id": "chem-16",
      "name": "d & f Block Elements",
      "class": "12",
      "section": "Inorganic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.6,
      "books": "NCERT (Line-by-Line!) -> V.K. Jaiswal -> PYQs",
      "strategy": "Top-5 JEE Main Chemistry chapter (~5.6%); memorize 3d E°(M²⁺/M) values, KMnO₄/K₂Cr₂O₇ reactions, and Lanthanoid contraction.",
      "cards": [
        {
          "q": "3d-series E°(M²⁺/M) anomaly & Cu⁺ disproportionation?",
          "a": "Only Cu has POSITIVE E°(Cu²⁺/Cu) = +0.34 V (high ΔH_atom + IE not offset by ΔH_hyd). In aqueous solution, 2Cu⁺ -> Cu²⁺ + Cu (high hydration enthalpy of Cu²⁺).",
          "trap": "Cr²⁺ is a strong REDUCER (d⁴ -> d³ t₂g³ half-filled), while Mn³⁺ is a strong OXIDIZER (d⁴ -> d⁵ half-filled)!"
        },
        {
          "q": "Chromate (CrO₄²⁻) ⇌ Dichromate (Cr₂O₇²⁻) & KMnO₄ reactions?",
          "a": "Acidic medium: 2CrO₄²⁻ (yellow) + 2H⁺ -> Cr₂O₇²⁻ (orange) + H₂O. Alkaline reverses it. KMnO₄ oxidizes I⁻ -> I₂ (acidic) vs I⁻ -> IO₃⁻ (neutral/faintly alkaline)!",
          "trap": "Forgetting that neutral/alkaline KMnO₄ oxidizes I⁻ all the way to IODATE (IO₃⁻), NOT I₂!"
        },
        {
          "q": "Lanthanoid Contraction & common oxidation states (Eu, Yb, Ce, Tb)?",
          "a": "Poor 4f shielding shrinks radii from La to Lu -> 4d & 5d series have nearly identical radii (Zr≈Hf). Common OS is +3; Ce⁴⁺/Tb⁴⁺ (f⁰/f⁷) are oxidizers; Eu²⁺/Yb²⁺ (f⁷/f¹⁴) are reducers.",
          "trap": "La(OH)₃ is MOST basic and Lu(OH)₃ is LEAST basic (smaller Lu³⁺ -> more covalent Lu–O bond)."
        },
        {
          "q": "Charge-Transfer Color vs d–d Transitions in Transition Metals?",
          "a": "MnO₄⁻ (Mn⁺⁷, d⁰, purple) and Cr₂O₇²⁻ (Cr⁺⁶, d⁰, orange) / CrO₄²⁻ (yellow) have ZERO d-electrons — their intense colors come from Ligand-to-Metal Charge Transfer (LMCT), NOT d–d transitions!",
          "trap": "Sc³⁺ (d⁰), Ti⁴⁺ (d⁰), Zn²⁺ (d¹⁰), Cu⁺ (d¹⁰) are colorless (no d–d transition and no visible LMCT)."
        },
        {
          "q": "Highest oxidation states in 3d/4d/5d & Fluorides vs Oxides?",
          "a": "Highest OS in 3d: Mn (+7 in Mn₂O₇/KMnO₄); overall: Os, Ru (+8 in OsO₄, RuO₄). Oxygen stabilizes HIGHER OS than Fluorine (e.g., Mn₂O₇ exists, MnF₇ does not!) because O forms multiple pπ–dπ bonds.",
          "trap": "Zn, Cd, Hg are NOT considered transition elements because they have fully filled d¹⁰ in ground state and common +2 state."
        },
        {
          "q": "Interstitial compounds, Alloys, and Catalytic properties of d-block?",
          "a": "Interstitial (TiC, Mn₄N, Fe₃H): high MP, very hard, retain metallic conductivity, chemically inert. Catalysts (V₂O₅, Fe, Ni, TiCl₄/AlEt₃) work via variable oxidation states & surface adsorption.",
          "trap": "Mischmetal (lanthanoid alloy: ~95% Ln + 5% Fe) is used in Mg-based bullets, shells, and lighter flints."
        },
        {
          "q": "Actinoid Contraction vs Lanthanoid Contraction & Actinoid OS?",
          "a": "Actinoid contraction is GREATER from element to element than lanthanoid contraction (5f shields even poorer than 4f). Actinoids show wider variable OS (+3 to +7, e.g., Np, Pu) due to small 5f–6d–7s energy gap.",
          "trap": "ALL actinoids are radioactive; only Promethium (Pm, Z=61) is radioactive among lanthanoids."
        }
      ]
    },
    {
      "id": "chem-17",
      "name": "Coordination Compounds",
      "class": "12",
      "section": "Inorganic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 7.1,
      "books": "NCERT -> J.D. Lee (Guha) -> V.K. Jaiswal -> PYQs",
      "strategy": "#1 highest weightage Chemistry chapter in JEE Main (7.1%) & crucial in Adv; nail CFT, Spectrochemical series, Stereoisomerism, and Synergic bonding.",
      "cards": [
        {
          "q": "Spectrochemical Series (Weak -> Strong Field Ligands) & CFSE?",
          "a": "I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO. Δ_t = (4/9)Δ_o (tetrahedral are ALWAYS high spin).",
          "trap": "Co³⁺ (d⁶) with H₂O or C₂O₄²⁻ (normally weak!) forms LOW-SPIN diamagnetic complexes ([Co(H₂O)₆]³⁺, [Co(ox)₃]³⁻)!"
        },
        {
          "q": "Key Isomerism counts in Octahedral & Square Planar complexes?",
          "a": "[Ma₂b₂] sq planar: 2 GI (cis/trans), 0 OI. [M(AA)₃]: 0 GI, 2 OI (d/l). [Ma₃b₃]: 2 GI (fac/mer), 0 OI. [M(AA)₂a₂]: 2 GI, cis is optically active (total 3 stereoisomers).",
          "trap": "Square planar complexes with plane of symmetry are optically INACTIVE (unless ligand itself is chiral or unsymmetrical tetrahedral)."
        },
        {
          "q": "Synergic Bonding in Metal Carbonyls (M–CO) & EAN?",
          "a": "σ-donation (CO -> M) + π-back-bonding (filled M d-orbital -> vacant π* of CO). Stronger back-bonding -> stronger M–C bond, WEAKER/LONGER C–O bond (lower ν_CO).",
          "trap": "More negative charge on metal (e.g. [V(CO)₆]⁻ vs [Mn(CO)₆]⁺) increases π-back-bonding -> LONGER C–O bond!"
        },
        {
          "q": "Werner's Theory (Primary vs Secondary Valency) & AgCl precipitation?",
          "a": "Primary = oxidation state (ionizable, non-directional). Secondary = coordination number (non-ionizable, directional → fixes geometry). [Co(NH₃)₅Cl]Cl₂ precipitates 2 mol AgCl per mol complex (3 ions total).",
          "trap": "Counter-ions outside brackets precipitate; ligands inside brackets do NOT."
        },
        {
          "q": "Ambidentate & Chelating ligands (EDTA⁴⁻, dmg⁻, en, ox²⁻)?",
          "a": "Ambidentate (2 donor atoms, 1 binds at a time): NO₂⁻/ONO⁻, CN⁻/NC⁻, SCN⁻/NCS⁻ (gives linkage isomerism). EDTA⁴⁻ is hexadentate (2 N + 4 O donors, forms 5 five-membered chelate rings — huge chelate effect!).",
          "trap": "Chelate effect is primarily ENTROPY-DRIVEN (replacing 6 monodentate H₂O with 1 EDTA⁴⁻ increases free molecules from 2 to 7!)."
        },
        {
          "q": "VBT Inner vs Outer orbital & Ni(CO)₄ vs [Ni(CN)₄]²⁻ vs [NiCl₄]²⁻?",
          "a": "Ni(CO)₄ (Ni⁰, sp³, tetrahedral, diamagnetic). [Ni(CN)₄]²⁻ (Ni²⁺ d⁸, dsp², sq planar, diamagnetic). [NiCl₄]²⁻ (Ni²⁺ d⁸, sp³, tetrahedral, paramagnetic 2 unpaired e⁻).",
          "trap": "4d and 5d series complexes (e.g. [PtCl₄]²⁻, [PdCl₄]²⁻) are ALWAYS low-spin / square planar even with weak Cl⁻ ligands!"
        },
        {
          "q": "Jahn–Teller Distortion & Key Organometallic Catalysts (NCERT)?",
          "a": "Strongest Jahn–Teller distortion (axial elongation) occurs in unevenly occupied e_g orbitals — classically Cu²⁺ (d⁹: t₂g⁶ e_g³) and high-spin Cr²⁺/Mn³⁺ (d⁴). Catalysts: Wilkinson [RhCl(PPh₃)₃] (alkene hydrogenation); Ziegler–Natta (TiCl₄ + Al(C₂H₅)₃); Cisplatin cis-[Pt(NH₃)₂Cl₂] (anti-cancer).",
          "trap": "Trans-platin is biologically INACTIVE — only CIS-platin works against cancer!"
        }
      ]
    },
    {
      "id": "chem-18",
      "name": "s-Block Elements & Hydrogen",
      "class": "11",
      "section": "Inorganic Chemistry",
      "scope": "Adv Only",
      "priority": "Low",
      "weightage": 2.0,
      "books": "NCERT (Old Ch 9–10) -> Adv PYQs",
      "strategy": "Deleted from JEE Main 2024+, retained in JEE Advanced; focus on liquid NH₃ solutions, diagonal relationships (Li–Mg, Be–Al), and H₂O₂/hydrides.",
      "cards": [
        {
          "q": "Alkali metals in Liquid NH₃ (dilute vs concentrated)?",
          "a": "Dilute: deep BLUE, paramagnetic, conducting due to ammoniated electrons [e(NH₃)_y]⁻. Concentrated (>3M): BRONZE color, diamagnetic.",
          "trap": "Adding Fe³⁺/Fe catalyst accelerates slow evolution of H₂ gas forming metal amide (MNH₂)."
        },
        {
          "q": "Diagonal relationships (Li–Mg, Be–Al) & thermal stability of carbonates?",
          "a": "Li₂CO₃ decomposes on heating (like MgCO₃) while Na₂CO₃–Cs₂CO₃ are thermally stable. BeO & Be(OH)₂ are amphoteric (like Al).",
          "trap": "Li⁺ has the smallest ionic radius but the LARGEST hydrated radius -> LOWEST ionic mobility in water!"
        },
        {
          "q": "Hydrogen Peroxide (H₂O₂) structure & Heavy Water (D₂O)?",
          "a": "H₂O₂ has non-planar open-book structure (dihedral angle 111.5° gas, 90.2° solid). Acts as both oxidizer & reducer in acidic and basic media.",
          "trap": "Saline hydrides (NaH, CaH₂) react violently with water liberating H₂ gas; electron-deficient hydrides (B₂H₆) are Group 13."
        },
        {
          "q": "Flame test colors of ALL s-block elements (NCERT table)?",
          "a": "Li: Crimson red | Na: Golden yellow | K: Lilac/Violet | Rb: Red-violet | Cs: Blue | Ca: Brick red | Sr: Crimson | Ba: Apple green. Be & Mg give NO flame color (electrons too tightly bound!).",
          "trap": "Be and Mg do NOT impart any color to Bunsen flame — frequent MCQ trap!"
        },
        {
          "q": "Solvay Process & why K₂CO₃ cannot be made by Solvay process?",
          "a": "NH₃ + H₂O + CO₂ + NaCl → NaHCO₃↓ + NH₄Cl; heat NaHCO₃ → Na₂CO₃. Fails for K₂CO₃ because KHCO₃ is TOO SOLUBLE in water to precipitate!",
          "trap": "Only by-product of Solvay process is CaCl₂ (NH₃ is fully recovered from NH₄Cl + Ca(OH)₂)."
        },
        {
          "q": "Plaster of Paris (POP), Dead-burnt plaster, & Portland Cement gypsum role?",
          "a": "Gypsum (CaSO₄·2H₂O) heated to 393 K → POP (CaSO₄·½H₂O); above 393 K → anhydrous CaSO₄ (dead-burnt plaster). Gypsum (~2–3%) is added to cement to SLOW DOWN setting time.",
          "trap": "Do not confuse Plaster of Paris (½ H₂O) with Gypsum (2 H₂O)."
        },
        {
          "q": "Temporary vs Permanent Hardness of water & Ortho vs Para Hydrogen?",
          "a": "Temp hardness: Ca/Mg(HCO₃)₂ (removed by boiling or Clark's Ca(OH)₂). Perm: Ca/Mg Cl₂/SO₄ (removed by washing soda, Calgon Na₆P₆O₁₈, Permutit/zeolite, ion-exchange resin). Ortho-H₂ (parallel nuclear spins, 75% at RT) vs Para-H₂ (antiparallel, 100% at 0 K).",
          "trap": "Ortho and para hydrogen have IDENTICAL chemical properties, differing only in physical properties (specific heat, thermal conductivity)."
        }
      ]
    },
    {
      "id": "chem-19",
      "name": "Metallurgy (Isolation of Elements)",
      "class": "12",
      "section": "Inorganic Chemistry",
      "scope": "Adv Only",
      "priority": "Med",
      "weightage": 4.0,
      "books": "NCERT (Old Ch 6) -> J.D. Lee -> Adv PYQs",
      "strategy": "Deleted from JEE Main 2024+, still a ~4% JEE Advanced staple; memorize Ores, Ellingham Diagram, Froth Flotation depressants, and Refining methods.",
      "cards": [
        {
          "q": "Key Ores & Froth Flotation Depressant?",
          "a": "Cu: Copper pyrites (CuFeS₂), Malachite. Fe: Haematite (Fe₂O₃), Magnetite (Fe₃O₄). Zn: Zinc blende (ZnS), Calamine (ZnCO₃). Depressant NaCN separates ZnS + PbS by forming soluble Na₂[Zn(CN)₄], letting PbS froth.",
          "trap": "Cyanide process (MacArthur-Forrest) leaches Au/Ag using O₂ + CN⁻, then displaces pure metal using Zinc dust!"
        },
        {
          "q": "Ellingham Diagram (ΔG° vs T) & Self-Reduction?",
          "a": "Lower line metal reduces oxide of upper line metal. C -> CO slopes DOWNWARD (ΔS > 0, good reducer at high T); C -> CO₂ is nearly horizontal. Self-reduction: Cu₂S + 2Cu₂O -> 6Cu + SO₂ (also Pb, Hg).",
          "trap": "Below 983 K, CO is a better reducer for Fe₂O₃ than C; above 983 K, Coke (C) is better."
        },
        {
          "q": "Refining methods (Mond, Van Arkel, Zone Refining)?",
          "a": "Mond: Ni + 4CO -> Ni(CO)₄ -> Ni. Van Arkel: Zr/Ti + 2I₂ -> MI₄ -> M (removes O₂/N₂). Zone Refining: ultrapure Si, Ge, Ga (impurities more soluble in melt).",
          "trap": "Mixing up Mond (Ni with CO) vs Van Arkel (Zr/Ti with I₂)."
        },
        {
          "q": "Calcination vs Roasting & Acidic vs Basic Flux?",
          "a": "Calcination: heating carbonate/hydrated ore in ABSENCE/limited air (ZnCO₃ → ZnO + CO₂). Roasting: heating sulfide ore in EXCESS air (2ZnS + 3O₂ → 2ZnO + 2SO₂). Acidic gangue (SiO₂) + Basic flux (CaO) → CaSiO₃ slag.",
          "trap": "Copper matte is a molten mixture of Cu₂S and FeS (formed in reverberatory furnace)."
        },
        {
          "q": "Hall–Héroult Al extraction (role of Cryolite & Fluorspar)?",
          "a": "Al₂O₃ dissolved in Cryolite (Na₃AlF₆) + CaF₂ lowers melting point (~1140 K) and increases electrical conductivity. Carbon anodes burn away to CO/CO₂ (0.5 kg C per kg Al).",
          "trap": "Before electrolysis, red bauxite (Fe₂O₃/SiO₂ impurity) is purified by Baeyer's process (hot conc. NaOH dissolves amphoteric Al₂O₃)."
        },
        {
          "q": "Blast Furnace Fe zones & Cast Iron vs Wrought Iron?",
          "a": "500–800 K (upper): Fe₂O₃ reduced by CO. 900–1500 K (lower): C reduces FeO, CaO+SiO₂ → CaSiO₃ slag. Pig iron (~4% C) → Cast iron (~3% C) → Wrought iron (purest commercial Fe, <0.5% C).",
          "trap": "Blister copper gets its blistered look from escaping SO₂ gas during solidification."
        },
        {
          "q": "Electrolytic Refining vs Poling vs Liquation vs Distillation?",
          "a": "Distillation: low-BP metals (Zn, Hg). Liquation: low-MP metals (Sn, Pb). Poling: Cu/Sn containing oxide impurities (stirred with green wood poles). Electrolytic refining (Cu, Zn, Ag): impure metal = ANODE, pure = CATHODE, anode mud = Au, Ag, Pt, Se, Te.",
          "trap": "In electrolytic refining, more reactive impurities (Fe, Zn) stay in solution while noble metals (Au, Ag, Pt) settle as anode mud!"
        }
      ]
    },
    {
      "id": "chem-20",
      "name": "General Organic Chemistry (GOC) & Isomerism",
      "class": "11",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 6.6,
      "books": "NCERT -> Peter Sykes -> M.S. Chouhan -> PYQs",
      "strategy": "#3 highest weightage chapter in Chemistry; backbone of all Organic — master Resonance/Hyperconjugation, Aromaticity, Acidity/Basicity, and Stereoisomerism.",
      "cards": [
        {
          "q": "Aromatic, Anti-aromatic, and Non-aromatic (Hückel's Rule)?",
          "a": "Cyclic, planar, fully conjugated: (4n+2) π e⁻ = Aromatic (very stable); 4n π e⁻ = Anti-aromatic (highly unstable). Non-planar/unconjugated = Non-aromatic.",
          "trap": "Cyclooctatetraene (8 π e⁻) adopts a tub shape -> NON-aromatic (NOT anti-aromatic!)."
        },
        {
          "q": "Acidity & Basicity famous JEE traps (Ortho Effect & Amines in water)?",
          "a": "Ortho-substituted benzoic acids are STRONGER than benzoic acid (SIR/Ortho effect, even with −CH₃ or −OCH₃!). Aqueous basicity: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃; (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃.",
          "trap": "In GAS phase, basicity follows pure +I order: 3° > 2° > 1° > NH₃ — aqueous order changes due to solvation!"
        },
        {
          "q": "Optical isomerism: Meso compounds, R/S, and Stereoisomer counts?",
          "a": "Meso: has chiral centers BUT also POS/COS -> optically INACTIVE. Unsymmetrical molecule with n chiral centers: 2ⁿ optical isomers. Even n symmetrical: 2^(n−1) active + 2^(n/2−1) meso.",
          "trap": "Amine inversion (umbrella flip) makes chiral 3° amines (R₁R₂R₃N) unresolvable at room temp, EXCEPT bridged/aziridine or quaternary ammonium salts!"
        },
        {
          "q": "Inductive (−I) & Mesomeric (+M / −M) priority orders?",
          "a": "−I: −NF₃⁺ > −NR₃⁺ > −SR₂⁺ > −NH₃⁺ > −NO₂ > −SO₃H > −CN > −CHO > −COOH > −F > −Cl > −Br > −I > −OR > −OH. +M: −O⁻ > −NH₂ > −NHR > −OH > −OR > −NHCOR > −X.",
          "trap": "Halogens have −I > +M (net deactivating), yet direct electrophiles to ortho/para via +M resonance!"
        },
        {
          "q": "Hyperconjugation (no-bond resonance) & Keto-Enol Tautomerism % enol?",
          "a": "Stability of alkenes, carbocations, and free radicals increases with number of α-H atoms. % Enol is very high (~76–100%) in 1,3-diketones (acetylacetone) due to intramolecular H-bonding + conjugation, and 100% in phenol (aromaticity!).",
          "trap": "Bridgehead α-H CANNOT tautomerize (Bredt's rule: bridgehead double bond is too strained in small bicyclic rings!)."
        },
        {
          "q": "E/Z CIP Priority Rules & Cyclohexane Chair stability?",
          "a": "CIP: higher atomic number gets priority (I > Br > Cl > S > F > O > N > C > D > H); multiple bonds count as duplicate atoms. Cyclohexane: bulky groups (especially t-butyl) MUST occupy EQUATORIAL positions to avoid 1,3-diaxial repulsion.",
          "trap": "For butane: Anti (180°) > Gauche (60°) > Eclipsed > Fully eclipsed (0°). Exception: Ethylene glycol (HOCH₂CH₂OH) prefers GAUCHE due to intramolecular H-bonding!"
        },
        {
          "q": "Carbocation rearrangement hierarchy & Carbanion stability?",
          "a": "Carbocation stability: cyclopropylmethyl > tropylium > Ph₃C⁺ > Ph₂CH⁺ > 3° > PhCH₂⁺ ≈ allyl > 2° > 1° > Me⁺. Migratory aptitude: H > Ph > 3° > 2° > 1° > Me. Carbanion: reverse (Me⁻ > 1° > 2° > 3°; stabilized by −M/−I/aromaticity like cyclopentadienyl⁻).",
          "trap": "3° t-butyl carbocation is slightly MORE stable than benzyl (PhCH₂⁺) in solvolysis, while Ph₂CH⁺ > 3°!"
        }
      ]
    },
    {
      "id": "chem-21",
      "name": "Purification & Characterisation of Organic Compounds",
      "class": "11",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.5,
      "books": "NCERT Class 11 Ch 12 -> PYQs (2022–26)",
      "strategy": "Huge JEE Main ROI (~3.5%); memorize Lassaigne's extract colors, Kjeldahl/Dumas/Carius formulas, and distillation types.",
      "cards": [
        {
          "q": "Lassaigne's Test (Sodium Fusion Extract) for N, S, X, and N+S together?",
          "a": "N: Prussian blue Fe₄[Fe(CN)₆]₃. S: Violet with Na₂[Fe(CN)₅NO]. N+S together: Blood-red [Fe(SCN)]²⁺ (with excess Na, splits into NaCN + Na₂S). Halogens: AgCl (white, sol in NH₄OH), AgBr (pale yellow, sparingly), AgI (yellow, insol).",
          "trap": "Hydrazine (NH₂NH₂) has NO carbon, so it does NOT give Lassaigne's test for Nitrogen!"
        },
        {
          "q": "Kjeldahl's Method exceptions & Dumas vs Carius formulas?",
          "a": "Kjeldahl FAILS for Nitro (−NO₂), Azo (−N=N−), and ring-N (Pyridine)! %N(Kjeldahl) = 1.4 × N_acid × V_used / w. Carius estimates Halogens (AgX), S (BaSO₄), P (Mg₂P₂O₇).",
          "trap": "Forgetting to boil Lassaigne's extract with conc. HNO₃ before AgNO₃ test to expel HCN & H₂S."
        },
        {
          "q": "Distillation & Chromatography selection?",
          "a": "Steam distillation: steam-volatile & water-immiscible (Aniline, o-nitrophenol). Reduced pressure: decomposes below BP (Glycerol). Partition chromatography: Paper chromatography.",
          "trap": "o-Nitrophenol (intramolecular H-bond) is steam-volatile; p-nitrophenol (intermolecular H-bond) is NOT."
        },
        {
          "q": "Dumas Method (%N) & Liebig Combustion (%C, %H) formulas?",
          "a": "Dumas: %N = (28/22400) × (V_N2_at_STP / w) × 100 (works for ALL nitrogen compounds, unlike Kjeldahl!). Liebig: %C = (12/44)(m_CO₂/w)×100; %H = (2/18)(m_H₂O/w)×100.",
          "trap": "In Dumas method, subtract aqueous tension (vapor pressure of water) from atmospheric pressure before converting V_N2 to STP!"
        },
        {
          "q": "Carius Method formulas (Halogens, Sulfur, Phosphorus)?",
          "a": "%X = (At.wt_X / Mol.wt_AgX)(m_AgX / w)×100. %S = (32/233)(m_BaSO₄ / w)×100. %P = (62/222)(m_Mg₂P₂O₇ / w)×100 (or ammonium phosphomolybdate yellow ppt (NH₄)₃PO₄·12MoO₃: 31/1877).",
          "trap": "Remember 222 is molar mass of Mg₂P₂O₇ (contains TWO P atoms = 62, not 31!)."
        },
        {
          "q": "Chromatography types (Adsorption vs Partition) & R_f value?",
          "a": "Adsorption: Column & Thin-Layer Chromatography (TLC; silica gel/alumina stationary phase). Partition: Paper chromatography (water trapped in paper fibers is stationary phase!). R_f = distance moved by substance / distance moved by solvent front (always ≤ 1).",
          "trap": "More polar compound adsorbs more strongly to silica gel → moves SLOWER → LOWER R_f value!"
        },
        {
          "q": "Selecting the exact Distillation method (NCERT table)?",
          "a": "Simple: large BP diff (CHCl₃ + aniline). Fractional: close BPs (crude oil fractions). Reduced pressure: decomposes at BP (glycerol from spent lye). Steam: steam-volatile & water-immiscible (aniline + water; o-nitrophenol from p-nitrophenol).",
          "trap": "Azeotropic mixtures (95.6% ethanol-water) CANNOT be separated by fractional distillation!"
        }
      ]
    },
    {
      "id": "chem-22",
      "name": "Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)",
      "class": "11",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 5.0,
      "books": "NCERT -> M.S. Chouhan -> PYQs",
      "strategy": "Top-tier Organic chapter (~5% Main, ~13% Adv); nail carbocation rearrangements, syn/anti additions, ozonolysis, and EAS directing effects.",
      "cards": [
        {
          "q": "Alkene Hydration: Acid-catalyzed vs Oxymercuration (OMDM) vs Hydroboration (HBO)?",
          "a": "H₃O⁺: Markovnikov WITH rearrangement. OMDM (Hg(OAc)₂/H₂O, NaBH₄): Markovnikov, NO rearrangement, anti. HBO (BH₃·THF, H₂O₂/OH⁻): Anti-Markovnikov, NO rearrangement, SYN addition.",
          "trap": "Peroxide effect (Kharasch anti-Markovnikov radical addition) works ONLY for HBr, NEVER for HCl or HI!"
        },
        {
          "q": "Reductive vs Oxidative Ozonolysis & Alkyne Reductions?",
          "a": "O₃/Zn–H₂O (reductive) -> aldehydes/ketones; O₃/H₂O₂ (oxidative) -> acids/ketones. Alkyne -> cis-alkene: H₂/Lindlar (Pd/BaSO₄); -> trans-alkene: Na/liq NH₃ (Birch, anti).",
          "trap": "Birch reduction (Na/liq NH₃) does NOT reduce terminal alkynes (forms sodium acetylide salt instead!)."
        },
        {
          "q": "Electrophilic Aromatic Substitution (EAS) activating vs deactivating traps?",
          "a": "o,p-directing & activating: −O⁻, −NH₂, −OH, −OR, −R. o,p-directing & DEACTIVATING: Halogens (−F, −Cl, −Br, −I). m-directing & deactivating: −NO₂, −CN, −CHO, −COOH, −NR₃⁺.",
          "trap": "Friedel-Crafts alkylation/acylation FAILS on strongly deactivated rings (nitrobenzene) AND on Aniline (forms Lewis acid-base complex with AlCl₃)!"
        },
        {
          "q": "Alkane preparation: Wurtz, Kolbe Electrolysis, Corey–House, Soda-Lime?",
          "a": "Wurtz (2RX + 2Na/dry ether): best for symmetrical even-C alkanes (fails for 3° RX → alkene!). Kolbe (RCOO⁻ electrolysis): R–R + CO₂ at ANODE, H₂ + OH⁻ at cathode (pH rises!). Corey–House (R₂CuLi + R'X): makes unsymmetrical alkanes! Soda-lime (NaOH+CaO/Δ): loses 1 C (carbanion intermediate).",
          "trap": "CH₄ CANNOT be prepared by Wurtz or Kolbe electrolysis (minimum product is ethane C₂H₆)!"
        },
        {
          "q": "Free-radical halogenation selectivity (Br₂ vs Cl₂) & NBS Allylic Bromination?",
          "a": "Chlorination is fast & unselective (3°:2°:1° ≈ 5:3.8:1). Bromination is slow & HIGHLY selective (3°:2°:1° ≈ 1600:82:1 → almost pure 3° product!). NBS / hν selectively brominates ALLYLIC or BENZYLIC positions.",
          "trap": "Iodination of alkanes is reversible and requires an oxidizer (HIO₃ or HNO₃) to destroy HI!"
        },
        {
          "q": "Baeyer's Reagent (cold dil. KMnO₄) vs Hot KMnO₄ & OsO₄?",
          "a": "Cold dil. KMnO₄ (purple → brown MnO₂ ppt) or OsO₄/NaHSO₃: SYN-dihydroxylation (cis-alkene → meso diol; trans → racemic!). Hot acidic KMnO₄: oxidative cleavage (=CH₂ → CO₂, =CHR → RCOOH, =CR₂ → ketone).",
          "trap": "Stereochem mnemonic: CIS + SYN = MESO (CSM); TRANS + ANTI = MESO (TAM) — works for Br₂/CCl₄ (anti addition) too!"
        },
        {
          "q": "Terminal Alkyne acidic tests & Hydration (HgSO₄/H₂SO₄)?",
          "a": "Terminal alkynes (R–C≡CH) give WHITE ppt with Tollens' [Ag(NH₃)₂]⁺ and RED ppt with ammoniacal Cu₂Cl₂ (internal alkynes give NO test!). Hydration (Hg²⁺/H⁺): ethyne → acetaldehyde; ALL other alkynes → KETONES (Markovnikov + tautomerism).",
          "trap": "In Friedel–Crafts alkylation of benzene with 1-chloropropane/AlCl₃, carbocation rearranges → ISOPROPYLBENZENE (cumene) is major!"
        }
      ]
    },
    {
      "id": "chem-23",
      "name": "Haloalkanes & Haloarenes",
      "class": "12",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.6,
      "books": "NCERT -> M.S. Chouhan -> PYQs",
      "strategy": "Master SN1 vs SN2 vs E1 vs E2 competition, Walden inversion, and why aryl/vinyl halides resist SN1/SN2.",
      "cards": [
        {
          "q": "SN2 vs SN1 reactivity, stereochemistry, and solvent?",
          "a": "SN2: 1 step, Walden inversion, polar aprotic (DMSO, DMF, acetone), rate ∝ [RX][Nu], Me > 1° > 2° >> 3°. SN1: 2 steps via carbocation (rearrangement + partial racemization), polar protic, 3° > 2° > 1°.",
          "trap": "Bridgehead halides (e.g., 1-bromobicyclo[2.2.1]heptane) undergo NEITHER SN1 (planar carbocation impossible) NOR SN2 (backside blocked)!"
        },
        {
          "q": "Saytzeff (Zaitsev) vs Hofmann Elimination (E2)?",
          "a": "Small base (EtO⁻) -> Saytzeff (more substituted alkene). Bulky base (t-BuO⁻), poor leaving group (−F, −NR₃⁺, −SR₂⁺) -> Hofmann (less substituted alkene). E2 requires ANTI-periplanar H & X.",
          "trap": "In cyclohexane rings, E2 happens ONLY when both leaving group and β-H are trans-DIAXIAL!"
        },
        {
          "q": "Finkelstein, Swarts, and Sandmeyer / Benzyne reactions?",
          "a": "Finkelstein: R–Cl/Br + NaI/acetone -> R–I. Swarts: R–Br + AgF/SbF₃ -> R–F. Aryl halide + NaOH (623 K, 300 atm) -> Phenol (Dow's process).",
          "trap": "In SNAr (nucleophilic aromatic substitution), electron-withdrawing groups (−NO₂) at o/p ACCELERATE reaction (F > Cl > Br > I!)."
        },
        {
          "q": "Darzens Process (SOCl₂/Pyridine vs SOCl₂ alone SNi) & PCl₅/PCl₃?",
          "a": "R–OH + SOCl₂ (neat/ether) → R–Cl with RETENTION (SNi mechanism). R–OH + SOCl₂ + Pyridine → R–Cl with INVERSION (SN2!). Best lab method because SO₂ & HCl escape as gases.",
          "trap": "Adding pyridine flips Darzens from RETENTION to INVERSION!"
        },
        {
          "q": "Ambident Nucleophiles (KCN vs AgCN, KNO₂ vs AgNO₂)?",
          "a": "Ionic KCN → R–CN (cyanide, C-attack). Covalent AgCN → R–NC (isocyanide, N-attack). Ionic KNO₂ → R–O–N=O (alkyl nitrite). Covalent AgNO₂ → R–NO₂ (nitroalkane).",
          "trap": "Hard/ionic attacks via more negative atom; covalent Ag⁺ pulls X⁻ (carbocationic character) leading to lone-pair attack from N!"
        },
        {
          "q": "Grignard Reagent (RMgX) active-H destruction & Wurtz–Fittig / Fittig?",
          "a": "RMgX is destroyed instantly by ANY acidic H (H₂O, ROH, RCOOH, RNH₂, RC≡CH) → forms alkane R–H! Wurtz–Fittig: ArX + RX + 2Na → Ar–R. Fittig: 2ArX + 2Na → biphenyl.",
          "trap": "Never prepare a Grignard reagent from a molecule containing −OH, −NH₂, or −COOH without protecting it first!"
        },
        {
          "q": "Chloroform (CHCl₃) Phosgene oxidation & Freons / DDT?",
          "a": "CHCl₃ + ½O₂ (light/air) → COCl₂ (poisonous Phosgene) + HCl; stored in dark bottles filled to brim with ~1% ethanol (converts phosgene to harmless diethyl carbonate). DDT = p,p'-dichlorodiphenyltrichloroethane (from chloral + chlorobenzene/H₂SO₄).",
          "trap": "Freon-12 is CCl₂F₂ (made from CCl₄ via Swarts reaction with SbF₃/HF)."
        }
      ]
    },
    {
      "id": "chem-24",
      "name": "Alcohols, Phenols & Ethers",
      "class": "12",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 3.3,
      "books": "NCERT -> M.S. Chouhan -> PYQs",
      "strategy": "Master Lucas/Victor Meyer tests, Reimer–Tiemann/Kolbe, Williamson ether synthesis, and HI cleavage of ethers.",
      "cards": [
        {
          "q": "Lucas Test (conc. HCl + anhy. ZnCl₂) & Alcohol Oxidation selectivity?",
          "a": "Lucas turbidity: 3°/allylic/benzylic = immediate; 2° = 5 min; 1° = no turbidity at RT. PCC / PDC / CrO₃ stops 1° alcohol at Aldehyde; KMnO₄/Jones oxidizes to Acid; MnO₂ selectively oxidizes allylic/benzylic alcohols.",
          "trap": "Cu at 573 K dehydrogenates 1° -> aldehyde, 2° -> ketone, BUT DEHYDRATES 3° alcohol -> alkene!"
        },
        {
          "q": "Reimer–Tiemann & Kolbe–Schmitt Reactions of Phenol?",
          "a": "Reimer–Tiemann: Phenol + CHCl₃/NaOH -> Salicylaldehyde (electrophile: dichlorocarbene :CCl₂!). Kolbe: PhONa + CO₂ (4–7 atm, 400 K) -> Salicylic acid.",
          "trap": "With CCl₄/NaOH instead of CHCl₃, Reimer–Tiemann gives Salicylic Acid instead of Salicylaldehyde."
        },
        {
          "q": "Williamson Ether Synthesis & HI Cleavage of Unsymmetrical Ethers?",
          "a": "Williamson (SN2): Use 1° R–X + 3° R'O⁻ (NEVER 3° R–X -> gives alkene!). HI cleavage: if either group is 3°/benzylic/allylic -> SN1 (3° forms R–I); else SN2 (smaller group forms R–I).",
          "trap": "Phenol + Br₂/H₂O gives white ppt 2,4,6-tribromophenol, while Br₂/CS₂ (non-polar) gives mainly p-bromophenol!"
        },
        {
          "q": "Victor Meyer Test (RBC) for 1°, 2°, and 3° Alcohols?",
          "a": "ROH → RI → RNO₂ → (+HNO₂, then NaOH): 1° → nitrolic acid → BLOOD RED; 2° → pseudonitrole → BLUE; 3° → no reaction → COLORLESS (Mnemonic: R-B-C!).",
          "trap": "Do not mix up Victor Meyer (1°=Red, 2°=Blue, 3°=Colorless) with Lucas test (3°=instant, 2°=5 min, 1°=none)."
        },
        {
          "q": "Pinacol–Pinacolone Rearrangement & Cumene–Phenol Industrial Process?",
          "a": "Vicinal diol + H⁺ → loses −OH forming MOST stable carbocation → 1,2-shift (migratory order: H > Ph > Me; or electron-rich Ar > Ph) → ketone. Cumene + O₂ → Cumene hydroperoxide —H₃O⁺→ Phenol + Acetone!",
          "trap": "Cumene process yields ACETONE as the major valuable by-product alongside Phenol."
        },
        {
          "q": "Aspirin, Oil of Wintergreen, & Fries Rearrangement?",
          "a": "Salicylic acid + Ac₂O/H⁺ → Aspirin (acetylsalicylic acid). Salicylic acid + MeOH/H⁺ → Methyl salicylate (Oil of wintergreen). Phenyl ester + anhy. AlCl₃ → o- & p-hydroxyketones (Fries: low T favors para, high T favors ortho!).",
          "trap": "Aspirin does NOT give violet color with neutral FeCl₃ (phenolic −OH is acetylated), whereas Oil of Wintergreen DOES!"
        },
        {
          "q": "Epoxide (Oxirane) ring opening: Acidic vs Basic medium?",
          "a": "Basic/Neutral nucleophile (SN2): attacks LESS sterically hindered carbon. Acidic medium (SN1-like): attacks MORE substituted carbon (greater δ+ stability).",
          "trap": "Opposite regioselectivity in acidic vs basic epoxide opening is a classic JEE Advanced & Main favorite!"
        }
      ]
    },
    {
      "id": "chem-25",
      "name": "Aldehydes & Ketones",
      "class": "12",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 3.2,
      "books": "NCERT -> M.S. Chouhan -> PYQs",
      "strategy": "Massive JEE Advanced favorite (~14% with Carboxylic Acids); master Aldol, Cannizzaro, Haloform, Wolff–Kishner vs Clemmensen, and Wittig/Perkin.",
      "cards": [
        {
          "q": "Aldol vs Cannizzaro Reaction requirements?",
          "a": "Aldol: requires at least one α-H + dil. base -> β-hydroxy carbonyl (heat -> α,β-unsaturated). Cannizzaro: NO α-H + conc. NaOH -> disproportionation to alcohol + carboxylate salt.",
          "trap": "2-Methylpropanal (has 1 α-H) can undergo Cannizzaro at high T/conc. base; in crossed Cannizzaro with HCHO, HCHO is ALWAYS oxidized to formate (HCOO⁻)!"
        },
        {
          "q": "Clemmensen vs Wolff–Kishner Reduction & Haloform (Iodoform) Test?",
          "a": "Both reduce C=O -> CH₂. Clemmensen (Zn-Hg/HCl): acidic (avoid acid-sensitive −OH/alkene!). Wolff–Kishner (NH₂NH₂/OH⁻): basic (avoid base-sensitive −X/ester!). Iodoform (I₂/NaOH): positive for CH₃CO− or CH₃CH(OH)−.",
          "trap": "Esters/acids/amides with CH₃CO− (like ethyl acetate) do NOT give positive Iodoform test!"
        },
        {
          "q": "Tollens', Fehling's, and Schiff's Test selectivity?",
          "a": "Tollens' ([Ag(NH₃)₂]⁺): ALL aldehydes (aliphatic + aromatic) + HCOOH + α-hydroxy ketones! Fehling's (Cu²⁺): aliphatic aldehydes ONLY (NOT benzaldehyde!).",
          "trap": "Fructose (a ketose!) gives positive Tollens' & Fehling's because it tautomerizes to glucose/mannose in base!"
        },
        {
          "q": "Selective Aldehyde Syntheses (Rosenmund, Stephen, DIBAL-H, Etard, Gattermann–Koch)?",
          "a": "Rosenmund: RCOCl + H₂/Pd–BaSO₄ (poisoned with S/quinoline) → RCHO. Stephen: RCN + SnCl₂/HCl → RCHO. DIBAL-H (−78°C): RCN or RCOOR' → RCHO. Etard: Toluene + CrO₂Cl₂/CS₂ → PhCHO. Gattermann–Koch: Benzene + CO/HCl/AlCl₃ → PhCHO.",
          "trap": "HCHO CANNOT be prepared by Rosenmund reduction because formyl chloride (HCOCl) is unstable at room temp!"
        },
        {
          "q": "Nucleophilic addition reactivity order & 2,4-DNP / Bisulfite tests?",
          "a": "Reactivity: HCHO > CH₃CHO > PhCHO > CH₃COCH₃ > PhCOCH₃ > Ph₂CO (sterics + electronics). 2,4-DNP (Brady's reagent): yellow/orange/red ppt for ALL aldehydes & ketones. NaHSO₃: white crystalline adduct for aldehydes & methyl ketones only!",
          "trap": "Bulky ketones like acetophenone (PhCOCH₃) or benzophenone do NOT form NaHSO₃ adduct (too hindered)."
        },
        {
          "q": "Perkin, Wittig, and Baeyer–Villiger Oxidation?",
          "a": "Perkin: ArCHO + (CH₃CO)₂O / CH₃COONa → cinnamic acid. Wittig: R₂C=O + Ph₃P=CHR' → R₂C=CHR' (exact C=C position, no rearrangement!). Baeyer–Villiger: RCOR' + RCO₃H → ester (migratory order: H > 3° > cyclohexyl > 2° ≈ Ph > 1° > Me).",
          "trap": "In Baeyer–Villiger, oxygen inserts on the side of the group with HIGHER migratory aptitude (aldehydes give carboxylic acids via H-shift)."
        },
        {
          "q": "Acetal/Ketal protection & Aldol intramolecular ring size?",
          "a": "Aldehyde/ketone + ethylene glycol/dry HCl → cyclic acetal/ketal (stable to bases, Grignard, LiAlH₄; hydrolyzed back by dil. H₃O⁺!). Intramolecular aldol strongly favors 5- and 6-membered rings.",
          "trap": "Hydrazone/oxime/2,4-DNP formation requires OPTIMUM pH ~3.5–4.5 (too acidic protonates NH₂ nucleophile; too basic prevents H₂O loss!)."
        }
      ]
    },
    {
      "id": "chem-26",
      "name": "Carboxylic Acids & Derivatives",
      "class": "12",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 1.5,
      "books": "NCERT -> M.S. Chouhan -> PYQs",
      "strategy": "Focus on relative reactivity of acid derivatives, HVZ reaction, decarboxylation (β-keto acids), and Esterification/LiAlH₄ vs NaBH₄.",
      "cards": [
        {
          "q": "Reactivity order of Acid Derivatives toward Nucleophilic Acyl Substitution?",
          "a": "Acid chloride (RCOCl) > Anhydride > Ester > Amide (RCONH₂) (governed by leaving group basicity & resonance).",
          "trap": "NaBH₄ reduces ONLY aldehydes, ketones, and acid chlorides (NOT esters, acids, amides); LiAlH₄ reduces ALL of them!"
        },
        {
          "q": "Hell–Volhard–Zelinsky (HVZ) & Soda-Lime / Thermal Decarboxylation?",
          "a": "HVZ: RCH₂COOH + X₂/Red P -> α-halo acid (requires α-H). β-keto acids & malonic acid decarboxylate cleanly on gentle heating (6-membered cyclic transition state).",
          "trap": "Formic acid (HCOOH) is the only carboxylic acid that reduces Tollens' & KMnO₄ (contains hidden −CHO group)."
        },
        {
          "q": "Acidic strength order of substituted carboxylic acids?",
          "a": "CF₃COOH > CCl₃COOH > HCOOH > PhCOOH > CH₃COOH. Among dicarboxylic: Oxalic > Malonic > Succinic > Glutaric (pKa₁).",
          "trap": "Maleic acid (cis) has LOWER pKa₁ than Fumaric acid (trans) (intramolecular H-bond stabilizes mono-anion), but HIGHER pKa₂!"
        },
        {
          "q": "Fischer Esterification mechanism (¹⁸O isotopic labeling) & reactivity?",
          "a": "RCOOH + R'¹⁸OH —H⁺→ RCO¹⁸OR' + H₂O (acyl–oxygen cleavage: the −OH of water comes from the ACID, NOT the alcohol!). Rate: MeOH > 1° > 2° > 3° alcohol.",
          "trap": "For 3° alcohols (t-BuOH), protonation gives carbocation (alkyl–oxygen cleavage) or alkene elimination instead!"
        },
        {
          "q": "Hunsdiecker, Schmidt, and Curtius Reactions?",
          "a": "Hunsdiecker: RCOOAg + Br₂/CCl₄ → R–Br + CO₂ (1 C less, radical). Schmidt: RCOOH + HN₃/H₂SO₄ → RNH₂ (1 C less). Curtius: RCON₃/Δ → R–N=C=O → RNH₂ (retention of stereochem).",
          "trap": "With I₂ instead of Br₂, RCOOAg (2:1) gives an ESTER RCOOR (Birnbaum–Simonini reaction)!"
        },
        {
          "q": "Acidic strength of substituted Benzoic Acids (Ortho Effect & p-groups)?",
          "a": "o-NO₂ > o-OH (salicylic, H-bond!) > o-Cl > o-Me > Benzoic acid! Para: p-NO₂ > p-Cl > H > p-Me > p-OMe. Note: m-OMe > H (−I only, no +M!) > p-OMe (+M dominates).",
          "trap": "o-Toluic acid (o-Me) is STRONGER than benzoic acid due to steric inhibition of resonance (SIR / Ortho Effect)!"
        },
        {
          "q": "Claisen Condensation & Heating effects on Dicarboxylic Acids (Blanc's Rule)?",
          "a": "Claisen: 2 RCH₂COOR' + NaOR' → β-keto ester (needs TWO α-H!). Heating diacids: Oxalic (2C) → CO+CO₂; Malonic (3C) → AcOH+CO₂; Succinic (4C)/Glutaric (5C) → cyclic ANHYDRIDE; Adipic (6C)/Pimelic (7C) → cyclic KETONE (5/6-ring) + CO₂!",
          "trap": "Mnemonic for diacids: 'O My Such Good Apple Pie' (2,3,4,5,6,7 carbons: 2,3 decarboxylate; 4,5 anhydrides; 6,7 cyclic ketones)."
        }
      ]
    },
    {
      "id": "chem-27",
      "name": "Amines & Diazonium Salts",
      "class": "12",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.1,
      "books": "NCERT -> M.S. Chouhan -> PYQs",
      "strategy": "Rising JEE Main weightage (~4.1%); master Hoffmann Bromamide, Gabriel Phthalimide, Hinsberg test, Carbylamine, and Diazonium coupling.",
      "cards": [
        {
          "q": "Hinsberg's Test (PhSO₂Cl) & Carbylamine Test (CHCl₃/KOH)?",
          "a": "Hinsberg: 1° amine -> alkali-soluble sulfonamide; 2° -> alkali-insoluble ppt; 3° -> no reaction. Carbylamine: ONLY 1° amines (aliphatic/aromatic) give foul-smelling isocyanide (R–NC).",
          "trap": "Gabriel Phthalimide synthesis prepares ONLY 1° ALIPHATIC amines — it FAILS for Aniline (aryl halides don't undergo SN2)!"
        },
        {
          "q": "Hoffmann Bromamide Degradation & Diazonium Salt Sandmeyer/Gattermann?",
          "a": "RCONH₂ + Br₂/4NaOH -> RNH₂ (1 carbon LESS, retention of chiral config via nitrene/isocyanate). ArN₂⁺Cl⁻ + CuX/HX -> ArX (Sandmeyer); + H₃PO₂/H₂O or EtOH -> ArH; + HBF₄/Δ -> ArF (Balz-Schiemann).",
          "trap": "Direct nitration of Aniline (HNO₃/H₂SO₄) gives 47% META-nitroaniline (protonated −NH₃⁺ is meta-directing)! Protect with Ac₂O first."
        },
        {
          "q": "Azo-Dye Coupling pH conditions?",
          "a": "ArN₂⁺ + Phenol -> p-hydroxyazobenzene (orange dye) in WEAKLY ALKALINE medium (pH 9–10). ArN₂⁺ + Aniline -> yellow dye in WEAKLY ACIDIC medium (pH 4–5).",
          "trap": "Strongly acidic medium protonates Aniline (kills coupling); strongly basic converts ArN₂⁺ to unreactive diazohydroxide."
        },
        {
          "q": "Basicity order of substituted Anilines (p-OMe, p-Me, H, m-OMe, p-Cl, p-NO₂)?",
          "a": "p-OMe > p-Me > m-Me > Aniline > m-OMe > p-Cl > m-Cl > p-NO₂ > o-NO₂. Ortho-substituted anilines are WEAKER than aniline (SIP: steric inhibition of protonation!).",
          "trap": "Notice the OPPOSITE ortho effect: ortho-benzoic acids are STRONGER acids, while ortho-anilines are WEAKER bases!"
        },
        {
          "q": "Aniline Electrophilic Substitution traps (Bromination, Nitration, Sulfonation)?",
          "a": "Br₂/H₂O → instant white ppt 2,4,6-tribromoaniline (protect with Ac₂O to get p-bromoaniline). Conc. H₂SO₄ (453–473 K) → Sulfanilic acid (exists as ZWITTERION ⁺H₃N–C₆H₄–SO₃⁻; does NOT give Friedel–Crafts!).",
          "trap": "Sulfanilic acid is soluble in NaOH (loses H⁺ from −NH₃⁺) but INSOLUBLE in dil. HCl!"
        },
        {
          "q": "Libermann Nitroso Test & HNO₂ reactions with 1°, 2°, 3° Amines?",
          "a": "1° aliphatic + HNO₂ → ROH + N₂↑ (quantitative!). 1° aromatic (0–5°C) → ArN₂⁺Cl⁻. 2° (aliphatic/aromatic) + HNO₂ → yellow oily N-nitrosoamine (gives green→red→blue with phenol/H₂SO₄/NaOH = Libermann test!). 3° aromatic → p-nitroso green compound.",
          "trap": "1° aliphatic amines give N₂ gas even at 0°C (aliphatic diazonium salts are unstable and rearrange via carbocation!)."
        },
        {
          "q": "Mendius Reduction & Reductive Amination?",
          "a": "Mendius: R–C≡N + Na/EtOH (or LiAlH₄ or H₂/Ni) → R–CH₂NH₂ (1° amine, same carbon count). Reductive amination: R₂C=O + NH₃/R'NH₂ + H₂/Ni (or NaBH₃CN) → amine.",
          "trap": "Hydrolysis of R–NC (isocyanide) gives 1° amine + HCOOH, while reduction gives 2° N-methylamine (R–NH–CH₃)!"
        }
      ]
    },
    {
      "id": "chem-28",
      "name": "Biomolecules & Polymers [Adv]",
      "class": "12",
      "section": "Organic Chemistry",
      "scope": "Both",
      "priority": "High",
      "weightage": 4.0,
      "books": "NCERT Class 12 Ch 14 (& Old Ch 15 for Adv) -> PYQs",
      "strategy": "Consistent 4% easy-marks chapter in JEE Main; memorize reducing sugars, amino acid pI, DNA/RNA bases, vitamins, and (for Adv) Polymers.",
      "cards": [
        {
          "q": "Reducing vs Non-reducing Sugars & Mutarotation?",
          "a": "All monosaccharides + Maltose & Lactose are REDUCING (free hemiacetal). SUCROSE (α-D-Glucose C1–C2 β-D-Fructose) is NON-REDUCING and shows NO mutarotation.",
          "trap": "Sucrose hydrolysis is called 'Inversion of cane sugar' because optical rotation flips from +66.5° (dextro) to −19.9° (laevo)."
        },
        {
          "q": "Essential Amino Acids, Zwitterion & Isoelectric Point (pI)?",
          "a": "At pI, amino acid has zero net charge (minimum solubility). Neutral AA: pI = (pKa₁+pKa₂)/2. Acidic (Asp, Glu): average of two lower pKa; Basic (Lys, Arg, His): average of two higher pKa.",
          "trap": "Glycine is the ONLY naturally occurring α-amino acid that is optically INACTIVE (achiral)."
        },
        {
          "q": "Vitamins (Water vs Fat soluble) & Key Polymers [Adv Only]?",
          "a": "Fat-soluble: A, D, E, K (stored in liver). Water-soluble: B-complex, C (except B12, not stored). Polymers [Adv]: Nylon-6,6 (adipic + hexamethylenediamine), Nylon-6 (caprolactam), Bakelite (phenol + HCHO), Buna-S/N.",
          "trap": "Vitamin B12 contains COBALT (Co) and CAN be stored in the human body despite being water-soluble!"
        },
        {
          "q": "Glucose open-chain reactions (HI, Br₂-water, HNO₃, Ac₂O, NH₂OH, HCN)?",
          "a": "HI/Red P (Δ) → n-hexane (6C straight chain). Br₂/H₂O (mild) → Gluconic acid (−CHO only). Conc. HNO₃ (strong) → Saccharic acid (both ends −COOH). Ac₂O → pentaacetate (5 −OH).",
          "trap": "Glucose pentaacetate does NOT react with NH₂OH (proves cyclic hemiacetal structure with no free −CHO!)."
        },
        {
          "q": "Anomers vs Epimers & Disaccharide/Polysaccharide Glycosidic Linkages?",
          "a": "Anomers differ at C1 (α vs β D-glucose). Epimers: Glucose & Mannose (C2); Glucose & Galactose (C4). Maltose: α(1→4) Glu–Glu. Lactose: β(1→4) Gal–Glu. Sucrose: α-C1(Glu)–β-C2(Fru). Starch (Amylose α-1,4; Amylopectin α-1,4 & α-1,6). Cellulose: β(1→4).",
          "trap": "Amylose (15–20% of starch) is water-SOLUBLE; Amylopectin (80–85%) is water-INSOLUBLE!"
        },
        {
          "q": "Protein 1°/2°/3°/4° structure, Denaturation, and DNA vs RNA?",
          "a": "Denaturation (heat/pH) destroys 2° & 3° structure (H-bonds/disulfide) while 1° peptide sequence stays intact! DNA: deoxyribose, A–T (2 H-bonds), G–C (3 H-bonds). RNA: ribose, Uracil replaces Thymine.",
          "trap": "Chargaff's rule (A = T, G = C) applies to double-stranded DNA ONLY, not single-stranded RNA."
        },
        {
          "q": "Essential Vitamin Deficiency Diseases (NCERT exact table)?",
          "a": "A: Night blindness/xerophthalmia | B₁ (Thiamine): Beri-beri | B₂: Cheilosis | B₆: Convulsions | B₁₂: Pernicious anaemia | C: Scurvy | D: Rickets | E: Muscular weakness/RBC fragility | K: Slow blood clotting.",
          "trap": "Nucleoside = Base + Sugar; Nucleotide = Base + Sugar + Phosphate (linked via 5'–3' phosphodiester bonds)."
        }
      ]
    },
    {
      "id": "chem-29",
      "name": "Practical Chemistry & Qualitative Salt Analysis",
      "class": "12",
      "section": "Practical Chemistry",
      "scope": "Both",
      "priority": "Med",
      "weightage": 2.3,
      "books": "NCERT Lab Manual -> J.D. Lee (Salt Analysis) -> PYQs",
      "strategy": "High-yield in JEE Advanced (~7 marks!) and steady in JEE Main (2.3%); memorize cation group reagents, colors, and anion confirmatory tests.",
      "cards": [
        {
          "q": "Cation Group Reagents (Groups I to V)?",
          "a": "Grp I (Pb²⁺, Ag⁺, Hg₂²⁺): dil. HCl. Grp II (Cu²⁺, Pb²⁺, Bi³⁺, Cd²⁺, As³⁺): H₂S in dil. HCl. Grp III (Fe³⁺, Al³⁺, Cr³⁺): NH₄OH + NH₄Cl. Grp IV (Zn²⁺, Mn²⁺, Ni²⁺, Co²⁺): H₂S in NH₄OH. Grp V (Ba²⁺, Sr²⁺, Ca²⁺): (NH₄)₂CO₃.",
          "trap": "NH₄Cl is added before NH₄OH in Group III to suppress OH⁻ via common-ion effect so Mg(OH)₂ and Group IV hydroxides don't precipitate prematurely!"
        },
        {
          "q": "Signature Confirmatory Tests (Brown Ring, Chromyl Chloride, Nessler's, DMG)?",
          "a": "NO₃⁻: Brown ring [Fe(H₂O)₅NO]SO₄. Cl⁻: Chromyl chloride CrO₂Cl₂ (red vapors; FAILS for HgCl₂, AgCl, PbCl₂, SnCl₂!). NH₄⁺: Nessler's (K₂HgI₄/KOH) -> brown ppt. Ni²⁺: DMG -> rosy-red ppt.",
          "trap": "Covalent chlorides (AgCl, HgCl₂, PbCl₂, SbCl₃) do NOT give the Chromyl Chloride test!"
        },
        {
          "q": "Key Salt Colors & Titration Indicators?",
          "a": "CuS/PbS/Ag₂S/HgS = Black; CdS/As₂S₃ = Yellow; ZnS = White; MnS = Buff/Pink; Fe(OH)₃ = Reddish-brown; Cr(OH)₃ = Green. KMnO₄ is a self-indicator (colorless -> pale pink).",
          "trap": "Dil. HCl is NOT used to acidify KMnO₄ titrations because KMnO₄ oxidizes Cl⁻ to Cl₂ — always use dil. H₂SO₄!"
        },
        {
          "q": "Key Anion Tests (CO₃²⁻, S²⁻, NO₂⁻, NO₃⁻, SO₄²⁻, Cl⁻, Br⁻, I⁻)?",
          "a": "dil. H₂SO₄: CO₃²⁻ (CO₂ turns limewater milky), S²⁻ (rotten egg H₂S turns Pb(OAc)₂ paper black), NO₂⁻ (brown NO₂ + starch-KI blue). conc. H₂SO₄: Cl⁻ (HCl white fumes w/ NH₃), Br⁻ (red-brown Br₂), I⁻ (violet I₂), NO₃⁻ (brown NO₂ intensified w/ Cu turnings). SO₄²⁻: BaCl₂ → white BaSO₄ insol in conc. HCl.",
          "trap": "Excess CO₂ turns milky CaCO₃ clear again by forming soluble Ca(HCO₃)₂!"
        },
        {
          "q": "Key Cation Confirmatory Tests (Fe³⁺, Cu²⁺, Al³⁺, Zn²⁺, Pb²⁺, Ca²⁺/Ba²⁺/Mg²⁺)?",
          "a": "Fe³⁺: K₄[Fe(CN)₆] → Prussian blue; KSCN → blood red. Cu²⁺: excess NH₄OH → deep blue [Cu(NH₃)₄]²⁺; K₄[Fe(CN)₆] → chocolate brown. Al³⁺: gelatinous white Al(OH)₃ (blue lake w/ litmus). Pb²⁺: KI → yellow PbI₂ (soluble in hot water, golden spangles!). Ba²⁺: K₂CrO₄ → yellow BaCrO₄.",
          "trap": "Zn(OH)₂ and Al(OH)₃ are BOTH white and dissolve in excess NaOH, but ONLY Zn(OH)₂ dissolves in excess NH₄OH!"
        },
        {
          "q": "Organic Functional Group Lab Tests (NCERT Unit 20)?",
          "a": "Alcohol: Ceric ammonium nitrate → red color; Na metal → H₂ bubbles. Phenol: neutral FeCl₃ → violet/blue. Aldehyde/Ketone: 2,4-DNP → orange-red ppt. Carboxylic acid: NaHCO₃ → brisk CO₂ effervescence. 1° Aromatic amine: diazotization + β-naphthol → scarlet-red azo dye.",
          "trap": "Picric acid (2,4,6-trinitrophenol) and squaric acid are phenols strong enough to give NaHCO₃ effervescence!"
        },
        {
          "q": "Inorganic & Organic Preparations in NTA Practical Chemistry (Unit 20)?",
          "a": "Mohr's Salt: FeSO₄·(NH₄)₂SO₄·6H₂O (add dil. H₂SO₄ to prevent Fe²⁺ hydrolysis!). Potash Alum: K₂SO₄·Al₂(SO₄)₃·24H₂O. Acetanilide: Aniline + Ac₂O/glacial AcOH. Aniline yellow: PhN₂⁺Cl⁻ + Aniline (weakly acidic).",
          "trap": "Mohr's salt is a DOUBLE salt (gives tests for Fe²⁺, NH₄⁺, SO₄²⁻ individually) and is a primary standard against KMnO₄."
        }
      ]
    }
  ]
});
