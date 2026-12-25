window.JEE_REGISTER_CHAPTER({
  "id": "phy-25",
  "subject": "Physics",
  "name": "Ray Optics & Optical Instruments",
  "class": "12",
  "section": "Optics",
  "priority": "High",
  "weightage": 5.2,
  "upgraded": true,
  "books": "NCERT Class 12 Ch. 9 -> NCERT Exemplar -> 2024-2026 JEE Main PYQs",
  "strategy": "#6 overall JEE Main unit (~1.8–2.0 Q/shift in 2025–2026!). Master thin lenses & liquid immersion, silvered lenses, prism minimum deviation & TIR, mirror magnification-distance traps, and optical instruments.",
  "cards": [
    {
      "id": "phy-25-001",
      "type": "formula",
      "subtopic": "25.1",
      "q": "State the **Cartesian sign convention**, **Mirror formula**, and **transverse / longitudinal magnification** formulas for spherical mirrors.",
      "a": "- **Sign convention:** All distances measured from the pole $P$; direction of incident light is **$+$**, opposite is **$-$**; upward heights **$+$**, downward **$-$**.\n- **Focal length:** $f = \\dfrac{R}{2}$ (valid for paraxial rays; concave $f < 0$, convex $f > 0$).\n- **Mirror formula:** $$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$$\n- **Transverse magnification:** $$m = \\frac{h_i}{h_o} = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}$$\n- **Longitudinal magnification** (short axial object $du \\ll |u-f|$): $m_L = \\dfrac{dv}{du} = -m^2$.",
      "trap": "Never use $m_L = -m^2$ for a LONG rod along the axis — compute $v_1$ and $v_2$ separately for the two ends and take $|v_1 - v_2|$!",
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 420 140\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cartesian Sign Convention for Mirrors and Lenses\">\n  <line x1=\"20\" y1=\"70\" x2=\"400\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n  <path d=\"M210,18 Q228,70 210,122\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n  <circle cx=\"218\" cy=\"70\" r=\"3\" fill=\"#f59e0b\"/>\n  <text x=\"226\" y=\"64\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">Pole / O</text>\n  <line x1=\"60\" y1=\"32\" x2=\"155\" y2=\"32\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <polygon points=\"155,28 165,32 155,36\" fill=\"#10b981\"/>\n  <text x=\"110\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">Incident Light (+)</text>\n  <text x=\"110\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ef4444\">← Negative (−)</text>\n  <text x=\"110\" y=\"108\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Real object u &lt; 0</text>\n  <text x=\"315\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">Positive (+) →</text>\n  <text x=\"315\" y=\"108\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"currentColor\">Along light ray</text>\n  <text x=\"315\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" fill=\"#10b981\">↑ Heights (+)</text>\n  <text x=\"315\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" fill=\"#ef4444\">↓ Heights (−)</text>\n</svg>"
    },
    {
      "id": "phy-25-002",
      "type": "formula",
      "subtopic": "25.1",
      "q": "Write the **vector law of reflection**, **rotation of plane mirror**, and **number of images** between two inclined plane mirrors at angle $\\theta$.",
      "a": "- **Vector reflection:** $\\hat{r} = \\hat{i} - 2(\\hat{i}\\cdot\\hat{n})\\hat{n}$ (where $\\hat{i}$ = incident unit vector, $\\hat{n}$ = unit normal).\n- **Mirror rotation:** Rotating a plane mirror by $\\theta$ (fixed incident ray) rotates the reflected ray by **$2\\theta$** in the same sense.\n- **Two mirrors at angle $\\theta$:** Let $n = \\dfrac{360^\\circ}{\\theta}$.\n  - If $n$ is **even**: $N = n - 1$ (for any object position).\n  - If $n$ is **odd**: $N = n - 1$ if object lies on the angle bisector (symmetric); $N = n$ if asymmetric.\n- **Deviation by 2 mirrors:** $\\delta = 360^\\circ - 2\\theta$ (independent of incidence angle!).",
      "trap": "Minimum height of a vertical plane mirror to see your full height $H$ is **$H/2$**, completely independent of your distance from the mirror!"
    },
    {
      "id": "phy-25-003",
      "type": "formula",
      "subtopic": "25.1",
      "q": "Write the **image velocity formulas** for a **plane mirror** and a **spherical mirror** (along and perpendicular to the principal axis).",
      "a": "- **Plane mirror:**\n  - Perpendicular to mirror: $v_{I,\\perp} = 2v_M - v_{O,\\perp}$ (i.e., $v_{I/M,\\perp} = -v_{O/M,\\perp}$)\n  - Parallel to mirror: $v_{I,\\parallel} = v_{O,\\parallel}$\n- **Spherical mirror (object moving along axis with $v_O$, mirror at rest):**\n$$v_I = -m^2 v_O = -\\left(\\frac{f}{f-u}\\right)^2 v_O$$\n- **Moving mirror:** $v_{I/M} = -m^2 v_{O/M}$ along axis.",
      "trap": "Notice the **MINUS sign**: along the axis of ANY spherical mirror, the image ALWAYS moves **opposite** to the object (relative to the mirror)!"
    },
    {
      "id": "phy-25-004",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "A convex mirror of radius of curvature $30\\text{ cm}$ forms an image that is half the size of the object. Find the object distance $u$.",
      "a": "For a convex mirror, $f = +\\frac{R}{2} = +15\\text{ cm}$ and the image is always virtual & erect ($m = +\\frac{1}{2}$):\n$$m = \\frac{f}{f - u} \\implies \\frac{1}{2} = \\frac{15}{15 - u} \\implies 15 - u = 30 \\implies u = \\mathbf{-15\\text{ cm}}$$",
      "trap": "Using $m = -1/2$ would be wrong because a convex mirror NEVER forms an inverted image of a real object!"
    },
    {
      "id": "phy-25-005",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 29 Jan 2024 S2",
      "q": "The distance between an object and its **2 times magnified virtual image** produced by a curved mirror is $15\\text{ cm}$. Find the focal length of the mirror.",
      "a": "1. Virtual magnified image $\\implies$ **concave mirror**, $m = +2 = -\\frac{v}{u} \\implies v = -2u$ (opposite sides of pole!).\n2. Distance between object and image: $|v - u| = |-2u - u| = 3|u| = 15\\text{ cm} \\implies u = -5\\text{ cm},\\; v = +10\\text{ cm}$.\n3. Mirror formula:\n$$\\frac{1}{f} = \\frac{1}{10} + \\frac{1}{-5} = -\\frac{1}{10} \\implies f = \\mathbf{-10\\text{ cm}}$$",
      "trap": "Only a **concave mirror** can form a MAGNIFIED virtual image ($m > +1$); a convex mirror always gives $0 < m < +1$!"
    },
    {
      "id": "phy-25-006",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 22 Jan 2025 S1",
      "q": "A driver watches a car approaching from behind at $90\\text{ km h}^{-1}$ in a convex side-view mirror of radius $R = 2\\text{ m}$. When the car is $24\\text{ m}$ behind, find the magnitude of the **acceleration $a$ of the image** (give $100a$).",
      "a": "1. $f = +\\frac{R}{2} = +1\\text{ m}$, $u = -24\\text{ m}$, $v_O = \\frac{du}{dt} = +90\\times\\frac{5}{18} = +25\\text{ m s}^{-1}$.\n2. From $v = \\frac{fu}{u-f}$, differentiate twice w.r.t. $t$ ($\\frac{d^2u}{dt^2}=0$):\n$$v_I = \\frac{dv}{dt} = -\\frac{f^2}{(u-f)^2}v_O = -\\frac{1}{(-25)^2}(25) = -0.04\\text{ m s}^{-1}$$\n$$a_I = \\frac{d^2v}{dt^2} = \\frac{2f^2}{(u-f)^3}v_O^2 = \\frac{2(1)}{(-25)^3}(625) = -\\frac{2}{25} = -0.08\\text{ m s}^{-2}$$\n3. $|a| = 0.08\\text{ m s}^{-2} \\implies 100a = \\mathbf{8}$.",
      "trap": "Even when the object moves at CONSTANT speed, the image has **non-zero acceleration** $a_I = \\frac{2f^2 v_O^2}{(u-f)^3}$ (also NCERT Exemplar Q10)!"
    },
    {
      "id": "phy-25-007",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 28 Jan 2025 S2",
      "q": "A concave mirror produces an image with magnification $m = -3$ such that the distance between object and image is $20\\text{ cm}$. Find the **radius of curvature $R$** of the mirror.",
      "a": "1. $m = -\\frac{v}{u} = -3 \\implies v = 3u$ (both on same side, negative).\n2. $|v - u| = |3u - u| = 2|u| = 20\\text{ cm} \\implies u = -10\\text{ cm},\\; v = -30\\text{ cm}$.\n3. $\\frac{1}{f} = \\frac{1}{-30} + \\frac{1}{-10} = -\\frac{4}{30} \\implies f = -7.5\\text{ cm} \\implies R = 2|f| = \\mathbf{15\\text{ cm}}$.",
      "trap": "JEE Main 24 Jan 2026 S2 asked the exact twin with $|v-u|=40\\text{ cm}, m=-3 \\implies u=-20, v=-60, f=-15\\text{ cm}$!"
    },
    {
      "id": "phy-25-008",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 2 Apr 2025 S2",
      "q": "Two identical objects are placed $18\\text{ cm}$ in front of a convex mirror and a concave mirror, each of radius of curvature $12\\text{ cm}$. Find the **ratio of image sizes** (convex : concave).",
      "a": "1. $|f| = \\frac{R}{2} = 6\\text{ cm}$, $u = -18\\text{ cm}$.\n2. **Convex mirror** ($f = +6\\text{ cm}$): $m_1 = \\frac{6}{6 - (-18)} = \\frac{6}{24} = \\frac{1}{4}$.\n3. **Concave mirror** ($f = -6\\text{ cm}$): $m_2 = \\frac{-6}{-6 - (-18)} = \\frac{-6}{12} = -\\frac{1}{2}$.\n4. Size ratio: $\\frac{|m_1|}{|m_2|} = \\frac{1/4}{1/2} = \\mathbf{1 : 2}$.",
      "trap": "Using $m = \\frac{f}{f-u}$ skips finding $v$ altogether and cuts calculation time in half!"
    },
    {
      "id": "phy-25-009",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 4 Apr 2025 S1",
      "q": "The distance between an object and its image (magnification $m = -\\frac{1}{3}$) is $30\\text{ cm}$. If the focal length of the mirror is $-\\frac{x}{4}\\text{ cm}$, find $x$.",
      "a": "1. $m = -\\frac{v}{u} = -\\frac{1}{3} \\implies v = \\frac{u}{3}$ (same side).\n2. $|u - v| = \\frac{2}{3}|u| = 30 \\implies u = -45\\text{ cm},\\; v = -15\\text{ cm}$.\n3. $\\frac{1}{f} = \\frac{1}{-15} + \\frac{1}{-45} = -\\frac{4}{45} \\implies f = -\\frac{45}{4}\\text{ cm} \\implies x = \\mathbf{45}$.",
      "trap": "Notice a **negative $m$** always means a **real image** on the SAME side as the object ($|v-u| = ||v|-|u||$), whereas positive $m$ (virtual) means OPPOSITE sides ($|v-u| = |v|+|u|$)!"
    },
    {
      "id": "phy-25-010",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 4 Apr 2025 S1",
      "q": "An object $40\\text{ cm}$ from a spherical mirror gives magnification $+\\frac{1}{2}$. How far and in which direction must the object be moved to get magnification $+\\frac{1}{3}$?",
      "a": "1. $m = +\\frac{1}{2} = \\frac{f}{f - (-40)} \\implies f + 40 = 2f \\implies f = +40\\text{ cm}$ (convex mirror).\n2. For $m' = +\\frac{1}{3}$: $\\frac{1}{3} = \\frac{40}{40 - u'} \\implies 40 - u' = 120 \\implies u' = -80\\text{ cm}$.\n3. Displacement $= 80 - 40 = \\mathbf{40\\text{ cm away from the mirror}}$.",
      "trap": "Check the sign of $m$: positive diminished image ($+1/2$) immediately identifies a **convex mirror** ($f > 0$)."
    },
    {
      "id": "phy-25-011",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 4 Apr 2025 S2",
      "q": "An object is $30\\text{ cm}$ in front of a convex mirror ($f = +30\\text{ cm}$). A plane mirror is placed between them so both mirrors' images coincide. Find the **distance $d$ between the two mirrors**.",
      "a": "1. Convex mirror image: $\\frac{1}{v} = \\frac{1}{30} - \\frac{1}{-30} = \\frac{2}{30} \\implies v = +15\\text{ cm}$ behind the convex mirror (total $45\\text{ cm}$ from object).\n2. A plane mirror forms its image symmetrically at equal distance on the other side, so the plane mirror must sit at the **midpoint** between object and image: $45/2 = 22.5\\text{ cm}$ from the object.\n3. Distance between mirrors: $d = 30 - 22.5 = \\mathbf{7.5\\text{ cm}}$.",
      "trap": "Quick rule: For a plane mirror image to coincide with another image, place the plane mirror at the **exact midpoint of Object and Image**!"
    },
    {
      "id": "phy-25-012",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 4 Apr 2026 S2",
      "q": "A $10\\text{ cm}$ rod lies along the principal axis of a concave mirror ($f = 10\\text{ cm}$) with its near end at $20\\text{ cm}$ (so it spans $20\\text{ cm}$ to $30\\text{ cm}$). Find the **length of its image**.",
      "a": "1. **Near end** at $u_1 = -20\\text{ cm}$ ($= 2f = C$): image forms at $v_1 = \\mathbf{-20\\text{ cm}}$.\n2. **Far end** at $u_2 = -30\\text{ cm}$:\n$$\\frac{1}{v_2} = \\frac{1}{-10} - \\frac{1}{-30} = -\\frac{2}{30} \\implies v_2 = \\mathbf{-15\\text{ cm}}$$\n3. Image length $= |v_1 - v_2| = |-20 - (-15)| = \\mathbf{5\\text{ cm}}$.",
      "trap": "Always solve both endpoints separately for finite rods — never plug $u = -25\\text{ cm}$ into $m^2$!"
    },
    {
      "id": "phy-25-013",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 6 Apr 2026 S2",
      "q": "A concave mirror of focal length $10\\text{ cm}$ forms an image double the size of the object at two different object positions. Find the **distance between those two positions**.",
      "a": "1. **Virtual magnified ($m = +2$):** $2 = \\frac{-10}{-10 - u_1} \\implies -20 - 2u_1 = -10 \\implies u_1 = -5\\text{ cm}$.\n2. **Real magnified ($m = -2$):** $-2 = \\frac{-10}{-10 - u_2} \\implies 20 + 2u_2 = -10 \\implies u_2 = -15\\text{ cm}$.\n3. Distance between the two positions $= |-15 - (-5)| = \\mathbf{10\\text{ cm}}$.",
      "trap": "Shortcut: The two positions for magnification $\\pm M$ are ALWAYS symmetric about the focus $F$: $u = f \\pm \\frac{f}{M}$, so their separation is **$\\dfrac{2|f|}{M}$** ($= \\frac{20}{2} = 10\\text{ cm}$)!"
    },
    {
      "id": "phy-25-014",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 22 Jan 2026 S2",
      "q": "In the **parallax method** (optical bench lab experiment) for finding the focal length of a concave mirror, where must the object needle be placed?",
      "a": "**At any point beyond the focus ($F$) of the concave mirror** ($|u| > |f|$).\n\nParallax removal requires a **real, inverted image** formed in front of the mirror so the image pin can coincide with it directly.",
      "trap": "If placed between $P$ and $F$, the image is virtual (behind the mirror) and cannot be matched directly with a pin in front without an auxiliary lens!"
    },
    {
      "id": "phy-25-015",
      "type": "concept",
      "subtopic": "25.1",
      "q": "Summarise all 6 image-formation regions for a **concave mirror** and the unique behaviour of a **convex mirror** (real objects).",
      "a": "- **Concave mirror:**\n  - $u = \\infty \\to$ at $F$ (real, inverted, point)\n  - $u > 2f \\to$ between $F$ & $2F$ (real, inverted, diminished)\n  - $u = 2f \\to$ at $2F$ (real, inverted, same size, $m=-1$)\n  - $f < u < 2f \\to$ beyond $2F$ (real, inverted, magnified)\n  - $u = f \\to$ at $\\infty$\n  - $u < f \\to$ behind mirror (virtual, erect, magnified)\n- **Convex mirror (real object):** ALWAYS **virtual, erect, diminished** ($0 < m < +1$) between $P$ and $F$.",
      "trap": "Can a convex mirror EVER form a real image? **YES — ONLY for a VIRTUAL object** (converging beam aimed behind the mirror at distance $< f$)!"
    },
    {
      "id": "phy-25-016",
      "type": "concept",
      "subtopic": "25.1",
      "q": "What is **spherical aberration** in spherical mirrors, and why do searchlights and telescopes use **parabolic mirrors**?",
      "a": "For wide-aperture spherical mirrors, **marginal rays** (far from the axis) focus closer to the pole than **paraxial rays** ($f_{\\text{marginal}} = R - \\frac{R}{2\\cos\\theta} < \\frac{R}{2}$), blurring the image (**spherical aberration**).\n\nA **parabolic mirror** brings ALL parallel rays (paraxial and marginal) to a single exact focus with **zero spherical aberration**.",
      "trap": "Mirrors have **ZERO chromatic aberration** (reflection is independent of wavelength $\\lambda$), unlike lenses!"
    },
    {
      "id": "phy-25-017",
      "type": "formula",
      "subtopic": "25.1",
      "q": "Write **Newton's Mirror/Lens Formula** and state how the $y$ vs $x$ graph gives focal length $f$.",
      "a": "If $x$ and $y$ are the distances of the object and real image measured **from the principal focus $F$** (not pole/optical centre):\n$$xy = f^2$$\n- Graph of $y$ vs $x$ is a **rectangular hyperbola**.\n- At the point of intersection with $y = x$, $x = y = f$ (tested on JEE Main 30 Jan 2024 S2: curve passes through $(20, 20) \\implies f = 20\\text{ cm}$!).",
      "trap": "Remember $x$ and $y$ are measured from the **focus $F$**, NOT from the pole/lens ($x = |u| - f$, $y = |v| - f$)."
    },
    {
      "id": "phy-25-018",
      "type": "concept",
      "subtopic": "25.1",
      "q": "Does immersing a **spherical mirror** in water change its focal length? Compare with a **thin lens**.",
      "a": "- **Spherical mirror:** Focal length $f = R/2$ depends ONLY on geometry — **COMPLETELY UNCHANGED** in water!\n- **Thin glass lens ($n=1.5$):** Depends on relative index $n_L/n_M$, so in water ($n=4/3$) its focal length **quadruples** ($f_w = 4f_{\\text{air}}$).",
      "trap": "A classic conceptual distractor: mirror $f$ never depends on the surrounding medium or wavelength $\\lambda$."
    },
    {
      "id": "phy-25-019",
      "type": "problem",
      "subtopic": "25.1",
      "pyq": "JEE Main 7 Apr 2025 S2",
      "q": "A spherical mirror produces an image with magnification magnitude $\\frac{1}{4}$ at a distance of $40\\text{ cm}$ from the object. Find the focal length of the mirror.",
      "a": "- **Case 1 (Real, $m = -1/4$):** $v = u/4 \\implies |u - v| = \\frac{3}{4}|u| = 40 \\implies |u| = \\frac{160}{3},\\; |v| = \\frac{40}{3} \\implies |f| = \\frac{160}{15} = \\mathbf{10.67 \\approx 10.7\\text{ cm}}$ (concave).\n- **Case 2 (Virtual, $m = +1/4$):** $v = -u/4 \\implies |v-u| = \\frac{5}{4}|u| = 40 \\implies |u| = 32,\\; v = +8 \\implies f = \\frac{32}{3} = \\mathbf{+10.67 \\approx 10.7\\text{ cm}}$ (convex)!\n\nRemarkably, BOTH cases give the exact same $|f| = \\mathbf{10.7\\text{ cm}}$!",
      "trap": "Always check both $m = +1/4$ and $m = -1/4$ when the problem omits 'real' or 'virtual'!"
    },
    {
      "id": "phy-25-020",
      "type": "concept",
      "subtopic": "25.1",
      "q": "What is the **$1/v$ vs $1/u$ graph** for a concave mirror (real image) and how do you read $f$ from it?",
      "a": "From $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$, plotting $\\frac{1}{|v|}$ vs $\\frac{1}{|u|}$ gives a **straight line with slope $-1$** and both $x$- and $y$-intercepts equal to **$\\dfrac{1}{|f|}$**.\n\n- The $u$ vs $v$ graph is a rectangular hyperbola with asymptotes at $u = f$ and $v = f$; the line $v = u$ intersects it at $(2f, 2f)$.",
      "trap": "Don't mix up the intercepts: on the $1/v$ vs $1/u$ plot, intercept $= 1/f$ (NOT $f$!)."
    },
    {
      "id": "phy-25-021",
      "type": "formula",
      "subtopic": "25.2",
      "q": "State **Snell's Law** (scalar and vector forms) and how **speed ($v$), wavelength ($\\lambda$), and frequency ($\\nu$)** change on entering a medium of refractive index $n$.",
      "a": "$$n_1 \\sin i = n_2 \\sin r, \\qquad n = \\frac{c}{v} = \\frac{\\lambda_{\\text{air}}}{\\lambda_{\\text{med}}}$$\n- **Frequency $\\nu$:** **NEVER changes** across a boundary (fixed by the source).\n- **Speed & Wavelength:** Both shrink by factor $n$: $v = c/n$, $\\lambda = \\lambda_0/n$.\n- **Cauchy's relation:** $n(\\lambda) = A + \\frac{B}{\\lambda^2} \\implies n_V > n_R \\implies v_R > v_V$.",
      "trap": "NCERT Exemplar Q2: When a white light pulse enters glass normally, **RED emerges FIRST** because $\\lambda_R$ is largest $\\Rightarrow n_R$ is smallest $\\Rightarrow v_R$ is highest!"
    },
    {
      "id": "phy-25-022",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 7 Apr 2025 S2",
      "q": "Evaluate Assertion (A) & Reason (R): **(A)** Refractive index of glass is higher than air. **(R)** Optical density of a medium is directly proportional to its mass density.",
      "a": "**(A) is TRUE, (R) is FALSE!**\n\n**Optical density (refractive index $n$) has NO direct proportionality with mass density $\\rho$.** Classic NCERT Exemplar (Q9) example: **Turpentine oil** floats on water (lower mass density $\\rho$), yet has a HIGHER refractive index ($n \\approx 1.47 > 1.33$)!",
      "trap": "Never equate 'optically denser' with 'heavier/higher mass density' — kerosene/turpentine float on water yet bend light MORE than water!"
    },
    {
      "id": "phy-25-023",
      "type": "formula",
      "subtopic": "25.2",
      "q": "Write the formulas for **Apparent Depth**, **Multi-layer Apparent Depth**, **Normal Shift**, and **Lateral Shift** through a parallel glass slab of thickness $t$ (or $h$).",
      "a": "- **Apparent depth** (near-normal viewing from medium $n_{\\text{obs}}$ into $n_{\\text{obj}}$):\n$$d_{\\text{app}} = d_{\\text{real}} \\cdot \\frac{n_{\\text{obs}}}{n_{\\text{obj}}} \\quad\\xrightarrow{\\text{in air}}\\quad d_{\\text{app}} = \\frac{d}{\\mu}$$\n- **Multi-layer immiscible liquids:** $d_{\\text{app}} = \\sum \\dfrac{t_i}{\\mu_i}$\n- **Normal shift** (toward slab): $\\Delta x = t\\left(1 - \\dfrac{1}{\\mu}\\right)$ (for multiple slabs: $\\sum t_i(1 - 1/\\mu_i)$)\n- **Lateral shift** (JEE Main 23 Jan 2025 S1): $$d_{\\text{lat}} = \\frac{h\\sin(i - r)}{\\cos r}$$",
      "trap": "Normal shift $\\Delta x = t(1 - 1/\\mu)$ is **independent of the distance** of the slab from the object or observer!"
    },
    {
      "id": "phy-25-024",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "Two immiscible liquids of refractive indices $\\frac{8}{5}$ and $\\frac{3}{2}$, each of height $6\\text{ cm}$, are poured in a beaker with a coin at the bottom. Find the **apparent depth** (as $\\frac{\\alpha}{4}\\text{ cm}$) for near-normal vision.",
      "a": "$$d_{\\text{app}} = \\frac{h_1}{\\mu_1} + \\frac{h_2}{\\mu_2} = \\frac{6}{8/5} + \\frac{6}{3/2} = \\frac{30}{8} + 4 = 3.75 + 4 = 7.75 = \\frac{31}{4}\\text{ cm}$$\n$$\\implies \\alpha = \\mathbf{31}$$",
      "trap": "Apparent depth of stacked immiscible layers simply adds $\\sum h_i/\\mu_i$ — order of layers does NOT change the total apparent depth!"
    },
    {
      "id": "phy-25-025",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 7 Apr 2025 S1",
      "q": "A beaker has a $60\\text{ cm}$ layer of liquid ($\\mu_1 = 1.2$) topped by height $H$ of an immiscible liquid ($\\mu_2 = 1.6$). If the total **apparent upward shift** of the bottom is $40\\text{ cm}$, find $H$.",
      "a": "Total normal shift:\n$$\\Delta x = h_1\\left(1 - \\frac{1}{\\mu_1}\\right) + H\\left(1 - \\frac{1}{\\mu_2}\\right) = 40$$\n$$60\\left(1 - \\frac{1}{1.2}\\right) + H\\left(1 - \\frac{1}{1.6}\\right) = 40$$\n$$60\\left(\\frac{1}{6}\\right) + H\\left(\\frac{3}{8}\\right) = 40 \\implies 10 + 0.375H = 40 \\implies H = \\frac{30}{0.375} = \\mathbf{80\\text{ cm}}$$",
      "trap": "Don't confuse **apparent depth** ($\\sum h_i/\\mu_i$) with **apparent shift** ($\\sum h_i(1 - 1/\\mu_i)$)!"
    },
    {
      "id": "phy-25-026",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 22 Jan 2026 S2",
      "q": "The wavelength of light in water ($n = 4/3$) is $540\\text{ nm}$. Find its wavelength in glass ($n = 3/2$).",
      "a": "Since $n\\lambda = \\lambda_{\\text{air}} = \\text{constant}$:\n$$\\lambda_{\\text{glass}} = \\lambda_{\\text{water}} \\cdot \\frac{n_{\\text{water}}}{n_{\\text{glass}}} = 540 \\times \\frac{4/3}{3/2} = 540 \\times \\frac{8}{9} = \\mathbf{480\\text{ nm}}$$",
      "trap": "Always check direction: entering a denser medium (glass > water) must **shorten** the wavelength ($480 < 540$)."
    },
    {
      "id": "phy-25-027",
      "type": "formula",
      "subtopic": "25.2",
      "q": "State the two conditions for **Total Internal Reflection (TIR)**, the **critical angle ($\\theta_c$)** formula, and the **Circle of Illuminance** radius for a source at depth $h$.",
      "a": "**Conditions for TIR:**\n1. Light travels from **optically denser ($n_d$) $\\to$ optically rarer ($n_r$)** medium.\n2. Angle of incidence **$i > \\theta_c$**.\n\n**Critical angle:** $$\\sin\\theta_c = \\frac{n_r}{n_d} = \\frac{v_d}{v_r} = \\frac{\\lambda_d}{\\lambda_r}$$\n**Circle of illuminance (fish-eye view / opaque disc to hide dot, NCERT Exemplar Q26):**\n$$R = h\\tan\\theta_c = \\frac{h}{\\sqrt{\\mu^2 - 1}},\\qquad \\text{Area} = \\frac{\\pi h^2}{\\mu^2 - 1}$$",
      "trap": "Since $n_V > n_R$, **$\\theta_{c,\\text{violet}} < \\theta_{c,\\text{red}}$** — if yellow light is at the critical angle, **blue/violet undergoes TIR** while red refracts out (NCERT Exemplar Q5)!",
      "diagramSvg": "<svg viewBox=\"0 0 420 142\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Total Internal Reflection and Circle of Illuminance\">\n  <line x1=\"20\" y1=\"45\" x2=\"405\" y2=\"45\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n  <text x=\"405\" y=\"34\" text-anchor=\"end\" font-size=\"10\" fill=\"currentColor\">Air (n₂ = 1)</text>\n  <text x=\"405\" y=\"62\" text-anchor=\"end\" font-size=\"10\" fill=\"#3b82f6\">Water / Denser (n₁ = μ)</text>\n  <circle cx=\"145\" cy=\"122\" r=\"4.5\" fill=\"#f59e0b\"/>\n  <text x=\"145\" y=\"136\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#f59e0b\">Source at depth h</text>\n  <line x1=\"145\" y1=\"122\" x2=\"145\" y2=\"45\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"145\" y1=\"122\" x2=\"85\" y2=\"45\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <line x1=\"145\" y1=\"122\" x2=\"205\" y2=\"45\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <line x1=\"85\" y1=\"45\" x2=\"30\" y2=\"45\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <line x1=\"205\" y1=\"45\" x2=\"260\" y2=\"45\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <line x1=\"145\" y1=\"122\" x2=\"255\" y2=\"45\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <line x1=\"255\" y1=\"45\" x2=\"320\" y2=\"95\" stroke=\"#ef4444\" stroke-width=\"1.6\"/>\n  <text x=\"175\" y=\"96\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">θc</text>\n  <text x=\"315\" y=\"112\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#ef4444\">TIR (i &gt; θc)</text>\n  <text x=\"145\" y=\"25\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#10b981\">R = h / √(μ² − 1)</text>\n</svg>"
    },
    {
      "id": "phy-25-028",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 8 Apr 2024 S1",
      "q": "If the critical angle for a pair of optical media is $45^\\circ$, find the ratio of refractive indices $n_1 : n_2$ (denser : rarer).",
      "a": "$$\\sin\\theta_c = \\frac{n_2}{n_1} \\implies \\sin 45^\\circ = \\frac{1}{\\sqrt{2}} = \\frac{n_2}{n_1} \\implies n_1 : n_2 = \\mathbf{\\sqrt{2} : 1}$$",
      "trap": "Check whether the question asks denser : rarer ($\\sqrt{2}:1$) or rarer : denser ($1:\\sqrt{2}$)."
    },
    {
      "id": "phy-25-029",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 23 Jan 2026 S1",
      "q": "Light undergoes TIR when travelling from medium A ($v_A = 2.4 \\times 10^8\\text{ m s}^{-1}$) to medium B ($v_B = 2.7 \\times 10^8\\text{ m s}^{-1}$). Find the critical angle in terms of $\\tan^{-1}$.",
      "a": "1. $\\sin C = \\frac{n_B}{n_A} = \\frac{v_A}{v_B} = \\frac{2.4}{2.7} = \\frac{8}{9}$.\n2. $\\cos C = \\sqrt{1 - \\frac{64}{81}} = \\frac{\\sqrt{17}}{9}$.\n3. $\\tan C = \\frac{8}{\\sqrt{17}} \\implies C = \\mathbf{\\tan^{-1}\\left(\\frac{8}{\\sqrt{17}}\\right)}$.",
      "trap": "TIR happens from **slower (denser)** to **faster (rarer)** medium, so $\\sin C = v_{\\text{slower}}/v_{\\text{faster}} < 1$."
    },
    {
      "id": "phy-25-030",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 7 Apr 2025 S2",
      "q": "Light enters the vertical face of a rectangular block ($\\mu = 1.25$) in air at angle $\\theta$. Find the **maximum $\\theta$** for which light suffers **TIR at the horizontal top face**.",
      "a": "1. Critical angle at top face: $\\sin C = \\frac{1}{1.25} = 0.8 = \\frac{4}{5} \\implies \\cos C = \\frac{3}{5}$.\n2. Incidence angle at top face is $90^\\circ - r \\ge C \\implies r \\le 90^\\circ - C \\implies \\sin r \\le \\cos C = \\frac{3}{5}$.\n3. Snell's law at vertical face: $\\sin\\theta = \\mu\\sin r \\le 1.25 \\times \\frac{3}{5} = \\frac{3}{4} \\implies \\theta_{\\max} = \\mathbf{\\sin^{-1}(3/4)}$.",
      "trap": "Optical fibre acceptance angle formula is identical: **$\\sin\\theta_{\\max} = \\sqrt{n_{\\text{core}}^2 - n_{\\text{clad}}^2}$** (here $\\sqrt{1.25^2 - 1^2} = \\sqrt{0.5625} = 0.75 = 3/4$)! Also, if $n_{\\text{core}} \\ge \\sqrt{2}$ in air, ALL entering rays ($0^\\circ$ to $90^\\circ$) undergo TIR (NCERT Exemplar Q28)!"
    },
    {
      "id": "phy-25-031",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 28 Jan 2025 S1",
      "q": "A hemispherical bowl is completely filled with a liquid of refractive index $\\mu$, with a small coin at its lowest point $O$. Find the **minimum $\\mu$** so an observer at the rim level (outside) can just see the coin.",
      "a": "For a ray from the lowest point $O$ to reach the top edge at rim level, the maximum angle inside the liquid at the rim is $i = 45^\\circ$ (isosceles right triangle of radius $R$ & depth $R$).\n\nFor the ray to emerge grazing horizontally ($r = 90^\\circ$):\n$$\\mu\\sin 45^\\circ = 1\\cdot\\sin 90^\\circ \\implies \\mu_{\\min} = \\frac{1}{\\sin 45^\\circ} = \\mathbf{\\sqrt{2}}$$",
      "trap": "Any $\\mu < \\sqrt{2}$ refracts the ray upward above the horizontal rim, so the eye at rim level misses the coin!"
    },
    {
      "id": "phy-25-032",
      "type": "problem",
      "subtopic": "25.2",
      "pyq": "JEE Main 8 Apr 2026 S2",
      "q": "A light ray in air ($n_1=1$) travels along $\\vec{AO} = 2\\hat{i} - 3\\hat{j}$ onto a horizontal glass surface ($n_2=1.5$, normal along $\\hat{j}$) and refracts along $\\vec{OB} = C\\hat{i} - 4\\hat{j}$. Find $C$.",
      "a": "1. Angle with vertical normal: $\\sin i = \\frac{2}{\\sqrt{2^2 + 3^2}} = \\frac{2}{\\sqrt{13}}$.\n2. Snell's law: $1\\cdot\\frac{2}{\\sqrt{13}} = 1.5 \\cdot \\frac{C}{\\sqrt{C^2 + 16}}$.\n3. Squaring: $\\frac{4}{13} = \\frac{2.25\\,C^2}{C^2 + 16} \\implies 4C^2 + 64 = 29.25C^2 \\implies C^2 = \\frac{64}{25.25} = \\frac{256}{101} \\implies C \\approx \\mathbf{1.6}$.",
      "trap": "Always identify the **normal direction** first — here the horizontal interface has a vertical ($\\hat{j}$) normal, so $\\sin i$ uses the horizontal ($\\hat{i}$) component!"
    },
    {
      "id": "phy-25-033",
      "type": "concept",
      "subtopic": "25.2",
      "q": "Explain **Primary vs Secondary Rainbow** (reflections, colour order, angular radii, and **Alexander's dark band** — NCERT Exemplar Q14).",
      "a": "- **Primary rainbow:** **2 refractions + 1 internal reflection**; **Violet on inside ($40^\\circ$)**, **Red on outside ($42^\\circ$)**; brighter.\n- **Secondary rainbow:** **2 refractions + 2 internal reflections**; **Red on inside ($50^\\circ$)**, **Violet on outside ($53^\\circ$)**; fainter.\n- **Alexander's dark band:** Dark region between $42^\\circ$ and $50^\\circ$ where minimal/destructively interfered light reaches the eye.\n- From an aeroplane at high altitude, rainbows can appear as **concentric full circles** (NCERT Exemplar Q4).",
      "trap": "Memory trick: Primary = **1** reflection, Red **outside**; Secondary = **2** reflections, Red **inside** (reversed!)."
    },
    {
      "id": "phy-25-034",
      "type": "concept",
      "subtopic": "25.2",
      "q": "List 4 classic applications of **Total Internal Reflection (TIR)** (including NCERT Exemplar Q7).",
      "a": "1. **Optical fibres:** Core ($n_1$) > Cladding ($n_2$); transmits light signals with minimal attenuation.\n2. **Brilliance of diamond:** High $n \\approx 2.42 \\implies$ tiny critical angle $\\theta_c \\approx 24.4^\\circ$.\n3. **Mirage** (desert/hot road) & **ionospheric reflection of radio waves** (NCERT Exemplar Q7: both are gradual TIR from denser to rarer layers).\n4. **Porro / right-angled $45^\\circ\\text{–}90^\\circ\\text{–}45^\\circ$ prisms** ($n=1.5, \\theta_c \\approx 41.8^\\circ < 45^\\circ$): bend light by $90^\\circ$ or $180^\\circ$ with 100% reflectivity (no silvering loss!).",
      "trap": "For a $45^\\circ\\text{–}90^\\circ\\text{–}45^\\circ$ prism to turn light by $90^\\circ$ via TIR, we need $45^\\circ > \\theta_c \\implies \\mathbf{n > \\sqrt{2} \\approx 1.414}$."
    },
    {
      "id": "phy-25-035",
      "type": "formula",
      "subtopic": "25.2",
      "q": "Write the **apparent height / speed** formula when a **fish** inside water ($\\mu$) looks up at a **bird** at height $h$ in air (and vice versa).",
      "a": "- **Bird sees fish** (air $\\to$ water): $d_{\\text{app}} = \\dfrac{d}{\\mu}$, $v_{\\text{fish,app}} = \\dfrac{v_{\\text{fish}}}{\\mu}$.\n- **Fish sees bird** (water $\\to$ air): $h_{\\text{app}} = \\mu h$, $v_{\\text{bird,app}} = \\mu v_{\\text{bird}}$.\n- Relative velocity of bird as seen by rising/diving fish: $v_{\\text{rel}} = \\mu v_{\\text{bird}} - v_{\\text{fish}}$ (with signs).",
      "trap": "Universal mnemonic: **$d_{\\text{app}} = d_{\\text{real}} \\times \\dfrac{n_{\\text{observer}}}{n_{\\text{object}}}$** — works in BOTH directions without memorising two cases!"
    },
    {
      "id": "phy-25-036",
      "type": "problem",
      "subtopic": "25.2",
      "q": "A travelling microscope is focused on a mark on paper (reading $2.0\\text{ cm}$). Placing a $6.0\\text{ cm}$ glass slab over the mark requires raising the microscope to $4.0\\text{ cm}$. Find $\\mu$ of the glass.",
      "a": "Upward normal shift $\\Delta x = 4.0 - 2.0 = 2.0\\text{ cm}$.\n$$\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right) \\implies 2.0 = 6.0\\left(1 - \\frac{1}{\\mu}\\right) \\implies 1 - \\frac{1}{\\mu} = \\frac{1}{3} \\implies \\mu = \\mathbf{1.5}$$",
      "trap": "This is a standard NCERT Physics Lab Manual experiment — $\\mu = \\dfrac{\\text{real thickness}}{\\text{apparent thickness}} = \\dfrac{6}{6-2} = 1.5$!"
    },
    {
      "id": "phy-25-037",
      "type": "concept",
      "subtopic": "25.2",
      "q": "How does a **medium with negative refractive index** ($n < 0$, metamaterial) refract light (NCERT Exemplar Q11)?",
      "a": "Snell's law $n_1\\sin i = n_2\\sin r$ gives **negative $r$** when $n_2 < 0$: the refracted ray bends to the **SAME side of the normal** as the incident ray!",
      "trap": "Direct NCERT Exemplar Q11 diagram question — remember 'same side of the normal' for $n < 0$."
    },
    {
      "id": "phy-25-038",
      "type": "problem",
      "subtopic": "25.2",
      "q": "A glass slab ($t = 3\\text{ cm}, \\mu = 1.5$) is placed in front of a concave mirror ($f = 15\\text{ cm}$). Where should a point object be placed so its final image coincides with itself?",
      "a": "Without the slab, object must be at $C$ ($30\\text{ cm}$ from mirror). The slab shifts the apparent position of the object **toward the mirror** by:\n$$\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right) = 3\\left(1 - \\frac{2}{3}\\right) = 1\\text{ cm}$$\nSo the actual object must be placed $1\\text{ cm}$ farther away: $u = 30 + 1 = \\mathbf{31\\text{ cm}}$ from the mirror!",
      "trap": "Always add the shift $\\Delta x$ in the direction away from the mirror/lens when the slab sits between object and mirror."
    },
    {
      "id": "phy-25-039",
      "type": "formula",
      "subtopic": "25.3",
      "q": "Write the **single spherical refracting surface formula** and its **transverse magnification** formula (be careful with $n_1$ and $n_2$!).",
      "a": "Light travels from medium $n_1$ (object side) into medium $n_2$ (refracted side) across a spherical surface of radius $R$:\n$$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$$\n**Transverse magnification:**\n$$m = \\frac{h_i}{h_o} = \\frac{n_1 v}{n_2 u}$$",
      "trap": "Do NOT drop the $n_1/n_2$ factor in magnification $m = \\frac{n_1 v}{n_2 u}$! Dropping it is the #1 error on single-surface refraction PYQs (JEE Main 6 Apr 2026 S1)!"
    },
    {
      "id": "phy-25-040",
      "type": "problem",
      "subtopic": "25.3",
      "pyq": "JEE Main 23 Jan 2025 S1",
      "q": "A spherical surface of radius $R$ separates air ($n_1=1$) from glass ($n_2=1.5$, centre of curvature inside glass). A point object $O$ in air forms a real image $I$ in glass with $PO = PI = x$. Find $x$.",
      "a": "Here $u = -x$, $v = +x$, $R = +R$:\n$$\\frac{1.5}{x} - \\frac{1}{-x} = \\frac{1.5 - 1}{R} \\implies \\frac{2.5}{x} = \\frac{0.5}{R} \\implies x = \\mathbf{5R}$$",
      "trap": "Remember the sign: real object in air has $u = -x$, real image inside glass has $v = +x$, so $\\frac{n_2}{v} - \\frac{n_1}{u}$ becomes a SUM!"
    },
    {
      "id": "phy-25-041",
      "type": "problem",
      "subtopic": "25.3",
      "pyq": "JEE Main 2 Apr 2025 S1",
      "q": "A convex spherical refracting surface ($R = +0.4\\text{ m}$) separates air ($n_1=1$) from glass ($n_2=1.5$). A point object is placed $0.2\\text{ m}$ to the left in air. Find the **image position**.",
      "a": "Given $u = -0.2\\text{ m}, R = +0.4\\text{ m}$:\n$$\\frac{1.5}{v} - \\frac{1}{-0.2} = \\frac{1.5 - 1}{0.4} \\implies \\frac{1.5}{v} + 5 = 1.25 \\implies \\frac{1.5}{v} = -3.75 \\implies v = \\mathbf{-0.4\\text{ m}}$$\nImage is virtual, **$0.4\\text{ m}$ to the left** of the surface.",
      "trap": "Negative $v$ in refraction means the image is on the **same side as the object (virtual)**!"
    },
    {
      "id": "phy-25-042",
      "type": "problem",
      "subtopic": "25.3",
      "pyq": "JEE Main 3 Apr 2025 S2",
      "q": "Light from a point source in air falls on a convex glass surface ($n = 1.5, R = 50\\text{ cm}$) and forms a real image $200\\text{ cm}$ inside the glass. Find the **distance of the source** from the surface (in m).",
      "a": "Given $v = +200\\text{ cm}, R = +50\\text{ cm}$:\n$$\\frac{1.5}{200} - \\frac{1}{u} = \\frac{0.5}{50} \\implies \\frac{1}{u} = 0.0075 - 0.01 = -0.0025 \\implies u = -400\\text{ cm} = \\mathbf{-4\\text{ m}}$$\nMagnitude of distance $= \\mathbf{4\\text{ m}}$.",
      "trap": "Always check the requested unit — here the question gave cm and asked the answer in **metres**!"
    },
    {
      "id": "phy-25-043",
      "type": "problem",
      "subtopic": "25.3",
      "pyq": "JEE Main 22 Jan 2026 S1",
      "q": "A parallel beam in air ($n_1=1$) hits a convex glass spherical surface ($n_2=1.5, R=50\\text{ cm}$). How far from the **centre of curvature $C$** do the rays converge?",
      "a": "1. For parallel beam ($u = -\\infty$):\n$$\\frac{1.5}{v} - 0 = \\frac{1.5 - 1}{50} \\implies v = 150\\text{ cm from the surface}$$\n2. Since $C$ is $50\\text{ cm}$ inside the glass from the surface, distance from $C$ is $150 - 50 = \\mathbf{100\\text{ cm}}$.",
      "trap": "Read the final phrase carefully: 'from the **centre of curvature**' ($100\\text{ cm}$), NOT from the pole ($150\\text{ cm}$)!"
    },
    {
      "id": "phy-25-044",
      "type": "problem",
      "subtopic": "25.3",
      "pyq": "JEE Main 6 Apr 2026 S1",
      "q": "A spherical refracting surface of radius $R$ separates air ($n_1=1$) from a medium ($n_2=1.4$, centre of curvature inside medium). A point source is at distance $4R$ in air. Find the **magnitude of magnification**.",
      "a": "1. $u = -4R$, $R = +R$:\n$$\\frac{1.4}{v} - \\frac{1}{-4R} = \\frac{0.4}{R} \\implies \\frac{1.4}{v} = \\frac{0.15}{R} \\implies v = \\frac{28R}{3}$$\n2. Magnification:\n$$|m| = \\left|\\frac{n_1 v}{n_2 u}\\right| = \\frac{1}{1.4} \\cdot \\frac{28R/3}{4R} = \\frac{5}{3} \\approx \\mathbf{1.67}$$",
      "trap": "Forgetting $n_1/n_2$ gives $2.33$ — which was literally Option B on JEE Main 6 Apr 2026 S1!"
    },
    {
      "id": "phy-25-045",
      "type": "problem",
      "subtopic": "25.3",
      "pyq": "JEE Main 28 Jan 2025 S2",
      "q": "In a glass tube, liquids A ($n_1=1.3$) and B ($n_2=1.4$) form a convex meniscus towards A. An object $13\\text{ cm}$ from the vertex in A forms an image with magnification $m = -2$. Find the **radius of curvature $R$** of the meniscus.",
      "a": "1. $m = \\frac{n_1 v}{n_2 u} = -2 \\implies \\frac{1.3\\,v}{1.4(-13)} = -2 \\implies v = +28\\text{ cm}$.\n2. Spherical refraction formula:\n$$\\frac{1.4}{28} - \\frac{1.3}{-13} = \\frac{1.4 - 1.3}{R} \\implies 0.05 + 0.10 = \\frac{0.1}{R} \\implies R = \\frac{0.1}{0.15} = \\mathbf{\\frac{2}{3}\\text{ cm}}$$",
      "trap": "Clean cancellation: $1.3/13 = 0.10$ and $1.4/28 = 0.05$!"
    },
    {
      "id": "phy-25-046",
      "type": "formula",
      "subtopic": "25.3",
      "q": "Write the **First and Second Principal Focal Lengths ($f_1, f_2$)** of a single spherical refracting surface and their ratio.",
      "a": "- **First focal length** ($v = \\infty$): $f_1 = -\\dfrac{n_1 R}{n_2 - n_1}$\n- **Second focal length** ($u = -\\infty$): $f_2 = +\\dfrac{n_2 R}{n_2 - n_1}$\n- **Ratio:** $\\dfrac{f_2}{f_1} = -\\dfrac{n_2}{n_1}$, and $f_1 + f_2 = R$.",
      "trap": "Unlike a thin lens in air ($f_1 = -f_2$), a single spherical surface has **unequal** focal lengths ($|f_2| \\neq |f_1|$) because the two media differ!"
    },
    {
      "id": "phy-25-047",
      "type": "problem",
      "subtopic": "25.3",
      "q": "A small air bubble inside a glass sphere ($\\mu = 1.5$, radius $R = 10\\text{ cm}$) is $4\\text{ cm}$ from the surface when viewed from the nearer side. Find its **apparent distance** from that surface.",
      "a": "Light goes from glass ($n_1=1.5$) to air ($n_2=1$), surface is concave toward glass so $R = -10\\text{ cm}$, $u = -4\\text{ cm}$:\n$$\\frac{1}{v} - \\frac{1.5}{-4} = \\frac{1 - 1.5}{-10} = +0.05$$\n$$\\frac{1}{v} = 0.05 - 0.375 = -0.325 \\implies v = -\\frac{1}{0.325} = \\mathbf{-3.08\\text{ cm}}$$ (inside the sphere).",
      "trap": "Be careful with the sign of $R$ when light goes FROM inside the sphere OUT to air: the centre of curvature is behind the incident light $\\Rightarrow R < 0$!"
    },
    {
      "id": "phy-25-048",
      "type": "problem",
      "subtopic": "25.3",
      "q": "A parallel beam enters a solid glass sphere ($\\mu = 1.5$, radius $R$) in air. Where does the final image form after refraction at BOTH surfaces?",
      "a": "1. **1st surface** ($u_1 = -\\infty, R_1 = +R$): $\\frac{1.5}{v_1} = \\frac{0.5}{R} \\implies v_1 = +3R$ (distance $3R - 2R = +R$ behind the 2nd surface $\\Rightarrow u_2 = +R$ virtual object!).\n2. **2nd surface** ($n_1=1.5, n_2=1, R_2 = -R$):\n$$\\frac{1}{v_2} - \\frac{1.5}{+R} = \\frac{1 - 1.5}{-R} = +\\frac{0.5}{R} \\implies \\frac{1}{v_2} = \\frac{2}{R} \\implies v_2 = \\mathbf{+\\frac{R}{2}}$$ beyond the back surface!",
      "trap": "A solid glass sphere of $\\mu = 2.0$ focuses parallel rays **right on its back surface** ($v_1 = 2R$)! For $\\mu = 1.5$, focus is at $R/2$ outside the back surface."
    },
    {
      "id": "phy-25-049",
      "type": "formula",
      "subtopic": "25.4",
      "q": "Write the **Thin Lens Formula**, **Lens Maker's Formula**, **Optical Power**, and **General Lens Formula** when media on the two sides differ ($n_1 | n_2 | n_3$).",
      "a": "- **Thin lens formula:** $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$, with $m = \\dfrac{v}{u} = \\dfrac{f}{f+u} = \\dfrac{f-v}{f}$.\n- **Lens Maker's formula** (same surrounding medium $n_m$):\n$$\\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$\n- **Power:** $P = \\dfrac{n_m}{f\\text{ (m)}}$ (in air: $P = \\dfrac{1}{f\\text{ (m)}}$ dioptres, D).\n- **Different media on two sides ($n_1, n_L, n_3$):**\n$$\\frac{n_3}{v} - \\frac{n_1}{u} = \\frac{n_L - n_1}{R_1} + \\frac{n_3 - n_L}{R_2}$$",
      "trap": "For a **biconvex** lens, $R_1 > 0, R_2 < 0 \\implies \\frac{1}{R_1} - \\frac{1}{R_2} = \\frac{1}{|R_1|} + \\frac{1}{|R_2|}$. For an equiconvex lens of $n = 1.5$ in air: **$f = R$**!"
    },
    {
      "id": "phy-25-050",
      "type": "concept",
      "subtopic": "25.4",
      "q": "What happens to a **convex glass lens ($n_L = 1.5$)** when immersed in a liquid of refractive index: (a) $n_m = 4/3$ (water), (b) $n_m = 1.5$, (c) $n_m = 1.6$?",
      "a": "Using $\\dfrac{f_{\\text{liq}}}{f_{\\text{air}}} = \\dfrac{n_L - 1}{\\frac{n_L}{n_m} - 1}$:\n- **(a) $n_m = 4/3 < 1.5$ (water):** $f_w = 4f_{\\text{air}}$ — remains **converging**, focal length **quadruples**!\n- **(b) $n_m = 1.5 = n_L$:** $f \\to \\infty$ ($P = 0$) — behaves like a **plane glass plate** and becomes **invisible**!\n- **(c) $n_m = 1.6 > 1.5$:** $f$ becomes **NEGATIVE** — **flips nature** from converging to **diverging**!",
      "trap": "Similarly, an **air bubble inside water** has $n_L = 1 < n_m = 4/3$, so a convex-shaped air bubble acts as a **DIVERGING (concave) lens**!"
    },
    {
      "id": "phy-25-051",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 29 Jan 2024 S1",
      "q": "A biconvex lens ($n = 1.5$) has focal length $20\\text{ cm}$ in air. Find its focal length when immersed in a liquid of refractive index $1.6$.",
      "a": "$$\\frac{f_{\\text{liq}}}{f_{\\text{air}}} = \\frac{1.5 - 1}{\\frac{1.5}{1.6} - 1} = \\frac{0.5}{-0.1/1.6} = -8$$\n$$f_{\\text{liq}} = -8 \\times 20 = \\mathbf{-160\\text{ cm}}$$ (diverging!).",
      "trap": "Notice $n_{\\text{liq}} > n_{\\text{lens}}$ immediately tells you the sign MUST be **negative**!"
    },
    {
      "id": "phy-25-052",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 29 Jan 2025 S2",
      "q": "A glass convex lens ($n = 1.5$) has focal length $24\\text{ cm}$ in air. Find its focal length in water ($n = 4/3$). Also, if $f_{\\text{air}} = 18\\text{ cm}$, express $f_w - f_{\\text{air}}$ as $\\alpha f_{\\text{air}}$ (JEE Main 28 Jan 2026 S1).",
      "a": "Since $f_w = 4 f_{\\text{air}}$ for $n_L = 1.5, n_w = 4/3$:\n- For $f_{\\text{air}} = 24\\text{ cm}$: $f_w = 4 \\times 24 = \\mathbf{96\\text{ cm}}$.\n- Difference: $f_w - f_{\\text{air}} = 4f - f = 3f \\implies \\alpha = \\mathbf{3}$.",
      "trap": "Memorise the $n_L = 1.5$ in water ($4/3$) factor **$4\\times$** — it appeared in BOTH 2025 and 2026!"
    },
    {
      "id": "phy-25-053",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 7 Apr 2025 S1",
      "q": "A lens ($n = 1.6$) has focal length $12\\text{ cm}$ in air. Find its focal length (in mm) when immersed in a liquid of $n = 1.28$.",
      "a": "$$f_{\\text{liq}} = 12 \\times \\frac{1.6 - 1}{\\frac{1.6}{1.28} - 1} = 12 \\times \\frac{0.6}{1.25 - 1} = 12 \\times \\frac{0.6}{0.25} = 28.8\\text{ cm} = \\mathbf{288\\text{ mm}}$$",
      "trap": "Always check the requested unit — options were in **mm** ($288\\text{ mm}$), not cm!"
    },
    {
      "id": "phy-25-054",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 30 Jan 2024 S1",
      "q": "The distance between an object and its **2 times magnified real image** formed by a convex lens is $45\\text{ cm}$. Find the focal length of the lens.",
      "a": "1. Real image $\\implies m = \\frac{v}{u} = -2 \\implies v = -2u$ (opposite sides of lens!).\n2. Distance between object and image: $v - u = |v| + |u| = 3|u| = 45 \\implies u = -15\\text{ cm},\\; v = +30\\text{ cm}$.\n3. $\\frac{1}{f} = \\frac{1}{30} - \\frac{1}{-15} = \\frac{3}{30} \\implies f = \\mathbf{+10\\text{ cm}}$.",
      "trap": "For a lens, **real images** are on the **OPPOSITE** side ($|v|+|u|$), whereas **virtual images** are on the **SAME** side ($||v|-|u||$) — the exact reverse of mirrors!"
    },
    {
      "id": "phy-25-055",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 1 Feb 2024 S1",
      "q": "The distance between an object and its **3 times magnified virtual image** formed by a convex lens is $20\\text{ cm}$. Find the focal length of the lens.",
      "a": "1. Virtual image $\\implies m = \\frac{v}{u} = +3 \\implies v = 3u$ (same side!).\n2. $|v - u| = 2|u| = 20 \\implies u = -10\\text{ cm},\\; v = -30\\text{ cm}$.\n3. $\\frac{1}{f} = \\frac{1}{-30} - \\frac{1}{-10} = \\frac{2}{30} \\implies f = \\mathbf{+15\\text{ cm}}$.",
      "trap": "Remember the negative sign in the lens formula $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$!"
    },
    {
      "id": "phy-25-056",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 23 Jan 2026 S2",
      "q": "A thin convex lens forms images of **equal size** when an object is placed at $8\\text{ cm}$ and $24\\text{ cm}$ from it. Find the focal length $f$.",
      "a": "Equal image sizes at two object distances $u_1, u_2$ means one is **virtual ($+m$)** and one is **real ($-m$)**, symmetric about $F$:\n$$f = \\frac{u_1 + u_2}{2} = \\frac{8 + 24}{2} = \\mathbf{16\\text{ cm}}$$",
      "trap": "Super-fast JEE shortcut: Whenever $|m(u_1)| = |m(u_2)|$ for a convex lens or concave mirror, **$f = \\dfrac{u_1 + u_2}{2}$**!"
    },
    {
      "id": "phy-25-057",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 2 Apr 2026 S2",
      "q": "Sunlight focused by an equiconvex lens ($R = 60\\text{ cm}$) burns paper fastest at $30\\text{ cm}$ below the lens. If $\\mu = \\alpha/10$, find $\\alpha$.",
      "a": "Fastest burning occurs at the focal point $\\implies f = 30\\text{ cm}$.\n$$\\frac{1}{f} = (\\mu - 1)\\left(\\frac{2}{R}\\right) \\implies \\frac{1}{30} = (\\mu - 1)\\frac{2}{60} \\implies \\mu - 1 = 1 \\implies \\mu = 2.0 \\implies \\alpha = \\mathbf{20}$$",
      "trap": "Double-check the factor of 2 in $\\frac{1}{R_1} - \\frac{1}{R_2} = \\frac{2}{R}$ for equiconvex lenses!"
    },
    {
      "id": "phy-25-058",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 4 Apr 2026 S2",
      "q": "An equiconvex lens is made of glass of refractive index $1.4$. Find the ratio $f / R$.",
      "a": "$$\\frac{1}{f} = (1.4 - 1)\\frac{2}{R} = \\frac{0.8}{R} \\implies \\frac{f}{R} = \\frac{1}{0.8} = \\mathbf{1.25}$$",
      "trap": "For an equiconvex lens: $f = \\dfrac{R}{2(\\mu - 1)}$."
    },
    {
      "id": "phy-25-059",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 28 Jan 2026 S1",
      "q": "A biconvex lens ($n = 1.5$, radii $R_1, R_2$) and a plano-concave lens ($n = 1.7$, curved radius matching $R_2$) have **equal power magnitudes**. Find $R_1 : R_2$.",
      "a": "1. $|P_{\\text{biconvex}}| = (1.5 - 1)\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right) = 0.5\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$.\n2. $|P_{\\text{plano-concave}}| = (1.7 - 1)\\left(\\frac{1}{R_2}\\right) = \\frac{0.7}{R_2}$.\n3. Equating: $\\frac{0.5}{R_1} = \\frac{0.2}{R_2} \\implies \\frac{R_1}{R_2} = \\frac{0.5}{0.2} = \\mathbf{5 : 2}$.",
      "trap": "Write $R_1$ and $R_2$ as positive magnitudes once you account for the opposite signs of the two surfaces!"
    },
    {
      "id": "phy-25-060",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "A convex lens ($f = 40\\text{ cm}$) focuses light from an extended source onto a photocell, giving photocurrent $I$. It is replaced by a convex lens of the **same diameter** but $f = 20\\text{ cm}$. What is the new photocurrent?",
      "a": "**$I$ (unchanged)!**\n\nTotal light energy collected from the source depends on the **aperture area (diameter$^2$)** of the lens, NOT its focal length. Since the entire beam still falls on the photocell, photocurrent stays **$I$**.",
      "trap": "Brightness/intensity of an image scales with **aperture area $A \\propto D^2$** — covering half of a lens STILL forms a **complete image** at **half the intensity**!"
    },
    {
      "id": "phy-25-061",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "In an optical bench experiment to measure $f$ of a convex lens, the least counts for $u$ and $v$ are $\\Delta u$ and $\\Delta v$. Write the expression for maximum error $\\Delta f$.",
      "a": "Differentiating $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$ and taking maximum error (all signs positive):\n$$\\frac{\\Delta f}{f^2} = \\frac{\\Delta v}{v^2} + \\frac{\\Delta u}{u^2} \\implies \\Delta f = \\mathbf{f^2\\left(\\frac{\\Delta u}{u^2} + \\frac{\\Delta v}{v^2}\\right)}$$",
      "trap": "Even though the lens formula has a minus sign, **errors ALWAYS add**!"
    },
    {
      "id": "phy-25-062",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 24 Jan 2025 S1",
      "q": "Find the **relative decrease in focal length** ($|\\Delta f|/f$) of a lens when its optical power increases by $0.1\\text{ D}$ from $2.5\\text{ D}$.",
      "a": "Since $f = 1/P$, taking differentials gives $\\frac{|\\Delta f|}{f} \\approx \\frac{\\Delta P}{P} = \\frac{0.1}{2.5} = \\mathbf{0.04}$.\n(Exact check: $f_1 = 0.4\\text{ m}, f_2 = 1/2.6\\text{ m} \\implies (f_1 - f_2)/f_1 = 0.1/2.6 \\approx 0.0385 \\approx 0.04$.)",
      "trap": "Remember $\\frac{\\Delta f}{f} = -\\frac{\\Delta P}{P}$!"
    },
    {
      "id": "phy-25-063",
      "type": "formula",
      "subtopic": "25.4",
      "q": "State the **Lens Displacement Method** (Bessel's method) conditions and exact formulas for $f$, object size $O$, and image size ratio $I_1/I_2$.",
      "a": "For a fixed object–screen distance $D$:\n- Two lens positions (separated by $d$) form sharp real images on the screen **iff $D > 4f$** (minimum real object–image distance for a convex lens is **$4f$**!).\n- **Focal length:** $$f = \\frac{D^2 - d^2}{4D}$$\n- **Object height:** $$O = \\sqrt{I_1 I_2}$$\n- **Image size ratio:** $$\\frac{I_1}{I_2} = \\left(\\frac{D + d}{D - d}\\right)^2$$",
      "trap": "At the two positions, $u_1 = v_2 = \\frac{D-d}{2}$ and $v_1 = u_2 = \\frac{D+d}{2}$, so $m_1 m_2 = 1$!"
    },
    {
      "id": "phy-25-064",
      "type": "problem",
      "subtopic": "25.4",
      "q": "In a lens displacement experiment, the object and screen are $100\\text{ cm}$ apart and the two sharp-image lens positions are $60\\text{ cm}$ apart, giving image heights $9\\text{ cm}$ and $4\\text{ cm}$. Find $f$ and object height $O$.",
      "a": "1. $f = \\frac{D^2 - d^2}{4D} = \\frac{100^2 - 60^2}{4 \\times 100} = \\frac{6400}{400} = \\mathbf{16\\text{ cm}}$.\n2. $O = \\sqrt{I_1 I_2} = \\sqrt{9 \\times 4} = \\mathbf{6\\text{ cm}}$.",
      "trap": "Verify $D = 100 > 4f = 64\\text{ cm}$ — always holds when two positions exist!"
    },
    {
      "id": "phy-25-065",
      "type": "concept",
      "subtopic": "25.4",
      "q": "Does **reversing a thin unsymmetrical lens** (e.g., plano-convex) change its focal length or image position (NCERT Exemplar Q6 & Q19)?",
      "a": "**NO!** Reversing a thin lens swaps $R_1$ and $R_2$ with flipped signs: $\\left(\\frac{1}{-R_2} - \\frac{1}{-R_1}\\right) = \\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$ — **identical focal length and identical paraxial image position** (though spherical aberration is lower when the curved side faces parallel light).",
      "trap": "A plano-convex lens ($n=1.5$) acts as a **convex lens irrespective of which side faces the object** (NCERT Exemplar Q6)!"
    },
    {
      "id": "phy-25-066",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 3 Apr 2025 S1",
      "q": "A thin convex lens has radii of curvature $10\\text{ cm}$ and $15\\text{ cm}$ and focal length $12\\text{ cm}$ in air. Find its refractive index $\\mu$.",
      "a": "$$\\frac{1}{12} = (\\mu - 1)\\left(\\frac{1}{10} + \\frac{1}{15}\\right) = (\\mu - 1)\\frac{5}{30} = \\frac{\\mu - 1}{6} \\implies \\mu - 1 = 0.5 \\implies \\mu = \\mathbf{1.5}$$",
      "trap": "Don't subtract $1/10 - 1/15$ for a biconvex lens! Since $R_2 = -15\\text{ cm}$, $\\frac{1}{R_1} - \\frac{1}{R_2} = \\frac{1}{10} + \\frac{1}{15}$."
    },
    {
      "id": "phy-25-067",
      "type": "problem",
      "subtopic": "25.4",
      "pyq": "JEE Main 9 Apr 2024 S1",
      "q": "Evaluate: **Statement I:** When an object is placed at $2F$ of a concave lens, the image forms at $2F$ on the other side. **Statement II:** A concave lens always forms a virtual, erect image (for real objects).",
      "a": "- **Statement I is FALSE:** For a concave lens ($f < 0$) with $u = -2|f|$, $\\frac{1}{v} = -\\frac{1}{|f|} - \\frac{1}{2|f|} = -\\frac{3}{2|f|} \\implies v = -\\frac{2|f|}{3}$ on the **same side**!\n- **Statement II is TRUE** (standard real-object reading per NTA key).",
      "trap": "Only a **convex** lens forms an image at $2F$ on the other side for an object at $2F$!"
    },
    {
      "id": "phy-25-068",
      "type": "concept",
      "subtopic": "25.4",
      "q": "How does **focal length of a lens** depend on colour (**chromatic aberration**), and what is the **longitudinal chromatic aberration**?",
      "a": "Since $n_V > n_R$ (Cauchy's law), $\\frac{1}{f} \\propto (n - 1) \\implies \\mathbf{f_R > f_V}$ (violet focuses closer to the lens than red!).\n\n- **Longitudinal chromatic aberration:** $f_R - f_V = \\omega f_y$ (where $\\omega = \\frac{n_V - n_R}{n_y - 1}$ is dispersive power).",
      "trap": "NCERT Exemplar Q17 asks this directly: **$f_{\\text{red}} > f_{\\text{blue/violet}}$**!"
    },
    {
      "id": "phy-25-069",
      "type": "concept",
      "subtopic": "25.5",
      "pyq": "JEE Main 29 Jan 2025 S2",
      "q": "How does cutting a symmetric biconvex lens (focal length $f$, power $P$) **horizontally (along the axis)** vs **vertically (perpendicular to the axis)** change $f$, $P$, and image intensity?",
      "a": "- **Horizontal cut** (along principal axis): Both curvatures $R_1, R_2$ are unchanged $\\implies$ **$f' = f$, $P' = P$** (unchanged!); aperture area halves $\\implies$ **intensity $= I/2$**.\n- **Vertical cut** (across principal axis $\\to$ two plano-convex lenses): One curvature becomes $\\infty$ $\\implies$ **$f' = 2f$, $P' = P/2$**; aperture unchanged $\\implies$ **intensity $= I$**.\n- **Cut into 4 equal quarters** (both horizontal + vertical, JEE Main 22 Jan 2025 S2): **$f' = 2f$, $P' = P/2$** (e.g., $4\\text{ D} \\to 2\\text{ D}$!).",
      "trap": "Re-combining the two vertical halves back-to-back in contact restores $P = P/2 + P/2 = P$ ($f' = f$) regardless of which way they face!",
      "diagramSvg": "<svg viewBox=\"0 0 430 135\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Lens Cutting Horizontal vs Vertical\">\n  <path d=\"M55,25 Q75,65 55,105 Q35,65 55,25 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <text x=\"55\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"currentColor\">Original: f, P</text>\n\n  <line x1=\"145\" y1=\"65\" x2=\"225\" y2=\"65\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>\n  <path d=\"M185,25 Q203,45 198,62 L172,62 Q167,45 185,25 Z\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"1.8\"/>\n  <text x=\"185\" y=\"94\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">Horizontal Cut</text>\n  <text x=\"185\" y=\"110\" text-anchor=\"middle\" font-size=\"10\" fill=\"currentColor\">f' = f (unchanged)</text>\n  <text x=\"185\" y=\"124\" text-anchor=\"middle\" font-size=\"9\" fill=\"#f59e0b\">Intensity halves (I/2)</text>\n\n  <line x1=\"335\" y1=\"20\" x2=\"335\" y2=\"108\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>\n  <path d=\"M335,25 Q355,65 335,105 Z\" fill=\"none\" stroke=\"#8b5cf6\" stroke-width=\"1.8\"/>\n  <text x=\"340\" y=\"124\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#8b5cf6\">Vertical Cut: f' = 2f, P' = P/2</text>\n</svg>"
    },
    {
      "id": "phy-25-070",
      "type": "formula",
      "subtopic": "25.5",
      "q": "Write the equivalent focal length & power formulas for: (1) **Thin lenses in contact**, (2) **Separated lenses (distance $d$)**, and (3) **Achromatic doublet in contact**.",
      "a": "1. **In contact:** $\\dfrac{1}{F} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2} + \\dots$, $P = P_1 + P_2 + \\dots$, $m = m_1 m_2$.\n2. **Separated by $d$:** $$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}, \\qquad P = P_1 + P_2 - d P_1 P_2$$\n3. **Achromatic doublet (zero chromatic aberration):**\n   - In contact: $\\dfrac{\\omega_1}{f_1} + \\dfrac{\\omega_2}{f_2} = 0$ (one convex, one concave!)\n   - Same material separated by $d$: $d = \\dfrac{f_1 + f_2}{2}$.",
      "trap": "For lenses in contact, **interchanging their order does NOT change $F$**, and a convex + concave pair behaves as concave iff $|f_{\\text{convex}}| > |f_{\\text{concave}}|$ (JEE Main 5 Apr 2026 S2)!"
    },
    {
      "id": "phy-25-071",
      "type": "formula",
      "subtopic": "25.5",
      "q": "Write the **Silvered Lens equivalent mirror formula** and the condition for an image to **coincide with the object**.",
      "a": "A silvered lens acts as a **spherical mirror** because light passes through the lens **twice** and reflects from the silvered surface **once**:\n$$P_{\\text{eq}} = 2P_L + P_M \\implies -\\frac{1}{F_{\\text{eq}}} = \\frac{2}{f_L} - \\frac{1}{f_M} \\iff \\frac{1}{F_{\\text{eq}}} = \\frac{1}{f_M} - \\frac{2}{f_L}$$\n(With Cartesian signs: convex lens $f_L > 0$, concave silvered back $f_M = -R_2/2 < 0$, so $F_{\\text{eq}} < 0$ concave mirror!)\n- **Image coincides with object** when object is at the equivalent centre of curvature: **$u = 2|F_{\\text{eq}}|$**.",
      "trap": "Silvered lenses appeared in **FOUR** 2025–2026 JEE Main shifts! Always remember: **$u = 2|F_{\\text{eq}}|$** for self-coinciding image!"
    },
    {
      "id": "phy-25-072",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 22 Jan 2025 S1",
      "q": "One side of an equiconvex glass lens (index $\\mu$, radii $R$) is silvered. At what distance from the lens should an object be placed so the image forms **on the object itself**?",
      "a": "1. Lens power: $\\frac{1}{f_L} = (\\mu - 1)\\frac{2}{R}$.\n2. Silvered back surface acts as a concave mirror of $f_M = -\\frac{R}{2}$.\n3. Equivalent mirror focal length:\n$$\\frac{1}{|F_{\\text{eq}}|} = \\frac{2}{f_L} + \\frac{1}{|f_M|} = \\frac{4(\\mu - 1)}{R} + \\frac{2}{R} = \\frac{4\\mu - 2}{R}$$\n4. Object at $2|F_{\\text{eq}}|$:\n$$u = 2|F_{\\text{eq}}| = \\mathbf{\\frac{R}{2\\mu - 1}}$$",
      "trap": "Plug in $R = 20\\text{ cm}, \\mu = 1.5$ to verify JEE Main 8 Apr 2026 S2 instantly: $u = \\frac{20}{2(1.5)-1} = \\mathbf{10\\text{ cm}}$!"
    },
    {
      "id": "phy-25-073",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 24 Jan 2025 S1",
      "q": "A thin plano-convex glass lens ($n = 1.5$) has its **plane side silvered** and is immersed in a liquid ($n = 1.2$). It behaves as a concave mirror of focal length $0.2\\text{ m}$. Find the radius of curvature $R$ of its curved surface.",
      "a": "1. Lens in liquid: $\\frac{1}{f_L} = \\left(\\frac{1.5}{1.2} - 1\\right)\\frac{1}{R} = \\frac{0.25}{R}$.\n2. Plane silvered back has $f_M = \\infty \\implies \\frac{1}{f_M} = 0$.\n3. Equivalent mirror: $\\frac{1}{|F_{\\text{eq}}|} = \\frac{2}{f_L} + 0 = \\frac{0.5}{R} \\implies |F_{\\text{eq}}| = 2R = 0.2\\text{ m} \\implies R = \\mathbf{0.10\\text{ m}}$.",
      "trap": "When the **plane face** of a plano-convex lens is silvered, $f_M = \\infty$, so $|F_{\\text{eq}}| = f_L/2$!"
    },
    {
      "id": "phy-25-074",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 7 Apr 2025 S1",
      "q": "Two thin convex lenses of focal lengths $30\\text{ cm}$ and $10\\text{ cm}$ are placed coaxially $10\\text{ cm}$ apart. Find the **power** of the combination.",
      "a": "$$\\frac{1}{F} = \\frac{1}{30} + \\frac{1}{10} - \\frac{10}{30 \\times 10} = \\frac{1}{30} + \\frac{1}{10} - \\frac{1}{30} = \\frac{1}{10}\\text{ cm}^{-1}$$\n$$F = 10\\text{ cm} = 0.1\\text{ m} \\implies P = \\frac{1}{0.1} = \\mathbf{10\\text{ D}}$$",
      "trap": "Notice $d = f_2$ cleanly cancels $1/f_1$ with $-d/(f_1 f_2)$!"
    },
    {
      "id": "phy-25-075",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 5 Apr 2026 S2",
      "q": "An object $AB$ is $15\\text{ cm}$ left of convex lens $P$ ($f_P = 10\\text{ cm}$). Convex lens $Q$ ($f_Q = 15\\text{ cm}$) is $15\\text{ cm}$ right of $P$. Locate the **final image** and its **size**.",
      "a": "1. **Lens $P$:** $\\frac{1}{v_1} = \\frac{1}{10} + \\frac{1}{-15} = \\frac{1}{30} \\implies v_1 = +30\\text{ cm}$ right of $P$, $m_1 = \\frac{30}{-15} = -2$.\n2. **Lens $Q$** (at $15\\text{ cm}$ right of $P$): $I_1$ is $30 - 15 = +15\\text{ cm}$ **behind** $Q$ (**virtual object**, $u_2 = +15\\text{ cm}$!):\n$$\\frac{1}{v_2} = \\frac{1}{15} + \\frac{1}{+15} = \\frac{2}{15} \\implies v_2 = \\mathbf{+7.5\\text{ cm right of } Q} \\text{ (real)}$$\n3. Total magnification: $m = m_1 m_2 = (-2)\\left(\\frac{7.5}{15}\\right) = \\mathbf{-1}$ (real, inverted, **same size** as $AB$).",
      "trap": "When $v_1 > d$, the intermediate image lies behind lens 2 and acts as a **virtual object with $u_2 = +(v_1 - d) > 0$**!"
    },
    {
      "id": "phy-25-076",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 8 Apr 2025 S2",
      "q": "A concave-convex glass lens ($n = 1.5$, $R_{\\text{concave}} = 30\\text{ cm}, R_{\\text{convex}} = 20\\text{ cm}$) has its concave face upward, filled with liquid ($n = 1.3$). Find the **equivalent focal length** of the glass–liquid combination.",
      "a": "1. **Glass lens:** $\\frac{1}{f_g} = (1.5 - 1)\\left(\\frac{1}{20} - \\frac{1}{30}\\right) = 0.5\\left(\\frac{1}{60}\\right) = \\frac{1}{120}\\text{ cm}^{-1}$.\n2. **Liquid plano-convex lens** (fills the $R = 30\\text{ cm}$ concave hollow): $\\frac{1}{f_l} = (1.3 - 1)\\frac{1}{30} = \\frac{1}{100}\\text{ cm}^{-1}$.\n3. **Combined:** $\\frac{1}{F} = \\frac{1}{120} + \\frac{1}{100} = \\frac{11}{600} \\implies F = \\mathbf{\\frac{600}{11}\\text{ cm}}$.",
      "trap": "Always treat liquid trapped between curved surfaces as a separate thin lens in contact and sum powers algebraically!"
    },
    {
      "id": "phy-25-077",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 8 Apr 2025 S2",
      "q": "A convex lens ($f = 30\\text{ cm}$) is in contact with a concave lens ($f = -20\\text{ cm}$). An object is $20\\text{ cm}$ left of the combination. Find the image distance.",
      "a": "1. $\\frac{1}{F} = \\frac{1}{30} - \\frac{1}{20} = -\\frac{1}{60} \\implies F = -60\\text{ cm}$ (diverging).\n2. $\\frac{1}{v} = \\frac{1}{-60} + \\frac{1}{-20} = -\\frac{4}{60} = -\\frac{1}{15} \\implies v = \\mathbf{-15\\text{ cm}}$ (virtual, $15\\text{ cm}$ left).",
      "trap": "Check sign of $F$ first: smaller $|f|$ dominates the sign of the combination!"
    },
    {
      "id": "phy-25-078",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 21 Jan 2026 S1",
      "q": "A collimated beam of diameter $2\\text{ mm}$ is expanded to a collimated beam of diameter $14\\text{ mm}$ using two convex lenses. If $f_1 = 40\\text{ mm}$, find $f_2$.",
      "a": "For an afocal beam expander (confocal lenses separated by $f_1 + f_2$), similar triangles at the common focus give:\n$$\\frac{D_2}{D_1} = \\frac{f_2}{f_1} \\implies f_2 = 40 \\times \\frac{14}{2} = \\mathbf{280\\text{ mm}}$$",
      "trap": "This is literally an astronomical telescope run in reverse: beam diameter ratio $= f_2/f_1$!"
    },
    {
      "id": "phy-25-079",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 4 Apr 2024 S1",
      "q": "Five identical convex lenses in contact have an effective power of $+25\\text{ D}$. Find the focal length of each lens.",
      "a": "$P_{\\text{each}} = \\frac{25}{5} = 5\\text{ D} \\implies f = \\frac{100}{5} = \\mathbf{20\\text{ cm}}$.",
      "trap": "Remember $f(\\text{cm}) = 100 / P(\\text{D})$."
    },
    {
      "id": "phy-25-080",
      "type": "problem",
      "subtopic": "25.5",
      "pyq": "JEE Main 22 Jan 2025 S1",
      "q": "A glass meniscus lens ($n = 3/2$; upper concave radius $|R_1|$, lower convex radius $|R_2|$) is submerged between two water layers ($n = 4/3$) in a flat-bottomed container. Find the **total power** of the 3-lens system.",
      "a": "Sum powers of top plano-convex water lens + glass meniscus + bottom plano-concave water lens:\n$$P = \\left(\\frac{4}{3}-1\\right)\\frac{1}{|R_1|} + \\left(\\frac{3}{2}-1\\right)\\left(-\\frac{1}{|R_1|} + \\frac{1}{|R_2|}\\right) + \\left(\\frac{4}{3}-1\\right)\\left(-\\frac{1}{|R_2|}\\right)$$\n$$P = \\left(\\frac{1}{3} - \\frac{1}{2}\\right)\\frac{1}{|R_1|} + \\left(\\frac{1}{2} - \\frac{1}{3}\\right)\\frac{1}{|R_2|} = \\mathbf{-\\frac{1}{6}\\left(\\frac{1}{|R_1|} - \\frac{1}{|R_2|}\\right)}$$",
      "trap": "Equivalently, use the immersion trick: $P_{\\text{air-water-glass-water-air}} = (n_g - n_w)\\left(-\\frac{1}{|R_1|} + \\frac{1}{|R_2|}\\right) = \\frac{1}{6}\\left(\\frac{1}{|R_2|} - \\frac{1}{|R_1|}\\right)$!"
    },
    {
      "id": "phy-25-081",
      "type": "problem",
      "subtopic": "25.5",
      "q": "An equiconvex glass lens ($n=1.5, f=20\\text{ cm}$) is placed on a plane mirror with a drop of water ($n=4/3$) filling the gap between them. Find the equivalent focal length.",
      "a": "1. Glass lens: $f_g = +20\\text{ cm}$ ($R = 20\\text{ cm}$).\n2. Water forms a plano-concave lens ($R_1 = -20, R_2 = \\infty$): $\\frac{1}{f_w} = \\left(\\frac{4}{3}-1\\right)\\left(-\\frac{1}{20}\\right) = -\\frac{1}{60}\\text{ cm}^{-1}$.\n3. Combined lens: $\\frac{1}{f_L} = \\frac{1}{20} - \\frac{1}{60} = \\frac{1}{30}\\text{ cm}^{-1}$.\n4. Plane mirror ($f_M = \\infty$): $\\frac{1}{|F_{\\text{eq}}|} = \\frac{2}{f_L} = \\frac{2}{30} \\implies |F_{\\text{eq}}| = \\mathbf{15\\text{ cm}}$.",
      "trap": "Classic NCERT Lab Manual experiment to measure the refractive index of a liquid using a convex lens and a plane mirror!"
    },
    {
      "id": "phy-25-082",
      "type": "concept",
      "subtopic": "25.5",
      "q": "If a thin convex lens is cut horizontally along its axis and the two halves are separated vertically by a small gap $\\Delta y$, how many images of a point axial object are formed?",
      "a": "**TWO real images** (one from each half), because each half has its own optical centre shifted by $\\pm\\Delta y/2$ relative to the object! (Each image has the same $v$, separated vertically by $\\Delta y(1 + |m|)$.)",
      "trap": "If you DO NOT separate the halves (or just paint one half black), there is only **ONE** image at the same position with half the intensity."
    },
    {
      "id": "phy-25-083",
      "type": "formula",
      "subtopic": "25.6",
      "q": "Write the **Prism equations** ($A, \\delta$), **Minimum Deviation ($\\delta_m$)** formula, and **Thin Prism** approximation.",
      "a": "- **General prism:** $A = r_1 + r_2$, $\\delta = i + e - A$.\n- **Minimum deviation ($\\delta_m$):** Occurs when **$i = e$**, **$r_1 = r_2 = A/2$**, and the internal ray is **parallel to the base** (symmetric prism):\n$$\\mu = \\frac{\\sin\\left(\\dfrac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\dfrac{A}{2}\\right)}$$\n- **Thin prism** (small $A < 10^\\circ$): $\\delta = (\\mu - 1)A$ (independent of $i$ for small $i$!).",
      "trap": "JEE Main 3 Apr 2025 S1 verified: (1) Larger $A$ gives **larger** $\\delta_m$, (2) For any $\\delta > \\delta_m$, there are **two** incidence angles ($i_1, i_2$ with $i_1 = e_2$), and (3) At $\\delta_m$, $r = A/2$ (NOT $2A$!).",
      "diagramSvg": "<svg width=\"100%\" viewBox=\"0 0 420 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Prism Deviation vs Angle of Incidence Curve\">\n  <line x1=\"48\" y1=\"130\" x2=\"225\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.4\"/>\n  <line x1=\"48\" y1=\"130\" x2=\"48\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.4\"/>\n  <text x=\"20\" y=\"75\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\" transform=\"rotate(-90 20 75)\">Deviation δ</text>\n  <text x=\"136\" y=\"147\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"currentColor\">Angle of incidence i</text>\n  <path d=\"M68,28 C82,95 104,104 122,104 C150,104 185,78 214,38\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.4\"/>\n  <circle cx=\"122\" cy=\"104\" r=\"4\" fill=\"#10b981\"/>\n  <line x1=\"48\" y1=\"104\" x2=\"122\" y2=\"104\" stroke=\"#10b981\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"122\" y1=\"104\" x2=\"122\" y2=\"130\" stroke=\"#10b981\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/>\n  <text x=\"36\" y=\"107\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">δm</text>\n  <text x=\"122\" y=\"122\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#10b981\">i = e</text>\n  <text x=\"158\" y=\"96\" font-size=\"9\" fill=\"currentColor\">Asymmetric U-curve</text>\n\n  <polygon points=\"315,24 252,126 378,126\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/>\n  <text x=\"315\" y=\"46\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#f59e0b\">A</text>\n  <line x1=\"235\" y1=\"98\" x2=\"278\" y2=\"84\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <line x1=\"278\" y1=\"84\" x2=\"352\" y2=\"84\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n  <line x1=\"352\" y1=\"84\" x2=\"395\" y2=\"98\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <text x=\"315\" y=\"78\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#f59e0b\">Parallel to base</text>\n  <text x=\"315\" y=\"143\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#10b981\">At δm: r₁ = r₂ = A/2</text>\n</svg>"
    },
    {
      "id": "phy-25-084",
      "type": "formula",
      "subtopic": "25.6",
      "q": "Write the **3 high-frequency JEE Prism Conditions** for: (1) No emergence for ANY $i$, (2) Always emergence for ALL $i$, and (3) Grazing emergence.",
      "a": "1. **No emergent ray for ANY angle of incidence:** $A > 2\\theta_c$ (since $r_1 \\le \\theta_c \\implies r_2 = A - r_1 > \\theta_c$ always $\\implies$ TIR!).\n2. **Emergent ray for ALL angles of incidence:** $A \\le \\theta_c$.\n3. **Grazing emergence ($e = 90^\\circ$):** $r_2 = \\theta_c \\implies r_1 = A - \\theta_c \\implies \\sin i_{\\min} = \\mu\\sin(A - \\theta_c)$.",
      "trap": "For a glass prism ($n = 1.5, \\theta_c \\approx 41.8^\\circ$): $2\\theta_c \\approx 83.6^\\circ$, so an equilateral prism ($60^\\circ$) transmits rays for $i > i_{\\min}$, while a $90^\\circ$ prism gives TIR for all $i$!"
    },
    {
      "id": "phy-25-085",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 27 Jan 2024 S1",
      "q": "If the refractive index of a prism of angle $A$ is $\\mu = \\cot(A/2)$, find its **angle of minimum deviation $\\delta_m$** (also asked on JEE Main 31 Jan 2024 S1).",
      "a": "$$\\mu = \\frac{\\sin\\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin(A/2)} = \\cot(A/2) = \\frac{\\cos(A/2)}{\\sin(A/2)}$$\n$$\\sin\\left(\\frac{A+\\delta_m}{2}\\right) = \\cos\\left(\\frac{A}{2}\\right) = \\sin\\left(90^\\circ - \\frac{A}{2}\\right)$$\n$$\\frac{A + \\delta_m}{2} = 90^\\circ - \\frac{A}{2} \\implies \\delta_m = \\mathbf{180^\\circ - 2A = \\pi - 2A}$$",
      "trap": "Memorise this identity — it appeared **TWICE** in January 2024 alone!"
    },
    {
      "id": "phy-25-086",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 6 Apr 2024 S1",
      "q": "A prism of refractive index $\\mu = \\sqrt{3}$ has $\\delta_m = A$. Find the prism angle $A$ (also asked on JEE Main 23 Jan 2025 S2).",
      "a": "When $\\delta_m = A$:\n$$\\mu = \\frac{\\sin A}{\\sin(A/2)} = 2\\cos\\left(\\frac{A}{2}\\right) = \\sqrt{3} \\implies \\cos\\left(\\frac{A}{2}\\right) = \\frac{\\sqrt{3}}{2} \\implies \\frac{A}{2} = 30^\\circ \\implies A = \\mathbf{60^\\circ}$$",
      "trap": "Shortcut: **$\\delta_m = A \\iff \\mu = 2\\cos(A/2)$** — appeared in 2024, 2025, AND 2026!"
    },
    {
      "id": "phy-25-087",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 2 Apr 2025 S2",
      "q": "Light suffers minimum deviation in an equilateral prism ($A = 60^\\circ, \\mu = \\sqrt{2}$). Find the **angle of incidence $i$** and **$\\delta_m$** (also JEE Main 6 Apr 2026 S2).",
      "a": "1. At $\\delta_m$: $r_1 = A/2 = 30^\\circ$.\n2. Snell's law: $\\sin i = \\mu\\sin 30^\\circ = \\sqrt{2}\\cdot\\frac{1}{2} = \\frac{1}{\\sqrt{2}} \\implies i = \\mathbf{45^\\circ}$.\n3. $\\delta_m = 2i - A = 90^\\circ - 60^\\circ = \\mathbf{30^\\circ}$ ($= A/2$).",
      "trap": "Remember the golden equilateral prism pair: $A=60^\\circ, \\mu=\\sqrt{2} \\iff i=45^\\circ, \\delta_m = 30^\\circ$!"
    },
    {
      "id": "phy-25-088",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 22 Jan 2026 S2",
      "q": "A ray enters an equilateral prism ($\\mu = \\sqrt{2}$) and **grazes along the second face** ($e = 90^\\circ$). Find the **angle of refraction $r_1$** at the first face.",
      "a": "1. Grazing emergence $\\implies r_2 = \\theta_c = \\sin^{-1}(1/\\sqrt{2}) = 45^\\circ$.\n2. Since $r_1 + r_2 = A = 60^\\circ$: $r_1 = 60^\\circ - 45^\\circ = \\mathbf{15^\\circ}$.",
      "trap": "Grazing emergence ALWAYS sets $r_2 = \\theta_c$ immediately!"
    },
    {
      "id": "phy-25-089",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 21 Jan 2026 S2",
      "q": "A prism ($\\mu = \\sqrt{2}$) has left base angle $45^\\circ$ and right base angle $\\theta$. A horizontal ray (parallel to base) enters the left face and grazes along the right face. Find $\\theta$.",
      "a": "1. Horizontal ray on a face tilted $45^\\circ$ to horizontal has $i = 45^\\circ \\implies \\sin r_1 = \\frac{\\sin 45^\\circ}{\\sqrt{2}} = \\frac{1}{2} \\implies r_1 = 30^\\circ$.\n2. Grazing emergence at right face: $r_2 = \\theta_c = 45^\\circ$.\n3. Apex angle $A = r_1 + r_2 = 75^\\circ$, and $45^\\circ + \\theta + A = 180^\\circ \\implies \\theta = 180^\\circ - 45^\\circ - 75^\\circ = \\mathbf{60^\\circ}$.",
      "trap": "Check triangle angle sum: base angles + apex angle $A = 180^\\circ$."
    },
    {
      "id": "phy-25-090",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 24 Jan 2026 S1",
      "q": "The exit face of a prism (index $n$) is coated with a material of index $n/2$. At minimum deviation, the ray hits the coated face exactly at the **critical angle**. Find the prism angle $A$.",
      "a": "1. Critical angle at the $n \\to n/2$ interface: $\\sin C = \\frac{n/2}{n} = \\frac{1}{2} \\implies C = 30^\\circ$.\n2. At minimum deviation, $r_2 = A/2 = C = 30^\\circ \\implies A = \\mathbf{60^\\circ}$.",
      "trap": "Notice $n$ cancels completely — the answer is independent of $n$!"
    },
    {
      "id": "phy-25-091",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 2 Apr 2026 S2",
      "q": "The base of an equilateral prism ($n_1 = 1.6$) is painted with material $n_2$. A ray enters the left face normally ($i = 0$). Find the **maximum $n_2$** (threshold value) for **TIR** at the painted base.",
      "a": "1. Normal incidence on left face $\\implies$ ray goes straight and strikes the base at $i_{\\text{base}} = 60^\\circ$.\n2. TIR condition: $n_1 \\sin 60^\\circ \\ge n_2 \\implies n_2 \\le 1.6 \\times \\frac{\\sqrt{3}}{2} = 0.8\\sqrt{3} = \\mathbf{\\frac{4\\sqrt{3}}{5}}$.",
      "trap": "For TIR, the outside coating $n_2$ must be **LESS THAN OR EQUAL TO** $n_1\\sin i$!"
    },
    {
      "id": "phy-25-092",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 2 Apr 2026 S1",
      "q": "For a thin symmetric prism of glass ($\\mu = 1.5$), find the ratio of **angle of incidence $i$** to **minimum deviation $\\delta_m$** at the minimum deviation setting.",
      "a": "1. Thin prism: $\\delta_m = (\\mu - 1)A = 0.5A$.\n2. At minimum deviation: $i = \\frac{A + \\delta_m}{2} = \\frac{A + 0.5A}{2} = 0.75A$.\n3. Ratio: $\\frac{i}{\\delta_m} = \\frac{0.75A}{0.5A} = \\mathbf{3 : 2}$.",
      "trap": "For any thin prism at $\\delta_m$: $i = \\frac{\\mu A}{2}$, so $\\frac{i}{\\delta_m} = \\frac{\\mu}{2(\\mu - 1)}$."
    },
    {
      "id": "phy-25-093",
      "type": "formula",
      "subtopic": "25.6",
      "q": "Write the formulas for **Angular Dispersion ($\\theta$)**, **Dispersive Power ($\\omega$)**, **Dispersion without Deviation**, and **Deviation without Dispersion (Achromatic Prism)**.",
      "a": "- **Angular dispersion:** $\\theta = \\delta_V - \\delta_R = (\\mu_V - \\mu_R)A$.\n- **Dispersive power:** $\\omega = \\dfrac{\\delta_V - \\delta_R}{\\delta_y} = \\dfrac{\\mu_V - \\mu_R}{\\mu_y - 1}$ (depends ONLY on prism material, NOT on $A$!).\n- **Dispersion without deviation** (inverted pair, $\\delta_{\\text{net}} = 0$):\n$$(\\mu_1 - 1)A_1 = (\\mu_2 - 1)A_2, \\qquad \\theta_{\\text{net}} = \\delta_1(\\omega_1 - \\omega_2)$$\n- **Deviation without dispersion** (achromatic pair, $\\theta_{\\text{net}} = 0$):\n$$(\\mu_{V1} - \\mu_{R1})A_1 = (\\mu_{V2} - \\mu_{R2})A_2 \\iff \\omega_1 \\delta_1 = \\omega_2 \\delta_2$$",
      "trap": "**Dispersive power $\\omega$** is a pure material property — independent of prism angle $A$!"
    },
    {
      "id": "phy-25-094",
      "type": "problem",
      "subtopic": "25.6",
      "pyq": "JEE Main 28 Jan 2025 S1",
      "q": "A thin prism $P_1$ ($A_1 = 4^\\circ, \\mu_1 = 1.54$) is combined with $P_2$ ($\\mu_2 = 1.72$) for **dispersion without deviation**. Find $A_2$. (Also check JEE Main 23 Jan 2026 S1: $A_1=5^\\circ, \\mu_1=1.72, \\mu_2=1.90$.)",
      "a": "- **2025 PYQ:** $(1.54 - 1)(4^\\circ) = (1.72 - 1)A_2 \\implies 0.54 \\times 4 = 0.72 A_2 \\implies A_2 = \\mathbf{3^\\circ}$.\n- **2026 PYQ:** $(1.72 - 1)(5^\\circ) = (1.90 - 1)A_2 \\implies 0.72 \\times 5 = 0.90 A_2 \\implies A_2 = \\mathbf{4^\\circ}$.",
      "trap": "Same formula two years in a row! Just equate $(\\mu_1 - 1)A_1 = (\\mu_2 - 1)A_2$."
    },
    {
      "id": "phy-25-095",
      "type": "problem",
      "subtopic": "25.6",
      "q": "**NCERT Exemplar Q1:** A ray hits a thin prism ($A = 5^\\circ, \\mu = 1.5$) at angle $i$ and **emerges normally** from the second face ($e = 0$). Find $i$.",
      "a": "Normal emergence $\\implies e = 0 \\implies r_2 = 0 \\implies r_1 = A = 5^\\circ$.\nFor small angles, Snell's law gives:\n$$i \\approx \\mu r_1 = 1.5 \\times 5^\\circ = \\mathbf{7.5^\\circ}$$",
      "trap": "Notice $\\delta = i + 0 - A = 7.5^\\circ - 5^\\circ = 2.5^\\circ = (\\mu - 1)A$, confirming the thin-prism formula!"
    },
    {
      "id": "phy-25-096",
      "type": "problem",
      "subtopic": "25.6",
      "q": "A ray hits one face of a prism ($A = 30^\\circ, \\mu = \\sqrt{2}$) whose **second face is silvered**, and retraces its exact path. Find the angle of incidence $i$.",
      "a": "To retrace its path, the ray must hit the silvered second face **normally** ($r_2 = 0$):\n$$r_1 = A - r_2 = 30^\\circ \\implies \\sin i = \\mu\\sin 30^\\circ = \\sqrt{2} \\times \\frac{1}{2} = \\frac{1}{\\sqrt{2}} \\implies i = \\mathbf{45^\\circ}$$",
      "trap": "Retracing a path from a silvered face ALWAYS sets **$r_2 = 0 \\implies r_1 = A$**!"
    },
    {
      "id": "phy-25-097",
      "type": "concept",
      "subtopic": "25.6",
      "q": "In a prism, why is **maximum deviation** achieved at **grazing incidence ($i = 90^\\circ$)** or **grazing emergence ($e = 90^\\circ$)**?",
      "a": "The $\\delta$ vs $i$ curve is a concave-up U-shape with a single minimum at $i = e$ and maximum endpoints at the boundary of transmission: $i = 90^\\circ$ (or $e = 90^\\circ$):\n$$\\delta_{\\max} = 90^\\circ + e_{\\min} - A$$",
      "trap": "Unlike $\\delta_m$, $\\delta_{\\max}$ is NOT symmetric — the curve is steeper on the small-$i$ side than on the large-$i$ side."
    },
    {
      "id": "phy-25-098",
      "type": "concept",
      "subtopic": "25.6",
      "q": "If a glass prism ($n = 1.5$) is immersed in water ($n = 4/3$), how does its **angle of minimum deviation $\\delta_m$** change?",
      "a": "**$\\delta_m$ DECREASES!** Relative refractive index drops from $1.5$ to $\\frac{1.5}{4/3} = 1.125$, reducing bending at both faces.",
      "trap": "For a thin prism, $\\delta_w / \\delta_{\\text{air}} = \\frac{1.125 - 1}{1.5 - 1} = \\frac{1}{4}$ — deviation drops to **one-fourth**!"
    },
    {
      "id": "phy-25-099",
      "type": "concept",
      "subtopic": "25.6",
      "q": "In a spectrometer prism experiment (NCERT Lab Manual), how do you measure $\\mu$ accurately from the $\\delta\\text{–}i$ graph?",
      "a": "Plot $\\delta$ vs $i$ for multiple incidence angles, read the lowest point $\\delta_m$ from the smooth U-curve, measure prism angle $A$, and compute $\\mu = \\dfrac{\\sin((A+\\delta_m)/2)}{\\sin(A/2)}$.",
      "trap": "Never average two random $\\delta$ readings — you MUST take the minimum of the U-curve."
    },
    {
      "id": "phy-25-100",
      "type": "concept",
      "subtopic": "25.6",
      "q": "Why does a **glass slab** NOT produce a visible colour spectrum when white light passes through it, whereas a **prism** does?",
      "a": "In a parallel glass slab, opposite faces are parallel so **all colours emerge parallel to the incident ray** (zero angular dispersion, only tiny lateral overlap). In a prism, the two faces are inclined at angle $A$, so angular dispersion $\\theta = (\\mu_V - \\mu_R)A$ separates the colours permanently!",
      "trap": "Inside the glass slab, dispersion DOES occur — it is simply recombined into parallel rays at the second face."
    },
    {
      "id": "phy-25-101",
      "type": "formula",
      "subtopic": "25.7",
      "q": "Write the **angular magnification ($M$)** formulas for a **Simple Microscope** (magnifying glass) at: (1) Near point ($D = 25\\text{ cm}$) and (2) Normal adjustment (relaxed eye, $\\infty$).",
      "a": "- **Image at near point $D = 25\\text{ cm}$ (max magnification):** $$M = 1 + \\frac{D}{f}$$\n- **Image at $\\infty$ (relaxed eye / normal adjustment):** $$M = \\frac{D}{f}$$\n- **If eye is at distance $d$ from lens:** $M = 1 + \\dfrac{D - d}{f}$ (near point).",
      "trap": "NCERT Exemplar Q15: A magnifying glass works by allowing the object to be brought closer than $25\\text{ cm}$ so it subtends a **larger visual angle** at the eye as a virtual erect image."
    },
    {
      "id": "phy-25-102",
      "type": "formula",
      "subtopic": "25.7",
      "q": "Write the exact and tube-length ($L$) formulas for a **Compound Microscope** (magnification $M$ and length) for both **normal adjustment ($\\infty$)** and **near point ($D$)**.",
      "a": "- **Exact:**\n  - Relaxed eye ($\\infty$): $M = \\dfrac{v_o}{u_o}\\cdot\\dfrac{D}{f_e}$, length $= v_o + f_e$.\n  - Near point ($D$): $M = \\dfrac{v_o}{u_o}\\left(1 + \\dfrac{D}{f_e}\\right)$, length $= v_o + u_e$.\n- **In terms of NCERT tube length $L$** (distance between $F'_o$ and $F_e$):\n$$M_\\infty \\approx \\frac{L}{f_o}\\cdot\\frac{D}{f_e},\\qquad M_D \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$$",
      "trap": "In a compound microscope, **BOTH $f_o$ and $f_e$ are small**, with **$f_o < f_e$** (and objective has small aperture)!"
    },
    {
      "id": "phy-25-103",
      "type": "problem",
      "subtopic": "25.7",
      "pyq": "JEE Main 21 Jan 2026 S1",
      "q": "A compound microscope has $f_o = 2\\text{ cm}$, $f_e = 4\\text{ cm}$, and tube length $L = 32\\text{ cm}$. Find its magnification in **normal adjustment** ($D = 25\\text{ cm}$). (Also check 24 Jan 2026 S1: $L=10, f_o=2, f_e=5$.)",
      "a": "- **21 Jan 2026 S1:** $M = \\frac{L}{f_o}\\cdot\\frac{D}{f_e} = \\frac{32}{2}\\times\\frac{25}{4} = 16 \\times 6.25 = \\mathbf{100}$.\n- **24 Jan 2026 S1:** $M = \\frac{10}{2}\\times\\frac{25}{5} = 5 \\times 5 = \\mathbf{25 = 5^2}$ ($k = 2$).",
      "trap": "When JEE gives 'tube length $L$' directly without $u_o$, ALWAYS use the NCERT formula **$M = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}$**!"
    },
    {
      "id": "phy-25-104",
      "type": "problem",
      "subtopic": "25.7",
      "pyq": "JEE Main 5 Apr 2026 S1",
      "q": "In a compound microscope, the symmetric biconvex objective is **cut vertically** into two plano-convex lenses and one half is used as the new objective. To keep the magnification unchanged, how must the **tube length $L$** change?",
      "a": "1. Vertical cut doubles the objective focal length: $f'_o = 2f_o$.\n2. Since $M = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}$, keeping $M$ constant requires **$L$ to be increased two times (doubled)**!",
      "trap": "Beautiful combo of two favourite 2026 concepts: vertical lens cutting ($f \\to 2f$) + compound microscope ($M \\propto L/f_o$)!"
    },
    {
      "id": "phy-25-105",
      "type": "formula",
      "subtopic": "25.7",
      "q": "Write the **Astronomical Refracting Telescope** magnification ($M$) and tube length ($L$) formulas for **normal adjustment ($\\infty$)** and **near point ($D$)**.",
      "a": "- **Normal adjustment** (final image at $\\infty$, relaxed eye):\n$$|M| = \\frac{f_o}{f_e},\\qquad L = f_o + f_e$$\n- **Final image at near point $D$:**\n$$|M| = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right),\\qquad L = f_o + \\frac{f_e D}{f_e + D}$$\n- **Design:** Objective has **LARGE $f_o$ and LARGE aperture** (to collect more light & increase resolving power); eyepiece has **small $f_e$**.",
      "trap": "Notice inside the bracket for near-point telescope it is **$1 + \\dfrac{f_e}{D}$** (NOT $1 + \\frac{D}{f_e}$ like a microscope!)."
    },
    {
      "id": "phy-25-106",
      "type": "problem",
      "subtopic": "25.7",
      "q": "**NCERT Exemplar Q16:** An astronomical refracting telescope has $f_o = 20\\text{ m}$ and $f_e = 2\\text{ cm}$. Find its tube length, magnification in normal adjustment, and image orientation.",
      "a": "- **Tube length:** $L = f_o + f_e = 20 + 0.02 = \\mathbf{20.02\\text{ m}}$.\n- **Magnification:** $|M| = \\frac{20}{0.02} = \\mathbf{1000}$.\n- **Image:** **Inverted** (real intermediate image viewed by simple-magnifier eyepiece).",
      "trap": "A larger aperture increases brightness and resolving power, but does **NOT** reduce chromatic aberration — only a **reflecting (Cassegrain) telescope** eliminates chromatic aberration!"
    },
    {
      "id": "phy-25-107",
      "type": "concept",
      "subtopic": "25.7",
      "q": "State 3 advantages of a **Reflecting Telescope (Cassegrain)** over a **Refracting Telescope**.",
      "a": "1. **Zero chromatic aberration** (mirrors reflect all wavelengths identically).\n2. **Reduced spherical aberration** (using a parabolic primary mirror).\n3. **Mechanical & cost advantage:** A large mirror weighs far less than a lens of equal diameter and can be supported from behind across its entire back surface.",
      "trap": "Cassegrain telescope uses a **parabolic concave primary mirror** + **convex secondary mirror**."
    },
    {
      "id": "phy-25-108",
      "type": "concept",
      "subtopic": "25.7",
      "q": "Compare the **4 human eye defects** (Myopia, Hypermetropia, Presbyopia, Astigmatism) and their corrective lenses.",
      "a": "| Defect | Cause | Corrective Lens |\n|---|---|---|\n| **Myopia** (short-sighted) | Distant image forms **in front** of retina | **Concave** ($f = -\\text{far point}$) |\n| **Hypermetropia** (far-sighted) | Near image forms **behind** retina | **Convex** ($\\frac{1}{f} = \\frac{1}{-d_{\\text{near}}} - \\frac{1}{-25}$) |\n| **Presbyopia** | Weak ciliary muscles (age) | **Bifocal** (concave top, convex bottom) |\n| **Astigmatism** | Unequal corneal curvature in 2 planes | **Cylindrical** lens |",
      "trap": "For a myopic person whose far point is $x$ metres, required lens power is simply **$P = -\\dfrac{1}{x}\\text{ D}$**!"
    },
    {
      "id": "phy-25-109",
      "type": "problem",
      "subtopic": "25.7",
      "pyq": "JEE Main 24 Jan 2025 S2",
      "q": "A drone camera at height $18\\text{ km}$ captures a $400\\text{ km}^2$ square landscape onto a $2\\text{ cm} \\times 2\\text{ cm}$ sensor. Find the **focal length** of the camera lens.",
      "a": "1. Landscape side length $= \\sqrt{400\\text{ km}^2} = 20\\text{ km} = 2 \\times 10^6\\text{ cm}$.\n2. Linear magnification: $|m| = \\frac{2\\text{ cm}}{2 \\times 10^6\\text{ cm}} = 10^{-6}$.\n3. Since $u = 18\\text{ km} \\gg f$, $v \\approx f$ and $|m| \\approx \\frac{f}{u} \\implies f = 10^{-6} \\times (18 \\times 10^5\\text{ cm}) = \\mathbf{1.8\\text{ cm}}$.",
      "trap": "Area scales as **$m^2$**, so take the square root of area ratio first to get linear magnification $m$!"
    },
    {
      "id": "phy-25-110",
      "type": "problem",
      "subtopic": "25.7",
      "q": "A farsighted person's near point is $100\\text{ cm}$. What power of spectacle lens is needed to read a book at $25\\text{ cm}$?",
      "a": "Lens must form a virtual image at $v = -100\\text{ cm}$ of an object at $u = -25\\text{ cm}$:\n$$\\frac{1}{f} = \\frac{1}{-100} - \\frac{1}{-25} = \\frac{-1 + 4}{100} = +\\frac{3}{100}\\text{ cm}^{-1} \\implies P = \\mathbf{+3.0\\text{ D}}$$ (convex lens).",
      "trap": "Always keep BOTH $u$ and $v$ **negative** for corrective spectacles (the lens forms a virtual image in front of the eye)!"
    }
  ]
});
