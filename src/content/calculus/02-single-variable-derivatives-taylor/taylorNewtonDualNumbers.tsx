import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { TaylorRemainderDualLab } from './labs/TaylorRemainderDualLab';

const DUAL_VS_FD_CODE = `import math
from dataclasses import dataclass

@dataclass(frozen=True)
class Dual:
    val: float   # primal value f(x)
    der: float   # exact tangent f'(x) (coefficient of ε, where ε² = 0)

    def __add__(self, o): return Dual(self.val + o.val, self.der + o.der)
    def __mul__(self, o): return Dual(self.val * o.val, self.val * o.der + self.der * o.val)

def dual_sin(a: Dual) -> Dual:
    return Dual(math.sin(a.val), math.cos(a.val) * a.der)

def dual_exp(a: Dual) -> Dual:
    e = math.exp(a.val)
    return Dual(e, e * a.der)

def f_dual(x: float) -> Dual:
    xd = Dual(x, 1.0)  # seed derivative dx/dx = 1!
    return (xd * xd) * dual_sin(xd) + dual_exp(Dual(0.4 * x, 0.4))

# f_dual(1.4) returns BOTH f(1.4) AND exact f'(1.4) in ONE forward pass — zero h tuning!`;

function NewtonConvergenceSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Newton-Raphson tangent steps converging quadratically toward a root versus failing on a flat tangent"
    >
      {/* Left: Working Newton */}
      <rect x="14" y="14" width="356" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Quadratic Convergence: Follow the Tangent</text>
      <line x1="36" y1="154" x2="346" y2="154" stroke="var(--text-faint)" strokeWidth="1.3" />
      <path d="M 66 184 Q 186 156 320 48" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      {/* Drop vertical from x0=300 to curve(300,66), tangent to x1=196 */}
      <line x1="300" y1="154" x2="300" y2="66" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="300" y1="66" x2="188" y2="154" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="188" y1="154" x2="188" y2="128" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="188" y1="128" x2="144" y2="154" stroke="var(--purple)" strokeWidth="2" />
      <circle cx="300" cy="66" r="4.5" fill="var(--accent)" />
      <circle cx="188" cy="154" r="4.5" fill="var(--ok)" />
      <circle cx="136" cy="154" r="5" fill="var(--danger)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="300" y="172" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">x₀</text>
      <text x="188" y="172" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">x₁</text>
      <text x="136" y="172" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">r</text>

      {/* Right: Failure mode */}
      <rect x="390" y="14" width="356" height="192" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="568" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">Trap: Flat Tangent (f′(x₀) ≈ 0) Shoots Away</text>
      <line x1="412" y1="154" x2="722" y2="154" stroke="var(--text-faint)" strokeWidth="1.3" />
      <path d="M 434 114 C 482 104, 520 112, 560 94 C 594 78, 636 174, 704 176" fill="none" stroke="var(--text)" strokeWidth="2.6" />
      <line x1="430" y1="112" x2="710" y2="96" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <circle cx="516" cy="107" r="5" fill="var(--danger)" />
      <text x="516" y="130" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">slope ≈ 0 → next x₁ = +∞!</text>
      <text x="568" y="190" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Also watch for 2-cycles (e.g. x³ − 2x + 2 at x₀ = 0).</text>
    </svg>
  );
}

export const taylorNewtonDualNumbersTopic: Topic = {
  id: 'taylor-newton-dual-numbers',
  number: '2.2',
  title: 'Taylor Remainders, Newton–Raphson & Dual Numbers',
  summary:
    'Building local polynomial approximations with exact Lagrange/Peano error bounds, avoiding L’Hôpital traps, quadratic 1D Newton–Raphson convergence, and forward-mode dual-number automatic differentiation.',
  status: 'ready',
  sections: [
    {
      id: 'calc-02-taylor-lhopital',
      number: '2.2.1',
      title: 'Taylor Polynomials, Remainders & L’Hôpital Traps',
      depth: 'mechanism',
      summary:
        'Matching derivatives step-by-step to approximate any smooth function, Lagrange vs. Peano remainder bounds, and why L’Hôpital’s Rule is frequently misused.',
      terms: ['Taylor Polynomial', 'Lagrange Remainder', 'Peano Remainder', 'Big-O / Little-o', 'L’Hôpital’s Rule'],
      slides: [
        {
          id: 'calc-02-taylor-primer',
          title: 'From Tangent Lines to Higher-Degree Taylor Curves',
          subtitle: 'If matching value and slope works well locally, matching curvature and beyond works dramatically better.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Taylor’s theorem replaces any smooth function locally by a polynomial plus an explicitly bounded error term Rₙ(x).',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  CPUs cannot compute <MathFormula tex="\sin(0.2)" /> or <MathFormula tex="e^{0.1}" /> with bare add/multiply instructions. How does <code>libm</code> compute elementary math functions to all <strong>16 digits of FP64</strong>? By replacing them with a low-degree <strong>Taylor polynomial</strong> and proving the leftover error sits below <MathFormula tex="2^{-53}" />!
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Degree-n Taylor Polynomial Centered at x₀ = a</div>
                  <MathFormula
                    tex="P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}\,(x - a)^k = f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x-a)^n"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    <strong>Variables:</strong> <MathFormula tex="f^{(k)}(a)" /> is the <MathFormula tex="k" />-th derivative evaluated at center <MathFormula tex="a" />; <MathFormula tex="k! = 1 \cdot 2 \cdots k" /> (with <MathFormula tex="0! = 1" />) cancels the factor dropped when differentiating <MathFormula tex="(x-a)^k" /> <MathFormula tex="k" /> times.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Lagrange Remainder (Quantitative Bound)</div>
                    <MathFormula tex="R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - a)^{n+1}" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      For some unknown <MathFormula tex="\xi" /> between <MathFormula tex="a" /> and <MathFormula tex="x" />. Gives explicit numeric guarantees!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Peano Remainder (Local Asymptotic)</div>
                    <MathFormula tex="R_n(x) = o\!\left((x - a)^n\right) \quad (x \to a)" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Means <MathFormula tex="R_n(x)/(x-a)^n \to 0" />. Needs only <MathFormula tex="n" /> derivatives — ideal for tricky limits!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the division by <MathFormula tex="k!" />: if you differentiate <MathFormula tex="\frac{c}{k!}(x - a)^k" /> exactly <MathFormula tex="k" /> times and plug in <MathFormula tex="x = a" />, every other term vanishes and you get <MathFormula tex="c" /> back. Setting <MathFormula tex="c = f^{(k)}(a)" /> forces <MathFormula tex="P_n" /> and <MathFormula tex="f" /> to agree in height, slope, curvature, jerk, and all derivatives up to order <MathFormula tex="n" />.
              </p>
              <p>
                Use <strong>Lagrange</strong> when you need an explicit error budget (like &ldquo;error &lt; 0.001 on [−1, 1]&rdquo;), and use <strong>Peano</strong> when evaluating local limits near <MathFormula tex="a" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-taylor-worked',
          title: 'Worked by Hand: Bounding e^(0.5) with P₃(x)',
          subtitle: 'Compute the exact error bound before ever touching a calculator.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Approximating e^(0.5) with Degree-3 Maclaurin Polynomial"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Compute derivatives of f(x) = eˣ at a = 0',
                  tex: 'f(0) = f\'(0) = f\'\'(0) = f^{(3)}(0) = e^0 = 1',
                  note: 'Every derivative of eˣ is eˣ itself — the cleanest expansion in all of math!',
                },
                {
                  label: 'Write P₃(x) and evaluate at x = 0.5',
                  tex: 'P_3(0.5) = 1 + 0.5 + \\frac{0.25}{2} + \\frac{0.125}{6} = 1.645833\\ldots',
                  note: 'True value is e^(0.5) ≈ 1.648721 — already accurate to ~0.0029!',
                },
                {
                  label: 'Bound the 4th derivative on [0, 0.5]',
                  tex: 'f^{(4)}(\\xi) = e^{\\xi} \\le e^{0.5} < \\sqrt{3} < 2 \\quad (\\text{since } e < 3)',
                  note: 'Bounding M₄ = 2 avoids circularly needing the exact value of e^(0.5).',
                },
                {
                  label: 'Plug into Lagrange Remainder R₃(0.5)',
                  tex: '|R_3(0.5)| \\le \\frac{2}{4!}(0.5)^4 = \\frac{2}{24} \\cdot \\frac{1}{16} = \\frac{1}{192} \\approx 0.00521',
                  note: 'Guaranteed error ≤ 0.00521 (actual error 0.00289 sits safely underneath!).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Verify the arithmetic step by step: <MathFormula tex="4! = 24" />, <MathFormula tex="(1/2)^4 = 1/16" />, and <MathFormula tex="2 / (24 \times 16) = 1 / 192 \approx 0.0052" />. Because the real error <MathFormula tex="0.00289" /> is less than <MathFormula tex="0.00521" />, our proof holds rigorously without ever needing a magic lookup table!
              </p>
              <p>
                Notice also how <em>Peano Taylor expansions</em> crush tricky limits faster than L&apos;Hôpital: for <MathFormula tex="\lim_{x\to 0} \frac{\sin x - x}{x^3}" />, plug in <MathFormula tex="\sin x = x - x^3/6 + o(x^3)" /> and read off <MathFormula tex="-1/6" /> in one line!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-lhopital-traps',
          title: 'L’Hôpital’s Rule — and 3 Classic Traps That Break It',
          subtitle: 'Differentiating top and bottom works ONLY for genuine 0/0 or ∞/∞ forms whose ratio limit exists.',
          tag: 'Pitfalls & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <Callout kind="pitfall" title="Trap 1: Not 0/0 or ∞/∞">
                  <div style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                    <MathFormula tex="\lim_{x\to 0} \frac{\cos x}{x + 1} = \frac{1}{1} = 1" />. Blindly applying L&apos;Hôpital yields <MathFormula tex="\frac{-\sin 0}{1} = 0" /> — <strong>completely wrong!</strong> Always check the form first.
                  </div>
                </Callout>
                <Callout kind="pitfall" title="Trap 2: Derivative Ratio Oscillates">
                  <div style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                    <MathFormula tex="\lim_{x\to\infty} \frac{x + \sin x}{x} = 1" /> trivially! Yet L&apos;Hôpital produces <MathFormula tex="1 + \cos x" />, which oscillates forever. L&apos;Hôpital failure ≠ original limit DNE.
                  </div>
                </Callout>
                <Callout kind="pitfall" title="Trap 3: Circular Reasoning">
                  <div style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                    Using L&apos;Hôpital to &ldquo;prove&rdquo; <MathFormula tex="\lim_{x\to 0}\frac{\sin x}{x} = 1" /> is circular — knowing <MathFormula tex="(\sin x)' = \cos x" /> already depended on that exact limit!
                  </div>
                </Callout>
              </div>

              <CheckQuestion
                prompt="You want to evaluate lim_{x→0} [ (1 − cos x) / x² ] cleanly. Using the Maclaurin expansion cos x = 1 − x²/2 + o(x²), what does the limit equal?"
                options={[
                  { id: 'a', label: '1/2', detail: 'Substitute 1 − (1 − x²/2 + o(x²)) = x²/2 + o(x²) and divide by x².' },
                  { id: 'b', label: '−1/2', detail: 'Keep the minus sign in front of x²/2.' },
                  { id: 'c', label: '0', detail: 'Numerator vanishes faster than x².' },
                  { id: 'd', label: '1', detail: 'Same as lim sin(x)/x.' },
                ]}
                correctId="a"
                explanation="1 − cos x = 1 − (1 − x²/2 + o(x²)) = x²/2 + o(x²). Dividing by x² gives 1/2 + o(1) → 1/2. Using Taylor with Peano remainder evaluates even 4th- or 6th-order limits in seconds without repeated L'Hôpital loops!"
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Staff-level habit: reach for <strong>Taylor expansions first</strong> on local <MathFormula tex="0/0" /> limits, and keep L&apos;Hôpital strictly as a backup when series aren&apos;t obvious. Taylor never gets stuck in an oscillating derivative loop and makes higher-order cancellations immediately visible.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-02-newton-dual-numbers',
      number: '2.2.2',
      title: '1D Newton–Raphson & Forward-Mode Dual Numbers',
      depth: 'internals',
      summary:
        'Quadratic convergence of Newton’s tangent root finder and its failure modes, exact dual-number algebra (a + bε, ε² = 0), interactive lab, and Staff numerical differentiation triage.',
      terms: ['Newton–Raphson', 'Quadratic Convergence', 'Dual Numbers', 'Forward-Mode AD', 'Step-Size Tradeoff'],
      slides: [
        {
          id: 'calc-02-newton-visual',
          title: 'Newton–Raphson: Riding Tangent Lines to the Root',
          subtitle: 'Replacing a curve with its tangent line turns any nonlinear equation into a one-line division.',
          tag: 'Mechanism & Failure Modes',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <NewtonConvergenceSvg />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.83rem', lineHeight: 1.55 }}>
                <strong>Update Rule:</strong> Set tangent <MathFormula tex="f(x_k) + f'(x_k)(x_{k+1} - x_k) = 0 \implies x_{k+1} = x_k - \dfrac{f(x_k)}{f'(x_k)}" />.
                <br />
                <strong>Error Law (Taylor at simple root <MathFormula tex="r,\ f'(r)\neq 0" />):</strong>{' '}
                <MathFormula tex="e_{k+1} \approx \dfrac{f''(r)}{2f'(r)}\,e_k^2" /> — <strong>quadratic convergence</strong>: 2 correct digits become 4, then 8, then 16!
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Compare Newton with Chapter 1&apos;s Bisection: Bisection gains roughly <strong>0.3 decimal digits per iteration</strong> (linear convergence, ~53 steps to FP64). Newton <strong>doubles</strong> its accurate digits every single step — jumping from 1 digit to full 16-digit precision in just 4 or 5 iterations when started close to a simple root!
              </p>
              <p>
                The catch (right panel): if <MathFormula tex="f'(x_k) \approx 0" />, Newton divides by near-zero and rockets off to infinity. It can also fall into infinite cycles or drop to linear convergence at multiple roots like <MathFormula tex="(x - r)^2" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-newton-trace',
          title: 'Worked by Hand: Newton Computing √2 to 15 Digits',
          subtitle: 'Heron’s Babylonian algorithm x ← (x + 2/x)/2 is just Newton–Raphson on g(x) = x² − 2.',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Newton Trace: g(x) = x² − 2  ⇒  xₖ₊₁ = xₖ − (xₖ² − 2)/(2xₖ) = ½(xₖ + 2/xₖ)"
              columns={['Variable', 'Value', 'Transition']}
              steps={[
                {
                  label: 'x₀ = 2.0',
                  summary: 'Initial guess is off by ~0.586 (zero accurate decimals).',
                  status: 'normal',
                  state: {
                    x_k: '2.00000000000000',
                    'g(x_k)': '+2.000e+0',
                    '|x_k − √2|': '5.858e−1',
                    'accurate digits': '0 digits',
                  },
                },
                {
                  label: 'x₁ = 1.5',
                  summary: 'x₁ = ½(2 + 2/2) = 1.5. Error plunges from 0.59 to 0.086.',
                  status: 'normal',
                  state: {
                    x_k: '1.50000000000000',
                    'g(x_k)': '+2.500e−1',
                    '|x_k − √2|': '8.579e−2',
                    'accurate digits': '1 digit',
                  },
                },
                {
                  label: 'x₂ = 17/12',
                  summary: 'Error squares down to ~0.00246 (near 3 digits!).',
                  status: 'normal',
                  state: {
                    x_k: '1.41666666666667',
                    'g(x_k)': '+6.944e−3',
                    '|x_k − √2|': '2.453e−3',
                    'accurate digits': '3 digits',
                  },
                },
                {
                  label: 'x₃ = 577/408',
                  summary: 'Error plunges to 2.12×10⁻⁶ — 6 digits match!',
                  status: 'normal',
                  state: {
                    x_k: '1.41421568627451',
                    'g(x_k)': '+6.007e−6',
                    '|x_k − √2|': '2.124e−6',
                    'accurate digits': '6 digits',
                  },
                },
                {
                  label: 'x₄ (FP64 Exact)',
                  summary: 'Error hits 1.59×10⁻¹² (12 digits), and x₅ locks all 16 FP64 digits!',
                  status: 'ok',
                  state: {
                    x_k: '1.41421356237469',
                    'g(x_k)': '+4.510e−12',
                    '|x_k − √2|': '1.595e−12',
                    'accurate digits': '12 digits',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice the dramatic doubling sequence in the final row: <code>1 → 3 → 6 → 12</code> digits! Every hardware floating-point square-root unit (CPU <code>sqrtsd</code>, GPU <code>rsqrt.approx</code>) relies on exactly this Newton refinement step starting from a tiny lookup table seed.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-dual-numbers',
          title: 'Forward-Mode Dual Numbers: Exact Derivatives via ε² = 0',
          subtitle: 'Replace every float x with a pair (a + bε) where ε² vanishes — the chain rule runs automatically!',
          tag: 'Internals & Code',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)', fontSize: '0.82rem', lineHeight: 1.55 }}>
                <strong>Dual-Number Algebra (like complex <MathFormula tex="i^2 = -1" />, except <MathFormula tex="\varepsilon^2 = 0,\ \varepsilon \neq 0" />):</strong>
                <br />• <MathFormula tex="(a + b\varepsilon) + (c + d\varepsilon) = (a + c) + (b + d)\varepsilon" /> (sum rule!)
                <br />• <MathFormula tex="(a + b\varepsilon)(c + d\varepsilon) = ac + (ad + bc)\varepsilon + bd\underbrace{\varepsilon^2}_{0}" /> (product rule!)
                <br />• <MathFormula tex="f(a + b\varepsilon) = f(a) + f'(a)b\varepsilon" /> (exact first-order Taylor expansion — higher terms vanish!)
              </div>
              <CodeWalkthrough
                title="Exact Forward-Mode Autodiff in 18 Lines of Python"
                filename="dual_autodiff.py"
                language="python"
                code={DUAL_VS_FD_CODE}
                steps={[
                  {
                    title: 'Dual Number Pair (val, der)',
                    lines: [4, 5, 6, 7],
                    tag: 'TYPE',
                    explanation: 'Every scalar carries its primal value alongside its exact directional derivative coefficient b.',
                  },
                  {
                    title: 'Overload + and * Automatically',
                    lines: [9, 10],
                    tag: 'RULES',
                    explanation: 'Multiplying (a, b) by (c, d) emits (ac, ad + bc) — literally the Product Rule baked into arithmetic, with ε² = 0 dropping the quadratic term.',
                  },
                  {
                    title: 'Elementary Function Chain Rules',
                    lines: [12, 13, 15, 16, 17],
                    tag: 'CHAIN',
                    explanation: 'Applying sin or exp propagates the incoming tangent a.der via the Chain Rule.',
                  },
                  {
                    title: 'Seed Input with ε = 1',
                    lines: [19, 20, 21],
                    tag: 'RUN',
                    explanation: 'Passing Dual(x, 1.0) evaluates BOTH f(x) AND f′(x) in one pass with ZERO step size h, ZERO truncation error, and ZERO catastrophic cancellation!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Dual numbers are one of the cleanest inventions in computational math: instead of picking a brittle finite-difference step <MathFormula tex="h" /> (too large = truncation error, too small = cancellation noise) or bloating symbolic expressions, just plug in <MathFormula tex="x + 1\cdot\varepsilon" /> and let the ring arithmetic compute the exact derivative.
              </p>
              <p>
                <em>Boundary note:</em> Forward-mode dual numbers shine when inputs are few (1D–10D) and outputs are many (e.g., JAX <code>jvp</code>). When optimizing a neural network with billions of weights and 1 scalar loss, <strong>reverse-mode autodiff</strong> (covered in Book #40 Chapter 8 / Wengert tapes &amp; ML systems) flips the sweep to get all billion partials in one backward pass.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-interactive-lab',
          title: 'Interactive Lab: Taylor Remainders & Dual vs. Finite Diff',
          subtitle: 'Watch polynomials diverge outside the radius of convergence, and crash finite differences at h = 10⁻¹⁵.',
          tag: 'Interactive Lab',
          visual: <TaylorRemainderDualLab />,
          notes: (
            <div>
              <p>
                Two awesome experiments to try right now:
              </p>
              <ol>
                <li>In <strong>Taylor &amp; Remainder</strong>, select <strong>ln(1 + x)</strong>, slide degree <code>n</code> up to <code>8</code>, and drag <code>x</code> past <code>1.15</code> — watch the dashed blue curve whip off violently while inside <code>(−1, 1)</code> it hugs the true curve tighter!</li>
                <li>Switch to <strong>Dual vs. Finite Diff</strong> and drag <code>h</code> from <code>10⁻¹</code> down to <code>10⁻¹⁶</code>. Notice how Forward Diff hits its minimum error around <code>h ≈ 10⁻⁸</code> and Central Diff around <code>h ≈ 10⁻⁵</code>, then both blow up from cancellation while Dual stays exact.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'calc-02-triage-check',
          title: 'Staff Production Triage & Retrieval Check',
          subtitle: 'Hybrid safeguarded Newton solvers (Brent/Newton-Bisection) and exact sensitivity verification.',
          tag: 'Production Triage',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Callout kind="production" title="Safeguarded Newton (Never Trust Bare Newton)">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    Production solvers (e.g., <code>scipy.optimize.brentq</code>, implied-volatility solvers) maintain an IVT bracket <MathFormula tex="[a, b]" />: accept a Newton step ONLY if it lands strictly inside <MathFormula tex="(a, b)" /> and halves the residual; otherwise fall back to bisection!
                  </div>
                </Callout>
                <Callout kind="pitfall" title="Finite-Diff Gradient Check False Alarms">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    Setting <code>h = 1e-12</code> in FP64 (or <code>1e-5</code> in FP32!) when grad-checking a loss causes massive cancellation errors that look like bugs in your analytic gradient. Use central differences with <MathFormula tex="h \approx \varepsilon_{\text{mach}}^{1/3}" /> (<code>~6e-6</code> in FP64, <code>~5e-3</code> in FP32).
                  </div>
                </Callout>
              </div>

              <CheckQuestion
                prompt="You evaluate f(a + bε) using dual numbers (ε² = 0) on f(x) = x³ at x = 2 + 1ε. What result do you get?"
                options={[
                  { id: 'a', label: '8 + 6ε', detail: 'Confuse derivative coefficient with 3x.' },
                  { id: 'b', label: '8 + 13ε', detail: 'Forget to drop the ε² and ε³ terms.' },
                  { id: 'c', label: '8 + 12ε', detail: '(2 + ε)³ = 8 + 3·4·ε + 3·2·ε² + ε³ = 8 + 12ε.' },
                  { id: 'd', label: '6 + 12ε', detail: 'Primal value replaced by derivative.' },
                ]}
                correctId="c"
                explanation="Expanding (2 + ε)³ gives 8 + 12ε + 6ε² + ε³. Since ε² = 0 (and hence ε³ = 0), every higher-order term vanishes identically, returning 8 + 12ε = f(2) + f′(2)ε."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the optimal central-difference step <MathFormula tex="h \approx \varepsilon_{\text{mach}}^{1/3}" /> comes directly from balancing Taylor truncation error (<MathFormula tex="O(h^2)" />) against floating-point rounding error (<MathFormula tex="O(\varepsilon_{\text{mach}}/h)" />): differentiating <MathFormula tex="h^2 + \varepsilon/h" /> and setting it to zero yields <MathFormula tex="h^* \propto \varepsilon^{1/3}" />!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
