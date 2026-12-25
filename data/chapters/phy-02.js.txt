window.JEE_REGISTER_CHAPTER({
  "id": "phy-02",
  "subject": "Physics",
  "name": "Kinematics (1D, 2D & Relative Motion)",
  "class": "11",
  "section": "Mechanics",
  "priority": "High",
  "weightage": 5.8,
  "books": "NCERT -> HC Verma -> DC Pandey -> 2024-2026 PYQs",
  "strategy": "Master calculus kinematics (v dv/dx), v-t/x-t graph traps, complementary-angle projectiles (R = gT1T2/2), river-boat & relative velocity.",
  "upgraded": true,
  "cards": [
    {
      "id": "phy-02-001",
      "type": "concept",
      "subtopic": "1D Kinematics Basics",
      "q": "What is the fundamental inequality relating distance $s$ and magnitude of displacement $|\\Delta\\vec{r}|$?",
      "a": "$s \\ge |\\Delta\\vec{r}|$, with equality **if and only if** the particle moves along a straight line **without reversing direction** (velocity never changes sign). Similarly, $\\text{Average speed} \\ge |\\text{Average velocity}|$.",
      "tags": [
        "ncert",
        "core"
      ]
    },
    {
      "id": "phy-02-002",
      "type": "formula",
      "subtopic": "1D Kinematics Basics",
      "q": "What is the average speed when a particle covers:\n1. Equal **distances** with speeds $v_1, v_2$?\n2. Equal **time intervals** with speeds $v_1, v_2$?",
      "a": "1. **Equal distances** → Harmonic mean: $v_{\\text{avg}} = \\dfrac{2v_1 v_2}{v_1 + v_2}$.\n2. **Equal times** → Arithmetic mean: $v_{\\text{avg}} = \\dfrac{v_1 + v_2}{2}$.\nSince $\\text{AM} \\ge \\text{HM}$, equal-time average is always $\\ge$ equal-distance average.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-003",
      "type": "problem",
      "subtopic": "1D Kinematics Basics",
      "q": "**[JEE Main 2025, 2 Apr Shift 1]** A person moves along a straight line with uniform velocity $v_1 = 5\\text{ m/s}$ for distance $x$, and uniform velocity $v_2$ for the next $\\frac{3}{2}x$ distance. If the average velocity is $\\frac{50}{7}\\text{ m/s}$, find $v_2$.",
      "a": "Total distance $= x + \\frac{3}{2}x = \\frac{5}{2}x$.\nTotal time $= \\frac{x}{5} + \\frac{3x}{2v_2}$.\n$$\\frac{5x/2}{x/5 + 3x/(2v_2)} = \\frac{50}{7} \\implies \\frac{1}{5} + \\frac{3}{2v_2} = \\frac{7}{20}$$\n$$\\frac{3}{2v_2} = \\frac{7-4}{20} = \\frac{3}{20} \\implies \\mathbf{v_2 = 10\\text{ m/s}}.$$",
      "tags": [
        "pyq",
        "2025",
        "numerical"
      ]
    },
    {
      "id": "phy-02-004",
      "type": "problem",
      "subtopic": "1D Kinematics Basics",
      "q": "**[JEE Main 2025, 2 Apr Shift 2]** A sportsman runs around a circular track of radius $r$ traversing the path $A \\to B \\to A \\to B$, where $A$ and $B$ are diametrically opposite. Find the distance travelled and displacement.",
      "a": "Each segment ($AB$, $BA$, $AB$) is a semicircle of arc length $\\pi r$.\n- **Distance** $= 3 \\times \\pi r = \\mathbf{3\\pi r}$.\n- Start is $A$ and finish is $B$ (diametrically opposite) $\\implies$ **Displacement** $= \\mathbf{2r}$.",
      "tags": [
        "pyq",
        "2025"
      ]
    },
    {
      "id": "phy-02-005",
      "type": "problem",
      "subtopic": "1D Kinematics Basics",
      "q": "**[NCERT Exemplar Ch. 2 Q5]** The displacement of a particle is $x = (t - 2)^2$ (m). Find the **distance** covered in the first $4\\text{ s}$.",
      "a": "Check turning point: $v = \\frac{dx}{dt} = 2(t-2) = 0$ at $t = 2\\text{ s}$.\n- $t=0$: $x = 4\\text{ m}$; $t=2$: $x = 0\\text{ m}$; $t=4$: $x = 4\\text{ m}$.\n- Distance $= |0 - 4| + |4 - 0| = \\mathbf{8\\text{ m}}$.",
      "trap": "Displacement $x(4) - x(0) = 4 - 4 = 0$, NOT the distance! Always split the interval at $v = 0$.",
      "tags": [
        "ncert-exemplar",
        "trap"
      ]
    },
    {
      "id": "phy-02-006",
      "type": "trap",
      "subtopic": "1D Kinematics Basics",
      "q": "When finding **distance** from $x(t)$ or $v(t)$ on $[t_1, t_2]$, what single step prevents 90% of JEE errors?",
      "a": "Always solve **$v(t) = 0$** first to locate all **turning points** inside $(t_1, t_2)$! Split the interval at every turning point where $v$ changes sign and sum $|\\Delta x_i|$ (or $\\int |v|\\,dt$), never just $|x(t_2) - x(t_1)|$.",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-007",
      "type": "problem",
      "subtopic": "1D Kinematics Basics",
      "q": "A particle moves along a quarter-circle of radius $r$. Find the ratio of distance travelled to magnitude of displacement.",
      "a": "Distance $= \\frac{2\\pi r}{4} = \\frac{\\pi r}{2}$.\nDisplacement $= \\sqrt{r^2 + r^2} = r\\sqrt{2}$.\n$$\\frac{\\text{Distance}}{|\\Delta\\vec{r}|} = \\frac{\\pi r / 2}{r\\sqrt{2}} = \\mathbf{\\frac{\\pi}{2\\sqrt{2}}}.$$",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-008",
      "type": "concept",
      "subtopic": "1D Kinematics Basics",
      "q": "**[NCERT Exemplar Ch. 2 Q3]** In 1D motion, instantaneous speed satisfies $0 \\le v < v_0$. What strict bound must displacement $x$ satisfy in time $T$?",
      "a": "$-v_0 T < x < v_0 T$. Because speed is strictly less than $v_0$ in either $+x$ or $-x$ direction, displacement cannot reach or exceed $\\pm v_0 T$; however, $x$ **can** be negative and turning points **can** exist.",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-009",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[NCERT Exemplar Ch. 2 Q9 & Q14]** For 1D motion $x(t) = t - \\sin t$, what are the bounds on $v(t)$, and does the particle ever move backward?",
      "a": "$v(t) = \\frac{dx}{dt} = 1 - \\cos t$. Since $-1 \\le \\cos t \\le 1$, we have **$0 \\le v(t) \\le 2$**.\nBecause $v(t) \\ge 0$ always, the particle **never reverses direction**—it moves forward along $+x$ and comes momentarily to rest periodically at $t = 2n\\pi$ ($a(t) = \\sin t$).",
      "tags": [
        "ncert-exemplar",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-010",
      "type": "concept",
      "subtopic": "1D Kinematics Basics",
      "q": "**[NCERT Exemplar Ch. 2 Q2]** A lift descends from the 8th floor and is just about to stop at the 4th floor. Taking ground floor as origin and upward as positive, what are the signs of position $x$, displacement $\\Delta x$, velocity $v$, and acceleration $a$?",
      "a": "- Position $x > 0$ (4th floor is above ground), while displacement $\\Delta x < 0$ (moving downward).\n- Velocity $v < 0$ (moving downward).\n- Acceleration $a > 0$ (retarding downward motion $\\implies \\vec{a}$ points **upward**, opposite to $\\vec{v}$).",
      "tags": [
        "ncert-exemplar",
        "trap"
      ]
    },
    {
      "id": "phy-02-011",
      "type": "concept",
      "subtopic": "1D Kinematics Basics",
      "q": "How does the angle between $\\vec{v}$ and $\\vec{a}$ determine how velocity changes?",
      "a": "- $\\vec{a} \\parallel \\vec{v}$ ($0^\\circ$): speed increases, straight line.\n- $\\vec{a} \\uparrow\\downarrow \\vec{v}$ ($180^\\circ$): speed decreases (retardation), straight line.\n- $\\vec{a} \\perp \\vec{v}$ ($90^\\circ$): speed constant, **only direction changes** (e.g., uniform circular motion).\n- Acute/obtuse angle: **both** speed and direction change (e.g., projectile motion).",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-012",
      "type": "concept",
      "subtopic": "Vectors",
      "q": "**[NCERT Exemplar Ch. 3 Q2]** Which defining property makes a physical quantity a true scalar?",
      "a": "A scalar quantity has the **same value for observers with different orientations of coordinate axes** (rotationally invariant). Note: scalars CAN be negative (e.g., work, charge, temperature in °C), need NOT be conserved (e.g., KE), and CAN vary in space (e.g., potential).",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-013",
      "type": "trap",
      "subtopic": "Vectors",
      "q": "**[NCERT Ch. 4 & Exemplar]** A finite rotation of a rigid body has both magnitude (angle) and direction (axis). Is it a vector? What about infinitesimal rotation $d\\vec{\\theta}$?",
      "a": "- **Finite rotation** is **NOT a vector** because finite rotations do not commute ($R_1 + R_2 \\neq R_2 + R_1$), violating the law of vector addition.\n- **Infinitesimal rotation** $d\\vec{\\theta}$ and **angular velocity** $\\vec{\\omega} = d\\vec{\\theta}/dt$ **ARE** axial vectors.",
      "tags": [
        "ncert",
        "trap"
      ]
    },
    {
      "id": "phy-02-014",
      "type": "concept",
      "subtopic": "Vectors",
      "q": "**[NCERT Exemplar Ch. 3 Q6]** Among pressure, power, energy, impulse, gravitational potential, electric charge, temperature, and area, which are vectors?",
      "a": "Only **impulse** ($\\vec{J} = \\Delta\\vec{p}$) and **area** ($\\vec{A}$ directed along outward normal). Pressure, power, energy, potential, charge, and temperature are scalars.",
      "tags": [
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-02-015",
      "type": "formula",
      "subtopic": "Calculus Kinematics",
      "q": "Write the three core differential forms of acceleration $a$ in 1D kinematics and when to use each.",
      "a": "1. $a = \\dfrac{dv}{dt}$ — use when $v(t)$ or $a(t)$ is given.\n2. $a = \\dfrac{d^2 x}{dt^2}$ — use when $x(t)$ is given.\n3. $a = v\\dfrac{dv}{dx} = \\dfrac{d}{dx}\\!\\left(\\dfrac{v^2}{2}\\right)$ — **crucial** when $v(x)$ or $a(x)$ is given (no $t$).",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-016",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[JEE Main 2025, 3 Apr Shift 2]** A particle moves along the $x$-axis with $x = c_0(t^2 - 2) + c(t - 2)^2$. Find its initial velocity $v(0)$ and acceleration $a$.",
      "a": "Differentiate with respect to $t$:\n$$v(t) = \\frac{dx}{dt} = 2c_0 t + 2c(t - 2)$$\nAt $t = 0$: $v(0) = \\mathbf{-4c}$ (not $+4c$!).\n$$a = \\frac{dv}{dt} = \\mathbf{2(c + c_0)} \\quad (\\text{constant}).$$",
      "tags": [
        "pyq",
        "2025"
      ]
    },
    {
      "id": "phy-02-017",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[JEE Main 2026, 2 Apr Shift 1]** The velocity field of a particle is $\\vec{v} = -x\\hat{i} + 2y\\hat{j} - z\\hat{k}\\text{ m/s}$. Find the magnitude of acceleration at $(1, 2, 4)$.",
      "a": "Use chain rule $a_i = \\frac{dv_i}{dt}$:\n- $a_x = -\\frac{dx}{dt} = -v_x = x = 1$\n- $a_y = 2\\frac{dy}{dt} = 2v_y = 4y = 8$\n- $a_z = -\\frac{dz}{dt} = -v_z = z = 4$\n$$|\\vec{a}| = \\sqrt{1^2 + 8^2 + 4^2} = \\sqrt{81} = \\mathbf{9\\text{ m/s}^2}.$$",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-018",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[JEE Main Classic]** If time $t$ and distance $x$ are related by $t = \\alpha x^2 + \\beta x$ ($\\alpha, \\beta$ constants), express acceleration $a$ in terms of velocity $v$.",
      "a": "Differentiate w.r.t. $x$: $\\frac{dt}{dx} = 2\\alpha x + \\beta \\implies \\frac{1}{v} = 2\\alpha x + \\beta$.\nDifferentiate w.r.t. $t$: $-\\frac{1}{v^2}\\frac{dv}{dt} = 2\\alpha \\frac{dx}{dt} = 2\\alpha v$.\n$$\\mathbf{a = -2\\alpha v^3}.$$\n*(Memorize this pattern—repeats frequently in JEE Main!)*",
      "tags": [
        "pyq",
        "classic",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-019",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[JEE Main Classic]** The position of a particle is $x(t) = at + bt^2 - ct^3$. Find its velocity when acceleration becomes zero.",
      "a": "$v(t) = a + 2bt - 3ct^2$, $\\;a(t) = 2b - 6ct$.\nSet $a(t) = 0 \\implies t = \\frac{b}{3c}$.\nSubstitute into $v(t)$:\n$$v = a + 2b\\left(\\frac{b}{3c}\\right) - 3c\\left(\\frac{b^2}{9c^2}\\right) = \\mathbf{a + \\frac{b^2}{3c}}.$$",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-020",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[JEE Main Classic]** A body of mass $500\\text{ g}$ moves along the $x$-axis with $v = 10\\sqrt{x}\\text{ m/s}$. Find the net force acting on it.",
      "a": "Square both sides: $v^2 = 100x$.\nCompare with $v^2 = u^2 + 2ax$ (or differentiate $2v\\frac{dv}{dx} = 100 \\implies a = v\\frac{dv}{dx} = 50\\text{ m/s}^2$).\n$$F = ma = 0.5\\text{ kg} \\times 50\\text{ m/s}^2 = \\mathbf{25\\text{ N}}.$$",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-021",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[JEE Main Classic]** A particle of mass $m$ is projected with speed $v_0$ along $+x$ under a retarding force $F = -kx^2$ (so $a = -\\frac{k}{m}x^2$, or $a = -\\alpha x^2$). Find the stopping distance.",
      "a": "Use $v\\frac{dv}{dx} = -\\alpha x^2 \\implies \\int_{v_0}^0 v\\,dv = -\\alpha \\int_0^d x^2\\,dx$.\n$$-\\frac{v_0^2}{2} = -\\frac{\\alpha d^3}{3} \\implies \\mathbf{d = \\left(\\frac{3v_0^2}{2\\alpha}\\right)^{1/3}}.$$",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-022",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[NCERT Exemplar Ch. 2 Q16]** An object falling through a fluid has acceleration $a = g - bv$ ($b > 0$). Find its terminal velocity $v_T$ and velocity as a function of time $v(t)$ starting from rest.",
      "a": "At terminal velocity, $a = 0 \\implies \\mathbf{v_T = \\frac{g}{b}}$.\nIntegrating $\\int_0^v \\frac{dv}{g - bv} = \\int_0^t dt$:\n$$\\mathbf{v(t) = \\frac{g}{b}\\left(1 - e^{-bt}\\right)}.$$",
      "tags": [
        "ncert-exemplar",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-023",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "If a particle starts from rest with $a(t) = kt$, find $v(t)$ and $x(t)$.",
      "a": "$v(t) = \\int_0^t kt\\,dt = \\frac{1}{2}kt^2$.\n$x(t) = \\int_0^t \\frac{1}{2}kt^2\\,dt = \\frac{1}{6}kt^3$.",
      "trap": "Never plug non-constant $a = kt$ into $s = \\frac{1}{2}at^2$ (that would give $\\frac{1}{2}kt^3$, off by a factor of 3!).",
      "tags": [
        "trap",
        "problem"
      ]
    },
    {
      "id": "phy-02-024",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "A particle moves along a straight line such that $v = \\alpha - \\beta x$ (with $x = 0$ at $t = 0$). Find $a(x)$ and $x(t)$.",
      "a": "1. $a = v\\frac{dv}{dx} = (\\alpha - \\beta x)(-\\beta) = \\mathbf{-\\beta(\\alpha - \\beta x)}$ (linearly decreasing with $x$).\n2. $\\int_0^x \\frac{dx}{\\alpha - \\beta x} = t \\implies \\mathbf{x(t) = \\frac{\\alpha}{\\beta}(1 - e^{-\\beta t})}$.",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-025",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "A particle starts with velocity $v_0$ and decelerates at $a = -k\\sqrt{v}$. Find the time $T$ and distance $S$ before it comes to rest.",
      "a": "1. $\\frac{dv}{dt} = -k v^{1/2} \\implies \\int_{v_0}^0 v^{-1/2}\\,dv = -kT \\implies \\mathbf{T = \\frac{2\\sqrt{v_0}}{k}}$.\n2. $v\\frac{dv}{dx} = -k v^{1/2} \\implies \\int_{v_0}^0 v^{1/2}\\,dv = -kS \\implies \\mathbf{S = \\frac{2 v_0^{3/2}}{3k}}$.",
      "tags": [
        "problem",
        "classic"
      ]
    },
    {
      "id": "phy-02-026",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "**[NCERT Exemplar Ch. 2 Q25]** A monkey climbs a slippery pole with $v(t) = 2t(3 - t)$ for $0 \\le t \\le 3\\text{ s}$ and $v(t) = -(t-3)(6-t)$ for $3 \\le t \\le 6\\text{ s}$. Find (a) time of maximum velocity, and (b) net climb in one 6 s cycle.",
      "a": "(a) For $0 \\le t \\le 3$, $v = 6t - 2t^2 \\implies \\frac{dv}{dt} = 6 - 4t = 0 \\implies \\mathbf{t = 1.5\\text{ s}}$ ($v_{\\max} = 4.5\\text{ m/s}$).\n(b) Upward climb $= \\int_0^3 (6t - 2t^2)\\,dt = 9\\text{ m}$. Downward slip $= \\int_3^6 (t-3)(6-t)\\,dt = 4.5\\text{ m}$. Net climb per cycle $= \\mathbf{4.5\\text{ m}}$.",
      "tags": [
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-02-027",
      "type": "concept",
      "subtopic": "Calculus Kinematics",
      "q": "How is average acceleration $\\vec{a}_{\\text{avg}}$ computed from a velocity-time function or from two velocity vectors?",
      "a": "$\\vec{a}_{\\text{avg}} = \\dfrac{\\vec{v}_f - \\vec{v}_i}{\\Delta t} = \\dfrac{1}{\\Delta t}\\int_{t_i}^{t_f} \\vec{a}(t)\\,dt$.\n**Watch out:** In uniform circular motion over half a circle, $\\vec{v}_f = -\\vec{v}_i$, so $|\\vec{a}_{\\text{avg}}| = \\frac{2v}{\\pi R / v} = \\frac{2v^2}{\\pi R} \\neq \\frac{v^2}{R}$!",
      "tags": [
        "concept",
        "trap"
      ]
    },
    {
      "id": "phy-02-028",
      "type": "formula",
      "subtopic": "Graphs in Kinematics",
      "q": "If $v = f(x)$ is given as a graph, how do you get acceleration $a$ directly from the $v$-$x$ graph?",
      "a": "Since $a = v\\dfrac{dv}{dx}$, acceleration at any position $x$ equals **(ordinate $v$) $\\times$ (slope of $v$-$x$ curve)**, which geometrically equals the **subnormal** length of the $v$-$x$ curve.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-029",
      "type": "problem",
      "subtopic": "Graphs in Kinematics",
      "q": "If the $v^2$ vs $x$ graph of a particle is a straight line with slope $m$ and y-intercept $c$, what are its initial velocity $u$ and acceleration $a$?",
      "a": "Compare $v^2 = c + mx$ with $v^2 = u^2 + 2ax$:\n- Initial speed $u = \\sqrt{c}$.\n- Constant acceleration **$a = \\dfrac{m}{2}$** (half the slope of the $v^2$-$x$ line!).",
      "tags": [
        "problem",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-030",
      "type": "formula",
      "subtopic": "Uniform Acceleration",
      "q": "List the 5 equations of uniformly accelerated 1D motion (valid **only** when $a = \\text{constant}$).",
      "a": "1. $v = u + at$\n2. $s = ut + \\frac{1}{2}at^2 = \\frac{u+v}{2}t$\n3. $v^2 = u^2 + 2as$\n4. $s = vt - \\frac{1}{2}at^2$\n5. Displacement in the $n$-th second: $s_n = u + \\frac{a}{2}(2n - 1)$.",
      "tags": [
        "formula",
        "core"
      ]
    },
    {
      "id": "phy-02-031",
      "type": "problem",
      "subtopic": "Uniform Acceleration",
      "q": "**[JEE Main 2026, 8 Apr Shift 2]** Two masses $3.4\\text{ kg}$ and $2.5\\text{ kg}$ accelerate from $5\\text{ m/s}$ and $12\\text{ m/s}$. Their distances in the 5th second are $104\\text{ m}$ and $129\\text{ m}$. If their momentum ratio after $10\\text{ s}$ is $x/8$, find $x$.",
      "a": "Use $s_5 = u + 4.5a$:\n- $104 = 5 + 4.5a_1 \\implies a_1 = 22\\text{ m/s}^2 \\implies v_1(10) = 5 + 220 = 225\\text{ m/s}$.\n- $129 = 12 + 4.5a_2 \\implies a_2 = 26\\text{ m/s}^2 \\implies v_2(10) = 12 + 260 = 272\\text{ m/s}$.\n$$\\frac{p_1}{p_2} = \\frac{3.4 \\times 225}{2.5 \\times 272} = \\frac{765}{680} = \\frac{9}{8} \\implies \\mathbf{x = 9}.$$",
      "tags": [
        "pyq",
        "2026",
        "numerical"
      ]
    },
    {
      "id": "phy-02-032",
      "type": "formula",
      "subtopic": "Uniform Acceleration",
      "q": "What is **Galileo's Law of Odd Numbers** for a body starting from rest with constant acceleration?",
      "a": "Displacements covered in consecutive equal time intervals ($0\\text{--}T$, $T\\text{--}2T$, $2T\\text{--}3T$, ...) are in the ratio **$1 : 3 : 5 : 7 : \\dots : (2n-1)$**.\nTotal displacements in $T, 2T, 3T$ are in the ratio $1 : 4 : 9 : \\dots : n^2$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-033",
      "type": "problem",
      "subtopic": "Uniform Acceleration",
      "q": "**[JEE Main Classic]** An engine of a train moving with uniform acceleration passes a signal post with velocity $u$ and the last compartment passes with velocity $v$. With what velocity does the midpoint of the train pass the post?",
      "a": "Let train length be $L$.\n- Full train: $v^2 - u^2 = 2aL$.\n- Half train: $v_{\\text{mid}}^2 - u^2 = 2a(L/2) = \\frac{v^2 - u^2}{2}$.\n$$\\mathbf{v_{\\text{mid}} = \\sqrt{\\frac{u^2 + v^2}{2}}}.$$",
      "tags": [
        "pyq",
        "classic",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-034",
      "type": "problem",
      "subtopic": "Uniform Acceleration",
      "q": "**[JEE Main Classic]** A scooter accelerates from rest at $a_1$ for time $t_1$, then retards at $a_2$ for time $t_2$ to come to rest. Find (a) $t_1/t_2$, (b) maximum velocity $v_{\\max}$, and (c) total distance $S$ in terms of total time $T = t_1 + t_2$.",
      "a": "$v_{\\max} = a_1 t_1 = a_2 t_2 \\implies \\mathbf{\\frac{t_1}{t_2} = \\frac{a_2}{a_1}}$.\nSince $t_1 + t_2 = T$: $\\;\\mathbf{v_{\\max} = \\frac{a_1 a_2}{a_1 + a_2} T}$.\nTotal distance (triangle area in $v$-$t$): $\\mathbf{S = \\frac{1}{2} v_{\\max} T = \\frac{a_1 a_2}{2(a_1 + a_2)} T^2}$.",
      "tags": [
        "pyq",
        "classic",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-035",
      "type": "formula",
      "subtopic": "Uniform Acceleration",
      "q": "How does **stopping distance** $d_s$ depend on initial speed $u$ under constant braking retardation $a$? What if human reaction time $t_r$ is included?",
      "a": "- Pure braking: $d_s = \\dfrac{u^2}{2a} \\propto u^2$ (doubling speed quadruples stopping distance!).\n- With reaction time $t_r$: $d_{\\text{total}} = u t_r + \\dfrac{u^2}{2a}$.",
      "tags": [
        "formula",
        "ncert"
      ]
    },
    {
      "id": "phy-02-036",
      "type": "problem",
      "subtopic": "Uniform Acceleration",
      "q": "**[JEE Main Classic]** A bullet loses two-thirds of its velocity (becomes $u/3$) after penetrating $4\\text{ cm}$ into a wooden block under constant resistance. How much further will it penetrate before stopping?",
      "a": "$(u/3)^2 = u^2 - 2a(4) \\implies 2a = \\frac{8u^2}{9 \\times 4} = \\frac{2u^2}{9}$.\nRemaining distance: $0 = (u/3)^2 - 2a s' \\implies s' = \\frac{u^2/9}{2u^2/9} = \\mathbf{0.5\\text{ cm}}$.\n*(Shortcut: if speed drops to $u/n$ in $x$, remaining $= \\frac{x}{n^2 - 1} = \\frac{4}{8} = 0.5\\text{ cm}$.)*",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-037",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "**[JEE Main 2026, 5 Apr Shift 1]** From $18\\text{ m}$ above the ground a ball is dropped from rest ($g = 10\\text{ m/s}^2$). Find the height above the ground where $|v| = g$ (numerically $10\\text{ m/s}$).",
      "a": "Distance fallen to reach $v = 10\\text{ m/s}$:\n$$h_{\\text{fall}} = \\frac{v^2}{2g} = \\frac{100}{20} = 5\\text{ m}.$$\nHeight above ground $= 18 - 5 = \\mathbf{13\\text{ m}}$.",
      "tags": [
        "pyq",
        "2026",
        "numerical"
      ]
    },
    {
      "id": "phy-02-038",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "**[JEE Main 2026, 8 Apr Shift 2]** A gas balloon rises at a constant $10\\text{ m/s}$. At height $75\\text{ m}$, a stone is dropped from it while the balloon keeps rising at $10\\text{ m/s}$. Find the balloon's height when the stone hits the ground ($g = 10\\text{ m/s}^2$).",
      "a": "Stone inherits balloon's upward velocity $u = +10\\text{ m/s}$!\nTaking upward positive: $-75 = 10t - 5t^2 \\implies t^2 - 2t - 15 = 0 \\implies t = 5\\text{ s}$.\nHeight of balloon at $t = 5\\text{ s}$: $75 + 10(5) = \\mathbf{125\\text{ m}}$.",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-039",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "**[JEE Main Classic]** A helicopter rises from rest with constant upward acceleration $g$. A food packet is dropped when it reaches height $h$. Find the time taken by the packet to reach the ground.",
      "a": "At release, packet speed is $u = \\sqrt{2gh}$ upward.\n$-h = \\sqrt{2gh}\\,t - \\frac{1}{2}gt^2 \\implies gt^2 - 2\\sqrt{2gh}\\,t - 2h = 0$.\n$$t = \\frac{2\\sqrt{2gh} + \\sqrt{8gh + 8gh}}{2g} = (2 + \\sqrt{2})\\sqrt{\\frac{h}{g}} \\approx \\mathbf{3.4\\sqrt{\\frac{h}{g}}}.$$",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-040",
      "type": "formula",
      "subtopic": "Motion Under Gravity",
      "q": "A body projected vertically **upward** from a tower of height $h$ with speed $u$ hits the ground in time $t_1$; projected **downward** with speed $u$ hits in $t_2$. Find: (a) time $t_0$ if **dropped** from rest, (b) height $h$, and (c) launch speed $u$.",
      "a": "- **Dropped time:** $t_0 = \\mathbf{\\sqrt{t_1 t_2}}$\n- **Tower height:** $h = \\mathbf{\\frac{1}{2} g t_1 t_2}$\n- **Launch speed:** $u = \\mathbf{\\frac{1}{2} g (t_1 - t_2)}$\n*(Appeared in JEE Main 2024, 6 Apr Shift 2!)*",
      "tags": [
        "formula",
        "pyq",
        "2024",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-041",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "**[JEE Main Classic]** Water drops fall at regular intervals from a nozzle $9.8\\text{ m}$ above the floor. When the 1st drop hits the floor, the 3rd drop just begins to fall. Find the height of the 2nd drop above the floor ($g = 9.8\\text{ m/s}^2$).",
      "a": "Total fall time $T = \\sqrt{\\frac{2H}{g}} = \\sqrt{2}\\text{ s}$. Interval between drops $= \\frac{T}{2}$.\n2nd drop has fallen for time $T/2$, so distance fallen $= \\frac{1}{4}H = 2.45\\text{ m}$.\nHeight above floor $= 9.8 - 2.45 = \\mathbf{7.35\\text{ m}}$.",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-042",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "**[JEE Main Classic]** A stone is dropped from a building top. When it is $5\\text{ m}$ below the top, a second stone is dropped from $25\\text{ m}$ below the top. Both reach the ground simultaneously. Find the building height $H$ ($g = 10\\text{ m/s}^2$).",
      "a": "Time for stone 1 to fall $5\\text{ m}$: $t_0 = \\sqrt{\\frac{2(5)}{10}} = 1\\text{ s}$.\nLet stone 1 take total time $T$: $H = 5T^2$, and stone 2 falls $H - 25 = 5(T - 1)^2$.\nSubtract: $25 = 5(2T - 1) \\implies T = 3\\text{ s} \\implies \\mathbf{H = 5(9) = 45\\text{ m}}$.",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-043",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "**[JEE Main Classic]** A ball thrown vertically upward reaches max height $h$. Find the ratio of the two times $t_1/t_2$ ($t_1 < t_2$) at which it is at height $h/3$.",
      "a": "From top, distance below apex is $\\frac{2h}{3}$, so time from apex to $h/3$ is $\\Delta t = \\sqrt{\\frac{2(2h/3)}{g}} = \\sqrt{\\frac{2}{3}} T_{\\text{up}}$ where $T_{\\text{up}} = \\sqrt{\\frac{2h}{g}}$.\nThus $t_1 = T_{\\text{up}}(1 - \\sqrt{2/3})$ and $t_2 = T_{\\text{up}}(1 + \\sqrt{2/3})$:\n$$\\frac{t_1}{t_2} = \\mathbf{\\frac{\\sqrt{3} - \\sqrt{2}}{\\sqrt{3} + \\sqrt{2}}}.$$",
      "tags": [
        "pyq",
        "classic"
      ]
    },
    {
      "id": "phy-02-044",
      "type": "trap",
      "subtopic": "Motion Under Gravity",
      "q": "**[NCERT Exemplar Ch. 2]** A ball is thrown vertically upward in the presence of **constant air resistance** $a_d$. Compare time of ascent $t_{\\text{up}}$ and time of descent $t_{\\text{down}}$.",
      "a": "**$t_{\\text{up}} < t_{\\text{down}}$**!\n- Going up: net downward deceleration $= g + a_d$.\n- Coming down: net downward acceleration $= g - a_d$.\nSince both cover the same max height $H = \\frac{1}{2}(g+a_d)t_{\\text{up}}^2 = \\frac{1}{2}(g-a_d)t_{\\text{down}}^2$, we get $\\frac{t_{\\text{up}}}{t_{\\text{down}}} = \\sqrt{\\frac{g - a_d}{g + a_d}} < 1$.",
      "tags": [
        "ncert-exemplar",
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-045",
      "type": "formula",
      "subtopic": "Motion Under Gravity",
      "q": "For a body thrown vertically upward with speed $u$, what is the **distance covered in the last second of ascent** (independent of $u$)?",
      "a": "In the last second before reaching the apex ($v = 0$), reversing the motion is identical to free fall from rest for $1\\text{ s}$:\n$$s_{\\text{last}} = \\frac{1}{2}g(1)^2 = \\mathbf{\\frac{g}{2} \\approx 4.9\\text{ m}} \\;(\\text{or } 5\\text{ m for } g=10),$$ completely **independent of launch speed $u$** (for $u \\ge g$).",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-046",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "**[NCERT Exemplar Ch. 2 Q21]** Ball A is dropped from a $45\\text{ m}$ building while Ball B is thrown upward from the ground at $40\\text{ m/s}$ simultaneously. Find their relative velocity as a function of time and when they meet.",
      "a": "Both have the same acceleration $-g$, so $\\vec{a}_{AB} = 0$!\nRelative speed stays constant at **$40\\text{ m/s}$** until either hits the ground.\nTime to meet: $t = \\frac{45}{40} = \\mathbf{1.125\\text{ s}}$.",
      "tags": [
        "ncert-exemplar",
        "problem"
      ]
    },
    {
      "id": "phy-02-047",
      "type": "problem",
      "subtopic": "Uniform Acceleration",
      "q": "A body starts from rest with uniform acceleration, covering displacement $p$ in the first $(n-1)$ seconds and $q$ in the first $n$ seconds. What is the displacement in the $(n^2 - n + 1)$-th second? (JEE Main 2024 pattern)",
      "a": "Since $s(t) = \\frac{1}{2}at^2$, $p = \\frac{a}{2}(n-1)^2$ and $q = \\frac{a}{2}n^2$.\nFor the $k$-th second, $s_k = \\frac{a}{2}(2k - 1)$. Here $2k - 1 = 2n^2 - 2n + 1 = n^2 + (n-1)^2$, so:\n$$s_k = \\frac{a}{2}n^2 + \\frac{a}{2}(n-1)^2 = \\mathbf{p + q}.$$",
      "tags": [
        "problem",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-048",
      "type": "problem",
      "subtopic": "Uniform Acceleration",
      "q": "A particle starting from rest with constant acceleration covers distance $s_1$ in the first $10\\text{ s}$ and $s_2$ in the next $10\\text{ s}$. What is $s_2 / s_1$?",
      "a": "By Galileo's law of odd numbers, displacements in consecutive equal time intervals are in the ratio $1 : 3 : 5 : \\dots$\nTherefore **$s_2 / s_1 = 3$** (i.e., $s_2 = 3s_1$).",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-049",
      "type": "trap",
      "subtopic": "1D Kinematics Basics",
      "q": "Can a particle have **zero velocity** and **non-zero acceleration** simultaneously? Give two JEE examples.",
      "a": "**Yes!**\n1. A ball at the **highest point** of vertical throw: $v = 0$, $a = g$ downward.\n2. A particle at the **extreme position** of SHM: $v = 0$, $|a| = \\omega^2 A$ (maximum).",
      "tags": [
        "trap",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-02-050",
      "type": "problem",
      "subtopic": "Uniform Acceleration",
      "q": "**[NCERT Exemplar Ch. 2 Q24]** A car and a truck ahead of it both travel at $72\\text{ km/h}$ ($20\\text{ m/s}$). Max stopping times are $3\\text{ s}$ (car) and $5\\text{ s}$ (truck). If the truck brakes suddenly and the car driver's reaction time is $0.5\\text{ s}$, find the minimum safe separation.",
      "a": "$a_{\\text{truck}} = -\\frac{20}{5} = -4\\text{ m/s}^2$; $a_{\\text{car}} = -\\frac{20}{3}\\text{ m/s}^2$.\nTruck stops at $s_T = \\frac{20^2}{2(4)} = 50\\text{ m}$ (in $5\\text{ s}$).\nCar travels $20(0.5) = 10\\text{ m}$ during reaction, then stops in $s_{\\text{brake}} = \\frac{20^2}{2(20/3)} = 30\\text{ m}$, total $40\\text{ m}$.\nWait—check relative speed $= 0$ at $t$: $v_C = 20 - \\frac{20}{3}(t-0.5) = 20 - 4t \\implies t = 1.25\\text{ s}$!\nAt $t=1.25\\text{ s}$: $s_C = 10 + 20(0.75) - \\frac{10}{3}(0.75)^2 = 23.125\\text{ m}$; $s_T = 20(1.25) - 2(1.25)^2 = 21.875\\text{ m}$.\nMinimum gap $= 23.125 - 21.875 = \\mathbf{1.25\\text{ m}}$! *(Trap: comparing total stopping distances gives $-10\\text{ m}$, which misses the mid-braking collision!)*",
      "tags": [
        "ncert-exemplar",
        "trap",
        "hard"
      ]
    },
    {
      "id": "phy-02-051",
      "type": "concept",
      "subtopic": "Relative Motion",
      "q": "**[NCERT Exemplar Ch. 2 Q11]** A ball bounces elastically at $1\\text{ m/s}$ between walls $10\\text{ m}$ apart inside a train moving at constant $10\\text{ m/s}$. As seen from the ground, what changes every $10\\text{ s}$ and is the acceleration frame-dependent?",
      "a": "- Ground speeds alternate between $10 + 1 = 11\\text{ m/s}$ and $10 - 1 = 9\\text{ m/s}$ every $10\\text{ s}$ (direction stays forward, **speed** changes every $10\\text{ s}$!).\n- Average speed over any $20\\text{ s}$ interval is fixed at $10\\text{ m/s}$.\n- Since the train is an **inertial frame** (constant velocity), acceleration is **identical** in both frames.",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-052",
      "type": "diagram",
      "subtopic": "Graphs in Kinematics",
      "q": "Summarize the slope, area, and concavity rules for $x$-$t$, $v$-$t$, and $a$-$t$ graphs.",
      "a": "- **$x$-$t$**: slope $= v$; concave up ($\\cup$) $\\implies a > 0$; concave down ($\\cap$) $\\implies a < 0$.\n- **$v$-$t$**: slope $= a$; **signed area** $= \\Delta x$ (displacement); **absolute area** $= \\int |v|\\,dt$ (distance).\n- **$a$-$t$**: signed area $= \\Delta v = v_f - v_i$ (NOT $v_f$ directly!).",
      "diagramSvg": "<svg viewBox=\"0 0 440 160\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"440\" height=\"160\" rx=\"10\" fill=\"#0f172a\"/><text x=\"78\" y=\"20\" fill=\"#38bdf8\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">x–t Graph</text><line x1=\"28\" y1=\"122\" x2=\"128\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"28\" y1=\"122\" x2=\"28\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M28,122 Q72,116 116,40\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><text x=\"78\" y=\"144\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">Slope = v; Concave up: a&gt;0</text><text x=\"220\" y=\"20\" fill=\"#4ade80\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">v–t Graph</text><line x1=\"168\" y1=\"86\" x2=\"272\" y2=\"86\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"168\" y1=\"125\" x2=\"168\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><polygon points=\"168,86 196,46 220,86\" fill=\"#4ade80\" fill-opacity=\"0.3\" stroke=\"#4ade80\" stroke-width=\"2\"/><polygon points=\"220,86 244,118 268,86\" fill=\"#f87171\" fill-opacity=\"0.3\" stroke=\"#f87171\" stroke-width=\"2\"/><text x=\"195\" y=\"76\" fill=\"#4ade80\" font-size=\"9\" text-anchor=\"middle\">+A₁</text><text x=\"244\" y=\"104\" fill=\"#f87171\" font-size=\"9\" text-anchor=\"middle\">−A₂</text><text x=\"220\" y=\"144\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">Dist=|A₁|+|A₂|; Δx=A₁−A₂</text><text x=\"364\" y=\"20\" fill=\"#facc15\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">a–t Graph</text><line x1=\"312\" y1=\"122\" x2=\"416\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"312\" y1=\"122\" x2=\"312\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><rect x=\"312\" y=\"56\" width=\"84\" height=\"66\" fill=\"#facc15\" fill-opacity=\"0.25\" stroke=\"#facc15\" stroke-width=\"2\"/><text x=\"354\" y=\"94\" fill=\"#facc15\" font-size=\"10\" text-anchor=\"middle\">Area = Δv</text><text x=\"364\" y=\"144\" fill=\"#cbd5e1\" font-size=\"9\" text-anchor=\"middle\">v_f − v_i = ∫ a dt</text></svg>",
      "tags": [
        "diagram",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-053",
      "type": "problem",
      "subtopic": "Graphs in Kinematics",
      "q": "**[JEE Main 2026, 5 Apr Shift 2]** A particle's $v$-$t$ graph over $40\\text{ s}$ consists of an upright triangle from $0$ to $20\\text{ s}$ (peak $+5\\text{ m/s}$) and an inverted triangle from $20$ to $40\\text{ s}$ (trough $-5\\text{ m/s}$). Find the total distance and average velocity.",
      "a": "- Area $0\\text{--}20\\text{ s}$: $+\\frac{1}{2}(20)(5) = +50\\text{ m}$.\n- Area $20\\text{--}40\\text{ s}$: $-\\frac{1}{2}(20)(5) = -50\\text{ m}$.\n- **Total distance** $= 50 + 50 = \\mathbf{100\\text{ m}}$.\n- **Displacement** $= 50 - 50 = 0 \\implies$ **Average velocity** $= \\mathbf{0}$.",
      "tags": [
        "pyq",
        "2026"
      ]
    },
    {
      "id": "phy-02-054",
      "type": "problem",
      "subtopic": "Graphs in Kinematics",
      "q": "**[JEE Main 2025, 4 Apr Shift 2]** A piecewise linear $x$-$t$ graph passes through $(0,0), (1,-5), (3,5), (5,5), (6,10), (7,0), (9,0)$. Check: (A) avg velocity $0\\text{--}3\\text{ s}$, (B) avg velocity $3\\text{--}5\\text{ s}$, (C) inst velocity at $t=2\\text{ s}$, (D) avg velocity $0\\text{--}9\\text{ s}$.",
      "a": "- (A) $\\frac{5 - 0}{3} = \\frac{5}{3}\\text{ m/s}$ (not 10).\n- (B) $\\frac{5 - 5}{2} = \\mathbf{0\\text{ m/s}}$.\n- (C) Slope on $[1,3]$: $\\frac{5 - (-5)}{3 - 1} = \\mathbf{5\\text{ m/s}}$.\n- (D) $\\frac{x(9) - x(0)}{9} = \\mathbf{0}$.\n*(Also: avg vel on $[5,7]$ is $-2.5\\text{ m/s} \\neq$ inst slope $-10\\text{ m/s}$ at $t=6.5\\text{ s}$.)*",
      "tags": [
        "pyq",
        "2025"
      ]
    },
    {
      "id": "phy-02-055",
      "type": "problem",
      "subtopic": "Graphs in Kinematics",
      "q": "**[JEE Main 2025, 3 Apr Shift 1]** Which of the following 1D motion graphs are physically **impossible**?\n(A) Linear phase–time graph, (B) Closed ellipse in $v$-$x$ plane, (C) Closed circle in $v$-$t$ plane, (D) Non-decreasing total distance–time graph.",
      "a": "**(C) is impossible!** A closed circle in a $v$-$t$ graph assigns **two different velocities at the same instant of time**.\n- (A) Linear $\\phi = \\omega t + \\phi_0$ (SHM) — possible.\n- (B) Closed ellipse $v^2/(\\omega A)^2 + x^2/A^2 = 1$ (SHM) — possible.\n- (D) Total distance never decreases with time — possible.",
      "tags": [
        "pyq",
        "2025",
        "trap"
      ]
    },
    {
      "id": "phy-02-056",
      "type": "trap",
      "subtopic": "Graphs in Kinematics",
      "q": "List 4 telltale features of a **physically impossible** 1D kinematic graph.",
      "a": "1. **Vertical line** in $x$-$t$ or $v$-$t$ (infinite velocity/acceleration) or **closed loop** in $x$-$t$ / $v$-$t$ (two values at one $t$).\n2. **Decreasing** total distance–time graph (path length can never decrease).\n3. **Negative** speed–time graph (speed $\\ge 0$ always).\n4. **Sharp corner** in $x$-$t$ implies sudden jump in velocity (infinite impulse/acceleration).",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-057",
      "type": "concept",
      "subtopic": "Graphs in Kinematics",
      "q": "**[NCERT Exemplar Ch. 2 Q1]** For an $x$-$t$ graph over $(0, T)$, when can the average velocity vanish for some suitably chosen $T > 0$?",
      "a": "Whenever a **horizontal line** through the initial point $(0, x_0)$ intersects the $x$-$t$ curve again at some $t = T > 0$ (meaning $x(T) = x(0)$, so net displacement $\\Delta x = 0$). This requires the curve to have a turning point (slope changes sign).",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-058",
      "type": "problem",
      "subtopic": "Graphs in Kinematics",
      "q": "**[NCERT Exemplar Ch. 2 Q22]** The $v$-$x$ graph of a particle is a straight line with negative slope: $v = v_0 - \\frac{v_0}{x_0} x$ from $x=0$ to $x=x_0$. What is the shape of its $a$-$x$ graph?",
      "a": "Let $m = -\\frac{v_0}{x_0} < 0$. Then $v = v_0 + mx$, and:\n$$a = v\\frac{dv}{dx} = (v_0 + mx)m = m v_0 + m^2 x.$$\nSince $m v_0 < 0$ and $m^2 > 0$, the $a$-$x$ graph is a **straight line with positive slope** starting at negative $a = -v_0^2/x_0$ (at $x=0$) and rising linearly to $a = 0$ at $x = x_0$!",
      "tags": [
        "ncert-exemplar",
        "pyq",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-059",
      "type": "concept",
      "subtopic": "Graphs in Kinematics",
      "q": "What does the **area under an $a$-$x$ graph** represent?",
      "a": "Since $a\\,dx = v\\,dv$, integrating gives:\n$$\\int_{x_1}^{x_2} a\\,dx = \\mathbf{\\frac{v_2^2 - v_1^2}{2}} = \\frac{\\Delta K}{m}.$$\n*(Never confuse this with $\\Delta v$, which is the area under the $a$-$t$ graph!)*",
      "tags": [
        "formula",
        "trap"
      ]
    },
    {
      "id": "phy-02-060",
      "type": "problem",
      "subtopic": "Graphs in Kinematics",
      "q": "A particle starts from rest at $x=0$ with an $a$-$x$ graph that is a triangle of base $x = 10\\text{ m}$ and height $a = 4\\text{ m/s}^2$. Find its speed at $x = 10\\text{ m}$.",
      "a": "Area under $a$-$x$ graph $= \\frac{1}{2}(10)(4) = 20\\text{ m}^2/\\text{s}^2$.\n$$\\frac{v^2 - 0}{2} = 20 \\implies v^2 = 40 \\implies \\mathbf{v = 2\\sqrt{10}\\text{ m/s}}.$$",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-061",
      "type": "concept",
      "subtopic": "Graphs in Kinematics",
      "q": "A ball is dropped from height $h$ and bounces elastically off the floor repeatedly. Describe its $v$-$t$ and $a$-$t$ graphs (taking upward as positive).",
      "a": "- **$v$-$t$ graph**: parallel straight line segments of slope $-g$! Starts at $(0,0)$, drops to $-\\sqrt{2gh}$, jumps vertically to $+\\sqrt{2gh}$ at bounce, then slopes down linearly at $-g$ again.\n- **$a$-$t$ graph**: flat line at $a = -g$ with sharp upward **impulsive spikes** at each bounce instant.",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-062",
      "type": "concept",
      "subtopic": "Graphs in Kinematics",
      "q": "**[NCERT Exemplar Ch. 2 Q12]** On an $x$-$t$ graph, what happens at an **inflection point** (where curvature changes from concave up to concave down)?",
      "a": "At an inflection point, $\\frac{d^2 x}{dt^2} = 0 \\implies$ **instantaneous acceleration $a = 0$** (and instantaneous velocity reaches a local extremum, NOT necessarily zero!).",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-063",
      "type": "problem",
      "subtopic": "Graphs in Kinematics",
      "q": "A particle starts from rest ($u=0$) and its $a$-$t$ graph is $a = +4\\text{ m/s}^2$ for $0\\text{--}5\\text{ s}$ and $a = -2\\text{ m/s}^2$ for $5\\text{--}15\\text{ s}$. Find its velocity at $t = 15\\text{ s}$ and total displacement.",
      "a": "- $v(5) = 0 + 4(5) = 20\\text{ m/s}$.\n- $v(15) = 20 + (-2)(10) = \\mathbf{0\\text{ m/s}}$.\n- $v$-$t$ graph is a triangle of base $15\\text{ s}$ and height $20\\text{ m/s}$ $\\implies$ Displacement $= \\frac{1}{2}(15)(20) = \\mathbf{150\\text{ m}}$.",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-064",
      "type": "formula",
      "subtopic": "Projectile Motion",
      "q": "Write the 4 master formulas for ground-to-ground projectile motion launched at speed $u$ and angle $\\theta$ to the horizontal.",
      "a": "- **Time of flight:** $T = \\dfrac{2u\\sin\\theta}{g}$\n- **Maximum height:** $H = \\dfrac{u^2\\sin^2\\theta}{2g}$\n- **Horizontal range:** $R = \\dfrac{u^2\\sin 2\\theta}{g}$\n- **Equation of trajectory:** $y = x\\tan\\theta - \\dfrac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\dfrac{x}{R}\\right)$.",
      "tags": [
        "formula",
        "core",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-065",
      "type": "diagram",
      "subtopic": "Projectile Motion",
      "q": "Explain the **complementary angles** ($\\theta$ and $90^\\circ - \\theta$) identities for projectiles launched with the same speed $u$.",
      "a": "Both angles give the **same horizontal range $R$**, and satisfy:\n- $R = \\mathbf{\\frac{1}{2} g T_1 T_2}$\n- $R = \\mathbf{4\\sqrt{H_1 H_2}}$\n- $H_1 + H_2 = \\dfrac{u^2}{2g} = \\dfrac{R_{\\max}}{2}$\n- $\\dfrac{T_1}{T_2} = \\tan\\theta$, $\\;\\dfrac{H_1}{H_2} = \\tan^2\\theta$.",
      "diagramSvg": "<svg viewBox=\"0 0 360 165\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"165\" rx=\"10\" fill=\"#0f172a\"/><line x1=\"25\" y1=\"135\" x2=\"340\" y2=\"135\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"135\" x2=\"25\" y2=\"20\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M25,135 Q180,5 335,135\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><path d=\"M25,135 Q150,-5 275,135\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M25,135 Q150,75 275,135\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><circle cx=\"275\" cy=\"135\" r=\"4\" fill=\"#4ade80\"/><text x=\"275\" y=\"152\" fill=\"#4ade80\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">Same R = ½ g T₁T₂</text><text x=\"150\" y=\"48\" fill=\"#38bdf8\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">θ (e.g. 60°): High H₁, Long T₁</text><text x=\"150\" y=\"102\" fill=\"#f59e0b\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">90°−θ (30°): Low H₂, Short T₂</text><text x=\"310\" y=\"65\" fill=\"#94a3b8\" font-size=\"9\" text-anchor=\"middle\">45° (R_max)</text></svg>",
      "tags": [
        "diagram",
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-066",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2026, 8 Apr Shift 2]** Two identical bodies projected with the same speed at two different angles cover the same horizontal range $R$. If their times of flight are $5\\text{ s}$ and $10\\text{ s}$, find $R$ ($g = 10\\text{ m/s}^2$).",
      "a": "Same $u$ and same $R$ $\\implies$ complementary angles $\\theta$ and $90^\\circ - \\theta$.\n$$R = \\frac{1}{2} g T_1 T_2 = \\frac{1}{2}(10)(5)(10) = \\mathbf{250\\text{ m}}.$$",
      "tags": [
        "pyq",
        "2026",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-067",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2026, 4 Apr Shift 2]** A gun mounted on the ground fires bullets in all directions with the same speed $u$. If the farthest distance reached is $6.4\\text{ m}$, find $u$ ($g = 10\\text{ m/s}^2$).",
      "a": "Maximum horizontal range (at $45^\\circ$) is $R_{\\max} = \\dfrac{u^2}{g}$:\n$$u^2 = 6.4 \\times 10 = 64 \\implies \\mathbf{u = 8\\text{ m/s}}.$$\n*(Bonus: total area covered on ground $= \\pi R_{\\max}^2 = \\pi u^4/g^2$.)*",
      "tags": [
        "pyq",
        "2026",
        "numerical"
      ]
    },
    {
      "id": "phy-02-068",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2026, 4 Apr Shift 2]** The coordinates of a projectile are $x = 24t$ and $y = 43.6t - 4.9t^2$. Find the angle made by the velocity vector with the horizontal at $t = 2\\text{ s}$.",
      "a": "$v_x = \\frac{dx}{dt} = 24\\text{ m/s}$ (constant).\n$v_y = \\frac{dy}{dt} = 43.6 - 9.8t$. At $t = 2\\text{ s}$: $v_y = 43.6 - 19.6 = 24\\text{ m/s}$.\n$$\\tan\\theta = \\frac{v_y}{v_x} = \\frac{24}{24} = 1 \\implies \\mathbf{\\theta = 45^\\circ}.$$",
      "tags": [
        "pyq",
        "2026"
      ]
    },
    {
      "id": "phy-02-069",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2026, 4 Apr Shift 1]** Two projectiles are launched with the same initial speed at $15^\\circ$ and $30^\\circ$ to the horizontal. If the ratio of their ranges is $1 : x$, find $x$.",
      "a": "Since $R \\propto \\sin 2\\theta$:\n$$\\frac{R_{15}}{R_{30}} = \\frac{\\sin 30^\\circ}{\\sin 60^\\circ} = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}} \\implies \\mathbf{x = \\sqrt{3}}.$$",
      "tags": [
        "pyq",
        "2026"
      ]
    },
    {
      "id": "phy-02-070",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2025, 8 Apr Shift 2]** Two balls with the same initial speed are projected at different angles such that $H_1 = 8H_2$. Find the ratio of their times of flight $T_1 : T_2$.",
      "a": "Both $H = \\frac{u^2\\sin^2\\theta}{2g}$ and $T = \\frac{2u\\sin\\theta}{g}$ depend on $u\\sin\\theta$, giving the universal link **$H = \\frac{1}{8}gT^2 \\implies T \\propto \\sqrt{H}$**.\n$$\\frac{T_1}{T_2} = \\sqrt{\\frac{H_1}{H_2}} = \\sqrt{8} = \\mathbf{2\\sqrt{2} : 1}.$$",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-071",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2025, 7 Apr Shift 2]** A helicopter flying horizontally at $360\\text{ km/h}$ at altitude $2\\text{ km}$ drops an object that hits the ground at $O$ after $20\\text{ s}$. Find the displacement of $O$ from the release point ($g = 10\\text{ m/s}^2$).",
      "a": "Horizontal speed $u = 360 \\times \\frac{5}{18} = 100\\text{ m/s}$.\nHorizontal distance $x = 100 \\times 20 = 2000\\text{ m} = 2\\text{ km}$.\nVertical drop $y = 2\\text{ km}$.\n$$|\\Delta\\vec{r}| = \\sqrt{2^2 + 2^2} = \\mathbf{2\\sqrt{2}\\text{ km}}.$$",
      "tags": [
        "pyq",
        "2025"
      ]
    },
    {
      "id": "phy-02-072",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2025, 7 Apr Shift 1]** Two projectiles are fired with the same speed at angles $(45^\\circ + \\alpha)$ and $(45^\\circ - \\alpha)$ with the horizontal. Find the ratio of their times of flight $T_1 / T_2$.",
      "a": "$$\\frac{T_1}{T_2} = \\frac{\\sin(45^\\circ + \\alpha)}{\\sin(45^\\circ - \\alpha)} = \\frac{\\cos\\alpha + \\sin\\alpha}{\\cos\\alpha - \\sin\\alpha} = \\mathbf{\\frac{1 + \\tan\\alpha}{1 - \\tan\\alpha}}.$$",
      "tags": [
        "pyq",
        "2025"
      ]
    },
    {
      "id": "phy-02-073",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2025, 3 Apr Shift 2]** A projectile has horizontal range $R = 3H$. If $R = \\frac{n u^2}{25 g}$, find $n$.",
      "a": "Use the golden relation **$\\tan\\theta = \\dfrac{4H}{R}$**:\nHere $R = 3H \\implies \\tan\\theta = \\frac{4}{3} \\implies \\sin\\theta = \\frac{4}{5},\\; \\cos\\theta = \\frac{3}{5}$.\n$$R = \\frac{2u^2\\sin\\theta\\cos\\theta}{g} = \\frac{2u^2(4/5)(3/5)}{g} = \\frac{24 u^2}{25 g} \\implies \\mathbf{n = 24}.$$",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-074",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2025, 3 Apr Shift 1]** If projection angle $\\phi$ is measured from the **vertical**, write $h_m(\\phi)$ and describe its graph from $\\phi = 0$ to $90^\\circ$.",
      "a": "Vertical velocity component is $u\\cos\\phi$, so:\n$$h_m(\\phi) = \\mathbf{\\frac{u^2\\cos^2\\phi}{2g}}.$$\nAt $\\phi = 0$ (straight up), $h_m$ is maximum with **zero slope** (flat top), decreasing smoothly to $0$ at $\\phi = 90^\\circ$.",
      "tags": [
        "pyq",
        "2025",
        "trap"
      ]
    },
    {
      "id": "phy-02-075",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[JEE Main 2025, 23 Jan Shift 2]** A ball with initial kinetic energy $K$ is projected at $60^\\circ$ to the horizontal. What is its kinetic energy at the highest point?",
      "a": "At the highest point, $v_y = 0$ and $v_x = u\\cos 60^\\circ = \\frac{u}{2}$.\n$$K_{\\text{top}} = K\\cos^2\\theta = K\\left(\\frac{1}{2}\\right)^2 = \\mathbf{\\frac{K}{4}}.$$",
      "tags": [
        "pyq",
        "2025"
      ]
    },
    {
      "id": "phy-02-076",
      "type": "formula",
      "subtopic": "Projectile Motion",
      "q": "State the exact relationship between $R$, $H$, and $\\theta$, and the angle at which $R = H$.",
      "a": "$$\\mathbf{\\tan\\theta = \\frac{4H}{R}} \\iff R\\tan\\theta = 4H.$$\n- $R = H \\implies \\tan\\theta = 4 \\implies \\theta = \\tan^{-1}(4) \\approx 76^\\circ$.\n- $R = R_{\\max}$ ($\\theta = 45^\\circ$) $\\implies R = 4H$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-077",
      "type": "formula",
      "subtopic": "Projectile Motion",
      "q": "What is the **radius of curvature** $\\rho$ of a projectile's trajectory at (a) an arbitrary point where velocity $v$ makes angle $\\alpha$ with horizontal, and (b) the highest point?",
      "a": "Normal acceleration is $a_n = g\\cos\\alpha = \\dfrac{v^2}{\\rho}$, so:\n- General point: $\\mathbf{\\rho = \\dfrac{v^2}{g\\cos\\alpha} = \\dfrac{u^2\\cos^2\\theta}{g\\cos^3\\alpha}}$.\n- Highest point ($\\alpha = 0, v = u\\cos\\theta$): $\\mathbf{\\rho_{\\min} = \\dfrac{u^2\\cos^2\\theta}{g}}$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-078",
      "type": "formula",
      "subtopic": "Projectile Motion",
      "q": "For a projectile launched at $(u, \\theta)$, at what time $t$ does its velocity vector become **perpendicular** to its initial velocity vector $\\vec{u}$?",
      "a": "$\\vec{u}\\cdot\\vec{v} = 0 \\implies u^2\\cos^2\\theta + u\\sin\\theta(u\\sin\\theta - gt) = 0 \\implies u^2 - u g t\\sin\\theta = 0$:\n$$\\mathbf{t = \\frac{u}{g\\sin\\theta}}.$$\n*(Exists on a level ground flight only if $t \\le T = \\frac{2u\\sin\\theta}{g} \\iff \\sin^2\\theta \\ge \\frac{1}{2} \\iff \\theta \\ge 45^\\circ$!)*",
      "tags": [
        "formula",
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-079",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q5]** The horizontal range of a projectile fired at $15^\\circ$ is $50\\text{ m}$. Find its range when fired with the same speed at $45^\\circ$.",
      "a": "$R_{15} = \\frac{u^2\\sin 30^\\circ}{g} = \\frac{u^2}{2g} = 50\\text{ m}$.\nAt $45^\\circ$: $R_{45} = \\frac{u^2\\sin 90^\\circ}{g} = \\frac{u^2}{g} = \\mathbf{100\\text{ m}}$.",
      "tags": [
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-02-080",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[NCERT Exemplar Ch. 2 Q20]** A man runs horizontally at $9\\text{ m/s}$ off a rooftop to land on the next building $10\\text{ m}$ away horizontally and $9\\text{ m}$ lower. Does he make it ($g = 10\\text{ m/s}^2$)?",
      "a": "Time to fall $9\\text{ m}$: $t = \\sqrt{\\frac{2(9)}{10}} = \\sqrt{1.8} \\approx 1.34\\text{ s}$.\nHorizontal reach: $R = 9 \\times 1.34 \\approx \\mathbf{12.07\\text{ m} > 10\\text{ m}}$ $\\implies$ **Yes, he lands safely.**",
      "tags": [
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-02-081",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q24]** A fighter plane flies horizontally at altitude $1.5\\text{ km}$ with speed $720\\text{ km/h}$ ($200\\text{ m/s}$). At what angle of sight $\\theta$ (below horizontal) should the pilot release a bomb to hit a ground target ($g = 10\\text{ m/s}^2$)?",
      "a": "Time of fall $t = \\sqrt{\\frac{2(1500)}{10}} = \\sqrt{300} = 10\\sqrt{3}\\text{ s}$.\nHorizontal distance ahead $x = 200 \\times 10\\sqrt{3} = 2000\\sqrt{3}\\text{ m}$.\n$$\\tan\\theta = \\frac{h}{x} = \\frac{1500}{2000\\sqrt{3}} = \\frac{\\sqrt{3}}{4} \\implies \\mathbf{\\theta = \\tan^{-1}\\!\\left(\\frac{\\sqrt{3}}{4}\\right) \\approx 23.4^\\circ}.$$",
      "tags": [
        "ncert-exemplar",
        "problem"
      ]
    },
    {
      "id": "phy-02-082",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q22]** A boy on the ground throws a ball at $10\\text{ m/s}$ at $60^\\circ$ to the horizontal along a road. A passing car moves in the same direction at $18\\text{ km/h}$ ($5\\text{ m/s}$). What path does a passenger in the car see?",
      "a": "Horizontal component of ball's velocity $= 10\\cos 60^\\circ = 5\\text{ m/s} = v_{\\text{car}}$.\nRelative horizontal velocity $= 0$ $\\implies$ the passenger sees **purely vertical straight-line motion** (up and down)!",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-083",
      "type": "concept",
      "subtopic": "Projectile Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q23]** How does **air resistance** change the trajectory of a projectile compared to the ideal vacuum parabola?",
      "a": "Air drag continuously reduces both total energy and $v_x$, so:\n1. Maximum height $H$ and range $R$ both **decrease**.\n2. The trajectory becomes **asymmetric**, with the **descending branch steeper than the ascending branch**.",
      "tags": [
        "ncert-exemplar",
        "concept"
      ]
    },
    {
      "id": "phy-02-084",
      "type": "formula",
      "subtopic": "Projectile Motion",
      "q": "For a projectile fired from a tower of height $H$ at speed $u$ and angle $\\theta$ above horizontal, what is the **maximum possible horizontal range** on the ground and the optimal launch angle?",
      "a": "- **Max range:** $R_{\\max} = \\dfrac{u}{g}\\sqrt{u^2 + 2gH}$\n- **Optimal angle:** $\\tan\\theta_{\\text{opt}} = \\dfrac{u}{\\sqrt{u^2 + 2gH}}$ (always **$< 45^\\circ$**, approaching $45^\\circ$ as $H \\to 0$!).",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-085",
      "type": "diagram",
      "subtopic": "Inclined Plane Projectile",
      "q": "Summarize the formulas for a projectile fired **up an inclined plane** of angle $\\alpha$ at launch angle $\\beta$ to the incline (so $\\theta = \\alpha + \\beta$ to horizontal).",
      "a": "Resolve along ($x$) and perpendicular ($y$) to the incline ($a_x = -g\\sin\\alpha$, $a_y = -g\\cos\\alpha$):\n- **Time of flight:** $T = \\dfrac{2u\\sin\\beta}{g\\cos\\alpha}$\n- **Range up incline:** $R = \\dfrac{u^2}{g\\cos^2\\alpha}[\\sin(2\\beta + \\alpha) - \\sin\\alpha]$\n- **Max range up incline:** $R_{\\max} = \\dfrac{u^2}{g(1 + \\sin\\alpha)}$ at $\\beta = \\dfrac{\\pi}{4} - \\dfrac{\\alpha}{2}$.",
      "diagramSvg": "<svg viewBox=\"0 0 360 165\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"165\" rx=\"10\" fill=\"#0f172a\"/><line x1=\"30\" y1=\"135\" x2=\"330\" y2=\"135\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"135\" x2=\"310\" y2=\"45\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><path d=\"M30,135 Q130,15 248,65\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><line x1=\"285\" y1=\"20\" x2=\"285\" y2=\"52\" stroke=\"#f87171\" stroke-width=\"2\"/><text x=\"295\" y=\"40\" fill=\"#f87171\" font-size=\"10\" font-weight=\"bold\">g</text><text x=\"75\" y=\"130\" fill=\"#38bdf8\" font-size=\"10\">α</text><text x=\"68\" y=\"106\" fill=\"#f59e0b\" font-size=\"10\">β</text><text x=\"180\" y=\"152\" fill=\"#cbd5e1\" font-size=\"10\" text-anchor=\"middle\">a_x = −g sinα, a_y = −g cosα | R_max = u²/[g(1+sinα)]</text></svg>",
      "tags": [
        "diagram",
        "formula",
        "ncert-exemplar"
      ]
    },
    {
      "id": "phy-02-086",
      "type": "formula",
      "subtopic": "Inclined Plane Projectile",
      "q": "How do the inclined plane projectile formulas change when projecting **down** an incline of angle $\\alpha$ (at angle $\\beta$ above the incline)?",
      "a": "Simply replace $\\alpha \\to -\\alpha$:\n- $T = \\dfrac{2u\\sin\\beta}{g\\cos\\alpha}$ (unchanged!)\n- $R = \\dfrac{u^2}{g\\cos^2\\alpha}[\\sin(2\\beta - \\alpha) + \\sin\\alpha]$\n- **Max range down incline:** $R_{\\max} = \\dfrac{u^2}{g(1 - \\sin\\alpha)}$ at $\\beta = \\dfrac{\\pi}{4} + \\dfrac{\\alpha}{2}$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-087",
      "type": "problem",
      "subtopic": "Inclined Plane Projectile",
      "q": "**[NCERT Exemplar Ch. 3 Q32]** A particle falls vertically and strikes an inclined plane (angle $\\theta$) elastically with speed $v_0$. Find the distance along the plane to the second impact.",
      "a": "After elastic rebound, the ball leaves at angle $\\beta = 90^\\circ - 2\\theta$ above the downward incline? Check carefully: normal is at $\\theta$ from vertical, so reflected ray makes angle $\\theta$ on the other side of normal $\\implies$ angle with downward incline is $90^\\circ - \\theta$!\n- $v_y = v_0\\cos\\theta$, $v_x = v_0\\sin\\theta$ (down incline).\n- $T = \\frac{2 v_0\\cos\\theta}{g\\cos\\theta} = \\frac{2v_0}{g}$.\n- $R = (v_0\\sin\\theta)T + \\frac{1}{2}(g\\sin\\theta)T^2 = \\frac{2v_0^2\\sin\\theta}{g} + \\frac{2v_0^2\\sin\\theta}{g} = \\mathbf{\\frac{4v_0^2\\sin\\theta}{g}}$.",
      "tags": [
        "ncert-exemplar",
        "problem"
      ]
    },
    {
      "id": "phy-02-088",
      "type": "formula",
      "subtopic": "Inclined Plane Projectile",
      "q": "What is the **condition for a projectile to strike an inclined plane perpendicularly** (at $90^\\circ$ to the incline)?",
      "a": "At impact ($t = T = \\frac{2u\\sin\\beta}{g\\cos\\alpha}$), velocity parallel to the incline must vanish: $v_x = u\\cos\\beta - g\\sin\\alpha \\cdot T = 0$:\n$$\\mathbf{\\cot\\beta = 2\\tan\\alpha} \\quad (\\text{or } \\tan\\beta = \\frac{1}{2}\\cot\\alpha).$$",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-089",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "A projectile's trajectory is $y = \\sqrt{3}\\,x - \\frac{1}{2}g x^2$. Find its launch angle $\\theta$, launch speed $u$, and horizontal range $R$.",
      "a": "Compare with $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$:\n- $\\tan\\theta = \\sqrt{3} \\implies \\mathbf{\\theta = 60^\\circ}$ ($\\cos\\theta = 1/2$).\n- $u^2\\cos^2\\theta = 1 \\implies u^2(1/4) = 1 \\implies \\mathbf{u = 2\\text{ m/s}}$.\n- $R = \\frac{u^2\\sin 120^\\circ}{g} = \\mathbf{\\frac{2\\sqrt{3}}{g}}$.",
      "tags": [
        "problem",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-090",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "A projectile clears a wall of height $h$ at distance $a$ and lands at distance $b$ beyond the wall (total range $R = a + b$). Express $\\tan\\theta$ in terms of $h, a, b$.",
      "a": "Use the factored trajectory equation $y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$:\n$$h = a\\tan\\theta\\left(1 - \\frac{a}{a+b}\\right) = \\frac{ab}{a+b}\\tan\\theta \\implies \\mathbf{\\tan\\theta = \\frac{h(a + b)}{ab}}.$$",
      "tags": [
        "problem",
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-091",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "Two particles are projected simultaneously from two points in the same vertical plane. What is the **trajectory of particle 2 as seen by particle 1**?",
      "a": "Both share the exact same acceleration $\\vec{g}$, so $\\vec{a}_{21} = \\vec{g} - \\vec{g} = \\vec{0}$.\nThus $\\vec{v}_{21} = \\vec{u}_2 - \\vec{u}_1 = \\text{constant}$, meaning the relative path is always a **straight line** (and they collide iff $\\vec{v}_{21}$ points along the initial line joining them!).",
      "tags": [
        "concept",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-092",
      "type": "formula",
      "subtopic": "Relative Motion",
      "q": "Write the vector relation for relative velocity $\\vec{v}_{AB}$ and relative acceleration $\\vec{a}_{AB}$.",
      "a": "$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$ (velocity of $A$ as observed from $B$).\n$\\vec{a}_{AB} = \\vec{a}_A - \\vec{a}_B$.\nIn ground-river problems: $\\vec{v}_{b,g} = \\vec{v}_{b,r} + \\vec{v}_{r,g}$.",
      "tags": [
        "formula",
        "core"
      ]
    },
    {
      "id": "phy-02-093",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[JEE Main 2026, 4 Apr Shift 2]** Car A ($100\\text{ km/h}$) moves ahead of Car B ($80\\text{ km/h}$) in the same direction. A person in B throws a stone at speed $v$ (relative to B) so it hits A at $5\\text{ m/s}$ relative to A. Find $v$ in $\\text{km/h}$.",
      "a": "Convert $5\\text{ m/s} = 5 \\times \\frac{18}{5} = 18\\text{ km/h}$.\nStone's ground speed $= 80 + v$.\nSpeed relative to A: $(80 + v) - 100 = 18 \\implies \\mathbf{v = 38\\text{ km/h}}$.",
      "tags": [
        "pyq",
        "2026"
      ]
    },
    {
      "id": "phy-02-094",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[JEE Main 2025, 2 Apr Shift 1]** A river flows W→E at $9\\text{ km/h}$. A boat ($v_{\\max} = 27\\text{ km/h}$ in still water) crosses in $30\\text{ s}$ while headed at $150^\\circ$ to the river flow. Find the river width.",
      "a": "Only the velocity component **perpendicular** to the banks crosses the river:\n$$v_\\perp = 27\\sin 150^\\circ = 13.5\\text{ km/h} = 13.5 \\times \\frac{5}{18} = 3.75\\text{ m/s}.$$\n$$\\text{Width } d = v_\\perp \\times t = 3.75 \\times 30 = \\mathbf{112.5\\text{ m}}.$$",
      "tags": [
        "pyq",
        "2025",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-095",
      "type": "diagram",
      "subtopic": "Relative Motion",
      "q": "Compare **Shortest Time** vs. **Shortest Path** for a boat ($v_b$ in still water) crossing a river of width $d$ flowing at $v_r$.",
      "a": "1. **Shortest Time**: Aim strictly **perpendicular** to bank ($\\theta = 0^\\circ$ from normal). $t_{\\min} = \\frac{d}{v_b}$, Drift $= v_r \\frac{d}{v_b}$.\n2. **Shortest Path (Zero Drift, requires $v_b > v_r$)**: Aim upstream at $\\sin\\theta = \\frac{v_r}{v_b}$ from normal. $t = \\frac{d}{\\sqrt{v_b^2 - v_r^2}}$.\n3. **If $v_b < v_r$**: Zero drift is impossible! **Minimum drift** occurs at $\\sin\\theta = \\frac{v_b}{v_r}$ upstream (note flipped ratio!), giving $x_{\\min} = d\\frac{\\sqrt{v_r^2 - v_b^2}}{v_b}$.",
      "diagramSvg": "<svg viewBox=\"0 0 360 165\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"360\" height=\"165\" rx=\"10\" fill=\"#0f172a\"/><line x1=\"15\" y1=\"35\" x2=\"345\" y2=\"35\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"15\" y1=\"130\" x2=\"345\" y2=\"130\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"15\" y=\"36\" width=\"330\" height=\"93\" fill=\"#0ea5e9\" fill-opacity=\"0.12\"/><text x=\"90\" y=\"24\" fill=\"#4ade80\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Shortest Time (t = d/v_b)</text><line x1=\"60\" y1=\"130\" x2=\"60\" y2=\"38\" stroke=\"#4ade80\" stroke-width=\"2.2\" stroke-dasharray=\"4,3\"/><line x1=\"60\" y1=\"130\" x2=\"120\" y2=\"38\" stroke=\"#facc15\" stroke-width=\"2.5\"/><text x=\"48\" y=\"88\" fill=\"#4ade80\" font-size=\"9.5\" text-anchor=\"end\">v_b</text><text x=\"90\" y=\"48\" fill=\"#f87171\" font-size=\"9.5\" text-anchor=\"middle\">Drift = v_r(d/v_b)</text><text x=\"265\" y=\"24\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Shortest Path (v_b &gt; v_r)</text><line x1=\"265\" y1=\"130\" x2=\"265\" y2=\"38\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><line x1=\"265\" y1=\"130\" x2=\"220\" y2=\"55\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><text x=\"218\" y=\"95\" fill=\"#38bdf8\" font-size=\"9.5\" text-anchor=\"end\">v_b (sinθ=v_r/v_b)</text><text x=\"272\" y=\"88\" fill=\"#f59e0b\" font-size=\"9.5\">√(v_b²−v_r²)</text><text x=\"180\" y=\"150\" fill=\"#cbd5e1\" font-size=\"10\" text-anchor=\"middle\">River flow v_r → (West to East)</text></svg>",
      "tags": [
        "diagram",
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-096",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q34]** A river flows east at $3\\text{ m/s}$. A swimmer swims at $4\\text{ m/s}$ in still water. Find: (a) resultant velocity if aiming due north, (b) heading and resultant speed to land directly opposite, (c) which takes less time?",
      "a": "(a) Aiming north: $v = \\sqrt{4^2 + 3^2} = \\mathbf{5\\text{ m/s}}$ at $\\tan^{-1}(3/4) \\approx 37^\\circ$ east of north.\n(b) Directly opposite: aim at $\\sin\\theta = \\frac{3}{4}$ west of north ($\\approx 48.6^\\circ$ W of N); resultant speed $= \\sqrt{4^2 - 3^2} = \\mathbf{\\sqrt{7}\\text{ m/s}}$.\n(c) **Case (a)** takes shorter time ($d/4 < d/\\sqrt{7}$).",
      "tags": [
        "ncert-exemplar",
        "problem"
      ]
    },
    {
      "id": "phy-02-097",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q33]** A girl cycling north at $5\\text{ m/s}$ observes rain falling vertically. When she increases speed to $10\\text{ m/s}$, rain appears to hit her at $45^\\circ$ to the vertical. Find the true speed and direction of the rain.",
      "a": "Let $\\vec{v}_r = v_x\\hat{i} - v_y\\hat{j}$ (north $+x$, up $+y$).\n- At $v_b = 5$: horizontal relative speed $v_x - 5 = 0 \\implies v_x = 5\\text{ m/s}$.\n- At $v_b = 10$: $\\tan 45^\\circ = \\frac{|v_x - 10|}{v_y} = \\frac{5}{v_y} = 1 \\implies v_y = 5\\text{ m/s}$.\n- True speed $= \\sqrt{5^2 + 5^2} = \\mathbf{5\\sqrt{2}\\text{ m/s}}$ at **$45^\\circ$ to the vertical** (slanted toward north).",
      "tags": [
        "ncert-exemplar",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-098",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[NCERT Exemplar Ch. 2 Q6]** A girl walks up a stationary escalator in time $t_1$; standing still on the moving escalator takes time $t_2$. How long does it take her to walk up the moving escalator?",
      "a": "Let escalator length be $L$. $v_{\\text{girl}} = L/t_1$, $v_{\\text{esc}} = L/t_2$.\nCombined speed $= L\\left(\\frac{1}{t_1} + \\frac{1}{t_2}\\right) \\implies \\mathbf{t = \\frac{t_1 t_2}{t_1 + t_2}}$.\n*(Walking against the moving escalator takes $\\frac{t_1 t_2}{|t_2 - t_1|}$.)*",
      "tags": [
        "ncert-exemplar",
        "formula"
      ]
    },
    {
      "id": "phy-02-099",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[NCERT Exemplar Ch. 2 Q19]** Two cars $36\\text{ km}$ apart approach each other at $18\\text{ km/h}$ and $27\\text{ km/h}$. A bird flies to and fro between them at $36\\text{ km/h}$ until they meet. Find the total distance flown by the bird.",
      "a": "Time until cars meet: $t = \\dfrac{36}{18 + 27} = \\dfrac{36}{45} = 0.8\\text{ h}$.\nTotal distance flown by bird $= 36 \\times 0.8 = \\mathbf{28.8\\text{ km}}$.",
      "tags": [
        "ncert-exemplar",
        "classic"
      ]
    },
    {
      "id": "phy-02-100",
      "type": "formula",
      "subtopic": "Relative Motion",
      "q": "How do you find the **distance of closest approach** $d_{\\min}$ and time $t_{\\min}$ between two particles moving with constant velocities $\\vec{v}_1, \\vec{v}_2$ from initial positions $\\vec{r}_1, \\vec{r}_2$?",
      "a": "Switch to the frame of particle 1: $\\vec{r}_{21,0} = \\vec{r}_2 - \\vec{r}_1$, $\\vec{v}_{21} = \\vec{v}_2 - \\vec{v}_1$.\n- **Time of closest approach:** $t_{\\min} = \\mathbf{-\\dfrac{\\vec{r}_{21,0} \\cdot \\vec{v}_{21}}{|\\vec{v}_{21}|^2}}$ (if $> 0$; else $t_{\\min} = 0$).\n- **Closest distance:** $d_{\\min} = \\mathbf{\\dfrac{|\\vec{r}_{21,0} \\times \\vec{v}_{21}|}{|\\vec{v}_{21}|}} = |\\vec{r}_{21,0} + \\vec{v}_{21}t_{\\min}|$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-101",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "Ship A is $10\\text{ km}$ due west of Ship B. Ship A sails north at $30\\text{ km/h}$ and Ship B sails west at $40\\text{ km/h}$. Find their shortest distance of approach and when it occurs.",
      "a": "In frame of B: $\\vec{r}_{AB,0} = (-10, 0)\\text{ km}$, $\\vec{v}_{AB} = (40, 30)\\text{ km/h}$ ($|\\vec{v}_{AB}| = 50\\text{ km/h}$).\n- $d_{\\min} = \\frac{|(-10)(30) - 0|}{50} = \\mathbf{6\\text{ km}}$.\n- $t_{\\min} = -\\frac{(-10)(40)}{50^2} = \\frac{400}{2500} = 0.16\\text{ h} = \\mathbf{9.6\\text{ min}}$.",
      "tags": [
        "problem",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-102",
      "type": "formula",
      "subtopic": "Relative Motion",
      "q": "Three particles at the vertices of an equilateral triangle of side $a$ chase each other cyclically at constant speed $v$. When do they meet? Generalize to a regular $n$-gon.",
      "a": "Rate of decrease of side length $= v - v\\cos\\left(\\frac{2\\pi}{n}\\right)$ (for triangle, $\\frac{2\\pi}{3} = 120^\\circ \\implies v + \\frac{v}{2} = \\frac{3v}{2}$).\n- **Triangle ($n=3$):** $t = \\mathbf{\\dfrac{2a}{3v}}$.\n- **Square ($n=4$):** $t = \\mathbf{\\dfrac{a}{v}}$.\n- **Regular $n$-gon:** $t = \\mathbf{\\dfrac{a}{v(1 - \\cos(2\\pi/n))}}$.",
      "tags": [
        "formula",
        "classic"
      ]
    },
    {
      "id": "phy-02-103",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[JEE Main 2024, 9 Apr Shift 2 pattern]** Two cars approach each other at $36\\text{ km/h}$ ($10\\text{ m/s}$) each. When $150\\text{ m}$ apart, both brake at $1\\text{ m/s}^2$. Find the separation between them when both come to rest.",
      "a": "Stopping distance of each car $= \\frac{u^2}{2a} = \\frac{10^2}{2(1)} = 50\\text{ m}$.\nTogether they cover $50 + 50 = 100\\text{ m}$.\nRemaining gap $= 150 - 100 = \\mathbf{50\\text{ m}}$.",
      "tags": [
        "pyq",
        "2024"
      ]
    },
    {
      "id": "phy-02-104",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "A boat takes $t_1$ to travel distance $L$ downstream and $t_2$ to return upstream. Find the time $t_0$ to travel $L$ in still water and the time $t_{\\text{float}}$ to drift $L$ with engine off.",
      "a": "$v_b + v_r = L/t_1$, $\\;v_b - v_r = L/t_2$.\n- Adding: $2v_b = L\\left(\\frac{1}{t_1}+\\frac{1}{t_2}\\right) \\implies \\mathbf{t_0 = \\frac{2 t_1 t_2}{t_1 + t_2}}$.\n- Subtracting: $2v_r = L\\left(\\frac{1}{t_1}-\\frac{1}{t_2}\\right) \\implies \\mathbf{t_{\\text{float}} = \\frac{2 t_1 t_2}{t_2 - t_1}}$.",
      "tags": [
        "problem",
        "formula"
      ]
    },
    {
      "id": "phy-02-105",
      "type": "concept",
      "subtopic": "Relative Motion",
      "q": "In a **wind-flag** problem (NCERT Ch. 4), in which direction does a flag mounted on a moving boat flutter?",
      "a": "Along the direction of the **velocity of wind relative to the boat**: $\\vec{v}_{w,b} = \\vec{v}_w - \\vec{v}_b$.",
      "tags": [
        "ncert",
        "concept"
      ]
    },
    {
      "id": "phy-02-106",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "A police jeep chasing a thief at $45\\text{ km/h}$ fires a bullet with muzzle speed $180\\text{ m/s}$. The thief flees in the same direction at $153\\text{ km/h}$. With what speed does the bullet hit the thief?",
      "a": "Convert speeds: $v_{\\text{jeep}} = 45 \\times \\frac{5}{18} = 12.5\\text{ m/s}$; $v_{\\text{thief}} = 153 \\times \\frac{5}{18} = 42.5\\text{ m/s}$.\nBullet ground speed $= 180 + 12.5 = 192.5\\text{ m/s}$.\nHit speed relative to thief $= 192.5 - 42.5 = \\mathbf{150\\text{ m/s}}$.",
      "tags": [
        "ncert",
        "problem"
      ]
    },
    {
      "id": "phy-02-107",
      "type": "trap",
      "subtopic": "Relative Motion",
      "q": "In rain-man problems, why should you tilt your umbrella along **$-\\vec{v}_{r,m}$** (opposite to relative rain velocity) rather than along $\\vec{v}_r$?",
      "a": "Raindrops appear to approach you along $\\vec{v}_{r,m} = \\vec{v}_r - \\vec{v}_m$. To block them, hold the umbrella handle **into** the incoming relative stream (angle $\\tan\\theta = v_m / v_r$ forward from vertical when rain falls vertically).",
      "tags": [
        "trap"
      ]
    },
    {
      "id": "phy-02-108",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "**[JEE Main 2024, 1 Feb Shift 2 pattern]** Train A moves north at $54\\text{ km/h}$ ($15\\text{ m/s}$) and Train B moves south at $90\\text{ km/h}$ ($25\\text{ m/s}$). Find (a) velocity of B w.r.t. A, and (b) velocity of ground w.r.t. B.",
      "a": "Take North as $+$. $v_A = +15\\text{ m/s}$, $v_B = -25\\text{ m/s}$.\n- (a) $v_{BA} = v_B - v_A = -25 - 15 = \\mathbf{-40\\text{ m/s}}$ ($40\\text{ m/s}$ due South).\n- (b) $v_{GB} = 0 - (-25) = \\mathbf{+25\\text{ m/s}}$ ($25\\text{ m/s}$ due North).",
      "tags": [
        "pyq",
        "2024"
      ]
    },
    {
      "id": "phy-02-109",
      "type": "problem",
      "subtopic": "Relative Motion",
      "q": "Two trains of lengths $100\\text{ m}$ and $150\\text{ m}$ run on parallel tracks at $20\\text{ m/s}$ and $30\\text{ m/s}$. Compare the crossing times when moving in (a) opposite directions vs. (b) the same direction.",
      "a": "Total relative distance to cross $= L_1 + L_2 = 250\\text{ m}$.\n- Opposite directions: $t = \\frac{250}{20 + 30} = \\mathbf{5\\text{ s}}$.\n- Same direction: $t = \\frac{250}{30 - 20} = \\mathbf{25\\text{ s}}$.",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-110",
      "type": "formula",
      "subtopic": "Vectors",
      "q": "Write the magnitude and direction of the resultant $\\vec{R} = \\vec{A} + \\vec{B}$ of two vectors separated by angle $\\theta$.",
      "a": "- **Magnitude:** $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$, bounded by $|A - B| \\le R \\le A + B$.\n- **Angle $\\alpha$ with $\\vec{A}$:** $\\tan\\alpha = \\dfrac{B\\sin\\theta}{A + B\\cos\\theta}$.\n- **Special case $A = B$:** $R = 2A\\cos(\\theta/2)$ and $|\\vec{A} - \\vec{B}| = 2A\\sin(\\theta/2)$.",
      "tags": [
        "formula",
        "core"
      ]
    },
    {
      "id": "phy-02-111",
      "type": "problem",
      "subtopic": "Vectors",
      "q": "If $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$ for two non-zero vectors, what is the angle between $\\vec{A}$ and $\\vec{B}$?",
      "a": "Square both sides: $A^2 + B^2 + 2AB\\cos\\theta = A^2 + B^2 - 2AB\\cos\\theta \\implies 4AB\\cos\\theta = 0 \\implies \\mathbf{\\theta = 90^\\circ}$ ($\\vec{A} \\perp \\vec{B}$).",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-112",
      "type": "problem",
      "subtopic": "Vectors",
      "q": "If $|\\vec{A} + \\vec{B}| = |\\vec{A}| = |\\vec{B}|$ for non-zero vectors, find the angle between $\\vec{A}$ and $\\vec{B}$ and the value of $|\\vec{A} - \\vec{B}|$.",
      "a": "$A^2 = A^2 + A^2 + 2A^2\\cos\\theta \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\mathbf{\\theta = 120^\\circ}$.\nThen $|\\vec{A} - \\vec{B}| = 2A\\sin(60^\\circ) = \\mathbf{\\sqrt{3}\\,A}$.",
      "tags": [
        "problem",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-113",
      "type": "formula",
      "subtopic": "Vectors",
      "q": "Give the geometric meaning and key formulas for the **dot product** $\\vec{A}\\cdot\\vec{B}$ and **cross product** $\\vec{A}\\times\\vec{B}$.",
      "a": "- **Dot product:** $\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta = A_xB_x + A_yB_y + A_zB_z$. Projection of $\\vec{A}$ along $\\vec{B}$ is $\\frac{\\vec{A}\\cdot\\vec{B}}{B}$. Zero iff $\\vec{A} \\perp \\vec{B}$.\n- **Cross product:** $|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta$ = area of parallelogram formed by $\\vec{A}, \\vec{B}$. Zero iff $\\vec{A} \\parallel \\vec{B}$. Anticommutative: $\\vec{B}\\times\\vec{A} = -(\\vec{A}\\times\\vec{B})$.",
      "tags": [
        "formula",
        "core"
      ]
    },
    {
      "id": "phy-02-114",
      "type": "problem",
      "subtopic": "Vectors",
      "q": "Can three coplanar vectors of magnitudes $3, 5, 10$ have zero resultant? What is the general condition for 3 vectors to form a closed triangle ($\\vec{A} + \\vec{B} + \\vec{C} = \\vec{0}$)?",
      "a": "**No!** For three vectors to sum to zero, they must satisfy the **triangle inequality**: the sum of the two smaller magnitudes must be $\\ge$ the largest ($A + B \\ge C$). Here $3 + 5 = 8 < 10$, so zero resultant is impossible.",
      "tags": [
        "problem",
        "trap"
      ]
    },
    {
      "id": "phy-02-115",
      "type": "formula",
      "subtopic": "Circular Motion",
      "q": "In **Uniform Circular Motion (UCM)** of radius $r$ and speed $v$ (angular speed $\\omega$), write the formulas for $v$, $a_c$, and the vector forms $\\vec{v}$ and $\\vec{a}_c$.",
      "a": "- $v = \\omega r$, $\\;\\omega = \\dfrac{2\\pi}{T} = 2\\pi f$.\n- $a_c = \\dfrac{v^2}{r} = \\omega^2 r = \\omega v$ (directed radially **inward**).\n- Vector forms: $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$, $\\;\\vec{a}_c = \\vec{\\omega} \\times \\vec{v} = -\\omega^2 \\vec{r}$.",
      "tags": [
        "formula",
        "core",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-116",
      "type": "concept",
      "subtopic": "Circular Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q14]** For a particle in **uniform circular motion**, which quantities are **constant vectors** vs. **changing vectors**?",
      "a": "- **Constant vectors** (both magnitude & direction fixed): angular velocity $\\vec{\\omega}$, angular momentum $\\vec{L} = m(\\vec{r}\\times\\vec{v})$.\n- **Constant magnitude, continuously changing direction**: linear velocity $\\vec{v}$, centripetal acceleration $\\vec{a}_c$, linear momentum $\\vec{p}$.\n- **Constant scalars**: speed $v$, kinetic energy $K$.",
      "tags": [
        "ncert-exemplar",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-117",
      "type": "formula",
      "subtopic": "Circular Motion",
      "q": "In **Non-Uniform Circular Motion**, write the tangential, centripetal, and net acceleration formulas.",
      "a": "- **Tangential:** $a_t = \\dfrac{dv}{dt} = \\alpha r$ (changes **speed**).\n- **Centripetal (radial):** $a_c = \\dfrac{v^2}{r} = \\omega^2 r$ (changes **direction**).\n- **Net acceleration:** $a_{\\text{net}} = \\sqrt{a_t^2 + a_c^2}$, making angle $\\tan\\phi = \\dfrac{a_c}{a_t}$ with the tangent.\n- Vector form: $\\vec{a} = (\\vec{\\alpha}\\times\\vec{r}) + (\\vec{\\omega}\\times\\vec{v})$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-118",
      "type": "problem",
      "subtopic": "Circular Motion",
      "q": "**[NCERT Ch. 4 Q4.31]** A cyclist rides at $27\\text{ km/h}$ ($7.5\\text{ m/s}$) on a circular turn of radius $80\\text{ m}$ and brakes at a constant rate of $0.50\\text{ m/s}^2$. Find the magnitude of net acceleration.",
      "a": "$a_c = \\frac{v^2}{r} = \\frac{7.5^2}{80} = \\frac{56.25}{80} \\approx 0.703\\text{ m/s}^2$.\n$a_t = 0.50\\text{ m/s}^2$.\n$$a_{\\text{net}} = \\sqrt{0.703^2 + 0.50^2} \\approx \\mathbf{0.86\\text{ m/s}^2}.$$",
      "tags": [
        "ncert",
        "problem"
      ]
    },
    {
      "id": "phy-02-119",
      "type": "problem",
      "subtopic": "Circular Motion",
      "q": "**[NCERT Exemplar Ch. 3 Q7 & Q8]** A particle moves in 2D with constant positive speed $v_0$. Which statements are necessarily true? (a) Equal path lengths in equal times, (b) Acceleration lies in the plane of motion, (c) Motion must be UCM.",
      "a": "- **(a) True**: path length $= v_0\\Delta t$.\n- **(b) True**: $\\vec{v}$ stays in the 2D plane, so $\\vec{a} = d\\vec{v}/dt$ must also lie in that plane (and is $\\perp \\vec{v}$).\n- **(c) False!** Radius of curvature can vary along any 2D curve (not necessarily a circle).",
      "tags": [
        "ncert-exemplar",
        "trap"
      ]
    },
    {
      "id": "phy-02-120",
      "type": "formula",
      "subtopic": "Circular Motion",
      "q": "In UCM, when a particle sweeps through angle $\\theta$, what is the magnitude of its **change in velocity** $|\\Delta\\vec{v}|$?",
      "a": "Since $|\\vec{v}_1| = |\\vec{v}_2| = v$ with angle $\\theta$ between them:\n$$\\mathbf{|\\Delta\\vec{v}| = 2v\\sin\\!\\left(\\frac{\\theta}{2}\\right)}.$$\n- Quarter circle ($90^\\circ$): $v\\sqrt{2}$. Half circle ($180^\\circ$): $2v$. Full circle ($360^\\circ$): $0$.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-121",
      "type": "problem",
      "subtopic": "Circular Motion",
      "q": "A particle moves in a circle of radius $R$ with speed $v = kt$ (constant $a_t = k$). Find the time $t$ when its net acceleration makes $45^\\circ$ with the radius.",
      "a": "$45^\\circ$ with radius $\\implies a_c = a_t$.\n$$\\frac{v^2}{R} = k \\implies \\frac{k^2 t^2}{R} = k \\implies \\mathbf{t = \\sqrt{\\frac{R}{k}}}.$$",
      "tags": [
        "problem",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-122",
      "type": "problem",
      "subtopic": "Circular Motion",
      "q": "The angular position of a particle on a circle of radius $2\\text{ m}$ is $\\theta(t) = 2t^3 - 6t$ (rad). Find its tangential and centripetal acceleration at $t = 2\\text{ s}$.",
      "a": "$\\omega = \\frac{d\\theta}{dt} = 6t^2 - 6 \\implies \\omega(2) = 18\\text{ rad/s}$.\n$\\alpha = \\frac{d\\omega}{dt} = 12t \\implies \\alpha(2) = 24\\text{ rad/s}^2$.\n- $a_t = \\alpha r = 24 \\times 2 = \\mathbf{48\\text{ m/s}^2}$.\n- $a_c = \\omega^2 r = 18^2 \\times 2 = \\mathbf{648\\text{ m/s}^2}$.",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-123",
      "type": "formula",
      "subtopic": "Circular Motion",
      "q": "What is the **angular velocity of a particle moving in a straight line** (or any curve) as seen from a stationary reference point $O$?",
      "a": "$$\\mathbf{\\omega = \\frac{v_\\perp}{r} = \\frac{v\\sin\\theta}{r}},$$\nwhere $r$ is the distance from $O$ and $v_\\perp$ is the velocity component perpendicular to the line joining $O$ to the particle.",
      "tags": [
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-124",
      "type": "problem",
      "subtopic": "Circular Motion",
      "q": "A particle moves along the line $y = d$ with constant speed $v$. What is its angular velocity $\\omega$ about the origin when it is at position $(x, d)$?",
      "a": "$r = \\sqrt{x^2 + d^2}$, and $\\sin\\theta = \\frac{d}{r}$.\n$$\\omega = \\frac{v\\sin\\theta}{r} = \\mathbf{\\frac{v d}{x^2 + d^2}}.$$\nMaximum $\\omega = v/d$ occurs at $x = 0$ (closest point).",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-125",
      "type": "concept",
      "subtopic": "Circular Motion",
      "q": "What is the difference between **average acceleration** and **instantaneous acceleration** in 2D motion, and why is $|\\frac{d\\vec{v}}{dt}| \\neq \\frac{d|\\vec{v}|}{dt}$?",
      "a": "- $\\left|\\dfrac{d\\vec{v}}{dt}\\right| = |\\vec{a}| = \\sqrt{a_t^2 + a_c^2}$ is the **magnitude of total acceleration**.\n- $\\dfrac{d|\\vec{v}|}{dt} = \\dfrac{dv}{dt} = a_t$ is the **rate of change of speed** (tangential acceleration only!).\nIn UCM: $\\frac{d|\\vec{v}|}{dt} = 0$, while $\\left|\\frac{d\\vec{v}}{dt}\\right| = \\frac{v^2}{r} \\neq 0$!",
      "tags": [
        "trap",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-126",
      "type": "problem",
      "subtopic": "2D Kinematics",
      "q": "A particle has position $\\vec{r}(t) = 3t^2\\hat{i} + 4t^2\\hat{j} + 7\\hat{k}\\text{ m}$. Find its displacement in the first $10\\text{ s}$ and whether its path is straight or curved.",
      "a": "$\\vec{r}(0) = 7\\hat{k}$, $\\vec{r}(10) = 300\\hat{i} + 400\\hat{j} + 7\\hat{k}$.\nDisplacement $\\Delta\\vec{r} = 300\\hat{i} + 400\\hat{j} \\implies |\\Delta\\vec{r}| = \\mathbf{500\\text{ m}}$.\nSince $\\vec{v} = (6\\hat{i} + 8\\hat{j})t$ and $\\vec{a} = 6\\hat{i} + 8\\hat{j}$ are always parallel, the path is a **straight line**!",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-127",
      "type": "problem",
      "subtopic": "2D Kinematics",
      "q": "A particle starts from origin with $\\vec{u} = (2\\hat{i} + 3\\hat{j})\\text{ m/s}$ and constant $\\vec{a} = (\\hat{i} - \\hat{j})\\text{ m/s}^2$. Find its speed at $t = 2\\text{ s}$.",
      "a": "$\\vec{v}(2) = (2 + 2)\\hat{i} + (3 - 2)\\hat{j} = 4\\hat{i} + \\hat{j}\\text{ m/s}$.\n$$|\\vec{v}| = \\sqrt{4^2 + 1^2} = \\mathbf{\\sqrt{17}\\text{ m/s}}.$$",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-128",
      "type": "problem",
      "subtopic": "2D Kinematics",
      "q": "A particle moves in the $xy$-plane with $x = a\\cos(\\omega t)$ and $y = a\\sin(\\omega t)$. What is its trajectory, speed, and acceleration?",
      "a": "$x^2 + y^2 = a^2$ (**circle of radius $a$**).\n$\\vec{v} = -a\\omega\\sin(\\omega t)\\hat{i} + a\\omega\\cos(\\omega t)\\hat{j} \\implies$ constant speed $v = a\\omega$.\n$\\vec{a} = -\\omega^2\\vec{r}$ (centripetal, always directed toward origin, $|\\vec{a}| = a\\omega^2$).",
      "tags": [
        "problem",
        "ncert"
      ]
    },
    {
      "id": "phy-02-129",
      "type": "problem",
      "subtopic": "2D Kinematics",
      "q": "A particle moves in the $xy$-plane with $x = a\\cos(\\omega t)$ and $y = b\\sin(\\omega t)$ ($a \\neq b$). What is its trajectory and is $\\vec{a} \\perp \\vec{v}$ everywhere?",
      "a": "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ (**ellipse**). Here $\\vec{a} = -\\omega^2\\vec{r}$ still points toward the origin, but $\\vec{a}\\cdot\\vec{v} = \\omega^3(a^2 - b^2)\\sin(\\omega t)\\cos(\\omega t) \\neq 0$ except at the 4 vertices—so speed is **not** constant!",
      "tags": [
        "problem",
        "trap"
      ]
    },
    {
      "id": "phy-02-130",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "A particle starts from rest at $x = 0$ with $a(t) = 6t - 2\\text{ m/s}^2$. Find its velocity and position at $t = 2\\text{ s}$.",
      "a": "$v(t) = \\int_0^t (6t - 2)\\,dt = 3t^2 - 2t \\implies v(2) = 12 - 4 = \\mathbf{8\\text{ m/s}}$.\n$x(t) = \\int_0^t (3t^2 - 2t)\\,dt = t^3 - t^2 \\implies x(2) = 8 - 4 = \\mathbf{4\\text{ m}}$.",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-131",
      "type": "problem",
      "subtopic": "Calculus Kinematics",
      "q": "For a particle with $v(t) = t^2 - 3t + 2\\text{ m/s}$, find the **distance** travelled from $t = 0$ to $t = 3\\text{ s}$.",
      "a": "Factor $v(t) = (t - 1)(t - 2)$: $v > 0$ on $(0,1)$, $v < 0$ on $(1,2)$, $v > 0$ on $(2,3)$.\n$F(t) = \\frac{t^3}{3} - \\frac{3t^2}{2} + 2t$: $F(0)=0,\\; F(1)=\\frac{5}{6},\\; F(2)=\\frac{2}{3},\\; F(3)=\\frac{3}{2}$.\nDistance $= |\\frac{5}{6} - 0| + |\\frac{2}{3} - \\frac{5}{6}| + |\\frac{3}{2} - \\frac{2}{3}| = \\frac{5}{6} + \\frac{1}{6} + \\frac{5}{6} = \\mathbf{\\frac{11}{6}\\text{ m}}$.",
      "tags": [
        "problem",
        "trap"
      ]
    },
    {
      "id": "phy-02-132",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "A ball is projected horizontally from the top of a $20\\text{ m}$ tower with speed $15\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Find its speed and angle with horizontal when it hits the ground.",
      "a": "$t = \\sqrt{\\frac{2(20)}{10}} = 2\\text{ s}$.\n$v_x = 15\\text{ m/s}$, $\\;v_y = gt = 20\\text{ m/s}$ downward.\n- Speed $v = \\sqrt{15^2 + 20^2} = \\mathbf{25\\text{ m/s}}$.\n- Angle below horizontal: $\\tan\\alpha = \\frac{20}{15} = \\frac{4}{3} \\implies \\mathbf{\\alpha = 53^\\circ}$.",
      "tags": [
        "problem"
      ]
    },
    {
      "id": "phy-02-133",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "A projectile is launched so that its speed at maximum height is $\\frac{\\sqrt{3}}{2}$ times its initial speed $u$. Find the launch angle $\\theta$ and the ratio $R/H$.",
      "a": "$u\\cos\\theta = \\frac{\\sqrt{3}}{2}u \\implies \\cos\\theta = \\frac{\\sqrt{3}}{2} \\implies \\mathbf{\\theta = 30^\\circ}$.\nSince $\\tan\\theta = \\frac{4H}{R}$: $\\;\\mathbf{\\frac{R}{H} = \\frac{4}{\\tan 30^\\circ} = 4\\sqrt{3}}$.",
      "tags": [
        "problem",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-134",
      "type": "problem",
      "subtopic": "Projectile Motion",
      "q": "A particle is projected from ground at speed $u$ and angle $\\theta$. Find the **average velocity** of the particle between (a) launch and landing, and (b) launch and highest point.",
      "a": "- (a) Launch to landing: $\\Delta y = 0, \\Delta x = R$, so $\\mathbf{\\vec{v}_{\\text{avg}} = u\\cos\\theta\\,\\hat{i}}$ (purely horizontal!).\n- (b) Launch to highest point ($t = T/2$): $\\Delta x = R/2 = u\\cos\\theta\\cdot(T/2)$, $\\Delta y = H = \\frac{u\\sin\\theta}{2}\\cdot(T/2)$:\n$$\\mathbf{|\\vec{v}_{\\text{avg}}| = \\frac{u}{2}\\sqrt{1 + 3\\cos^2\\theta}}.$$",
      "tags": [
        "problem",
        "formula",
        "high-yield"
      ]
    },
    {
      "id": "phy-02-135",
      "type": "problem",
      "subtopic": "Motion Under Gravity",
      "q": "A stone is dropped into a well of depth $h$. The splash is heard after time $T$ (speed of sound $= c$). Write the exact equation for $T$.",
      "a": "Time of fall $= \\sqrt{\\dfrac{2h}{g}}$; time for sound to travel up $= \\dfrac{h}{c}$.\n$$\\mathbf{T = \\sqrt{\\frac{2h}{g}} + \\frac{h}{c}}.$$",
      "tags": [
        "formula",
        "ncert"
      ]
    }
  ]
});
