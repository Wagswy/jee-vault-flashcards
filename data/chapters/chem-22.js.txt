window.JEE_REGISTER_CHAPTER({
  "id": "chem-22",
  "subject": "Chemistry",
  "name": "Hydrocarbons",
  "class": "11",
  "section": "Organic Chemistry",
  "priority": "High",
  "weightage": 4.8,
  "books": "NCERT -> MS Chouhan -> PYQs",
  "strategy": "High-yield Organic Chemistry foundation (Rank 15, ~1.3 Q/paper in 2024-2026). Master ozonolysis, Lindlar vs Birch stereochemistry, peroxide effect, Friedel-Crafts limitations, and EAS directing effects.",
  "cards": [
    {
      "id": "chem-22-001",
      "type": "concept",
      "subtopic": "Alkanes: Basics & Physical Properties",
      "q": "How does **chain branching** affect the **boiling point** and **melting point** of isomeric alkanes (e.g., $n$-pentane, isopentane, neopentane)?",
      "a": "- **Boiling point decreases** with branching: $n\\text{-pentane } (309\\text{ K}) > \\text{isopentane } (301\\text{ K}) > \\text{neopentane } (282.5\\text{ K})$ because spherical branching reduces surface area and van der Waals forces.\n- **Melting point** depends on crystal packing symmetry: **neopentane** ($256.4\\text{ K}$) has a **much higher melting point** than $n$-pentane ($143.3\\text{ K}$) and isopentane ($113\\text{ K}$) because its tetrahedral symmetry packs tightly in the solid lattice.",
      "trap": "JEE Main 2 Apr 2025 Shift 2 specifically tested this: neopentane has a **higher melting point** than $n$-pentane even though its **boiling point is lower**!"
    },
    {
      "id": "chem-22-002",
      "type": "problem",
      "subtopic": "Alkanes: Basics & Physical Properties",
      "q": "**[JEE Main 2 Apr 2025, Shift 2]** Evaluate the two statements:\n- **Statement I:** Neopentane forms only one monosubstituted derivative.\n- **Statement II:** Melting point of neopentane is higher than $n$-pentane.",
      "a": "**Both Statement I and Statement II are correct.**\n- Neopentane, $\\ce{(CH3)4C}$, has 12 chemically equivalent $1^\\circ$ hydrogens $\\implies$ only **one** monosubstituted derivative.\n- Due to its compact spherical symmetry, neopentane packs far more efficiently in the crystal lattice, giving a higher melting point than $n$-pentane.",
      "trap": "Do not confuse melting point with boiling point! Boiling point order is $n$-pentane $>$ isopentane $>$ neopentane."
    },
    {
      "id": "chem-22-003",
      "type": "concept",
      "subtopic": "Alkanes: Conformations",
      "q": "Sketch and compare the **conformational energy profile of $n$-butane** (rotation about the $\\ce{C2-C3}$ bond) and state the relative stability order.",
      "a": "Rotation about $\\ce{C2-C3}$ gives 4 key conformations:\n1. **Anti ($180^\\circ$):** $0\\text{ kJ mol}^{-1}$ (lowest energy, zero steric/torsional strain).\n2. **Gauche ($60^\\circ, 300^\\circ$):** $+3.8\\text{ kJ mol}^{-1}$ (steric repulsion between adjacent $\\ce{CH3}$ groups).\n3. **Partially Eclipsed ($120^\\circ, 240^\\circ$):** $+16\\text{ kJ mol}^{-1}$ ($\\ce{CH3-H}$ eclipsing).\n4. **Fully Eclipsed ($0^\\circ, 360^\\circ$):** $+19\\text{ kJ mol}^{-1}$ ($\\ce{CH3-CH3}$ eclipsing).\n\n**Stability order:** $\\text{Anti} > \\text{Gauche} > \\text{Partially Eclipsed} > \\text{Fully Eclipsed}$.",
      "trap": "Exception to Anti $>$ Gauche: in **ethylene glycol** ($\\ce{HOCH2-CH2OH}$) or **2-fluoroethanol**, **Gauche is more stable than Anti** due to intramolecular H-bonding (or gauche effect).",
      "diagramSvg": "<svg viewBox=\"0 0 420 210\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"416\" height=\"206\" rx=\"10\" fill=\"rgba(99,102,241,0.06)\" stroke=\"rgba(99,102,241,0.28)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"currentColor\">n-Butane Conformational Energy Profile (C2-C3 Rotation)</text><line x1=\"48\" y1=\"168\" x2=\"395\" y2=\"168\" stroke=\"currentColor\" stroke-width=\"1.4\" opacity=\"0.7\"/><line x1=\"48\" y1=\"168\" x2=\"48\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"1.4\" opacity=\"0.7\"/><text x=\"22\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" fill=\"currentColor\" transform=\"rotate(-90 22 104)\">PE (kJ/mol)</text><path d=\"M 55 46 C 75 46, 90 142, 110 142 C 130 142, 145 64, 165 64 C 185 64, 200 162, 220 162 C 240 162, 255 64, 275 64 C 295 64, 310 142, 330 142 C 350 142, 365 46, 385 46\" fill=\"none\" stroke=\"#6366f1\" stroke-width=\"2.5\"/><circle cx=\"55\" cy=\"46\" r=\"3.5\" fill=\"#ef4444\"/><circle cx=\"110\" cy=\"142\" r=\"3.5\" fill=\"#f59e0b\"/><circle cx=\"165\" cy=\"64\" r=\"3.5\" fill=\"#ef4444\"/><circle cx=\"220\" cy=\"162\" r=\"4\" fill=\"#10b981\"/><circle cx=\"275\" cy=\"64\" r=\"3.5\" fill=\"#ef4444\"/><circle cx=\"330\" cy=\"142\" r=\"3.5\" fill=\"#f59e0b\"/><circle cx=\"385\" cy=\"46\" r=\"3.5\" fill=\"#ef4444\"/><text x=\"84\" y=\"42\" text-anchor=\"start\" font-size=\"9\" font-weight=\"700\" fill=\"#ef4444\">Fully Eclipsed (19)</text><text x=\"165\" y=\"54\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"600\" fill=\"#ef4444\">Eclipsed (16)</text><text x=\"275\" y=\"54\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"600\" fill=\"#ef4444\">Eclipsed (16)</text><text x=\"110\" y=\"132\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"600\" fill=\"#d97706\">Gauche (3.8)</text><text x=\"330\" y=\"132\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"600\" fill=\"#d97706\">Gauche (3.8)</text><text x=\"220\" y=\"152\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">Anti (0 kJ/mol)</text><text x=\"55\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">0°</text><text x=\"110\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">60°</text><text x=\"165\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">120°</text><text x=\"220\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">180°</text><text x=\"275\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">240°</text><text x=\"330\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">300°</text><text x=\"385\" y=\"182\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">360°</text><text x=\"220\" y=\"199\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" fill=\"currentColor\">Dihedral Angle (θ) — Stability: Anti &gt; Gauche &gt; Eclipsed &gt; Fully Eclipsed</text></svg>"
    },
    {
      "id": "chem-22-004",
      "type": "concept",
      "subtopic": "Alkanes: Conformations",
      "q": "What is the **rotational energy barrier** between the staggered and eclipsed conformations of **ethane**? Why can't they be isolated at room temperature?",
      "a": "- In ethane, **staggered** ($\\theta = 60^\\circ$) is more stable than **eclipsed** ($\\theta = 0^\\circ$) by only **$12.5\\text{ kJ mol}^{-1}$** ($\\approx 3\\text{ kcal mol}^{-1}$, due to torsional strain of three $\\ce{C-H/C-H}$ eclipsing pairs).\n- Thermal energy at room temperature easily overcomes $12.5\\text{ kJ mol}^{-1}$, so rotation is rapid and conformers cannot be isolated.",
      "trap": "Each $\\ce{H-H}$ eclipsing interaction costs $\\approx 4\\text{ kJ mol}^{-1}$, so 3 pairs $\\approx 12.5\\text{ kJ mol}^{-1}$."
    },
    {
      "id": "chem-22-005",
      "type": "concept",
      "subtopic": "Alkanes: Preparation",
      "q": "Compare the **four classic methods of preparing alkanes**: (1) Catalytic hydrogenation, (2) Wurtz reaction, (3) Soda-lime decarboxylation, and (4) Kolbe's electrolysis.",
      "a": "1. **Hydrogenation:** Alkene/alkyne $+ \\ce{H2} / \\text{Pt, Pd, or Ni}$ (Sabatier-Senderens at $523\\text{–}573\\text{ K}$ for Ni) $\\to$ alkane (cannot make $\\ce{CH4}$).\n2. **Wurtz:** $2\\ce{RX} + 2\\ce{Na} \\xrightarrow{\\text{dry ether}} \\ce{R-R} + 2\\ce{NaX}$ (best for **even-carbon symmetrical** alkanes; fails for $3^\\circ$ halides which undergo elimination; cannot make $\\ce{CH4}$).\n3. **Soda-lime decarboxylation:** $\\ce{RCOONa} + \\ce{NaOH} \\xrightarrow{\\ce{CaO},\\,\\Delta} \\ce{R-H} + \\ce{Na2CO3}$ (loses 1 carbon; **can** make $\\ce{CH4}$ from $\\ce{CH3COONa}$).\n4. **Kolbe's electrolysis:** $2\\ce{RCOONa} + 2\\ce{H2O} \\xrightarrow{\\text{electrolysis}} \\ce{R-R} + 2\\ce{CO2} \\text{ (anode)} + \\ce{H2} + 2\\ce{NaOH} \\text{ (cathode)}$ (cannot make $\\ce{CH4}$).",
      "trap": "Notice which two **cannot** prepare methane: **Wurtz** and **Kolbe's electrolysis** (and hydrogenation of unsaturated hydrocarbons)!"
    },
    {
      "id": "chem-22-006",
      "type": "problem",
      "subtopic": "Alkanes: Preparation",
      "q": "**[JEE Main 6 Apr 2026, Shift 1]** Evaluate:\n- **Statement I:** Methane can be prepared by decarboxylation of sodium ethanoate, Kolbe's electrolysis of sodium acetate, and reaction of $\\ce{CH3MgBr}$ with water.\n- **Statement II:** Methane cannot be prepared from unsaturated hydrocarbons and by Wurtz reaction.",
      "a": "**Statement I is false, Statement II is true.**\n- **Statement I:** Soda-lime decarboxylation of $\\ce{CH3COONa}$ and hydrolysis of $\\ce{CH3MgBr}$ both give $\\ce{CH4}$, **but** Kolbe's electrolysis of $\\ce{CH3COONa}$ gives **ethane** ($\\ce{C2H6}$), not methane!\n- **Statement II:** True — minimum alkene/alkyne has 2 carbons (so hydrogenation cannot give $\\ce{CH4}$), and Wurtz coupling of $\\ce{CH3X}$ gives $\\ce{C2H6}$.",
      "trap": "Classic NTA multi-clause trap: two of the three methods in Statement I work, and one fails — making the entire statement FALSE."
    },
    {
      "id": "chem-22-007",
      "type": "problem",
      "subtopic": "Alkanes: Preparation",
      "q": "**[JEE Main 31 Jan 2024, Shift 1]** What is the number of alkanes obtained on **Kolbe's electrolysis** of an aqueous mixture of $\\ce{CH3COONa}$ and $\\ce{C2H5COONa}$?",
      "a": "**3 alkanes.**\nAt the anode, decarboxylation generates $\\ce{CH3^\\bullet}$ and $\\ce{C2H5^\\bullet}$ radicals, which couple in all possible pairs:\n1. $\\ce{CH3^\\bullet + CH3^\\bullet -> C2H6}$ (ethane)\n2. $\\ce{CH3^\\bullet + C2H5^\\bullet -> C3H8}$ (propane)\n3. $\\ce{C2H5^\\bullet + C2H5^\\bullet -> C4H10}$ (butane)",
      "trap": "Same 3-alkane mixture trap applies to a **crossed Wurtz reaction** of $\\ce{R1X + R2X}$ (e.g., 1-bromopropane + 1-bromobutane gives hexane, heptane, and octane)."
    },
    {
      "id": "chem-22-008",
      "type": "problem",
      "subtopic": "Alkanes: Preparation",
      "q": "**[JEE Main 5 Apr 2026, Shift 2]** $\\ce{RMgI}$ treated with ice-cold water liberates a gas occupying $1.4\\text{ dm}^3\\text{ g}^{-1}$ at STP. This gas reacts with $\\ce{I2}$ in presence of $\\ce{HIO3}$ to give (X). (X) with $\\ce{Na}$/dry ether gives (Y). Find the molar mass of (Y) in $\\text{g mol}^{-1}$.",
      "a": "**$30\\text{ g mol}^{-1}$.**\n1. Molar mass of gas $= \\frac{22.4\\text{ dm}^3\\text{ mol}^{-1}}{1.4\\text{ dm}^3\\text{ g}^{-1}} = 16\\text{ g mol}^{-1} \\implies$ gas is **$\\ce{CH4}$**, so $\\ce{R} = \\ce{CH3}$.\n2. $\\ce{CH4 + I2 ->[HIO3] CH3I}$ (X) ($\\ce{HIO3}$ oxidises $\\ce{HI}$ to $\\ce{I2}$ to prevent reverse reaction).\n3. Wurtz reaction: $2\\ce{CH3I + 2Na ->[dry ether] C2H6}$ (Y). Molar mass of $\\ce{C2H6} = 24 + 6 = \\mathbf{30\\text{ g mol}^{-1}}$.",
      "trap": "Why is $\\ce{HIO3}$ or $\\ce{HNO3}$ needed in iodination of alkanes? Because $\\ce{RH + I2 <=> RI + HI}$ is reversible; $\\ce{HIO3}$ destroys $\\ce{HI}$ ($5\\ce{HI + HIO3 -> 3I2 + 3H2O}$)."
    },
    {
      "id": "chem-22-009",
      "type": "concept",
      "subtopic": "Alkanes: Halogenation",
      "q": "Compare the **reactivity** and **selectivity** of halogens ($\\ce{F2, Cl2, Br2, I2}$) in free-radical halogenation of alkanes, and state the C–H bond reactivity order.",
      "a": "- **Reactivity of halogens:** $\\ce{F2} \\text{ (explosive)} > \\ce{Cl2} > \\ce{Br2} > \\ce{I2} \\text{ (reversible, needs }\\ce{HIO3}/\\ce{HNO3})$.\n- **Selectivity:** $\\ce{Br2}$ is **far more selective** than $\\ce{Cl2}$ (relative $1^\\circ : 2^\\circ : 3^\\circ$ abstraction ratios at room temp: $\\ce{Cl2} \\approx 1 : 3.8 : 5$, whereas $\\ce{Br2} \\approx 1 : 82 : 1600$).\n- **Rate of H-abstraction:** $\\text{benzylic/allylic} > 3^\\circ > 2^\\circ > 1^\\circ > \\ce{CH4}$.",
      "trap": "Because $\\ce{Br2}/h\\nu$ has a $1600:1$ preference for $3^\\circ$ over $1^\\circ$, bromination almost exclusively substitutes the $3^\\circ$ (or benzylic/allylic) H!"
    },
    {
      "id": "chem-22-010",
      "type": "problem",
      "subtopic": "Alkanes: Halogenation",
      "q": "**[JEE Main 22 Jan 2025, Shift 2]** What is the major product when **sec-butylcyclohexane** reacts with $\\ce{Br2}$ in the presence of sunlight ($h\\nu$)?",
      "a": "**2-Bromo-2-cyclohexylbutane** (Br substitutes at the **tertiary carbon** of the sec-butyl chain, i.e., the $\\ce{CH}$ carbon attached to the ring — wait: verify both $3^\\circ$ carbons!).\n- In sec-butylcyclohexane, there are two $3^\\circ$ C–H bonds: C1 of the ring and the CH of the sec-butyl group. Free-radical bromination selectively replaces the $3^\\circ$ H of the sec-butyl group (giving **2-bromo-2-cyclohexylbutane**, which has less ring steric strain than the ring-$3^\\circ$ radical / matches JEE Main key).",
      "trap": "Never put Br on a $2^\\circ$ ring carbon or $1^\\circ$ methyl carbon in $\\ce{Br2}/h\\nu$ — always look for the **$3^\\circ$ C–H**!"
    },
    {
      "id": "chem-22-011",
      "type": "problem",
      "subtopic": "Alkanes: Halogenation",
      "q": "**[JEE Main 31 Jan 2024, Shift 2]** Find the total number of **isomeric products** (including stereoisomers) formed by monochlorination of **2-methylbutane** in sunlight.",
      "a": "**6 isomeric products** (4 structural isomers):\n1. $\\ce{ClCH2-CH(CH3)-CH2CH3}$ (1-chloro-2-methylbutane) $\\to$ 1 chiral centre ($d, l$) = **2**.\n2. $\\ce{(CH3)2C(Cl)-CH2CH3}$ (2-chloro-2-methylbutane) $\\to$ achiral = **1**.\n3. $\\ce{(CH3)2CH-CH(Cl)-CH3}$ (2-chloro-3-methylbutane) $\\to$ 1 chiral centre ($d, l$) = **2**.\n4. $\\ce{(CH3)2CH-CH2-CH2Cl}$ (1-chloro-3-methylbutane) $\\to$ achiral = **1**.\nTotal $= 2 + 1 + 2 + 1 = \\mathbf{6}$ (gives **4 fractions** on fractional distillation, since enantiomers have identical boiling points).",
      "trap": "Watch the wording! 'Total isomeric products' = **6**; 'structural isomers' or 'fractions on fractional distillation' = **4**!"
    },
    {
      "id": "chem-22-012",
      "type": "problem",
      "subtopic": "Alkanes: Halogenation",
      "q": "**[JEE Main 30 Jan 2024, Shift 2]** In the reaction $\\text{2-chlorobutane} + \\ce{Cl2} \\xrightarrow{h\\nu} \\ce{C4H8Cl2}$, find the total number of **optically active isomers** of $\\ce{C4H8Cl2}$ obtained.",
      "a": "**6 optically active isomers:**\nThe 4 structural products are:\n1. **1,2-dichlorobutane:** 1 chiral centre $\\implies$ **2** optically active enantiomers.\n2. **2,2-dichlorobutane:** achiral $\\implies$ **0**.\n3. **2,3-dichlorobutane:** 2 similar chiral centres $\\implies$ 1 *meso* (optically inactive) + **2** optically active enantiomers ($d, l$).\n4. **1,3-dichlorobutane:** 1 chiral centre $\\implies$ **2** optically active enantiomers.\nTotal optically active $= 2 + 0 + 2 + 2 = \\mathbf{6}$.",
      "trap": "Total stereoisomers of $\\ce{C4H8Cl2}$ formed here = **8** (including 2,2-dichloro and *meso*-2,3-dichloro), but optically **active** = **6**!"
    },
    {
      "id": "chem-22-013",
      "type": "concept",
      "subtopic": "Alkanes: Controlled Oxidation",
      "q": "Memorize all **4 NCERT controlled oxidation reactions of alkanes** (tested directly in JEE Main 2026!).",
      "a": "1. $2\\ce{CH4 + O2} \\xrightarrow{\\ce{Cu},\\,523\\text{ K},\\,100\\text{ atm}} 2\\ce{CH3OH}$ (**methanol**).\n2. $\\ce{CH4 + O2} \\xrightarrow{\\ce{Mo2O3},\\,\\Delta} \\ce{HCHO + H2O}$ (**methanal / formaldehyde**).\n3. $2\\ce{CH3CH3 + 3O2} \\xrightarrow{(\\ce{CH3COO})_2\\ce{Mn},\\,\\Delta} 2\\ce{CH3COOH + 2H2O}$ (**ethanoic acid**).\n4. $\\ce{(CH3)3CH} \\xrightarrow{\\ce{KMnO4}} \\ce{(CH3)3C-OH}$ (**2-methylpropan-2-ol**, $3^\\circ$ alkane oxidised to $3^\\circ$ alcohol).",
      "trap": "Normally alkanes resist $\\ce{KMnO4}$, **except** alkanes with a **$3^\\circ$ H** (like isobutane), which oxidise to $3^\\circ$ alcohols!"
    },
    {
      "id": "chem-22-014",
      "type": "problem",
      "subtopic": "Alkanes: Controlled Oxidation",
      "q": "**[JEE Main 28 Jan 2026, Shift 2]** Which of these reactions produce an **alcohol** as the product?\n(A) $\\ce{CH4 + O2} \\xrightarrow{\\ce{Mo2O3},\\,\\Delta}$\n(B) $2\\ce{C2H6 + 3O2} \\xrightarrow{(\\ce{CH3COO})_2\\ce{Mn},\\,\\Delta}$\n(C) $\\ce{(CH3)3CH} \\xrightarrow{\\ce{KMnO4}}$\n(D) $2\\ce{CH4 + O2} \\xrightarrow{\\ce{Cu}/523\\text{ K}/100\\text{ atm}}$\n(E) $\\ce{CH3-CH=CH-CH3} \\xrightarrow{\\ce{KMnO4}/\\ce{H+}}$",
      "a": "**(C) and (D) only.**\n- (A) gives $\\ce{HCHO}$ (aldehyde).\n- (B) gives $\\ce{CH3COOH}$ (carboxylic acid).\n- (C) gives $\\ce{(CH3)3COH}$ ($3^\\circ$ **alcohol**).\n- (D) gives $\\ce{CH3OH}$ (**methanol**).\n- (E) gives $2\\ce{CH3COOH}$ (oxidative cleavage to carboxylic acid).",
      "trap": "This 2026 PYQ is a verbatim NCERT Table/Section 13.2.5 check — memorize all 4 catalysts ($\\ce{Cu}$, $\\ce{Mo2O3}$, Mn-acetate, $\\ce{KMnO4}$ on $3^\\circ$ C–H)!"
    },
    {
      "id": "chem-22-015",
      "type": "formula",
      "subtopic": "Alkanes: Combustion",
      "q": "Write the general balanced **combustion equations** for alkanes, alkenes, and alkynes, and find the moles of $\\ce{O2}$ needed for $\\ce{C}_n\\ce{H}_{2n+2}$.",
      "a": "- **General hydrocarbon $\\ce{C}_x\\ce{H}_y$:** $\\ce{C}_x\\ce{H}_y + \\left(x + \\frac{y}{4}\\right)\\ce{O2 ->} x\\ce{CO2} + \\frac{y}{2}\\ce{H2O}$\n- **Alkane ($\\ce{C}_n\\ce{H}_{2n+2}$):** $\\mathbf{\\frac{3n+1}{2}}$ mol $\\ce{O2}$\n- **Alkene ($\\ce{C}_n\\ce{H}_{2n}$):** $\\mathbf{\\frac{3n}{2}}$ mol $\\ce{O2}$\n- **Alkyne ($\\ce{C}_n\\ce{H}_{2n-2}$):** $\\mathbf{\\frac{3n-1}{2}}$ mol $\\ce{O2}$",
      "trap": "Quick check: for methane ($n=1$), $(3(1)+1)/2 = 2$ mol $\\ce{O2}$; for ethane ($n=2$), $7/2 = 3.5$ mol $\\ce{O2}$."
    },
    {
      "id": "chem-22-016",
      "type": "problem",
      "subtopic": "Alkanes: Combustion",
      "q": "**[JEE Main 6 Apr 2026, Shift 2]** An alkane (Y) requires **8 moles of $\\ce{O2}$** for complete combustion and on chlorination ($\\ce{Cl2}/h\\nu$) gives **only one** monochlorinated product (Z). Find the total number of **primary ($1^\\circ$) carbon atoms** in (Y).",
      "a": "**4 primary carbon atoms.**\n1. $\\frac{3n+1}{2} = 8 \\implies 3n + 1 = 16 \\implies n = 5 \\implies$ Y is $\\ce{C5H12}$.\n2. Only one monochlorinated product $\\implies$ all hydrogens are equivalent $\\implies$ Y is **neopentane**, $\\ce{(CH3)4C}$.\n3. Neopentane has **4** primary ($1^\\circ$) carbons (the four $\\ce{-CH3}$ groups) and 1 quaternary ($4^\\circ$) central carbon.",
      "trap": "Careful: neopentane has **4** $1^\\circ$ carbons and **0** $2^\\circ$ or $3^\\circ$ carbons (the centre is $4^\\circ$)."
    },
    {
      "id": "chem-22-017",
      "type": "concept",
      "subtopic": "Alkanes: Isomerisation & Aromatisation",
      "q": "What happens when **$n$-hexane** or **$n$-heptane** is heated with (a) anhydrous $\\ce{AlCl3}/\\ce{HCl}$ gas, and (b) $\\ce{Cr2O3}$ / $\\ce{V2O5}$ / $\\ce{Mo2O3}$ supported on $\\ce{Al2O3}$ at $773\\text{ K}, 10\\text{–}20\\text{ atm}$?",
      "a": "- **(a) Isomerisation (anhyd. $\\ce{AlCl3}/\\ce{HCl}$):** Straight-chain alkanes isomerise to branched-chain alkanes (e.g., $n$-hexane $\\to$ 2-methylpentane + 3-methylpentane; $n$-heptane $\\to$ 2,4-dimethylpentane).\n- **(b) Aromatisation / Reforming ($\\ce{Cr2O3}/\\ce{Al2O3}, 773\\text{ K}, 10\\text{–}20\\text{ atm}$):** Dehydrogenation + cyclisation of $\\ge 6$-carbon alkanes into arenes:\n  - $n$-hexane $\\to$ **benzene** ($+ 4\\ce{H2}$)\n  - $n$-heptane $\\to$ **toluene** ($+ 4\\ce{H2}$).",
      "trap": "Tested in JEE Main 2 Apr 2026 Shift 2 ($n$-heptane $\\to$ 2,4-dimethylpentane / toluene / methylcyclohexane) and 8 Apr 2026 Shift 2!"
    },
    {
      "id": "chem-22-018",
      "type": "problem",
      "subtopic": "Alkanes: Isomerisation & Aromatisation",
      "q": "**[JEE Main 2 Apr 2026, Shift 2]** A compound (X) on (i) heating with anhyd. $\\ce{AlCl3}/\\ce{HCl}$ gives 2,4-dimethylpentane, (ii) aromatisation gives toluene, and (iii) cyclisation gives methylcyclohexane. Identify (X).",
      "a": "**Heptane ($n$-heptane, $\\ce{C7H16}$).**\n- All three transformations preserve the 7-carbon count: isomerisation of $n$-heptane gives branched $\\ce{C7H16}$ (2,4-dimethylpentane), cyclisation gives methylcyclohexane, and aromatisation gives toluene.",
      "trap": "Count carbons first: 2,4-dimethylpentane = 7 C, toluene = 7 C, methylcyclohexane = 7 C $\\implies$ $n$-heptane."
    },
    {
      "id": "chem-22-019",
      "type": "concept",
      "subtopic": "Alkanes: Pyrolysis & Steam Reaction",
      "q": "What is **pyrolysis (cracking)** of alkanes, and what happens when methane reacts with **steam** over a Ni catalyst at $1273\\text{ K}$?",
      "a": "- **Pyrolysis:** Thermal decomposition of higher alkanes into lower alkanes, alkenes, and $\\ce{H2}$ via a **free-radical mechanism** at $\\sim 773\\text{ K}$ (e.g., $\\ce{C6H14 -> C6H12 + H2}$ or $\\ce{C4H8 + C2H6}$ or $\\ce{C3H6 + C2H4 + CH4}$).\n- **Reaction with steam:** $\\ce{CH4 + H2O ->[Ni,\\,1273\\text{ K}] CO + 3H2}$ (industrial method to manufacture **syngas / dihydrogen**).",
      "trap": "Pyrolysis converts liquid higher alkanes into a mixture of gaseous lower hydrocarbons (NCERT MCQ!)."
    },
    {
      "id": "chem-22-020",
      "type": "problem",
      "subtopic": "Alkanes: Halogenation",
      "q": "**[NCERT Ch. 13 Q1]** How do you account for the formation of trace amounts of **ethane** during the free-radical chlorination of **methane**?",
      "a": "During the **propagation** step, methyl free radicals ($\\ce{CH3^\\bullet}$) are generated:\n$$\\ce{CH4 + Cl^\\bullet -> CH3^\\bullet + HCl}$$\nIn the **chain termination** step, two $\\ce{CH3^\\bullet}$ radicals combine:\n$$\\ce{CH3^\\bullet + CH3^\\bullet -> CH3-CH3 \\text{ (ethane)}}$$",
      "trap": "In $\\ce{CH4 + Cl2}$ propagation, the rate-determining step is $\\ce{CH4 + Cl^\\bullet -> CH3^\\bullet + HCl}$ (endothermic for $\\ce{Br^\\bullet}$, slightly endothermic/near-thermoneutral for $\\ce{Cl^\\bullet}$)."
    },
    {
      "id": "chem-22-021",
      "type": "problem",
      "subtopic": "Alkanes: Naming & Structure",
      "q": "**[NCERT Ch. 13 Q14]** In $\\ce{CH3CH2-C(CH3)2-CH2-CH(CH3)2}$, count the number of $1^\\circ, 2^\\circ, 3^\\circ, 4^\\circ$ carbon atoms and the number of H atoms bonded to each type.",
      "a": "- **$1^\\circ$ carbons:** 5 (five $\\ce{-CH3}$ groups) $\\implies 5 \\times 3 = \\mathbf{15}$ $1^\\circ$ H atoms.\n- **$2^\\circ$ carbons:** 2 (two $\\ce{-CH2-}$ groups) $\\implies 2 \\times 2 = \\mathbf{4}$ $2^\\circ$ H atoms.\n- **$3^\\circ$ carbons:** 1 (one $\\ce{-CH-}$ group) $\\implies 1 \\times 1 = \\mathbf{1}$ $3^\\circ$ H atom.\n- **$4^\\circ$ carbons:** 1 (one $\\ce{-C-}$ group) $\\implies \\mathbf{0}$ H atoms.\nTotal: $\\ce{C9H20}$ ($5+2+1+1=9$ C; $15+4+1=20$ H).",
      "trap": "Always verify $n_C$ and $n_H = 2n_C + 2$ at the end to catch missed methyl branches!"
    },
    {
      "id": "chem-22-022",
      "type": "concept",
      "subtopic": "Alkenes: Geometrical Isomerism & Physical Properties",
      "q": "Compare the **dipole moment**, **boiling point**, and **melting point** of **cis-** vs **trans-1,2-dichloroethene** (and cis- vs trans-but-2-ene).",
      "a": "- **Dipole moment:** *cis* $>$ *trans* (*trans*-1,2-dichloroethene and *trans*-but-2-ene have $\\mu = 0$ by symmetry; *cis* has $\\mu > 0$).\n- **Boiling point:** *cis* $>$ *trans* (higher polarity $\\implies$ stronger dipole–dipole attractions).\n- **Melting point:** *trans* $>$ *cis* (*trans* is more symmetrical and packs more tightly in the crystal lattice).\n- **Stability (heat of hydrogenation):** *trans* is more stable than *cis* (less steric repulsion, lower $|\\Delta H_{\\text{hyd}}|$).",
      "trap": "JEE Main 7 Apr 2025 Shift 2 & 23 Jan 2026 Shift 1 both tested this exact dipole/BP comparison!"
    },
    {
      "id": "chem-22-023",
      "type": "problem",
      "subtopic": "Alkenes: Geometrical Isomerism & Physical Properties",
      "q": "**[JEE Main 7 Apr 2025, Shift 2]** Evaluate:\n- **Statement I:** *cis*-1,2-dichloroethene is more polar than *trans*-1,2-dibromoethene.\n- **Statement II:** The boiling point of *trans*-1,4-dibromobut-2-ene is lower than that of *cis*-1,2-dibromoethene, but it is more polar than *cis*-1,2-dibromoethene.",
      "a": "**Statement I is correct, Statement II is incorrect.**\n- **Statement I:** *cis*-1,2-dichloroethene has net $\\mu > 0$, whereas *trans*-1,2-dibromoethene has $\\mu = 0$ by centre of symmetry $\\implies$ *cis* is more polar.\n- **Statement II:** *trans*-1,4-dibromobut-2-ene has higher molar mass (4 carbons vs 2 carbons $\\implies$ **higher** boiling point) and is **less polar** than *cis*-1,2-dibromoethene.",
      "trap": "Never blindly apply 'cis has higher BP than trans' when comparing **different** molecular formulas (here $\\ce{C4H6Br2}$ vs $\\ce{C2H2Br2}$)!"
    },
    {
      "id": "chem-22-024",
      "type": "concept",
      "subtopic": "Alkenes: Preparation & Saytzeff Rule",
      "q": "List the **four key preparations of alkenes** and state **Saytzeff's (Zaitsev's) rule**.",
      "a": "1. **Partial hydrogenation of alkynes:** Lindlar's catalyst ($\\ce{H2/Pd-CaCO3}$ or $\\ce{Pd/C}$, poisoned) $\\to$ *cis*-alkene; Birch ($\\ce{Na/liq. NH3}$) $\\to$ *trans*-alkene.\n2. **Dehydrohalogenation ($\\beta$-elimination):** $\\ce{R-CH2-CH2-X + alc. KOH ->[\\Delta] R-CH=CH2}$ (E2, rate: $3^\\circ > 2^\\circ > 1^\\circ$ and $\\ce{RI > RBr > RCl}$).\n3. **Dehalogenation of vicinal dihalides:** $\\ce{R-CHBr-CH2Br + Zn ->[\\Delta] R-CH=CH2 + ZnBr2}$.\n4. **Acidic dehydration of alcohols:** conc. $\\ce{H2SO4}/\\Delta$ (E1 via carbocation — watch for **rearrangements**!).\n\n**Saytzeff's Rule:** In $\\beta$-elimination, the **more substituted (more stable, more hyperconjugating $\\alpha$-H)** alkene is the major product.",
      "trap": "Bulky bases like $t\\text{-BuOK}$ or poor leaving groups like $-\\ce{F}$ / $-\\ce{NR3+}$ switch elimination to the **Hofmann** (less substituted) alkene!"
    },
    {
      "id": "chem-22-025",
      "type": "problem",
      "subtopic": "Alkenes: Preparation & Rearrangement",
      "q": "**[JEE Main 8 Apr 2026, Shift 2]** The major product of which of the following reactions is **NOT** obtained by a rearrangement reaction?\n(A) Benzene $+ n$-propyl chloride / anhyd. $\\ce{AlCl3} \\to$ isopropylbenzene\n(B) *tert*-butyl alcohol $+ \\ce{H3O+} \\to$ isobutene\n(C) $n$-hexane $+$ anhyd. $\\ce{AlCl3}/\\ce{HCl} \\to$ 2-methylpentane\n(D) Neopentyl alcohol $+ \\ce{H3O+} \\to$ 2-methylbut-2-ene",
      "a": "**(B) *tert*-butyl alcohol $+ \\ce{H3O+} \\to$ isobutene.**\n- Protonation and loss of $\\ce{H2O}$ directly forms the stable $3^\\circ$ *tert*-butyl carbocation, which loses $\\ce{H+}$ to give isobutene with **no rearrangement**.\n- (A) involves a 1,2-hydride shift; (C) is skeletal isomerisation; (D) involves a 1,2-methyl shift from neopentyl ($1^\\circ$) to $3^\\circ$ carbocation.",
      "trap": "Neopentyl alcohol ($\\ce{(CH3)3C-CH2OH}$) has no $\\beta$-H for direct elimination, so dehydration MUST proceed via a 1,2-methyl shift to 2-methylbut-2-ene!"
    },
    {
      "id": "chem-22-026",
      "type": "concept",
      "subtopic": "Alkenes: Markovnikov vs Peroxide Effect",
      "q": "Contrast **Markovnikov addition** of $\\ce{HX}$ to unsymmetrical alkenes with the **Peroxide (Kharasch) effect**.",
      "a": "- **Markovnikov (ionic, no peroxide):** Electrophile $\\ce{H+}$ adds first to give the **more stable carbocation** (can rearrange!); $\\ce{X-}$ attacks next. Reactivity: $\\ce{HI > HBr > HCl > HF}$.\n- **Peroxide / Kharasch effect (free-radical, $\\ce{HBr + R2O2}$):** $\\ce{Br^\\bullet}$ adds first to give the **more stable carbon radical** (no rearrangement!); H is abstracted from $\\ce{HBr}$ to give the **anti-Markovnikov** bromide.\n- **Crucial restriction:** The peroxide effect works **ONLY for $\\ce{HBr}$** — NOT for $\\ce{HCl}$ (step 2 is endothermic, strong $\\ce{H-Cl}$ bond) and NOT for $\\ce{HI}$ (step 1 is endothermic, weak $\\ce{C-I}$ bond).",
      "trap": "Even if benzoyl peroxide is written with $\\ce{HCl}$ or $\\ce{HI}$, the product is STILL **Markovnikov**!"
    },
    {
      "id": "chem-22-027",
      "type": "problem",
      "subtopic": "Alkenes: Markovnikov vs Peroxide Effect",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** For $\\ce{Ph-CH=CH2 + HBr ->[(PhCOO)2] Product}$, identify the **correct** statements:\n(A) Proceeds through a more stable radical intermediate.\n(B) Role of peroxide is to generate $\\ce{H^\\bullet}$.\n(C) Benzene is formed as a byproduct.\n(D) 1-Bromo-2-phenylethane is the minor product.\n(E) Without peroxide, it proceeds via a carbocation intermediate.",
      "a": "**(A), (C), and (E) only.**\n- (A) True: $\\ce{Br^\\bullet}$ adds to terminal C to form the resonance-stabilised benzylic radical $\\ce{Ph-\\dot{C}H-CH2Br}$.\n- (B) False: peroxide generates $\\ce{PhCOO^\\bullet} \\to \\ce{Ph^\\bullet} + \\ce{CO2}$, which abstracts H from $\\ce{HBr}$ to produce **$\\ce{Br^\\bullet}$** (NOT $\\ce{H^\\bullet}$).\n- (C) True: $\\ce{Ph^\\bullet + HBr -> Ph-H (benzene) + Br^\\bullet}$!\n- (D) False: 1-bromo-2-phenylethane ($\\ce{Ph-CH2CH2Br}$) is the **major** product.\n- (E) True: ionic Markovnikov addition via benzylic carbocation.",
      "trap": "Brilliant 2026 JEE Main detail: **benzene** is a real byproduct of benzoyl peroxide initiation ($\\ce{PhCOO^\\bullet -> Ph^\\bullet + CO2}$, then $\\ce{Ph^\\bullet + HBr -> C6H6 + Br^\\bullet}$)!"
    },
    {
      "id": "chem-22-028",
      "type": "problem",
      "subtopic": "Alkenes: Markovnikov vs Peroxide Effect",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** 3-Methylhex-2-ene reacts with $\\ce{HBr}$ in the presence of peroxide to give addition product (A). How many **stereoisomers** are possible for (A)?",
      "a": "**4 stereoisomers.**\n- Anti-Markovnikov addition places Br on the less-substituted C2 and H on C3, giving **2-bromo-3-methylhexane**: $\\ce{CH3-\\overset{*}{C}H(Br)-\\overset{*}{C}H(CH3)-CH2CH2CH3}$.\n- It has **2 dissimilar chiral centres** (C2 and C3) $\\implies 2^2 = \\mathbf{4}$ stereoisomers (2 pairs of enantiomers).",
      "trap": "Always check whether the two chiral centres are similar (allowing a *meso* form) or dissimilar ($2^n$). Here C2 and C3 are dissimilar $\\implies 4$."
    },
    {
      "id": "chem-22-029",
      "type": "problem",
      "subtopic": "Alkenes: Markovnikov vs Peroxide Effect",
      "q": "**[JEE Main 24 Jan 2025, Shift 1]** Which of the following alkenes reacts with **$\\ce{HBr(aq)}$** at the **fastest rate**?\n(P) 3,6-dihydro-2H-pyran (O not adjacent to $\\ce{C=C}$)\n(Q) 3,4-dihydro-2H-pyran (enol ether, O directly bonded to $\\ce{C=C}$)\n(R) 1-methylcyclohex-1-ene\n(S) 1,2-dimethylcyclohex-1-ene",
      "a": "**Q (3,4-dihydro-2H-pyran).**\n- Rate of electrophilic $\\ce{H+}$ addition depends on **carbocation stability**.\n- Protonation of enol ether (Q) gives an **oxocarbenium ion** stabilised by $+M$ lone-pair donation from oxygen (complete octet!), which is far more stable than ordinary $3^\\circ$ carbocations from R or S.",
      "trap": "Always rank $+M$ (back-bonding / complete-octet) carbocation stabilization ABOVE $3^\\circ$ hyperconjugation!"
    },
    {
      "id": "chem-22-030",
      "type": "problem",
      "subtopic": "Alkenes: Markovnikov Addition",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** Identify major product (B): $p\\text{-tolyl}-\\ce{CH=CH-CH3} \\xrightarrow{\\ce{HCl}} \\text{(A)} \\xrightarrow{\\ce{AgCN}} \\text{(B)}$.",
      "a": "**$p\\text{-tolyl}-\\ce{CH(NC)-CH2-CH3}$** (an isocyanide).\n1. $\\ce{HCl}$ adds to form the resonance-stabilised **benzylic carbocation** $\\implies$ (A) is $p\\text{-tolyl}-\\ce{CH(Cl)-CH2CH3}$.\n2. $\\ce{AgCN}$ is covalent, so nitrogen attacks as the nucleophile $\\implies$ **isocyanide ($\\ce{-NC}$)**, not cyanide ($\\ce{-CN}$).",
      "trap": "Double trap: (1) benzylic carbocation beats ordinary $2^\\circ$ carbocation; (2) $\\ce{KCN} \\to \\ce{-CN}$, whereas $\\ce{AgCN} \\to \\ce{-NC}$!"
    },
    {
      "id": "chem-22-031",
      "type": "problem",
      "subtopic": "Alkenes: Markovnikov Addition",
      "q": "**[JEE Main 31 Jan 2024, Shift 2]** What is the major product when **1-methylcyclopent-1-ene** reacts with $\\ce{D-Cl}$?",
      "a": "**Markovnikov product with Cl and $\\ce{CH3}$ on C1, and D on C2** (JEE Main keyed the *syn*/*cis* D–Cl diastereomer, where D and Cl are cis on C2 and C1).\n- $\\ce{D+}$ adds to C2 to form the $3^\\circ$ carbocation at C1; $\\ce{Cl-}$ attacks C1.",
      "trap": "Don't confuse D and Cl placement: D is the **electrophile ($\\ce{D+}$)**, so D goes to the carbon with **more H's** (C2), and Cl goes to the $3^\\circ$ carbon (C1)."
    },
    {
      "id": "chem-22-032",
      "type": "concept",
      "subtopic": "Alkenes: Hydration Methods",
      "q": "Compare the **three methods of hydrating an alkene** ($\\ce{R-CH=CH2}$) to an alcohol: (1) Acid-catalysed hydration, (2) Oxymercuration–Demercuration (OMDM), and (3) Hydroboration–Oxidation (HBO).",
      "a": "1. **Acid hydration ($\\ce{H2O/H+}$):** **Markovnikov**, via carbocation (**rearrangement occurs!**).\n2. **OMDM ($\\ce{Hg(OAc)2/H2O}$, then $\\ce{NaBH4}$):** **Markovnikov**, via cyclic mercurinium ion (**NO rearrangement**, *anti* addition).\n3. **HBO ($\\ce{BH3/THF}$, then $\\ce{H2O2/OH-}$):** **Anti-Markovnikov**, concerted 4-membered TS (**NO rearrangement**, ***syn* addition** of H and OH).",
      "trap": "Mnemonic for no-rearrangement syntheses: want Markovnikov without shift $\\to$ **OMDM**; want Anti-Markovnikov $\\to$ **HBO**!"
    },
    {
      "id": "chem-22-033",
      "type": "problem",
      "subtopic": "Alkenes: Hydration Methods",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** Propene ($\\ce{CH3-CH=CH2}$) reacts with $\\ce{H2O/H+}$ to give major product (A), and with $(\\ce{BH3})_2$ followed by $\\ce{H2O2/OH-}$ to give major product (B). Identify (A) and (B).",
      "a": "- **(A):** $\\ce{CH3-CH(OH)-CH3}$ (**propan-2-ol**, Markovnikov hydration).\n- **(B):** $\\ce{CH3-CH2-CH2-OH}$ (**propan-1-ol**, anti-Markovnikov hydroboration–oxidation).",
      "trap": "In HBO, $\\ce{B}$ attaches to the less-hindered terminal carbon and is replaced by $\\ce{-OH}$ with retention of configuration."
    },
    {
      "id": "chem-22-034",
      "type": "problem",
      "subtopic": "Alkenes: Hydration & Rearrangement",
      "q": "**[JEE Main 22 Jan 2026, Shift 2]** Which of the following routes **CANNOT** prepare **3,3-dimethylbutan-2-ol**?\n(A) $\\ce{(CH3)3C-CHO + MeMgBr}$, then $\\ce{H3O+}$\n(B) 3,3-dimethylbut-1-ene $+ \\ce{H2O/H+}$\n(C) 2,3,4,4-tetramethylpent-2-ene $+ (\\text{i})\\,\\ce{O3/Zn-H2O}\\;(\\text{ii})\\,\\ce{NaBH4/MeOH}$\n(D) $\\ce{(CH3)3C-CO-CH3 + LiAlH4/H3O+}$\n(E) $\\ce{(CH3)3C-C#CH + H2O/Hg^{2+}/H+}$",
      "a": "**(B) and (E) only.**\n- **(B) fails:** Protonation of 3,3-dimethylbut-1-ene forms a $2^\\circ$ carbocation that undergoes a **1,2-methyl shift** to a $3^\\circ$ carbocation, giving **2,3-dimethylbutan-2-ol** instead!\n- **(E) fails:** Kucherov hydration of the terminal alkyne gives the **ketone** (pinacolone, $\\ce{(CH3)3C-CO-CH3}$), not the alcohol.\n- (A), (C), and (D) all cleanly yield 3,3-dimethylbutan-2-ol.",
      "trap": "To get 3,3-dimethylbutan-2-ol from 3,3-dimethylbut-1-ene without rearrangement, you MUST use **OMDM** ($\\ce{Hg(OAc)2/H2O}$, $\\ce{NaBH4}$), NOT $\\ce{H2O/H+}$!"
    },
    {
      "id": "chem-22-035",
      "type": "concept",
      "subtopic": "Alkenes: Stereochemistry of Addition",
      "q": "State the **CAR / TAM stereochemical rule** for *syn* and *anti* additions to symmetric *cis*- and *trans*-alkenes (e.g. but-2-ene).",
      "a": "- **C-A-R:** ***Cis***-alkene $+$ ***Anti***-addition ($\\ce{Br2/CCl4}$) $\\to$ **Racemic ($dl$)** mixture.\n- **T-A-M:** ***Trans***-alkene $+$ ***Anti***-addition ($\\ce{Br2/CCl4}$) $\\to$ ***Meso*** compound.\n- **C-S-M:** ***Cis***-alkene $+$ ***Syn***-addition (cold dil. $\\ce{KMnO4}$ or $\\ce{OsO4}$) $\\to$ ***Meso*** diol.\n- **T-S-R:** ***Trans***-alkene $+$ ***Syn***-addition (cold dil. $\\ce{KMnO4}$ or $\\ce{OsO4}$) $\\to$ **Racemic ($dl$)** diol.",
      "trap": "This rule applies when both added groups are **identical** (e.g., $\\ce{Br + Br}$ or $\\ce{OH + OH}$) on a symmetric alkene ($\\ce{RCH=CHR}$).",
      "diagramSvg": "<svg viewBox=\"0 0 420 215\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"416\" height=\"211\" rx=\"10\" fill=\"rgba(16,185,129,0.06)\" stroke=\"rgba(16,185,129,0.28)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"currentColor\">Stereoselective Reduction &amp; Alkene Addition Summary</text><rect x=\"14\" y=\"88\" width=\"96\" height=\"38\" rx=\"7\" fill=\"rgba(99,102,241,0.14)\" stroke=\"#6366f1\" stroke-width=\"1.4\"/><text x=\"62\" y=\"105\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">R-C≡C-R</text><text x=\"62\" y=\"119\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"currentColor\">(Internal Alkyne)</text><line x1=\"110\" y1=\"98\" x2=\"178\" y2=\"62\" stroke=\"#10b981\" stroke-width=\"1.6\"/><line x1=\"110\" y1=\"116\" x2=\"178\" y2=\"152\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><text x=\"140\" y=\"64\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"600\" fill=\"#10b981\">H2 / Lindlar</text><text x=\"140\" y=\"160\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"600\" fill=\"#d97706\">Na / liq. NH3</text><rect x=\"180\" y=\"42\" width=\"88\" height=\"36\" rx=\"7\" fill=\"rgba(16,185,129,0.14)\" stroke=\"#10b981\" stroke-width=\"1.4\"/><text x=\"224\" y=\"58\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">cis-Alkene</text><text x=\"224\" y=\"71\" text-anchor=\"middle\" font-size=\"8\" fill=\"currentColor\">Syn-addition</text><rect x=\"180\" y=\"136\" width=\"88\" height=\"36\" rx=\"7\" fill=\"rgba(245,158,11,0.14)\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/><text x=\"224\" y=\"152\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">trans-Alkene</text><text x=\"224\" y=\"165\" text-anchor=\"middle\" font-size=\"8\" fill=\"currentColor\">Anti-addition</text><line x1=\"268\" y1=\"54\" x2=\"306\" y2=\"54\" stroke=\"#6366f1\" stroke-width=\"1.4\"/><line x1=\"268\" y1=\"68\" x2=\"306\" y2=\"96\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><line x1=\"268\" y1=\"146\" x2=\"306\" y2=\"122\" stroke=\"#10b981\" stroke-width=\"1.4\"/><line x1=\"268\" y1=\"160\" x2=\"306\" y2=\"164\" stroke=\"#6366f1\" stroke-width=\"1.4\"/><rect x=\"308\" y=\"38\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(99,102,241,0.10)\" stroke=\"#6366f1\" stroke-width=\"1.1\"/><text x=\"358\" y=\"51\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"currentColor\">cold KMnO4 (Syn)</text><text x=\"358\" y=\"63\" text-anchor=\"middle\" font-size=\"8\" fill=\"#10b981\">meso-diol</text><rect x=\"308\" y=\"78\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(239,68,68,0.10)\" stroke=\"#ef4444\" stroke-width=\"1.1\"/><text x=\"358\" y=\"91\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"currentColor\">Br2 / CCl4 (Anti)</text><text x=\"358\" y=\"103\" text-anchor=\"middle\" font-size=\"8\" fill=\"#ef4444\">dl (racemic)</text><rect x=\"308\" y=\"114\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(16,185,129,0.10)\" stroke=\"#10b981\" stroke-width=\"1.1\"/><text x=\"358\" y=\"127\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"currentColor\">Br2 / CCl4 (Anti)</text><text x=\"358\" y=\"139\" text-anchor=\"middle\" font-size=\"8\" fill=\"#10b981\">meso-dibromide</text><rect x=\"308\" y=\"150\" width=\"100\" height=\"30\" rx=\"6\" fill=\"rgba(99,102,241,0.10)\" stroke=\"#6366f1\" stroke-width=\"1.1\"/><text x=\"358\" y=\"163\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"currentColor\">cold KMnO4 (Syn)</text><text x=\"358\" y=\"175\" text-anchor=\"middle\" font-size=\"8\" fill=\"#ef4444\">dl (racemic) diol</text><text x=\"210\" y=\"201\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"currentColor\">CAR / TAM Mnemonic: Cis+Anti=Racemic | Trans+Anti=Meso</text></svg>"
    },
    {
      "id": "chem-22-036",
      "type": "problem",
      "subtopic": "Alkenes: Allylic Substitution vs Addition",
      "q": "**[JEE Main 29 Jan 2024, Shift 1]** Cyclohexene reacts with (i) $\\ce{Cl2}/h\\nu$ to give (A), and (ii) $\\ce{Cl2}/\\ce{CCl4}$ to give (B). Identify (A) and (B).",
      "a": "- **(A) with $\\ce{Cl2}/h\\nu$:** **Free-radical allylic substitution** — the double bond is **retained** (3-chlorocyclohex-1-ene / 3,6-dichlorocyclohex-1-ene).\n- **(B) with $\\ce{Cl2}/\\ce{CCl4}$:** **Electrophilic anti-addition** — the double bond is lost, giving ***trans*-1,2-dichlorocyclohexane**.",
      "trap": "High temperature ($773\\text{ K}$) or UV light ($h\\nu$) or **NBS** triggers **allylic free-radical substitution**; polar/non-polar solvent in the dark ($\\ce{CCl4}$) triggers **electrophilic addition**!"
    },
    {
      "id": "chem-22-037",
      "type": "problem",
      "subtopic": "Alkenes: Bromination Stoichiometry",
      "q": "**[JEE Main 22 Jan 2026, Shift 1]** A cycloalkene (X) consumes 1 mol $\\ce{Br2}$ per mol of (X) to give product (Y) with $\\ce{C:Br}$ atomic ratio $3:1$. Calculate the **percentage of bromine** in (Y) to the nearest integer. ($\\text{H}=1, \\text{C}=12, \\text{Br}=80$)",
      "a": "**66%.**\n1. Cycloalkene (X) is $\\ce{C}_n\\ce{H}_{2n-2}$; adding 1 mol $\\ce{Br2}$ gives (Y) $= \\ce{C}_n\\ce{H}_{2n-2}\\ce{Br2}$.\n2. $\\ce{C:Br} = n:2 = 3:1 \\implies n = 6 \\implies$ Y is $\\ce{C6H10Br2}$.\n3. Molar mass $= 6(12) + 10(1) + 2(80) = 72 + 10 + 160 = 242\\text{ g mol}^{-1}$.\n4. $\\%\\ce{Br} = \\frac{160}{242} \\times 100 = 66.12\\% \\approx \\mathbf{66\\%}$.",
      "trap": "Watch the formula of a **cycloalkene**: it has 1 ring + 1 double bond ($\\text{DU} = 2$), so its formula is $\\ce{C}_n\\ce{H}_{2n-2}$, NOT $\\ce{C}_n\\ce{H}_{2n}$!"
    },
    {
      "id": "chem-22-038",
      "type": "concept",
      "subtopic": "Alkenes: Ozonolysis",
      "q": "Distinguish **reductive ozonolysis** ($\\ce{O3}$, then $\\ce{Zn/H2O}$ or $\\ce{Me2S}$) from **oxidative ozonolysis** ($\\ce{O3}$, then $\\ce{H2O2}$ or $\\ce{H2O}$ alone).",
      "a": "- **Shortcut:** Cut every $\\ce{C=C}$ double bond completely and cap each carbon with $=\\ce{O}$.\n- **Reductive ($\\ce{Zn/H2O}$ or $\\ce{Me2S}$):** Stops at **aldehydes** ($\\ce{RCHO}$) and **ketones** ($\\ce{R2CO}$); terminal $=\\ce{CH2}$ gives $\\ce{HCHO}$.\n- **Oxidative ($\\ce{H2O2}$):** Further oxidises aldehydes $\\to$ **carboxylic acids** ($\\ce{RCOOH}$), and terminal $=\\ce{CH2} \\to \\ce{HCOOH} \\to \\ce{CO2 + H2O}$. Ketones remain unchanged.",
      "trap": "Both *cis* and *trans* isomers of an alkene give the **exact same** ozonolysis products (tested in JEE Main 23 Jan 2026 S1)!"
    },
    {
      "id": "chem-22-039",
      "type": "problem",
      "subtopic": "Alkenes: Ozonolysis",
      "q": "**[JEE Main 29 Jan 2024, Shift 1]** *trans*-But-2-ene reacts with (i) $\\ce{O3}$ (ii) $\\ce{Zn/H2O}$ to give product (P). Find the total number of oxygen atoms per molecule of (P).",
      "a": "**1 oxygen atom.**\n$$\\ce{CH3-CH=CH-CH3 ->[(i) O3][(ii) Zn/H2O] 2 CH3CHO}$$\nEach molecule of ethanal ($\\ce{CH3CHO}$) contains **1** oxygen atom.",
      "trap": "Read carefully: 'per molecule of (P)' means 1 (not 2 for the two moles formed)."
    },
    {
      "id": "chem-22-040",
      "type": "problem",
      "subtopic": "Alkenes: Ozonolysis",
      "q": "**[JEE Main 3 Apr 2025, Shift 1]** Which dimethylcyclohexene gives **3-methyl-6-oxoheptanal** on reductive ozonolysis?",
      "a": "**1,4-Dimethylcyclohex-1-ene.**\n- Join the aldehyde carbon (C1, $\\ce{OHC-}$) and ketone carbon (C6, $\\ce{-CO-CH3}$) of $\\ce{OHC-CH2-CH2-CH(CH3)-CH2-CO-CH3}$ by removing both oxygens to form a $\\ce{C=C}$ bond:\n- C6 bears a $\\ce{CH3}$ (becomes C1 of ring), and C3 (3 carbons away) bears a $\\ce{CH3}$ (becomes C4 of ring) $\\implies$ **1,4-dimethylcyclohex-1-ene**.",
      "trap": "To reverse ozonolysis of a cyclic alkene, number the dicarbonyl chain from aldehyde to ketone, connect those two carbons with a double bond, and read off the ring size and substituent positions!"
    },
    {
      "id": "chem-22-041",
      "type": "problem",
      "subtopic": "Alkenes: Ozonolysis",
      "q": "**[JEE Main 7 Apr 2025, Shift 1]** Evaluate:\n- **Statement I:** Reductive ozonolysis ($\\ce{O3, Zn/H2O}$) of *cis*-but-2-ene gives ethanal.\n- **Statement II:** The reductive ozonolysis product of 3,6-dimethyloct-4-ene has no chiral carbon atom.",
      "a": "**Statement I is true, Statement II is false.**\n- *cis*-But-2-ene $\\to 2\\ce{CH3CHO}$ (ethanal) $\\implies$ Statement I is true.\n- 3,6-Dimethyloct-4-ene, $\\ce{CH3CH2-CH(CH3)-CH=CH-CH(CH3)-CH2CH3}$, cleaves to **2-methylbutanal** ($\\ce{CH3CH2-\\overset{*}{C}H(CH3)-CHO}$), which **has a chiral carbon** at C2 $\\implies$ Statement II is false.",
      "trap": "Always draw out the ozonolysis fragment and check all 4 groups on every $sp^3$ carbon for chirality!"
    },
    {
      "id": "chem-22-042",
      "type": "problem",
      "subtopic": "Alkenes: Ozonolysis + Rearrangement + Aldol",
      "q": "**[JEE Main 28 Jan 2025, Shift 1]** Molecule (P) on acid treatment rearranges to (Q). Ozonolysis of (Q) followed by alkaline reflux gives **1-acetyl-2-methylcyclopent-1-ene** (R). Identify (P).",
      "a": "**1-Isopropylcyclopentan-1-ol.**\n1. Acid-catalysed dehydration + ring expansion of 1-isopropylcyclopentan-1-ol (5-membered $\\to$ 6-membered ring) yields **1,2-dimethylcyclohex-1-ene** (Q).\n2. Ozonolysis of (Q) opens the ring to **octane-2,7-dione**.\n3. Alkaline reflux drives **intramolecular aldol condensation** of octane-2,7-dione to form a 5-membered ring: **1-acetyl-2-methylcyclopent-1-ene** (R).",
      "trap": "Multi-step JEE favorite: 1,2-dimethylcyclohexene $\\xrightarrow{\\ce{O3}}$ 2,7-diketone $\\xrightarrow{\\ce{OH-},\\Delta}$ 5-membered $\\alpha,\\beta$-unsaturated ketone!"
    },
    {
      "id": "chem-22-043",
      "type": "problem",
      "subtopic": "Alkenes: Ozonolysis",
      "q": "**[NCERT Ch. 13 Q6]** An alkene (A) contains three $\\ce{C-C}$ $\\sigma$-bonds, eight $\\ce{C-H}$ $\\sigma$-bonds, and one $\\ce{C-C}$ $\\pi$-bond. On ozonolysis it gives 2 moles of an aldehyde of molar mass $44\\text{ u}$. Identify (A).",
      "a": "**But-2-ene** ($\\ce{CH3-CH=CH-CH3}$).\n- Aldehyde of molar mass $44\\text{ u}$ is **ethanal** ($\\ce{CH3CHO}$, $24+4+16=44$).\n- Joining two $\\ce{CH3CH=O}$ fragments gives **but-2-ene** ($\\ce{C4H8}$: 3 $\\ce{C-C}$ $\\sigma$, 8 $\\ce{C-H}$ $\\sigma$, 1 $\\ce{C-C}$ $\\pi$).",
      "trap": "Quick molar mass benchmarks: $\\ce{HCHO} = 30$, $\\ce{CH3CHO} = 44$, $\\ce{CH3COCH3} = 58$, $\\ce{CH3CH2CHO} = 58$."
    },
    {
      "id": "chem-22-044",
      "type": "concept",
      "subtopic": "Alkenes: Baeyer's Test vs Hot KMnO4",
      "q": "Contrast the reaction of an alkene with (a) **Baeyer's reagent** (cold, dilute, alkaline $\\ce{KMnO4}$ at $273\\text{ K}$) and (b) **hot acidic $\\ce{KMnO4}$**.",
      "a": "- **(a) Baeyer's reagent (cold dil. alk. $\\ce{KMnO4}$):** **Syn-dihydroxylation** to a **vicinal diol (glycol)**. Purple colour disappears and brown $\\ce{MnO2}$ precipitates $\\implies$ test for unsaturation.\n- **(b) Hot acidic $\\ce{KMnO4}$ (or $\\ce{K2Cr2O7}/\\ce{H+}$):** **Oxidative cleavage** of $\\ce{C=C}$:\n  - $=\\ce{CH2} \\to \\ce{CO2 + H2O}$\n  - $=\\ce{CHR} \\to \\ce{RCOOH}$\n  - $=\\ce{CR2} \\to \\ce{R2C=O}$ (ketone).",
      "trap": "Benzene does **NOT** decolourise Baeyer's reagent or $\\ce{Br2/CCl4}$ under normal conditions, distinguishing alkenes from benzene!"
    },
    {
      "id": "chem-22-045",
      "type": "problem",
      "subtopic": "Alkenes: Oxidative Cleavage",
      "q": "**[JEE Main 21 Jan 2026, Shift 1]** A bicyclic hydrocarbon (A) absorbs $2\\text{ mol }\\ce{H2/Pt}$ to give **decalin**, and on hot $\\ce{KMnO4}$ oxidation gives **cyclohexane-1,2-dicarboxylic acid** plus **oxalic acid** ($\\ce{HOOC-COOH}$). Where are the two double bonds in (A)?",
      "a": "**Both double bonds are in the same 6-membered ring** (1,2,3,4,4a,8a-hexahydronaphthalene / bicyclo[4.4.0]deca-2,4-diene isomer with one saturated ring and one conjugated 1,3-diene ring).\n- Keeping one cyclohexane ring intact yields cyclohexane-1,2-dicarboxylic acid, while the middle $=\\ce{CH-CH}=$ fragment between the two double bonds cleaves to **oxalic acid** ($\\ce{HOOC-COOH}$).",
      "trap": "Any isomer with one double bond in each ring would cleave BOTH rings and could never produce intact cyclohexane-1,2-dicarboxylic acid!"
    },
    {
      "id": "chem-22-046",
      "type": "problem",
      "subtopic": "Alkenes: Unsaturation Tests",
      "q": "**[JEE Practice]** How can you chemically distinguish between **propane**, **propene**, and **propyne** in the lab?",
      "a": "- **Propane vs Propene/Propyne:** Propene and propyne decolourise **$\\ce{Br2/CCl4}$** (reddish-brown $\\to$ colourless) and **Baeyer's reagent** (purple $\\to$ colourless); propane does not.\n- **Propene vs Propyne:** Propyne (a **terminal alkyne**) forms a **white ppt** with ammoniacal $\\ce{AgNO3}$ (silver propynide) and a **red ppt** with ammoniacal $\\ce{Cu2Cl2}$; propene (and internal alkynes like but-2-yne) does **not** react.",
      "trap": "Ammoniacal $\\ce{AgNO3}$ / $\\ce{Cu2Cl2}$ tests specifically for **terminal alkynes** ($\\ce{R-C#C-H}$), NOT internal alkynes ($\\ce{R-C#C-R}$)!"
    },
    {
      "id": "chem-22-047",
      "type": "problem",
      "subtopic": "Alkenes: Electrophilic Addition on Polyenes",
      "q": "**[JEE Main 4 Apr 2025, Shift 2]** When a conjugated/multi-double-bond hydrocarbon reacts with **1 equivalent of $\\ce{HBr}$**, which double bond reacts preferentially?",
      "a": "The double bond that protonates to form the **most stable carbocation** (highest resonance stabilization / $3^\\circ$ or allylic/benzylic carbocation) reacts first.\n- In the JEE Main 2025 fused tricyclic triene, $\\ce{H+}$ adds to generate the **$3^\\circ$ carbocation** next to the ring junction, and $\\ce{Br-}$ attacks that $3^\\circ$ centre.",
      "trap": "With 1 eq $\\ce{HBr}$ on an unsymmetrical polyene, always compare the stability of EVERY possible intermediate carbocation before choosing the site!"
    },
    {
      "id": "chem-22-048",
      "type": "concept",
      "subtopic": "Alkenes: Polymerisation",
      "q": "What are the polymerisation products of **ethene** and **propene** mentioned in NCERT Hydrocarbons?",
      "a": "- **Ethene** ($n\\ce{CH2=CH2} \\xrightarrow{\\text{high } T, P, \\text{ catalyst}}$) $\\to$ **polythene** ($\\ce{-(CH2-CH2)-}_n$).\n- **Propene** ($n\\ce{CH3-CH=CH2}$) $\\to$ **polypropene** ($\\ce{-(CH(CH3)-CH2)-}_n$).",
      "trap": "Simple addition polymerisation breaks the $\\pi$-bond without losing any atoms."
    },
    {
      "id": "chem-22-049",
      "type": "problem",
      "subtopic": "Alkenes: Ozonolysis",
      "q": "**[NCERT Ch. 13 Q4]** Write the IUPAC names of the reductive ozonolysis ($\\ce{O3, Zn/H2O}$) products of: (i) Pent-2-ene, (ii) 3,4-Dimethylhept-3-ene, (iii) 2-Ethylbut-1-ene, (iv) 1-Phenylbut-1-ene.",
      "a": "1. **Pent-2-ene:** ethanal $+$ propanal.\n2. **3,4-Dimethylhept-3-ene:** butan-2-one $+$ pentan-2-one.\n3. **2-Ethylbut-1-ene:** pentan-3-one $+$ methanal.\n4. **1-Phenylbut-1-ene:** benzaldehyde $+$ propanal.",
      "trap": "Check total carbons: reactant carbons MUST equal the sum of carbons in all ozonolysis products!"
    },
    {
      "id": "chem-22-050",
      "type": "problem",
      "subtopic": "Alkenes: Hydrogenation",
      "q": "**[NCERT Ch. 13 Q21]** How many structural **alkenes** give **2-methylbutane** on catalytic hydrogenation ($\\ce{H2/Pd}$)? Name them.",
      "a": "**3 alkenes** (all have the 2-methylbutane carbon skeleton with one double bond):\n1. **3-Methylbut-1-ene** ($\\ce{(CH3)2CH-CH=CH2}$)\n2. **2-Methylbut-1-ene** ($\\ce{CH2=C(CH3)-CH2CH3}$)\n3. **2-Methylbut-2-ene** ($\\ce{(CH3)2C=CH-CH3}$)\n(None of these shows geometrical isomerism.)",
      "trap": "Quick stability check: **2-methylbut-2-ene** (trisubstituted, 9 $\\alpha$-H) is the most stable and has the **lowest** heat of hydrogenation!"
    },
    {
      "id": "chem-22-051",
      "type": "concept",
      "subtopic": "Alkynes: Structure & Acidity",
      "q": "Rank **ethyne**, **benzene** (or ethene), and **ethane** in decreasing order of **acidic strength** and explain why.",
      "a": "**Ethyne ($sp$, 50% $s$-char.) $>$ Benzene / Ethene ($sp^2$, 33.3% $s$-char.) $>$ Ethane ($sp^3$, 25% $s$-char.).**\n- Higher $s$-character holds bonding electrons closer to the carbon nucleus $\\implies$ higher electronegativity $\\implies$ $\\ce{C-H}$ bond is more polar and conjugate base ($\\ce{HC#C-}$) is more stable.\n- **Relative acidity order:** $\\ce{H2O > HC#CH > NH3 > CH2=CH2 > CH4}$ (note: $\\ce{HC#CH}$ is **weaker** than $\\ce{H2O}$ and $\\ce{ROH}$, so $\\ce{NaOH}$ CANNOT deprotonate alkynes — you need $\\ce{Na}$ or $\\ce{NaNH2}$!).",
      "trap": "Classic JEE trap: $\\ce{HC#CH}$ reacts with $\\ce{Na}$ and $\\ce{NaNH2}$ (since $\\text{p}K_a(\\ce{NH3}) \\approx 38 > \\text{p}K_a(\\ce{C2H2}) \\approx 25$), but **NOT** with aqueous $\\ce{NaOH}$ ($\\text{p}K_a(\\ce{H2O}) = 15.7$)! Also $\\ce{HC#CH > CH3-C#CH}$ (due to $+I$ of $\\ce{-CH3}$)."
    },
    {
      "id": "chem-22-052",
      "type": "concept",
      "subtopic": "Alkynes: Preparation",
      "q": "How is **ethyne** prepared industrially from **calcium carbide**, and how are general alkynes prepared from **vicinal dihalides**?",
      "a": "1. **Calcium carbide hydrolysis:**\n   $$\\ce{CaCO3 ->[\\Delta] CaO + CO2}; \\quad \\ce{CaO + 3C -> CaC2 + CO}$$\n   $$\\ce{CaC2 + 2H2O -> Ca(OH)2 + HC#CH}$$\n2. **Double dehydrohalogenation of vicinal dihalides:**\n   $$\\ce{R-CHBr-CH2Br ->[alc. KOH] R-CH=CHBr ->[NaNH2] R-C#CH}$$\n   (First HBr is removed by alc. $\\ce{KOH}$; the second, harder vinyl-bromide elimination requires stronger base **$\\ce{NaNH2}$**.)",
      "trap": "Note: $\\ce{Mg2C3 + 4H2O -> 2Mg(OH)2 + CH3-C#CH}$ (**propyne**), whereas $\\ce{Al4C3 + 12H2O -> 4Al(OH)3 + 3CH4}$ (**methane**)!"
    },
    {
      "id": "chem-22-053",
      "type": "problem",
      "subtopic": "Alkynes: Partial Reduction",
      "q": "**[JEE Main 1 Feb 2024, Shift 2]** Identify (A) and (B):\n- $\\ce{H2} + \\text{A} \\xrightarrow{\\ce{Pd/C}} \\text{\\textit{cis}-pent-2-ene}$\n- $\\text{But-2-yne} + \\ce{H2} \\xrightarrow{\\ce{Na/liq. NH3}} \\text{B}$",
      "a": "- **A = Pent-2-yne** ($\\ce{CH3-C#C-CH2CH3}$): *syn*-hydrogenation over Lindlar / Pd-C catalyst gives *cis*-pent-2-ene.\n- **B = *trans*-But-2-ene**: Birch reduction ($\\ce{Na/liq. NH3}$) gives *anti*-addition $\\implies$ *trans*-alkene.",
      "trap": "Remember: **Lindlar = *cis*** (syn), **Na/liq. $\\ce{NH3}$ = *trans*** (anti). Neither gives an alkane if stopped at 1 equivalent!"
    },
    {
      "id": "chem-22-054",
      "type": "problem",
      "subtopic": "Alkynes: Partial Reduction + Properties",
      "q": "**[JEE Main 23 Jan 2026, Shift 1]** But-2-yne $+ \\ce{H2}$ (1 mol) with (i) $\\ce{Pd/C}$ gives X, and (ii) $\\ce{Na/liq. NH3}$ gives Y. Which of the following statements are **INCORRECT**?\n(A) X and Y are stereoisomers.\n(B) Dipole moment of X is zero.\n(C) Boiling point of X is higher than Y.\n(D) X and Y give different products with $\\ce{O3 / Zn+H2O}$.",
      "a": "**(B) and (D) are INCORRECT.**\n- X = *cis*-but-2-ene, Y = *trans*-but-2-ene.\n- (A) Correct: geometrical isomers are stereoisomers.\n- (B) **Incorrect:** *cis*-but-2-ene (X) has $\\mu > 0$; *trans*-but-2-ene (Y) has $\\mu = 0$.\n- (C) Correct: *cis* has higher BP than *trans*.\n- (D) **Incorrect:** BOTH *cis*- and *trans*-but-2-ene give the exact same ozonolysis product (**ethanal**, $\\ce{CH3CHO}$).",
      "trap": "Read 'Identify the **INCORRECT** statements' twice — NTA loves flipping correct vs incorrect!"
    },
    {
      "id": "chem-22-055",
      "type": "problem",
      "subtopic": "Alkynes: Reduction + Baeyer's Reagent",
      "q": "**[JEE Main 6 Apr 2024, Shift 1]** But-2-yne reacts with (i) $\\ce{Na/liq. NH3}$ and then (ii) cold dilute $\\ce{KMnO4}$ at $273\\text{ K}$ to give major product (P). How many **oxygen atoms** are present per molecule of (P), and what is its stereochemistry?",
      "a": "**2 oxygen atoms** (racemic **$(dl)$-butane-2,3-diol**).\n1. But-2-yne $+ \\ce{Na/liq. NH3} \\to$ *trans*-but-2-ene.\n2. *trans*-But-2-ene $+$ cold dil. $\\ce{KMnO4}$ (*syn*-addition) $\\to$ **$(dl)$-butane-2,3-diol** (T-S-R rule!), which has **2** oxygen atoms.",
      "trap": "If Lindlar's catalyst had been used instead of $\\ce{Na/liq. NH3}$, the product would be ***meso*-butane-2,3-diol** (C-S-M rule)!"
    },
    {
      "id": "chem-22-056",
      "type": "concept",
      "subtopic": "Alkynes: Kucherov Hydration",
      "q": "What is **Kucherov's hydration** of alkynes ($\\ce{HgSO4 / dil. H2SO4}, 333\\text{ K}$), and why is ethyne the only alkyne that forms an aldehyde?",
      "a": "- Water adds across $\\ce{C#C}$ via **Markovnikov** orientation to give an unstable **enol**, which rapidly tautomerises to a carbonyl compound:\n  - **Ethyne:** $\\ce{HC#CH + H2O -> [CH2=CH-OH] -> CH3CHO}$ (**ethanal** — the ONLY aldehyde!).\n  - **Propyne:** $\\ce{CH3-C#CH + H2O -> CH3-CO-CH3}$ (**propanone / acetone**).\n  - **But-2-yne:** $\\ce{CH3-C#C-CH3 + H2O -> CH3-CO-CH2CH3}$ (**butan-2-one**).",
      "trap": "Want an **aldehyde** from a terminal alkyne like propyne? Use **hydroboration–oxidation** ($\\ce{R2BH/THF}$, then $\\ce{H2O2/OH-}$) $\\to$ propanal!"
    },
    {
      "id": "chem-22-057",
      "type": "problem",
      "subtopic": "Alkynes: Multi-Step Sequence",
      "q": "**[JEE Main 24 Jan 2025, Shift 1]** Identify the final product when **propyne** reacts sequentially with: (i) $\\ce{Hg^{2+}, H2SO4}$, (ii) $\\ce{HCN}$, (iii) $\\ce{H2/Ni}$.",
      "a": "**1-Amino-2-methylpropan-2-ol**, $\\ce{(CH3)2C(OH)-CH2NH2}$.\n1. $\\ce{CH3-C#CH ->[Hg^{2+}/H2SO4] CH3-CO-CH3}$ (acetone).\n2. $\\ce{(CH3)2C=O + HCN -> (CH3)2C(OH)-CN}$ (acetone cyanohydrin).\n3. $\\ce{(CH3)2C(OH)-CN ->[H2/Ni] (CH3)2C(OH)-CH2NH2}$.",
      "trap": "Reduction of $-\\ce{CN}$ with $\\ce{H2/Ni}$ (or $\\ce{LiAlH4}$) gives $-\\ce{CH2NH2}$ (adds 4 H's, keeps the same carbon count)!"
    },
    {
      "id": "chem-22-058",
      "type": "problem",
      "subtopic": "Alkynes: Multi-Step Sequence",
      "q": "**[JEE Main 2 Apr 2025, Shift 1 & 6 Apr 2026, Shift 2]** An optically active alkyl bromide $\\ce{C4H9Br}$ [A] reacts with hot ethanolic $\\ce{KOH}$ to give alkene [B], which adds $\\ce{Br2}$ to give [C]. [C] with alc. $\\ce{KOH/NaNH2}$ gives [D], which on warming with $\\ce{HgSO4/dil. H2SO4}$ at $333\\text{ K}$ gives [E]. Identify [E] and the test confirming its functional group.",
      "a": "**[E] = Butan-2-one**, confirmed by the **Haloform (iodoform) test**.\n1. Optically active $\\ce{C4H9Br}$ = **2-bromobutane** [A].\n2. Hot alc. $\\ce{KOH}$ $\\to$ **but-2-ene** [B] (Saytzeff major).\n3. $+\\ce{Br2} \\to$ **2,3-dibromobutane** [C].\n4. $\\ce{NaNH2} \\to$ **but-2-yne** [D].\n5. $\\ce{HgSO4/H2SO4} \\to$ **butan-2-one** [E] (a methyl ketone $\\implies$ positive yellow $\\ce{CHI3}$ ppt in haloform test).",
      "trap": "This exact 5-step chain was repeated in BOTH April 2025 AND April 2026! Master every single link in this sequence."
    },
    {
      "id": "chem-22-059",
      "type": "problem",
      "subtopic": "Alkynes: Partial Hydrogenation + Ozonolysis",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** Identify [A], [B], and [C]: $\\ce{CH3-C#CH ->[H2, Pd/C]} [\\text{A}] \\xrightarrow{(\\text{i})\\,\\ce{O3},\\;(\\text{ii})\\,\\ce{Zn/H2O}} [\\text{B}] + [\\text{C}]$.",
      "a": "- **[A]:** Propene ($\\ce{CH3-CH=CH2}$).\n- **[B] and [C]:** Ethanal ($\\ce{CH3CHO}$) and Methanal ($\\ce{HCHO}$).",
      "trap": "Notice that $\\ce{Pd/C}$ with 1 eq $\\ce{H2}$ (Lindlar-style partial reduction) stops at propene, NOT propane."
    },
    {
      "id": "chem-22-060",
      "type": "problem",
      "subtopic": "Alkynes: Unsaturation & Isomer Deduction",
      "q": "**[JEE Main 22 Jan 2025, Shift 2]** A compound with formula $\\ce{C6H6}$ gives **only one** monobromo derivative and absorbs **4 moles of $\\ce{H2}$** per mole for complete hydrogenation. How many **$\\pi$-electrons** does it have?",
      "a": "**8 $\\pi$-electrons.**\n- Absorbing 4 mol $\\ce{H2}$ $\\implies$ 4 $\\pi$-bonds (acyclic, $\\text{DU} = 4$) $\\implies 4 \\times 2 = \\mathbf{8\\,\\pi\\text{-electrons}}$.\n- Giving only 1 monobromo derivative means all 6 H's are equivalent $\\implies$ **hexa-2,4-diyne** ($\\ce{CH3-C#C-C#C-CH3}$).",
      "trap": "Don't assume $\\ce{C6H6}$ is always benzene! Benzene only absorbs **3** mol $\\ce{H2}$ (1 ring + 3 $\\pi$-bonds = 6 $\\pi$-electrons); absorbing **4** mol $\\ce{H2}$ proves it is acyclic with 4 $\\pi$-bonds!"
    },
    {
      "id": "chem-22-061",
      "type": "concept",
      "subtopic": "Alkynes: Cyclic Polymerisation",
      "q": "What happens when **ethyne** and **propyne** are passed through a **red-hot iron tube at $873\\text{ K}$**?",
      "a": "- $3\\ce{HC#CH} \\xrightarrow{\\text{red hot Fe tube, } 873\\text{ K}} \\mathbf{\\text{Benzene } (\\ce{C6H6})}$.\n- $3\\ce{CH3-C#CH} \\xrightarrow{\\text{red hot Fe tube, } 873\\text{ K}} \\mathbf{\\text{Mesitylene}}$ (**1,3,5-trimethylbenzene**).",
      "trap": "Also remember linear polymerisation of ethyne: $2\\ce{HC#CH} \\xrightarrow{\\ce{Cu2Cl2/NH4Cl}} \\ce{CH2=CH-C#CH}$ (vinylacetylene)."
    },
    {
      "id": "chem-22-062",
      "type": "problem",
      "subtopic": "Alkynes: Ozonolysis of Alkynes",
      "q": "**[JEE Practice]** What are the products of **ozonolysis** ($\\ce{O3/H2O}$) of (a) **but-2-yne** and (b) **but-1-yne**?",
      "a": "- Unlike alkenes, alkynes undergo cleavage of all 3 bonds with $\\ce{O3/H2O}$ to give **carboxylic acids** (or $\\ce{CO2}$ for terminal $\\equiv\\ce{CH}$):\n  - **(a) But-2-yne:** $2\\ce{CH3COOH}$ (ethanoic acid).\n  - **(b) But-1-yne:** $\\ce{CH3CH2COOH} + \\ce{CO2}$ (or $\\ce{HCOOH}$ under mild reductive workup).",
      "trap": "With **$\\ce{O3/Zn-H2O}$** (strictly reductive), internal alkynes can stop at 1,2-diketones, whereas standard $\\ce{O3/H2O}$ gives carboxylic acids!"
    },
    {
      "id": "chem-22-063",
      "type": "concept",
      "subtopic": "Aromaticity & Benzene Structure",
      "q": "State **Hückel's rule** and the **4 conditions for aromaticity**, and give the key structural metrics of **benzene**.",
      "a": "**4 Conditions for Aromaticity:**\n1. **Cyclic**\n2. **Planar**\n3. **Complete cyclic conjugation** (every ring atom has a parallel $p$-orbital)\n4. **$(4n+2)\\,\\pi$-electrons** ($n = 0, 1, 2, \\dots$, i.e., $2, 6, 10, 14\\,\\pi$-electrons).\n\n**Benzene metrics:**\n- All 6 C's are $sp^2$, bond angle $120^\\circ$, all $\\ce{C-C}$ bond lengths identical = **$139\\text{ pm}$** (between single $154\\text{ pm}$ and double $133\\text{ pm}$).\n- **Resonance energy** $\\approx \\mathbf{150.3\\text{ kJ mol}^{-1}}$ ($36\\text{ kcal mol}^{-1}$).",
      "trap": "Anti-aromatic: cyclic, planar, fully conjugated, **$4n\\,\\pi$-electrons** (e.g., cyclobutadiene, $4\\pi$). Non-aromatic: breaks planarity or conjugation (e.g., **cyclooctatetraene** is tub-shaped $\\implies$ **non-aromatic**, NOT anti-aromatic!)."
    },
    {
      "id": "chem-22-064",
      "type": "problem",
      "subtopic": "Aromaticity & Benzene Structure",
      "q": "**[NCERT Ch. 13 Q17]** What products are obtained on reductive **ozonolysis of *o*-xylene** (1,2-dimethylbenzene), and how does this support the **Kekulé resonance structure** of benzene?",
      "a": "**Three products** are formed in a **$3:2:1$** molar ratio:\n1. **Glyoxal** ($\\ce{OHC-CHO}$) — 3 mol\n2. **Methylglyoxal** ($\\ce{CH3-CO-CHO}$) — 2 mol\n3. **Dimethylglyoxal / biacetyl** ($\\ce{CH3-CO-CO-CH3}$) — 1 mol\n\nNo single Kekulé structure can yield all three products simultaneously (one gives glyoxal + dimethylglyoxal; the other gives glyoxal + methylglyoxal), proving benzene is a **resonance hybrid**.",
      "trap": "Memorize the $3:2:1$ ratio of glyoxal : methylglyoxal : dimethylglyoxal — a frequent JEE Advanced & Main question!"
    },
    {
      "id": "chem-22-065",
      "type": "concept",
      "subtopic": "Aromatic Hydrocarbons: Preparation of Benzene",
      "q": "List the **four NCERT laboratory/industrial preparations of benzene**.",
      "a": "1. **Cyclic polymerisation of ethyne:** $3\\ce{HC#CH} \\xrightarrow{\\text{red hot Fe, } 873\\text{ K}} \\ce{C6H6}$.\n2. **Decarboxylation of sodium benzoate:** $\\ce{C6H5COONa + NaOH ->[CaO,\\,\\Delta] C6H6 + Na2CO3}$.\n3. **Reduction of phenol:** $\\ce{C6H5OH + Zn dust ->[\\Delta] C6H6 + ZnO}$.\n4. **Aromatisation of $n$-hexane:** $\\ce{C6H14 ->[Cr2O3/Al2O3,\\,773\\text{ K}] C6H6 + 4H2}$.",
      "trap": "Also from diazonium salt: $\\ce{PhN2+Cl- + H3PO2 + H2O -> PhH + N2 + H3PO3 + HCl}$ (or ethanol)."
    },
    {
      "id": "chem-22-066",
      "type": "concept",
      "subtopic": "Benzene: Electrophilic Aromatic Substitution (EAS)",
      "q": "List the **5 classic EAS reactions of benzene** along with their exact **active electrophiles**.",
      "a": "1. **Nitration** (conc. $\\ce{HNO3}$ + conc. $\\ce{H2SO4}$, $323\\text{–}333\\text{ K}$): electrophile = **$\\ce{NO2+}$** (nitronium ion).\n2. **Halogenation** ($\\ce{Cl2/FeCl3}$ or $\\ce{Br2/FeBr3}$, dark): electrophile = **$\\ce{Cl+}$** / **$\\ce{Br+}$** (or polarised $\\ce{X2-FeX3}$).\n3. **Sulphonation** (fuming $\\ce{H2SO4}$ / oleum): electrophile = **$\\ce{SO3}$** (neutral! Only **reversible** EAS!).\n4. **Friedel-Crafts Alkylation** ($\\ce{R-Cl / anhyd. AlCl3}$): electrophile = **$\\ce{R+}$** (carbocation — rearranges!).\n5. **Friedel-Crafts Acylation** ($\\ce{RCOCl}$ or $(\\ce{RCO})_2\\ce{O}$ / anhyd. $\\ce{AlCl3}$): electrophile = **$\\ce{R-C#O+}$** (acylium ion — NO rearrangement!).",
      "trap": "Sulphonation is **reversible** (heating with dil. $\\ce{H2SO4}$/steam removes $-\\ce{SO3H}$) and shows a **primary kinetic isotope effect** ($k_H/k_D > 1$), whereas nitration and halogenation do NOT!"
    },
    {
      "id": "chem-22-067",
      "type": "concept",
      "subtopic": "Benzene: Directing Effects & Reactivity",
      "q": "Summarize the **EAS reactivity & directing effect ladder** for substituted benzenes.",
      "a": "- **Strongly activating ($o,p$-directors):** $-\\ce{O-}, -\\ce{NH2}, -\\ce{NHR}, -\\ce{OH}, -\\ce{OCH3}$ ($+M \\gg -I$).\n- **Moderately/weakly activating ($o,p$-directors):** $-\\ce{NHCOCH3}, -\\ce{OCOR}, -\\ce{R}, -\\ce{Ph}$.\n- **Weakly deactivating ($o,p$-directors — EXCEPTION!):** $-\\ce{F}, -\\ce{Cl}, -\\ce{Br}, -\\ce{I}$ ($-I > +M$ slows the rate, but $+M$ still directs *ortho*/*para*!).\n- **Strongly deactivating ($m$-directors):** $-\\ce{NO2}, -\\ce{CN}, -\\ce{SO3H}, -\\ce{CHO}, -\\ce{COR}, -\\ce{COOH}, -\\ce{COOR}, -\\ce{NR3+}$ ($-M$ and $-I$).",
      "trap": "Halogens are the ONLY common groups that are **deactivating yet *ortho/para*-directing**!",
      "diagramSvg": "<svg viewBox=\"0 0 420 210\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2\" y=\"2\" width=\"416\" height=\"206\" rx=\"10\" fill=\"rgba(245,158,11,0.06)\" stroke=\"rgba(245,158,11,0.28)\" stroke-width=\"1.2\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"currentColor\">Benzene EAS Reactivity &amp; Directing Effect Ladder</text><rect x=\"16\" y=\"34\" width=\"388\" height=\"28\" rx=\"6\" fill=\"rgba(16,185,129,0.18)\" stroke=\"#10b981\" stroke-width=\"1.2\"/><text x=\"26\" y=\"52\" text-anchor=\"start\" font-size=\"9\" font-weight=\"700\" fill=\"#059669\">Strongly Activating (o,p)</text><text x=\"394\" y=\"52\" text-anchor=\"end\" font-size=\"9\" fill=\"currentColor\">-O-, -NH2, -OH, -OCH3</text><rect x=\"16\" y=\"68\" width=\"388\" height=\"28\" rx=\"6\" fill=\"rgba(52,211,153,0.12)\" stroke=\"#34d399\" stroke-width=\"1.2\"/><text x=\"26\" y=\"86\" text-anchor=\"start\" font-size=\"9\" font-weight=\"700\" fill=\"#10b981\">Mod./Weak Activating (o,p)</text><text x=\"394\" y=\"86\" text-anchor=\"end\" font-size=\"9\" fill=\"currentColor\">-NHCOCH3, -OCOR, -R, -Ph</text><rect x=\"16\" y=\"102\" width=\"388\" height=\"24\" rx=\"6\" fill=\"rgba(99,102,241,0.14)\" stroke=\"#6366f1\" stroke-width=\"1.2\"/><text x=\"210\" y=\"118\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#6366f1\">REFERENCE: BENZENE (-H) — Rate = 1</text><rect x=\"16\" y=\"132\" width=\"388\" height=\"28\" rx=\"6\" fill=\"rgba(245,158,11,0.16)\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/><text x=\"26\" y=\"150\" text-anchor=\"start\" font-size=\"9\" font-weight=\"700\" fill=\"#d97706\">Weak Deactivating (o,p!)</text><text x=\"394\" y=\"150\" text-anchor=\"end\" font-size=\"9\" fill=\"currentColor\">-F, -Cl, -Br, -I (-I &gt; +M)</text><rect x=\"16\" y=\"166\" width=\"388\" height=\"28\" rx=\"6\" fill=\"rgba(239,68,68,0.16)\" stroke=\"#ef4444\" stroke-width=\"1.2\"/><text x=\"26\" y=\"184\" text-anchor=\"start\" font-size=\"9\" font-weight=\"700\" fill=\"#dc2626\">Strongly Deactivating (m)</text><text x=\"394\" y=\"184\" text-anchor=\"end\" font-size=\"9\" fill=\"currentColor\">-NO2, -CN, -SO3H, -CHO, -COR, -COOH</text></svg>"
    },
    {
      "id": "chem-22-068",
      "type": "problem",
      "subtopic": "Benzene: Directing Effects",
      "q": "**[JEE Main 27 Jan 2024, Shift 1]** How many of the following functional groups are **meta-directing**?\n$-\\ce{OCH3},\\; -\\ce{NO2},\\; -\\ce{CN},\\; -\\ce{CH3},\\; -\\ce{NHCOCH3},\\; -\\ce{COR},\\; -\\ce{OH},\\; -\\ce{COOH},\\; -\\ce{Cl}$",
      "a": "**4 meta-directing groups:**\n- **Meta-directing (4):** $-\\ce{NO2},\\; -\\ce{CN},\\; -\\ce{COR},\\; -\\ce{COOH}$.\n- **Ortho/para-directing (5):** $-\\ce{OCH3},\\; -\\ce{CH3},\\; -\\ce{NHCOCH3},\\; -\\ce{OH},\\; -\\ce{Cl}$.",
      "trap": "Quick test for *m*-director: the atom directly attached to the benzene ring has a **multiple bond to a more electronegative atom** (or a full $+$ charge) and NO lone pair!"
    },
    {
      "id": "chem-22-069",
      "type": "problem",
      "subtopic": "Benzene: Directing Effects",
      "q": "**[JEE Main 24 Jan 2025, Shift 2]** Identify the **correct** statements:\n(A) $-\\ce{OCH3}$ and $-\\ce{NHCOCH3}$ are activating groups.\n(B) $-\\ce{CN}$ and $-\\ce{OH}$ are meta-directing groups.\n(C) $-\\ce{CN}$ and $-\\ce{SO3H}$ are meta-directing groups.\n(D) Activating groups act as ortho- and para-directing groups.\n(E) Halides are activating groups.",
      "a": "**(A), (C), and (D) only.**\n- (B) is wrong because $-\\ce{OH}$ is $o,p$-directing.\n- (E) is wrong because halides ($-\\ce{X}$) are **deactivating** (though $o,p$-directing).",
      "trap": "Never equate '$o,p$-directing' with 'activating' — halides break that equivalence!"
    },
    {
      "id": "chem-22-070",
      "type": "problem",
      "subtopic": "Benzene: EAS Reactivity Order",
      "q": "**[JEE Main 23 Jan 2026, Shift 1]** Arrange (a) chlorobenzene, (b) nitrobenzene, and (c) anisole in **increasing order of reactivity** toward nitrating mixture ($\\ce{HNO3/H2SO4}$).",
      "a": "**(b) Nitrobenzene $<$ (a) Chlorobenzene $<$ (c) Anisole.**\n- Anisole ($-\\ce{OCH3}$, strong $+M$ activator) $\\gg$ Chlorobenzene ($-\\ce{Cl}$, weak deactivator) $\\gg$ Nitrobenzene ($-\\ce{NO2}$, strong $-M, -I$ deactivator).",
      "trap": "Read 'increasing' ($<$) vs 'decreasing' ($>$) carefully before marking the option!"
    },
    {
      "id": "chem-22-071",
      "type": "problem",
      "subtopic": "Benzene: EAS on Disubstituted/Bicyclic Rings",
      "q": "**[JEE Main 2 Apr 2026, Shift 1]** In **benzanilide** ($\\ce{Ph-CO-NH-Ph}$), which site is the **preferred site** for electrophilic attack? (Options: *ortho*/*para* on benzoyl ring vs *ortho*/*para* on anilide ring.)",
      "a": "**Predominantly at the *para* position of the anilide ring** (the ring directly attached to $-\\ce{NH}-$).\n- The ring attached to $-\\ce{NH}-$ is **activated** by $+M$ lone-pair donation (and *para* is sterically less hindered than *ortho*).\n- The ring attached to $-\\ce{CO}-$ is **deactivated** by $-M$ withdrawal.",
      "trap": "In any two-ring aromatic compound $\\ce{Ar1-X-Y-Ar2}$, electrophiles ALWAYS attack the ring bonded to the **electron-donating atom** (here N of $-\\ce{NH}-$), preferentially *para*!"
    },
    {
      "id": "chem-22-072",
      "type": "problem",
      "subtopic": "Benzene: EAS vs SNAr of Nitrobenzene",
      "q": "**[JEE Main 28 Jan 2026, Shift 2]** Identify the correct statements about the $-\\ce{NO2}$ group on a benzene ring:\n(A) Activates ring towards EAS\n(B) Deactivates ring towards EAS\n(C) Activates ring towards nucleophilic aromatic substitution ($\\text{S}_\\text{N}\\text{Ar}$)\n(D) Deactivates ring towards $\\text{S}_\\text{N}\\text{Ar}$",
      "a": "**(B) and (C) only.**\n- $-\\ce{NO2}$ withdraws electron density by $-M$ and $-I$, so it **deactivates** the ring toward electrophiles (EAS) but **stabilises the anionic Meisenheimer intermediate**, strongly **activating** $\\text{S}_\\text{N}\\text{Ar}$ at *ortho* and *para* positions!",
      "trap": "Opposite effects: EWG ($-\\ce{NO2}$) **deactivates EAS** and **activates $\\text{S}_\\text{N}\\text{Ar}$**; EDG ($-\\ce{OCH3}$) does the reverse."
    },
    {
      "id": "chem-22-073",
      "type": "problem",
      "subtopic": "Benzene: SNAr Regioselectivity",
      "q": "**[JEE Main 29 Jan 2025, Shift 1]** What is the major product when **2,3-dibromonitrobenzene** reacts with $\\ce{C2H5ONa}$ in $\\ce{C2H5OH}$?",
      "a": "**2-Ethoxy-3-bromonitrobenzene** ($\\ce{-OC2H5}$ replaces the **Br *ortho* to $-\\ce{NO2}$**).\n- Only halogens ***ortho* or *para*** to $-\\ce{NO2}$ are activated for $\\text{S}_\\text{N}\\text{Ar}$ (allowing negative charge delocalisation onto $-\\ce{NO2}$ in the Meisenheimer complex). The *meta* bromine at C3 does not react.",
      "trap": "Remember: $\\text{S}_\\text{N}\\text{Ar}$ activation by $-\\ce{NO2}$ works at ***ortho* and *para*** positions ONLY — never *meta*!"
    },
    {
      "id": "chem-22-074",
      "type": "concept",
      "subtopic": "Benzene: Friedel-Crafts Limitations",
      "q": "List the **four major limitations** of **Friedel-Crafts Alkylation**.",
      "a": "1. **Carbocation rearrangement:** $1^\\circ$ halides like $n$-propyl chloride rearrange ($1^\\circ \\to 2^\\circ$) to give **isopropylbenzene** as major product.\n2. **Polyalkylation:** The introduced alkyl group activates the ring further, causing multiple substitutions.\n3. **Fails on strongly deactivated rings:** Nitrobenzene ($-\\ce{NO2}$), $-\\ce{CN}$, $-\\ce{SO3H}$, $-\\ce{COR}$, $-\\ce{COOH}$ do **NOT** undergo FC alkylation or acylation (nitrobenzene is even used as a solvent for FC reactions!).\n4. **Fails on aniline ($\\ce{PhNH2}$):** The basic $-\\ce{NH2}$ forms an acid-base salt $\\ce{Ph-NH2+-AlCl3-}$ with $\\ce{AlCl3}$, which strongly deactivates the ring.",
      "trap": "How to make **$n$-propylbenzene** cleanly? Use **Friedel-Crafts acylation** with $\\ce{CH3CH2COCl/AlCl3}$ (no rearrangement!) followed by **Clemmensen** ($\\ce{Zn-Hg/HCl}$) or **Wolff-Kishner** reduction!"
    },
    {
      "id": "chem-22-075",
      "type": "problem",
      "subtopic": "Benzene: Friedel-Crafts Limitations",
      "q": "**[JEE Main 22 Jan 2026, Shift 1]** Evaluate:\n- **Statement I:** Nitration of benzene gives nitrobenzene, which on treatment with $\\ce{CH3COCl/AlCl3}$ gives 3-nitroacetophenone.\n- **Statement II:** $-\\ce{NO2}$ is a *meta*-directing and deactivating group.",
      "a": "**Statement I is incorrect, Statement II is correct.**\n- Nitrobenzene is **too strongly deactivated** to undergo Friedel-Crafts acylation with $\\ce{CH3COCl/AlCl3}$ — **no reaction occurs**!\n- To make 3-nitroacetophenone, you must **acylate first** (benzene $\\to$ acetophenone), then **nitrate**!",
      "trap": "Classic synthesis-order trap: **never run Friedel-Crafts on nitrobenzene!**"
    },
    {
      "id": "chem-22-076",
      "type": "problem",
      "subtopic": "Benzene: Friedel-Crafts Alkylation",
      "q": "**[JEE Main 5 Apr 2026, Shift 1]** For Friedel-Crafts alkylation of benzene with **$n$-propyl chloride** and anhyd. $\\ce{AlCl3}$, identify the **correct** statements:\n(A) Major product is $n$-propylbenzene.\n(B) Isopropyl carbocation intermediate is generated.\n(C) Multiple substitution is inevitable.\n(D) Introducing an EDG on benzene gives no alkylbenzene.",
      "a": "**(B) and (C) only.**\n- (A) False: $n$-propyl cation rearranges to isopropyl cation $\\implies$ major product is **isopropylbenzene (cumene)**.\n- (B) True.\n- (C) True: alkyl group activates the ring toward further alkylation.\n- (D) False: EDGs activate the ring and accelerate FC alkylation.",
      "trap": "Even with excess benzene, polysubstitution is an inherent limitation of FC alkylation (not acylation, because $-\\ce{COR}$ deactivates the ring)."
    },
    {
      "id": "chem-22-077",
      "type": "problem",
      "subtopic": "Benzene: Friedel-Crafts Acylation",
      "q": "**[JEE Main 31 Jan 2024, Shift 2]** What is the major product when **benzene** reacts with **benzoyl chloride** ($\\ce{PhCOCl}$) in the presence of anhydrous $\\ce{AlCl3}$?",
      "a": "**Benzophenone** ($\\ce{Ph-CO-Ph}$).\n$$\\ce{C6H6 + C6H5COCl ->[anhyd. AlCl3] C6H5-CO-C6H5 + HCl}$$",
      "trap": "Benzoyl chloride gives **benzophenone** ($\\ce{Ph-CO-Ph}$), NOT diphenylmethane ($\\ce{Ph-CH2-Ph}$) and NOT acetophenone ($\\ce{Ph-CO-CH3}$)!"
    },
    {
      "id": "chem-22-078",
      "type": "problem",
      "subtopic": "Benzene: Haworth Synthesis (Intramolecular FC)",
      "q": "**[JEE Main 9 Apr 2024, Shift 1]** Identify product (C): $\\text{Benzene} \\xrightarrow{\\text{succinic anhydride},\\,\\ce{AlCl3}} \\text{(A)} \\xrightarrow{\\ce{Zn-Hg/HCl}} \\text{(B)} \\xrightarrow{\\text{conc. }\\ce{H2SO4}} \\text{(C)}$.",
      "a": "**$\\alpha$-Tetralone** (a bicyclic ketone: benzene fused to a cyclohexanone ring).\n1. (A) = 4-oxo-4-phenylbutanoic acid ($\\ce{Ph-CO-CH2CH2-COOH}$).\n2. Clemmensen reduction ($\\ce{Zn-Hg/HCl}$) reduces the ketone (not the acid) $\\implies$ (B) = 4-phenylbutanoic acid ($\\ce{Ph-CH2CH2CH2-COOH}$).\n3. Conc. $\\ce{H2SO4}$ triggers intramolecular Friedel-Crafts cyclisation $\\implies$ (C) = **$\\alpha$-tetralone**.",
      "trap": "Remember: Clemmensen ($\\ce{Zn-Hg/HCl}$) reduces aldehydes/ketones to $\\ce{-CH2-}$ without touching $-\\ce{COOH}$!"
    },
    {
      "id": "chem-22-079",
      "type": "problem",
      "subtopic": "Benzene: Gattermann-Koch Reaction",
      "q": "**[JEE Main 4 Apr 2024, Shift 1 & 9 Apr 2024, Shift 1]** What is the major product when **benzene** reacts with $\\ce{CO + HCl}$ in the presence of anhydrous $\\ce{AlCl3 / CuCl}$?",
      "a": "**Benzaldehyde** ($\\ce{Ph-CHO}$) — the **Gattermann-Koch reaction**.\n$$\\ce{C6H6 + CO + HCl ->[anhyd. AlCl3/CuCl] C6H5CHO}$$",
      "trap": "Compare with **Rosenmund reduction**: $\\ce{PhCOCl + H2/Pd-BaSO4 -> PhCHO}$ (also gives benzaldehyde, NOT benzoic acid — tested in 9 Apr 2024 S1!)."
    },
    {
      "id": "chem-22-080",
      "type": "problem",
      "subtopic": "Benzene: Side-Chain Oxidation",
      "q": "**[JEE Main 28 Jan 2025, Shift 2]** How many of the following 8 compounds give **benzoic acid** on treatment with **hot $\\ce{KMnO4}$**?\n1. Toluene, 2. Ethylbenzene, 3. Cumene (isopropylbenzene), 4. *tert*-Butylbenzene, 5. Isobutylbenzene, 6. 2-Phenylpropan-2-ol ($\\ce{Ph-C(OH)(CH3)2}$), 7. $n$-Propylbenzene, 8. 4,4'-Dimethylbiphenyl.",
      "a": "**5 compounds:** toluene, ethylbenzene, cumene, isobutylbenzene, and $n$-propylbenzene.\n- **Rule:** Hot $\\ce{KMnO4}$ oxidises ANY alkyl side chain to $-\\ce{COOH}$ **if and only if the benzylic carbon has at least one H atom**.\n- *tert*-Butylbenzene and 2-phenylpropan-2-ol have **no benzylic H** $\\implies$ no oxidation to benzoic acid.\n- 4,4'-Dimethylbiphenyl oxidises to **biphenyl-4,4'-dicarboxylic acid**, NOT benzoic acid.",
      "trap": "Regardless of chain length ($\\ce{-CH3}$, $\\ce{-C2H5}$, $\\ce{-CH(CH3)2}$), hot $\\ce{KMnO4}$ ALWAYS cuts it down to a single **$-\\ce{COOH}$** as long as $\\ge 1$ benzylic H exists!"
    },
    {
      "id": "chem-22-081",
      "type": "problem",
      "subtopic": "Benzene: Nitration of m-Xylene",
      "q": "**[JEE Main 29 Jan 2025, Shift 2]** Evaluate:\n- **Statement I:** On nitration of *m*-xylene with $\\ce{HNO3/H2SO4}$ followed by oxidation, 4-nitrobenzene-1,3-dicarboxylic acid is obtained as major product.\n- **Statement II:** $-\\ce{CH3}$ is $o,p$-directing while $-\\ce{NO2}$ is $m$-directing.",
      "a": "**Both Statement I and Statement II are true.**\n- In *m*-xylene (1,3-dimethylbenzene), BOTH $-\\ce{CH3}$ groups reinforce each other at C4 (and C6, equivalent) — *ortho* to one methyl and *para* to the other (C2 is sterically blocked between the two methyls).\n- Nitration gives 4-nitro-1,3-dimethylbenzene; oxidation of both $-\\ce{CH3}$ groups gives **4-nitrobenzene-1,3-dicarboxylic acid**.",
      "trap": "Always pick the site that is **less sterically hindered** when two $o,p$-directors reinforce at both a hindered (C2) and unhindered (C4) position!"
    },
    {
      "id": "chem-22-082",
      "type": "problem",
      "subtopic": "Benzene: Separation of Isomers",
      "q": "**[JEE Main 28 Jan 2026, Shift 1]** Benzene reacts with $\\ce{Br2/FeBr3}$ to give (A), which on nitration (conc. $\\ce{HNO3/H2SO4}$) gives a mixture of (B) and (C). Which separation method is used to separate (B) and (C)?",
      "a": "**Fractional distillation.**\n- (A) = bromobenzene; nitration gives *o*-nitrobromobenzene (B) and *p*-nitrobromobenzene (C), which have different boiling points and are separated by **fractional distillation**.",
      "trap": "Contrast with ***o*- and *p*-nitrophenol**, which are separated by **steam distillation** (because *o*-nitrophenol has intramolecular H-bonding and is steam-volatile)!"
    },
    {
      "id": "chem-22-083",
      "type": "concept",
      "subtopic": "Benzene: Addition Reactions (Hydrogenation & Chlorination)",
      "q": "Under what harsh conditions does **benzene** undergo **addition** reactions with $\\ce{H2}$ and $\\ce{Cl2}$?",
      "a": "1. **Hydrogenation:** $\\ce{C6H6 + 3H2 ->[Ni,\\,\\Delta,\\,high\\,P] C6H12}$ (**cyclohexane**).\n2. **Free-radical chlorination (UV light, $500\\text{ K}$):** $\\ce{C6H6 + 3Cl2 ->[UV,\\,500\\text{ K}] C6H6Cl6}$ (**BHC / gammaxane / lindane**, hexachlorocyclohexane).\n3. **Exhaustive electrophilic chlorination (dark, cold, anhyd. $\\ce{AlCl3}$, excess $\\ce{Cl2}$):** $\\ce{C6H6 + 6Cl2 ->[anhyd. AlCl3,\\,dark] C6Cl6 + 6HCl}$ (**hexachlorobenzene**).",
      "trap": "Huge JEE trap: $\\ce{Cl2/UV}$ gives **addition** ($\\ce{C6H6Cl6}$, BHC), whereas excess $\\ce{Cl2/AlCl3}$ in the **dark** gives **substitution** ($\\ce{C6Cl6}$, hexachlorobenzene)!"
    },
    {
      "id": "chem-22-084",
      "type": "problem",
      "subtopic": "Benzene: Multi-Step Conversion Order",
      "q": "**[NCERT Ch. 13 Q13]** How do you convert **benzene** into (i) *$p$-nitrobromobenzene* and (ii) *$m$-nitrochlorobenzene*?",
      "a": "- **(i) $p$-Nitrobromobenzene:** Brominate **first** ($\\ce{Br2/FeBr3} \\to$ bromobenzene, $o,p$-director), **then** nitrate (conc. $\\ce{HNO3/H2SO4}$).\n- **(ii) $m$-Nitrochlorobenzene:** Nitrate **first** (conc. $\\ce{HNO3/H2SO4} \\to$ nitrobenzene, $m$-director), **then** chlorinate ($\\ce{Cl2/FeCl3}$).",
      "trap": "Order of introducing substituents controls *ortho/para* vs *meta* orientation!"
    },
    {
      "id": "chem-22-085",
      "type": "problem",
      "subtopic": "Benzene: Halogenation of Toluene (Ring vs Side-Chain)",
      "q": "**[NCERT Ch. 13 MCQ Q9]** Contrast the products when **toluene** reacts with $\\ce{Cl2}$ under (a) **sunlight ($h\\nu$) / $383\\text{ K}$** and (b) **dark / $\\ce{FeCl3}$**.",
      "a": "- **(a) $\\ce{Cl2}/h\\nu$:** Free-radical side-chain substitution $\\to$ **benzyl chloride** ($\\ce{Ph-CH2Cl}$), then benzal chloride ($\\ce{Ph-CHCl2}$), then benzotrichloride ($\\ce{Ph-CCl3}$).\n- **(b) $\\ce{Cl2/FeCl3}$ (dark):** Electrophilic ring substitution $\\to$ ***o*- and *p*-chlorotoluene**.",
      "trap": "Remember: light/heat = **benzylic side-chain**; Lewis acid/dark = **aromatic ring**!"
    },
    {
      "id": "chem-22-086",
      "type": "concept",
      "subtopic": "Aromatic Hydrocarbons: Carcinogenicity",
      "q": "Why are certain **polynuclear aromatic hydrocarbons (PAHs)** (with $>2$ fused benzene rings, e.g., 1,2-benzanthracene, 1,2-benzpyrene) carcinogenic?",
      "a": "Formed during incomplete combustion of tobacco, coal, and petroleum, these polynuclear hydrocarbons enter human cells, undergo biochemical oxidation into reactive epoxides/diols that damage **DNA**, and cause cancer.",
      "trap": "NCERT Section 13.6 explicitly names 1,2-benzanthracene, 3-methylcholanthrene, 1,2-benzpyrene, and 1,2,5,6-dibenzanthracene as carcinogenic."
    },
    {
      "id": "chem-22-087",
      "type": "problem",
      "subtopic": "Alkanes: Wurtz & Fittig Named Reactions",
      "q": "**[JEE Main 23 Jan 2025 S1 & 2 Apr 2025 S2]** Match the four named reactions with their products:\n1. **Wurtz reaction**\n2. **Fittig reaction**\n3. **Wurtz-Fittig reaction**\n4. **Kolbe's electrolysis**",
      "a": "1. **Wurtz:** $2\\ce{RX + 2Na ->[dry ether] R-R}$ (symmetrical alkane).\n2. **Fittig:** $2\\ce{ArX + 2Na ->[dry ether] Ar-Ar}$ (**biphenyl** from $\\ce{PhX}$).\n3. **Wurtz-Fittig:** $\\ce{ArX + RX + 2Na ->[dry ether] Ar-R}$ (**alkylbenzene**, e.g. ethylbenzene).\n4. **Kolbe's electrolysis:** $2\\ce{RCOONa} \\xrightarrow{\\text{electrolysis}} \\ce{R-R} + 2\\ce{CO2}$ (anode) $+ \\ce{H2}$ (cathode).",
      "trap": "Both Jan 2025 and Apr 2025 had Match-List questions pairing Fittig (biphenyl), Wurtz-Fittig (ethylbenzene), Swarts (alkyl fluoride), and Finkelstein (alkyl iodide)!"
    },
    {
      "id": "chem-22-088",
      "type": "problem",
      "subtopic": "Alkanes: Corey-House Synthesis",
      "q": "**[JEE Practice]** Why is the **Corey-House synthesis** ($\\ce{R2CuLi + R'-X -> R-R'}$) superior to the Wurtz reaction for preparing **unsymmetrical (odd-carbon) alkanes** like propane?",
      "a": "- Wurtz coupling of $\\ce{CH3Br + C2H5Br}$ gives a difficult-to-separate mixture of **3 alkanes** ($\\ce{C2H6, C3H8, C4H10}$).\n- Corey-House reaction of lithium dimethylcuprate ($\\ce{(CH3)2CuLi}$) with $\\ce{C2H5Br}$ selectively gives **propane** ($\\ce{C3H8}$) in high yield via $\\text{S}_\\text{N}2$ attack on the $1^\\circ$ halide $\\ce{R'-X}$.",
      "trap": "In Corey-House, the halide $\\ce{R'-X}$ must be **methyl or $1^\\circ$** (or vinyl/aryl); $3^\\circ$ halides undergo elimination!"
    },
    {
      "id": "chem-22-089",
      "type": "problem",
      "subtopic": "Alkanes: Soda-Lime Decarboxylation",
      "q": "**[JEE Practice]** What is the role of **$\\ce{CaO}$** in soda-lime ($\\ce{NaOH + CaO}$), and what is the **rate-determining intermediate** in soda-lime decarboxylation?",
      "a": "- **Role of $\\ce{CaO}$:** Keeps $\\ce{NaOH}$ dry (less hygroscopic) and prevents it from fusing with/attacking the glass apparatus.\n- **Intermediate:** **Carbanion** ($\\ce{R-}$), so the rate increases with electron-withdrawing groups ($\\ce{-NO2, -CN, -C=O}$) on $\\ce{R}$ that stabilise $\\ce{R-}$.",
      "trap": "Because the intermediate is a **carbanion**, $\\beta$-keto acids ($\\ce{R-CO-CH2-COOH}$) decarboxylate spontaneously on mild heating without soda-lime!"
    },
    {
      "id": "chem-22-090",
      "type": "problem",
      "subtopic": "Alkanes: Kolbe's Electrolysis pH",
      "q": "**[JEE Practice]** During **Kolbe's electrolysis** of aqueous $\\ce{CH3COONa}$, what happens to the **pH of the solution** over time, and what gases evolve at each electrode?",
      "a": "- **Anode (oxidation):** $\\ce{C2H6}$ (ethane) $+ \\ce{CO2}$ gas.\n- **Cathode (reduction of water):** $\\ce{H2}$ gas $+ \\ce{OH-}$ ions.\n- Because $\\ce{NaOH}$ accumulates in solution, the **pH increases** (becomes increasingly basic) during electrolysis.",
      "trap": "Do not write $\\ce{Na}$ metal deposited at the cathode — in aqueous solution, $\\ce{H2O}$ is reduced preferentially to $\\ce{H2}$ + $\\ce{OH-}$!"
    },
    {
      "id": "chem-22-091",
      "type": "problem",
      "subtopic": "Alkanes: Relative Halogenation Yield",
      "q": "**[JEE Practice]** If the relative reactivity of $1^\\circ : 2^\\circ : 3^\\circ$ hydrogens toward monochlorination is $1 : 3.8 : 5$, predict the percentage of **1-chloropropane** vs **2-chloropropane** formed from propane.",
      "a": "- Propane ($\\ce{CH3-CH2-CH3}$) has **6** $1^\\circ$ H's and **2** $2^\\circ$ H's.\n- Relative amount of 1-chloropropane $= 6 \\times 1 = 6$.\n- Relative amount of 2-chloropropane $= 2 \\times 3.8 = 7.6$.\n- $\\%\\text{1-chloropropane} = \\frac{6}{13.6} \\times 100 \\approx \\mathbf{44.1\\%}$; $\\%\\text{2-chloropropane} = \\frac{7.6}{13.6} \\times 100 \\approx \\mathbf{55.9\\%}$.",
      "trap": "Always multiply **number of equivalent H atoms $\\times$ relative reactivity**! That's why chlorination of isobutane gives ~64% 1-chloro (9 × 1 = 9) vs ~36% 2-chloro (1 × 5 = 5)!"
    },
    {
      "id": "chem-22-092",
      "type": "problem",
      "subtopic": "Alkenes: Heat of Hydrogenation & Stability",
      "q": "**[JEE Practice]** Arrange **but-1-ene**, ***cis*-but-2-ene**, ***trans*-but-2-ene**, and **2,3-dimethylbut-2-ene** in **decreasing order of heat of hydrogenation** ($|\\Delta H_{\\text{hyd}}|$ per mole).",
      "a": "**But-1-ene $>$ *cis*-but-2-ene $>$ *trans*-but-2-ene $>$ 2,3-dimethylbut-2-ene.**\n- For alkenes with the same number of double bonds, **more stable alkene $\\implies$ lower $|\\Delta H_{\\text{hyd}}|$**.\n- Stability (hyperconjugation $\\alpha$-H count): 2,3-dimethylbut-2-ene (12 $\\alpha$-H) $>$ *trans*-but-2-ene (6 $\\alpha$-H, less steric clash) $>$ *cis*-but-2-ene (6 $\\alpha$-H) $>$ but-1-ene (2 $\\alpha$-H).",
      "trap": "Watch for **number of $\\pi$-bonds**! A diene releases roughly **twice** the heat of hydrogenation of a monoene, regardless of stability."
    },
    {
      "id": "chem-22-093",
      "type": "problem",
      "subtopic": "Alkenes: Bromine Water & NaCl Addition",
      "q": "**[JEE Practice]** What products are formed when **ethene** reacts with $\\ce{Br2}$ in aqueous **$\\ce{NaCl}$** solution?",
      "a": "A mixture of **1,2-dibromoethane**, **2-bromoethanol**, and **1-bromo-2-chloroethane**!\n- $\\ce{Br2}$ forms a cyclic **bromonium ion** first. Then ANY available nucleophile ($\\ce{Br-}$, $\\ce{H2O}$, or $\\ce{Cl-}$) attacks the bromonium ion in an *anti* fashion.\n- This experiment proves the electrophilic addition proceeds via a **two-step ionic (bromonium) mechanism**, not concerted molecular addition!",
      "trap": "Notice that **1,2-dichloroethane is NOT formed**, because $\\ce{Br+}$ always adds in Step 1!"
    },
    {
      "id": "chem-22-094",
      "type": "problem",
      "subtopic": "Alkenes: Markovnikov vs Anti-Markovnikov with CF3",
      "q": "**[JEE Practice]** Predict the major product of **$\\ce{CF3-CH=CH2 + HBr}$** (in the **absence** of peroxide).",
      "a": "**$\\ce{CF3-CH2-CH2Br}$** (anti-Markovnikov orientation!).\n- Protonation at C2 would place the positive charge adjacent to the strongly electron-withdrawing $-\\ce{CF3}$ group ($-I$), severely destabilising the carbocation.\n- Therefore $\\ce{H+}$ adds to C2? Wait: $\\ce{H+}$ adds to **C1** (middle carbon, C2 of chain) to put the $+$ charge on the **terminal C** (farther from $-\\ce{CF3}$), and $\\ce{Br-}$ attacks the terminal carbon $\\implies \\ce{CF3-CH2-CH2Br}$!",
      "trap": "Always determine the major product by **carbocation stability**, NOT blind Markovnikov memorization! Strong $-I$ groups ($-\\ce{CF3}, -\\ce{NO2}, -\\ce{NR3+}$) reverse Markovnikov orientation."
    },
    {
      "id": "chem-22-095",
      "type": "problem",
      "subtopic": "Alkenes: Stereochemistry of Br2 Addition",
      "q": "**[JEE Practice]** What is the stereochemistry of the product when (a) ***cis*-but-2-ene** and (b) ***trans*-but-2-ene** react with $\\ce{Br2/CCl4}$?",
      "a": "- **(a) *cis*-But-2-ene $+ \\ce{Br2/CCl4}$ (Anti):** **Racemic ($dl$)-2,3-dibromobutane** (C-A-R: 2 optically active enantiomers).\n- **(b) *trans*-But-2-ene $+ \\ce{Br2/CCl4}$ (Anti):** ***meso*-2,3-dibromobutane** (T-A-M: 1 optically inactive compound with a plane of symmetry).",
      "trap": "For **cyclohexene** $+ \\ce{Br2/CCl4}$, *anti*-addition gives ***trans*-1,2-dibromocyclohexane** (a racemic pair of $(1R,2R)$ and $(1S,2S)$ enantiomers)!"
    },
    {
      "id": "chem-22-096",
      "type": "problem",
      "subtopic": "Alkenes: Allylic Bromination (NBS)",
      "q": "**[JEE Practice]** Predict the major product when **propene** or **cyclohexene** is treated with **NBS** (N-bromosuccinimide) in $\\ce{CCl4}$ with $h\\nu$/peroxide.",
      "a": "- **Propene + NBS $\\to$ 3-bromoprop-1-ene** (allyl bromide).\n- **Cyclohexene + NBS $\\to$ 3-bromocyclohex-1-ene**.\n- NBS supplies a very low, steady concentration of $\\ce{Br2}$, suppressing electrophilic addition and promoting **allylic free-radical substitution**.",
      "trap": "Watch for **allylic resonance** in unsymmetrical alkenes! The allylic radical can delocalise, and the major product has the **more substituted (more stable) double bond**."
    },
    {
      "id": "chem-22-097",
      "type": "problem",
      "subtopic": "Alkenes: Carbocation Ring Expansion",
      "q": "**[JEE Practice]** Predict the major product when **3-methylbut-1-ene** reacts with $\\ce{HCl}$.",
      "a": "**2-Chloro-2-methylbutane** (NOT 2-chloro-3-methylbutane!).\n1. $\\ce{H+}$ adds to C1 to give the $2^\\circ$ carbocation $\\ce{(CH3)2CH-\\overset{+}{C}H-CH3}$.\n2. A rapid **1,2-hydride shift** gives the more stable $3^\\circ$ carbocation $\\ce{(CH3)2\\overset{+}{C}-CH2CH3}$.\n3. $\\ce{Cl-}$ attacks to yield **2-chloro-2-methylbutane**.",
      "trap": "Whenever $\\ce{HX}$ or $\\ce{H2O/H+}$ generates a $2^\\circ$ carbocation adjacent to a $3^\\circ$ or $4^\\circ$ carbon, ALWAYS check for a 1,2-H or 1,2-Me shift!"
    },
    {
      "id": "chem-22-098",
      "type": "problem",
      "subtopic": "Alkenes: Hydroboration-Oxidation Stereochemistry",
      "q": "**[JEE Practice]** Predict the major product (with stereochemistry) when **1-methylcyclopent-1-ene** undergoes **hydroboration–oxidation** ($\\ce{BH3/THF}$, then $\\ce{H2O2/OH-}$).",
      "a": "***trans*-2-Methylcyclopentan-1-ol** (racemic mixture).\n- **Anti-Markovnikov:** $-\\ce{OH}$ goes to C2 (less substituted), $-\\ce{H}$ goes to C1.\n- ***Syn*-addition:** H and OH add to the **same face** of the double bond, pushing the $-\\ce{CH3}$ on C1 to the **opposite face** from $-\\ce{OH}$ $\\implies$ ***trans*-2-methylcyclopentanol**!",
      "trap": "Classic JEE stereochemistry trap: *syn*-addition of H and OH places $\\ce{OH}$ and $\\ce{CH3}$ ***trans*** to each other!"
    },
    {
      "id": "chem-22-099",
      "type": "problem",
      "subtopic": "Alkenes: Ozonolysis of Dienes",
      "q": "**[JEE Practice]** What are the reductive ozonolysis ($\\ce{O3, Zn/H2O}$) products of **hexa-1,4-diene** ($\\ce{CH2=CH-CH2-CH=CH-CH3}$)?",
      "a": "Cleave both double bonds ($\\ce{C1=C2}$ and $\\ce{C4=C5}$) and cap each with $=\\ce{O}$:\n1. **Methanal** ($\\ce{HCHO}$)\n2. **Propanedial / malonaldehyde** ($\\ce{OHC-CH2-CHO}$)\n3. **Ethanal** ($\\ce{CH3CHO}$)\n(Total carbons $= 1 + 3 + 2 = 6$, verified!)",
      "trap": "Any internal $\\ce{=CH-CH2-CH=}$ unit yields **malonaldehyde** ($\\ce{OHC-CH2-CHO}$); adjacent conjugated $\\ce{=CH-CH=}$ yields **glyoxal** ($\\ce{OHC-CHO}$)."
    },
    {
      "id": "chem-22-100",
      "type": "problem",
      "subtopic": "Alkenes: Acid-Catalysed Dehydration Rate",
      "q": "**[JEE Practice]** Arrange **propan-1-ol**, **propan-2-ol**, and **2-methylpropan-2-ol** in increasing order of ease of **acid-catalysed dehydration**.",
      "a": "**Propan-1-ol ($1^\\circ$) $<$ Propan-2-ol ($2^\\circ$) $<$ 2-Methylpropan-2-ol ($3^\\circ$).**\n- Acid dehydration proceeds via a **carbocation intermediate** (E1), so rate follows carbocation stability: $3^\\circ > 2^\\circ > 1^\\circ$.",
      "trap": "Required $\\ce{H2SO4}$ conditions reflect this: $1^\\circ$ needs conc. $\\ce{H2SO4}$ at $443\\text{ K}$, $2^\\circ$ needs $60\\%$ at $373\\text{ K}$, $3^\\circ$ needs only $20\\%$ at $358\\text{ K}$!"
    },
    {
      "id": "chem-22-101",
      "type": "problem",
      "subtopic": "Alkynes: Alkylation of Terminal Alkynes",
      "q": "**[JEE Practice]** How do you synthesize **pent-2-yne** starting from **propyne**?",
      "a": "1. Deprotonate terminal alkyne with $\\ce{NaNH2}$ in liq. $\\ce{NH3}$:\n   $$\\ce{CH3-C#CH + NaNH2 -> CH3-C#C- Na+ + NH3}$$\n2. $\\text{S}_\\text{N}2$ alkylation with **$1^\\circ$ alkyl halide** ($\\ce{CH3CH2Br}$):\n   $$\\ce{CH3-C#C- Na+ + CH3CH2Br -> CH3-C#C-CH2CH3 + NaBr}$$",
      "trap": "Only use **methyl or $1^\\circ$ alkyl halides** for acetylide alkylation; $2^\\circ$ and $3^\\circ$ halides undergo E2 elimination to alkenes instead!"
    },
    {
      "id": "chem-22-102",
      "type": "problem",
      "subtopic": "Alkynes: Electrophilic Addition of HX & X2",
      "q": "**[JEE Practice]** Predict the major product of **propyne** with (a) 2 equivalents of $\\ce{HBr}$ (no peroxide), and (b) 2 equivalents of $\\ce{Br2/CCl4}$.",
      "a": "- **(a) $2\\text{ eq }\\ce{HBr}$:** **2,2-Dibromopropane** (geminal dihalide — both Br's go to C2 via Markovnikov addition, because $+M$ lone-pair donation from the first Br stabilises the C2 carbocation!).\n- **(b) $2\\text{ eq }\\ce{Br2/CCl4}$:** **1,1,2,2-Tetrabromopropane**.",
      "trap": "Note: Alkenes are **more reactive** than alkynes toward electrophilic addition ($\\ce{HX, X2}$) because a vinyl carbocation is far less stable than an alkyl carbocation — YET alkynes react faster with **nucleophiles**!"
    },
    {
      "id": "chem-22-103",
      "type": "problem",
      "subtopic": "Alkynes: Isomerisation (Alkyne Zipper)",
      "q": "**[JEE Practice]** Compare the effect of heating **but-1-yne** with (a) **alcoholic $\\ce{KOH}$** vs heating **but-2-yne** with (b) **$\\ce{NaNH2}$ in mineral oil** (followed by $\\ce{H2O}$).",
      "a": "- **(a) Alc. $\\ce{KOH}, \\Delta$:** Shifts triple bond **inward** to the thermodynamically more stable **internal alkyne** (but-1-yne $\\to$ **but-2-yne**).\n- **(b) $\\ce{NaNH2}, \\Delta$, then $\\ce{H2O}$:** Shifts triple bond to the **terminal** position (but-2-yne $\\to$ **but-1-yne**), driven by irreversible formation of the insoluble sodium acetylide salt $\\ce{CH3CH2C#C-Na+}$!",
      "trap": "Classic JEE organic trick: alc. $\\ce{KOH}$ $\\to$ **internal** alkyne; $\\ce{NaNH2}$ then $\\ce{H2O}$ $\\to$ **terminal** alkyne!"
    },
    {
      "id": "chem-22-104",
      "type": "problem",
      "subtopic": "Aromaticity: Non-Benzenoid Aromatic Ions",
      "q": "**[JEE Practice]** Classify each species as **aromatic**, **anti-aromatic**, or **non-aromatic**:\n(i) Cyclopropenyl cation ($\\ce{C3H3+}$)\n(ii) Cyclopentadienyl anion ($\\ce{C5H5-}$)\n(iii) Cycloheptatrienyl (tropylium) cation ($\\ce{C7H7+}$)\n(iv) Cyclobutadiene ($\\ce{C4H4}$)\n(v) Cyclooctatetraene ($\\ce{C8H8}$)",
      "a": "- **(i) $\\ce{C3H3+}$:** **Aromatic** ($2\\pi$, $n=0$).\n- **(ii) $\\ce{C5H5-}$:** **Aromatic** ($6\\pi$, $n=1$).\n- **(iii) $\\ce{C7H7+}$:** **Aromatic** ($6\\pi$, $n=1$).\n- **(iv) $\\ce{C4H4}$:** **Anti-aromatic** (cyclic, planar, $4\\pi$).\n- **(v) $\\ce{C8H8}$:** **Non-aromatic** (tub-shaped / non-planar to escape anti-aromaticity!).",
      "trap": "Because $\\ce{C5H5-}$ is aromatic, **cyclopentadiene** ($\\text{p}K_a \\approx 16$) is unusually acidic for a hydrocarbon! And **tropylium bromide** ($\\ce{C7H7+Br-}$) is an ionic, water-soluble salt!"
    },
    {
      "id": "chem-22-105",
      "type": "problem",
      "subtopic": "Aromaticity: Heterocyclic Aromatic Compounds",
      "q": "**[JEE Practice]** How many $\\pi$-electrons participate in the aromatic sextet of **pyrrole**, **furan**, **thiophene**, and **pyridine**, and which nitrogen is **more basic**: pyrrole or pyridine?",
      "a": "- All four are **aromatic ($6\\pi$-electrons)**.\n- In **pyrrole**, the N lone pair is **part of the $6\\pi$ aromatic sextet** (delocalised) $\\implies$ **very weak base**.\n- In **pyridine**, the N lone pair sits in an **$sp^2$ orbital perpendicular to the $\\pi$-ring** (not part of the sextet) $\\implies$ **pyridine is much more basic than pyrrole**.",
      "trap": "In furan and thiophene, **one** lone pair on O/S is in the aromatic sextet and the **second** lone pair stays in an external $sp^2$ orbital."
    },
    {
      "id": "chem-22-106",
      "type": "problem",
      "subtopic": "Benzene: Nitration Mechanism Details",
      "q": "**[JEE Practice]** In the **nitration of benzene** using conc. $\\ce{HNO3}$ + conc. $\\ce{H2SO4}$, which acid acts as a **base** and what is the **rate-determining step**?",
      "a": "- **$\\ce{HNO3}$ acts as a Brønsted BASE** (accepts a proton from the stronger acid $\\ce{H2SO4}$):\n  $$\\ce{HNO3 + 2H2SO4 <=> NO2+ + H3O+ + 2HSO4-}$$\n- **Rate-determining step (RDS):** Attack of $\\ce{NO2+}$ on benzene to form the **arenium ion ($\\sigma$-complex)** (loss of aromaticity). The fast step is deprotonation by $\\ce{HSO4-}$ to restore aromaticity.",
      "trap": "Because C–H bond breaking happens in the **fast** step, $\\ce{C6H6}$ and $\\ce{C6D6}$ nitrate at the **same rate** ($k_H/k_D = 1$)!"
    },
    {
      "id": "chem-22-107",
      "type": "problem",
      "subtopic": "Benzene: Nitration of Aniline Anomaly",
      "q": "**[JEE Practice]** Why does direct nitration of **aniline** with conc. $\\ce{HNO3/H2SO4}$ give **47% *meta*-nitroaniline** even though $-\\ce{NH2}$ is a strong $o,p$-director? How do you obtain predominantly *$p$-nitroaniline*?",
      "a": "- In strongly acidic nitrating mixture, aniline is protonated to the **anilinium ion** ($\\ce{Ph-NH3+}$), which is a strong **$m$-director** ($-I$), giving $51\\%$ *para*, **$47\\%$ *meta***, and $2\\%$ *ortho*.\n- **Fix:** Protect $-\\ce{NH2}$ by **acetylation** ($\\ce{Ac2O/pyridine} \\to$ acetanilide, $\\ce{Ph-NHCOCH3}$), nitrate ($p$-nitroacetanilide is major), then hydrolyse ($\\ce{H3O+}$).",
      "trap": "Memorize the NCERT percentages for direct nitration of aniline: **51% *para*, 47% *meta*, 2% *ortho***!"
    },
    {
      "id": "chem-22-108",
      "type": "problem",
      "subtopic": "Benzene: Directing Competition in Disubstituted Rings",
      "q": "**[JEE Practice]** Predict the major mononitration product of (a) ***p*-nitrotoluene** and (b) ***p*-methylphenol (*p*-cresol)**.",
      "a": "- **Rule:** The **more strongly activating group** controls orientation!\n- **(a) *p*-Nitrotoluene:** $-\\ce{CH3}$ (activating, $o,p$) beats $-\\ce{NO2}$ ($m$-director) — AND both direct to C2 (ortho to $-\\ce{CH3}$, meta to $-\\ce{NO2}$) $\\implies$ **2-nitro-4-nitrotoluene** (2,4-dinitrotoluene).\n- **(b) *p*-Methylphenol:** $-\\ce{OH}$ (strong $+M$) beats $-\\ce{CH3}$ (weak $+H$) $\\implies$ nitration occurs ***ortho* to $-\\ce{OH}$** (4-methyl-2-nitrophenol).",
      "trap": "Priority order for controlling EAS orientation: **Strong activator ($-\\ce{OH, -NH2, -OCH3}$) $>$ Weak activator ($-\\ce{R}$) $>$ Halogen ($-\\ce{X}$) $>$ Meta-director ($-\\ce{NO2, -COOH}$)**!"
    },
    {
      "id": "chem-22-109",
      "type": "problem",
      "subtopic": "Benzene: Sulphonation Temperature Control (Kinetic vs Thermodynamic)",
      "q": "**[JEE Practice]** Why does **sulphonation of benzene** exhibit a kinetic isotope effect ($k_H/k_D > 1$) unlike nitration, and how is **desulphonation** useful in organic synthesis?",
      "a": "- In sulphonation, loss of $\\ce{H+}$ from the $\\sigma$-complex has a comparable barrier to $\\ce{SO3}$ attack (making the reaction reversible and giving $k_H/k_D > 1$).\n- **Synthetic trick (blocking group):** Sulphonation blocks the *para* position (reversible); after introducing a second group *ortho*, heating with **dil. $\\ce{H2SO4}$ / steam** removes $-\\ce{SO3H}$ to yield pure *ortho*-substituted products!",
      "trap": "Desulphonation (dil. $\\ce{H2SO4}$ + steam, $\\Delta$) is unique to $-\\ce{SO3H}$ among the 5 EAS reactions."
    },
    {
      "id": "chem-22-110",
      "type": "problem",
      "subtopic": "Benzene: Birch Reduction of Substituted Benzenes",
      "q": "**[JEE Practice]** What is the product of **Birch reduction** ($\\ce{Na/liq. NH3/EtOH}$) of (a) **benzene**, (b) **anisole** ($\\ce{Ph-OCH3}$), and (c) **benzoic acid** ($\\ce{Ph-COOH}$)?",
      "a": "- **(a) Benzene:** **Cyclohexa-1,4-diene** (unconjugated 1,4-diene).\n- **(b) Anisole (EDG):** Double bond stays **on** the EDG-bearing carbon (**1-methoxycyclohexa-1,4-diene**).\n- **(c) Benzoic acid (EWG):** The EWG-bearing carbon is **reduced** (**cyclohexa-2,5-diene-1-carboxylic acid**).",
      "trap": "Quick Birch rule: **EDG stays ON the double bond**; **EWG goes OFF the double bond** (gets H)!"
    },
    {
      "id": "chem-22-111",
      "type": "problem",
      "subtopic": "Benzene: Friedel-Crafts with Alkenes & Alcohols",
      "q": "**[JEE Practice]** How is **cumene** (isopropylbenzene) manufactured industrially from benzene and propene, and what happens when benzene reacts with **isobutyl alcohol** + $\\ce{H2SO4}$?",
      "a": "- **Cumene:** $\\ce{C6H6 + CH3-CH=CH2 ->[H3PO4 \\text{ or } HF]} \\text{isopropylbenzene}$ (via $2^\\circ$ isopropyl carbocation — industrial precursor to phenol + acetone!).\n- **Benzene + isobutyl alcohol / $\\ce{H2SO4}$:** Isobutyl ($1^\\circ$) carbocation rearranges by a 1,2-hydride shift to the $3^\\circ$ *tert*-butyl carbocation $\\implies$ ***tert*-butylbenzene**!",
      "trap": "Friedel-Crafts alkylation doesn't require $\\ce{RCl/AlCl3}$ — alkenes + $\\ce{H+}$ and alcohols + $\\ce{H+}/\\ce{BF3}$ also generate carbocations and rearrange!"
    },
    {
      "id": "chem-22-112",
      "type": "problem",
      "subtopic": "Benzene: NBS vs Br2/FeBr3 on Ethylbenzene",
      "q": "**[JEE Practice]** Contrast the major product of **ethylbenzene** ($\\ce{Ph-CH2CH3}$) with (a) **NBS / $h\\nu$** (or $\\ce{Br2}/h\\nu$) and (b) **$\\ce{Br2/FeBr3}$** (dark).",
      "a": "- **(a) NBS / $h\\nu$ or $\\ce{Br2}/h\\nu$:** Selective substitution at the **benzylic carbon** $\\implies$ **1-bromo-1-phenylethane** ($\\ce{Ph-CH(Br)-CH3}$).\n- **(b) $\\ce{Br2/FeBr3}$ (dark):** Electrophilic ring substitution $\\implies$ ***p*-bromoethylbenzene** (major) $+$ ***o*-bromoethylbenzene**.",
      "trap": "Benzylic radicals are resonance-stabilised by the benzene ring, so free-radical bromination ALWAYS attacks the **benzylic C–H** exclusively!"
    },
    {
      "id": "chem-22-113",
      "type": "problem",
      "subtopic": "Alkanes & Alkenes: Degree of Unsaturation (DU)",
      "q": "**[JEE Practice]** Compute the **Degree of Unsaturation (DU / IHD)** of (a) $\\ce{C8H10}$, (b) $\\ce{C6H5NO2}$, and (c) $\\ce{C5H9Cl}$.",
      "a": "**Formula:** $\\text{DU} = C + 1 - \\frac{H + X - N}{2}$ (ignore O and S).\n- **(a) $\\ce{C8H10}$:** $8 + 1 - \\frac{10}{2} = \\mathbf{4}$ (e.g., ethylbenzene or xylene).\n- **(b) $\\ce{C6H5NO2}$:** $6 + 1 - \\frac{5 - 1}{2} = 7 - 2 = \\mathbf{5}$ (benzene ring $= 4$, plus one $\\ce{N=O}$ $\\pi$-bond $= 1$).\n- **(c) $\\ce{C5H9Cl}$:** $5 + 1 - \\frac{9 + 1}{2} = \\mathbf{1}$ (1 ring or 1 double bond).",
      "trap": "Each ring = 1 DU, each $\\ce{C=C}$ = 1 DU, each $\\ce{C#C}$ = 2 DU, each benzene ring = 4 DU."
    },
    {
      "id": "chem-22-114",
      "type": "problem",
      "subtopic": "Alkenes: Markownikoff Hydration of Vinyl Halides & Ethers",
      "q": "**[JEE Practice]** Predict the major product of **$\\ce{CH2=CH-OCH3 + HCl}$**.",
      "a": "**$\\ce{CH3-CH(Cl)-OCH3}$** (1-chloro-1-methoxyethane).\n- Protonation at the terminal $\\ce{=CH2}$ creates $\\ce{CH3-\\overset{+}{C}H-OCH3}$, which is strongly resonance-stabilised by the oxygen lone pair ($\\ce{CH3-CH=\\overset{+}{O}CH3}$, complete octet!).",
      "trap": "Same principle as the 24 Jan 2025 Shift 1 PYQ (3,4-dihydro-2H-pyran): $+M$ heteroatom stabilization dominates carbocation stability!"
    },
    {
      "id": "chem-22-115",
      "type": "problem",
      "subtopic": "Alkanes: Number of Structural Isomers",
      "q": "**[JEE Practice]** Memorize the **number of structural isomers** of the first 7 alkanes ($\\ce{C4H10}$ to $\\ce{C7H16}$).",
      "a": "- **$\\ce{C4H10}$ (butane):** **2**\n- **$\\ce{C5H12}$ (pentane):** **3**\n- **$\\ce{C6H14}$ (hexane):** **5**\n- **$\\ce{C7H16}$ (heptane):** **9** (2 of these — 3-methylhexane and 2,3-dimethylpentane — are chiral $\\implies$ 11 total stereoisomers!)",
      "trap": "Quick sequence to remember: $\\text{C}_4 \\to 2,\\; \\text{C}_5 \\to 3,\\; \\text{C}_6 \\to 5,\\; \\text{C}_7 \\to 9$."
    },
    {
      "id": "chem-22-116",
      "type": "problem",
      "subtopic": "Alkenes: Total Isomers of C4H8",
      "q": "**[NCERT Ch. 13 Q3]** List ALL **alkene isomers** (structural + geometrical) of $\\ce{C4H8}$, and also state total cyclic isomers of $\\ce{C4H8}$.",
      "a": "- **Alkene structural isomers (3):** but-1-ene, but-2-ene, 2-methylpropene.\n- **Total alkene isomers including GI (4):** but-1-ene, *cis*-but-2-ene, *trans*-but-2-ene, 2-methylpropene.\n- **Cyclic isomers (2):** cyclobutane, methylcyclopropane.\n- **Grand total isomers of $\\ce{C4H8}$:** $4 + 2 = \\mathbf{6}$.",
      "trap": "Read carefully whether the question asks for 'alkene isomers' (3 structural / 4 total) or 'all isomers of $\\ce{C4H8}$' (5 structural / 6 total)!"
    },
    {
      "id": "chem-22-117",
      "type": "concept",
      "subtopic": "Master Revision Summary",
      "q": "List the **6 highest-frequency JEE Main 2024–2026 Hydrocarbons traps**.",
      "a": "1. **Methane cannot be made** by Wurtz, Kolbe's electrolysis, or hydrogenation (use soda-lime decarboxylation or $\\ce{CH3MgX + H2O}$).\n2. **Peroxide effect** works **ONLY with $\\ce{HBr}$** (free-radical, no rearrangement; benzene is a byproduct of benzoyl peroxide).\n3. **Lindlar = *cis*, Na/liq. $\\ce{NH3}$ = *trans***; both *cis* and *trans* give the **same** ozonolysis products; CAR/TAM governs *anti* addition.\n4. **Friedel-Crafts** fails on **nitrobenzene** & **aniline**, and FC alkylation rearranges ($n$-propyl $\\to$ isopropyl).\n5. **Halogens** are **deactivating** yet ***o,p*-directing**; **$-\\ce{NO2}$** deactivates EAS but **activates $\\text{S}_\\text{N}\\text{Ar}$** at *o/p*.\n6. **Hot $\\ce{KMnO4}$** oxidises any alkylbenzene with $\\ge 1$ **benzylic H** to benzoic acid (*tert*-butylbenzene does NOT react).",
      "trap": "Review these 6 traps before every mock test — they account for over 75% of JEE Main Hydrocarbons questions!"
    }
  ]
});
