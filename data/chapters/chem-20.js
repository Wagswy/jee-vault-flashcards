window.JEE_REGISTER_CHAPTER({
  "id": "chem-20",
  "subject": "Chemistry",
  "name": "General Organic Chemistry (GOC) & Isomerism",
  "class": "11",
  "section": "Organic Chemistry",
  "priority": "High",
  "weightage": 6.6,
  "upgraded": true,
  "books": "NCERT Class 11 Ch. 12 -> NCERT Exemplar -> 2024-2026 JEE Main PYQs",
  "strategy": "#5 overall JEE Main unit (1.7 Q/paper across 53/58 shifts in 2024-2026). Master electronic effects (I/R/E/H), carbocation/carbanion stability, Hückel aromaticity, NCERT acidity/basicity orders, tautomerism, and stereoisomerism.",
  "cards": [
    {
      "id": "chem-20-001",
      "type": "formula",
      "subtopic": "20.1",
      "q": "Write the IUPAC principal functional group priority order (from highest to lowest priority) used to choose the suffix.",
      "a": "$$\\ce{-COOH} > \\ce{-SO3H} > \\ce{-COOR} > \\ce{-COCl} > \\ce{-CONH2} > \\ce{-CN} > \\ce{-CHO} > \\ce{>C=O} > \\ce{-OH} > \\ce{-NH2} > \\ce{C=C} / \\ce{C#C}$$\n\n- **Highest priority group** gets the **secondary suffix** and the lowest possible locant.\n- All other functional groups are named as **prefixes** (e.g., $\\ce{-CHO} \\to \\text{formyl/oxo}$, $\\ce{>C=O} \\to \\text{oxo}$, $\\ce{-OH} \\to \\text{hydroxy}$, $\\ce{-NH2} \\to \\text{amino}$).",
      "trap": "Halogens ($\\ce{-F, -Cl, -Br, -I}$), $\\ce{-NO2}$, $\\ce{-OR}$, and alkyl groups are ALWAYS prefixes — they never take a suffix."
    },
    {
      "id": "chem-20-002",
      "type": "concept",
      "subtopic": "20.1",
      "q": "State the IUPAC rules for alphabetical ordering of substituents and numbering when $\\ce{C=C}$ and $\\ce{C#C}$ are equidistant from the chain ends.",
      "a": "1. **Alphabetical order:** Ignore multiplicative prefixes (`di`, `tri`, `tetra`), `sec-`, and `tert-`; DO consider `iso`, `neo`, and `cyclo` (e.g., *ethyl* before *dimethyl*; *isopropyl* under *i*).\n2. **Equidistant double & triple bond:** Give the **lower locant to the double bond (`-ene`)** over the triple bond (`-yne`). Example: $\\ce{CH2=CH-CH2-C#CH}$ is **pent-1-en-4-yne**.",
      "trap": "If one multiple bond is closer to an end, follow the **lowest locant rule** first — e.g., $\\ce{HC#C-CH2-CH=CH-CH3}$ is **hex-4-en-1-yne** (1 < 2), NOT hex-2-en-5-yne!"
    },
    {
      "id": "chem-20-003",
      "type": "problem",
      "subtopic": "20.1",
      "q": "Write the correct IUPAC names (NCERT Exemplar Ch. 12) for: (a) $\\ce{CH3-CO-CH2-CH2-COOH}$ and (b) benzene with $\\ce{-Cl}$ at C1, $\\ce{-NO2}$ at C2, and $\\ce{-CH3}$ at C4.",
      "a": "(a) Principal group is $\\ce{-COOH}$ (C1); keto group is at C4 $\\Rightarrow$ **4-oxopentanoic acid**.\n(b) Lowest locant set is (1, 2, 4). Between 1-chloro-4-methyl-2-nitrobenzene and 4-chloro-1-methyl-3-nitrobenzene, alphabetical tie-break at lowest set (1,2,4) gives $\\ce{-Cl}$ locant 1 $\\Rightarrow$ **1-chloro-4-methyl-2-nitrobenzene**.",
      "trap": "In (a), do NOT name it 4-ketopentanoic acid — IUPAC uses **oxo** as the prefix for ketone."
    },
    {
      "id": "chem-20-004",
      "type": "concept",
      "subtopic": "20.1",
      "q": "When is the special suffix `-carbaldehyde`, `-carboxylic acid`, or `-carbonitrile` used in IUPAC nomenclature?",
      "a": "Use special suffixes when the carbon-containing functional group is:\n1. **Directly attached to a ring** (e.g., cyclohexanecarbaldehyde, benzenecarboxylic acid).\n2. **Present 3 or more times** attached to an open chain so all cannot be included in the main chain (e.g., $\\ce{HOOC-CH2-CH(COOH)-CH2-COOH}$ is **propane-1,2,3-tricarboxylic acid**).",
      "trap": "Never include two $\\ce{-COOH}$ carbons in the chain and leave the third as a `carboxy` prefix — treat all three symmetrically as `-tricarboxylic acid`!"
    },
    {
      "id": "chem-20-005",
      "type": "formula",
      "subtopic": "20.1",
      "q": "Write the formula for **Degree of Unsaturation (DBE / IHD)** of a neutral organic compound $\\ce{C_c H_h N_n O_o X_x}$ and explain what each unit of DBE represents.",
      "a": "$$\\text{DBE} = C + 1 - \\frac{H + X - N}{2}$$\n(Oxygen and divalent sulfur do NOT affect DBE.)\n\n- Each **1 DBE** = 1 $\\pi$-bond OR 1 ring.\n- Triple bond = **2 DBE**; Benzene ring = **4 DBE** (1 ring + 3 $\\pi$).",
      "trap": "Nitrogen is **subtracted** inside the parentheses ($H + X - N$), so adding N INCREASES DBE for the same $C, H$."
    },
    {
      "id": "chem-20-006",
      "type": "problem",
      "subtopic": "20.1",
      "q": "Calculate the DBE (IHD) and number of $\\sigma$ and $\\pi$ bonds in: (a) tetracyanoethylene $\\ce{(CN)2C=C(CN)2}$ and (b) allyl cyanide $\\ce{CH2=CH-CH2-C#N}$.",
      "a": "(a) $\\ce{C6N4}$: $\\text{DBE} = 6 + 1 - \\frac{0 - 4}{2} = 9$. Bonds: $1\\,(\\ce{C=C}) + 4\\,(\\ce{C-C}) + 4\\,(\\ce{C#N}) \\Rightarrow$ **$9\\sigma$ and $9\\pi$**.\n(b) $\\ce{CH2=CH-CH2-C#N}$ ($\\ce{C4H5N}$): $\\text{DBE} = 4 + 1 - \\frac{5 - 1}{2} = 3$. Bonds: $5\\,(\\ce{C-H}) + 3\\,(\\ce{C-C}) + 1\\,(\\ce{C-N}) = 9\\sigma$, and $1 + 2 = 3\\pi$ $\\Rightarrow$ **$9\\sigma$ and $3\\pi$**.",
      "trap": "Every $\\ce{C#N}$ group contributes **1 $\\sigma$ and 2 $\\pi$ bonds** — don't forget the $\\sigma$ bond inside the triple bond!"
    },
    {
      "id": "chem-20-007",
      "type": "concept",
      "subtopic": "20.1",
      "q": "How does carbon hybridisation ($sp, sp^2, sp^3$) control **% s-character, electronegativity, C–H bond length, and bond strength**?",
      "a": "| Hybridisation | % $s$-character | EN | C–H Bond Length | Geometry |\n|---|---|---|---|---|\n| $sp$ | $50\\%$ | Highest (3.25) | Shortest ($1.06\\text{ \\AA}$) | Linear ($180^\\circ$) |\n| $sp^2$ | $33.3\\%$ | Medium (2.75) | Medium ($1.09\\text{ \\AA}$) | Trigonal planar ($120^\\circ$) |\n| $sp^3$ | $25\\%$ | Lowest (2.50) | Longest ($1.11\\text{ \\AA}$) | Tetrahedral ($109.5^\\circ$) |\n\nHigher % $s$-character pulls bonding electrons closer to the nucleus $\\Rightarrow$ shorter, stronger C–H bond and higher C–H acidity.",
      "trap": "Greater C–H bond strength in alkynes does NOT contradict higher acidity: acidity depends on heterolytic stability of $\\ce{R-C#C-}$ (carbanion), not homolytic BDE."
    },
    {
      "id": "chem-20-008",
      "type": "problem",
      "subtopic": "20.1",
      "pyq": "JEE Main 4 Apr 2025 S1",
      "q": "Compare the **dipole moment** and **C1–C2 bond length** of crotonaldehyde ($\\ce{CH3-CH=CH-CHO}$) versus butanal ($\\ce{CH3-CH2-CH2-CHO}$).",
      "a": "In crotonaldehyde ($\\ce{CH3-CH=CH-CH=O}$), $\\pi$-conjugation extends across $\\ce{C=C-C=O}$:\n$$\\ce{CH3-\\overset{+}{C}H-CH=CH-O^{-}}$$\n1. **Larger dipole moment** in crotonaldehyde (greater charge separation across the conjugated system).\n2. **Shorter C1–C2 bond length** in crotonaldehyde (acquires partial double-bond character via resonance, whereas C1–C2 in butanal is a pure single bond).",
      "trap": "Conjugation ALWAYS shortens the single bond between two double bonds and lengthens the double bonds slightly."
    },
    {
      "id": "chem-20-009",
      "type": "problem",
      "subtopic": "20.1",
      "pyq": "JEE Main 4 Apr 2026 S2",
      "q": "Arrange the **C–O bond length** in increasing order for: **acetone** ($\\ce{CH3COCH3}$), **tropone** (cyclohepta-2,4,6-trien-1-one), and **acetate ion** ($\\ce{CH3COO-}$).",
      "a": "1. **Acetone:** Pure $\\ce{C=O}$ double bond (bond order $\\approx 2.0$) $\\Rightarrow$ **shortest**.\n2. **Tropone:** Significant dipolar resonance contributor with aromatic $6\\pi$ tropylium ring ($\\ce{C^+-O^-}$), lowering C–O bond order below 2.\n3. **Acetate ion:** Two **equivalent** resonance structures $\\Rightarrow$ exact C–O bond order $= 1.5$ $\\Rightarrow$ **longest**.\n\n$$\\text{C–O bond length: } \\text{Acetone} < \\text{Tropone} < \\text{Acetate ion}$$",
      "trap": "Tropone has an unusually large dipole moment and longer C–O bond than normal ketones because charge separation creates an **aromatic $6\\pi$ tropylium ring**!"
    },
    {
      "id": "chem-20-010",
      "type": "concept",
      "subtopic": "20.1",
      "q": "What is the hybridisation of each carbon in **allene** ($\\ce{CH2=C=CH2}$) and **ketene** ($\\ce{CH2=C=O}$), and are all atoms coplanar?",
      "a": "- Terminal carbons: **$sp^2$**; central carbon: **$sp$**.\n- In **allene**, the two $\\pi$-bonds on the central $sp$ carbon are **mutually perpendicular** ($90^\\circ$) $\\Rightarrow$ the two $\\ce{CH2}$ planes are **perpendicular** (NOT coplanar!).\n- In **ketene** ($\\ce{CH2=C=O}$), all 4 atoms lie in one plane because O has no substituents out of plane.",
      "trap": "Even-cumulenes ($\\ce{R1R2C=C=CR1R2}$) are **non-planar** and show **optical isomerism** (no chiral carbon needed!), while odd-cumulenes ($\\ce{C=C=C=C}$) are planar and show **geometrical ($E/Z$) isomerism**."
    },
    {
      "id": "chem-20-011",
      "type": "concept",
      "subtopic": "20.1",
      "q": "Distinguish **homolytic** and **heterolytic** bond fission with the reactive intermediates they produce.",
      "a": "- **Homolytic cleavage** (symmetrical): Each atom takes one shared electron $\\Rightarrow$ produces neutral **free radicals** ($\\ce{R.}$). Favoured by non-polar bonds, high temperature, UV light ($h\\nu$), or peroxides.\n- **Heterolytic cleavage** (unsymmetrical): More electronegative atom takes both electrons $\\Rightarrow$ produces **carbocations** ($\\ce{R+}$) and **carbanions** ($\\ce{R-}$). Favoured by polar bonds and polar solvents.",
      "trap": "JEE Main 1 Feb 2024 S1 directly tested that **ionic reactions** proceed via **heterolytic** cleavage, whereas radical reactions proceed via homolytic cleavage."
    },
    {
      "id": "chem-20-012",
      "type": "concept",
      "subtopic": "20.1",
      "q": "Classify **electrophiles** vs **nucleophiles** with neutral and charged examples (including the NCERT Exemplar $\\ce{SO3}$ trap).",
      "a": "- **Electrophiles** (electron-pair acceptors / Lewis acids): $\\ce{H+, NO2+, Cl+, R3C+}$; neutral incomplete-octet or polarised species: $\\ce{BF3, AlCl3, FeCl3, SO3, CO2, :CCl2}$.\n- **Nucleophiles** (electron-pair donors / Lewis bases): $\\ce{OH-, CN-, RO-, X-, RNH2, H2O, ROH}$, $\\pi$-bonds (alkenes/alkynes).",
      "trap": "$\\ce{SO3}$ is a neutral **electrophile** (S has partial positive charge due to 3 electronegative O atoms, NCERT Exemplar). Conversely, $\\ce{NH4+}$ and $\\ce{H3O+}$ are NOT electrophiles at N/O because they have complete octets and no empty low-energy orbital!"
    },
    {
      "id": "chem-20-013",
      "type": "problem",
      "subtopic": "20.1",
      "pyq": "JEE Main 8 Apr 2025 S2",
      "q": "Match each species/term with its electronic description: (1) Carbocation, (2) Free radical, (3) Nucleophile, (4) Electrophile.",
      "a": "1. **Carbocation:** $sp^2$ hybridised carbon with an **empty $p$-orbital** (6 valence $e^-$, sextet, trigonal planar).\n2. **Free radical:** $sp^2$ (planar) or shallow pyramidal carbon bearing an **unpaired electron** (7 valence $e^-$).\n3. **Nucleophile:** Electron-rich species that **donates an electron pair**.\n4. **Electrophile:** Electron-deficient species that **accepts an electron pair**.",
      "trap": "Methyl radical ($\\ce{.CH3}$) is planar ($sp^2$), whereas $\\ce{.CF3}$ is pyramidal ($sp^3$) due to Bent's rule / lone-pair repulsion with electronegative F."
    },
    {
      "id": "chem-20-014",
      "type": "problem",
      "subtopic": "20.1",
      "q": "Give the IUPAC name of $\\ce{CH3-CH(OH)-CH2-CH=CH-CHO}$ and identify the hybridisation of C1, C2, C3, and C5.",
      "a": "Principal group is $\\ce{-CHO}$ (C1), double bond at C2–C3, hydroxy at C5:\n- **IUPAC Name:** **5-hydroxyhex-2-enal**\n- **Hybridisations:** C1 ($\\ce{-CHO}$) = $sp^2$; C2 ($\\ce{=CH-}$) = $sp^2$; C3 ($\\ce{-CH=}$) = $sp^2$; C5 ($\\ce{-CH(OH)-}$) = $sp^3$.",
      "trap": "Do NOT number from the $\\ce{-OH}$ end — aldehyde ($\\ce{-CHO}$) outranks alcohol ($\\ce{-OH}$) and always takes C1."
    },
    {
      "id": "chem-20-015",
      "type": "formula",
      "subtopic": "20.2",
      "q": "Compare the 4 electronic effects (**Inductive $I$, Resonance/Mesomeric $R/M$, Hyperconjugation $H$, Electromeric $E$**) by permanence, bond type, and distance dependence.",
      "a": "| Effect | Permanent? | Operates through | Distance dependent? |\n|---|---|---|---|\n| **Inductive ($I$)** | Permanent | $\\sigma$-bonds | Yes (negligible after 3–4 C) |\n| **Resonance ($R/M$)** | Permanent | $\\pi$-bonds / $p$-orbitals | No (equal across conjugation) |\n| **Hyperconjugation ($H$)** | Permanent | $\\sigma(\\ce{C-H}) \\leftrightarrow p/\\pi^*$ | Local ($\\alpha$-C only) |\n| **Electromeric ($E$)** | **Temporary** | $\\pi$-bonds (needs reagent) | Local |\n\n**General strength order:** $R/M > H > I$ (except halogens on benzene where $-I > +M$!).",
      "trap": "JEE Main 3 Apr 2025 S2 tested directly: **Hyperconjugation IS a permanent effect** (it operates in the ground state without any attacking reagent)!"
    },
    {
      "id": "chem-20-016",
      "type": "formula",
      "subtopic": "20.2",
      "q": "Write the standard **$-I$** and **$+I$** inductive effect priority orders.",
      "a": "- **$-I$ (electron-withdrawing):**\n$$\\ce{-NF3+} > \\ce{-NR3+} > \\ce{-SR2+} > \\ce{-NH3+} > \\ce{-NO2} > \\ce{-SO3H} > \\ce{-CN} > \\ce{-CHO} > \\ce{-COOH} > \\ce{-F} > \\ce{-Cl} > \\ce{-Br} > \\ce{-I} > \\ce{-OR} > \\ce{-OH} > \\ce{-C#CH} > \\ce{-NH2} > \\ce{-C6H5} > \\ce{-CH=CH2} > \\ce{-H}$$\n- **$+I$ (electron-donating):**\n$$\\ce{-O-} > \\ce{-COO-} > 3^\\circ\\text{ alkyl } (\\ce{-C(CH3)3}) > 2^\\circ > 1^\\circ > \\ce{-CH3} > \\ce{-T} > \\ce{-D} > \\ce{-H}$$",
      "trap": "Deuterium ($\\ce{-D}$) has a stronger **$+I$** effect than $\\ce{-H}$ because the C–D bond is shorter with lower zero-point vibration, making D slightly more electron-donating!"
    },
    {
      "id": "chem-20-017",
      "type": "formula",
      "subtopic": "20.2",
      "q": "Write the **$+M$ ($+R$)** and **$-M$ ($-R$)** mesomeric effect priority orders.",
      "a": "- **$+M$ (donates lone pair into $\\pi$-system):**\n$$\\ce{-O-} > \\ce{-NH2} > \\ce{-NHR} > \\ce{-NR2} > \\ce{-OH} > \\ce{-OR} > \\ce{-NHCOR} > \\ce{-OCOR} > \\ce{-Ph} > \\ce{-F} > \\ce{-Cl} > \\ce{-Br} > \\ce{-I}$$\n- **$-M$ (withdraws $\\pi$-electrons):**\n$$\\ce{-NO2} > \\ce{-CN} > \\ce{-SO3H} > \\ce{-CHO} > \\ce{-COR} > \\ce{-COOH} > \\ce{-COOR} > \\ce{-CONH2}$$",
      "trap": "Among halogens, **$+M$ order is $\\ce{-F} > \\ce{-Cl} > \\ce{-Br} > \\ce{-I}$** because $2p\\text{–}2p$ overlap (C–F) is far more effective than $2p\\text{–}3p/4p/5p$ overlap!"
    },
    {
      "id": "chem-20-018",
      "type": "concept",
      "subtopic": "20.2",
      "q": "List the 5 golden rules for ranking the **stability of resonating (canonical) structures** (in exact priority order).",
      "a": "1. **More covalent bonds** (and complete octets on all C, N, O atoms) $\\Rightarrow$ more stable.\n2. **Neutral (uncharged)** structure > charge-separated structure.\n3. **Negative charge on more electronegative atom** (O > N > C) and **positive charge on less electronegative atom**.\n4. **Unlike charges closer** (electrostatic attraction) and **like charges farther apart** (minimum repulsion).\n5. **Equivalent resonance structures** contribute equally and give maximum resonance energy.",
      "trap": "Rule 1 (complete octet) beats Rule 3 (electronegativity)! E.g., $\\ce{CH2=\\overset{+}{O}-CH3}$ (all octets complete, $+$ on O) is MORE stable than $\\ce{+CH2-O-CH3}$ (incomplete octet on C)."
    },
    {
      "id": "chem-20-019",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 27 Jan 2024 S2",
      "q": "Rank the stability of the three canonical structures of **acrolein** ($\\ce{CH2=CH-CH=O}$): (I) $\\ce{CH2=CH-CH=O}$, (II) $\\ce{+CH2-CH=CH-O-}$, (III) $\\ce{-CH2-CH=CH-O+}$.",
      "a": "1. **(I)** is neutral with maximum covalent bonds and complete octets $\\Rightarrow$ **most stable**.\n2. **(II)** has charge separation with $(-)$ on electronegative O and $(+)$ on C $\\Rightarrow$ **second**.\n3. **(III)** puts $(+)$ on electronegative O (with incomplete octet!) and $(-)$ on C $\\Rightarrow$ **least stable**.\n\n$$\\text{Stability: } \\text{I} > \\text{II} > \\text{III}$$",
      "trap": "Always check BOTH octet completion and electronegativity sign — (III) fails both!"
    },
    {
      "id": "chem-20-020",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "Define **Resonance Energy** and identify what type of interaction causes delocalisation in **vinyl chloride** ($\\ce{CH2=CH-Cl}$) and **aniline** ($\\ce{C6H5NH2}$).",
      "a": "- **Resonance Energy** $= E_{\\text{most stable canonical structure}} - E_{\\text{actual resonance hybrid}}$ (always positive stabilisation; e.g., $\\approx 150\\text{ kJ mol}^{-1}$ for benzene).\n- In vinyl chloride and aniline, delocalisation is **$\\pi$–lone pair conjugation** (lone pair on Cl/N overlaps with adjacent $\\pi$-orbital), giving partial double-bond character to $\\ce{C-Cl}$ and $\\ce{C-N}$.",
      "trap": "Because of $\\pi$–lone pair resonance, $\\ce{C-Cl}$ in chlorobenzene/vinyl chloride is shorter and stronger than in $\\ce{CH3Cl}$, making nucleophilic substitution very difficult."
    },
    {
      "id": "chem-20-021",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "Classify $\\ce{-COOCH3, -CN, -NHCOCH3, -NHCH3, -OCH3}$ as **activating** or **deactivating** toward electrophilic aromatic substitution (EAS), and identify which among phenol, toluene, chlorobenzene, and nitrobenzene reacts fastest with an electrophile $E^+$.",
      "a": "- **Activating ($+M$, $o/p$-directing):** $\\ce{-NHCH3, -OCH3, -NHCOCH3}$ (lone pair donates into ring).\n- **Deactivating ($-M$, $m$-directing):** $\\ce{-COOCH3, -CN}$ (withdraws $\\pi$-electron density).\n- **Fastest EAS:** **Phenol** ($\\ce{-OH}$ is strongly activating $+M$) $>$ toluene ($+H/+I$) $>$ chlorobenzene ($-I > +M$) $>$ nitrobenzene ($-M, -I$).",
      "trap": "Acetanilide ($\\ce{-NHCOCH3}$) is STILL activating (moderately), though weaker than $\\ce{-NH2}$ because the N lone pair is cross-conjugated with the carbonyl $\\ce{C=O}$."
    },
    {
      "id": "chem-20-022",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 1 Feb 2024 S2",
      "q": "Which of the following groups show **$-R$ (negative resonance)** and are **meta-directing** in EAS: $\\ce{-COOH, -NO2, -CHO, -SO3H, -COR, -OH, -NH2, -Cl}$?",
      "a": "- **$-R$ and meta-directing:** $\\ce{-COOH, -NO2, -CHO, -SO3H, -COR}$ (all have a multiple bond to a more electronegative atom directly attached to the ring, creating $\\delta+$ at *ortho* and *para* positions).\n- **$+R$ and $o/p$-directing:** $\\ce{-OH, -NH2, -Cl}$.",
      "trap": "Meta-directors do NOT activate the meta position — they deactivate ALL positions, but deactivate *ortho/para* MORE than *meta*!"
    },
    {
      "id": "chem-20-023",
      "type": "trap",
      "subtopic": "20.2",
      "q": "Why are **halogens** ($\\ce{-F, -Cl, -Br, -I}$) **deactivating** yet **ortho/para-directing** in electrophilic aromatic substitution?",
      "a": "- **Reactivity (rate)** is governed by the stronger **$-I$** effect of halogens, which withdraws electron density from the benzene ring $\\Rightarrow$ **deactivating** (slower than benzene).\n- **Orientation (position)** is governed by the **$+M$** lone-pair donation, which specifically stabilises the *ortho* and *para* Wheland ($\\sigma$-complex) intermediates via halonium resonance structures $\\Rightarrow$ **$o/p$-directing**.",
      "trap": "Halogens are the ONLY common substituents in JEE where reactivity and orientation are controlled by OPPOSITE effects ($-I$ vs $+M$)."
    },
    {
      "id": "chem-20-024",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 9 Apr 2024 S1",
      "q": "Distinguish **$+E$** and **$-E$** electromeric effects with examples using $\\ce{H+}$ and $\\ce{CN-}$.",
      "a": "- **$+E$ effect:** $\\pi$-electrons shift **towards** the atom to which the attacking reagent attaches. Example: addition of electrophile $\\ce{H+}$ to an alkene ($\\ce{C=C + H+ -> +C-C-H}$).\n- **$-E$ effect:** $\\pi$-electrons shift **away from** the atom to which the attacking reagent attaches. Example: addition of nucleophile $\\ce{CN-}$ to a carbonyl ($\\ce{>C=O + CN- -> >C(CN)-O-}$).",
      "trap": "JEE Main 24 Jan 2026 S2 repeated this exact distinction: **electrophiles trigger $+E$, nucleophiles trigger $-E$**."
    },
    {
      "id": "chem-20-025",
      "type": "concept",
      "subtopic": "20.2",
      "q": "Explain **Hyperconjugation** (Baker–Nathan / no-bond resonance) and state its structural requirement.",
      "a": "Hyperconjugation is the permanent delocalisation of $\\sigma$-electrons of a $\\ce{C-H}$ bond on an **$sp^3$ $\\alpha$-carbon** into an adjacent empty $p$-orbital (carbocation), half-filled $p$-orbital (free radical), or antibonding $\\pi^*$ orbital (alkene/arene).\n\n- **Requirement:** At least one **$\\alpha$-hydrogen** attached to an $sp^3$ carbon directly bonded to the $sp^2$ carbon.\n- Number of no-bond resonance forms $= \\text{number of } \\alpha\\text{-H}$.",
      "trap": "Vinyl H (attached directly to $sp^2$ C) is NOT an $\\alpha$-H! Only hydrogens on an adjacent $sp^3$ carbon count.",
      "diagramSvg": "<svg viewBox=\"0 0 420 130\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hyperconjugation in Ethyl Carbocation\">\n  <defs>\n    <marker id=\"arr-hc\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#10b981\"/>\n    </marker>\n  </defs>\n  <text x=\"210\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#f59e0b\">Hyperconjugation (σ C–H → empty 2p orbital)</text>\n  <line x1=\"90\" y1=\"78\" x2=\"180\" y2=\"78\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <text x=\"80\" y=\"82\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"currentColor\">C</text>\n  <text x=\"190\" y=\"82\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#ef4444\">C⁺</text>\n  <line x1=\"80\" y1=\"66\" x2=\"80\" y2=\"42\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <text x=\"66\" y=\"38\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#10b981\">H (α)</text>\n  <ellipse cx=\"190\" cy=\"54\" rx=\"9\" ry=\"18\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/>\n  <ellipse cx=\"190\" cy=\"102\" rx=\"9\" ry=\"18\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/>\n  <path d=\"M88,52 Q136,36 178,52\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.6\" marker-end=\"url(#arr-hc)\"/>\n  <text x=\"138\" y=\"35\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#10b981\">e⁻ delocalisation</text>\n  <text x=\"242\" y=\"82\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#f59e0b\">↔</text>\n  <text x=\"332\" y=\"65\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"currentColor\">H⁺   H₂C=CH₂</text>\n  <text x=\"332\" y=\"86\" text-anchor=\"middle\" font-size=\"10\" fill=\"#10b981\">No-bond resonance</text>\n  <text x=\"332\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">More α-H ⇒ More stable</text>\n</svg>"
    },
    {
      "id": "chem-20-026",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "Identify which of the following compounds exhibit all three permanent effects (**Inductive $I$, Mesomeric $M$, and Hyperconjugation $H$**): propene, toluene, 4-nitrotoluene, 4-methylphenol, chlorobenzene, anisole.",
      "a": "To show **all three ($I + M + H$)**, a molecule needs a $\\pi$-system, a mesomeric group ($+M/-M$), AND an alkyl group with $\\alpha$-H attached to the $\\pi$-system:\n- **4-nitrotoluene** ($\\ce{-NO2}$ gives $-I/-M$; $\\ce{-CH3}$ gives $+I/+H$) $\\checkmark$\n- **4-methylphenol** ($\\ce{-OH}$ gives $-I/+M$; $\\ce{-CH3}$ gives $+I/+H$) $\\checkmark$\n- *Propene / toluene:* $I + H$ only (no $M$).\n- *Chlorobenzene / anisole:* $I + M$ only (no $\\alpha$-H on ring).",
      "trap": "In anisole ($\\ce{Ph-OCH3}$), the $\\ce{-CH3}$ is attached to O (not an $sp^2$ C), so anisole does NOT show C–H hyperconjugation with the ring!"
    },
    {
      "id": "chem-20-027",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 24 Jan 2026 S1",
      "q": "Arrange the following alkenes in **decreasing order of stability**: (A) 2,3-dimethylbut-2-ene, (B) 2-methylbut-2-ene, (C) *trans*-but-2-ene, (D) *cis*-but-2-ene.",
      "a": "Count $\\alpha$-hydrogens (hyperconjugation):\n- **(A) 2,3-dimethylbut-2-ene** (tetramethylethylene): **$12\\,\\alpha\\text{-H}$**\n- **(B) 2-methylbut-2-ene:** **$9\\,\\alpha\\text{-H}$**\n- **(C) *trans*-but-2-ene:** **$6\\,\\alpha\\text{-H}$** (less steric repulsion than *cis*)\n- **(D) *cis*-but-2-ene:** **$6\\,\\alpha\\text{-H}$** (steric clash between $\\ce{-CH3}$ groups)\n\n$$\\text{Stability: } A > B > C > D$$",
      "trap": "Always break equal-$\\alpha$-H ties by steric hindrance (*trans* > *cis* > geminal if steric dominates; note isobutylene has $6\\,\\alpha$-H and is slightly more stable than *trans*-but-2-ene due to $sp^2\\text{–}sp^3$ dipolar/hyperconjugative cross-symmetry)."
    },
    {
      "id": "chem-20-028",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 24 Jan 2026 S2",
      "q": "How is **Heat of Hydrogenation ($\\Delta H_{\\text{hyd}}$)** related to alkene stability? Compare 2,3-dimethylbut-2-ene, 2-methylbut-2-ene, *cis*-but-2-ene, and prop-1-ene (JEE Main 5 Apr 2026 S2).",
      "a": "For alkenes with the same number of $\\pi$-bonds:\n$$|\\Delta H_{\\text{hyd}}| \\propto \\frac{1}{\\text{Stability of alkene}}$$\n- Stability order (by $\\alpha$-H: 12 > 9 > 6 > 3): **2,3-dimethylbut-2-ene > 2-methylbut-2-ene > *cis*-but-2-ene > prop-1-ene**.\n- Therefore, **more substituted alkene = LOWER $|\\Delta H_{\\text{hyd}}|$** (releases less heat on hydrogenation).",
      "trap": "Compare $|\\Delta H_{\\text{hyd}}|$ directly ONLY for isomers (same number of $\\pi$-bonds); a diene has ~2× the $\\Delta H_{\\text{hyd}}$ of a monoene regardless of substitution!"
    },
    {
      "id": "chem-20-029",
      "type": "problem",
      "subtopic": "20.2",
      "pyq": "JEE Main 21 Jan 2026 S1",
      "q": "Why is a canonical structure with **adjacent like charges** (e.g., $\\ce{C^+-N^+}$ or $\\ce{O^+-N^+}$) virtually a zero contributor to the resonance hybrid?",
      "a": "Adjacent atoms bearing the same sign of formal charge experience intense **electrostatic repulsion** at one-bond distance, making that canonical form extraordinarily high in energy and **least stable**.",
      "trap": "When choosing the least stable resonance contributor in JEE MCQs, immediately spot adjacent $+/+$ or $-/-$ charges OR an incomplete octet on an electronegative atom like O or N."
    },
    {
      "id": "chem-20-030",
      "type": "concept",
      "subtopic": "20.2",
      "q": "What is **Reverse Hyperconjugation** ($-H$ effect)? Give a classic example.",
      "a": "When a highly electronegative group like $\\ce{-CCl3}$ or $\\ce{-CF3}$ is attached to an alkene or benzene ring, $\\pi$-electrons delocalise into the $\\sigma^*(\\ce{C-X})$ orbital, withdrawing electron density ($\\ce{C6H5-CCl3}$ becomes **meta-directing** in EAS).",
      "trap": "While $\\ce{-CH3}$ is $o/p$-directing ($+H, +I$), $\\ce{-CCl3}$ and $\\ce{-CF3}$ are **meta-directing** ($-H, -I$)."
    },
    {
      "id": "chem-20-031",
      "type": "concept",
      "subtopic": "20.2",
      "q": "Explain **Steric Inhibition of Resonance (SIR)** and give its classic effect on **C–N bond length** in $N,N$-dimethyl-2,6-dinitroaniline vs 4-nitro-$N,N$-dimethylaniline.",
      "a": "Bulky *ortho* groups force a planar conjugated substituent (like $\\ce{-NO2}$, $\\ce{-COOH}$, or $\\ce{-NMe2}$) to **twist out of the plane of the benzene ring**, shutting off $\\pi$-overlap (resonance).\n\n- In 4-nitro-$N,N$-dimethylaniline, $\\ce{-NMe2}$ is coplanar $\\Rightarrow$ strong $+M$ $\\Rightarrow$ shorter C–N bond.\n- In 2,6-dimethyl-4-nitro-$N,N$-dimethylaniline, $\\ce{-NMe2}$ twists out of plane $\\Rightarrow$ resonance blocked $\\Rightarrow$ **longer C–N bond** and **higher basicity**!",
      "trap": "SIR does NOT occur with small linear groups like $\\ce{-CN}$ or $\\ce{-C#CH}$ or tiny groups like $\\ce{-OH}$ and $\\ce{-NH2}$ (though $\\ce{-NMe2}$ and $\\ce{-NO2}$ strongly experience SIR)."
    },
    {
      "id": "chem-20-032",
      "type": "concept",
      "subtopic": "20.2",
      "q": "What is **Baker–Nathan order** for alkyl groups attached to a benzene ring in polar solvents?",
      "a": "Electron-donating order of alkyl groups attached to an unsaturated/aromatic system:\n$$\\ce{-CH3} > \\ce{-CH2CH3} > \\ce{-CH(CH3)2} > \\ce{-C(CH3)3}$$\nThis is the **exact reverse** of the $+I$ order because **hyperconjugation ($\\alpha$-H count: $3 > 2 > 1 > 0$) dominates over $+I$**!",
      "trap": "When an alkyl group is attached to a SATURATED $sp^3$ carbon (no $\\pi$/empty $p$ orbital), there is NO hyperconjugation, so the normal $+I$ order ($\\ce{t-Bu > i-Pr > Et > Me}$) applies."
    },
    {
      "id": "chem-20-033",
      "type": "problem",
      "subtopic": "20.2",
      "q": "Compare the **C–C bond length** of the central single bond in **1,3-butadiene** ($\\ce{CH2=CH-CH=CH2}$) versus **ethane** ($\\ce{CH3-CH3}$).",
      "a": "1. Ethane C–C single bond ($sp^3\\text{–}sp^3$): **$1.54\\text{ \\AA}$**.\n2. 1,3-Butadiene central C2–C3 bond: **$1.48\\text{ \\AA}$** (significantly shorter) due to TWO factors:\n   - **$sp^2\\text{–}sp^2$** hybridisation (higher $s$-character).\n   - **Partial double-bond character** from $\\pi$-conjugation.",
      "trap": "Similarly, the C–C single bond in propyne ($\\ce{CH3-C#CH}$, $1.46\\text{ \\AA}$) is shorter than in ethane due to $sp^3\\text{–}sp$ overlap + hyperconjugation."
    },
    {
      "id": "chem-20-034",
      "type": "concept",
      "subtopic": "20.2",
      "q": "Compare **cross-conjugation** vs **extended (linear) conjugation** in terms of stability and UV $\\lambda_{\\max}$.",
      "a": "- **Extended conjugation** (e.g., $\\ce{CH2=CH-CH=CH-CH=CH2}$, hexa-1,3,5-triene): all $\\pi$-bonds delocalise continuously in one linear path $\\Rightarrow$ **higher resonance stabilisation** and **longer $\\lambda_{\\max}$**.\n- **Cross-conjugation** (e.g., 3-methylenepenta-1,4-diene): two $\\pi$-bonds compete for the same central $\\pi$-bond $\\Rightarrow$ less stable than the linearly conjugated isomer.",
      "trap": "Cross-conjugated systems are still MORE stable than isolated (unconjugated) dienes/trienes, just less stable than linearly conjugated ones."
    },
    {
      "id": "chem-20-035",
      "type": "formula",
      "subtopic": "20.3",
      "q": "Write the master **carbocation stability hierarchy** used across JEE Main & Advanced.",
      "a": "$$\\text{Cyclopropylmethyl}^+ > \\text{Tropylium}^+\\;(6\\pi) > \\ce{Ph3C+} > \\ce{Ph2CH+} > 3^\\circ\\;(\\ce{t-Bu+}) > \\ce{PhCH2+} \\approx \\text{Allyl}^+ > 2^\\circ > 1^\\circ > \\ce{CH3+} > \\text{Vinyl}^+ \\approx \\text{Phenyl}^+$$\n\n**Special superpower:** $\\alpha$-heteroatom with lone pair ($\\ce{R2\\overset{+}{C}-\\ddot{O}R} \\leftrightarrow \\ce{R2C=\\overset{+}{O}R}$) gives a **complete octet** (even more stable than simple resonance cations!).",
      "trap": "Notice **$3^\\circ$ ($\\ce{t-Bu+}$, 9 $\\alpha$-H) is slightly MORE stable than benzyl ($\\ce{PhCH2+}$)** in solvolysis, while $\\ce{Ph2CH+}$ and $\\ce{Ph3C+}$ beat $3^\\circ$!"
    },
    {
      "id": "chem-20-036",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 30 Jan 2024 S2",
      "q": "Arrange the alkyl carbocations $\\ce{(CH3)3C+}$, $\\ce{(CH3)2CH+}$, $\\ce{CH3CH2+}$, and $\\ce{CH3+}$ in decreasing order of stability and state the reason.",
      "a": "$$\\ce{(CH3)3C+}\\;(3^\\circ, 9\\,\\alpha\\text{-H}) > \\ce{(CH3)2CH+}\\;(2^\\circ, 6\\,\\alpha\\text{-H}) > \\ce{CH3CH2+}\\;(1^\\circ, 3\\,\\alpha\\text{-H}) > \\ce{CH3+}\\;(0\\,\\alpha\\text{-H})$$\n\nStabilised by both **$+H$ (hyperconjugation)** and **$+I$ (inductive)** electron donation from methyl groups.",
      "trap": "JEE Main 23 Jan 2026 S2 explicitly tested the $\\alpha$-H count trap: **$\\ce{CH3+}$ has 0 $\\alpha$-H, NOT 3!**"
    },
    {
      "id": "chem-20-037",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 22 Jan 2025 S2",
      "q": "Arrange the substituted benzyl carbocations in **decreasing order of stability**: 4-methoxybenzyl, 4-methylbenzyl, benzyl, and 3-methoxybenzyl.",
      "a": "1. **4-methoxybenzyl** ($p\\text{-OCH3}$): Strong **$+M$** resonance donates electron density directly to the benzylic $C^+$ $\\Rightarrow$ **most stable**.\n2. **4-methylbenzyl** ($p\\text{-CH3}$): **$+H$ and $+I$** stabilisation $\\Rightarrow$ **2nd**.\n3. **Benzyl** (unsubstituted): Baseline resonance $\\Rightarrow$ **3rd**.\n4. **3-methoxybenzyl** ($m\\text{-OCH3}$): At *meta*, $+M$ CANNOT reach the benzylic carbon — ONLY **$-I$** operates, destabilising $C^+$ $\\Rightarrow$ **least stable**!\n\n$$4\\text{-MeO} > 4\\text{-Me} > \\text{H} > 3\\text{-MeO}$$",
      "trap": "A *meta*-$\\ce{OCH3}$ or *meta*-$\\ce{OH}$ group is **electron-withdrawing ($-I$ only)** toward a benzylic cation!"
    },
    {
      "id": "chem-20-038",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 24 Jan 2025 S1",
      "q": "Why is $\\ce{+CH2-CH=CH-OCH3}$ significantly more stable than $\\ce{+CH2-CH=CH-CH3}$ and $\\ce{+CH2-CH=CH-NO2}$?",
      "a": "In $\\ce{+CH2-CH=CH-\\ddot{O}CH3}$, resonance delocalises the positive charge all the way onto oxygen:\n$$\\ce{+CH2-CH=CH-\\ddot{O}CH3} \\longleftrightarrow \\ce{CH2=CH-\\overset{+}{C}H-\\ddot{O}CH3} \\longleftrightarrow \\ce{CH2=CH-CH=\\overset{+}{O}CH3}$$\nIn the third contributor, **every heavy atom (C and O) has a complete octet** ($+M$ octet stabilisation), making it vastly more stable than $+H$ ($\\ce{-CH3}$) or $-M$ ($\\ce{-NO2}$).",
      "trap": "Whenever an $\\alpha$- or vinylogous $\\ce{-OR}$ or $\\ce{-NR2}$ group can form a **complete-octet oxonium/iminium ion**, it dominates stability!"
    },
    {
      "id": "chem-20-039",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 28 Jan 2025 S1",
      "q": "Arrange the following carbocations in **decreasing order of stability**: tropylium cation ($\\ce{C7H7+}$), triphenylmethyl cation ($\\ce{Ph3C+}$), diphenylmethyl cation ($\\ce{Ph2CH+}$), and *sec*-butyl cation.",
      "a": "1. **Tropylium ($\\ce{C7H7+}$):** Cyclic, planar, fully conjugated **$6\\pi$ aromatic** cation with 7 equivalent resonance structures $\\Rightarrow$ **most stable**.\n2. **$\\ce{Ph3C+}$:** 3 phenyl rings ($10$ canonical forms) $\\Rightarrow$ **2nd**.\n3. **$\\ce{Ph2CH+}$:** 2 phenyl rings ($7$ canonical forms) $\\Rightarrow$ **3rd**.\n4. ***sec*-butyl ($2^\\circ$):** Only $5\\,\\alpha$-H hyperconjugation $\\Rightarrow$ **least stable**.\n\n$$\\text{Tropylium}^+ > \\ce{Ph3C+} > \\ce{Ph2CH+} > \\text{sec-butyl}^+$$",
      "trap": "Aromaticity ($6\\pi$ tropylium) beats even 3-ring propeller-twisted $\\ce{Ph3C+}$ (whose rings are twisted ~$30^\\circ$ out of plane by steric clash)."
    },
    {
      "id": "chem-20-040",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 4 Apr 2025 S2",
      "q": "Compare the stabilities of: (a) 1-methoxycyclohexyl cation vs 1-methylcyclohexyl cation; (b) *o*-nitrophenyl anion vs *o*-nitrophenyl cation.",
      "a": "(a) **1-methoxycyclohexyl cation > 1-methylcyclohexyl cation** because $\\ce{-OCH3}$ provides strong **$+M$ complete-octet resonance** ($\\ce{>C=\\overset{+}{O}CH3}$), beating hyperconjugation of $\\ce{-CH3}$.\n(b) ***o*-nitrophenyl anion > *o*-nitrophenyl cation**: The strong $-I$ effect of the adjacent $\\ce{-NO2}$ group **stabilises** the negative charge in the $sp^2$ orbital of the *ortho* aryl anion, while severely **destabilising** the *ortho* aryl cation.",
      "trap": "In phenyl anions/cations, the charge sits in an **$sp^2$ orbital perpendicular to the aromatic $\\pi$-ring** — so resonance with $\\ce{-NO2}$ does NOT happen; **inductive ($-I$)** controls stability!"
    },
    {
      "id": "chem-20-041",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 28 Jan 2026 S2",
      "q": "Count the number of $\\alpha$-hydrogens in the 1-methylcyclopentyl cation and 1-ethylcyclopentyl cation, and explain which is more stable.",
      "a": "- **1-methylcyclopentyl cation:** $3$ (from $\\ce{-CH3}$) $+ 2 + 2$ (from ring C2 & C5 $\\ce{CH2}$ groups) $= \\mathbf{7\\,\\alpha\\text{-H}}$.\n- **1-ethylcyclopentyl cation:** $2$ (from $\\ce{-CH2CH3}$) $+ 2 + 2$ (ring C2 & C5) $= \\mathbf{6\\,\\alpha\\text{-H}}$.\n- Therefore, **1-methylcyclopentyl cation ($7\\,\\alpha$-H) > 1-ethylcyclopentyl cation ($6\\,\\alpha$-H)**.",
      "trap": "JEE Main 28 Jan 2026 S2 tested counting $\\alpha$-H across four cyclic carbocations (6, 7, 6, 5) — always count ALL $\\alpha$-carbons attached to $C^+$, both inside and outside the ring!"
    },
    {
      "id": "chem-20-042",
      "type": "concept",
      "subtopic": "20.3",
      "q": "Explain **cyclopropylmethyl carbocation**'s extraordinary stability (dancing resonance) and **Bredt's Rule** for bridgehead carbocations.",
      "a": "- **Cyclopropylmethyl cation** ($\\ce{c-Pr-CH2+}$): Bent \"banana\" $\\sigma$-bonds of the strained 3-membered ring have high $p$-character and overlap directly with the empty $2p$ orbital (**$\\sigma$-conjugation / dancing resonance**). $(\\text{c-Pr})_3\\text{C}^+$ is even more stable than $\\ce{Ph3C+}$!\n- **Bridgehead carbocation** (e.g., 1-norbornyl cation): Rigid bicyclic cage prevents the bridgehead carbon from flattening to $sp^2$ ($120^\\circ$) $\\Rightarrow$ **extremely unstable** (Bredt's rule).",
      "trap": "Bridgehead **free radicals** and **carbanions** are MUCH less destabilised than bridgehead carbocations because they can remain pyramidal!"
    },
    {
      "id": "chem-20-043",
      "type": "concept",
      "subtopic": "20.3",
      "q": "State the rules for **carbocation rearrangements** (1,2-hydride/alkyl shift & ring expansion) and the **migratory aptitude** order.",
      "a": "A carbocation rearranges whenever a **1,2-shift** produces a MORE stable carbocation (e.g., $1^\\circ \\to 2^\\circ/3^\\circ$, $2^\\circ \\to 3^\\circ$, or $4/5$-membered ring $\\to 5/6$-membered ring expansion).\n\n- **Migratory aptitude:** $\\ce{-H} > \\ce{-Ph} > 3^\\circ > 2^\\circ > 1^\\circ > \\ce{-CH3}$ (more electron-rich aryl migrates faster: $p\\text{-OMe-C6H4} > \\ce{Ph} > p\\text{-NO2-C6H4}$).\n- **Ring expansion:** 3-membered $\\to$ 4-membered? NO! Cyclopropylmethyl cation is ALREADY more stable than cyclobutyl cation! (4 $\\to$ 5 and 5 $\\to$ 6 expand readily.)",
      "trap": "Never expand a cyclopropylmethyl cation to a cyclobutyl cation — dancing resonance makes cyclopropylmethyl MORE stable than cyclobutyl!"
    },
    {
      "id": "chem-20-044",
      "type": "formula",
      "subtopic": "20.3",
      "q": "Compare the **geometry, hybridisation, and stability order** of alkyl **carbanions** vs **carbocations**.",
      "a": "- **Alkyl carbanion ($\\ce{R3C-}$):** $8$ valence $e^-$ (3 bond pairs + 1 lone pair), **$sp^3$**, **trigonal pyramidal** (if conjugated, becomes $sp^2$ planar for $\\pi$-overlap).\n- **Alkyl carbanion stability (JEE Main 5 Apr 2026 S1):**\n$$\\ce{CH3-} > 1^\\circ > 2^\\circ > 3^\\circ$$\n(Opposite of carbocations! Electron-donating $+I$ alkyl groups **destabilise** negative charge.)\n- **Stabilised by:** $-M$ ($\\ce{-NO2, -CN, -COR}$), $-I$, high % $s$-character, aromaticity ($\\text{Cp}^-$), and $d$-orbital resonance ($\\ce{CCl3-}$).",
      "trap": "Allyl and benzyl carbanions are stabilised by **resonance** (making them much more stable than simple alkyl carbanions), and $\\ce{CCl3-}$ is stabilised by $-I$ (and historically cited $d$-orbital / $\\sigma^*$ delocalisation)."
    },
    {
      "id": "chem-20-045",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 28 Jan 2026 S1",
      "q": "Arrange the carbanions $\\ce{HC#C-}$, $\\ce{H2C=CH-}$, and $\\ce{CH3CH2-}$ in **decreasing order of stability** and justify using % $s$-character.",
      "a": "$$\\ce{HC#C-}\\;(sp,\\,50\\%\\,s) > \\ce{H2C=CH-}\\;(sp^2,\\,33.3\\%\\,s) > \\ce{CH3CH2-}\\;(sp^3,\\,25\\%\\,s)$$\n\nHigher % $s$-character means the lone pair is held closer to the positively charged carbon nucleus (higher effective electronegativity) $\\Rightarrow$ greater carbanion stability.",
      "trap": "This directly explains why terminal alkynes ($\\ce{pK_a \\approx 25}$) are far more acidic than alkenes ($\\approx 44$) and alkanes ($\\approx 50$)."
    },
    {
      "id": "chem-20-046",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 24 Jan 2026 S1",
      "q": "Arrange the following *para*-substituted benzylic carbanions ($\\ce{X-C6H4-CH2-}$) in **decreasing order of stability**: $X = \\ce{-CHO, -Br, -H, -CH3, -OCH3}$.",
      "a": "Negative charge is **stabilised by EWG** ($-M, -I$) and **destabilised by EDG** ($+M, +H, +I$):\n1. $p\\text{-CHO}$: Strong $-M, -I$ $\\Rightarrow$ **most stable**\n2. $p\\text{-Br}$: Net $-I > +M$ $\\Rightarrow$ **2nd**\n3. $\\text{H}$: Unsubstituted baseline $\\Rightarrow$ **3rd**\n4. $p\\text{-CH3}$: $+I$ (destabilises) $\\Rightarrow$ **4th**\n5. $p\\text{-OCH3}$: Strong $+M$ pushes electrons into ring $\\Rightarrow$ **least stable**\n\n$$p\\text{-CHO} > p\\text{-Br} > \\text{H} > p\\text{-CH3} > p\\text{-OCH3}$$",
      "trap": "For carbanions, the substituent order is the **exact mirror image** of carbocations!"
    },
    {
      "id": "chem-20-047",
      "type": "concept",
      "subtopic": "20.3",
      "q": "Write the stability order of **carbon free radicals** and explain why both EDG and EWG can stabilise a radical.",
      "a": "$$\\ce{Ph3C.} > \\ce{Ph2CH.} > \\ce{PhCH2.} \\approx \\text{Allyl}^\\bullet > 3^\\circ > 2^\\circ > 1^\\circ > \\ce{.CH3} > \\text{Vinyl}^\\bullet \\approx \\text{Phenyl}^\\bullet$$\n\n- Alkyl radicals are stabilised by **hyperconjugation ($\\alpha$-H)** (same order as carbocations: $3^\\circ > 2^\\circ > 1^\\circ > \\ce{.CH3}$).\n- Unlike carbocations, benzyl/allyl radicals beat $3^\\circ$ radicals because radical delocalisation involves no charge separation.\n- Both $+M$ and $-M$ groups stabilise radicals by delocalising the unpaired electron (**captodative effect**).",
      "trap": "Do NOT confuse carbocation vs radical order: for carbocations $3^\\circ > \\text{benzyl}$, whereas for **free radicals**, **benzyl & allyl > $3^\\circ$**!"
    },
    {
      "id": "chem-20-048",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 2 Apr 2025 S1",
      "q": "In **4-methylpent-1-yne** ($\\ce{HC#C-CH2-CH(CH3)2}$), which C–H homolytic cleavage produces the **most stable** and **least stable** free radical?",
      "a": "1. **Most stable:** Cleavage of C3–H gives the **propargylic radical** ($\\ce{HC#C-\\dot{C}H-CH(CH3)2} \\leftrightarrow \\ce{H\\dot{C}=C=CH-CH(CH3)2}$), stabilised by **resonance**.\n2. **Least stable:** Cleavage of C1–H gives the **acetylenic ($sp$) radical** ($\\ce{.C#C-R}$); the unpaired electron sits in a high-$s$-character $sp$ orbital (very high C–H BDE, ~556 kJ/mol).",
      "trap": "Order of C–H homolytic bond strength (BDE): $sp\\text{ (alkyne)} > sp^2\\text{ (vinyl/aryl)} > 1^\\circ > 2^\\circ > 3^\\circ > \\text{allylic/benzylic/propargylic}$."
    },
    {
      "id": "chem-20-049",
      "type": "concept",
      "subtopic": "20.3",
      "q": "Compare **singlet** and **triplet carbenes** ($\\ce{:CH2}$ and $\\ce{:CCl2}$) in hybridisation, spin state, geometry, and relative stability.",
      "a": "| Property | Singlet Carbene | Triplet Carbene |\n|---|---|---|\n| Hybridisation | $sp^2$ | $sp$ (or $sp^2$) |\n| Non-bonding $e^-$ | Paired in one $sp^2$ orbital (empty $p$) | Unpaired in two orbitals (diradical) |\n| Magnetism | Diamagnetic | Paramagnetic (2 unpaired $e^-$) |\n| Geometry | Bent ($\\sim 103^\\circ$) | Linear / wider bent ($\\sim 136^\\circ$) |\n\n- **$\\ce{:CH2}$:** **Triplet** is more stable (Hund's rule minimises electron-electron repulsion).\n- **$\\ce{:CCl2}$ / $\\ce{:CF2}$:** **Singlet** is more stable (halogen lone pairs back-donate into the empty $p$-orbital!).",
      "trap": "Singlet carbene adds to alkenes **stereospecifically** (*cis* $\\to$ *cis*), whereas triplet carbene adds **non-stereospecifically** (two-step diradical)."
    },
    {
      "id": "chem-20-050",
      "type": "concept",
      "subtopic": "20.3",
      "q": "What is **benzyne** ($\\ce{C6H4}$) and how is its extra $\\pi$-bond formed?",
      "a": "Benzyne is a highly strained, neutral reactive intermediate formed in elimination-addition reactions (e.g., chlorobenzene + $\\ce{NaNH2/NH3(l)}$).\n\n- The extra $\\pi$-bond is formed by **sideways overlap of two adjacent $sp^2$ orbitals** in the plane of the ring — **perpendicular** to the intact $6\\pi$ aromatic cloud.\n- It is still aromatic ($6\\pi$), with a very weak, strained in-plane bond.",
      "trap": "The triple-bond carbons in benzyne are **$sp^2$** hybridised (NOT $sp$!), because a $180^\\circ$ linear angle is impossible inside a 6-membered ring."
    },
    {
      "id": "chem-20-051",
      "type": "problem",
      "subtopic": "20.3",
      "pyq": "JEE Main 31 Jan 2024 S2",
      "q": "A carbon species carries a positive charge, has **6 valence electrons** (a sextet), and acts as a strong electrophile. Identify the species, its hybridisation, and its shape.",
      "a": "- **Species:** **Carbocation** (carbonium ion, $\\ce{R3C+}$).\n- **Hybridisation:** **$sp^2$** with an empty unhybridised $2p$ orbital perpendicular to the plane.\n- **Shape:** **Trigonal planar** ($120^\\circ$ bond angles).",
      "trap": "Because it is planar, nucleophilic attack on a chiral-precursor carbocation occurs from both faces $\\Rightarrow$ **racemisation** ($\\text{S}_N1$)."
    },
    {
      "id": "chem-20-052",
      "type": "problem",
      "subtopic": "20.3",
      "q": "Predict the rearranged carbocation formed when **3,3-dimethylbutan-2-ol** is protonated and loses $\\ce{H2O}$ (or from $\\ce{(CH3)3C-CH(OH)-CH3}$).",
      "a": "1. Loss of $\\ce{H2O}$ forms a $2^\\circ$ carbocation: $\\ce{(CH3)3C-\\overset{+}{C}H-CH3}$ ($3\\,\\alpha$-H).\n2. A **1,2-methyl shift** produces the $3^\\circ$ carbocation $\\ce{(CH3)2\\overset{+}{C}-CH(CH3)2}$ (**$7\\,\\alpha$-H**).\n\nRearrangement is driven by moving from $2^\\circ$ ($3\\,\\alpha$-H) to $3^\\circ$ ($7\\,\\alpha$-H).",
      "trap": "Always check adjacent carbons for H, Me, or ring bonds that can undergo a single 1,2-shift to increase carbocation stability."
    },
    {
      "id": "chem-20-053",
      "type": "problem",
      "subtopic": "20.3",
      "q": "Which carbocation is more stable: $\\ce{CH3-\\overset{+}{C}H-NH2}$ or $\\ce{CH3-\\overset{+}{C}H-OH}$?",
      "a": "**$\\ce{CH3-\\overset{+}{C}H-NH2} > \\ce{CH3-\\overset{+}{C}H-OH}$**.\n\nBoth achieve complete octets via $+M$ resonance ($\\ce{CH3-CH=\\overset{+}{N}H2}$ vs $\\ce{CH3-CH=\\overset{+}{O}H}$), but **nitrogen is less electronegative than oxygen**, so N accommodates the positive charge much better ($+M$ of $\\ce{-NH2} > \\ce{-OH}$).",
      "trap": "Complete octet comes first, then **lower electronegativity on the positively charged heteroatom** wins!"
    },
    {
      "id": "chem-20-054",
      "type": "formula",
      "subtopic": "20.4",
      "q": "State **Hückel's Rule** and all 4 conditions distinguishing **Aromatic**, **Anti-aromatic**, and **Non-aromatic** compounds.",
      "a": "A compound must be **(1) cyclic, (2) planar, (3) completely conjugated** around the ring:\n- **Aromatic:** $(4n+2)\\,\\pi\\,e^-$ ($2, 6, 10, 14, 18\\dots$) $\\Rightarrow$ **very stable**.\n- **Anti-aromatic:** $4n\\,\\pi\\,e^-$ ($4, 8, 12\\dots$) AND planar $\\Rightarrow$ **highly unstable**.\n- **Non-aromatic:** Fails cyclic, planar, or complete conjugation (e.g., has an $sp^3$ ring atom or puckered tub shape) $\\Rightarrow$ ordinary stability.\n\n**Stability order:** Aromatic $>$ Non-aromatic $>$ Anti-aromatic.",
      "trap": "Planarity is mandatory for BOTH aromatic AND anti-aromatic! Cyclooctatetraene ($8\\pi$) bends into a **tub shape** to escape anti-aromaticity $\\Rightarrow$ **Non-aromatic**!",
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 420 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Huckel Aromatic vs Anti-aromatic vs Non-aromatic Comparison\">\n  <rect x=\"6\" y=\"6\" width=\"128\" height=\"143\" rx=\"10\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.6\"/>\n  <text x=\"70\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#10b981\">AROMATIC</text>\n  <text x=\"70\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\">(4n + 2) π e⁻</text>\n  <polygon points=\"70,56 96,75 86,105 54,105 44,75\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <circle cx=\"70\" cy=\"84\" r=\"14\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/>\n  <text x=\"70\" y=\"88\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#10b981\">−</text>\n  <text x=\"70\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"currentColor\">Cp⁻ (6π, planar)</text>\n  <text x=\"70\" y=\"139\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#10b981\">High stability</text>\n\n  <rect x=\"146\" y=\"6\" width=\"128\" height=\"143\" rx=\"10\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <text x=\"210\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ef4444\">ANTI-AROMATIC</text>\n  <text x=\"210\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\">4n π e⁻ (planar)</text>\n  <rect x=\"190\" y=\"62\" width=\"40\" height=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"196\" y1=\"68\" x2=\"196\" y2=\"96\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <line x1=\"224\" y1=\"68\" x2=\"224\" y2=\"96\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <text x=\"210\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"currentColor\">Cyclobutadiene (4π)</text>\n  <text x=\"210\" y=\"139\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#ef4444\">Highly unstable</text>\n\n  <rect x=\"286\" y=\"6\" width=\"128\" height=\"143\" rx=\"10\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/>\n  <text x=\"350\" y=\"26\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#f59e0b\">NON-AROMATIC</text>\n  <text x=\"350\" y=\"42\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\">Non-planar / sp³</text>\n  <path d=\"M312,86 L328,66 L372,66 L388,86 L370,100 L330,100 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <line x1=\"330\" y1=\"71\" x2=\"370\" y2=\"71\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <line x1=\"332\" y1=\"95\" x2=\"368\" y2=\"95\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"currentColor\">COT (8π, tub shape)</text>\n  <text x=\"350\" y=\"139\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#f59e0b\">Ordinary polyene</text>\n</svg>"
    },
    {
      "id": "chem-20-055",
      "type": "problem",
      "subtopic": "20.4",
      "pyq": "JEE Main 30 Jan 2024 S1",
      "q": "Arrange the following in **decreasing order of stability**: cyclopropenyl cation, cyclohexa-1,3-diene, cyclopentadienyl cation, and cyclopropenyl anion.",
      "a": "1. **Cyclopropenyl cation** ($2\\pi$, $n=0$, cyclic, planar, conjugated): **Aromatic** $\\Rightarrow$ **most stable**.\n2. **Cyclohexa-1,3-diene** (has two $sp^3$ carbons): **Non-aromatic** $\\Rightarrow$ **2nd**.\n3. **Cyclopentadienyl cation** ($4\\pi$) & **Cyclopropenyl anion** ($4\\pi$): **Anti-aromatic** $\\Rightarrow$ **least stable** (cyclopropenyl anion is extra strained).\n\n$$\\text{Cyclopropenyl}^+ > \\text{Cyclohexa-1,3-diene} > \\text{Cyclopentadienyl}^+ / \\text{Cyclopropenyl}^-$$",
      "trap": "JEE Main 23 Jan 2025 S1 tested the twin question: **cyclopentadienyl anion ($6\\pi$, aromatic) > cyclohexa-1,3-diene (non-aromatic) > cyclopropenyl anion ($4\\pi$, anti-aromatic)**!"
    },
    {
      "id": "chem-20-056",
      "type": "problem",
      "subtopic": "20.4",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "How many of the following 4 species are **aromatic**: (1) benzylcyclohexene, (2) indenylidene carbene (or indenyl anion $10\\pi$ / $6\\pi$ ring), (3) fluorenyl anion ($14\\pi$), (4) 1,4,5,8-tetrahydronaphthalene?",
      "a": "1. **Benzylcyclohexene:** Contains an intact benzene ring ($6\\pi$) $\\Rightarrow$ **Aromatic** $\\checkmark$\n2. **Indenylidene / indenyl system** ($6\\pi$ / $10\\pi$ conjugated ring): **Aromatic** $\\checkmark$\n3. **Fluorenyl anion:** Two benzene rings + central $\\text{Cp}^-$ ($14\\pi$, $n=3$) $\\Rightarrow$ **Aromatic** $\\checkmark$\n4. **1,4,5,8-Tetrahydronaphthalene:** Has four $sp^3$ $\\ce{CH2}$ carbons breaking conjugation $\\Rightarrow$ **Non-aromatic** $\\times$\n\n**Answer: 3 aromatic species.**",
      "trap": "In fused polycyclic hydrocarbons, check if ALL perimeter atoms are $sp^2$ — any $sp^3$ carbon breaks ring-wide conjugation unless an intact benzene ring remains."
    },
    {
      "id": "chem-20-057",
      "type": "problem",
      "subtopic": "20.4",
      "pyq": "JEE Main 8 Apr 2024 S1",
      "q": "Classify **styrene**, **[10]annulene**, and **[18]annulene** as aromatic, anti-aromatic, or non-aromatic.",
      "a": "- **Styrene** ($\\ce{Ph-CH=CH2}$): Intact $6\\pi$ benzene ring $\\Rightarrow$ **Aromatic**.\n- **[18]Annulene** ($18\\pi$, $n=4$): Large enough to be planar without internal H–H clash $\\Rightarrow$ **Aromatic**.\n- **[10]Annulene** ($10\\pi$, $n=2$): Despite satisfying $4n+2$, severe transannular steric clash between internal hydrogens forces it **non-planar** $\\Rightarrow$ **Non-aromatic**!",
      "trap": "**[10]Annulene is the #1 Hückel exception in JEE!** It has $10\\pi$ electrons, yet is **NON-aromatic** because it cannot be planar."
    },
    {
      "id": "chem-20-058",
      "type": "problem",
      "subtopic": "20.4",
      "pyq": "JEE Main 8 Apr 2026 S2",
      "q": "How many of the following 6 species are **aromatic**: tropylium cation, phenanthrene, cyclobutadiene dication, *p*-benzoquinone, 1,2-dihydronaphthalene (non-benzenoid check), and cyclohexadienyl anion?",
      "a": "- **Aromatic (3):**\n  1. **Tropylium cation** ($\\ce{C7H7+}$): $6\\pi$ ($n=1$) $\\checkmark$\n  2. **Phenanthrene** ($\\ce{C14H10}$): $14\\pi$ ($n=3$) $\\checkmark$\n  3. **Cyclobutadiene dication** ($\\ce{C4H4^{2+}}$): $2\\pi$ ($n=0$) $\\checkmark$\n- **Non-aromatic (3):**\n  4. ***p*-Benzoquinone:** Cross-conjugated diketone (no continuous $6\\pi$ loop) $\\times$\n  5. **Cyclohexadienyl anion** ($\\ce{C6H7-}$): Has an $sp^3$ $\\ce{CH2}$ carbon $\\times$\n  6. **Dihydronaphthalene** (non-aromatic cyclohexadiene ring; in 8 Apr 2026 S2 the intended count of fully aromatic species was **3**).",
      "trap": "Cyclobutadiene ($4\\pi$) is anti-aromatic, but **cyclobutadiene dication ($2\\pi$)** and **cyclobutadiene dianion ($6\\pi$)** are BOTH **aromatic**!"
    },
    {
      "id": "chem-20-059",
      "type": "concept",
      "subtopic": "20.4",
      "q": "Classify **heterocyclic 5- and 6-membered rings** (pyrrole, furan, thiophene, pyridine, imidazole, oxazole) by $\\pi$-electron count and lone-pair participation.",
      "a": "All are **$6\\pi$ aromatic**:\n- **Pyrrole, Furan, Thiophene** (5-membered): 2 $\\pi$-bonds ($4\\pi$) + **1 lone pair** from N/O/S ($2\\pi$) $= 6\\pi$. (In furan/thiophene, the 2nd lone pair sits in an $sp^2$ orbital outside the ring.)\n- **Pyridine** (6-membered): 3 $\\pi$-bonds ($6\\pi$); the N lone pair is in an **$sp^2$ orbital perpendicular to the $\\pi$-cloud** (NOT part of the sextet).\n- **Imidazole:** Pyrrole-like NH donates its lone pair ($2\\pi$); pyridine-like $=\\text{N}-$ keeps its lone pair outside ($sp^2$, basic site).",
      "trap": "Never count BOTH lone pairs of furan or thiophene — only ONE $p$-orbital lone pair can overlap with the $\\pi$-system!"
    },
    {
      "id": "chem-20-060",
      "type": "concept",
      "subtopic": "20.4",
      "q": "Explain why **azulene** ($\\ce{C10H8}$, fused 5- and 7-membered rings) has an unusually large dipole moment ($\\approx 1.08\\text{ D}$) and is deep blue.",
      "a": "Azulene is a **$10\\pi$ non-benzenoid aromatic** hydrocarbon. Polarisation of the central bond shifts electron density from the 7-membered ring to the 5-membered ring, forming a **charge-separated dipolar contributor** where BOTH rings become **$6\\pi$ aromatic**:\n- 7-membered ring $\\to$ **tropylium cation ($6\\pi$)** ($+$)\n- 5-membered ring $\\to$ **cyclopentadienyl anion ($6\\pi$)** ($-$)",
      "trap": "Because of this polarity, electrophilic substitution in azulene occurs selectively on the electron-rich **5-membered ring** (C1/C3)."
    },
    {
      "id": "chem-20-061",
      "type": "concept",
      "subtopic": "20.4",
      "q": "What is **quasi-aromaticity**? Give 3 classic JEE examples (tropone, cyclopropenone, squaric acid dianion).",
      "a": "A neutral molecule whose **dipolar resonance contributor** is aromatic (giving high dipole moment, easy protonation, and unusually long $\\ce{C=O}$ bond):\n1. **Cyclopropenone** $\\leftrightarrow$ aromatic **$2\\pi$** cyclopropenyl cation + $\\ce{O^-}$.\n2. **Tropone** $\\leftrightarrow$ aromatic **$6\\pi$** tropylium cation + $\\ce{O^-}$.\n3. **Squaric acid** ($\\ce{C4H2O4}$): loses $2\\,\\ce{H+}$ easily ($pK_{a1} \\approx 0.5$) because the dianion $\\ce{C4O4^{2-}}$ is **$2\\pi$ aromatic**!",
      "trap": "By contrast, **cyclopentadienone** is unstable and dimerises rapidly because its dipolar form would be the **$4\\pi$ anti-aromatic** cyclopentadienyl cation!"
    },
    {
      "id": "chem-20-062",
      "type": "concept",
      "subtopic": "20.4",
      "q": "Explain why **cyclopentadiene** ($pK_a \\approx 16$) is dramatically more acidic than typical hydrocarbons ($pK_a \\approx 50$) and reacts with $\\ce{Na}$ or $\\ce{KOH}$.",
      "a": "Deprotonating the $sp^3$ $\\ce{CH2}$ of cyclopentadiene generates the **cyclopentadienyl anion** ($\\ce{C5H5-}$), which is cyclic, planar, fully conjugated, and has **$6\\pi$ electrons** ($4\\pi$ from 2 double bonds $+ 2\\pi$ from the carbanion lone pair) $\\Rightarrow$ **aromatic**!",
      "trap": "Cycloheptatriene ($pK_a \\approx 36$) is NOT acidic like cyclopentadiene because its anion ($\\ce{C7H7-}$) would have $8\\pi$ electrons (anti-aromatic if planar); instead, cycloheptatriene easily loses $\\ce{H-}$ to form the $6\\pi$ **tropylium cation**!"
    },
    {
      "id": "chem-20-063",
      "type": "problem",
      "subtopic": "20.4",
      "q": "Why does **3-chlorocyclopropene** or **7-bromocycloheptatriene** give an instant precipitate of $\\ce{AgX}$ with aqueous $\\ce{AgNO3}$, whereas **5-bromocyclopenta-1,3-diene** does NOT?",
      "a": "- **3-Chlorocyclopropene** loses $\\ce{Cl-}$ to form the **$2\\pi$ aromatic** cyclopropenyl cation $\\Rightarrow$ instant $\\ce{AgCl}$ ppt.\n- **7-Bromocycloheptatriene** loses $\\ce{Br-}$ to form the **$6\\pi$ aromatic** tropylium cation $\\Rightarrow$ instant $\\ce{AgBr}$ ppt (it is actually an ionic salt!).\n- **5-Bromocyclopenta-1,3-diene** would form the **$4\\pi$ anti-aromatic** cyclopentadienyl cation $\\Rightarrow$ **no reaction**!",
      "trap": "Always check the $\\pi$-count of the **resulting carbocation** after $\\ce{X-}$ leaves — $2\\pi$ or $6\\pi$ = fast $\\ce{AgX}$ ppt; $4\\pi$ = no ppt!"
    },
    {
      "id": "chem-20-064",
      "type": "concept",
      "subtopic": "20.4",
      "q": "Classify **borazine** ($\\ce{B3N3H6}$, \"inorganic benzene\") and **cyclooctatetraene dianion** ($\\ce{C8H8^{2-}}$) by aromaticity.",
      "a": "- **Borazine ($\\ce{B3N3H6}$):** Cyclic, planar, $6\\pi$ (3 N lone pairs donated into 3 empty B $p$-orbitals) $\\Rightarrow$ **Aromatic** (though polarised $\\ce{B^{\\delta-}-N^{\\delta+}}$ and more reactive toward addition than benzene).\n- **$\\ce{C8H8^{2-}}$ (COT dianion):** Adding $2e^-$ gives **$10\\pi$ electrons** ($n=2$), flattening the tub into a planar regular octagon $\\Rightarrow$ **Aromatic**!",
      "trap": "Neutral COT ($8\\pi$) is **non-aromatic** (tub), whereas $\\ce{C8H8^{2-}}$ ($10\\pi$) is **planar and aromatic**!"
    },
    {
      "id": "chem-20-065",
      "type": "concept",
      "subtopic": "20.4",
      "q": "Why does **fulvene** (5-methylenecyclopenta-1,3-diene) have a noticeable dipole moment pointing toward the 5-membered ring?",
      "a": "Polarising the exocyclic $\\ce{C=CH2}$ bond puts a negative charge into the 5-membered ring, forming a **$6\\pi$ aromatic cyclopentadienyl anion** ring with a $\\ce{+CH2}$ exocyclic group.",
      "trap": "Similarly, **calicene** (3-ring fused to 5-ring via $\\ce{C=C}$) has a huge dipole moment because polarisation creates a $2\\pi$ cyclopropenyl cation + $6\\pi$ cyclopentadienyl anion simultaneously!"
    },
    {
      "id": "chem-20-066",
      "type": "problem",
      "subtopic": "20.4",
      "q": "Which of the following is **anti-aromatic**: (a) cyclobutadiene, (b) cyclooctatetraene, (c) pyrrole, (d) cyclopropenyl cation?",
      "a": "**(a) Cyclobutadiene** ($4\\pi$, cyclic, planar, fully conjugated) is **anti-aromatic**.\n\n- (b) COT ($8\\pi$) is tub-shaped $\\Rightarrow$ non-aromatic.\n- (c) Pyrrole ($6\\pi$) $\\Rightarrow$ aromatic.\n- (d) Cyclopropenyl cation ($2\\pi$) $\\Rightarrow$ aromatic.",
      "trap": "Never pick cyclooctatetraene as anti-aromatic — it is the textbook example of a **non-aromatic** $4n$ annulene."
    },
    {
      "id": "chem-20-067",
      "type": "concept",
      "subtopic": "20.4",
      "q": "What is **homoaromaticity**? Give the classic example (homotropylium cation $\\ce{C8H9+}$).",
      "a": "When a cyclic conjugated system is interrupted by a single $sp^3$ $\\ce{CH2}$ group that flips out of plane so the flanking $p$-orbitals still overlap **through space** to complete a $(4n+2)\\,\\pi$ loop (e.g., protonated COT $\\to$ **homotropylium cation**, $6\\pi$ through-space overlap).",
      "trap": "Don't confuse homoaromaticity (through-space $6\\pi$ overlap in $\\ce{C8H9+}$) with ordinary non-aromaticity in cycloheptatriene."
    },
    {
      "id": "chem-20-068",
      "type": "problem",
      "subtopic": "20.4",
      "q": "Rank the **aromatic stabilisation (resonance energy per ring)** of benzene, thiophene, pyrrole, and furan.",
      "a": "$$\\text{Benzene } (150\\text{ kJ/mol}) > \\text{Thiophene } (122) > \\text{Pyrrole } (90) > \\text{Furan } (67)$$\n\nHigher electronegativity of the heteroatom holds the lone pair more tightly ($\\text{O} > \\text{N} > \\text{S}$), reducing delocalisation into the ring.",
      "trap": "Reactivity toward **electrophilic substitution** is the rough reverse among 5-membered heterocycles: **Pyrrole > Furan > Thiophene > Benzene**!"
    },
    {
      "id": "chem-20-069",
      "type": "formula",
      "subtopic": "20.5",
      "q": "Write the master **functional group acidity ($pK_a$) ladder** across Organic Chemistry.",
      "a": "$$\\ce{RSO3H}\\;(-2) > \\text{Picric acid}\\;(0.4) > \\ce{HCOOH}\\;(3.8) > \\ce{PhCOOH}\\;(4.2) > \\ce{RCOOH}\\;(4.8) > \\ce{H2CO3}\\;(6.35) > \\ce{PhOH}\\;(10.0) > \\ce{H2O}\\;(15.7) > \\ce{CH3OH}\\;(15.5) > \\ce{EtOH}\\;(15.9) > \\ce{RC#CH}\\;(25) > \\ce{NH3}\\;(38) > \\ce{C=C}\\;(44) > \\ce{RH}\\;(50)$$\n\n- **Lower $pK_a$ = Stronger acid = Weaker conjugate base.**",
      "trap": "**Methanol ($pK_a \\approx 15.5$) is slightly MORE acidic than water ($15.7$)**, whereas ethanol ($15.9$) and higher alcohols are LESS acidic than water!"
    },
    {
      "id": "chem-20-070",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "Match the exact NCERT **$pK_a$ values** ($7.1, 8.3, 10.0, 15.9$) to: ethanol, phenol, *m*-nitrophenol, and *p*-nitrophenol.",
      "a": "- **Ethanol:** $pK_a = \\mathbf{15.9}$ (weakest; no resonance in $\\ce{EtO-}$)\n- **Phenol:** $pK_a = \\mathbf{10.0}$ (phenoxide resonance)\n- ***m*-Nitrophenol:** $pK_a = \\mathbf{8.3}$ ($-I$ only from *meta*-$\\ce{NO2}$)\n- ***p*-Nitrophenol:** $pK_a = \\mathbf{7.1}$ (both $-M$ and $-I$ stabilise phenoxide)\n\nNotice phenol is $\\sim 10^{5.9} \\approx 8 \\times 10^5$ times stronger than ethanol (JEE Main 31 Jan 2024 S1).",
      "trap": "Memorise these 4 exact NCERT $pK_a$ numbers (15.9, 10.0, 8.3, 7.1) — they appear verbatim in JEE Main Match-the-List questions!"
    },
    {
      "id": "chem-20-071",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "Arrange **butan-1-ol, 4-methoxyphenol, phenol, 4-nitrophenol, and 2,4-dinitrophenol** in increasing order of acidity.",
      "a": "$$\\text{Butan-1-ol } (\\sim 16) < \\text{4-Methoxyphenol } (10.2) < \\text{Phenol } (10.0) < \\text{4-Nitrophenol } (7.1) < \\text{2,4-Dinitrophenol } (4.1)$$\n\n- $\\ce{-OCH3}$ at *para* exerts strong $+M$ (destabilises phenoxide $\\Rightarrow$ weaker than phenol).\n- Each $\\ce{-NO2}$ at *ortho/para* strongly stabilises phenoxide via $-M$ and $-I$.",
      "trap": "JEE Main 4 Apr 2026 S2 extended this exact ladder with carboxylic acids on top: **4-nitrobenzoic > benzoic > 4-nitrophenol > phenol > 4-methoxyphenol**."
    },
    {
      "id": "chem-20-072",
      "type": "trap",
      "subtopic": "20.5",
      "q": "Write the verified NCERT acidity orders for the **3 substituted phenol series**: (1) Nitrophenols, (2) Cresols (methylphenols), (3) Methoxyphenols.",
      "a": "1. **Nitrophenols:** $p\\text{-NO2 } (7.15) > o\\text{-NO2 } (7.23) > m\\text{-NO2 } (8.35) > \\text{Phenol } (10.0)$ (*o*-nitrophenol is slightly weaker than *p* due to **intramolecular H-bonding** holding $\\ce{H+}$!).\n2. **Cresols (NCERT):** $\\text{Phenol } (9.95) > m\\text{-cresol } (10.09) > p\\text{-cresol } (10.26) > o\\text{-cresol } (10.28)$ (all cresols weaker than phenol!).\n3. **Methoxyphenols:** $m\\text{-OMe } (9.65) > \\text{Phenol } (10.0) > o\\text{-OMe } (9.98) > p\\text{-OMe } (10.21)$ (at *meta*, only $-I$ operates $\\Rightarrow$ stronger than phenol!).",
      "trap": "In **methoxyphenols**, *meta* is MORE acidic than phenol (only $-I$), whereas *para* is LESS acidic ($+M > -I$)! In **cresols**, ALL isomers are less acidic than phenol."
    },
    {
      "id": "chem-20-073",
      "type": "trap",
      "subtopic": "20.5",
      "q": "State the **Ortho Effect** in substituted benzoic acids and write the exact acidity orders for **toluic acids**, **hydroxybenzoic acids**, and **nitrobenzoic acids**.",
      "a": "**Ortho Effect (SIR):** Almost ANY *ortho* substituent (even EDGs like $\\ce{-CH3}$ or $\\ce{-OCH3}$) twists $\\ce{-COOH}$ out of the ring plane, blocking cross-conjugation and increasing acidity over benzoic acid!\n\n1. **Toluic acids:** $o\\text{-Me} > \\text{Benzoic} > m\\text{-Me} > p\\text{-Me}$\n2. **Hydroxybenzoic acids:** $o\\text{-OH (Salicylic, } 2.98) \\gg m\\text{-OH } (4.08) > \\text{Benzoic } (4.20) > p\\text{-OH } (4.58)$ (salicylate anion is doubly stabilised by **intramolecular H-bonding**!).\n3. **Nitrobenzoic acids:** $o\\text{-NO2 } (2.17) > p\\text{-NO2 } (3.44) > m\\text{-NO2 } (3.49) > \\text{Benzoic } (4.20)$.",
      "trap": "Exception to Ortho Effect: ***o*-aminobenzoic acid** (anthranilic acid) is WEAKER than benzoic acid due to zwitterion formation / strong $+M$ + intramolecular H-bond."
    },
    {
      "id": "chem-20-074",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 28 Jan 2025 S1",
      "q": "Which of the following liberate **$\\ce{CO2}$ gas with aqueous $\\ce{NaHCO3}$**: benzoic acid, picric acid, cyclohexanecarboxylic acid, phenol, 4-methoxyphenol?",
      "a": "A compound liberates $\\ce{CO2}$ with $\\ce{NaHCO3}$ iff it is a **stronger acid than $\\ce{H2CO3}$ ($pK_a \\approx 6.35$)**.\n\n- **Gives $\\ce{CO2}$ (3):** **Benzoic acid** ($4.2$), **Picric acid** ($0.38$), **Cyclohexanecarboxylic acid** ($4.9$).\n- **NO $\\ce{CO2}$ (2):** **Phenol** ($10.0$), **4-Methoxyphenol** ($10.2$).",
      "trap": "NCERT note: Mononitrophenols (like *p*-nitrophenol, $pK_a = 7.1$) do NOT give brisk $\\ce{CO2}$ with $\\ce{NaHCO3}$; only carboxylic acids, sulfonic acids, squaric acid, and di/trinitrophenols (2,4-DNP, picric acid) do!"
    },
    {
      "id": "chem-20-075",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "Why does **hexane-2,4-dione** ($\\ce{CH3-CO-CH2-CO-CH2CH3}$) have a far more acidic C–H hydrogen than simple ketones or alcohols?",
      "a": "The active methylene ($\\ce{-CH2-}$) lies **between two carbonyl groups** ($\\beta$-diketone). Losing $\\ce{H+}$ yields an **enolate carbanion** delocalised over **both electronegative oxygen atoms** ($pK_a \\approx 9$, even more acidic than phenol!).",
      "trap": "Active methylene acidity order: $\\ce{O2N-CH2-NO2} > \\ce{RCO-CH2-COR} > \\ce{RCO-CH2-COOR} > \\ce{ROOC-CH2-COOR}$."
    },
    {
      "id": "chem-20-076",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "Arrange the hydrocarbons **isobutane ($\\ce{(CH3)3CH}$), ethane ($\\ce{CH3CH3}$), ethene ($\\ce{H2C=CH2}$), and ethyne ($\\ce{HC#CH}$)** in increasing order of C–H acidity.",
      "a": "$$\\ce{(CH3)3CH} < \\ce{CH3CH3} < \\ce{H2C=CH2} < \\ce{HC#CH}$$\n\n- Ethyne ($sp$, $50\\%$ $s$) > Ethene ($sp^2$, $33.3\\%$ $s$) > Alkanes ($sp^3$, $25\\%$ $s$).\n- Between alkanes, $(CH_3)_3C^-$ is destabilised by three $+I$ methyl groups, making isobutane weaker than ethane.",
      "trap": "Terminal alkynes react with $\\ce{NaNH2}$ and ammoniacal $\\ce{AgNO3}$ (Tollens' reagent) because of this acidic $sp$ C–H bond."
    },
    {
      "id": "chem-20-077",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 9 Apr 2024 S1",
      "q": "Arrange the conjugate bases $\\ce{RO-}$, $\\ce{OH-}$, $\\ce{CH3COO-}$, and $\\ce{Cl-}$ in **decreasing order of basic strength**.",
      "a": "First rank conjugate acids (stronger acid $\\Rightarrow$ weaker conjugate base):\n$$\\ce{HCl} > \\ce{CH3COOH} > \\ce{H2O} > \\ce{ROH}$$\nReversing gives conjugate base strength:\n$$\\ce{RO-} > \\ce{OH-} > \\ce{CH3COO-} > \\ce{Cl-}$$",
      "trap": "Always solve conjugate-base questions by writing the conjugate acid $pK_a$ order first and flipping it!"
    },
    {
      "id": "chem-20-078",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 3 Apr 2025 S1",
      "q": "Among **ethyl propiolate** ($\\ce{EtO2C-C#CH}$), **4-ethoxyphenol**, **butanoic acid**, and **benzenesulfonic acid**, which is the **least acidic**?",
      "a": "- Benzenesulfonic acid: $pK_a \\approx -2.8$ (strongest)\n- Butanoic acid: $pK_a \\approx 4.8$\n- 4-Ethoxyphenol: $pK_a \\approx 10.2$\n- **Ethyl propiolate ($\\ce{EtO2C-C#CH}$):** terminal alkyne C–H ($pK_a \\approx 18\\text{–}20$) $\\Rightarrow$ **least acidic**.",
      "trap": "Even with an electron-withdrawing ester group, a C–H alkyne bond cannot beat an O–H phenol bond!"
    },
    {
      "id": "chem-20-079",
      "type": "concept",
      "subtopic": "20.5",
      "q": "Compare the acidity of **formic acid ($\\ce{HCOOH}$), benzoic acid ($\\ce{PhCOOH}$), and acetic acid ($\\ce{CH3COOH}$)**, plus **chloroacetic acids**.",
      "a": "- **$\\ce{HCOOH } (3.75) > \\ce{PhCOOH } (4.20) > \\ce{CH3COOH } (4.76)$**\n  (Formic has no $+I$ group; in benzoic acid, $sp^2$ phenyl has $-I$ vs weak $+M$; acetic acid has $+I$ $\\ce{-CH3}$.)\n- **Halogenated acetic acids:** $\\ce{CF3COOH} > \\ce{CCl3COOH} > \\ce{CHCl2COOH} > \\ce{FCH2COOH} > \\ce{ClCH2COOH} > \\ce{BrCH2COOH} > \\ce{ICH2COOH} > \\ce{CH3COOH}$ (pure $-I$).",
      "trap": "In **dicarboxylic acids** (OMSGAP: Oxalic > Malonic > Succinic > Glutaric > Adipic), acidity decreases as $-I$ distance between the two $\\ce{-COOH}$ groups increases!"
    },
    {
      "id": "chem-20-080",
      "type": "trap",
      "subtopic": "20.5",
      "q": "Write the **gas-phase vs aqueous-phase basicity orders** for **methylamines** and **ethylamines** (NCERT mandatory!).",
      "a": "- **Gas phase** (pure $+I$, no solvation): **$3^\\circ > 2^\\circ > 1^\\circ > \\ce{NH3}$** for ALL alkyl groups.\n- **Aqueous phase** (balance of $+I$, H-bond solvation of $\\ce{R3NH+}$, and steric hindrance):\n  - **Ethylamines (231):** $\\ce{(C2H5)2NH} > \\ce{(C2H5)3N} > \\ce{C2H5NH2} > \\ce{NH3}$\n  - **Methylamines (213):** $\\ce{(CH3)2NH} > \\ce{CH3NH2} > \\ce{(CH3)3N} > \\ce{NH3}$",
      "trap": "Mnemonic: **231 for Ethyl** ($2^\\circ > 3^\\circ > 1^\\circ$) and **213 for Methyl** ($2^\\circ > 1^\\circ > 3^\\circ$). $2^\\circ$ amine is ALWAYS the strongest in water!"
    },
    {
      "id": "chem-20-081",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 2 Apr 2025 S1",
      "q": "Arrange **hydrazine ($\\ce{H2N-NH2}$), $\\ce{NH3}$, $\\ce{EtNH2}$, $\\ce{Et3N}$, and $\\ce{Et2NH}$** in increasing order of basicity in water.",
      "a": "1. **Hydrazine ($\\ce{H2N-NH2}$):** The adjacent electronegative $\\ce{-NH2}$ exerts a **$-I$** effect $\\Rightarrow$ **weaker than $\\ce{NH3}$** ($pK_b \\approx 5.9$ vs $4.75$).\n2. Apply the aqueous ethylamine **231** rule above $\\ce{NH3}$:\n\n$$\\ce{H2N-NH2} < \\ce{NH3} < \\ce{EtNH2} < \\ce{Et3N} < \\ce{Et2NH}$$",
      "trap": "Hydrazine ($\\ce{NH2-NH2}$) and hydroxylamine ($\\ce{NH2-OH}$) are BOTH **weaker bases than $\\ce{NH3}$** because of the $-I$ effect of the adjacent N or O!"
    },
    {
      "id": "chem-20-082",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "Arrange **pyrrolidine, aniline, diphenylamine, and pyrrole** in decreasing order of Brønsted basicity.",
      "a": "1. **Pyrrolidine** (saturated cyclic $2^\\circ$ amine): localised $sp^3$ lone pair $\\Rightarrow$ **strongest base**.\n2. **Aniline:** lone pair delocalised into 1 benzene ring $\\Rightarrow$ **2nd**.\n3. **Diphenylamine ($\\ce{Ph2NH}$):** lone pair delocalised into 2 benzene rings $\\Rightarrow$ **3rd**.\n4. **Pyrrole:** lone pair is part of the **$6\\pi$ aromatic sextet** (protonation destroys aromaticity!) $\\Rightarrow$ **weakest base**.\n\n$$\\text{Pyrrolidine} > \\text{Aniline} > \\text{Diphenylamine} > \\text{Pyrrole}$$",
      "trap": "JEE Main 9 Apr 2024 S2 asked the twin heterocyclic trio: **Piperidine ($sp^3$ localised) > Pyridine ($sp^2$ localised) > Pyrrole ($6\\pi$ delocalised)**!"
    },
    {
      "id": "chem-20-083",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 4 Apr 2026 S2",
      "q": "Arrange **4-methoxyaniline, 4-methylaniline, aniline, and 4-nitroaniline** in decreasing order of basicity, and identify which has the **strongest conjugate acid**.",
      "a": "Electron-donating groups increase electron density on N (stronger base); electron-withdrawing groups decrease it:\n$$\\text{4-Methoxyaniline } (+M) > \\text{4-Methylaniline } (+H,+I) > \\text{Aniline} > \\text{4-Nitroaniline } (-M,-I)$$\n\n- **Strongest conjugate acid** comes from the **weakest base** $\\Rightarrow$ **4-nitroanilinium ion** (from **4-nitroaniline**).",
      "trap": "Read carefully whether the question asks for strongest **base** (4-methoxyaniline) or strongest **conjugate acid** (4-nitroaniline)!"
    },
    {
      "id": "chem-20-084",
      "type": "trap",
      "subtopic": "20.5",
      "q": "State the **Steric Inhibition of Protonation (SIP)** rule in **toluidines** (methylanilines) and **anisidines** (methoxyanilines) in water.",
      "a": "- **Toluidines in water:** $p\\text{-toluidine} > m\\text{-toluidine} > \\text{aniline} > o\\text{-toluidine}$\n  (Even though $\\ce{-CH3}$ is $+I/+H$, *o*-toluidine is WEAKER than aniline because the *ortho*-methyl blocks H-bond solvation of $\\ce{-NH3+}$!)\n- **Anisidines in water:** $p\\text{-OMe} > \\text{aniline} > o\\text{-OMe} > m\\text{-OMe}$ (at *meta*, only $-I$ operates; at *ortho*, SIP + strong $-I$ lowers basicity below aniline).",
      "trap": "Remember the duality: **Ortho Effect makes *o*-toluic acid STRONGER, while SIP makes *o*-toluidine WEAKER!**"
    },
    {
      "id": "chem-20-085",
      "type": "concept",
      "subtopic": "20.5",
      "q": "Why is **guanidine** ($\\ce{HN=C(NH2)2}$, $pK_b \\approx 0.4$) one of the strongest neutral organic bases, and why are **amides** ($\\ce{RCONH2}$) nearly neutral?",
      "a": "- **Guanidine:** Protonation occurs on the imine $=\\text{NH}$ nitrogen, producing the **guanidinium cation** $\\ce{[C(NH2)3]+}$ with **3 equivalent resonance structures** $\\Rightarrow$ huge stabilisation.\n- **Amides ($\\ce{R-CO-NH2}$):** The N lone pair is strongly delocalised into the electronegative carbonyl oxygen ($\\ce{R-C(O^-)=NH2+}$), making amides essentially **non-basic** (protonation actually occurs on O, not N!).",
      "trap": "In **amidine** ($\\ce{R-C(=NH)-NH2}$) and **guanidine**, ALWAYS protonate the **$sp^2$ imine nitrogen ($=\\text{NH}$)**, NOT the $sp^3$ $\\ce{-NH2}$ nitrogen!"
    },
    {
      "id": "chem-20-086",
      "type": "problem",
      "subtopic": "20.5",
      "pyq": "JEE Main 4 Apr 2025 S2",
      "q": "Why is a **twisted bridged bicyclic lactam** (where the amide N is at a bridgehead) dramatically **more basic** than a normal saturated lactam or $\\alpha,\\beta$-unsaturated lactam?",
      "a": "In a normal lactam (cyclic amide), the N lone pair is delocalised into $\\ce{C=O}$ (low basicity). In a **twisted bridgehead lactam**, geometric rigidity prevents $p$-orbital alignment between N and $\\ce{C=O}$ (Bredt's rule / zero amide resonance) $\\Rightarrow$ the N lone pair stays **localised like a regular amine** $\\Rightarrow$ **highest basicity**!",
      "trap": "Any geometric lock that **breaks lone-pair delocalisation** immediately restores amine-like high basicity."
    },
    {
      "id": "chem-20-087",
      "type": "concept",
      "subtopic": "20.5",
      "q": "Compare the basicity of **benzylamine ($\\ce{PhCH2NH2}$)**, **aniline ($\\ce{PhNH2}$)**, **ethylamine ($\\ce{EtNH2}$)**, and **acetanilide ($\\ce{PhNHCOCH3}$)**.",
      "a": "$$\\ce{EtNH2} > \\ce{PhCH2NH2} > \\ce{PhNH2} > \\ce{PhNHCOCH3}$$\n\n- $\\ce{EtNH2}$: localised lone pair $+ (+I)$ ethyl.\n- $\\ce{PhCH2NH2}$: localised lone pair (insulated by $\\ce{-CH2-}$), slight $-I$ of phenyl.\n- $\\ce{PhNH2}$: lone pair delocalised into benzene ring.\n- $\\ce{PhNHCOCH3}$: lone pair delocalised into BOTH benzene ring and $\\ce{C=O}$.",
      "trap": "Benzylamine is an **aliphatic-type amine** ($pK_b \\approx 4.7$), ~100,000 times more basic than aniline ($pK_b \\approx 9.4$)!"
    },
    {
      "id": "chem-20-088",
      "type": "concept",
      "subtopic": "20.5",
      "q": "Compare the acidity of **2,6-di-*tert*-butylphenol** vs **phenol** and **2,6-dimethylbenzoic acid** vs **benzoic acid**.",
      "a": "- **2,6-di-*tert*-butylphenol** is **WEAKER** than phenol because bulky *ortho* groups block solvation of the phenoxide $\\ce{-O^-}$ ion.\n- **2,6-dimethylbenzoic acid** is **STRONGER** than benzoic acid because twisting $\\ce{-COOH}$ out of plane shuts off ring $+M$ donation (Ortho Effect) while carboxylate negative charge is still symmetrically delocalised over two oxygens.",
      "trap": "Steric inhibition of solvation weakens phenols and anilines, while steric inhibition of resonance strengthens benzoic acids!"
    },
    {
      "id": "chem-20-089",
      "type": "problem",
      "subtopic": "20.5",
      "q": "Arrange the following in decreasing order of acidity: **2-fluorobutanoic acid, 3-fluorobutanoic acid, 4-fluorobutanoic acid, and butanoic acid**.",
      "a": "$$\\text{2-fluorobutanoic} > \\text{3-fluorobutanoic} > \\text{4-fluorobutanoic} > \\text{butanoic acid}$$\n\nInductive effect ($-I$ of F) decays rapidly with distance (DNP rule: **Distance > Number > Power** for $-I$).",
      "trap": "Remember **DNP** for inductive comparisons: **Distance** beats **Number** beats **Power** (e.g., $\\alpha$-monochloro > $\\beta$-dichloro)."
    },
    {
      "id": "chem-20-090",
      "type": "problem",
      "subtopic": "20.5",
      "q": "In **4-aminobenzoic acid** vs **2-aminopyridine**, which nitrogen is protonated first in **2-aminopyridine**?",
      "a": "In **2-aminopyridine**, the **ring ($sp^2$) pyridine nitrogen** is protonated preferentially because protonation on the ring N allows **resonance delocalisation** of the positive charge onto the exocyclic $\\ce{-NH2}$ nitrogen (like an amidine)! Protonating $\\ce{-NH2}$ destroys this resonance.",
      "trap": "Always check the stability of the **conjugate acid** — the site giving more resonance stabilisation is the true basic site!"
    },
    {
      "id": "chem-20-091",
      "type": "concept",
      "subtopic": "20.6",
      "q": "List the **6 types of structural isomerism** and the priority order when two isomers could fit more than one category.",
      "a": "1. **Ring-chain** (e.g., propene & cyclopropane)\n2. **Tautomerism** (dynamic equilibrium, e.g., keto–enol)\n3. **Functional** (alcohol/ether, aldehyde/ketone, acid/ester, $1^\\circ/2^\\circ/3^\\circ$ amines, cyanide/isocyanide)\n4. **Metamerism** (different alkyl chains on either side of a polyvalent functional group: ethers, ketones, esters, $2^\\circ$ amines, thioethers)\n5. **Chain** (different carbon skeleton length)\n6. **Position** (same skeleton & functional group, different locant)\n\n**Priority:** Ring-chain > Functional > Metamerism > Chain > Position (**RTFMCP**).",
      "trap": "Alkyl halides ($\\ce{R-X}$) do **NOT** show functional isomerism (NCERT Exemplar Ch. 12) because halogen is monovalent."
    },
    {
      "id": "chem-20-092",
      "type": "problem",
      "subtopic": "20.6",
      "pyq": "JEE Main 6 Apr 2026 S1",
      "q": "What is the isomeric relationship between **2,6-diethylcyclohexanone** and **6-methyl-2-*n*-propylcyclohexanone**? Also, does **2,2,6,6-tetramethylcyclohexanone** show keto-enol tautomerism?",
      "a": "1. Both are cyclic ketones ($\\ce{C10H18O}$) differing in the alkyl chains flanking the divalent $\\ce{>C=O}$ group $\\Rightarrow$ **Metamers** (or position/side-chain isomers; JEE Main 6 Apr 2026 S1 classifies them as **metamers**).\n2. **2,2,6,6-Tetramethylcyclohexanone** has **ZERO $\\alpha$-hydrogens** on C2 and C6 $\\Rightarrow$ **NO keto-enol tautomerism**!",
      "trap": "Tautomerism strictly requires at least one **acidic $\\alpha$-H** on an $sp^3$ $\\alpha$-carbon (or conjugated $\\gamma$-H in vinylogous systems)."
    },
    {
      "id": "chem-20-093",
      "type": "problem",
      "subtopic": "20.6",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "Which of the following has the **highest enol content** at equilibrium: acetone, acetylacetone, cyclohexanone, or **cyclohexane-1,3,5-trione**?",
      "a": "**Cyclohexane-1,3,5-trione** ($\u0007pprox 100\\%$ enol)!\n\nTautomerising all three carbonyls converts it directly into **phloroglucinol (benzene-1,3,5-triol)**, gaining huge **aromatic stabilisation energy** ($6\\pi$ benzene ring).",
      "trap": "Enol content hierarchy: **Aromatic-forming (phenol / phloroglucinol ~100%) > $\\beta$-diketone (acetylacetone ~76%) > $\\beta$-ketoester (EAA ~7%) > simple ketones (<0.01%)**."
    },
    {
      "id": "chem-20-094",
      "type": "concept",
      "subtopic": "20.6",
      "q": "Why does **acetylacetone** ($\\ce{CH3COCH2COCH3}$) have ~76% enol in neat liquid / non-polar solvents, yet its % enol **drops sharply in water**?",
      "a": "- In **non-polar solvents** (e.g., hexane), the enol form is stabilised by **intramolecular H-bonding** (6-membered chelate ring) + $\\pi$-conjugation.\n- In **polar protic solvents (water)**, water forms strong **intermolecular H-bonds** with the two $\\ce{C=O}$ dipoles of the keto form, reducing intramolecular H-bond advantage and dropping enol content to ~15%!",
      "trap": "In **1,3-cyclohexanedione** (a cyclic $\\beta$-diketone), intramolecular H-bonding is geometrically impossible, yet it still enolises strongly in polar media via intermolecular H-bonding."
    },
    {
      "id": "chem-20-095",
      "type": "trap",
      "subtopic": "20.6",
      "q": "Which carbonyl compounds **FAIL** to show keto-enol tautomerism even if they look like ketones/aldehydes?",
      "a": "1. **No $\\alpha$-H:** $\\ce{HCHO}$, $\\ce{PhCHO}$, $\\ce{Ph2CO}$, $\\ce{(CH3)3C-CHO}$, 2,2,6,6-tetramethylcyclohexanone.\n2. **Bridgehead $\\alpha$-H only** (e.g., bicyclo[2.2.1]heptan-2-one at C1): Violates **Bredt's Rule** (bridgehead $\\ce{C=C}$ is too strained in rings $< 8$ atoms).\n3. **Anti-aromatic enol** (would destabilise the molecule).",
      "trap": "Watch out for **vinylogous ($\\gamma$-H) tautomerism**! E.g., $\\ce{CH3-CH=CH-CHO}$ has no $\\alpha$-H on C2? Actually C2 has a vinyl H (not acidic), but C4 has a $\\gamma$-H that CAN tautomerise via conjugation!"
    },
    {
      "id": "chem-20-096",
      "type": "problem",
      "subtopic": "20.6",
      "q": "Count the total **structural isomers** for: (a) $\\ce{C5H12}$ (and its monochloro derivatives), (b) $\\ce{C4H10O}$ (alcohols + ethers), and (c) $\\ce{C4H11N}$ (amines).",
      "a": "- **(a) $\\ce{C5H12}$:** **3 alkanes** (*n*-pentane, isopentane, neopentane). Monochloro derivatives: $3 + 4 + 1 = \\mathbf{8}$ structural isomers.\n- **(b) $\\ce{C4H10O}$:** **4 alcohols** (butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol) $+ \\mathbf{3}$ **ethers** (diethyl, methyl *n*-propyl, methyl isopropyl) $= \\mathbf{7}$ total.\n- **(c) $\\ce{C4H11N}$:** $4\\,(1^\\circ) + 3\\,(2^\\circ) + 1\\,(3^\\circ) = \\mathbf{8}$ structural isomers.",
      "trap": "Always check if the question asks for **structural isomers only** or **including stereoisomers** (e.g., butan-2-ol has 2 enantiomers $\\Rightarrow$ 5 alcohol stereoisomers + 3 ethers = 8 total for $\\ce{C4H10O}$)."
    },
    {
      "id": "chem-20-097",
      "type": "formula",
      "subtopic": "20.6",
      "q": "Memorise the **alkane structural isomer counts** for $\\ce{C4}$ to $\\ce{C7}$ and **disubstituted/trisubstituted benzene** isomer counts.",
      "a": "- **Alkanes:** $\\ce{C4H10} = 2$, $\\ce{C5H12} = 3$, $\\ce{C6H14} = 5$, $\\ce{C7H16} = 9$.\n- **Substituted Benzene:**\n  - $\\ce{C6H4X2}$ or $\\ce{C6H4XY}$: **3** (*o, m, p*)\n  - $\\ce{C6H3X3}$: **3** (1,2,3; 1,2,4; 1,3,5)\n  - $\\ce{C6H3X2Y}$: **6**\n  - $\\ce{C6H3XYZ}$: **10**",
      "trap": "For $\\ce{C7H8O}$ (aromatic isomers): **5 total** — *o, m, p*-cresols (3) + benzyl alcohol (1) + anisole (1)."
    },
    {
      "id": "chem-20-098",
      "type": "problem",
      "subtopic": "20.6",
      "pyq": "JEE Main 5 Apr 2024 S1",
      "q": "Arrange **n-pentane, ethyl propyl ether, pentan-3-one, and pentan-2-ol** in increasing order of boiling point.",
      "a": "All have comparable molar masses ($\\sim 72\\text{–}88\\text{ g mol}^{-1}$), so intermolecular forces decide:\n1. **n-Pentane:** Weak London dispersion forces only $\\Rightarrow$ lowest bp.\n2. **Ethyl propyl ether:** Weak dipole–dipole.\n3. **Pentan-3-one:** Stronger carbonyl dipole–dipole.\n4. **Pentan-2-ol:** Intermolecular **H-bonding** $\\Rightarrow$ highest bp.\n\n$$\\text{n-Pentane} < \\text{Ethyl propyl ether} < \\text{Pentan-3-one} < \\text{Pentan-2-ol}$$",
      "trap": "For comparable molar mass: **Carboxylic acid (dimer H-bond) > Alcohol (H-bond) > Aldehyde/Ketone > Ether > Alkane**."
    },
    {
      "id": "chem-20-099",
      "type": "problem",
      "subtopic": "20.6",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "Which of the following exhibit **hydrogen bonding** (intermolecular or intramolecular): $\\ce{CH3OH}$, $\\ce{H2O}$, **2-nitrophenol**, $\\ce{HF}$, $\\ce{NH3}$, $\\ce{CH4}$, $\\ce{H2S}$?",
      "a": "**5 molecules exhibit H-bonding:** $\\ce{CH3OH}$, $\\ce{H2O}$, **2-nitrophenol** (intramolecular H-bond), $\\ce{HF}$, and $\\ce{NH3}$.\n\n- $\\ce{CH4}$ and $\\ce{H2S}$ do NOT form significant H-bonds (C and S are not sufficiently electronegative/small).",
      "trap": "**2-Nitrophenol (*o*-nitrophenol)** has **intramolecular** H-bonding $\\Rightarrow$ LOWER boiling point and **steam-volatile**, unlike *p*-nitrophenol (intermolecular H-bonding, higher bp, non-steam-volatile)."
    },
    {
      "id": "chem-20-100",
      "type": "concept",
      "subtopic": "20.6",
      "q": "How does **chain branching** affect boiling point and melting point of isomeric alkanes (e.g., *n*-pentane vs neopentane)?",
      "a": "- **Boiling point DECREASES** with branching (*n*-pentane $36^\\circ\\text{C} >$ isopentane $28^\\circ\\text{C} >$ neopentane $9.5^\\circ\\text{C}$) because spherical shape reduces surface area and van der Waals forces.\n- **Melting point INCREASES** for highly symmetrical branched isomers (neopentane $-16.5^\\circ\\text{C} \\gg$ isopentane $-160^\\circ\\text{C}$) because spheres pack tightly in a crystal lattice!",
      "trap": "Same symmetry rule explains why ***p*-dichlorobenzene** has a MUCH higher melting point than *o*- and *m*-dichlorobenzene, even though its boiling point is similar!"
    },
    {
      "id": "chem-20-101",
      "type": "concept",
      "subtopic": "20.6",
      "q": "What is **ring-chain isomerism**? Give the DBE and two classic examples.",
      "a": "Open-chain and cyclic compounds with the same molecular formula:\n- **DBE = 1** ($\\ce{C_nH_{2n}}$): Alkenes $\\leftrightarrow$ Cycloalkanes (e.g., propene & cyclopropane).\n- **DBE = 2** ($\\ce{C_nH_{2n-2}}$): Alkynes / dienes $\\leftrightarrow$ Cycloalkenes / bicycloalkanes (e.g., but-1-yne & cyclobutene).",
      "trap": "When a question asks for ALL isomers of $\\ce{C4H8}$, don't forget **cyclobutane** and **methylcyclopropane** (2 cyclic + 4 alkenes including *cis/trans* = 6 total)!"
    },
    {
      "id": "chem-20-102",
      "type": "problem",
      "subtopic": "20.6",
      "q": "Explain why **1,2-dichloroethene (*cis*)** has a higher boiling point than ***trans*-1,2-dichloroethene**, whereas ***trans*** has a higher melting point.",
      "a": "- ***cis*-1,2-dichloroethene:** Net dipole moment $\\mu \\neq 0$ $\\Rightarrow$ stronger dipole–dipole attraction $\\Rightarrow$ **higher bp** ($60^\\circ\\text{C}$ vs $48^\\circ\\text{C}$).\n- ***trans*-1,2-dichloroethene:** $\\mu = 0$, but higher **molecular symmetry** allows tighter crystal packing $\\Rightarrow$ **higher mp** ($-50^\\circ\\text{C}$ vs $-80^\\circ\\text{C}$).",
      "trap": "Exception: For *cis/trans*-but-2-ene, *cis* has slightly higher bp ($3.7^\\circ\\text{C}$ vs $0.9^\\circ\\text{C}$) and *trans* has higher mp ($-105^\\circ\\text{C}$ vs $-139^\\circ\\text{C}$)."
    },
    {
      "id": "chem-20-103",
      "type": "concept",
      "subtopic": "20.7",
      "q": "State the **Cahn–Ingold–Prelog (CIP) priority rules** for assigning **$E/Z$** and **$R/S$** configurations.",
      "a": "1. Compare **atomic number ($Z$)** of atoms directly attached to the stereocentre/double bond: $\\ce{I > Br > Cl > S > F > O > N > C > D > H}$ (higher mass wins for isotopes: $\\ce{T > D > H}$).\n2. On a tie, move outward atom-by-atom to the **first point of difference** (compare the highest-$Z$ list first).\n3. **Multiple bonds** are treated as duplicate/triplicate single-bonded phantom atoms: $\\ce{-CH=O}$ counts as C bonded to $(O, O, H)$; $\\ce{-C#N}$ as C bonded to $(N, N, N)$.\n4. **$Z$ (Zusammen):** Higher-priority groups on **same side**; **$E$ (Entgegen):** on **opposite sides**.",
      "trap": "$\\ce{-CH2Cl}$ beats $\\ce{-C(CH3)3}$! Compare the single highest-$Z$ atom attached to the carbon first: $(Cl, H, H)$ beats $(C, C, C)$ because $Z(\\text{Cl})=17 > Z(\\text{C})=6$."
    },
    {
      "id": "chem-20-104",
      "type": "formula",
      "subtopic": "20.7",
      "q": "How do you assign **$R/S$** on a **Fischer projection** quickly without 3D mental rotation?",
      "a": "Assign CIP priorities $1 > 2 > 3 > 4$ and trace $1 \\to 2 \\to 3$:\n- **Priority 4 on VERTICAL line** (top or bottom): Clockwise = **$R$**, Anticlockwise = **$S$**.\n- **Priority 4 on HORIZONTAL line** (left or right): **REVERSE**! Clockwise = **$S$**, Anticlockwise = **$R$**.\n\n**Fischer manipulation rules:**\n- **1 swap** (odd swaps) $\\Rightarrow$ **inverts** configuration ($R \\leftrightarrow S$).\n- **2 swaps** (even swaps) or **$180^\\circ$ in-plane rotation** $\\Rightarrow$ **retains** configuration ($90^\\circ$ rotation inverts!).",
      "trap": "NEVER lift a Fischer projection out of the plane or rotate it by $90^\\circ$ — only $180^\\circ$ in-plane rotation preserves configuration!"
    },
    {
      "id": "chem-20-105",
      "type": "concept",
      "subtopic": "20.7",
      "q": "Distinguish **enantiomers, diastereomers, meso compounds, and racemic mixtures**.",
      "a": "- **Enantiomers:** Non-superimposable mirror images; identical physical properties (mp, bp, solubility) except sign of optical rotation ($+ / -$).\n- **Diastereomers:** Stereoisomers that are **NOT mirror images** (includes *cis/trans* and non-mirror chiral pairs); **different** mp, bp, solubility $\\Rightarrow$ separable by fractional crystallisation/distillation.\n- **Meso compound:** Contains $\\ge 2$ chiral centres YET is **achiral (optically inactive)** due to an internal plane of symmetry (POS) or centre of symmetry (COS) (**internal compensation**).\n- **Racemic mixture ($\\pm$ or $dl$):** Equimolar ($50:50$) mix of enantiomers; optically inactive by **external compensation**.",
      "trap": "Can a molecule be **chiral without any chiral carbon**? YES! Unsymmetrical **allenes** ($\\ce{abC=C=Cab}$), **spiro compounds**, and ortho-substituted **biphenyls** (atropisomers) are optically active!"
    },
    {
      "id": "chem-20-106",
      "type": "formula",
      "subtopic": "20.7",
      "q": "Write the exact formulas for counting **optical isomers (active + meso)** for molecules with $n$ chiral centres.",
      "a": "1. **Unsymmetrical molecule** ($n$ chiral centres): $\\text{Active} = 2^n$, $\\text{Meso} = 0$, $\\text{Total} = 2^n$.\n2. **Symmetrical molecule, EVEN $n$:**\n$$\\text{Active} = 2^{n-1},\\quad \\text{Meso} = 2^{\\frac{n}{2}-1},\\quad \\text{Total} = 2^{n-1} + 2^{\\frac{n}{2}-1}$$\n3. **Symmetrical molecule, ODD $n$:**\n$$\\text{Total} = 2^{n-1},\\quad \\text{Meso} = 2^{\\frac{n-1}{2}},\\quad \\text{Active} = 2^{n-1} - 2^{\\frac{n-1}{2}}$$",
      "trap": "Check with classic benchmarks: **Tartaric acid** (sym, $n=2$) $\\to 2\\text{ active} + 1\\text{ meso} = 3$. **Trihydroxyglutaric acid** (sym, $n=3$) $\\to 2\\text{ active} + 2\\text{ meso} = 4$ (C3 is pseudoasymmetric!)."
    },
    {
      "id": "chem-20-107",
      "type": "problem",
      "subtopic": "20.7",
      "q": "Find the number of optically active isomers, meso isomers, and total stereoisomers of: (a) **2,3-dichlorobutane**, (b) **2,3,4,5-tetrahydroxyhexanedioic acid**, and (c) **2,3-dichloropentane**.",
      "a": "(a) **2,3-Dichlorobutane** (symmetrical, even $n = 2$): $\\text{Active} = 2^1 = 2$, $\\text{Meso} = 2^0 = 1$, $\\text{Total} = \\mathbf{3}$.\n(b) **2,3,4,5-Tetrahydroxyhexanedioic acid** (symmetrical, even $n = 4$): $\\text{Active} = 2^3 = 8$, $\\text{Meso} = 2^{2-1} = 2$, $\\text{Total} = \\mathbf{10}$.\n(c) **2,3-Dichloropentane** (unsymmetrical, $n = 2$): $\\text{Active} = 2^2 = 4$, $\\text{Meso} = 0$, $\\text{Total} = \\mathbf{4}$.",
      "trap": "Always check symmetry FIRST — one extra $\\ce{-CH2-}$ turns 2,3-dichlorobutane (3 isomers) into 2,3-dichloropentane (4 isomers)!"
    },
    {
      "id": "chem-20-108",
      "type": "formula",
      "subtopic": "20.7",
      "q": "Write the formulas for counting **geometrical isomers (GI)** in a polyene with $n$ stereogenic double bonds.",
      "a": "- **Unsymmetrical polyene** (different ends): $\\text{GI} = 2^n$.\n- **Symmetrical polyene** (identical ends):\n  - **Even $n$:** $\\text{GI} = 2^{n-1} + 2^{\\frac{n}{2}-1}$\n  - **Odd $n$:** $\\text{GI} = 2^{n-1} + 2^{\\frac{n-1}{2}}$\n\n*Example:* Hexa-2,4-diene (sym, $n=2$): $2^1 + 2^0 = \\mathbf{3}$ (*E,E*; *Z,Z*; *E,Z* = *Z,E*).",
      "trap": "A double bond shows GI only if **both** carbons carry two different groups ($a \\neq b$ and $c \\neq d$). Cycloalkenes show GI only for **ring size $\\ge 8$** (cyclooctene is the smallest stable *trans*-cycloalkene)!"
    },
    {
      "id": "chem-20-109",
      "type": "concept",
      "subtopic": "20.7",
      "q": "Compare the **conformational stability of *n*-butane** (C2–C3 rotation) with the **Gauche Effect** exception in **ethylene glycol** ($\\ce{HOCH2CH2OH}$).",
      "a": "- ***n*-Butane stability order:**\n$$\\text{Anti } (180^\\circ,\\;0\\text{ kJ/mol}) > \\text{Gauche } (60^\\circ,\\;3.8) > \\text{Eclipsed } (120^\\circ,\\;16) > \\text{Fully eclipsed } (0^\\circ,\\;19)$$\n- **Gauche Effect Exception:** In **ethylene glycol** ($\\ce{HOCH2CH2OH}$), **2-fluoroethanol**, and **1,2-difluoroethane**, the **GAUCHE ($60^\\circ$)** conformer is MORE stable than Anti due to **intramolecular H-bonding** (or $\\sigma_{\\ce{C-H}} \\to \\sigma^*_{\\ce{C-F}}$ hyperconjugation).",
      "trap": "At room temperature, *n*-butane exists as a rapid equilibrium (~70% Anti, ~30% Gauche) because the barrier ($19\\text{ kJ/mol}$) is small.",
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 420 150\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"n-Butane Conformational Potential Energy Profile\">\n  <line x1=\"40\" y1=\"125\" x2=\"395\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"1.4\"/>\n  <line x1=\"40\" y1=\"125\" x2=\"40\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/>\n  <text x=\"16\" y=\"72\" text-anchor=\"middle\" font-size=\"10\" fill=\"currentColor\" transform=\"rotate(-90 16 72)\">PE (kJ/mol)</text>\n  <path d=\"M48,28 C68,28 84,96 106,96 C128,96 144,52 164,52 C184,52 200,115 220,115 C240,115 256,52 276,52 C296,52 312,96 334,96 C356,96 372,28 390,28\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.4\"/>\n  <circle cx=\"48\" cy=\"28\" r=\"3.5\" fill=\"#ef4444\"/>\n  <circle cx=\"106\" cy=\"96\" r=\"3.5\" fill=\"#10b981\"/>\n  <circle cx=\"164\" cy=\"52\" r=\"3.5\" fill=\"#f59e0b\"/>\n  <circle cx=\"220\" cy=\"115\" r=\"4\" fill=\"#10b981\"/>\n  <circle cx=\"334\" cy=\"96\" r=\"3.5\" fill=\"#10b981\"/>\n  <text x=\"58\" y=\"22\" font-size=\"9.5\" font-weight=\"700\" fill=\"#ef4444\">Fully Eclipsed (19)</text>\n  <text x=\"106\" y=\"112\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#10b981\">Gauche (3.8)</text>\n  <text x=\"164\" y=\"43\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#f59e0b\">Eclipsed (16)</text>\n  <text x=\"220\" y=\"138\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">Anti (180°, 0 kJ)</text>\n  <text x=\"48\" y=\"138\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">0°</text>\n  <text x=\"106\" y=\"138\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">60°</text>\n  <text x=\"334\" y=\"138\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">300°</text>\n  <text x=\"388\" y=\"138\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">360°</text>\n</svg>"
    },
    {
      "id": "chem-20-110",
      "type": "concept",
      "subtopic": "20.7",
      "q": "Rank the **conformations of cyclohexane** by stability and explain the **equatorial preference** of bulky substituents.",
      "a": "**Stability order:**\n$$\\text{Chair } (0\\text{ kJ/mol}) > \\text{Twist-boat } (23) > \\text{Boat } (29) > \\text{Half-chair } (45)$$\n\n- On **ring flip**, every **axial** bond becomes **equatorial** (and vice versa), while **up stays up** and **down stays down**.\n- Bulky groups (especially *tert*-butyl) strongly prefer **equatorial** positions to avoid severe **1,3-diaxial steric repulsion** (locking the ring in $>99.9\\%$ equatorial chair!).",
      "trap": "In **1,2-disubstituted cyclohexane**: *trans* can be (e,e) $\\Rightarrow$ **trans > cis**! In **1,3-disubstituted**: *cis* can be (e,e) $\\Rightarrow$ **cis > trans**! In **1,4-disubstituted**: *trans* can be (e,e) $\\Rightarrow$ **trans > cis**!",
      "diagramSvg": "<svg viewBox=\"0 0 430 135\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cyclohexane Chair Flip Axial vs Equatorial\">\n  <polyline points=\"35,75 70,52 122,64 157,42 122,88 70,76 35,75\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <line x1=\"157\" y1=\"42\" x2=\"157\" y2=\"16\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n  <circle cx=\"157\" cy=\"14\" r=\"5\" fill=\"#ef4444\"/>\n  <text x=\"167\" y=\"18\" font-size=\"10\" font-weight=\"700\" fill=\"#ef4444\">t-Bu (Axial)</text>\n  <text x=\"95\" y=\"114\" text-anchor=\"middle\" font-size=\"10\" fill=\"#ef4444\">1,3-diaxial clash (Unstable)</text>\n\n  <text x=\"205\" y=\"68\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#f59e0b\">⇌</text>\n  <text x=\"205\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Ring Flip</text>\n\n  <polyline points=\"250,42 285,64 337,52 372,75 337,76 285,88 250,42\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n  <line x1=\"372\" y1=\"75\" x2=\"396\" y2=\"85\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <circle cx=\"398\" cy=\"86\" r=\"5\" fill=\"#10b981\"/>\n  <text x=\"360\" y=\"104\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">t-Bu (Equatorial)</text>\n  <text x=\"320\" y=\"122\" text-anchor=\"middle\" font-size=\"10\" fill=\"#10b981\">&gt;99.9% at room temp</text>\n</svg>"
    },
    {
      "id": "chem-20-111",
      "type": "trap",
      "subtopic": "20.7",
      "q": "Why are chiral tertiary amines ($\\ce{R1R2R3N}$) normally **NOT optically resolvable** at room temperature, and what are the 3 JEE exceptions?",
      "a": "Tertiary amines undergo rapid **pyramidal (umbrella) inversion** through a planar $sp^2$ transition state (barrier $\\approx 25\\text{ kJ/mol}$), interconverting $R \\rightleftharpoons S$ millions of times per second.\n\n**3 Resolvable Exceptions:**\n1. **Quaternary ammonium salts** ($\\ce{R1R2R3R4N+ X-}$) — no lone pair, cannot invert.\n2. **Bridged bicyclic amines** (e.g., Tröger's base) — rigid cage prevents flattening.\n3. **Aziridines** (3-membered ring) and **phosphines ($\\ce{R1R2R3P}$)** — high inversion barrier.",
      "trap": "Don't mark $\\ce{N(CH3)(C2H5)(C3H7)}$ as optically resolvable at room temp — it is a classic JEE stereochemistry trap!"
    },
    {
      "id": "chem-20-112",
      "type": "formula",
      "subtopic": "20.7",
      "q": "Write the formulas for **Specific Rotation ($[\\alpha]$)** and **Enantiomeric Excess (% ee / Optical Purity)**.",
      "a": "$$[\\alpha]^T_\\lambda = \\frac{\\alpha_{\\text{obs}}}{l \\times c}$$\nwhere $l$ = path length in **dm** ($1\\text{ dm} = 10\\text{ cm}$), $c$ = concentration in **$\\text{g mL}^{-1}$**.\n\n$$\\text{\\% ee} = \\frac{[\\alpha]_{\\text{mix}}}{[\\alpha]_{\\text{pure}}} \\times 100 = |\\%R - \\%S|$$\n- Major enantiomer $\\% = 50 + \\frac{\\text{\\% ee}}{2}$; Minor $\\% = 50 - \\frac{\\text{\\% ee}}{2}$.",
      "trap": "Watch the units of $l$! Always convert cm to **decimetres** ($l_{\\text{dm}} = l_{\\text{cm}}/10$)."
    },
    {
      "id": "chem-20-113",
      "type": "problem",
      "subtopic": "20.7",
      "q": "A pure $(+)$-enantiomer has specific rotation $+40^\\circ$. A mixture of $(+)$ and $(-)$ enantiomers shows specific rotation $+24^\\circ$. Calculate the **% ee** and the exact percentage of each enantiomer.",
      "a": "1. $\\text{\\% ee} = \\frac{24}{40} \\times 100 = \\mathbf{60\\%}$ excess of $(+)$.\n2. $\\%(+) = 50 + \\frac{60}{2} = \\mathbf{80\\%}$.\n3. $\\%(-) = 50 - \\frac{60}{2} = \\mathbf{20\\%}$.\n\nCheck: $80\\% - 20\\% = 60\\%$ ee, and $0.80(+40^\\circ) + 0.20(-40^\\circ) = +24^\\circ$.",
      "trap": "60% ee does NOT mean 60% major + 40% minor — it means 60% pure major + 40% racemic ($20+20$) = **80% major + 20% minor**!"
    },
    {
      "id": "chem-20-114",
      "type": "concept",
      "subtopic": "20.7",
      "q": "When does a **biphenyl** show optical isomerism (**atropisomerism**)?",
      "a": "Biphenyls show optical activity when BOTH conditions hold:\n1. **Bulky *ortho* substituents** (e.g., $\\ce{-NO2, -COOH, -Br, -I, -SO3H}$) restrict free rotation around the central C–C bond so the two rings stay **perpendicular**.\n2. **Each ring individually is unsymmetrically substituted** (i.e., the two *ortho* groups on ring 1 differ: $a \\neq b$, AND on ring 2: $c \\neq d$, so there is no plane of symmetry).",
      "trap": "Small *ortho* groups like $\\ce{-H}$ and $\\ce{-F}$ allow free rotation at room temperature $\\Rightarrow$ NOT resolvable!"
    },
    {
      "id": "chem-20-115",
      "type": "problem",
      "subtopic": "20.7",
      "q": "Assign **$E$ or $Z$** to $\\ce{CH3(Cl)C=C(Br)CH2CH3}$ and identify the stereochemical relationship between $(2R,3R)$-tartaric acid and $(2R,3S)$-tartaric acid.",
      "a": "1. **Alkene $\\ce{CH3(Cl)C=C(Br)CH2CH3}$:**\n   - Left C: $\\ce{-Cl}$ ($Z=17$, #1) $> \\ce{-CH3}$ ($Z=6$, #2).\n   - Right C: $\\ce{-Br}$ ($Z=35$, #1) $> \\ce{-CH2CH3}$ ($Z=6$, #2).\n   - If $\\ce{-Cl}$ and $\\ce{-Br}$ are on the **same side $\\Rightarrow Z$**; on **opposite sides $\\Rightarrow E$**.\n2. **$(2R,3R)$ vs $(2R,3S)$-tartaric acid:** One centre is identical ($2R$) and one is inverted ($3R \\to 3S$) $\\Rightarrow$ **Diastereomers** ($(2R,3S)$ is the meso form).",
      "trap": "Enantiomers invert **ALL** chiral centres ($2R,3R \\leftrightarrow 2S,3S$); inverting only SOME centres always produces **diastereomers**."
    }
  ]
});
