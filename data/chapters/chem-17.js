// JEE Vault v3 — Chemistry: Coordination Compounds (110 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "chem-17",
  "subject": "Chemistry",
  "name": "Coordination Compounds",
  "class": "12",
  "section": "Inorganic Chemistry",
  "priority": "High",
  "weightage": 7.1,
  "upgraded": true,
  "books": "NCERT Class 12 Ch. 5 -> NCERT Exemplar Ch. 9 -> 2024-2026 JEE Main PYQs",
  "strategy": "#1 highest-frequency JEE Main unit (1.9 Q/paper across 57/58 shifts in 2024-2026). Master VBT/magnetic moments, CFT/CFSE, spectrochemical series, stereoisomerism, Werner stoichiometry, and synergic bonding.",
  "cards": [
    {
      "id": "chem-17-001",
      "type": "formula",
      "subtopic": "1.7",
      "q": "Write the spin-only magnetic moment formula ($\\mu$) with symbols, units, and the exact values for $n = 1, 2, 3, 4, 5$ unpaired electrons.",
      "a": "$$\\mu = \\sqrt{n(n+2)}\\text{ BM (Bohr Magneton)}$$\nwhere $n$ = number of unpaired $d$-electrons.\n\n- $n = 1 \\Rightarrow \\sqrt{3} = 1.73\\text{ BM}$\n- $n = 2 \\Rightarrow \\sqrt{8} = 2.83\\text{ BM}$\n- $n = 3 \\Rightarrow \\sqrt{15} = 3.87\\text{ BM}$\n- $n = 4 \\Rightarrow \\sqrt{24} = 4.90\\text{ BM}$\n- $n = 5 \\Rightarrow \\sqrt{35} = 5.92\\text{ BM}$\n\n**Validity:** Valid for first-row ($3d$) transition metal complexes where orbital angular momentum is quenched by the crystal field.",
      "trap": "Quick shortcut: $\\mu$ is always slightly less than $n + 0.9$ (just remember the integer part of $\\mu$ equals $n$: 1.73, 2.83, 3.87, 4.90, 5.92)."
    },
    {
      "id": "chem-17-002",
      "type": "concept",
      "subtopic": "1.7",
      "q": "Compare inner-orbital ($d^2sp^3$) and outer-orbital ($sp^3d^2$) octahedral complexes in Valence Bond Theory (VBT).",
      "a": "- **Inner-orbital ($d^2sp^3$):** Uses inner $(n-1)d$ orbitals ($d_{x^2-y^2}, d_{z^2}$). Usually **low-spin / spin-paired** (with strong-field ligands like $\\ce{CN-}, \\ce{CO}, \\ce{en}, \\ce{NH3}$ for $\\ce{Co^{3+}}$). Example: $\\ce{[Co(NH3)6]^{3+}}$ ($n=0$).\n- **Outer-orbital ($sp^3d^2$):** Uses outer $nd$ orbitals ($4d$). Usually **high-spin / spin-free** (with weak-field ligands like $\\ce{F-}, \\ce{Cl-}, \\ce{H2O}$). Example: $\\ce{[CoF6]^{3-}}$ ($n=4$).",
      "trap": "For $d^1, d^2, d^3$ ions (like $\\ce{Cr^{3+}}$ in $\\ce{[Cr(H2O)6]^{3+}}$), two inner $(n-1)d$ orbitals are ALREADY empty — so they form $d^2sp^3$ inner-orbital complexes even with weak ligands!"
    },
    {
      "id": "chem-17-003",
      "type": "concept",
      "subtopic": "1.7",
      "q": "Compare the oxidation state, hybridisation, geometry, and magnetism of $\\ce{[Ni(CO)4]}$, $\\ce{[Ni(CN)4]^{2-}}$, and $\\ce{[NiCl4]^{2-}}$.",
      "a": "1. $\\ce{[Ni(CO)4]}$: $\\ce{Ni^0}$ ($3d^{10}$ after $4s \\to 3d$ shift) $\\Rightarrow sp^3$, **tetrahedral**, diamagnetic ($n=0$).\n2. $\\ce{[Ni(CN)4]^{2-}}$: $\\ce{Ni^{2+}}$ ($3d^8$, strong $\\ce{CN-}$ pairs electrons) $\\Rightarrow dsp^2$, **square planar**, diamagnetic ($n=0$), colourless.\n3. $\\ce{[NiCl4]^{2-}}$: $\\ce{Ni^{2+}}$ ($3d^8$, weak $\\ce{Cl-}$) $\\Rightarrow sp^3$, **tetrahedral**, paramagnetic ($n=2, \\mu = 2.83\\text{ BM}$).",
      "trap": "Both $\\ce{[Ni(CO)4]}$ and $\\ce{[Ni(CN)4]^{2-}}$ are diamagnetic, yet their geometries are completely different (tetrahedral vs square planar)."
    },
    {
      "id": "chem-17-004",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "Arrange the following complexes in increasing order of their spin-only magnetic moment ($\\mu$): $P = \\ce{[FeF6]^{3-}}$, $Q = \\ce{[V(H2O)6]^{2+}}$, $R = \\ce{[Fe(H2O)6]^{2+}}$.",
      "a": "All three have weak-field ligands (high-spin):\n1. $Q = \\ce{[V(H2O)6]^{2+}}$: $\\ce{V^{2+}}$ ($3d^3$) $\\Rightarrow n = 3,\\; \\mu = \\sqrt{15} = 3.87\\text{ BM}$.\n2. $R = \\ce{[Fe(H2O)6]^{2+}}$: $\\ce{Fe^{2+}}$ ($3d^6$, HS) $\\Rightarrow n = 4,\\; \\mu = \\sqrt{24} = 4.90\\text{ BM}$.\n3. $P = \\ce{[FeF6]^{3-}}$: $\\ce{Fe^{3+}}$ ($3d^5$, HS) $\\Rightarrow n = 5,\\; \\mu = \\sqrt{35} = 5.92\\text{ BM}$.\n\n$$\\text{Increasing order: } Q < R < P$$",
      "trap": "Don't mix up $\\ce{Fe^{2+}}$ ($d^6$, $n=4$) and $\\ce{Fe^{3+}}$ ($d^5$, $n=5$) — always subtract oxidation state from $4s$ first, then $3d$."
    },
    {
      "id": "chem-17-005",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main 27 Jan 2024 S2",
      "q": "Find the spin-only magnetic moment (in BM) of the square planar complex $\\ce{[Pt(NH3)2Cl(NH2CH3)]Cl}$.",
      "a": "1. Oxidation state of Pt: $x + 0 - 1 + 0 - 1 = 0 \\Rightarrow \\ce{Pt^{2+}}$ ($5d^8$).\n2. All $4d$ and $5d$ ($d^8$) metal complexes form **low-spin square planar ($dsp^2$)** complexes due to very large crystal field splitting.\n3. All 8 electrons pair up in 4 $d$-orbitals $\\Rightarrow n = 0$.\n$$\\mu = \\sqrt{0(0+2)} = 0\\text{ BM}$$",
      "trap": "Even if a $5d^8$ ($\\ce{Pt^{2+}}$) or $4d^8$ ($\\ce{Pd^{2+}}$) complex contains only weak $\\ce{Cl-}$ ligands (e.g., $\\ce{[PtCl4]^{2-}}$), it is STILL square planar and diamagnetic ($\\mu = 0$)."
    },
    {
      "id": "chem-17-006",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main 31 Jan 2024 S1",
      "q": "Calculate the spin-only magnetic moment of $\\ce{[Ni(NH3)6]^{2+}}$ in units of $10^{-1}\\text{ BM}$ (nearest integer).",
      "a": "1. $\\ce{Ni^{2+}}$ has configuration $[\\text{Ar}]\\,3d^8$.\n2. In an octahedral field (regardless of ligand strength!), $3d^8$ is always $t_{2g}^6 e_g^2$, giving $n = 2$ unpaired electrons ($sp^3d^2$ outer-orbital).\n3. $$\\mu = \\sqrt{2(2+2)} = \\sqrt{8} = 2.828\\text{ BM} \\approx 28 \\times 10^{-1}\\text{ BM}$$\n\n**Answer:** $28$.",
      "trap": "Students see $\\ce{NH3}$ and wrongly try to pair $3d^8$ electrons in an octahedral complex — in $O_h$ geometry, $d^8$ ALWAYS has $n=2$ (only 2 $e_g$ orbitals exist, so no lower-energy orbital is free for pairing)."
    },
    {
      "id": "chem-17-007",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main 1 Feb 2024 S2",
      "q": "Compare the hybridisation, spin state, and magnetic behaviour of $\\ce{[Co(NH3)6]^{3+}}$ and $\\ce{[CoF6]^{3-}}$.",
      "a": "Both have $\\ce{Co^{3+}}$ ($3d^6$):\n- $\\ce{[Co(NH3)6]^{3+}}$: $\\ce{NH3}$ acts as a strong-field ligand $\\Rightarrow t_{2g}^6 e_g^0$, **$d^2sp^3$ (inner-orbital, spin-paired/low-spin)**, $n=0$, **diamagnetic**.\n- $\\ce{[CoF6]^{3-}}$: $\\ce{F-}$ is a weak-field ligand $\\Rightarrow t_{2g}^4 e_g^2$, **$sp^3d^2$ (outer-orbital, spin-free/high-spin)**, $n=4$, **paramagnetic** ($\\mu = 4.90\\text{ BM}$).",
      "trap": "$\\ce{[Co(NH3)6]^{3+}}$ is $d^2sp^3$ diamagnetic, whereas $\\ce{[Co(NH3)6]^{2+}}$ ($\\ce{Co^{2+}}, d^7$) is $sp^3d^2$ high-spin paramagnetic ($n=3$)!"
    },
    {
      "id": "chem-17-008",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main 29 Jan 2025 S2",
      "q": "Find the spin-only magnetic moments (in BM) of $\\ce{K3[Fe(OH)6]}$ and $\\ce{K4[Fe(OH)6]}$.",
      "a": "$\\ce{OH-}$ is a weak-field ligand (high-spin):\n1. $\\ce{K3[Fe(OH)6]}$: $\\ce{Fe^{3+}}$ ($3d^5$, HS) $\\Rightarrow t_{2g}^3 e_g^2,\\; n = 5$\n$$\\mu = \\sqrt{5(7)} = \\sqrt{35} = 5.92\\text{ BM}$$\n2. $\\ce{K4[Fe(OH)6]}$: $\\ce{Fe^{2+}}$ ($3d^6$, HS) $\\Rightarrow t_{2g}^4 e_g^2,\\; n = 4$\n$$\\mu = \\sqrt{4(6)} = \\sqrt{24} = 4.90\\text{ BM}$$",
      "trap": "Contrast with $\\ce{K3[Fe(CN)6]}$ ($n=1, 1.73\\text{ BM}$) and $\\ce{K4[Fe(CN)6]}$ ($n=0, 0\\text{ BM}$) where strong $\\ce{CN-}$ pairs the electrons."
    },
    {
      "id": "chem-17-009",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main Apr 2025",
      "q": "Determine the hybridisation and number of unpaired electrons in $\\ce{[MnCl6]^{3-}}$.",
      "a": "1. Oxidation state of Mn: $x - 6 = -3 \\Rightarrow \\ce{Mn^{3+}}$ ($3d^4$).\n2. $\\ce{Cl-}$ is a weak-field ligand $\\Rightarrow$ high-spin ($t_{2g}^3 e_g^1$).\n3. No inner $3d$ pairing occurs $\\Rightarrow$ **$sp^3d^2$ (outer-orbital)** with **$n = 4$ unpaired electrons** ($\\mu = 4.90\\text{ BM}$).",
      "trap": "With $\\ce{CN-}$, $\\ce{[Mn(CN)6]^{3-}}$ ($\\ce{Mn^{3+}}, d^4$) becomes low-spin $d^2sp^3$ ($t_{2g}^4 e_g^0$) with $n=2$ unpaired electrons."
    },
    {
      "id": "chem-17-010",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main Jan 2026",
      "q": "Arrange the low-spin octahedral complexes of $\\ce{Cr^{3+}}$, $\\ce{Mn^{3+}}$, $\\ce{Fe^{3+}}$, and $\\ce{Co^{3+}}$ in decreasing order of unpaired electrons.",
      "a": "In a strong octahedral field (filling $t_{2g}$ completely before $e_g$):\n- $\\ce{Cr^{3+}}$ ($d^3$): $t_{2g}^3 e_g^0 \\Rightarrow n = 3$\n- $\\ce{Mn^{3+}}$ ($d^4$): $t_{2g}^4 e_g^0 \\Rightarrow n = 2$\n- $\\ce{Fe^{3+}}$ ($d^5$): $t_{2g}^5 e_g^0 \\Rightarrow n = 1$\n- $\\ce{Co^{3+}}$ ($d^6$): $t_{2g}^6 e_g^0 \\Rightarrow n = 0$\n\n$$\\text{Decreasing order: } \\ce{Cr^{3+}} (3) > \\ce{Mn^{3+}} (2) > \\ce{Fe^{3+}} (1) > \\ce{Co^{3+}} (0)$$",
      "trap": "For high-spin complexes of the same ions, the order is totally different: $\\ce{Fe^{3+}}(5) > \\ce{Mn^{3+}}(4) = \\ce{Co^{3+}}(4) > \\ce{Cr^{3+}}(3)$."
    },
    {
      "id": "chem-17-011",
      "type": "trap",
      "subtopic": "1.7",
      "pyq": "JEE Main Jan 2026",
      "q": "Why is $\\ce{[Ni(PPh3)2Cl2]}$ paramagnetic ($\\mu = 2.83\\text{ BM}$), even though $\\ce{PPh3}$ is a strong-field ligand?",
      "a": "The bulky triphenylphosphine ($\\ce{PPh3}$) ligands create strong steric repulsion around the small $\\ce{Ni^{2+}}$ ($3d^8$) ion, forcing **tetrahedral ($sp^3$)** geometry instead of square planar.\n\nIn tetrahedral geometry ($e^4 t_2^4$): $n = 2$ unpaired electrons $\\Rightarrow \\mu = \\sqrt{8} = 2.83\\text{ BM}$, $\\text{CFSE} = -0.8\\Delta_t$.",
      "trap": "In contrast, the larger $4d$ metal complex $\\ce{[Pd(PPh3)2Cl2]}$ is square planar ($dsp^2$) and diamagnetic ($n=0$)."
    },
    {
      "id": "chem-17-012",
      "type": "problem",
      "subtopic": "1.7",
      "pyq": "JEE Main Apr 2026",
      "q": "Calculate the sum of unpaired electrons in the following five octahedral configurations: $d^3$, $d^4$ (low-spin), $d^5$ (high-spin), $d^6$ (high-spin), and $d^7$ (low-spin).",
      "a": "- $d^3$: $t_{2g}^3 e_g^0 \\Rightarrow n = 3$\n- $d^4$ (LS): $t_{2g}^4 e_g^0 \\Rightarrow n = 2$\n- $d^5$ (HS): $t_{2g}^3 e_g^2 \\Rightarrow n = 5$\n- $d^6$ (HS): $t_{2g}^4 e_g^2 \\Rightarrow n = 4$\n- $d^7$ (LS): $t_{2g}^6 e_g^1 \\Rightarrow n = 1$\n\n$$\\text{Total} = 3 + 2 + 5 + 4 + 1 = 15$$",
      "trap": "Always verify $d^7$ low-spin: 6 electrons fill $t_{2g}^6$ and the 7th enters $e_g^1$, leaving exactly $1$ unpaired electron."
    },
    {
      "id": "chem-17-013",
      "type": "trap",
      "subtopic": "1.7",
      "q": "What are the key limitations of Valence Bond Theory (VBT) in coordination compounds (NCERT)?",
      "a": "1. Involves many assumptions and gives **no quantitative interpretation** of magnetic data.\n2. **Cannot explain the colour** (electronic spectra) of coordination compounds.\n3. Gives no quantitative account of thermodynamic/kinetic stability.\n4. Does not distinguish cleanly between **weak-field and strong-field ligands**.\n5. Fails to predict exact geometry for 4-coordinate complexes (tetrahedral vs square planar) without magnetic data.",
      "trap": "VBT explains $\\ce{[Cu(NH3)4]^{2+}}$ ($dsp^2$) only by artificially promoting the 9th $3d$ electron to $4p$, which predicts easy oxidation to $\\ce{Cu^{3+}}$ — contrary to observation."
    },
    {
      "id": "chem-17-014",
      "type": "diagram",
      "subtopic": "1.8",
      "q": "Compare the $d$-orbital crystal field splitting diagrams for octahedral ($\\Delta_o$) and tetrahedral ($\\Delta_t$) fields.",
      "a": "- **Octahedral ($O_h$):** Ligands approach along $x, y, z$ axes $\\Rightarrow$ axial orbitals $e_g$ ($d_{x^2-y^2}, d_{z^2}$) rise by $+0.6\\Delta_o$ ($+\\frac{3}{5}\\Delta_o$); non-axial $t_{2g}$ ($d_{xy}, d_{yz}, d_{xz}$) drop by $-0.4\\Delta_o$ ($-\\frac{2}{5}\\Delta_o$).\n- **Tetrahedral ($T_d$):** Ligands approach between axes $\\Rightarrow$ $t_2$ rises by $+0.4\\Delta_t$ and $e$ drops by $-0.6\\Delta_t$.\n$$\\Delta_t = \\frac{4}{9}\\Delta_o$$",
      "trap": "Notice tetrahedral labels are $e$ and $t_2$ (NO subscript '$g$' because a tetrahedron lacks a centre of inversion!).",
      "diagramSvg": "<svg viewBox=\"0 0 420 205\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"105\" y=\"18\" fill=\"#10b981\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Octahedral (Δo)</text>\n  <text x=\"315\" y=\"18\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Tetrahedral (Δt = 4/9 Δo)</text>\n  <line x1=\"210\" y1=\"10\" x2=\"210\" y2=\"195\" stroke=\"#334155\" stroke-dasharray=\"4 3\" stroke-width=\"1\"/>\n  <!-- Octahedral barycenter -->\n  <line x1=\"25\" y1=\"108\" x2=\"185\" y2=\"108\" stroke=\"#64748b\" stroke-dasharray=\"3 3\" stroke-width=\"1\"/>\n  <text x=\"20\" y=\"104\" fill=\"#94a3b8\" font-size=\"9\" font-family=\"Inter,sans-serif\">0</text>\n  <!-- Octahedral eg (+0.6) -->\n  <line x1=\"65\" y1=\"52\" x2=\"105\" y2=\"52\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <line x1=\"115\" y1=\"52\" x2=\"155\" y2=\"52\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <text x=\"110\" y=\"42\" fill=\"#fbbf24\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">eg (+0.6 Δo)</text>\n  <text x=\"110\" y=\"66\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">dx²-y², dz²</text>\n  <!-- Octahedral t2g (-0.4) -->\n  <line x1=\"45\" y1=\"150\" x2=\"80\" y2=\"150\" stroke=\"#10b981\" stroke-width=\"2.5\"/>\n  <line x1=\"90\" y1=\"150\" x2=\"125\" y2=\"150\" stroke=\"#10b981\" stroke-width=\"2.5\"/>\n  <line x1=\"135\" y1=\"150\" x2=\"170\" y2=\"150\" stroke=\"#10b981\" stroke-width=\"2.5\"/>\n  <text x=\"108\" y=\"166\" fill=\"#34d399\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">t2g (−0.4 Δo)</text>\n  <text x=\"108\" y=\"180\" fill=\"#cbd5e1\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">dxy, dyz, dxz</text>\n  <!-- Tetrahedral barycenter -->\n  <line x1=\"235\" y1=\"108\" x2=\"395\" y2=\"108\" stroke=\"#64748b\" stroke-dasharray=\"3 3\" stroke-width=\"1\"/>\n  <!-- Tetrahedral t2 (+0.4) -->\n  <line x1=\"255\" y1=\"78\" x2=\"290\" y2=\"78\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <line x1=\"300\" y1=\"78\" x2=\"335\" y2=\"78\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <line x1=\"345\" y1=\"78\" x2=\"380\" y2=\"78\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <text x=\"318\" y=\"67\" fill=\"#fbbf24\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">t2 (+0.4 Δt)</text>\n  <!-- Tetrahedral e (-0.6) -->\n  <line x1=\"275\" y1=\"142\" x2=\"315\" y2=\"142\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/>\n  <line x1=\"325\" y1=\"142\" x2=\"365\" y2=\"142\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/>\n  <text x=\"320\" y=\"158\" fill=\"#38bdf8\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">e (−0.6 Δt)</text>\n  <text x=\"320\" y=\"174\" fill=\"#94a3b8\" font-size=\"8.5\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">No 'g' (no inversion centre)</text>\n</svg>"
    },
    {
      "id": "chem-17-015",
      "type": "formula",
      "subtopic": "1.8",
      "q": "Write the NCERT Crystal Field Stabilisation Energy (CFSE) formulas for octahedral and tetrahedral complexes, and note the pairing-energy ($P$) convention.",
      "a": "**Octahedral ($O_h$):**\n$$\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o \\; (+ \\text{net extra } nP \\text{ if asked})$$\n**Tetrahedral ($T_d$, always high-spin):**\n$$\\text{CFSE} = (-0.6\\,n_{e} + 0.4\\,n_{t_2})\\Delta_t$$\n\n**NCERT vs LibreTexts $P$-convention:** JEE Main numericals (following NCERT) usually quote the pure splitting energy without $P$. When $P$ is included, add net extra pairs over the free ion: $+1P$ ($d^4$ LS), $+2P$ ($d^5, d^6$ LS), $+1P$ ($d^7$ LS).",
      "trap": "In tetrahedral complexes, $\\Delta_t = \\frac{4}{9}\\Delta_o < P$ almost always — so tetrahedral complexes are ALWAYS high-spin."
    },
    {
      "id": "chem-17-016",
      "type": "concept",
      "subtopic": "1.8",
      "q": "Recite the complete NCERT Spectrochemical Series from weakest-field to strongest-field ligand.",
      "a": "$$\\ce{I- < Br- < SCN- < Cl- < S^{2-} < F- < OH- < C2O4^{2-} < H2O < NCS- < edta^{4-} < NH3 < en < CN- < CO}$$\n\n**Memory cue (Donor atom rule):**\nHalide / S-donors (weakest) $<$ O-donors $<$ N-donors $<$ C-donors (strongest).",
      "trap": "Notice $\\ce{SCN-}$ (S-bonded, weak) is near $\\ce{Br-}/\\ce{Cl-}$, while $\\ce{NCS-}$ (N-bonded, stronger) sits ABOVE $\\ce{H2O}$! Also $\\ce{C2O4^{2-}} < \\ce{H2O}$."
    },
    {
      "id": "chem-17-017",
      "type": "concept",
      "subtopic": "1.8",
      "q": "What condition determines whether an octahedral $d^4\\text{–}d^7$ complex is high-spin or low-spin?",
      "a": "Compare crystal field splitting energy ($\\Delta_o$) with electron pairing energy ($P$):\n- **$\\Delta_o < P$ (Weak-field ligands):** Electrons enter $e_g$ before pairing in $t_{2g}$ $\\Rightarrow$ **High-spin** complex (e.g., $d^4: t_{2g}^3 e_g^1$).\n- **$\\Delta_o > P$ (Strong-field ligands):** Electrons pair in $t_{2g}$ before entering $e_g$ $\\Rightarrow$ **Low-spin** complex (e.g., $d^4: t_{2g}^4 e_g^0$).",
      "trap": "For $d^1, d^2, d^3, d^8, d^9, d^{10}$ in octahedral geometry, high-spin and low-spin configurations are IDENTICAL."
    },
    {
      "id": "chem-17-018",
      "type": "concept",
      "subtopic": "1.8",
      "q": "List the four main factors that increase the crystal field splitting energy ($\\Delta_o$).",
      "a": "1. **Ligand strength:** Higher in spectrochemical series $\\Rightarrow$ larger $\\Delta_o$.\n2. **Oxidation state of metal:** Higher positive charge pulls ligands closer $\\Rightarrow \\Delta_o(\\ce{M^{3+}}) > \\Delta_o(\\ce{M^{2+}})$ (by ~50%).\n3. **Principal quantum number ($3d < 4d < 5d$):** Going down a group increases $\\Delta_o$ by ~30–50% per period (more diffuse $4d/5d$ orbitals overlap strongly).\n4. **Geometry:** $\\Delta_{\\text{sq. planar}} \\approx 1.3\\Delta_o > \\Delta_o > \\Delta_t = \\frac{4}{9}\\Delta_o$.",
      "trap": "Because $\\Delta_o$ jumps sharply from $3d$ to $4d/5d$, practically ALL $4d$ and $5d$ complexes are low-spin."
    },
    {
      "id": "chem-17-019",
      "type": "trap",
      "subtopic": "1.8",
      "q": "Which $\\ce{Co^{3+}}$ ($d^6$) octahedral complexes are surprisingly LOW-SPIN even with oxygen-donor ligands?",
      "a": "$\\ce{[Co(H2O)6]^{3+}}$ and $\\ce{[Co(C2O4)3]^{3-}}$ are **low-spin, diamagnetic** ($t_{2g}^6 e_g^0$, $n = 0$, $\\text{CFSE} = -2.4\\Delta_o$).\n\nBecause $\\ce{Co^{3+}}$ has a high $+3$ charge and small radius, $\\Delta_o > P$ even with $\\ce{H2O}$ and $\\ce{ox^{2-}}$. Among common ligands, **only $\\ce{F-}$** gives high-spin $\\ce{[CoF6]^{3-}}$ ($t_{2g}^4 e_g^2, n = 4$).",
      "trap": "This is one of the most repeated JEE Main traps (tested again in Jan 2026 with $\\ce{[Co(ox)3]^{3-}}$)!"
    },
    {
      "id": "chem-17-020",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main 22 Jan 2025 S1",
      "q": "Which octahedral complex has **zero CFSE**: $\\ce{K3[Fe(SCN)6]}$, $\\ce{K4[Fe(CN)6]}$, $\\ce{[Co(NH3)6]Cl3}$, or $\\ce{[Cr(H2O)6]Cl3}$?",
      "a": "CFSE $= 0$ in octahedral complexes occurs for **$d^0$, high-spin $d^5$, and $d^{10}$**.\n\nIn $\\ce{K3[Fe(SCN)6]}$, $\\ce{Fe^{3+}}$ is $3d^5$ and $\\ce{SCN-}$ is a weak-field ligand $\\Rightarrow t_{2g}^3 e_g^2$:\n$$\\text{CFSE} = (-0.4\\times 3 + 0.6\\times 2)\\Delta_o = (-1.2 + 1.2)\\Delta_o = 0$$\n\n**Answer:** $\\ce{K3[Fe(SCN)6]}$.",
      "trap": "Other zero-CFSE ions: $d^0$ ($\\ce{Ti^{4+}}, \\ce{Sc^{3+}}$), $d^5$ HS ($\\ce{Mn^{2+}}, \\ce{Fe^{3+}}$ with weak ligands), $d^{10}$ ($\\ce{Zn^{2+}}, \\ce{Cu+}$)."
    },
    {
      "id": "chem-17-021",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main 29 Jan 2025 S1",
      "q": "Arrange $\\ce{[Mn(CN)6]^{3-}}$, $\\ce{[Co(CN)6]^{4-}}$, $\\ce{[Fe(CN)6]^{3-}}$, and $\\ce{[Fe(CN)6]^{4-}}$ in increasing order of CFSE magnitude.",
      "a": "All have strong-field $\\ce{CN-}$ (low-spin):\n1. $\\ce{[Mn(CN)6]^{3-}}$ ($\\ce{Mn^{3+}}, d^4 \\Rightarrow t_{2g}^4 e_g^0$): $\\text{CFSE} = -1.6\\Delta_o$\n2. $\\ce{[Co(CN)6]^{4-}}$ ($\\ce{Co^{2+}}, d^7 \\Rightarrow t_{2g}^6 e_g^1$): $\\text{CFSE} = (-2.4 + 0.6)\\Delta_o = -1.8\\Delta_o$\n3. $\\ce{[Fe(CN)6]^{3-}}$ ($\\ce{Fe^{3+}}, d^5 \\Rightarrow t_{2g}^5 e_g^0$): $\\text{CFSE} = -2.0\\Delta_o$\n4. $\\ce{[Fe(CN)6]^{4-}}$ ($\\ce{Fe^{2+}}, d^6 \\Rightarrow t_{2g}^6 e_g^0$): $\\text{CFSE} = -2.4\\Delta_o$\n\n$$\\ce{[Mn(CN)6]^{3-}} < \\ce{[Co(CN)6]^{4-}} < \\ce{[Fe(CN)6]^{3-}} < \\ce{[Fe(CN)6]^{4-}}$$",
      "trap": "Low-spin $d^6$ ($-2.4\\Delta_o$) has the maximum possible CFSE magnitude among all octahedral configurations."
    },
    {
      "id": "chem-17-022",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main Jan 2026",
      "q": "Calculate the ratio of CFSE (magnitude) of $\\ce{[Co(ox)3]^{3-}}$ to $\\ce{[Cr(ox)3]^{3-}}$ (assuming similar $\\Delta_o$).",
      "a": "1. $\\ce{[Co(ox)3]^{3-}}$: $\\ce{Co^{3+}}$ ($d^6$) with $\\ce{ox^{2-}}$ is **low-spin** ($t_{2g}^6 e_g^0$):\n$$\\text{CFSE}_1 = -0.4(6)\\Delta_o = -2.4\\Delta_o$$\n2. $\\ce{[Cr(ox)3]^{3-}}$: $\\ce{Cr^{3+}}$ ($d^3 \\Rightarrow t_{2g}^3 e_g^0$):\n$$\\text{CFSE}_2 = -0.4(3)\\Delta_o = -1.2\\Delta_o$$\n$$\\text{Ratio} = \\frac{-2.4\\Delta_o}{-1.2\\Delta_o} = 2$$",
      "trap": "If you mistakenly treated $\\ce{[Co(ox)3]^{3-}}$ as high-spin ($-0.4\\Delta_o$), you would get $1/3$ instead of $2$!"
    },
    {
      "id": "chem-17-023",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main Apr 2026",
      "q": "Find the tetrahedral CFSE (in units of $\\Delta_t$) for $d^2, d^4, d^6$, and $d^8$ metal ions.",
      "a": "Tetrahedral complexes are always high-spin ($e$ at $-0.6\\Delta_t$, $t_2$ at $+0.4\\Delta_t$):\n- $d^2$ ($e^2 t_2^0$): $-0.6(2) = -1.2\\Delta_t$\n- $d^4$ ($e^2 t_2^2$): $-0.6(2) + 0.4(2) = -0.4\\Delta_t$\n- $d^6$ ($e^3 t_2^3$): $-0.6(3) + 0.4(3) = -0.6\\Delta_t$\n- $d^8$ ($e^4 t_2^4$): $-0.6(4) + 0.4(4) = -0.8\\Delta_t$",
      "trap": "In tetrahedral fields, the maximum CFSE magnitude is at $d^2$ and $d^7$ ($-1.2\\Delta_t$), and CFSE $= 0$ at $d^0, d^5, d^{10}$."
    },
    {
      "id": "chem-17-024",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "Arrange $\\ce{[Co(CN)6]^{3-}}$, $\\ce{[Co(NH3)6]^{3+}}$, $\\ce{[Co(NH3)5(H2O)]^{3+}}$, and $\\ce{[CoCl(NH3)5]^{2+}}$ in increasing order of wavelength ($\\lambda$) of light absorbed.",
      "a": "Energy absorbed: $E = \\Delta_o = \\frac{hc}{\\lambda} \\implies \\lambda \\propto \\frac{1}{\\Delta_o}$.\n\nLigand strength order: $\\ce{CN-} > \\ce{NH3} > \\ce{H2O} > \\ce{Cl-}$.\nTherefore $\\Delta_o$ decreases in the same order, and **absorbed wavelength $\\lambda$ increases**:\n$$\\ce{[Co(CN)6]^{3-}} < \\ce{[Co(NH3)6]^{3+}} < \\ce{[Co(NH3)5(H2O)]^{3+}} < \\ce{[CoCl(NH3)5]^{2+}}$$",
      "trap": "Read carefully whether the question asks for **wavelength ($\\lambda \\propto 1/\\Delta_o$)** or **wavenumber ($\\bar{\\nu} \\propto \\Delta_o$)** — they are exact reverses!"
    },
    {
      "id": "chem-17-025",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main Apr 2026",
      "q": "Arrange the $\\ce{Cr(III)}$ complexes in decreasing order of crystal field splitting $\\Delta_o$: $\\ce{[Cr(CN)6]^{3-}}$, $\\ce{[Cr(en)3]^{3+}}$, $\\ce{[Cr(H2O)6]^{3+}}$, $\\ce{[CrF6]^{3-}}$.",
      "a": "From the spectrochemical series ($\\ce{CN-} > \\ce{en} > \\ce{H2O} > \\ce{F-}$):\n$$\\ce{[Cr(CN)6]^{3-}} (26600) > \\ce{[Cr(en)3]^{3+}} (22300) > \\ce{[Cr(H2O)6]^{3+}} (17400) > \\ce{[CrF6]^{3-}} (15060)\\text{ cm}^{-1}$$",
      "trap": "Notice $\\Delta_o$ is directly proportional to the absorbed wavenumber $\\bar{\\nu}$ (in $\\text{cm}^{-1}$)."
    },
    {
      "id": "chem-17-026",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main 8 Apr 2024 S1",
      "q": "How many of the following aqua complexes have an **even** number of electrons in $t_{2g}$ orbitals: $\\ce{[Ti(H2O)6]^{3+}}$, $\\ce{[V(H2O)6]^{2+}}$, $\\ce{[Cr(H2O)6]^{2+}}$, $\\ce{[Fe(H2O)6]^{2+}}$, $\\ce{[Co(H2O)6]^{2+}}$, $\\ce{[Ni(H2O)6]^{2+}}$?",
      "a": "$\\ce{H2O}$ is weak-field for all $+2$ ions:\n- $\\ce{Ti^{3+}}$ ($d^1$): $t_{2g}^1$ (odd)\n- $\\ce{V^{2+}}$ ($d^3$): $t_{2g}^3$ (odd)\n- $\\ce{Cr^{2+}}$ ($d^4$, HS): $t_{2g}^3 e_g^1$ (odd)\n- $\\ce{Fe^{2+}}$ ($d^6$, HS): $t_{2g}^4 e_g^2$ (**even**)\n- $\\ce{Co^{2+}}$ ($d^7$, HS): $t_{2g}^5 e_g^2$ (odd)\n- $\\ce{Ni^{2+}}$ ($d^8$): $t_{2g}^6 e_g^2$ (**even**)\n\nCount of even $t_{2g}$ complexes = **2** (and if $\\ce{[Cu(H2O)6]^{2+}}$ $t_{2g}^6 e_g^3$ is included, it adds 1 more → 3).",
      "trap": "Always write out both $t_{2g}$ and $e_g$ explicitly; don't confuse total $d$-electrons with $t_{2g}$ electrons!"
    },
    {
      "id": "chem-17-027",
      "type": "problem",
      "subtopic": "1.8",
      "pyq": "JEE Main Jan 2026",
      "q": "How many electrons occupy the $t_{2g}$ orbitals in $\\ce{[Co(en)2(NH3)Cl]Cl2}$?",
      "a": "1. Oxidation state of Co: $x + 0 + 0 - 1 - 2 = 0 \\Rightarrow \\ce{Co^{3+}}$ ($3d^6$).\n2. With strong-field $\\ce{en}$ and $\\ce{NH3}$ around $\\ce{Co^{3+}}$, the complex is **low-spin** ($t_{2g}^6 e_g^0$).\n\n**Number of $t_{2g}$ electrons = $6$.**",
      "trap": "Even with one $\\ce{Cl-}$ ligand, the average ligand field of two $\\ce{en}$ + one $\\ce{NH3}$ on $\\ce{Co^{3+}}$ keeps the complex low-spin ($t_{2g}^6$)."
    },
    {
      "id": "chem-17-028",
      "type": "problem",
      "subtopic": "1.8",
      "q": "If the octahedral crystal field splitting $\\Delta_o$ of a metal complex is $18{,}000\\text{ cm}^{-1}$, calculate $\\Delta_t$ for the corresponding tetrahedral complex with the same metal and ligands (NCERT Exemplar).",
      "a": "Using the CFT relation $\\Delta_t = \\frac{4}{9}\\Delta_o$:\n$$\\Delta_t = \\frac{4}{9} \\times 18{,}000\\text{ cm}^{-1} = 8{,}000\\text{ cm}^{-1}$$",
      "trap": "Why $\\frac{4}{9}$? Two-thirds comes from having 4 ligands instead of 6 ($4/6 = 2/3$), and another $2/3$ comes from indirect orbital-ligand approach ($2/3 \\times 2/3 = 4/9$)."
    },
    {
      "id": "chem-17-029",
      "type": "trap",
      "subtopic": "1.8",
      "q": "What is the main limitation of Crystal Field Theory (CFT) noted in NCERT?",
      "a": "CFT treats ligands purely as **point charges/dipoles** (100% ionic electrostatic model) and ignores covalent overlap ($\\pi$-bonding).\n\nConsequently, CFT **cannot explain why neutral $\\ce{CO}$ and $\\ce{NH3}$ are stronger-field ligands than anionic $\\ce{F-}, \\ce{OH-}, \\ce{Cl-}$** in the spectrochemical series (explained by Ligand Field Theory / MOT).",
      "trap": "If CFT were purely electrostatic, anionic ligands ($\\ce{F-}, \\ce{OH-}$) would always sit at the top of the spectrochemical series — in reality, neutral $\\ce{CO}$ is the strongest!"
    },
    {
      "id": "chem-17-030",
      "type": "diagram",
      "subtopic": "1.6",
      "q": "Distinguish between *fac* (facial) and *mer* (meridional) isomers of an octahedral $\\ce{[Ma3b3]}$ complex.",
      "a": "- ***fac* (facial):** All three identical ligands ($a$) occupy adjacent corners of **one triangular face** of the octahedron (all $a\\text{–}M\\text{–}a$ angles $= 90^\\circ$).\n- ***mer* (meridional):** Three identical ligands occupy a **meridian** around the octahedron (one $a\\text{–}M\\text{–}a$ angle $= 180^\\circ$, two $= 90^\\circ$).\n\nBoth *fac* and *mer* are **optically inactive** (have planes of symmetry). Example: $\\ce{[Co(NH3)3(NO2)3]}$.",
      "trap": "$\\ce{[Ma3b3]}$ has **2 geometrical isomers** and **0 optical isomers** (total = 2 stereoisomers).",
      "diagramSvg": "<svg viewBox=\"0 0 420 185\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"105\" y=\"18\" fill=\"#10b981\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">fac-[Ma3b3] (90° all a–M–a)</text>\n  <text x=\"315\" y=\"18\" fill=\"#a78bfa\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">mer-[Ma3b3] (one 180° a–M–a)</text>\n  <line x1=\"210\" y1=\"10\" x2=\"210\" y2=\"175\" stroke=\"#334155\" stroke-dasharray=\"4 3\"/>\n  <!-- fac octahedron -->\n  <polygon points=\"105,40 148,112 62,112\" fill=\"#10b981\" fill-opacity=\"0.18\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n  <line x1=\"105\" y1=\"40\" x2=\"105\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"55\" y1=\"96\" x2=\"155\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"62\" y1=\"112\" x2=\"148\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <circle cx=\"105\" cy=\"96\" r=\"10\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  <text x=\"105\" y=\"100\" fill=\"#f8fafc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">M</text>\n  <circle cx=\"105\" cy=\"40\" r=\"8\" fill=\"#10b981\"/><text x=\"105\" y=\"43\" fill=\"#022c22\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">a</text>\n  <circle cx=\"62\" cy=\"112\" r=\"8\" fill=\"#10b981\"/><text x=\"62\" y=\"115\" fill=\"#022c22\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">a</text>\n  <circle cx=\"148\" cy=\"112\" r=\"8\" fill=\"#10b981\"/><text x=\"148\" y=\"115\" fill=\"#022c22\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">a</text>\n  <circle cx=\"105\" cy=\"152\" r=\"8\" fill=\"#475569\"/><text x=\"105\" y=\"155\" fill=\"#f8fafc\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">b</text>\n  <circle cx=\"55\" cy=\"80\" r=\"8\" fill=\"#475569\"/><text x=\"55\" y=\"83\" fill=\"#f8fafc\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">b</text>\n  <circle cx=\"155\" cy=\"80\" r=\"8\" fill=\"#475569\"/><text x=\"155\" y=\"83\" fill=\"#f8fafc\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">b</text>\n  <!-- mer octahedron -->\n  <path d=\"M 315 40 L 365 96 L 315 152\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/>\n  <line x1=\"315\" y1=\"40\" x2=\"315\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"265\" y1=\"96\" x2=\"365\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"275\" y1=\"112\" x2=\"355\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <circle cx=\"315\" cy=\"96\" r=\"10\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  <text x=\"315\" y=\"100\" fill=\"#f8fafc\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">M</text>\n  <circle cx=\"315\" cy=\"40\" r=\"8\" fill=\"#a78bfa\"/><text x=\"315\" y=\"43\" fill=\"#1e1b4b\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">a</text>\n  <circle cx=\"365\" cy=\"96\" r=\"8\" fill=\"#a78bfa\"/><text x=\"365\" y=\"99\" fill=\"#1e1b4b\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">a</text>\n  <circle cx=\"315\" cy=\"152\" r=\"8\" fill=\"#a78bfa\"/><text x=\"315\" y=\"155\" fill=\"#1e1b4b\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">a</text>\n  <circle cx=\"265\" cy=\"96\" r=\"8\" fill=\"#475569\"/><text x=\"265\" y=\"99\" fill=\"#f8fafc\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">b</text>\n  <circle cx=\"275\" cy=\"112\" r=\"8\" fill=\"#475569\"/><text x=\"275\" y=\"115\" fill=\"#f8fafc\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">b</text>\n  <circle cx=\"355\" cy=\"80\" r=\"8\" fill=\"#475569\"/><text x=\"355\" y=\"83\" fill=\"#f8fafc\" font-size=\"9\" font-weight=\"700\" text-anchor=\"middle\">b</text>\n</svg>"
    },
    {
      "id": "chem-17-031",
      "type": "formula",
      "subtopic": "1.6",
      "q": "Master table of Geometrical Isomers (GI) in 4-coordinate complexes (Tetrahedral vs Square Planar).",
      "a": "**Tetrahedral ($sp^3$):** **ZERO GI** for all types (all positions are equidistant at $109.5^\\circ$). Only $\\ce{[Mabcd]}$ shows **optical isomerism** ($d/l$ pair).\n\n**Square Planar ($dsp^2$):**\n- $\\ce{[Ma4]}, \\ce{[Ma3b]}$: 0 GI\n- $\\ce{[Ma2b2]}, \\ce{[Ma2bc]}$: **2 GI** (*cis* / *trans*)\n- $\\ce{[Mabcd]}$: **3 GI** (fix $a$; put $b, c$, or $d$ *trans* to $a$)\n- $\\ce{[M(AB)2]}$ (unsymmetrical bidentate, e.g., $\\ce{[Pt(gly)2]}$): **2 GI** (*cis* / *trans*)\n- $\\ce{[M(AA)2]}$ (symmetrical bidentate): 0 GI",
      "trap": "Square planar complexes with simple achiral ligands are ALWAYS **optically inactive** because the molecular plane itself is a plane of symmetry ($\\sigma$)."
    },
    {
      "id": "chem-17-032",
      "type": "formula",
      "subtopic": "1.6",
      "q": "Master table of Geometrical (GI), Optical (OI), and Total Stereoisomers for Octahedral ($O_h$) complexes.",
      "a": "- $\\ce{[Ma6]}, \\ce{[Ma5b]}$: 0 GI, 0 OI (1 total)\n- $\\ce{[Ma4b2]}, \\ce{[Ma4bc]}$: **2 GI** (*cis/trans*), 0 OI (**2 total**)\n- $\\ce{[Ma3b3]}$: **2 GI** (*fac/mer*), 0 OI (**2 total**)\n- $\\ce{[M(AA)3]}$ (e.g., $\\ce{[Co(en)3]^{3+}}$): 0 GI, **2 OI** ($d/l$, **2 total**)\n- $\\ce{[M(AA)2a2]}$ & $\\ce{[M(AA)2ab]}$: **2 GI** (*cis* is optically active $d/l$, *trans* is inactive) $\\Rightarrow$ **3 stereoisomers**\n- $\\ce{[M(AA)a2b2]}$: **3 GI** (one *cis-cis* is optically active $d/l$) $\\Rightarrow$ **4 stereoisomers**\n- $\\ce{[Mabcdef]}$: **15 GI**, all 15 optically active $\\Rightarrow$ **30 stereoisomers**",
      "trap": "Never forget: $\\ce{[M(AA)2a2]}$ has **3** stereoisomers ($d$-cis, $l$-cis, trans), NOT 4 — the *trans* isomer has a centre & plane of symmetry!"
    },
    {
      "id": "chem-17-033",
      "type": "concept",
      "subtopic": "1.6",
      "q": "What is the exact symmetry test for optical activity (chirality) in coordination complexes?",
      "a": "A complex is **optically active** (exists as non-superimposable mirror-image $d/l$ enantiomers) if and only if it has **NO Plane of Symmetry ($\\sigma$)** and **NO Centre of Inversion ($i$)** (more generally, no improper axis $S_n$).\n\n**Quick check for octahedral complexes:**\n- If a *trans* pair of identical ligands lies on an axis and the equatorial plane has symmetry $\\Rightarrow$ usually **optically inactive**.\n- *cis*-$\\ce{[M(AA)2a2]}$ and $\\ce{[M(AA)3]}$ lack both $\\sigma$ and $i \\Rightarrow$ **optically active**.",
      "trap": "$\\ce{[Co(NH3)4Cl2]^+}$ (*cis* and *trans*) are BOTH optically inactive because even the *cis* form has a plane of symmetry bisecting the two $\\ce{Cl-}$ ligands!"
    },
    {
      "id": "chem-17-034",
      "type": "problem",
      "subtopic": "1.6",
      "pyq": "JEE Main 30 Jan 2024 S2",
      "q": "How many of the following complexes exhibit optical isomerism: *cis*-$\\ce{[Cr(ox)2Cl2]^{3-}}$, *trans*-$\\ce{[Cr(ox)2Cl2]^{3-}}$, $\\ce{[Co(en)3]^{3+}}$, *cis*-$\\ce{[Pt(en)2Cl2]^{2+}}$, *cis*-$\\ce{[Co(en)2Cl2]^+}$, *trans*-$\\ce{[Co(en)2Cl2]^+}$?",
      "a": "Check each complex:\n1. *cis*-$\\ce{[Cr(ox)2Cl2]^{3-}}$ ($\\ce{[M(AA)2a2]}$ cis) $\\Rightarrow$ **Active**\n2. *trans*-$\\ce{[Cr(ox)2Cl2]^{3-}}$ (has $\\sigma$ & $i$) $\\Rightarrow$ Inactive\n3. $\\ce{[Co(en)3]^{3+}}$ ($\\ce{[M(AA)3]}$) $\\Rightarrow$ **Active**\n4. *cis*-$\\ce{[Pt(en)2Cl2]^{2+}}$ ($\\ce{[M(AA)2a2]}$ cis) $\\Rightarrow$ **Active**\n5. *cis*-$\\ce{[Co(en)2Cl2]^+}$ ($\\ce{[M(AA)2a2]}$ cis) $\\Rightarrow$ **Active**\n6. *trans*-$\\ce{[Co(en)2Cl2]^+}$ (has $\\sigma$ & $i$) $\\Rightarrow$ Inactive\n\n**Total optically active complexes = $4$.**",
      "trap": "Always check the *cis* vs *trans* prefix carefully — *trans*-$\\ce{[M(AA)2a2]}$ is ALWAYS optically inactive."
    },
    {
      "id": "chem-17-035",
      "type": "problem",
      "subtopic": "1.6",
      "pyq": "JEE Main Apr 2025",
      "q": "When $\\ce{FeCl3}$ reacts with $\\ce{KOH}$ and oxalic acid ($\\ce{H2C2O4}$), it forms $\\ce{K3[Fe(C2O4)3]}$. How many optical isomers does this complex have?",
      "a": "$\\ce{[Fe(C2O4)3]^{3-}}$ has the octahedral type $\\ce{[M(AA)3]}$ (three symmetrical bidentate oxalato rings).\n\nIt lacks any plane or centre of symmetry $\\Rightarrow$ exists as a pair of non-superimposable mirror images (**$d$- and $l$-enantiomers**).\n\n**Number of optical isomers = $2$.**",
      "trap": "$\\ce{[M(AA)3]}$ shows **0 geometrical isomers** and **2 optical isomers**."
    },
    {
      "id": "chem-17-036",
      "type": "problem",
      "subtopic": "1.6",
      "pyq": "JEE Main Apr 2025",
      "q": "Find the total number of stereoisomers of (i) $\\ce{[CrCl3(py)3]}$ and (ii) $\\ce{[CrCl2(ox)2]^{3-}}$.",
      "a": "1. $\\ce{[CrCl3(py)3]}$ is type $\\ce{[Ma3b3]}$ $\\Rightarrow$ 2 geometrical isomers (*fac* and *mer*), both optically inactive $\\Rightarrow$ **$2$ stereoisomers**.\n2. $\\ce{[CrCl2(ox)2]^{3-}}$ is type $\\ce{[M(AA)2a2]}$ $\\Rightarrow$ *cis* exists as $d/l$ pair (2) + *trans* is optically inactive (1) $\\Rightarrow$ **$3$ stereoisomers**.",
      "trap": "Pyridine ($\\ce{py}$) is monodentate (N-donor), whereas oxalate ($\\ce{ox^{2-}}$) is symmetrical bidentate (O,O-donor)."
    },
    {
      "id": "chem-17-037",
      "type": "problem",
      "subtopic": "1.6",
      "pyq": "JEE Main Jan 2026",
      "q": "Let $X$ = geometrical isomers of $\\ce{[Pt(NH3)(H2O)BrCl]}$, $Y$ = optically inactive isomers of $\\ce{[CrCl2(ox)2]^{3-}}$, and $Z$ = geometrical isomers of $\\ce{[Co(NH3)3(NO2)3]}$. Calculate $X + Y + Z$.",
      "a": "1. $\\ce{[Pt(NH3)(H2O)BrCl]}$: Square planar $\\ce{[Mabcd]} \\Rightarrow X = 3$ GI.\n2. $\\ce{[CrCl2(ox)2]^{3-}}$: Only the *trans* isomer is optically inactive $\\Rightarrow Y = 1$.\n3. $\\ce{[Co(NH3)3(NO2)3]}$: Octahedral $\\ce{[Ma3b3]}$ (*fac* and *mer*) $\\Rightarrow Z = 2$ GI.\n$$X + Y + Z = 3 + 1 + 2 = 6$$",
      "trap": "Read $Y$ carefully! It asks for optically **INACTIVE** isomers (1), not active isomers (2) or total isomers (3)."
    },
    {
      "id": "chem-17-038",
      "type": "problem",
      "subtopic": "1.6",
      "q": "How many geometrical and optical isomers does the octahedral complex $\\ce{[Co(NH3)2(en)Cl2]^+}$ have?",
      "a": "This is of type $\\ce{[M(AA)a2b2]}$:\n- **3 Geometrical isomers:**\n  1. *trans*-$\\ce{Cl}$, *cis*-$\\ce{NH3}$ (has plane of symmetry $\\Rightarrow$ optically inactive)\n  2. *trans*-$\\ce{NH3}$, *cis*-$\\ce{Cl}$ (has plane of symmetry $\\Rightarrow$ optically inactive)\n  3. *cis*-$\\ce{Cl}$, *cis*-$\\ce{NH3}$ (no symmetry $\\Rightarrow$ optically active $d/l$ pair)\n- **Total:** $3$ GI, $2$ OI ($1$ enantiomeric pair), **$4$ total stereoisomers**.",
      "trap": "Don't assume all *cis* forms of $\\ce{[M(AA)a2b2]}$ are active — only the *all-cis* isomer lacks a plane of symmetry."
    },
    {
      "id": "chem-17-039",
      "type": "problem",
      "subtopic": "1.6",
      "q": "Why does $\\ce{[Co(edta)]^-}$ exhibit optical isomerism?",
      "a": "$\\ce{edta^{4-}}$ is a hexadentate ligand wrapping around $\\ce{Co^{3+}}$ in an octahedral geometry forming 5 five-membered chelate rings.\n\nThe resulting 3D chelate cage has **no plane of symmetry ($\\sigma$)** and **no centre of inversion ($i$)** $\\Rightarrow$ exists as a **$d/l$ enantiomeric pair (2 optical isomers)**.",
      "trap": "A single hexadentate ligand can still create a chiral metal centre!"
    },
    {
      "id": "chem-17-040",
      "type": "trap",
      "subtopic": "1.6",
      "q": "Can an octahedral $\\ce{[Ma2b2c2]}$ complex show optical isomerism? How many total stereoisomers does it have?",
      "a": "**Yes!** $\\ce{[Ma2b2c2]}$ has **5 geometrical isomers**:\n- 1 *all-trans* ($aa, bb, cc$): inactive\n- 3 with one *trans* pair ($aa$, $bb$, or $cc$): all inactive\n- 1 *all-cis* ($ab, ac, bc$ trans pairs): **optically active** ($d/l$ pair)\n\n**Total = $5$ GI, $2$ OI, $6$ total stereoisomers.**",
      "trap": "Many students assume monodentate-only octahedral complexes can't be chiral — *all-cis*-$\\ce{[Ma2b2c2]}$ proves they can!"
    },
    {
      "id": "chem-17-041",
      "type": "problem",
      "subtopic": "1.6",
      "q": "How many stereoisomers does $\\ce{[Co(gly)3]}$ (tris(glycinato)cobalt(III)) have?",
      "a": "Glycinate ($\\ce{H2N-CH2-COO-}$) is an **unsymmetrical bidentate ligand** ($AB$):\n- Gives **2 geometrical isomers:** *fac*-$\\ce{[M(AB)3]}$ and *mer*-$\\ce{[M(AB)3]}$.\n- Both *fac* and *mer* lack $\\sigma$ and $i$, so **both are optically active** ($d/l$ pairs).\n- **Total stereoisomers = $2 \\times 2 = 4$** (2 GI, 4 OI).",
      "trap": "Compare $\\ce{[M(AA)3]}$ (0 GI, 2 OI, 2 total) vs $\\ce{[M(AB)3]}$ (2 GI, 4 OI, 4 total)!"
    },
    {
      "id": "chem-17-042",
      "type": "concept",
      "subtopic": "1.6",
      "q": "Why do tetrahedral complexes of type $\\ce{[Ma2b2]}$ (like $\\ce{[NiCl2(PPh3)2]}$) NOT show cis/trans isomerism?",
      "a": "In a regular tetrahedron, all four vertices are **mutually adjacent** at the exact same bond angle ($109.5^\\circ$). There is no $180^\\circ$ (*trans*) vs $90^\\circ$ (*cis*) distinction.\n\nTherefore, **no tetrahedral complex can show geometrical isomerism**.",
      "trap": "Conversely, square planar $\\ce{[Pt(NH3)2Cl2]}$ DOES show *cis* and *trans* because angles are $90^\\circ$ (*cis*) and $180^\\circ$ (*trans*)."
    },
    {
      "id": "chem-17-043",
      "type": "concept",
      "subtopic": "1.1",
      "q": "State the four main postulates of Werner's Theory of coordination compounds.",
      "a": "1. Metals show two types of valencies: **Primary** (ionisable, equals oxidation state) and **Secondary** (non-ionisable, equals coordination number).\n2. Primary valencies are satisfied by **negative ions** only.\n3. Secondary valencies are satisfied by **neutral molecules or negative ions** (and are fixed for a metal).\n4. Secondary valencies are **directional** in space, determining the geometry of the complex (e.g., CN = 6 $\\to$ octahedral; CN = 4 $\\to$ tetrahedral or square planar).",
      "trap": "Primary valency is **non-directional** and ionisable; secondary valency is **directional** and non-ionisable."
    },
    {
      "id": "chem-17-044",
      "type": "concept",
      "subtopic": "1.1",
      "q": "Recall Werner's classic Cobalt(III) chloride–ammonia series: formulas, colours, moles of $\\ce{AgCl}$ precipitated, and total ions per mole.",
      "a": "1. $\\ce{CoCl3.6NH3}$ $\\to$ $\\ce{[Co(NH3)6]Cl3}$ (Yellow): **3 mol $\\ce{AgCl}$**, **4 ions** (1:3 electrolyte).\n2. $\\ce{CoCl3.5NH3}$ $\\to$ $\\ce{[Co(NH3)5Cl]Cl2}$ (Purple): **2 mol $\\ce{AgCl}$**, **3 ions** (1:2 electrolyte).\n3. $\\ce{CoCl3.4NH3}$ $\\to$ $\\ce{[Co(NH3)4Cl2]Cl}$ (Green *trans* / Violet *cis*): **1 mol $\\ce{AgCl}$**, **2 ions** (1:1 electrolyte).\n4. $\\ce{CoCl3.3NH3}$ $\\to$ $\\ce{[Co(NH3)3Cl3]}$: **0 mol $\\ce{AgCl}$**, **non-electrolyte**.",
      "trap": "Molar conductivity increases directly with total number of ions: $0 < 2 < 3 < 4$ ions."
    },
    {
      "id": "chem-17-045",
      "type": "problem",
      "subtopic": "1.1",
      "pyq": "JEE Main 8 Apr 2024 S1",
      "q": "One mole of $\\ce{CoCl3}\\cdot n\\ce{NH3}$ reacts with excess $\\ce{AgNO3}$ to precipitate $2\\text{ mol}$ of $\\ce{AgCl}$. If the oxidation state of Co is $x$, find $x + n$.",
      "a": "1. Precipitating $2\\text{ mol AgCl}$ means $2\\text{ Cl-}$ are outside the coordination sphere and $1\\text{ Cl-}$ is inside.\n2. Since Co(III) has coordination number 6, the remaining $6 - 1 = 5$ sites are occupied by $\\ce{NH3}$:\n$$\\ce{[Co(NH3)5Cl]Cl2} \\implies n = 5$$\n3. Oxidation state of Co: $x - 1 - 2 = 0 \\implies x = +3$.\n$$x + n = 3 + 5 = 8$$",
      "trap": "Never forget that the $1\\text{ Cl-}$ inside the bracket satisfies BOTH primary valency (charge) and secondary valency (CN)."
    },
    {
      "id": "chem-17-046",
      "type": "problem",
      "subtopic": "1.1",
      "pyq": "JEE Main Apr 2026",
      "q": "$5.33\\text{ g}$ of $\\ce{CrCl3.6H2O}$ ($M = 266.5\\text{ g mol}^{-1}$) acts as a $1:3$ electrolyte and is treated with excess $\\ce{AgNO3}$. Find the moles and mass of $\\ce{AgCl}$ ($M = 143.5\\text{ g mol}^{-1}$) precipitated, and the molar ratio of complex to $\\ce{AgCl}$.",
      "a": "1. Moles of complex $= \\frac{5.33}{266.5} = 0.02\\text{ mol}$.\n2. A $1:3$ electrolyte has formula $\\ce{[Cr(H2O)6]Cl3}$ (3 ionisable $\\ce{Cl-}$ per formula unit).\n3. Moles of $\\ce{AgCl} = 3 \\times 0.02 = 0.06\\text{ mol}$.\n4. Mass of $\\ce{AgCl} = 0.06 \\times 143.5 = 8.61\\text{ g}$.\n5. Ratio $\\frac{\\text{mol complex}}{\\text{mol AgCl}} = \\frac{1}{3} \\approx 0.33 = 33 \\times 10^{-2}$.",
      "trap": "Read electrolyte ratios carefully: $1:3$ means 1 cation + 3 anions = 4 ions total (i.e., 3 ionisable $\\ce{Cl-}$)."
    },
    {
      "id": "chem-17-047",
      "type": "problem",
      "subtopic": "1.1",
      "pyq": "JEE Main Apr 2026",
      "q": "$100\\text{ mL}$ of $0.05\\text{ M }\\ce{[Cr(H2O)4Cl2]Cl}$ is treated with excess $\\ce{AgNO3}$. Calculate the moles of $\\ce{AgCl}$ precipitated.",
      "a": "1. Moles of complex $= M \\times V(\\text{L}) = 0.05 \\times 0.100 = 5 \\times 10^{-3}\\text{ mol}$.\n2. Only the $1\\text{ Cl-}$ outside the square bracket is ionisable.\n$$\\text{Moles of }\\ce{AgCl} = 1 \\times 5 \\times 10^{-3} = 5 \\times 10^{-3}\\text{ mol}$$",
      "trap": "The two $\\ce{Cl-}$ ligands inside the brackets are covalently bound (secondary valency) and do NOT react with $\\ce{AgNO3}$."
    },
    {
      "id": "chem-17-048",
      "type": "problem",
      "subtopic": "1.1",
      "q": "A $0.01\\text{ M}$ aqueous solution of $\\ce{PtCl4.4NH3}$ has molar conductivity matching a $1:2$ electrolyte. Write its structural formula and primary/secondary valencies of Pt.",
      "a": "1. A $1:2$ electrolyte has 2 ionisable $\\ce{Cl-}$ outside the coordination sphere $\\Rightarrow$ 2 $\\ce{Cl-}$ + 4 $\\ce{NH3}$ inside.\n2. Formula: $\\ce{[Pt(NH3)4Cl2]Cl2}$.\n3. **Primary valency** (oxidation state of Pt) $= +4$.\n4. **Secondary valency** (coordination number) $= 6$ (octahedral).",
      "trap": "In $\\ce{PtCl4.2NH3}$, all ligands are inside: $\\ce{[Pt(NH3)2Cl4]}$ (non-electrolyte, 0 mol $\\ce{AgCl}$)."
    },
    {
      "id": "chem-17-049",
      "type": "problem",
      "subtopic": "1.1",
      "q": "Calculate the van 't Hoff factor ($i$, assuming 100% dissociation) and freezing point depression ratio for $0.1\\text{ M}$ solutions of $\\ce{K4[Fe(CN)6]}$, $\\ce{[Co(NH3)6]Cl3}$, and $\\ce{[Co(NH3)4Cl2]Cl}$.",
      "a": "- $\\ce{K4[Fe(CN)6]} \\to 4\\ce{K+} + \\ce{[Fe(CN)6]^{4-}} \\implies i = 5$\n- $\\ce{[Co(NH3)6]Cl3} \\to \\ce{[Co(NH3)6]^{3+}} + 3\\ce{Cl-} \\implies i = 4$\n- $\\ce{[Co(NH3)4Cl2]Cl} \\to \\ce{[Co(NH3)4Cl2]^+} + \\ce{Cl-} \\implies i = 2$\n\nSince $\\Delta T_f = i K_f m$, the ratio is **$5 : 4 : 2$**.",
      "trap": "The entire complex ion $\\ce{[Fe(CN)6]^{4-}}$ counts as ONE single ion, never 7 ions!"
    },
    {
      "id": "chem-17-050",
      "type": "concept",
      "subtopic": "1.1",
      "q": "In Werner's notation, how are primary and secondary valencies represented structurally?",
      "a": "- **Primary valencies** are represented by **dotted lines** ($\\cdots$).\n- **Secondary valencies** are represented by **solid lines** ($-$).\n- An anionic ligand inside the coordination sphere (like $\\ce{Cl-}$ in $\\ce{[Co(NH3)5Cl]Cl2}$) has **dual character**: it is linked by BOTH a solid line and a dotted line.",
      "trap": "Dual-character ligands satisfy both oxidation state (primary) and coordination number (secondary)."
    },
    {
      "id": "chem-17-051",
      "type": "problem",
      "subtopic": "1.1",
      "q": "On treatment of $100\\text{ mL}$ of $0.1\\text{ M}$ solution of $\\ce{CoCl3.6H2O}$ with excess $\\ce{AgNO3}$, $1.2 \\times 10^{22}$ ions of $\\ce{Cl-}$ are precipitated. Identify the complex (NCERT Intext).",
      "a": "1. Moles of complex $= 0.1 \\times 0.1 = 0.01\\text{ mol}$.\n2. Moles of $\\ce{Cl-}$ precipitated $= \\frac{1.2 \\times 10^{22}}{6.0 \\times 10^{23}} = 0.02\\text{ mol}$.\n3. Ionisable $\\ce{Cl-}$ per formula unit $= \\frac{0.02}{0.01} = 2$.\n4. Formula: **$\\ce{[Co(H2O)5Cl]Cl2.H2O}$**.",
      "trap": "Don't forget the 1 molecule of water of crystallisation outside the bracket so the total $\\ce{H2O}$ remains 6!"
    },
    {
      "id": "chem-17-052",
      "type": "trap",
      "subtopic": "1.1",
      "q": "What is the main limitation of Werner's Theory (NCERT)?",
      "a": "Werner's theory could NOT explain:\n1. Why only certain elements form coordination compounds.\n2. Why bonds in coordination compounds have directional properties.\n3. Why complexes have characteristic **magnetic and optical (colour) properties**.",
      "trap": "Werner correctly deduced octahedral/square planar geometries from isomer counts BEFORE X-ray diffraction existed, but lacked an electronic bonding theory."
    },
    {
      "id": "chem-17-053",
      "type": "problem",
      "subtopic": "1.1",
      "q": "Arrange in increasing order of molar conductance in water: $\\ce{[Pt(NH3)2Cl2]}$, $\\ce{[Co(NH3)4Cl2]Cl}$, $\\ce{[Co(NH3)5Cl]Cl2}$, $\\ce{K3[Fe(CN)6]}$.",
      "a": "Count total ions in solution:\n- $\\ce{[Pt(NH3)2Cl2]}$: $0$ ions (non-electrolyte)\n- $\\ce{[Co(NH3)4Cl2]Cl}$: $2$ ions\n- $\\ce{[Co(NH3)5Cl]Cl2}$: $3$ ions\n- $\\ce{K3[Fe(CN)6]}$: $4$ ions\n\n$$\\ce{[Pt(NH3)2Cl2]} < \\ce{[Co(NH3)4Cl2]Cl} < \\ce{[Co(NH3)5Cl]Cl2} < \\ce{K3[Fe(CN)6]}$$",
      "trap": "Always check counter-ion charge and stoichiometry carefully (e.g., $\\ce{K3[Fe(CN)6]}$ gives 4 ions, $\\ce{K4[Fe(CN)6]}$ gives 5 ions)."
    },
    {
      "id": "chem-17-054",
      "type": "concept",
      "subtopic": "1.2",
      "q": "Distinguish between **Double Salts** and **Coordination Compounds** with NCERT examples.",
      "a": "- **Double Salts:** Dissociate **completely** into simple constituent ions in water; lose their identity in solution. Examples: Carnallite ($\\ce{KCl.MgCl2.6H2O}$), Mohr's salt ($\\ce{FeSO4.(NH4)2SO4.6H2O}$), Potash alum ($\\ce{KAl(SO4)2.12H2O}$).\n- **Coordination Compounds:** Retain their **complex ion identity** in both solid state and solution; do NOT give tests for all constituent ions. Example: $\\ce{K4[Fe(CN)6]}$ does NOT give tests for $\\ce{Fe^{2+}}$ or $\\ce{CN-}$.",
      "trap": "Mohr's salt gives positive tests for $\\ce{Fe^{2+}}$, $\\ce{NH4+}$, and $\\ce{SO4^{2-}}$ in water — it is a double salt, NOT a complex."
    },
    {
      "id": "chem-17-055",
      "type": "concept",
      "subtopic": "1.2",
      "q": "Define **Coordination Number (CN)** and explain how to calculate it with polydentate ligands.",
      "a": "**Coordination Number** is the total number of ligand **donor atoms** directly attached to the central metal atom/ion via $\\sigma$-bonds (ignore $\\pi$-bonds).\n$$\\text{CN} = \\sum (\\text{number of each ligand} \\times \\text{its denticity})$$\nExamples:\n- $\\ce{[Fe(C2O4)3]^{3-}}$: $3 \\times 2 = 6$\n- $\\ce{[Co(en)2Cl2]^+}$: $2(2) + 2(1) = 6$\n- $\\ce{[Ca(edta)]^{2-}}$: $1 \\times 6 = 6$",
      "trap": "CN is NOT the number of ligand molecules! $\\ce{[Co(en)3]^{3+}}$ has 3 ligands, but CN $= 6$."
    },
    {
      "id": "chem-17-056",
      "type": "concept",
      "subtopic": "1.2",
      "q": "Distinguish between **Homoleptic** and **Heteroleptic** complexes with examples.",
      "a": "- **Homoleptic:** Central metal is bound to only **one kind** of donor group/ligand. Examples: $\\ce{[Co(NH3)6]^{3+}}$, $\\ce{[Ni(CO)4]}$, $\\ce{[Fe(CN)6]^{4-}}$.\n- **Heteroleptic:** Central metal is bound to **more than one kind** of ligand. Examples: $\\ce{[Co(NH3)4Cl2]^+}$, $\\ce{[Pt(NH3)2Cl2]}$.",
      "trap": "$\\ce{[Co(en)3]^{3+}}$ is homoleptic (all 3 ligands are identical), even though each $\\ce{en}$ has 2 donor atoms."
    },
    {
      "id": "chem-17-057",
      "type": "concept",
      "subtopic": "1.2",
      "q": "Define **Coordination Entity**, **Coordination Sphere**, **Counter Ions**, and **Coordination Polyhedron**.",
      "a": "- **Coordination entity:** Central metal + ligands enclosed in square brackets, e.g., $\\ce{[Co(NH3)5Cl]^{2+}}$.\n- **Coordination sphere:** The bracketed entity; **counter ions** are the ionisable ions outside the bracket (e.g., $\\ce{K+}$ in $\\ce{K4[Fe(CN)6]}$).\n- **Coordination polyhedron:** The 3D spatial arrangement of ligand donor atoms directly attached to the metal (octahedral, tetrahedral, square planar, trigonal bipyramidal, square pyramidal).",
      "trap": "Counter ions are NOT part of the coordination sphere and do NOT contribute to the coordination number."
    },
    {
      "id": "chem-17-058",
      "type": "problem",
      "subtopic": "1.2",
      "q": "Find the oxidation number and coordination number of the central metal in: (a) $\\ce{[Co(en)2(H2O)(CN)]^{2+}}$, (b) $\\ce{K2[Zn(OH)4]}$, (c) $\\ce{[Fe(CO)5]}$.",
      "a": "- (a) $\\ce{[Co(en)2(H2O)(CN)]^{2+}}$: $x + 0 + 0 - 1 = +2 \\Rightarrow$ OS $= +3$; CN $= 2(2) + 1 + 1 = 6$.\n- (b) $\\ce{K2[Zn(OH)4]}$: $2(+1) + x + 4(-1) = 0 \\Rightarrow$ OS $= +2$; CN $= 4$.\n- (c) $\\ce{[Fe(CO)5]}$: $x + 5(0) = 0 \\Rightarrow$ OS $= 0$; CN $= 5$.",
      "trap": "Neutral ligands ($\\ce{en}, \\ce{H2O}, \\ce{NH3}, \\ce{CO}, \\ce{py}, \\ce{PPh3}$) contribute $0$ to oxidation state."
    },
    {
      "id": "chem-17-059",
      "type": "trap",
      "subtopic": "1.2",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "What is the oxidation state of Fe and the charge on the $\\ce{NO}$ ligand in the brown ring complex $\\ce{[Fe(H2O)5(NO)]SO4}$?",
      "a": "In the brown ring complex $\\ce{[Fe(H2O)5(NO)]^{2+}}$, nitrosyl acts as **$\\ce{NO+}$** (nitrosonium, $+1$ charge).\n$$x + 5(0) + (+1) = +2 \\implies x = +1$$\nThus Fe is in the **$+1$ oxidation state** ($3d^7$, 3 unpaired electrons, $\\mu \\approx 3.87\\text{ BM}$).",
      "trap": "One of the most famous NCERT & JEE traps! Never take $\\ce{NO}$ as neutral here — Fe is $+1$, NOT $+2$."
    },
    {
      "id": "chem-17-060",
      "type": "trap",
      "subtopic": "1.2",
      "q": "Why can $\\ce{NH4+}$ NOT act as a ligand, whereas $\\ce{NH3}$ and $\\ce{N2H4}$ (hydrazine) can (NCERT Exemplar)?",
      "a": "A ligand must be a **Lewis base** with at least one lone pair of electrons to donate to the metal.\n\nIn $\\ce{NH4+}$, nitrogen's lone pair is already used to form a coordinate bond with $\\ce{H+}$ — it has **no lone pair left**, so it cannot act as a ligand.",
      "trap": "Positive ligands DO exist if they still retain a lone pair — e.g., $\\ce{NO+}$ (nitrosonium) and $\\ce{NH2-NH3+}$ (hydrazinium)."
    },
    {
      "id": "chem-17-061",
      "type": "concept",
      "subtopic": "1.2",
      "q": "What is the central metal atom's Lewis character and the ligands' Lewis character in a coordination compound?",
      "a": "- **Central metal atom/ion:** Acts as a **Lewis acid** (electron-pair acceptor using vacant $d, s, p$ orbitals).\n- **Ligands:** Act as **Lewis bases** (electron-pair donors).",
      "trap": "In $\\pi$-acid ligands like $\\ce{CO}$, the ligand acts as a $\\sigma$-donor (Lewis base) AND a $\\pi$-acceptor (Lewis acid) simultaneously."
    },
    {
      "id": "chem-17-062",
      "type": "concept",
      "subtopic": "1.3",
      "q": "Classify ligands by **denticity** with key NCERT examples (monodentate, bidentate, tridentate, hexadentate).",
      "a": "- **Monodentate (1 donor):** $\\ce{H2O}, \\ce{NH3}, \\ce{Cl-}, \\ce{CN-}, \\ce{CO}, \\ce{py}, \\ce{PPh3}$.\n- **Bidentate (2 donors):** $\\ce{en}$ (ethane-1,2-diamine, N,N), $\\ce{ox^{2-}}$ (oxalate, O,O), $\\ce{gly-}$ (glycinate, N,O), $\\ce{dmg-}$ (N,N), $\\ce{bipy}$ (2,2'-bipyridine, N,N), $\\ce{acac-}$ (O,O).\n- **Tridentate (3 donors):** $\\ce{dien}$ (diethylenetriamine, 3 N).\n- **Tetradentate (4 donors):** $\\ce{trien}$ (4 N), porphyrin (4 N).\n- **Hexadentate (6 donors):** $\\ce{edta^{4-}}$ (2 N + 4 O donors).",
      "trap": "$\\ce{edta^{4-}}$ has **6** donor atoms (2 N + 4 carboxylate O) and forms **5** five-membered chelate rings around one metal ion."
    },
    {
      "id": "chem-17-063",
      "type": "concept",
      "subtopic": "1.3",
      "q": "What are **Ambidentate Ligands**? List the main NCERT examples and the isomerism they cause.",
      "a": "An **ambidentate ligand** is a monodentate ligand with **two different donor atoms**, able to coordinate through **only one** at a time. It causes **Linkage Isomerism**.\n\n**NCERT Examples:**\n- $\\ce{NO2-}$ (N-bonded: *nitrito-N*) vs $\\ce{ONO-}$ (O-bonded: *nitrito-O*)\n- $\\ce{SCN-}$ (S-bonded: *thiocyanato-S*) vs $\\ce{NCS-}$ (N-bonded: *thiocyanato-N*)\n- $\\ce{CN-}$ (C-bonded: *cyanido*) vs $\\ce{NC-}$ (N-bonded: *isocyanido*)\n- $\\ce{S2O3^{2-}}$ (S or O donor)",
      "trap": "Do NOT confuse **bidentate** (binds through BOTH donor atoms simultaneously, e.g., $\\ce{ox^{2-}}$) with **ambidentate** (binds through ONE donor at a time)."
    },
    {
      "id": "chem-17-064",
      "type": "problem",
      "subtopic": "1.3",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "How many of the following are ambidentate ligands: $\\ce{NO2-}$, $\\ce{SCN-}$, $\\ce{C2O4^{2-}}$, $\\ce{NH3}$, $\\ce{CN-}$, $\\ce{SO4^{2-}}$, $\\ce{H2O}$?",
      "a": "Check each species:\n- $\\ce{NO2-}$ (N or O) $\\Rightarrow$ **Ambidentate**\n- $\\ce{SCN-}$ (S or N) $\\Rightarrow$ **Ambidentate**\n- $\\ce{CN-}$ (C or N) $\\Rightarrow$ **Ambidentate**\n- $\\ce{C2O4^{2-}}$ (bidentate, identical O donors), $\\ce{NH3}, \\ce{H2O}$ (monodentate, single donor), $\\ce{SO4^{2-}}$ (identical O donors) $\\Rightarrow$ NOT ambidentate.\n\n**Total ambidentate ligands = $3$.**",
      "trap": "A ligand with two identical donor atoms (like $\\ce{C2O4^{2-}}$ or $\\ce{SO4^{2-}}$) is NEVER ambidentate."
    },
    {
      "id": "chem-17-065",
      "type": "concept",
      "subtopic": "1.3",
      "q": "What is the **Chelate Effect**, and what is its thermodynamic driving force?",
      "a": "Complexes containing **polydentate (chelating) ligands** (forming 5- or 6-membered rings) are dramatically more stable than analogous complexes with monodentate ligands.\n\n**Thermodynamic reason (primarily ENTROPY-driven, $\\Delta S^\\circ > 0$):**\n$$\\ce{[Ni(H2O)6]^{2+} + 3 en <=> [Ni(en)3]^{2+} + 6 H2O}$$\n4 particles on the left produce **7 particles** on the right ($\\Delta n > 0 \\implies \\Delta S^\\circ \\gg 0 \\implies \\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ \\ll 0$).",
      "trap": "Five- and six-membered chelate rings are the most stable; 3- and 4-membered rings suffer severe angle strain."
    },
    {
      "id": "chem-17-066",
      "type": "concept",
      "subtopic": "1.3",
      "q": "What are **Flexidentate Ligands**? Give NCERT-relevant examples.",
      "a": "Ligands that can vary their denticity depending on the metal's coordination needs:\n- $\\ce{edta^{4-}}$: usually hexadentate, but acts pentadentate in $\\ce{[Co(edta)Cl]^{2-}}$ or tetradentate in $\\ce{[Pd(H2edta)]}$.\n- $\\ce{SO4^{2-}}, \\ce{CO3^{2-}}, \\ce{NO3-}, \\ce{CH3COO-}$: can act as either monodentate or bidentate.",
      "trap": "Unless a complex formula forces lower denticity, always assume $\\ce{edta^{4-}}$ is hexadentate (CN = 6)."
    },
    {
      "id": "chem-17-067",
      "type": "trap",
      "subtopic": "1.3",
      "q": "Why is thiosulphate ($\\ce{S2O3^{2-}}$) NOT considered a chelating ligand (NCERT Exemplar)?",
      "a": "If $\\ce{S2O3^{2-}}$ tried to chelate a single metal atom through both S and O, it would form a highly strained **4-membered ring** with unfavourable geometry; in practice (e.g., photographic fixing $\\ce{[Ag(S2O3)2]^{3-}}$), it acts as a **monodentate** (S-donor) ligand.",
      "trap": "Compare with oxalate ($\\ce{C2O4^{2-}}$), which easily forms a strain-free **5-membered** chelate ring."
    },
    {
      "id": "chem-17-068",
      "type": "concept",
      "subtopic": "1.3",
      "q": "How many chelate rings are formed in $\\ce{[Ca(edta)]^{2-}}$ and $\\ce{[Co(en)3]^{3+}}$?",
      "a": "**Shortcut formula:** For a polydentate ligand of denticity $D$ chelating a single metal ion:\n$$\\text{Number of chelate rings per ligand} = D - 1$$\n- $\\ce{[Ca(edta)]^{2-}}$ ($D = 6$): $6 - 1 = \\mathbf{5}$ five-membered chelate rings.\n- $\\ce{[Co(en)3]^{3+}}$ ($3$ ligands, each $D = 2$): $3 \\times (2 - 1) = \\mathbf{3}$ five-membered chelate rings.",
      "trap": "This $D - 1$ rule works for acyclic chelating ligands like $\\ce{en}, \\ce{dien}, \\ce{trien}, \\ce{edta^{4-}}$ (for macrocycles like porphyrin, rings $= D = 4$)."
    },
    {
      "id": "chem-17-069",
      "type": "concept",
      "subtopic": "1.3",
      "q": "What are **$\\pi$-acid (or $\\pi$-acceptor) ligands**? Give four common examples.",
      "a": "Ligands that possess both a filled $\\sigma$-donor orbital AND low-lying vacant $\\pi^*$ (or empty $d$) orbitals capable of accepting $\\pi$-back-donation from filled metal $d$-orbitals.\n\n**Examples:** $\\ce{CO}$, $\\ce{CN-}$, $\\ce{NO+}$, $\\ce{PR3}$ ($\\ce{PPh3}$), $\\ce{C2H4}$ (alkenes). They sit at the **strong-field end** of the spectrochemical series.",
      "trap": "$\\ce{NH3}$ and $\\ce{H2O}$ are pure $\\sigma$-donors (NO empty $\\pi^*$ orbitals), so they cannot accept $\\pi$-back-bonding."
    },
    {
      "id": "chem-17-070",
      "type": "problem",
      "subtopic": "1.3",
      "q": "Give the donor atoms and ring size formed when $\\ce{en}$, $\\ce{ox^{2-}}$, $\\ce{gly-}$, and $\\ce{acac-}$ chelate a metal ion $M$.",
      "a": "- $\\ce{en}$ ($\\ce{H2N-CH2-CH2-NH2}$): **2 N donors**, **5-membered** ring.\n- $\\ce{ox^{2-}}$ ($\\ce{^-OOC-COO-}$): **2 O donors**, **5-membered** ring.\n- $\\ce{gly-}$ ($\\ce{H2N-CH2-COO-}$): **1 N + 1 O donor** (unsymmetrical), **5-membered** ring.\n- $\\ce{acac-}$ (acetylacetonate): **2 O donors**, **6-membered** ring.",
      "trap": "Remember $\\ce{acac-}$ forms a **6-membered** ring (with delocalised $\\pi$-electrons), while $\\ce{en, ox^{2-}, gly-}$ form **5-membered** rings."
    },
    {
      "id": "chem-17-071",
      "type": "trap",
      "subtopic": "1.3",
      "q": "Does $\\ce{[Ni(dmg)2]}$ have 4 five-membered metallacycles?",
      "a": "**NO!** $\\ce{[Ni(dmg)2]}$ has **4 rings in total**, consisting of:\n- **2 five-membered** chelate rings (metallacycles, $\\ce{Ni-N-C-C-N}$)\n- **2 six-membered** intramolecular H-bonded rings ($\\ce{Ni-N-O-H\\cdots O-N}$).",
      "trap": "Directly tested in JEE Main Jan 2026! Always distinguish the 2 five-membered metallacycles from the 2 six-membered H-bond rings."
    },
    {
      "id": "chem-17-072",
      "type": "concept",
      "subtopic": "1.4",
      "q": "State the core 2005 IUPAC rules for naming mononuclear coordination compounds (NCERT).",
      "a": "1. **Cation first, anion second** (whether simple or complex).\n2. Inside a coordination sphere: **ligands first in alphabetical order** (ignoring `di/tri/bis/tris`), then central metal, then oxidation state in **Roman numerals** in parentheses.\n3. **Anionic ligands** end in `-o` (`chlorido`, `cyanido`, `oxido`, `hydroxido`, `oxalato`, `sulphato`).\n4. **Neutral ligands:** `aqua` ($\\ce{H2O}$), `ammine` ($\\ce{NH3}$, double `m`!), `carbonyl` ($\\ce{CO}$), `nitrosyl` ($\\ce{NO}$).\n5. **Anionic complex metal suffix:** add `-ate` (using Latin stem where applicable: `ferrate`, `cuprate`, `argentate`, `aurate`, `plumbate`, `stannate`).",
      "trap": "Alphabetical order uses the **ligand name**, NOT the multiplicative prefix: `tetraamminedichlorido` (`a` before `c`, ignoring `tetra`/`di`)."
    },
    {
      "id": "chem-17-073",
      "type": "concept",
      "subtopic": "1.4",
      "q": "When do we use `bis`, `tris`, `tetrakis` instead of `di`, `tri`, `tetra` in IUPAC naming?",
      "a": "Use `bis`, `tris`, `tetrakis` (with the ligand name in parentheses) whenever the ligand name **already contains a numerical prefix** (`di, tri, tetra`) or is a complex/polydentate organic ligand:\n- $\\ce{[Co(en)3]Cl3}$: Tris(ethane-1,2-diamine)cobalt(III) chloride\n- $\\ce{[NiCl2(PPh3)2]}$: Dichloridobis(triphenylphosphine)nickel(II)\n- $\\ce{[CoCl2(en)2]^+}$: Dichloridobis(ethane-1,2-diamine)cobalt(III) ion",
      "trap": "Even `methylamine` is fine with `di`, but `ethane-1,2-diamine` (contains `di`) and `triphenylphosphine` (contains `tri`) MUST use `bis`/`tris`."
    },
    {
      "id": "chem-17-074",
      "type": "problem",
      "subtopic": "1.4",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "Write the IUPAC name of $\\ce{K2MnO4}$.",
      "a": "1. Cation: Potassium ($\\ce{K+}$).\n2. Anionic complex: $\\ce{[MnO4]^{2-}}$ has 4 $\\ce{O^{2-}}$ (`tetraoxido`) + anionic Mn (`manganate`).\n3. Oxidation state of Mn: $2(+1) + x + 4(-2) = 0 \\Rightarrow x = +6$.\n\n**IUPAC Name:** Potassium tetraoxidomanganate(VI).",
      "trap": "Don't confuse $\\ce{K2MnO4}$ (green, Mn(VI)) with $\\ce{KMnO4}$ (purple, Potassium tetraoxidomanganate(VII))."
    },
    {
      "id": "chem-17-075",
      "type": "problem",
      "subtopic": "1.4",
      "q": "Write the IUPAC name of $\\ce{[Pt(NH3)2Cl(NO2)]}$ and $\\ce{K3[Fe(C2O4)3]}$ (NCERT).",
      "a": "1. $\\ce{[Pt(NH3)2Cl(NO2)]}$: Pt is $+2$. Alphabetical order: `ammine` ($a$) $\\to$ `chlorido` ($c$) $\\to$ `nitrito-N` ($n$).\n   **Diamminechloridonitrito-N-platinum(II)**.\n2. $\\ce{K3[Fe(C2O4)3]}$: Fe is $+3$ in an anionic complex (`ferrate`).\n   **Potassium trioxalatoferrate(III)**.",
      "trap": "For $\\ce{NO2-}$ vs $\\ce{ONO-}$, specify the donor atom: `nitrito-N` vs `nitrito-O` (or `nitro` / `nitrito` in older texts)."
    },
    {
      "id": "chem-17-076",
      "type": "problem",
      "subtopic": "1.4",
      "q": "Write the IUPAC name of $\\ce{[Co(NH3)4(H2O)Cl]Cl2}$ and $\\ce{Hg[Co(SCN)4]}$ (NCERT).",
      "a": "1. $\\ce{[Co(NH3)4(H2O)Cl]Cl2}$: Co is $+3$. Alphabetical: `ammine` (`am`) before `aqua` (`aq`) before `chlorido` (`c`).\n   **Tetraammineaquachloridocobalt(III) chloride**.\n2. $\\ce{Hg[Co(SCN)4]}$ (NCERT Solved Example): Taking $\\ce{Hg+}$ ($+1$) and $\\ce{Co^{3+}}$ ($+3$) $\\Rightarrow$ **Mercury(I) tetrathiocyanato-S-cobaltate(III)**.",
      "trap": "`ammine` (`am`) always precedes `aqua` (`aq`). For $\\ce{Hg[Co(SCN)4]}$, follow NCERT strictly (**Mercury(I) tetrathiocyanato-S-cobaltate(III)**), even though crystallography literature assigns Hg(II)/Co(II)!"
    },
    {
      "id": "chem-17-077",
      "type": "problem",
      "subtopic": "1.4",
      "q": "Write the formula from the IUPAC name: **Tetrahydroxidozincate(II)** and **Iron(III) hexacyanidoferrate(II)** (NCERT).",
      "a": "1. Tetrahydroxidozincate(II): $\\ce{Zn^{2+}} + 4\\ce{OH-} \\Rightarrow \\mathbf{\\ce{[Zn(OH)4]^{2-}}}$.\n2. Iron(III) hexacyanidoferrate(II): Cation is $\\ce{Fe^{3+}}$, anion is $\\ce{[Fe(CN)6]^{4-}}$. Cross-multiply charges ($3$ and $4$):\n$$\\mathbf{\\ce{Fe4[Fe(CN)6]3}} \\quad (\\text{Prussian blue})$$",
      "trap": "In $\\ce{Fe4[Fe(CN)6]3}$, outer Fe is $+3$ and inner Fe is $+2$: $4(+3) + 3(+2 - 6) = +12 - 12 = 0$."
    },
    {
      "id": "chem-17-078",
      "type": "problem",
      "subtopic": "1.4",
      "q": "Write the IUPAC name of the complex-cation / complex-anion salt $\\ce{[Pt(NH3)4][PtCl4]}$ (Magnus's green salt).",
      "a": "Both Pt centres are $+2$ (cation $\\ce{[Pt(NH3)4]^{2+}}$, anion $\\ce{[PtCl4]^{2-}}$):\n\n**Tetraammineplatinum(II) tetrachloridoplatinate(II)**.",
      "trap": "Always check that charges balance: $+2$ on cation and $-2$ on anion. If you tried Pt(IV)/Pt(0), $\\ce{[Pt(NH3)4]^{4+}}$ is chemically invalid."
    },
    {
      "id": "chem-17-079",
      "type": "problem",
      "subtopic": "1.4",
      "q": "Write the IUPAC name of the bridged binuclear complex $\\ce{[(NH3)4Co(\\mu-NH2)(\\mu-NO2)Co(NH3)4](NO3)4}$.",
      "a": "1. Bridging ligands use prefix $\\mu$- (`mu`): $\\mu$-amido ($\\ce{NH2-}$, $-1$) and $\\mu$-nitrito-N ($\\ce{NO2-}$, $-1$).\n2. Charge balance: $2x + (-1) + (-1) + 4(-1) = 0 \\implies 2x = +6 \\implies x = +3$ for each Co.\n\n**IUPAC Name:** $\\mu$-amido-$\\mu$-nitrito-N-bis[tetraamminecobalt(III)] nitrate (or Tetraamminecobalt(III)-$\\mu$-amido-$\\mu$-nitrito-N-tetraamminecobalt(III) nitrate).",
      "trap": "Bridging $\\ce{NH2-}$ is `amido` ($-1$), $\\ce{NH^{2-}}$ is `imido` ($-2$), and $\\ce{OH-}$ is `hydroxido` ($-1$)."
    },
    {
      "id": "chem-17-080",
      "type": "trap",
      "subtopic": "1.4",
      "q": "List the Latin stems required for anionic complexes (`-ate`) that students frequently misspell.",
      "a": "- Fe $\\to$ **ferrate** (never ironate)\n- Cu $\\to$ **cuprate** (never copperate)\n- Ag $\\to$ **argentate** (never silverate)\n- Au $\\to$ **aurate** (never goldate)\n- Pb $\\to$ **plumbate**\n- Sn $\\to$ **stannate**\n- Hg $\\to$ **mercurate** (English stem used!)",
      "trap": "In neutral or cationic complexes, NEVER use `-ate` (e.g., $\\ce{[Fe(CO)5]}$ is pentacarbonyliron(0), NOT ferrate)."
    },
    {
      "id": "chem-17-081",
      "type": "problem",
      "subtopic": "1.4",
      "q": "Write the formula for **Pentaamminecarbonatocobalt(III) chloride** and **Potassium tetracyanidonickelate(0)**.",
      "a": "1. Pentaamminecarbonatocobalt(III) chloride: $\\ce{Co^{3+}} + 5\\ce{NH3} + \\ce{CO3^{2-}} \\to \\ce{[Co(NH3)5(CO3)]^+} \\Rightarrow \\mathbf{\\ce{[Co(NH3)5(CO3)]Cl}}$.\n2. Potassium tetracyanidonickelate(0): $\\ce{Ni^0} + 4\\ce{CN-} \\to \\ce{[Ni(CN)4]^{4-}} \\Rightarrow \\mathbf{\\ce{K4[Ni(CN)4]}}$.",
      "trap": "Notice carbonato ($\\ce{CO3^{2-}}$) has $-2$ charge, leaving $+1$ on the complex cation, so only ONE $\\ce{Cl-}$ counter-ion is needed!"
    },
    {
      "id": "chem-17-082",
      "type": "concept",
      "subtopic": "1.5",
      "q": "List the four types of **Structural Isomerism** in NCERT with one signature example each.",
      "a": "1. **Ionisation Isomerism:** Counter-ion swaps with a ligand inside the sphere. Ex: $\\ce{[Co(NH3)5(SO4)]Br}$ vs $\\ce{[Co(NH3)5Br]SO4}$.\n2. **Solvate (Hydrate) Isomerism:** Special case of ionisation where solvent ($\\ce{H2O}$) swaps in/out. Ex: $\\ce{[Cr(H2O)6]Cl3}$ (violet) vs $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$ (grey-green).\n3. **Linkage Isomerism:** Ambidentate ligand binds via different donor atoms. Ex: $\\ce{[Co(NH3)5(NO2)]Cl2}$ (yellow) vs $\\ce{[Co(NH3)5(ONO)]Cl2}$ (red).\n4. **Coordination Isomerism:** Ligand exchange between cationic and anionic complex spheres. Ex: $\\ce{[Co(NH3)6][Cr(CN)6]}$ vs $\\ce{[Cr(NH3)6][Co(CN)6]}$.",
      "trap": "Remember the classic linkage isomer colours: yellow = N-bonded ($\\ce{-NO2}$), red = O-bonded ($\\ce{-ONO}$)."
    },
    {
      "id": "chem-17-083",
      "type": "problem",
      "subtopic": "1.5",
      "pyq": "JEE Main Apr 2025",
      "q": "How do you chemically distinguish the ionisation isomers $\\ce{[Co(NH3)5(SO4)]Br}$ and $\\ce{[Co(NH3)5Br]SO4}$?",
      "a": "- **$\\ce{[Co(NH3)5(SO4)]Br}$** (red-violet): Gives pale-yellow precipitate of **$\\ce{AgBr}$** with $\\ce{AgNO3}$; NO precipitate with $\\ce{BaCl2}$.\n- **$\\ce{[Co(NH3)5Br]SO4}$** (red): Gives white precipitate of **$\\ce{BaSO4}$** with $\\ce{BaCl2}$; NO precipitate with $\\ce{AgNO3}$.",
      "trap": "Only the counter-ion outside the square bracket is free in solution to react with $\\ce{Ag+}$ or $\\ce{Ba^{2+}}$."
    },
    {
      "id": "chem-17-084",
      "type": "problem",
      "subtopic": "1.5",
      "pyq": "JEE Main Jan 2026",
      "q": "An equimolar mixture containing $0.4\\text{ mol}$ total of $\\ce{[Co(NH3)5(SO4)]Br}$ and $\\ce{[Co(NH3)5Br]SO4}$ is dissolved to make $4\\text{ L}$ of solution. Two $2\\text{ L}$ portions are treated with excess $\\ce{AgNO3}$ and excess $\\ce{BaCl2}$ respectively. Find moles of $\\ce{AgBr}$ and $\\ce{BaSO4}$ formed.",
      "a": "1. In $4\\text{ L}$ total: $0.2\\text{ mol}$ of each isomer (since $0.4\\text{ mol}$ equimolar).\n2. Wait — if $0.4\\text{ mol}$ EACH is dissolved in $4\\text{ L}$ (total $0.8\\text{ mol}$), each $2\\text{ L}$ half has $0.2\\text{ mol}$ of each isomer $\\Rightarrow \\mathbf{0.2\\text{ mol AgBr}}$ and $\\mathbf{0.2\\text{ mol BaSO4}}$.\n3. If $0.4\\text{ mol}$ total ($0.2\\text{ mol}$ each) is split into two $2\\text{ L}$ halves, each half has $0.1\\text{ mol}$ of each $\\Rightarrow \\mathbf{0.1\\text{ mol AgBr}}$ and $\\mathbf{0.1\\text{ mol BaSO4}}$.\n\n*(In the Jan 2026 PYQ, $0.4\\text{ mol}$ of each isomer in $4\\text{ L}$ split into $2\\text{ L}$ portions gave $0.2\\text{ mol AgBr}$ and $0.2\\text{ mol BaSO4}$.)*",
      "trap": "Always check TWO things: (i) whether $0.4\\text{ mol}$ is *each* or *total*, and (ii) the volume split ($2\\text{ L}$ out of $4\\text{ L} = \\frac{1}{2}$)!"
    },
    {
      "id": "chem-17-085",
      "type": "trap",
      "subtopic": "1.5",
      "pyq": "JEE Main Apr 2026",
      "q": "Can a salt with the SAME metal ion in both cation and anion, such as $\\ce{[Cr(NH3)6][Cr(CN)6]}$, show coordination isomerism by swapping all ligands?",
      "a": "**Swapping all ligands** gives $\\ce{[Cr(CN)6][Cr(NH3)6]}$, which is the **exact same compound**! However, partial swapping (e.g., $\\ce{[Cr(NH3)4(CN)2][Cr(NH3)2(CN)4]}$) DOES give coordination isomers.\n\n**Exam rule (Apr 2026 PYQ):** Simple complete ligand swap gives coordination isomerism **only when the cationic and anionic metals are DIFFERENT** (e.g., Co and Cr).",
      "trap": "Also check that the complex spheres stay charged: $\\ce{[Cr(NH3)3(CN)3]}$ is neutral and cannot pair with itself as an ionic salt!"
    },
    {
      "id": "chem-17-086",
      "type": "concept",
      "subtopic": "1.5",
      "q": "Recall the three hydrate (solvate) isomers of $\\ce{CrCl3.6H2O}$: formulas, colours, and moles of $\\ce{AgCl}$ precipitated.",
      "a": "1. **$\\ce{[Cr(H2O)6]Cl3}$:** Violet · $3\\text{ mol AgCl}$ · $0\\text{ mol }\\ce{H2O}$ lost over conc. $\\ce{H2SO4}$.\n2. **$\\ce{[Cr(H2O)5Cl]Cl2.H2O}$:** Grey-green (blue-green) · $2\\text{ mol AgCl}$ · $1\\text{ mol }\\ce{H2O}$ lost over conc. $\\ce{H2SO4}$.\n3. **$\\ce{[Cr(H2O)4Cl2]Cl.2H2O}$:** Dark green · $1\\text{ mol AgCl}$ · $2\\text{ mol }\\ce{H2O}$ lost over conc. $\\ce{H2SO4}$.",
      "trap": "Desiccants like conc. $\\ce{H2SO4}$ remove ONLY the lattice water molecules outside the square brackets!"
    },
    {
      "id": "chem-17-087",
      "type": "problem",
      "subtopic": "1.5",
      "q": "Identify the type of isomerism shown by: (a) $\\ce{[Co(NH3)5(NO2)](NO3)2}$ vs $\\ce{[Co(NH3)5(NO3)](NO2)(NO3)}$, and (b) $\\ce{[Co(NH3)5(NCS)]Cl2}$ vs $\\ce{[Co(NH3)5(SCN)]Cl2}$.",
      "a": "- (a) **Ionisation isomerism** ($\\ce{NO2-}$ and $\\ce{NO3-}$ swap between coordination sphere and counter-ion).\n- (b) **Linkage isomerism** (ambidentate thiocyanate swaps binding atom between N and S).",
      "trap": "Notice $\\ce{[Co(NH3)5(NO2)]Cl2}$ can show linkage isomerism, whereas $\\ce{[Co(NH3)5(NO2)](NO3)2}$ can show BOTH linkage AND ionisation isomerism!"
    },
    {
      "id": "chem-17-088",
      "type": "problem",
      "subtopic": "1.5",
      "q": "How many coordination isomers (including the parent) are possible for $\\ce{[Cu(NH3)4][PtCl4]}$?",
      "a": "List valid charged cation–anion pairs (excluding neutral $\\ce{[M(NH3)2Cl2]}$):\n1. $\\ce{[Cu(NH3)4][PtCl4]}$\n2. $\\ce{[Cu(NH3)3Cl][Pt(NH3)Cl3]}$\n3. $\\ce{[Pt(NH3)3Cl][Cu(NH3)Cl3]}$\n4. $\\ce{[Pt(NH3)4][CuCl4]}$\n\n**Total = $4$ coordination isomers.**",
      "trap": "Never include $\\ce{[Cu(NH3)2Cl2][Pt(NH3)2Cl2]}$ — both brackets are electrically neutral (0 charge) and do not form an ionic salt!"
    },
    {
      "id": "chem-17-089",
      "type": "concept",
      "subtopic": "1.5",
      "q": "What is **Coordination Position Isomerism** and **Ligand Isomerism**?",
      "a": "- **Coordination position isomerism:** Occurs in **polynuclear (bridged)** complexes when non-bridging ligands distribute differently between the two metal centres. Ex: $\\ce{[(NH3)4Co(\\mu-NH2)(\\mu-O2)Co(NH3)2Cl2]^{2+}}$ vs $\\ce{[(NH3)3ClCo(\\mu-NH2)(\\mu-O2)Co(NH3)3Cl]^{2+}}$.\n- **Ligand isomerism:** When the ligand itself exists as structural isomers (e.g., 1,2-diaminopropane `pn` vs 1,3-diaminopropane `tn`).",
      "trap": "Polymerisation isomerism (e.g., $\\ce{[Pt(NH3)2Cl2]}$ vs $\\ce{[Pt(NH3)4][PtCl4]}$) is NOT true isomerism because their molecular formulas differ (same empirical formula only)."
    },
    {
      "id": "chem-17-090",
      "type": "problem",
      "subtopic": "1.5",
      "q": "A $0.1\\text{ mol}$ sample of $\\ce{CrCl3.6H2O}$ loses $1.8\\text{ g}$ of mass when kept over conc. $\\ce{H2SO4}$ in a desiccator. Write its structural formula.",
      "a": "1. Moles of lattice $\\ce{H2O}$ lost $= \\frac{1.8}{18} = 0.1\\text{ mol}$.\n2. Ratio $= \\frac{0.1\\text{ mol }\\ce{H2O}}{0.1\\text{ mol complex}} = 1\\text{ lattice }\\ce{H2O}$ outside the bracket.\n3. Remaining $5\\text{ H2O}$ + $1\\text{ Cl-}$ inside the sphere $\\Rightarrow$ **$\\ce{[Cr(H2O)5Cl]Cl2.H2O}$**.",
      "trap": "Verify molar mass of $\\ce{H2O} = 18\\text{ g mol}^{-1}$; losing $3.6\\text{ g}$ per $0.1\\text{ mol}$ would mean $2$ lattice waters ($\\ce{[Cr(H2O)4Cl2]Cl.2H2O}$)."
    },
    {
      "id": "chem-17-091",
      "type": "concept",
      "subtopic": "1.9",
      "q": "Explain the origin of colour in transition metal complexes ($d\\text{–}d$ transition) and the complementary colour rule.",
      "a": "When white light hits a complex with partially filled $d$-orbitals ($d^1\\text{–}d^9$), an electron absorbs a photon of energy $E = \\Delta_o = hc/\\lambda$ to jump from $t_{2g}$ to $e_g$ (**$d\\text{–}d$ transition**).\n\nThe observed colour is the **complementary colour** of the absorbed light:\n- Absorbs **Violet** $\\to$ appears **Yellow**\n- Absorbs **Blue** $\\to$ appears **Orange**\n- Absorbs **Green** $\\to$ appears **Red / Purple**\n- Absorbs **Yellow** $\\to$ appears **Violet**",
      "trap": "Example (NCERT): $\\ce{[Ti(H2O)6]^{3+}}$ ($d^1$) absorbs blue-green light (~498 nm) and appears **purple**; heating removes $\\ce{H2O} \\to$ anhydrous $\\ce{TiCl3}$ becomes **colourless** (no crystal field splitting!)."
    },
    {
      "id": "chem-17-092",
      "type": "concept",
      "subtopic": "1.9",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "Recall the NCERT colour changes when $\\ce{en}$ is added stepwise to aqueous $\\ce{[Ni(H2O)6]^{2+}}$ (and compare with $\\ce{[Ni(CN)4]^{2-}}$).",
      "a": "Adding stronger-field $\\ce{en}$ increases $\\Delta_o$, shifting absorbed $\\lambda$ to shorter wavelengths (higher energy):\n- $\\ce{[Ni(H2O)6]^{2+}}$: **Green**\n- $\\ce{[Ni(H2O)4(en)]^{2+}}$: **Pale blue**\n- $\\ce{[Ni(H2O)2(en)2]^{2+}}$: **Blue / Purple**\n- $\\ce{[Ni(en)3]^{2+}}$: **Violet**\n- $\\ce{[Ni(CN)4]^{2-}}$: **Colourless** (in dilute solution; yellow solid $\\ce{K2[Ni(CN)4]}$, 1 Feb 2024 S1 PYQ states $\\ce{[Ni(H2O)6]^{2+}}$ green & $\\ce{[Ni(CN)4]^{2-}}$ colourless).",
      "trap": "Notice $\\ce{CuSO4.5H2O}$ is blue, while anhydrous $\\ce{CuSO4}$ is **white/colourless** — proving ligands are essential for $d\\text{–}d$ splitting."
    },
    {
      "id": "chem-17-093",
      "type": "problem",
      "subtopic": "1.9",
      "pyq": "JEE Main 29 Jan 2025 S2",
      "q": "Identify the colour and spin-only magnetic moment of $\\ce{K3[Co(NO2)6]}$ and $\\ce{K4[Fe(CN)6]}$.",
      "a": "Both are **low-spin $d^6$** ($t_{2g}^6 e_g^0$) octahedral complexes:\n- $\\ce{K3[Co(NO2)6]}$ (Fischer's salt, $\\ce{Co^{3+}}$): **Yellow**, $n = 0,\\; \\mu = 0\\text{ BM}$.\n- $\\ce{K4[Fe(CN)6]}$ ($\\ce{Fe^{2+}}$): **Yellow**, $n = 0,\\; \\mu = 0\\text{ BM}$.",
      "trap": "Even though $n = 0$ (diamagnetic), low-spin $d^6$ still has empty $e_g$ orbitals — so $t_{2g} \\to e_g$ transitions still occur, making both complexes **yellow** (NOT colourless)!"
    },
    {
      "id": "chem-17-094",
      "type": "reaction",
      "subtopic": "1.9",
      "q": "Why does pink aqueous $\\ce{[Co(H2O)6]^{2+}}$ turn deep blue on adding concentrated $\\ce{HCl}$ (NCERT Exemplar)?",
      "a": "$$\\ce{[Co(H2O)6]^{2+} (pink, O_h) + 4 Cl- <=> [CoCl4]^{2-} (deep blue, T_d) + 6 H2O}$$\nOctahedral $\\ce{[Co(H2O)6]^{2+}}$ converts to tetrahedral $\\ce{[CoCl4]^{2-}}$. Because $\\Delta_t = \\frac{4}{9}\\Delta_o$ is smaller, $\\ce{[CoCl4]^{2-}}$ absorbs longer-wavelength (red/orange) light and transmits **deep blue** (and tetrahedral transitions are also much more intense due to lack of inversion centre).",
      "trap": "Adding water reverses the equilibrium back to **pink** $\\ce{[Co(H2O)6]^{2+}}$."
    },
    {
      "id": "chem-17-095",
      "type": "trap",
      "subtopic": "1.9",
      "q": "Why are $\\ce{MnO4-}$ (purple) and $\\ce{Cr2O7^{2-}}$ (orange) intensely coloured even though $\\ce{Mn(VII)}$ and $\\ce{Cr(VI)}$ are $d^0$?",
      "a": "They cannot undergo $d\\text{–}d$ transitions ($d^0$). Their intense colour comes from **Ligand-to-Metal Charge Transfer (LMCT)** transitions, where an electron jumps from a filled $\\ce{O^{2-}}$ $2p$ orbital to an empty metal $3d$ orbital.",
      "trap": "In contrast, $\\ce{[Sc(H2O)6]^{3+}}$ ($d^0$), $\\ce{[Ti(H2O)6]^{4+}}$ ($d^0$), and $\\ce{[Zn(H2O)6]^{2+}}$ ($d^{10}$) are **colourless** (neither $d\\text{–}d$ nor visible LMCT)."
    },
    {
      "id": "chem-17-096",
      "type": "concept",
      "subtopic": "1.9",
      "q": "What is **Jahn–Teller Distortion**, and in which octahedral $d$-configurations is it strongest?",
      "a": "Any non-linear molecule with an **electronically degenerate** (unsymmetrically filled) ground state undergoes geometric distortion to remove degeneracy and lower energy.\n\n**Strongest distortion (axial $z$-out elongation: 2 long + 4 short bonds)** occurs when **$e_g$ orbitals are unevenly occupied**:\n- **$d^9$:** $\\ce{Cu^{2+}}$ ($t_{2g}^6 e_g^3$) — classic NCERT example $\\ce{[Cu(H2O)6]^{2+}}$\n- **High-spin $d^4$:** $\\ce{Cr^{2+}}, \\ce{Mn^{3+}}$ ($t_{2g}^3 e_g^1$)\n- **Low-spin $d^7$:** $\\ce{Co^{2+}}$ ($t_{2g}^6 e_g^1$)",
      "trap": "$d^3, d^5$ (HS), $d^6$ (LS), $d^8, d^{10}$ have symmetrically filled $t_{2g}$ and $e_g$ shells $\\Rightarrow$ **NO Jahn–Teller distortion**."
    },
    {
      "id": "chem-17-097",
      "type": "diagram",
      "subtopic": "1.10",
      "q": "Explain **Synergic Bonding** in metal carbonyls ($\\ce{M-CO}$) and its effect on $\\ce{M-C}$ and $\\ce{C-O}$ bond strengths/lengths.",
      "a": "Metal–carbonyl bonding has two mutually reinforcing components:\n1. **$\\sigma$-bond:** Lone pair donation from carbon of $\\ce{CO}$ into a vacant metal $d$-orbital ($\\ce{M <- C}$).\n2. **$\\pi$-back-bond:** Donation from a filled metal $d$-orbital into a vacant antibonding **$\\pi^*$ orbital** of $\\ce{CO}$ ($\\ce{M -> CO}$).\n\n**Effect:** Stronger $\\pi$-back-bonding $\\implies$ **stronger & shorter $\\ce{M-C}$ bond**, and **weaker & longer $\\ce{C-O}$ bond** (lower IR stretching frequency $\\nu_{\\ce{CO}}$).",
      "trap": "Free $\\ce{CO}$ has bond order 3; coordinated $\\ce{CO}$ always has bond order $< 3$ (longer $\\ce{C-O}$ bond than free $\\ce{CO}$).",
      "diagramSvg": "<svg viewBox=\"0 0 420 155\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"210\" y=\"18\" fill=\"#10b981\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Synergic Bonding in Metal Carbonyls (M — C ≡ O)</text>\n  <circle cx=\"85\" cy=\"82\" r=\"22\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <text x=\"85\" y=\"86\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">M</text>\n  <circle cx=\"230\" cy=\"82\" r=\"18\" fill=\"#1e293b\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <text x=\"230\" y=\"86\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">C</text>\n  <circle cx=\"335\" cy=\"82\" r=\"18\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n  <text x=\"335\" y=\"86\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">O</text>\n  <!-- Triple bond C-O -->\n  <line x1=\"250\" y1=\"76\" x2=\"315\" y2=\"76\" stroke=\"#94a3b8\" stroke-width=\"2\"/>\n  <line x1=\"250\" y1=\"82\" x2=\"315\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"2\"/>\n  <line x1=\"250\" y1=\"88\" x2=\"315\" y2=\"88\" stroke=\"#94a3b8\" stroke-width=\"2\"/>\n  <!-- Sigma donation C -> M -->\n  <line x1=\"210\" y1=\"82\" x2=\"112\" y2=\"82\" stroke=\"#10b981\" stroke-width=\"2.5\"/>\n  <polygon points=\"110,82 119,77 119,87\" fill=\"#10b981\"/>\n  <text x=\"160\" y=\"75\" fill=\"#34d399\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">σ-donation (C → M)</text>\n  <!-- Pi backbonding M -> pi* CO -->\n  <path d=\"M 102 62 Q 160 30 218 62\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"4 2\"/>\n  <polygon points=\"220,63 210,63 215,55\" fill=\"#f59e0b\"/>\n  <text x=\"160\" y=\"40\" fill=\"#fbbf24\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">π-back-bonding (dπ → π* CO)</text>\n  <text x=\"210\" y=\"138\" fill=\"#cbd5e1\" font-size=\"9.5\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">↑ Back-bonding ⇒ Stronger/Shorter M–C bond · Weaker/Longer C–O bond</text>\n</svg>"
    },
    {
      "id": "chem-17-098",
      "type": "problem",
      "subtopic": "1.10",
      "q": "Arrange the isoelectronic carbonyls $\\ce{[V(CO)6]^-}$, $\\ce{[Cr(CO)6]}$, and $\\ce{[Mn(CO)6]^+}$ in increasing order of **$\\ce{C-O}$ bond length**.",
      "a": "More negative charge on the metal $\\implies$ greater electron density $\\implies$ **stronger $\\pi$-back-bonding** into $\\pi^*$ of $\\ce{CO} \\implies$ **longer $\\ce{C-O}$ bond**.\n\nBack-bonding order: $\\ce{[Mn(CO)6]^+} < \\ce{[Cr(CO)6]} < \\ce{[V(CO)6]^-}$.\n$$\\text{Increasing } \\ce{C-O} \\text{ bond length: } \\ce{[Mn(CO)6]^+} < \\ce{[Cr(CO)6]} < \\ce{[V(CO)6]^-}$$",
      "trap": "$\\ce{C-O}$ bond **strength** and $\\nu_{\\ce{CO}}$ follow the exact OPPOSITE order: $\\ce{[V(CO)6]^-} < \\ce{[Cr(CO)6]} < \\ce{[Mn(CO)6]^+}$!"
    },
    {
      "id": "chem-17-099",
      "type": "problem",
      "subtopic": "1.10",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "Which of the following metal carbonyls contains **bridging $\\ce{CO}$** ligands: $\\ce{[Co2(CO)8]}$, $\\ce{[Mn2(CO)10]}$, $\\ce{[Os3(CO)12]}$, or $\\ce{[Ru3(CO)12]}$?",
      "a": "- **$\\ce{[Co2(CO)8]}$** (solid state): Has **2 bridging $\\ce{CO}$** + 6 terminal $\\ce{CO}$ + 1 $\\ce{Co-Co}$ bond.\n- $\\ce{[Mn2(CO)10]}$: 10 terminal $\\ce{CO}$ + 1 $\\ce{Mn-Mn}$ bond (**0 bridging CO**).\n- $\\ce{[Os3(CO)12]}$ & $\\ce{[Ru3(CO)12]}$: Triangular $M_3$ core with 12 terminal $\\ce{CO}$ + 3 $M\\text{–}M$ bonds (**0 bridging CO**).\n\n**Answer:** $\\ce{[Co2(CO)8]}$.",
      "trap": "Also remember $\\ce{[Fe2(CO)9]}$ has **3 bridging $\\ce{CO}$** + 6 terminal $\\ce{CO}$ + 1 $\\ce{Fe-Fe}$ bond!"
    },
    {
      "id": "chem-17-100",
      "type": "problem",
      "subtopic": "1.10",
      "pyq": "JEE Main 30 Jan 2024 S2",
      "q": "What is the geometry around each Mn atom in $\\ce{[Mn2(CO)10]}$, and what are the geometries of $\\ce{[Ni(CO)4]}$, $\\ce{[Fe(CO)5]}$, and $\\ce{[Cr(CO)6]}$ (NCERT)?",
      "a": "- **$\\ce{[Mn2(CO)10]}$:** Two square-pyramidal $\\ce{Mn(CO)5}$ units joined by a $\\ce{Mn-Mn}$ bond $\\Rightarrow$ **Octahedral** around each Mn.\n- **$\\ce{[Ni(CO)4]}$:** Tetrahedral ($sp^3$).\n- **$\\ce{[Fe(CO)5]}$:** Trigonal bipyramidal ($dsp^3$).\n- **$\\ce{[Cr(CO)6]}$:** Octahedral ($d^2sp^3$).",
      "trap": "In $\\ce{[Mn2(CO)10]}$, counting the $\\ce{Mn-Mn}$ bond gives coordination number 6 around each Mn (octahedral)."
    },
    {
      "id": "chem-17-101",
      "type": "formula",
      "subtopic": "1.10",
      "q": "Write the **Effective Atomic Number (EAN)** formula and calculate EAN for $\\ce{[Ni(CO)4]}$, $\\ce{[Fe(CO)5]}$, $\\ce{[Cr(CO)6]}$, and $\\ce{[Mn2(CO)10]}$.",
      "a": "$$\\text{EAN} = Z - \\text{OS} + 2(\\text{CN}) \\quad (+ \\text{number of } M\\text{–}M \\text{ bonds per metal})$$\n- $\\ce{[Ni(CO)4]}$ ($Z=28$): $28 - 0 + 2(4) = 36$ (Kr)\n- $\\ce{[Fe(CO)5]}$ ($Z=26$): $26 - 0 + 2(5) = 36$ (Kr)\n- $\\ce{[Cr(CO)6]}$ ($Z=24$): $24 - 0 + 2(6) = 36$ (Kr)\n- $\\ce{[Mn2(CO)10]}$ ($Z=25$): $25 - 0 + 2(5) + 1 = 36$ (Kr)",
      "trap": "For dimeric carbonyls like $\\ce{[Mn2(CO)10]}$ and $\\ce{[Co2(CO)8]}$, don't forget to add $+1$ for the shared $M\\text{–}M$ single bond!"
    },
    {
      "id": "chem-17-102",
      "type": "trap",
      "subtopic": "1.10",
      "q": "Does $\\ce{[V(CO)6]}$ obey the EAN (36-electron) rule? How does it behave chemically?",
      "a": "For $\\ce{[V(CO)6]}$ ($Z = 23$):\n$$\\text{EAN} = 23 - 0 + 2(6) = 35 \\neq 36$$\nIt is a **17-electron paramagnetic** species ($n=1$) that does NOT dimerise (due to steric crowding of 7 ligands), and instead acts as a strong **oxidising agent**, readily accepting $1e^-$ to form stable 36-electron $\\ce{[V(CO)6]^-}$.",
      "trap": "$\\ce{[V(CO)6]}$ is a classic JEE exception to the 18/36-electron rule — it is paramagnetic and monomeric!"
    },
    {
      "id": "chem-17-103",
      "type": "reaction",
      "subtopic": "1.10",
      "q": "How is impure nickel refined via **Mond's Process** using a metal carbonyl?",
      "a": "1. Impure Ni reacts with $\\ce{CO}$ at $330\\text{–}350\\text{ K}$ to form volatile $\\ce{[Ni(CO)4]}$:\n$$\\ce{Ni + 4 CO ->[330-350 K] [Ni(CO)4]}$$\n2. Heating $\\ce{[Ni(CO)4]}$ to $450\\text{–}470\\text{ K}$ decomposes it to pure nickel:\n$$\\ce{[Ni(CO)4] ->[450-470 K] Ni (pure) + 4 CO}$$",
      "trap": "Mond's process relies on the volatility of tetrahedral $\\ce{[Ni(CO)4]}$ (boiling point $\\approx 43^\\circ\\text{C}$)."
    },
    {
      "id": "chem-17-104",
      "type": "diagram",
      "subtopic": "1.11",
      "pyq": "JEE Main 29 Jan 2024 S2 & 22 Jan 2025 S2",
      "q": "Describe the structure, formula, colour, H-atom count, and pH condition of the $\\ce{Ni^{2+}}$–DMG analytical complex.",
      "a": "In mildly basic medium ($\\text{pH } \\approx 9$, $\\ce{NH4OH}$), $\\ce{Ni^{2+}}$ reacts with dimethylglyoxime ($\\ce{dmgH}$) to give a **scarlet/brilliant red precipitate** of **$\\ce{[Ni(dmg)2]}$**:\n- Geometry: **Square planar ($dsp^2$)**, diamagnetic ($n = 0$).\n- Rings: **2 five-membered metallacycles** + **2 six-membered H-bonded rings**.\n- Formula: $\\ce{C8H14N4O4Ni}$ $\\implies$ **$14$ hydrogen atoms** (12 methyl H + 2 oxime H).",
      "trap": "Tested in 2024, 2025, AND 2026! Memorise: 14 H atoms, 2 five-membered metallacycles, $n=0$, insoluble at pH 9.",
      "diagramSvg": "<svg viewBox=\"0 0 420 165\" class=\"w-full max-w-md mx-auto rounded-xl bg-slate-900/90 border border-slate-700/70 p-2\" xmlns=\"http://www.w3.org/2000/svg\">\n  <text x=\"210\" y=\"18\" fill=\"#f43f5e\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\">Bis(dimethylglyoximato)nickel(II) — [Ni(dmg)2] (Scarlet Red)</text>\n  <!-- Center Ni -->\n  <circle cx=\"210\" cy=\"88\" r=\"16\" fill=\"#1e293b\" stroke=\"#f43f5e\" stroke-width=\"2\"/>\n  <text x=\"210\" y=\"92\" fill=\"#f8fafc\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">Ni²⁺</text>\n  <!-- 4 N donors -->\n  <text x=\"148\" y=\"62\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">N</text>\n  <text x=\"148\" y=\"120\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">N</text>\n  <text x=\"272\" y=\"62\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">N</text>\n  <text x=\"272\" y=\"120\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\">N</text>\n  <!-- Ni-N bonds -->\n  <line x1=\"196\" y1=\"80\" x2=\"156\" y2=\"62\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <line x1=\"196\" y1=\"96\" x2=\"156\" y2=\"114\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <line x1=\"224\" y1=\"80\" x2=\"264\" y2=\"62\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <line x1=\"224\" y1=\"96\" x2=\"264\" y2=\"114\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <!-- Left & Right C-C backbones (5-membered metallacycles) -->\n  <polyline points=\"140,62 110,72 110,104 140,114\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  <polyline points=\"280,62 310,72 310,104 280,114\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  <text x=\"82\" y=\"75\" fill=\"#cbd5e1\" font-size=\"9\">CH3</text>\n  <text x=\"82\" y=\"108\" fill=\"#cbd5e1\" font-size=\"9\">CH3</text>\n  <text x=\"316\" y=\"75\" fill=\"#cbd5e1\" font-size=\"9\">CH3</text>\n  <text x=\"316\" y=\"108\" fill=\"#cbd5e1\" font-size=\"9\">CH3</text>\n  <!-- H-bonds top & bottom (6-membered rings) -->\n  <text x=\"210\" y=\"42\" fill=\"#fbbf24\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">O — H ··· O⁻ (6-mem H-bond ring)</text>\n  <text x=\"210\" y=\"142\" fill=\"#fbbf24\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">O⁻ ··· H — O (6-mem H-bond ring)</text>\n  <text x=\"210\" y=\"158\" fill=\"#94a3b8\" font-size=\"8.5\" text-anchor=\"middle\">dsp² Square Planar · 0 unpaired e⁻ · 2 five-mem metallacycles · 14 H atoms</text>\n</svg>"
    },
    {
      "id": "chem-17-105",
      "type": "formula",
      "subtopic": "1.11",
      "q": "Define **Stepwise Stability Constants ($K_1, K_2, \\dots, K_n$)**, **Overall Stability Constant ($\\beta_n$)**, and **Instability Constant**.",
      "a": "For $\\ce{M + nL <=> ML_n}$:\n$$\\beta_n = K_1 \\times K_2 \\times \\dots \\times K_n \\implies \\log \\beta_n = \\sum_{i=1}^{n} \\log K_i$$\n$$\\text{Instability (dissociation) constant} = \\frac{1}{\\beta_n}$$\n**NCERT Exemplar $\\ce{Cu^{2+}}$ $\\log K$ order:**\n$$\\ce{CN-} (27.3) > \\ce{en} (15.4) > \\ce{NH3} (11.6) > \\ce{H2O} (8.9)$$",
      "trap": "Higher $\\beta_n$ (or $\\log \\beta_n$) = more thermodynamically stable complex. Usually $K_1 > K_2 > K_3 > K_4$ due to statistical & steric factors."
    },
    {
      "id": "chem-17-106",
      "type": "concept",
      "subtopic": "1.11",
      "q": "Match the four essential NCERT **biological coordination compounds** with their central metal ion and function.",
      "a": "1. **Chlorophyll** (photosynthesis pigment): **$\\ce{Mg^{2+}}$** (porphyrin/chlorin ring).\n2. **Haemoglobin** (red oxygen carrier in blood): **$\\ce{Fe^{2+}}$** (haem/porphyrin).\n3. **Vitamin $\\ce{B12}$** (cyanocobalamin, anti-pernicious anaemia factor): **$\\ce{Co^{3+}}$** (corrin ring).\n4. **Carboxypeptidase A & Carbonic anhydrase** (metalloenzymes): **$\\ce{Zn^{2+}}$**.",
      "trap": "Don't confuse Chlorophyll ($\\ce{Mg^{2+}}$) with Haemoglobin ($\\ce{Fe^{2+}}$) or Vitamin $\\ce{B12}$ ($\\ce{Co^{3+}}$)!"
    },
    {
      "id": "chem-17-107",
      "type": "trap",
      "subtopic": "1.11",
      "pyq": "JEE Main Apr 2025",
      "q": "What is **Cisplatin**? Name its metal, geometry, and biological use, and contrast it with *trans*-platin.",
      "a": "- **Cisplatin:** *cis*-$\\ce{[Pt(NH3)2Cl2]}$ — square planar ($dsp^2$) **Platinum(II)** complex used in **chemotherapy** to inhibit tumour growth (binds adjacent guanine bases in DNA).\n- **Transplatin:** *trans*-$\\ce{[Pt(NH3)2Cl2]}$ is **biologically inactive** against cancer (cannot cross-link adjacent DNA bases).",
      "trap": "Apr 2025 PYQ trap: Cisplatin contains **Pt** (Platinum), NOT Pd (Palladium)!"
    },
    {
      "id": "chem-17-108",
      "type": "reaction",
      "subtopic": "1.11",
      "q": "How is **EDTA** used in (a) estimating water hardness and (b) chelation therapy for metal poisoning (NCERT)?",
      "a": "1. **Hardness of water:** $\\ce{Ca^{2+}}$ and $\\ce{Mg^{2+}}$ are titrated against $\\ce{Na2-EDTA}$ (using Eriochrome Black-T indicator); selective estimation works because $\\ce{[Ca(edta)]^{2-}}$ and $\\ce{[Mg(edta)]^{2-}}$ have different stability constants.\n2. **Lead poisoning:** $\\ce{Ca-EDTA}$ chelates toxic $\\ce{Pb^{2+}}$ to form water-soluble $\\ce{[Pb(edta)]^{2-}}$, excreted in urine.\n3. **Excess Cu & Fe removal:** **D-penicillamine** and **desferrioxime B** respectively.",
      "trap": "Remember the exact NCERT medicinal chelators: **Ca-EDTA** (lead), **D-penicillamine** (Cu), **desferrioxime B** (Fe)."
    },
    {
      "id": "chem-17-109",
      "type": "reaction",
      "subtopic": "1.11",
      "q": "Write the key coordination complexes formed in (a) **photographic fixing** and (b) **gold/silver cyanide extraction** (NCERT).",
      "a": "1. **Black-and-white photography (fixing):** Unexposed $\\ce{AgBr}$ dissolves in hypo ($\\ce{Na2S2O3}$) to form soluble **$\\ce{[Ag(S2O3)2]^{3-}}$**:\n$$\\ce{AgBr + 2 S2O3^{2-} -> [Ag(S2O3)2]^{3-} + Br-}$$\n2. **Gold/Silver extraction (MacArthur–Forrest):** Metals dissolve in aerated $\\ce{CN-}$ to form linear **$\\ce{[Au(CN)2]-}$** or **$\\ce{[Ag(CN)2]-}$**, then displaced by Zn:\n$$\\ce{2 [Au(CN)2]- + Zn -> [Zn(CN)4]^{2-} + 2 Au}$$",
      "trap": "Both $\\ce{[Ag(S2O3)2]^{3-}}$ and $\\ce{[Au(CN)2]-}$ are **linear ($sp$, CN = 2)**."
    },
    {
      "id": "chem-17-110",
      "type": "concept",
      "subtopic": "1.11",
      "q": "Identify **Wilkinson's Catalyst** and **Ziegler–Natta Catalyst** with their exact formulas and industrial uses (NCERT).",
      "a": "1. **Wilkinson's catalyst:** $\\ce{[RhCl(PPh3)3]}$ — square planar $\\ce{Rh(I)}$ ($d^8$) complex used for **homogeneous catalytic hydrogenation of alkenes**.\n2. **Ziegler–Natta catalyst:** $\\ce{TiCl4 + Al(C2H5)3}$ — used for low-pressure polymerisation of ethene into **high-density polythene (HDPE)**.",
      "trap": "In Wilkinson's catalyst $\\ce{[RhCl(PPh3)3]}$, Rhodium is in the **$+1$ oxidation state** ($4d^8$, $dsp^2$, diamagnetic)."
    }
  ]
});
