// JEE Vault v3 — Physics: Wave Optics (80 Verified JEE Main 2027 Cards)
window.JEE_REGISTER_CHAPTER({
  "id": "phy-26",
  "subject": "Physics",
  "name": "Wave Optics",
  "class": "12",
  "section": "Optics",
  "priority": "High",
  "weightage": 3.4,
  "upgraded": true,
  "books": "NCERT Class 12 Ch. 10 -> NCERT Exemplar -> 2024-2026 JEE Main PYQs",
  "strategy": "High-ROI companion to Ray Optics (~1 Q/shift). Nail YDSE intensity/path-difference, thin-slab fringe shift, single-slit diffraction vs. YDSE sign traps, thin-film phase shifts, and Malus/Brewster polarisation.",
  "cards": [
    {
      "id": "phy-26-001",
      "type": "concept",
      "subtopic": "26.1",
      "q": "Define a **wavefront** and state the shapes of wavefronts for a point source, a line source, and a very distant source.",
      "a": "- **Wavefront:** The locus of all points in a medium vibrating in the **same phase** at a given instant.\n- **Point source (at finite distance):** **Spherical** wavefront ($I \\propto 1/r^2$, $A \\propto 1/r$).\n- **Linear / slit source:** **Cylindrical** wavefront ($I \\propto 1/r$, $A \\propto 1/\\sqrt{r}$).\n- **Very distant source (or parallel beam):** **Plane** wavefront ($I = \\text{const}$, $A = \\text{const}$).\n- **Ray direction:** Always **perpendicular** to the wavefront at every point.",
      "trap": "Rays are perpendicular to wavefronts only in **isotropic** media. Wavefronts travel with the **phase speed** of the wave."
    },
    {
      "id": "phy-26-002",
      "type": "concept",
      "subtopic": "26.1",
      "q": "State **Huygens' Principle** and explain how it accounts for the **laws of reflection and refraction** (Snell's law).",
      "a": "1. Every point on a primary wavefront acts as a source of **secondary spherical wavelets** spreading forward with the wave speed $v$ in that medium.\n2. The **common forward tangent envelope** to all secondary wavelets at time $t + \\Delta t$ gives the new wavefront.\n3. **Refraction result (Snell's law):**\n$$\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1}$$\nFrequency $\\nu$ remains **unchanged** across the boundary; speed and wavelength both decrease by factor $n$ in a denser medium.",
      "trap": "Huygens' original theory predicted **zero backward wave** empirically (later proved rigorously by Fresnel–Kirchhoff via obliquity factor $\\frac{1+\\cos\\theta}{2}$). Also, Huygens' principle holds for **longitudinal sound waves** too (NCERT Exemplar)!"
    },
    {
      "id": "phy-26-003",
      "type": "concept",
      "subtopic": "26.1",
      "q": "How does a **plane wavefront** transform after passing through a **prism**, a **convex lens**, and reflecting from a **concave mirror**?",
      "a": "- **Thin prism:** Remains a **plane wavefront**, tilted toward the thicker base (light travels slower inside glass, so the base end lags).\n- **Convex lens:** Becomes a **converging spherical wavefront** centered at the focus $F$ (center of lens is thickest, so the central portion lags most).\n- **Concave mirror:** Becomes a **converging spherical wavefront** centered at $F$ (edges reflect earlier than the center).",
      "trap": "A plane wave passing through a **prism** does NOT become spherical — it stays **planar**, just rotated by the prism deviation angle $\\delta$."
    },
    {
      "id": "phy-26-004",
      "type": "problem",
      "subtopic": "26.1",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "Which optical phenomenon **cannot** be explained by the **wave theory of light**: interference, diffraction, polarisation, or photoelectric effect?",
      "a": "**Photoelectric effect** (and also the **Compton effect**).\n- Interference, diffraction, reflection, refraction, and polarisation are all explained by the **transverse electromagnetic wave** model.\n- Photoelectric effect requires **quantum (photon) theory** ($E = h\\nu$) to explain threshold frequency and instantaneous emission.",
      "trap": "Polarisation specifically proves light is a **transverse** wave (not longitudinal), whereas interference & diffraction occur for **both** longitudinal and transverse waves."
    },
    {
      "id": "phy-26-005",
      "type": "problem",
      "subtopic": "26.1",
      "pyq": "JEE Main 28 Jan 2025 S2",
      "q": "Among diffraction, interference, polarisation, and **Compton effect**, which phenomenon fails to be explained by the classical wave nature of light?",
      "a": "**Compton effect** (X-ray scattering with wavelength shift $\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\phi)$).\n- Classical wave theory predicts scattered radiation should have the **same wavelength** as incident radiation.\n- Compton scattering proves photons carry both **energy** $h\\nu$ and **momentum** $h/\\lambda$."
    },
    {
      "id": "phy-26-006",
      "type": "problem",
      "subtopic": "26.1",
      "pyq": "JEE Main 2 Apr 2025 S1",
      "q": "A plane wavefront is described by the equation $x + y + z = c$ (where $c$ is a constant). Find the angle $\\alpha$ that the direction of propagation makes with the $x$-axis.",
      "a": "The ray (propagation direction) is **normal** to the plane wavefront $x + y + z = c$:\n- Normal vector $\\vec{n} = \\hat{i} + \\hat{j} + \\hat{k}$, so unit normal $\\hat{n} = \\dfrac{\\hat{i} + \\hat{j} + \\hat{k}}{\\sqrt{3}}$.\n- Direction cosine with $x$-axis:\n$$\\cos\\alpha = \\frac{1}{\\sqrt{3}} \\implies \\alpha = \\mathbf{\\cos^{-1}\\!\\left(\\frac{1}{\\sqrt{3}}\\right)} \\approx 54.7^\\circ$$"
    },
    {
      "id": "phy-26-007",
      "type": "problem",
      "subtopic": "26.1",
      "pyq": "JEE Main 24 Jan 2026 S2",
      "q": "An isotropic point source of light is placed at the center of a spherical detector of volume $V$, recording intensity $I$. If the detector is replaced by a larger sphere of volume $8V$ centered at the same source, find the new intensity.",
      "a": "For a sphere, $V = \\frac{4}{3}\\pi r^3 \\propto r^3$.\n- Volume $V \\to 8V \\implies$ radius $r \\to 2r$.\n- For a spherical wavefront from a point source, $I = \\dfrac{P}{4\\pi r^2} \\propto \\dfrac{1}{r^2}$:\n$$I' = \\frac{I}{(2)^2} = \\mathbf{\\frac{I}{4}}$$",
      "trap": "Total **power** $P = I \\cdot 4\\pi r^2$ intercepted by the full sphere remains **constant**, only intensity $I$ drops as $1/r^2$!"
    },
    {
      "id": "phy-26-008",
      "type": "problem",
      "subtopic": "26.1",
      "pyq": "JEE Main 28 Jan 2026 S1",
      "q": "Evaluate two statements: **(I)** A plane wavefront passing through a glass prism remains a plane wavefront. **(II)** Increasing the width of a slit illuminated by a plane wave increases the curvature of the emerging cylindrical wavefront.",
      "a": "- **Statement I is TRUE:** A prism tilts a plane wavefront without curving it.\n- **Statement II is FALSE:** A **wider** slit produces **less** diffraction spreading, so the emerging wavefront becomes **flatter** (its curvature **decreases**, approaching a plane wave as $a \\to \\infty$)."
    },
    {
      "id": "phy-26-009",
      "type": "concept",
      "subtopic": "26.1",
      "q": "What is the **optical path length (OPL)** for light traveling distance $t$ in a medium of refractive index $\\mu$, and what is the **extra path difference** introduced by a thin slab of thickness $t$?",
      "a": "- **Optical path length:** $\\text{OPL} = \\mu t$ (equivalent vacuum distance taking the same travel time, since $v = c/\\mu$).\n- **Phase change in thickness $t$:** $\\Delta\\phi = \\dfrac{2\\pi}{\\lambda_0}(\\mu t)$.\n- **Extra optical path** compared to air ($\\mu_{\\text{air}} \\approx 1$):\n$$\\Delta x_{\\text{slab}} = (\\mu - 1)t$$\n- If immersed in a liquid of index $\\mu_l$, the extra path (in air-equivalent terms) is $(\\mu - \\mu_l)t$.",
      "trap": "Always use **vacuum wavelength $\\lambda_0$** with $\\mu t$! Never divide by $\\mu$ twice."
    },
    {
      "id": "phy-26-010",
      "type": "problem",
      "subtopic": "26.1",
      "q": "Monochromatic light of wavelength $600\\text{ nm}$ in air enters water ($\\mu = 4/3$). Find its wavelength, speed, and frequency in water.",
      "a": "- **Frequency (unchanged):** $\\nu = \\dfrac{c}{\\lambda_0} = \\dfrac{3\\times 10^8}{600\\times 10^{-9}} = \\mathbf{5\\times 10^{14}\\text{ Hz}}$.\n- **Speed in water:** $v = \\dfrac{c}{\\mu} = \\dfrac{3\\times 10^8}{4/3} = \\mathbf{2.25\\times 10^8\\text{ m/s}}$.\n- **Wavelength in water:** $\\lambda_w = \\dfrac{\\lambda_0}{\\mu} = \\dfrac{600}{4/3} = \\mathbf{450\\text{ nm}}$."
    },
    {
      "id": "phy-26-011",
      "type": "formula",
      "subtopic": "26.2",
      "q": "Write the **resultant intensity** formula for the superposition of two **coherent** waves of intensities $I_1, I_2$ and phase difference $\\phi$, plus the special case $I_1 = I_2 = I_0$.",
      "a": "- **General coherent superposition:**\n$$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$$\n- **Maxima ($\\cos\\phi = +1$, $\\phi = 2n\\pi$):** $I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2$\n- **Minima ($\\cos\\phi = -1$, $\\phi = (2n+1)\\pi$):** $I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2$\n- **Equal intensities ($I_1 = I_2 = I_0$):**\n$$I = 4I_0\\cos^2\\!\\left(\\frac{\\phi}{2}\\right) = I_{\\max}\\cos^2\\!\\left(\\frac{\\phi}{2}\\right)$$\n- **Incoherent sources:** $\\langle\\cos\\phi\\rangle = 0 \\implies I = I_1 + I_2$ (uniform illumination).",
      "trap": "Read carefully whether $I_0$ in a problem denotes **single-slit intensity** ($I_{\\max}=4I_0$) or **maximum fringe intensity** ($I = I_0\\cos^2(\\phi/2)$)!"
    },
    {
      "id": "phy-26-012",
      "type": "formula",
      "subtopic": "26.2",
      "q": "Relate **phase difference $\\phi$**, **path difference $\\Delta x$**, and **time difference $\\Delta t$**, and state the conditions for constructive and destructive interference.",
      "a": "$$\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = 2\\pi\\nu\\Delta t$$\n- **Constructive (Bright):** $\\Delta x = n\\lambda$, $\\phi = 2n\\pi$ ($n = 0, \\pm 1, \\pm 2, \\dots$)\n- **Destructive (Dark):** $\\Delta x = \\left(n - \\dfrac{1}{2}\\right)\\lambda$, $\\phi = (2n-1)\\pi$ ($n = \\pm 1, \\pm 2, \\dots$)\n- **Average intensity** over the screen: $I_{\\text{avg}} = \\dfrac{I_{\\max} + I_{\\min}}{2} = I_1 + I_2$ (energy is **conserved**, merely redistributed!).",
      "trap": "Interference does NOT destroy energy at dark fringes — the missing energy appears at bright fringes ($I_{\\max} = 4I_0$, while $I_{\\text{avg}} = 2I_0$)."
    },
    {
      "id": "phy-26-013",
      "type": "concept",
      "subtopic": "26.2",
      "q": "What are the conditions for **sustained (stationary) interference**? Why can two independent sodium lamps never produce a visible interference pattern?",
      "a": "Conditions for sustained interference:\n1. **Coherence:** Constant phase difference $\\phi$ over time (requires **same frequency** $\\nu$).\n2. **Same polarisation** state (orthogonally polarised waves cannot interfere).\n3. **Comparable amplitudes** (for good contrast/visibility $V = \\dfrac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}$).\n- Two independent lamps emit photons via random spontaneous emission; their phase jumps every $\\sim 10^{-8}\\text{ s}$, so the eye sees only the time-averaged uniform sum $I_1 + I_2$.",
      "trap": "Putting a **red filter** on slit $S_1$ and a **blue/green filter** on slit $S_2$ gives different frequencies ($\\nu_1 \\ne \\nu_2$) $\\implies$ **no sustained fringes** (NCERT Exemplar & 8 Apr 2025 S2)."
    },
    {
      "id": "phy-26-014",
      "type": "formula",
      "subtopic": "26.2",
      "q": "How does **slit width $w$** relate to intensity $I$ and amplitude $A$ in YDSE, and how is **fringe visibility $V$** calculated?",
      "a": "- **Standard physics / NCERT relation:** Intensity passing through a narrow slit is proportional to its width:\n$$I \\propto w \\implies A \\propto \\sqrt{w} \\implies \\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{w_1} + \\sqrt{w_2}}{\\sqrt{w_1} - \\sqrt{w_2}}\\right)^2$$\n- **Fringe visibility (contrast):**\n$$V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}} = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}$$\nFor $I_1 = I_2$, $V = 1$ (perfect dark fringes $I_{\\min} = 0$).",
      "trap": "Standard JEE Main (e.g., 3 Apr 2025 S2) uses $I \\propto w \\implies A \\propto \\sqrt{w}$. Note that one isolated paper (23 Jan 2025 S2) used $A \\propto w$ in its key, but always default to NCERT's $I \\propto w$ unless options force otherwise."
    },
    {
      "id": "phy-26-015",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "In a YDSE with two identical slits, find the ratio of intensity $I$ at a point where path difference is $\\Delta x = \\dfrac{7\\lambda}{4}$ to the maximum intensity $I_{\\max}$.",
      "a": "Convert path difference to phase difference:\n$$\\phi = \\frac{2\\pi}{\\lambda}\\left(\\frac{7\\lambda}{4}\\right) = \\frac{7\\pi}{2}$$\nThen:\n$$\\frac{I}{I_{\\max}} = \\cos^2\\!\\left(\\frac{\\phi}{2}\\right) = \\cos^2\\!\\left(\\frac{7\\pi}{4}\\right) = \\left(\\frac{1}{\\sqrt{2}}\\right)^2 = \\mathbf{\\frac{1}{2}}$$"
    },
    {
      "id": "phy-26-016",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 31 Jan 2024 S1",
      "q": "Two sources with intensity ratio $1:9$ superpose at a point. Find the ratio $I_1/I_2$ where $I_1$ is the resultant intensity if they are **incoherent**, and $I_2$ is the resultant intensity if they are **coherent** with phase difference $60^\\circ$.",
      "a": "Let the individual intensities be $I_0$ and $9I_0$:\n- **Incoherent:** $I_1 = I_0 + 9I_0 = 10I_0$.\n- **Coherent ($\\phi = 60^\\circ$):**\n$$I_2 = I_0 + 9I_0 + 2\\sqrt{I_0 \\cdot 9I_0}\\cos 60^\\circ = 10I_0 + 6I_0\\left(\\frac{1}{2}\\right) = 13I_0$$\n- Ratio: $\\dfrac{I_1}{I_2} = \\mathbf{\\dfrac{10}{13}}$."
    },
    {
      "id": "phy-26-017",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 1 Feb 2024 S2",
      "q": "In a YDSE, $\\lambda = 5000\\text{ \\AA}$, $d = 1\\text{ mm}$, and $D = 1\\text{ m}$. Find the minimum distance $y$ from the central maximum where the intensity is half of the maximum intensity ($I = I_{\\max}/2$).",
      "a": "1. $I = I_{\\max}\\cos^2(\\phi/2) = \\frac{1}{2}I_{\\max} \\implies \\frac{\\phi}{2} = \\frac{\\pi}{4} \\implies \\phi = \\frac{\\pi}{2}$.\n2. Path difference: $\\Delta x = \\dfrac{\\lambda}{2\\pi}\\phi = \\dfrac{\\lambda}{4}$.\n3. Position on screen:\n$$y = \\frac{D}{d}\\Delta x = \\frac{1}{10^{-3}} \\times \\frac{5000\\times 10^{-10}}{4} = 1.25\\times 10^{-4}\\text{ m} = \\mathbf{125\\,\\mu\\text{m}}$$"
    },
    {
      "id": "phy-26-018",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 3 Apr 2025 S1",
      "q": "Two coherent light beams of intensities $4I$ and $9I$ interfere. Find the difference between maximum and minimum intensities ($I_{\\max} - I_{\\min}$).",
      "a": "- $I_{\\max} = (\\sqrt{4I} + \\sqrt{9I})^2 = (2 + 3)^2 I = 25I$.\n- $I_{\\min} = (\\sqrt{9I} - \\sqrt{4I})^2 = (3 - 2)^2 I = I$.\n- Difference: $I_{\\max} - I_{\\min} = 25I - I = \\mathbf{24I}$.\n- **Shortcut:** $I_{\\max} - I_{\\min} = 4\\sqrt{I_1 I_2} = 4\\sqrt{36I^2} = 24I$."
    },
    {
      "id": "phy-26-019",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 3 Apr 2025 S2",
      "q": "In a YDSE, the widths of the two slits are in the ratio $1:2$. Find the ratio of maximum to minimum intensity $I_{\\max}:I_{\\min}$.",
      "a": "Since $I \\propto w$, we have $I_1 : I_2 = 1 : 2 \\implies \\sqrt{I_1}:\\sqrt{I_2} = 1:\\sqrt{2}$:\n$$\\frac{I_{\\max}}{I_{\\min}} = \\frac{(\\sqrt{2} + 1)^2}{(\\sqrt{2} - 1)^2} = \\mathbf{\\frac{3 + 2\\sqrt{2}}{3 - 2\\sqrt{2}}} = (3 + 2\\sqrt{2})^2 = 17 + 12\\sqrt{2}$$"
    },
    {
      "id": "phy-26-020",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 3 Apr 2025 S2",
      "q": "Two coherent light waves have intensity ratio $1:9$. Find the ratio $I_{\\max}:I_{\\min}$ in their interference pattern.",
      "a": "$\\dfrac{\\sqrt{I_2}}{\\sqrt{I_1}} = \\sqrt{9} = 3$.\n$$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{3 + 1}{3 - 1}\\right)^2 = \\left(\\frac{4}{2}\\right)^2 = \\mathbf{4 : 1}$$"
    },
    {
      "id": "phy-26-021",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 7 Apr 2025 S1",
      "q": "Two coherent light waves with electric fields $E_1 = E_0\\sin(\\omega t)$ and $E_2 = E_0\\sin(\\omega t + \\pi/3)$ superpose. Find the resultant amplitude.",
      "a": "By phasor addition for two equal amplitudes $E_0$ at angle $\\phi = \\pi/3$:\n$$E_{\\text{net}} = 2E_0\\cos\\!\\left(\\frac{\\phi}{2}\\right) = 2E_0\\cos\\!\\left(\\frac{\\pi}{6}\\right) = 2E_0\\left(\\frac{\\sqrt{3}}{2}\\right) = \\mathbf{\\sqrt{3}\\,E_0} \\approx 1.73\\,E_0$$"
    },
    {
      "id": "phy-26-022",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 8 Apr 2025 S2",
      "q": "In a YDSE illuminated by white light, a **red filter** is placed in front of slit $S_1$ and a **green filter** in front of slit $S_2$. Describe the pattern observed on the screen.",
      "a": "**No interference fringes** are observed — only **uniform illumination** (a yellowish blend of red + green intensities $I_R + I_G$).\n- Red and green light have **different frequencies** ($\\nu_R \\ne \\nu_G$), so their phase difference varies rapidly in time (incoherent)."
    },
    {
      "id": "phy-26-023",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 24 Jan 2026 S2",
      "q": "In a YDSE, $d = 2\\text{ mm}$, $D = 10\\text{ m}$, and $\\lambda = 6000\\text{ \\AA}$. Each slit alone produces intensity $I_0$ on the screen. Find the intensity at a point directly **opposite one of the slits**.",
      "a": "A point opposite one slit is at $y = d/2$, so:\n$$\\Delta x = \\frac{y\\,d}{D} = \\frac{d^2}{2D} = \\frac{(2\\times 10^{-3})^2}{2 \\times 10} = 2\\times 10^{-7}\\text{ m} = 2000\\text{ \\AA} = \\frac{\\lambda}{3}$$\nPhase difference $\\phi = \\dfrac{2\\pi}{\\lambda}\\cdot\\dfrac{\\lambda}{3} = \\dfrac{2\\pi}{3}$:\n$$I = 4I_0\\cos^2\\!\\left(\\frac{\\phi}{2}\\right) = 4I_0\\cos^2\\!\\left(\\frac{\\pi}{3}\\right) = 4I_0\\left(\\frac{1}{4}\\right) = \\mathbf{I_0}$$",
      "trap": "Memorise the shortcut for a point directly opposite either slit: $\\Delta x = \\dfrac{d^2}{2D}$!"
    },
    {
      "id": "phy-26-024",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 2 Apr 2026 S2",
      "q": "In a YDSE, find the minimum path difference $\\Delta x$ at which the intensity is $\\dfrac{3}{4}I_{\\max}$.",
      "a": "$$\\frac{I}{I_{\\max}} = \\cos^2\\!\\left(\\frac{\\phi}{2}\\right) = \\frac{3}{4} \\implies \\cos\\!\\left(\\frac{\\phi}{2}\\right) = \\frac{\\sqrt{3}}{2} \\implies \\frac{\\phi}{2} = \\frac{\\pi}{6} \\implies \\phi = \\frac{\\pi}{3}$$\nTherefore:\n$$\\Delta x = \\frac{\\lambda}{2\\pi}\\phi = \\mathbf{\\frac{\\lambda}{6}}$$"
    },
    {
      "id": "phy-26-025",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 5 Apr 2026 S2",
      "q": "In a YDSE, $d = 5\\lambda$ and $D = 10d$. If the maximum intensity at the central fringe is $I_0$, find the intensity at a point directly opposite one of the slits.",
      "a": "At $y = d/2$:\n$$\\Delta x = \\frac{d^2}{2D} = \\frac{d^2}{2(10d)} = \\frac{d}{20} = \\frac{5\\lambda}{20} = \\frac{\\lambda}{4}$$\nPhase difference $\\phi = \\dfrac{2\\pi}{\\lambda}\\cdot\\dfrac{\\lambda}{4} = \\dfrac{\\pi}{2}$.\nSince $I_{\\max} = I_0$:\n$$I = I_0\\cos^2\\!\\left(\\frac{\\pi}{4}\\right) = \\mathbf{\\frac{I_0}{2}}$$"
    },
    {
      "id": "phy-26-026",
      "type": "problem",
      "subtopic": "26.2",
      "pyq": "JEE Main 6 Apr 2026 S1",
      "q": "In a YDSE, path differences at points $A$ and $B$ are $\\lambda/3$ and $\\lambda/6$ respectively. Find the intensity ratio $I_A / I_B$.",
      "a": "- At $A$: $\\Delta x_A = \\lambda/3 \\implies \\phi_A = 2\\pi/3 \\implies I_A = I_{\\max}\\cos^2(\\pi/3) = \\dfrac{1}{4}I_{\\max}$.\n- At $B$: $\\Delta x_B = \\lambda/6 \\implies \\phi_B = \\pi/3 \\implies I_B = I_{\\max}\\cos^2(\\pi/6) = \\dfrac{3}{4}I_{\\max}$.\n- Ratio: $\\dfrac{I_A}{I_B} = \\dfrac{1/4}{3/4} = \\mathbf{\\dfrac{1}{3}}$."
    },
    {
      "id": "phy-26-027",
      "type": "problem",
      "subtopic": "26.2",
      "q": "Two coherent waves have intensity ratio $4:1$. Find the **fringe visibility** $V$ of the interference pattern.",
      "a": "Let $I_1 = 4I, I_2 = I$:\n- $I_{\\max} = (2+1)^2 I = 9I$, $I_{\\min} = (2-1)^2 I = I$.\n- Visibility:\n$$V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}} = \\frac{9I - I}{9I + I} = \\frac{8}{10} = \\mathbf{0.8\\text{ (or }80\\%)}$$"
    },
    {
      "id": "phy-26-028",
      "type": "concept",
      "subtopic": "26.2",
      "q": "What happens to the YDSE pattern if **white light** is used instead of monochromatic light?",
      "a": "- **Central fringe ($y = 0$):** **White** (path difference $\\Delta x = 0$ for **all** wavelengths, so all colours interfere constructively at the center).\n- **Near the center:** A few **coloured fringes** (violet is closest to center since $\\beta \\propto \\lambda$, red is farthest).\n- **Farther out:** Fringes of different wavelengths overlap completely, producing **uniform white illumination**.",
      "trap": "At a point where $\\Delta x = d^2/(2D)$ or any fixed $y$, **missing wavelengths** are those satisfying $\\Delta x = (n - \\frac{1}{2})\\lambda$, i.e., $\\lambda = \\dfrac{2\\Delta x}{2n-1}$!"
    },
    {
      "id": "phy-26-029",
      "type": "formula",
      "subtopic": "26.3",
      "q": "Write the formulas for **linear fringe width $\\beta$**, **angular fringe width $\\theta$**, and positions of the $n^{\\text{th}}$ bright and dark fringes in YDSE.",
      "a": "- **Path difference (for $D \\gg d$ and small $\\theta$):** $\\Delta x = d\\sin\\theta \\approx \\dfrac{y\\,d}{D}$\n- **Linear fringe width:** $$\\beta = \\frac{\\lambda D}{d}$$\n- **Angular fringe width:** $$\\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$$ (completely **independent of screen distance $D$**!)\n- **$n^{\\text{th}}$ bright fringe:** $y_n = \\dfrac{n\\lambda D}{d} = n\\beta$ ($n = 0, 1, 2, \\dots$)\n- **$n^{\\text{th}}$ dark fringe:** $y_n' = \\dfrac{(2n-1)\\lambda D}{2d} = \\left(n - \\dfrac{1}{2}\\right)\\beta$ ($n = 1, 2, 3, \\dots$)",
      "trap": "In YDSE, the **1st dark fringe** is at $y = \\frac{1}{2}\\beta$ (so $n^{\\text{th}}$ dark is at $(n-\\frac{1}{2})\\beta$, NOT $(n+\\frac{1}{2})\\beta$). Also, the exact path difference without small-angle approximation is $\\Delta x = d\\sin\\theta$!",
      "diagramSvg": "<svg viewBox=\"0 0 430 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"YDSE Geometry and Thin Dielectric Slab Fringe Shift\">\n  <rect x=\"70\" y=\"15\" width=\"7\" height=\"44\" fill=\"currentColor\" opacity=\"0.6\"/>\n  <rect x=\"70\" y=\"69\" width=\"7\" height=\"30\" fill=\"currentColor\" opacity=\"0.6\"/>\n  <rect x=\"70\" y=\"109\" width=\"7\" height=\"44\" fill=\"currentColor\" opacity=\"0.6\"/>\n  <circle cx=\"74\" cy=\"64\" r=\"3\" fill=\"#f59e0b\"/>\n  <circle cx=\"74\" cy=\"104\" r=\"3\" fill=\"#f59e0b\"/>\n  <text x=\"54\" y=\"67\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">S₁</text>\n  <text x=\"54\" y=\"107\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">S₂</text>\n  <line x1=\"42\" y1=\"64\" x2=\"42\" y2=\"104\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/>\n  <text x=\"27\" y=\"88\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">d</text>\n  <rect x=\"86\" y=\"54\" width=\"12\" height=\"20\" fill=\"#3b82f6\" fill-opacity=\"0.35\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/>\n  <text x=\"92\" y=\"47\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#3b82f6\">μ, t</text>\n  <line x1=\"360\" y1=\"12\" x2=\"360\" y2=\"155\" stroke=\"currentColor\" stroke-width=\"2.2\"/>\n  <text x=\"368\" y=\"24\" font-size=\"9.5\" fill=\"currentColor\">Screen</text>\n  <line x1=\"77\" y1=\"84\" x2=\"360\" y2=\"84\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4,3\" opacity=\"0.5\"/>\n  <line x1=\"77\" y1=\"64\" x2=\"360\" y2=\"42\" stroke=\"#10b981\" stroke-width=\"1.6\"/>\n  <line x1=\"77\" y1=\"104\" x2=\"360\" y2=\"42\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <circle cx=\"360\" cy=\"42\" r=\"3.5\" fill=\"#10b981\"/>\n  <text x=\"368\" y=\"45\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">P (y)</text>\n  <text x=\"368\" y=\"87\" font-size=\"10\" fill=\"currentColor\">O (y=0)</text>\n  <line x1=\"77\" y1=\"146\" x2=\"360\" y2=\"146\" stroke=\"currentColor\" stroke-width=\"1.1\"/>\n  <text x=\"218\" y=\"142\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">D ≫ d</text>\n  <text x=\"218\" y=\"160\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#3b82f6\">Slab shift: Δy = (μ−1)tD/d (toward slab side)</text>\n</svg>"
    },
    {
      "id": "phy-26-030",
      "type": "formula",
      "subtopic": "26.3",
      "q": "How do YDSE fringes change when (a) the entire apparatus is immersed in a liquid of refractive index $\\mu$, and (b) a thin slab ($\\mu, t$) is placed in front of one slit?",
      "a": "- **(a) Whole apparatus in liquid ($\\mu$):** Wavelength becomes $\\lambda' = \\lambda/\\mu$, so:\n$$\\beta' = \\frac{\\beta}{\\mu}, \\qquad \\theta' = \\frac{\\theta}{\\mu}$$\nFringes **shrink** and move closer together; central max stays at $y = 0$.\n- **(b) Thin slab ($\\mu, t$) in front of one slit:**\n  - **Fringe width $\\beta$ is UNCHANGED!**\n  - Entire pattern shifts toward the **slab side** by:\n$$\\Delta y = \\frac{D}{d}(\\mu - 1)t = \\frac{\\beta}{\\lambda}(\\mu - 1)t$$\n  - Number of fringes shifted: $N = \\dfrac{(\\mu - 1)t}{\\lambda}$.",
      "trap": "If slabs $(\\mu_1, t_1)$ and $(\\mu_2, t_2)$ are placed on $S_1$ and $S_2$, the net shift is $\\Delta y = \\dfrac{D}{d}\\big[(\\mu_1 - 1)t_1 - (\\mu_2 - 1)t_2\\big]$ toward whichever side has larger $(\\mu - 1)t$!"
    },
    {
      "id": "phy-26-031",
      "type": "formula",
      "subtopic": "26.3",
      "q": "What is the **maximum number of bright fringes** (or maxima) observable on an infinitely wide screen in YDSE for a given ratio $d/\\lambda$?",
      "a": "Since $\\Delta x = d\\sin\\theta = n\\lambda$ and $|\\sin\\theta| \\le 1$:\n$$|n| \\le \\frac{d}{\\lambda}$$\n- Let $n_{\\max} = \\lfloor d/\\lambda \\rfloor$ (if $d/\\lambda$ is an exact integer, the $\\theta = \\pm 90^\\circ$ fringes lie at $\\pm\\infty$ on a flat screen, so strictly $|n| < d/\\lambda$ on a finite flat screen; on a semicircular screen, $|n| \\le d/\\lambda$).\n- **Total bright fringes:** $N_{\\text{bright}} = 2n_{\\max} + 1$.\n- **Example:** For $d = 4.2\\lambda$, $n_{\\max} = 4 \\implies N_{\\text{bright}} = 2(4) + 1 = \\mathbf{9}$.",
      "trap": "Don't forget the **central bright fringe** ($n = 0$): total maxima is $2n_{\\max} + 1$, always an **odd** number!"
    },
    {
      "id": "phy-26-032",
      "type": "concept",
      "subtopic": "26.3",
      "q": "What happens to the YDSE fringe pattern if the **source slit $S$** is (a) moved vertically by $y_s$ (at distance $D_s$ behind slits), or (b) made too wide (width $s$)?",
      "a": "- **(a) Source shifted up by $y_s$:** Extra path difference before slits is $\\Delta x_1 = \\dfrac{y_s d}{D_s}$. The central maximum ($\\Delta x_{\\text{total}} = 0$) shifts **downward** (opposite to $S$) by:\n$$\\Delta y = \\frac{D}{D_s} y_s$$\n- **(b) Wide source of width $s$:** Fringes wash out completely when the pattern from the top edge of $S$ shifts by $\\beta/2$ (or $\\beta$ for full overlap) relative to the bottom edge. **Condition for distinct fringes (NCERT):**\n$$\\frac{s}{D_s} < \\frac{\\lambda}{d}$$",
      "trap": "The condition $\\dfrac{s}{D_s} < \\dfrac{\\lambda}{d}$ means the **angular width of the source** must be smaller than the **angular fringe width**!"
    },
    {
      "id": "phy-26-033",
      "type": "concept",
      "subtopic": "26.3",
      "q": "What is the **shape of interference fringes** in YDSE on a flat screen (a) parallel to the line joining $S_1, S_2$, and (b) perpendicular to the line joining $S_1, S_2$?",
      "a": "- **(a) Standard YDSE (screen parallel to $S_1 S_2$):** Constant $|r_1 - r_2| = n\\lambda$ defines **hyperbolas**; near the center ($y \\ll D$), they appear as **nearly straight parallel lines**.\n- **(b) Screen perpendicular to the line $S_1 S_2$ (axial slits):** Constant $|r_1 - r_2|$ gives **concentric circular fringes** centered on the axis $S_1 S_2$!",
      "trap": "For axial slits ($S_1 S_2 \\perp$ screen), the **central spot** on the axis has the **maximum** path difference $\\Delta x = d$, NOT zero!"
    },
    {
      "id": "phy-26-034",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "In a YDSE, two wavelengths $\\lambda_1 = 450\\text{ nm}$ and $\\lambda_2 = 650\\text{ nm}$ are used simultaneously. Find the minimum order $n_2$ of $\\lambda_2$ that coincides with a bright fringe of $\\lambda_1$.",
      "a": "Coincidence of bright fringes requires $n_1 \\lambda_1 = n_2 \\lambda_2$:\n$$\\frac{n_1}{n_2} = \\frac{\\lambda_2}{\\lambda_1} = \\frac{650}{450} = \\frac{13}{9}$$\nSince $13$ and $9$ are coprime, the minimum orders are $n_1 = 13$ and $\\mathbf{n_2 = 9}$."
    },
    {
      "id": "phy-26-035",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 5 Apr 2024 S1",
      "q": "In a YDSE, $\\lambda = 5000\\text{ \\AA}$, $d = 0.3\\text{ mm}$, and $D = 2\\text{ m}$. Find the distance of the **3rd bright fringe** from the central maximum.",
      "a": "$$y_3 = \\frac{3\\lambda D}{d} = \\frac{3 \\times 5000\\times 10^{-10} \\times 2}{0.3\\times 10^{-3}} = \\frac{3\\times 10^{-6}}{3\\times 10^{-4}} = 10^{-2}\\text{ m} = \\mathbf{10\\text{ mm}}$$"
    },
    {
      "id": "phy-26-036",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 24 Jan 2025 S1",
      "q": "Two wavelengths $\\lambda_1 = 480\\text{ nm}$ and $\\lambda_2 = 600\\text{ nm}$ are used in a YDSE. Find the least order $n_1$ of $\\lambda_1$ whose bright fringe coincides with a bright fringe of $\\lambda_2$.",
      "a": "$$n_1 \\lambda_1 = n_2 \\lambda_2 \\implies \\frac{n_1}{n_2} = \\frac{600}{480} = \\frac{5}{4}$$\nHence the least order of $\\lambda_1$ is $\\mathbf{n_1 = 5}$ (coinciding with $n_2 = 4$ of $600\\text{ nm}$)."
    },
    {
      "id": "phy-26-037",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 24 Jan 2025 S2",
      "q": "A YDSE with $d = 1.5\\text{ mm}$, $D = 0.72\\text{ m}$, and $\\lambda = 690\\text{ nm}$ (in air) is completely immersed in a liquid of refractive index $\\mu = 1.44$. Find the fringe width in the liquid.",
      "a": "$$\\beta' = \\frac{\\lambda D}{\\mu d} = \\frac{690\\times 10^{-9} \\times 0.72}{1.44 \\times 1.5\\times 10^{-3}} = \\frac{690\\times 10^{-9}}{2 \\times 1.5\\times 10^{-3}} = 2.3\\times 10^{-4}\\text{ m} = \\mathbf{0.23\\text{ mm}}$$"
    },
    {
      "id": "phy-26-038",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 28 Jan 2025 S1",
      "q": "In a YDSE with $\\lambda_1 = 600\\text{ nm}$, the 10th bright fringe is at $y = 10\\text{ mm}$ from the center. If the light is replaced by $\\lambda_2 = 660\\text{ nm}$, find the new position of the 10th bright fringe.",
      "a": "Since $y_n = \\dfrac{n\\lambda D}{d} \\propto \\lambda$:\n$$y_{10}' = y_{10}\\frac{\\lambda_2}{\\lambda_1} = 10\\text{ mm} \\times \\frac{660}{600} = \\mathbf{11\\text{ mm}}$$"
    },
    {
      "id": "phy-26-039",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 4 Apr 2025 S1",
      "q": "In a YDSE, if the separation $d$ between the two slits is **doubled** (keeping $\\lambda$ and $D$ constant), find the percentage change in fringe width.",
      "a": "Since $\\beta = \\dfrac{\\lambda D}{d} \\propto \\dfrac{1}{d}$, doubling $d$ gives $\\beta' = \\dfrac{\\beta}{2}$.\n- Percentage change: $\\dfrac{\\beta' - \\beta}{\\beta}\\times 100\\% = \\mathbf{-50\\%}$ (**50% decrease**)."
    },
    {
      "id": "phy-26-040",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 21 Jan 2026 S2",
      "q": "In a YDSE ($d = 0.4\\text{ mm}, D = 1\\text{ m}$), placing a transparent sheet of thickness $t = 20\\,\\mu\\text{m}$ over one slit shifts the central maximum by $20\\text{ mm}$. Find the refractive index $\\mu$ of the sheet.",
      "a": "Fringe shift $\\Delta y = \\dfrac{D}{d}(\\mu - 1)t$:\n$$\\mu - 1 = \\frac{\\Delta y \\cdot d}{D \\cdot t} = \\frac{(20\\times 10^{-3})(0.4\\times 10^{-3})}{1 \\times (20\\times 10^{-6})} = \\frac{8\\times 10^{-6}}{20\\times 10^{-6}} = 0.4$$\n$$\\mu = \\mathbf{1.4}$$"
    },
    {
      "id": "phy-26-041",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 21 Jan 2026 S2",
      "q": "In a YDSE, if the screen distance $D$ is **doubled** while keeping $\\lambda$ and $d$ fixed, how do the **linear fringe width $\\beta$** and **angular fringe width $\\theta$** change?",
      "a": "- **Linear fringe width:** $\\beta = \\dfrac{\\lambda D}{d}$ **doubles** ($\\beta' = 2\\beta$).\n- **Angular fringe width:** $\\theta = \\dfrac{\\lambda}{d}$ remains **UNCHANGED** (independent of $D$!)."
    },
    {
      "id": "phy-26-042",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 23 Jan 2026 S1",
      "q": "Two YDSE setups produce **equal fringe widths** ($\\beta_1 = \\beta_2$). If $d_1 / d_2 = 2$ and $\\lambda_1 / \\lambda_2 = 1/2$, find the ratio of screen distances $D_1 / D_2$.",
      "a": "From $\\beta_1 = \\beta_2 \\implies \\dfrac{\\lambda_1 D_1}{d_1} = \\dfrac{\\lambda_2 D_2}{d_2}$:\n$$\\frac{D_1}{D_2} = \\left(\\frac{d_1}{d_2}\\right)\\left(\\frac{\\lambda_2}{\\lambda_1}\\right) = 2 \\times 2 = \\mathbf{4}$$"
    },
    {
      "id": "phy-26-043",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 4 Apr 2026 S2",
      "q": "A thin mica sheet ($\\mu = 1.56$) is placed in front of one slit of a YDSE using $\\lambda = 450\\text{ nm}$, shifting the central maximum to the original position of the **7th bright fringe**. Find the thickness $t$ of the sheet.",
      "a": "Shift by $N = 7$ fringes means $(\\mu - 1)t = 7\\lambda$:\n$$t = \\frac{7\\lambda}{\\mu - 1} = \\frac{7 \\times 450\\text{ nm}}{1.56 - 1} = \\frac{3150}{0.56}\\text{ nm} = \\mathbf{5625\\text{ nm}} = 5.625\\,\\mu\\text{m}$$"
    },
    {
      "id": "phy-26-044",
      "type": "problem",
      "subtopic": "26.3",
      "pyq": "JEE Main 5 Apr 2026 S1",
      "q": "The fringe width in a YDSE in air is $2.4\\,\\mu\\text{m}$. If the entire setup is immersed in a liquid of refractive index $\\mu = 1.2$, find the new fringe width.",
      "a": "$$\\beta' = \\frac{\\beta}{\\mu} = \\frac{2.4\\,\\mu\\text{m}}{1.2} = \\mathbf{2.0\\,\\mu\\text{m}}$$"
    },
    {
      "id": "phy-26-045",
      "type": "problem",
      "subtopic": "26.3",
      "q": "A slab of thickness $t_1 = 10\\,\\mu\\text{m}$ and $\\mu_1 = 1.5$ is placed in front of slit $S_1$. What thickness $t_2$ of a material with $\\mu_2 = 1.25$ placed in front of $S_2$ brings the central maximum back to $y = 0$?",
      "a": "For zero net shift, optical path delays must match:\n$$(\\mu_1 - 1)t_1 = (\\mu_2 - 1)t_2 \\implies (1.5 - 1)(10\\,\\mu\\text{m}) = (1.25 - 1)t_2$$\n$$t_2 = \\frac{0.5 \\times 10}{0.25} = \\mathbf{20\\,\\mu\\text{m}}$$"
    },
    {
      "id": "phy-26-046",
      "type": "problem",
      "subtopic": "26.3",
      "q": "In a YDSE, the slit separation is $d = 4.2\\lambda$. Find the total number of **bright** fringes and **dark** fringes observed on a very wide screen.",
      "a": "- **Bright fringes:** $|n| \\le d/\\lambda = 4.2 \\implies n \\in \\{-4, -3, \\dots, 0, \\dots, +4\\}$, so $2(4) + 1 = \\mathbf{9}$ bright fringes.\n- **Dark fringes:** $|n - \\frac{1}{2}| \\le 4.2 \\implies n - \\frac{1}{2} \\in \\{\\pm 0.5, \\pm 1.5, \\pm 2.5, \\pm 3.5\\}$ (since $4.5 > 4.2$), giving $2 \\times 4 = \\mathbf{8}$ dark fringes."
    },
    {
      "id": "phy-26-047",
      "type": "concept",
      "subtopic": "26.3",
      "q": "State the **Lloyd's Mirror** phase-shift rule and what happens to the central fringe at the mirror edge.",
      "a": "- Light reflects at grazing incidence from a **denser** glass mirror surface, suffering an **extra phase shift of $\\pi$** (equivalent to path difference $\\lambda/2$).\n- Therefore, constructive and destructive conditions **swap** compared to YDSE:\n  - **Central fringe** ($\\Delta x_{\\text{geom}} = 0$) is **DARK**!\n  - Bright: $\\Delta x_{\\text{geom}} = (n - \\frac{1}{2})\\lambda$; Dark: $\\Delta x_{\\text{geom}} = n\\lambda$.",
      "trap": "Reflection from a **denser** medium always adds a **$\\pi$ phase shift** (Stokes' law), whereas reflection from a **rarer** medium adds **0** phase shift (NCERT Exemplar)."
    },
    {
      "id": "phy-26-048",
      "type": "formula",
      "subtopic": "26.4",
      "q": "Write the **Fraunhofer single-slit diffraction** conditions for **minima**, **secondary maxima**, **central maximum width**, and **intensity distribution**.",
      "a": "For slit width $a$, wavelength $\\lambda$, and screen at $D$ (or lens of focal length $f$):\n- **Minima (Dark):** $a\\sin\\theta = n\\lambda \\quad (n = \\pm 1, \\pm 2, \\dots)$\n- **Secondary maxima:** $a\\sin\\theta \\approx \\left(n + \\dfrac{1}{2}\\right)\\lambda \\quad (n = \\pm 1, \\pm 2, \\dots)$\n- **Central maximum width:**\n  - Angular: $\\Delta\\theta_0 = \\dfrac{2\\lambda}{a}$ (small angle)\n  - Linear: $W_0 = \\dfrac{2\\lambda D}{a}$ (or $\\dfrac{2\\lambda f}{a}$)\n- **Secondary maximum width:** $W_s = \\dfrac{\\lambda D}{a} = \\dfrac{W_0}{2}$ (**half** the central max width!).\n- **Intensity:** $I(\\theta) = I_0\\left(\\dfrac{\\sin\\beta}{\\beta}\\right)^2$, where $\\beta = \\dfrac{\\pi a\\sin\\theta}{\\lambda}$.",
      "trap": "Don't mix up YDSE and Diffraction! In **YDSE**, $d\\sin\\theta = n\\lambda$ is **MAXIMA**; in **Single-Slit Diffraction**, $a\\sin\\theta = n\\lambda$ is **MINIMA**!",
      "diagramSvg": "<svg viewBox=\"0 0 430 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Single-Slit Fraunhofer Diffraction Intensity Pattern\">\n  <line x1=\"30\" y1=\"130\" x2=\"405\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n  <line x1=\"215\" y1=\"18\" x2=\"215\" y2=\"136\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" opacity=\"0.6\"/>\n  <path d=\"M 45,130 Q 65,123 85,130 Q 115,114 145,130 C 172,130 190,22 215,22 C 240,22 258,130 285,130 Q 315,114 345,130 Q 365,123 385,130\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"#f59e0b\" stroke-width=\"2.3\"/>\n  <text x=\"215\" y=\"14\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">I₀ (Central Max: width 2λ/a)</text>\n  <text x=\"145\" y=\"144\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">−λ/a</text>\n  <text x=\"85\" y=\"144\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">−2λ/a</text>\n  <text x=\"285\" y=\"144\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">+λ/a</text>\n  <text x=\"345\" y=\"144\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">+2λ/a</text>\n  <text x=\"215\" y=\"144\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">0</text>\n  <text x=\"315\" y=\"108\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#10b981\">≈ I₀/22</text>\n  <text x=\"370\" y=\"117\" text-anchor=\"middle\" font-size=\"9\" fill=\"#10b981\">≈ I₀/61</text>\n  <text x=\"215\" y=\"160\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Minima: a sinθ = nλ (n = ±1, ±2, …) · Secondary max: a sinθ ≈ (n+½)λ</text>\n</svg>"
    },
    {
      "id": "phy-26-049",
      "type": "concept",
      "subtopic": "26.4",
      "q": "Compare **Interference (YDSE)** vs. **Single-Slit Diffraction** across 4 key NCERT exam points.",
      "a": "| Feature | YDSE Interference | Single-Slit Diffraction |\n|---|---|---|\n| **Fringe widths** | All equal ($\\beta = \\lambda D/d$) | Central max ($2\\lambda D/a$) is **2×** secondary max ($\\lambda D/a$) |\n| **Maxima intensity** | All maxima equally bright ($I_{\\max}$) | Drops rapidly: $I_0 : \\frac{I_0}{22} : \\frac{I_0}{61}$ |\n| **Minima intensity** | Zero (if $I_1 = I_2$) | Zero at $a\\sin\\theta = n\\lambda$ |\n| **Condition $n\\lambda$** | Bright ($d\\sin\\theta = n\\lambda$) | Dark ($a\\sin\\theta = n\\lambda$) |",
      "trap": "In real YDSE with finite slit width $a$, the interference pattern is **modulated** by the single-slit diffraction envelope: $I = I_{\\max}\\cos^2\\!\\left(\\frac{\\pi d\\sin\\theta}{\\lambda}\\right)\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$!"
    },
    {
      "id": "phy-26-050",
      "type": "formula",
      "subtopic": "26.4",
      "q": "What is the **missing order** condition in a real YDSE (slit separation $d$, slit width $a$), and how many YDSE maxima fall inside the central diffraction maximum?",
      "a": "- **Missing interference orders:** Occur when a YDSE maximum ($d\\sin\\theta = m\\lambda$) coincides with a diffraction minimum ($a\\sin\\theta = p\\lambda$):\n$$\\frac{m}{p} = \\frac{d}{a} \\implies m = p\\left(\\frac{d}{a}\\right) \\quad (p = 1, 2, 3, \\dots)$$\n- **Number of YDSE maxima strictly inside the central diffraction max** ($-\\lambda/a < \\sin\\theta < +\\lambda/a$):\n  - Count integers $m$ with $|m| < d/a$.\n  - If $d/a$ is an integer $k$: strictly inside = $2k - 1$ (since $\\pm k$ are missing!). Often JEE also counts the ratio $\\dfrac{2\\lambda/a}{\\lambda/d} = \\dfrac{2d}{a}$ when stated as \"20 fringes fit in central max\" — check wording carefully!",
      "trap": "If $d = 4a$, orders $m = 4, 8, 12, \\dots$ are **missing**, leaving $2(4) - 1 = 7$ bright fringes inside the central diffraction peak ($m = -3$ to $+3$)."
    },
    {
      "id": "phy-26-051",
      "type": "formula",
      "subtopic": "26.4",
      "q": "Define **Fresnel distance $z_F$** and explain its physical significance (ray optics vs. wave optics boundary).",
      "a": "$$z_F = \\frac{a^2}{\\lambda}$$\nwhere $a$ is the aperture size and $\\lambda$ is the wavelength.\n- For $z \\ll z_F$: diffraction spreading ($z\\lambda/a$) is smaller than aperture $a$ $\\implies$ **ray optics** is valid.\n- For $z \\gtrsim z_F$: diffraction spreading dominates $\\implies$ **wave optics** must be used.\n- **Example:** For $a = 3\\text{ mm}, \\lambda = 500\\text{ nm}$, $z_F = \\dfrac{(3\\times 10^{-3})^2}{5\\times 10^{-7}} = \\mathbf{18\\text{ m}}$.",
      "trap": "NCERT Exemplar pinhole fact: as a pinhole is made **larger**, the Airy diffraction disc **shrinks** ($\\propto 1/a$) and its central intensity **increases** (as $a^4$ for fixed screen distance, since total flux $\\propto a^2$ concentrates into area $\\propto 1/a^2$)."
    },
    {
      "id": "phy-26-052",
      "type": "formula",
      "subtopic": "26.4",
      "q": "State the **Rayleigh criterion** and **Resolving Power (RP)** formulas for a **Telescope** and a **Microscope**.",
      "a": "Two point objects are **just resolved** when the central diffraction maximum of one falls on the **1st diffraction minimum** of the other.\n- **Telescope (objective diameter $D$):**\n  - Limit of resolution (minimum angular separation): $\\Delta\\theta = \\dfrac{1.22\\lambda}{D}$\n  - Resolving Power: $\\text{RP} = \\dfrac{1}{\\Delta\\theta} = \\dfrac{D}{1.22\\lambda}$\n- **Microscope (half-angle $\\theta$, medium index $\\mu$):**\n  - Limit of resolution: $d_{\\min} = \\dfrac{\\lambda}{2\\mu\\sin\\theta}$ (NCERT) or $\\dfrac{1.22\\lambda}{2\\mu\\sin\\theta}$\n  - Resolving Power: $\\text{RP} = \\dfrac{2\\mu\\sin\\theta}{\\lambda}$ (where $\\mu\\sin\\theta$ = **Numerical Aperture**).",
      "trap": "To improve microscope RP: use **oil immersion** (higher $\\mu$) and **shorter wavelength** (UV/electrons). For a telescope, increase **objective diameter $D$** (NOT focal length!)."
    },
    {
      "id": "phy-26-053",
      "type": "formula",
      "subtopic": "26.4",
      "q": "State the **Thin-Film Interference** conditions (normal incidence, film of index $n_f$ and thickness $t$) for **reflected** light in both reflection-phase cases.",
      "a": "Optical path difference between the two reflected rays is $2n_f t$. Always check **phase shifts at both boundaries** (denser reflection = $\\pi$ shift; rarer = $0$ shift):\n- **Case 1: ONE $\\pi$-shift** (e.g. air $1.0 \\to$ soap/oil $1.4 \\to$ air $1.0$, OR air $1.0 \\to$ film $2.0 \\to$ glass $1.45$):\n  - **Constructive (max reflection):** $2n_f t = \\left(m - \\dfrac{1}{2}\\right)\\lambda$\n  - **Destructive (min reflection / max transmission):** $2n_f t = m\\lambda$\n- **Case 2: ZERO or TWO $\\pi$-shifts** (e.g. anti-reflective coating: air $1.0 \\to$ MgF$_2$ $1.38 \\to$ glass $1.5$):\n  - **Constructive (max reflection):** $2n_f t = m\\lambda$\n  - **Destructive (min reflection / max transmission):** $2n_f t = \\left(m - \\dfrac{1}{2}\\right)\\lambda$ (min $t = \\dfrac{\\lambda}{4n_f}$).",
      "trap": "NEVER memorise one blind formula for thin films! Always check whether $n_1 < n_f < n_2$ (two $\\pi$-shifts $\\implies$ anti-reflection $t_{\\min} = \\lambda/(4n_f)$) or $n_1 < n_f > n_2$ (one $\\pi$-shift $\\implies$ max transmission $t_{\\min} = \\lambda/(2n_f)$)!"
    },
    {
      "id": "phy-26-054",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 27 Jan 2024 S2",
      "q": "Light of wavelength $\\lambda = 5000\\text{ \\AA}$ is incident normally on a single slit of width $a = 0.001\\text{ mm}$. Find the angular position $\\theta$ of the **first minimum**.",
      "a": "Condition for 1st diffraction minimum ($n = 1$):\n$$a\\sin\\theta = \\lambda \\implies \\sin\\theta = \\frac{5000\\times 10^{-10}}{1\\times 10^{-6}} = 0.5 \\implies \\theta = \\mathbf{30^\\circ}$$",
      "trap": "Because $\\sin\\theta = 0.5$ is NOT small, do NOT use $\\theta \\approx \\lambda/a$ in radians — always use exact $a\\sin\\theta = n\\lambda$!"
    },
    {
      "id": "phy-26-055",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "In a single-slit diffraction experiment with $\\lambda = 6000\\text{ \\AA}$ and screen distance $D = 50\\text{ cm}$, the distance between the **1st and 3rd minima** on the same side is $3\\text{ mm}$. Find the slit width $a$.",
      "a": "Position of $n^{\\text{th}}$ minimum: $y_n = \\dfrac{n\\lambda D}{a}$.\n- Distance between 1st and 3rd minima: $y_3 - y_1 = \\dfrac{2\\lambda D}{a} = 3\\times 10^{-3}\\text{ m}$.\n$$a = \\frac{2 \\times 6000\\times 10^{-10} \\times 0.5}{3\\times 10^{-3}} = \\mathbf{2\\times 10^{-4}\\text{ m}} = 0.2\\text{ mm}$$"
    },
    {
      "id": "phy-26-056",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 30 Jan 2024 S1",
      "q": "Light of wavelength $\\lambda = 400\\text{ nm}$ falls on a single slit of width $a = 0.2\\text{ mm}$, and the diffraction pattern is focused by a lens of focal length $f = 100\\text{ cm}$. Find the linear width of the **first secondary maximum**.",
      "a": "Width of any secondary maximum (between 1st and 2nd minima) is $W_s = \\dfrac{\\lambda f}{a}$:\n$$W_s = \\frac{400\\times 10^{-9} \\times 1.0}{0.2\\times 10^{-3}} = 2\\times 10^{-3}\\text{ m} = \\mathbf{2\\text{ mm}}$$",
      "trap": "The **central** maximum width is $2\\lambda f/a = 4\\text{ mm}$, whereas the **first secondary** maximum width is half of that: $\\lambda f/a = 2\\text{ mm}$!"
    },
    {
      "id": "phy-26-057",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "In a single-slit diffraction setup, $\\lambda = 6000\\text{ \\AA}$, slit width $a = 0.01\\text{ mm}$, and lens focal length $f = 20\\text{ cm}$. Find the linear width of the **central maximum**.",
      "a": "$$W_0 = \\frac{2\\lambda f}{a} = \\frac{2 \\times 6000\\times 10^{-10} \\times 0.2}{0.01\\times 10^{-3}} = \\frac{2.4\\times 10^{-7}}{10^{-5}} = 0.024\\text{ m} = \\mathbf{24\\text{ mm}}$$"
    },
    {
      "id": "phy-26-058",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 1 Feb 2024 S2",
      "q": "Microwaves of wavelength $\\lambda = 2\\text{ cm}$ pass through a rectangular slit of width $a = 4\\text{ cm}$. Find the **angular width** of the central diffraction maximum.",
      "a": "First minimum occurs at:\n$$\\sin\\theta = \\frac{\\lambda}{a} = \\frac{2}{4} = \\frac{1}{2} \\implies \\theta = 30^\\circ$$\nFull angular width of the central maximum (from $-\\theta$ to $+\\theta$):\n$$2\\theta = \\mathbf{60^\\circ}$$"
    },
    {
      "id": "phy-26-059",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 8 Apr 2024 S1",
      "q": "Light of wavelength $\\lambda = 600\\text{ nm}$ is incident on a slit of width $a = 0.4\\text{ mm}$. Find the **total angular divergence** between the **2nd minima** on either side of the central maximum.",
      "a": "Angular position of 2nd minimum on one side: $\\theta_2 = \\dfrac{2\\lambda}{a}$.\nTotal angular divergence between $+2^{\\text{nd}}$ and $-2^{\\text{nd}}$ minima:\n$$2\\theta_2 = \\frac{4\\lambda}{a} = \\frac{4 \\times 600\\times 10^{-9}}{0.4\\times 10^{-3}} = \\mathbf{6\\times 10^{-3}\\text{ rad}}$$"
    },
    {
      "id": "phy-26-060",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 22 Jan 2025 S2",
      "q": "A thin transparent film of refractive index $n = 2.0$ is coated on glass ($n_g = 1.45$). Find the minimum non-zero thickness $t$ for **maximum transmission** of light of wavelength $\\lambda = 550\\text{ nm}$ at normal incidence.",
      "a": "Boundaries: air ($1.0$) $\\to$ film ($2.0$) $\\to$ glass ($1.45$).\n- Reflection at air–film has a **$\\pi$ phase shift** ($1.0 < 2.0$), while film–glass has **0 shift** ($2.0 > 1.45$).\n- Maximum transmission $\\iff$ **destructive interference in reflection**:\n$$2nt = m\\lambda \\quad (m = 1\\text{ for minimum }t > 0)$$\n$$t = \\frac{550\\text{ nm}}{2 \\times 2.0} = \\mathbf{137.5\\text{ nm}}$$",
      "trap": "Notice $n_{\\text{film}} > n_{\\text{glass}}$ here! If someone blindly used $t = \\lambda/(4n) = 68.75\\text{ nm}$ (which is only for $n_1 < n_f < n_2$), they would get maximum **reflection** instead of maximum transmission!"
    },
    {
      "id": "phy-26-061",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 28 Jan 2025 S2",
      "q": "A circular liquid film ($n = 1.4$, radius $r = 1.8\\text{ cm}$) is illuminated normally by $\\lambda = 560\\text{ nm}$. As liquid evaporates uniformly, reflected intensity goes from one minimum to the next every $12\\text{ s}$. Find the volume evaporation rate $\\dfrac{dV}{dt}$.",
      "a": "Successive minima in reflection differ in film thickness by $\\Delta t = \\dfrac{\\lambda}{2n}$:\n$$\\Delta t = \\frac{560\\times 10^{-9}}{2 \\times 1.4} = 2\\times 10^{-7}\\text{ m}$$\nVolume evaporated in $12\\text{ s}$ is $\\Delta V = \\pi r^2 \\Delta t$:\n$$\\frac{dV}{dt} = \\frac{\\pi (1.8\\times 10^{-2})^2 (2\\times 10^{-7})}{12} = \\frac{\\pi (3.24\\times 10^{-4})(2\\times 10^{-7})}{12} = \\mathbf{54\\pi \\times 10^{-13}\\text{ m}^3/\\text{s}}$$"
    },
    {
      "id": "phy-26-062",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 2 Apr 2025 S1",
      "q": "In single-slit diffraction with $\\lambda = 628\\text{ nm}$, the angular separation between the **2nd minimum on the left** and the **3rd minimum on the right** is $30^\\circ$. Find the slit width $a$ (take $\\pi = 3.14$).",
      "a": "Total angular separation $= \\theta_2 + \\theta_3 = \\dfrac{2\\lambda}{a} + \\dfrac{3\\lambda}{a} = \\dfrac{5\\lambda}{a} = 30^\\circ = \\dfrac{\\pi}{6}\\text{ rad}$:\n$$a = \\frac{5\\lambda}{\\pi/6} = \\frac{30 \\times 628\\times 10^{-9}}{3.14} = 6\\times 10^{-6}\\text{ m} = \\mathbf{6\\,\\mu\\text{m}}$$"
    },
    {
      "id": "phy-26-063",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 4 Apr 2025 S2",
      "q": "In a double-slit experiment with slit separation $d = 1.5\\text{ mm}$, **20** interference maxima fall within the central diffraction maximum of each slit. Find the slit width $a$.",
      "a": "Equating the angular width of the central diffraction maximum to 20 YDSE angular fringe widths:\n$$\\frac{2\\lambda}{a} = 20\\left(\\frac{\\lambda}{d}\\right) \\implies a = \\frac{d}{10} = \\frac{1.5\\text{ mm}}{10} = \\mathbf{0.15\\text{ mm}}$$"
    },
    {
      "id": "phy-26-064",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 2 Apr 2026 S1",
      "q": "Light of wavelength $\\lambda = 628\\text{ nm}$ passes through a single slit of width $a = 0.2\\text{ mm}$. Find the angular width of the central maximum in **degrees** (take $\\pi = 3.14$).",
      "a": "$$\\Delta\\theta_0 = \\frac{2\\lambda}{a} = \\frac{2 \\times 628\\times 10^{-9}}{0.2\\times 10^{-3}} = 6.28\\times 10^{-3}\\text{ rad}$$\nConvert to degrees ($180^\\circ/\\pi$):\n$$\\Delta\\theta_0 = 6.28\\times 10^{-3} \\times \\frac{180^\\circ}{3.14} = 2\\times 10^{-3} \\times 180^\\circ = \\mathbf{0.36^\\circ}$$"
    },
    {
      "id": "phy-26-065",
      "type": "problem",
      "subtopic": "26.4",
      "pyq": "JEE Main 8 Apr 2026 S2",
      "q": "A telescope is required to resolve two stars separated by $\\theta = 3\\times 10^{-7}\\text{ rad}$ using light of wavelength $\\lambda = 500\\text{ nm}$. Find the minimum diameter $D$ of its objective lens.",
      "a": "By Rayleigh's criterion for a circular aperture:\n$$\\theta = \\frac{1.22\\lambda}{D} \\implies D = \\frac{1.22 \\times 500\\times 10^{-9}}{3\\times 10^{-7}} = \\frac{6.1}{3}\\text{ m} \\approx \\mathbf{2.03\\text{ m} = 203\\text{ cm}}$$"
    },
    {
      "id": "phy-26-066",
      "type": "concept",
      "subtopic": "26.4",
      "q": "Why does **sound** diffract readily around doors and corners ($\\sim 1\\text{ m}$), whereas **visible light** casts sharp shadows?",
      "a": "- Observable diffraction requires aperture/obstacle size $a$ to be **comparable to wavelength $\\lambda$**.\n- Audible sound has $\\lambda \\sim 0.02\\text{ m}$ to $17\\text{ m}$ (comparable to doorways/pillars) $\\implies$ strong diffraction.\n- Visible light has $\\lambda \\sim 400\\text{–}700\\text{ nm} \\ll 1\\text{ m}$ $\\implies$ negligible bending at macroscopic edges."
    },
    {
      "id": "phy-26-067",
      "type": "concept",
      "subtopic": "26.4",
      "q": "What happens to a single-slit diffraction pattern if (a) the slit width $a$ is **halved**, and (b) **red light** is replaced by **violet light**?",
      "a": "- **(a) $a$ halved:** Central maximum width ($2\\lambda D/a$) **doubles** (pattern spreads out), while central peak intensity drops (less flux spread over a wider area).\n- **(b) Red $\\to$ Violet ($\\lambda$ decreases):** Central maximum width **decreases** (pattern shrinks toward the center)."
    },
    {
      "id": "phy-26-068",
      "type": "formula",
      "subtopic": "26.5",
      "q": "State **Malus's Law** and the intensity transmitted when **unpolarised light** of intensity $I_0$ passes through a polariser $P_1$ and then an analyser $P_2$ at angle $\\theta$.",
      "a": "- **Unpolarised light $\\to$ ideal polariser $P_1$:** Transmitted intensity is ALWAYS **halved** ($I_1 = \\dfrac{I_0}{2}$), independent of $P_1$'s orientation (since $\\langle\\cos^2\\alpha\\rangle = 1/2$).\n- **Plane-polarised light ($I_1$) $\\to$ analyser $P_2$ at angle $\\theta$ (Malus's Law):**\n$$I_2 = I_1\\cos^2\\theta = \\frac{I_0}{2}\\cos^2\\theta$$\n- **Amplitude transmission:** $E_2 = E_1\\cos\\theta$.",
      "trap": "NEVER forget the first **$1/2$ factor** when starting with **unpolarised** light! Only **already-polarised** light starts with $I_1\\cos^2\\theta$ directly."
    },
    {
      "id": "phy-26-069",
      "type": "formula",
      "subtopic": "26.5",
      "q": "State **Brewster's Law** for polarisation by reflection, the angle between reflected and refracted rays, and the relation between **Brewster angle $i_p$** and **critical angle $i_c$**.",
      "a": "- **Brewster's Law:** When light goes from medium $n_1$ to $n_2$ at incident angle $i_p$:\n$$\\tan i_p = \\frac{n_2}{n_1} = \\mu$$\n- **Orthogonality:** Reflected and refracted rays are **perpendicular**: $i_p + r = 90^\\circ$.\n- **Polarisation states:**\n  - **Reflected ray:** **100% plane-polarised** perpendicular to the plane of incidence (zero $\\vec{E}$-component in the plane of incidence).\n  - **Refracted (transmitted) ray:** **Partially polarised** (never 100% polarised!).\n- **Link with critical angle** ($\\sin i_c = 1/\\mu$): $\\sin i_c = \\cot i_p$.",
      "trap": "NCERT Exemplar classic trap: if you view the **refracted** beam at Brewster's angle through a rotating polaroid, the intensity varies between a max and a **non-zero minimum** (2 non-zero minima per $360^\\circ$ rotation — it NEVER reaches zero!).",
      "diagramSvg": "<svg viewBox=\"0 0 430 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Brewster Angle Reflection and Polarisation\">\n  <rect x=\"20\" y=\"88\" width=\"390\" height=\"62\" fill=\"#3b82f6\" fill-opacity=\"0.13\"/>\n  <line x1=\"20\" y1=\"88\" x2=\"410\" y2=\"88\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n  <line x1=\"215\" y1=\"15\" x2=\"215\" y2=\"152\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" opacity=\"0.6\"/>\n  <line x1=\"95\" y1=\"22\" x2=\"215\" y2=\"88\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/>\n  <line x1=\"215\" y1=\"88\" x2=\"335\" y2=\"22\" stroke=\"#10b981\" stroke-width=\"2.2\"/>\n  <line x1=\"215\" y1=\"88\" x2=\"258\" y2=\"148\" stroke=\"#ef4444\" stroke-width=\"2\"/>\n  <circle cx=\"255\" cy=\"66\" r=\"3\" fill=\"#10b981\"/>\n  <circle cx=\"290\" cy=\"47\" r=\"3\" fill=\"#10b981\"/>\n  <text x=\"125\" y=\"24\" font-size=\"9.5\" font-weight=\"700\" fill=\"#f59e0b\">Unpolarised (i_p)</text>\n  <text x=\"342\" y=\"34\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">100% ⊥-polarised</text>\n  <text x=\"342\" y=\"47\" font-size=\"9\" fill=\"#10b981\">(dots only)</text>\n  <text x=\"268\" y=\"138\" font-size=\"9.5\" font-weight=\"700\" fill=\"#ef4444\">Partially polarised (r)</text>\n  <text x=\"235\" y=\"82\" font-size=\"9.5\" font-weight=\"700\" fill=\"currentColor\">90°</text>\n  <text x=\"36\" y=\"79\" font-size=\"9.5\" fill=\"currentColor\">n₁</text>\n  <text x=\"36\" y=\"106\" font-size=\"9.5\" font-weight=\"700\" fill=\"#3b82f6\">n₂</text>\n  <text x=\"215\" y=\"162\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">tan(i_p) = n₂/n₁  ·  i_p + r = 90°  ·  Malus: I = I₀ cos²θ</text>\n</svg>"
    },
    {
      "id": "phy-26-070",
      "type": "concept",
      "subtopic": "26.5",
      "q": "How do you distinguish **unpolarised**, **partially polarised**, and **completely plane-polarised** light using a single rotating Polaroid?",
      "a": "Rotate the Polaroid through $360^\\circ$ and watch transmitted intensity $I$:\n- **Unpolarised:** $I$ remains **constant** (no variation).\n- **Partially polarised:** $I$ varies smoothly between $I_{\\max}$ and a **non-zero** $I_{\\min} > 0$ (2 maxima and 2 minima per full rotation).\n- **Completely plane-polarised:** $I$ varies between $I_{\\max}$ and **zero** ($I_{\\min} = 0$, complete extinction twice per full rotation).",
      "trap": "Circularly polarised light ALSO gives constant intensity through a simple Polaroid (needs a quarter-wave plate to distinguish from unpolarised light)."
    },
    {
      "id": "phy-26-071",
      "type": "concept",
      "subtopic": "26.5",
      "q": "Explain **polarisation by scattering** (Rayleigh scattering) — why is skylight at $90^\\circ$ to the Sun plane-polarised?",
      "a": "- Unpolarised sunlight drives electrons in air molecules to oscillate **perpendicular** to the incident ray.\n- An oscillating dipole radiates **zero** electromagnetic wave along its oscillation axis.\n- Therefore, an observer looking at **$90^\\circ$** to the sunlight direction receives vibrations **only perpendicular** to the plane containing the Sun, the molecule, and the observer $\\implies$ **plane-polarised** scattered light.",
      "trap": "Sound waves in air are **longitudinal**, so they **cannot** be polarised!"
    },
    {
      "id": "phy-26-072",
      "type": "problem",
      "subtopic": "26.5",
      "pyq": "JEE Main 27 Jan 2024 S2",
      "q": "Unpolarised light of intensity $I_0$ passes through two **crossed** polaroids $P_1$ and $P_3$ (angle $90^\\circ$). A third polaroid $P_2$ is inserted between them at angle $\\theta$ to $P_1$. Find $\\theta$ for **maximum** transmitted intensity and that maximum value.",
      "a": "- After $P_1$: $I_1 = \\dfrac{I_0}{2}$.\n- After $P_2$ (at $\\theta$): $I_2 = \\dfrac{I_0}{2}\\cos^2\\theta$.\n- After $P_3$ (at $90^\\circ - \\theta$ to $P_2$):\n$$I_3 = \\frac{I_0}{2}\\cos^2\\theta\\sin^2\\theta = \\frac{I_0}{8}\\sin^2(2\\theta)$$\n- Maximum occurs when $\\sin(2\\theta) = 1 \\implies \\mathbf{\\theta = 45^\\circ}$, giving $I_{\\max} = \\mathbf{\\dfrac{I_0}{8}}$."
    },
    {
      "id": "phy-26-073",
      "type": "problem",
      "subtopic": "26.5",
      "pyq": "JEE Main 30 Jan 2024 S2",
      "q": "Unpolarised light of intensity $I_0$ passes through polaroid $A$, and then through polaroid $B$ whose pass axis is at $45^\\circ$ to $A$. Find the emergent intensity.",
      "a": "- After $A$: $I_A = \\dfrac{I_0}{2}$.\n- After $B$ (Malus's law at $\\theta = 45^\\circ$):\n$$I_B = \\frac{I_0}{2}\\cos^2(45^\\circ) = \\frac{I_0}{2}\\left(\\frac{1}{2}\\right) = \\mathbf{\\frac{I_0}{4}}$$"
    },
    {
      "id": "phy-26-074",
      "type": "problem",
      "subtopic": "26.5",
      "pyq": "JEE Main 24 Jan 2025 S2",
      "q": "In a YDSE illuminated by unpolarised light (each slit would give intensity $I_0$ without polaroids), orthogonal polaroids $P_1$ ($0^\\circ$) and $P_2$ ($90^\\circ$) cover $S_1$ and $S_2$. A third polaroid $P_3$ at $45^\\circ$ is placed right before the screen. Find the intensity at a point where $\\Delta x = \\lambda/3$.",
      "a": "1. After $P_1$ and $P_2$, each slit transmits $I_0/2$ (orthogonally polarised — cannot interfere yet).\n2. Passing through $P_3$ at $45^\\circ$ projects BOTH beams onto the **same** $45^\\circ$ axis (restoring interference!), each with intensity $I_s = \\dfrac{I_0}{2}\\cos^2 45^\\circ = \\dfrac{I_0}{4}$.\n3. At $\\Delta x = \\lambda/3$, $\\phi = 2\\pi/3$:\n$$I = 4I_s\\cos^2\\!\\left(\\frac{\\phi}{2}\\right) = 4\\left(\\frac{I_0}{4}\\right)\\cos^2\\!\\left(\\frac{\\pi}{3}\\right) = I_0\\left(\\frac{1}{4}\\right) = \\mathbf{\\frac{I_0}{4}}$$",
      "trap": "Without $P_3$, orthogonal polaroids on $S_1$ and $S_2$ destroy interference completely ($I = I_0/2 + I_0/2 = I_0$ uniform). Adding $P_3$ at $45^\\circ$ acts as a **quantum/classical eraser**, restoring fringes!"
    },
    {
      "id": "phy-26-075",
      "type": "problem",
      "subtopic": "26.5",
      "pyq": "JEE Main 23 Jan 2026 S2",
      "q": "Unpolarised light hits a glass surface ($n = 1.52$) at Brewster's angle $i_p = 57.7^\\circ$. Find the **angle of refraction** $r$.",
      "a": "At Brewster's angle, the reflected and refracted rays are perpendicular ($i_p + r = 90^\\circ$):\n$$r = 90^\\circ - 57.7^\\circ = \\mathbf{32.3^\\circ}$$"
    },
    {
      "id": "phy-26-076",
      "type": "problem",
      "subtopic": "26.5",
      "pyq": "JEE Main 24 Jan 2026 S1",
      "q": "Light travels from a medium of refractive index $n_1 = 2$ into a denser medium of refractive index $n_2 = 2\\sqrt{3}$. Find the **Brewster (polarising) angle** $i_p$.",
      "a": "$$\\tan i_p = \\frac{n_2}{n_1} = \\frac{2\\sqrt{3}}{2} = \\sqrt{3} \\implies i_p = \\mathbf{60^\\circ}$$"
    },
    {
      "id": "phy-26-077",
      "type": "problem",
      "subtopic": "26.5",
      "pyq": "JEE Main 4 Apr 2026 S2",
      "q": "When unpolarised light is incident on a dielectric surface at Brewster's angle, what is the component of the **reflected electric field** lying **in the plane of incidence**?",
      "a": "**Zero.**\n- At Brewster's angle, the reflected and refracted rays are at $90^\\circ$.\n- Dipoles oscillating in the plane of incidence point **along** the reflected ray direction and radiate zero energy along their axis, so only the component **perpendicular** to the plane of incidence is reflected."
    },
    {
      "id": "phy-26-078",
      "type": "problem",
      "subtopic": "26.5",
      "pyq": "JEE Main 6 Apr 2026 S1",
      "q": "Unpolarised light of intensity $I_0$ passes through two **parallel** polaroids with an optically active sugar solution placed between them. If the emergent intensity is $\\dfrac{3}{8}I_0$, find the angle $\\theta$ by which the solution rotates the plane of polarisation.",
      "a": "- After the 1st polaroid: $I_1 = \\dfrac{I_0}{2}$.\n- The solution rotates the polarisation plane by $\\theta$, so it hits the 2nd (parallel) polaroid at angle $\\theta$:\n$$I_2 = \\frac{I_0}{2}\\cos^2\\theta = \\frac{3}{8}I_0 \\implies \\cos^2\\theta = \\frac{3}{4} \\implies \\cos\\theta = \\frac{\\sqrt{3}}{2} \\implies \\theta = \\mathbf{30^\\circ}$$"
    },
    {
      "id": "phy-26-079",
      "type": "problem",
      "subtopic": "26.5",
      "q": "Unpolarised light of intensity $I_0$ passes sequentially through three polaroids $P_1, P_2, P_3$ where $P_2$ is at $30^\\circ$ to $P_1$, and $P_3$ is at $60^\\circ$ to $P_1$ (on the same side). Find the final transmitted intensity.",
      "a": "- Angle between $P_1$ and $P_2$ is $30^\\circ$; angle between $P_2$ and $P_3$ is $60^\\circ - 30^\\circ = 30^\\circ$.\n$$I_3 = \\frac{I_0}{2}\\cos^2(30^\\circ)\\cos^2(30^\\circ) = \\frac{I_0}{2}\\left(\\frac{3}{4}\\right)^2 = \\mathbf{\\frac{9}{32}I_0}$$"
    },
    {
      "id": "phy-26-080",
      "type": "concept",
      "subtopic": "26.5",
      "q": "How does **Brewster's angle $i_p$** depend on the **wavelength $\\lambda$** of light (for normal dispersion in glass)?",
      "a": "- By Cauchy's formula, refractive index $\\mu$ **decreases** as wavelength $\\lambda$ increases ($\\mu_{\\text{violet}} > \\mu_{\\text{red}}$).\n- Since $\\tan i_p = \\mu$:\n$$i_{p,\\text{violet}} > i_{p,\\text{red}}$$\n- Therefore, **white light cannot be completely polarised by reflection at a single angle** — each colour has its own slightly different Brewster angle."
    }
  ]
});
