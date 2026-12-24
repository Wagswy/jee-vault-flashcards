# Semiconductors & Electronic Devices (`phy-30`) — JEE Main 2027 Deep Research

## 1. Syllabus Scope & NTA Removals (JEE Main 2024–2027)
- **Official NTA Unit**: Unit 19 — Electronic Devices (mapped to `phy-30`: *Semiconductors, Logic Gates & Experimental Skills* in JEE Vault).
- **In-Scope Topics**:
  1. Energy bands in conductors, semiconductors, and insulators; intrinsic and extrinsic (n-type, p-type) semiconductors; mass-action law $n_e n_h = n_i^2$; conductivity & temperature dependence.
  2. p–n junction formation (diffusion, drift, depletion layer, barrier potential); forward and reverse bias $I$–$V$ characteristics; ideal vs. practical diode circuits.
  3. Half-wave and full-wave (center-tap & bridge) rectifiers, ripple frequency, capacitor-input filters.
  4. Zener diode as a voltage regulator (breakdown mechanisms: Zener vs. avalanche, series resistor $R_s$, load & Zener current limits).
  5. Special-purpose p–n junction diodes: Photodiode, Light Emitting Diode (LED), Solar Cell (operating bias, $I$–$V$ quadrants, band-gap wavelength relation $E_g = hc/\lambda$).
  6. Digital electronics: Logic gates (OR, AND, NOT, NAND, NOR, XOR, XNOR), truth tables, universal gates (NAND/NOR), De Morgan's laws, Boolean algebra simplification, waveform & diode/LED logic circuits.
  7. Experimental skills tied to Electronics (NCERT Lab Manual): $I$–$V$ characteristics of p–n junction diode (forward & reverse) and Zener diode (determining breakdown voltage $V_Z$).
- **REMOVED Topics (Excluded per NTA JEE Main 2024–2027 Syllabus)**:
  - **Junction Transistors (BJT: NPN/PNP), transistor action, characteristics, transistor as an amplifier (CE configuration) and oscillator**. Note: NCERT Exemplar Ch. 14 questions 14.10–14.12, 14.21–14.22, 14.25, 14.27, 14.32, 14.34, 14.39–14.40 cover transistors and are strictly excluded.

## 2. Exam Weightage & 2024–2026 PYQ Analysis
- **Frequency**: Canvas Classes tracks **188 JEE Main shift PYQs (2019–2026)** — 22 in 2024, 18 in 2025, and 20 in 2026 (~1–2 questions per shift; 90% MCQ, 10% Section B numerical).
- **Competishun 2024–2026 Verified Shift Archive**: **35 PYQs** (11 in 2024, 17 in 2025, 7 in Jan 2026).
- **High-Yield Sub-Topic Distribution** (Canvas Classes & Competishun):
  1. **Combination of Logic Gates & Boolean Algebra (~27–40%)**: Universal gate realization (4 NOR $\to$ NAND), De Morgan's laws, simplifying multi-gate circuits, truth table matching, waveform outputs.
  2. **Diode Circuits & Biasing (~20–25%)**: Identifying forward vs. reverse biased branches, equivalent resistance with ideal/practical diodes ($0.7\text{ V}$ Si drop), steady-state RC + diode circuits.
  3. **Zener Diode Voltage Regulator (~15%)**: Finding $I_Z$, $I_L$, $R_s$, $R_L$, power dissipation $P_Z = V_Z I_Z$, and checking whether Zener is actually in breakdown ($V_{\text{open}} \ge V_Z$).
  4. **Special Diodes — LED, Photodiode, Solar Cell (~15–20%)**: Band gap $E_g = 1240/\lambda(\text{nm})$ eV, reverse-biased photodiode detection condition $h\nu > E_g$, GaAs ($1.42\text{ eV} \to 875\text{ nm}$ IR) vs. GaAsP ($1.9\text{ eV} \to 654\text{ nm}$ red), solar cell 4th quadrant & zero external bias.
  5. **Intrinsic/Extrinsic Semiconductors & Rectifiers (~10%)**: $n_e n_h = n_i^2$, $\sigma = e(n_e \mu_e + n_h \mu_h)$, temperature dependence of resistivity, rectifier ripple frequency ($f$ for HWR, $2f$ for FWR) and peak voltage $V_m$.

## 3. Verified 2024–2026 JEE Main Shift PYQs (Cross-Checked in Python)
- **Diode Biasing & Circuits**:
  - *27 Jan 2024 S1*: Reverse-bias identification ($p$ at $+2\text{ V}$, $n$ at $+4\text{ V} \implies V_p < V_n$).
  - *4 Apr 2024 S1*: $-6\text{ V}$ to $-8\text{ V}$ network; $5\,\Omega$ branch reverse-biased, $15\,\Omega \parallel 10\,\Omega = 6\,\Omega$.
  - *22 Jan 2025 S1*: Forward-bias identification among four biased diode circuits.
  - *23 Jan 2025 S1*: $6\text{ V}$ source, $4\,\Omega$ series + $(4\,\Omega \parallel 4\,\Omega) = 6\,\Omega \implies I = 1\text{ A}$, $V_{CD} = 4\text{ V}$, $V_{AB} = 2\text{ V}$.
  - *23 Jan 2025 S2*: $5\text{ V}$ source with two forward-biased $20\,\Omega$ branches in parallel ($10\,\Omega$) $\implies I = 0.5\text{ A}$.
  - *28 Jan 2025 S2*: Half-wave rectifier diode orientation giving negative half-cycle humps.
  - *21 Jan 2026 S2*: Steady-state RC + diodes with $2.5\text{ V}$ source ($R_{\text{eff}} = 1 + 4 = 5\,\Omega \implies I = 0.5\text{ A}$, $V_C = 2\text{ V}$, $Q = 10\,\mu\text{C}$ for $C = 5\,\mu\text{F}$).
  - *28 Jan 2026 S1*: $12\text{ V}$ source, $0.3\text{ k}\Omega$ series resistor, two identical parallel Si diodes ($V_D = 0.7\text{ V}$) $\implies I_{\text{total}} = 11.3/0.3 = 37.67\text{ mA}$, $I_{D1} = 18.83\text{ mA}$.
- **Zener Diode Regulators**:
  - *29 Jan 2024*: $V_{in}=10\text{ V}, R_s=1\text{ k}\Omega, V_Z=3\text{ V}, R_L=2\text{ k}\Omega \implies I_s=7\text{ mA}, I_L=1.5\text{ mA}, I_Z=5.5\text{ mA}$.
  - *30 Jan 2024 S1*: $V_{in}=20\text{ V}, R_s=200\,\Omega, V_Z=10\text{ V}, R_L=500\,\Omega \implies I_s=50\text{ mA}, I_L=20\text{ mA}, I_Z=30\text{ mA}$.
  - *2 Apr 2025 S1*: $V_{in}=25\text{ V}, R_s=400\,\Omega, V_Z=5\text{ V}, I_Z=4I_L \implies I_s=50\text{ mA}, I_L=10\text{ mA}, R_L=500\,\Omega$.
  - *7 Apr 2025 S1*: $V_{in}=12\text{ V}, R_s=100\,\Omega, R_L=400\,\Omega, V_Z=4\text{ V}$ (open-circuit voltage $= 12\times 400/500 = 9.6\text{ V} > 4\text{ V}$, so Zener conducts and clamps at $4\text{ V}$, $I_L = 10\text{ mA}$).
  - *23 Jan 2026 S1*: $V_{in}=25\text{ V}, V_Z=5\text{ V}, I_L=5\text{ mA}, I_{Z,\max}=20\text{ mA} \implies R_{s,\min} = (25-5)/(25\text{ mA}) = 800\,\Omega$.
- **Special Diodes & Band Gaps**:
  - *9 Apr 2024 S1*: GaAs LED with $E_g = 1.42\text{ eV} \implies \lambda = hc/E_g \approx 875\text{ nm}$ (infrared).
  - *24 Jan 2025 S1*: Solar cell has large junction area & zero external bias; LED is heavily doped & forward biased.
  - *4 Apr 2025 S2*: n-type semiconductor — pentavalent dopant, holes are minority carriers generated thermally (not donated), $n_e n_h = n_i^2$.
- **Logic Gates & Boolean Algebra**:
  - *27 Jan 2024 S2 & 29 Jan 2025 S2*: $A\bar{B} + \bar{A}B = A \oplus B$ (XOR).
  - *29 Jan 2024 S2*: $AB + \bar{A}B = B$.
  - *5 Apr 2024 S1*: Bulb glows when terminals are at $(1,0)$ or $(0,1)$: $A=1, B=0, C=0, D=0$.
  - *6 Apr 2024 S1*: $\bar{A} + (A + B) = 1$ vs. $\bar{A} + AB = \bar{A} + B$ (absorption identity).
  - *8 Apr 2024 S1*: $(A + \bar{B})(\bar{A}B) = 0$.
  - *22 Jan 2025 S2*: XNOR via NOR of $A\bar{B}$ and $\bar{A}B$.
  - *24 Jan 2025 S2*: $\overline{X+Y}$ (NOR gate, output LOW for $01, 10, 11$).
  - *28 Jan 2025 S1*: $\overline{A\bar{B} + AB} = \bar{A}$.
  - *29 Jan 2025 S1*: $\overline{\overline{AB}\cdot\overline{A+B}} = A + B$ (OR gate).
  - *2 Apr 2025 S2*: Feedback/combinational gate check with $A=B=1 \implies P=0, Q=0$.
  - *3 Apr 2025 S1 & S2*: $A(A+B) = A$ (absorption law).
  - *21 Jan 2026 S1*: 4 NOR gates configured as a NAND gate.
  - *23 Jan 2026 S2*: $\overline{n\cdot(n+m)} = \bar{n}$.
- **Disputed / Bonus Official Keys (Excluded from PYQ Tagging)**:
  - *1 Feb 2024 S1*: Zener $R_s$ range ($429\text{–}600\,\Omega$) not present in choices (NTA awarded bonus).
  - *22 Jan 2026 S1*: LED logic circuit — rigorous evaluation gives `0011`, conflicting with published key `1101`.

## 4. Common Traps, NCERT Exceptions & Cross-Checks
1. **Voltmeter cannot measure barrier potential $V_0$**: Across an unbiased p–n junction, contact potentials at the metal-semiconductor leads cancel $V_0$, and no steady current can flow in a closed loop without an external energy source (NCERT Exemplar 14.19).
2. **Zener Open-Circuit Check**: Always compute the unloaded/divider voltage $V_{\text{th}} = V_{in}\frac{R_L}{R_s + R_L}$ FIRST! If $V_{\text{th}} < V_Z$, the Zener diode does **NOT** break down ($I_Z = 0$) and $V_{\text{out}} = V_{\text{th}}$.
3. **Why Photodiodes Operate in Reverse Bias**: Fractional change in minority-carrier reverse saturation current ($\Delta I/I$) upon illumination is vastly larger and easier to measure than the tiny fractional change in large forward majority current.
4. **Why Resistivity of Semiconductors Falls with $T$**: In $\rho = \frac{m}{ne^2\tau}$, although relaxation time $\tau$ decreases with $T$, carrier concentration $n \propto e^{-E_g/2k_B T}$ rises exponentially faster (NCERT Exemplar 14.1).
5. **Group 14 Band Gaps (NCERT)**: Diamond (C) $5.4\text{ eV}$ (insulator), Si $1.1\text{ eV}$, Ge $0.7\text{ eV}$, Sn $0\text{ eV}$ (metal).
6. **Zener vs. Avalanche Breakdown**: Zener breakdown ($V_Z < 5\text{ V}$) occurs in **heavily doped** junctions (narrow depletion width, strong electric field $\sim 10^6\text{ V/m}$, negative temperature coefficient); avalanche breakdown ($V_Z > 6\text{ V}$) occurs in **lightly doped** junctions (impact ionization, positive temperature coefficient).
7. **Electrical Neutrality of Extrinsic Semiconductors**: Both n-type and p-type semiconductors are **electrically neutral** overall ($n_e + N_A^- = n_h + N_D^+$); donor/acceptor atoms are neutral before ionization.
8. **Si and Ge Cannot Be Used for Visible LEDs**: Their band gaps ($1.1\text{ eV}$ and $0.7\text{ eV}$) correspond to infrared wavelengths ($\sim 1127\text{ nm}$ and $1771\text{ nm}$) and they are indirect band-gap semiconductors (NCERT Exemplar 14.28).

## 5. Opened & Verified Primary Sources
1. Competishun — *JEE Main Semiconductors PYQ 2024–2026*: https://competishun.com/jee-main-semiconductors-pyq-2024-2025-2026/
2. Canvas Classes — *Semiconductors JEE Main & BITSAT Weightage, PYQs and Notes*: https://www.canvasclasses.in/blog/semiconductors-jee-main-bitsat-weightage-pyqs-and-notes
3. BYJU'S — *NCERT Exemplar Class 12 Physics Chapter 14 (Semiconductor Electronics)*: https://byjus.com/ncert-exemplar-class-12-physics-chapter-14-semiconductor-electronics-materials-devices-and-simple-circuits/
