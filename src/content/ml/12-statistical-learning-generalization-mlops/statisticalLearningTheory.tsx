import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ErmMemorizerVsGeneralizerSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an overfit lookup memorizer achieving zero training risk but 50% population risk versus a smooth linear separator generalizing well"
    >
      {/* Left panel: Memorizer */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Lookup Memorizer (ERM Zero Training Loss)
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Wraps tight islands around every training sample including label noise
      </text>

      {/* Plot area left */}
      <rect x="30" y="62" width="214" height="134" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Training points: positives (blue circles) & negatives (red crosses/dots) */}
      <circle cx="62" cy="96" r="5" fill="var(--accent)" />
      <circle cx="88" cy="84" r="5" fill="var(--accent)" />
      <circle cx="110" cy="112" r="5" fill="var(--accent)" />
      {/* Noisy negative embedded in positive region with tight island */}
      <circle cx="94" cy="144" r="14" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="94" cy="144" r="5" fill="var(--danger)" />

      <circle cx="164" cy="136" r="5" fill="var(--danger)" />
      <circle cx="192" cy="158" r="5" fill="var(--danger)" />
      <circle cx="212" cy="118" r="5" fill="var(--danger)" />
      {/* Unseen test point falling outside islands */}
      <rect x="130" y="148" width="10" height="10" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <text x="145" y="157" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Unseen x*
      </text>

      {/* Squiggly memorization contour */}
      <path
        d="M 42 74 C 122 66, 134 122, 126 176 L 146 176 C 148 112, 178 96, 232 98"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
      />

      {/* Metrics box left */}
      <rect x="254" y="62" width="132" height="134" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="320" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Empirical Risk
      </text>
      <text x="320" y="108" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R̂ₙ(h) = 0.00
      </text>
      <line x1="268" y1="124" x2="372" y2="124" stroke="var(--danger-border)" />
      <text x="320" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Population Risk
      </text>
      <text x="320" y="165" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        R(h) = 0.44
      </text>
      <text x="320" y="184" textAnchor="middle" fontSize="9" fill="var(--danger)">
        Fails on unseen x*
      </text>

      {/* Right panel: Constrained Linear Classifier */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Constrained Hypothesis Class H (Linear Separator)
      </text>
      <text x="436" y="50" fontSize="10" fill="var(--text-muted)">
        Ignores single noisy point to match true distribution D
      </text>

      <rect x="436" y="62" width="214" height="134" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <circle cx="468" cy="96" r="5" fill="var(--accent)" />
      <circle cx="494" cy="84" r="5" fill="var(--accent)" />
      <circle cx="516" cy="112" r="5" fill="var(--accent)" />
      <circle cx="500" cy="144" r="5" fill="var(--danger)" />
      <circle cx="570" cy="136" r="5" fill="var(--danger)" />
      <circle cx="598" cy="158" r="5" fill="var(--danger)" />
      <circle cx="618" cy="118" r="5" fill="var(--danger)" />
      <rect x="536" y="148" width="10" height="10" fill="none" stroke="var(--ok)" strokeWidth="2" />
      <text x="551" y="157" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unseen x*
      </text>

      <line x1="464" y1="184" x2="622" y2="74" stroke="var(--ok)" strokeWidth="2.4" />

      <rect x="660" y="62" width="132" height="134" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="726" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Empirical Risk
      </text>
      <text x="726" y="108" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        R̂ₙ(h) = 0.12
      </text>
      <line x1="674" y1="124" x2="778" y2="124" stroke="var(--ok-border)" />
      <text x="726" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Population Risk
      </text>
      <text x="726" y="165" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R(h) = 0.13
      </text>
      <text x="726" y="184" textAnchor="middle" fontSize="9" fill="var(--ok)">
        Small generalization gap
      </text>
    </svg>
  );
}

function VcShatteringSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Shattering diagrams for 2D halfspaces with VC dimension 3, 2D axis-aligned rectangles with VC dimension 4, and 1D sine with infinite VC dimension"
    >
      {/* Panel 1: 2D Halfspaces VC = 3 */}
      <rect x="12" y="10" width="256" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. 2D Halfspaces: VC = 3
      </text>
      <text x="140" y="48" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Shatters 3 points (2³ = 8); fails 4-pt XOR
      </text>

      <rect x="28" y="60" width="224" height="108" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* 4 points in Exclusive OR (XOR) configuration */}
      <circle cx="88" cy="88" r="6.5" fill="var(--accent)" />
      <text x="72" y="92" fontSize="9" fontWeight="700" fill="var(--accent)">+</text>
      <circle cx="192" cy="142" r="6.5" fill="var(--accent)" />
      <text x="204" y="146" fontSize="9" fontWeight="700" fill="var(--accent)">+</text>

      <circle cx="192" cy="88" r="6.5" fill="var(--danger)" />
      <text x="204" y="92" fontSize="9" fontWeight="700" fill="var(--danger)">−</text>
      <circle cx="88" cy="142" r="6.5" fill="var(--danger)" />
      <text x="72" y="146" fontSize="9" fontWeight="700" fill="var(--danger)">−</text>

      <line x1="60" y1="154" x2="220" y2="74" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="140" y="192" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No single line separates XOR! (VC = d + 1)
      </text>

      {/* Panel 2: Axis-Aligned Rectangles VC = 4 */}
      <rect x="282" y="10" width="256" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. 2D Rectangles: VC = 4
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Shatters 4 diamond pts; fails 5th center (−)
      </text>

      <rect x="298" y="60" width="224" height="108" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Enclosing rectangle around 4 extreme points */}
      <rect x="352" y="74" width="116" height="80" rx="2" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <circle cx="410" cy="74" r="5.5" fill="var(--accent)" />
      <circle cx="410" cy="154" r="5.5" fill="var(--accent)" />
      <circle cx="352" cy="114" r="5.5" fill="var(--accent)" />
      <circle cx="468" cy="114" r="5.5" fill="var(--accent)" />
      {/* 5th interior negative point trapped inside */}
      <circle cx="410" cy="114" r="6" fill="var(--danger)" />
      <text x="422" y="118" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        5th (−)
      </text>
      <text x="410" y="192" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4 extremes force 5th inside! (VC = 4)
      </text>

      {/* Panel 3: 1D Sine VC = Infinity */}
      <rect x="552" y="10" width="256" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. sign(sin(ωx)): VC = ∞
      </text>
      <text x="680" y="48" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        1 parameter ω shatters ANY n points!
      </text>

      <rect x="568" y="60" width="224" height="108" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <line x1="576" y1="114" x2="784" y2="114" stroke="var(--border-strong)" strokeWidth="1" />
      {/* High-frequency wave fitting arbitrary binary bits */}
      <path
        d="M 580 114 Q 594 74, 608 114 T 636 114 T 664 114 T 692 114 T 720 114 T 748 114 T 776 114"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.1"
      />
      <circle cx="594" cy="94" r="4.5" fill="var(--accent)" />
      <circle cx="622" cy="134" r="4.5" fill="var(--danger)" />
      <circle cx="650" cy="94" r="4.5" fill="var(--accent)" />
      <circle cx="678" cy="134" r="4.5" fill="var(--danger)" />
      <circle cx="706" cy="94" r="4.5" fill="var(--accent)" />
      <circle cx="734" cy="134" r="4.5" fill="var(--danger)" />
      <text x="680" y="192" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 param ≠ low VC capacity!
      </text>
    </svg>
  );
}

function DoubleDescentSynthesisSvg() {
  const pts: Array<{ r: number; train: number; test: number }> = [];
  for (let i = 0; i <= 74; i++) {
    const r = 0.15 + i * 0.05;
    const train = r >= 1 ? 0 : Math.max(0, (1 - r) * 0.36);
    const bias = 0.44 * Math.exp(-3.1 * r) + 0.04;
    const variance = Math.min(0.92, (0.066 / (Math.pow(1 - r, 2) + 0.07)) * (r < 1 ? r : 1));
    const test = Math.min(1.04, bias + variance);
    pts.push({ r, train, test });
  }
  const toX = (r: number) => 66 + ((r - 0.15) / 3.7) * 716;
  const toY = (v: number) => 194 - (v / 1.08) * 144;

  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Double Descent curve showing classical U-shape for p less than n, interpolation spike at p equals n, and modern generalization descent for p much greater than n"
    >
      <rect x="66" y="34" width="716" height="160" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Shaded regions */}
      <rect x="66" y="34" width="144" height="160" fill="var(--accent-soft)" opacity="0.4" />
      <rect x="210" y="34" width="44" height="160" fill="var(--danger-soft)" opacity="0.58" />
      <rect x="254" y="34" width="528" height="160" fill="var(--ok-soft)" opacity="0.34" />

      <text x="138" y="22" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Classical VC U-Curve (p &lt; n)
      </text>
      <text x="518" y="22" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        3. Modern Overparameterized Descent (p ≫ n)
      </text>

      {/* Interpolation vertical marker at r = 1.0 -> x = 230.5 */}
      <line x1="230.5" y1="53" x2="230.5" y2="194" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="232" y="46" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        2. Threshold (p = n)
      </text>

      {/* Train curve */}
      <polyline
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2"
        strokeDasharray="5 3"
        points={pts.map((p) => `${toX(p.r).toFixed(1)},${toY(p.train).toFixed(1)}`).join(' ')}
      />

      {/* Test curve */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
        points={pts.map((p) => `${toX(p.r).toFixed(1)},${toY(p.test).toFixed(1)}`).join(' ')}
      />

      {/* Annotations clear of lines */}
      <circle cx={toX(0.55)} cy={toY(0.24)} r="4.5" fill="var(--accent)" />
      <text x={toX(0.55)} y={toY(0.24) + 16} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Classical Sweet Spot
      </text>

      <circle cx={toX(1.0)} cy={toY(0.98)} r="4.5" fill="var(--danger)" />
      <text x={toX(1.22)} y={toY(0.94)} textAnchor="start" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Variance Explosion (fit noise with 1 rigid model)
      </text>

      <circle cx={toX(3.3)} cy={toY(0.06)} r="4.5" fill="var(--ok)" />
      <text x={toX(3.15)} y={toY(0.06) - 12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Min-L2-Norm Interpolator (Train = 0, Test &lt; Classical Min!)
      </text>

      {/* Axes */}
      <text x="424" y="216" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Effective Model Parameters / Training Samples (p / n)
      </text>
      <text x="20" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)" transform="rotate(-90 20 114)">
        Error / Risk
      </text>
    </svg>
  );
}

export const statisticalLearningTheoryTopic: Topic = {
  id: 'stat-learning-theory',
  number: '2.1',
  title: 'Statistical Learning Theory: ERM, PAC, VC, Rademacher & Double Descent',
  summary:
    'Formalize how training performance translates to unseen data: Empirical Risk Minimization (ERM), Hoeffding uniform convergence, Probably Approximately Correct (PAC) sample complexity, Vapnik–Chervonenkis (VC) dimension, data-dependent Rademacher complexity, Double Descent, and implicit bias of Stochastic Gradient Descent (SGD).',
  status: 'ready',
  sections: [
    {
      id: 'erm-iid-and-hoeffding',
      number: '2.1.1',
      title: 'Empirical Risk Minimization (ERM), i.i.d. Assumption & Hoeffding Bounds',
      depth: 'concept',
      summary:
        'Distinguish observed Empirical Risk from unknown Population Risk under the Independent and Identically Distributed (i.i.d.) assumption, see why lookup memorizers fail, and bound single-hypothesis estimation error with Hoeffding’s inequality.',
      prerequisites: [
        'Chapter 1 (Linear/Logistic Regression, Train/Validation/Test splits, Bias–Variance intuition)',
      ],
      terms: [
        'Empirical Risk Minimization (ERM)',
        'True Population Risk R(h)',
        'i.i.d. Assumption',
        "Hoeffding's Inequality",
      ],
      slides: [
        {
          id: 'erm-vs-true-risk',
          title: 'Empirical Risk Minimization (ERM) vs. True Population Risk',
          subtitle: 'Training loss measures what happened on n samples; generalization measures expected loss over the unseen distribution D under Independent and Identically Distributed (i.i.d.) draws',
          tag: 'Concept · Foundation',
          fragments: 2,
          takeaway:
            'A memorizer drives Empirical Risk R̂ₙ(h) to 0 while True Population Risk R(h) stays terrible; restricting the hypothesis class H controls the generalization gap R(h) − R̂ₙ(h).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ErmMemorizerVsGeneralizerSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.6rem 0.85rem',
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
                  Symbol &amp; Vocabulary Legend (Plain-English Primer)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <MathFormula tex="\mathcal{D}" /> — <strong>Unknown data distribution</strong> generating future inputs &amp; labels.
                  </div>
                  <div>
                    <MathFormula tex="\mathcal{H}" /> — <strong>Model family (hypothesis class)</strong> of candidate functions we search.
                  </div>
                  <div>
                    <MathFormula tex="\ell" /> — <strong>Per-example error (loss)</strong>, e.g. 0 if right, 1 if wrong.
                  </div>
                  <div>
                    <MathFormula tex="R(h)" /> — <strong>True unseen error</strong> (population risk) on fresh draws from <MathFormula tex="\mathcal{D}" />.
                  </div>
                  <div>
                    <MathFormula tex="\hat{R}_n(h)" /> — <strong>Average error on n training rows</strong> (empirical risk we can measure).
                  </div>
                  <div>
                    <strong>i.i.d.</strong> — <strong>Independent &amp; identically distributed</strong> draws from the same <MathFormula tex="\mathcal{D}" />.
                  </div>
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. True Risk vs. Empirical Risk</div>
                    <MathFormula tex="R(h) = \mathbb{E}_{(x,y)\sim\mathcal{D}}[\ell(h(x),y)], \quad \hat{R}_n(h) = \frac{1}{n}\sum_{i=1}^n \ell(h(x_i),y_i)" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because the true data-generating distribution <MathFormula tex="\mathcal{D}" /> is unknown,{' '}
                      <strong>Empirical Risk Minimization (ERM)</strong> selects{' '}
                      <MathFormula tex="\hat{h} = \arg\min_{h \in \mathcal{H}} \hat{R}_n(h)" /> over a constrained
                      model family <MathFormula tex="\mathcal{H}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The i.i.d. Contract &amp; Memorizer Failure
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Classical bounds assume samples <MathFormula tex="(x_i,y_i)" /> are{' '}
                      <strong>Independent and Identically Distributed (i.i.d.)</strong> draws from the same{' '}
                      <MathFormula tex="\mathcal{D}" /> used at test time. Without restricting{' '}
                      <MathFormula tex="\mathcal{H}" />, a lookup table memorizes noisy training labels (
                      <MathFormula tex="\hat{R}_n = 0" />) and guesses randomly on unseen inputs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every supervised learning algorithm solves a surrogate optimization problem: we care about{' '}
                <strong>Population Risk</strong> <MathFormula tex="R(h)" /> on future users, transactions, or
                patients, yet we only possess <MathFormula tex="n" /> finite training rows to compute{' '}
                <strong>Empirical Risk</strong> <MathFormula tex="\hat{R}_n(h)" />.
              </p>
              <ul>
                <li>
                  <strong>Why ERM over all possible functions fails:</strong> If <MathFormula tex="\mathcal{H}" />{' '}
                  contains arbitrary lookup tables, ERM assigns exact training labels to seen{' '}
                  <MathFormula tex="x_i" /> and defaults to <code>0</code> everywhere else—giving{' '}
                  <MathFormula tex="\hat{R}_n = 0" /> and catastrophic <MathFormula tex="R(h)" />.
                </li>
                <li>
                  <strong>Inductive Bias:</strong> Restricting <MathFormula tex="\mathcal{H}" /> (e.g. linear
                  hyperplanes, bounded-depth trees, weight-decayed neural nets) injects prior structure so minimizing{' '}
                  <MathFormula tex="\hat{R}_n(h)" /> tracks <MathFormula tex="R(h)" />.
                </li>
              </ul>
              <Callout kind="invariant" title="Risk Decomposition Identity">
                Total excess error splits into <strong>Approximation Error</strong> (how close the best{' '}
                <MathFormula tex="h^* \in \mathcal{H}" /> gets to Bayes-optimal risk) plus{' '}
                <strong>Estimation Error</strong> (how far ERM’s <MathFormula tex="\hat{h}" /> sits from{' '}
                <MathFormula tex="h^*" /> due to finite sample size <MathFormula tex="n" />).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Statistical Learning Theory',
              authors: 'Vapnik, V. N.',
              venue: 'Wiley-Interscience',
              year: 1998,
            },
            {
              label: 'Understanding Machine Learning: From Theory to Algorithms',
              authors: 'Shalev-Shwartz, S. & Ben-David, S.',
              venue: 'Cambridge University Press',
              year: 2014,
            },
          ],
        },
        {
          id: 'hoeffding-single-hypothesis',
          title: 'Single-Hypothesis Concentration: Hoeffding’s Inequality Worked Example',
          subtitle: 'Before searching over thousands of models, quantify how tightly n i.i.d. samples pin down one fixed classifier’s error',
          tag: 'Theory · Concentration',
          fragments: 1,
          takeaway:
            'Hoeffding’s inequality gives exponential O(e^{−2nε²}) concentration for one fixed hypothesis h—but fails on ERM’s winner ĥ without a Union Bound over H.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Hoeffding Concentration Bound (0–1 Loss, Fixed Hypothesis h)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Setup: Independent Bounded Loss Variables',
                    tex: 'Z_i = \\ell(h(x_i), y_i) \\in [0, 1], \\quad \\mathbb{E}[Z_i] = R(h), \\quad \\hat{R}_n(h) = \\frac{1}{n}\\sum_{i=1}^n Z_i',
                    note: 'Fix ONE classifier h BEFORE looking at the dataset S of n i.i.d. draws. Each 0–1 loss indicator Z_i lies inside [a, b] = [0, 1].',
                  },
                  {
                    label: 'Apply Hoeffding’s Two-Sided Inequality (1963)',
                    tex: '\\mathbb{P}\\!\\left[\\,|\\hat{R}_n(h) - R(h)| \\ge \\epsilon\\,\\right] \\le 2\\exp\\!\\left(-\\frac{2n\\epsilon^2}{(b-a)^2}\\right) = 2e^{-2n\\epsilon^2}',
                    note: 'Tail probability decays exponentially in n and quadratically in tolerance ε: halving ε requires 4× more samples.',
                  },
                  {
                    label: 'Worked Example: n = 500 Held-Out Spam Emails, ε = 0.05',
                    tex: '\\mathbb{P}\\!\\left[\\,|\\hat{R}_{500}(h) - R(h)| \\ge 0.05\\,\\right] \\le 2e^{-2(500)(0.05)^2} = 2e^{-2.5} \\approx 0.164',
                    note: 'With 500 fresh validation examples, one fixed model’s error stays within ±5% with ≥ 83.6% probability; at n = 2,000 it jumps to 2e^{-10} ≈ 9.1×10⁻⁵!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="The Winner’s Curse: Why Hoeffding Breaks on Training Error R̂ₙ(ĥ)">
                  Hoeffding assumes <MathFormula tex="h" /> was chosen <em>independently</em> of the data{' '}
                  <MathFormula tex="S" />. Once ERM searches across <MathFormula tex="|\mathcal{H}|" /> models and picks{' '}
                  <MathFormula tex="\hat{h}" /> because it looked best on <MathFormula tex="S" />, independence is
                  broken—just like flipping 1,000 fair coins and marveling that the luckiest coin landed Heads 75% of
                  the time!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three derivation steps from top to bottom before checking your intuition on production
                test splits:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Bounded per-sample loss (<MathFormula tex="Z_i \in [0, 1]" />):</strong> Pick{' '}
                  <em>one</em> classifier <MathFormula tex="h" /> before inspecting the <MathFormula tex="n" /> held-out
                  rows. Each 0–1 loss indicator <MathFormula tex="Z_i" /> is bounded on <MathFormula tex="[a, b] = [0, 1]" />{' '}
                  (so <MathFormula tex="(b-a)^2 = 1" />), independent across rows, and unbiased:{' '}
                  <MathFormula tex="\mathbb{E}[Z_i] = R(h)" />.
                </li>
                <li>
                  <strong>Step 2 — Exponential tail decay (<MathFormula tex="2e^{-2n\epsilon^2}" />):</strong> The
                  factor of <MathFormula tex="2" /> covers both tails (measured error too high <em>or</em> too low).
                  Because tolerance <MathFormula tex="\epsilon" /> is squared inside the exponent, cutting your error
                  bar in half (say from <MathFormula tex="\pm 5\%" /> to <MathFormula tex="\pm 2.5\%" />) forces{' '}
                  <strong>4× more samples</strong> to maintain the same confidence.
                </li>
                <li>
                  <strong>Step 3 — Worked arithmetic (<MathFormula tex="n = 500, \epsilon = 0.05" />):</strong> First
                  square the tolerance: <MathFormula tex="0.05^2 = 0.0025" />. Multiply by <MathFormula tex="2n = 1{,}000" />{' '}
                  to get <MathFormula tex="2.5" />. Then <MathFormula tex="e^{-2.5} \approx 0.082" />, and doubling for
                  both tails yields <MathFormula tex="2 \times 0.082 \approx 0.164" /> (a 16.4% worst-case chance of
                  missing true error by <MathFormula tex="\ge 5\%" />, i.e., ≥ 83.6% confidence). Quadrupling to{' '}
                  <MathFormula tex="n = 2{,}000" /> makes the exponent <MathFormula tex="-10" />, slashing failure risk
                  to <MathFormula tex="2e^{-10} \approx 9.1\times 10^{-5}" />!
                </li>
              </ol>
              <p>
                <strong>Operational takeaway:</strong> A frozen candidate model evaluated on a fresh test split behaves
                like a single fixed hypothesis—so Hoeffding holds directly. The moment you tweak hyperparameters after
                peeking at the test set, <MathFormula tex="|\mathcal{H}_{\text{tried}}|" /> grows and single-hypothesis
                Hoeffding collapses into multiple-testing overfitting.
              </p>
            </>
          ),
          references: [
            {
              label: 'Probability Inequalities for Sums of Bounded Random Variables',
              authors: 'Hoeffding, W.',
              venue: 'Journal of the American Statistical Association, 58(301), pp. 13–30',
              year: 1963,
            },
          ],
        },
        {
          id: 'check-erm-iid-hoeffding',
          title: 'Diagnostic Check: ERM, i.i.d. & Hoeffding Concentration',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          fragments: 0,
          takeaway:
            'Hoeffding’s single-hypothesis bound only holds when h is fixed before seeing the evaluation samples; evaluating ERM’s data-selected ĥ on training data violates independence.',
          visual: (
            <CheckQuestion
              scenario="An engineer trains 5,000 gradient-boosted candidate models on n = 1,000 i.i.d. rows and picks the winner ĥ with R̂ₙ(ĥ) = 0.02. She plugs n = 1,000, ε = 0.05 into Hoeffding’s single-hypothesis bound 2e^{−2nε²} ≈ 0.013 to claim R(ĥ) ≤ 0.07 with 98.7% confidence."
              prompt="Why is this 98.7% generalization guarantee mathematically invalid?"
              options={[
                {
                  id: 'a',
                  label: 'ĥ was selected using the same n = 1,000 rows, breaking fixed-h independence',
                  detail: 'Searching 5,000 candidates introduces selection bias requiring a Union Bound over |H|.',
                },
                {
                  id: 'b',
                  label: 'Hoeffding’s inequality only applies to unbounded Gaussian regression losses',
                  detail: 'Bounded 0–1 classification loss violates Hoeffding’s variance assumption.',
                },
                {
                  id: 'c',
                  label: 'i.i.d. sampling forces Empirical Risk R̂ₙ(h) to always exceed Population Risk R(h)',
                  detail: 'Sample averages are strictly positively biased estimators of expectation.',
                },
                {
                  id: 'd',
                  label: 'Tree ensembles have continuous parameters so n = 1,000 yields zero concentration',
                  detail: 'Any finite dataset cannot bound a single fixed tree classifier on a test split.',
                },
              ]}
              correctId="a"
              explanation="Hoeffding’s bound 2e^{−2nε²} applies only to one fixed hypothesis h chosen independently of the evaluation sample. Because ERM picked ĥ specifically for minimizing R̂ₙ on those 1,000 rows, lucky noise fluctuations get amplified across 5,000 trials—requiring either a fresh held-out split or uniform convergence over all |H| = 5,000 models."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option A is correct</strong> because single-hypothesis Hoeffding requires <MathFormula tex="h" />{' '}
                to be frozen <em>before</em> looking at the evaluation data. Picking the best of 5,000 candidates on the
                same 1,000 rows creates selection bias (the Winner’s Curse): you must either pay a{' '}
                <MathFormula tex="\ln|\mathcal{H}|" /> Union Bound penalty or evaluate on a fresh held-out split.
              </p>
              <ul>
                <li>
                  <strong>Why Option B fails:</strong> It reverses Hoeffding’s assumption—Hoeffding specifically{' '}
                  <em>requires</em> bounded random variables (like 0–1 loss in <MathFormula tex="[0, 1]" />), not
                  unbounded Gaussians.
                </li>
                <li>
                  <strong>Why Option C fails:</strong> For any fixed <MathFormula tex="h" />, empirical risk is an
                  unbiased estimator (<MathFormula tex="\mathbb{E}[\hat{R}_n(h)] = R(h)" />). It is typically{' '}
                  <em>optimistically lower</em> (not higher) only for the selected winner <MathFormula tex="\hat{h}" />.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> On an untouched held-out test split, even a complex tree ensemble
                  acts as one fixed classifier <MathFormula tex="h" />, so <MathFormula tex="n = 1{,}000" /> gives valid
                  Hoeffding concentration regardless of how many parameters live inside the trees.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'pac-vc-and-rademacher',
      number: '2.1.2',
      title: 'PAC Learning, VC Dimension & Data-Dependent Rademacher Complexity',
      depth: 'mechanism',
      summary:
        'Derive Probably Approximately Correct (PAC) sample complexity for finite hypothesis classes, conquer infinite classes via shattering, Vapnik–Chervonenkis (VC) dimension, and the Sauer–Shelah growth lemma, and sharpen bounds with Rademacher complexity.',
      prerequisites: [
        'Section 2.1.1 (ERM, Population Risk, i.i.d., Hoeffding inequality)',
      ],
      terms: [
        'Probably Approximately Correct (PAC)',
        'Uniform Convergence',
        'Vapnik–Chervonenkis (VC) Dimension',
        'Sauer–Shelah Lemma',
        'Rademacher Complexity',
      ],
      slides: [
        {
          id: 'pac-learning-derivation',
          title: 'PAC Learning (Valiant 1984) & Finite-Class Uniform Convergence',
          subtitle: 'Probably Approximately Correct (PAC) learning combines the Union Bound with concentration to bound all hypotheses in H simultaneously',
          tag: 'Theory · Sample Complexity',
          fragments: 0,
          takeaway:
            'Finite-class PAC sample complexity grows only logarithmically in |H|: m ≥ (1/ε)(ln|H| + ln(1/δ)) in the realizable case, or O((ln|H| + ln(1/δ))/ε²) in the agnostic noisy case.',
          visual: (
            <Derivation
              title="Finite Hypothesis Class Sample Complexity (Realizable & Agnostic PAC)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'PAC (ε, δ) Learning Criterion (Valiant 1984)',
                  tex: '\\mathbb{P}_{S \\sim \\mathcal{D}^m}\\!\\left[\\, R(\\hat{h}) \\le \\min_{h\\in\\mathcal{H}} R(h) + \\epsilon \\,\\right] \\ge 1 - \\delta',
                  note: 'With probability at least 1 − δ ("Probably"), ERM achieves error within ε ("Approximately Correct") of the best hypothesis in H.',
                },
                {
                  label: 'Realizable Case: Bad Hypothesis Survives m Samples',
                  tex: '\\text{If } R(h) > \\epsilon, \\quad \\mathbb{P}\\!\\left[\\hat{R}_m(h) = 0\\right] = (1 - R(h))^m < (1 - \\epsilon)^m \\le e^{-\\epsilon m}',
                  note: 'When a perfect h* ∈ H exists (R(h*) = 0), ERM always achieves R̂_m(ĥ) = 0. Any bad h with true error > ε must fail to trigger on all m i.i.d. examples.',
                },
                {
                  label: 'Union Bound Over All |H| Candidates → Solve for m',
                  tex: '\\mathbb{P}\\!\\left[\\exists h \\in \\mathcal{H}_{\\text{bad}} : \\hat{R}_m(h) = 0\\right] \\le |\\mathcal{H}| e^{-\\epsilon m} \\le \\delta \\;\\Longrightarrow\\; m \\ge \\frac{1}{\\epsilon}\\!\\left(\\ln|\\mathcal{H}| + \\ln\\frac{1}{\\delta}\\right)',
                  note: 'Because |H| enters inside a natural logarithm, doubling |H| costs only ln(2)/ε extra samples!',
                },
                {
                  label: 'Agnostic (Noisy) Uniform Convergence & Worked Float64 Sizing',
                  tex: 'm_{\\text{agnostic}} \\ge \\frac{\\ln|\\mathcal{H}| + \\ln(2/\\delta)}{2\\epsilon^2}; \\quad d=10\\text{ FP64 weights} \\Rightarrow |\\mathcal{H}| \\le 2^{640},\\; m_{\\text{real}} \\ge \\frac{640\\ln 2 + \\ln(100)}{0.05} \\approx 8{,}965',
                  note: 'When labels are noisy (R(h*) > 0), Hoeffding + Union Bound requires 1/ε² scaling. Even 10 IEEE 754 64-bit floats yield finite |H| ≤ 2^640, yet real-valued continuous classes demand VC Dimension!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Leslie Valiant (1984) bridged computer science complexity theory and statistics by asking: how many
                samples <MathFormula tex="m" /> and compute steps guarantee accuracy <MathFormula tex="1 - \epsilon" />{' '}
                with confidence <MathFormula tex="1 - \delta" />?
              </p>
              <ul>
                <li>
                  <strong>Realizable vs. Agnostic scaling:</strong> Realizable (<MathFormula tex="R(h^*) = 0" />) scales
                  as <MathFormula tex="O(1/\epsilon)" />; Agnostic (label noise or model misspecification) slows to{' '}
                  <MathFormula tex="O(1/\epsilon^2)" /> because variance around <MathFormula tex="R(h^*)" /> decays as{' '}
                  <MathFormula tex="1/\sqrt{m}" />.
                </li>
                <li>
                  <strong>Why bit-counting fails:</strong> On paper, continuous hyperplanes in{' '}
                  <MathFormula tex="\mathbb{R}^d" /> have <MathFormula tex="|\mathcal{H}| = \infty" />. Even counting
                  64-bit floating-point representations overestimates capacity (<MathFormula tex="64d \ln 2" /> grows
                  with bit precision instead of geometric expressive power!).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Theory of the Learnable',
              authors: 'Valiant, L. G.',
              venue: 'Communications of the ACM, 27(11), pp. 1134–1142',
              year: 1984,
            },
          ],
        },
        {
          id: 'vc-dimension-worked-examples',
          title: 'Infinite Hypothesis Classes: Shattering & Vapnik–Chervonenkis (VC) Dimension',
          subtitle: 'Measure how many points H can label in all 2ⁿ ways—and replace ∞ in PAC bounds with the Sauer–Shelah polynomial growth function',
          tag: 'Theory · VC Dimension',
          fragments: 2,
          takeaway:
            'VC Dimension counts the largest point set H can shatter (2^d dichotomies); Sauer–Shelah bounds distinct labelings on m points by O(m^d), yielding finite PAC bounds for infinite classes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <VcShatteringSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Shattering &amp; Exact VC Worked Rules</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A set of <MathFormula tex="m" /> points is <strong>shattered</strong> if{' '}
                      <MathFormula tex="\mathcal{H}" /> realizes all <MathFormula tex="2^m" /> binary labelings.{' '}
                      <strong>VC(H)</strong> = largest <MathFormula tex="m" /> for which <em>at least one</em>{' '}
                      configuration is shattered: 2D halfspaces <MathFormula tex="= 3" /> (general{' '}
                      <MathFormula tex="\mathbb{R}^d" /> linear <MathFormula tex="= d+1" />), 2D axis-aligned rectangles{' '}
                      <MathFormula tex="= 4" />, while 1-parameter <MathFormula tex="\text{sign}(\sin(\omega x))" /> has{' '}
                      <MathFormula tex="\text{VC} = \infty" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Sauer–Shelah Lemma &amp; VC Sample Complexity
                    </div>
                    <MathFormula tex="\Pi_{\mathcal{H}}(m) \le \sum_{i=0}^{d}\binom{m}{i} \le \left(\frac{em}{d}\right)^d \;\Rightarrow\; m = O\!\left(\frac{d\ln(1/\epsilon) + \ln(1/\delta)}{\epsilon}\right)" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Even though <MathFormula tex="|\mathcal{H}| = \infty" />, on any <MathFormula tex="m" /> samples{' '}
                      <MathFormula tex="\mathcal{H}" /> produces at most <MathFormula tex="O(m^d)" /> distinct labelings
                      instead of <MathFormula tex="2^m" /> (agnostic noisy case scales as <MathFormula tex="O(d/\epsilon^2)" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the existential vs. universal quantifiers in the{' '}
                <strong>Vapnik–Chervonenkis (VC) Dimension</strong> definition—this is the #1 theory question missed in
                interviews:
              </p>
              <ul>
                <li>
                  <strong>Lower bound (<MathFormula tex="\text{VC} \ge d" />):</strong> You only need to exhibit{' '}
                  <em>one</em> clever placement of <MathFormula tex="d" /> points that <MathFormula tex="\mathcal{H}" />{' '}
                  can label in all <MathFormula tex="2^d" /> ways (e.g., 3 non-collinear points for 2D lines; 4
                  diamond points for rectangles).
                </li>
                <li>
                  <strong>Upper bound (<MathFormula tex="\text{VC} \lt d+1" />):</strong> You must prove that{' '}
                  <em>no placement whatsoever</em> of <MathFormula tex="d+1" /> points can be shattered (Radon’s
                  theorem—a geometry result showing any <MathFormula tex="d+2" /> points in{' '}
                  <MathFormula tex="\mathbb{R}^d" /> can be split into two groups whose convex hulls overlap, so no
                  single hyperplane can separate them; and extreme-coordinate containment for rectangles).
                </li>
                <li>
                  <strong>Why <MathFormula tex="\text{sign}(\sin(\omega x))" /> has <MathFormula tex="\text{VC} = \infty" />:</strong>{' '}
                  Place <MathFormula tex="m" /> points at <MathFormula tex="x_i = 10^{-i}" />. Any binary vector{' '}
                  <MathFormula tex="y \in \{0, 1\}^m" /> can be encoded in the digits of frequency{' '}
                  <MathFormula tex="\omega = \pi\left(1 + \sum_{i=1}^m 10^i(1 - y_i)\right)" />! Parameter count{' '}
                  <MathFormula tex="p = 1" /> does NOT automatically mean low VC dimension.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'On the Uniform Convergence of Relative Frequencies of Events to Their Probabilities',
              authors: 'Vapnik, V. N. & Chervonenkis, A. Y.',
              venue: 'Theory of Probability & Its Applications, 16(2), pp. 264–280',
              year: 1971,
            },
            {
              label: 'On the Density of Families of Sets',
              authors: 'Sauer, N.',
              venue: 'Journal of Combinatorial Theory, Series A, 13(1), pp. 145–147',
              year: 1972,
            },
          ],
        },
        {
          id: 'rademacher-complexity-margins',
          title: 'Data-Dependent Bounds: Rademacher Complexity & Large-Margin Norms',
          subtitle: 'Why VC worst-case bounds turn vacuous in high dimensions—and how fitting random ±1 Rademacher noise measures true capacity on your dataset',
          tag: 'Advanced · Data-Dependent Bounds',
          fragments: 2,
          takeaway:
            'Rademacher Complexity measures how well H correlates with random ±1 coin-flip labels on your actual sample S, yielding dimension-free norm bounds B_w B_x / √n for SVMs and regularized nets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Comparing Worst-Case VC Bounds vs. Data-Dependent Rademacher Complexity"
                columns={['Property', 'VC Dimension Bound', 'Rademacher Complexity ℜ̂_S(H)']}
                steps={[
                  {
                    label: 'Capacity Definition',
                    summary: 'VC counts combinatorial worst-case labelings; Rademacher measures alignment with random σᵢ ∈ {−1, +1} noise on actual features x₁..xₙ.',
                    status: 'normal',
                    state: {
                      'Core Quantity': 'VC(H) = max shattered set size  |  ℜ̂_S(H) = E_σ[sup_{h∈H} (1/n) Σ σᵢ h(xᵢ)]',
                      'Depends on Data D?': 'No (distribution-free)  |  Yes (evaluated on actual S)',
                      'Generalization Bound': 'O(√(VC·ln(n)/n))  |  R(h) ≤ R̂ₙ(h) + 2ℜ̂_S(H) + O(√(ln(1/δ)/n))',
                    },
                  },
                  {
                    label: 'High-Dim Linear / SVM Model',
                    summary: 'In d = 1,000,000 sparse bag-of-words features with n = 5,000 rows, VC = d+1 = 10⁶ is vacuous (>1), whereas bounded-norm Rademacher stays tiny!',
                    status: 'ok',
                    state: {
                      'Core Quantity': 'VC(linear) = d + 1 = 10⁶  |  ℜ̂_S(‖w‖₂ ≤ B_w) ≤ B_w · max‖xᵢ‖₂ / √n',
                      'Depends on Data D?': 'Ignores margins & norms  |  Dimension-free! Scales with ‖w‖₂‖x‖₂',
                      'Generalization Bound': 'Vacuous (> 100% error)  |  Tight whenever margin γ is large',
                    },
                  },
                  {
                    label: 'Random Labels Sanity Test',
                    summary: 'If a deep network has high Rademacher complexity (can fit random ±1 labels cleanly), uniform convergence alone cannot explain its generalization.',
                    status: 'fault',
                    state: {
                      'Core Quantity': 'VC(DNN) ≥ O(W log W)  |  ℜ̂_S(unconstrained DNN) ≈ 1.0 (memorizes noise)',
                      'Depends on Data D?': 'Vacuous (> 1.0)  |  Still ~1.0 when labels are randomized (Zhang 2017)',
                      'Generalization Bound': 'Fails to explain DNNs  |  Motivates Double Descent & SGD Implicit Bias',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Empirical Rademacher Formula</div>
                    <MathFormula tex="\hat{\mathfrak{R}}_S(\mathcal{H}) = \mathbb{E}_{\sigma \sim \{\pm 1\}^n}\!\left[\sup_{h\in\mathcal{H}}\frac{1}{n}\sum_{i=1}^n \sigma_i h(x_i)\right]" display />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Support Vector Machines (SVMs) Beat VC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="\|w\|_2 \le B_w" /> and <MathFormula tex="\|x_i\|_2 \le B_x" />,{' '}
                      <MathFormula tex="\hat{\mathfrak{R}}_S \le B_w B_x / \sqrt{n}" />—completely independent of ambient
                      dimension <MathFormula tex="d" />! Large-margin classifiers generalize even in infinite-dimensional
                      kernel spaces.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Intuitively, <MathFormula tex="\hat{\mathfrak{R}}_S(\mathcal{H})" /> asks a sharp diagnostic question:{' '}
                <em>
                  “If I replace true labels with pure fair coin flips <MathFormula tex="\sigma_i \in \{-1, +1\}" />, how
                  high an accuracy can the richest model in <MathFormula tex="\mathcal{H}" /> still score?”
                </em>
              </p>
              <ul>
                <li>
                  If <MathFormula tex="\hat{\mathfrak{R}}_S \approx 0" />, <MathFormula tex="\mathcal{H}" /> cannot
                  chase random noise, so any low training error <MathFormula tex="\hat{R}_n(h)" /> reflects true signal.
                </li>
                <li>
                  If <MathFormula tex="\hat{\mathfrak{R}}_S \approx 1" />, <MathFormula tex="\mathcal{H}" /> can
                  memorize arbitrary random labels—meaning classical uniform convergence bounds become vacuous (as Zhang
                  et al., ICLR 2017 famously showed for modern neural nets).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Rademacher and Gaussian Complexities: Risk Bounds and Structural Results',
              authors: 'Bartlett, P. L. & Mendelson, S.',
              venue: 'Journal of Machine Learning Research, 3, pp. 463–482',
              year: 2002,
            },
          ],
        },
        {
          id: 'check-vc-rademacher',
          title: 'Diagnostic Check: VC Dimension & Rademacher Complexity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Parameter count alone does not determine VC dimension (1-parameter sine has VC = ∞), while L2-norm constraints give dimension-free Rademacher bounds independent of ambient dimension d.',
          visual: (
            <CheckQuestion
              scenario="Model X is a 1-parameter thresholded sinusoid h_ω(x) = sign(sin(ωx)) on ℝ. Model Y is a linear SVM in d = 500,000 dimensions trained on n = 2,000 samples with strict norm constraint ‖w‖₂ ≤ 2 and ‖x‖₂ ≤ 1."
              prompt="Which statement accurately compares the theoretical generalization capacity of Model X and Model Y?"
              options={[
                {
                  id: 'a',
                  label: 'Model X has VC = 1 (safest), while Model Y must have VC ≥ 500,001 so it cannot generalize',
                  detail: 'VC dimension always equals exact parameter count for every parametric function.',
                },
                {
                  id: 'b',
                  label: 'Model X has VC = ∞ (can shatter any n points), while Model Y has tight O(1/√n) Rademacher complexity',
                  detail: 'Norm bounds make Rademacher complexity dimension-free despite d = 500,000.',
                },
                {
                  id: 'c',
                  label: 'Both Model X and Model Y require m ≥ d/ε² = 500,000/ε² samples by Sauer–Shelah',
                  detail: 'Sauer–Shelah cannot bound linear models below their ambient feature dimension.',
                },
                {
                  id: 'd',
                  label: 'Model X is PAC-learnable in O(1/ε) samples; Model Y has infinite Rademacher complexity',
                  detail: 'Any single-parameter model is always PAC-learnable regardless of oscillation.',
                },
              ]}
              correctId="b"
              explanation="VC dimension does NOT equal parameter count: sign(sin(ωx)) can shatter arbitrarily many points (VC = ∞) using just 1 parameter ω. Conversely, although an unconstrained hyperplane in ℝ^500,000 has VC = 500,001, the norm-constrained SVM enjoys Rademacher complexity ≤ B_w B_x / √n = 2 / √2000 ≈ 0.045—completely independent of d = 500,000!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option B is correct</strong> because VC dimension measures geometric shattering power, not raw
                parameter count. A single frequency parameter <MathFormula tex="\omega" /> in{' '}
                <MathFormula tex="\text{sign}(\sin(\omega x))" /> oscillates arbitrarily fast to hit any binary label
                sequence (<MathFormula tex="\text{VC} = \infty" />). Meanwhile, bounding{' '}
                <MathFormula tex="\|w\|_2 \le 2" /> and <MathFormula tex="\|x\|_2 \le 1" /> pins Model Y’s empirical
                Rademacher complexity to at most <MathFormula tex="2/\sqrt{2{,}000} \approx 0.045" />—completely
                ignoring <MathFormula tex="d = 500{,}000" />!
              </p>
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> It equates parameter count with VC dimension—both halves are
                  wrong (Model X is unlearnably expressive despite 1 parameter, and Model Y’s norm constraint keeps
                  effective capacity tiny).
                </li>
                <li>
                  <strong>Why Option C fails:</strong> Sauer–Shelah bounds VC classes, not norm-constrained Rademacher
                  classes; SVMs achieve dimension-free <MathFormula tex="O((B_w B_x)^2 / \epsilon^2)" /> scaling.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Having <MathFormula tex="\text{VC} = \infty" /> means Model X is
                  strictly <em>not</em> PAC-learnable, whereas Model Y has small finite Rademacher complexity.
                </li>
              </ul>
              <p>
                This exact principle explains why kernel SVMs with infinite-dimensional Radial Basis Function (RBF)
                feature maps generalize cleanly when regularized: capacity tracks the margin/norm ratio, not ambient
                coordinate count.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'double-descent-and-implicit-bias',
      number: '2.1.3',
      title: 'Modern Generalization: Double Descent, Implicit Bias & Non-i.i.d. Reality',
      depth: 'sota',
      summary:
        'Explain why modern Deep Neural Networks (DNNs) interpolate noisy training sets yet generalize past the interpolation threshold (Double Descent), how Stochastic Gradient Descent (SGD) selects minimum-norm solutions, and where strict i.i.d. breaks in live production.',
      prerequisites: [
        'Section 2.1.2 (PAC bounds, VC Dimension, Rademacher Complexity)',
      ],
      terms: [
        'Double Descent',
        'Interpolation Threshold',
        'Implicit Bias of SGD',
        'Benign Overfitting',
      ],
      slides: [
        {
          id: 'double-descent-curve',
          title: 'Double Descent: Past the Interpolation Threshold (Nakkiran et al., ICLR 2020)',
          subtitle: 'Classical bias–variance stops at p = n; modern Deep Neural Networks (DNNs) cross the peak and descend to lower test error in the overparameterized regime (p ≫ n)',
          tag: 'SOTA · Modern Generalization',
          fragments: 3,
          takeaway:
            'Test risk peaks sharply at the interpolation threshold (p ≈ n) where only one rigid model fits noisy labels, then descends again for p ≫ n as extra parameters let the optimizer find smoother interpolators.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DoubleDescentSynthesisSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Classical Regime (p &lt; n)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Increasing capacity reduces approximation bias until variance overtakes—forming the textbook U-curve
                      predicted by VC/Rademacher bounds.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Peak at p = n (Criticality)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      At exact interpolation (<MathFormula tex="p = n" />), the linear/feature matrix is square and nearly
                      singular. Fitting label noise forces giant oscillating weights, spiking test error!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Model, Epoch &amp; Sample Descent
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="p \gg n" />, infinitely many solutions achieve zero training loss. Extra
                      width lets <strong>Deep Neural Networks (DNNs)</strong> achieve smoother interpolators—occurring across{' '}
                      <em>model size</em>, <em>training epochs</em>, and <em>sample count</em> (Nakkiran et al. 2020).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2017, Zhang et al. demonstrated that standard convolutional networks can memorize 100% random labels
                yet generalize cleanly on real CIFAR-10/ImageNet labels—appearing to break VC theory. Belkin et al.
                (2019) and Nakkiran et al. (ICLR 2020) unified the classical and modern pictures via{' '}
                <strong>Double Descent</strong>:
              </p>
              <ul>
                <li>
                  <strong>Epoch-wise Double Descent:</strong> Training a fixed overparameterized ResNet/Transformer with
                  noisy labels first improves test error, then <em>worsens</em> around the epoch where it crosses into
                  memorizing noise, and then <em>improves again</em> as long training drives margin/norm smoothness.
                </li>
                <li>
                  <strong>Operational implication:</strong> If early stopping halts training right at the{' '}
                  <MathFormula tex="p \approx n" /> critical peak, you observe the worst test accuracy—either add L2
                  regularization (which suppresses the peak!) or scale capacity well past <MathFormula tex="n" />.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Reconciling modern machine-learning practice and the classical bias–variance trade-off',
              authors: 'Belkin, M., Hsu, D., Ma, S. & Mandal, S.',
              venue: 'PNAS, 116(32), pp. 15849–15854',
              year: 2019,
            },
            {
              label: 'Deep Double Descent: Where Bigger Models and More Data Hurt',
              authors: 'Nakkiran, P., Kaplun, G., Bansal, Y., Yang, T., Barak, B. & Sutskever, I.',
              venue: 'ICLR',
              year: 2020,
            },
            {
              label: 'Understanding deep learning requires rethinking generalization',
              authors: 'Zhang, C., Bengio, S., Hardt, M., Recht, B. & Vinyals, O.',
              venue: 'ICLR',
              year: 2017,
            },
          ],
        },
        {
          id: 'implicit-bias-and-non-iid',
          title: 'Implicit Bias of SGD & Why Strict i.i.d. Breaks in Production',
          subtitle: 'Stochastic Gradient Descent (SGD) implicitly picks minimum-norm interpolators—until non-stationarity and feedback loops shatter theory',
          tag: 'Theory → Staff Reality',
          fragments: 2,
          takeaway:
            'Initializing near 0, Gradient Descent converges to the minimum-L2-norm interpolator (or max-margin separator under logistic loss); in production, temporal drift, leakage, and feedback loops break i.i.d.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Minimum-Norm Implicit Regularization of SGD
                  </div>
                  <MathFormula tex="\min_{w \in \mathbb{R}^p} \|w\|_2 \quad \text{subject to } Xw = y" display />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    For overparameterized linear regression initialized at <MathFormula tex="w_0 = 0" />, every{' '}
                    <strong>Stochastic Gradient Descent (SGD)</strong> gradient <MathFormula tex="\nabla L" /> lies inside{' '}
                    <MathFormula tex="\text{row}(X)" />—so SGD never adds components in <MathFormula tex="\ker(X)" />{' '}
                    and converges to the <strong>unique minimum-L2-norm</strong> interpolator (and under logistic loss on
                    separable data, converges in direction to the hard-margin SVM, Soudry et al. 2018!).
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Four Ways Production Violates i.i.d.
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Temporal Regime Shift:</strong> Seasonality, inflation, and macro events shift{' '}
                      <MathFormula tex="\mathcal{D}_t" /> away from <MathFormula tex="\mathcal{D}_{\text{train}}" />.
                    </div>
                    <div>
                      <strong>User/Session Correlation:</strong> Random row splits leak the same user’s bursts across
                      train and validation (violating independence!).
                    </div>
                    <div>
                      <strong>Adversarial &amp; Feedback Loops:</strong> Blocking flagged transactions censors true labels
                      and teaches attackers to mutate features.
                    </div>
                    <div>
                      <strong>Selection Bias:</strong> Models only observe outcomes for approved loans or clicked ads,
                      skewing <MathFormula tex="P(X)" />.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This slide connects Topic 2.1 (Statistical Learning Theory) directly to Topic 2.2 (Production MLOps):
              </p>
              <ul>
                <li>
                  <strong>Why optimizer choice alters generalization:</strong> Even with zero explicit penalty term,
                  SGD with small batch size and AdamW (a momentum-based adaptive optimizer with decoupled weight decay,
                  introduced in Ch 3) bias training toward flat, low-norm basins (the foundation of benign overfitting
                  when signal directions carry strong eigenvalues while noise spreads across many weak directions,
                  Bartlett et al. 2020).
                </li>
                <li>
                  <strong>Bridge to Topic 2.2:</strong> Every PAC/VC/Rademacher/Double-Descent guarantee rests on{' '}
                  <MathFormula tex="(x, y) \sim \mathcal{D}" /> matching at train and serve time. In production systems,
                  class imbalance, uncalibrated probabilities, online/offline feature skew, and distribution shift break
                  that assumption daily—requiring the engineering machinery in Topic 2.2!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Implicit Bias of Gradient Descent on Separable Data',
              authors: 'Soudry, D., Hoffer, E., Nacson, M. S., Gunasekar, S. & Srebro, N.',
              venue: 'Journal of Machine Learning Research, 19(70), pp. 1–57',
              year: 2018,
            },
            {
              label: 'Benign overfitting in linear regression',
              authors: 'Bartlett, P. L., Long, P. M., Lugosi, G. & Tsigler, A.',
              venue: 'PNAS, 117(48), pp. 30063–30070',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-double-descent-implicit-bias',
          title: 'Diagnostic Check: Double Descent & Implicit Bias of SGD',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.3',
          fragments: 0,
          takeaway:
            'Test risk spikes at the interpolation threshold p ≈ n due to ill-conditioned noise fitting, then falls for p ≫ n as SGD selects minimum-L2-norm interpolators.',
          visual: (
            <CheckQuestion
              scenario="A team trains an unregularized linear/ReLU feature model with p = n = 5,000 parameters on noisy labels, achieving 0% training MSE yet terrible test MSE. When they expand the model to p = 40,000 parameters (p/n = 8) with SGD from w₀ = 0, training MSE stays 0% while test MSE drops below the classical p = 2,000 model."
              prompt="What mechanism explains BOTH the error spike at p = 5,000 and the improved test error at p = 40,000?"
              options={[
                {
                  id: 'a',
                  label: 'At p = n, SGD gets stuck in a high training-loss saddle point that vanishes once p ≫ n',
                  detail: 'Higher parameter counts eliminate non-convex local minima during training.',
                },
                {
                  id: 'b',
                  label: 'At p = 40,000, Hoeffding uniform convergence tightens by 8× because |H| decreases',
                  detail: 'Adding parameters shrinks the hypothesis space covered by Sauer–Shelah.',
                },
                {
                  id: 'c',
                  label: 'p = n forces a single ill-conditioned interpolator of noise; p ≫ n lets SGD pick a smoother min-L2-norm interpolator',
                  detail: 'Extra degrees of freedom spread noise energy cleanly via implicit minimum-norm bias.',
                },
                {
                  id: 'd',
                  label: 'Overparameterized models automatically disable i.i.d. sampling assumptions in validation',
                  detail: 'Wider architectures make train and test distributions identical by construction.',
                },
              ]}
              correctId="c"
              explanation="At the interpolation threshold (p = n), the design matrix is square and has tiny singular values, so the unique solution matching noisy targets requires massive oscillating weights (variance explosion). Past p ≫ n, infinitely many exact interpolators exist; initializing at 0 and running SGD stays in row(X) and converges to the minimum-L2-norm interpolator, smoothly absorbing noise without blowing up test predictions."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option C is correct</strong> because both halves of the scenario follow directly from the
                conditioning of the design matrix <MathFormula tex="X" /> and SGD’s implicit bias. Right at{' '}
                <MathFormula tex="p = n = 5{,}000" />, <MathFormula tex="X" /> is square and nearly singular, leaving
                only one rigid interpolator that blows up its weights to memorize label noise. At{' '}
                <MathFormula tex="p = 40{,}000" />, infinitely many zero-loss interpolators exist, and SGD initialized
                at <MathFormula tex="w_0 = 0" /> stays in <MathFormula tex="\text{row}(X)" /> to find the unique
                minimum-L2-norm solution—spreading noise smoothly across extra directions.
              </p>
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> Training MSE was already 0% at <MathFormula tex="p = n" />, so
                  SGD was definitely not stuck in a high training-loss saddle point.
                </li>
                <li>
                  <strong>Why Option B fails:</strong> Adding parameters <em>expands</em> the hypothesis class{' '}
                  <MathFormula tex="|\mathcal{H}|" /> and VC dimension, making classical Hoeffding/Sauer–Shelah bounds
                  looser, not tighter.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Overparameterization changes how the optimizer chooses a
                  solution inside <MathFormula tex="\mathcal{H}" />; it has zero effect on whether train and test data
                  are drawn i.i.d. from the same distribution.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
