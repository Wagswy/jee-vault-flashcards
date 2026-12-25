# Integral Calculus — Indefinite (`math-21`) & Definite (`math-22`) Integration — JEE Main 2027 Research Notes

## Verified Opened Sources
1. **Competishun — JEE Main Integral Calculus PYQs 2024, 2025 and 2026 (153 shift-tagged questions: 57 from 2024, 48 from 2025, 48 from 2026)**  
   URL: `https://competishun.com/jee-main-integral-calculus-pyq-2024-2025-2026/`

*(Note: `math-23` Area Under Curves was already completed with 86 verified cards; this research covers the remaining two Integral Calculus decks: `math-21` Indefinite Integration and `math-22` Definite Integration.)*

---

## Weightage & Exam Profile (2024–2026)
- **Rank:** #11 overall (Maths High-Priority Big Unit: 1.4+ Q/paper across Indefinite + Definite + Area, appeared in 55/58 shifts).
- **Competishun 2024–2026 PYQ count:** 153 verified shift-tagged questions (57 in 2024, 48 in 2025, 48 in 2026).

### `math-21` Indefinite Integration — High-Frequency JEE Main Patterns (2024–2026)
1. **$e^x[f(x) + f'(x)]$ Template:**
   - 22 Jan 2025 S2: $\int e^x\left(\frac{x-\sin^{-1}x}{\sqrt{1-x^2}} + \dots\right)dx$ evaluated at $x=1/2$.
   - 23 Jan 2026 S1: $\int \frac{(2-x^2)e^x}{\sqrt{1+x}(1-x)^{3/2}}\,dx$ with $f(0)=0$, find $f(1/2) = \sqrt{3e}-1$.
2. **Trigonometric Powers & $\tan x / \cot x$ Substitutions:**
   - 29 Jan 2024 S1: $\int \frac{\csc x + \sin x}{\csc x\sec x + \tan x\sin^2 x}\,dx$ ($t = \sin x$).
   - 8 Apr 2024 S1: $\int \frac{6}{\sin^2 x(1-\cot x)^2}\,dx$ ($u = 1-\cot x$).
   - 9 Apr 2024 S1: $\int \frac{2-\tan x}{3+\tan x}\,dx$ (linear combination of $D$ and $D'$).
   - 22 Jan 2026 S1: $\int (\sin x)^{-11/2}(\cos x)^{-5/2}\,dx$ ($t = \cot x$ since sum of exponents $= -8$, even negative integer!).
   - 28 Jan 2026 S1: $\int \frac{1-5\cos^2 x}{\sin^5 x\cos^2 x}\,dx$ ($t = \tan x$).
   - 24 Jan 2026 S1: $\int \frac{1-\sin(\ln t)}{1-\cos(\ln t)}\,dt$.
3. **Algebraic / Fractional-Power / Quadratic-Radical Substitutions:**
   - 27 Jan 2024 S2: $\int \frac{x^8 - x^2}{(x^{12}+3x^6+1)\tan^{-1}(x^3+x^{-3})}\,dx$ ($t = \tan^{-1}(x^3+x^{-3})$).
   - 24 Jan 2025 S2: $\int \frac{2x^2+5x+9}{\sqrt{x^2+x+1}}\,dx$ (numerator split as $A(x^2+x+1) + B(2x+1) + C$).
   - 28 Jan 2025 S2: $\int \frac{dx}{x^{1/4}(1+x^{1/4})}$ ($x = t^4$).
   - 3 Apr 2025 S1: $\int x^3\sqrt{3-x^2}\,dx$ ($3-x^2 = t^2$).
   - 7 Apr 2025 S2: $\int (x^{-1}+x^{-3})(3x^{-24}+x^{-26})^{1/3}\,dx$ (pull out highest power).
   - 28 Jan 2026 S2: $\int \frac{dx}{x^{2/3}+2x^{1/2}}$ ($x = t^6$).
   - 2 Apr 2026 S2: $\int \frac{16x+24}{x^2+2x-15}\,dx$ (partial fractions).
4. **Integration by Parts (ILATE) & Repeated Reduction:**
   - 23 Jan 2025 S2: $\int x^3\sin x\,dx$ evaluated at $\pi/2$.
   - 9 Apr 2024 S2: $\int \ln(x+\sqrt{x^2+1})\,dx$.

### `math-22` Definite Integration — High-Frequency JEE Main Patterns (2024–2026)
1. **King's Property $\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx$ & Exponential Pairing $\int_{-a}^a \frac{g(x)}{1+b^{h(x)}}\,dx$:**
   - 27 Jan 2024 S1 (orthocentre + King), 27 Jan 2024 S2 ($f$ odd/even + $1+e^x$), 29 Jan 2024 S1 ($1+\pi^x$ and $1+e^{\sin x^{2023}}$), 31 Jan 2024 S1 ($f(a)+f(1-a)=1$), 1 Feb 2024 S1 ($\frac{x\,dx}{\sin^4 2x+\cos^4 2x}$), 1 Feb 2024 S2 ($\int_0^1 (2x^3-3x^2-x+1)^{1/3}dx = 0$), 4 Apr 2024 ($\frac{\cos\alpha x}{1+3^x}$), 5 Apr 2024 S1 ($\frac{2y(1+\sin y)}{1+\cos^2 y}$), 23 Jan 2025 S1, 23 Jan 2025 S2, 28 Jan 2025 S1, 2 Apr 2025 S2, 3 Apr 2025 S2, 4 Apr 2025 S1, 7 Apr 2025 S1, 21 Jan 2026 S1, 21 Jan 2026 S2, 23 Jan 2026 S1 ($\frac{dx}{1+\sqrt[3]{\tan 2x}}$), 6 Apr 2026 S1 ($\frac{32\cos^4 x}{1+e^{\sin x}}$), 6 Apr 2026 S2.
2. **Newton–Leibniz Rule (Differentiation Under Integral Sign), Integral Equations & Limits:**
   - 29 Jan 2024 S2, 30 Jan 2024 S1, 31 Jan 2024 S1 (local extrema of integral), 1 Feb 2024 S2 ($F(x^2)=x^4+x^5$), 4 Apr 2024 S2, 9 Apr 2024 S2, 22 Jan 2025 S2, 24 Jan 2025 S1, 28 Jan 2025 S1, 28 Jan 2025 S2, 29 Jan 2025 S1, 29 Jan 2025 S2, 2 Apr 2025 S2, 22 Jan 2026 S1, 23 Jan 2026 S1, 23 Jan 2026 S2, 24 Jan 2026 S2 (Fredholm integral equation), 28 Jan 2026 S2, 6 Apr 2026 S1.
3. **Greatest Integer Function $[x]$ & Modulus $|f(x)|$ Splitting:**
   - 29 Jan 2024 S2 ($\sqrt{1-\sin 2x} = |\sin x - \cos x|$), 30 Jan 2024 S1 ($\int_0^9 [\sqrt{10x/(x+1)}]dx$), 29 Jan 2025 S2, 2 Apr 2025 S1, 8 Apr 2025 S2, 21 Jan 2026 S1 ($|\sin 3x+\sin 2x+\sin x|$), 22 Jan 2026 S2, 28 Jan 2026 S2, 2 Apr 2026 S1, 4 Apr 2026 S1.
4. **Riemann Sum (Limit of a Sum), Beta/Gamma Reduction, Periodicity & Inverse-Function Integral:**
   - 30 Jan 2024 S1 ($\lim \sum \frac{n^3}{(n^2+k^2)(n^2+3k^2)}$), 5 Apr 2024 S2 & 6 Apr 2024 S1 & 8 Apr 2024 S1 & 24 Jan 2025 (Beta function $B(m,n)$), 21 Jan 2026 S2 (sandwich Riemann sum), 2 Apr 2026 S1 (inverse-function integral $\int_a^b f(x)dx + \int_{f(a)}^{f(b)} f^{-1}(y)dy = bf(b)-af(a)$), 2 Apr 2026 S2 (periodicity $\int_0^{20\pi}(\sin^4 x+\cos^4 x)dx = 15\pi$), 5 Apr 2026 S1 ($\int_0^\infty \frac{\ln x}{x^2+a^2}dx = \frac{\pi\ln a}{2a}$).
