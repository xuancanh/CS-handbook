import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  MathFormula,
} from '@/primitives';
import { ComplexStepGaussQmcLab } from './labs/ComplexStepGaussQmcLab';

function DiffCliffSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="V-shaped error cliff for finite differences vs flat machine-precision line for complex-step differentiation"
    >
      {/* Axes */}
      <line x1="72" y1="22" x2="72" y2="202" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="72" y1="202" x2="718" y2="202" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="395" y="232" textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
        Step size h (10⁻¹⁶ on left  →  10⁻¹ on right)
      </text>
      <text x="20" y="112" textAnchor="middle" fontSize="11.5" fill="var(--text-muted)" transform="rotate(-90 20 112)">
        log₁₀ Relative Error
      </text>

      {/* Grid labels */}
      {[
        { y: 34, label: '10⁰' },
        { y: 76, label: '10⁻⁴' },
        { y: 118, label: '10⁻⁸' },
        { y: 160, label: '10⁻¹²' },
        { y: 196, label: '10⁻¹⁶' },
      ].map((g) => (
        <g key={g.label}>
          <line x1="72" y1={g.y} x2="718" y2={g.y} stroke="var(--border)" strokeDasharray="3 3" />
          <text x="62" y={g.y + 4} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {g.label}
          </text>
        </g>
      ))}

      {/* Shaded cancellation vs truncation zones */}
      <rect x="74" y="24" width="320" height="176" fill="var(--danger-soft)" opacity="0.32" />
      <rect x="394" y="24" width="322" height="176" fill="var(--warn-soft)" opacity="0.28" />
      <text x="234" y="46" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--danger)">
        Rounding / Cancellation Zone (ε/h dominates)
      </text>
      <text x="555" y="46" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--warn)">
        Truncation Zone (hᵖ dominates)
      </text>

      {/* Forward diff V-curve */}
      <polyline points="82,36 394,120 704,42" fill="none" stroke="var(--danger)" strokeWidth="2.8" />
      <circle cx="394" cy="120" r="5" fill="var(--danger)" />
      <rect x="318" y="88" width="152" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="394" y="104" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--danger)">
        Forward min: O(ε¹/²) ≈ 10⁻⁸
      </text>

      {/* Central diff V-curve */}
      <polyline points="82,38 515,152 704,78" fill="none" stroke="var(--warn)" strokeWidth="2.6" strokeDasharray="7 4" />
      <circle cx="515" cy="152" r="5" fill="var(--warn)" />
      <rect x="442" y="158" width="150" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="517" y="174" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--warn)">
        Central min: O(ε²/³) ≈ 10⁻¹¹
      </text>

      {/* Complex-step flatline */}
      <line x1="82" y1="192" x2="545" y2="192" stroke="var(--ok)" strokeWidth="3.2" />
      <polyline points="545,192 704,92" fill="none" stroke="var(--ok)" strokeWidth="3.2" />
      <rect x="108" y="162" width="212" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="214" y="178" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--ok)">
        Complex-step: flat at O(ε) ≈ 10⁻¹⁶
      </text>
    </svg>
  );
}

function DualVsComplexDiagramSvg() {
  return (
    <svg
      viewBox="0 0 760 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of finite differences, complex-step perturbation, and dual numbers forward-mode AD"
    >
      {/* Box 1: Finite Difference */}
      <rect x="16" y="18" width="228" height="154" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="130" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Finite Difference
      </text>
      <text x="130" y="66" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        (f(x+h) − f(x)) / h
      </text>
      <text x="130" y="96" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Two nearly equal floats
      </text>
      <text x="130" y="114" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        subtract → bits cancel!
      </text>
      <rect x="46" y="130" width="168" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="130" y="147" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--danger)">
        Floor: 8 digits (FP64)
      </text>

      {/* Box 2: Complex Step */}
      <rect x="266" y="18" width="228" height="154" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="380" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Complex-Step (i² = −1)
      </text>
      <text x="380" y="66" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        Im(f(x + i·h)) / h
      </text>
      <text x="380" y="96" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Derivative lives in orthogonal
      </text>
      <text x="380" y="114" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        imaginary lane: NO subtraction
      </text>
      <rect x="296" y="130" width="168" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="380" y="147" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--ok)">
        Floor: 15–16 digits (FP64)
      </text>

      {/* Box 3: Dual Numbers */}
      <rect x="516" y="18" width="228" height="154" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="630" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Dual Numbers (d² = 0)
      </text>
      <text x="630" y="66" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        f(x + 1·d) = f(x) + f&apos;(x)·d
      </text>
      <text x="630" y="96" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Drops O(h²) completely; works
      </text>
      <text x="630" y="114" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        even for non-analytic ops
      </text>
      <rect x="546" y="130" width="168" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="630" y="147" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--accent)">
        Exact forward-mode AD
      </text>
    </svg>
  );
}

export const diffAndComplexStepTopic: Topic = {
  id: 'diff-and-complex-step',
  number: '5.1',
  title: 'Numerical Differentiation & Complex-Step',
  summary:
    'Why shrinking the finite-difference step hits an O(ε^(1/2)) cancellation cliff, how complex-step differentiation eliminates subtraction to reach full IEEE 754 precision, and how dual numbers bridge to forward-mode AD.',
  status: 'ready',
  sections: [
    {
      id: 'fd-cancellation-cliff',
      number: '5.1.1',
      title: 'The Finite-Difference Step-Size Cliff',
      depth: 'concept',
      summary:
        'Start from first principles: why numerical derivatives trade truncation error against floating-point cancellation error.',
      terms: ['Finite difference', 'Truncation error', 'Catastrophic cancellation', 'Machine epsilon', 'Optimal step size'],
      slides: [
        {
          id: 'fd-primer',
          title: 'Why Shrinking h Makes Derivatives Worse',
          subtitle: 'Vocabulary primer: turning calculus limits into finite IEEE 754 arithmetic',
          tag: 'Primer',
          takeaway: 'Every real-valued finite difference balances two opposing forces: big h loses accuracy to curvature, tiny h loses digits to subtraction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.88rem' }}>
                  In calculus, <MathFormula tex="f'(x) = \lim_{h \to 0} \frac{f(x+h)-f(x)}{h}" />. On a computer, setting{' '}
                  <span className="mono">h = 10⁻¹⁶</span> produces garbage—often <strong>0.0</strong>!
                </span>
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Truncation Error</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    The math error from stopping the Taylor series early when <MathFormula tex="h > 0" />. Shrinks as <MathFormula tex="h" /> gets smaller.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Cancellation Error</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Subtracting two nearly identical floats <MathFormula tex="f(x+h) - f(x)" /> wipes out leading matching digits, amplifying rounding noise by <MathFormula tex="1/h" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">
                    Machine Epsilon (<span style={{ textTransform: 'none' }}>ε</span>)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Relative spacing of IEEE 754 floats near 1. In FP64, <MathFormula tex="\varepsilon \approx 2.22 \times 10^{-16}" /> (unit roundoff <MathFormula tex="u = \varepsilon/2" />).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                When you compute a derivative numerically, you cannot take a true limit <MathFormula tex="h \to 0" />. You have to pick a concrete floating-point step <MathFormula tex="h" />.
              </p>
              <p>
                The surprise for beginners is that smaller is <em>not</em> always better. Once <MathFormula tex="h" /> drops below a critical threshold, the two numbers <MathFormula tex="f(x+h)" /> and <MathFormula tex="f(x)" /> share most of their 53 significand bits. Subtracting them leaves mostly rounding dust, and dividing by the tiny <MathFormula tex="h" /> blows that dust up into a massive error spike.
              </p>
            </div>
          ),
        },
        {
          id: 'fd-v-curve',
          title: 'The V-Shaped Error Curve: Two Forces Collide',
          subtitle: 'Reading the log-log plot of truncation vs. rounding error',
          tag: 'Visual Model',
          takeaway: 'Forward difference bottoms out around √ε (losing half your precision digits); central difference bottoms out around ε^(2/3).',
          visual: <DiffCliffSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Walk left to right across the chart above:
              </p>
              <ul>
                <li><strong>Far right (Truncation Zone):</strong> <MathFormula tex="h" /> is large (say <MathFormula tex="10^{-1}" />). Curvature dominates, so the forward difference error falls linearly with <MathFormula tex="h" /> (slope 1 on a log-log plot).</li>
                <li><strong>Middle (Optimal Sweet Spot):</strong> The falling truncation line crosses the rising cancellation line. For forward difference in FP64, that minimum is at <MathFormula tex="h^* \approx 10^{-8}" />, leaving only ~8 accurate digits out of 16!</li>
                <li><strong>Far left (Cancellation Zone):</strong> Every extra factor of 10 smaller in <MathFormula tex="h" /> loses 1 more digit of precision until <MathFormula tex="f(x+h) = f(x)" /> in floating point and the slope collapses to 0.</li>
                <li><strong>Green flatline:</strong> Complex-step differentiation avoids subtracting <MathFormula tex="f(x)" /> altogether, so it stays nailed to machine precision all the way down to <MathFormula tex="h = 10^{-16}" /> (and even smaller, until underflow).</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'fd-worked-hand',
          title: 'Worked Example: Differentiating sin(x) at x = 1.0',
          subtitle: 'Tracking real lost digits with a pocket-calculator precision of 8 digits (FP32-like)',
          tag: 'Worked Example',
          takeaway: 'You can literally watch digits vanish in the numerator when h drops from 10⁻² to 10⁻⁶.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.86rem' }}>
                  Exact target: <MathFormula tex="f(x) = \sin(x),\; f'(1) = \cos(1) = 0.54030231\ldots" /> — pretend our float stores <strong>8 decimal digits</strong>.
                </span>
              </div>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Step h</th>
                      <th>sin(1 + h) (8 digits)</th>
                      <th>sin(1+h) − sin(1)</th>
                      <th>Quotient / h</th>
                      <th>Error</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">1e-1</td>
                      <td className="mono">0.89120736</td>
                      <td className="mono">0.04973638</td>
                      <td className="mono">0.49736380</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>4.29e-2 (truncation)</td>
                    </tr>
                    <tr className="state-trace-row changed">
                      <td className="mono">1e-4</td>
                      <td className="mono">0.84151302</td>
                      <td className="mono">0.00004204</td>
                      <td className="mono">0.54040000? (actual 0.54026)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>~4e-5 (near sweet spot!)</td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td className="mono">1e-7</td>
                      <td className="mono">0.84147104</td>
                      <td className="mono">0.00000006</td>
                      <td className="mono">0.60000000</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>5.97e-2 (only 1 digit left!)</td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td className="mono">1e-8</td>
                      <td className="mono">0.84147098</td>
                      <td className="mono">0.00000000</td>
                      <td className="mono">0.00000000</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>100% wrong!</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Note: using rounded <span className="mono">sin(1) = 0.84147098</span>, at <span className="mono">h = 10⁻⁴</span> the true <span className="mono">sin(1.0001) = 0.84152501</span>, giving <span className="mono">(0.84152501 − 0.84147098)/10⁻⁴ = 0.54030000</span> (relative error ~4×10⁻⁶). At <span className="mono">h = 10⁻⁷</span>, 7 of the 8 digits match and cancel!
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                With 8 decimal digits (essentially IEEE 754 <strong>float32</strong>, where <MathFormula tex="\varepsilon \approx 1.19 \times 10^{-7}" />), <MathFormula tex="\sqrt{\varepsilon} \approx 3.5 \times 10^{-4}" />.
              </p>
              <p>
                Look at the third row (<MathFormula tex="h = 10^{-7}" />): the difference <MathFormula tex="0.84147104 - 0.84147098 = 0.00000006" /> keeps only <strong>one significant digit</strong>. Dividing by <MathFormula tex="10^{-7}" /> turns a tiny 1-ULP rounding error into an answer of <MathFormula tex="0.6" /> instead of <MathFormula tex="0.5403" />—over 11% wrong!
              </p>
            </div>
          ),
        },
        {
          id: 'fd-optimal-h-derivation',
          title: 'Deriving the Optimal Step Size h* and Error Floor',
          subtitle: 'Balancing Taylor remainder against rounding amplification',
          tag: 'Derivation',
          takeaway: 'Forward difference achieves O(√ε); central difference cancels the quadratic term to reach O(ε^(2/3)).',
          visual: (
            <Derivation
              title="Optimal Step Size for Forward and Central Differences"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Forward difference total error bound',
                  tex: 'E_{\\text{fwd}}(h) \\le \\frac{M_2}{2}\\,h + \\frac{2\\,M_0\\,u}{h}',
                  note: 'Here M₀ ≈ |f(x)|, M₂ ≈ |f″(x)|, and u = ε/2 is unit roundoff (relative rounding error per evaluation).',
                },
                {
                  label: 'Minimize with respect to h',
                  tex: '\\frac{dE_{\\text{fwd}}}{dh} = \\frac{M_2}{2} - \\frac{2 M_0 u}{h^2} = 0 \\implies h^*_{\\text{fwd}} = 2\\sqrt{\\frac{M_0\\,u}{M_2}} \\propto \\sqrt{\\varepsilon}',
                  note: 'In FP64 (ε ≈ 2.2e-16), assuming O(1) scale, h* ≈ 1.5e-8. Always scale by max(|x|, 1) for large x!',
                },
                {
                  label: 'Substitute h* back for the error floor',
                  tex: 'E_{\\text{fwd}}(h^*) = 2\\sqrt{M_0 M_2 u} = O(\\varepsilon^{1/2}) \\approx 10^{-8}',
                  note: 'Half of all mantissa bits are permanently lost—even at the mathematically perfect step size.',
                },
                {
                  label: 'Central difference cancels the f″ term',
                  tex: '\\frac{f(x+h) - f(x-h)}{2h} = f\'(x) + \\frac{h^2}{6}f\'\'\'(x) + O\\!\\left(\\frac{u}{h}\\right) \\implies h^*_{\\text{ctr}} \\propto \\varepsilon^{1/3},\\; E^* \\propto \\varepsilon^{2/3}',
                  note: 'In FP64, h* ≈ 6e-6 and error floors around ~10⁻¹¹ (~11 digits). In FP32, only ~4–5 digits!',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly the exponent splits: a <MathFormula tex="p" />-th order finite difference has total error <MathFormula tex="O(h^p + \varepsilon/h)" />. Differentiating and setting to zero always yields <MathFormula tex="h^* \propto \varepsilon^{1/(p+1)}" /> and minimum error <MathFormula tex="O(\varepsilon^{p/(p+1)})" />.
              </p>
              <Callout kind="pitfall" title="Classic Production Bug: Unscaled h">
                Writing <span className="mono">h = 1e-8</span> works when <MathFormula tex="x \approx 1" />, but if <MathFormula tex="x = 10^{10}" />, then <span className="mono">x + 1e-8 === x</span> in IEEE 754 float64! Always scale step size: <MathFormula tex="h = \sqrt{\varepsilon} \cdot \max(|x|, 1)" />.
              </Callout>
            </div>
          ),
        },
      ],
    },
    {
      id: 'complex-step-and-dual',
      number: '5.1.2',
      title: 'Complex-Step Differentiation & Dual Numbers',
      depth: 'mechanism',
      summary:
        'Using the imaginary axis (i² = −1) to isolate the derivative without subtraction, plus the clean contrast to forward-mode AD dual numbers.',
      terms: ['Complex-step differentiation', 'Holomorphic function', 'Dual numbers', 'Forward-mode AD', 'Non-analytic trap'],
      slides: [
        {
          id: 'complex-step-intuition',
          title: 'Hiding the Derivative in an Orthogonal Lane',
          subtitle: 'Comparing finite differences, complex-step, and dual numbers side by side',
          tag: 'Mechanism',
          takeaway: 'If a perturbation sits in an orthogonal number component (i or d), f′(x) never mixes with f(x) so cancellation vanishes.',
          visual: <DualVsComplexDiagramSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Why did finite differences fail? Because <MathFormula tex="f(x)" /> and <MathFormula tex="h f'(x)" /> were added into the <strong>same real number</strong>, forcing <MathFormula tex="h f'(x)" /> to fit in the low-order bits of <MathFormula tex="f(x)" />.
              </p>
              <p>
                <strong>Complex-step differentiation</strong> (Lyness &amp; Moler 1967; Squire &amp; Trapp 1998) nudges the input into the imaginary direction: <MathFormula tex="x + i h" />. Because real and imaginary parts are stored in <em>separate</em> IEEE 754 floats, <MathFormula tex="h f'(x)" /> keeps its own full 53-bit significand and exponent—even when <MathFormula tex="h = 10^{-30}" />!
              </p>
              <p>
                <strong>Dual numbers</strong> go one step further: instead of <MathFormula tex="i^2 = -1" />, they define a nilpotent unit <MathFormula tex="d^2 = 0" />. That is literally forward-mode automatic differentiation (AD).
              </p>
            </div>
          ),
        },
        {
          id: 'complex-step-derivation',
          title: 'Taylor Proof of Complex-Step (Zero Subtraction!)',
          subtitle: 'Why Im(f(x + ih)) / h hits O(h²) truncation with zero O(ε/h) blowup',
          tag: 'Proof',
          takeaway: 'Dividing the imaginary part by h leaves f′(x) − (h²/6)f‴(x), so choosing h = 10⁻²⁰ makes truncation literally zero in FP64.',
          visual: (
            <Derivation
              title="Complex-Step Taylor Expansion for Holomorphic f"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Expand f(x + i h) around real x',
                  tex: 'f(x + ih) = f(x) + ih f\'(x) - \\frac{h^2}{2} f\'\'(x) - i\\frac{h^3}{6} f\'\'\'(x) + O(h^4)',
                  note: 'Requires f to be complex-analytic (holomorphic) near x and real-valued on the real axis.',
                },
                {
                  label: 'Take only the imaginary part',
                  tex: '\\operatorname{Im}\\big(f(x + ih)\\big) = h f\'(x) - \\frac{h^3}{6} f\'\'\'(x) + O(h^5)',
                  note: 'The f(x) term is purely real—it disappears completely without any subtraction!',
                },
                {
                  label: 'Divide by h',
                  tex: 'f\'(x) = \\frac{\\operatorname{Im}\\big(f(x + ih)\\big)}{h} + \\frac{h^2}{6} f\'\'\'(x) + O(h^4)',
                  note: 'Pick h = 10⁻²⁰ in FP64: then h² = 10⁻⁴⁰ ≪ ε, and h is still far above subnormal threshold (~2.2e-308).',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Read step 3 carefully—it feels like magic the first time you see it. Since <MathFormula tex="f(x + ih)" /> only pays an <MathFormula tex="O(h^2)" /> truncation error and <strong>zero</strong> cancellation error, setting <MathFormula tex="h = 10^{-20}" /> drives the truncation error to <MathFormula tex="10^{-40}" />, which is completely invisible inside IEEE 754 float64!
              </p>
              <Callout kind="invariant" title="Caveat: Non-Holomorphic Operations Break Complex-Step">
                Never blindly apply complex-step through <span className="mono">abs(z)</span>, complex conjugation, <span className="mono">max(a, b)</span> that compares complex magnitudes, or <span className="mono">Re(z)</span> branches. If a solver branches on <span className="mono">z.real &gt; 0</span> with analytic <span className="mono">z</span> vs <span className="mono">-z</span>, it still works; if it takes <span className="mono">Math.abs(z)</span>, replace it with <span className="mono">z.real &gt;= 0 ? z : -z</span>.
              </Callout>
            </div>
          ),
        },
        {
          id: 'complex-step-code',
          title: 'Production Implementation: Complex-Step vs. Finite Diff',
          subtitle: 'Verifying Jacobians and adjoint gradients to 15 digits in Python',
          tag: 'Code',
          takeaway: 'In scientific Python, complex-step is a 3-line unit-test oracle that beats finite-difference gradient checks by 7 orders of magnitude.',
          visual: (
            <CodeWalkthrough
              title="Complex-Step Gradient Oracle (Squire & Trapp Benchmark)"
              filename="complex_step_check.py"
              language="python"
              code={`import cmath, math

def f(x):
    return cmath.exp(x) / (cmath.sin(x)**3 + cmath.cos(x)**3)

def complex_step_deriv(func, x, h=1e-20):
    return func(complex(x, h)).imag / h

def central_diff(func, x, h=1e-6):
    return (func(x + h).real - func(x - h).real) / (2.0 * h)

# Guard against non-holomorphic abs() / min() / max()
def smooth_abs_complex(z: complex) -> complex:
    return z if z.real >= 0.0 else -z

x0 = 1.5
print("complex-step:", f"{complex_step_deriv(f, x0):.15f}")
print("central-diff:", f"{central_diff(f, x0):.15f}")`}
              steps={[
                {
                  title: 'Use complex-aware math library',
                  lines: [3, 4],
                  tag: 'HOLOMORPHIC',
                  explanation: 'Replace math.* with cmath.* (or NumPy array ops which natively propagate complex128). Every arithmetic op keeps the real and imaginary lanes separate.',
                },
                {
                  title: 'Tiny h = 1e-20 safely avoids underflow',
                  lines: [6, 7],
                  tag: 'NO CANCELLATION',
                  explanation: 'With h = 1e-20, h^2 = 1e-40 is totally obliterated relative to 1, while h stays 288 orders of magnitude above FP64 min normal (2.2e-308). Watch out if a function squares h (e.g., h^200 could underflow).',
                },
                {
                  title: 'Beware abs() and comparisons',
                  lines: [12, 14],
                  tag: 'TRAP',
                  explanation: 'Built-in abs(complex) returns sqrt(re^2 + im^2), which is purely real and erases the imaginary derivative! Branch on z.real instead.',
                },
                {
                  title: 'One-function oracle vs. central diff',
                  lines: [16, 18],
                  tag: 'CHECK',
                  explanation: 'Complex-step also costs just 1 complex evaluation (≈2–4× real cost) and matches analytical derivatives to ~15 significant digits—making it ideal for checking PDE/CFD adjoints.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                A famous trap in real-world codebases: developers swap <span className="mono">math.exp</span> for <span className="mono">np.exp</span>, pass <span className="mono">x + 1e-20j</span>, and get <span className="mono">0.0</span> derivative because somewhere inside the function there was a <span className="mono">pow(x, 2)</span> on <span className="mono">abs(x)</span> or a hidden <span className="mono">float(x)</span> cast.
              </p>
              <p>
                Second derivatives? Unfortunately, taking <MathFormula tex="\operatorname{Re}(f(x+ih)) - f(x)" /> brings back cancellation. For exact second derivatives, use <strong>multicomplex</strong> numbers (<MathFormula tex="i_1^2 = i_2^2 = -1" />) or forward-over-reverse AD.
              </p>
            </div>
          ),
        },
        {
          id: 'diff-check-q',
          title: 'Retrieval Check: Choosing h and Spotting Traps',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An engineer checks a PDE solver's Jacobian in IEEE 754 float64 using forward finite difference with h = 1e-12 and notices the test fails with ~1e-4 relative error. The solver evaluates f(x) ≈ 1.0."
              prompt="What is the primary cause of the 1e-4 error, and what is the cleanest fix?"
              options={[
                { id: 'a', label: 'Truncation error from the O(h) Taylor term is too large at h = 1e-12.', detail: 'Increase h to 1e-2 to cancel rounding.' },
                { id: 'b', label: 'Catastrophic cancellation amplified rounding noise by 1/h ≈ 10¹² (error ≈ ε/h ≈ 10⁻⁴).', detail: 'Use h ≈ √ε ≈ 1e-8 for forward diff, or switch to complex-step / AD.' },
                { id: 'c', label: 'IEEE 754 float64 cannot represent numbers smaller than 1e-10.', detail: 'Subnormals start at 1e-10.' },
                { id: 'd', label: 'Central difference at h = 1e-12 eliminates all cancellation error.', detail: 'Dividing by 2h removes subtraction.' },
              ]}
              correctId="b"
              explanation="At h = 1e-12 in FP64 (ε ≈ 2.2e-16), subtracting f(x+h) − f(x) wipes out ~12 of the 16 digits, leaving relative rounding error ≈ ε / h ≈ 2e-4. Using h ≈ √ε ≈ 1.5e-8 recovers ~8 digits; complex-step (or dual-number AD) eliminates subtraction and recovers ~15–16 digits."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Memorize the quick mental formula: in FP64, rounding error in a finite difference is roughly <MathFormula tex="10^{-16} / h" />. So <MathFormula tex="h = 10^{-12} \implies 10^{-4}" /> error, <MathFormula tex="h = 10^{-14} \implies 10^{-2}" /> error.
              </p>
            </div>
          ),
        },
        {
          id: 'diff-lab-slide',
          title: 'Interactive Lab: Watch the Cancellation Cliff Live',
          subtitle: 'Slide h from 10⁻¹ down to 10⁻¹⁶ on Squire & Trapp’s benchmark',
          tag: 'Interactive Lab',
          visual: <ComplexStepGaussQmcLab />,
          notes: (
            <div className="study-notes">
              <p>
                Try Tab 1 (<strong>Diff Step Cliff</strong>) first: drag <span className="mono">h</span> past <span className="mono">10⁻⁸</span> and watch forward difference bounce straight back up while complex-step stays rock solid at <span className="mono">~10⁻¹⁵</span>.
              </p>
              <p>
                Peek ahead at Tabs 2 and 3 too—we will explore Quadrature and Quasi-Monte Carlo right in the next topic!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
