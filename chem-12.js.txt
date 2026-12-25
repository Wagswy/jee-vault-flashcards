window.JEE_REGISTER_CHAPTER({
  "id": "chem-12",
  "subject": "Chemistry",
  "name": "Periodicity & Classification of Elements",
  "class": "11",
  "section": "Inorganic Chemistry",
  "priority": "High",
  "weightage": 5.4,
  "books": "NCERT (Line-by-Line!) -> V.K. Jaiswal -> PYQs",
  "strategy": "High-accuracy Inorganic chapter (~1.2 Q/paper in 2024-2026); master every NCERT exception in IE1/IE2, Electron Gain Enthalpy, Ga<Al radii, and the 4 oxide types!",
  "cards": [
    {
      "id": "chem-12-001",
      "type": "concept",
      "subtopic": "Genesis & Modern Periodic Law",
      "q": "State **Moseley's Law** and explain how it established the Modern Periodic Law.",
      "a": "Henry Moseley (1913) measured X-ray spectra of elements and found that a plot of $\\sqrt{\\nu}$ (square root of X-ray frequency) vs **atomic number ($Z$)** is a straight line:\n$$\\sqrt{\\nu} = a(Z - b)$$\nHence, physical and chemical properties of elements are periodic functions of their **atomic numbers**, NOT atomic weights.",
      "trap": "Plotting $\\sqrt{\\nu}$ vs atomic mass OR $\\nu$ vs $Z$ does NOT give a straight line — both were tested directly in JEE Main 2025!"
    },
    {
      "id": "chem-12-002",
      "type": "problem",
      "subtopic": "Genesis & Modern Periodic Law",
      "q": "**[JEE Main 23 Jan 2025 S2]** Evaluate two statements about X-ray spectra:\n- **Statement I:** A plot of $\\sqrt{\\nu}$ vs atomic mass is a straight line.\n- **Statement II:** A plot of $\\nu$ vs atomic number is a straight line.",
      "a": "**Both Statement I and Statement II are FALSE.**\n- By Moseley's law, $\\sqrt{\\nu} = a(Z - b)$.\n- Statement I is false because $\\sqrt{\\nu}$ is linear against **atomic number $Z$**, not atomic mass.\n- Statement II is false because $\\nu \\propto (Z - b)^2$ is parabolic, not linear.",
      "trap": "Read carefully whether the axis is $\\sqrt{\\nu}$ or $\\nu$, and $Z$ or atomic mass!"
    },
    {
      "id": "chem-12-003",
      "type": "problem",
      "subtopic": "Genesis & Modern Periodic Law",
      "q": "**[JEE Main 28 Jan 2025 S2]** Evaluate:\n- **Statement I:** According to Newlands' Law of Octaves, elements were arranged in increasing order of atomic number.\n- **Statement II:** Lothar Meyer plotted physical properties against atomic numbers.",
      "a": "**Both Statement I and Statement II are FALSE.**\n- Both Newlands (Law of Octaves, valid up to Ca) and Lothar Meyer (atomic volume curve) arranged/plotted elements by **atomic weight**, NOT atomic number.",
      "trap": "All pre-1913 classifications (Dobereiner, Newlands, Lothar Meyer, Mendeleev) used **atomic weight**; only Moseley introduced atomic number."
    },
    {
      "id": "chem-12-004",
      "type": "concept",
      "subtopic": "Genesis & Modern Periodic Law",
      "q": "What were **Mendeleev's** two famous predicted elements and his key **anomalous pairs**?",
      "a": "- **Predicted elements:** Eka-aluminium = **Gallium (Ga)**; Eka-silicon = **Germanium (Ge)**; Eka-boron = **Scandium (Sc)**.\n- **Anomalous pairs (higher atomic weight placed first):** $\\ce{Ar} (39.9) \\to \\ce{K} (39.1)$, $\\ce{Co} (58.9) \\to \\ce{Ni} (58.6)$, $\\ce{Te} (127.6) \\to \\ce{I} (126.9)$, $\\ce{Th} (232) \\to \\ce{Pa} (231)$.",
      "trap": "Eka-aluminium is Ga (NOT Ge), and Eka-silicon is Ge (NOT Ga)."
    },
    {
      "id": "chem-12-005",
      "type": "concept",
      "subtopic": "Modern Periodic Table Structure",
      "q": "State the **magic numbers** (number of elements per period) for Periods 1 to 7 and how period number relates to quantum numbers.",
      "a": "- **Period number** = highest principal quantum number ($n_{\\max}$) of the valence shell.\n- **Elements per period:** Period 1 = $2$, Period 2 = $8$, Period 3 = $8$, Period 4 = $18$, Period 5 = $18$, Period 6 = $32$, Period 7 = $32$ (complete up to $Z = 118$, $\\ce{Og}$).\n- General formula: $2\\left(\\frac{n+1}{2}\\right)^2$ for odd $n$, $2\\left(\\frac{n+2}{2}\\right)^2$ for even $n$.",
      "trap": "Number of elements in a period is $2 \\times$ (number of orbitals filled in that period), NOT equal to the number of orbitals!"
    },
    {
      "id": "chem-12-006",
      "type": "problem",
      "subtopic": "Modern Periodic Table Structure",
      "q": "**[JEE Main 24 Jan 2025 S1]** Which statements about the modern periodic table are **NOT true**?\n(A) Properties are a function of atomic weights.\n(B) Properties are a function of atomic numbers.\n(C) Elements with similar outer configurations lie in the same period.\n(D) Location reflects quantum numbers of the last filled orbital.\n(E) Number of elements in a period equals the number of atomic orbitals available in that energy level.",
      "a": "**(A), (C), and (E) are NOT true.**\n- (A) False: function of atomic numbers.\n- (C) False: similar outer configurations lie in the same **group**, not period.\n- (E) False: each orbital holds **2** electrons, so elements = $2 \\times$ (orbitals filled).",
      "trap": "Watch out for 'same period' vs 'same group' swaps in multi-statement JEE questions."
    },
    {
      "id": "chem-12-007",
      "type": "concept",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "Classify the **4 blocks ($s, p, d, f$)** with their general valence configurations, group numbers, and metallic/non-metallic composition.",
      "a": "- **$s$-block (Groups 1–2):** $ns^{1-2}$. Reactive metals (never found free in nature); form basic oxides.\n- **$p$-block (Groups 13–18):** $ns^2 np^{1-6}$. Contains **metals, metalloids, and non-metals**.\n- **$d$-block (Groups 3–12):** $(n-1)d^{1-10} ns^{0-2}$. **ALL are metals** (transition elements except Group 12: $\\ce{Zn, Cd, Hg}$).\n- **$f$-block (Group 3, Periods 6–7):** $(n-2)f^{1-14}(n-1)d^{0-1}ns^2$. Inner transition metals (Lanthanoids $Z=58$–$71$, Actinoids $Z=90$–$103$).",
      "trap": "The **$d$-block contains ONLY metals** (no non-metals!). Only $p$-block has both metals and non-metals."
    },
    {
      "id": "chem-12-008",
      "type": "problem",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "**[JEE Main 1 Feb 2024 S2]** Evaluate:\n- **Statement I:** Both metals and non-metals exist in $p$- and $d$-block elements.\n- **Statement II:** Non-metals have higher ionisation enthalpy and higher electronegativity than metals.",
      "a": "**Statement I is FALSE; Statement II is TRUE.**\n- $p$-block contains metals, metalloids, and non-metals, whereas **$d$-block consists exclusively of metals**.\n- Non-metals lie at the upper-right of the periodic table with higher $\\text{IE}_1$ and higher electronegativity.",
      "trap": "Do not be fooled by $\\ce{Hg}$ being liquid — it is still a metal!"
    },
    {
      "id": "chem-12-009",
      "type": "problem",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "**[JEE Main 27 Jan 2024 S1]** Evaluate:\n- **Statement I:** The $4f$ and $5f$ series are placed separately at the bottom of the periodic table to preserve the principle of classification.\n- **Statement II:** $s$-block elements can be found in pure form in nature.",
      "a": "**Statement I is TRUE; Statement II is FALSE.**\n- Separating $4f$/$5f$ keeps elements with similar properties in vertical columns and avoids an overly wide 32-column table.\n- $s$-block metals have very low $\\text{IE}$ and high reactivity, so they occur only in the **combined state**, never free.",
      "trap": "Direct NCERT Class 11 Ch. 3 line: 'Because of high reactivity they are never found pure in nature.'"
    },
    {
      "id": "chem-12-010",
      "type": "concept",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "Why are **$\\ce{La}$ ($Z=57$) and $\\ce{Ac}$ ($Z=89$)** placed in the **$d$-block**, and why is **$\\ce{He}$ ($1s^2$)** placed in **Group 18 ($p$-block)**?",
      "a": "- $\\ce{La}: [\\ce{Xe}]5d^1 6s^2$ and $\\ce{Ac}: [\\ce{Rn}]6d^1 7s^2$ — their differentiating electron enters a **$d$-orbital**, so both belong to **$d$-block (Group 3)**, NOT $f$-block.\n- $\\ce{He} (1s^2)$ has a completely filled valence shell and inert noble-gas properties, so it is placed with Group 18.",
      "trap": "Lanthanoids are $Z=58\\text{–}71$ ($\\ce{Ce}$ to $\\ce{Lu}$); Actinoids are $Z=90\\text{–}103$ ($\\ce{Th}$ to $\\ce{Lr}$)."
    },
    {
      "id": "chem-12-011",
      "type": "problem",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "**[NCERT Exemplar Ch. 3 Q5 & Q2]** (a) Write the ground-state electronic configuration of **Gadolinium ($\\ce{Gd}, Z=64$)**. (b) Which of $\\ce{Cm}(96), \\ce{Cf}(98), \\ce{U}(92), \\ce{Tb}(65)$ is NOT an actinoid?",
      "a": "(a) $\\ce{Gd} (Z=64) = [\\ce{Xe}]4f^7 5d^1 6s^2$ — after half-filled $4f^7$ at $\\ce{Eu} (Z=63)$, the 64th electron enters $5d$ to preserve half-filled $4f^7$ stability.\n(b) **Terbium ($\\ce{Tb}, Z=65$)** is a **lanthanoid** ($Z = 58\\text{–}71$), NOT an actinoid ($Z = 90\\text{–}103$).",
      "trap": "Remember the three lanthanoids with $5d^1$: $\\ce{Ce}(4f^1 5d^1 6s^2)$, $\\ce{Gd}(4f^7 5d^1 6s^2)$, $\\ce{Lu}(4f^{14} 5d^1 6s^2)$."
    },
    {
      "id": "chem-12-012",
      "type": "problem",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "**[JEE Main 27 Jan 2024 S2]** Find the total number of ions with a **noble gas configuration** among: $\\ce{Sr^{2+}}(Z=38)$, $\\ce{Cs^+}(55)$, $\\ce{La^{2+}}(57)$, $\\ce{Pb^{2+}}(82)$, $\\ce{Yb^{2+}}(70)$, $\\ce{Fe^{2+}}(26)$.",
      "a": "**Answer: $2$** ($\\ce{Sr^{2+}}$ and $\\ce{Cs^+}$).\n- $\\ce{Sr^{2+}} = [\\ce{Kr}]$ (36 $e^-$) ✓\n- $\\ce{Cs^+} = [\\ce{Xe}]$ (54 $e^-$) ✓\n- $\\ce{La^{2+}} = [\\ce{Xe}]5d^1$ ✗\n- $\\ce{Pb^{2+}} = [\\ce{Xe}]4f^{14}5d^{10}6s^2$ ✗\n- $\\ce{Yb^{2+}} = [\\ce{Xe}]4f^{14}$ ✗\n- $\\ce{Fe^{2+}} = [\\ce{Ar}]3d^6$ ✗",
      "trap": "$\\ce{Yb^{2+}}$ has a filled $4f^{14}$ subshell, NOT a noble-gas configuration ($ns^2np^6$)!"
    },
    {
      "id": "chem-12-013",
      "type": "problem",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "**[JEE Main 23 Jan 2025 S1]** Which element does **NOT** belong to the same period as the other three: **Palladium ($\\ce{Pd}$), Platinum ($\\ce{Pt}$), Osmium ($\\ce{Os}$), Iridium ($\\ce{Ir}$)**?",
      "a": "**Palladium ($\\ce{Pd}, Z=46$)**.\n- $\\ce{Pd}$ is in **Period 5** ($4d$ series, $[\\ce{Kr}]4d^{10}5s^0$).\n- $\\ce{Os} (76)$, $\\ce{Ir} (77)$, and $\\ce{Pt} (78)$ are all in **Period 6** ($5d$ series).",
      "trap": "Know the $4d$ vs $5d$ triad: $\\ce{Ru, Rh, Pd}$ (Period 5) vs $\\ce{Os, Ir, Pt}$ (Period 6)."
    },
    {
      "id": "chem-12-014",
      "type": "formula",
      "subtopic": "IUPAC Nomenclature (Z > 100)",
      "q": "State the **IUPAC systematic naming roots** for digits $0\\text{–}9$ and the two **elision rules** for elements with $Z > 100$.",
      "a": "- **Roots:** $0=\\text{nil}$, $1=\\text{un}$, $2=\\text{bi}$, $3=\\text{tri}$, $4=\\text{quad}$, $5=\\text{pent}$, $6=\\text{hex}$, $7=\\text{sept}$, $8=\\text{oct}$, $9=\\text{enn}$ + suffix **-ium**.\n- **Elision Rules:**\n  1. Drop final **'i'** of *bi*/*tri* before *ium* ($\\text{bi+ium} = \\text{bium}$, $\\text{tri+ium} = \\text{trium}$).\n  2. Drop final **'n'** of *enn* before *nil* ($\\text{enn+nil} = \\text{ennil}$, e.g., $Z=190$ = Unennilium).\n- **Group shortcut for $Z = 104\\text{–}118$:** Group number = **last two digits of $Z$** (e.g., $Z=115 \\Rightarrow$ Group 15).",
      "trap": "For $Z=101\\text{–}103$ ($\\ce{Md, No, Lr}$), all belong to **Group 3** ($5f$ actinoids), NOT Groups 1–3!"
    },
    {
      "id": "chem-12-015",
      "type": "problem",
      "subtopic": "IUPAC Nomenclature (Z > 100)",
      "q": "**[JEE Main 30 Jan 2024]** If the IUPAC systematic name of an element is **Unununnium**, it belongs to the $n^{\\text{th}}$ group of the periodic table. Find $n$.",
      "a": "**$n = 11$.**\n- Un ($1$) + un ($1$) + unn ($1$) + ium $\\Rightarrow Z = 111$ (Roentgenium, $\\ce{Rg}$).\n- For $Z = 104\\text{–}118$, Group number = $Z - 100 = 111 - 100 = \\mathbf{11}$ (Coinage metal group: $\\ce{Cu, Ag, Au, Rg}$).",
      "trap": "Do not confuse Unununnium ($111$, Group 11) with Ununbium ($112$, Group 12)."
    },
    {
      "id": "chem-12-016",
      "type": "problem",
      "subtopic": "IUPAC Nomenclature (Z > 100)",
      "q": "**[JEE Main 3 Apr 2025 S2]** Match the Period-7 $p$-block elements **Mc, Lv, Ts, Og** with their chemical families: Pnictogen, Chalcogen, Halogen, Noble gas.",
      "a": "- **$\\ce{Mc}$ ($Z=115$, Moscovium)** $\\to$ Group 15 = **Pnictogen**\n- **$\\ce{Lv}$ ($Z=116$, Livermorium)** $\\to$ Group 16 = **Chalcogen**\n- **$\\ce{Ts}$ ($Z=117$, Tennessine)** $\\to$ Group 17 = **Halogen**\n- **$\\ce{Og}$ ($Z=118$, Oganesson)** $\\to$ Group 18 = **Noble gas**",
      "trap": "Memorise $113\\text{–}118$: **Nh (113), Fl (114), Mc (115), Lv (116), Ts (117), Og (118)**."
    },
    {
      "id": "chem-12-017",
      "type": "problem",
      "subtopic": "IUPAC Nomenclature (Z > 100)",
      "q": "**[NCERT Exemplar Ch. 3 Q26]** Predict the **IUPAC name, symbol, period, group, outer configuration, and oxide formula** of the undiscovered element with **$Z = 119$**.",
      "a": "- **IUPAC Name & Symbol:** **Ununennium (Uue)**.\n- After $\\ce{Og}$ ($Z=118$, $[\\ce{Rn}]5f^{14}6d^{10}7s^27p^6$), the 119th electron enters **$8s^1$**.\n- **Period:** $8$ | **Group:** $1$ (Alkali metal) | **Valency:** $1$.\n- **General oxide formula:** **$\\ce{M2O}$**.",
      "trap": "Element $Z = 120$ (Unbinilium, Ubn) would be $8s^2$ (Group 2, oxide $\\ce{MO}$)."
    },
    {
      "id": "chem-12-018",
      "type": "problem",
      "subtopic": "Blocks & Electronic Configurations",
      "q": "**[JEE Main 4 Apr 2026 S1]** A monoatomic anion $\\ce{A^-}$ has **45 neutrons** and **36 electrons**. Determine the **atomic mass, group number, and physical state** at room temperature of element $\\ce{A}$.",
      "a": "- Electrons in $\\ce{A^-} = 36 \\implies$ electrons in neutral $\\ce{A} = Z = 36 - 1 = \\mathbf{35}$ (Bromine, $\\ce{Br}$).\n- **Atomic mass** $= Z + N = 35 + 45 = \\mathbf{80}$.\n- **Group:** $17$ (Halogen).\n- **Physical state at room temperature:** **Liquid** ($\\ce{Br2}$ and $\\ce{Hg}$ are the only two liquid elements at $25\\,^\\circ\\text{C}$).",
      "trap": "Don't add neutrons to 36 (electrons of anion) — always recover $Z$ for the neutral atom first!"
    },
    {
      "id": "chem-12-019",
      "type": "formula",
      "subtopic": "Slater's Rule & Shielding",
      "q": "State **Slater's Rules** for computing screening constant $\\sigma$ and effective nuclear charge $Z_{\\text{eff}} = Z - \\sigma$.",
      "a": "Group orbitals as: $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)(4f)\\dots$\n- **For an $ns$ or $np$ electron:**\n  - Same group: $0.35$ each ($0.30$ for $1s$)\n  - $(n-1)$ shell: $0.85$ each\n  - $(n-2)$ or deeper shells: $1.00$ each\n- **For an $nd$ or $nf$ electron:**\n  - Same group: $0.35$ each\n  - All groups to the left: $1.00$ each\n- **Screening power order (same shell):** $s > p > d > f$.",
      "trap": "Across a period, $Z$ rises by $+1$ while $\\sigma$ rises by only $+0.35$, so $Z_{\\text{eff}}$ increases by **$+0.65$ per step**!"
    },
    {
      "id": "chem-12-020",
      "type": "problem",
      "subtopic": "Slater's Rule & Shielding",
      "q": "**[JEE Practice]** Calculate $Z_{\\text{eff}}$ using Slater's rules for (a) a **$2p$ electron of $\\ce{N}$ ($Z=7$)** and (b) a **$4s$ electron vs $3d$ electron of $\\ce{Zn}$ ($Z=30$)**.",
      "a": "(a) **$\\ce{N}$ ($1s^2)(2s^2 2p^3$):**\n$$\\sigma = 4(0.35) + 2(0.85) = 1.40 + 1.70 = 3.10 \\implies Z_{\\text{eff}} = 7 - 3.10 = \\mathbf{3.90}$$\n(b) **$\\ce{Zn}$ $(1s^2)(2s^2 2p^6)(3s^2 3p^6)(3d^{10})(4s^2)$:**\n- For $4s$: $\\sigma = 1(0.35) + 18(0.85) + 10(1.00) = 25.65 \\implies Z_{\\text{eff}}(4s) = 30 - 25.65 = \\mathbf{4.35}$.\n- For $3d$: $\\sigma = 9(0.35) + 18(1.00) = 21.15 \\implies Z_{\\text{eff}}(3d) = 30 - 21.15 = \\mathbf{8.85}$.",
      "trap": "Notice why $4s$ electrons are removed BEFORE $3d$ on ionisation: $Z_{\\text{eff}}(4s) = 4.35 \\ll Z_{\\text{eff}}(3d) = 8.85$!"
    },
    {
      "id": "chem-12-021",
      "type": "concept",
      "subtopic": "Atomic & Ionic Radii",
      "q": "Compare the magnitudes of **van der Waals, Metallic, and Covalent radii** for the same element, and state the Period-2 noble gas trap.",
      "a": "$$r_{\\text{van der Waals}} > r_{\\text{metallic}} > r_{\\text{covalent}}$$\n- Covalent radius involves orbital overlap (shortest); metallic involves crystal packing; van der Waals involves non-bonded touching atoms (largest).\n- **Noble gas jump:** Monoatomic noble gases only have **van der Waals radii**, so $r(\\ce{Ne}) = 160\\text{ pm} \\gg r(\\ce{F}) = 72\\text{ pm}$ (and $r(\\ce{Ne}) > r(\\ce{Li}) = 152\\text{ pm}$!).",
      "trap": "In any period, the **noble gas** has the largest van der Waals radius, while the **alkali metal** has the largest covalent/metallic radius and the **halogen** has the smallest."
    },
    {
      "id": "chem-12-022",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 5 Apr 2026 S2]** The covalent radii of atoms $\\ce{A}$ and $\\ce{B}$ are $r_A$ and $r_B$, respectively. What are the **covalent bond length** and the **total length** of the diatomic molecule $\\ce{AB}$?",
      "a": "- **Covalent bond length** (internuclear distance) $= \\mathbf{r_A + r_B}$.\n- **Total end-to-end length** of molecule $\\ce{AB}$ $= r_A + (r_A + r_B) + r_B = \\mathbf{2(r_A + r_B)}$.",
      "trap": "Don't confuse internuclear bond distance ($r_A + r_B$) with total outer-edge-to-outer-edge length ($2r_A + 2r_B$)!"
    },
    {
      "id": "chem-12-023",
      "type": "concept",
      "subtopic": "Atomic & Ionic Radii",
      "q": "State the **Isoelectronic Species Radius Rule** and write the complete 10-$e^-$ and 18-$e^-$ radius orders.",
      "a": "For isoelectronic species (same number of electrons), ionic radius is **inversely proportional to nuclear charge $Z$** (higher $Z/e$ ratio $\\implies$ stronger pull $\\implies$ smaller ion):\n- **10-$e^-$ series:** $\\ce{Al^{3+}} < \\ce{Mg^{2+}} < \\ce{Na^+} < \\ce{F^-} < \\ce{O^{2-}} < \\ce{N^{3-}}$\n- **18-$e^-$ series:** $\\ce{Sc^{3+}} < \\ce{Ca^{2+}} < \\ce{K^+} < \\ce{Cl^-} < \\ce{S^{2-}} < \\ce{P^{3-}}$",
      "trap": "For the same element: **$r(\\text{anion}) > r(\\text{neutral atom}) > r(\\text{cation})$**, e.g., $\\ce{H^-} > \\ce{H} > \\ce{H^+}$ and $\\ce{I^-} > \\ce{I} > \\ce{I^+}$."
    },
    {
      "id": "chem-12-024",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 5 Apr 2024 S1]** Which statements about $\\ce{O^{2-}}, \\ce{F^-}, \\ce{Na^+}, \\ce{Mg^{2+}}$ are correct?\n(A) All are isoelectronic  (B) All have the same nuclear charge  (C) $\\ce{O^{2-}}$ has the largest ionic radius  (D) $\\ce{Mg^{2+}}$ has the smallest ionic radius.",
      "a": "**(A), (C), and (D) only.**\n- All four have $10$ electrons (isoelectronic), with $Z = 8, 9, 11, 12$ respectively (different nuclear charges, so B is false).\n- Lowest $Z$ ($\\ce{O^{2-}}, Z=8$) is largest; highest $Z$ ($\\ce{Mg^{2+}}, Z=12$) is smallest.",
      "trap": "Isoelectronic means same electron count, NEVER same nuclear charge!"
    },
    {
      "id": "chem-12-025",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[NCERT Exemplar Ch. 3 Q19]** Identify which sets contain **ONLY isoelectronic ions**:\n(a) $\\ce{Zn^{2+}, Ca^{2+}, Ga^{3+}, Al^{3+}}$\n(b) $\\ce{K^+, Ca^{2+}, Sc^{3+}, Cl^-}$\n(c) $\\ce{P^{3-}, S^{2-}, Cl^-, K^+}$\n(d) $\\ce{Ti^{4+}, Ar, Cr^{3+}, V^{5+}}$",
      "a": "**(b) and (c) only.**\n- (b) All have **$18\\,e^-$**: $\\ce{K^+}(19-1)$, $\\ce{Ca^{2+}}(20-2)$, $\\ce{Sc^{3+}}(21-3)$, $\\ce{Cl^-}(17+1)$.\n- (c) All have **$18\\,e^-$**: $\\ce{P^{3-}}, \\ce{S^{2-}}, \\ce{Cl^-}, \\ce{K^+}$.\n- (a) $\\ce{Zn^{2+}}(28), \\ce{Ca^{2+}}(18), \\ce{Al^{3+}}(10)$ ✗.\n- (d) $\\ce{Cr^{3+}}$ has $21\\,e^-$ (others have $18\\,e^-$) ✗.",
      "trap": "Always compute $Z - \\text{charge}$ for every ion; $\\ce{Cr^{3+}}$ ($24-3=21$) is a classic distractor next to $\\ce{Ti^{4+}}(18)$ and $\\ce{V^{5+}}(18)$."
    },
    {
      "id": "chem-12-026",
      "type": "concept",
      "subtopic": "Atomic & Ionic Radii",
      "q": "Explain the **Group 13 Atomic vs Ionic Radius Anomaly** ($\\ce{Al}$ vs $\\ce{Ga}$) and **Lanthanoid Contraction** ($\\ce{Zr}$ vs $\\ce{Hf}$).",
      "a": "- **Group 13 Atomic/Metallic Radius:** $\\ce{B (88)} < \\ce{Ga (135)} < \\ce{Al (143)} < \\ce{In (167)} < \\ce{Tl (170)}\\text{ pm}$. Poor shielding by $10$ intervening $3d$ electrons ($d$-block contraction) shrinks $\\ce{Ga}$ below $\\ce{Al}$.\n- **Group 13 Ionic Radius ($M^{3+}$):** **Normal order!** $r(\\ce{Al^{3+}}) = 53.5\\text{ pm} < r(\\ce{Ga^{3+}}) = 62\\text{ pm} < r(\\ce{In^{3+}}) < r(\\ce{Tl^{3+}})$.\n- **Lanthanoid Contraction:** Poor shielding of $4f^{14}$ makes $4d$ and $5d$ radii nearly identical: $\\ce{Zr (160 pm)} \\approx \\ce{Hf (159 pm)}$, $\\ce{Nb} \\approx \\ce{Ta}$, $\\ce{Mo} \\approx \\ce{W}$.",
      "trap": "HUGE JEE Main 2025 trap: $r_{\\text{atomic}}(\\ce{Ga}) < r_{\\text{atomic}}(\\ce{Al})$, BUT **$r(\\ce{Al^{3+}}) < r(\\ce{Ga^{3+}})$**!"
    },
    {
      "id": "chem-12-027",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 2 Apr 2025 S1]** Evaluate:\n- **Statement I:** The metallic radius of $\\ce{Al}$ is less than that of $\\ce{Ga}$.\n- **Statement II:** The ionic radius of $\\ce{Al^{3+}}$ is less than that of $\\ce{Ga^{3+}}$.",
      "a": "**Statement I is INCORRECT; Statement II is CORRECT.**\n- Metallic radius: $\\ce{Al} (143\\text{ pm}) > \\ce{Ga} (135\\text{ pm})$ due to $3d^{10}$ transition contraction.\n- Ionic radius: $\\ce{Al^{3+}} (53.5\\text{ pm}) < \\ce{Ga^{3+}} (62\\text{ pm})$ because $\\ce{Ga^{3+}}$ has an extra full shell ($n=3$ vs $n=2$).",
      "trap": "Never apply the $\\ce{Ga < Al}$ anomaly blindly to $\\ce{Ga^{3+}}$ vs $\\ce{Al^{3+}}$!"
    },
    {
      "id": "chem-12-028",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 21 Jan 2026 S2]** Evaluate:\n- **Statement I:** The correct order of atomic/ionic radii is $\\ce{Al} > \\ce{Mg} > \\ce{Mg^{2+}} > \\ce{Al^{3+}}$.\n- **Statement II:** The magnitude of electron gain enthalpy follows $\\ce{Cl} > \\ce{Br} > \\ce{S} > \\ce{O}$.",
      "a": "**Statement I is FALSE; Statement II is TRUE.**\n- Across Period 3, atomic radius decreases: $r(\\ce{Mg}) = 160\\text{ pm} > r(\\ce{Al}) = 143\\text{ pm}$. Correct order is $\\ce{Mg} > \\ce{Al} > \\ce{Mg^{2+}} > \\ce{Al^{3+}}$.\n- $|\\Delta_{eg}H|$ (kJ/mol): $\\ce{Cl} (349) > \\ce{Br} (325) > \\ce{S} (200) > \\ce{O} (141)$ ✓.",
      "trap": "Classic trap: reversing adjacent Period 3 metals $\\ce{Mg}$ and $\\ce{Al}$."
    },
    {
      "id": "chem-12-029",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 28 Jan 2025 S1]** Identify the **incorrect** decreasing order of atomic radii:\n(A) $\\ce{Be > Mg > Al > Si}$  (B) $\\ce{Mg > Al > C > O}$  (C) $\\ce{Al > B > N > F}$  (D) $\\ce{Si > P > Cl > F}$.",
      "a": "**(A) is INCORRECT.**\n- Going down Group 2, atomic radius increases: $\\ce{Be} (112\\text{ pm}) < \\ce{Mg} (160\\text{ pm})$.\n- Options (B), (C), and (D) all correctly decrease left-to-right and bottom-to-top.",
      "trap": "Always check vertical pairs first — moving down a group adds a whole new shell."
    },
    {
      "id": "chem-12-030",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 28 Jan 2026 S1]** In **Period 4** of the periodic table, which elements have the **highest** and **lowest** atomic (covalent/metallic) radii, respectively?",
      "a": "**$\\ce{K}$ (highest) and $\\ce{Br}$ (lowest).**\n- Excluding noble gases (which use van der Waals radius), atomic radius decreases across Period 4 from the Group 1 alkali metal **$\\ce{K}$** to the Group 17 halogen **$\\ce{Br}$**.",
      "trap": "Period 4 starts at $\\ce{K}$ ($Z=19$) and ends its main-group covalent trend at $\\ce{Br}$ ($Z=35$), NOT $\\ce{Na}$–$\\ce{Cl}$ (Period 3)!"
    },
    {
      "id": "chem-12-031",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 29 Jan 2025 S2]** Among $\\ce{Li, Na, Be, Mg, B, Al}$, identify the element with the **least atomic radius** and the general formula of its oxide.",
      "a": "**Boron ($\\ce{B}, 88\\text{ pm}$)**; oxide formula = **$\\ce{A2O3}$** ($\\ce{B2O3}$).\n- Period 2 atoms are smaller than Period 3; across Period 2, radius decreases $\\ce{Li} (152) > \\ce{Be} (111) > \\ce{B} (88)\\text{ pm}$.",
      "trap": "Group 13 elements form $\\ce{M2O3}$ oxides ($\\ce{B2O3}$ is acidic, $\\ce{Al2O3}$ is amphoteric)."
    },
    {
      "id": "chem-12-032",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 24 Jan 2026 S1]** Evaluate:\n- **Statement I:** $\\ce{K} > \\ce{Mg} > \\ce{Al} > \\ce{B}$ is the correct order of metallic character.\n- **Statement II:** Atomic radius is always greater than the ionic radius for any element.",
      "a": "**Statement I is TRUE; Statement II is FALSE.**\n- Metallic character increases down a group and decreases across a period: $\\ce{K} > \\ce{Mg} > \\ce{Al} > \\ce{B}$ ✓.\n- Statement II is false because for **anions**, ionic radius is **greater** than atomic radius ($r(\\ce{Cl^-}) > r(\\ce{Cl})$).",
      "trap": "Words like 'always' are red flags in JEE Statement questions — test cations AND anions!"
    },
    {
      "id": "chem-12-033",
      "type": "concept",
      "subtopic": "Atomic & Ionic Radii",
      "q": "How does atomic radius vary across the **$3d$ transition series** ($\\ce{Sc}$ to $\\ce{Zn}$)?",
      "a": "- Decreases from $\\ce{Sc}$ to $\\ce{Cr}$ (rising $Z_{\\text{eff}}$ dominates).\n- Remains nearly constant from $\\ce{Mn}$ to $\\ce{Ni}$ ($Z$ increase balanced by $3d$ shielding).\n- Increases slightly at **$\\ce{Cu}$ and $\\ce{Zn}$** due to inter-electronic repulsion in filled $3d^{10}$.",
      "trap": "Because $3d$ electrons shield poorly, the contraction across $3d$ is much smaller than across $s$/$p$-blocks."
    },
    {
      "id": "chem-12-034",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[NCERT Exemplar Ch. 3 Q43]** Match the Period-2 elements $\\ce{Be, B, C, N, O}$ with their NCERT covalent radii: **$66, 74, 77, 88, 111\\text{ pm}$**.",
      "a": "Across Period 2, covalent radius decreases monotonically with $Z$:\n- $\\ce{Be} = 111\\text{ pm}$\n- $\\ce{B} = 88\\text{ pm}$\n- $\\ce{C} = 77\\text{ pm}$\n- $\\ce{N} = 74\\text{ pm}$\n- $\\ce{O} = 66\\text{ pm}$ (and $\\ce{F} = 64/72\\text{ pm}$).",
      "trap": "Notice there is NO radius anomaly between Be–B or N–O (unlike $\\text{IE}_1$!)."
    },
    {
      "id": "chem-12-035",
      "type": "problem",
      "subtopic": "Atomic & Ionic Radii",
      "q": "**[JEE Main 31 Jan 2024 S2]** Four elements sit on a $2\\times 2$ grid where $A'$ (top-left) and $B'$ (top-right) are in the upper period, and $C'$ (bottom-left) and $D'$ (bottom-right) are in the lower period. Which orders are true?\n(A) Atomic radii: $B' < A' < D' < C'$  (B) Metallic character: $B' < A' < D' < C'$  (C) Size: $D' < C' < B' < A'$  (D) Ionic radii: $B'^+ < A'^{2+} < D'^+ < C'^+$.",
      "a": "**(A), (B), and (D) are TRUE; (C) is FALSE.**\n- Moving right shrinks radius & metallic character ($B' < A'$ and $D' < C'$); moving down increases both ($A' < C'$, $B' < D'$).\n- Thus $B' < A' < D' < C'$ for both atomic radius (A) and metallic character (B); (C) is reversed.",
      "trap": "In any $2\\times 2$ periodic grid, **bottom-left** is the largest & most metallic, and **top-right** is the smallest & most non-metallic."
    },
    {
      "id": "chem-12-036",
      "type": "concept",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "Define **First Ionisation Enthalpy ($\\Delta_i H_1$)** and list the 4 factors controlling it.",
      "a": "Minimum energy required to remove the most loosely bound electron from an **isolated gaseous atom** in its ground state:\n$$\\ce{M(g)} \\longrightarrow \\ce{M^+(g)} + e^- \\quad (\\Delta_i H_1 > 0, \\text{ ALWAYS endothermic})$$\n**4 Factors:**\n1. Atomic size ($\\text{IE} \\propto 1/r$)\n2. Nuclear charge & $Z_{\\text{eff}}$ ($\\text{IE} \\propto Z_{\\text{eff}}$)\n3. Penetration effect of subshell ($s > p > d > f$)\n4. Extra stability of **half-filled ($p^3, d^5, f^7$)** and **fully-filled ($s^2, p^6, d^{10}, f^{14}$)** subshells.",
      "trap": "Successive ionisation enthalpies ALWAYS satisfy $\\text{IE}_1 < \\text{IE}_2 < \\text{IE}_3 < \\dots$ because removing an electron from a positively charged ion is harder."
    },
    {
      "id": "chem-12-037",
      "type": "concept",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "Write the exact **Period 2 and Period 3 $\\text{IE}_1$ orders** (including both dips) and explain why they occur.",
      "a": "- **Period 2 (kJ/mol):** $\\ce{Li(520)} < \\mathbf{\\ce{B(801)} < \\ce{Be(899)}} < \\ce{C(1086)} < \\mathbf{\\ce{O(1314)} < \\ce{N(1402)}} < \\ce{F(1681)} < \\ce{Ne(2080)}$\n- **Period 3 (kJ/mol):** $\\ce{Na(496)} < \\mathbf{\\ce{Al(578)} < \\ce{Mg(737)}} < \\ce{Si(786)} < \\mathbf{\\ce{S(1000)} < \\ce{P(1012)}} < \\ce{Cl(1251)} < \\ce{Ar(1521)}$\n- **Why $\\ce{Be > B}$ ($\\ce{Mg > Al}$):** Removing from more penetrating, fully-filled $ns^2$ requires more energy than removing from $np^1$.\n- **Why $\\ce{N > O}$ ($\\ce{P > S}$):** $\\ce{N}$ ($2p^3$) has a stable half-filled subshell; $\\ce{O}$ ($2p^4$) has paired electrons experiencing repulsion.",
      "trap": "Highest $\\text{IE}_1$ in the entire periodic table: **$\\ce{He}$ (2372 kJ/mol)**. Lowest: **$\\ce{Cs}$ (376 kJ/mol)** / **$\\ce{Fr}$ (~380 kJ/mol)**.",
      "diagramSvg": "<svg viewBox=\"0 0 440 165\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Period 2 First Ionisation Enthalpy Sawtooth Profile\">\n  <rect x=\"4\" y=\"4\" width=\"432\" height=\"157\" rx=\"10\" fill=\"rgba(56,189,248,0.08)\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"220\" y=\"22\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#38bdf8\">Period 2 First Ionisation Enthalpy IE₁ (kJ/mol)</text>\n  <line x1=\"36\" y1=\"130\" x2=\"416\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.2\" opacity=\"0.5\"/>\n  <polyline points=\"55,120 105,94 155,102 205,82 255,61 305,67 355,44 402,28\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/>\n  <circle cx=\"55\" cy=\"120\" r=\"3.5\" fill=\"#94a3b8\"/>\n  <circle cx=\"105\" cy=\"94\" r=\"4.5\" fill=\"#f59e0b\"/>\n  <circle cx=\"155\" cy=\"102\" r=\"4.5\" fill=\"#ef4444\"/>\n  <circle cx=\"205\" cy=\"82\" r=\"3.5\" fill=\"#94a3b8\"/>\n  <circle cx=\"255\" cy=\"61\" r=\"4.5\" fill=\"#f59e0b\"/>\n  <circle cx=\"305\" cy=\"67\" r=\"4.5\" fill=\"#ef4444\"/>\n  <circle cx=\"355\" cy=\"44\" r=\"3.5\" fill=\"#94a3b8\"/>\n  <circle cx=\"402\" cy=\"28\" r=\"4\" fill=\"#10b981\"/>\n  <text x=\"55\" y=\"143\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Li (520)</text>\n  <text x=\"105\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#f59e0b\">Be (899)</text>\n  <text x=\"155\" y=\"118\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#ef4444\">B (801)</text>\n  <text x=\"205\" y=\"143\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">C (1086)</text>\n  <text x=\"255\" y=\"51\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#f59e0b\">N (1402)</text>\n  <text x=\"305\" y=\"83\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#ef4444\">O (1314)</text>\n  <text x=\"355\" y=\"143\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">F (1681)</text>\n  <text x=\"402\" y=\"143\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#10b981\">Ne</text>\n  <text x=\"220\" y=\"156\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Two dips: Be(2s²) &gt; B(2p¹) and N(2p³) &gt; O(2p⁴)</text>\n</svg>"
    },
    {
      "id": "chem-12-038",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 9 Apr 2024 S1]** Arrange $\\ce{O, N, Be, F, B}$ in increasing order of **first ionisation enthalpy ($\\text{IE}_1$)**.",
      "a": "**$\\ce{B} < \\ce{Be} < \\ce{O} < \\ce{N} < \\ce{F}$.**\n- Exact NCERT values (kJ/mol): $\\ce{B} (801) < \\ce{Be} (899) < \\ce{O} (1314) < \\ce{N} (1402) < \\ce{F} (1681)$.\n- Both Period-2 swaps ($\\ce{Be > B}$ and $\\ce{N > O}$) apply simultaneously.",
      "trap": "Never write $\\ce{Be < B < N < O}$ — both anomalies are tested together almost every year!"
    },
    {
      "id": "chem-12-039",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 23 Jan 2026 S1]** Give the correct increasing order of $\\text{IE}_1$ for the Period-3 elements **$\\ce{Al, Si, P, S, Cl}$**.",
      "a": "**$\\ce{Al} < \\ce{Si} < \\ce{S} < \\ce{P} < \\ce{Cl}$.**\n- Exact values (kJ/mol): $\\ce{Al} (578) < \\ce{Si} (786) < \\ce{S} (1000) < \\ce{P} (1012) < \\ce{Cl} (1251)$.\n- $\\ce{P} (3p^3) > \\ce{S} (3p^4)$ due to half-filled $3p$ stability.",
      "trap": "Same half-filled swap as $\\ce{N > O}$!"
    },
    {
      "id": "chem-12-040",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 24 Jan 2026 S2]** Arrange **$\\ce{C, N, O, F}$** in increasing order of **SECOND ionisation enthalpy ($\\text{IE}_2$)**.",
      "a": "**$\\ce{C} < \\ce{N} < \\ce{F} < \\ce{O}$.**\n- Configurations of $M^+$ ions:\n  - $\\ce{C^+} (2p^1)$, $\\ce{N^+} (2p^2)$, $\\ce{O^+} (2p^3 \\text{ half-filled!})$, $\\ce{F^+} (2p^4)$.\n- Exact $\\text{IE}_2$ (kJ/mol): $\\ce{C}(2353) < \\ce{N}(2856) < \\ce{F}(3374) < \\mathbf{\\ce{O}(3388)}$.",
      "trap": "For $\\text{IE}_2$, shift every element ONE step left in the periodic table! $\\ce{O^+}$ mimics $\\ce{N} (2p^3)$, so $\\text{IE}_2(\\ce{O}) > \\text{IE}_2(\\ce{F})$!"
    },
    {
      "id": "chem-12-041",
      "type": "concept",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "Write the **Second Ionisation Enthalpy ($\\text{IE}_2$)** order for ALL Period-2 elements ($\\ce{Li}$ to $\\ce{Ne}$) using the '1-step left shift' rule.",
      "a": "Removing $e^-$ from $M^+$ gives the $M^+$ electronic configurations:\n- $\\ce{Li^+} (1s^2 \\text{ He-core!})$ has the **highest** $\\text{IE}_2$ ($7298\\text{ kJ/mol}$).\n- $\\ce{Be^+} (2s^1)$ is lowest ($1757$).\n- $\\ce{B^+} (2s^2) > \\ce{C^+} (2p^1)$ ($2427 > 2353$).\n- $\\ce{O^+} (2p^3) > \\ce{F^+} (2p^4)$ ($3388 > 3374$).\n- **Order:** $\\ce{Be} < \\ce{C} < \\ce{B} < \\ce{N} < \\ce{F} < \\ce{O} < \\ce{Ne} < \\mathbf{\\ce{Li}}$.",
      "trap": "Memorise the two $\\text{IE}_2$ swaps: **$\\ce{B} > \\ce{C}$** and **$\\ce{O} > \\ce{F}$**, plus **$\\ce{Li}$ jumps to #1**!"
    },
    {
      "id": "chem-12-042",
      "type": "concept",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "State the **Group 13** and **Group 14** $\\text{IE}_1$ anomalies (NCERT exact values).",
      "a": "- **Group 13 $\\text{IE}_1$ (kJ/mol):** $\\mathbf{\\ce{B}(801) > \\ce{Tl}(589) > \\ce{Ga}(579) > \\ce{Al}(578) > \\ce{In}(558)}$\n  - $\\ce{Ga > Al}$ due to $3d^{10}$ contraction; $\\ce{Tl > In}$ (and even $> \\ce{Ga, Al}$!) due to $4f^{14}$ lanthanoid contraction.\n  - **W-shaped curve:** drops $\\ce{B \\to Al}$, rises $\\ce{Al \\to Ga}$, drops $\\ce{Ga \\to In}$, rises sharply $\\ce{In \\to Tl}$.\n- **Group 14 $\\text{IE}_1$ (kJ/mol):** $\\ce{C}(1086) > \\ce{Si}(786) > \\ce{Ge}(762) > \\mathbf{\\ce{Pb}(715) > \\ce{Sn}(709)}$\n  - $\\ce{Pb > Sn}$ due to lanthanoid contraction.",
      "trap": "Remember the Group 13 mnemonic for $\\text{IE}_1$: **B > Tl > Ga > Al > In** ('Be Tall, Gal In' — $\\ce{In}$ is the lowest!)."
    },
    {
      "id": "chem-12-043",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 24 Jan 2025 S2]** Evaluate:\n- **Statement I:** $\\text{IE}_1(\\ce{Pb}) > \\text{IE}_1(\\ce{Sn})$.\n- **Statement II:** $\\text{IE}_1(\\ce{Ge}) > \\text{IE}_1(\\ce{Si})$.",
      "a": "**Statement I is TRUE; Statement II is FALSE.**\n- Group 14 $\\text{IE}_1$ (kJ/mol): $\\ce{Si}(786) > \\ce{Ge}(762) > \\ce{Pb}(715) > \\ce{Sn}(709)$.\n- Only $\\ce{Pb > Sn}$ is anomalous (lanthanoid contraction); $\\ce{Ge}$ is still lower than $\\ce{Si}$.",
      "trap": "Do NOT confuse Group 13 ($\\ce{Ga > Al}$) with Group 14 ($\\ce{Ge < Si}$)!"
    },
    {
      "id": "chem-12-044",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 2 Apr 2026 S2]** Evaluate:\n- **Statement I:** $\\text{IE}_2$ of $\\ce{B, Al, Ga}$ follows $\\ce{B} > \\ce{Al} > \\ce{Ga}$.\n- **Statement II:** $\\text{IE}_1$ follows $\\ce{Si} < \\ce{Ge} < \\ce{Pb} < \\ce{Sn}$.",
      "a": "**Both Statement I and Statement II are FALSE.**\n- Group 13 $\\text{IE}_2$ (kJ/mol): $\\ce{B}(2427) > \\mathbf{\\ce{Ga}(1979) > \\ce{Al}(1817)}$ ($3d^{10}$ contraction makes $\\ce{Ga^+}$, $4s^2$, harder to ionise than $\\ce{Al^+}$, $3s^2$).\n- Group 14 $\\text{IE}_1$: $\\ce{Si}(786) > \\ce{Ge}(762) > \\ce{Pb}(715) > \\ce{Sn}(709)$ (Statement II is completely reversed).",
      "trap": "Both $\\text{IE}_1$ AND $\\text{IE}_2$ have $\\ce{Ga > Al}$!"
    },
    {
      "id": "chem-12-045",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 3 Apr 2025 S2]** Which Group-13 orders are **correct**?\n(A) Atomic radius: $\\ce{B < Al < Ga < In < Tl}$\n(B) Electronegativity: $\\ce{Al < Ga < In < Tl < B}$\n(C) Density: $\\ce{Tl < In < Ga < Al < B}$\n(D) $\\text{IE}_1$: $\\ce{In < Al < Ga < Tl < B}$.",
      "a": "**(B) and (D) only.**\n- (A) False: $\\ce{Ga (135 pm) < Al (143 pm)}$.\n- (B) True: Pauling EN goes $\\ce{B}(2.04) > \\ce{Tl}(1.62\\text{–}1.8) > \\ce{In}(1.78) > \\ce{Ga}(1.81) > \\ce{Al}(1.61)$ (NCERT order: $\\ce{Al < Ga < In < Tl < B}$).\n- (C) False: density increases down the group ($\\ce{B < Al < Ga < In < Tl}$).\n- (D) True: $\\text{IE}_1$: $\\ce{In}(558) < \\ce{Al}(578) < \\ce{Ga}(579) < \\ce{Tl}(589) < \\ce{B}(801)$.",
      "trap": "NCERT Group 13 EN drops from B to Al, then **increases** from Al to Tl due to poor $d$/$f$ shielding!"
    },
    {
      "id": "chem-12-046",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 24 Jan 2025 S2]** The first five successive ionisation energies of an element are **$800, 2427, 3658, 25024, 32824\\text{ kJ/mol}$**. Predict its group in the periodic table.",
      "a": "**Group 13** (specifically Boron, $\\ce{B}$!).\n- Look for the massive jump: $\\text{IE}_3 = 3658 \\to \\text{IE}_4 = 25024\\text{ kJ/mol}$ (~$6.8\\times$ jump!).\n- Removing the 4th electron breaks into the stable noble-gas core ($1s^2$), so the element has **$3$ valence electrons** $\\implies$ **Group 13**.",
      "trap": "Number of valence electrons = index of the IE just **BEFORE** the giant jump!"
    },
    {
      "id": "chem-12-047",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 23 Jan 2026 S2 & 2 Apr 2026 S1]** Why is (a) $\\text{IE}_2(\\ce{Na}) > \\text{IE}_2(\\ce{Mg})$, and (b) $\\text{IE}_3(\\ce{Ca})$ unusually large compared to $\\ce{Al, Fe, B}$?",
      "a": "(a) $\\ce{Na^+}$ has the noble-gas configuration $[\\ce{Ne}] (2s^2 2p^6)$, so removing a 2nd electron requires breaking a full octet ($4562\\text{ kJ/mol}$ vs $1451\\text{ kJ/mol}$ for $\\ce{Mg^+}[\\ce{Ne}]3s^1$).\n(b) $\\ce{Ca^{2+}}$ has the stable $[\\ce{Ar}]$ core, so $\\text{IE}_3(\\ce{Ca}) = 4912\\text{ kJ/mol}$ is far larger than $\\text{IE}_3$ of $\\ce{Al}, \\ce{Fe}, \\ce{B}$.",
      "trap": "Alkali metals have giant $\\text{IE}_2$; alkaline earth metals have giant $\\text{IE}_3$; Group 13 elements have giant $\\text{IE}_4$."
    },
    {
      "id": "chem-12-048",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 6 Apr 2026 S1]** $\\text{IE}_1$ and $\\text{IE}_2$ of lithium are $520\\text{ kJ mol}^{-1}$ and $7297\\text{ kJ mol}^{-1}$. Calculate the energy (in kJ, nearest integer) required to convert **$3.5\\text{ mg}$** of $\\ce{Li(g)}$ into $\\ce{Li^{2+}(g)}$. (Molar mass of $\\ce{Li} = 7\\text{ g mol}^{-1}$.)",
      "a": "**Answer: $4\\text{ kJ}$.**\n- Moles of $\\ce{Li}$: $n = \\frac{3.5 \\times 10^{-3}\\text{ g}}{7\\text{ g mol}^{-1}} = 5 \\times 10^{-4}\\text{ mol}$.\n- Total molar energy for $\\ce{Li(g) \\to Li^{2+}(g)}$: $\\Delta H = \\text{IE}_1 + \\text{IE}_2 = 520 + 7297 = 7817\\text{ kJ mol}^{-1}$.\n- Required energy $= 5 \\times 10^{-4} \\times 7817 = 3.9085\\text{ kJ} \\approx \\mathbf{4\\text{ kJ}}$.",
      "trap": "Convert mg to g ($10^{-3}$) AND add BOTH $\\text{IE}_1 + \\text{IE}_2$ for $\\ce{M \\to M^{2+}}$!"
    },
    {
      "id": "chem-12-049",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Practice]** Given $\\text{IE}_1(\\ce{Mg}) = 737\\text{ kJ/mol}$ and $\\text{IE}_2(\\ce{Mg}) = 1451\\text{ kJ/mol}$, find the energy needed to convert **$1.0\\text{ g}$** of $\\ce{Mg(g)}$ completely to $\\ce{Mg^{2+}(g)}$. (Molar mass $= 24\\text{ g/mol}$.)",
      "a": "- Moles of $\\ce{Mg}$ $= \\frac{1}{24}\\text{ mol}$.\n- Total energy per mole $= \\text{IE}_1 + \\text{IE}_2 = 737 + 1451 = 2188\\text{ kJ/mol}$.\n- Energy required $= \\frac{2188}{24} = \\mathbf{91.17\\text{ kJ}}$.",
      "trap": "If a problem supplies less than $91.17\\text{ kJ}$ (say $50\\text{ kJ}$), first convert ALL $\\ce{Mg}$ to $\\ce{Mg^+}$ ($737/24 = 30.71\\text{ kJ}$), then use the remaining energy for $\\ce{Mg^+ \\to Mg^{2+}}$!"
    },
    {
      "id": "chem-12-050",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 4 Apr 2026 S2]** $\\text{IE}_1$ of $\\ce{Mg}$ is $+737\\text{ kJ/mol}$. Which is the most probable value of $\\text{IE}_2(\\ce{Mg})$: $590$, $856$, $906$, or $+1450\\text{ kJ/mol}$?",
      "a": "**$+1450\\text{ kJ/mol}$** (exact NCERT value $= 1451\\text{ kJ/mol}$).\n- Removing the 2nd $3s$ electron from $\\ce{Mg^+}$ (higher $Z_{\\text{eff}}$, smaller radius) requires roughly **double** $\\text{IE}_1$ ($1451 \\approx 2 \\times 737$).",
      "trap": "For Group 2 metals, $\\text{IE}_2 \\approx 2 \\times \\text{IE}_1$, whereas $\\text{IE}_3$ jumps by $5\\text{–}10\\times$."
    },
    {
      "id": "chem-12-051",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 8 Apr 2026 S2]** Match neutral Period-2 configurations ($n=2$) with $\\text{IE}_1$ (kJ/mol): **$ns^2$, $ns^2 np^1$, $ns^2 np^3$, $ns^2 np^6$** vs **$800, 899, 1402, 2080$**.",
      "a": "- $ns^2$ ($\\ce{Be}$) $\\to \\mathbf{899\\text{ kJ/mol}}$\n- $ns^2 np^1$ ($\\ce{B}$) $\\to \\mathbf{800\\text{ (801) kJ/mol}}$\n- $ns^2 np^3$ ($\\ce{N}$) $\\to \\mathbf{1402\\text{ kJ/mol}}$\n- $ns^2 np^6$ ($\\ce{Ne}$) $\\to \\mathbf{2080\\text{ kJ/mol}}$",
      "trap": "Remember $ns^2 > ns^2 np^1$ ($899 > 801$), so don't assign the smallest number to $ns^2$!"
    },
    {
      "id": "chem-12-052",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 28 Jan 2025 S1]** Among $\\ce{In, Tl, Al, Pb, Sn, Ge}$, identify the elements with the **highest** and **lowest** $\\text{IE}_1$ and state their **most stable oxidation states**.",
      "a": "- $\\text{IE}_1$ (kJ/mol): $\\ce{Ge}(762) > \\ce{Pb}(715) > \\ce{Sn}(709) > \\ce{Tl}(589) > \\ce{Al}(578) > \\ce{In}(558)$.\n- **Highest $\\text{IE}_1$:** **$\\ce{Ge}$** $\\to$ most stable oxidation state = **$+4$**.\n- **Lowest $\\text{IE}_1$:** **$\\ce{In}$** $\\to$ most stable oxidation state = **$+3$** (note: $+1$ becomes more stable than $+3$ ONLY for $\\ce{Tl}$!).",
      "trap": "Trap! Students assume $\\ce{In}$ prefers $+1$ like $\\ce{Tl}$, OR think $\\ce{Tl}$ has the lowest $\\text{IE}_1$. In Group 13, **$\\ce{In}$ has the lowest $\\text{IE}_1$**, and its most stable OS is **$+3$**!"
    },
    {
      "id": "chem-12-053",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 8 Apr 2025 S2]** Among elements with atomic numbers **$Z = 19, 32, 35, 87$**, which has the **lowest** $\\text{IE}_1$?",
      "a": "**$Z = 87$ (Francium, $\\ce{Fr}$).**\n- $Z=19$ ($\\ce{K}$, Group 1, Period 4: $419\\text{ kJ/mol}$); $Z=32$ ($\\ce{Ge}$: $762$); $Z=35$ ($\\ce{Br}$: $1140$); $Z=87$ ($\\ce{Fr}$, Group 1, Period 7: $\\sim 380\\text{ kJ/mol}$).\n- Alkali metals at the bottom-left have the lowest $\\text{IE}_1$.",
      "trap": "Quick ID: Noble gases are $2, 10, 18, 36, 54, 86, 118$, so $Z = 86 + 1 = 87$ is immediately Group 1 (Period 7)!"
    },
    {
      "id": "chem-12-054",
      "type": "problem",
      "subtopic": "Ionisation Enthalpy (IE)",
      "q": "**[JEE Main 4 Apr 2025 S2]** Evaluate:\n- **Statement I:** $\\text{IE}_1$ of Group 14 elements is higher than corresponding Group 13 elements.\n- **Statement II:** Melting and boiling points of Group 13 elements are in general much higher than corresponding Group 14 elements.",
      "a": "**Statement I is CORRECT; Statement II is INCORRECT.**\n- Across the same period, Group 14 ($ns^2np^2$) has higher $Z_{\\text{eff}}$ and smaller radius than Group 13 ($ns^2np^1$), so $\\text{IE}_1(\\text{G14}) > \\text{IE}_1(\\text{G13})$.\n- Group 14 elements form 4 covalent bonds (giant networks like diamond/Si) and have **higher** m.p./b.p. than Group 13 (e.g., $\\ce{Ga}$ melts at $303\\text{ K}$!).",
      "trap": "Always recall $\\ce{Ga}$ melts in your palm ($29.8\\,^\\circ\\text{C}$) while $\\ce{C/Si/Ge}$ have very high melting points!"
    },
    {
      "id": "chem-12-055",
      "type": "concept",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "Distinguish **Electron Gain Enthalpy ($\\Delta_{eg}H$)** from **Electron Affinity ($EA$)** and state the sign convention at $0\\text{ K}$ and $298\\text{ K}$.",
      "a": "- **$\\Delta_{eg}H$:** Enthalpy change for $\\ce{X(g)} + e^- \\to \\ce{X^-(g)}$. Exothermic release of energy $\\implies \\mathbf{\\Delta_{eg}H < 0}$ (negative).\n- **Electron Affinity ($EA$):** Energy **released** when an electron is added; $EA = -\\Delta_{eg}H$ (at $0\\text{ K}$), or $\\Delta_{eg}H = -EA - \\frac{5}{2}RT$ at $T$.\n- **More negative $\\Delta_{eg}H$** $\\equiv$ **Higher positive $EA$**.",
      "trap": "Watch phrasing! 'Highest electron gain enthalpy' vs 'most negative electron gain enthalpy': $\\ce{Cl}$ has the **most negative** $\\Delta_{eg}H$ ($-349\\text{ kJ/mol}$), while $\\ce{Ne}$ has the **most positive** ($+116\\text{ kJ/mol}$)!"
    },
    {
      "id": "chem-12-056",
      "type": "concept",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "Explain the **Period-2 vs Period-3 Electron Gain Enthalpy Anomaly** in Groups 16 and 17.",
      "a": "In Period 2 ($\\ce{F, O}$), the incoming electron enters the compact **$2p$ subshell**, causing strong inter-electronic repulsion. In Period 3 ($\\ce{Cl, S}$), it enters the larger, more diffuse **$3p$ subshell** with less repulsion.\n- **Group 17 $|\\Delta_{eg}H|$ (kJ/mol):** $\\mathbf{\\ce{Cl}(349) > \\ce{F}(328) > \\ce{Br}(325) > \\ce{I}(295)}$\n- **Group 16 $|\\Delta_{eg}H|$ (kJ/mol):** $\\mathbf{\\ce{S}(200) > \\ce{Se}(195) > \\ce{Te}(190) > \\ce{Po}(174) > \\ce{O}(141)}$",
      "trap": "In Group 17, $\\ce{F}$ is 2nd (just behind $\\ce{Cl}$). In Group 16, **$\\ce{O}$ drops all the way to LAST place** — the LEAST negative in its group!",
      "diagramSvg": "<svg viewBox=\"0 0 440 155\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Electron Gain Enthalpy Anomalies\">\n  <rect x=\"4\" y=\"4\" width=\"432\" height=\"147\" rx=\"10\" fill=\"rgba(16,185,129,0.08)\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <text x=\"220\" y=\"23\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#10b981\">Electron Gain Enthalpy (ΔegH) — Key JEE Anomalies</text>\n  <rect x=\"16\" y=\"36\" width=\"196\" height=\"52\" rx=\"8\" fill=\"rgba(56,189,248,0.12)\" stroke=\"#38bdf8\" stroke-width=\"1.3\"/>\n  <text x=\"114\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#38bdf8\">Group 17 (Halogens)</text>\n  <text x=\"114\" y=\"70\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">Cl (−349) &gt; F (−328) &gt; Br &gt; I</text>\n  <text x=\"114\" y=\"83\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"currentColor\">Cl has MOST negative ΔegH in table</text>\n\n  <rect x=\"228\" y=\"36\" width=\"196\" height=\"52\" rx=\"8\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#f59e0b\" stroke-width=\"1.3\"/>\n  <text x=\"326\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">Group 16 (Chalcogens)</text>\n  <text x=\"326\" y=\"70\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">S (−200) &gt; Se &gt; Te &gt; Po &gt; O (−141)</text>\n  <text x=\"326\" y=\"83\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"currentColor\">Oxygen is LEAST negative in Grp 16!</text>\n\n  <rect x=\"16\" y=\"96\" width=\"408\" height=\"44\" rx=\"8\" fill=\"rgba(239,68,68,0.12)\" stroke=\"#ef4444\" stroke-width=\"1.3\"/>\n  <text x=\"220\" y=\"113\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#ef4444\">Endothermic (ΔegH &gt; 0, Negative EA)</text>\n  <text x=\"220\" y=\"130\" text-anchor=\"middle\" font-size=\"9.2\" fill=\"currentColor\">Be, Mg (ns²) · N (2p³) · Noble Gases (ns²np⁶) · ALL 2nd e⁻ gains (O⁻ → O²⁻: +780)</text>\n</svg>"
    },
    {
      "id": "chem-12-057",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 29 Jan 2024 S1]** Evaluate:\n- **Statement I:** Fluorine has the most negative electron gain enthalpy in its group.\n- **Statement II:** Oxygen has the least negative electron gain enthalpy in its group.",
      "a": "**Statement I is FALSE; Statement II is TRUE.**\n- In Group 17, **$\\ce{Cl}$** ($-349\\text{ kJ/mol}$) is more negative than $\\ce{F}$ ($-328\\text{ kJ/mol}$).\n- In Group 16, **$\\ce{O}$** ($-141\\text{ kJ/mol}$) is the least negative: $\\ce{S} > \\ce{Se} > \\ce{Te} > \\ce{Po} > \\ce{O}$.",
      "trap": "Verbatim high-frequency JEE Main fact — tested in 2024, 2025, AND 2026!"
    },
    {
      "id": "chem-12-058",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 6 Apr 2024 S1]** For which processes is the **electron affinity negative** (i.e., $\\Delta_{eg}H > 0$, endothermic)?\n(A) $\\ce{Be \\to Be^-}$  (B) $\\ce{N \\to N^-}$  (C) $\\ce{O \\to O^{2-}}$  (D) $\\ce{Na \\to Na^-}$  (E) $\\ce{Al \\to Al^-}$.",
      "a": "**(A), (B), and (C) only.**\n- $\\ce{Be}$ ($2s^2$ full): incoming $e^-$ enters higher-energy $2p$ $\\implies$ endothermic.\n- $\\ce{N}$ ($2p^3$ half-filled): extra stability resists addition $\\implies$ endothermic ($\\Delta_{eg}H \\approx +7\\text{ kJ/mol}$).\n- $\\ce{O \\to O^{2-}}$: $\\Delta_{eg}H_1 = -141$, $\\Delta_{eg}H_2 = +780$, net $= +639\\text{ kJ/mol}$ (endothermic due to anion–electron repulsion).\n- $\\ce{Na \\to Na^-}$ ($-53$) and $\\ce{Al \\to Al^-}$ ($-42$) are exothermic.",
      "trap": "ALL successive electron additions ($\\ce{X^- + e^- \\to X^{2-}}$) are ALWAYS endothermic!"
    },
    {
      "id": "chem-12-059",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[NCERT Exemplar Ch. 3 Q11]** Forming $\\ce{O^{2-}(g)}$ from $\\ce{O(g)}$ has $\\Delta_{eg}H_1 = -141\\text{ kJ/mol}$ and $\\Delta_{eg}H_2 = +780\\text{ kJ/mol}$. Why is $\\ce{O^{2-}(g)}$ unfavourable in the gas phase despite having the neon octet?",
      "a": "**Electrostatic repulsion** between the negatively charged $\\ce{O^-(g)}$ ion and the incoming second electron far outweighs the stability gained by completing the $2p^6$ octet.\n- Net gas-phase $\\Delta H = -141 + 780 = +639\\text{ kJ/mol}$.\n- Ionic oxides like $\\ce{MgO}$ still form readily in the solid state because their huge **lattice enthalpy** compensates for $+639\\text{ kJ/mol}$.",
      "trap": "Same logic holds for $\\ce{S^{2-}(g)}$ and $\\ce{N^{3-}(g)}$ — stable only in crystals/lattice, never as isolated gas-phase formation!"
    },
    {
      "id": "chem-12-060",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 2 Apr 2025 S1]** Which property/properties show an **irregularity** in the first four elements of Group 17 ($\\ce{F, Cl, Br, I}$)?\n(A) Covalent radius  (B) Electron affinity  (C) Ionic radius  (D) First ionisation energy.",
      "a": "**(B) Electron affinity ONLY.**\n- Covalent radius, ionic radius, and $\\text{IE}_1$ all vary smoothly and monotonically down $\\ce{F \\to Cl \\to Br \\to I}$.\n- Only electron affinity is irregular: $\\ce{Cl} > \\ce{F} > \\ce{Br} > \\ce{I}$.",
      "trap": "Watch out: bond dissociation enthalpy ($\\ce{Cl2 > Br2 > F2 > I2}$) is also irregular, though not in this option list!"
    },
    {
      "id": "chem-12-061",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 21 Jan 2026 S1]** Check which trends are **correct**:\n(A) $\\ce{F > P > S > B}$ ($\\text{IE}_1$)\n(B) $\\ce{Cl > F > S > P}$ ($EA$)\n(C) $\\ce{K > Al > Mg > B}$ (Metallic character)\n(D) $\\ce{K2O > Na2O > MgO > Al2O3}$ (Basic character).",
      "a": "**(A), (B), and (D) only.**\n- (A) $\\text{IE}_1$: $\\ce{F}(1681) > \\ce{P}(1012) > \\ce{S}(1000) > \\ce{B}(801)$ ✓\n- (B) $EA$: $\\ce{Cl}(349) > \\ce{F}(328) > \\ce{S}(200) > \\ce{P}(72)$ ✓\n- (C) False: $\\ce{Mg}$ is more metallic than $\\ce{Al}$ ($\\ce{K > Mg > Al > B}$).\n- (D) Basicity increases with metallic character: $\\ce{K2O > Na2O > MgO > Al2O3}$ ✓.",
      "trap": "In Group 15, $\\ce{P}$ has a much smaller $|\\Delta_{eg}H|$ ($-72\\text{ kJ/mol}$) than $\\ce{S}$ ($-200$) because of half-filled $3p^3$."
    },
    {
      "id": "chem-12-062",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 22 Jan 2026 S2]** Evaluate:\n- **Statement I:** $\\ce{C < O < N < F}$ is the correct order of $\\text{IE}_1$.\n- **Statement II:** $\\ce{S > Se > Te > Po > O}$ is the correct order of magnitude of $\\Delta_{eg}H$.",
      "a": "**Both Statement I and Statement II are TRUE.**\n- $\\text{IE}_1$: $\\ce{C}(1086) < \\ce{O}(1314) < \\ce{N}(1402) < \\ce{F}(1681)$ ✓.\n- $|\\Delta_{eg}H|$: $\\ce{S}(200) > \\ce{Se}(195) > \\ce{Te}(190) > \\ce{Po}(174) > \\ce{O}(141)$ ✓.",
      "trap": "Exact NCERT Table 3.7 order for Group 16 — memorise $\\ce{S > Se > Te > Po > O}$!"
    },
    {
      "id": "chem-12-063",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 29 Jan 2025 S1]** Element $E$ ($\\text{IE}_1 = 374\\text{ kJ/mol}$) reacts with $A, B, C, D$ having $\\Delta_{eg}H = -328, -349, -325, -295\\text{ kJ/mol}$ respectively. Arrange $EA, EB, EC, ED$ in decreasing **ionic character**.",
      "a": "**$EB > EA > EC > ED$.**\n- Higher magnitude of negative $\\Delta_{eg}H$ (more ready anion formation) with the same low-$\\text{IE}$ metal $E$ ($\\ce{Cs}$) gives greater tendency for ionic bond formation.\n- Order of $|\\Delta_{eg}H|$: $B(349) > A(328) > C(325) > D(295)$.",
      "trap": "Notice those exact numbers are NCERT values for $\\ce{F}(-328), \\ce{Cl}(-349), \\ce{Br}(-325), \\ce{I}(-295)$ and $\\ce{Cs}(374)$!"
    },
    {
      "id": "chem-12-064",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[NCERT Exemplar Ch. 3 Q13]** Arrange the configurations in **increasing tendency to gain an electron**:\n(A) $1s^2 2s^2 2p^6$  (B) $1s^2 2s^2 2p^4$  (C) $1s^2 2s^2 2p^6 3s^1$  (D) $1s^2 2s^2 2p^5$.",
      "a": "**$A < C < B < D$.**\n- $A = \\ce{Ne}$ (noble gas, $\\Delta_{eg}H = +116$, lowest).\n- $C = \\ce{Na}$ (alkali metal, $-53$).\n- $B = \\ce{O}$ (chalcogen, $-141$).\n- $D = \\ce{F}$ (halogen, $-328$, highest).",
      "trap": "Alkali metals DO have a small exothermic $\\Delta_{eg}H$ ($\\ce{Na}: -53\\text{ kJ/mol}$) because adding $1\\,e^-$ completes $3s^2$!"
    },
    {
      "id": "chem-12-065",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 3 Apr 2025 S1]** Which statements are **correct**?\n(A) Adding an electron to a neutral gaseous atom is always exothermic.\n(B) Removing an electron from an isolated gaseous atom is always endothermic.\n(C) $\\text{IE}_1(\\ce{B}) < \\text{IE}_1(\\ce{Be})$.\n(D) Electronegativity of $\\ce{C}$ is $2.5$ in both $\\ce{CH4}$ and $\\ce{CCl4}$.\n(E) $\\ce{Li}$ is the most electropositive Group-1 element.",
      "a": "**(B) and (C) only.**\n- (A) False: endothermic for $\\ce{Be, Mg, N}$, noble gases.\n- (B) True: $\\text{IE}_1 > 0$ always.\n- (C) True: $801 < 899\\text{ kJ/mol}$.\n- (D) False: effective electronegativity of $\\ce{C}$ depends on chemical environment/substituents.\n- (E) False: $\\ce{Cs}$ (not $\\ce{Li}$) is the most electropositive Group-1 metal.",
      "trap": "NCERT explicitly warns that electronegativity is NOT constant for an element — it varies with oxidation state and bonding environment!"
    },
    {
      "id": "chem-12-066",
      "type": "problem",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "**[JEE Main 6 Apr 2026 S2]** In any period (excluding noble gases), the $\\text{IE}_1$ of the extreme-left element and the negative $\\Delta_{eg}H$ magnitude of the extreme-right element are respectively ____ and ____.",
      "a": "**Lowest and Highest.**\n- Extreme left (alkali metal): largest size, lowest $Z_{\\text{eff}}$ $\\implies$ **lowest $\\text{IE}_1$**.\n- Extreme right (halogen, excluding noble gas): smallest size, $ns^2np^5$ $\\implies$ **highest (most negative) $\\Delta_{eg}H$**.",
      "trap": "Always check whether noble gases are excluded in 'extreme right' questions!"
    },
    {
      "id": "chem-12-067",
      "type": "concept",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "Write the **NCERT positive $\\Delta_{eg}H$ values** for noble gases ($\\ce{He}$ to $\\ce{Rn}$) — which noble gas has the **most positive** $\\Delta_{eg}H$?",
      "a": "- NCERT Table 3.7 values (kJ/mol): $\\ce{He}: +48$, **$\\ce{Ne}: +116$**, $\\ce{Ar}: +96$, $\\ce{Kr}: +96$, $\\ce{Xe}: +77$, $\\ce{Rn}: +68$.\n- **Neon ($\\ce{Ne}$)** has the **most positive** (highest endothermic) $\\Delta_{eg}H$ in the entire periodic table!",
      "trap": "Students often guess $\\ce{He}$ because $\\ce{He}$ has the highest $\\text{IE}_1$, but for $\\Delta_{eg}H$, **$\\ce{Ne} (+116) > \\ce{Ar/Kr} (+96) > \\ce{He} (+48)$**!"
    },
    {
      "id": "chem-12-068",
      "type": "concept",
      "subtopic": "Electron Gain Enthalpy (ΔegH)",
      "q": "Compare $\\Delta_{eg}H$ of **$\\ce{C}$ vs $\\ce{N}$** and **$\\ce{Si}$ vs $\\ce{P}$**.",
      "a": "- $\\ce{C} (-122\\text{ kJ/mol})$ is much more exothermic than $\\ce{N} (+7\\text{ kJ/mol})$ because adding an $e^-$ to $\\ce{C}(2p^2)$ creates half-filled $2p^3$, whereas adding to $\\ce{N}(2p^3)$ destroys half-filled stability.\n- Similarly, $\\ce{Si} (-134) > \\ce{P} (-72)$ in magnitude.",
      "trap": "Notice $\\ce{C}$ has a surprisingly high $|\\Delta_{eg}H|$ ($122\\text{ kJ/mol}$), even larger than $\\ce{P}$ ($72$)!"
    },
    {
      "id": "chem-12-069",
      "type": "formula",
      "subtopic": "Electronegativity Scales",
      "q": "Write the **Pauling**, **Mulliken**, and **Allred–Rochow** electronegativity formulas and the Mulliken-to-Pauling conversion.",
      "a": "- **Pauling scale:** $\\chi_A - \\chi_B = 0.208\\sqrt{\\Delta_{AB}}$ (kcal/mol) or $0.1017\\sqrt{\\Delta_{AB}}$ (kJ/mol), where $\\Delta_{AB} = E_{A-B} - \\sqrt{E_{A-A}E_{B-B}}$.\n- **Mulliken scale:** $\\chi_M = \\dfrac{\\text{IE} + EA}{2}$ (in eV).\n- **Conversion:** $\\chi_P = \\dfrac{\\chi_M}{2.8} = \\dfrac{\\text{IE} + EA}{5.6}$ (in eV), or $\\dfrac{\\text{IE} + EA}{540}$ (in kJ/mol).\n- **Allred–Rochow:** $\\chi_{AR} = \\dfrac{0.359\\,Z_{\\text{eff}}}{r^2} + 0.744$ ($r$ in $\\text{\\AA}$).\n- **Units:** Electronegativity is **dimensionless** (no unit).",
      "trap": "Electronegativity has **NO unit** (unlike IE and $\\Delta_{eg}H$ which are in kJ/mol or eV/atom) — tested in NCERT Exemplar Q21!"
    },
    {
      "id": "chem-12-070",
      "type": "problem",
      "subtopic": "Electronegativity Scales",
      "q": "**[JEE Practice]** For chlorine, $\\text{IE}_1 = 13.0\\text{ eV}$ and $EA = 3.61\\text{ eV}$. Compute its **Mulliken** and **Pauling** electronegativities.",
      "a": "- **Mulliken:** $\\chi_M = \\frac{13.0 + 3.61}{2} = \\mathbf{8.305\\text{ eV}}$.\n- **Pauling:** $\\chi_P = \\frac{8.305}{2.8} = \\mathbf{2.97} \\approx 3.0$ (matches NCERT $\\chi_P(\\ce{Cl}) = 3.0$!).",
      "trap": "Make sure both IE and EA are in **eV** before dividing by $5.6$ (or in kJ/mol before dividing by $540$)!"
    },
    {
      "id": "chem-12-071",
      "type": "concept",
      "subtopic": "Electronegativity Trends",
      "q": "Memorise the **Pauling electronegativity values** of high-frequency elements and how **hybridisation** and **oxidation state** affect EN.",
      "a": "- **Top values:** $\\ce{F}(4.0) > \\ce{O}(3.5) > \\ce{N}(3.04) \\approx \\ce{Cl}(3.16/3.0) > \\ce{Br}(2.8) > \\ce{I}(2.5) \\approx \\ce{S}(2.58) \\approx \\ce{C}(2.55) > \\ce{H}(2.1) \\approx \\ce{P}(2.19)$.\n- **Period 3 metals:** $\\ce{Na}(0.93) < \\ce{Mg}(1.31) < \\ce{Al}(1.61) < \\ce{Si}(1.90)$.\n- **Hybridisation ($s$-character):** $\\text{EN}(sp, 50\\%) > \\text{EN}(sp^2, 33.3\\%) > \\text{EN}(sp^3, 25\\%)$.\n- **Oxidation state:** Higher positive OS $\\implies$ higher EN ($\\ce{Fe^{3+}} > \\ce{Fe^{2+}}$).",
      "trap": "$\\%\\text{ ionic character} = 16|\\Delta\\chi| + 3.5(\\Delta\\chi)^2$ (Hannay–Smyth equation). At $\\Delta\\chi \\approx 1.7$, bond is $\\sim 50\\%$ ionic."
    },
    {
      "id": "chem-12-072",
      "type": "problem",
      "subtopic": "Electronegativity Trends",
      "q": "**[JEE Main 22 Jan 2025 S1]** Which electronegativity order is **incorrect**?\n(A) $\\ce{Al < Si < C < N}$  (B) $\\ce{Al < Mg < B < N}$  (C) $\\ce{S < Cl < O < F}$  (D) $\\ce{Mg < Be < B < N}$.",
      "a": "**(B) is INCORRECT.**\n- Across Period 3, electronegativity increases: $\\ce{Mg}(1.31) < \\ce{Al}(1.61)$, NOT $\\ce{Al < Mg}$.\n- All other orders (A), (C), (D) are strictly increasing.",
      "trap": "Quick check: $\\ce{Al}$ is to the right of $\\ce{Mg}$ in Period 3, so $\\ce{Al}$ MUST be more electronegative than $\\ce{Mg}$."
    },
    {
      "id": "chem-12-073",
      "type": "problem",
      "subtopic": "Electronegativity Trends",
      "q": "**[JEE Main 23 Jan 2026 S2]** Elements $X$ and $Y$ belong to **Group 15**. If $|\\chi(X) - \\chi(\\ce{P})| > |\\chi(\\ce{P}) - \\chi(Y)|$, identify $X$ and $Y$ from: $(\\ce{N, As})$, $(\\ce{As, Bi})$, $(\\ce{Bi, N})$, $(\\ce{As, Sb})$.",
      "a": "**$X = \\ce{N}$, $Y = \\ce{As}$.**\n- Group 15 Pauling EN: $\\ce{N}(3.04)$, $\\ce{P}(2.19)$, $\\ce{As}(2.18)$, $\\ce{Sb}(2.05)$, $\\ce{Bi}(2.02)$.\n- $|\\chi(\\ce{N}) - \\chi(\\ce{P})| = 0.85 \\gg |\\chi(\\ce{P}) - \\chi(\\ce{As})| = 0.01$.",
      "trap": "The biggest EN drop in any $p$-block group always happens from **Period 2 to Period 3** ($\\ce{N \\to P}$, $\\ce{O \\to S}$, $\\ce{F \\to Cl}$)!"
    },
    {
      "id": "chem-12-074",
      "type": "problem",
      "subtopic": "Electronegativity Trends",
      "q": "**[JEE Main 2 Apr 2025 S2]** Given configurations: (A) $2s^2 2p^3$, (B) $2s^2 2p^4$, (C) $2s^2 2p^5$, (D) $2s^2 2p^2$. Arrange them in increasing order of **Pauling electronegativity**.",
      "a": "**$D < A < B < C$** ($\\ce{C} < \\ce{N} < \\ce{O} < \\ce{F}$).\n- $D = \\ce{C}(2.55)$, $A = \\ce{N}(3.0)$, $B = \\ce{O}(3.5)$, $C = \\ce{F}(4.0)$.\n- Unlike $\\text{IE}_1$, electronegativity has **NO anomaly** between $\\ce{N}$ and $\\ce{O}$!",
      "trap": "Watch the trap: $\\text{IE}_1$ has $\\ce{N > O}$, but **electronegativity has $\\ce{O > N}$**!"
    },
    {
      "id": "chem-12-075",
      "type": "problem",
      "subtopic": "Valency & Oxidation States",
      "q": "**[JEE Main 4 Apr 2024 S1]** Evaluate:\n- **Statement I:** Oxidation state of an element in a compound is the charge acquired based on electron gain enthalpy considerations.\n- **Statement II:** $p\\pi\\text{–}p\\pi$ bond formation is more prevalent in second-period elements than in heavier periods.",
      "a": "**Statement I is INCORRECT; Statement II is CORRECT.**\n- Oxidation state is defined on the basis of **electronegativity** (NOT electron gain enthalpy) of the bonded atoms.\n- Period-2 atoms ($\\ce{C, N, O}$) are small, allowing strong sideways $2p\\text{–}2p$ overlap ($\\ce{C=C, C#N, N#N, O=O}$).",
      "trap": "Direct NCERT Class 11 Ch. 3 definition: oxidation state is assigned using **electronegativity**."
    },
    {
      "id": "chem-12-076",
      "type": "problem",
      "subtopic": "Valency & Oxidation States",
      "q": "**[JEE Main 5 Apr 2026 S1]** Evaluate:\n- **Statement I:** Electronegativity order is $\\ce{F > O > N}$.\n- **Statement II:** Oxidation state of oxygen in $\\ce{OF2}$ is $+2$ and in $\\ce{Na2O}$ is $-2$.",
      "a": "**Both Statement I and Statement II are TRUE.**\n- Since $\\ce{F}(4.0) > \\ce{O}(3.5)$, fluorine takes $-1$ in $\\ce{OF2}$, forcing $\\ce{O}$ to **$+2$** (and $+1$ in $\\ce{O2F2}$).\n- In $\\ce{Na2O}$, $\\ce{O}$ is more electronegative than $\\ce{Na}$, so $\\ce{O}$ is **$-2$**.",
      "trap": "$\\ce{OF2}$ is called oxygen difluoride (not fluorine oxide) because $\\ce{F}$ is more electronegative than $\\ce{O}$."
    },
    {
      "id": "chem-12-077",
      "type": "problem",
      "subtopic": "Valency & Oxidation States",
      "q": "**[JEE Main 9 Apr 2024 S1]** How many elements among **$\\ce{B, C, N, S, O, F, P, Al, Si}$** **CANNOT** form compounds with covalency/valency matching their respective group valency?",
      "a": "**Answer: $3$** ($\\ce{N, O, F}$).\n- Period-2 elements have only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$) and **no vacant $d$-orbitals**, so their **maximum covalency is $4$**.\n- Group valencies: $\\ce{B}(3)$, $\\ce{C}(4)$ $\\le 4$ ✓; Period-3 $\\ce{Al, Si, P, S}$ have $3d$ orbitals ✓.\n- $\\ce{N}$ (Grp 15, valency 5), $\\ce{O}$ (Grp 16, valency 6), $\\ce{F}$ (Grp 17, valency 7) **cannot** expand beyond covalency 4.",
      "trap": "Remember: $\\ce{N}$ forms $\\ce{NH4^+}$ and $\\ce{N2O5}$ (covalency 4, OS $+5$), NEVER pentacovalent $\\ce{NCl5}$!"
    },
    {
      "id": "chem-12-078",
      "type": "problem",
      "subtopic": "Valency & Oxidation States",
      "q": "**[JEE Main 1 Feb 2024 S1]** The lowest oxidation number of atom $B$ in a compound $A_2B$ is **$-2$**. How many valence electrons does neutral atom $B$ have?",
      "a": "**Answer: $6$ valence electrons** (Group 16, e.g., $\\ce{O}$ or $\\ce{S}$ in $\\ce{Na2O}$ or $\\ce{H2S}$).\n- Lowest oxidation state of a non-metal $= (\\text{valence } e^-) - 8 = -2 \\implies \\text{valence } e^- = 8 - 2 = \\mathbf{6}$.",
      "trap": "Range of oxidation states for $p$-block element with $v$ valence electrons: from $+(v)$ down to $(v - 8)$."
    },
    {
      "id": "chem-12-079",
      "type": "problem",
      "subtopic": "Inert Pair Effect",
      "q": "**[JEE Main 8 Apr 2024 S1 & 7 Apr 2025 S2]** Explain the **inert pair effect** in Group 13 ($\\ce{Ga, In, Tl}$) and state why **$\\ce{Tl^{3+}}$ is a strong oxidising agent**.",
      "a": "- Poor shielding by intervening $d$ and $f$ electrons holds the outer $ns^2$ pair tightly to the nucleus, making it reluctant to participate in bonding.\n- Stability of **$+1$** state increases down Group 13: **$\\ce{Ga^+} < \\ce{In^+} < \\ce{Tl^+}$**.\n- Since $\\ce{Tl^+}$ is much more stable than $\\ce{Tl^{3+}}$, $\\ce{Tl^{3+}}$ readily accepts $2\\,e^-$ ($\\ce{Tl^{3+} + 2e^- \\to Tl^+}$) and acts as a **powerful oxidising agent** (whereas $\\ce{Al^{3+}}$ is very stable, $E^\\circ = -1.66\\text{ V}$).",
      "trap": "Same trend in Group 14 (**$\\ce{Pb^{4+}}$** is a strong oxidising agent, $\\ce{Pb^{2+}}$ is stable) and Group 15 (**$\\ce{Bi^{5+}}$** is a strong oxidising agent, $\\ce{Bi^{3+}}$ is stable)!"
    },
    {
      "id": "chem-12-080",
      "type": "problem",
      "subtopic": "Valency & Oxidation States",
      "q": "**[JEE Main 28 Jan 2026 S2]** Among **$\\ce{N, P, O, S, Cl, F}$**, find the number of valence electrons in the **most metallic** and **least metallic** elements, respectively.",
      "a": "**$5$ and $7$.**\n- Metallic character increases **down a group** and **right-to-left**.\n- Among $\\ce{N, P, O, S, Cl, F}$, the bottom-left element is **$\\ce{P}$** (Period 3, Group 15 $\\implies \\mathbf{5}$ valence $e^-$) and the top-right element is **$\\ce{F}$** (Period 2, Group 17 $\\implies \\mathbf{7}$ valence $e^-$).",
      "trap": "Always map the given elements onto a quick mini $2\\times 3$ periodic grid to spot bottom-left vs top-right instantly!"
    },
    {
      "id": "chem-12-081",
      "type": "concept",
      "subtopic": "Nature of Oxides",
      "q": "Classify the **4 types of oxides** (Basic, Acidic, Amphoteric, Neutral) with complete NCERT examples and the Period-3 trend.",
      "a": "- **Basic (metal oxides, low OS):** $\\ce{Na2O, K2O, MgO, CaO, BaO, V2O3, CrO, MnO}$.\n- **Amphoteric (react with both acid & base):** $\\ce{Al2O3, ZnO, BeO, Ga2O3, SnO, SnO2, PbO, PbO2, Cr2O3, V2O5, As2O3, Sb2O3}$.\n- **Acidic (non-metal oxides & high-OS metal oxides):** $\\ce{CO2, SO2, SO3, P4O10, N2O5, Cl2O7, Mn2O7, CrO3}$.\n- **Neutral (only 3 key NCERT ones!):** **$\\ce{CO, NO, N2O}$** (plus $\\ce{H2O}$).\n- **Period 3 left $\\to$ right:** $\\ce{Na2O}$ (strongly basic) $\\to \\ce{MgO}$ (basic) $\\to \\ce{Al2O3}$ (amphoteric) $\\to \\ce{SiO2}$ (weakly acidic) $\\to \\ce{P4O10} \\to \\ce{SO3} \\to \\ce{Cl2O7}$ (strongly acidic).",
      "trap": "Mnemonic for Amphoteric Oxides: **'Be-Zn-Al-Ga-Pb-Sn-Cr(III)-V(V)-As(III)-Sb(III)'** — and NEVER forget the 3 neutral oxides **CO, NO, N₂O**!",
      "diagramSvg": "<svg viewBox=\"0 0 440 155\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Classification of Oxides Matrix\">\n  <rect x=\"4\" y=\"4\" width=\"432\" height=\"147\" rx=\"10\" fill=\"rgba(168,85,247,0.08)\" stroke=\"#a855f7\" stroke-width=\"1.5\"/>\n  <text x=\"220\" y=\"23\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#c084fc\">Oxide Classification &amp; Period 3 Acid–Base Trend</text>\n  <rect x=\"14\" y=\"36\" width=\"98\" height=\"72\" rx=\"7\" fill=\"rgba(59,130,246,0.14)\" stroke=\"#3b82f6\" stroke-width=\"1.2\"/>\n  <text x=\"63\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#60a5fa\">Basic</text>\n  <text x=\"63\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Na₂O, K₂O</text>\n  <text x=\"63\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">MgO, CaO</text>\n  <text x=\"63\" y=\"98\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">V₂O₃, MnO</text>\n\n  <rect x=\"119\" y=\"36\" width=\"108\" height=\"72\" rx=\"7\" fill=\"rgba(245,158,11,0.14)\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/>\n  <text x=\"173\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">Amphoteric</text>\n  <text x=\"173\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Al₂O₃, ZnO, BeO</text>\n  <text x=\"173\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">PbO, SnO, Ga₂O₃</text>\n  <text x=\"173\" y=\"98\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Cr₂O₃, V₂O₅, As₂O₃</text>\n\n  <rect x=\"234\" y=\"36\" width=\"98\" height=\"72\" rx=\"7\" fill=\"rgba(239,68,68,0.14)\" stroke=\"#ef4444\" stroke-width=\"1.2\"/>\n  <text x=\"283\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#ef4444\">Acidic</text>\n  <text x=\"283\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Cl₂O₇, SO₃</text>\n  <text x=\"283\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">P₄O₁₀, CO₂</text>\n  <text x=\"283\" y=\"98\" text-anchor=\"middle\" font-size=\"9\" fill=\"currentColor\">Mn₂O₇, CrO₃</text>\n\n  <rect x=\"339\" y=\"36\" width=\"87\" height=\"72\" rx=\"7\" fill=\"rgba(16,185,129,0.14)\" stroke=\"#10b981\" stroke-width=\"1.2\"/>\n  <text x=\"382\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">Neutral</text>\n  <text x=\"382\" y=\"73\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">CO, NO</text>\n  <text x=\"382\" y=\"91\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">N₂O</text>\n\n  <text x=\"220\" y=\"132\" text-anchor=\"middle\" font-size=\"8.6\" fill=\"currentColor\">Period 3: Na₂O (basic) → MgO → Al₂O₃ (amph.) → SiO₂ → P₄O₁₀ → SO₃ → Cl₂O₇ (acidic)</text>\n</svg>"
    },
    {
      "id": "chem-12-082",
      "type": "problem",
      "subtopic": "Nature of Oxides",
      "q": "**[JEE Main 2 Apr 2026 S2]** Which set contains **all four** types of oxides (basic, acidic, amphoteric, neutral)?\n(A) $\\ce{Na2O, K2O, Al2O3, As2O3}$\n(B) $\\ce{Al2O3, As2O3, CO, NO}$\n(C) $\\ce{K2O, Cl2O7, As2O3, NO}$\n(D) $\\ce{Na2O, N2O, Al2O3, CO}$.",
      "a": "**(C): $\\ce{K2O, Cl2O7, As2O3, NO}$.**\n- $\\ce{K2O}$ = Basic\n- $\\ce{Cl2O7}$ = Acidic\n- $\\ce{As2O3}$ = Amphoteric\n- $\\ce{NO}$ = Neutral\n(Option A lacks acidic & neutral; B lacks basic & acidic; D lacks acidic.)",
      "trap": "$\\ce{As2O3}$ is amphoteric (metalloid oxide in $+3$ state), whereas $\\ce{As2O5}$ is acidic!"
    },
    {
      "id": "chem-12-083",
      "type": "problem",
      "subtopic": "Nature of Oxides",
      "q": "**[JEE Main 5 Apr 2026 S2]** Evaluate:\n- **Statement I:** All 4 pairs $[\\ce{Al2O3, Cr2O3}]$, $[\\ce{Cl2O7, Mn2O7}]$, $[\\ce{Na2O, V2O3}]$, $[\\ce{CO, N2O}]$ contain oxides of the same nature.\n- **Statement II:** Among $\\ce{Na2O, Al2O3, CO, Cl2O7}$, the most basic and most acidic oxides are $\\ce{Na2O}$ and $\\ce{Cl2O7}$.",
      "a": "**Both Statement I and Statement II are TRUE.**\n- $[\\ce{Al2O3, Cr2O3}]$ = both **amphoteric**\n- $[\\ce{Cl2O7, Mn2O7}]$ = both **acidic** ($+7$ OS!)\n- $[\\ce{Na2O, V2O3}]$ = both **basic**\n- $[\\ce{CO, N2O}]$ = both **neutral**",
      "trap": "Memorise vanadium & chromium oxide acidity ladders: $\\ce{V2O3}$ (basic) $\\to \\ce{V2O4}$ (less basic/amph.) $\\to \\ce{V2O5}$ (amphoteric, mainly acidic); $\\ce{CrO}$ (basic) $\\to \\ce{Cr2O3}$ (amph.) $\\to \\ce{CrO3}$ (acidic)!"
    },
    {
      "id": "chem-12-084",
      "type": "problem",
      "subtopic": "Nature of Oxides",
      "q": "**[JEE Main 28 Jan 2025 S2]** Among $\\ce{V2O3, V2O4, V2O5}$, identify the **amphoteric oxide** and the oxidation state of $\\ce{V}$ in the oxoanion formed when it reacts with alkali.",
      "a": "**Amphoteric oxide:** **$\\ce{V2O5}$**; oxidation state of $\\ce{V}$ in vanadate ($\\ce{VO4^{3-}}$) = **$+5$**.\n- Reaction with alkali is a non-redox acid–base reaction:\n$$\\ce{V2O5 + 6OH^- -> 2VO4^{3-} + 3H2O}$$\n- With acid, $\\ce{V2O5}$ gives $\\ce{VO2^+}$ (also $+5$).",
      "trap": "Acid–base dissolution of an amphoteric oxide does NOT change the metal's oxidation state!"
    },
    {
      "id": "chem-12-085",
      "type": "problem",
      "subtopic": "Nature of Oxides",
      "q": "**[JEE Main 22 Jan 2025 S2]** Evaluate:\n- **Statement I:** An element at the extreme left of the periodic table forms acidic oxides.\n- **Statement II:** Acid is formed when water reacts with the oxide of a reactive element at the extreme right of the periodic table.",
      "a": "**Statement I is FALSE; Statement II is TRUE.**\n- Extreme left (alkali metals) form **strongly basic** oxides ($\\ce{Na2O + H2O \\to 2NaOH}$).\n- Extreme right (halogens) form **strongly acidic** oxides ($\\ce{Cl2O7 + H2O \\to 2HClO4}$).",
      "trap": "Direct NCERT Class 11 Ch. 3 reactions: $\\ce{Na2O + H2O \\to 2NaOH}$ and $\\ce{Cl2O7 + H2O \\to 2HClO4}$."
    },
    {
      "id": "chem-12-086",
      "type": "problem",
      "subtopic": "Nature of Oxides",
      "q": "**[JEE Main 2 Apr 2025 S2]** What are the natures of **$\\ce{TeO2}$** and **$\\ce{TeH2}$**, respectively?",
      "a": "**$\\ce{TeO2}$ is oxidising** and **$\\ce{TeH2}$ is acidic**.\n- In $\\ce{TeO2}$, $\\ce{Te}$ is in $+4$ state and readily gets reduced (oxidising nature increases down Group 16 dioxides: $\\ce{SO2}$ is reducing, $\\ce{TeO2}$ is oxidising).\n- Down Group 16 hydrides ($\\ce{H2O < H2S < H2Se < H2Te}$), the $\\ce{E-H}$ bond weakens, so **acidic character increases**.",
      "trap": "NCERT p-Block link: $\\ce{SO2}$ acts as a reducing agent, while $\\ce{TeO2}$ acts as an **oxidising** agent!"
    },
    {
      "id": "chem-12-087",
      "type": "concept",
      "subtopic": "Diagonal Relationships & Anomalous Period 2",
      "q": "Why do **Period-2 elements** ($\\ce{Li}$ to $\\ce{F}$) show anomalous behaviour, and what are the three **diagonal relationships**?",
      "a": "**4 Causes of Period-2 Anomaly:**\n1. Exceptionally **small atomic & ionic size**\n2. **High charge/radius ratio** (high polarising power)\n3. **High electronegativity** & high $\\text{IE}$\n4. **Absence of vacant $d$-orbitals** (max covalency $= 4$; strong $p\\pi\\text{–}p\\pi$ bonding).\n\n**Diagonal Relationships** (similar charge/radius ratio $\\phi$ & EN):\n- **$\\ce{Li}$ – $\\ce{Mg}$** (covalent halides, form nitrides $\\ce{Li3N, Mg3N2}$, carbonates decompose on heating)\n- **$\\ce{Be}$ – $\\ce{Al}$** (amphoteric oxides/hydroxides, covalent $\\ce{BeCl2/AlCl3}$ bridged dimers, passive to conc. $\\ce{HNO3}$, carbides give $\\ce{CH4}$)\n- **$\\ce{B}$ – $\\ce{Si}$** (semiconductors, acidic oxides $\\ce{B2O3/SiO2}$, covalent volatile hydrides).",
      "trap": "Diagonal pairs move **1 right, 1 down** — opposite horizontal & vertical trends cancel, keeping $q/r$ and EN nearly equal!"
    },
    {
      "id": "chem-12-088",
      "type": "problem",
      "subtopic": "Diagonal Relationships & Anomalous Period 2",
      "q": "**[NCERT Exemplar Ch. 3 Q14 & Q33]** (a) Which of $\\ce{Be, P, S, B}$ can show **covalency $> 4$**? (b) Why does $\\ce{[AlF6]^{3-}}$ exist while $\\ce{[BF6]^{3-}}$ does not?",
      "a": "(a) **$\\ce{P}$ and $\\ce{S}$** (Period 3 elements have vacant $3d$ orbitals, forming $\\ce{PF5, PCl6^-, SF6}$).\n(b) Boron ($1s^2 2s^2 2p^1$) has only $4$ valence orbitals ($2s, 2p_x, 2p_y, 2p_z$), so its max covalency is $4$ ($\\ce{BF4^-}$). Aluminium has vacant $3d$ orbitals and easily forms octahedral $\\ce{[AlF6]^{3-}}$.",
      "trap": "Same reason $\\ce{Be}$ forms $\\ce{[BeF4]^{2-}}$ (CN 4) while $\\ce{Al}$ forms $\\ce{[AlF6]^{3-}}$ (CN 6)!"
    },
    {
      "id": "chem-12-089",
      "type": "concept",
      "subtopic": "Hydration Enthalpy & Ionic Mobility",
      "q": "Compare **Hydration Enthalpy ($\\Delta_{\\text{hyd}}H$)**, **Hydrated Radius**, and **Aqueous Ionic Mobility** for Group-1 cations ($\\ce{Li^+}$ to $\\ce{Cs^+}$).",
      "a": "- **Bare ionic radius:** $\\ce{Li^+} < \\ce{Na^+} < \\ce{K^+} < \\ce{Rb^+} < \\ce{Cs^+}$\n- **Charge density ($q/r$) & $|\\Delta_{\\text{hyd}}H|$:** $\\ce{Li^+} > \\ce{Na^+} > \\ce{K^+} > \\ce{Rb^+} > \\ce{Cs^+}$\n- **Hydrated radius (in water):** $\\ce{Li^+(aq)} > \\ce{Na^+(aq)} > \\ce{K^+(aq)} > \\ce{Rb^+(aq)} > \\ce{Cs^+(aq)}$\n- **Ionic mobility & molar conductivity in water:** **$\\ce{Li^+} < \\ce{Na^+} < \\ce{K^+} < \\ce{Rb^+} < \\ce{Cs^+}$**",
      "trap": "Because $\\ce{Li^+}$ has the highest hydration enthalpy ($-506\\text{ kJ/mol}$), it drags the heaviest water shell and moves **SLOWEST** in aqueous solution!"
    },
    {
      "id": "chem-12-090",
      "type": "concept",
      "subtopic": "Hydration Enthalpy & Reducing Power",
      "q": "Why is **Lithium ($\\ce{Li}$)** the **strongest reducing agent in aqueous solution** ($E^\\circ = -3.04\\text{ V}$) despite having the **highest $\\text{IE}_1$** among alkali metals?",
      "a": "Electrode potential depends on the full Born–Haber cycle:\n$$\\Delta H_{\\text{total}} = \\Delta_{\\text{sub}}H + \\text{IE}_1 + \\Delta_{\\text{hyd}}H$$\nAlthough $\\ce{Li}$ has the highest $\\text{IE}_1$ ($520\\text{ kJ/mol}$), its tiny $\\ce{Li^+}$ ion has an extraordinarily **large negative hydration enthalpy** ($-506\\text{ kJ/mol}$), which more than compensates for $\\text{IE}_1$, making $E^\\circ(\\ce{Li^+/Li}) = -3.04\\text{ V}$ the most negative!",
      "trap": "In the **gas phase** (no hydration), $\\ce{Cs}$ is the strongest reducing agent; in **aqueous solution**, **$\\ce{Li}$** is the strongest!"
    },
    {
      "id": "chem-12-091",
      "type": "problem",
      "subtopic": "Mixed Periodicity Synthesis",
      "q": "**[JEE Main 8 Apr 2024 S1]** Match List I with List II:\n- (A) $\\ce{Cl, S}$ | (B) $\\ce{Ge, As}$ | (C) $\\ce{Fr, Ra}$ | (D) $\\ce{F, O}$\nvs (I) Highest electronegativity, (II) Largest atomic size, (III) Metalloids, (IV) Most negative $\\Delta_{eg}H$ in their groups.",
      "a": "- (A) $\\ce{Cl, S} \\to$ **(IV)** Most negative $\\Delta_{eg}H$ in Groups 17 & 16\n- (B) $\\ce{Ge, As} \\to$ **(III)** Metalloids (semi-metals)\n- (C) $\\ce{Fr, Ra} \\to$ **(II)** Largest atomic size in their groups\n- (D) $\\ce{F, O} \\to$ **(I)** Highest electronegativity in their groups",
      "trap": "NCERT lists the 7 metalloids/semi-metals along the zig-zag line: **B, Si, Ge, As, Sb, Te, Po** (At sometimes included)."
    },
    {
      "id": "chem-12-092",
      "type": "problem",
      "subtopic": "Mixed Periodicity Synthesis",
      "q": "**[JEE Main 22 Jan 2025 S1]** Match each order with its periodic property:\n(A) $\\ce{Al^{3+} < Mg^{2+} < Na^+ < F^-}$\n(B) $\\ce{B < C < O < N}$\n(C) $\\ce{B < Al < Mg < K}$\n(D) $\\ce{Si < P < S < Cl}$.",
      "a": "- (A) $\\ce{Al^{3+} < Mg^{2+} < Na^+ < F^-}$ $\\to$ **Ionic radii** (10-$e^-$ isoelectronic)\n- (B) $\\ce{B < C < O < N}$ $\\to$ **First ionisation enthalpy** ($\\ce{N > O}$ swap!)\n- (C) $\\ce{B < Al < Mg < K}$ $\\to$ **Metallic character**\n- (D) $\\ce{Si < P < S < Cl}$ $\\to$ **Electronegativity** (smooth, no $\\ce{P/S}$ swap!)",
      "trap": "Spotting $\\ce{O < N}$ instantly identifies $\\text{IE}_1$, while smooth $\\ce{Si < P < S < Cl}$ identifies electronegativity!"
    },
    {
      "id": "chem-12-093",
      "type": "problem",
      "subtopic": "Mixed Periodicity Synthesis",
      "q": "**[NCERT Exemplar Ch. 3 Q37]** Arrange **$\\ce{N, P, O, S}$** in increasing order of (i) **first ionisation enthalpy ($\\text{IE}_1$)** and (ii) **non-metallic character**.",
      "a": "(i) **$\\text{IE}_1$:** **$\\ce{S} < \\ce{P} < \\ce{O} < \\ce{N}$**\n- Period 3 $<$ Period 2, and half-filled swaps apply in both ($\\ce{P > S}$ and $\\ce{N > O}$).\n(ii) **Non-metallic character:** **$\\ce{P} < \\ce{S} < \\ce{N} < \\ce{O}$**\n- Increases left-to-right and bottom-to-top with NO half-filled anomaly.",
      "trap": "Notice how $\\ce{N/O}$ and $\\ce{P/S}$ flip between $\\text{IE}_1$ and non-metallic/EN orders!"
    },
    {
      "id": "chem-12-094",
      "type": "problem",
      "subtopic": "Mixed Periodicity Synthesis",
      "q": "**[NCERT Exemplar Ch. 3 Q15 & Q16]** (a) Which groups impart characteristic **flame colours** due to low $\\text{IE}$? (b) Which sequence contains ONLY **representative ($s$ & $p$-block) elements**: $(3, 33, 53, 87)$ or $(2, 10, 22, 36)$?",
      "a": "(a) **Group 1 and Group 2** (except $\\ce{Be}$ and $\\ce{Mg}$, whose $\\text{IE}$ is too high for a Bunsen flame to excite valence $e^-$ into the visible region!).\n(b) **$(3, 33, 53, 87)$** = $\\ce{Li}$ (G1), $\\ce{As}$ (G15), $\\ce{I}$ (G17), $\\ce{Fr}$ (G1) — all $s$/$p$-block. In $(2, 10, 22, 36)$, $Z=22$ ($\\ce{Ti}$) is $d$-block.",
      "trap": "Representative (main-group) elements = **$s$-block + $p$-block** (excluding noble gases in some older texts, though NCERT Exemplar Q16 uses $s$ and $p$)."
    },
    {
      "id": "chem-12-095",
      "type": "problem",
      "subtopic": "Mixed Periodicity Synthesis",
      "q": "**[NCERT Exemplar Ch. 3 Q12]** (i) Which block does $Z=57$ belong to? (ii) Write the outer configuration of the last $p$-block element of Period 6 ($Z=86$). (iii) Write the full configuration of the element directly above $Z=43$ in the same group.",
      "a": "(i) $Z=57$ ($\\ce{La}: [\\ce{Xe}]5d^1 6s^2$) $\\to$ **$d$-block**.\n(ii) Last $p$-block element of Period 6 ($\\ce{Rn}, Z=86$) $\\to$ **$4f^{14} 5d^{10} 6s^2 6p^6$**.\n(iii) Directly above $Z=43$ ($\\ce{Tc}$, Period 5, Group 7) is $Z = 43 - 18 = \\mathbf{25}$ ($\\ce{Mn}$): **$1s^2 2s^2 2p^6 3s^2 3p^6 3d^5 4s^2$**.",
      "trap": "To step vertically up from Period 5 to Period 4 in the $d$-block, subtract **$18$**; from Period 6 to Period 5 (for $Z \\ge 72$), subtract **$32$**!"
    },
    {
      "id": "chem-12-096",
      "type": "concept",
      "subtopic": "Acidic Strength of Hydrides & Oxyacids",
      "q": "State the periodic trends in **acidic strength** of (1) binary hydrides ($\\ce{EH}_n$) and (2) oxyacids ($\\ce{H}_m\\ce{EO}_n$).",
      "a": "1. **Binary Hydrides ($\\ce{EH}_n$):**\n   - **Across a period:** Acidity increases with EN ($\\ce{CH4 < NH3 < H2O < HF}$).\n   - **Down a group:** Acidity increases as $\\ce{E-H}$ bond strength **decreases** ($\\ce{HF < HCl < HBr < HI}$; $\\ce{H2O < H2S < H2Se < H2Te}$).\n2. **Oxyacids:**\n   - Same central atom, higher OS $\\implies$ stronger acid: $\\ce{HClO < HClO2 < HClO3 < HClO4}$.\n   - Same OS, higher EN $\\implies$ stronger acid: $\\ce{HOCl > HOBr > HOI}$.",
      "trap": "Classic trap: $\\ce{HF}$ is the **WEAKEST** hydrohalic acid in water (strong $\\ce{H-F}$ bond), whereas $\\ce{HI}$ is the strongest!"
    },
    {
      "id": "chem-12-097",
      "type": "problem",
      "subtopic": "Acidic Strength of Hydrides & Oxyacids",
      "q": "**[JEE Practice]** Arrange the following in increasing order of acidic strength: (a) $\\ce{B2O3, CO2, N2O5, BeO}$ and (b) $\\ce{HClO, HBrO, HIO}$.",
      "a": "(a) **$\\ce{BeO} < \\ce{B2O3} < \\ce{CO2} < \\ce{N2O5}$** (non-metallic character & EN increase across Period 2: amphoteric $\\to$ weakly acidic $\\to$ acidic $\\to$ strongly acidic).\n(b) **$\\ce{HIO} < \\ce{HBrO} < \\ce{HClO}$** (higher EN of $\\ce{Cl}$ pulls electron density away from the $\\ce{O-H}$ bond, easing $\\ce{H^+}$ release).",
      "trap": "For **hydrides**, down-group acidity increases ($\\ce{HI > HCl}$); for **oxyacids**, down-group acidity **decreases** ($\\ce{HOCl > HOI}$)!"
    },
    {
      "id": "chem-12-098",
      "type": "problem",
      "subtopic": "Periodic Trends Mastery",
      "q": "**[JEE Practice]** An element $X$ has $Z = 114$. Predict its **period, group, block, IUPAC systematic name, and general formula of its stable chloride**.",
      "a": "- **Period:** $7$ | **Group:** $14$ (Carbon family, below $\\ce{Pb}$) | **Block:** $p$-block ($[\\ce{Rn}]5f^{14}6d^{10}7s^2 7p^2$).\n- **IUPAC Name:** **Ununquadium (Uuq)** (official name: Flerovium, $\\ce{Fl}$).\n- **Stable chloride:** Due to the strong **inert pair effect** in Period 7 Group 14, $+2$ is much more stable than $+4$ $\\implies$ **$\\ce{XCl2}$**.",
      "trap": "Remember inert pair effect intensifies down Group 14: $\\ce{GeCl4}$ stable, $\\ce{PbCl2 > PbCl4}$, $\\ce{FlCl2}$!"
    },
    {
      "id": "chem-12-099",
      "type": "problem",
      "subtopic": "Periodic Trends Mastery",
      "q": "**[JEE Practice]** Why is $\\text{IE}_1$ of **$\\ce{Zn}$ ($906\\text{ kJ/mol}$)** higher than **$\\ce{Ga}$ ($579\\text{ kJ/mol}$)**, and $\\text{IE}_1$ of **$\\ce{Hg}$ ($1007$)** higher than **$\\ce{Tl}$ ($589$)**?",
      "a": "- $\\ce{Zn}: [\\ce{Ar}]3d^{10}4s^2$ (fully-filled $d^{10}s^2$ configuration, electron removed from penetrating $4s$).\n- $\\ce{Ga}: [\\ce{Ar}]3d^{10}4s^2 4p^1$ (electron removed from higher-energy, well-shielded $4p^1$, leaving a stable $3d^{10}4s^2$ ion).\n- Same for $\\ce{Cd > In}$ and $\\ce{Hg > Tl}$.",
      "trap": "Notice the drop from Group 12 to Group 13 mirrors the Group 2 $\\to$ Group 13 drop ($\\ce{Be > B}$, $\\ce{Mg > Al}$)!"
    },
    {
      "id": "chem-12-100",
      "type": "problem",
      "subtopic": "Periodic Trends Mastery",
      "q": "**[JEE Practice]** Compare the **ionic radii** of $\\ce{Fe^{2+}}$ vs $\\ce{Fe^{3+}}$ and $\\ce{Mn^{2+}}$ vs $\\ce{Mn^{7+}}$. Explain why.",
      "a": "- **$r(\\ce{Fe^{2+}}) > r(\\ce{Fe^{3+}})$** and **$r(\\ce{Mn^{2+}}) > r(\\ce{Mn^{7+}})$**.\n- For the same element ($Z$ fixed), higher positive charge means fewer electrons, less inter-electronic repulsion, and higher $Z_{\\text{eff}}$ per electron $\\implies$ smaller radius.",
      "trap": "Higher positive oxidation state ALWAYS means smaller radius AND higher electronegativity/acidity of its oxide!"
    },
    {
      "id": "chem-12-101",
      "type": "problem",
      "subtopic": "Periodic Trends Mastery",
      "q": "**[JEE Practice]** Which of the following pairs has the **first species larger** than the second?\n(1) $\\ce{N^{3-}}$ vs $\\ce{O^{2-}}$  (2) $\\ce{Al}$ vs $\\ce{Ga}$  (3) $\\ce{K^+}$ vs $\\ce{Cl^-}$  (4) $\\ce{Li^+(aq)}$ vs $\\ce{Cs^+(aq)}$.",
      "a": "**(1), (2), and (4) have the first species larger.**\n- (1) Isoelectronic $10\\,e^-$: $Z(\\ce{N})=7 < Z(\\ce{O})=8 \\implies r(\\ce{N^{3-}}) > r(\\ce{O^{2-}})$ ✓.\n- (2) $d$-block contraction: $r(\\ce{Al}, 143\\text{ pm}) > r(\\ce{Ga}, 135\\text{ pm})$ ✓.\n- (3) Isoelectronic $18\\,e^-$: $Z(\\ce{K})=19 > Z(\\ce{Cl})=17 \\implies r(\\ce{K^+}) < r(\\ce{Cl^-})$ ✗.\n- (4) Hydrated radius: $r(\\ce{Li^+(aq)}) > r(\\ce{Cs^+(aq)})$ ✓.",
      "trap": "Check the '(aq)' tag! Bare $\\ce{Li^+} < \\ce{Cs^+}$, but **hydrated $\\ce{Li^+(aq)} > \\ce{Cs^+(aq)}$**!"
    },
    {
      "id": "chem-12-102",
      "type": "concept",
      "subtopic": "Periodic Trends Mastery",
      "q": "List all **6 key anomalies** in Periodicity that account for >70% of JEE Main traps.",
      "a": "1. **$\\text{IE}_1$ swaps:** $\\ce{Be > B}$, $\\ce{N > O}$, $\\ce{Mg > Al}$, $\\ce{P > S}$.\n2. **$\\text{IE}_2$ swaps:** $\\ce{B > C}$, $\\ce{O > F}$, $\\ce{Li}$ highest in Period 2, $\\ce{Na > Mg}$.\n3. **Group 13/14 $\\text{IE}_1$:** $\\ce{B > Tl > Ga > Al > In}$; $\\ce{Pb > Sn}$.\n4. **$\\Delta_{eg}H$ anomalies:** $\\ce{Cl > F > Br > I}$; $\\ce{S > Se > Te > Po > O}$; $\\ce{Be, Mg, N, Ne}$ endothermic.\n5. **Radius anomalies:** $r(\\ce{Ga}) < r(\\ce{Al})$ (atomic), BUT $r(\\ce{Al^{3+}}) < r(\\ce{Ga^{3+}})$ (ionic); $\\ce{Zr} \\approx \\ce{Hf}$; $r_{\\text{vdW}}(\\ce{Ne}) \\gg r_{\\text{cov}}(\\ce{F})$.\n6. **Oxides:** 3 neutral ($\\ce{CO, NO, N2O}$); $\\ce{Al2O3, ZnO, BeO, Cr2O3, V2O5, PbO, SnO, As2O3}$ amphoteric.",
      "trap": "Revise this single master card 10 minutes before the exam — nearly every Periodicity question hits one of these 6 rules!"
    },
    {
      "id": "chem-12-103",
      "type": "problem",
      "subtopic": "Periodic Trends Mastery",
      "q": "**[JEE Practice]** Find the **period and group** of elements with atomic numbers: (a) $Z = 33$, (b) $Z = 50$, (c) $Z = 79$, (d) $Z = 106$.",
      "a": "Use noble-gas anchors ($2, 10, 18, 36, 54, 86, 118$):\n- (a) $Z = 33$: $36 - 33 = 3$ steps left of $\\ce{Kr}$ (Period 4, G18) $\\implies$ **Period 4, Group 15** ($\\ce{As}$).\n- (b) $Z = 50$: $54 - 50 = 4$ steps left of $\\ce{Xe}$ (Period 5) $\\implies$ **Period 5, Group 14** ($\\ce{Sn}$).\n- (c) $Z = 79$: $86 - 79 = 7$ steps left of $\\ce{Rn}$ (Period 6) $\\implies$ **Period 6, Group 11** ($\\ce{Au}$).\n- (d) $Z = 106$: $106 - 100 = 6 \\implies$ **Period 7, Group 6** ($\\ce{Sg}$).",
      "trap": "Counting backward from the next noble gas ($18, 36, 54, 86, 118$) finds ANY $p$- or late $d$-block group in 3 seconds!"
    },
    {
      "id": "chem-12-104",
      "type": "problem",
      "subtopic": "Periodic Trends Mastery",
      "q": "**[NCERT Exemplar Ch. 3 Q18]** Which of the following statements are **correct**?\n(a) Helium has the highest $\\text{IE}_1$ in the periodic table.\n(b) Chlorine has less negative $\\Delta_{eg}H$ than fluorine.\n(c) Mercury and bromine are liquids at room temperature.\n(d) In any period, atomic (metallic/covalent) radius of the alkali metal is the highest.",
      "a": "**(a), (c), and (d) are CORRECT; (b) is FALSE.**\n- (a) $\\ce{He}$ ($2372\\text{ kJ/mol}$) has the highest $\\text{IE}_1$ ✓.\n- (b) False: $\\ce{Cl}$ ($-349$) is **more** negative than $\\ce{F}$ ($-328$).\n- (c) $\\ce{Hg}$ (metal) and $\\ce{Br2}$ (non-metal) are liquids at $25\\,^\\circ\\text{C}$ ✓.\n- (d) Excluding noble-gas van der Waals radius, Group-1 alkali metal is the largest in each period ✓.",
      "trap": "Remember $\\ce{Ga}$ ($29.8\\,^\\circ\\text{C}$) and $\\ce{Cs}$ ($28.5\\,^\\circ\\text{C}$) are solids at $25\\,^\\circ\\text{C}$ and melt just above room temperature."
    },
    {
      "id": "chem-12-105",
      "type": "problem",
      "subtopic": "Periodic Trends Mastery",
      "q": "**[JEE Practice]** Explain why **$E^\\circ(\\ce{F2/F^-}) = +2.87\\text{ V}$** is higher than **$E^\\circ(\\ce{Cl2/Cl^-}) = +1.36\\text{ V}$**, making $\\ce{F2}$ a stronger oxidising agent than $\\ce{Cl2}$ even though $\\ce{Cl}$ has a more negative $\\Delta_{eg}H$.",
      "a": "Oxidising power in water depends on the sum of three terms:\n$$\\Delta H_{\\text{total}} = \\frac{1}{2}\\Delta_{\\text{diss}}H(\\ce{X2}) + \\Delta_{eg}H(\\ce{X}) + \\Delta_{\\text{hyd}}H(\\ce{X^-})$$\nAlthough $\\Delta_{eg}H(\\ce{F}) = -328$ is slightly less negative than $\\ce{Cl}$ ($-349$), $\\ce{F2}$ has a **much lower bond dissociation enthalpy** ($158$ vs $243\\text{ kJ/mol}$) and $\\ce{F^-}$ has a **much more negative hydration enthalpy** ($-515$ vs $-381\\text{ kJ/mol}$), so $\\ce{F2}$ wins overwhelmingly!",
      "trap": "Two classic Born–Haber reversals in JEE: **$\\ce{Li}$** is the strongest aqueous reductant (hydration wins over $\\text{IE}_1$) and **$\\ce{F2}$** is the strongest aqueous oxidant (hydration + low BDE win over $\\Delta_{eg}H$)!"
    }
  ]
});
