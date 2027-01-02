import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  MetricChart,
  StateTrace,
  MathFormula,
  Fragment,
} from '@/primitives';
import { EpsilonDeltaLimitLab } from './labs/EpsilonDeltaLimitLab';

function DiscontinuityTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Three types of discontinuities: removable hole, jump step cliff, and essential oscillation"
    >
      {/* Card 1: Removable */}
      <rect x="12" y="14" width="234" height="192" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="129" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">1. Removable (Hole)</text>
      <line x1="34" y1="154" x2="224" y2="154" stroke="var(--text-faint)" strokeWidth="1" />
      <line x1="129" y1="54" x2="129" y2="164" stroke="var(--text-faint)" strokeWidth="1" />
      <path d="M 42 142 L 123 98 M 135 91 L 214 54" stroke="var(--text)" strokeWidth="2.5" />
      <circle cx="129" cy="95" r="5.5" fill="var(--bg-stage)" stroke="var(--accent)" strokeWidth="2.4" />
      <circle cx="129" cy="134" r="4.5" fill="var(--danger)" />
      <text x="129" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">lim exists, but f(c) ≠ L</text>
      <text x="129" y="196" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">(x²−1)/(x−1) at x=1</text>

      {/* Card 2: Jump */}
      <rect x="263" y="14" width="234" height="192" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="380" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">2. Jump (Step Cliff)</text>
      <line x1="285" y1="154" x2="475" y2="154" stroke="var(--text-faint)" strokeWidth="1" />
      <line x1="380" y1="54" x2="380" y2="164" stroke="var(--text-faint)" strokeWidth="1" />
      <path d="M 294 128 L 374 128" stroke="var(--text)" strokeWidth="2.5" />
      <path d="M 380 78 L 464 78" stroke="var(--text)" strokeWidth="2.5" />
      <circle cx="380" cy="128" r="5" fill="var(--bg-stage)" stroke="var(--warn)" strokeWidth="2.2" />
      <circle cx="380" cy="78" r="5" fill="var(--warn)" />
      <text x="380" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Left &amp; right limits disagree</text>
      <text x="380" y="196" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">⌊x⌋, Heaviside, quantizer</text>

      {/* Card 3: Essential / Infinite */}
      <rect x="514" y="14" width="234" height="192" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="631" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">3. Essential / Infinite</text>
      <line x1="536" y1="154" x2="726" y2="154" stroke="var(--text-faint)" strokeWidth="1" />
      <line x1="631" y1="54" x2="631" y2="164" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M 544 140 Q 598 136, 616 58 M 646 158 Q 664 80, 718 70" fill="none" stroke="var(--text)" strokeWidth="2.4" />
      <text x="631" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Blows up or oscillates wildly</text>
      <text x="631" y="196" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">1/x or sin(1/x) at x=0</text>
    </svg>
  );
}

function IvtEvtSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Intermediate Value Theorem crossing y equals u and Extreme Value Theorem hitting max and min on closed interval a to b"
    >
      {/* Left: IVT */}
      <rect x="14" y="14" width="356" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">IVT: Continuous Curves Cannot Teleport</text>
      <line x1="48" y1="168" x2="342" y2="168" stroke="var(--text-faint)" strokeWidth="1.2" />
      <line x1="56" y1="112" x2="334" y2="112" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="48" y="116" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--accent)">u</text>
      <path d="M 76 156 C 145 148, 175 88, 232 96 C 272 102, 290 74, 316 62" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      <circle cx="76" cy="156" r="5" fill="var(--ok)" />
      <circle cx="316" cy="62" r="5" fill="var(--ok)" />
      <circle cx="176" cy="112" r="5.5" fill="var(--accent)" stroke="var(--bg-stage)" strokeWidth="1.8" />
      <line x1="176" y1="112" x2="176" y2="168" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="76" y="185" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a</text>
      <text x="176" y="185" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">c (f(c)=u)</text>
      <text x="316" y="185" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">b</text>

      {/* Right: EVT */}
      <rect x="390" y="14" width="356" height="192" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="568" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">EVT: Closed [a, b] Guarantees Min &amp; Max</text>
      <line x1="424" y1="168" x2="718" y2="168" stroke="var(--text-faint)" strokeWidth="1.2" />
      <path d="M 448 118 C 492 52, 540 58, 578 134 C 608 176, 650 120, 694 82" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      <circle cx="448" cy="118" r="4.5" fill="var(--purple)" />
      <circle cx="694" cy="82" r="4.5" fill="var(--purple)" />
      <circle cx="510" cy="68" r="6" fill="var(--ok)" stroke="var(--bg-stage)" strokeWidth="1.8" />
      <circle cx="614" cy="152" r="6" fill="var(--danger)" stroke="var(--bg-stage)" strokeWidth="1.8" />
      <text x="510" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Global Max</text>
      <text x="614" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">Global Min</text>
      <text x="448" y="185" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a (closed)</text>
      <text x="694" y="185" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">b (closed)</text>
    </svg>
  );
}

const FLOAT_STABILITY_CODE = `import math

def sigmoid_naive(x: float) -> float:
    return 1.0 / (1.0 + math.exp(-x))  # overflows when x < -709 (fp64) or -89 (fp32/bf16)!

def sigmoid_safe(x: float) -> float:
    if x >= 0.0:
        z = math.exp(-x)
        return 1.0 / (1.0 + z)
    z = math.exp(x)
    return z / (1.0 + z)  # always calls exp() on a non-positive argument!

def one_minus_cos_over_x2_naive(x: float) -> float:
    return (1.0 - math.cos(x)) / (x * x)  # loses ALL digits near x = 1e-8!

def one_minus_cos_over_x2_safe(x: float) -> float:
    s = math.sin(x * 0.5)
    return 2.0 * (s * s) / (x * x)  # exact identity, converges cleanly to 0.5`;

export const continuityAndFloatCliffsTopic: Topic = {
  id: 'continuity-and-float-cliffs',
  number: '1.2',
  title: 'Continuity, IVT/EVT & IEEE 754 Float Cliffs',
  summary:
    'Pointwise and uniform continuity, Intermediate & Extreme Value Theorems, hand-worked bisection root finding, Lipschitz regularity, and how finite IEEE 754 floats introduce discrete step cliffs and overflow.',
  status: 'ready',
  sections: [
    {
      id: 'calc-01-continuity-ivt-evt',
      number: '1.2.1',
      title: 'Continuity, IVT, EVT & Uniform Continuity',
      depth: 'concept',
      summary:
        'Three-part definition of continuity, discontinuity taxonomy, IVT & EVT guarantees, hand-worked Bisection root finding, and uniform vs. Lipschitz continuity.',
      terms: ['Continuity', 'IVT', 'EVT', 'Compact Interval', 'Uniform Continuity', 'Lipschitz Constant'],
      slides: [
        {
          id: 'calc-01-cont-primer',
          title: 'Continuity: When the Limit Matches the Actual Value',
          subtitle: 'No holes, no jumps, no vertical blows-up — the mathematical license to plug in safely.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Continuity at c guarantees you can swap taking a limit with evaluating f directly.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  Suppose your server latency crosses from <strong>−1 ms under budget</strong> to{' '}
                  <strong>+2 ms over budget</strong>, or you need the guaranteed worst-case loss over a
                  closed parameter range <MathFormula tex="[a, b]" />. When can we promise an exact
                  crossing exists (<strong>IVT</strong>) and an exact maximum is attained (<strong>EVT</strong>)?
                  Whenever the function is <strong>continuous</strong> on a closed, bounded interval!
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Three-Point Continuity Checklist at x = c</div>
                  <MathFormula tex="f \text{ continuous at } c \iff \lim_{x \to c} f(x) = f(c)" display />
                  <div className="lab-grid-3" style={{ marginTop: '0.5rem' }}>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <strong>1. Defined</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        <MathFormula tex="f(c)" /> must actually exist (no division by zero hole).
                      </div>
                    </div>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <strong>2. Limit Exists</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Left &amp; right limits match at finite <MathFormula tex="L" /> (no jump or blow-up).
                      </div>
                    </div>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <strong>3. Agreement</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        That limit <MathFormula tex="L" /> equals <MathFormula tex="f(c)" /> exactly.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">IVT (Intermediate Value Theorem)</div>
                    <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                      Continuous on <MathFormula tex="[a, b]" />? Every height <MathFormula tex="u" /> between{' '}
                      <MathFormula tex="f(a)" /> and <MathFormula tex="f(b)" /> is hit at some{' '}
                      <MathFormula tex="c \in [a, b]" />.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">EVT (Extreme Value Theorem)</div>
                    <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                      Continuous on <em>compact</em> (closed + bounded) <MathFormula tex="[a, b]" />? Both a
                      true global minimum and global maximum are attained inside <MathFormula tex="[a, b]" />.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of continuity as the &ldquo;no teleportation&rdquo; law. Every polynomial, sine/cosine, exponential, and composition of continuous functions is continuous on its domain. If you break any one of the three checklist items — undefined, mismatched sides, or wrong dot height — continuity snaps.
              </p>
              <p>
                Notice why <strong>closed</strong> brackets <MathFormula tex="[a, b]" /> matter for EVT: on the open interval <MathFormula tex="(0, 1)" />, the continuous function <MathFormula tex="f(x) = x" /> approaches 1 and 0 yet never actually attains either extreme!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-cont-diagrams',
          title: 'Discontinuity Taxonomy & Geometric IVT / EVT',
          subtitle: 'Spot how a curve breaks, and see why closed intervals guarantee roots and extrema.',
          tag: 'Visual Mental Model',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <DiscontinuityTaxonomySvg />
              <IvtEvtSvg />
            </div>
          ),
          notes: (
            <div>
              <p>
                In the top row, compare all three failure modes. A <strong>removable discontinuity</strong> can be patched by redefining a single point; a <strong>jump discontinuity</strong> (like rounding/quantization or <code>floor(x)</code>) permanently tears the graph; an <strong>essential/infinite discontinuity</strong> either shoots to <MathFormula tex="\pm\infty" /> or oscillates too fast to settle.
              </p>
              <p>
                In the bottom row, IVT (left) guarantees at least one crossing <MathFormula tex="c" /> whenever <MathFormula tex="u" /> lies strictly between <MathFormula tex="f(a)" /> and <MathFormula tex="f(b)" /> — notice there could be multiple crossings, just never zero. EVT (right) guarantees both a peak and a valley on <MathFormula tex="[a, b]" />, either inside the interior or at the endpoints <MathFormula tex="a, b" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-bisection-worked',
          title: 'Worked by Hand: Bisection Root Finding via IVT',
          subtitle: 'Find a root of f(x) = x³ − x − 1 on [1, 2] by halving the bracket four times.',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="IVT Bisection Trace: f(x) = x³ − x − 1"
              columns={['Bracket Variable', 'Value', 'Change']}
              steps={[
                {
                  label: 'Init [1, 2]',
                  summary: 'f(1) = −1 < 0 and f(2) = +5 > 0. Sign change guarantees a root in (1, 2) by IVT.',
                  status: 'normal',
                  state: {
                    '[a, b]': '[1.000, 2.000]',
                    'midpoint m': '1.500',
                    'f(m)': '+0.875',
                    'max error (b−a)/2': '0.500',
                  },
                },
                {
                  label: 'Step 2 [1, 1.5]',
                  summary: 'f(1.5) > 0, so replace b ← 1.5. Root stays trapped inside [1.0, 1.5].',
                  status: 'normal',
                  state: {
                    '[a, b]': '[1.000, 1.500]',
                    'midpoint m': '1.250',
                    'f(m)': '−0.297',
                    'max error (b−a)/2': '0.250',
                  },
                },
                {
                  label: 'Step 3 [1.25, 1.5]',
                  summary: 'f(1.25) < 0, so replace a ← 1.25. Bracket width is now 0.25.',
                  status: 'normal',
                  state: {
                    '[a, b]': '[1.250, 1.500]',
                    'midpoint m': '1.375',
                    'f(m)': '+0.225',
                    'max error (b−a)/2': '0.125',
                  },
                },
                {
                  label: 'Step 4 [1.25, 1.375]',
                  summary: 'f(1.375) > 0, replace b ← 1.375. True root is ≈ 1.3247 (within ±0.0625 already!).',
                  status: 'ok',
                  state: {
                    '[a, b]': '[1.250, 1.375]',
                    'midpoint m': '1.3125',
                    'f(m)': '−0.052',
                    'max error (b−a)/2': '0.0625',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Verify each midpoint evaluation by hand: <MathFormula tex="1.5^3 - 1.5 - 1 = 3.375 - 2.5 = +0.875" />. Because every step cuts the bracket exactly in half, after <MathFormula tex="k" /> iterations the error is guaranteed <MathFormula tex="\le \frac{b_0 - a_0}{2^k}" /> — completely immune to flat slopes or wild curvature.
              </p>
              <p>
                To reach IEEE 754 float64 precision (<MathFormula tex="\approx 10^{-16}" />), bisection needs only about <MathFormula tex="53" /> evaluations (<MathFormula tex="2^{-53} \approx 1.1 \times 10^{-16}" />). That is why production root finders like Brent&apos;s method pair fast secant/Newton steps with bisection as an ironclad fallback!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-uniform-lipschitz',
          title: 'Uniform Continuity, Lipschitz Bounds & Retrieval Check',
          subtitle: 'When one single δ works everywhere across the entire domain.',
          tag: 'Formal Theory',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Uniform Continuity (Heine–Cantor)</div>
                  <MathFormula tex="\forall\,\varepsilon > 0,\ \exists\,\delta(\varepsilon) > 0:\ |x - y| < \delta \implies |f(x) - f(y)| < \varepsilon" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    <MathFormula tex="\delta" /> cannot shrink depending on location <MathFormula tex="x" />!{' '}
                    <strong>Heine–Cantor Theorem:</strong> Every continuous function on a closed, bounded interval <MathFormula tex="[a, b]" /> is automatically uniformly continuous.
                    <br />• Counterexample on open <MathFormula tex="(0, 1]" />: <MathFormula tex="f(x) = 1/x" /> gets infinitely steep near 0.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Lipschitz Continuity (Global Speed Limit)</div>
                  <MathFormula tex="|f(x) - f(y)| \le K\,|x - y| \quad \forall\,x, y \in D" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    Here <MathFormula tex="K \ge 0" /> caps the maximum secant slope everywhere. Notice the strict hierarchy:
                    <br /><strong>Lipschitz ⇒ Uniformly Continuous ⇒ Continuous</strong>.
                    <br />• Example: <MathFormula tex="\sin(x)" /> is 1-Lipschitz; <MathFormula tex="\sqrt{x}" /> on <MathFormula tex="[0, 1]" /> is uniformly continuous (Hölder-½) yet NOT Lipschitz (infinite slope at 0).
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="Which function is continuous on its stated domain, yet FAILS to be uniformly continuous?"
                options={[
                  { id: 'a', label: 'f(x) = 1/x on the open interval (0, 1]', detail: 'Unbounded slope as x approaches 0⁺.' },
                  { id: 'b', label: 'f(x) = x² on the closed interval [−5, 5]', detail: 'Compact domain [−5, 5].' },
                  { id: 'c', label: 'f(x) = sin(x) on all of ℝ', detail: 'Bounded slope |cos x| ≤ 1 everywhere.' },
                  { id: 'd', label: 'f(x) = √x on the closed interval [0, 1]', detail: 'Steep at 0, yet compact domain.' },
                ]}
                correctId="a"
                explanation="By Heine–Cantor, options (b) and (d) are guaranteed uniformly continuous because their domains are closed and bounded [a, b]. Option (c) is 1-Lipschitz on all of ℝ, hence uniformly continuous. For f(x) = 1/x on (0, 1], choosing x = 1/n and y = 1/(n+1) gives |x − y| → 0 while |f(x) − f(y)| = 1 forever."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Uniform continuity is the exact hidden assumption that makes <strong>Riemann integration</strong> (Chapter 3) work and lets neural network engineers bound robustness: if a network is <MathFormula tex="K" />-Lipschitz (for example via spectral normalization), a tiny input perturbation <MathFormula tex="\|\delta\|" /> cannot blow up the output by more than <MathFormula tex="K\|\delta\|" />.
              </p>
              <p>
                Even subtle cases matter: <MathFormula tex="f(x) = \sqrt{x}" /> on <MathFormula tex="[0, 1]" /> is <em>not</em> Lipschitz (its tangent turns vertical at <MathFormula tex="0" />), yet it <em>is</em> uniformly continuous because <MathFormula tex="|\sqrt{x} - \sqrt{y}| \le \sqrt{|x - y|}" />.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-01-ieee-float-cliffs',
      number: '1.2.2',
      title: 'IEEE 754 Float Cliffs & Numerical Reality',
      depth: 'internals',
      summary:
        'Why hardware floats cannot model ℝ continuously, bit layouts of FP64/FP32/BF16, catastrophic cancellation and exp overflow, stabilized Python implementations, interactive ε–δ/Float lab, and Staff production triage.',
      terms: ['IEEE 754', 'bfloat16 (BF16)', 'ULP', 'Catastrophic Cancellation', 'Log-Sum-Exp'],
      slides: [
        {
          id: 'calc-01-float-bits',
          title: 'Real Numbers vs. Hardware Bits: FP64, FP32 & BF16',
          subtitle: 'Every floating-point format is a finite discrete grid — not a continuum.',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <BitField
                title="IEEE 754 float64 (64 bits — ~15.9 decimal digits of precision)"
                segments={[
                  { id: 'f64-s', name: 'Sign', bits: '63', value: '1 bit', tone: 'danger', description: '0 for positive, 1 for negative (−0.0 exists distinctly from +0.0).' },
                  { id: 'f64-e', name: 'Exponent', bits: '62:52', value: '11 bits', tone: 'warn', description: 'Bias 1023. Range ~10⁻³⁰⁸ to 10⁺³⁰⁸. exp(x) overflows above x ≈ 709.78.' },
                  { id: 'f64-m', name: 'Mantissa (Fraction)', bits: '51:0', value: '52 bits', tone: 'ok', description: 'Hidden leading 1 gives 53 bits of significand: machine epsilon ε = 2⁻⁵² ≈ 2.22×10⁻¹⁶.' },
                ]}
              />
              <BitField
                title="bfloat16 / BF16 (16 bits — AI training standard, ~2.4 decimal digits)"
                segments={[
                  { id: 'bf16-s', name: 'S', bits: '15', value: '1b', tone: 'danger', description: 'Sign bit.' },
                  { id: 'bf16-e', name: 'Exponent', bits: '14:7', value: '8 bits', tone: 'warn', description: 'Same 8-bit exponent range as FP32! Bias 127. exp(x) overflows past x ≈ 88.72.' },
                  { id: 'bf16-m', name: 'Mant', bits: '6:0', value: '7 bits', tone: 'accent', description: 'Only 7 fraction bits: machine epsilon ε = 2⁻⁷ ≈ 0.0078 (0.78% step cliff!).' },
                ]}
              />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.83rem', lineHeight: 1.5 }}>
                <strong>Value Formula (Normal numbers):</strong>{' '}
                <MathFormula tex="x = (-1)^s \cdot 2^{\,e - \text{bias}} \cdot \left(1 + \frac{m}{2^p}\right)" />{' '}
                — where <MathFormula tex="p" /> is mantissa bits (<MathFormula tex="52, 23, 7" />). Notice the spacing between adjacent representable numbers near <MathFormula tex="x" /> is{' '}
                <MathFormula tex="\operatorname{ulp}(x) = 2^{\lfloor \log_2|x| \rfloor - p}" />. So in BF16,{' '}
                <MathFormula tex="1.0 + 0.003 = 1.0" /> — taking <MathFormula tex="\delta \to 0" /> literally stalls!
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Click any bit segment above to inspect its exact role. Modern LLM training (2024–2026) favors <strong>BF16</strong> over FP16 because BF16 keeps FP32&apos;s huge 8-bit exponent range (avoiding instant gradient overflow/underflow) at half the memory bandwidth. The hidden price is that BF16 has only <strong>7 mantissa bits</strong>: near <MathFormula tex="1.0" />, the very next representable float is <MathFormula tex="1.0078125" />!
              </p>
              <p>
                That means on real silicon, the calculus assumption &ldquo;for every <MathFormula tex="\delta &gt; 0" />&rdquo; breaks as soon as <MathFormula tex="\delta &lt; \operatorname{ulp}(x)/2" />. Adding a tiny perturbation rounds back to zero change.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-ulp-metrics',
          title: 'Machine Epsilon, Step Cliffs & Overflow Ceilings',
          subtitle: 'Comparing orders of magnitude of relative precision across standard floating-point formats.',
          tag: 'Quantitative Scale',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <MetricChart
                title="Relative Step Gap (Machine Epsilon ε = 2⁻ᵖ) — Smaller Is Smoother"
                defaultScale="log"
                items={[
                  { label: 'FP8 (E4M3)', sublabel: '3 mantissa bits (inference)', value: 125_000_000_000_000, displayValue: '0.125 (12.5%)', tone: 'danger' },
                  { label: 'BF16', sublabel: '7 mantissa bits (LLM training)', value: 7_812_500_000_000, displayValue: '7.81 × 10⁻³', tone: 'warn' },
                  { label: 'FP16', sublabel: '10 mantissa bits (max 65,504)', value: 976_562_500_000, displayValue: '9.77 × 10⁻⁴', tone: 'purple' },
                  { label: 'FP32', sublabel: '23 mantissa bits (standard GPU)', value: 119_209_289, displayValue: '1.19 × 10⁻⁷', tone: 'accent' },
                  { label: 'FP64', sublabel: '52 mantissa bits (scientific CPU)', value: 0.222, displayValue: '2.22 × 10⁻¹⁶', tone: 'ok' },
                ]}
                footnote="Bar scale plotted in multiples of 10⁻¹⁵ so FP64 through FP8 span 14+ orders of magnitude visibly. Remember FP16 also overflows past exp(11.09) ≈ 65,504!"
              />
              <Callout kind="research" title="2024–2026 Mixed-Precision Reality">
                <div style={{ fontSize: '0.82rem' }}>
                  Blackwell-class accelerators compute dot products in <strong>FP8/FP4</strong> yet ALWAYS accumulate running sums and softmax denominators in <strong>FP32</strong>. Why? Because summing 10,000 tiny terms in BF16 hits the step cliff (<MathFormula tex="\text{large} + \text{small} = \text{large}" />) — destroying limit convergence and causing loss stagnation!
                </div>
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the dramatic <strong>14 orders of magnitude</strong> gap between FP64 and FP8. In FP8 (E4M3), adjacent numbers near <MathFormula tex="1.0" /> are separated by <MathFormula tex="12.5\%" /> — huge discrete cliffs. That works for noisy matrix multiplies in neural networks only when reductions (means, variances, softmax normalizers) are promoted to FP32!
              </p>
              <p>
                Keep these three magic overflow thresholds for <MathFormula tex="\exp(x)" /> in mind: <strong>FP16 overflows at 11.09</strong>, <strong>FP32 / BF16 at 88.72</strong>, and <strong>FP64 at 709.78</strong>.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-stability-code',
          title: 'Eliminating Overflow & Cancellation in Code',
          subtitle: 'Algebraically equivalent formulas behave identically on ℝ — and completely differently on IEEE 754 silicon.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Stabilizing Sigmoid and Trigonometric Limits"
              filename="numeric_limits.py"
              language="python"
              code={FLOAT_STABILITY_CODE}
              steps={[
                {
                  title: 'Naive Sigmoid Overflow',
                  lines: [3, 4],
                  tag: 'BUG',
                  explanation: 'When x = −1000, −x = +1000, so math.exp(1000) raises OverflowError (or returns +inf in NumPy/PyTorch), even though the true limit is simply 0.0!',
                },
                {
                  title: 'Branch-Split Safe Sigmoid',
                  lines: [6, 7, 8, 9, 10, 11],
                  tag: 'FIX',
                  explanation: 'For x ≥ 0, evaluate exp(−x) ∈ (0, 1]. For x < 0, multiply numerator and denominator by exp(x) so exp is ONLY ever called on non-positive numbers — guaranteed bounded and finite.',
                },
                {
                  title: 'Catastrophic Cancellation',
                  lines: [13, 14],
                  tag: 'BUG',
                  explanation: 'Near x = 1e−8 in FP64, cos(x) rounds to 1.0000000000000000 because 1 − x²/2 falls below 2⁻⁵³. Subtracting 1.0 − 1.0 returns 0.0 instead of the true limit 0.5!',
                },
                {
                  title: 'Half-Angle Identity Rewrite',
                  lines: [16, 17, 18],
                  tag: 'FIX',
                  explanation: 'Replacing 1 − cos(x) with 2 sin²(x/2) removes the destructive subtraction entirely. At x = 1e−8, sin(5e−9) ≈ 5e−9 keeps full 16-digit precision and returns 0.5 exactly.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Step through all four highlights. This is one of the highest-leverage skills connecting real analysis to production engineering: whenever two nearly equal numbers are subtracted (<strong>catastrophic cancellation</strong>), leading significant digits cancel and rounding noise takes over 100% of the answer.
              </p>
              <p>
                The exact same half-angle trick generalizes to <strong>log-sum-exp</strong> in ML: <MathFormula tex="\log\sum e^{x_i} = m + \log\sum e^{x_i - m}" /> where <MathFormula tex="m = \max_i x_i" />, ensuring the largest exponent is <MathFormula tex="e^0 = 1" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-interactive-lab',
          title: 'Interactive Lab: Play the ε–δ Game & Test Float Cliffs',
          subtitle: 'Switch between the continuous ε–δ proof sandbox and the discrete IEEE 754 staircase.',
          tag: 'Interactive Lab',
          visual: <EpsilonDeltaLimitLab />,
          notes: (
            <div>
              <p>
                Try these three guided experiments right inside the lab:
              </p>
              <ol>
                <li>Select <strong>x²</strong>, lower <MathFormula tex="\varepsilon" /> to <code>0.35</code>, and try setting <MathFormula tex="\delta = 0.25" /> — watch the failure witness jump out on the <em>right</em> side first (where slope is steeper!). Then click <strong>Auto-pick valid δ</strong>.</li>
                <li>Select <strong>sin(1/x)</strong> and shrink <MathFormula tex="\delta" /> all the way to <code>0.02</code> — notice it still FAILS because the wave hits ±1 infinitely often.</li>
                <li>Switch to the <strong>Float Cliff</strong> tab, choose <strong>BF16</strong>, drag the exponent slider to <code>x = 90</code> to trigger <code>+Infinity</code> overflow, and watch how ULP step spacing grows proportionally with <MathFormula tex="10^k" />.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'calc-01-triage-check',
          title: 'Staff Production Triage & Retrieval Check',
          subtitle: 'Diagnosing NaN storms, stalled BF16 updates, and broken continuity assumptions in live systems.',
          tag: 'Production Triage',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Callout kind="pitfall" title="Incident: Sudden NaN Loss at Step 42,000">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    A single unclipped logit reaches <code>+92.4</code> in BF16. Calling <code>exp(92.4)</code> overflows past <code>88.72</code> to <code>+Inf</code>, producing <code>Inf / Inf = NaN</code> that poisons every gradient on the next backward pass.
                  </div>
                </Callout>
                <Callout kind="production" title="Mitigation Checklist">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    1) Use fused log-sum-exp / subtract <code>max(logits)</code> in FP32.<br />
                    2) Keep optimizer master weights in FP32 so small updates do not fall under BF16&apos;s ULP cliff.<br />
                    3) Never use exact float equality (<code>a == b</code>); test <code>|a − b| ≤ atol + rtol·|b|</code>.
                  </div>
                </Callout>
              </div>

              <CheckQuestion
                prompt="In FP64 (ε_mach ≈ 2.22×10⁻¹⁶), a developer computes (1.0 - math.cos(x)) / (x * x) at x = 1e-8 expecting ~0.5, and gets 0.0 instead. What caused this?"
                options={[
                  { id: 'a', label: 'x = 1e-8 underflows to subnormal zero in FP64', detail: 'Too small to represent.' },
                  { id: 'b', label: 'The mathematical limit as x → 0 actually equals 0', detail: 'Numerator shrinks faster than x².' },
                  { id: 'c', label: 'cos(x) overflows to +Inf for small angles', detail: 'Trig instability near zero.' },
                  { id: 'd', label: 'Catastrophic cancellation: 1 − x²/2 ≈ 1 − 5×10⁻¹⁷ rounds to 1.0 in FP64', detail: 'The difference falls below half an ULP at 1.0.' },
                ]}
                correctId="d"
                explanation="FP64 represents 1e-8 with full precision (subnormal floor is ~5e-324), and the true limit is 1/2. However, cos(1e-8) ≈ 1 − 5×10⁻¹⁷, whose offset from 1.0 is smaller than FP64's step spacing (1.11×10⁻¹⁶ below 1.0), so cos(1e-8) rounds to 1.0 and 1.0 − 1.0 collapses to 0.0."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how every real-world numerical incident maps cleanly back to the pure concepts of Chapter 1: <strong>discrete step cliffs</strong> explain stalled updates (<code>w + lr·g == w</code>), <strong>cancellation</strong> breaks naive difference quotients, and <strong>finite range ceilings</strong> break naive exponentials.
              </p>
              <p>
                Next chapter builds directly on this foundation by asking: once a limit exists cleanly, what does the limit of a difference quotient measure — and how fast can we approximate smooth functions with polynomials and dual numbers?
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
