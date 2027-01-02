import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function SecantToTangentSvg() {
  return (
    <svg
      viewBox="0 0 760 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Secant line connecting (a, f(a)) and (a+h, f(a+h)) rotating into the tangent line as h approaches zero"
    >
      <rect x="14" y="12" width="732" height="211" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Axes */}
      <line x1="64" y1="196" x2="500" y2="196" stroke="var(--text-faint)" strokeWidth="1.4" />
      <line x1="64" y1="26" x2="64" y2="196" stroke="var(--text-faint)" strokeWidth="1.4" />
      {/* Parabola-like curve */}
      <path d="M 90 184 Q 260 176 468 38" fill="none" stroke="var(--text)" strokeWidth="3" />
      {/* Tangent line at a (x=210, y=156) */}
      <line x1="115" y1="194" x2="430" y2="70" stroke="var(--ok)" strokeWidth="2.5" />
      {/* Secant line from (210,156) to (390,82) */}
      <line x1="170" y1="176" x2="440" y2="56" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 4" />
      {/* Right triangle for rise/run */}
      <line x1="210" y1="156" x2="390" y2="156" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1="390" y1="156" x2="390" y2="82" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 3" />

      <circle cx="210" cy="156" r="5.5" fill="var(--ok)" stroke="var(--bg-stage)" strokeWidth="1.8" />
      <circle cx="390" cy="82" r="5.5" fill="var(--accent)" stroke="var(--bg-stage)" strokeWidth="1.8" />

      <text x="210" y="213" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">a</text>
      <text x="390" y="213" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">a + h</text>
      <text x="300" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">run = h</text>
      <text x="400" y="122" fontSize="11" fontWeight="700" fill="var(--danger)">rise = f(a+h) − f(a)</text>

      {/* Legend box */}
      <rect x="524" y="34" width="204" height="162" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="538" y="60" fontSize="12" fontWeight="700" fill="var(--accent)">Secant (avg rate)</text>
      <text x="538" y="78" fontSize="10.5" fill="var(--text-secondary)">Slope across finite gap h</text>
      <text x="538" y="110" fontSize="12" fontWeight="700" fill="var(--ok)">Tangent (instant rate)</text>
      <text x="538" y="128" fontSize="10.5" fill="var(--text-secondary)">Limit as h → 0 pulls</text>
      <text x="538" y="144" fontSize="10.5" fill="var(--text-secondary)">the blue point onto green</text>
      <text x="538" y="174" fontSize="10.5" fontWeight="700" fill="var(--purple)">f′(a) = lim [f(a+h)−f(a)] / h</text>
    </svg>
  );
}

function RolleMvtSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Rolle theorem flat tangent and Mean Value Theorem tangent parallel to the secant chord"
    >
      {/* Left: Rolle */}
      <rect x="14" y="14" width="356" height="192" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="192" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Rolle&apos;s Theorem: f(a) = f(b)</text>
      <line x1="60" y1="146" x2="324" y2="146" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" />
      <path d="M 74 146 Q 192 26 310 146" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      <line x1="130" y1="86" x2="254" y2="86" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="74" cy="146" r="4.5" fill="var(--accent)" />
      <circle cx="310" cy="146" r="4.5" fill="var(--accent)" />
      <circle cx="192" cy="86" r="5.5" fill="var(--ok)" stroke="var(--bg-stage)" strokeWidth="1.8" />
      <text x="192" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">f′(c) = 0</text>
      <text x="74" y="168" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a</text>
      <text x="192" y="168" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">c</text>
      <text x="310" y="168" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">b</text>

      {/* Right: MVT */}
      <rect x="390" y="14" width="356" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="568" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">MVT: Tilted Secant Chord</text>
      <line x1="450" y1="158" x2="686" y2="84" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="5 3" />
      <path d="M 450 158 C 510 56, 610 54, 686 84" fill="none" stroke="var(--text)" strokeWidth="2.8" />
      <line x1="490" y1="108" x2="626" y2="65" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="450" cy="158" r="4.5" fill="var(--accent)" />
      <circle cx="686" cy="84" r="4.5" fill="var(--accent)" />
      <circle cx="556" cy="87" r="5.5" fill="var(--ok)" stroke="var(--bg-stage)" strokeWidth="1.8" />
      <text x="556" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">parallel! f′(c) = avg slope</text>
      <text x="450" y="176" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a</text>
      <text x="556" y="176" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">c</text>
      <text x="686" y="176" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">b</text>
    </svg>
  );
}

export const derivativesAndMvtTopic: Topic = {
  id: 'derivatives-and-mvt',
  number: '2.1',
  title: 'Derivatives, Differentiation Rules & Mean Value Theorem',
  summary:
    'From average rate of change to instantaneous tangent slope, product/quotient/chain/inverse/implicit rules, Rolle’s Theorem, the Mean Value Theorem, and concavity bounds.',
  status: 'ready',
  sections: [
    {
      id: 'calc-02-secant-to-tangent',
      number: '2.1.1',
      title: 'Secant-to-Tangent Intuition & Differentiation Rules',
      depth: 'concept',
      summary:
        'Why instantaneous velocity needs a limit, difference quotient vocabulary, hand-worked power and chain rules, and the complete 1D derivative toolkit.',
      terms: ['Derivative', 'Difference Quotient', 'Tangent Line', 'Chain Rule', 'Implicit Differentiation'],
      slides: [
        {
          id: 'calc-02-deriv-primer',
          title: 'What Is a Derivative? Instantaneous Sensitivity',
          subtitle: 'Average speed compares two timestamps; instantaneous speed zooms the gap h down to zero.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'The derivative f′(a) is the slope of the best straight-line approximation to f right at x = a.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  If a dropped ball sits at height <MathFormula tex="s(t) = 5t^2" /> meters after <MathFormula tex="t" /> seconds, between <MathFormula tex="t = 2" /> and <MathFormula tex="t = 3" /> it averages{' '}
                  <strong>25 m/s</strong>. What does its speedometer read at the exact instant{' '}
                  <MathFormula tex="t = 2" />? Plugging <MathFormula tex="h = 0" /> into{' '}
                  <MathFormula tex="[s(2+h) - s(2)]/h" /> gives <MathFormula tex="0/0" /> — we need the Chapter 1 limit!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Secant Slope</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      Slope of the straight line connecting two <em>separate</em> points <MathFormula tex="(a, f(a))" /> and <MathFormula tex="(a+h, f(a+h))" />.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Difference Quotient</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      The ratio <MathFormula tex="\frac{f(a+h) - f(a)}{h}" />, measuring output change per unit input nudge <MathFormula tex="h" />.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Notations (Same Object!)</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      Lagrange: <MathFormula tex="f'(x)" />
                      <br />
                      Leibniz: <MathFormula tex="\frac{df}{dx}" /> (great for chain rule units!)
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <MathFormula tex="f'(a) := \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} \quad \text{(when this finite limit exists)}" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    <strong>Key theorem:</strong> Differentiable at <MathFormula tex="a" /> <MathFormula tex="\implies" /> Continuous at <MathFormula tex="a" />. The reverse fails: <MathFormula tex="f(x) = |x|" /> is continuous at 0 yet has a sharp V-corner where left slope (−1) ≠ right slope (+1)!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly Chapter 2 stands on Chapter 1: the derivative is literally just a <MathFormula tex="0/0" /> limit of the difference quotient. Geometrically, zoom in far enough on any smooth curve and it looks completely straight — <MathFormula tex="f'(a)" /> is the slope of that zoomed-in line.
              </p>
              <p>
                Always remember the one-way implication: every differentiable function is continuous (because if the numerator didn&apos;t shrink to 0 as <MathFormula tex="h \to 0" />, dividing by <MathFormula tex="h" /> would blow up), whereas sharp corners like <MathFormula tex="\operatorname{ReLU}(x) = \max(0, x)" /> at <MathFormula tex="x = 0" /> are continuous yet non-differentiable!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-secant-svg',
          title: 'Visualizing the Limit: Secant Rotating into Tangent',
          subtitle: 'Shrinking h toward zero drags the second point smoothly along the curve.',
          tag: 'Visual Mental Model',
          visual: <SecantToTangentSvg />,
          notes: (
            <div>
              <p>
                Follow the purple horizontal leg (<code>run = h</code>) and the red vertical leg (<code>rise = f(a+h) − f(a)</code>). As you slide <MathFormula tex="a+h" /> closer to <MathFormula tex="a" /> from the right (and also from the left!), the dashed blue secant pivots smoothly until it locks onto the solid green tangent line.
              </p>
              <p>
                Remember: for <MathFormula tex="f'(a)" /> to exist, the <strong>two-sided</strong> limit must match — sliding in from <MathFormula tex="h \to 0^+" /> and from <MathFormula tex="h \to 0^-" /> must agree on one finite slope.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-deriv-worked',
          title: 'Worked by Hand: First-Principles Power & Chain Rule',
          subtitle: 'Watch the h in the denominator cancel cleanly before setting h → 0.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Example A: d/dx (x²) at x = a"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Plug into the difference quotient',
                      tex: '\\frac{(a + h)^2 - a^2}{h}',
                      note: 'Direct h = 0 gives 0/0, so expand the square first.',
                    },
                    {
                      label: 'Expand and cancel a²',
                      tex: '\\frac{a^2 + 2ah + h^2 - a^2}{h} = \\frac{h(2a + h)}{h}',
                      note: 'Because h ≠ 0 inside the limit, cancel h safely!',
                    },
                    {
                      label: 'Take the limit h → 0',
                      tex: '\\lim_{h \\to 0} (2a + h) = 2a',
                      note: 'At a = 3, the tangent slope is exactly 6.',
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Example B: Chain Rule on y = sin(x²)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Decompose into outer ∘ inner',
                      tex: 'u = g(x) = x^2, \\qquad y = f(u) = \\sin(u)',
                      note: 'Treat the inside expression u as a single intermediate variable.',
                    },
                    {
                      label: 'Differentiate each link separately',
                      tex: '\\frac{dy}{du} = \\cos(u), \\qquad \\frac{du}{dx} = 2x',
                      note: 'Rates multiply along a chain of gears!',
                    },
                    {
                      label: 'Multiply and substitute u = x² back',
                      tex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx} = 2x \\cos(x^2)',
                      note: 'This exact multiplication law powers backpropagation across deep networks.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Verify Example B at <MathFormula tex="x = 1" /> mentally: nudging <MathFormula tex="x" /> by <MathFormula tex="\Delta x" /> nudges <MathFormula tex="u = x^2" /> by <MathFormula tex="2 \Delta x" />, which nudges <MathFormula tex="\sin(u)" /> by <MathFormula tex="\cos(1) \cdot (2 \Delta x) \approx 1.08 \Delta x" />. Notice how Leibniz notation lets the intermediate <MathFormula tex="du" /> serve as a sanity check on units (e.g., meters per joule × joules per second = meters per second).
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-rules-and-check',
          title: 'Complete 1D Derivative Toolkit & Retrieval Check',
          subtitle: 'Every rule you need for products, quotients, inverses, and implicit curves.',
          tag: 'Formal Rules',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, fontSize: '0.81rem', lineHeight: 1.65 }}>
                  <div className="panel-box-title">Core Combination Rules</div>
                  • <strong>Product:</strong> <MathFormula tex="(fg)' = f'g + fg'" />
                  <br />• <strong>Quotient:</strong> <MathFormula tex="(f/g)' = \frac{f'g - fg'}{g^2}" /> (<MathFormula tex="g \neq 0" />)
                  <br />• <strong>Chain:</strong> <MathFormula tex="(f \circ g)'(x) = f'(g(x)) \cdot g'(x)" />
                  <br />• <strong>Inverse:</strong> <MathFormula tex="(f^{-1})'(y) = \frac{1}{f'(f^{-1}(y))}" /> (e.g., <MathFormula tex="(\ln x)' = 1/x" />)
                </div>
                <div className="panel-box" style={{ minWidth: 0, fontSize: '0.81rem', lineHeight: 1.65 }}>
                  <div className="panel-box-title">Implicit Differentiation &amp; Basics</div>
                  For <MathFormula tex="x^2 + y(x)^2 = 1" />, differentiate both sides with respect to <MathFormula tex="x" />:
                  <MathFormula tex="2x + 2y\,\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x}{y}" display />
                  Remember: <MathFormula tex="(e^x)' = e^x,\ (\sin x)' = \cos x,\ (\cos x)' = -\sin x" />.
                </div>
              </div>

              <CheckQuestion
                prompt="Which statement about the derivative of f(x) = |x| at x = 0 is TRUE?"
                options={[
                  { id: 'a', label: 'f′(0) = 0 because x = 0 is the global minimum', detail: 'Every minimum has zero slope.' },
                  { id: 'b', label: 'f is continuous at 0, yet f′(0) does NOT exist', detail: 'Left slope (−1) ≠ right slope (+1).' },
                  { id: 'c', label: 'f is discontinuous at 0, so f′(0) does not exist', detail: 'There is a jump gap at 0.' },
                  { id: 'd', label: 'f′(0) = 1 by averaging the two sides', detail: 'Take |−1| = 1.' },
                ]}
                correctId="b"
                explanation="f(x) = |x| has limit 0 = f(0), so it IS continuous at 0. However, lim_{h→0⁻} |h|/h = −1 while lim_{h→0⁺} |h|/h = +1. Since the one-sided limits disagree, f′(0) does not exist — illustrating that extrema can also occur at non-differentiable corners (Fermat's theorem only promises f′(c) = 0 when f′(c) exists!)."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                A quick tip to never miss a product-rule or quotient-rule term: always read the Quotient Rule numerator as <em>&ldquo;low d-high minus high d-low, over low squared&rdquo;</em> so the minus sign hits <MathFormula tex="-fg'" /> instead of the wrong term.
              </p>
              <p>
                And notice the classic trap from the quiz: <strong>Fermat&apos;s Interior Extremum Theorem</strong> says a local min/max must have <MathFormula tex="f'(c) = 0" /> <em>only if</em> <MathFormula tex="f'(c)" /> actually exists! Always check endpoints and corners too.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-02-rolle-mvt-curvature',
      number: '2.1.2',
      title: 'Rolle’s Theorem, MVT & Curvature',
      depth: 'mechanism',
      summary:
        'Connecting local slopes to global change via Rolle’s Theorem and the Mean Value Theorem, hand-worked Lipschitz inequality proofs, and second-derivative concavity analysis.',
      terms: ['Rolle’s Theorem', 'Mean Value Theorem (MVT)', 'Convex / Concave Up', 'Inflection Point'],
      slides: [
        {
          id: 'calc-02-mvt-primer',
          title: 'The Speed-Camera Theorem (MVT)',
          subtitle: 'Local derivatives control global behavior — the bridge from slopes to inequalities.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'On any smooth trip, your speedometer must hit your exact average speed at least once.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  A tollbooth records you entering a highway at 10:00 and exiting <strong>140 miles away</strong> at 12:00. Your average speed was <strong>70 mph</strong>. Even if no radar gun caught you in between, can a ticket mathematically prove your speedometer hit 70 mph at some instant <MathFormula tex="c \in (10, 12)" />? <strong>Yes!</strong> That is the Mean Value Theorem.
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Rolle&apos;s Theorem (Special Case)</div>
                    <MathFormula tex="f(a) = f(b) \implies \exists\,c \in (a, b):\ f'(c) = 0" display />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Requires: continuous on <MathFormula tex="[a, b]" />, differentiable on <MathFormula tex="(a, b)" />. Follows instantly from EVT + Fermat!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Mean Value Theorem (MVT)</div>
                    <MathFormula tex="\exists\,c \in (a, b):\ f'(c) = \frac{f(b) - f(a)}{b - a}" display />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Just Rolle&apos;s Theorem applied to the tilted gap <MathFormula tex="g(x) = f(x) - \frac{f(b)-f(a)}{b-a}(x-a)" />!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.82rem' }}>
                  <strong>Four Massive Consequences of MVT:</strong> (1) <MathFormula tex="f' \equiv 0 \implies f" /> is constant; (2) <MathFormula tex="f' &gt; 0 \implies f" /> is strictly increasing; (3) <MathFormula tex="|f'(x)| \le K \implies f" /> is <MathFormula tex="K" />-Lipschitz; (4) unlocks Taylor&apos;s Remainder and L&apos;Hôpital&apos;s Rule!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the proof chain linking Chapters 1 and 2 together: <strong>Completeness → EVT → Rolle&apos;s Theorem → Mean Value Theorem → Taylor Remainder</strong>. Every piece sits squarely on the previous theorem.
              </p>
              <p>
                If either hypothesis fails — say <MathFormula tex="f(x) = |x|" /> on <MathFormula tex="[-1, 1]" /> (fails differentiability at 0) — Rolle&apos;s conclusion fails: <MathFormula tex="f(-1) = f(1) = 1" />, yet <MathFormula tex="f'" /> is only ever <MathFormula tex="-1" /> or <MathFormula tex="+1" />, never <MathFormula tex="0" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-rolle-mvt-svg',
          title: 'Visualizing Parallel Tangents in Rolle & MVT',
          subtitle: 'MVT simply tilts Rolle’s horizontal baseline into the secant chord connecting the endpoints.',
          tag: 'Visual Mental Model',
          visual: <RolleMvtSvg />,
          notes: (
            <div>
              <p>
                Look at the left panel: since <MathFormula tex="f(a) = f(b)" />, the curve either stays flat (every point has <MathFormula tex="f'(c) = 0" />) or rises/dips to an interior peak/valley where the green tangent turns horizontal.
              </p>
              <p>
                Now tilt your head on the right panel! The green tangent line at <MathFormula tex="c" /> has the exact same slope as the dashed blue secant chord joining <MathFormula tex="(a, f(a))" /> to <MathFormula tex="(b, f(b))" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-mvt-worked',
          title: 'Worked by Hand: Proving |sin b − sin a| ≤ |b − a|',
          subtitle: 'Using MVT to turn a pointwise derivative bound into a global Lipschitz guarantee.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Proving sin(x) Is 1-Lipschitz Using MVT"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Handle the trivial case a = b',
                  tex: 'a = b \implies |\sin b - \sin a| = 0 \le 0 = |b - a|',
                  note: 'Otherwise assume without loss of generality that a < b.',
                },
                {
                  label: 'Check MVT hypotheses on [a, b]',
                  tex: 'f(x) = \\sin(x) \\text{ is continuous on } [a, b] \\text{ and differentiable on } (a, b)',
                  note: 'Since sin(x) is smooth on all of ℝ, both hypotheses hold unconditionally.',
                },
                {
                  label: 'Apply MVT to get some c ∈ (a, b)',
                  tex: '\\frac{\\sin b - \\sin a}{b - a} = f\'(c) = \\cos(c)',
                  note: 'We do not even need to know the exact value of c — only its bound!',
                },
                {
                  label: 'Take absolute values and bound |cos(c)| ≤ 1',
                  tex: '|\\sin b - \\sin a| = |\\cos(c)| \\cdot |b - a| \\le 1 \cdot |b - a| = |b - a|',
                  note: 'Done! This proves Lipschitz constant K = 1 everywhere on ℝ (and gives |sin x| ≤ |x| when a = 0).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                This is why MVT is the workhorse of inequalities: you never have to locate <MathFormula tex="c" /> explicitly. Just knowing <MathFormula tex="c" /> exists lets you plug in a worst-case bound like <MathFormula tex="|\cos(c)| \le 1" />.
              </p>
              <p>
                The exact same pattern proves why bounded weight norms and activation slopes (like GELU, SiLU, and tanh) stabilize neural network training: if every layer has <MathFormula tex="K \le 1" />, gradients cannot explode exponentially across depth.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-02-concavity-check',
          title: 'Second Derivative, Concavity & Retrieval Check',
          subtitle: 'f′ tells you whether you are climbing or descending; f″ tells you how the slope itself is bending.',
          tag: 'Curvature & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>f″(x) &gt; 0 (Convex / Up)</div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                    Slope increases left-to-right (cup holds water ∪). Tangents sit <em>below</em> the curve. Critical point with <MathFormula tex="f'(c) = 0" /> is a strict <strong>local min</strong>!
                  </div>
                </div>
                <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>f″(x) &lt; 0 (Concave / Down)</div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                    Slope decreases left-to-right (cap spills water ∩). Tangents sit <em>above</em> the curve. Critical point with <MathFormula tex="f'(c) = 0" /> is a strict <strong>local max</strong>!
                  </div>
                </div>
                <div className="panel-box" style={{ background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>f″(c) = 0 (Inconclusive!)</div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                    Must inspect sign change of <MathFormula tex="f''" />! Example: <MathFormula tex="x^3" /> changes sign (inflection point), whereas <MathFormula tex="x^4" /> stays ≥ 0 (still a local min!).
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="On the interval [0, 4], you apply Rolle's Theorem to f(x) = x^(2/3) − 2^(2/3) centered at x = 0 on [−1, 1] instead: f(−1) = f(1) = 0, yet f′(x) = (2/3)x^(−1/3) is never 0. Why doesn't this contradict Rolle's Theorem?"
                options={[
                  { id: 'a', label: 'Because f(−1) ≠ f(1)', detail: 'Endpoints do not match.' },
                  { id: 'b', label: 'Because Rolle only works for polynomials', detail: 'Fractional powers are excluded.' },
                  { id: 'c', label: 'Because f is discontinuous at x = 0', detail: 'There is a vertical asymptote in f.' },
                  { id: 'd', label: 'Because f fails to be differentiable at the interior point x = 0', detail: 'There is a vertical cusp where f′(0) blows up to ±∞.' },
                ]}
                correctId="d"
                explanation="f(x) = x^(2/3) is continuous on all of [−1, 1] and satisfies f(−1) = f(1), yet it has a sharp cusp at x = 0 where f′(x) = (2/3)x^(−1/3) diverges. Because differentiability on the open interval (−1, 1) is violated, Rolle's Theorem does not apply."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Always double-check <strong>both</strong> hypotheses before invoking Rolle or MVT. And keep the <MathFormula tex="f''(c) = 0" /> trap fresh: <MathFormula tex="x^4" /> has <MathFormula tex="f''(0) = 0" /> yet clearly hits a minimum at 0, so a zero second derivative is <em>never</em> enough by itself to declare an inflection point.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
