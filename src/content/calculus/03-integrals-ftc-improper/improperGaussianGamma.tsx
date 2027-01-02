import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { RiemannFtcIntegralLab } from './labs/RiemannFtcIntegralLab';

function ImproperTypesSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Type 1 improper integral over infinite domain and Type 2 improper integral with a vertical asymptote"
    >
      {/* Left: Type 1 */}
      <rect x="14" y="12" width="356" height="181" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="192" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Type 1: Infinite Domain [1, ∞)</text>
      <line x1="46" y1="158" x2="344" y2="158" stroke="var(--text-faint)" strokeWidth="1.3" />
      <path d="M 76 158 L 76 62 C 130 120, 210 144, 336 150 L 336 158 Z" fill="var(--accent)" opacity="0.24" />
      <path d="M 76 62 C 130 120, 210 144, 336 150" fill="none" stroke="var(--text)" strokeWidth="2.5" />
      <line x1="276" y1="54" x2="276" y2="158" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="276" y="176" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">cutoff R → ∞</text>
      <text x="76" y="176" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>

      {/* Right: Type 2 */}
      <rect x="390" y="12" width="356" height="181" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="568" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Type 2: Vertical Asymptote on (0, 1]</text>
      <line x1="422" y1="158" x2="720" y2="158" stroke="var(--text-faint)" strokeWidth="1.3" />
      <line x1="452" y1="48" x2="452" y2="158" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />
      <path d="M 464 52 C 482 110, 560 132, 680 138 L 680 158 L 464 158 Z" fill="var(--purple)" opacity="0.24" />
      <path d="M 464 52 C 482 110, 560 132, 680 138" fill="none" stroke="var(--text)" strokeWidth="2.5" />
      <line x1="464" y1="48" x2="464" y2="158" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 3" />
      <text x="488" y="176" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">ε → 0⁺</text>
      <text x="680" y="176" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
    </svg>
  );
}

export const improperGaussianGammaTopic: Topic = {
  id: 'improper-gaussian-gamma',
  number: '3.2',
  title: 'Improper Integrals, Gaussian, Gamma & Stirling Bounds',
  summary:
    'Integrating over infinite tails and vertical blow-ups via limits, p-tests and comparison tests, the polar proof of ∫ e^(−x²) dx = √π, the Gamma function Γ(z), Stirling’s approximation, and continuous PDF tail bounds.',
  status: 'ready',
  sections: [
    {
      id: 'calc-03-improper-ptests',
      number: '3.2.1',
      title: 'Improper Integrals & p-Tests',
      depth: 'mechanism',
      summary:
        'Replacing ∞ and singularities with limits, the opposite p-test thresholds at p = 1 for tails vs. singularities, and comparison tests.',
      terms: ['Improper Integral', 'Type 1 / Type 2', 'p-Test', 'Comparison Test'],
      slides: [
        {
          id: 'calc-03-improper-primer',
          title: 'Can an Infinitely Long Region Have Finite Area?',
          subtitle: 'Replace ∞ (or a blow-up point) with a finite cutoff, integrate normally, then take the limit!',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Every improper integral is defined as a limit of ordinary definite integrals — never plug in ∞ directly.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <ImproperTypesSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Type 1 Tail p-Test on [1, ∞)</div>
                    <MathFormula tex="\int_1^{\infty} \frac{1}{x^p}\,dx \;\text{ converges} \iff p > 1" display />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      When <MathFormula tex="p &gt; 1" />, value equals <MathFormula tex="\frac{1}{p - 1}" />. At <MathFormula tex="p = 1" />, <MathFormula tex="\ln(R) \to +\infty" /> diverges!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Type 2 Singularity p-Test on (0, 1]</div>
                    <MathFormula tex="\int_0^{1} \frac{1}{x^p}\,dx \;\text{ converges} \iff p < 1" display />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      <strong>Notice the flip!</strong> Near 0, <MathFormula tex="1/\sqrt{x}" /> (<MathFormula tex="p=0.5" />) converges to <MathFormula tex="2" />, while <MathFormula tex="1/x" /> diverges!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)', fontSize: '0.82rem' }}>
                  <strong>Two-sided trap:</strong> For <MathFormula tex="\int_{-\infty}^{\infty} f(x)\,dx" />, split at 0 and require <em>BOTH</em> halves to converge independently. The naive symmetric limit <MathFormula tex="\lim_{R\to\infty}\int_{-R}^R x\,dx = 0" /> (Cauchy Principal Value) does NOT make <MathFormula tex="\int_{-\infty}^\infty x\,dx" /> convergent!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize the geometric contrast between the two <MathFormula tex="p" />-tests: far away at <MathFormula tex="x \to \infty" />, you need <strong>bigger</strong> <MathFormula tex="p &gt; 1" /> so the curve flattens down fast. Close to zero at <MathFormula tex="x \to 0^+" />, you need <strong>smaller</strong> <MathFormula tex="p &lt; 1" /> so the vertical spike isn&apos;t too fat! And <MathFormula tex="p = 1" /> (<MathFormula tex="1/x" />) fails at <em>both</em> ends.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-comparison-check',
          title: 'Comparison Tests & Retrieval Check',
          subtitle: 'Prove an ugly integral converges by capping it below a simple convergent benchmark.',
          tag: 'Test Strategy & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Direct Comparison Test (for 0 ≤ f(x) ≤ g(x))</div>
                <div style={{ fontSize: '0.82rem', lineHeight: 1.55 }}>
                  • If the <strong>bigger</strong> integral <MathFormula tex="\int g" /> converges <MathFormula tex="\implies" /> smaller <MathFormula tex="\int f" /> converges!
                  <br />• If the <strong>smaller</strong> integral <MathFormula tex="\int f" /> diverges <MathFormula tex="\implies" /> bigger <MathFormula tex="\int g" /> diverges!
                  <br />• <strong>Classic demo:</strong> For <MathFormula tex="x \ge 1" />, <MathFormula tex="0 \le e^{-x^2} \le e^{-x}" />. Since <MathFormula tex="\int_1^\infty e^{-x}\,dx = e^{-1} &lt; \infty" />, the Gaussian tail MUST converge even without an antiderivative!
                </div>
              </div>

              <CheckQuestion
                prompt="Which improper integral CONVERGES to a finite real number?"
                options={[
                  { id: 'a', label: '∫₁^∞ (1 / x) dx', detail: 'p = 1 on [1, ∞).' },
                  { id: 'b', label: '∫₀¹ (1 / √x) dx', detail: 'p = 1/2 < 1 on (0, 1] ⇒ [2√x]₀¹ = 2.' },
                  { id: 'c', label: '∫₀¹ (1 / x²) dx', detail: 'p = 2 > 1 near zero.' },
                  { id: 'd', label: '∫₁^∞ (1 / √x) dx', detail: 'p = 1/2 < 1 on [1, ∞).' },
                ]}
                correctId="b"
                explanation="On (0, 1], ∫ x^(−p) dx converges iff p < 1. For 1/√x, p = 1/2 < 1: lim_{ε→0⁺} [2√1 − 2√ε] = 2. All three other options diverge (a) logarithmically, (c) like 1/ε → ∞, and (d) like 2√R → ∞."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Another subtle trap: watch out for hidden interior singularities! Writing <MathFormula tex="\int_{-1}^{1} \frac{1}{x^2}\,dx = [-1/x]_{-1}^{1} = -2" /> is catastrophically wrong because a positive function cannot have a negative area! Always check for poles inside <MathFormula tex="[a, b]" /> before blindly applying FTC II.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-03-gaussian-gamma-stirling',
      number: '3.2.2',
      title: 'Gaussian Integral, Gamma Function & Stirling Bounds',
      depth: 'internals',
      summary:
        'Computing ∫ e^(−x²) dx = √π via polar coordinates, generalizing factorial with Γ(z), Stirling’s approximation error decay, continuous PDF tail bounds, interactive lab, and Staff triage.',
      terms: ['Gaussian Integral', 'Gamma Function Γ(z)', 'Stirling’s Approximation', 'Continuous PDF Tail', 'lgamma'],
      slides: [
        {
          id: 'calc-03-gaussian-proof',
          title: 'Worked by Hand: The Famous Gaussian Integral equals √π',
          subtitle: 'e^(−x²) has no elementary antiderivative — square it and switch to polar coordinates!',
          tag: 'Iconic Derivation',
          visual: (
            <Derivation
              title="Poisson’s Trick: Proving I = ∫_{−∞}^{∞} e^(−x²) dx = √π"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Square the integral using independent variables x and y',
                  tex: 'I^2 = \\left(\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx\\right)\\left(\\int_{-\\infty}^{\\infty} e^{-y^2}\\,dy\\right) = \\iint_{\\mathbb{R}^2} e^{-(x^2 + y^2)}\\,dx\\,dy',
                  note: 'Since the integrand is non-negative, Tonelli’s theorem lets us combine into a 2D integral.',
                },
                {
                  label: 'Switch to polar coordinates (x² + y² = r², dx dy = r dr dθ)',
                  tex: 'I^2 = \\int_0^{2\\pi} \\int_0^{\\infty} e^{-r^2}\\, r\\,dr\\,d\\theta',
                  note: 'The Jacobian factor r is pure magic — it hands us the exact u-substitution du = 2r dr!',
                },
                {
                  label: 'Substitute u = r² (du = 2r dr)',
                  tex: 'I^2 = 2\\pi \\int_0^{\\infty} \\frac{1}{2} e^{-u}\\,du = \\pi \\big[-e^{-u}\\big]_0^{\\infty} = \\pi(0 - (-1)) = \\pi',
                  note: 'The factor of 2 in 2π cancels the 1/2 cleanly!',
                },
                {
                  label: 'Take the positive square root',
                  tex: 'I = \\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi} \\implies \\frac{1}{\\sqrt{2\\pi\\sigma^2}} \\int_{-\\infty}^{\\infty} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}\\,dx = 1',
                  note: 'Rescaling x = (t − μ)/(√2 σ) immediately normalizes the Gaussian probability density!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Every normal distribution bell curve in statistics, diffusion models, and heat equations carries that mysterious <MathFormula tex="1/\sqrt{2\pi}" /> constant solely because of the 4 steps above. (Notice we will formalize the polar Jacobian <MathFormula tex="r\,dr\,d\theta" /> in Chapter 6 — here just picture a thin circular ring of circumference <MathFormula tex="2\pi r" /> and thickness <MathFormula tex="dr" />!)
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-gamma-stirling',
          title: 'The Gamma Function Γ(z) & Stirling’s Approximation',
          subtitle: 'Extending discrete factorial n! into a smooth analytic curve — and bounding it tightly for large n.',
          tag: 'Special Functions',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Gamma Function Definition (z &gt; 0)</div>
                  <MathFormula tex="\Gamma(z) := \int_0^{\infty} t^{z-1} e^{-t}\,dt" display />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    • IBP yields <MathFormula tex="\Gamma(z+1) = z\,\Gamma(z)" />.
                    <br />• With <MathFormula tex="\Gamma(1) = 1" />, integers give <MathFormula tex="\Gamma(n+1) = n!" />.
                    <br />• Setting <MathFormula tex="t = x^2" /> gives <MathFormula tex="\Gamma(\tfrac{1}{2}) = 2\int_0^\infty e^{-x^2}dx = \sqrt{\pi}" />!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Stirling&apos;s Bound &amp; PDF Tail Bounds</div>
                  <MathFormula tex="\sqrt{2\pi n}\left(\frac{n}{e}\right)^n e^{\frac{1}{12n+1}} < n! < \sqrt{2\pi n}\left(\frac{n}{e}\right)^n e^{\frac{1}{12n}}" display />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    For standard normal <MathFormula tex="Z \sim \mathcal{N}(0, 1)" />, Mills&apos; ratio bounds the tail integral cleanly:
                    <MathFormula tex="\frac{1}{\sqrt{2\pi}}\int_t^\infty e^{-x^2/2}dx \le \frac{1}{t\sqrt{2\pi}} e^{-t^2/2}\ (t > 0)" display />
                  </div>
                </div>
              </div>

              <MetricChart
                title="Stirling’s Relative Error |n! − S(n)| / n! (Shrinks Like 1 / (12n))"
                defaultScale="linear"
                items={[
                  { label: 'n = 1', sublabel: '1! = 1 vs 0.9221', value: 7.786, displayValue: '7.79%', tone: 'danger' },
                  { label: 'n = 2', sublabel: '2! = 2 vs 1.9190', value: 4.05, displayValue: '4.05%', tone: 'warn' },
                  { label: 'n = 5', sublabel: '5! = 120 vs 118.02', value: 1.65, displayValue: '1.65%', tone: 'purple' },
                  { label: 'n = 10', sublabel: '10! = 3.63M', value: 0.83, displayValue: '0.83%', tone: 'accent' },
                  { label: 'n = 100', sublabel: '1/(12×100)', value: 0.083, displayValue: '0.083%', tone: 'ok' },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how useful the <strong>Gaussian tail bound</strong> is: instead of numerically integrating to infinity, replacing <MathFormula tex="1 \le x/t" /> inside <MathFormula tex="\int_t^\infty e^{-x^2/2}\,dx" /> turns the integrand into <MathFormula tex="\frac{1}{t} x e^{-x^2/2}" />, whose exact antiderivative is simply <MathFormula tex="-\frac{1}{t} e^{-x^2/2}" />! At <MathFormula tex="t = 5" /> (5-sigma!), the tail probability is guaranteed under <MathFormula tex="\frac{1}{5\sqrt{2\pi}}e^{-12.5} \approx 3 \times 10^{-7}" />.
              </p>
              <p>
                And in log space, Stirling gives <MathFormula tex="\ln(n!) = n\ln n - n + \frac{1}{2}\ln(2\pi n) + O(1/n)" />, which underpins entropy derivations in Information Theory and algorithm lower bounds (<MathFormula tex="\Omega(n \log n)" /> comparison sorting).
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-interactive-lab',
          title: 'Interactive Lab: Riemann/Darboux Sums & Improper p-Test',
          subtitle: 'Watch Darboux gaps collapse, compare Trapezoid vs. Left, and cross the p = 1 cliff.',
          tag: 'Interactive Lab',
          visual: <RiemannFtcIntegralLab />,
          notes: (
            <div>
              <p>
                Try switching between <strong>Darboux L/U</strong> and <strong>Trapezoid</strong> on <code>x² on [0, 2]</code> at <code>n = 6</code> — notice how Trapezoid already beats Left by an order of magnitude! Then click <strong>p-Test &amp; Stirling</strong> and drag <code>p</code> from <code>0.95</code> to <code>1.05</code> with <code>R = 1000</code> to watch the integral swing from diverging past 10 to converging cleanly!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-03-triage-check',
          title: 'Staff Production Triage & Retrieval Check',
          subtitle: 'Preventing factorial overflow with lgamma and handling unbounded tails safely in code.',
          tag: 'Production Triage',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Callout kind="pitfall" title="171! Overflows FP64 to +Infinity">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    Computing binomial probabilities <MathFormula tex="\binom{1000}{500} p^{500} (1-p)^{500}" /> naively yields <code>Inf * 0.0 = NaN</code>! Never evaluate raw factorials or Gamma directly in production.
                  </div>
                </Callout>
                <Callout kind="production" title="Always Compute in Log-Space via lgamma">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    Use <code>math.lgamma(n + 1)</code> (Lanczos/Stirling approximation accurate to ~15 digits) so <MathFormula tex="\ln\binom{n}{k} = \operatorname{lgamma}(n+1) - \operatorname{lgamma}(k+1) - \operatorname{lgamma}(n-k+1)" />, then exponentiate once at the end!
                  </div>
                </Callout>
              </div>

              <CheckQuestion
                prompt="Using Γ(z + 1) = z · Γ(z) and Γ(1/2) = √π, what is the exact value of Γ(5/2)?"
                options={[
                  { id: 'a', label: '(5/2)√π', detail: 'Multiply directly by 5/2.' },
                  { id: 'b', label: '√π / 2', detail: 'Halve once.' },
                  { id: 'c', label: '(3/4)√π', detail: 'Γ(5/2) = (3/2) · Γ(3/2) = (3/2) · (1/2) · √π.' },
                  { id: 'd', label: '(15/8)√π', detail: 'One extra factor of 5/2.' },
                ]}
                correctId="c"
                explanation="Apply the recursion Γ(z + 1) = z Γ(z) twice: Γ(5/2) = (3/2) Γ(3/2) = (3/2)(1/2) Γ(1/2) = (3/4)√π. A common off-by-one slip is using 5/2 instead of 3/2 (remember Γ(n + 1) = n!, not (n+1)!)."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                With Chapter 3 complete, you now hold all three pillars of single-variable analysis: <strong>limits</strong>, <strong>derivatives</strong>, and <strong>integrals</strong>. Chapter 4 asks the next natural question: what happens when we add <em>infinitely many</em> terms or represent curves as sums of sines and cosines?
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
