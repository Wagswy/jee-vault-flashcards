// Auto-generated & Python-verified JEE Vault Chapter: chem-08
window.JEE_REGISTER_CHAPTER({
  "id": "chem-08",
  "subject": "Chemistry",
  "unit": "Electrochemistry",
  "ncert": "Class 12 Chemistry, Ch. 2 (New) / Ch. 3 (Old)",
  "priority": 18,
  "cards": [
    {
      "id": "chem-08-001",
      "type": "concept",
      "subtopic": "Galvanic Cells",
      "q": "Explain the structure, electrode polarity, and external opposing potential ($E_\\text{ext}$) regimes of a Daniell cell.",
      "a": "Cell notation: $\\text{Zn(s)} \\mid \\text{Zn}^{2+}(\\text{aq}) \\parallel \\text{Cu}^{2+}(\\text{aq}) \\mid \\text{Cu(s)}$, $E^\\circ_\\text{cell} = 1.1\\text{ V}$.<br>• <b>LOAN</b>: Left = Oxidation = Anode = Negative (Zn). Right = Reduction = Cathode = Positive (Cu).<br>• $E_\\text{ext} < 1.1\\text{ V}$: Acts as galvanic cell ($e^-$ from Zn to Cu, current Cu to Zn).<br>• $E_\\text{ext} = 1.1\\text{ V}$: No current, no reaction (equilibrium).<br>• $E_\\text{ext} > 1.1\\text{ V}$: Acts as electrolytic cell (reaction reverses; Cu dissolves, Zn deposits).",
      "trap": "Never swap polarity between galvanic and electrolytic cells: Anode is ALWAYS oxidation and Cathode is ALWAYS reduction, regardless of sign.",
      "diagramSvg": "<svg viewBox=\"0 0 420 220\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"420\" height=\"220\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Daniell Cell: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)</text><rect x=\"35\" y=\"85\" width=\"120\" height=\"100\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.8\"/><rect x=\"36\" y=\"120\" width=\"118\" height=\"64\" rx=\"4\" fill=\"#dbeafe\" opacity=\"0.8\"/><rect x=\"65\" y=\"72\" width=\"16\" height=\"90\" rx=\"2\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"73\" y=\"177\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#1e3a8a\">ZnSO₄(aq)</text><text x=\"95\" y=\"203\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">Anode (−): Zn → Zn²⁺ + 2e⁻</text><rect x=\"265\" y=\"85\" width=\"120\" height=\"100\" rx=\"6\" fill=\"#fff7ed\" stroke=\"#f97316\" stroke-width=\"1.8\"/><rect x=\"266\" y=\"120\" width=\"118\" height=\"64\" rx=\"4\" fill=\"#fed7aa\" opacity=\"0.7\"/><rect x=\"339\" y=\"72\" width=\"16\" height=\"90\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1.2\"/><text x=\"325\" y=\"177\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#9a3412\">CuSO₄(aq)</text><text x=\"325\" y=\"203\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#16a34a\">Cathode (+): Cu²⁺ + 2e⁻ → Cu</text><path d=\"M 122 145 L 122 92 Q 122 76 138 76 L 282 76 Q 298 76 298 92 L 298 145\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"12\" stroke-linecap=\"round\"/><path d=\"M 122 145 L 122 92 Q 122 76 138 76 L 282 76 Q 298 76 298 92 L 298 145\" fill=\"none\" stroke=\"#f1f5f9\" stroke-width=\"8\" stroke-linecap=\"round\"/><text x=\"210\" y=\"96\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"600\" fill=\"#475569\">Salt Bridge (KCl / KNO₃)</text><text x=\"210\" y=\"111\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#64748b\">← Anions (Cl⁻) | Cations (K⁺) →</text><path d=\"M 73 72 L 73 42 L 188 42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M 232 42 L 347 42 L 347 72\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><circle cx=\"210\" cy=\"42\" r=\"18\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><text x=\"210\" y=\"46\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">1.1 V</text><text x=\"130\" y=\"36\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#2563eb\">e⁻ flow →</text><text x=\"290\" y=\"36\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#7c3aed\">← Current (I)</text></svg>"
    },
    {
      "id": "chem-08-002",
      "type": "concept",
      "subtopic": "Galvanic Cells",
      "q": "[NCERT Exemplar] What is the difference between cell EMF and cell potential (potential difference)?",
      "a": "<b>Cell EMF</b> is the potential difference between the two electrodes when <b>no current is drawn</b> through the cell (open circuit). Cell potential is the potential difference when current is flowing.",
      "trap": "EMF is always measured under zero-current conditions (using a potentiometer) so internal resistance ($Ir$) does not reduce the reading.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-003",
      "type": "concept",
      "subtopic": "Galvanic Cells",
      "q": "[NCERT Exemplar] What are the functions of a salt bridge, and what happens if it is suddenly removed?",
      "a": "1. Completes the internal electrical circuit by allowing ion migration.<br>2. Maintains electrical neutrality in both half-cells.<br>3. Minimises liquid junction potential (uses KCl, $\\text{KNO}_3$, or $\\text{NH}_4\\text{NO}_3$ where cation and anion have nearly equal ionic mobilities).<br>If removed, the cell potential immediately drops to <b>zero</b>.",
      "trap": "Do not use KCl salt bridge with $\\text{Ag}^+$, $\\text{Hg}_2^{2+}$, or $\\text{Pb}^{2+}$ half-cells because insoluble chlorides precipitate; use $\\text{KNO}_3$ or $\\text{NH}_4\\text{NO}_3$ instead.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-004",
      "type": "concept",
      "subtopic": "Galvanic Cells",
      "q": "[NCERT Exemplar] Compare the intensive/extensive nature of $E_\\text{cell}$ and $\\Delta_r G$.",
      "a": "• $E_\\text{cell}$ (and $E^\\circ_\\text{cell}$) is an <b>intensive property</b> — multiplying the balanced cell reaction by 2 does NOT change $E^\\circ_\\text{cell}$.<br>• $\\Delta_r G = -nFE_\\text{cell}$ is an <b>extensive property</b> — multiplying the reaction by 2 doubles $n$ and doubles $\\Delta_r G$.",
      "trap": "Because $E^\\circ$ is intensive, you CANNOT directly add or subtract $E^\\circ$ values when combining two half-reactions to get a third half-reaction; always convert via $\\Delta G^\\circ = -nFE^\\circ$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-005",
      "type": "concept",
      "subtopic": "Galvanic Cells",
      "q": "[NCERT Exemplar] What is the role of an inert electrode (such as Pt or Au) in a half-cell?",
      "a": "An inert electrode:<br>• Does NOT participate in the redox reaction.<br>• Provides a surface for either oxidation OR reduction.<br>• Provides a surface for conduction of electrons (source/sink of $e^-$).<br>Note: It does NOT provide a surface for an overall redox reaction.",
      "trap": "Exemplar MCQ trap: saying an inert electrode 'provides surface for redox reaction' is INCORRECT; each half-cell hosts only oxidation OR reduction.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-006",
      "type": "problem",
      "subtopic": "Galvanic Cells",
      "q": "[JEE Main 21 Jan 2026, Shift 2] For a closed-circuit Daniell cell at constant temperature, how does $E^\\circ_\\text{cell}$ vary with time?",
      "a": "<b>Horizontal straight line (constant)</b>.<br>$E^\\circ_\\text{cell}$ is the <i>standard</i> cell potential, which depends only on temperature and the nature of the electrodes—never on concentration or time. (Only $E_\\text{cell}$ decreases with time until reaching zero at equilibrium.)",
      "trap": "Read the superscript carefully! $E_\\text{cell}$ vs $t$ falls to 0, whereas $E^\\circ_\\text{cell}$ vs $t$ is a flat horizontal line.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-007",
      "type": "problem",
      "subtopic": "Galvanic Cells",
      "q": "[JEE Main 6 Apr 2026, Shift 2] For a general redox cell (Anode: $\\text{Red}_1 \\to \\text{Ox}_1^{n_1+} + n_1 e^-$; Cathode: $\\text{Ox}_2 + n_2 e^- \\to \\text{Red}_2^{n_2-}$), identify the INCORRECT statement:<br>(A) Overall reaction: $n_2\\text{Red}_1 + n_1\\text{Ox}_2 \\to n_2\\text{Ox}_1^{n_1+} + n_1\\text{Red}_2^{n_2-}$<br>(B) Electrons cancel out in overall reaction<br>(C) Plot of $(E-E^\\circ)/(RT/F)$ vs $\\log_{10} Q$ has slope magnitude $\\propto 1/n$<br>(D) Reversible electrical work = ratio of charge to potential difference.",
      "a": "<b>(D) is incorrect.</b><br>Reversible electrical work is the <b>product</b> of charge and potential difference: $w_\\text{elec} = q \\cdot E = nFE_\\text{cell}$, NOT their ratio.",
      "trap": "Quick dimensional check: $\\text{C} \\times \\text{V} = \\text{J}$, whereas $\\text{C}/\\text{V} = \\text{F}$ (capacitance).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-008",
      "type": "concept",
      "subtopic": "Standard Hydrogen Electrode",
      "q": "[NCERT Exemplar] How is the Standard Hydrogen Electrode (SHE) represented and used to measure $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$?",
      "a": "SHE: $\\text{Pt(s)} \\mid \\text{H}_2(\\text{g, 1 bar}) \\mid \\text{H}^+(\\text{aq, 1 M})$, assigned $E^\\circ = 0.00\\text{ V}$ at all temperatures.<br>To measure $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$:<br>$$\\text{Pt(s)} \\mid \\text{H}_2(\\text{g, 1 bar}) \\mid \\text{H}^+(\\text{1 M}) \\parallel \\text{Cu}^{2+}(\\text{1 M}) \\mid \\text{Cu(s)}$$<br>Reading = $+0.34\\text{ V}$ (Cu acts as cathode).",
      "trap": "Pressure of $\\text{H}_2$ MUST be 1 bar (not 0.1 bar or 2 bar) and both $[\\text{H}^+]$ and $[\\text{Cu}^{2+}]$ MUST be 1 M for standard potential.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-009",
      "type": "problem",
      "subtopic": "Electrodes",
      "q": "[JEE Main 9 Apr 2024, Shift 1] Under which category of electrodes does the calomel electrode belong?",
      "a": "<b>Metal – Insoluble Salt – Anion electrode</b>.<br>Representation: $\\text{Hg(l)} \\mid \\text{Hg}_2\\text{Cl}_2(\\text{s}) \\mid \\text{Cl}^-(\\text{aq})$.<br>Half-reaction: $\\text{Hg}_2\\text{Cl}_2(\\text{s}) + 2e^- \\rightleftharpoons 2\\text{Hg(l)} + 2\\text{Cl}^-(\\text{aq})$.",
      "trap": "Other examples in the same category: $\\text{Ag(s)} \\mid \\text{AgCl(s)} \\mid \\text{Cl}^-(\\text{aq})$ and $\\text{Pb(s)} \\mid \\text{PbSO}_4(\\text{s}) \\mid \\text{SO}_4^{2-}(\\text{aq})$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-010",
      "type": "concept",
      "subtopic": "Electrochemical Series",
      "q": "State the exact relationship between Standard Reduction Potential ($E^\\circ_\\text{red}$) and oxidising/reducing power.",
      "a": "• <b>Higher (more positive) $E^\\circ_\\text{red}$</b> $\\implies$ greater tendency to get reduced $\\implies$ <b>stronger oxidising agent</b> (strongest: $\\text{F}_2$, $E^\\circ = +2.87\\text{ V}$).<br>• <b>Lower (more negative) $E^\\circ_\\text{red}$</b> $\\implies$ greater tendency to get oxidised $\\implies$ <b>stronger reducing agent</b> (strongest: $\\text{Li}$, $E^\\circ = -3.05\\text{ V}$).",
      "trap": "Be careful which species in a couple is the reducing agent! For $\\text{Fe}^{3+}/\\text{Fe}^{2+}$, the reducing agent is the <i>reduced</i> form ($\\text{Fe}^{2+}$), while the oxidising agent is the <i>oxidised</i> form ($\\text{Fe}^{3+}$).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-011",
      "type": "problem",
      "subtopic": "Electrochemical Series",
      "q": "[JEE Main 30 Jan 2024, Shift 2] Given $E^\\circ_{\\text{ClO}_4^-} = 1.19\\text{ V}$, $E^\\circ_{\\text{IO}_4^-} = 1.65\\text{ V}$, $E^\\circ_{\\text{BrO}_4^-} = 1.74\\text{ V}$. Arrange their oxidising power in decreasing order.",
      "a": "<b>$\\text{BrO}_4^- > \\text{IO}_4^- > \\text{ClO}_4^-$</b>.<br>Oxidising power increases directly with standard reduction potential: $1.74\\text{ V} > 1.65\\text{ V} > 1.19\\text{ V}$.",
      "trap": "Do not guess periodic trends blindly—perbromate ($\\text{BrO}_4^-$) is anomalously the strongest oxidiser among perhalates (also a famous p-block NCERT fact).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-012",
      "type": "problem",
      "subtopic": "Electrochemical Series",
      "q": "[JEE Main 4 Apr 2024, Shift 1] Given $E^\\circ(\\text{Cr}_2\\text{O}_7^{2-}/\\text{Cr}^{3+}) = 1.33\\text{ V}$, $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = -0.04\\text{ V}$, $E^\\circ(\\text{Ni}^{2+}/\\text{Ni}) = -0.25\\text{ V}$, $E^\\circ(\\text{Ag}^+/\\text{Ag}) = 0.80\\text{ V}$, $E^\\circ(\\text{Au}^{3+}/\\text{Au}) = 1.40\\text{ V}$. How many of Fe, Ni, Ag, Au will be oxidised by $\\text{Cr}_2\\text{O}_7^{2-}$ in aqueous solution?",
      "a": "<b>3 metals</b> (Fe, Ni, and Ag).<br>A species oxidises any metal whose $E^\\circ_\\text{red}$ is lower than its own ($E^\\circ_\\text{cell} = 1.33 - E^\\circ_\\text{M} > 0$).<br>Fe ($-0.04$), Ni ($-0.25$), and Ag ($+0.80$) are all $< 1.33\\text{ V}$, whereas Au ($+1.40\\text{ V}$) $> 1.33\\text{ V}$ is NOT oxidised.",
      "trap": "Check every metal carefully: even noble Ag ($+0.80\\text{ V}$) is oxidised by acidic dichromate ($+1.33\\text{ V}$), only Au ($+1.40\\text{ V}$) resists it.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-013",
      "type": "problem",
      "subtopic": "Electrochemical Series",
      "q": "[JEE Main 24 Jan 2025, Shift 2] Given $E^\\circ(\\text{Cr}_2\\text{O}_7^{2-}/\\text{Cr}^{3+}) = 1.33\\text{ V}$, $E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = 1.36\\text{ V}$, $E^\\circ(\\text{MnO}_4^-/\\text{Mn}^{2+}) = 1.51\\text{ V}$, $E^\\circ(\\text{Cr}^{3+}/\\text{Cr}) = -0.74\\text{ V}$. Identify the strongest reducing agent among $\\text{Cr}, \\text{Cl}^-, \\text{Mn}^{2+}, \\text{MnO}_4^-$.",
      "a": "<b>$\\text{Cr}$</b>.<br>The strongest reducing agent is the reduced species of the couple with the lowest (most negative) $E^\\circ_\\text{red}$, which is $\\text{Cr}^{3+}/\\text{Cr}$ ($-0.74\\text{ V}$).",
      "trap": "Never pick $\\text{Cr}^{3+}$ as the reducing agent—$\\text{Cr}$ is the species that loses electrons.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-014",
      "type": "problem",
      "subtopic": "Electrochemical Series",
      "q": "[JEE Main 29 Jan 2025, Shift 1] Among $E^\\circ(\\text{Al}^{3+}/\\text{Al}) = -1.66\\text{ V}$, $E^\\circ(\\text{Tl}^{3+}/\\text{Tl}) = +1.26\\text{ V}$, $E^\\circ(\\text{Sn}^{4+}/\\text{Sn}^{2+}) = +1.15\\text{ V}$, $E^\\circ(\\text{Pb}^{4+}/\\text{Pb}^{2+}) = +1.67\\text{ V}$, which ion has the strongest oxidising capacity?",
      "a": "<b>$\\text{Pb}^{4+}$</b> ($E^\\circ(\\text{Pb}^{4+}/\\text{Pb}^{2+}) = +1.67\\text{ V}$).<br>Highest positive reduction potential $\\implies$ strongest oxidising agent (also reflects the inert pair effect stabilizing $\\text{Pb}^{2+}$).",
      "trap": "Inert pair effect makes $\\text{Pb}^{4+}$ and $\\text{Tl}^{3+}$ strong oxidising agents, with $\\text{Pb}^{4+}/\\text{Pb}^{2+}$ ($+1.67\\text{ V}$) the highest here.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-015",
      "type": "problem",
      "subtopic": "Electrochemical Series",
      "q": "[JEE Main 22 Jan 2026, Shift 2] Given $E^\\circ(\\text{Al}^{3+}/\\text{Al}) = -1.66\\text{ V}$, $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\text{ V}$, $E^\\circ(\\text{Co}^{3+}/\\text{Co}^{2+}) = +1.81\\text{ V}$, $E^\\circ(\\text{Cr}^{3+}/\\text{Cr}) = -0.74\\text{ V}$. Arrange the reducing power of $\\text{Al}, \\text{Cr}, \\text{Fe}^{2+}, \\text{Co}^{2+}$ in decreasing order.",
      "a": "<b>$\\text{Al} > \\text{Cr} > \\text{Fe}^{2+} > \\text{Co}^{2+}$</b>.<br>Reducing power increases as $E^\\circ_\\text{red}$ becomes more negative: $-1.66 < -0.74 < +0.77 < +1.81\\text{ V}$.",
      "trap": "Notice the list compares the reduced forms ($\\text{Al}, \\text{Cr}, \\text{Fe}^{2+}, \\text{Co}^{2+}$); simply sort by ascending $E^\\circ_\\text{red}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-016",
      "type": "problem",
      "subtopic": "Electrochemical Series",
      "q": "[JEE Main 23 Jan 2025, Shift 2] Given $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = 0.34\\text{ V}$, $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\text{ V}$, $E^\\circ(\\text{Ag}^+/\\text{Ag}) = 0.80\\text{ V}$, $E^\\circ(\\text{Mg}^{2+}/\\text{Mg}) = -2.37\\text{ V}$. Which cell gives the most negative $\\Delta G^\\circ$?<br>(A) $\\text{Cu}\\mid\\text{Cu}^{2+}\\parallel\\text{Ag}^+\\mid\\text{Ag}$ (B) $\\text{Zn}\\mid\\text{Zn}^{2+}\\parallel\\text{Mg}^{2+}\\mid\\text{Mg}$ (C) $\\text{Zn}\\mid\\text{Zn}^{2+}\\parallel\\text{Ag}^+\\mid\\text{Ag}$ (D) $\\text{Ag}\\mid\\text{Ag}^+\\parallel\\text{Mg}^{2+}\\mid\\text{Mg}$",
      "a": "<b>(C) $\\text{Zn} \\mid \\text{Zn}^{2+}(1\\text{ M}) \\parallel \\text{Ag}^+(1\\text{ M}) \\mid \\text{Ag}$</b>.<br>• (A) $E^\\circ = 0.80 - 0.34 = +0.46\\text{ V}$<br>• (B) $E^\\circ = -2.37 - (-0.76) = -1.61\\text{ V}$ (non-spontaneous!)<br>• (C) $E^\\circ = 0.80 - (-0.76) = +1.56\\text{ V}$ ($n=2$, most negative $\\Delta G^\\circ = -2F(1.56)$)<br>• (D) $E^\\circ = -2.37 - 0.80 = -3.17\\text{ V}$ (non-spontaneous!).",
      "trap": "Watch the cell order! In (D), Mg is on the right (cathode), giving $E^\\circ < 0$ and $\\Delta G^\\circ > 0$. Always compute $E^\\circ_\\text{right} - E^\\circ_\\text{left}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-017",
      "type": "problem",
      "subtopic": "Electrochemical Series",
      "q": "[NCERT Exemplar] Can $\\text{CuSO}_4$ solution be stored in a zinc vessel? Can copper displace $\\text{H}_2$ from dilute acids?",
      "a": "• <b>No</b>, $\\text{CuSO}_4$ cannot be stored in a Zn vessel because $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\text{ V} < E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$, so Zn spontaneously reduces $\\text{Cu}^{2+}$ and dissolves.<br>• <b>No</b>, Cu cannot displace $\\text{H}_2$ from dilute acids because $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V} > 0.00\\text{ V}$.",
      "trap": "A metal dissolves in dilute non-oxidising acid (HCl, dil. $\\text{H}_2\\text{SO}_4$) only if its $E^\\circ_\\text{red} < 0$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-018",
      "type": "problem",
      "subtopic": "Galvanic Cells",
      "q": "[NCERT Exemplar] Depict the galvanic cell for $\\text{Cu(s)} + 2\\text{Ag}^+(\\text{aq}) \\to \\text{Cu}^{2+}(\\text{aq}) + 2\\text{Ag(s)}$ and identify the direction of electron flow.",
      "a": "Cell notation: $\\text{Cu(s)} \\mid \\text{Cu}^{2+}(\\text{aq}) \\parallel \\text{Ag}^+(\\text{aq}) \\mid \\text{Ag(s)}$.<br>Electrons flow in the external circuit from <b>Cu anode to Ag cathode</b>.",
      "trap": "Stoichiometric coefficients (like the 2 before $\\text{Ag}^+$) are NOT written inside standard cell notation.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-019",
      "type": "formula",
      "subtopic": "Nernst Equation",
      "q": "Write the general Nernst equation for a cell reaction $aA + bB \\xrightarrow{ne^-} cC + dD$ at temperature $T$ and specifically at $298\\text{ K}$.",
      "a": "$$E_\\text{cell} = E^\\circ_\\text{cell} - \\frac{RT}{nF}\\ln Q = E^\\circ_\\text{cell} - \\frac{2.303RT}{nF}\\log_{10} Q$$<br>At $298\\text{ K}$ ($2.303RT/F \\approx 0.0591\\text{ V}$):<br>$$E_\\text{cell} = E^\\circ_\\text{cell} - \\frac{0.0591}{n}\\log_{10}\\frac{[C]^c[D]^d}{[A]^a[B]^b}$$",
      "trap": "Pure solids and pure liquids have activity $= 1$ and NEVER appear in $Q$. Gases appear as partial pressures in bar (or atm as given).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-020",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 29 Jan 2025, Shift 1] Write the correct Nernst equation for the cell $\\text{Mg} \\mid \\text{Mg}^{2+}(\\text{aq}) \\parallel \\text{Ag}^+(\\text{aq}) \\mid \\text{Ag}$.",
      "a": "Balanced reaction: $\\text{Mg(s)} + 2\\text{Ag}^+(\\text{aq}) \\to \\text{Mg}^{2+}(\\text{aq}) + 2\\text{Ag(s)}$ ($n = 2$).<br>$$E_\\text{cell} = E^\\circ_\\text{cell} - \\frac{RT}{2F}\\ln\\frac{[\\text{Mg}^{2+}]}{[\\text{Ag}^+]^2} = E^\\circ_\\text{cell} + \\frac{RT}{2F}\\ln\\frac{[\\text{Ag}^+]^2}{[\\text{Mg}^{2+}]}$$",
      "trap": "Watch the sign flip when inverting the ratio inside $\\ln$! JEE Main options frequently write $+\\frac{RT}{2F}\\ln\\frac{[\\text{Ag}^+]^2}{[\\text{Mg}^{2+}]}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-021",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 27 Jan 2024, Shift 2] A hydrogen electrode is dipped in a solution of $\\text{pH} = 3$ at $25^\\circ\\text{C}$. Find its electrode potential in $\\times 10^{-2}\\text{ V}$ (magnitude, given $2.303RT/F = 0.059\\text{ V}$).",
      "a": "For $2\\text{H}^+ + 2e^- \\to \\text{H}_2$ (at $P_{\\text{H}_2} = 1\\text{ bar}$):<br>$$E_{\\text{H}^+/\\text{H}_2} = 0 - \\frac{0.059}{2}\\log\\frac{1}{[\\text{H}^+]^2} = -0.059\\,\\text{pH}$$<br>At $\\text{pH} = 3$: $E = -0.059 \\times 3 = -0.177\\text{ V} = -17.7 \\times 10^{-2}\\text{ V}$.<br>Magnitude to nearest integer = <b>18</b>.",
      "trap": "Remember the sign: $E_\\text{red}(\\text{H}^+/\\text{H}_2) = -0.059\\,\\text{pH}$, while $E_\\text{ox}(\\text{H}_2/\\text{H}^+) = +0.059\\,\\text{pH}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-022",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 1 Feb 2024, Shift 1] Calculate the reduction potential at $298\\text{ K}$ for $2\\text{H}^+(\\text{aq}, 1\\text{ M}) + 2e^- \\to \\text{H}_2(\\text{g}, 2\\text{ atm})$ in $(-x) \\times 10^{-2}\\text{ V}$ (given $2.303RT/F = 0.06\\text{ V}$, $\\log 2 = 0.3$).",
      "a": "$$E = 0 - \\frac{0.06}{2}\\log\\frac{P_{\\text{H}_2}}{[\\text{H}^+]^2} = -0.03 \\log 2 = -0.03 \\times 0.3 = -0.009\\text{ V} = -0.9 \\times 10^{-2}\\text{ V}$$<br>Nearest integer $x = $ <b>1</b>.",
      "trap": "Do not forget $n = 2$ for $2\\text{H}^+ + 2e^- \\to \\text{H}_2$ when $P_{\\text{H}_2}$ is not 1 atm!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-023",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 9 Apr 2024] What pressure (in bar) of $\\text{H}_2$ is required to make the EMF of a hydrogen electrode zero in pure water at $25^\\circ\\text{C}$?",
      "a": "In pure water at $25^\\circ\\text{C}$, $[\\text{H}^+] = 10^{-7}\\text{ M}$.<br>$$E = -\\frac{0.059}{2}\\log\\frac{P_{\\text{H}_2}}{[\\text{H}^+]^2} = 0 \\implies P_{\\text{H}_2} = [\\text{H}^+]^2 = (10^{-7})^2 = 10^{-14}\\text{ bar}$$",
      "trap": "A classic trap is answering $10^{-7}$ by forgetting the square on $[\\text{H}^+]^2$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-024",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 2 Apr 2025, Shift 1] For the cell $\\text{Au(s)}\\mid\\text{QH}_2, \\text{Q}\\mid\\text{NH}_4\\text{X}(0.01\\text{ M})\\parallel\\text{Ag}^+(1\\text{ M})\\mid\\text{Ag(s)}$, $E_\\text{cell} = +0.4\\text{ V}$. Given $\\text{Q} + 2e^- + 2\\text{H}^+ \\to \\text{QH}_2$ ($E^\\circ = +0.7\\text{ V}$), $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0.8\\text{ V}$, $2.303RT/F = 0.06\\text{ V}$. Find $\\text{p}K_b$ of the weak base in $\\text{NH}_4\\text{X}$.",
      "a": "$E^\\circ_\\text{cell} = 0.8 - 0.7 = 0.1\\text{ V}$.<br>Anode reaction: $\\text{QH}_2 \\to \\text{Q} + 2\\text{H}^+ + 2e^-$, so $Q = [\\text{H}^+]^2/[\\text{Ag}^+]^2 = [\\text{H}^+]^2$.<br>$$0.4 = 0.1 - \\frac{0.06}{2}\\log[\\text{H}^+]^2 = 0.1 + 0.06\\,\\text{pH} \\implies \\text{pH} = \\frac{0.3}{0.06} = 5$$<br>For salt of weak base + strong acid ($\\text{NH}_4\\text{X}$, $C = 0.01\\text{ M}$):<br>$$\\text{pH} = 7 - \\tfrac{1}{2}\\text{p}K_b - \\tfrac{1}{2}\\log C \\implies 5 = 7 - \\tfrac{1}{2}\\text{p}K_b + 1 \\implies \\text{p}K_b = \\mathbf{6}$$",
      "trap": "For quinhydrone electrode, $E_{\\text{Q}/\\text{QH}_2} = E^\\circ - 0.059\\,\\text{pH}$—identical pH slope to SHE!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-025",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 7 Apr 2025, Shift 1] $1\\text{ F}$ is passed through $\\text{Cu}^{2+}(1.5\\text{ M}, 1\\text{ L})/\\text{Cu}$ and $0.1\\text{ F}$ through $\\text{Ag}^+(0.2\\text{ M}, 1\\text{ L})/\\text{Ag}$. The two half-cells are then connected as $\\text{Cu}\\mid\\text{Cu}^{2+}\\parallel\\text{Ag}^+\\mid\\text{Ag}$. Find $E_\\text{cell}$ at $298\\text{ K}$ in mV ($E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = 0.34\\text{ V}$, $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = 0.80\\text{ V}$, $2.303RT/F = 0.06\\text{ V}$).",
      "a": "• $1\\text{ F}$ deposits $0.5\\text{ mol Cu} \\implies [\\text{Cu}^{2+}] = 1.5 - 0.5 = 1.0\\text{ M}$.<br>• $0.1\\text{ F}$ deposits $0.1\\text{ mol Ag} \\implies [\\text{Ag}^+] = 0.2 - 0.1 = 0.1\\text{ M}$.<br>• $E^\\circ_\\text{cell} = 0.80 - 0.34 = 0.46\\text{ V}$, $n = 2$.<br>$$E_\\text{cell} = 0.46 - \\frac{0.06}{2}\\log\\frac{1.0}{(0.1)^2} = 0.46 - 0.03(2) = 0.40\\text{ V} = \\mathbf{400\\text{ mV}}$$",
      "trap": "Always update post-electrolysis concentrations FIRST before plugging into Nernst.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-026",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 8 Apr 2025, Shift 2] For $\\text{Cr}_2\\text{O}_7^{2-} + 6e^- + 14\\text{H}^+ \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$ ($E^\\circ = 1.33\\text{ V}$), with $[\\text{Cr}^{3+}]^2/[\\text{Cr}_2\\text{O}_7^{2-}] = 10^{-6}$ and $2.303RT/F = 0.059\\text{ V}$, find the pH at which the half-cell potential becomes zero.",
      "a": "$$E = E^\\circ - \\frac{0.059}{6}\\log\\frac{[\\text{Cr}^{3+}]^2}{[\\text{Cr}_2\\text{O}_7^{2-}][\\text{H}^+]^{14}} = 0$$<br>$$1.33 = \\frac{0.059}{6}\\left(-6 + 14\\,\\text{pH}\\right) \\implies -6 + 14\\,\\text{pH} = 135.25$$<br>$$\\text{pH} = \\frac{141.25}{14} = 10.09 \\approx \\mathbf{10}$$",
      "trap": "Notice the huge $\\text{H}^+$ exponent (14)! Raising pH dramatically weakens dichromate's oxidising power.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-027",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 21 Jan 2026, Shift 2] For a sparingly soluble salt $\\text{MX(s)} \\rightleftharpoons \\text{M}^+ + \\text{X}^-$ with $K_{sp} = 10^{-10}$ at $298\\text{ K}$ and $E^\\circ_{\\text{M}^+/\\text{M}} = 0.79\\text{ V}$, calculate $E^\\circ_{\\text{X}^-/\\text{MX(s)}/\\text{M}}$ in mV ($2.303RT/F = 0.059\\text{ V}$).",
      "a": "At standard state $[\\text{X}^-] = 1\\text{ M}$, $[\\text{M}^+] = K_{sp}/[\\text{X}^-] = K_{sp}$.<br>$$E^\\circ_{\\text{X}^-/\\text{MX}/\\text{M}} = E^\\circ_{\\text{M}^+/\\text{M}} + 0.059\\log K_{sp}$$<br>$$= 0.79 + 0.059(-10) = 0.79 - 0.59 = 0.20\\text{ V} = \\mathbf{200\\text{ mV}}$$",
      "trap": "Memorise this high-yield shortcut: $E^\\circ_{\\text{X}^-/\\text{MX}/\\text{M}} = E^\\circ_{\\text{M}^+/\\text{M}} + \\frac{0.059}{n}\\log K_{sp}$ (for $1:1$ salt, $n=1$).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-028",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 22 Jan 2026, Shift 1] For $\\text{Pt}\\mid\\text{HSnO}_2^-\\mid\\text{Sn(OH)}_6^{2-}\\mid\\text{OH}^-\\mid\\text{Bi}_2\\text{O}_3(\\text{s})\\mid\\text{Bi(s)}$ at $298\\text{ K}$ with $Q = 10^6$, $E^\\circ_{\\text{Bi}_2\\text{O}_3/\\text{Bi},\\text{OH}^-} = -0.44\\text{ V}$, and $E^\\circ_{\\text{Sn(OH)}_6^{2-}/\\text{HSnO}_2^-,\\text{OH}^-} = -0.90\\text{ V}$, find $E_\\text{cell}$ in $\\times 10^{-1}\\text{ V}$.",
      "a": "• $E^\\circ_\\text{cell} = E^\\circ_\\text{cathode} - E^\\circ_\\text{anode} = -0.44 - (-0.90) = 0.46\\text{ V}$.<br>• Balanced cell reaction: $\\text{Bi}_2\\text{O}_3 + 3\\text{HSnO}_2^- + 3\\text{OH}^- + 3\\text{H}_2\\text{O} \\to 2\\text{Bi} + 3\\text{Sn(OH)}_6^{2-}$, so $n = 6$.<br>$$E_\\text{cell} = 0.46 - \\frac{0.059}{6}\\log(10^6) = 0.46 - 0.059 = 0.401\\text{ V} = 4.01 \\times 10^{-1}\\text{ V}$$<br>Nearest integer = <b>4</b>.",
      "trap": "Check $n$ carefully: each $\\text{Bi}_2\\text{O}_3$ has TWO $\\text{Bi}^{3+}$ ions going to $2\\text{Bi}^0$, so $n = 6$ (not 3).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-029",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 22 Jan 2026, Shift 2] For $\\text{Pt}\\mid\\text{O}_2(1\\text{ bar})\\mid\\text{HCl(aq)}\\parallel\\text{M}^{2+}(1\\text{ M})\\mid\\text{M(s)}$, given $E^\\circ_{\\text{M}^{2+}/\\text{M}} = 0.994\\text{ V}$ and $E^\\circ_{\\text{O}_2/\\text{H}_2\\text{O}} = 1.23\\text{ V}$ ($2.303RT/F = 0.059\\text{ V}$), find the pH above which $\\text{O}_2$ starts evolving at the anode.",
      "a": "For $\\text{O}_2 + 4\\text{H}^+ + 4e^- \\to 2\\text{H}_2\\text{O}$:<br>$$E_{\\text{O}_2/\\text{H}_2\\text{O}} = 1.23 - \\frac{0.059}{4}\\log\\frac{1}{[\\text{H}^+]^4} = 1.23 - 0.059\\,\\text{pH}$$<br>$\\text{O}_2$ evolves at anode when $E_\\text{cell} = E_{\\text{M}^{2+}/\\text{M}} - E_{\\text{O}_2/\\text{H}_2\\text{O}} > 0$:<br>$$1.23 - 0.059\\,\\text{pH} = 0.994 \\implies \\text{pH} = \\frac{0.236}{0.059} = \\mathbf{4}$$",
      "trap": "Because 4 $\\text{H}^+$ and 4 $e^-$ appear in $\\text{O}_2/\\text{H}_2\\text{O}$, the coefficient of pH is simply $-0.059\\,\\text{pH}$!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-030",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 23 Jan 2026, Shift 1] For $\\text{Ag(s)}\\mid\\text{AgCl(s)}\\mid\\text{FeCl}_2(\\text{aq}), \\text{FeCl}_3(\\text{aq})\\mid\\text{Pt(s)}$, how do changes in $[\\text{Fe}^{2+}]$, $[\\text{Fe}^{3+}]$, and $[\\text{Cl}^-]$ increase $E_\\text{cell}$?",
      "a": "Anode: $\\text{Ag} + \\text{Cl}^- \\to \\text{AgCl} + e^-$. Cathode: $\\text{Fe}^{3+} + e^- \\to \\text{Fe}^{2+}$.<br>Overall: $\\text{Ag} + \\text{Cl}^- + \\text{Fe}^{3+} \\to \\text{AgCl} + \\text{Fe}^{2+}$, so $Q = \\frac{[\\text{Fe}^{2+}]}{[\\text{Fe}^{3+}][\\text{Cl}^-]}$.<br>$E_\\text{cell}$ increases when $Q$ decreases:<br><b>Decrease $[\\text{Fe}^{2+}]$, increase $[\\text{Fe}^{3+}]$, and increase $[\\text{Cl}^-]$</b>.",
      "trap": "Don't forget $\\text{Cl}^-$ in the anode reaction! Increasing $[\\text{Cl}^-]$ pushes Ag oxidation forward, increasing $E_\\text{cell}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-031",
      "type": "problem",
      "subtopic": "Concentration Cells",
      "q": "[JEE Main 23 Jan 2026, Shift 2] In an electrolyte concentration cell $\\text{M(s)}\\mid\\text{M}^+(c_2)\\parallel\\text{M}^+(c_1)\\mid\\text{M(s)}$, what condition on $c_1$ and $c_2$ gives a positive cell potential?",
      "a": "For a concentration cell, $E^\\circ_\\text{cell} = 0$ and:<br>$$E_\\text{cell} = \\frac{0.059}{n}\\log\\frac{c_\\text{cathode}}{c_\\text{anode}}$$<br>Thus $E_\\text{cell} > 0$ requires <b>$c_\\text{cathode} > c_\\text{anode}$</b> (i.e., if $c_1$ is at the cathode, $c_1 > c_2$).",
      "trap": "Spontaneous dilution drives the cell: ions are consumed at the concentrated cathode and produced at the dilute anode until $c_1 = c_2$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-032",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 28 Jan 2026, Shift 1] In acidic medium: $\\text{BH}_4^-(\\text{aq}) + \\text{ClO}_3^-(\\text{aq}) \\to \\text{H}_2\\text{BO}_3^-(\\text{aq}) + \\text{Cl}^-(\\text{aq})$. Find the value of $n$ in the Nernst equation for the smallest integer balanced equation.",
      "a": "• In $\\text{BH}_4^-$, H is $-1$ and B is $+3$; in $\\text{H}_2\\text{BO}_3^-$, H is $+1$ and B is $+3$. So $4\\text{ H}^- \\to 4\\text{ H}^+ + 8e^-$ ($8e^-$ per $\\text{BH}_4^-$).<br>• $\\text{ClO}_3^- \\to \\text{Cl}^-$: Cl goes $+5 \\to -1$ ($6e^-$ per $\\text{ClO}_3^-$).<br>• $\\text{LCM}(8, 6) = \\mathbf{24}$ ($3\\text{BH}_4^- + 4\\text{ClO}_3^- \\to 3\\text{H}_2\\text{BO}_3^- + 4\\text{Cl}^- + 3\\text{H}_2\\text{O}$).",
      "trap": "Trap: B stays $+3$ throughout! It is the 4 hydride ions ($\\text{H}^-$) in $\\text{BH}_4^-$ that get oxidised to $+1$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-033",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 28 Jan 2026, Shift 2] $x\\text{ mL}$ of $5\\text{ M NaHCO}_3$ is mixed with $10\\text{ mL}$ of $2\\text{ M H}_2\\text{CO}_3$ ($\\text{p}K_a = 6.11$) to form a buffer used in $\\text{Sn}\\mid\\text{Sn(OH)}_6^{2-}(0.5\\text{ M})\\mid\\text{HSnO}_2^-(0.05\\text{ M})\\mid\\text{OH}^-\\mid\\text{Bi}_2\\text{O}_3\\mid\\text{Bi}$ ($E^\\circ_\\text{cell}=0.46\\text{ V}$, $E_\\text{cell}=235.3\\text{ mV}$, $2.303RT/F=0.059\\text{ V}$, $\\text{antilog}(1.29)=19.5$). Find $x$ (round intermediates to 1 decimal place).",
      "a": "For $n=6$, $Q = \\frac{[\\text{Sn(OH)}_6^{2-}]^3}{[\\text{HSnO}_2^-]^3[\\text{OH}^-]^3} = \\left(\\frac{10}{[\\text{OH}^-]}\\right)^3$, so:<br>$$0.2353 = 0.46 - \\frac{0.059}{2}\\log\\frac{10}{[\\text{OH}^-]} \\implies \\log\\frac{10}{[\\text{OH}^-]} = 7.617 \\approx 7.6$$<br>Thus $1 + \\text{pOH} = 7.6 \\implies \\text{pOH} = 6.6 \\implies \\text{pH} = 7.4$.<br>Henderson–Hasselbalch: $7.4 = 6.11 + \\log\\frac{5x}{20} \\implies \\frac{x}{4} = 10^{1.29} = 19.5 \\implies x = \\mathbf{78\\text{ mL}}$.",
      "trap": "Simplify the cube inside $\\log$: $\\frac{1}{6}\\log(\\dots^3) = \\frac{1}{2}\\log(\\dots)$—saves time and avoids arithmetic errors.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-034",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 4 Apr 2026, Shift 2] A cell uses $\\text{M}^{x+}/\\text{M}$ ($E^\\circ = +0.15\\text{ V}$) and $\\text{Fe}^{3+}/\\text{Fe}$ ($E^\\circ = -0.036\\text{ V}$). At $Q = 10^{-2}$, $E_\\text{cell} = 0.2057\\text{ V}$ ($2.303RT/F = 0.059\\text{ V}$). Find $x$.",
      "a": "$E^\\circ_\\text{cell} = 0.15 - (-0.036) = 0.186\\text{ V}$.<br>Cell reaction: $x\\text{Fe} + 3\\text{M}^{x+} \\to x\\text{Fe}^{3+} + 3\\text{M}$, so $n = 3x$.<br>$$0.2057 = 0.186 - \\frac{0.059}{3x}\\log(10^{-2}) = 0.186 + \\frac{0.118}{3x}$$<br>$$\\frac{0.118}{3x} = 0.0197 \\implies 3x = 6 \\implies x = \\mathbf{2}$$",
      "trap": "Note that $0.0197 \\approx 0.059/3$, so $3x = 6$ falls out immediately without a calculator.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-035",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Main 5 Apr 2026, Shift 2] A voltaic cell $\\text{Zn}\\mid\\text{Zn}^{2+}(1\\text{ M})\\parallel\\text{Ag}^+(x\\text{ M})\\mid\\text{Ag}$ gives $E_\\text{cell} = 1.60\\text{ V}$ at $298\\text{ K}$ ($E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$, $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0.80\\text{ V}$, $2.303RT/F = 0.059\\text{ V}$). Find $\\log x$.",
      "a": "$E^\\circ_\\text{cell} = 0.80 - (-0.76) = 1.56\\text{ V}$, $n = 2$.<br>$$1.60 = 1.56 - \\frac{0.059}{2}\\log\\frac{1}{x^2} = 1.56 + 0.059\\log x$$<br>$$\\log x = \\frac{0.04}{0.059} = \\mathbf{\\frac{4}{5.9}}$$",
      "trap": "The factor of 2 in $n=2$ cancels the exponent 2 on $[\\text{Ag}^+]^2$, leaving $+0.059\\log x$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-036",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[NCERT Exemplar] How does $E_\\text{cell}$ of a Daniell cell change when (a) $[\\text{Zn}^{2+}]$ increases, (b) $[\\text{Cu}^{2+}]$ increases, (c) both are diluted by the same factor?",
      "a": "$E_\\text{cell} = 1.1 - \\frac{0.059}{2}\\log\\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]}$.<br>• (a) Increasing $[\\text{Zn}^{2+}]$ <b>decreases</b> $E_\\text{cell}$.<br>• (b) Increasing $[\\text{Cu}^{2+}]$ <b>increases</b> $E_\\text{cell}$.<br>• (c) Equal dilution leaves $[\\text{Zn}^{2+}]/[\\text{Cu}^{2+}]$ unchanged $\\implies$ <b>no change</b> in $E_\\text{cell}$.",
      "trap": "In $\\text{Zn}\\mid\\text{Zn}^{2+}\\parallel\\text{Ag}^+\\mid\\text{Ag}$, equal dilution DOES change $E_\\text{cell}$ because $Q = [\\text{Zn}^{2+}]/[\\text{Ag}^+]^2$ is not homogeneous of degree 0!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-037",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Practice] If both compartments of $\\text{Zn}\\mid\\text{Zn}^{2+}(c)\\parallel\\text{Ag}^+(c)\\mid\\text{Ag}$ are diluted 10 times at $298\\text{ K}$, how does $E_\\text{cell}$ change?",
      "a": "$Q = \\frac{[\\text{Zn}^{2+}]}{[\\text{Ag}^+]^2}$. After $10\\times$ dilution, $Q' = \\frac{c/10}{(c/10)^2} = 10\\,Q$.<br>$$\\Delta E_\\text{cell} = -\\frac{0.059}{2}\\log(10) = -0.0295\\text{ V}$$<br>$E_\\text{cell}$ <b>decreases by $29.5\\text{ mV}$</b>.",
      "trap": "Always check the sum of powers in $Q$ before assuming equal dilution cancels out.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-038",
      "type": "problem",
      "subtopic": "Concentration Cells",
      "q": "[JEE Practice] Calculate the EMF at $298\\text{ K}$ of the gas concentration cell $\\text{Pt}\\mid\\text{H}_2(P_1=10\\text{ bar})\\mid\\text{H}^+(1\\text{ M})\\mid\\text{H}_2(P_2=1\\text{ bar})\\mid\\text{Pt}$.",
      "a": "Anode: $\\text{H}_2(P_1) \\to 2\\text{H}^+ + 2e^-$. Cathode: $2\\text{H}^+ + 2e^- \\to \\text{H}_2(P_2)$.<br>Overall: $\\text{H}_2(P_1) \\to \\text{H}_2(P_2)$, $n = 2$.<br>$$E_\\text{cell} = \\frac{0.059}{2}\\log\\frac{P_1}{P_2} = 0.0295\\log 10 = \\mathbf{+0.0295\\text{ V}}$$",
      "trap": "For $\\text{H}_2$ gas concentration cells, spontaneity requires $P_\\text{anode} > P_\\text{cathode}$ (opposite of cation concentration cells where $c_\\text{cathode} > c_\\text{anode}$!).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-039",
      "type": "problem",
      "subtopic": "Concentration Cells",
      "q": "[JEE Practice] Calculate the EMF at $298\\text{ K}$ of $\\text{Pt}\\mid\\text{H}_2(1\\text{ bar})\\mid\\text{HCl}(\\text{pH}=4)\\parallel\\text{HCl}(\\text{pH}=2)\\mid\\text{H}_2(1\\text{ bar})\\mid\\text{Pt}$.",
      "a": "$E_\\text{cell} = E_\\text{cathode} - E_\\text{anode} = (-0.059\\,\\text{pH}_c) - (-0.059\\,\\text{pH}_a) = 0.059(\\text{pH}_a - \\text{pH}_c)$<br>$$= 0.059(4 - 2) = \\mathbf{+0.118\\text{ V}}$$",
      "trap": "Shortcut for pH concentration cell at $P_{\\text{H}_2} = 1\\text{ bar}$: $E_\\text{cell} = 0.059(\\text{pH}_\\text{anode} - \\text{pH}_\\text{cathode})$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-040",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Practice] For $\\text{Ag}\\mid\\text{AgI(s)}, \\text{I}^-(0.1\\text{ M})\\parallel\\text{Ag}^+(0.1\\text{ M})\\mid\\text{Ag}$, $E_\\text{cell} = 0.826\\text{ V}$ at $298\\text{ K}$ ($2.303RT/F = 0.059\\text{ V}$). Find $K_{sp}$ of $\\text{AgI}$.",
      "a": "Treat as a concentration cell of $\\text{Ag}^+$:<br>$[\\text{Ag}^+]_\\text{anode} = \\frac{K_{sp}}{0.1}$, $[\\text{Ag}^+]_\\text{cathode} = 0.1$.<br>$$0.826 = 0.059\\log\\frac{0.1}{K_{sp}/0.1} = 0.059\\log\\frac{10^{-2}}{K_{sp}}$$<br>$$\\log\\frac{10^{-2}}{K_{sp}} = \\frac{0.826}{0.059} = 14 \\implies K_{sp} = \\mathbf{10^{-16}}$$",
      "trap": "Converting metal-insoluble salt cells into $\\text{M}^+$ concentration cells via $[\\text{M}^+] = K_{sp}/[\\text{X}^-]$ solves every $K_{sp}$ cell problem cleanly.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-041",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Practice] Calculate $E_{\\text{MnO}_4^-/\\text{Mn}^{2+}}$ at $298\\text{ K}$ when $[\\text{MnO}_4^-] = [\\text{Mn}^{2+}] = 1\\text{ M}$ and $\\text{pH} = 3$ ($E^\\circ = 1.51\\text{ V}$, $2.303RT/F = 0.059\\text{ V}$).",
      "a": "Half-reaction: $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$ ($n = 5$).<br>$$E = 1.51 - \\frac{0.059}{5}\\log\\frac{1}{[\\text{H}^+]^8} = 1.51 - \\frac{8}{5}(0.059)(3) = 1.51 - 0.283 = \\mathbf{1.227\\text{ V}}$$",
      "trap": "Every unit increase in pH drops $E(\\text{MnO}_4^-/\\text{Mn}^{2+})$ by $\\frac{8}{5} \\times 0.059 = 0.0944\\text{ V}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-042",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Practice] Calculate the EMF of $\\text{Zn}\\mid\\text{Zn}^{2+}(0.01\\text{ M})\\parallel\\text{Fe}^{2+}(0.001\\text{ M})\\mid\\text{Fe}$ at $298\\text{ K}$ ($E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$, $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$, $2.303RT/F = 0.059\\text{ V}$).",
      "a": "$E^\\circ_\\text{cell} = -0.44 - (-0.76) = +0.32\\text{ V}$, $n = 2$.<br>$$E_\\text{cell} = 0.32 - \\frac{0.059}{2}\\log\\frac{0.01}{0.001} = 0.32 - 0.0295(1) = \\mathbf{0.2905\\text{ V}}$$",
      "trap": "Always verify anode vs cathode signs: $-0.44 - (-0.76) = +0.32\\text{ V}$, not $-1.20\\text{ V}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-043",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[NCERT Exemplar] For the Mg electrode $\\text{Mg}^{2+} + 2e^- \\to \\text{Mg(s)}$, what is the shape and slope of the plot of $E_{\\text{Mg}^{2+}/\\text{Mg}}$ vs $\\log[\\text{Mg}^{2+}]$?",
      "a": "$E = E^\\circ + \\frac{0.059}{2}\\log[\\text{Mg}^{2+}]$.<br>It is a <b>straight line with positive slope $+\\frac{0.059}{2} = +0.0295\\text{ V}$</b> and y-intercept $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.36\\text{ V}$.",
      "trap": "Read the x-axis carefully: vs $\\log[\\text{Mg}^{2+}]$ the slope is POSITIVE; vs $\\log(1/[\\text{Mg}^{2+}])$ the slope is NEGATIVE.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-044",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Practice] At $298\\text{ K}$, $E_{\\text{Ag}^+/\\text{Ag}}$ is measured in $1\\text{ L}$ of $0.1\\text{ M AgNO}_3$. If $0.1\\text{ mol NaCl}$ is added ($K_{sp}(\\text{AgCl}) = 10^{-10}$), what is the new potential ($E^\\circ = 0.80\\text{ V}$)?",
      "a": "At exact equivalence of $\\text{Ag}^+$ and $\\text{Cl}^-$, $[\\text{Ag}^+] = \\sqrt{K_{sp}} = 10^{-5}\\text{ M}$.<br>$$E = 0.80 + 0.059\\log(10^{-5}) = 0.80 - 0.295 = \\mathbf{0.505\\text{ V}}$$",
      "trap": "At exact precipitation equivalence (no excess common ion), $[\\text{Ag}^+] = \\sqrt{K_{sp}}$, NOT $K_{sp}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-045",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Practice] What is the potential of a $\\text{Pt}\\mid\\text{Cl}_2(2\\text{ bar})\\mid\\text{Cl}^-(0.1\\text{ M})$ electrode at $298\\text{ K}$ ($E^\\circ = 1.36\\text{ V}$, $2.303RT/F = 0.06\\text{ V}$, $\\log 2 = 0.3$)?",
      "a": "$\\text{Cl}_2 + 2e^- \\to 2\\text{Cl}^-$ ($n = 2$):<br>$$E = 1.36 - \\frac{0.06}{2}\\log\\frac{[\\text{Cl}^-]^2}{P_{\\text{Cl}_2}} = 1.36 - 0.03\\log\\frac{10^{-2}}{2} = 1.36 - 0.03(-2.3) = \\mathbf{1.429\\text{ V}}$$",
      "trap": "Notice that lowering $[\\text{Cl}^-]$ or raising $P_{\\text{Cl}_2}$ shifts reduction forward, raising $E$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-046",
      "type": "problem",
      "subtopic": "Nernst Equation",
      "q": "[JEE Practice] Find the EMF of $\\text{Pt}\\mid\\text{Fe}^{2+}(0.1\\text{ M}),\\text{Fe}^{3+}(0.01\\text{ M})\\parallel\\text{Ce}^{4+}(0.1\\text{ M}),\\text{Ce}^{3+}(0.01\\text{ M})\\mid\\text{Pt}$ at $298\\text{ K}$ ($E^\\circ_{\\text{Fe}^{3+}/\\text{Fe}^{2+}} = 0.77\\text{ V}$, $E^\\circ_{\\text{Ce}^{4+}/\\text{Ce}^{3+}} = 1.61\\text{ V}$).",
      "a": "Overall: $\\text{Fe}^{2+} + \\text{Ce}^{4+} \\to \\text{Fe}^{3+} + \\text{Ce}^{3+}$ ($n = 1$).<br>$E^\\circ_\\text{cell} = 1.61 - 0.77 = 0.84\\text{ V}$, $Q = \\frac{(0.01)(0.01)}{(0.1)(0.1)} = 10^{-2}$.<br>$$E_\\text{cell} = 0.84 - 0.059\\log(10^{-2}) = 0.84 + 0.118 = \\mathbf{0.958\\text{ V}}$$",
      "trap": "In redox electrodes, both oxidised and reduced ions are aqueous and MUST appear in $Q$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-047",
      "type": "formula",
      "subtopic": "Cell Thermodynamics",
      "q": "State the exact thermodynamic relations connecting $\\Delta G$, $\\Delta G^\\circ$, $K_\\text{eq}$, $\\Delta S$, and $\\Delta H$ to cell EMF ($E_\\text{cell}$).",
      "a": "• $\\Delta G = -nFE_\\text{cell}$ and $\\Delta G^\\circ = -nFE^\\circ_\\text{cell} = -2.303RT\\log_{10} K_\\text{eq}$<br>• At $298\\text{ K}$: $\\log_{10} K_\\text{eq} = \\frac{nE^\\circ_\\text{cell}}{0.0591}$<br>• $\\Delta S = nF\\left(\\frac{\\partial E_\\text{cell}}{\\partial T}\\right)_P$<br>• $\\Delta H = \\Delta G + T\\Delta S = -nF\\left[E_\\text{cell} - T\\left(\\frac{\\partial E_\\text{cell}}{\\partial T}\\right)_P\\right]$",
      "trap": "Maximum useful (non-PV) electrical work $w_\\text{max} = -\\Delta G = nFE_\\text{cell}$ is obtained only when the cell operates reversibly (infinitesimal current).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-048",
      "type": "problem",
      "subtopic": "Cell Thermodynamics",
      "q": "[JEE Main 1 Feb 2024, Shift 2] For $\\text{MnO}_4^- + \\text{H}^+ + \\text{H}_2\\text{C}_2\\text{O}_4 \\rightleftharpoons \\text{Mn}^{2+} + \\text{H}_2\\text{O} + \\text{CO}_2$, given $E^\\circ_{\\text{MnO}_4^-/\\text{Mn}^{2+}} = +1.51\\text{ V}$ and $E^\\circ_{\\text{CO}_2/\\text{H}_2\\text{C}_2\\text{O}_4} = -0.49\\text{ V}$. If $K_\\text{eq} = 10^x$, find $x$ (nearest integer).",
      "a": "Balanced reaction: $2\\text{MnO}_4^- + 5\\text{H}_2\\text{C}_2\\text{O}_4 + 6\\text{H}^+ \\rightleftharpoons 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$ ($n = 10$).<br>$E^\\circ_\\text{cell} = 1.51 - (-0.49) = 2.00\\text{ V}$.<br>$$x = \\log_{10} K_\\text{eq} = \\frac{nE^\\circ_\\text{cell}}{0.059} = \\frac{10 \\times 2.00}{0.059} = 338.98 \\approx \\mathbf{339}$$",
      "trap": "Getting $n = 10$ (LCM of $5e^-$ for $\\text{MnO}_4^-$ and $2e^-$ for $\\text{H}_2\\text{C}_2\\text{O}_4$) is essential; $n = 5$ or $n = 2$ gives the wrong $K_\\text{eq}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-049",
      "type": "problem",
      "subtopic": "Cell Thermodynamics",
      "q": "[JEE Main 1 Feb 2024, Shift 2] For a reaction at $300\\text{ K}$ with $K = 10$, calculate $|\\Delta G^\\circ|$ in $\\times 10^{-1}\\text{ kJ mol}^{-1}$ ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$).",
      "a": "$$\\Delta G^\\circ = -2.303 RT \\log_{10} K = -2.303 \\times 8.314 \\times 300 \\times 1 = -5744\\text{ J mol}^{-1}$$<br>$$= -5.744\\text{ kJ mol}^{-1} = -57.44 \\times 10^{-1}\\text{ kJ mol}^{-1}$$<br>Nearest integer = <b>57</b>.",
      "trap": "Always convert J to kJ before scaling to $\\times 10^{-1}\\text{ kJ mol}^{-1}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-050",
      "type": "formula",
      "subtopic": "Latimer Diagrams",
      "q": "How do you combine two consecutive half-cell reduction potentials ($E^\\circ_1$ with $n_1 e^-$ and $E^\\circ_2$ with $n_2 e^-$) to find the overall potential $E^\\circ_3$ ($n_3 = n_1 + n_2$)?",
      "a": "Since $\\Delta G^\\circ_3 = \\Delta G^\\circ_1 + \\Delta G^\\circ_2$ and $\\Delta G^\\circ = -nFE^\\circ$:<br>$$E^\\circ_3 = \\frac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_1 + n_2}$$<br><b>Disproportionation rule</b>: An intermediate species $B$ in $A \\xrightarrow{E^\\circ_\\text{left}} B \\xrightarrow{E^\\circ_\\text{right}} C$ disproportionates spontaneously iff <b>$E^\\circ_\\text{right} > E^\\circ_\\text{left}$</b>.",
      "trap": "Never average $E^\\circ$ values equally unless $n_1 = n_2$! Always weight by electron counts.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-051",
      "type": "problem",
      "subtopic": "Latimer Diagrams",
      "q": "[JEE Main 23 Jan 2025, Shift 1] Given the Latimer diagram: $\\text{FeO}_4^{2-} \\xrightarrow{+2.0\\text{ V}} \\text{Fe}^{3+} \\xrightarrow{+0.8\\text{ V}} \\text{Fe}^{2+} \\xrightarrow{-0.5\\text{ V}} \\text{Fe}^0$. Calculate $E^\\circ(\\text{FeO}_4^{2-}/\\text{Fe}^{2+})$.",
      "a": "• $\\text{FeO}_4^{2-}$ ($+6$) $\\to \\text{Fe}^{3+}$ ($+3$): $n_1 = 3$, $E^\\circ_1 = 2.0\\text{ V}$.<br>• $\\text{Fe}^{3+}$ ($+3$) $\\to \\text{Fe}^{2+}$ ($+2$): $n_2 = 1$, $E^\\circ_2 = 0.8\\text{ V}$.<br>$$E^\\circ(\\text{FeO}_4^{2-}/\\text{Fe}^{2+}) = \\frac{3(2.0) + 1(0.8)}{3 + 1} = \\frac{6.8}{4} = \\mathbf{1.7\\text{ V}}$$",
      "trap": "Check the oxidation state of Fe in $\\text{FeO}_4^{2-}$: $x + 4(-2) = -2 \\implies x = +6$, so $+6 \\to +3$ is $3e^-$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-052",
      "type": "problem",
      "subtopic": "Latimer Diagrams",
      "q": "[JEE Main 24 Jan 2025, Shift 1] Given $E^\\circ(\\text{Ag}^+/\\text{Ag}) = x\\text{ V}$, $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = y\\text{ V}$, $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = z\\text{ V}$. Find $E^\\circ_\\text{cell}$ for $\\text{Fe}^{2+} + \\text{Ag}^+ \\to \\text{Fe}^{3+} + \\text{Ag}$.",
      "a": "First find $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+})$:<br>$$3z = 1\\cdot E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) + 2y \\implies E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = 3z - 2y$$<br>Now $E^\\circ_\\text{cell} = E^\\circ_\\text{cathode} - E^\\circ_\\text{anode} = x - (3z - 2y) = \\mathbf{x + 2y - 3z}$.",
      "trap": "Watch the negative sign when subtracting $(3z - 2y)$: it becomes $-3z + 2y$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-053",
      "type": "problem",
      "subtopic": "Latimer Diagrams",
      "q": "[JEE Main 8 Apr 2026, Shift 2] Given $E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = X\\text{ V}$ and $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = Y\\text{ V}$ at $298\\text{ K}$, express $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+})$ in terms of $X$ and $Y$.",
      "a": "$\\Delta G^\\circ(\\text{Fe}^{3+}/\\text{Fe}) = \\Delta G^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) + \\Delta G^\\circ(\\text{Fe}^{2+}/\\text{Fe})$<br>$$-3FY = -1FE^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) - 2FX \\implies E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = \\mathbf{3Y - 2X}$$",
      "trap": "A classic JEE repeat (2025 & 2026)! Always check the direction of each reduction arrow.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-054",
      "type": "problem",
      "subtopic": "Latimer Diagrams",
      "q": "[JEE Practice] Given $\\text{Cu}^{2+} \\xrightarrow{+0.15\\text{ V}} \\text{Cu}^+ \\xrightarrow{+0.50\\text{ V}} \\text{Cu(s)}$, determine whether $\\text{Cu}^+$ disproportionates in water and calculate $E^\\circ_\\text{disprop}$.",
      "a": "Since $E^\\circ_\\text{right} (+0.50\\text{ V}) > E^\\circ_\\text{left} (+0.15\\text{ V})$, $\\text{Cu}^+$ <b>spontaneously disproportionates</b> ($2\\text{Cu}^+ \\to \\text{Cu}^{2+} + \\text{Cu}$).<br>$$E^\\circ_\\text{disprop} = E^\\circ(\\text{Cu}^+/\\text{Cu}) - E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+) = 0.50 - 0.15 = \\mathbf{+0.35\\text{ V}}$$",
      "trap": "Disproportionation uses $n = 1$ for $2\\text{Cu}^+ \\to \\text{Cu}^{2+} + \\text{Cu}$ (one $\\text{Cu}^+$ loses $1e^-$, the other gains $1e^-$).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-055",
      "type": "problem",
      "subtopic": "Cell Thermodynamics",
      "q": "[NCERT Exemplar] For a Daniell cell ($E^\\circ = 1.1\\text{ V}$ at $298\\text{ K}$), write the equilibrium condition and estimate $K_c$.",
      "a": "At equilibrium, $E_\\text{cell} = 0$ and $Q = K_c$:<br>$$\\log_{10} K_c = \\frac{2 \\times 1.1}{0.0591} \\approx 37.2 \\implies K_c \\approx 2 \\times 10^{37}$$",
      "trap": "Note: $E^\\circ_\\text{cell}$ is NEVER zero at equilibrium—only $E_\\text{cell} = 0$ and $\\Delta G = 0$ (not $\\Delta G^\\circ$).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-056",
      "type": "problem",
      "subtopic": "Cell Thermodynamics",
      "q": "[JEE Practice] For a cell with $n = 2$, $E_\\text{cell} = 1.00\\text{ V}$ at $300\\text{ K}$ and $(\\partial E/\\partial T)_P = -5 \\times 10^{-4}\\text{ V K}^{-1}$. Calculate $\\Delta S$ and $\\Delta H$ ($F = 96500\\text{ C mol}^{-1}$).",
      "a": "• $\\Delta S = nF(\\partial E/\\partial T)_P = 2 \\times 96500 \\times (-5 \\times 10^{-4}) = \\mathbf{-96.5\\text{ J K}^{-1}\\text{mol}^{-1}}$.<br>• $\\Delta G = -2 \\times 96500 \\times 1.00 = -193.0\\text{ kJ mol}^{-1}$.<br>• $\\Delta H = \\Delta G + T\\Delta S = -193.0 + 300(-0.0965) = \\mathbf{-221.95\\text{ kJ mol}^{-1}}$.",
      "trap": "Watch units: $\\Delta S$ is in $\\text{J K}^{-1}\\text{mol}^{-1}$ while $\\Delta G$ is often in $\\text{kJ mol}^{-1}$—convert before adding $T\\Delta S$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-057",
      "type": "problem",
      "subtopic": "Cell Thermodynamics",
      "q": "[JEE Practice] For a cell reaction with $n = 2$, $\\Delta G^\\circ = -212.3\\text{ kJ mol}^{-1}$ at $298\\text{ K}$. Find $E^\\circ_\\text{cell}$ ($F = 96500\\text{ C mol}^{-1}$).",
      "a": "$$E^\\circ_\\text{cell} = \\frac{-\\Delta G^\\circ}{nF} = \\frac{212300}{2 \\times 96500} = \\mathbf{1.10\\text{ V}}$$",
      "trap": "Always convert $\\Delta G^\\circ$ from kJ to J ($\\times 1000$) when dividing by $F$ in $\\text{C mol}^{-1}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-058",
      "type": "problem",
      "subtopic": "Cell Thermodynamics",
      "q": "[JEE Practice] If $E^\\circ_\\text{cell} = 0.295\\text{ V}$ for a 2-electron reaction at $298\\text{ K}$, find $K_\\text{eq}$ ($2.303RT/F = 0.059\\text{ V}$).",
      "a": "$$\\log_{10} K_\\text{eq} = \\frac{nE^\\circ_\\text{cell}}{0.059} = \\frac{2 \\times 0.295}{0.059} = 10 \\implies K_\\text{eq} = \\mathbf{10^{10}}$$",
      "trap": "Quick check: $0.295 / 0.059 = 5$, and $2 \\times 5 = 10$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-059",
      "type": "problem",
      "subtopic": "Cell Thermodynamics",
      "q": "[NCERT Exemplar] Can $E^\\circ_\\text{cell}$ or $\\Delta_r G^\\circ$ ever be zero for a cell reaction?",
      "a": "• For an ordinary galvanic cell with two different electrodes, $E^\\circ_\\text{cell} \\neq 0$ and $\\Delta_r G^\\circ \\neq 0$ (they are constants at a given $T$).<br>• For a <b>concentration cell</b> (identical electrodes), $E^\\circ_\\text{cell} = 0$ and $\\Delta_r G^\\circ = 0$ always, while $E_\\text{cell} \\neq 0$ until concentrations equalize.",
      "trap": "Distinguish $\\Delta G = 0$ (always true at equilibrium) from $\\Delta G^\\circ = 0$ (true only when $K = 1$, such as in a concentration cell).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-060",
      "type": "problem",
      "subtopic": "Latimer Diagrams",
      "q": "[JEE Practice] Given $E^\\circ(\\text{MnO}_4^-/\\text{MnO}_2) = +1.70\\text{ V}$ ($3e^-$) and $E^\\circ(\\text{MnO}_2/\\text{Mn}^{2+}) = +1.23\\text{ V}$ ($2e^-$). Calculate $E^\\circ(\\text{MnO}_4^-/\\text{Mn}^{2+})$.",
      "a": "$$E^\\circ(\\text{MnO}_4^-/\\text{Mn}^{2+}) = \\frac{3(1.70) + 2(1.23)}{3 + 2} = \\frac{5.10 + 2.46}{5} = \\mathbf{+1.512\\text{ V}}$$",
      "trap": "This reproduces the famous $+1.51\\text{ V}$ standard potential of acidic permanganate.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-061",
      "type": "formula",
      "subtopic": "Electrolytic Conductance",
      "q": "Summarize the definitions, formulas, and SI/CGS units of Conductance ($G$), Conductivity ($\\kappa$), Cell Constant ($G^*$), and Molar Conductivity ($\\Lambda_m$).",
      "a": "• <b>Conductance</b>: $G = \\frac{1}{R}$ (unit: $\\text{S} = \\Omega^{-1}$)<br>• <b>Cell constant</b>: $G^* = \\frac{l}{A} = R\\kappa$ (unit: $\\text{cm}^{-1}$ or $\\text{m}^{-1}$; constant for a given cell)<br>• <b>Conductivity</b>: $\\kappa = \\frac{1}{\\rho} = G \\cdot G^*$ (unit: $\\text{S cm}^{-1}$ or $\\text{S m}^{-1}$)<br>• <b>Molar conductivity</b>: $\\Lambda_m = \\frac{\\kappa \\times 1000}{M}$ ($\\text{S cm}^2\\text{mol}^{-1}$, with $\\kappa$ in $\\text{S cm}^{-1}$) or $\\Lambda_m = \\frac{\\kappa}{c}$ ($\\text{S m}^2\\text{mol}^{-1}$, with $c$ in $\\text{mol m}^{-3}$).<br>• Conversion: $1\\text{ S m}^2\\text{mol}^{-1} = 10^4\\text{ S cm}^2\\text{mol}^{-1}$.",
      "trap": "Unit traps are #1 in conductance numericals: $1\\text{ mol L}^{-1} = 1000\\text{ mol m}^{-3}$ and $1\\text{ S m}^2\\text{mol}^{-1} = 10^4\\text{ S cm}^2\\text{mol}^{-1} = 10^5\\text{ mS dm}^2\\text{mol}^{-1}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-062",
      "type": "concept",
      "subtopic": "Electrolytic Conductance",
      "q": "Compare the variation of $\\kappa$ and $\\Lambda_m$ on dilution for strong vs weak electrolytes.",
      "a": "• <b>Conductivity ($\\kappa$) ALWAYS decreases</b> on dilution for BOTH strong and weak electrolytes because the number of ions per unit volume decreases.<br>• <b>Molar conductivity ($\\Lambda_m$) ALWAYS increases</b> on dilution:<br>  – <b>Strong electrolytes</b>: small linear increase with decreasing $\\sqrt{c}$ (interionic attractions weaken): $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$.<br>  – <b>Weak electrolytes</b>: steep rise at low $c$ as degree of dissociation $\\alpha$ increases sharply; $\\Lambda_m^\\circ$ cannot be found by graphical extrapolation.",
      "trap": "Do NOT confuse $\\kappa$ (falls on dilution) with $\\Lambda_m$ (rises on dilution)!",
      "diagramSvg": "<svg viewBox=\"0 0 420 215\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"420\" height=\"215\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Molar Conductivity (Λₘ) vs √c: Strong vs Weak Electrolyte</text><line x1=\"60\" y1=\"175\" x2=\"390\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.8\"/><line x1=\"60\" y1=\"175\" x2=\"60\" y2=\"35\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"225\" y=\"198\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\">√c  (mol L⁻¹)¹/²  →</text><text x=\"22\" y=\"108\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\" transform=\"rotate(-90 22 108)\">Λₘ (S cm² mol⁻¹)</text><line x1=\"60\" y1=\"62\" x2=\"100\" y2=\"68\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><line x1=\"100\" y1=\"68\" x2=\"350\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"62\" r=\"3.5\" fill=\"#2563eb\"/><text x=\"48\" y=\"65\" text-anchor=\"end\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">Λ°ₘ</text><text x=\"245\" y=\"75\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#2563eb\">Strong (KCl): Λₘ = Λ°ₘ − A√c</text><path d=\"M 70 48 Q 82 142 155 156 T 350 165\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"250\" y=\"148\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">Weak (CH₃COOH): Steep rise as √c → 0</text><text x=\"250\" y=\"162\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#991b1b\">(Cannot extrapolate; use Kohlrausch's Law)</text></svg>"
    },
    {
      "id": "chem-08-063",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 31 Jan 2024, Shift 1] Which factor does NOT affect the electrolytic conductance of a solution?<br>(A) Nature of electrolyte (B) Nature of electrode used (C) Concentration of electrolyte (D) Nature of solvent",
      "a": "<b>(B) Nature of the electrode used</b>.<br>Electrolytic conductance depends on nature of electrolyte, ion size & solvation, solvent nature & viscosity, concentration, and temperature—NOT on electrode material.",
      "trap": "Similarly, cell constant $G^* = l/A$ depends ONLY on cell geometry, not on electrolyte, concentration, or temperature (NCERT Exemplar Q14).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-064",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 31 Jan 2024, Shift 2] Given conductivities (in $\\text{S m}^{-1}$ at $298.15\\text{ K}$): $2.1\\times 10^3$, $1.0\\times 10^{-16}$, $1.2\\times 10$, $3.91$, $1.5\\times 10^{-2}$, $1\\times 10^{-7}$, $1.0\\times 10^3$. How many are conductors (per NCERT Table 3.1)?",
      "a": "<b>4</b> ($2.1\\times 10^3$, $1.2\\times 10$, $3.91$, and $1.0\\times 10^3\\text{ S m}^{-1}$).<br>NCERT classification: Conductors have high $\\kappa$ (metals $\\sim 10^3$–$10^7$, graphite $1.2\\times 10$, aq. electrolytes $\\sim 1$–$10^2\\text{ S m}^{-1}$); semiconductors $\\sim 10^{-6}$–$10^{-1}$; insulators $\\sim 10^{-16}$–$10^{-10}$.",
      "trap": "Direct NCERT Table 3.1 memory check: $3.91\\text{ S m}^{-1}$ is $0.1\\text{ M HCl}$ (conductor), while $1.5\\times 10^{-2}$ is Si (semiconductor) and $10^{-16}$ is glass (insulator).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-065",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 4 Apr 2024, Shift 1] In a $\\Lambda_m$ vs $c^{1/2}$ plot, curve A rises steeply as $c^{1/2} \\to 0$ while curve B is nearly flat and linear. Identify electrolytes A and B.",
      "a": "<b>A is a weak electrolyte; B is a strong electrolyte</b>.<br>Weak electrolytes (e.g., $\\text{CH}_3\\text{COOH}$) show a sharp increase in $\\Lambda_m$ on dilution due to rising $\\alpha$; strong electrolytes (e.g., $\\text{KCl}$) follow $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$.",
      "trap": "Watch the x-axis direction (29 Jan 2025 S1): as concentration <i>increases</i>, $\\Lambda_m$ of a weak electrolyte <i>decreases sharply</i>.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-066",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 6 Apr 2024, Shift 1] A conductivity cell is half-filled with an infinitely dilute aqueous solution of a weak electrolyte. If the volume is doubled by adding more water at constant $T$, what happens to $\\Lambda_m$?",
      "a": "<b>Remains the same (or cannot be measured accurately)</b>.<br>Because the solution is <i>already at infinite dilution</i> ($\\alpha \\approx 1$), adding more water neither increases dissociation further nor changes $\\Lambda_m^\\circ$ (and conductance becomes too small to measure accurately).",
      "trap": "Read 'infinitely dilute' carefully—normally dilution increases $\\Lambda_m$ of a weak electrolyte, but at infinite dilution it has already reached $\\Lambda_m^\\circ$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-067",
      "type": "concept",
      "subtopic": "Electrolytic Conductance",
      "q": "[NCERT Exemplar] Why is alternating current (AC) used instead of direct current (DC) to measure the resistance of an electrolytic solution?",
      "a": "Using DC causes <b>electrolysis</b> of the solution, changing ionic concentrations and causing electrode polarization. AC reverses direction rapidly, preventing net electrolysis and keeping concentration constant.",
      "trap": "Also remember: metallic conductance decreases with temperature, whereas electrolytic conductance <b>increases</b> with temperature (viscosity decreases, ion mobility increases).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-068",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 28 Jan 2025, Shift 1] From a $\\Lambda_m$ vs $\\sqrt{c}$ plot for KCl: $\\Lambda_m = 150\\text{ S cm}^2\\text{mol}^{-1}$ at $\\sqrt{c} = 0.10$ and $\\Lambda_m = 100$ at $\\sqrt{c} = 0.15$. If the cell resistance at the higher concentration is $100\\ \\Omega$, find the resistance at the dilute concentration.",
      "a": "Since $G^* = R\\kappa$ is constant and $\\kappa \\propto \\Lambda_m \\cdot c$, we have $R \\propto \\frac{1}{\\Lambda_m \\cdot c}$:<br>$$R_\\text{dil} = R_\\text{conc} \\times \\frac{\\Lambda_{m,\\text{conc}} \\cdot c_\\text{conc}}{\\Lambda_{m,\\text{dil}} \\cdot c_\\text{dil}} = 100 \\times \\frac{100 \\times (0.15)^2}{150 \\times (0.10)^2} = 100 \\times 1.5 = \\mathbf{150\\ \\Omega}$$",
      "trap": "Don't forget to SQUARE $\\sqrt{c}$ to get $c$! Using $0.15/0.10$ instead of $(0.15/0.10)^2$ gives the wrong answer.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-069",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 2 Apr 2025, Shift 2] A $0.2\\%\\text{ (w/v)}$ aqueous NaOH solution has resistivity $870.0\\text{ m}\\Omega\\text{ m}$. Find its molar conductivity in $\\times 10^2\\text{ mS dm}^2\\text{mol}^{-1}$.",
      "a": "• $\\kappa = 1/\\rho = 1/0.870 = 1.1494\\text{ S m}^{-1}$.<br>• $0.2\\%\\text{ (w/v)} = 2\\text{ g L}^{-1} \\implies M = 2/40 = 0.05\\text{ mol L}^{-1} = 50\\text{ mol m}^{-3}$.<br>• $\\Lambda_m = \\frac{1.1494}{50} = 0.02299\\text{ S m}^2\\text{mol}^{-1} = 2299\\text{ mS dm}^2\\text{mol}^{-1} \\approx \\mathbf{23 \\times 10^2}$.",
      "trap": "Unit conversion check: $1\\text{ S} = 10^3\\text{ mS}$ and $1\\text{ m}^2 = 10^2\\text{ dm}^2$, so $1\\text{ S m}^2 = 10^5\\text{ mS dm}^2$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-070",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 28 Jan 2026, Shift 2] For strong electrolyte AB at $18^\\circ\\text{C}$ ($\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$): at $c = 0.04, 0.09, 0.16, 0.25\\text{ M}$, $\\Lambda_m = 96.1, 95.7, 95.3, 94.9\\text{ S cm}^2\\text{mol}^{-1}$. Find constant $A$.",
      "a": "Take $\\sqrt{c} = 0.2, 0.3, 0.4, 0.5$:<br>$$A = -\\frac{\\Delta \\Lambda_m}{\\Delta \\sqrt{c}} = \\frac{96.1 - 94.9}{0.5 - 0.2} = \\frac{1.2}{0.3} = \\mathbf{4\\text{ S cm}^2\\text{mol}^{-1}/(\\text{mol L}^{-1})^{1/2}}$$",
      "trap": "Always take $\\sqrt{c}$ (not $c$) in the denominator! Also note $A$ is positive since the equation already has a minus sign.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-071",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Main 5 Apr 2026, Shift 2] At $298\\text{ K}$, $\\Lambda_m$ of $x\\%\\text{ (w/w)}$ aq. MX ($M = 75\\text{ g mol}^{-1}$, $d = 1.0\\text{ g mL}^{-1}$) is $123.5\\text{ S cm}^2\\text{mol}^{-1}$. Conductance $G = 1.9 \\times 10^{-3}\\text{ S}$ and cell constant $= 1.3\\text{ cm}^{-1}$. Find $x$ in $\\times 10^{-2}$.",
      "a": "• $\\kappa = G \\cdot G^* = 1.9 \\times 10^{-3} \\times 1.3 = 2.47 \\times 10^{-3}\\text{ S cm}^{-1}$.<br>• $M = \\frac{1000\\kappa}{\\Lambda_m} = \\frac{2.47}{123.5} = 0.02\\text{ mol L}^{-1}$.<br>• Mass of MX per $1000\\text{ g}$ solution $= 0.02 \\times 75 = 1.5\\text{ g} \\implies 0.15\\% = \\mathbf{15 \\times 10^{-2}}\\%$.",
      "trap": "Notice $2.47 / 123.5 = 0.02$ exactly—JEE numericals are designed to cancel cleanly.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-072",
      "type": "formula",
      "subtopic": "Kohlrausch's Law",
      "q": "State Kohlrausch's Law of Independent Migration of Ions and its three main applications.",
      "a": "At infinite dilution, each ion contributes independently to $\\Lambda_m^\\circ$:<br>$$\\Lambda_m^\\circ(A_x B_y) = x\\,\\lambda^\\circ_{A^{y+}} + y\\,\\lambda^\\circ_{B^{x-}}$$<br><b>Applications</b>:<br>1. $\\Lambda_m^\\circ$ of weak electrolytes (e.g., $\\Lambda^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda^\\circ(\\text{HCl}) - \\Lambda^\\circ(\\text{NaCl})$).<br>2. Degree of dissociation $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$ and $K_a = \\frac{c\\alpha^2}{1-\\alpha}$.<br>3. Solubility of sparingly soluble salts: $S = \\frac{1000\\kappa}{\\Lambda_m^\\circ}$ (in $\\text{mol L}^{-1}$).",
      "trap": "For $\\Lambda_\\text{eq}^\\circ$ (equivalent conductivity), coefficients $x, y$ do NOT appear: $\\Lambda_\\text{eq}^\\circ = \\lambda_\\text{eq,+}^\\circ + \\lambda_\\text{eq,-}^\\circ$, whereas for $\\Lambda_m^\\circ$ they DO.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-073",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Main 5 Apr 2024, Shift 1] Molar ionic conductivities of a divalent cation ($\\text{M}^{2+}$) and a divalent anion ($\\text{X}^{2-}$) are $57$ and $73\\text{ S cm}^2\\text{mol}^{-1}$. Find $\\Lambda_m^\\circ$ of the electrolyte MX.",
      "a": "Formula is $\\text{M}^{2+}\\text{X}^{2-}$ ($x = 1, y = 1$):<br>$$\\Lambda_m^\\circ = 1(57) + 1(73) = \\mathbf{130\\text{ S cm}^2\\text{mol}^{-1}}$$",
      "trap": "Do NOT multiply by 2! Both ions are divalent, so the neutral formula is $1:1$ (MX), giving $57 + 73 = 130$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-074",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Main 3 Apr 2025, Shift 1] Give the correct decreasing order of limiting molar conductivity ($\\lambda^\\circ$) for $\\text{H}^+, \\text{Ca}^{2+}, \\text{Mg}^{2+}, \\text{K}^+, \\text{Na}^+$ in water at $298\\text{ K}$.",
      "a": "<b>$\\text{H}^+ > \\text{Ca}^{2+} > \\text{Mg}^{2+} > \\text{K}^+ > \\text{Na}^+$</b>.<br>NCERT values ($\\text{S cm}^2\\text{mol}^{-1}$): $\\text{H}^+$ ($349.6$, Grotthuss proton hopping) $> \\text{Ca}^{2+}$ ($119.0$) $> \\text{Mg}^{2+}$ ($106.0$) $> \\text{K}^+$ ($73.5$) $> \\text{Na}^+$ ($50.1$).",
      "trap": "Double trap: (1) $\\Lambda_m^\\circ$ of divalent $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ exceeds monovalent $\\text{K}^+, \\text{Na}^+$ because they carry $2+$ charge; (2) smaller bare ions ($\\text{Na}^+, \\text{Mg}^{2+}$) are MORE hydrated and therefore slower than $\\text{K}^+, \\text{Ca}^{2+}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-075",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Main 4 Apr 2025, Shift 2] Given $\\Lambda^\\circ(\\text{NH}_4\\text{Cl}) = 185$, $\\lambda^\\circ(\\text{OH}^-) = 170$, $\\lambda^\\circ(\\text{Cl}^-) = 70\\text{ S cm}^2\\text{mol}^{-1}$. If $\\Lambda_m(0.02\\text{ M NH}_4\\text{OH}) = 85.5$, find $\\alpha$ as $x \\times 10^{-1}$.",
      "a": "$$\\Lambda^\\circ(\\text{NH}_4\\text{OH}) = 185 - 70 + 170 = 285\\text{ S cm}^2\\text{mol}^{-1}$$<br>$$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ} = \\frac{85.5}{285} = 0.3 = \\mathbf{3 \\times 10^{-1}} \\implies x = 3$$",
      "trap": "Notice $285 \\times 0.3 = 85.5$ exactly!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-076",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Main 7 Apr 2025, Shift 1] Evaluate: Statement I: Mohr's salt has only three types of ions ($\\text{Fe}^{2+}, \\text{NH}_4^+, \\text{SO}_4^{2-}$). Statement II: If their limiting molar conductivities are $x_1, x_2, x_3$, then $\\Lambda_m^\\circ(\\text{Mohr's salt}) = x_1 + x_2 + 2x_3$.",
      "a": "<b>Statement I is true, Statement II is false</b>.<br>Mohr's salt is $\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$, yielding $1\\,\\text{Fe}^{2+} + 2\\,\\text{NH}_4^+ + 2\\,\\text{SO}_4^{2-}$.<br>Therefore $\\Lambda_m^\\circ = x_1 + \\mathbf{2x_2} + 2x_3$.",
      "trap": "Always write the full formula of double salts (Mohr's salt, potash alum) to count stoichiometric coefficients accurately.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-077",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Main 21 Jan 2026, Shift 1] A weak acid HX has $\\text{pH} = 5$ and conductance $G = 4 \\times 10^{-5}\\text{ S}$ in a cell with plate area $1\\text{ cm}^2$ and separation $15\\text{ cm}$. Given $\\alpha \\ll 1$, find $\\Lambda_m^\\circ$ in $\\text{S m}^2\\text{mol}^{-1}$.",
      "a": "• $\\kappa = G \\cdot (l/A) = 4 \\times 10^{-5} \\times 15 = 6 \\times 10^{-4}\\text{ S cm}^{-1}$.<br>• $[\\text{H}^+] = c\\alpha = 10^{-5}\\text{ M}$.<br>• Since $\\Lambda_m^\\circ = \\frac{\\Lambda_m}{\\alpha} = \\frac{1000\\kappa}{c\\alpha} = \\frac{1000 \\times 6 \\times 10^{-4}}{10^{-5}} = 6 \\times 10^4\\text{ S cm}^2\\text{mol}^{-1} = \\mathbf{6\\text{ S m}^2\\text{mol}^{-1}}$.",
      "trap": "Brilliant shortcut: $c$ cancels! $\\Lambda_m^\\circ = \\frac{1000\\kappa}{[\\text{H}^+]}$ (in $\\text{S cm}^2\\text{mol}^{-1}$) whenever $\\alpha = [\\text{H}^+]/c$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-078",
      "type": "problem",
      "subtopic": "Conductometric Titrations",
      "q": "[JEE Main 3 Apr 2025, Shift 2] $40\\text{ mL}$ of a mixture of $\\text{HCl} + \\text{CH}_3\\text{COOH}$ is titrated conductometrically against $0.1\\text{ M NaOH}$. Conductance falls from A to B ($2.0\\text{ mL}$), stays nearly flat/rises slightly from B to C ($5.0\\text{ mL}$), then rises sharply from C to D. Find $[\\text{HCl}]$ and $[\\text{CH}_3\\text{COOH}]$.",
      "a": "• <b>A to B ($2.0\\text{ mL}$)</b>: Strong acid HCl is neutralised first (fast $\\text{H}^+$ replaced by slower $\\text{Na}^+$ $\\implies G$ falls).<br>  $[\\text{HCl}] = \\frac{2.0 \\times 0.1}{40} = \\mathbf{0.005\\text{ M}}$.<br>• <b>B to C ($5.0 - 2.0 = 3.0\\text{ mL}$)</b>: Weak acid $\\text{CH}_3\\text{COOH}$ is neutralised to strong electrolyte $\\text{CH}_3\\text{COONa}$.<br>  $[\\text{CH}_3\\text{COOH}] = \\frac{3.0 \\times 0.1}{40} = \\mathbf{0.0075\\text{ M}}$.<br>• <b>C to D</b>: Excess $\\text{NaOH}$ (fast $\\text{OH}^-$) causes steep rise.",
      "trap": "Volume for $\\text{CH}_3\\text{COOH}$ is $V_2 - V_1 = 5.0 - 2.0 = 3.0\\text{ mL}$, NOT $5.0\\text{ mL}$!",
      "diagramSvg": "<svg viewBox=\"0 0 420 215\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"420\" height=\"215\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Conductometric Titration: (HCl + CH₃COOH) vs NaOH</text><line x1=\"55\" y1=\"175\" x2=\"390\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.8\"/><line x1=\"55\" y1=\"175\" x2=\"55\" y2=\"35\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"225\" y=\"198\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\">Volume of NaOH added →</text><text x=\"20\" y=\"108\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\" transform=\"rotate(-90 20 108)\">Conductance (G)</text><polyline points=\"68,55 160,152 265,134 365,52\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2.6\"/><circle cx=\"68\" cy=\"55\" r=\"3.5\" fill=\"#0f766e\"/><circle cx=\"160\" cy=\"152\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"265\" cy=\"134\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"365\" cy=\"52\" r=\"3.5\" fill=\"#0f766e\"/><line x1=\"160\" y1=\"152\" x2=\"160\" y2=\"175\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\"/><line x1=\"265\" y1=\"134\" x2=\"265\" y2=\"175\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\"/><text x=\"80\" y=\"55\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#0f766e\">A</text><text x=\"160\" y=\"143\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">B (V₁)</text><text x=\"265\" y=\"124\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">C (V₂)</text><text x=\"373\" y=\"55\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#0f766e\">D</text><text x=\"112\" y=\"90\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">HCl neutralised</text><text x=\"112\" y=\"102\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"8.5\" fill=\"#64748b\">(H⁺ → Na⁺)</text><text x=\"215\" y=\"165\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">CH₃COOH (V₂−V₁)</text><text x=\"330\" y=\"112\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">Excess OH⁻</text></svg>"
    },
    {
      "id": "chem-08-079",
      "type": "concept",
      "subtopic": "Conductometric Titrations",
      "q": "Compare the conductometric titration curves for: (1) Strong acid + Strong base, (2) Strong acid + Weak base, (3) Weak acid + Strong base, (4) Weak acid + Weak base.",
      "a": "1. <b>SA + SB</b>: Sharp V-shape (falls due to $\\text{H}^+ \\to \\text{Na}^+$, rises sharply due to excess $\\text{OH}^-$).<br>2. <b>SA + WB</b>: Falls sharply, then becomes <b>almost horizontal</b> after equivalence (excess weak base barely ionises).<br>3. <b>WA + SB</b>: Slight initial dip (common ion), gradual rise (salt formed), then steep rise (excess $\\text{OH}^-$).<br>4. <b>WA + WB</b>: Gradual rise (salt formed), then horizontal after equivalence.",
      "trap": "The key to every conductometric curve is ion mobility: $\\text{H}^+$ ($350$) $\\gg \\text{OH}^-$ ($198$) $\\gg$ all other ions ($50$–$80$).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-080",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[NCERT Exemplar] On dilution, $\\Lambda_m$ of electrolyte B increases $1.5$ times while that of A increases $25$ times. Which is the strong electrolyte?",
      "a": "<b>B is the strong electrolyte</b> (small increase due to decreased interionic attraction); <b>A is the weak electrolyte</b> (huge increase due to rising $\\alpha$).",
      "trap": "Strong electrolytes are already 100% ionised, so $\\Lambda_m$ typically rises by only $1.1$–$2\\times$ on dilution.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-081",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Practice] The conductivity of a saturated aqueous $\\text{BaSO}_4$ solution is $3.06 \\times 10^{-6}\\text{ S cm}^{-1}$ (after subtracting water conductivity) and $\\Lambda_m^\\circ(\\text{BaSO}_4) = 286\\text{ S cm}^2\\text{mol}^{-1}$. Find $K_{sp}$ of $\\text{BaSO}_4$.",
      "a": "$$S = \\frac{1000\\kappa}{\\Lambda_m^\\circ} = \\frac{1000 \\times 3.06 \\times 10^{-6}}{286} = 1.07 \\times 10^{-5}\\text{ mol L}^{-1}$$<br>$$K_{sp} = S^2 = (1.07 \\times 10^{-5})^2 \\approx \\mathbf{1.14 \\times 10^{-10}}$$",
      "trap": "Always subtract $\\kappa(\\text{water})$ from $\\kappa(\\text{solution})$ when water conductivity is given!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-082",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Practice] Calculate $\\Lambda_m^\\circ(\\text{Al}_2(\\text{SO}_4)_3)$ and $\\Lambda_\\text{eq}^\\circ(\\text{Al}_2(\\text{SO}_4)_3)$ given $\\lambda_m^\\circ(\\text{Al}^{3+}) = 189$ and $\\lambda_m^\\circ(\\text{SO}_4^{2-}) = 160\\text{ S cm}^2\\text{mol}^{-1}$.",
      "a": "• $\\Lambda_m^\\circ = 2(189) + 3(160) = 378 + 480 = \\mathbf{858\\text{ S cm}^2\\text{mol}^{-1}}$.<br>• Total cationic charge $n_f = 2 \\times 3 = 6$, so $\\Lambda_\\text{eq}^\\circ = \\frac{\\Lambda_m^\\circ}{6} = \\frac{858}{6} = \\mathbf{143\\text{ S cm}^2\\text{eq}^{-1}}$.",
      "trap": "Verify: $\\lambda_\\text{eq}^\\circ(\\text{Al}^{3+}) = 189/3 = 63$, $\\lambda_\\text{eq}^\\circ(\\text{SO}_4^{2-}) = 160/2 = 80$, and $63 + 80 = 143$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-083",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Practice] For $0.001\\text{ M}$ $\\text{CH}_3\\text{COOH}$, $\\kappa = 4.95 \\times 10^{-5}\\text{ S cm}^{-1}$ and $\\Lambda_m^\\circ = 390.5\\text{ S cm}^2\\text{mol}^{-1}$. Calculate $\\alpha$ and $K_a$.",
      "a": "• $\\Lambda_m = \\frac{1000 \\times 4.95 \\times 10^{-5}}{0.001} = 49.5\\text{ S cm}^2\\text{mol}^{-1}$.<br>• $\\alpha = \\frac{49.5}{390.5} = 0.1268$.<br>• $K_a = \\frac{c\\alpha^2}{1 - \\alpha} = \\frac{0.001 \\times (0.1268)^2}{0.8732} = \\mathbf{1.84 \\times 10^{-5}}$.",
      "trap": "When $\\alpha > 0.05$, keep $(1 - \\alpha)$ in the denominator—dropping it here would give $1.61 \\times 10^{-5}$ instead of $1.84 \\times 10^{-5}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-084",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Practice] A conductivity cell filled with $0.1\\text{ M KCl}$ ($\\kappa = 1.29\\text{ S m}^{-1}$) has resistance $100\\ \\Omega$. Filled with $0.02\\text{ M KCl}$, its resistance is $520\\ \\Omega$. Find $\\kappa$ and $\\Lambda_m$ of $0.02\\text{ M KCl}$.",
      "a": "• $G^* = R_1\\kappa_1 = 100 \\times 1.29 = 129\\text{ m}^{-1}$.<br>• $\\kappa_2 = G^*/R_2 = 129/520 = \\mathbf{0.248\\text{ S m}^{-1}}$.<br>• $c = 0.02\\text{ mol L}^{-1} = 20\\text{ mol m}^{-3} \\implies \\Lambda_m = 0.248/20 = \\mathbf{0.0124\\text{ S m}^2\\text{mol}^{-1}}$ ($= 124\\text{ S cm}^2\\text{mol}^{-1}$).",
      "trap": "This is NCERT Solved Example 3.4—one of the most frequently adapted templates in JEE Main.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-085",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Practice] Given $\\Lambda_m^\\circ$ (in $\\text{S cm}^2\\text{mol}^{-1}$): $\\text{Ba(OH)}_2 = 523.3$, $\\text{BaCl}_2 = 280.0$, $\\text{NH}_4\\text{Cl} = 129.8$. Find $\\Lambda_m^\\circ(\\text{NH}_4\\text{OH})$.",
      "a": "$$\\Lambda_m^\\circ(\\text{NH}_4\\text{OH}) = \\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) + \\frac{1}{2}\\Lambda_m^\\circ(\\text{Ba(OH)}_2) - \\frac{1}{2}\\Lambda_m^\\circ(\\text{BaCl}_2)$$<br>$$= 129.8 + \\frac{523.3 - 280.0}{2} = 129.8 + 121.65 = \\mathbf{251.45\\text{ S cm}^2\\text{mol}^{-1}}$$",
      "trap": "Watch the factor of $\\frac{1}{2}$! $\\text{Ba(OH)}_2$ has TWO $\\text{OH}^-$ ions while $\\text{NH}_4\\text{OH}$ has ONE.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-086",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Practice] Explain why $\\lambda^\\circ(\\text{Li}^+) < \\lambda^\\circ(\\text{Na}^+) < \\lambda^\\circ(\\text{K}^+) < \\lambda^\\circ(\\text{Rb}^+)$ in aqueous solution, even though $\\text{Li}^+$ has the smallest crystal radius.",
      "a": "Because $\\text{Li}^+$ has the highest charge density ($q/r$), it attracts the largest hydration shell in water. Thus <b>hydrated radius</b> decreases down Group 1 ($\\text{Li}^+ > \\text{Na}^+ > \\text{K}^+ > \\text{Rb}^+$), so ionic mobility and $\\lambda^\\circ$ increase down the group.",
      "trap": "In molten salts (no water!), the trend reverses: smaller $\\text{Li}^+$ moves fastest.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-087",
      "type": "problem",
      "subtopic": "Electrolytic Conductance",
      "q": "[JEE Practice] A $0.05\\text{ M NaOH}$ solution offered $31.6\\ \\Omega$ resistance in a cell with electrode area $3.8\\text{ cm}^2$ and distance $1.4\\text{ cm}$. Calculate $\\Lambda_m$.",
      "a": "• $G^* = 1.4/3.8 = 0.3684\\text{ cm}^{-1}$.<br>• $\\kappa = G^*/R = 0.3684/31.6 = 0.01166\\text{ S cm}^{-1}$.<br>• $\\Lambda_m = \\frac{1000 \\times 0.01166}{0.05} = \\mathbf{233.2\\text{ S cm}^2\\text{mol}^{-1}}$.",
      "trap": "Check: $l$ is distance between plates, $A$ is cross-sectional area; never invert $l/A$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-088",
      "type": "problem",
      "subtopic": "Kohlrausch's Law",
      "q": "[JEE Practice] For a weak electrolyte, show that a plot of $\\frac{1}{\\Lambda_m}$ vs $c\\Lambda_m$ is linear and identify its slope and intercept.",
      "a": "From Ostwald's dilution law $K_a = \\frac{c\\alpha^2}{1-\\alpha}$ with $\\alpha = \\Lambda_m/\\Lambda_m^\\circ$:<br>$$\\frac{1}{\\Lambda_m} = \\frac{1}{\\Lambda_m^\\circ} + \\frac{c\\Lambda_m}{K_a (\\Lambda_m^\\circ)^2}$$<br>• y-intercept $= \\frac{1}{\\Lambda_m^\\circ}$<br>• Slope $= \\frac{1}{K_a (\\Lambda_m^\\circ)^2}$.",
      "trap": "This Kraus–Bray equation allows determining both $\\Lambda_m^\\circ$ and $K_a$ graphically for weak electrolytes.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-089",
      "type": "formula",
      "subtopic": "Faraday's Laws",
      "q": "State Faraday's First and Second Laws of Electrolysis with all standard formulas.",
      "a": "• <b>First Law</b>: $W = Z Q = Z I t = \\frac{E \\cdot I t}{96500} = \\frac{M \\cdot I t}{n F}$, where $E = M/n$ is equivalent mass, $Z = E/F$ is electrochemical equivalent, and $1\\text{ F} = N_A e \\approx 96487 \\approx 96500\\text{ C mol}^{-1}$.<br>• <b>Second Law</b> (cells in series, same $Q$): $\\frac{W_1}{E_1} = \\frac{W_2}{E_2} \\implies \\text{equivalents deposited are equal}$.<br>• With current efficiency $\\eta$: $Q_\\text{eff} = \\eta \\cdot I t$.",
      "trap": "1 Faraday ALWAYS deposits/liberates exactly <b>1 gram-equivalent</b> ($1/n$ mole) of any substance.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-090",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 29 Jan 2024, Shift 1] Electrolysis of $\\text{ZnSO}_4$ solution with $0.015\\text{ A}$ for $15\\text{ min}$ deposits how much Zn in $\\times 10^{-4}\\text{ g}$? ($M_\\text{Zn} = 65.4\\text{ g mol}^{-1}$)",
      "a": "$Q = I t = 0.015 \\times (15 \\times 60) = 13.5\\text{ C}$.<br>$\\text{Zn}^{2+} + 2e^- \\to \\text{Zn}$ ($n = 2$):<br>$$W = \\frac{13.5 \\times 65.4}{2 \\times 96500} = 45.75 \\times 10^{-4}\\text{ g} \\approx \\mathbf{46 \\times 10^{-4}\\text{ g}}$$",
      "trap": "Convert minutes to seconds ($15 \\times 60 = 900\\text{ s}$) before multiplying by current!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-091",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 29 Jan 2024, Shift 2] Electrolysis of $\\text{AuCl}_4^-$ for $10\\text{ min}$ increases cathode mass by $1.314\\text{ g}$ ($M_\\text{Au} = 197$). Find total charge passed in $\\times 10^{-2}\\text{ F}$.",
      "a": "$\\text{AuCl}_4^- + 3e^- \\to \\text{Au} + 4\\text{Cl}^-$ ($n = 3$).<br>$$\\text{Charge (in F)} = n \\times \\frac{W}{M} = 3 \\times \\frac{1.314}{197} = 3 \\times 6.67 \\times 10^{-3} = 0.02\\text{ F} = \\mathbf{2 \\times 10^{-2}\\text{ F}}$$",
      "trap": "Oxidation state of Au in $\\text{AuCl}_4^-$ is $+3$ (not $+1$); time $10\\text{ min}$ is extra information.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-092",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 31 Jan 2024, Shift 1] One Faraday of electricity liberates $x \\times 10^{-1}$ gram-atom of Cu from $\\text{CuSO}_4$. Find $x$.",
      "a": "$\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$: $2\\text{ F}$ deposits $1\\text{ mol}$ (gram-atom) of Cu.<br>So $1\\text{ F}$ deposits $0.5\\text{ gram-atom} = \\mathbf{5 \\times 10^{-1}} \\implies x = 5$.",
      "trap": "'Gram-atom' simply means mole of atoms.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-093",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 1 Feb 2024] Find the charge in Coulombs required to oxidise $1\\text{ mol}$ of $\\text{H}_2\\text{O}$ to $\\text{O}_2$ in $\\times 10^5\\text{ C}$.",
      "a": "$\\text{H}_2\\text{O} \\to \\frac{1}{2}\\text{O}_2 + 2\\text{H}^+ + 2e^-$ ($2\\text{ F}$ per mole of $\\text{H}_2\\text{O}$).<br>$$Q = 2 \\times 96500 = 1.93 \\times 10^5\\text{ C} \\approx \\mathbf{2 \\times 10^5\\text{ C}}$$",
      "trap": "Trap: $1\\text{ mol O}_2$ needs $4\\text{ F}$, but $1\\text{ mol H}_2\\text{O}$ gives only $0.5\\text{ mol O}_2$, needing $2\\text{ F}$!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-094",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 22 Jan 2025, Shift 1] Electrolysis of $\\text{AlCl}_3$ solution for $30\\text{ min}$ using $2\\text{ A}$ deposits what mass of Al? ($M_\\text{Al} = 27\\text{ g mol}^{-1}$, $F = 96500$)",
      "a": "$Q = 2 \\times 30 \\times 60 = 3600\\text{ C}$, $n = 3$ ($\\text{Al}^{3+} + 3e^- \\to \\text{Al}$).<br>$$W = \\frac{3600 \\times 27}{3 \\times 96500} = \\mathbf{0.336\\text{ g}}$$",
      "trap": "Notice $27/3 = 9$, so $3600 \\times 9 / 96500 = 32400/96500 \\approx 0.336\\text{ g}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-095",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 28 Jan 2025, Shift 2] Electrolysis of $600\\text{ mL}$ aqueous NaCl for $5\\text{ min}$ changes the solution pH to $12$. Find the current in Amperes (nearest integer).",
      "a": "At cathode: $2\\text{H}_2\\text{O} + 2e^- \\to \\text{H}_2 + 2\\text{OH}^-$ ($1\\text{ F}$ produces $1\\text{ mol OH}^-$).<br>$\\text{pH} = 12 \\implies [\\text{OH}^-] = 10^{-2}\\text{ M} \\implies n_{\\text{OH}^-} = 10^{-2} \\times 0.6 = 0.006\\text{ mol}$.<br>$$I = \\frac{0.006 \\times 96500}{5 \\times 60} = \\frac{579}{300} = 1.93\\text{ A} \\approx \\mathbf{2\\text{ A}}$$",
      "trap": "1 Faraday produces $1\\text{ mol OH}^-$ (and $0.5\\text{ mol H}_2$, $0.5\\text{ mol Cl}_2$) during aqueous NaCl electrolysis.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-096",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 24 Jan 2026, Shift 1] Electricity is passed through acidic $\\text{Cu}^{2+}$ until all $\\text{Cu}^{2+}$ deposits ($300\\text{ mg Cu}$, $M = 63.54$). Then $600\\text{ mA}$ is passed for $28\\text{ min}$ more. Find total $\\text{O}_2$ evolved at STP (in mL, $V_m = 22.4\\text{ L}$).",
      "a": "At the anode throughout BOTH stages, water is oxidised to $\\text{O}_2$ ($4\\text{ F} \\to 1\\text{ mol O}_2$):<br>• Stage 1: $Q_1 = \\frac{0.300}{63.54} \\times 2 \\times 96500 = 911.2\\text{ C}$.<br>• Stage 2: $Q_2 = 0.600 \\times 28 \\times 60 = 1008.0\\text{ C}$.<br>• Total $Q = 1919.2\\text{ C}$.<br>$$V_{\\text{O}_2} = \\frac{1919.2}{4 \\times 96500} \\times 22400 = \\mathbf{111.4\\text{ mL}} \\approx 111\\text{ mL}$$",
      "trap": "You don't need separate stoichiometry for $\\text{H}_2$ in stage 2—the anode produces $\\text{O}_2$ continuously from total charge $Q_1 + Q_2$!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-097",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Main 23 Jan 2026, Shift 2] $200\\text{ mL}$ of $x \\times 10^{-3}\\text{ M K}_2\\text{Cr}_2\\text{O}_7$ oxidises $750\\text{ mL}$ of $0.6\\text{ M}$ Mohr's salt in acidic medium. Find $x$.",
      "a": "Equivalents of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ ($n_f = 6$) $=$ Equivalents of Mohr's salt ($\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$, $n_f = 1$):<br>$$200 \\times (x \\times 10^{-3}) \\times 6 = 750 \\times 0.6 \\times 1 \\implies 1.2x = 450 \\implies x = \\mathbf{375}$$",
      "trap": "Remember Mohr's salt has $n_f = 1$ (only $\\text{Fe}^{2+}$ is oxidised) and acidic $\\text{K}_2\\text{Cr}_2\\text{O}_7$ has $n_f = 6$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-098",
      "type": "problem",
      "subtopic": "Products of Electrolysis",
      "q": "[JEE Main 22 Jan 2025, Shift 1] Which electrolyte is used to obtain peroxodisulphuric acid ($\\text{H}_2\\text{S}_2\\text{O}_8$) by electrolysis?",
      "a": "<b>Concentrated (high-concentration) aqueous $\\text{H}_2\\text{SO}_4$</b> using Pt electrodes.<br>At anode: $2\\text{SO}_4^{2-} \\to \\text{S}_2\\text{O}_8^{2-} + 2e^-$ (or $2\\text{HSO}_4^- \\to \\text{H}_2\\text{S}_2\\text{O}_8 + 2e^-$).<br>In <i>dilute</i> $\\text{H}_2\\text{SO}_4$, water is oxidised to $\\text{O}_2$ instead.",
      "trap": "Direct NCERT contrast: dil. $\\text{H}_2\\text{SO}_4 \\to \\text{O}_2$ at anode; conc. $\\text{H}_2\\text{SO}_4 \\to \\text{S}_2\\text{O}_8^{2-}$ at anode.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-099",
      "type": "problem",
      "subtopic": "Products of Electrolysis",
      "q": "[JEE Main 29 Jan 2025, Shift 2] In which cases is $\\text{O}_2$ evolved at the anode?<br>(A) aq. $\\text{AgNO}_3$ with Ag electrodes (B) aq. $\\text{AgNO}_3$ with Pt electrodes (C) dil. $\\text{H}_2\\text{SO}_4$ with Pt electrodes (D) conc. $\\text{H}_2\\text{SO}_4$ with Pt electrodes",
      "a": "<b>(B) and (C) only</b>.<br>• (A) Ag is an active electrode: $\\text{Ag} \\to \\text{Ag}^+ + e^-$ dissolves instead of $\\text{O}_2$ evolution.<br>• (B) Pt is inert, $\\text{NO}_3^-$ is not oxidised $\\implies \\text{O}_2$ evolves.<br>• (C) Dilute $\\text{H}_2\\text{SO}_4$/Pt $\\implies \\text{O}_2$ evolves.<br>• (D) Conc. $\\text{H}_2\\text{SO}_4$/Pt $\\implies \\text{S}_2\\text{O}_8^{2-}$ forms.",
      "trap": "Always check BOTH electrode type (inert Pt vs active Ag/Cu) AND concentration!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-100",
      "type": "problem",
      "subtopic": "Products of Electrolysis",
      "q": "[JEE Main 7 Apr 2025, Shift 2] $1\\text{ M}$ aqueous solutions of $\\text{Cu(NO}_3)_2$, $\\text{AgNO}_3$, $\\text{Hg}_2(\\text{NO}_3)_2$, $\\text{Mg(NO}_3)_2$ are electrolysed with inert electrodes ($E^\\circ$: Ag $0.80$, Hg $0.79$, Cu $0.34$, Mg $-2.37\\text{ V}$). Evaluate:<br>I: Deposition sequence on cathode with rising voltage is Ag, Hg, Cu.<br>II: Mg is not deposited; instead $\\text{O}_2$ evolves at the cathode.",
      "a": "<b>Statement I is correct, Statement II is incorrect</b>.<br>• Higher $E^\\circ_\\text{red}$ deposits first at cathode: $\\text{Ag} > \\text{Hg} > \\text{Cu}$.<br>• Mg ($-2.37\\text{ V}$) is not deposited; <b>$\\text{H}_2$</b> (NOT $\\text{O}_2$) evolves at the cathode ($\\text{O}_2$ evolves at the anode!).",
      "trap": "Classic JEE word swap: $\\text{H}_2$ is ALWAYS a cathode product, $\\text{O}_2$ is ALWAYS an anode product.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-101",
      "type": "concept",
      "subtopic": "Products of Electrolysis",
      "q": "[NCERT Exemplar] Why is $\\text{Cl}_2$ evolved at the anode instead of $\\text{O}_2$ during electrolysis of aqueous NaCl, even though $E^\\circ(\\text{O}_2/\\text{H}_2\\text{O}) = +1.23\\text{ V} < E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = +1.36\\text{ V}$?",
      "a": "Oxidation of water to $\\text{O}_2$ is kinetically slow and requires a high <b>overpotential (overvoltage)</b>, making its effective oxidation potential higher than $\\text{Cl}^- \\to \\frac{1}{2}\\text{Cl}_2 + e^-$. Hence $\\text{Cl}_2$ is preferred at the anode (and $\\text{H}_2$ at the cathode, raising solution pH as NaOH forms).",
      "trap": "In <i>very dilute</i> NaCl, $\\text{O}_2$ can still evolve; in concentrated NaCl (brine), $\\text{Cl}_2$ evolves.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-102",
      "type": "concept",
      "subtopic": "Products of Electrolysis",
      "q": "[NCERT Exemplar] Compare the electrolysis products of aqueous $\\text{CuSO}_4$ using (a) Pt electrodes vs (b) Cu electrodes.",
      "a": "• <b>Pt (inert) electrodes</b>: Cathode: Cu deposits; Anode: $\\text{O}_2$ evolves; solution becomes acidic ($\\text{H}_2\\text{SO}_4$ forms, pH drops, blue colour fades).<br>• <b>Cu (active) electrodes</b>: Cathode: Cu deposits; Anode: Cu dissolves ($\\text{Cu} \\to \\text{Cu}^{2+} + 2e^-$); $[\\text{Cu}^{2+}]$ and pH stay constant (basis of electrolytic refining of Cu).",
      "trap": "Active electrodes (Cu, Ag, Ni) oxidise themselves at the anode instead of water or anions.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-103",
      "type": "concept",
      "subtopic": "Products of Electrolysis",
      "q": "[NCERT Exemplar] Does the pH of acidulated water (dil. $\\text{H}_2\\text{SO}_4$) change during electrolysis with Pt electrodes?",
      "a": "In an idealized check where water volume is unchanged, net reaction is $2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$, so $\\text{H}^+$ consumed at cathode equals $\\text{H}^+$ produced at anode $\\implies$ <b>pH remains unchanged</b> (NCERT Exemplar Q42).",
      "trap": "If prolonged electrolysis significantly reduces water volume, $[\\text{H}_2\\text{SO}_4]$ concentrates slightly and pH decreases—follow NCERT Exemplar's standard answer unless volume loss is specified.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-104",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[NCERT Exemplar] How many Faradays are required to obtain $1\\text{ mol}$ of Al from molten $\\text{Al}_2\\text{O}_3$?",
      "a": "<b>$3\\text{ F}$</b>.<br>$\\text{Al}^{3+} + 3e^- \\to \\text{Al}$ requires $3\\text{ mol } e^- = 3\\text{ F}$ per mole of Al (and $6\\text{ F}$ per mole of $\\text{Al}_2\\text{O}_3$).",
      "trap": "Read carefully: '1 mol of Al' = $3\\text{ F}$; '1 mol of $\\text{Al}_2\\text{O}_3$' = $6\\text{ F}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-105",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[NCERT Exemplar] Aqueous $\\text{CuSO}_4$ and aqueous $\\text{AgNO}_3$ are electrolysed in series by $1\\text{ A}$ for $10\\text{ min}$. Will the masses of Cu and Ag deposited be the same?",
      "a": "<b>No</b>. By Faraday's Second Law, equal charge deposits equal <i>equivalents</i>, so $W_\\text{Ag}/W_\\text{Cu} = E_\\text{Ag}/E_\\text{Cu} = 108 / 31.75 \\approx 3.4$. Mass of Ag is much larger because its equivalent mass ($108$) exceeds that of Cu ($63.5/2 = 31.75$).",
      "trap": "Equal charge $\\implies$ equal equivalents, NEVER equal masses or equal moles (unless $n$ is same).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-106",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Practice] How many Faradays are required to reduce $1\\text{ mol}$ of $\\text{Cr}_2\\text{O}_7^{2-}$ to $\\text{Cr}^{3+}$, and $1\\text{ mol}$ of $\\text{MnO}_4^-$ to $\\text{Mn}^{2+}$?",
      "a": "• $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O} \\implies \\mathbf{6\\text{ F}}$.<br>• $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O} \\implies \\mathbf{5\\text{ F}}$.",
      "trap": "In $\\text{Cr}_2\\text{O}_7^{2-}$, there are TWO Cr atoms each going $+6 \\to +3$, so $n = 6$ (not 3).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-107",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Practice] $0.5\\text{ F}$ is passed through molten NaCl. What total volume of gases ($\\text{Cl}_2$ at anode; Na is liquid at cathode) is evolved at STP ($22.4\\text{ L mol}^{-1}$)?",
      "a": "Molten NaCl gives Na(l) at cathode and $\\text{Cl}_2(\\text{g})$ at anode ($2\\text{ F} \\to 1\\text{ mol Cl}_2$).<br>Moles of $\\text{Cl}_2 = 0.5/2 = 0.25\\text{ mol} \\implies V = 0.25 \\times 22.4 = \\mathbf{5.6\\text{ L}}$.",
      "trap": "Contrast: <i>aqueous</i> NaCl gives BOTH $\\text{H}_2$ ($5.6\\text{ L}$) and $\\text{Cl}_2$ ($5.6\\text{ L}$) = $11.2\\text{ L}$ total gas for $0.5\\text{ F}$!",
      "diagramSvg": null
    },
    {
      "id": "chem-08-108",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Practice] A current of $5\\text{ A}$ is passed through $500\\text{ mL}$ of $1\\text{ M CuSO}_4$ for $1930\\text{ s}$ with Pt electrodes. Find the final $[\\text{Cu}^{2+}]$ and $[\\text{H}^+]$ in the solution.",
      "a": "$Q = 5 \\times 1930 = 9650\\text{ C} = 0.1\\text{ F}$.<br>• Cu deposited $= 0.1/2 = 0.05\\text{ mol}$. Initial $\\text{Cu}^{2+} = 0.5\\text{ mol} \\implies$ remaining $= 0.45\\text{ mol}$ in $0.5\\text{ L} \\implies [\\text{Cu}^{2+}] = \\mathbf{0.9\\text{ M}}$.<br>• Anode: $2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$ produces $0.1\\text{ mol H}^+$ in $0.5\\text{ L} \\implies [\\text{H}^+] = \\mathbf{0.2\\text{ M}}$.",
      "trap": "Notice $1\\text{ F}$ produces $1\\text{ mol H}^+$ at the anode when water is oxidised to $\\text{O}_2$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-109",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Practice] How long (in minutes) will a $2\\text{ A}$ current take to plate $1.18\\text{ g}$ of Ni ($M = 59$) from $\\text{Ni(NO}_3)_2$ if the current efficiency is $80\\%$?",
      "a": "Moles of Ni $= 1.18/59 = 0.02\\text{ mol} \\implies Q_\\text{needed} = 2 \\times 0.02 \\times 96500 = 3860\\text{ C}$.<br>With $80\\%$ efficiency: $0.80 \\times 2 \\times t = 3860 \\implies t = 2412.5\\text{ s} = \\mathbf{40.2\\text{ min}}$.",
      "trap": "Lower current efficiency means MORE time (or charge) is needed: divide by $\\eta$, never multiply.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-110",
      "type": "problem",
      "subtopic": "Faraday's Laws",
      "q": "[JEE Practice] Three electrolytic cells containing $\\text{AgNO}_3$, $\\text{CuSO}_4$, and $\\text{FeCl}_3$ are connected in series. What is the molar ratio of Ag : Cu : Fe deposited?",
      "a": "Equal Faradays $Q$ deposit $Q/1 : Q/2 : Q/3$ moles:<br>$$\\text{Ag} : \\text{Cu} : \\text{Fe} = 1 : \\frac{1}{2} : \\frac{1}{3} = \\mathbf{6 : 3 : 2}$$",
      "trap": "Molar ratio is inversely proportional to $n$-factor ($1/n_1 : 1/n_2 : 1/n_3$), whereas equivalent ratio is always $1 : 1 : 1$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-111",
      "type": "concept",
      "subtopic": "Batteries",
      "q": "Summarize the anode, cathode, electrolyte, and key feature of the 4 NCERT commercial batteries (Dry, Mercury, Lead Storage, Ni–Cd).",
      "a": "1. <b>Dry cell (Leclanché)</b>: Anode = Zn; Cathode = C rod + $\\text{MnO}_2$ + C; Electrolyte = $\\text{NH}_4\\text{Cl} + \\text{ZnCl}_2$ paste; $1.5\\text{ V}$ (non-rechargeable).<br>2. <b>Mercury cell</b>: Anode = Zn–Hg amalgam; Cathode = $\\text{HgO} + \\text{C}$; Electrolyte = $\\text{KOH} + \\text{ZnO}$; constant $1.35\\text{ V}$ (hearing aids, watches).<br>3. <b>Lead storage</b>: Anode = Pb; Cathode = $\\text{PbO}_2$ grid; Electrolyte = $38\\%\\text{ H}_2\\text{SO}_4$ (automobiles, inverters).<br>4. <b>Ni–Cd</b>: Anode = Cd; Cathode = $\\text{Ni(OH)}_3$; rechargeable, longer life than lead-acid.",
      "trap": "Memorise this exact NCERT table—JEE Main asks Match-the-Following on batteries almost every year (29 Jan 2025 S2, 31 Jan 2024 S1).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-112",
      "type": "problem",
      "subtopic": "Batteries",
      "q": "[JEE Main 5 Apr 2024, Shift 1] What change in oxidation state of Mn occurs at the cathode of a dry cell (used in clocks/transistors)?",
      "a": "<b>Reduction of Mn from $+4$ to $+3$</b>.<br>Cathode reaction: $\\text{MnO}_2 + \\text{NH}_4^+ + e^- \\to \\text{MnO(OH)} + \\text{NH}_3$.",
      "trap": "Ammonia formed complexes with $\\text{Zn}^{2+}$ to give $[\\text{Zn(NH}_3)_4]^{2+}$, preventing gas pressure buildup inside the sealed dry cell.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-113",
      "type": "problem",
      "subtopic": "Batteries",
      "q": "[JEE Main 31 Jan 2024, Shift 1] Among Fe, Mn, Ni, Cr, Cd, which metals are employed in the battery industry (per NCERT)?",
      "a": "<b>Mn, Ni, and Cd only</b>.<br>Mn ($\\text{MnO}_2$) in dry cells; Ni and Cd in Ni–Cd secondary batteries. Fe and Cr are not used in NCERT battery cells.",
      "trap": "Direct NCERT recall question—do not guess Fe.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-114",
      "type": "problem",
      "subtopic": "Batteries",
      "q": "[NCERT Exemplar] Why does a mercury cell deliver a constant potential ($1.35\\text{ V}$) throughout its life?",
      "a": "Overall reaction: $\\text{Zn(Hg)} + \\text{HgO(s)} \\to \\text{ZnO(s)} + \\text{Hg(l)}$.<br>Because <b>no ions in solution</b> appear in the overall cell reaction, $Q$ does not change as the cell discharges, keeping $E_\\text{cell}$ constant.",
      "trap": "In contrast, dry cell voltage drops with use because $[\\text{NH}_4^+]$ and $[\\text{Zn}^{2+}]$ change.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-115",
      "type": "problem",
      "subtopic": "Batteries",
      "q": "[JEE Main 4 Apr 2025, Shift 1] During <b>charging</b> of a lead storage battery, the oxidation state of Pb changes from $x_1$ to $y_1$ at the anode (Pb plate) and $x_2$ to $y_2$ at the cathode ($\\text{PbO}_2$ plate). Find $x_1, y_1, x_2, y_2$.",
      "a": "During charging, reactions reverse:<br>• At the Pb plate (anode on discharge): $\\text{PbSO}_4(\\text{s}) + 2e^- \\to \\text{Pb(s)} + \\text{SO}_4^{2-}$ ($\\mathbf{+2 \\to 0}$).<br>• At the $\\text{PbO}_2$ plate (cathode on discharge): $\\text{PbSO}_4(\\text{s}) + 2\\text{H}_2\\text{O} \\to \\text{PbO}_2(\\text{s}) + \\text{SO}_4^{2-} + 4\\text{H}^+ + 2e^-$ ($\\mathbf{+2 \\to +4}$).<br>So $(x_1, y_1, x_2, y_2) = \\mathbf{(+2, 0, +2, +4)}$.",
      "trap": "During <i>discharging</i>, both plates convert to $\\text{PbSO}_4$ ($0 \\to +2$ and $+4 \\to +2$); during <i>charging</i>, $\\text{PbSO}_4$ disproportionates back to Pb ($0$) and $\\text{PbO}_2$ ($+4$).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-116",
      "type": "problem",
      "subtopic": "Batteries",
      "q": "[NCERT Exemplar] Write the overall discharge reaction of a lead storage battery. How does the density of the electrolyte change during discharge?",
      "a": "Overall discharge: $\\text{Pb(s)} + \\text{PbO}_2(\\text{s}) + 2\\text{H}_2\\text{SO}_4(\\text{aq}) \\to 2\\text{PbSO}_4(\\text{s}) + 2\\text{H}_2\\text{O(l)}$.<br>Electrolyte density <b>decreases</b> during discharge because $\\text{H}_2\\text{SO}_4$ is consumed and water is formed.",
      "trap": "During charging, $\\text{H}_2\\text{SO}_4$ is regenerated so electrolyte density increases back to $\\sim 1.30\\text{ g cm}^{-3}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-117",
      "type": "problem",
      "subtopic": "Batteries",
      "q": "[JEE Main 29 Jan 2025, Shift 2] Match applications to batteries: (A) Transistors, (B) Hearing aids, (C) Inverters, (D) Apollo spacecraft.",
      "a": "• <b>Transistors</b> $\\to$ Dry cell (Anode: Zn; Cathode: Carbon + $\\text{MnO}_2$)<br>• <b>Hearing aids</b> $\\to$ Mercury cell (Anode: Zn/Hg; Cathode: $\\text{HgO} + \\text{C}$)<br>• <b>Inverters</b> $\\to$ Lead storage battery (Anode: Pb; Cathode: $\\text{Pb/PbO}_2$)<br>• <b>Apollo spacecraft</b> $\\to$ $\\text{H}_2$–$\\text{O}_2$ fuel cell.",
      "trap": "Water vapour produced by the Apollo $\\text{H}_2$–$\\text{O}_2$ fuel cell was condensed and used as drinking water for astronauts (NCERT fact).",
      "diagramSvg": null
    },
    {
      "id": "chem-08-118",
      "type": "concept",
      "subtopic": "Fuel Cells",
      "q": "[NCERT Exemplar] Write the electrode reactions of the $\\text{H}_2$–$\\text{O}_2$ alkaline fuel cell and state its thermodynamic efficiency formula.",
      "a": "• Anode: $2\\text{H}_2(\\text{g}) + 4\\text{OH}^-(\\text{aq}) \\to 4\\text{H}_2\\text{O(l)} + 4e^-$<br>• Cathode: $\\text{O}_2(\\text{g}) + 2\\text{H}_2\\text{O(l)} + 4e^- \\to 4\\text{OH}^-(\\text{aq})$<br>• Overall: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O(l)}$<br>• Thermodynamic efficiency: $\\eta = \\frac{\\Delta G}{\\Delta H} \\times 100\\%$ (practical efficiency $\\sim 70\\%$ vs $\\sim 40\\%$ for thermal plants).<br>• Advantage: runs continuously as long as reactants are supplied; pollution-free.",
      "trap": "Catalysts like finely divided Pt or Pd are incorporated into porous carbon electrodes to speed up the electrode reactions.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-119",
      "type": "problem",
      "subtopic": "Fuel Cells",
      "q": "[JEE Main 3 Apr 2025, Shift 2] A methanol–air fuel cell has $E^\\circ_\\text{cell} = 1.21\\text{ V}$ and $E^\\circ(\\text{O}_2/\\text{H}_2\\text{O}) = 1.229\\text{ V}$. Calculate $E^\\circ(\\text{CO}_2/\\text{CH}_3\\text{OH})$ in mV.",
      "a": "Methanol is oxidised at the anode and $\\text{O}_2$ is reduced at the cathode:<br>$$E^\\circ_\\text{cell} = E^\\circ_{\\text{O}_2/\\text{H}_2\\text{O}} - E^\\circ_{\\text{CO}_2/\\text{CH}_3\\text{OH}}$$<br>$$1.21 = 1.229 - E^\\circ_{\\text{CO}_2/\\text{CH}_3\\text{OH}} \\implies E^\\circ_{\\text{CO}_2/\\text{CH}_3\\text{OH}} = 0.019\\text{ V} = \\mathbf{19\\text{ mV}}$$",
      "trap": "Fuel is ALWAYS oxidised at the anode and $\\text{O}_2$ is ALWAYS reduced at the cathode.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-120",
      "type": "problem",
      "subtopic": "Fuel Cells",
      "q": "[JEE Main 2 Apr 2026, Shift 2] A methanol fuel cell ($\\text{CO}_2 + 6\\text{H}^+ + 6e^- \\to \\text{CH}_3\\text{OH} + \\text{H}_2\\text{O}$, $E^\\circ = 0.02\\text{ V}$; $\\frac{1}{2}\\text{O}_2 + 2\\text{H}^+ + 2e^- \\to \\text{H}_2\\text{O}$, $E^\\circ = 1.23\\text{ V}$) operates at $80\\%$ efficiency. Electrical work from $1\\text{ mol CH}_3\\text{OH}$ compresses an ideal gas against $1\\text{ kPa}$. Find $\\Delta V$ in $\\text{m}^3$.",
      "a": "• $E^\\circ_\\text{cell} = 1.23 - 0.02 = 1.21\\text{ V}$, $n = 6$ per mole of $\\text{CH}_3\\text{OH}$.<br>• $w_\\text{avail} = 0.80 \\times nFE^\\circ_\\text{cell} = 0.80 \\times 6 \\times 96500 \\times 1.21 = 560472\\text{ J}$.<br>• $w = P\\Delta V \\implies \\Delta V = \\frac{560472\\text{ J}}{1000\\text{ Pa}} = 560.5\\text{ m}^3 \\approx \\mathbf{560\\text{ m}^3}$.",
      "trap": "Cross-chapter thermodynamics + electrochemistry link: $1\\text{ J} = 1\\text{ Pa m}^3$, so dividing J by Pa gives $\\text{m}^3$ directly.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-121",
      "type": "problem",
      "subtopic": "Corrosion",
      "q": "[JEE Main 27 Jan 2024, Shift 2] Identify the INCORRECT statement about rusting of iron:<br>(A) Coating iron with tin prevents rusting even if tin peels off.<br>(B) Above pH 9–10, rusting does not occur.<br>(C) Dissolved $\\text{SO}_2, \\text{NO}_2$ catalyse rusting.<br>(D) Rusting sets up an electrochemical cell on the iron surface.",
      "a": "<b>(A) is incorrect</b>.<br>$E^\\circ(\\text{Sn}^{2+}/\\text{Sn}) = -0.14\\text{ V} > E^\\circ(\\text{Fe}^{2+}/\\text{Fe}) = -0.44\\text{ V}$. Once tin peels off, iron is more reactive, acts as the <b>anode</b>, and rusts even faster! (In contrast, <b>zinc/galvanisation</b> protects iron sacrificially even when scratched because $E^\\circ_\\text{Zn} = -0.76\\text{ V} < E^\\circ_\\text{Fe}$.)",
      "trap": "Sacrificial protection works ONLY with a metal MORE reactive (lower $E^\\circ_\\text{red}$) than iron, such as Mg or Zn—never Sn or Cu.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-122",
      "type": "problem",
      "subtopic": "Corrosion",
      "q": "[JEE Main 22 Jan 2025, Shift 2] Evaluate:<br>Statement I: Corrosion is an electrochemical phenomenon in which pure metal acts as anode and impure metal as cathode.<br>Statement II: Rate of corrosion is more in alkaline medium than in acidic medium.",
      "a": "<b>Statement I is true, Statement II is false</b>.<br>Rusting requires $\\text{H}^+$ ions at the cathode ($\\text{O}_2 + 4\\text{H}^+ + 4e^- \\to 2\\text{H}_2\\text{O}$), so corrosion is <b>faster in acidic medium</b> and inhibited in alkaline medium ($\\text{pH} > 9$–$10$).",
      "trap": "Acidic rainwater ($\\text{CO}_2, \\text{SO}_2, \\text{NO}_2$) supplies $\\text{H}^+$, accelerating rusting.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-123",
      "type": "concept",
      "subtopic": "Corrosion",
      "q": "Write the NCERT electrochemical half-reactions and overall reaction for the rusting of iron.",
      "a": "• <b>Anode</b>: $2\\text{Fe(s)} \\to 2\\text{Fe}^{2+} + 4e^-$ ($E^\\circ = -0.44\\text{ V}$)<br>• <b>Cathode</b>: $\\text{O}_2(\\text{g}) + 4\\text{H}^+(\\text{aq}) + 4e^- \\to 2\\text{H}_2\\text{O(l)}$ ($E^\\circ = +1.23\\text{ V}$)<br>• <b>Overall</b>: $2\\text{Fe} + \\text{O}_2 + 4\\text{H}^+ \\to 2\\text{Fe}^{2+} + 2\\text{H}_2\\text{O}$ ($E^\\circ_\\text{cell} = +1.67\\text{ V}$).<br>Atmospheric $\\text{O}_2$ then oxidises $\\text{Fe}^{2+}$ to hydrated ferric oxide (rust): $\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}$.",
      "trap": "Remember $E^\\circ_\\text{cell} = +1.67\\text{ V}$ for rusting—a direct NCERT numerical value.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-124",
      "type": "problem",
      "subtopic": "Fuel Cells",
      "q": "[JEE Practice] For an $\\text{H}_2$–$\\text{O}_2$ fuel cell, $\\Delta H^\\circ = -286\\text{ kJ mol}^{-1}$ and $\\Delta G^\\circ = -237\\text{ kJ mol}^{-1}$ for forming $1\\text{ mol H}_2\\text{O(l)}$. Find its theoretical efficiency and standard EMF.",
      "a": "• Efficiency $\\eta = \\frac{-237}{-286} \\times 100\\% = \\mathbf{82.9\\%}$.<br>• $n = 2$ per mole of $\\text{H}_2\\text{O}$, so $E^\\circ = \\frac{237000}{2 \\times 96500} = \\mathbf{1.228\\text{ V}} \\approx 1.23\\text{ V}$.",
      "trap": "Note $n = 2$ for $\\text{H}_2 + \\frac{1}{2}\\text{O}_2 \\to \\text{H}_2\\text{O}$ and $n = 4$ for $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$.",
      "diagramSvg": null
    },
    {
      "id": "chem-08-125",
      "type": "problem",
      "subtopic": "Batteries",
      "q": "[JEE Practice] A lead storage battery delivers $10\\text{ A}$ for $965\\text{ s}$. How many grams of $\\text{H}_2\\text{SO}_4$ ($M = 98$) are consumed?",
      "a": "In $\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\xrightarrow{2e^-} 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}$, $2\\text{ F}$ consumes $2\\text{ mol H}_2\\text{SO}_4$ ($1\\text{ mol H}_2\\text{SO}_4$ per Faraday).<br>$Q = 10 \\times 965 = 9650\\text{ C} = 0.1\\text{ F} \\implies 0.1\\text{ mol H}_2\\text{SO}_4 = \\mathbf{9.8\\text{ g}}$.",
      "trap": "Great shortcut: in a lead storage battery, <b>1 F consumes 1 mol $\\text{H}_2\\text{SO}_4$</b> and produces $1\\text{ mol PbSO}_4$ (total across both plates).",
      "diagramSvg": null
    }
  ]
});
