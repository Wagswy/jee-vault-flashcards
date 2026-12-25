// Auto-generated & Python-verified JEE Vault Chapter: phy-01
window.JEE_REGISTER_CHAPTER({
  "id": "phy-01",
  "subject": "Physics",
  "unit": "Units & Measurements",
  "ncert": "Class 11 Physics, Ch. 1 (New) / Ch. 2 (Old)",
  "priority": 19,
  "cards": [
    {
      "id": "phy-01-001",
      "type": "concept",
      "subtopic": "SI & Practical Units",
      "q": "List the 7 SI base quantities (with units/symbols) and 2 dimensionless supplementary units.",
      "a": "<b>7 SI Base Quantities</b>: Length ($\\text{m}$), Mass ($\\text{kg}$), Time ($\\text{s}$), Electric current ($\\text{A}$), Thermodynamic temperature ($\\text{K}$), Amount of substance ($\\text{mol}$), Luminous intensity ($\\text{cd}$).<br><b>2 Supplementary Units</b> (have units, NO dimensions): Plane angle (radian, $\\text{rad} = s/r$) and Solid angle (steradian, $\\text{sr} = A/r^2$).",
      "trap": "Watch out: radian and steradian have SI units but are dimensionless ($[M^0L^0T^0]$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-002",
      "type": "concept",
      "subtopic": "SI & Practical Units",
      "q": "[NCERT Exemplar] Give the exact values and physical quantity of: $1\\text{ AU}$, $1\\text{ light year (ly)}$, $1\\text{ parsec}$, $1\\text{ Å}$, $1\\text{ fermi}$, and $1\\text{ barn}$.",
      "a": "• $1\\text{ AU} = 1.496 \\times 10^{11}\\text{ m}$ (length)<br>• $1\\text{ ly} = 9.46 \\times 10^{15}\\text{ m}$ (length, NOT time!)<br>• $1\\text{ parsec} = 3.08 \\times 10^{16}\\text{ m} \\approx 3.26\\text{ ly} \\approx 2.06 \\times 10^5\\text{ AU}$ (length)<br>• $1\\text{ Å} = 10^{-10}\\text{ m}$; $1\\text{ fm} = 10^{-15}\\text{ m}$ (length)<br>• $1\\text{ barn} = 10^{-28}\\text{ m}^2$ (nuclear cross-sectional area).",
      "trap": "Exemplar Q18 trap: Both 'light year' and 'parsec' are units of <b>distance</b>, NEVER time!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-003",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[NCERT Exemplar] Give one example each of: (a) a quantity with unit but no dimensions, (b) neither unit nor dimensions, (c) a constant with a unit, (d) a constant with no unit.",
      "a": "• (a) <b>Plane angle</b> ($\\text{rad}$) or <b>Solid angle</b> ($\\text{sr}$)<br>• (b) <b>Strain</b>, refractive index, or relative density<br>• (c) <b>Universal gravitational constant $G$</b>, $h$, $c$, $R$<br>• (d) <b>$\\pi$</b>, $e$, or Reynolds number.",
      "trap": "A dimensionless quantity CAN have a unit (e.g., radian), but a unitless quantity is ALWAYS dimensionless.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-004",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[NCERT Exemplar] An atom has radius $\\sim 1\\text{ Å}$ and a nucleus has radius $\\sim 1\\text{ fm}$. By how many orders of magnitude is the atomic volume larger than the nuclear volume?",
      "a": "$$\\frac{V_\\text{atom}}{V_\\text{nucleus}} = \\left(\\frac{R_a}{R_n}\\right)^3 = \\left(\\frac{10^{-10}}{10^{-15}}\\right)^3 = (10^5)^3 = \\mathbf{10^{15}}$$<br>Atomic volume is <b>15 orders of magnitude</b> larger.",
      "trap": "Don't forget to CUBE the linear ratio ($10^5 \\to 10^{15}$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-005",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[NCERT Exemplar] Calculate the solid angle subtended by an area of $1\\text{ cm}^2$ at a point situated symmetrically $5\\text{ cm}$ away.",
      "a": "$$\\Omega = \\frac{\\Delta A}{r^2} = \\frac{1\\text{ cm}^2}{(5\\text{ cm})^2} = \\frac{1}{25} = \\mathbf{0.04\\text{ sr}}$$",
      "trap": "Ensure area and $r^2$ are in the same units ($\\text{cm}^2$ or $\\text{m}^2$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-006",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[NCERT Exemplar] What is $1\\text{ u}$ (unified atomic mass unit) in kg, and why is writing '$1\\text{ u} = 931.5\\text{ MeV}$' dimensionally incorrect?",
      "a": "• $1\\text{ u} = \\frac{1}{12} m(^{12}\\text{C}) = 1.66 \\times 10^{-27}\\text{ kg}$.<br>• Writing $1\\text{ u} = 931.5\\text{ MeV}$ equates mass ($[M]$) to energy ($[ML^2T^{-2}]$), which is dimensionally invalid. The correct dimensional form is <b>$1\\text{ u} \\cdot c^2 = 931.5\\text{ MeV}$</b> (or $1\\text{ u} = 931.5\\text{ MeV}/c^2$).",
      "trap": "Mass of atoms/molecules is measured using a <b>mass spectrograph</b>; time is measured most precisely by an <b>atomic clock</b> ($1\\text{ s}$ in $10^{13}\\text{ s}$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-007",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[NCERT Exemplar] In the oleic acid experiment, $1\\text{ mL}$ oleic acid is mixed with $19\\text{ mL}$ alcohol; then $1\\text{ mL}$ of this solution is diluted to $20\\text{ mL}$ with alcohol. If $1\\text{ mL}$ of the final solution has $n$ drops, find the volume of oleic acid in $1$ drop.",
      "a": "Concentration after two $1:20$ dilutions $= \\frac{1}{20} \\times \\frac{1}{20} = \\frac{1}{400}\\text{ mL}$ oleic acid per mL of solution.<br>Volume of $1$ drop $= 1/n\\text{ mL}$, so oleic acid in $1$ drop $= \\mathbf{\\frac{1}{400n}\\text{ mL}}$.<br>Lycopodium powder marks the circular boundary of the monomolecular film on water.",
      "trap": "Oleic acid is dissolved in alcohol because it does not dissolve in water, and the alcohol evaporates/dissolves leaving a single-molecule-thick oil film.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-008",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[JEE Main 29 Jan 2025, Shift 2] Match List-I with List-II: (A) Magnetic induction, (B) Magnetic intensity, (C) Magnetic flux, (D) Magnetic moment with (I) $\\text{A m}^2$, (II) Weber, (III) Gauss, (IV) $\\text{A m}^{-1}$.",
      "a": "• (A) Magnetic induction ($B$) $\\to$ <b>Gauss</b> (CGS; $1\\text{ T} = 10^4\\text{ G}$)<br>• (B) Magnetic intensity ($H$) $\\to$ <b>$\\text{A m}^{-1}$</b><br>• (C) Magnetic flux ($\\Phi_B$) $\\to$ <b>Weber</b> ($1\\text{ Wb} = 1\\text{ T m}^2$)<br>• (D) Magnetic moment ($M = IA$) $\\to$ <b>$\\text{A m}^2$</b>.",
      "trap": "Do not confuse magnetic intensity $H$ ($\\text{A m}^{-1}$) with magnetic dipole moment $M$ ($\\text{A m}^2$ or $\\text{J T}^{-1}$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-009",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[JEE Main 2 Apr 2025, Shift 2] Match SI units: (A) Heat capacity, (B) Specific heat capacity, (C) Latent heat, (D) Thermal conductivity.",
      "a": "• (A) Heat capacity ($C = \\Delta Q/\\Delta T$) $\\to$ <b>$\\text{J K}^{-1}$</b><br>• (B) Specific heat ($s = \\Delta Q/(m\\Delta T)$) $\\to$ <b>$\\text{J kg}^{-1}\\text{K}^{-1}$</b><br>• (C) Latent heat ($L = \\Delta Q/m$) $\\to$ <b>$\\text{J kg}^{-1}$</b><br>• (D) Thermal conductivity ($k = \\frac{Q L}{A t \\Delta T}$) $\\to$ <b>$\\text{J m}^{-1}\\text{K}^{-1}\\text{s}^{-1}$</b> ($= \\text{W m}^{-1}\\text{K}^{-1}$).",
      "trap": "Latent heat has dimensions $[L^2T^{-2}]$ (same as gravitational potential and $v^2$!), independent of mass $M$ and temperature $K$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-010",
      "type": "problem",
      "subtopic": "SI & Practical Units",
      "q": "[NCERT Exemplar] Young's modulus of steel is $1.9 \\times 10^{11}\\text{ N m}^{-2}$. Express it in CGS units ($\\text{dyne cm}^{-2}$).",
      "a": "$1\\text{ N} = 10^5\\text{ dyne}$ and $1\\text{ m}^2 = 10^4\\text{ cm}^2$, so $1\\text{ N m}^{-2} = 10\\text{ dyne cm}^{-2}$.<br>$$Y = 1.9 \\times 10^{11} \\times 10 = \\mathbf{1.9 \\times 10^{12}\\text{ dyne cm}^{-2}}$$",
      "trap": "Handy conversion: $1\\text{ Pa} = 10\\text{ dyne cm}^{-2}$, and $1\\text{ Poiseuille (Pa s)} = 10\\text{ Poise}$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-011",
      "type": "concept",
      "subtopic": "Dimensional Analysis",
      "q": "List the 6 most tested pairs of physical quantities that share identical dimensional formulas in JEE Main.",
      "a": "1. <b>Work, Energy, Torque, Couple, Torsional constant</b>: $[ML^2T^{-2}]$<br>2. <b>Angular momentum, Planck's constant ($h$), Angular impulse</b>: $[ML^2T^{-1}]$<br>3. <b>Pressure, Stress, Young's/Bulk/Shear modulus, Energy density ($u$)</b>: $[ML^{-1}T^{-2}]$<br>4. <b>Linear momentum, Impulse</b>: $[MLT^{-1}]$<br>5. <b>Surface tension, Spring constant, Surface energy per unit area</b>: $[MT^{-2}]$<br>6. <b>Latent heat, Gravitational potential, $v^2$</b>: $[L^2T^{-2}]$.",
      "trap": "Classic non-matches: Tension ($[MLT^{-2}]$) $\\neq$ Surface tension ($[MT^{-2}]$); Linear momentum ($[MLT^{-1}]$) $\\neq$ Torque ($[ML^2T^{-2}]$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-012",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 27 Jan 2024, Shift 1] Evaluate:<br>Statement I: Planck's constant and angular momentum have the same dimensions.<br>Statement II: Linear momentum and moment of force have the same dimensions.",
      "a": "<b>Statement I is true, Statement II is false</b>.<br>• $[h] = [E/\\nu] = [ML^2T^{-1}] = [L]$ (angular momentum).<br>• Linear momentum $[p] = [MLT^{-1}]$, whereas moment of force (torque) $[\\tau] = [ML^2T^{-2}]$.",
      "trap": "'Moment of force' = torque, NOT impulse.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-013",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 30 Jan 2024, Shift 1] Match: (A) Coefficient of viscosity, (B) Surface tension, (C) Angular momentum, (D) Rotational kinetic energy.",
      "a": "• (A) Viscosity $[\\eta] = [F/(Av/y)] = \\mathbf{[ML^{-1}T^{-1}]}$<br>• (B) Surface tension $[S] = [F/l] = \\mathbf{[ML^0T^{-2}]}$<br>• (C) Angular momentum $[L] = \\mathbf{[ML^2T^{-1}]}$<br>• (D) Rotational KE $[\\frac{1}{2}I\\omega^2] = \\mathbf{[ML^2T^{-2}]}$.",
      "trap": "Quick check for viscosity: Stokes' law $F = 6\\pi\\eta r v \\implies [\\eta] = [MLT^{-2}]/([L][LT^{-1}]) = [ML^{-1}T^{-1}]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-014",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 1 Feb 2024, Shift 1] Find the dimensional formula of angular impulse.",
      "a": "Angular impulse $= \\tau \\cdot \\Delta t = \\Delta L$:<br>$$[\\tau][t] = [ML^2T^{-2}][T] = \\mathbf{[ML^2T^{-1}]}$$",
      "trap": "Matches both angular momentum ($L$) and Planck's constant ($h$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-015",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 5 Apr 2024, Shift 1] If $G$ is the universal gravitational constant and $u$ is energy density, which physical quantity has the dimensions of $\\sqrt{uG}$?",
      "a": "$[u] = [ML^{-1}T^{-2}]$ and $[G] = [M^{-1}L^3T^{-2}]$.<br>$[uG] = [L^2T^{-4}] \\implies [\\sqrt{uG}] = \\mathbf{[LT^{-2}]}$, which is <b>acceleration (force per unit mass)</b>.",
      "trap": "Notice $M$ cancels completely in $uG$: $M^1 \\cdot M^{-1} = M^0$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-016",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 22 Jan 2025, Shift 2] Find the dimensional formula of capacitance ($C$) in terms of mass ($M$), length ($L$), time ($T$), and charge ($\\text{C}$).",
      "a": "$C = \\frac{q}{V} = \\frac{q^2}{W}$ (since $V = W/q$):<br>$$[C] = \\frac{[\\text{C}^2]}{[ML^2T^{-2}]} = \\mathbf{[\\text{C}^2 M^{-1} L^{-2} T^2]}$$",
      "trap": "Read the base symbols carefully! When charge $\\text{C}$ (or $Q$) is used instead of current $A$, do not substitute $Q = AT$; keep $Q$ directly.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-017",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 23 Jan 2025, Shift 2] Match: (A) Permeability of free space $\\mu_0$, (B) Magnetic field $B$, (C) Magnetic moment $M$, (D) Torsional constant $c$.",
      "a": "• (A) $[\\mu_0] = [F/I^2] = \\mathbf{[MLT^{-2}A^{-2}]}$<br>• (B) $[B] = [F/(IL)] = \\mathbf{[MT^{-2}A^{-1}]}$<br>• (C) $[M] = [IA] = \\mathbf{[L^2A]}$<br>• (D) Torsional constant $[c] = [\\tau/\\theta] = \\mathbf{[ML^2T^{-2}]}$.",
      "trap": "Fastest way to get $[\\mu_0]$: Force per unit length $F/l = \\frac{\\mu_0 I_1 I_2}{2\\pi d} \\implies [\\mu_0] = [F/I^2] = [MLT^{-2}A^{-2}]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-018",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 28 Jan 2025, Shift 1] Modulus of elasticity per unit torque has dimensions $[M^a L^b T^c]$. Given $b = -3$, find $c$.",
      "a": "$[Y] = [ML^{-1}T^{-2}]$ and $[\\tau] = [ML^2T^{-2}]$.<br>$$\\left[\\frac{Y}{\\tau}\\right] = \\frac{[ML^{-1}T^{-2}]}{[ML^2T^{-2}]} = [M^0 L^{-3} T^0]$$<br>So $a = 0, b = -3, c = \\mathbf{0}$.",
      "trap": "Both modulus of elasticity and torque have $M^1 T^{-2}$, so only length remains ($L^{-1}/L^2 = L^{-3}$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-019",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 28 Jan 2025, Shift 2] Match: (A) Angular impulse, (B) Latent heat, (C) Electrical resistivity $\\rho$, (D) Electromotive force (EMF).",
      "a": "• (A) Angular impulse $= \\mathbf{[ML^2T^{-1}]}$<br>• (B) Latent heat $= [Q/m] = \\mathbf{[M^0L^2T^{-2}]}$<br>• (C) Resistivity $[\\rho] = [RA/l] = \\mathbf{[ML^3T^{-3}A^{-2}]}$<br>• (D) EMF $[V] = [W/q] = \\mathbf{[ML^2T^{-3}A^{-1}]}$.",
      "trap": "Remember $[R] = [ML^2T^{-3}A^{-2}]$, so $[\\rho] = [R \\cdot L] = [ML^3T^{-3}A^{-2}]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-020",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 29 Jan 2025, Shift 1] Identify the pair that does NOT have the same dimensions:<br>(A) Surface tension and impulse (B) Pressure and Young's modulus (C) Angular momentum and Planck's constant (D) Torque and energy.",
      "a": "<b>(A) Surface tension and impulse</b>.<br>$[\\sigma] = [MT^{-2}]$, while impulse $[J] = [MLT^{-1}]$. All other three pairs have identical dimensions.",
      "trap": "Double-check 'impulse' ($[MLT^{-1}]$) vs 'angular impulse' ($[ML^2T^{-1}]$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-021",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 29 Jan 2025, Shift 2] Match: (A) Young's modulus, (B) Torque, (C) Coefficient of viscosity, (D) Gravitational constant $G$.",
      "a": "• (A) Young's modulus $= \\mathbf{[ML^{-1}T^{-2}]}$<br>• (B) Torque $= \\mathbf{[ML^2T^{-2}]}$<br>• (C) Viscosity $= \\mathbf{[ML^{-1}T^{-1}]}$<br>• (D) $G = [Fr^2/m^2] = \\mathbf{[M^{-1}L^3T^{-2}]}$.",
      "trap": "Note $G$ is the ONLY common mechanics constant with $M^{-1}$ and $L^3$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-022",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 2 Apr 2025, Shift 1] Match: (A) Coefficient of viscosity, (B) Intensity of wave, (C) Pressure gradient, (D) Compressibility.",
      "a": "• (A) Viscosity $= \\mathbf{[ML^{-1}T^{-1}]}$<br>• (B) Wave intensity $[I] = [P/A] = [ML^2T^{-3}/L^2] = \\mathbf{[ML^0T^{-3}]}$<br>• (C) Pressure gradient $[dP/dx] = \\mathbf{[ML^{-2}T^{-2}]}$<br>• (D) Compressibility $[1/B] = \\mathbf{[M^{-1}LT^2]}$.",
      "trap": "Compressibility is the reciprocal of bulk modulus ($1/B$): just negate every exponent of pressure $[ML^{-1}T^{-2}] \\to [M^{-1}LT^2]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-023",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 2 Apr 2025, Shift 2] Find the dimensions of $\\frac{1}{\\mu_0 \\varepsilon_0}$.",
      "a": "Speed of light in vacuum $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$, so:<br>$$\\left[\\frac{1}{\\mu_0 \\varepsilon_0}\\right] = [c^2] = \\mathbf{[L^2 T^{-2}]}$$",
      "trap": "Never waste time expanding $\\mu_0$ and $\\varepsilon_0$ separately—always use $c = (\\mu_0\\varepsilon_0)^{-1/2}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-024",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 2 Apr 2025, Shift 2] Given charge $q$, current $I$, and permeability $\\mu_0$, which combination has the dimensions of linear momentum? ($qI/\\mu_0$, $q\\mu_0/I$, $q^2\\mu_0 I$, $q\\mu_0 I$)",
      "a": "<b>$q\\mu_0 I$</b>.<br>$$[q\\mu_0 I] = [TA][MLT^{-2}A^{-2}][A] = \\mathbf{[MLT^{-1}]}$$",
      "trap": "Notice $A^1 \\cdot A^{-2} \\cdot A^1 = A^0$, eliminating current immediately.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-025",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 3 Apr 2025, Shift 1] Match: (A) Gravitational constant $G$, (B) Gravitational PE $U$, (C) Gravitational potential $V$, (D) Acceleration due to gravity $g$.",
      "a": "• (A) $G = \\mathbf{[M^{-1}L^3T^{-2}]}$<br>• (B) $U = \\mathbf{[ML^2T^{-2}]}$<br>• (C) $V = [U/m] = \\mathbf{[L^2T^{-2}]}$<br>• (D) $g = \\mathbf{[LT^{-2}]}$.",
      "trap": "Gravitational potential $V = -GM/r$ is energy per unit mass, so $[V] = [L^2T^{-2}]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-026",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 3 Apr 2025, Shift 2] Match: (A) Boltzmann constant $k_B$, (B) Coefficient of viscosity $\\eta$, (C) Planck's constant $h$, (D) Thermal conductivity $k$.",
      "a": "• (A) $[k_B] = [E/T] = \\mathbf{[ML^2T^{-2}K^{-1}]}$<br>• (B) $[\\eta] = \\mathbf{[ML^{-1}T^{-1}]}$<br>• (C) $[h] = \\mathbf{[ML^2T^{-1}]}$<br>• (D) $[k] = \\mathbf{[MLT^{-3}K^{-1}]}$.",
      "trap": "Distinguish Boltzmann constant $k_B$ ($[ML^2T^{-2}K^{-1}]$) from thermal conductivity $k$ ($[MLT^{-3}K^{-1}]$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-027",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 4 Apr 2025, Shift 1] The ratio of electric flux to magnetic flux ($\\phi_E / \\phi_B$) has dimensions $[M^P L^Q T^R A^S]$. Find $(Q, R)$.",
      "a": "Since $\\phi_E = EA$ and $\\phi_B = BA$, $\\frac{\\phi_E}{\\phi_B} = \\frac{E}{B} = c$ (speed of light!):<br>$$\\left[\\frac{\\phi_E}{\\phi_B}\\right] = [LT^{-1}] \\implies (Q, R) = \\mathbf{(1, -1)}$$",
      "trap": "Using $E/B = c$ solves this in 3 seconds without expanding flux dimensions!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-028",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 4 Apr 2025, Shift 2] The ratio of electric dipole moment ($p$) to magnetic dipole moment ($M$) has dimensions $[M^P L^Q T^R A^S]$. Find $(P, Q)$.",
      "a": "$[p] = [qL] = [LTA]$ and $[M] = [IA] = [L^2A]$.<br>$$\\left[\\frac{p}{M}\\right] = \\frac{[LTA]}{[L^2A]} = [M^0 L^{-1} T^1 A^0] \\implies (P, Q) = \\mathbf{(0, -1)}$$",
      "trap": "Notice $p/M$ has dimensions of $1/c$ ($[L^{-1}T]$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-029",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 7 Apr 2025, Shift 2] The dimensions of $\\sqrt{\\mu_0 / \\varepsilon_0}$ match which circuit quantity?",
      "a": "<b>Resistance ($R$)</b> ($[ML^2T^{-3}A^{-2}]$).<br>$Z_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 377\\ \\Omega$ is the characteristic impedance of free space.",
      "trap": "Memorise the two free-space pairs: $1/\\sqrt{\\mu_0\\varepsilon_0} = c$ (speed) and $\\sqrt{\\mu_0/\\varepsilon_0} = Z_0$ (resistance).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-030",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 7 Apr 2025, Shift 2] Find the SI unit of $\\sqrt{\\frac{2I}{\\varepsilon_0 c}}$, where $I$ is EM wave intensity and $c$ is speed of light.",
      "a": "For a plane EM wave, $I = \\frac{1}{2}\\varepsilon_0 c E_0^2 \\implies E_0 = \\sqrt{\\frac{2I}{\\varepsilon_0 c}}$.<br>Therefore its SI unit is that of electric field: <b>$\\text{N C}^{-1}$</b> (or $\\text{V m}^{-1}$).",
      "trap": "Recognizing the physics formula $I = \\frac{1}{2}\\varepsilon_0 c E_0^2$ avoids tedious algebra.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-031",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 7 Apr 2025, Shift 2] Match: (A) Mass density, (B) Impulse, (C) Power, (D) Moment of inertia.",
      "a": "• (A) Mass density $= \\mathbf{[ML^{-3}T^0]}$<br>• (B) Impulse $= \\mathbf{[MLT^{-1}]}$<br>• (C) Power $= \\mathbf{[ML^2T^{-3}]}$<br>• (D) Moment of inertia $= \\mathbf{[ML^2T^0]}$.",
      "trap": "Clean 4-mark giveaway—verify $T$ exponents carefully ($T^{-3}$ for power, $T^{-2}$ for energy).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-032",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 22 Jan 2026, Shift 1] Match: (A) Spring constant, (B) Thermal conductivity, (C) Boltzmann constant, (D) Inductive reactance.",
      "a": "• (A) Spring constant $[k] = [F/x] = \\mathbf{[ML^0T^{-2}]}$<br>• (B) Thermal conductivity $= \\mathbf{[MLT^{-3}K^{-1}]}$<br>• (C) Boltzmann constant $= \\mathbf{[ML^2T^{-2}K^{-1}]}$<br>• (D) Inductive reactance $[X_L] = [R] = \\mathbf{[ML^2T^{-3}A^{-2}]}$.",
      "trap": "All impedances and reactances ($R, X_L, X_C, Z$) share the exact same dimensions $[ML^2T^{-3}A^{-2}]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-033",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 22 Jan 2026, Shift 2] If $\\varepsilon_0$, $E$, and $t$ represent free-space permittivity, electric field, and time respectively, find the SI unit of $\\frac{\\varepsilon_0 E}{t}$.",
      "a": "By Maxwell's displacement current density $J_d = \\varepsilon_0 \\frac{\\partial E}{\\partial t}$:<br>$$\\left[\\frac{\\varepsilon_0 E}{t}\\right] = \\frac{[M^{-1}L^{-3}T^4A^2][MLT^{-3}A^{-1}]}{[T]} = [L^{-2}A]$$<br>SI unit = <b>$\\text{A m}^{-2}$</b>.",
      "trap": "Remember $\\varepsilon_0 E$ has dimensions of surface charge density ($\\text{C m}^{-2}$), so dividing by time $t$ gives current per unit area ($\\text{A m}^{-2}$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-034",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[JEE Main 24 Jan 2026, Shift 1] Match: (A) Magnetic induction $B$, (B) Magnetic flux $\\Phi_B$, (C) Magnetic permeability $\\mu_0$, (D) Self inductance $L$.",
      "a": "• (A) $B = \\mathbf{[ML^0T^{-2}A^{-1}]}$<br>• (B) $\\Phi_B = [BA] = \\mathbf{[ML^2T^{-2}A^{-1}]}$<br>• (C) $\\mu_0 = \\mathbf{[MLT^{-2}A^{-2}]}$<br>• (D) $L = [\\Phi_B/I] = \\mathbf{[ML^2T^{-2}A^{-2}]}$.",
      "trap": "Notice the clean ladder: $B \\xrightarrow{\\times L^2} \\Phi_B \\xrightarrow{\\div A} L$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-035",
      "type": "concept",
      "subtopic": "Principle of Homogeneity",
      "q": "[NCERT Exemplar] State the Principle of Homogeneity of dimensions and list the 3 limitations of dimensional analysis.",
      "a": "<b>Principle</b>: Only quantities with the same dimensions can be added, subtracted, or equated. Arguments of transcendental functions ($\\sin, \\cos, \\exp, \\log$) MUST be dimensionless.<br><b>Limitations</b>:<br>1. Cannot determine dimensionless constants (like $\\frac{1}{2}, 2\\pi$).<br>2. Cannot derive formulas containing sums/differences of terms ($s = ut + \\frac{1}{2}at^2$) or transcendental functions.<br>3. Fails if a quantity depends on more than 3 independent base variables in mechanics (system is underdetermined).",
      "trap": "Exemplar Q14: If $P, Q, R$ have different dimensions, $(P-Q)/R$ and $(R+Q)/P$ can NEVER be meaningful, whereas $PQ - R$ CAN be meaningful if $[PQ] = [R]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-036",
      "type": "problem",
      "subtopic": "Dimensional Derivation",
      "q": "[JEE Main 30 Jan 2024, Shift 2] If mass is expressed as $m = k c^P G^{-1/2} h^{1/2}$ (with $k$ dimensionless), find $P$.",
      "a": "$[c^P] = [L^P T^{-P}]$, $[G^{-1/2}] = [M^{1/2} L^{-3/2} T^1]$, $[h^{1/2}] = [M^{1/2} L^1 T^{-1/2}]$.<br>Product $= [M^1 L^{P - 1/2} T^{1/2 - P}]$.<br>Equating to $[M^1 L^0 T^0]$: $P - \\frac{1}{2} = 0 \\implies P = \\mathbf{\\frac{1}{2}}$.",
      "trap": "Memorise the 3 Planck scales (Exemplar Q40): $m_P = \\sqrt{\\frac{hc}{G}}$, $l_P = \\sqrt{\\frac{hG}{c^3}}$, $t_P = \\sqrt{\\frac{hG}{c^5}}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-037",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[JEE Main 31 Jan 2024, Shift 1] A force is given by $F = a x^2 + b t^{1/2}$ ($x$ = distance, $t$ = time). Find the dimensions of $b^2/a$.",
      "a": "$[a] = [F]/[x^2] = [ML^{-1}T^{-2}]$, $[b] = [F]/[t^{1/2}] = [MLT^{-5/2}]$.<br>$$\\left[\\frac{b^2}{a}\\right] = \\frac{[M^2 L^2 T^{-5}]}{[ML^{-1}T^{-2}]} = \\mathbf{[ML^3 T^{-3}]}$$",
      "trap": "Shortcut: $[b^2/a] = [F^2/t] / [F/x^2] = [F x^2 / t] = [MLT^{-2}][L^2][T^{-1}] = [ML^3T^{-3}]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-038",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[JEE Main 31 Jan 2024, Shift 2] Energy $E$, distance $x$, and time $t$ are related by $E = \\frac{B - x^2}{At}$. Find the dimensions of $AB$.",
      "a": "• By homogeneity, $[B] = [x^2] = [L^2]$.<br>• $[A] = \\frac{[x^2]}{[E][t]} = \\frac{[L^2]}{[ML^2T^{-2}][T]} = [M^{-1}T]$.<br>• $[AB] = [M^{-1}T][L^2] = \\mathbf{[M^{-1} L^2 T]}$.",
      "trap": "Always equate the subtracted terms first ($[B] = [x^2]$) before solving for the denominator constant.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-039",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[JEE Main 23 Jan 2025, Shift 1] Electric flux is $\\phi = \\alpha \\sigma + \\beta \\lambda$, where $\\sigma$ is surface charge density and $\\lambda$ is linear charge density. What quantity does $\\alpha/\\beta$ represent?",
      "a": "By homogeneity, $[\\alpha\\sigma] = [\\beta\\lambda] \\implies \\left[\\frac{\\alpha}{\\beta}\\right] = \\left[\\frac{\\lambda}{\\sigma}\\right] = \\frac{[Q/L]}{[Q/L^2]} = \\mathbf{[L]}$ (<b>displacement / length</b>).",
      "trap": "You didn't even need the dimensions of $\\phi$! Just equate $[\\alpha\\sigma] = [\\beta\\lambda]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-040",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[JEE Main 23 Jan 2025, Shift 1] Position along x-axis is $x(t) = A\\sin t + B\\cos 2t + Ct^2 + D$. Find the dimensions of $ABC/D$.",
      "a": "$[A] = [L]$, $[B] = [L]$, $[C] = [L/T^2] = [LT^{-2}]$, $[D] = [L]$.<br>$$\\left[\\frac{ABC}{D}\\right] = \\frac{[L][L][LT^{-2}]}{[L]} = \\mathbf{[L^2 T^{-2}]}$$",
      "trap": "Both $\\sin t$ and $\\cos 2t$ are dimensionless, so $A, B, D$ all have dimension $[L]$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-041",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[JEE Main 29 Jan 2025, Shift 1] Velocity varies with time as $v = At^2 + \\frac{Bt}{C + t}$. Find the dimensions of $ABC$.",
      "a": "• $[A] = [v/t^2] = [LT^{-3}]$.<br>• $[C] = [t] = [T]$.<br>• $[Bt/t] = [B] = [v] = [LT^{-1}]$.<br>• $[ABC] = [LT^{-3}][LT^{-1}][T] = \\mathbf{[M^0 L^2 T^{-3}]}$.",
      "trap": "Since $[C + t] = [T]$, the $t$ in numerator and $(C+t)$ in denominator cancel dimensionally, giving $[B] = [v]$ immediately.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-042",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[JEE Main 2 Apr 2025, Shift 1] In van der Waals equation $\\left(P + \\frac{a}{V^2}\\right)(V - b) = RT$, find the physical quantity with the same dimensions as $ab^{-2}$.",
      "a": "$[a] = [PV^2]$ and $[b] = [V]$.<br>$$[a b^{-2}] = \\frac{[PV^2]}{[V^2]} = [P] = \\mathbf{[ML^{-1}T^{-2}]}$$<br>This is the dimension of pressure / <b>energy density</b>.",
      "trap": "Shortcut: $a/b^2$ has the same dimensions as $a/V^2$, which is added directly to $P$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-043",
      "type": "problem",
      "subtopic": "Dimensional Derivation",
      "q": "[JEE Main 3 Apr 2025, Shift 1] Three identical spheres of mass $m$ at vertices of an equilateral triangle of side $a$ collide under mutual gravity in $T = 4\\text{ s}$. If side becomes $2a$ and each mass becomes $2m$, find the new collision time.",
      "a": "Dimensionally, $T = k\\, m^x G^y a^z$:<br>$[T] = [M^x][M^{-y}L^{3y}T^{-2y}][L^z] \\implies y = -1/2, x = -1/2, z = 3/2$.<br>Thus $T \\propto \\sqrt{\\frac{a^3}{Gm}}$.<br>$$T' = 4 \\times \\sqrt{\\frac{2^3}{2}} = 4 \\times 2 = \\mathbf{8\\text{ s}}$$",
      "trap": "Notice this is the exact same scaling as Kepler's Third Law ($T^2 \\propto a^3/(GM)$)!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-044",
      "type": "problem",
      "subtopic": "Dimensional Derivation",
      "q": "[JEE Main 23 Jan 2026, Shift 2] A ball of radius $r$ and density $\\rho$ dropped in a liquid of density $\\sigma$ and viscosity $\\eta$ reaches terminal velocity in time $t = A\\rho^a r^b \\eta^c \\sigma^d$ ($a,b,c,d \\in \\mathbb{Z}$). Find $\\frac{b+c}{a+d}$.",
      "a": "$[T] = [ML^{-3}]^a [L]^b [ML^{-1}T^{-1}]^c [ML^{-3}]^d$.<br>• $T$: $-c = 1 \\implies c = -1$.<br>• $M$: $a + c + d = 0 \\implies a + d = 1$.<br>• $L$: $-3(a+d) + b - c = 0 \\implies b = 3(1) + (-1) = 2$.<br>$$\\frac{b + c}{a + d} = \\frac{2 + (-1)}{1} = \\mathbf{1}$$",
      "trap": "Even though $a$ and $d$ individually are underdetermined (both $\\rho$ and $\\sigma$ are densities!), their sum $a+d = 1$ is uniquely fixed!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-045",
      "type": "problem",
      "subtopic": "New System of Units",
      "q": "[NCERT Exemplar] If momentum ($p$), area ($A$), and time ($T$) are chosen as fundamental quantities, find the dimensional formula of energy.",
      "a": "$[E] = [p]^x [A]^y [T]^z = [MLT^{-1}]^x [L^2]^y [T]^z$.<br>• $M$: $x = 1$<br>• $L$: $x + 2y = 2 \\implies y = 1/2$<br>• $T$: $-x + z = -2 \\implies z = -1$.<br>Hence $[E] = \\mathbf{[p^1 A^{1/2} T^{-1}]}$.",
      "trap": "Quick check: $p \\sqrt{A}/T = (mv)(L)/T = m v^2 = \\text{Energy}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-046",
      "type": "problem",
      "subtopic": "New System of Units",
      "q": "[NCERT Exemplar] In a new system where unit of force $= 100\\text{ N}$, length $= 10\\text{ m}$, and time $= 100\\text{ s}$, find the unit of mass.",
      "a": "Since $F = MLT^{-2}$, $M = \\frac{FT^2}{L}$:<br>$$M_\\text{new} = \\frac{100 \\times (100)^2}{10} = \\mathbf{10^5\\text{ kg}}$$",
      "trap": "Always write the target base quantity in terms of the new base quantities ($M = FT^2/L$) and plug in the new unit values directly.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-047",
      "type": "problem",
      "subtopic": "New System of Units",
      "q": "[NCERT Exemplar] In a new system, unit of mass $= \\alpha\\text{ kg}$, length $= \\beta\\text{ m}$, time $= \\gamma\\text{ s}$. What is the numerical value of $5\\text{ J}$ in this new system?",
      "a": "$n_1 u_1 = n_2 u_2 \\implies n_2 = 5 \\left(\\frac{1\\text{ kg}}{\\alpha\\text{ kg}}\\right)^1 \\left(\\frac{1\\text{ m}}{\\beta\\text{ m}}\\right)^2 \\left(\\frac{1\\text{ s}}{\\gamma\\text{ s}}\\right)^{-2} = \\mathbf{5\\,\\alpha^{-1}\\beta^{-2}\\gamma^2}$.",
      "trap": "Remember: larger unit $\\implies$ smaller numerical value ($n \\propto u^{-1}$), so invert the exponents of $[ML^2T^{-2}]$ to get $\\alpha^{-1}\\beta^{-2}\\gamma^2$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-048",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[NCERT Exemplar] For a progressive wave $y = A\\sin(\\omega t - kx)$, find the dimensions of $\\omega$, $k$, and $\\omega/k$.",
      "a": "The argument $(\\omega t - kx)$ is dimensionless:<br>• $[\\omega] = [T^{-1}]$<br>• $[k] = [L^{-1}]$<br>• $[\\omega/k] = [LT^{-1}]$ (wave speed $v$).",
      "trap": "Same rule applies to $e^{-\\alpha t}$ ($[\\alpha] = [T^{-1}]$) and $\\ln(x/x_0)$ ($[x_0] = [L]$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-049",
      "type": "problem",
      "subtopic": "Dimensional Analysis",
      "q": "[NCERT Exemplar] If Planck's constant ($h$) and speed of light ($c$) are chosen as two fundamental quantities, which of ($m_e, G, e, m_p$) can be the third to express $M, L, T$?",
      "a": "<b>$m_e$, $G$, or $m_p$</b> (all work; $e$ fails because it introduces current $A$ without giving $M, L, T$ independently).<br>With $(h, c, m)$: $L = h/(mc)$ (Compton wavelength) and $T = h/(mc^2)$. With $(h, c, G)$: Planck units.",
      "trap": "To form a valid basis for $(M, L, T)$, the $3\\times 3$ exponent determinant MUST be non-zero.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-050",
      "type": "problem",
      "subtopic": "Dimensional Derivation",
      "q": "[JEE Practice] If force ($F$), velocity ($V$), and time ($T$) are fundamental units, find the dimensions of mass and surface tension.",
      "a": "• $F = ma = m(V/T) \\implies [m] = \\mathbf{[F V^{-1} T]}$.<br>• Surface tension $S = F/L = F/(VT) \\implies [S] = \\mathbf{[F V^{-1} T^{-1}]}$.",
      "trap": "Using $L = VT$ turns any mechanics dimension into $(F, V, T)$ in one line.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-051",
      "type": "problem",
      "subtopic": "Principle of Homogeneity",
      "q": "[JEE Practice] In $P = \\frac{\\alpha}{\\beta} e^{-\\frac{\\alpha z}{k_B \\theta}}$ ($P$ = pressure, $z$ = distance, $k_B$ = Boltzmann constant, $\\theta$ = temperature), find the dimensions of $\\beta$.",
      "a": "• Exponent dimensionless: $[\\alpha] = \\frac{[k_B \\theta]}{[z]} = \\frac{[ML^2T^{-2}]}{[L]} = [MLT^{-2}]$ (force).<br>• $[P] = [\\alpha/\\beta] \\implies [\\beta] = \\frac{[\\alpha]}{[P]} = \\frac{[MLT^{-2}]}{[ML^{-1}T^{-2}]} = \\mathbf{[M^0 L^2 T^0]}$ (area).",
      "trap": "Notice $k_B \\theta$ always has dimensions of energy $[ML^2T^{-2}]$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-052",
      "type": "problem",
      "subtopic": "Dimensional Derivation",
      "q": "[JEE Practice] The frequency $f$ of a stretched string depends on tension $T$, length $l$, and mass per unit length $\\mu$. Derive $f$ dimensionally.",
      "a": "$[T^{-1}] = [MLT^{-2}]^a [L]^b [ML^{-1}]^c$.<br>• $T$: $-2a = -1 \\implies a = 1/2$.<br>• $M$: $a + c = 0 \\implies c = -1/2$.<br>• $L$: $a + b - c = 0 \\implies b = -1$.<br>Thus $f = \\frac{k}{l}\\sqrt{\\frac{T}{\\mu}}$.",
      "trap": "Remember $\\mu$ is linear mass density ($[ML^{-1}]$), NOT volume density ($[ML^{-3}]$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-053",
      "type": "concept",
      "subtopic": "Significant Figures",
      "q": "Summarize the rules for counting significant figures, rounding off (digit 5 rule), and arithmetic operations.",
      "a": "<b>Counting</b>: All non-zero digits & trapped zeros are significant. Leading zeros are NEVER significant. Trailing zeros are significant ONLY if there is a decimal point (e.g., $0.06900 \\to 4$; $100.100 \\to 6$).<br><b>Rounding at 5 (exact)</b>: Round to the <b>even</b> preceding digit ($2.745 \\to 2.74$; $2.735 \\to 2.74$).<br><b>Addition/Subtraction</b>: Keep least number of <b>decimal places</b>.<br><b>Multiplication/Division</b>: Keep least number of <b>significant figures</b>.",
      "trap": "The #1 JEE trap is confusing 'decimal places' (used in $+, -$) with 'significant figures' (used in $\\times, \\div$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-054",
      "type": "problem",
      "subtopic": "Significant Figures",
      "q": "[JEE Main 1 Feb 2024, Shift 2] Find the number of significant figures in: (A) $1001$, (B) $010.1$, (C) $100.100$, (D) $0.0010010$.",
      "a": "• (A) $1001 \\to \\mathbf{4}$ (trapped zeros significant)<br>• (B) $010.1 \\to \\mathbf{3}$ (leading zero ignored)<br>• (C) $100.100 \\to \\mathbf{6}$ (trailing zeros after decimal significant)<br>• (D) $0.0010010 \\to \\mathbf{5}$ (first three zeros are leading; last zero is trailing after decimal).",
      "trap": "Convert to scientific notation to verify instantly: $0.0010010 = 1.0010 \\times 10^{-3} \\implies 5$ SF.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-055",
      "type": "problem",
      "subtopic": "Significant Figures",
      "q": "[NCERT Exemplar] Compute with proper significant figures: (a) $436.32 + 227.2 + 0.301$, (b) density for $m = 4.237\\text{ g}$, $V = 2.5\\text{ cm}^3$, (c) round $2.745$ and $2.735$ to 3 SF.",
      "a": "• (a) Exact sum $= 663.821$; least decimal places is $1$ ($227.2$) $\\implies \\mathbf{663.8}$ (note: NCERT Exemplar Q2 prints $664$ due to an old key typo; mathematically $227.2$ has 1 decimal place giving $663.8$).<br>• (b) $4.237/2.5 = 1.6948$; least SF is $2$ $\\implies \\mathbf{1.7\\text{ g cm}^{-3}}$.<br>• (c) Round-to-even rule: $2.745 \\to \\mathbf{2.74}$ and $2.735 \\to \\mathbf{2.74}$.",
      "trap": "For exact trailing 5 (with no non-zero digits after), even stays even and odd increments to even.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-056",
      "type": "concept",
      "subtopic": "Accuracy & Precision",
      "q": "[NCERT Exemplar] Distinguish accuracy from precision. Which is most precise among $5.00\\text{ mm}, 5.00\\text{ cm}, 5.00\\text{ m}, 5.00\\text{ km}$? Which is most accurate for a true value of $5\\text{ cm}$: $4.9, 4.805, 5.25, 5.4\\text{ cm}$?",
      "a": "• <b>Accuracy</b> = closeness to the true value. Among $4.9, 4.805, 5.25, 5.4\\text{ cm}$, <b>$4.9\\text{ cm}$</b> is closest to $5\\text{ cm}$ (error $0.1\\text{ cm}$) $\\implies$ most accurate.<br>• <b>Precision</b> = resolution / smallest least count (closeness of repeated measurements). Among $5.00\\text{ mm}$ to $5.00\\text{ km}$, <b>$5.00\\text{ mm}$</b> has the smallest absolute uncertainty ($0.01\\text{ mm}$) $\\implies$ most precise.",
      "trap": "A measurement can be very precise ($4.805\\text{ cm}$) yet less accurate than a coarser one ($4.9\\text{ cm}$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-057",
      "type": "formula",
      "subtopic": "Error Propagation",
      "q": "Write the maximum possible error propagation rules for $Z = A \\pm B$ and $Z = \\frac{A^p B^q}{C^r}$.",
      "a": "• <b>Sum or Difference ($Z = A \\pm B$)</b>: Absolute errors ALWAYS ADD:<br>$$\\Delta Z = \\Delta A + \\Delta B$$<br>• <b>Product, Quotient, or Power ($Z = A^p B^q / C^r$)</b>: Relative (or percentage) errors ALWAYS ADD weighted by $|\\text{exponent}|$:<br>$$\\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$$",
      "trap": "Errors NEVER subtract—even in $Z = A - B$ or $Z = A/B$, maximum possible errors ALWAYS add!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-058",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[NCERT Exemplar] Length and breadth of a sheet are $16.2\\text{ cm}$ and $10.1\\text{ cm}$ (least count $0.1\\text{ cm}$). Report the area with appropriate significant figures and error.",
      "a": "$A = 16.2 \\times 10.1 = 163.62\\text{ cm}^2 \\to 164\\text{ cm}^2$ (3 SF).<br>$$\\Delta A = A\\left(\\frac{0.1}{16.2} + \\frac{0.1}{10.1}\\right) = 163.62(0.00617 + 0.00990) = 2.63\\text{ cm}^2 \\to 3\\text{ cm}^2$$<br>Reported area: <b>$164 \\pm 3\\text{ cm}^2$</b>.",
      "trap": "Round the uncertainty $\\Delta A$ to 1 SF ($3\\text{ cm}^2$) and match the decimal place of the value ($164$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-059",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[NCERT Exemplar] Given $A = (2.5 \\pm 0.5)\\text{ m s}^{-1}$ and $B = (0.10 \\pm 0.01)\\text{ s}$, find $AB$ with error.",
      "a": "$AB = 2.5 \\times 0.10 = 0.25\\text{ m}$.<br>$$\\Delta(AB) = 0.25\\left(\\frac{0.5}{2.5} + \\frac{0.01}{0.10}\\right) = 0.25(0.2 + 0.1) = 0.075 \\approx 0.08\\text{ m}$$<br>Result: <b>$(0.25 \\pm 0.08)\\text{ m}$</b>.",
      "trap": "Always round $\\Delta(AB)$ to match the decimal precision of $0.25$ (two decimal places $\\to 0.08$).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-060",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[NCERT Exemplar] Given $A = (1.0 \\pm 0.2)\\text{ m}$ and $B = (2.0 \\pm 0.2)\\text{ m}$, report $\\sqrt{AB}$ correctly.",
      "a": "$Y = \\sqrt{AB} = \\sqrt{2.0} = 1.414 \\to 1.4\\text{ m}$ (2 SF).<br>$$\\Delta Y = \\frac{1}{2} Y\\left(\\frac{0.2}{1.0} + \\frac{0.2}{2.0}\\right) = 0.5(1.414)(0.3) = 0.212 \\to 0.2\\text{ m}$$<br>Result: <b>$(1.4 \\pm 0.2)\\text{ m}$</b>.",
      "trap": "Don't forget the factor of $\\frac{1}{2}$ from the square root power $(AB)^{1/2}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-061",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] In a simple pendulum experiment, $L = 20.0\\text{ cm}$ (measured with $1\\text{ mm}$ scale) and time for $100$ oscillations is $90\\text{ s}$ (measured with $1\\text{ s}$ stopwatch). Find the maximum percentage error in $g$.",
      "a": "From $T = 2\\pi\\sqrt{L/g} \\implies g = 4\\pi^2 L / T^2$, and since $T = t/N$, $\\frac{\\Delta T}{T} = \\frac{\\Delta t}{t}$:<br>$$\\frac{\\Delta g}{g}\\% = \\left(\\frac{0.1}{20.0} + 2 \\times \\frac{1}{90}\\right) \\times 100 = (0.5 + 2.22)\\% = \\mathbf{2.72\\%}$$",
      "trap": "Measuring $N = 100$ oscillations divides the time error by $N$: $\\Delta T = \\Delta t / N$, so $\\Delta T/T = \\Delta t/t$ (NOT $\\Delta t / T$!).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-062",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] Two resistors $R_1 = (100 \\pm 3)\\ \\Omega$ and $R_2 = (200 \\pm 4)\\ \\Omega$ are connected in (a) series, (b) parallel. Find the equivalent resistance with error.",
      "a": "• (a) <b>Series</b>: $R_s = 100 + 200 = 300\\ \\Omega$, $\\Delta R_s = 3 + 4 = 7\\ \\Omega \\implies \\mathbf{(300 \\pm 7)\\ \\Omega}$.<br>• (b) <b>Parallel</b>: $R_p = \\frac{100 \\times 200}{300} = 66.7\\ \\Omega$. Using $\\frac{\\Delta R_p}{R_p^2} = \\frac{\\Delta R_1}{R_1^2} + \\frac{\\Delta R_2}{R_2^2}$:<br>$$\\Delta R_p = (66.7)^2\\left(\\frac{3}{100^2} + \\frac{4}{200^2}\\right) = 4444(0.0004) = 1.78 \\approx 1.8\\ \\Omega \\implies \\mathbf{(66.7 \\pm 1.8)\\ \\Omega}$$",
      "trap": "NEVER apply $\\frac{\\Delta R_p}{R_p} = \\frac{\\Delta R_1}{R_1} + \\frac{\\Delta R_2}{R_2} + \\frac{\\Delta(R_1+R_2)}{R_1+R_2}$—that overcounts because $R_1$ and $R_2$ appear in both numerator and denominator! Always differentiate $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$ directly.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-063",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] If the percentage error in measuring the radius of a sphere is $2\\%$, find the percentage errors in its surface area and volume.",
      "a": "• Surface area $A = 4\\pi r^2 \\implies \\frac{\\Delta A}{A}\\% = 2(2\\%) = \\mathbf{4\\%}$.<br>• Volume $V = \\frac{4}{3}\\pi r^3 \\implies \\frac{\\Delta V}{V}\\% = 3(2\\%) = \\mathbf{6\\%}$.",
      "trap": "Note: This linear approximation holds for small errors ($\\lesssim 5\\%$); for large errors (e.g., $50\\%$), use exact $(1.5)^3 - 1 = 237.5\\%$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-064",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] If the momentum of a particle increases by $50\\%$, find the exact percentage increase in its kinetic energy.",
      "a": "$K = \\frac{p^2}{2m}$. Since $50\\%$ is NOT small, use exact ratio:<br>$$\\frac{K'}{K} = (1.5)^2 = 2.25 \\implies \\text{Increase} = (2.25 - 1) \\times 100\\% = \\mathbf{125\\%}$$",
      "trap": "Trap: Using $\\Delta K/K = 2(\\Delta p/p)$ gives $100\\%$—WRONG for large changes! Always use exact ratios above $\\sim 5\\%$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-065",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] In Searle's experiment for Young's modulus $Y = \\frac{4MgL}{\\pi d^2 l}$, percentage errors in $L, d, l$ are $0.5\\%, 1\\%, 2\\%$ respectively ($M, g$ exact). Find maximum percentage error in $Y$.",
      "a": "$$\\frac{\\Delta Y}{Y}\\% = \\frac{\\Delta L}{L}\\% + 2\\frac{\\Delta d}{d}\\% + \\frac{\\Delta l}{l}\\% = 0.5 + 2(1) + 2 = \\mathbf{4.5\\%}$$",
      "trap": "Because diameter $d$ is squared, it contributes TWICE its percentage error—making $d$ the most critical measurement in Searle's apparatus.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-066",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] In a meter bridge experiment, null point is at $l = 40.0\\text{ cm}$ with scale least count $0.1\\text{ cm}$. Find the percentage error in $R = S \\frac{l}{100 - l}$ (for exact $S$).",
      "a": "Differentiating $\\ln R = \\ln l - \\ln(100-l)$:<br>$$\\frac{\\Delta R}{R} = \\left(\\frac{1}{l} + \\frac{1}{100-l}\\right)\\Delta l = \\frac{100\\,\\Delta l}{l(100-l)} = \\frac{100 \\times 0.1}{40 \\times 60} = \\frac{10}{2400} = 0.417\\%$$",
      "trap": "Notice $\\Delta R/R$ is MINIMUM when $l(100-l)$ is maximum, i.e., at the midpoint $l = 50\\text{ cm}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-067",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] Five measurements of a wire's diameter give $1.21, 1.23, 1.24, 1.22, 1.25\\text{ mm}$. Find the mean value, mean absolute error, and fractional error.",
      "a": "• Mean $d_m = (1.21+1.23+1.24+1.22+1.25)/5 = \\mathbf{1.23\\text{ mm}}$.<br>• Absolute deviations: $0.02, 0.00, 0.01, 0.01, 0.02$.<br>• Mean absolute error $\\Delta d_m = 0.06/5 = \\mathbf{0.012 \\approx 0.01\\text{ mm}}$.<br>• Fractional error $= 0.012/1.23 \\approx 0.0098$ ($\\approx 1.0\\%$).",
      "trap": "Always take the <b>absolute value</b> $|d_i - d_m|$ of each deviation before averaging—signed deviations always sum to zero!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-068",
      "type": "problem",
      "subtopic": "Error Propagation",
      "q": "[JEE Practice] For $Z = \\frac{A^2 B^{1/3}}{C D^{3/2}}$, percentage errors in $A, B, C, D$ are $1\\%, 3\\%, 2\\%, 4\\%$. Find the maximum percentage error in $Z$.",
      "a": "$$\\frac{\\Delta Z}{Z}\\% = 2(1) + \\frac{1}{3}(3) + 1(2) + \\frac{3}{2}(4) = 2 + 1 + 2 + 6 = \\mathbf{11\\%}$$",
      "trap": "Fractional exponents like $1/3$ and $3/2$ multiply the percentage error directly.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-069",
      "type": "formula",
      "subtopic": "Vernier Callipers",
      "q": "State the standard formulas for Least Count (LC), Measured Reading, and Zero Error correction of a Vernier Callipers.",
      "a": "• <b>Least Count</b> (when $N$ VSD $= M$ MSD, with $N > M$):<br>$$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{M}{N}\\right)\\text{MSD}$$<br>(Standard: $10\\text{ VSD} = 9\\text{ MSD}$, $1\\text{ MSD} = 1\\text{ mm} \\implies \\text{LC} = 0.1\\text{ mm} = 0.01\\text{ cm}$.)<br>• <b>True Reading</b> $= \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - \\text{Zero Error}$.<br>• Positive ZE (Vernier 0 is to the RIGHT of Main 0): subtract.<br>• Negative ZE (Vernier 0 is to the LEFT of Main 0): add $|\\text{ZE}|$, where $|\\text{ZE}| = (N - n_\\text{coinciding}) \\times \\text{LC}$.",
      "trap": "Always use the universal formula: <b>True Reading = Observed Reading − (Signed Zero Error)</b>.",
      "diagramSvg": "<svg viewBox=\"0 0 420 210\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"420\" height=\"210\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Vernier Callipers: Scale Reading &amp; Least Count</text><rect x=\"30\" y=\"42\" width=\"360\" height=\"34\" rx=\"3\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"40\" y=\"55\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1e293b\">Main Scale (cm)</text><line x1=\"60\" y1=\"62\" x2=\"60\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"90\" y1=\"66\" x2=\"90\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"66\" x2=\"120\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"150\" y1=\"66\" x2=\"150\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"180\" y1=\"66\" x2=\"180\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"63\" x2=\"210\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"240\" y1=\"66\" x2=\"240\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"66\" x2=\"270\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"300\" y1=\"66\" x2=\"300\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"330\" y1=\"66\" x2=\"330\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"360\" y1=\"62\" x2=\"360\" y2=\"76\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"60\" y=\"38\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">2.0</text><text x=\"210\" y=\"38\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">2.5</text><text x=\"360\" y=\"38\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">3.0</text><rect x=\"92\" y=\"78\" width=\"290\" height=\"34\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"102\" y1=\"78\" x2=\"102\" y2=\"92\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><line x1=\"129\" y1=\"78\" x2=\"129\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"78\" x2=\"156\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"183\" y1=\"78\" x2=\"183\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"78\" x2=\"210\" y2=\"92\" stroke=\"#16a34a\" stroke-width=\"2.0\"/><line x1=\"237\" y1=\"78\" x2=\"237\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"264\" y1=\"78\" x2=\"264\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"291\" y1=\"78\" x2=\"291\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"318\" y1=\"78\" x2=\"318\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"345\" y1=\"78\" x2=\"345\" y2=\"88\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><line x1=\"372\" y1=\"78\" x2=\"372\" y2=\"92\" stroke=\"#1d4ed8\" stroke-width=\"1.4\"/><text x=\"102\" y=\"105\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#dc2626\">0</text><text x=\"210\" y=\"105\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#16a34a\">4</text><text x=\"372\" y=\"105\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#1d4ed8\">10</text><line x1=\"102\" y1=\"112\" x2=\"102\" y2=\"132\" stroke=\"#dc2626\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/><text x=\"102\" y=\"145\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#dc2626\">MSR = 2.1 cm</text><line x1=\"210\" y1=\"112\" x2=\"210\" y2=\"132\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/><text x=\"278\" y=\"145\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#16a34a\">4th VSD coincides</text><rect x=\"30\" y=\"160\" width=\"360\" height=\"38\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1\"/><text x=\"210\" y=\"176\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1e3a8a\">LC = 1 MSD − 1 VSD = 0.01 cm   |   Reading = MSR + (VSR × LC) − ZE</text><text x=\"210\" y=\"191\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" fill=\"#334155\">Example: 2.1 + (4 × 0.01) = 2.14 cm</text></svg>"
    },
    {
      "id": "phy-01-070",
      "type": "problem",
      "subtopic": "Vernier Callipers",
      "q": "[JEE Main 1 Feb 2024, Shift 1] $10$ divisions on the main scale of a Vernier calliper coincide with $11$ divisions on the Vernier scale. If $1\\text{ MSD} = 5\\text{ units}$, find the least count.",
      "a": "$11\\text{ VSD} = 10\\text{ MSD} \\implies 1\\text{ VSD} = \\frac{10}{11}\\text{ MSD}$.<br>$$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{10}{11}\\right) \\times 5 = \\mathbf{\\frac{5}{11}\\text{ units}}$$",
      "trap": "Never blindly assume $N = 10$! Always compute $1\\text{ VSD}$ from the exact coincidence equation given.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-071",
      "type": "problem",
      "subtopic": "Vernier Callipers",
      "q": "[NCERT Exemplar] The Vernier scale of a travelling microscope has $50$ divisions coinciding with $49$ main scale divisions. If $1\\text{ MSD} = 0.5\\text{ mm}$, calculate the least count.",
      "a": "$1\\text{ VSD} = \\frac{49}{50}\\text{ MSD} \\implies \\text{LC} = \\frac{1}{50} \\times 0.5\\text{ mm} = \\mathbf{0.01\\text{ mm}} = 0.001\\text{ cm}$.",
      "trap": "Travelling microscopes typically have $1\\text{ MSD} = 0.5\\text{ mm}$ (half-millimetre marks), giving $\\text{LC} = 0.001\\text{ cm}$—10× finer than ordinary Vernier callipers.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-072",
      "type": "problem",
      "subtopic": "Vernier Callipers",
      "q": "[JEE Practice] A non-standard Vernier has $10$ VSD coinciding with $19$ MSD ($1\\text{ MSD} = 1\\text{ mm}$). What is its least count?",
      "a": "Here $1\\text{ VSD} = 1.9\\text{ mm} > 1\\text{ MSD}$! The smallest measurable step is $2\\text{ MSD} - 1\\text{ VSD}$:<br>$$\\text{LC} = 2(1\\text{ mm}) - 1.9\\text{ mm} = \\mathbf{0.1\\text{ mm}}$$",
      "trap": "General rule when $1\\text{ VSD} > 1\\text{ MSD}$: $\\text{LC} = k\\cdot\\text{MSD} - 1\\text{ VSD}$, where $k = \\lceil 1\\text{ VSD}/1\\text{ MSD}\\rceil$ (famous JEE Adv/Main twist!).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-073",
      "type": "problem",
      "subtopic": "Vernier Callipers",
      "q": "[JEE Practice] When jaws of a Vernier calliper ($\\text{LC} = 0.01\\text{ cm}$, $10$ VSD) touch, the Vernier 0 lies to the left of Main 0 and the 7th VSD coincides. Measuring a sphere gives $\\text{MSR} = 3.2\\text{ cm}$ and 4th VSD coinciding. Find the true diameter.",
      "a": "• Negative zero error: $\\text{ZE} = -(10 - 7) \\times 0.01 = -0.03\\text{ cm}$.<br>• Observed reading $= 3.2 + 4(0.01) = 3.24\\text{ cm}$.<br>• True diameter $= 3.24 - (-0.03) = \\mathbf{3.27\\text{ cm}}$.",
      "trap": "For negative zero error, DO NOT use $7 \\times \\text{LC}$! You must count backward from $N$: $-(10 - 7)\\times \\text{LC} = -0.03\\text{ cm}$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-074",
      "type": "problem",
      "subtopic": "Vernier Callipers",
      "q": "[JEE Practice] In a Vernier calliper, $1\\text{ cm}$ on the main scale is divided into $20$ equal parts, and $10$ VSD $= 9$ MSD. Find its least count in mm.",
      "a": "$1\\text{ MSD} = \\frac{10\\text{ mm}}{20} = 0.5\\text{ mm}$.<br>$$\\text{LC} = \\left(1 - \\frac{9}{10}\\right) \\times 0.5\\text{ mm} = \\mathbf{0.05\\text{ mm}}$$",
      "trap": "Always find $1\\text{ MSD}$ first before applying $(1 - M/N)\\text{MSD}$.",
      "diagramSvg": null
    },
    {
      "id": "phy-01-075",
      "type": "formula",
      "subtopic": "Screw Gauge",
      "q": "State the Pitch, Least Count, Reading formula, and Zero Error conventions for a Micrometer Screw Gauge.",
      "a": "• <b>Pitch</b> $= \\frac{\\text{Linear distance moved}}{\\text{Number of full rotations}}$ (typically $0.5\\text{ mm}$ or $1\\text{ mm}$).<br>• <b>Least Count</b> $= \\frac{\\text{Pitch}}{\\text{Total circular scale divisions } (N)}$ (e.g., $0.5\\text{ mm}/50 = 0.01\\text{ mm}$ or $1\\text{ mm}/100 = 0.01\\text{ mm}$).<br>• <b>True Reading</b> $= \\text{MSR} + (\\text{CSR} \\times \\text{LC}) - \\text{ZE}$.<br>• <b>Positive ZE</b>: 0 of circular scale is BELOW reference line ($+n \\times \\text{LC}$).<br>• <b>Negative ZE</b>: 0 of circular scale is ABOVE reference line ($-(N - n) \\times \\text{LC}$).",
      "trap": "Backlash error (due to worn screw threads) is avoided by always turning the thimble in ONE direction when taking a reading.",
      "diagramSvg": "<svg viewBox=\"0 0 420 210\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"420\" height=\"210\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"210\" y=\"20\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Micrometer Screw Gauge: Pitch, Circular Scale &amp; Zero Error</text><rect x=\"45\" y=\"55\" width=\"165\" height=\"60\" rx=\"3\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.6\"/><line x1=\"45\" y1=\"85\" x2=\"210\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"72\" x2=\"70\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"95\" y1=\"75\" x2=\"95\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"120\" y1=\"75\" x2=\"120\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"145\" y1=\"75\" x2=\"145\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"170\" y1=\"75\" x2=\"170\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"195\" y1=\"72\" x2=\"195\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"70\" y=\"68\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">0</text><text x=\"195\" y=\"68\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#334155\">5 mm</text><text x=\"125\" y=\"106\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"600\" fill=\"#334155\">Pitch Scale (MSR)</text><polygon points=\"210,55 245,42 370,42 370,128 245,128 210,115\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><line x1=\"218\" y1=\"62\" x2=\"242\" y2=\"62\" stroke=\"#92400e\" stroke-width=\"1.2\"/><line x1=\"214\" y1=\"74\" x2=\"242\" y2=\"74\" stroke=\"#92400e\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"85\" x2=\"244\" y2=\"85\" stroke=\"#dc2626\" stroke-width=\"2.0\"/><line x1=\"214\" y1=\"96\" x2=\"242\" y2=\"96\" stroke=\"#92400e\" stroke-width=\"1.2\"/><line x1=\"218\" y1=\"108\" x2=\"242\" y2=\"108\" stroke=\"#92400e\" stroke-width=\"1.2\"/><text x=\"256\" y=\"65\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#92400e\">40</text><text x=\"256\" y=\"88\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#dc2626\">35 (CSR)</text><text x=\"256\" y=\"111\" font-family=\"Inter,sans-serif\" font-size=\"9\" fill=\"#92400e\">30</text><text x=\"315\" y=\"106\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.5\" font-weight=\"600\" fill=\"#92400e\">Circular Scale</text><rect x=\"30\" y=\"142\" width=\"360\" height=\"56\" rx=\"6\" fill=\"#fffbeb\" stroke=\"#fcd34d\" stroke-width=\"1\"/><text x=\"210\" y=\"159\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#92400e\">LC = Pitch / N   |   True Reading = MSR + (CSR × LC) − Zero Error</text><text x=\"210\" y=\"175\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.2\" fill=\"#dc2626\">Positive ZE: 0 of CS is BELOW reference line (+n × LC, subtract)</text><text x=\"210\" y=\"190\" text-anchor=\"middle\" font-family=\"Inter,sans-serif\" font-size=\"9.2\" fill=\"#16a34a\">Negative ZE: 0 of CS is ABOVE reference line (−(N−n) × LC, add)</text></svg>"
    },
    {
      "id": "phy-01-076",
      "type": "problem",
      "subtopic": "Screw Gauge",
      "q": "[JEE Practice] A screw gauge moves $2\\text{ mm}$ in $4$ complete rotations and has $50$ circular scale divisions. Find its pitch and least count.",
      "a": "• Pitch $= \\frac{2\\text{ mm}}{4} = \\mathbf{0.5\\text{ mm}}$.<br>• $\\text{LC} = \\frac{0.5\\text{ mm}}{50} = \\mathbf{0.01\\text{ mm}} = 0.001\\text{ cm}$.",
      "trap": "Never confuse 'distance moved in $k$ rotations' with 'pitch'—always divide by $k$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-077",
      "type": "problem",
      "subtopic": "Screw Gauge",
      "q": "[JEE Practice] A screw gauge ($\\text{pitch} = 1\\text{ mm}$, $100$ CSD) has its zero $4$ divisions below the reference line when closed. Measuring a wire gives $\\text{MSR} = 2\\text{ mm}$ and $\\text{CSR} = 46$. Find the true diameter.",
      "a": "• $\\text{LC} = 1/100 = 0.01\\text{ mm}$.<br>• Positive ZE $= +4 \\times 0.01 = +0.04\\text{ mm}$.<br>• Observed $= 2 + 46(0.01) = 2.46\\text{ mm}$.<br>• True diameter $= 2.46 - 0.04 = \\mathbf{2.42\\text{ mm}}$.",
      "trap": "0 below reference line = positive zero error (subtract it).",
      "diagramSvg": null
    },
    {
      "id": "phy-01-078",
      "type": "problem",
      "subtopic": "Screw Gauge",
      "q": "[JEE Practice] A screw gauge ($\\text{pitch} = 0.5\\text{ mm}$, $50$ CSD) has the 47th division coinciding with the reference line (zero is above reference line) when closed. Measuring a sheet gives $\\text{MSR} = 1.5\\text{ mm}$ and $\\text{CSR} = 22$. Find the true thickness.",
      "a": "• $\\text{LC} = 0.5/50 = 0.01\\text{ mm}$.<br>• Negative ZE $= -(50 - 47) \\times 0.01 = -0.03\\text{ mm}$.<br>• Observed $= 1.5 + 22(0.01) = 1.72\\text{ mm}$.<br>• True thickness $= 1.72 - (-0.03) = \\mathbf{1.75\\text{ mm}}$.",
      "trap": "When zero is above the reference line and 47 coincides on a 50-division scale, the error is $-3\\text{ LC}$, NOT $-47\\text{ LC}$!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-079",
      "type": "problem",
      "subtopic": "Screw Gauge",
      "q": "[JEE Practice] The pitch of a screw gauge is $1\\text{ mm}$ and it has $100$ divisions on the circular scale. When measuring a sphere, $3$ main scale divisions are visible and the 25th circular division coincides. If there is no zero error, find the radius of the sphere.",
      "a": "Diameter $D = 3\\text{ mm} + 25(0.01\\text{ mm}) = 3.25\\text{ mm}$.<br>Radius $r = D/2 = \\mathbf{1.625\\text{ mm}}$.",
      "trap": "Read the final ask carefully: 'radius' vs 'diameter'—dividing by 2 is the most common silly mistake!",
      "diagramSvg": null
    },
    {
      "id": "phy-01-080",
      "type": "problem",
      "subtopic": "Screw Gauge",
      "q": "[JEE Practice] A spherometer has pitch $0.5\\text{ mm}$ and $100$ circular scale divisions. What is its least count, and how is radius of curvature $R$ related to sagitta $h$ and leg distance $l$?",
      "a": "• $\\text{LC} = 0.5/100 = \\mathbf{0.005\\text{ mm}}$.<br>• Radius of curvature: $R = \\frac{l^2}{6h} + \\frac{h}{2}$.",
      "trap": "Spherometer LC follows the exact same $\\text{Pitch}/N$ rule as a screw gauge.",
      "diagramSvg": null
    }
  ]
});
