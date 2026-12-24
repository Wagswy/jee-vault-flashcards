# Priority Unit 1: Electromagnetic Waves (`phy-24`) — Deep Research Notes

**NTA JEE Main 2027 Syllabus Unit**: Physics Unit 15 — *Electromagnetic Waves*  
**User Priority**: #1 of 4 user-prioritized chapters (EM Waves, Semiconductors, Area Under Curves, Differential Equations)  
**App Chapter ID**: `phy-24`  
**NCERT Reference**: Class 12 Physics, Chapter 8 (*Electromagnetic Waves*)

---

## 1. Official NTA Syllabus & 2024–2026 Exam Pattern

### Official NTA Topics
- Displacement current ($I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$) and Ampere–Maxwell law
- Electromagnetic waves and their characteristics, transverse nature (qualitative ideas of Maxwell's equations)
- Electromagnetic spectrum (radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays) and elementary facts about their uses

### 2024–2026 JEE Main Shift Audit (Competishun & Canvas Classes)
- **Frequency**: 38 verified questions across 2024–2026 on Competishun (13 in 2024, 9 in 2025, 16 in 2026); 132 shift PYQs across 2019–2026 on Canvas Classes (83% Section A MCQs, 17% Section B numericals).
- **Sub-Topic Distribution**:
  - Properties of EM Waves ($\vec{E}, \vec{B}$ wave equations, $\vec{E}\times\vec{B}$, $E_0/B_0 = c$, speed in media, intensity, energy density, radiation pressure): **~70–87%**
  - Displacement Current & Maxwell's Equations (matching 4 laws, $I_d = C\frac{dV}{dt}$, partial area flux, $J_c/J_d = \sigma/(\omega\varepsilon_0)$): **~15–22%**
  - EM Spectrum (wavelength/frequency ordering, production sources like magnetron/inner-shell/vibrational modes, NCERT applications): **~10–15%**

---

## 2. Most-Asked Concepts & Shift-Verified PYQs (2024–2026)

1. **$\vec{E} \leftrightarrow \vec{B}$ Vector & Phase Matching**:
   - $\vec{B} = \frac{\hat{k}\times\vec{E}}{c} = \frac{\vec{k}\times\vec{E}}{\omega}$, $\vec{E} = -c(\hat{k}\times\vec{B})$, same phase bracket $(\omega t - \vec{k}\cdot\vec{r})$ (29 Jan 2024 S2, 30 Jan 2024 S1, 4 Apr 2024 S1, 9 Apr 2024 S1, 23 Jan 2025 S1, 23 Jan 2025 S2, 28 Jan 2025 S2, 21 Jan 2026 S1, 2 Apr 2026 S2, 4 Apr 2026 S2, 6 Apr 2026 S2).
2. **Energy Density, Intensity & Characteristic Impedance $Z_0 \approx 377\,\Omega$**:
   - $u_{\text{avg}} = \frac{1}{2}\varepsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0}$ (equally shared between $\vec{E}$ and $\vec{B}$); $I = u_{\text{avg}} c = \frac{1}{2}\varepsilon_0 c E_0^2 = \frac{E_0^2}{2\sqrt{\mu_0/\varepsilon_0}}$ (27 Jan 2024 S1, 31 Jan 2024 S1, 31 Jan 2024 S2, 28 Jan 2025 S1, 22 Jan 2026 S2, 23 Jan 2026 S1, 6 Apr 2026 S1).
3. **Displacement Current & Maxwell's 4 Equations**:
   - $I_d = \varepsilon_0 \frac{d\Phi_E}{dt} = C\frac{dV}{dt}$, partial area $I_d' = I_d (A_0/A)$, AC peak $I_{\max} = V_0 \omega C$, conduction-to-displacement ratio $J_c/J_d = \frac{\sigma}{\omega\varepsilon_0}$ (29 Jan 2024 S1, 30 Jan 2024 S2, 5 Apr 2024 S1, 22 Jan 2025 S2, 23 Jan 2025 S2, 7 Apr 2025 S1, 21 Jan 2026 S2, 23 Jan 2026 S1, 5 Apr 2026 S1).
4. **Speed, Wavelength & Refractive Index in Media**:
   - $c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}$, $v = \frac{\omega}{k} = \frac{c}{\sqrt{\mu_r\varepsilon_r}}$, $n = \frac{c}{v} = \sqrt{\mu_r\varepsilon_r}$, $\lambda_{\text{med}} = \frac{\lambda_{\text{vac}}}{n}$ (frequency $f$ unchanged) (1 Feb 2024 S2, 6 Apr 2024 S1, 3 Apr 2025 S2, 22 Jan 2026 S1, 23 Jan 2026 S2, 28 Jan 2026 S1).
5. **Momentum, Radiation Pressure & Lorentz Force Ratio**:
   - Absorption: $p = U/v,\; P = I/v$; Reflection: $p = 2U/v,\; P = 2I/v$ (use medium speed $v = c/n$ inside a medium!); $F_{E,\max}/F_{B,\max} = c/v_{\text{particle}}$ (30 Jan 2024 S2, 2 Apr 2026 S1, 5 Apr 2026 S2, Canvas Crucible medium radiation pressure).
6. **Electromagnetic Spectrum (NCERT Table 8.1)**:
   - Radio ($>0.1\text{ m}$ / $>1\text{ m}$), Micro ($0.1\text{ m}$–$1\text{ mm}$), IR ($1\text{ mm}$–$700\text{ nm}$), Visible ($700$–$400\text{ nm}$), UV ($400$–$10\text{ nm}$ or $1\text{ nm}$), X-rays ($10$–$0.01\text{ nm}$), Gamma ($<0.01\text{ nm}$) — plus exact production mechanisms and uses (24 Jan 2025 S2, 24 Jan 2026 S1).

---

## 3. Common Traps & Edge Cases

1. **Non-unit direction vector**: In $\vec{E} = 57\cos(\dots)(4\hat{i} - 3\hat{j})$, the amplitude is $E_0 = 57\sqrt{4^2 + 3^2} = 57 \times 5 = 285\text{ N/C}$, NOT $57$! (23 Jan 2025 S1).
2. **Factor of $\frac{1}{2}$ in average energy density & intensity**: Total average energy density is $u = \frac{1}{2}\varepsilon_0 E_0^2$ (NOT $\varepsilon_0 E_0^2$, because $\langle\sin^2\rangle = \frac{1}{2}$ makes $u_E = \frac{1}{4}\varepsilon_0 E_0^2$ and $u_B = \frac{1}{4}\varepsilon_0 E_0^2$, summing to $\frac{1}{2}\varepsilon_0 E_0^2$).
3. **Radiation pressure inside a medium**: Use $P = I/v = nI/c$, NOT $I/c$!
4. **$\omega = 2\pi f$ vs $f$**: In $I_{\max} = V_0 \omega C$ and $J_c/J_d = \sigma/(\omega\varepsilon_0)$, forgetting $2\pi$ causes a $6.28\times$ error (5 Apr 2024 S1, 21 Jan 2026 S2).
5. **Phase sign**: $(\omega t - kx)$ propagates along $+x$; $(\omega t + kx)$ propagates along $-x$. Never flip the phase sign when writing $\vec{B}$ from $\vec{E}$!
6. **Assertion–Reason trap (5 Apr 2026 S2)**: EM waves exert radiation pressure because they carry **momentum** ($p = U/c$), NOT because they have zero rest mass.

---

## 4. Opened Primary Sources (Verified & Accessed)

1. **Competishun — JEE Main 2024, 2025 & 2026 Electromagnetic Waves PYQs (38 verified questions with dates, shifts & solutions)**  
   https://competishun.com/jee-main-electromagnetic-waves-pyq-2024-2025-2026/
2. **Canvas Classes — Electromagnetic Waves Top Multi-Concept & Section B NVT JEE Main PYQs (132 shift PYQs, 2019–2026)**  
   https://www.canvasclasses.in/blog/electromagnetic-waves-top-multi-concept-jee-main-advanced-pyqs-poynting-flux-radiation-pressure-maxwell
3. **Shiksha — NCERT Class 12 Physics Chapter 8 (Electromagnetic Waves) Formula Sheet & Spectrum Table**  
   https://www.shiksha.com/preparation/articles/electromagnetic-waves-formulas-blogId-213034
