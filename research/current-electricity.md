# Research Notes — Current Electricity (`phy-19`, NTA Physics Unit 12)

> **Priority Rank:** #7 Overall JEE Main Unit (~1.6 Q/paper across 58 shifts in 2024–2026; 61 verified PYQs across 2024–2026)  
> **App Chapter ID:** `phy-19`  
> **Target Card Count:** 115 verified cards (Big unit, ≥50% JEE-style problems & shift-tagged PYQs)

---

## 1. Primary Sources Opened & Verified
1. **Competishun — JEE Main Current Electricity PYQs (2024, 2025 & 2026, 61 Shift Questions):**  
   `https://competishun.com/jee-main-current-electricity-pyq-2024-2025-2026/`
2. **LearnCBSE — NCERT Exemplar Class 12 Physics Chapter 3 (Current Electricity):**  
   `https://www.learncbse.in/ncert-exemplar-problems-class-12-physics-current-electricity/`

---

## 2. Official NTA JEE Main 2027 Syllabus Scope & Exclusions
- **Included (Unit 12 + Experimental Skills):** Electric current, drift velocity, mobility and their relation with electric current; Ohm's law, electrical resistance, $V$-$I$ characteristics of ohmic and non-ohmic conductors, electrical energy and power, electrical resistivity and conductivity, temperature dependence of resistance; internal resistance, potential difference and emf of a cell, combination of cells in series and parallel; Kirchhoff's laws and their applications; Wheatstone bridge, Metre Bridge; Moving-coil galvanometer conversion to ammeter & voltmeter, galvanometer resistance by half-deflection method & figure of merit (Experimental Skills).
- **Removed / Trimmed by NTA (Post-2024):** Carbon resistor colour codes (excluded completely). *Note:* Although Potentiometer was trimmed from the 2024 NCERT/NTA syllabus text, NTA still asked terminal-voltage balance-ratio questions on 4 Apr 2024 S1, 22 Jan 2025 S1, and 28 Jan 2026 S1 — we flag this explicitly and cover the terminal-voltage ratio principle cleanly.

---

## 3. Most-Asked Concepts in 2024–2026 JEE Main (With Verified Shifts)
1. **Galvanometer Conversion (Ammeter Shunt & Voltmeter Series) & MCG Sensitivity (~11 PYQs):**
   - Shunt $S = \frac{I_g G}{I - I_g}$: 29 Jan 2024 S1 (two Qs: $25\to 5$ div with $24\,\Omega \implies G=96\,\Omega$; $10\,\Omega, 3\text{ mA}\to 8\text{ A} \implies 3.75\text{ m}\Omega$), 1 Feb 2024 S2 (5% current $\implies R_A = G/20$, NTA bonus), 9 Apr 2024 S1 ($200\,\Omega, 20\,\mu\text{A}\to 20\text{ mA} \implies 0.20\,\Omega$), 23 Jan 2025 S2 ($30\,\Omega, 20\text{ mA}\to 3\text{ A} \implies 30/149\,\Omega$), 3 Apr 2025 S1 ($240\,\Omega \parallel 10\,\Omega$ in series with $150.4\,\Omega \implies 5\text{ mA}$), 24 Jan 2026 S2 ($100\,\Omega, 1\text{ mA}\to 5\text{ mA} \implies 25\,\Omega$).
   - Voltmeter series $R_s = \frac{V}{I_g} - G$ & range extension: 1 Feb 2024 S1 ($50\,\Omega, 5\text{ mA}\to 100\text{ V} \implies 19950\,\Omega$), 4 Apr 2026 S2 ($20\text{ V}\to 30\text{ V}$ on $x\,\Omega \implies +x/2$ in series), 6 Apr 2026 S2 (combined shunt $2\,\Omega$ for $500\text{ mA}$ & series $470\,\Omega$ for $10\text{ V} \implies G = 50\,\Omega$).
   - Non-ideal voltmeter loading: 30 Jan 2024 S2 ($100\,\Omega, 200\,\Omega, 4\text{ V}$, reads $1\text{ V} \implies R_v=200\,\Omega$), 24 Jan 2026 S1 ($100\,\Omega, 100\,\Omega, 9\text{ V}$, $R_v=400\,\Omega \implies 4\text{ V}$).
   - MCG sensitivity & half-deflection lab: 5 Apr 2024 S1 ($1/\theta$ vs $R$ slope $K/E = 1/4$ with $E=2\text{ V} \implies K=0.5\text{ A/div}$), 23 Jan 2025 S1 (torsional constant $[ML^2T^{-2}]$, doubling $N$ leaves voltage sensitivity unchanged), 2 Apr 2025 S2 (ratio $N_1 B_1 A_1 / R_1$ vs $N_2 B_2 A_2 / R_2 = 1:1$).
2. **Metre Bridge & Wheatstone Bridge (~8 PYQs):**
   - 27 Jan 2024 S1 (4.5 Ω, 60 cm $\implies R=3\,\Omega, \rho = 66\times 10^{-7}\,\Omega\cdot\text{m}$), 27 Jan 2024 S2 (doubling length leaves resistivity $S_1$ unchanged), 31 Jan 2024 S2 (doubling wire resistance/cm leaves 40 cm null point unchanged), 1 Feb 2024 S2 (2 Ω & $X$ at 40 cm $\to$ shunted with 2 Ω shifts by 22.5 cm), 6 Apr 2024 S1 (bridge balance $X = 6\,\Omega$), 22 Jan 2026 S1 (40 cm $\to$ 50 cm on shunting $R_2$ with 16 Ω $\implies R_2=8\,\Omega, R_1=16/3\,\Omega$), 24 Jan 2026 S1 (2 Ω & 3 Ω, +22.5 cm shift $\implies X=2\,\Omega$), 24 Jan 2026 S2 (2 Ω & 3 Ω, +10 cm shift $\implies x=6\,\Omega$).
3. **Resistance, Wire Stretching & Symmetric Resistor Networks (~10 PYQs):**
   - 27 Jan 2024 S1 (5 equal parts in parallel $\implies R/25$), 6 Apr 2024 S1 (stretched to $r/2 \implies 16R$), 4 Apr 2024 S1 (resistor cube 6 V across face/body diagonal $\implies 1\text{ V}$ on edge $ef$), 24 Jan 2025 S1 (9 Ω wire bent into equilateral triangle $\implies 2\,\Omega$), 28 Jan 2025 S1 (triangle edge $2R/9$ vs square edge $3R/16 \implies 32/27$), 3 Apr 2025 S1 (25 m wire circle diameter $2.5\,\Omega$, NTA bonus), 7 Apr 2025 S1 (tetrahedron/triangular pyramid of wire $R \implies R/12$), 24 Jan 2026 S2 (hexagon + 6 spokes across opposite corners $\implies 4r/5$).
4. **Cells, Internal Resistance, Series/Parallel Grouping & Maximum Power (~9 PYQs):**
   - 30 Jan 2024 S1 (opposing cells 8 V/2 Ω & 2 V/4 Ω $\implies V_2 = 2 + 1(4) = 6\text{ V}$), 1 Feb 2024 S1 (8 identical cells in loop $\implies$ voltmeter reads 0 V), 8 Apr 2024 S1 (3 V, 1 Ω across $4\parallel 4\,\Omega \implies 2\text{ V}$), 22 Jan 2025 S1 (parallel cells $E_{\text{eq}}$ lies *between* $E_1, E_2$; $r_{\text{eq}} < \min(r_1, r_2)$), 3 Apr 2025 S2 (1 V/2 Ω & 2 V/1 Ω in series vs parallel across 6 Ω $\implies I_1/I_2 = 4/3$), 21 Jan 2026 S2 (max power transfer $R = r$), 28 Jan 2026 S1 (series = parallel current across 6 Ω $\implies r = 6\,\Omega$), 5 Apr 2026 S2 ($0.25\text{ A}$ at $5\,\Omega$, $0.5\text{ A}$ at $2\,\Omega \implies r=1\,\Omega$), 6 Apr 2026 S2 (reversing one parallel cell $\implies 3/5\text{ A}$).
5. **Charge Integration, Drift Velocity & Mobility (~4 PYQs):**
   - 29 Jan 2024 S1 ($I=20+3t$, 0 to 20 s $\implies 1000\text{ C}$), 1 Feb 2024 S1 ($I=3t^2+4t^3$, 1 to 2 s $\implies 22\text{ C}$), 4 Apr 2025 S1 ($I=0.02t+0.01$, 1 to 2 s $\implies 0.04\text{ C}$), 22 Jan 2026 S2 ($L=2\text{ m}, A=0.2\text{ mm}^2, I=1.6\text{ A}, V=2\text{ V}, n=5\times 10^{28}\text{ m}^{-3} \implies \mu = 1\times 10^{-3}\text{ m}^2/\text{V}\cdot\text{s}$).
6. **Temperature Dependence of Resistance (~4 PYQs):**
   - 30 Jan 2024 S1 (toaster $60\,\Omega$ at $27^\circ\text{C} \to 80\,\Omega$, $\alpha=2\times 10^{-4} \implies 1694^\circ\text{C}$), 1 Feb 2024 S2 (semiconductor cooled at $2^\circ\text{C/s}$ for 10 s), 4 Apr 2024 S1 (Pt thermometer $8\,\Omega$ at $0^\circ\text{C}$, $10\,\Omega$ at $100^\circ\text{C} \implies 16\,\Omega$ at $400^\circ\text{C}$), 8 Apr 2024 S1 ($10, 10.2, 10.95\,\Omega \implies 475^\circ\text{C} = 748\text{ K}$), 22 Jan 2025 S1 (standard resistors use manganin/constantan — nearly flat $\rho$-$T$ curve).
7. **Electrical Power, Bulbs & Energy (~5 PYQs):**
   - 30 Jan 2024 S2 (cut in 2 halves in parallel $\implies 4W$), 31 Jan 2024 S2 (current drops 20% $\implies$ illumination drops 36%), 2 Apr 2025 S1 ($4.2\text{ V}, 5800\text{ mAh} \implies 87.7\text{ kJ}$), 4 Apr 2025 S2 ($n$ identical bulbs of power $p$ in series $\implies p/n$), 2 Apr 2026 S2 ($200\text{ V}, 100\text{ W}$ bulb has $R=400\,\Omega$ across $400\,\Omega$ in divider $\implies 50\text{ V}$).

---

## 4. Common Traps & NCERT Exemplar Insights
- **Surface charges guide current around bends:** In a circular wire, the agent changing the direction of $\vec{j}$ is the **electric field of charges accumulated on the wire surface** (NCERT Exemplar Q1).
- **Momentum is NOT conserved at a junction:** Surface charges at a junction exert electric forces that change electron momentum direction; KCL reflects **charge conservation** and no charge accumulation (NCERT Exemplar Q7, Q12).
- **Stretching vs. cutting:** Stretching at constant volume gives $R \propto L^2 \propto 1/A^2 \propto 1/r^4$! Cutting into $n$ pieces and paralleling gives $R/n^2$.
- **Charging vs. discharging cell:** Discharging cell has $V = E - Ir < E$; **charging** cell (current forced into $+$ terminal) has $V = E + Ir > E$!
- **Metre Bridge accuracy:** Minimize fractional error by choosing known resistance $S \approx R$ so null point $\ell \approx 50\text{ cm}$ (NCERT Exemplar Q3).
- **Doubling MCG turns $N$:** Current sensitivity $S_I = NBA/k$ doubles, but coil resistance $R$ also doubles $\implies$ **voltage sensitivity $S_V = NBA/(kR)$ remains UNCHANGED**!
- **Two NTA 2024–2025 Bonus Questions:** 1 Feb 2024 S2 (5% current through $G$ gives $R_A = G/20$, not in options) and 3 Apr 2025 S1 (25 m wire bent into circle gives $2.5\,\Omega$, not in options) — verify exact formulas!
