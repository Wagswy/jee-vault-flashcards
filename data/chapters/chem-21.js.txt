// JEE Vault v3 — Chemistry: Purification & Characterisation of Organic Compounds (70 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "chem-21",
  "subject": "Chemistry",
  "name": "Purification & Characterisation of Organic Compounds",
  "class": "11",
  "section": "Organic Chemistry",
  "priority": "Med",
  "weightage": 3.5,
  "upgraded": true,
  "books": "NCERT Class 11 Ch. 12 -> NCERT Exemplar -> 2024-2026 JEE Main PYQs",
  "strategy": "High-ROI JEE Main unit (~3.5% weightage). Master the 4 distillation types, TLC Rf & partition chromatography, Lassaigne's extract colors & exceptions, and Liebig/Dumas/Kjeldahl/Carius numericals.",
  "cards": [
    {
      "id": "chem-21-001",
      "type": "concept",
      "subtopic": "21.1",
      "pyq": "JEE Main 31 Jan 2024 S1",
      "q": "Match the 4 types of **Distillation** to their exact NCERT textbook examples and conditions.",
      "a": "1. **Simple Distillation:** Liquids with large boiling-point difference ($\\Delta\\text{bp} > 20\\text{–}25^\\circ\\text{C}$) or non-volatile impurities. *Example:* **Chloroform ($61^\\circ\\text{C}$) + Aniline ($184^\\circ\\text{C}$)**.\n2. **Fractional Distillation:** Miscible liquids with close boiling points. *Example:* **Crude oil (petroleum) fractions**.\n3. **Reduced Pressure (Vacuum) Distillation:** Liquids that decompose at or below their normal bp. *Example:* **Glycerol from spent lye** in soap industry.\n4. **Steam Distillation:** Steam-volatile and water-immiscible liquids. *Example:* **Aniline + water**; ***o*-nitrophenol from *p*-nitrophenol**.",
      "trap": "This exact 4-item Match-the-List appears repeatedly in JEE Main (31 Jan 2024 S1, 6 Apr 2024 S1)!",
      "diagramSvg": "<svg viewBox=\"0 0 420 150\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Distillation Method Decision Matrix\">\n  <rect x=\"8\" y=\"10\" width=\"196\" height=\"60\" rx=\"8\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <text x=\"106\" y=\"29\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">Simple Distillation</text>\n  <text x=\"106\" y=\"45\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Δbp &gt; 20–25°C (large diff)</text>\n  <text x=\"106\" y=\"60\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Ex: CHCl₃ (61°) + Aniline (184°)</text>\n\n  <rect x=\"216\" y=\"10\" width=\"196\" height=\"60\" rx=\"8\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"314\" y=\"29\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#f59e0b\">Fractional Distillation</text>\n  <text x=\"314\" y=\"45\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Close boiling points (Δbp &lt; 20°C)</text>\n  <text x=\"314\" y=\"60\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Ex: Crude oil fractions</text>\n\n  <rect x=\"8\" y=\"80\" width=\"196\" height=\"60\" rx=\"8\" fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/>\n  <text x=\"106\" y=\"99\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#8b5cf6\">Reduced Pressure (Vacuum)</text>\n  <text x=\"106\" y=\"115\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Decomposes at or below normal bp</text>\n  <text x=\"106\" y=\"130\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Ex: Glycerol from spent lye</text>\n\n  <rect x=\"216\" y=\"80\" width=\"196\" height=\"60\" rx=\"8\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.5\"/>\n  <text x=\"314\" y=\"99\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ef4444\">Steam Distillation</text>\n  <text x=\"314\" y=\"115\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Steam-volatile &amp; water-immiscible</text>\n  <text x=\"314\" y=\"130\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Ex: Aniline + H₂O; o-nitrophenol</text>\n</svg>"
    },
    {
      "id": "chem-21-002",
      "type": "problem",
      "subtopic": "21.1",
      "pyq": "JEE Main 27 Jan 2024 S2",
      "q": "Which purification technique is used to separate **essential oils** or **aniline–water mixtures**, and what two physical properties must the compound satisfy?",
      "a": "**Steam Distillation** (also tested on JEE Main 31 Jan 2024 S2).\n\n**Two required conditions:**\n1. The organic liquid must be **steam-volatile** (appreciable vapour pressure at ~$100^\\circ\\text{C}$).\n2. It must be **immiscible with water** (so total vapour pressure $P_{\\text{total}} = P_{\\text{organic}} + P_{\\text{water}} = P_{\\text{atm}}$, allowing distillation **below $100^\\circ\\text{C}$**!).",
      "trap": "In steam distillation, the mixture ALWAYS boils at a temperature **LOWER than the boiling point of water ($100^\\circ\\text{C}$)** AND lower than the organic liquid!"
    },
    {
      "id": "chem-21-003",
      "type": "formula",
      "subtopic": "21.1",
      "q": "Write the **steam distillation mass-ratio formula** relating weights of organic liquid ($w_A$) and water ($w_B$) collected in the distillate.",
      "a": "$$\\frac{w_A}{w_B} = \\frac{P_A \\cdot M_A}{P_B \\cdot M_B}$$\nwhere $P_A, P_B$ are the vapour pressures of organic liquid and water at the distillation temperature ($P_A + P_B = P_{\\text{atm}}$), and $M_A, M_B$ are their molar masses ($M_{\\ce{H2O}} = 18$).",
      "trap": "Even if $P_A$ is small, a high molar mass $M_A$ makes the product $P_A M_A$ substantial, allowing efficient steam distillation!"
    },
    {
      "id": "chem-21-004",
      "type": "problem",
      "subtopic": "21.1",
      "q": "Aniline ($M = 93\\text{ g mol}^{-1}$) is steam-distilled at $760\\text{ mmHg}$. If the vapour pressure of water is $720\\text{ mmHg}$ at the boiling temperature, calculate the **mass percentage of aniline** in the distillate.",
      "a": "1. $P_{\\text{aniline}} = P_{\\text{atm}} - P_{\\text{water}} = 760 - 720 = 40\\text{ mmHg}$.\n2. Mass ratio:\n$$\\frac{w_{\\text{aniline}}}{w_{\\text{water}}} = \\frac{40 \\times 93}{720 \\times 18} = \\frac{3720}{12960} \\approx 0.2870$$\n3. Mass percentage of aniline:\n$$\\text{\\% Aniline} = \\frac{0.2870}{1 + 0.2870} \\times 100 = \\mathbf{22.3\\%}$$",
      "trap": "Don't forget to convert the ratio $w_A/w_B$ into percentage via $\\frac{r}{1+r}\\times 100$!"
    },
    {
      "id": "chem-21-005",
      "type": "problem",
      "subtopic": "21.1",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "Verify the following 4 statements on purification (JEE Main 6 Apr 2024 S1): (1) Glycerol is purified by vacuum distillation, (2) Ethanol–water (95.6%) forms an azeotrope, (3) Mixed melting point of a pure compound with an authentic sample is unchanged, (4) Aniline is miscible with water.",
      "a": "- **(1) True:** Glycerol decomposes at its normal bp ($290^\\circ\\text{C}$), so vacuum distillation is used ($180^\\circ\\text{C}$ at $12\\text{ mmHg}$).\n- **(2) True:** $95.6\\%$ ethanol–water is a minimum-boiling **azeotrope** — cannot be separated further by fractional distillation.\n- **(3) True:** Mixing a pure compound with an authentic sample of the same compound leaves its sharp melting point **unchanged** (impurities depress & broaden mp).\n- **(4) FALSE:** Aniline is **immiscible (sparingly soluble)** with water — which is why it is purified by steam distillation!",
      "trap": "Pure organic solids have a **sharp melting point** (range $< 1^\\circ\\text{C}$); impurities ALWAYS **lower** and broaden the melting point."
    },
    {
      "id": "chem-21-006",
      "type": "concept",
      "subtopic": "21.1",
      "q": "When is **Sublimation** used for purification? Give 4 NCERT examples of sublimable organic solids.",
      "a": "Sublimation separates **sublimable solids** (pass directly from solid $\\to$ vapour without melting) from non-sublimable impurities.\n\n**Classic examples:** **Camphor, naphthalene, benzoic acid, anthracene, phthalic anhydride** (and inorganic $\\ce{I2, NH4Cl}$).",
      "trap": "Sublimation only works when the impurity is **non-sublimable** — you cannot separate camphor from naphthalene by sublimation!"
    },
    {
      "id": "chem-21-007",
      "type": "concept",
      "subtopic": "21.1",
      "q": "Explain the principle of **Crystallisation** and how to choose an ideal solvent.",
      "a": "Crystallisation exploits **solubility difference** of the compound and impurities in a chosen solvent:\n- The compound should be **sparingly soluble at room temperature** but **readily soluble at higher temperature** (boiling solvent).\n- Impurities should either remain **insoluble** (filtered off hot) or stay **completely dissolved** in the mother liquor on cooling.\n- **Activated charcoal** is added to remove coloured impurities by adsorption.",
      "trap": "If a mixture contains **benzoic acid + naphthalene**, crystallisation from **hot water** works (benzoic acid dissolves in hot water; naphthalene is insoluble)."
    },
    {
      "id": "chem-21-008",
      "type": "concept",
      "subtopic": "21.1",
      "q": "What is **Differential Extraction** and when is a **continuous extractor** required?",
      "a": "- **Differential extraction:** Shaking an aqueous solution of an organic compound with an **immiscible organic solvent** (e.g., ether, $\\ce{CHCl3}$) in a separating funnel, where the organic compound is **much more soluble** in the organic layer.\n- **Continuous extraction:** Used when the organic compound is **less soluble** in the organic solvent, so the same solvent is repeatedly distilled and recycled through the aqueous layer.",
      "trap": "Remember the chemical separation trick: **benzoic acid + phenol + aniline** in ether $\\to$ extract acid with $\\ce{NaHCO3}$, phenol with $\\ce{NaOH}$, and aniline with dil. $\\ce{HCl}$!"
    },
    {
      "id": "chem-21-009",
      "type": "problem",
      "subtopic": "21.1",
      "q": "Two miscible liquids $A$ ($\\text{bp } 97^\\circ\\text{C}$) and $B$ ($\\text{bp } 68^\\circ\\text{C}$) do not form an azeotrope. Which distillation method separates them (NCERT Exemplar Ch. 12)?",
      "a": "$\\Delta\\text{bp} = 97^\\circ\\text{C} - 68^\\circ\\text{C} = 29^\\circ\\text{C}$ ($> 20\\text{–}25^\\circ\\text{C}$).\n\nSince the boiling-point difference is sufficiently large, they are separated by **Simple Distillation** (liquid $B$ distils over first at $68^\\circ\\text{C}$).",
      "trap": "Use **Fractional Distillation** when $\\Delta\\text{bp} < 20\\text{–}25^\\circ\\text{C}$ (e.g., acetone $56^\\circ\\text{C}$ + methanol $65^\\circ\\text{C}$)."
    },
    {
      "id": "chem-21-010",
      "type": "concept",
      "subtopic": "21.1",
      "q": "Why can ***o*-nitrophenol** and ***p*-nitrophenol** be separated cleanly by **steam distillation**?",
      "a": "- ***o*-Nitrophenol:** Forms **intramolecular H-bonding** (chelation) $\\Rightarrow$ discrete molecules, lower boiling point, **steam-volatile** $\\Rightarrow$ distils over with steam.\n- ***p*-Nitrophenol:** Forms **intermolecular H-bonding** (associated chains) $\\Rightarrow$ high boiling point, **non-steam-volatile** $\\Rightarrow$ stays behind in the flask.",
      "trap": "Same principle separates ***o*-hydroxybenzaldehyde (salicylaldehyde)** from ***p*-hydroxybenzaldehyde**!"
    },
    {
      "id": "chem-21-011",
      "type": "concept",
      "subtopic": "21.1",
      "q": "What is the role of the **fractionating column** in fractional distillation?",
      "a": "A fractionating column provides **multiple surfaces (theoretical plates)** for repeated **condensation and vaporisation** cycles. With each cycle, the ascending vapour becomes progressively richer in the **more volatile (lower-bp)** component, while the less volatile component condenses back into the flask.",
      "trap": "Fractional distillation STILL cannot break an **azeotrope** (constant-boiling mixture where liquid and vapour compositions are identical)."
    },
    {
      "id": "chem-21-012",
      "type": "problem",
      "subtopic": "21.1",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "On what two factors does the choice of purification method for an organic compound primarily depend?",
      "a": "According to NCERT Class 11 Ch. 12 (tested verbatim on JEE Main 4 Apr 2024 S1), the method of purification depends on:\n1. **The nature of the organic compound** (solid/liquid, volatility, thermal stability, solubility).\n2. **The nature of the impurity** present in it.",
      "trap": "Direct NCERT line — don't overthink into molar mass or functional group alone!"
    },
    {
      "id": "chem-21-013",
      "type": "concept",
      "subtopic": "21.1",
      "q": "How do you purify **commercial (95.6%) rectified spirit** to obtain **100% absolute ethanol**?",
      "a": "By **Azeotropic Distillation**: add a small amount of **benzene** (or cyclohexane) as an entrainer, which forms a **ternary low-boiling azeotrope** ($64.8^\\circ\\text{C}$) that removes all water first, followed by benzene–ethanol ($68.2^\\circ\\text{C}$), leaving pure anhydrous ethanol ($78.3^\\circ\\text{C}$) — or dehydrate over quicklime ($\\ce{CaO}$).",
      "trap": "Fractional distillation alone stops at the $95.6\\%$ ethanol–water azeotrope ($78.15^\\circ\\text{C}$)."
    },
    {
      "id": "chem-21-014",
      "type": "problem",
      "subtopic": "21.1",
      "q": "How would you separate a mixture of **calcium sulfate ($\\ce{CaSO4}$)** and **camphor**, and a mixture of **sucrose** and **common salt ($\\ce{NaCl}$)**?",
      "a": "1. **$\\ce{CaSO4}$ + Camphor:** **Sublimation** (camphor sublimes on heating; $\\ce{CaSO4}$ is non-volatile).\n2. **Sucrose + $\\ce{NaCl}$:** **Fractional crystallisation** using hot ethanol/solvent difference (or water–alcohol solubility difference).",
      "trap": "Always check sublimation FIRST when camphor, naphthalene, or benzoic acid is mixed with an inorganic salt."
    },
    {
      "id": "chem-21-015",
      "type": "concept",
      "subtopic": "21.2",
      "q": "Classify the main **types of Chromatography** into **Adsorption** vs **Partition** chromatography (NCERT table).",
      "a": "- **Adsorption Chromatography** (solid stationary phase, liquid mobile phase — differential adsorption):\n  1. **Column Chromatography** (silica gel / alumina column)\n  2. **Thin-Layer Chromatography (TLC)** (glass plate coated with ~0.2 mm silica gel / alumina)\n- **Partition Chromatography** (liquid stationary phase, liquid mobile phase — continuous differential partitioning):\n  3. **Paper Chromatography** (stationary phase is **water trapped inside the pores of chromatography paper**, NOT the paper cellulose itself!).",
      "trap": "Exam favourite (NCERT Exemplar): **Paper chromatography is PARTITION chromatography**, and its stationary phase is **trapped water (liquid)**!"
    },
    {
      "id": "chem-21-016",
      "type": "formula",
      "subtopic": "21.2",
      "q": "Define the **Retardation Factor ($R_f$)** in TLC and paper chromatography, and state its valid numerical range.",
      "a": "$$R_f = \\frac{\\text{Distance moved by the substance from baseline } (x)}{\\text{Distance moved by the solvent front from baseline } (y)}$$\n\n- **Dimensionless** ratio with **$0 \\le R_f \\le 1$** (strictly $< 1$ for adsorbed solutes).\n- On a polar silica-gel TLC plate: **More polar compound $\\Rightarrow$ stronger adsorption $\\Rightarrow$ moves slower $\\Rightarrow$ LOWER $R_f$**.",
      "trap": "Higher polarity = **LOWER** $R_f$ on normal-phase silica/alumina plates!",
      "diagramSvg": "<svg viewBox=\"0 0 400 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Thin Layer Chromatography Rf Diagram\">\n  <rect x=\"35\" y=\"14\" width=\"110\" height=\"138\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"35\" y1=\"32\" x2=\"145\" y2=\"32\" stroke=\"#f59e0b\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <text x=\"152\" y=\"36\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">Solvent front (y = 5.0 cm)</text>\n  <line x1=\"35\" y1=\"132\" x2=\"145\" y2=\"132\" stroke=\"currentColor\" stroke-width=\"1.3\"/>\n  <text x=\"152\" y=\"136\" font-size=\"10\" fill=\"currentColor\">Baseline (origin, 0 cm)</text>\n  <circle cx=\"90\" cy=\"62\" r=\"6\" fill=\"#10b981\"/>\n  <line x1=\"90\" y1=\"132\" x2=\"90\" y2=\"68\" stroke=\"#10b981\" stroke-width=\"1.6\"/>\n  <text x=\"152\" y=\"66\" font-size=\"10.5\" font-weight=\"700\" fill=\"#10b981\">Spot A (x = 3.5 cm) → Rf = 0.70</text>\n  <circle cx=\"66\" cy=\"102\" r=\"5\" fill=\"#ef4444\"/>\n  <text x=\"152\" y=\"106\" font-size=\"10\" fill=\"#ef4444\">More polar spot → Lower Rf</text>\n  <text x=\"90\" y=\"160\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Silica gel plate (polar stationary phase)</text>\n</svg>"
    },
    {
      "id": "chem-21-017",
      "type": "problem",
      "subtopic": "21.2",
      "pyq": "JEE Main 30 Jan 2024 S1",
      "q": "In a TLC experiment, a colourless spot travels $3.5\\text{ cm}$ from the baseline while the solvent front travels $5.0\\text{ cm}$. Find its $R_f$ value (express as $a \\times 10^{-1}$).",
      "a": "$$R_f = \\frac{x}{y} = \\frac{3.5\\text{ cm}}{5.0\\text{ cm}} = 0.7 = \\mathbf{7 \\times 10^{-1}}$$",
      "trap": "Always measure BOTH $x$ and $y$ from the **baseline (origin)**, NOT from the bottom edge of the glass plate!"
    },
    {
      "id": "chem-21-018",
      "type": "concept",
      "subtopic": "21.2",
      "q": "How are **colourless spots** visualised (developed) on a TLC plate according to NCERT?",
      "a": "1. **UV light:** Compounds that fluoresce glow under a UV lamp.\n2. **Iodine chamber:** Placing the plate in a jar with $\\ce{I2}$ crystals produces **brown spots** for most organic compounds that absorb iodine.\n3. **Specific spray reagents:** **Ninhydrin solution** turns **amino acids** purple/violet.",
      "trap": "Remember all three NCERT visualisers: **UV light, $\\ce{I2}$ crystals (brown spots), and Ninhydrin (amino acids)**!"
    },
    {
      "id": "chem-21-019",
      "type": "concept",
      "subtopic": "21.2",
      "q": "In **Column Chromatography** with silica gel/alumina (polar adsorbent), which component elutes FIRST and where does the most strongly adsorbed band stay?",
      "a": "- **Most strongly adsorbed (most polar)** component stays near the **TOP** of the column and elutes **LAST**.\n- **Least strongly adsorbed (least polar)** component moves down fastest and elutes **FIRST**.\n- The liquid moving through the column is the **eluent** (mobile phase); the collected liquid exiting the bottom is the **eluate**.",
      "trap": "In NCERT's 3-band column diagram $(a, b, c)$ from top to bottom: **$a$ is most readily adsorbed** (slowest) and **$c$ is least adsorbed** (fastest)."
    },
    {
      "id": "chem-21-020",
      "type": "problem",
      "subtopic": "21.2",
      "q": "Which chromatographic technique is best suited in **forensic science** to compare ink samples from two pens (NCERT Exemplar Ch. 12)?",
      "a": "**Thin-Layer Chromatography (TLC)** (or paper chromatography for water-soluble dyes; NCERT Exemplar specifically highlights **TLC** for rapid separation of tiny ink/dye mixtures).",
      "trap": "TLC requires only microgram quantities and separates mixtures in minutes."
    },
    {
      "id": "chem-21-021",
      "type": "problem",
      "subtopic": "21.2",
      "q": "On a silica-gel TLC plate with solvent front at $6.0\\text{ cm}$, compound $A$ travels $2.4\\text{ cm}$ and compound $B$ travels $4.8\\text{ cm}$. Compute $R_f(A)$ and $R_f(B)$, and identify which compound is **more polar**.",
      "a": "- $R_f(A) = \\frac{2.4}{6.0} = \\mathbf{0.40}$\n- $R_f(B) = \\frac{4.8}{6.0} = \\mathbf{0.80}$\n- Compound **$A$** has the lower $R_f$ $\\Rightarrow$ adsorbed more strongly on polar silica $\\Rightarrow$ **$A$ is more polar** than $B$.",
      "trap": "Lower $R_f$ = stronger adsorption = higher polarity (on polar silica gel/alumina)."
    },
    {
      "id": "chem-21-022",
      "type": "concept",
      "subtopic": "21.2",
      "q": "Compare the **stationary phase** and **mobile phase** in Column, TLC, and Paper chromatography.",
      "a": "| Technique | Stationary Phase | Mobile Phase | Principle |\n|---|---|---|---|\n| **Column** | Solid (silica gel / alumina) | Liquid solvent | Adsorption |\n| **TLC** | Solid (silica gel / alumina on glass) | Liquid solvent | Adsorption |\n| **Paper** | **Liquid (water trapped in paper)** | Liquid solvent | **Partition** |",
      "trap": "Never mark cellulose/paper as the stationary phase in paper chromatography — it is merely the inert support holding **trapped water**!"
    },
    {
      "id": "chem-21-023",
      "type": "concept",
      "subtopic": "21.2",
      "q": "What is the typical **thickness** of the adsorbent layer on a TLC plate (chromaplate), and why must the baseline spot be **above** the eluent level in the jar?",
      "a": "- **Thickness:** **$\\approx 0.2\\text{ mm}$** (NCERT exact value) of silica gel or alumina.\n- **Baseline above solvent level:** If the sample spot dips into the liquid solvent pool, the compound simply **dissolves into the solvent reservoir** instead of travelling upward by capillary action!",
      "trap": "NCERT explicitly states **$0.2\\text{ mm}$** adsorbent thickness and baseline **~$2\\text{ cm}$** above the bottom edge of the TLC plate."
    },
    {
      "id": "chem-21-024",
      "type": "problem",
      "subtopic": "21.2",
      "q": "A mixture of **benzoic acid, benzaldehyde, and toluene** is run on a polar silica-gel TLC plate using hexane–ethyl acetate. Arrange them in **increasing order of $R_f$**.",
      "a": "Polarity order (strength of H-bonding / dipole interaction with silica $\\ce{Si-OH}$):\n$$\\text{Benzoic acid (most polar)} > \\text{Benzaldehyde} > \\text{Toluene (non-polar)}$$\nSince $R_f$ is inversely related to polarity:\n$$R_f(\\text{Benzoic acid}) < R_f(\\text{Benzaldehyde}) < R_f(\\text{Toluene})$$",
      "trap": "Non-polar hydrocarbons (toluene, alkanes) move fastest near the solvent front ($R_f$ closest to 1)."
    },
    {
      "id": "chem-21-025",
      "type": "concept",
      "subtopic": "21.2",
      "q": "Define **chromatogram** and explain how increasing the **polarity of the mobile phase (eluent)** affects $R_f$ in normal-phase TLC.",
      "a": "- **Chromatogram:** The developed paper strip or TLC plate showing separated spots.\n- **Increasing mobile-phase polarity:** A more polar solvent competes more effectively with solutes for adsorption sites on silica gel $\\Rightarrow$ washes solutes upward faster $\\Rightarrow$ **$R_f$ INCREASES**.",
      "trap": "Higher **solute** polarity $\\to$ LOWER $R_f$; higher **solvent (eluent)** polarity $\\to$ HIGHER $R_f$!"
    },
    {
      "id": "chem-21-026",
      "type": "concept",
      "subtopic": "21.3",
      "q": "Why is an organic compound **fused with sodium metal** in **Lassaigne's Test**? Write the 4 fusion reactions.",
      "a": "Organic compounds contain **covalent** bonds (do not give ionic tests directly). Fusing with $\\ce{Na}$ converts covalently bound elements into **water-soluble ionic sodium salts**:\n1. $\\ce{Na + C + N ->[\\Delta] NaCN}$\n2. $\\ce{2Na + S ->[\\Delta] Na2S}$\n3. $\\ce{Na + X ->[\\Delta] NaX}$ ($\\ce{X = Cl, Br, I}$)\n4. $\\ce{Na + C + N + S ->[\\Delta] NaSCN}$ (when both N and S are present)",
      "trap": "Extraction of the fused mass in distilled water gives **Lassaigne's extract (Sodium Fusion Extract, SFE)**, which is always **alkaline** due to excess $\\ce{Na + H2O -> NaOH}$.",
      "diagramSvg": "<svg viewBox=\"0 0 420 142\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Lassaigne Extract Color Identification Chart\">\n  <rect x=\"8\" y=\"10\" width=\"128\" height=\"56\" rx=\"8\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"1.6\"/>\n  <text x=\"72\" y=\"29\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#3b82f6\">Nitrogen (N)</text>\n  <text x=\"72\" y=\"45\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Prussian Blue</text>\n  <text x=\"72\" y=\"59\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Fe₄[Fe(CN)₆]₃</text>\n\n  <rect x=\"146\" y=\"10\" width=\"128\" height=\"56\" rx=\"8\" fill=\"none\" stroke=\"#a855f7\" stroke-width=\"1.6\"/>\n  <text x=\"210\" y=\"29\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#a855f7\">Sulfur (S)</text>\n  <text x=\"210\" y=\"45\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Violet / Black PbS</text>\n  <text x=\"210\" y=\"59\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">[Fe(CN)₅NOS]⁴⁻</text>\n\n  <rect x=\"284\" y=\"10\" width=\"128\" height=\"56\" rx=\"8\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <text x=\"348\" y=\"29\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ef4444\">N + S Together</text>\n  <text x=\"348\" y=\"45\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Blood-Red Color</text>\n  <text x=\"348\" y=\"59\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">[Fe(SCN)]²⁺</text>\n\n  <rect x=\"8\" y=\"76\" width=\"198\" height=\"56\" rx=\"8\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/>\n  <text x=\"107\" y=\"95\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#f59e0b\">Halogens (AgNO₃ + HNO₃)</text>\n  <text x=\"107\" y=\"111\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">AgCl White (sol NH₄OH) · AgBr Pale Y</text>\n  <text x=\"107\" y=\"125\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">AgI Yellow (insoluble in NH₄OH)</text>\n\n  <rect x=\"214\" y=\"76\" width=\"198\" height=\"56\" rx=\"8\" fill=\"none\" stroke=\"#eab308\" stroke-width=\"1.6\"/>\n  <text x=\"313\" y=\"95\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#eab308\">Phosphorus (P)</text>\n  <text x=\"313\" y=\"111\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Canary Yellow Precipitate</text>\n  <text x=\"313\" y=\"125\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">(NH₄)₃PO₄·12MoO₃</text>\n</svg>"
    },
    {
      "id": "chem-21-027",
      "type": "reaction",
      "subtopic": "21.3",
      "q": "Write the complete **Lassaigne's Test for Nitrogen** (reagents, balanced equations, and the exact formula & colour of the Prussian blue complex).",
      "a": "Boil SFE with **$\\ce{FeSO4}$**, then acidify with **conc. $\\ce{H2SO4}$**:\n1. $\\ce{6CN- + Fe^{2+} -> [Fe(CN)6]^{4-}}$ (hexacyanoferrate(II))\n2. Some $\\ce{Fe^{2+}}$ is oxidised to $\\ce{Fe^{3+}}$ by $\\ce{H2SO4}$:\n$$\\ce{3[Fe(CN)6]^{4-} + 4Fe^{3+} ->[xH2O] Fe4[Fe(CN)6]3.xH2O}$$ (**Prussian blue**)\n\n- Oxidation state of outer Fe = **$+3$**; inner complex Fe = **$+2$** (Iron(III) hexacyanoferrate(II)).",
      "trap": "Acidification with $\\ce{H2SO4}$ BOTH dissolves interfering green $\\ce{Fe(OH)2}$ ppt AND oxidises some $\\ce{Fe^{2+}}$ to $\\ce{Fe^{3+}}$ needed for Prussian blue!"
    },
    {
      "id": "chem-21-028",
      "type": "reaction",
      "subtopic": "21.3",
      "q": "Write both **Lassaigne's Tests for Sulfur**: (1) Sodium nitroprusside test, and (2) Lead acetate test.",
      "a": "1. **Sodium nitroprusside test:** SFE + $\\ce{Na2[Fe(CN)5NO]}$ $\\longrightarrow$ **Violet colour**:\n$$\\ce{S^{2-} + [Fe(CN)5NO]^{2-} -> [Fe(CN)5NOS]^{4-}}$$ (violet)\n2. **Lead acetate test:** Acidify SFE with **acetic acid** + lead acetate $\\longrightarrow$ **Black precipitate** of $\\ce{PbS}$:\n$$\\ce{S^{2-} + Pb^{2+} -> PbS v}$$ (black)",
      "trap": "In the violet complex $\\ce{[Fe(CN)5NOS]^{4-}}$, iron's oxidation state is **$+2$** (and $\\ce{NOS-}$ is the thionitroso ligand) — a frequent JEE Main Inorganic+Organic crossover!"
    },
    {
      "id": "chem-21-029",
      "type": "problem",
      "subtopic": "21.3",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "An organic compound's Lassaigne extract gives a **blood-red colouration** upon adding $\\ce{FeCl3}$ (or $\\ce{FeSO4}$ + conc. $\\ce{H2SO4}$). Which elements are present, and what is the formula of the blood-red species?",
      "a": "- **Elements present:** **Both Nitrogen (N) and Sulfur (S)** (e.g., thiourea $\\ce{NH2CSNH2}$, sulfanilic acid).\n- **Fusion product:** $\\ce{NaSCN}$ (sodium thiocyanate).\n- **Blood-red species:** **$[\\ce{Fe(SCN)}]^{2+}$** (also written $\\ce{Fe(SCN)3}$ in older texts):\n$$\\ce{Fe^{3+} + SCN- -> [Fe(SCN)]^{2+}}$$ (blood-red)",
      "trap": "If **excess sodium** is used during fusion, $\\ce{NaSCN + 2Na -> NaCN + Na2S}$, destroying $\\ce{SCN-}$ so you get **Prussian blue** instead of blood-red (NCERT Exemplar)!"
    },
    {
      "id": "chem-21-030",
      "type": "problem",
      "subtopic": "21.3",
      "pyq": "JEE Main 9 Apr 2024 S1",
      "q": "Why do **hydrazine ($\\ce{NH2-NH2}$)**, **hydroxylamine ($\\ce{NH2OH}$)**, and **benzene diazonium chloride ($\\ce{PhN2+Cl-}$)** FAIL to give Lassaigne's test for nitrogen?",
      "a": "- **Hydrazine ($\\ce{NH2-NH2}$) & Hydroxylamine ($\\ce{NH2OH}$):** Contain **NO carbon** $\\Rightarrow$ cannot form $\\ce{NaCN}$ during sodium fusion!\n- **Diazonium salts ($\\ce{ArN2+X-}$):** Thermally unstable — decompose on gentle heating, losing all nitrogen as **$\\ce{N2}$ gas** before reacting with molten sodium!",
      "trap": "If you fuse hydrazine together with a carbon source (like sucrose or charcoal), it WILL form $\\ce{NaCN}$ and give Prussian blue!"
    },
    {
      "id": "chem-21-031",
      "type": "reaction",
      "subtopic": "21.3",
      "q": "Write **Lassaigne's Test for Halogens ($\\ce{Cl, Br, I}$)** including the exact precipitate colours and $\\ce{NH4OH}$ solubility.",
      "a": "Acidify SFE with **$\\ce{HNO3}$** (boil if N/S present), then add **$\\ce{AgNO3}$**:\n- **$\\ce{Cl-}$:** **White ppt** ($\\ce{AgCl}$) — **readily soluble** in $\\ce{NH4OH}$ (forms $\\ce{[Ag(NH3)2]+}$).\n- **$\\ce{Br-}$:** **Pale yellow (yellowish-white) ppt** ($\\ce{AgBr}$) — **sparingly soluble** in $\\ce{NH4OH}$.\n- **$\\ce{I-}$:** **Yellow ppt** ($\\ce{AgI}$) — **insoluble** in $\\ce{NH4OH}$.",
      "trap": "**Fluorine ($\\ce{F-}$)** does NOT give a precipitate with $\\ce{AgNO3}$ because **$\\ce{AgF}$ is water-soluble**!"
    },
    {
      "id": "chem-21-032",
      "type": "trap",
      "subtopic": "21.3",
      "q": "In Lassaigne's halogen test, (1) why must SFE be boiled with **conc. $\\ce{HNO3}$** first if N or S is present, and (2) why can we NEVER use **dil. $\\ce{H2SO4}$** instead of $\\ce{HNO3}$ (NCERT Exemplar)?",
      "a": "1. **Boiling with conc. $\\ce{HNO3}$** decomposes $\\ce{NaCN}$ and $\\ce{Na2S}$ into volatile **$\\ce{HCN(g)}$** and **$\\ce{H2S(g)}$**; otherwise they precipitate white **$\\ce{AgCN}$** or black **$\\ce{Ag2S}$** with $\\ce{AgNO3}$, interfering with $\\ce{AgX}$!\n2. **Never use dil. $\\ce{H2SO4}$:** Sulfate ions react with $\\ce{AgNO3}$ to form a white precipitate of **$\\ce{Ag2SO4}$**, falsely mimicking $\\ce{AgCl}$!",
      "trap": "Both traps are verbatim NCERT Class 11 Ch. 12 & Exemplar favourites!"
    },
    {
      "id": "chem-21-033",
      "type": "reaction",
      "subtopic": "21.3",
      "q": "Write the qualitative test for **Phosphorus** in an organic compound (oxidising agent, reagent, and exact formula of the yellow precipitate).",
      "a": "1. Heat the organic compound with an oxidising agent (**$\\ce{Na2O2}$**, sodium peroxide) $\\to$ converts P to **$\\ce{Na3PO4}$**.\n2. Boil the aqueous extract with **conc. $\\ce{HNO3}$** and add **ammonium molybdate** ($\\ce{(NH4)2MoO4}$):\n$$\\ce{H3PO4 + 12(NH4)2MoO4 + 21HNO3 -> (NH4)3PO4.12MoO3 v + 21NH4NO3 + 12H2O}$$\n- **Result:** **Canary yellow precipitate** of **ammonium phosphomolybdate**, $\\ce{(NH4)3PO4.12MoO3}$ ($M = 1877\\text{ g mol}^{-1}$).",
      "trap": "Phosphorus is NOT detected via sodium fusion — it uses **$\\ce{Na2O2}$** oxidation!"
    },
    {
      "id": "chem-21-034",
      "type": "reaction",
      "subtopic": "21.3",
      "q": "How are **Carbon and Hydrogen** detected qualitatively in an organic compound (**Copper(II) oxide test**)?",
      "a": "Heat the dry organic compound with dry **$\\ce{CuO}$**:\n- $\\ce{C + 2CuO ->[\\Delta] 2Cu + CO2}$ $\\longrightarrow$ turns **lime water** ($\\ce{Ca(OH)2}$) **milky** ($\\ce{CaCO3}$).\n- $\\ce{2H + CuO ->[\\Delta] Cu + H2O}$ $\\longrightarrow$ turns **anhydrous white $\\ce{CuSO4}$** **blue** ($\\ce{CuSO4.5H2O}$).",
      "trap": "Passing excess $\\ce{CO2}$ clears the milkiness by forming soluble $\\ce{Ca(HCO3)2}$."
    },
    {
      "id": "chem-21-035",
      "type": "concept",
      "subtopic": "21.3",
      "q": "What is **Beilstein's Test** for halogens, and what is its major limitation?",
      "a": "Heating a halogen-containing organic compound on a **copper wire** in a Bunsen flame gives a **green/bluish-green flame** due to volatile copper halides.\n\n**Limitations:**\n1. Does NOT distinguish between Cl, Br, and I (and fails for F since $\\ce{CuF2}$ is non-volatile).\n2. Gives **false positives** with halogen-free nitrogen compounds like **urea, thiourea, and pyridine** (which form volatile $\\ce{Cu(CN)2}$).",
      "trap": "Beilstein's test is therefore NOT a confirmatory test for halogens — Lassaigne's $\\ce{AgNO3}$ test is required."
    },
    {
      "id": "chem-21-036",
      "type": "concept",
      "subtopic": "21.3",
      "q": "How does **Layer Test** distinguish $\\ce{Br-}$ and $\\ce{I-}$ in Lassaigne's extract without $\\ce{AgNO3}$?",
      "a": "Add **$\\ce{Cl2}$ water** and shake with **$\\ce{CCl4}$ or $\\ce{CS2}$** (organic layer):\n- **$\\ce{Br-}$** oxidised to $\\ce{Br2}$ $\\longrightarrow$ **orange / reddish-brown** organic layer.\n- **$\\ce{I-}$** oxidised to $\\ce{I2}$ $\\longrightarrow$ **violet / purple** organic layer.",
      "trap": "Chlorine oxidises $\\ce{Br-}$ and $\\ce{I-}$ because reduction potential $E^\\circ(\\ce{Cl2/Cl-}) > E^\\circ(\\ce{Br2/Br-}) > E^\\circ(\\ce{I2/I-})$."
    },
    {
      "id": "chem-21-037",
      "type": "problem",
      "subtopic": "21.3",
      "q": "A student fuses **thiourea ($\\ce{NH2CSNH2}$)** with **excess sodium metal** and adds $\\ce{FeCl3}$ to the acidified extract. Will she see blood-red or Prussian blue?",
      "a": "**Prussian blue** (if $\\ce{FeSO4}$ + acid is used) and **NO blood-red colour**!\n\nWith **excess Na**, $\\ce{NaSCN}$ decomposes completely:\n$$\\ce{NaSCN + 2Na -> NaCN + Na2S}$$\nSince no $\\ce{SCN-}$ remains, the blood-red $[\\ce{Fe(SCN)}]^{2+}$ complex cannot form — instead $\\ce{NaCN}$ and $\\ce{Na2S}$ give separate N and S tests.",
      "trap": "Directly from NCERT Exemplar Ch. 12: excess Na splits $\\ce{NaSCN}$ into $\\ce{NaCN} + \\ce{Na2S}$!"
    },
    {
      "id": "chem-21-038",
      "type": "problem",
      "subtopic": "21.3",
      "q": "Why does **$\\ce{CCl4}$** fail to give a white precipitate directly with aqueous $\\ce{AgNO3}$, whereas it DOES give a white precipitate after sodium fusion?",
      "a": "In $\\ce{CCl4}$, chlorine is bound by **covalent bonds** — it does not ionise in water to give free $\\ce{Cl-}$ ions. Sodium fusion breaks the covalent C–Cl bonds to form ionic **$\\ce{NaCl}$**, whose $\\ce{Cl-}$ precipitates white **$\\ce{AgCl}$** with $\\ce{AgNO3}$.",
      "trap": "By contrast, acyl chlorides ($\\ce{RCOCl}$) and allylic/benzylic/t-butyl halides hydrolyse rapidly in aqueous $\\ce{AgNO3}$ and CAN give $\\ce{AgCl}$ directly!"
    },
    {
      "id": "chem-21-039",
      "type": "concept",
      "subtopic": "21.3",
      "q": "What colour does **$\\ce{Fe^{3+}}$** give with **acetate** vs **thiocyanate** vs **phenol**?",
      "a": "- **$\\ce{Fe^{3+} + SCN-}$** (Lassaigne N+S): **Blood-red** ($\\ce{[Fe(SCN)]^{2+}}$)\n- **$\\ce{Fe^{3+} + PhOH}$** (Neutral $\\ce{FeCl3}$ test for phenols/enols): **Violet / Purple / Blue**\n- **$\\ce{Fe^{3+} + CH3COO-}$** (Acetate): **Reddish-brown** solution (basic ferric acetate ppt on boiling).",
      "trap": "Keep blood-red ($\\ce{[Fe(SCN)]^{2+}}$) and violet ($\\ce{[Fe(CN)5NOS]^{4-}}$ for S, or neutral $\\ce{FeCl3}$ for phenol) strictly separate!"
    },
    {
      "id": "chem-21-040",
      "type": "problem",
      "subtopic": "21.3",
      "q": "Which of the following compounds gives **BOTH Prussian blue (with $\\ce{FeSO4/H2SO4}$) and violet (with sodium nitroprusside)** when fused with excess Na, OR **blood-red** with limited Na: (a) urea, (b) sulfanilic acid, (c) aniline, (d) hydrazine?",
      "a": "**(b) Sulfanilic acid** ($p\\text{-}\\ce{H2N-C6H4-SO3H}$), because it contains **C, N, AND S**.\n\n- Urea & aniline: C + N only (Prussian blue only).\n- Hydrazine: N only, no C (fails Lassaigne's test).",
      "trap": "Always check the molecular formula for **all three atoms: C, N, and S**!"
    },
    {
      "id": "chem-21-041",
      "type": "formula",
      "subtopic": "21.4",
      "q": "Write **Liebig's Combustion Method** formulas for **% Carbon** and **% Hydrogen**, and name the two U-tube absorbents in exact order.",
      "a": "$$\\text{\\% C} = \\frac{12}{44} \\times \\frac{m_{\\ce{CO2}}}{w} \\times 100,\\qquad \\text{\\% H} = \\frac{2}{18} \\times \\frac{m_{\\ce{H2O}}}{w} \\times 100$$\n\n**Absorbents (strictly in order):**\n1. First U-tube: **Anhydrous $\\ce{CaCl2}$** (or $\\ce{Mg(ClO4)2}$) absorbs **$\\ce{H2O}$**.\n2. Second U-tube: **Conc. $\\ce{KOH}$** solution absorbs **$\\ce{CO2}$**.",
      "trap": "Why must anhydrous $\\ce{CaCl2}$ come **BEFORE** $\\ce{KOH}$? Because aqueous $\\ce{KOH}$ would absorb BOTH $\\ce{H2O}$ and $\\ce{CO2}$ if placed first!"
    },
    {
      "id": "chem-21-042",
      "type": "problem",
      "subtopic": "21.4",
      "q": "In Liebig's combustion, $0.24\\text{ g}$ of an organic compound produces $0.44\\text{ g}$ of $\\ce{CO2}$ and $0.18\\text{ g}$ of $\\ce{H2O}$. Calculate the percentages of C and H.",
      "a": "1. $\\text{\\% C} = \\frac{12}{44} \\times \\frac{0.44}{0.24} \\times 100 = \\frac{0.12}{0.24} \\times 100 = \\mathbf{50.0\\%}$.\n2. $\\text{\\% H} = \\frac{2}{18} \\times \\frac{0.18}{0.24} \\times 100 = \\frac{0.02}{0.24} \\times 100 = \\mathbf{8.33\\%}$.",
      "trap": "Mental-math shortcut: $0.44\\text{ g } \\ce{CO2} = 0.01\\text{ mol C} = 0.12\\text{ g C}$; $0.18\\text{ g } \\ce{H2O} = 0.01\\text{ mol } \\ce{H2O} = 0.02\\text{ g H}$!"
    },
    {
      "id": "chem-21-043",
      "type": "problem",
      "subtopic": "21.4",
      "q": "Complete combustion of $0.30\\text{ g}$ of an organic compound (containing C, H, O) yields $0.44\\text{ g}$ of $\\ce{CO2}$ and $0.18\\text{ g}$ of $\\ce{H2O}$. Determine its **empirical formula**.",
      "a": "1. $\\text{\\% C} = \\frac{12}{44} \\times \\frac{0.44}{0.30} \\times 100 = 40.0\\%$.\n2. $\\text{\\% H} = \\frac{2}{18} \\times \\frac{0.18}{0.30} \\times 100 = 6.67\\%$.\n3. $\\text{\\% O} = 100 - 40.0 - 6.67 = 53.33\\%$.\n4. Mole ratio: $\\text{C} : \\text{H} : \\text{O} = \\frac{40}{12} : \\frac{6.67}{1} : \\frac{53.33}{16} = 3.33 : 6.67 : 3.33 = 1 : 2 : 1$.\n\n**Empirical formula:** **$\\ce{CH2O}$**.",
      "trap": "Always check if $\\text{\\% C} + \\text{\\% H} < 100\\%$ — the remainder is **Oxygen** (unless N/S/X are present)."
    },
    {
      "id": "chem-21-044",
      "type": "problem",
      "subtopic": "21.4",
      "q": "On complete combustion, $0.46\\text{ g}$ of an organic compound yields $0.88\\text{ g}$ of $\\ce{CO2}$ and $0.54\\text{ g}$ of $\\ce{H2O}$. Find % C, % H, and % O.",
      "a": "1. Mass of C $= \\frac{12}{44} \\times 0.88 = 0.24\\text{ g} \\Rightarrow \\text{\\% C} = \\frac{0.24}{0.46} \\times 100 = \\mathbf{52.17\\%}$.\n2. Mass of H $= \\frac{2}{18} \\times 0.54 = 0.06\\text{ g} \\Rightarrow \\text{\\% H} = \\frac{0.06}{0.46} \\times 100 = \\mathbf{13.04\\%}$.\n3. $\\text{\\% O} = 100 - (52.17 + 13.04) = \\mathbf{34.78\\%}$ (matches ethanol, $\\ce{C2H6O}$!).",
      "trap": "Notice $0.24 + 0.06 = 0.30\\text{ g}$, leaving $0.16\\text{ g O}$ ($0.01\\text{ mol O}$), giving $\\text{C}_{0.02}\\text{H}_{0.06}\\text{O}_{0.01} = \\ce{C2H6O}$!"
    },
    {
      "id": "chem-21-045",
      "type": "formula",
      "subtopic": "21.4",
      "q": "Write **Dumas' Method** formulas for **% Nitrogen**, including the **aqueous tension** correction and the role of the **copper gauze**.",
      "a": "1. Dry pressure of $\\ce{N2}$: $P_1 = P_{\\text{atm}} - P_{\\text{aqueous tension}}$\n2. Volume of $\\ce{N2}$ at STP ($760\\text{ mmHg}, 273\\text{ K}$):\n$$V_{\\text{STP}} = \\frac{P_1 V_1 \\times 273}{760 \\times T_1}$$\n3. Percentage of Nitrogen:\n$$\\text{\\% N} = \\frac{28 \\times V_{\\text{STP}}}{22400 \\times w} \\times 100 = \\frac{V_{\\text{STP}}}{8 \\times w}$$\n- **Reduced copper gauze** at the exit reduces any nitrogen oxides ($\\ce{NO_x}$) back to $\\ce{N2}$ gas; $\\ce{KOH}$ in the nitrometer absorbs $\\ce{CO2}$.",
      "trap": "**Dumas' method works for ALL nitrogenous organic compounds** (including nitro, azo, and pyridine where Kjeldahl fails)!"
    },
    {
      "id": "chem-21-046",
      "type": "problem",
      "subtopic": "21.4",
      "q": "**NCERT Classic (Dumas):** $0.30\\text{ g}$ of an organic compound gave $50\\text{ mL}$ of $\\ce{N2}$ collected over aqueous $\\ce{KOH}$ at $300\\text{ K}$ and $715\\text{ mmHg}$. If aqueous tension at $300\\text{ K}$ is $15\\text{ mmHg}$, calculate **% N**.",
      "a": "1. Dry pressure: $P_1 = 715 - 15 = 700\\text{ mmHg}$.\n2. Volume at STP:\n$$V_{\\text{STP}} = \\frac{700 \\times 50 \\times 273}{760 \\times 300} = 41.91\\text{ mL}$$\n3. Percentage of N:\n$$\\text{\\% N} = \\frac{28 \\times 41.91}{22400 \\times 0.30} \\times 100 = \\mathbf{17.46\\%}$$",
      "trap": "Forgetting to subtract $15\\text{ mmHg}$ aqueous tension gives $17.84\\%$ — a classic JEE distractor option!"
    },
    {
      "id": "chem-21-047",
      "type": "problem",
      "subtopic": "21.4",
      "q": "In Dumas' method, $0.25\\text{ g}$ of an organic compound yields $22.4\\text{ mL}$ of dry $\\ce{N2}$ at STP. Calculate the percentage of nitrogen.",
      "a": "$$\\text{\\% N} = \\frac{28 \\times 22.4}{22400 \\times 0.25} \\times 100 = \\frac{28}{1000 \\times 0.25} \\times 100 = \\mathbf{11.2\\%}$$\n\n(Using shortcut $\\frac{V_{\\text{STP}}}{8w} = \\frac{22.4}{8 \\times 0.25} = \\frac{22.4}{2} = 11.2\\%$!)",
      "trap": "Memorise the super-fast Dumas shortcut: **$\\%\\text{N} = \\dfrac{V_{\\text{STP}}(\\text{mL})}{8 \\times w(\\text{g})}$** (since $\\frac{28 \\times 100}{22400} = \\frac{1}{8}$)!"
    },
    {
      "id": "chem-21-048",
      "type": "problem",
      "subtopic": "21.4",
      "q": "In Dumas' method, $0.28\\text{ g}$ of a compound gave $40\\text{ mL}$ of moist $\\ce{N2}$ at $273\\text{ K}$ and $775\\text{ mmHg}$ (aqueous tension $= 15\\text{ mmHg}$). Find **% N**.",
      "a": "1. $P_1 = 775 - 15 = 760\\text{ mmHg}$ and $T_1 = 273\\text{ K}$ $\\Rightarrow$ already at STP! So $V_{\\text{STP}} = 40\\text{ mL}$.\n2. Using shortcut:\n$$\\text{\\% N} = \\frac{V_{\\text{STP}}}{8w} = \\frac{40}{8 \\times 0.28} = \\frac{5}{0.28} = \\mathbf{17.86\\%}$$",
      "trap": "Spot when $P_{\\text{atm}} - P_{\\text{aq}} = 760\\text{ mmHg}$ and $T = 273\\text{ K}$ — it saves 30 seconds of calculation!"
    },
    {
      "id": "chem-21-049",
      "type": "formula",
      "subtopic": "21.4",
      "q": "Write **Kjeldahl's Method** formulas for **% Nitrogen** (both direct and back-titration forms) and state the reagents used in digestion.",
      "a": "- **Digestion:** Organic compound + conc. **$\\ce{H2SO4}$** + **$\\ce{CuSO4}$** (catalyst, JEE Main 1 Feb 2024 S1) + **$\\ce{K2SO4}$** (raises bp of $\\ce{H2SO4}$) $\\longrightarrow \\ce{(NH4)2SO4}$.\n- **Distillation:** $\\ce{(NH4)2SO4 + 2NaOH -> Na2SO4 + 2NH3 ^ + 2H2O}$ (absorbed in standard acid).\n- **Direct formula:**\n$$\\text{\\% N} = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{used (mL)}}}{w} = \\frac{1.4 \\times \\text{meq}_{\\text{acid used}}}{w}$$\n- **Back-titration:** $\\text{meq}_{\\text{acid used}} = (N_{\\text{acid}} V_{\\text{acid}}) - (N_{\\text{NaOH}} V_{\\text{NaOH}})$.",
      "trap": "ALWAYS use **Normality ($N$)**, not Molarity ($M$)! For $\\ce{H2SO4}$, **$N = 2M$** ($n$-factor = 2); for $\\ce{HCl}$ and $\\ce{NaOH}$, $N = M$."
    },
    {
      "id": "chem-21-050",
      "type": "trap",
      "subtopic": "21.4",
      "q": "Which **4 classes of nitrogen compounds FAIL Kjeldahl's method**, and why (NCERT Exemplar Ch. 12)?",
      "a": "Kjeldahl's method **FAILS** when nitrogen cannot be quantitatively converted to $\\ce{(NH4)2SO4}$:\n1. **Nitro compounds** ($\\ce{R-NO2}$, e.g., nitrobenzene)\n2. **Azo compounds** ($\\ce{Ar-N=N-Ar}$, e.g., azobenzene)\n3. **Diazo / Diazonium salts** ($\\ce{Ar-N2+X-}$)\n4. **Nitrogen present inside a ring** (e.g., **pyridine, quinoline, pyrrole, DNA/RNA purine & pyrimidine bases** — NCERT Exemplar!).",
      "trap": "**Aniline, urea, acetamide, amino acids, and proteins** DO work in Kjeldahl's method (their N is outside the ring as $\\ce{-NH2}$ / amide)."
    },
    {
      "id": "chem-21-051",
      "type": "problem",
      "subtopic": "21.4",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "In Kjeldahl's method for estimation of nitrogen, what is the exact role of **$\\ce{CuSO4}$** and **$\\ce{K2SO4}$** added during $\\ce{H2SO4}$ digestion?",
      "a": "- **$\\ce{CuSO4}$:** Acts as a **catalyst** to speed up the oxidation/digestion of the organic compound (tested verbatim on JEE Main 1 Feb 2024 S1).\n- **$\\ce{K2SO4}$:** **Raises the boiling point** of concentrated $\\ce{H2SO4}$ (elevation in bp) so digestion proceeds faster and completely.",
      "trap": "Do NOT swap their roles: $\\ce{CuSO4}$ = catalyst; $\\ce{K2SO4}$ = boiling-point elevator."
    },
    {
      "id": "chem-21-052",
      "type": "problem",
      "subtopic": "21.4",
      "q": "**Kjeldahl Direct:** Ammonia evolved from $0.50\\text{ g}$ of an organic compound completely neutralises $10\\text{ mL}$ of $1\\text{ M } \\ce{H2SO4}$. Calculate **% N**.",
      "a": "1. Normality of $1\\text{ M } \\ce{H2SO4}$ $= 2 \\times 1 = 2\\text{ N}$.\n2. $\\text{meq}_{\\text{acid}} = 2 \\times 10 = 20\\text{ meq}$.\n3. $\\text{\\% N} = \\frac{1.4 \\times 20}{0.50} = \\mathbf{56.0\\%}$.",
      "trap": "Using $M = 1$ instead of $N = 2$ gives $28\\%$ (half the true answer) — the #1 Kjeldahl blunder!"
    },
    {
      "id": "chem-21-053",
      "type": "problem",
      "subtopic": "21.4",
      "q": "**NCERT Classic (Kjeldahl Back-Titration):** During Kjeldahl estimation of $0.50\\text{ g}$ of a compound, the evolved $\\ce{NH3}$ is passed into $50\\text{ mL}$ of $0.5\\text{ M } \\ce{H2SO4}$. Excess acid requires $60\\text{ mL}$ of $0.5\\text{ M } \\ce{NaOH}$ for neutralisation. Find **% N**.",
      "a": "1. Total meq of $\\ce{H2SO4}$ $= 50 \\times (2 \\times 0.5) = 50\\text{ meq}$.\n2. Excess acid neutralised by $\\ce{NaOH}$ $= 60 \\times 0.5 = 30\\text{ meq}$.\n3. Acid neutralised by $\\ce{NH3}$ $= 50 - 30 = 20\\text{ meq}$.\n4. $\\text{\\% N} = \\frac{1.4 \\times 20}{0.50} = \\mathbf{56.0\\%}$.",
      "trap": "Always solve back-titration via **milliequivalents** ($\\text{meq}_{\\text{used}} = \\text{meq}_{\\text{acid}} - \\text{meq}_{\\text{base}}$) — zero chance of dilution errors!"
    },
    {
      "id": "chem-21-054",
      "type": "problem",
      "subtopic": "21.4",
      "q": "In Kjeldahl's method, $\\ce{NH3}$ from $0.70\\text{ g}$ of an organic compound is absorbed in $50\\text{ mL}$ of $0.25\\text{ M } \\ce{H2SO4}$. The residual acid requires $30\\text{ mL}$ of $0.5\\text{ M } \\ce{NaOH}$. Calculate **% N**.",
      "a": "1. Total $\\text{meq}(\\ce{H2SO4}) = 50 \\times (2 \\times 0.25) = 25\\text{ meq}$.\n2. $\\text{meq}(\\ce{NaOH}) = 30 \\times 0.5 = 15\\text{ meq}$.\n3. $\\text{meq used by } \\ce{NH3} = 25 - 15 = 10\\text{ meq}$.\n4. $\\text{\\% N} = \\frac{1.4 \\times 10}{0.70} = \\mathbf{20.0\\%}$.",
      "trap": "Notice $1.4 / 0.70 = 2$, so $2 \\times 10 = 20.0\\%$ cleanly!"
    },
    {
      "id": "chem-21-055",
      "type": "problem",
      "subtopic": "21.4",
      "q": "Ammonia from $0.35\\text{ g}$ of an organic compound is absorbed in $20\\text{ mL}$ of $0.5\\text{ M } \\ce{HCl}$. Excess $\\ce{HCl}$ requires $10\\text{ mL}$ of $0.5\\text{ M } \\ce{NaOH}$. Calculate **% N**.",
      "a": "1. For $\\ce{HCl}$, $n$-factor $= 1 \\Rightarrow N = 0.5\\text{ N}$. Total $\\text{meq} = 20 \\times 0.5 = 10$.\n2. $\\text{meq}(\\ce{NaOH}) = 10 \\times 0.5 = 5$.\n3. $\\text{meq used} = 10 - 5 = 5$.\n4. $\\text{\\% N} = \\frac{1.4 \\times 5}{0.35} = \\mathbf{20.0\\%}$.",
      "trap": "Check which acid is given: $\\ce{HCl}$ has $n=1$, $\\ce{H2SO4}$ has $n=2$!"
    },
    {
      "id": "chem-21-056",
      "type": "concept",
      "subtopic": "21.4",
      "q": "In **Liebig's combustion** of a compound that ALSO contains **Nitrogen, Sulfur, or Halogens**, what extra traps are placed in the combustion tube?",
      "a": "- **Nitrogen:** A roll of **bright copper gauze** reduces $\\ce{NO_x}$ to $\\ce{N2}$ (otherwise $\\ce{NO2}$ is absorbed by $\\ce{KOH}$, inflating % C!).\n- **Halogens:** **Silver gauze** traps $\\ce{X2}$ as non-volatile $\\ce{AgX}$.\n- **Sulfur:** **Lead chromate ($\\ce{PbCrO4}$)** traps $\\ce{SO2}$ as $\\ce{PbSO4}$.",
      "trap": "Without these traps, acidic gases ($\\ce{NO2, SO2, Cl2}$) get absorbed in the $\\ce{KOH}$ U-tube and cause falsely HIGH % C!"
    },
    {
      "id": "chem-21-057",
      "type": "concept",
      "subtopic": "21.4",
      "q": "Why is **Kjeldahl's method** preferred in agriculture/food labs (soils, fertilisers, proteins) even though Dumas' method is more general?",
      "a": "Kjeldahl's method handles larger, heterogeneous samples (like soil, grain, milk proteins) easily and accurately with simple acid–base titration, whereas Dumas is faster for pure small-scale organic lab samples including nitro/azo/heterocyclic compounds.",
      "trap": "For JEE MCQs asking which method works for **pyridine / nitrobenzene / azobenzene / DNA**: ALWAYS pick **Dumas' method**!"
    },
    {
      "id": "chem-21-058",
      "type": "formula",
      "subtopic": "21.5",
      "q": "Write the **Carius Method** formulas for **Halogens ($\\ce{Cl, Br, I}$)**, **Sulfur**, and **Phosphorus** (both $\\ce{Mg2P2O7}$ and ammonium phosphomolybdate forms).",
      "a": "- **Halogens** (fuming $\\ce{HNO3} + \\ce{AgNO3}$ in Carius tube $\\to \\ce{AgX}$):\n  - $\\text{\\% Cl} = \\dfrac{35.5}{143.5} \\times \\dfrac{m_{\\ce{AgCl}}}{w} \\times 100$\n  - $\\text{\\% Br} = \\dfrac{80}{188} \\times \\dfrac{m_{\\ce{AgBr}}}{w} \\times 100$\n  - $\\text{\\% I} = \\dfrac{127}{235} \\times \\dfrac{m_{\\ce{AgI}}}{w} \\times 100$\n- **Sulfur** (fuming $\\ce{HNO3} \\to \\ce{H2SO4} \\xrightarrow{\\ce{BaCl2}} \\ce{BaSO4}$):\n  $$\\text{\\% S} = \\frac{32}{233} \\times \\frac{m_{\\ce{BaSO4}}}{w} \\times 100$$\n- **Phosphorus** (fuming $\\ce{HNO3} \\to \\ce{H3PO4}$):\n  $$\\text{\\% P} = \\frac{62}{222} \\times \\frac{m_{\\ce{Mg2P2O7}}}{w} \\times 100 = \\frac{31}{1877} \\times \\frac{m_{\\ce{(NH4)3PO4.12MoO3}}}{w} \\times 100$$",
      "trap": "Memorise the 5 magic denominators: **143.5 ($\\ce{AgCl}$), 188 ($\\ce{AgBr}$), 235 ($\\ce{AgI}$), 233 ($\\ce{BaSO4}$), 222 ($\\ce{Mg2P2O7}$, numerator = 62 for TWO P atoms!)**."
    },
    {
      "id": "chem-21-059",
      "type": "problem",
      "subtopic": "21.5",
      "q": "**Carius Chlorine:** $0.15\\text{ g}$ of an organic compound gives $0.287\\text{ g}$ of $\\ce{AgCl}$ in Carius estimation. Calculate **% Cl** ($M_{\\ce{AgCl}} = 143.5$).",
      "a": "$$\\text{\\% Cl} = \\frac{35.5}{143.5} \\times \\frac{0.287}{0.15} \\times 100$$\nNotice $\\frac{0.287}{143.5} = 0.002$:\n$$\\text{\\% Cl} = \\frac{35.5 \\times 0.002}{0.15} \\times 100 = \\frac{7.1}{0.15} = \\mathbf{47.33\\%}$$",
      "trap": "JEE numericals almost always pick $m_{\\ce{AgCl}}$ as a clean multiple of $0.1435$ (e.g., $0.287 = 2 \\times 0.1435$)!"
    },
    {
      "id": "chem-21-060",
      "type": "problem",
      "subtopic": "21.5",
      "q": "**Carius Bromine:** $0.20\\text{ g}$ of an organic bromine compound gives $0.188\\text{ g}$ of $\\ce{AgBr}$ ($M = 188$). Calculate **% Br**.",
      "a": "$$\\text{\\% Br} = \\frac{80}{188} \\times \\frac{0.188}{0.20} \\times 100 = \\frac{80 \\times 0.001}{0.20} \\times 100 = \\mathbf{40.0\\%}$$",
      "trap": "Atomic weight of $\\ce{Br} = 80$, $\\ce{Ag} = 108$, so $M(\\ce{AgBr}) = 188$."
    },
    {
      "id": "chem-21-061",
      "type": "problem",
      "subtopic": "21.5",
      "q": "**Carius Iodine:** $0.25\\text{ g}$ of an organic compound yields $0.235\\text{ g}$ of $\\ce{AgI}$ ($M = 235$). Calculate **% I**.",
      "a": "$$\\text{\\% I} = \\frac{127}{235} \\times \\frac{0.235}{0.25} \\times 100 = \\frac{127 \\times 0.001}{0.25} \\times 100 = \\mathbf{50.8\\%}$$",
      "trap": "Atomic weight of $\\ce{I} = 127$, $\\ce{Ag} = 108$, so $M(\\ce{AgI}) = 235$."
    },
    {
      "id": "chem-21-062",
      "type": "problem",
      "subtopic": "21.5",
      "q": "**Carius Sulfur:** $0.32\\text{ g}$ of an organic compound yields $0.466\\text{ g}$ of $\\ce{BaSO4}$ ($M = 233$). Calculate **% S**.",
      "a": "$$\\text{\\% S} = \\frac{32}{233} \\times \\frac{0.466}{0.32} \\times 100$$\nNotice $\\frac{0.466}{233} = 0.002$ and $\\frac{32}{0.32} = 100$:\n$$\\text{\\% S} = 100 \\times 0.002 \\times 100 = \\mathbf{20.0\\%}$$",
      "trap": "Molar mass of $\\ce{BaSO4} = 137 + 32 + 64 = 233\\text{ g mol}^{-1}$."
    },
    {
      "id": "chem-21-063",
      "type": "problem",
      "subtopic": "21.5",
      "q": "**Carius Phosphorus ($\\ce{Mg2P2O7}$):** $0.31\\text{ g}$ of an organic compound yields $0.222\\text{ g}$ of $\\ce{Mg2P2O7}$ ($M = 222$). Calculate **% P**.",
      "a": "Since $1\\text{ mol } \\ce{Mg2P2O7}$ contains **2 mol P** ($2 \\times 31 = 62\\text{ g}$):\n$$\\text{\\% P} = \\frac{62}{222} \\times \\frac{0.222}{0.31} \\times 100 = \\frac{62 \\times 0.001}{0.31} \\times 100 = \\mathbf{20.0\\%}$$",
      "trap": "Using $31/222$ instead of $62/222$ gives $10\\%$ — ALWAYS double-check that $\\ce{Mg2P2O7}$ has TWO phosphorus atoms!"
    },
    {
      "id": "chem-21-064",
      "type": "problem",
      "subtopic": "21.5",
      "q": "**Carius Phosphorus (Ammonium Phosphomolybdate):** $0.155\\text{ g}$ of an organic compound gives $0.9385\\text{ g}$ of $\\ce{(NH4)3PO4.12MoO3}$ ($M = 1877$). Calculate **% P**.",
      "a": "Notice $\\frac{0.9385}{1877} = 0.0005$:\n$$\\text{\\% P} = \\frac{31}{1877} \\times \\frac{0.9385}{0.155} \\times 100 = \\frac{31 \\times 0.0005}{0.155} \\times 100 = \\mathbf{10.0\\%}$$",
      "trap": "In $\\ce{(NH4)3PO4.12MoO3}$, there is only **1 P atom** (numerator $= 31$, denominator $= 1877$)."
    },
    {
      "id": "chem-21-065",
      "type": "formula",
      "subtopic": "21.5",
      "q": "How is **Oxygen** estimated quantitatively (both by difference and directly via **Aluise's $\\ce{I2O5}$ method**)?",
      "a": "1. **By difference:** $\\text{\\% O} = 100 - \\sum(\\text{\\% of all other elements})$.\n2. **Direct method (NCERT):** Pyrolyse compound in $\\ce{N2}$ stream $\\to$ pass gases over red-hot **coke ($1373\\text{ K}$)** so all $\\ce{O2} \\to \\ce{CO}$, then pass over warm **$\\ce{I2O5}$**:\n$$\\ce{5CO + I2O5 -> 5CO2 + I2}$$\nNotice **$1\\text{ mol O}$ in compound $\\to 1\\text{ mol CO} \\to 1\\text{ mol } \\ce{CO2}$** (only half the O in $\\ce{CO2}$ came from the compound!):\n$$\\text{\\% O} = \\frac{16}{44} \\times \\frac{m_{\\ce{CO2}}}{w} \\times 100$$",
      "trap": "CRITICAL NCERT TRAP: The factor in Aluise's direct oxygen method is **$\\dfrac{16}{44}$**, NOT $\\dfrac{32}{44}$ — because the second O atom in $\\ce{CO2}$ came from $\\ce{I2O5}$!"
    },
    {
      "id": "chem-21-066",
      "type": "formula",
      "subtopic": "21.5",
      "q": "Write the **Silver Salt Method** formula for determining the molar mass of an organic **carboxylic acid** (basicity $n$).",
      "a": "Organic acid $\\ce{R(COOH)_n} \\xrightarrow{\\ce{AgNO3}} \\ce{R(COOAg)_n} \\xrightarrow{\\Delta} n\\,\\ce{Ag}$ (pure metallic silver residue):\n$$M_{\\text{acid}} = n \\left(\\frac{108 \\times w_{\\text{salt}}}{w_{\\text{Ag}}} - 107\\right)$$\n(Subtract $107$ per $\\ce{Ag}$ replaced by $\\ce{H}$: $108 - 1 = 107$.)",
      "trap": "For a **monobasic** acid ($n=1$): $M_{\\text{acid}} = \\frac{108 w_{\\text{salt}}}{w_{\\text{Ag}}} - 107$. Don't subtract $108$ — you must add back $1$ for the $\\ce{H}$ atom!"
    },
    {
      "id": "chem-21-067",
      "type": "problem",
      "subtopic": "21.5",
      "q": "On ignition, $0.229\\text{ g}$ of the silver salt of a monobasic organic acid leaves $0.108\\text{ g}$ of metallic silver. Find the **molar mass** of the acid.",
      "a": "$$M_{\\text{salt}} = \\frac{108 \\times 0.229}{0.108} = 229\\text{ g mol}^{-1}$$\n$$M_{\\text{acid}} = 229 - 107 = \\mathbf{122\\text{ g mol}^{-1}}$$ (Benzoic acid, $\\ce{C6H5COOH}$!).",
      "trap": "Quick check: $\\ce{C6H5COOH} = 72 + 5 + 12 + 32 + 1 = 122\\text{ g mol}^{-1}$."
    },
    {
      "id": "chem-21-068",
      "type": "formula",
      "subtopic": "21.5",
      "q": "Write the **Chloroplatinate Method** formula for determining the molar mass of a monoacidic organic **base ($B$)**.",
      "a": "Base $B$ forms chloroplatinate salt $\\ce{B2H2PtCl6}$ ($M_{\\ce{H2PtCl6}} = 2 + 195 + 213 = 410$), which on ignition leaves pure **$\\ce{Pt}$** ($195$):\n$$M_{\\text{base}} = \\frac{1}{2}\\left(\\frac{195 \\times w_{\\text{salt}}}{w_{\\text{Pt}}} - 410\\right)$$",
      "trap": "Remember the factor of **$\\frac{1}{2}$** because the salt $\\ce{B2H2PtCl6}$ contains **TWO** molecules of a monoacidic base $B$!"
    },
    {
      "id": "chem-21-069",
      "type": "problem",
      "subtopic": "21.5",
      "q": "On ignition, $0.596\\text{ g}$ of the chloroplatinate salt of a monoacidic organic base leaves $0.195\\text{ g}$ of platinum. Calculate the **molar mass** of the base.",
      "a": "1. $M_{\\text{salt}} = \\frac{195 \\times 0.596}{0.195} = 596\\text{ g mol}^{-1}$.\n2. $M_{\\text{base}} = \\frac{596 - 410}{2} = \\frac{186}{2} = \\mathbf{93\\text{ g mol}^{-1}}$ (Aniline, $\\ce{C6H5NH2}$!).",
      "trap": "Check: $\\ce{C6H5NH2} = 72 + 7 + 14 = 93\\text{ g mol}^{-1}$."
    },
    {
      "id": "chem-21-070",
      "type": "problem",
      "subtopic": "21.5",
      "q": "(a) In **Victor Meyer's method**, $0.18\\text{ g}$ of a volatile liquid displaces $44.8\\text{ mL}$ of air at STP. Find its molar mass. (b) An organic compound has empirical formula $\\ce{CH2O}$ and vapour density $90$. Find its molecular formula.",
      "a": "(a) $M = \\frac{w}{V_{\\text{STP}}(\\text{mL})} \\times 22400 = \\frac{0.18}{44.8} \\times 22400 = 0.18 \\times 500 = \\mathbf{90\\text{ g mol}^{-1}}$.\n(b) $M = 2 \\times \\text{VD} = 2 \\times 90 = 180\\text{ g mol}^{-1}$; empirical mass of $\\ce{CH2O} = 30$.\n$$n = \\frac{180}{30} = 6 \\implies \\text{Molecular formula} = \\mathbf{\\ce{C6H12O6}}$$",
      "trap": "Never forget **$M = 2 \\times \\text{Vapour Density}$** (relative to $\\ce{H2}$)."
    }
  ]
});
