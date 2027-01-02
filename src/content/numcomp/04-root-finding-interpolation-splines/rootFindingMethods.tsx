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

function BracketVsNewtonSvg() {
  return (
    <svg
      viewBox="0 0 740 195"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Bisection midpoint halving vs. Newton-Raphson tangent line intercept"
    >
      {/* Left panel: Bisection */}
      <rect x="20" y="16" width="335" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="187" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Bisection: Safe Halving (Order p = 1)
      </text>
      <line x1="45" y1="120" x2="330" y2="120" stroke="var(--border-strong)" strokeWidth="1.3" />
      <path d="M 60,155 Q 190,128 315,52" fill="none" stroke="var(--text)" strokeWidth="2.4" />
      <circle cx="80" cy="148" r="4.5" fill="var(--danger)" />
      <text x="80" y="164" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">a (f&lt;0)</text>
      <circle cx="300" cy="63" r="4.5" fill="var(--ok)" />
      <text x="300" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">b (f&gt;0)</text>
      <line x1="190" y1="112" x2="190" y2="128" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="190" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">m=(a+b)/2</text>
      <text x="187" y="172" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Always converges if f(a)·f(b) &lt; 0</text>

      {/* Right panel: Newton-Raphson */}
      <rect x="385" y="16" width="335" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="552" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Newton–Raphson: Tangent Jump (Order p = 2)
      </text>
      <line x1="410" y1="130" x2="695" y2="130" stroke="var(--border-strong)" strokeWidth="1.3" />
      <path d="M 430,155 Q 570,130 675,45" fill="none" stroke="var(--text)" strokeWidth="2.4" />
      {/* x0 point */}
      <circle cx="655" cy="63" r="4.5" fill="var(--purple)" />
      <line x1="655" y1="63" x2="655" y2="130" stroke="var(--purple)" strokeDasharray="3 3" />
      <text x="655" y="144" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">x₀</text>
      {/* Tangent line */}
      <line x1="670" y1="49" x2="556" y2="130" stroke="var(--purple)" strokeWidth="2" />
      <circle cx="556" cy="130" r="4.5" fill="var(--ok)" />
      <text x="556" y="144" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">x₁</text>
      <text x="552" y="172" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Doubles correct digits near a simple root!</text>
    </svg>
  );
}

export const rootFindingMethodsTopic: Topic = {
  id: 'root-finding-methods',
  number: '4.1',
  title: 'Root Finding: Bisection, Newton, Secant, Brent (brentq) & Newton–Krylov',
  summary:
    'Combine guaranteed bracketing safety with quadratic tangent convergence, diagnose multiple-root breakdown, dissect production brentq guards, and scale to n dimensions with Jacobian-free Newton–Krylov.',
  status: 'ready',
  sections: [
    {
      id: 'bracketing-bisection-regula',
      number: '4.1.1',
      title: 'Bracketing Methods: Bisection & Regula Falsi',
      depth: 'concept',
      summary:
        'Use the Intermediate Value Theorem to trap a root inside [a, b] and understand why Regula Falsi can stall on convex curves.',
      terms: ['root finding', 'bracket', 'Intermediate Value Theorem', 'bisection', 'regula falsi', 'order of convergence'],
      slides: [
        {
          id: 'num-4-1-1-primer',
          title: 'Trapping a Root: Guarantee First, Speed Second',
          subtitle: 'Most nonlinear equations f(x) = 0 (like eˣ − 4x = 0) have no closed-form algebraic solution.',
          tag: 'Primer',
          takeaway: 'Every production 1D root finder maintains a sign-change bracket f(a)·f(b) < 0 so it can never diverge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BracketVsNewtonSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Order of Convergence p</div>
                  <MathFormula tex={String.raw`|e_{k+1}| \le C |e_k|^p`} />
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>p = 1</strong> (linear): gains fixed digits/step (Bisection: ~0.301 digits/step).{' '}
                    <strong>p ≈ 1.618</strong> (superlinear): Secant. <strong>p = 2</strong> (quadratic): Newton doubles digits/step!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Safe Midpoint Rule</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Always write <span className="mono">m = a + 0.5*(b - a)</span> instead of{' '}
                    <span className="mono">(a + b) / 2</span> to avoid overflow when <span className="mono">a, b</span>{' '}
                    are huge and to guarantee <span className="mono">a ≤ m ≤ b</span> in IEEE 754!
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                If <span className="mono">f</span> is continuous and <span className="mono">f(a)</span> and{' '}
                <span className="mono">f(b)</span> have opposite signs, the <strong>Intermediate Value Theorem (IVT)</strong>{' '}
                guarantees at least one root <span className="mono">r* ∈ (a, b)</span>. Notice the subtlety for even-multiplicity
                roots like <span className="mono">(x − 1)² = 0</span>: the graph merely kisses zero without changing sign,
                so no bracketing method can detect it.
              </p>
              <p>
                How many bisection steps to reach FP64 precision (<span className="mono">~10⁻¹⁶</span>) from a unit interval?{' '}
                <span className="mono">log₂(10¹⁶) ≈ 53</span> steps — completely predictable, rock-solid, and slow!
              </p>
            </div>
          ),
        },
        {
          id: 'num-4-1-1-worked',
          title: 'Worked Example: 4 Bisection Steps on x² − 2 = 0 & the Regula Falsi Trap',
          subtitle: 'Watch the bracket width halve exactly — and see why naive secant-bracketing (Regula Falsi) gets stuck.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Bisection on f(x) = x² − 2, initial bracket [1, 2] (true √2 ≈ 1.41421)"
                columns={['Field', 'Value', 'Transition']}
                steps={[
                  { label: 'Step 1', summary: 'm = 1.5, f(1.5) = +0.25 > 0 → replace b.', status: 'normal', state: { a: '1.0', b: '2.0', m: '1.5000', fm: '+0.2500', width: '1.0000' } },
                  { label: 'Step 2', summary: 'm = 1.25, f(1.25) = −0.4375 < 0 → replace a.', status: 'normal', state: { a: '1.0', b: '1.5', m: '1.2500', fm: '-0.4375', width: '0.5000' } },
                  { label: 'Step 3', summary: 'm = 1.375, f(1.375) = −0.1094 < 0 → replace a.', status: 'normal', state: { a: '1.25', b: '1.5', m: '1.3750', fm: '-0.1094', width: '0.2500' } },
                  { label: 'Step 4', summary: 'm = 1.4375, f(1.4375) = +0.0664 > 0 → replace b. Width cut 8×!', status: 'ok', state: { a: '1.375', b: '1.5', m: '1.4375', fm: '+0.0664', width: '0.1250' } },
                ]}
              />
              <Callout kind="pitfall" title="Why Plain Regula Falsi (False Position) Fails in Practice">
                Regula Falsi draws a straight chord between <span className="mono">(a, f(a))</span> and{' '}
                <span className="mono">(b, f(b))</span> and keeps the sub-interval with a sign change. On any strictly
                convex or concave curve (like <span className="mono">x¹⁰ − 1</span> on <span className="mono">[0, 1.3]</span>),
                <strong>one endpoint stays frozen forever</strong>, turning convergence painfully slower than Bisection!
                (Illinois/Anderson–Björck halve the stale endpoint’s function value to break the freeze.)
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice also how testing the sign change safely avoids overflow/underflow: instead of writing{' '}
                <span className="mono">if (f(a) * f(m) &lt; 0)</span> (which overflows when <span className="mono">|f| &gt; 10¹⁵⁴</span>!),
                write <span className="mono">if (signbit(fa) != signbit(fm))</span>.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'newton-secant-multiple-roots',
      number: '4.1.2',
      title: 'Newton–Raphson Quadratic Convergence, Secant & Multiple-Root Breakdown',
      depth: 'mechanism',
      summary:
        'Prove Newton’s p = 2 error squaring, compute 3 digits-doubling steps by hand, diagnose multiple-root collapse, and use Secant when f′(x) is unavailable.',
      terms: ['Newton-Raphson', 'quadratic convergence', 'multiple root', 'secant method', 'golden ratio'],
      slides: [
        {
          id: 'num-4-1-2-derivation',
          title: 'Taylor Proof: Why Newton–Raphson Doubles Digits Every Step',
          subtitle: 'Exact quadratic error recursion e_{k+1} ≈ (f″(r) / 2f′(r)) · e_k².',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Convergence Rate of Newton x_{k+1} = x_k − f(x_k) / f′(x_k)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Expand f(r) around x_k (where f(r) = 0)',
                  tex: String.raw`0 = f(r) = f(x_k) + f'(x_k)(r - x_k) + \frac{f''(\xi)}{2}(r - x_k)^2`,
                  note: 'Here e_k = x_k − r is the current error, and ξ lies between x_k and r.',
                },
                {
                  label: 'Step 2 — Divide by f′(x_k) (assuming simple root f′(r) ≠ 0)',
                  tex: String.raw`x_k - \frac{f(x_k)}{f'(x_k)} - r = \frac{f''(\xi)}{2 f'(x_k)} e_k^2 \implies e_{k+1} \approx \frac{f''(r)}{2 f'(r)} e_k^2`,
                  note: 'If |e_k| = 10⁻⁴, the next error is ~10⁻⁸, then 10⁻¹⁶ — full FP64 accuracy in 4–5 steps!',
                },
                {
                  label: 'Step 3 — Multiple Root Failure (f(x) = (x−r)^m, m ≥ 2)',
                  tex: String.raw`x_{k+1} - r = e_k - \frac{e_k^m}{m e_k^{m-1}} = \left(1 - \frac{1}{m}\right) e_k \quad (\text{ONLY LINEAR!})`,
                  note: 'For a triple root (m = 3), error shrinks only by 2/3 each step! Fix: modified Newton x − m·f/f′ or apply Newton to g(x) = f(x)/f′(x).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Work 3 Newton steps on <span className="mono">f(x) = x² − 2</span> starting at <span className="mono">x₀ = 2</span>:
              </p>
              <ul>
                <li><span className="mono">x₁ = 2 − (4−2)/4 = 1.5</span> (error: 8.6×10⁻²)</li>
                <li><span className="mono">x₂ = 1.5 − (2.25−2)/3 = 1.416667</span> (error: 2.5×10⁻³)</li>
                <li><span className="mono">x₃ = 1.41421569</span> (error: 2.1×10⁻⁶)</li>
                <li><span className="mono">x₄ = 1.41421356237469</span> (error: <strong>1.6×10⁻¹²</strong> — 12 correct digits in 4 steps!)</li>
              </ul>
              <p>
                <strong>Secant method:</strong> when <span className="mono">f′(x)</span> is expensive or unknown, replace
                the tangent with a finite-difference slope <span className="mono">(f(x_k) − f(x_{'{k−1}'})) / (x_k − x_{'{k−1}'})</span>.
                It uses only <strong>1 new f evaluation per step</strong> and achieves superlinear order equal to the{' '}
                <strong>golden ratio φ = (1 + √5)/2 ≈ 1.618</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'num-4-1-2-check',
          title: 'Newton Failure Modes & Mastery Check',
          subtitle: 'Recognize when bare Newton blows up, oscillates, or crawls.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Flat Derivative (f′ ≈ 0)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Tangent shoots off to <span className="mono">±10¹⁵</span> into a completely unrelated basin.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2-Cycle Oscillation</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    On <span className="mono">x³ − 2x + 2 = 0</span> starting at <span className="mono">x₀ = 0</span>,
                    Newton loops <span className="mono">0 → 1 → 0 → 1</span> forever!
                  </p>
                </div>
              </div>
              <CheckQuestion
                prompt="When applying standard Newton–Raphson to f(x) = (x − 1)³ = 0 (a root of multiplicity m = 3), how does the error behave near x = 1?"
                options={[
                  { id: 'a', label: 'It converges cubically (error cubes each step).' },
                  { id: 'b', label: 'It converges quadratically, identical to a simple root.' },
                  { id: 'c', label: 'It diverges immediately on the first step.' },
                  { id: 'd', label: 'It degrades to linear convergence with error shrinking by a factor of (1 − 1/3) = 2/3 per step.' },
                ]}
                correctId="d"
                explanation="At a multiple root f'(r) = 0, so the quadratic proof breaks down. Substituting f(x) = (x-1)³ gives x_{k+1} - 1 = (2/3)(x_k - 1). Applying Newton to f(x)/f'(x) turns the multiple root into a simple root and restores quadratic speed."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Remember: Newton’s quadratic speed is <em>local</em> — outside the basin of attraction it offers zero
                guarantees. That is precisely why production libraries wrap fast interpolation inside a rock-solid
                bracket: <strong>Brent’s method (<span className="mono">brentq</span>)</strong>.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'brentq-newton-krylov',
      number: '4.1.3',
      title: 'Brent’s Hybrid (brentq) & Multivariate Newton–Krylov (JFNK)',
      depth: 'sota',
      summary:
        'Dissect scipy.optimize.brentq’s 5 safety guards and see how large-scale PDE/ML systems solve F(x) = 0 without ever storing the Jacobian matrix.',
      terms: ['brentq', 'inverse quadratic interpolation', 'Dekker-Brent', 'Newton-Krylov', 'JFNK'],
      slides: [
        {
          id: 'num-4-1-3-brent',
          title: 'Inside Production brentq: The Best of Bisection, Secant & IQI',
          subtitle: 'Richard Brent (1973): guaranteed convergence of Bisection + superlinear speed of Inverse Quadratic Interpolation.',
          tag: 'Production Code',
          visual: (
            <CodeWalkthrough
              title="Brent's Hybrid Method Core Step Selection (Python / SciPy brentq logic)"
              filename="brent_step.py"
              language="python"
              code={`# Maintain bracket [b, c] with |f(b)| <= |f(c)|; a is previous iterate
xm = 0.5 * (c - b)
if abs(e) >= tol and abs(fa) > abs(fb):
    s = fb / fa
    if a == c:
        # Only 2 distinct points: Secant step
        p = 2.0 * xm * s
        q = 1.0 - s
    else:
        # 3 distinct points: Inverse Quadratic Interpolation (IQI)
        q = fa / fc; r = fb / fc
        p = s * (2.0 * xm * q * (q - r) - (b - a) * (r - 1.0))
        q = (q - 1.0) * (r - 1.0) * (s - 1.0)
    # Accept proposed step ONLY if inside safe shrinking window:
    if p > 0: q = -q
    p = abs(p)
    if 2.0 * p < min(3.0 * xm * q - abs(tol * q), abs(e * q)):
        e = d; d = p / q     # Accept fast interpolation step!
    else:
        d = xm; e = d        # Reject -> fallback to Bisection!
else:
    d = xm; e = d            # Stalled -> force Bisection!`}
              steps={[
                {
                  title: 'Adaptive interpolation: Secant or IQI',
                  lines: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
                  explanation: 'Brent fits a sideways parabola x = P(y) through (f(a), a), (f(b), b), (f(c), c) and evaluates x = P(0) — zero square roots and order ~1.839!',
                },
                {
                  title: 'Safety window & bisection fallback',
                  lines: [17, 18, 19, 20, 22],
                  explanation: 'If the interpolated jump is too close to the bracket edge or fails to cut step size by half compared to two steps ago, Brent immediately forces a Bisection step!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Every engineer who uses <span className="mono">scipy.optimize.brentq</span>, <span className="mono">R::uniroot</span>,
                or <span className="mono">MATLAB fzero</span> relies on Richard Brent’s 1973 gem. It fixes the stalling
                bug of Dekker’s method by ensuring that if two consecutive steps don’t shrink the step size by at least
                a factor of 2, it forces a guaranteed Bisection halving. Worst-case step count is at most{' '}
                <span className="mono">N²</span> in contrived cases and usually ~5–9 function evaluations in practice —
                <strong>with zero derivatives required</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'num-4-1-3-jfnk',
          title: 'Multivariate Root Finding: Newton–Krylov (JFNK)',
          subtitle: 'Solve million-variable nonlinear systems F(x) = 0 without ever allocating an N×N Jacobian!',
          tag: 'SOTA',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MathFormula display tex={String.raw`\underbrace{J(x_k)}_{\text{never formed!}} \Delta x_k = -F(x_k), \qquad J(x_k) v \;\approx\; \frac{F(x_k + \varepsilon v) - F(x_k)}{\varepsilon}`} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why Explicit Jacobians Fail at Scale</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    For a 3D fluid mesh with <span className="mono">N = 10⁶</span> variables, a dense Jacobian needs{' '}
                    <strong>8 TB</strong> of RAM and <span className="mono">O(10¹⁸)</span> FLOPs to invert.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>JFNK: Outer Newton + Inner GMRES</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Krylov solvers like GMRES only need matrix-vector products <span className="mono">Jv</span>! We
                    approximate <span className="mono">Jv</span> with one finite difference (optimal step{' '}
                    <span className="mono">ε ≈ √u · (1 + ‖x‖) / ‖v‖</span>) — or exact forward-mode AD (JVP)!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="In Jacobian-Free Newton–Krylov (JFNK), why is the finite-difference perturbation chosen near ε ≈ √u ≈ 10⁻⁸ (in FP64) instead of ε = u ≈ 10⁻¹⁶?"
                  options={[
                    { id: 'a', label: 'To balance O(ε) Taylor truncation error against O(u/ε) catastrophic cancellation rounding error.' },
                    { id: 'b', label: 'Because FP64 cannot store numbers smaller than 10⁻⁸.' },
                    { id: 'c', label: 'To force the solver to behave like Bisection.' },
                    { id: 'd', label: 'Because GMRES requires integer matrix-vector products.' },
                  ]}
                  correctId="a"
                  explanation="At ε = 10⁻¹⁶, F(x + εv) rounds back to F(x) so (F(x+εv) - F(x))/ε is 100% noise. Minimizing ε + u/ε with respect to ε yields the classic optimum ε* ≈ √u ≈ 1.5e-8."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Modern scientific ML frameworks (JAX <span className="mono">jax.jvp</span>, PyTorch{' '}
                <span className="mono">torch.func.jvp</span>) eliminate the finite-difference truncation error altogether
                using <strong>forward-mode automatic differentiation</strong> to compute <span className="mono">Jv</span>{' '}
                exactly to machine precision in a single pass!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
