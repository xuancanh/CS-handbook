import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function BinarySurpriseTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an independent additivity rule I(p1 p2) = I(p1) + I(p2) on the left and a 4-leaf binary decision tree requiring 2 bits per symbol on the right"
    >
      {/* Left Card: Independent Additivity */}
      <rect x="14" y="10" width="396" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Why Logarithm? Multiplication → Addition
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Independent events multiply probabilities, so surprise must add
      </text>

      <rect x="30" y="66" width="166" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="113" y="87" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Coin Flip: p₁ = 1/2
      </text>
      <text x="113" y="105" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        I(p₁) = -log₂(1/2) = 1 bit
      </text>

      <text x="212" y="97" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-muted)">
        +
      </text>

      <rect x="228" y="66" width="166" height="52" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="311" y="87" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        8-Sided Die: p₂ = 1/8
      </text>
      <text x="311" y="105" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        I(p₂) = -log₂(1/8) = 3 bits
      </text>

      <rect x="30" y="136" width="364" height="64" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="212" y="158" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Joint Event: p₁ · p₂ = (1/2)(1/8) = 1/16
      </text>
      <text x="212" y="179" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        I(p₁ p₂) = -log₂(1/16) = 1 + 3 = 4 bits
      </text>

      {/* Right Card: 20-Questions Binary Tree */}
      <rect x="426" y="10" width="380" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="442" y="33" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. 20-Questions Tree: 4 Equal Leaves = 2 Bits
      </text>
      <text x="442" y="50" fontSize="10" fill="var(--text-muted)">
        Each yes/no split halves candidates, yielding log₂(4) = 2.00 bits
      </text>

      {/* Tree edges */}
      <line x1="616" y1="84" x2="526" y2="122" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="560" y="99" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
      <line x1="616" y1="84" x2="706" y2="122" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="670" y="99" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">1</text>

      <line x1="526" y1="138" x2="480" y2="174" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="494" y="156" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
      <line x1="526" y1="138" x2="572" y2="174" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="557" y="156" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">1</text>

      <line x1="706" y1="138" x2="660" y2="174" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="674" y="156" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">0</text>
      <line x1="706" y1="138" x2="752" y2="174" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="737" y="156" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">1</text>

      {/* Nodes */}
      <rect x="578" y="64" width="76" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="616" y="80" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Bit 1 (Q₁)
      </text>

      <rect x="490" y="116" width="72" height="22" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="526" y="131" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Q₂ (0_)
      </text>

      <rect x="670" y="116" width="72" height="22" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="706" y="131" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Q₂ (1_)
      </text>

      {[
        { x: 446, label: '00 (1/4)', tone: 'var(--accent)', soft: 'var(--accent-soft)' },
        { x: 538, label: '01 (1/4)', tone: 'var(--accent)', soft: 'var(--accent-soft)' },
        { x: 626, label: '10 (1/4)', tone: 'var(--teal)', soft: 'var(--teal-soft)' },
        { x: 718, label: '11 (1/4)', tone: 'var(--teal)', soft: 'var(--teal-soft)' },
      ].map((leaf) => (
        <g key={leaf.label}>
          <rect x={leaf.x} y="174" width="70" height="28" rx="6" fill={leaf.soft} stroke={leaf.tone} strokeWidth="1.4" />
          <text x={leaf.x + 35} y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={leaf.tone}>
            {leaf.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function WorkedEntropyExamplesSvg() {
  const pts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const p = i / 50;
    const h = p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
    const x = 58 + p * 320;
    const y = 178 - h * 110;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  // Highlight p = 0.1 and p = 0.5
  const h01 = -0.1 * Math.log2(0.1) - 0.9 * Math.log2(0.9); // ~0.469
  const x01 = 58 + 0.1 * 320;
  const y01 = 178 - h01 * 110;

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Binary entropy curve H2(p) highlighting biased coin p=0.1 and fair coin p=0.5 alongside 4-symbol entropy examples"
    >
      <rect x="14" y="10" width="396" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Binary Entropy H₂(p) = -p log₂ p - (1-p) log₂(1-p)
      </text>

      <line x1="58" y1="178" x2="386" y2="178" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="58" y1="178" x2="58" y2="50" stroke="var(--border-strong)" strokeWidth="1.4" />

      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={pts.join(' ')} />

      {/* p = 0.5 peak */}
      <line x1="218" y1="68" x2="218" y2="178" stroke="var(--ok)" strokeDasharray="3 3" strokeWidth="1.2" />
      <circle cx="218" cy="68" r="4.5" fill="var(--ok)" />
      <rect x="230" y="50" width="144" height="23" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="302" y="65" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fair (0.5): 1.000 bit
      </text>

      {/* p = 0.1 biased */}
      <circle cx={x01} cy={y01} r="4.5" fill="var(--warn)" />
      <rect x="96" y="114" width="148" height="23" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="170" y="129" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Biased (0.1): 0.469 bits
      </text>

      <text x="50" y="72" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
      <text x="50" y="181" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>
      <text x="58" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="218" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">0.5</text>
      <text x="378" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>

      {/* Right Card: 3 Hand-Traceable Sources */}
      <rect x="424" y="10" width="382" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="440" y="32" fontSize="11.8" fontWeight="700" fill="var(--teal)">
        B. Hand-Traceable Entropy Calculations
      </text>
      <text x="440" y="48" fontSize="9.8" fill="var(--text-muted)">
        Expected surprisal H(X) = Σ p(x)·I(x) with 0·log₂(0) = 0
      </text>

      <rect x="440" y="60" width="350" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="452" y="77" fontSize="10" fontWeight="700" fill="var(--ok)">
        1. Certain Source [1.0, 0.0]: H(X) = 0.000 bits
      </text>
      <text x="452" y="94" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1·(-log₂ 1) + lim_{'{p→0+}'} (-p log₂ p) = 0 + 0 = 0
      </text>

      <rect x="440" y="110" width="350" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="452" y="127" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. Skewed 4-Way [1/2, 1/4, 1/8, 1/8]: H(X) = 1.750 bits
      </text>
      <text x="452" y="144" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 1.750 bits
      </text>

      <rect x="440" y="160" width="350" height="40" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="452" y="177" fontSize="10" fontWeight="700" fill="var(--teal)">
        3. Uniform 4-Way [1/4, 1/4, 1/4, 1/4]: H(X) = 2.000 bits
      </text>
      <text x="452" y="193" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4 × 0.25 × (-log₂ 0.25) = log₂(4) = 2.000 bits (Max)
      </text>
    </svg>
  );
}

function ConvexConcaveSvg() {
  // Left: Concave log2(x) on x in [0.3, 2.3] -> px [50..366], y in [-1.8, 1.4] -> py [186..54]
  const cx = (x: number) => 50 + ((x - 0.3) / 2.0) * 316;
  const cyConcave = (y: number) => 186 - ((y - (-1.8)) / 3.2) * 132;
  const concavePts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const x = 0.32 + (i / 40) * 1.96;
    concavePts.push(`${cx(x).toFixed(1)},${cyConcave(Math.log2(x)).toFixed(1)}`);
  }

  // Right: Convex g(x) = x^2 on x in [0.2, 1.8] -> px [458..774], y in [0, 3.2] -> py [186..54]
  const gx = (x: number) => 458 + ((x - 0.2) / 1.6) * 316;
  const gyConvex = (y: number) => 186 - (y / 3.2) * 132;
  const convexPts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const x = 0.2 + (i / 40) * 1.6;
    convexPts.push(`${gx(x).toFixed(1)},${gyConvex(x * x).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a strictly concave function log2(x) with secant chord below the curve versus a strictly convex function x squared with secant chord above the curve"
    >
      {/* Left: Concave */}
      <rect x="14" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Strictly Concave: f(x) = log₂(x) (f&apos;&apos; &lt; 0)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Chord sits BELOW curve → f(E[X]) ≥ E[f(X)]
      </text>

      <line x1="50" y1="186" x2="374" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="50" y1="54" x2="50" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />
      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" points={concavePts.join(' ')} />

      {/* Chord from x=0.45 to x=2.0 */}
      <line
        x1={cx(0.45)}
        y1={cyConcave(Math.log2(0.45))}
        x2={cx(2.0)}
        y2={cyConcave(Math.log2(2.0))}
        stroke="var(--warn)"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle cx={cx(0.45)} cy={cyConcave(Math.log2(0.45))} r="4" fill="var(--warn)" />
      <circle cx={cx(2.0)} cy={cyConcave(Math.log2(2.0))} r="4" fill="var(--warn)" />

      {/* Midpoint x = 1.225 */}
      <line
        x1={cx(1.225)}
        y1={cyConcave(Math.log2(1.225))}
        x2={cx(1.225)}
        y2={cyConcave(0.5 * (Math.log2(0.45) + Math.log2(2.0)))}
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      <circle cx={cx(1.225)} cy={cyConcave(Math.log2(1.225))} r="4.5" fill="var(--ok)" />
      <circle cx={cx(1.225)} cy={cyConcave(0.5 * (Math.log2(0.45) + Math.log2(2.0)))} r="4.5" fill="var(--warn)" />

      <rect x="210" y="138" width="174" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="297" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        f(E[X]) &gt; E[f(X)] (Cap)
      </text>

      {/* Right: Convex */}
      <rect x="418" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        B. Strictly Convex: g(x) = x² or -log₂(x) (g&apos;&apos; &gt; 0)
      </text>
      <text x="434" y="48" fontSize="9.6" fill="var(--text-muted)">
        Chord sits ABOVE curve → g(E[X]) ≤ E[g(X)]
      </text>

      <line x1="458" y1="186" x2="782" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="458" y1="54" x2="458" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />
      <polyline fill="none" stroke="var(--purple)" strokeWidth="2.4" points={convexPts.join(' ')} />

      {/* Chord from x=0.4 to x=1.6 */}
      <line
        x1={gx(0.4)}
        y1={gyConvex(0.16)}
        x2={gx(1.6)}
        y2={gyConvex(2.56)}
        stroke="var(--warn)"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle cx={gx(0.4)} cy={gyConvex(0.16)} r="4" fill="var(--warn)" />
      <circle cx={gx(1.6)} cy={gyConvex(2.56)} r="4" fill="var(--warn)" />

      {/* Midpoint x = 1.0 */}
      <line
        x1={gx(1.0)}
        y1={gyConvex(1.36)}
        x2={gx(1.0)}
        y2={gyConvex(1.0)}
        stroke="var(--purple)"
        strokeWidth="2.8"
      />
      <circle cx={gx(1.0)} cy={gyConvex(1.36)} r="4.5" fill="var(--warn)" />
      <circle cx={gx(1.0)} cy={gyConvex(1.0)} r="4.5" fill="var(--purple)" />

      <rect x="466" y="70" width="174" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="553" y="86" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        E[g(X)] &gt; g(E[X]) (Bowl)
      </text>
    </svg>
  );
}

export const measuringInfoSurpriseAndJensenTopic: Topic = {
  id: 'measuring-info-surprise-jensen',
  number: '01',
  title: 'Measuring Information: Surprise, Bits vs. Nats & Jensen’s Inequality',
  summary:
    'Build the mathematical foundation of information theory from scratch: why independent additivity forces logarithmic surprise I(p) = -log₂ p, converting Bits vs. Nats, Shannon Entropy H(X), and proving Gibbs’ Inequality and Maximum Entropy via Jensen’s Inequality.',
  status: 'ready',
  sections: [
    {
      id: 'surprise-bits-nats-trees',
      number: '1.1',
      title: 'Logarithmic Surprise, 20-Questions Trees & Bits vs. Nats',
      depth: 'concept',
      summary:
        'Derive I(p) = -log₂ p from coin flips, 20-questions binary trees, and independent additivity; contrast Bits (log₂) against Nats (ln); and trace Shannon Entropy H(X) on concrete Probability Mass Functions (PMFs).',
      prerequisites: [],
      terms: ['Surprisal (Self-Information)', 'Bit vs. Nat', 'Shannon Entropy H(X)', 'Binary Entropy Function H₂(p)'],
      slides: [
        {
          id: 'surprise-from-coin-flips',
          title: 'Why Information Must Be Logarithmic: Coin Flips & 20 Questions',
          subtitle:
            'Deriving surprisal I(p) = -log₂ p from Probability Mass Function (PMF) additivity and binary decision trees',
          tag: 'Concept · Axioms of Surprise',
          fragments: 3,
          takeaway:
            'Independent events multiply probabilities (p₁ · p₂) while their information must add (I(p₁) + I(p₂)), uniquely forcing I(p) = -log_b p.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BinarySurpriseTreeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Rarity = Surprise</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For an outcome <MathFormula tex="x" /> with Probability Mass Function (PMF) value{' '}
                      <MathFormula tex="p(x) \in (0, 1]" />, certainty (<MathFormula tex="p = 1" />) carries{' '}
                      <MathFormula tex="I(1) = 0" /> information, while rarer events carry strictly larger{' '}
                      <MathFormula tex="I(p)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Independent Additivity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Two independent events satisfy <MathFormula tex="p(x_1, x_2) = p_1 p_2" />. Requiring{' '}
                      <MathFormula tex="I(p_1 p_2) = I(p_1) + I(p_2)" /> with monotonicity leaves only one family:{' '}
                      <MathFormula tex="I(p) = -\log_b p" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. 20-Questions Equivalence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Identifying 1 out of <MathFormula tex="M = 2^k" /> equally likely items via yes/no queries takes
                      exactly <MathFormula tex="k = \log_2 M = -\log_2(1/M)" /> bits—each binary split eliminates half
                      the possibilities.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how two completely different intuitions converge on the exact same formula{' '}
                <MathFormula tex="I(p) = -\log_2 p" />:
              </p>
              <ul>
                <li>
                  <strong>Algebraic (Cauchy / Shannon 1948):</strong> If <MathFormula tex="I(p)" /> is continuous (or
                  monotone) and turns products <MathFormula tex="p_1 p_2" /> into sums{' '}
                  <MathFormula tex="I(p_1) + I(p_2)" />, substituting <MathFormula tex="g(u) = I(2^{-u})" /> gives{' '}
                  <MathFormula tex="g(u + v) = g(u) + g(v)" />, whose only monotone solutions are{' '}
                  <MathFormula tex="g(u) = c \cdot u \implies I(p) = -c \log_2 p" />.
                </li>
                <li>
                  <strong>Operational (20 Questions):</strong> A single fair coin flip resolves <MathFormula tex="2" />{' '}
                  equally likely states and costs <MathFormula tex="1\text{ bit}" />; flipping <MathFormula tex="n" />{' '}
                  independent fair coins resolves <MathFormula tex="2^n" /> states and costs{' '}
                  <MathFormula tex="n\text{ bits}" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Surprisal (Self-Information)'],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, Vol. 27, pp. 379–423',
              year: 1948,
            },
            {
              label: 'Elements of Information Theory (2nd ed.) — Ch. 2',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience',
              year: 2006,
            },
          ],
        },
        {
          id: 'bits-vs-nats-conversion',
          title: 'Units of Information: Bits (log₂) vs. Nats (ln) vs. Hartleys (log₁₀)',
          subtitle: 'Changing the logarithm base merely rescales information by a fixed constant factor',
          tag: 'Concept · Unit Conversion',
          fragments: 2,
          takeaway:
            '1 nat = 1 / ln(2) ≈ 1.4427 bits, and 1 bit = ln(2) ≈ 0.6931 nats; compression uses bits (log₂) while Machine Learning optimization uses nats (ln).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Same Uncertainty Measured in Bits (log₂) vs. Nats (ln)"
                defaultScale="linear"
                items={[
                  { label: 'Fair Coin (p = 0.5) [bits]', sublabel: '-log₂(0.5)', value: 1.0, displayValue: '1.000 bits', tone: 'accent' },
                  { label: 'Fair Coin (p = 0.5) [nats]', sublabel: '-ln(0.5)', value: 0.6931, displayValue: '0.693 nats', tone: 'teal' },
                  { label: 'Decimal Digit (p = 0.1) [bits]', sublabel: '-log₂(0.1)', value: 3.3219, displayValue: '3.322 bits', tone: 'accent' },
                  { label: 'Decimal Digit (p = 0.1) [nats]', sublabel: '-ln(0.1)', value: 2.3026, displayValue: '2.303 nats', tone: 'teal' },
                  { label: 'Uniform Byte (p = 1/256) [bits]', sublabel: '-log₂(1/256)', value: 8.0, displayValue: '8.000 bits', tone: 'purple' },
                  { label: 'Uniform Byte (p = 1/256) [nats]', sublabel: '-ln(1/256)', value: 5.5452, displayValue: '5.545 nats', tone: 'ok' },
                ]}
                footnote="Conversion identity: I_bits(x) = I_nats(x) / ln(2) ≈ 1.4427 · I_nats(x)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Bits (Base 2) — Coding &amp; Hardware</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Using <MathFormula tex="\log_2" /> measures exact binary decision depth and hardware wire bits:{' '}
                      <MathFormula tex="1\text{ byte} = \log_2(256) = 8\text{ bits}" />, and{' '}
                      <MathFormula tex="1\text{ hartley (dit)} = \log_2(10) \approx 3.3219\text{ bits}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Nats (Base e) — Calculus &amp; ML Losses
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="\frac{d}{dx}\ln x = \frac{1}{x}" /> carries no <MathFormula tex="\ln 2" />{' '}
                      constant, Machine Learning (ML) frameworks compute cross-entropy in <strong>nats</strong>; divide
                      by <MathFormula tex="\ln 2 \approx 0.69315" /> to convert nats into bits!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the change-of-base identity:{' '}
                <MathFormula tex="-\log_2 p = -\frac{\ln p}{\ln 2}" />. One <strong>nat</strong> (natural unit of
                information) equals the surprise of an event with probability <MathFormula tex="1/e \approx 0.3679" />,
                which equals <MathFormula tex="1/\ln 2 \approx 1.4427\text{ bits}" />.
              </p>
              <Callout kind="pitfall" title="Do Not Compare Nats Against Bit Budgets">
                A classic production telemetry bug occurs when an engineer compares PyTorch&apos;s{' '}
                <code>CrossEntropyLoss</code> (reported in <strong>nats</strong>, e.g. <MathFormula tex="1.386" /> on a
                4-class uniform guess) against a 2-bit-per-symbol storage budget without dividing by{' '}
                <MathFormula tex="\ln 2" />. Always label units explicitly on dashboards and metrics!
              </Callout>
            </>
          ),
          terms: ['Bit vs. Nat'],
        },
        {
          id: 'shannon-entropy-worked-examples',
          title: 'Shannon Entropy H(X): Expected Surprise & Worked Examples',
          subtitle: 'Averaging surprisal over the source Probability Mass Function (PMF) gives the fundamental compression floor',
          tag: 'Concept · Worked Examples',
          fragments: 3,
          takeaway:
            'Shannon Entropy H(X) = -Σ p(x) log₂ p(x) is the expected number of yes/no questions needed to identify X, with 0 · log₂(0) = 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <WorkedEntropyExamplesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Definition &amp; 0·log₂(0) Rule</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="H(X) = \mathbb{E}[-\log_2 p(X)] = -\sum_{x \in \mathcal{X}} p(x)\log_2 p(x)" />.
                      Impossible symbols (<MathFormula tex="p(x)=0" />) contribute <MathFormula tex="0" /> because{' '}
                      <MathFormula tex="\lim_{p \to 0^+} p\log_2 p = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Binary Entropy H₂(p)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For a Bernoulli(<MathFormula tex="p" />) coin,{' '}
                      <MathFormula tex="H_2(p) = -p\log_2 p - (1-p)\log_2(1-p)" /> is symmetric around{' '}
                      <MathFormula tex="p = 0.5" />, peaking at <MathFormula tex="1\text{ bit}" /> and dropping to{' '}
                      <MathFormula tex="0.469\text{ bits}" /> at <MathFormula tex="p = 0.1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Dyadic Tree Match
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="P = [1/2, 1/4, 1/8, 1/8]" />, coding <MathFormula tex="A\mapsto 0" />,{' '}
                      <MathFormula tex="B\mapsto 10" />, <MathFormula tex="C\mapsto 110" />,{' '}
                      <MathFormula tex="D\mapsto 111" /> hits average length{' '}
                      <MathFormula tex="1.75\text{ bits} = H(X)" /> exactly!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an important invariant: <MathFormula tex="H(X)" /> depends <strong>only on the probabilities</strong>{' '}
                <MathFormula tex="p(x)" />, never on the labels <MathFormula tex="x" /> themselves (so relabeling{' '}
                <MathFormula tex="\{A,B,C,D\}" /> as <MathFormula tex="\{10,20,30,40\}" /> leaves{' '}
                <MathFormula tex="H(X)" /> unchanged, unlike variance <MathFormula tex="\mathrm{Var}(X)" />!).
              </p>
              <Callout kind="invariant" title="Non-Negativity of Discrete Entropy">
                Because <MathFormula tex="0 \le p(x) \le 1" />, every nonzero term satisfies{' '}
                <MathFormula tex="-\log_2 p(x) \ge 0" />, so discrete Shannon Entropy always satisfies{' '}
                <MathFormula tex="H(X) \ge 0" /> with equality if and only if <MathFormula tex="X" /> is deterministic
                (one outcome has probability <MathFormula tex="1" />).
              </Callout>
            </>
          ),
          terms: ['Shannon Entropy H(X)', 'Binary Entropy Function H₂(p)'],
        },
        {
          id: 'check-surprise-bits-nats',
          title: 'Diagnostic Check: Surprise, Additivity & Bits vs. Nats',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1',
          takeaway:
            'Independent surprisals add across independent events, and converting nats to bits multiplies by 1 / ln(2) ≈ 1.4427.',
          visual: (
            <CheckQuestion
              scenario="A Machine Learning (ML) model reports cross-entropy loss of 1.3863 nats per token on a balanced 4-symbol stream, while an independent boolean flag in the header has p(flag=1) = 0.25 and p(flag=0) = 0.75."
              prompt="Approximately how many BITS does the 4-symbol stream carry per token, and what is the surprisal (in bits) of observing flag = 1?"
              options={[
                {
                  id: 'a',
                  label: '0.961 bits/token for the stream; 0.415 bits for flag = 1',
                  detail: 'Multiplies nats by ln(2) instead of dividing, and computes -log₂(0.75).',
                },
                {
                  id: 'b',
                  label: '2.000 bits/token for the stream; 2.000 bits for flag = 1',
                  detail: '1.3863 / ln(2) = 2.000 bits, and -log₂(0.25) = 2.000 bits.',
                },
                {
                  id: 'c',
                  label: '1.386 bits/token for the stream; 0.811 bits for flag = 1',
                  detail: 'Treats nats as bits directly and substitutes H₂(0.25) for pointwise surprisal.',
                },
                {
                  id: 'd',
                  label: '4.000 bits/token for the stream; 1.000 bit for flag = 1',
                  detail: 'Confuses alphabet size M = 4 with log₂(M) = 2 bits.',
                },
              ]}
              correctId="b"
              explanation="Converting from nats to bits divides by ln(2) ≈ 0.69315: 1.3863 / 0.69315 = 2.000 bits/token (matching -ln(1/4) = 2 ln 2 nats). For the single outcome flag = 1 with probability p = 0.25, its pointwise surprisal is I(flag=1) = -log₂(0.25) = 2.000 bits (distinct from the coin's average entropy H₂(0.25) ≈ 0.811 bits)."
            />
          ),
          notes: (
            <>
              <p>
                Keep pointwise surprisal <MathFormula tex="I(x) = -\log_2 p(x)" /> distinct from expected entropy{' '}
                <MathFormula tex="H(X) = \mathbb{E}[I(X)]" />: a rare outcome (<MathFormula tex="p = 0.25" />) has
                high individual surprisal (<MathFormula tex="2.0\text{ bits}" />) even when the source&apos;s average
                entropy is <MathFormula tex="H_2(0.25) = 0.811\text{ bits}" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'convexity-jensen-gibbs-bounds',
      number: '1.2',
      title: 'Concavity, Jensen’s Inequality, Gibbs’ Bound & Maximum Entropy',
      depth: 'mechanism',
      summary:
        'Master the geometry of convex and concave functions, derive finite-form Jensen’s Inequality, and use it to prove Gibbs’ Inequality D_KL(P || Q) ≥ 0 and the Uniform Maximum-Entropy Bound H(X) ≤ log₂|X| from scratch.',
      prerequisites: ['Section 1.1 (Logarithmic Surprise & Shannon Entropy)'],
      terms: ['Convexity & Concavity', 'Jensen’s Inequality', 'Gibbs’ Inequality', 'Kullback–Leibler (KL) Divergence'],
      slides: [
        {
          id: 'convexity-vs-concavity-visual',
          title: 'Convexity vs. Concavity: The Secant Chord Geometry',
          subtitle: 'Why log₂(x) curves downward like a cap while -log₂(x) and x log₂ x curve upward like a bowl',
          tag: 'Theory · Function Geometry',
          fragments: 2,
          takeaway:
            'A function f is concave if every secant chord lies on or below its graph (f\'\' ≤ 0), and convex if every chord lies on or above its graph (f\'\' ≥ 0).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ConvexConcaveSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Concave Cap: f(θx₁ + (1-θ)x₂) ≥ θf(x₁) + (1-θ)f(x₂)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="f(x) = \log_2 x" /> on <MathFormula tex="x &gt; 0" />,{' '}
                      <MathFormula tex="f''(x) = -\frac{1}{x^2 \ln 2} &lt; 0" /> everywhere—so <MathFormula tex="\log_2 x" />{' '}
                      is <strong>strictly concave</strong>: averaging inputs first beats averaging outputs!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Convex Bowl: g(θx₁ + (1-θ)x₂) ≤ θg(x₁) + (1-θ)g(x₂)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Negating a concave function flips the inequality: <MathFormula tex="-\log_2 x" /> and{' '}
                      <MathFormula tex="x \log_2 x" /> have positive second derivative{' '}
                      (<MathFormula tex="\frac{d^2}{dx^2}(x\log_2 x) = \frac{1}{x \ln 2} &gt; 0" />), making{' '}
                      <MathFormula tex="H(P) = -\sum p\log_2 p" /> a <strong>strictly concave</strong> function of{' '}
                      <MathFormula tex="P" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A quick mnemonic: <strong>concave</strong> curves look like a dome or cave (<MathFormula tex="\cap" />),
                while <strong>convex</strong> curves hold water like a bowl (<MathFormula tex="\cup" />). Notice that a
                straight line <MathFormula tex="f(x) = ax + b" /> satisfies equality in both definitions simultaneously.
              </p>
            </>
          ),
          terms: ['Convexity & Concavity'],
          references: [
            {
              label: 'Sur les fonctions convexes et les inégalités entre les valeurs moyennes',
              authors: 'Jensen, J. L. W. V.',
              venue: 'Acta Mathematica, Vol. 30, pp. 175–193',
              year: 1906,
            },
            {
              label: 'Convex Optimization — Chapter 3 (Convex Functions)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'jensen-inequality-derivation',
          title: 'Jensen’s Inequality: Step-by-Step Finite Inductive Proof',
          subtitle: 'Extending the 2-point chord inequality to any discrete Probability Mass Function (PMF)',
          tag: 'Theory · Formal Proof',
          takeaway:
            'For any concave function f and random variable X, f(E[X]) ≥ E[f(X)]; if f is strictly concave, equality holds iff X is constant almost surely.',
          visual: (
            <Derivation
              title="Derivation: Jensen's Inequality (f(E[X]) ≥ E[f(X)] for Concave f)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Base Case (n = 2 Outcomes)',
                  tex: 'f\\bigl(p_1 x_1 + (1 - p_1) x_2\\bigr) \\ge p_1 f(x_1) + (1 - p_1) f(x_2), \\quad p_1 \\in [0, 1]',
                  note: 'This is the exact definition of concavity: the curve at the weighted average lies on or above the secant chord.',
                },
                {
                  label: 'Step 2 — Split Off the n-th Outcome by Induction',
                  tex: '\\sum_{i=1}^{n} p_i x_i = (1 - p_n) \\sum_{i=1}^{n-1} \\underbrace{\\frac{p_i}{1 - p_n}}_{p_i\'} x_i + p_n x_n',
                  note: 'Assume p_n < 1 (if p_n = 1 the claim is trivial). Notice the renormalized weights p_i\' sum to 1!',
                },
                {
                  label: 'Step 3 — Apply Base Case Then Inductive Hypothesis',
                  tex: 'f\\!\\left(\\sum_{i=1}^{n} p_i x_i\\right) \\ge (1 - p_n)\\,f\\!\\left(\\sum_{i=1}^{n-1} p_i\' x_i\\right) + p_n f(x_n) \\ge (1 - p_n)\\sum_{i=1}^{n-1} p_i\' f(x_i) + p_n f(x_n) = \\sum_{i=1}^{n} p_i f(x_i)',
                  note: 'Substituting (1 - p_n) p_i\' = p_i collapses the sum into E[f(X)], proving f(E[X]) ≥ E[f(X)] for all finite n.',
                },
                {
                  label: 'Step 4 — Equality Condition Under Strict Concavity',
                  tex: 'f\\text{ strictly concave} \\implies \\Bigl(f(\\mathbb{E}[X]) = \\mathbb{E}[f(X)] \\iff X = \\mathbb{E}[X]\\text{ almost surely}\\Bigr)',
                  note: 'If any two active points x_i ≠ x_j have positive weights, the strict secant gap makes the inequality strict (>).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the flipped version for convex <MathFormula tex="g" /> follows by applying Step 3 to{' '}
                <MathFormula tex="f = -g" />: <MathFormula tex="g(\mathbb{E}[X]) \le \mathbb{E}[g(X)]" />. One quick
                sanity check: for <MathFormula tex="g(x) = x^2" />, Jensen immediately gives{' '}
                <MathFormula tex="\mathbb{E}[X^2] - (\mathbb{E}[X])^2 = \mathrm{Var}(X) \ge 0" />!
              </p>
            </>
          ),
          terms: ['Jensen’s Inequality'],
        },
        {
          id: 'proving-gibbs-and-max-entropy',
          title: 'Proving Gibbs’ Inequality & the Uniform Maximum-Entropy Bound',
          subtitle: 'One 3-line application of Jensen to log₂ yields both cornerstones of discrete information theory',
          tag: 'Theory · Fundamental Bounds',
          takeaway:
            'Gibbs’ Inequality D_KL(P || Q) ≥ 0 follows directly from Jensen on concave log₂, and comparing P against the uniform PMF U immediately proves H(X) ≤ log₂|𝒳|.',
          visual: (
            <Derivation
              title="Derivation: Gibbs' Inequality (D_KL ≥ 0) & Maximum Entropy (H(X) ≤ log₂|𝒳|)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Define Kullback–Leibler (KL) Divergence',
                  tex: 'D_{\\mathrm{KL}}(P \\| Q) \\triangleq \\sum_{x \\in \\mathcal{S}} P(x)\\,\\log_2 \\frac{P(x)}{Q(x)} = -\\sum_{x \\in \\mathcal{S}} P(x)\\,\\log_2 \\frac{Q(x)}{P(x)}',
                  note: 'Here S = {x : P(x) > 0} is the support of P. If Q(x) = 0 for any x in S, the divergence is +∞ and the bound ≥ 0 holds trivially.',
                },
                {
                  label: 'Step 2 — Apply Jensen’s Inequality to Strictly Concave log₂',
                  tex: '-D_{\\mathrm{KL}}(P \\| Q) = \\mathbb{E}_{P}\\!\\left[\\log_2 \\frac{Q(X)}{P(X)}\\right] \\le \\log_2 \\mathbb{E}_{P}\\!\\left[\\frac{Q(X)}{P(X)}\\right] = \\log_2 \\sum_{x \\in \\mathcal{S}} P(x)\\frac{Q(x)}{P(x)} = \\log_2 \\sum_{x \\in \\mathcal{S}} Q(x) \\le \\log_2 1 = 0',
                  note: 'Because Q is a valid Probability Mass Function (PMF), summing Q(x) over the subset S cannot exceed 1, and log₂(1) = 0.',
                },
                {
                  label: 'Step 3 — Negate to Obtain Gibbs’ Inequality & Equality Condition',
                  tex: 'D_{\\mathrm{KL}}(P \\| Q) \\ge 0, \\quad\\text{with equality}\\iff \\frac{Q(x)}{P(x)} = c\\text{ on }\\mathcal{S}\\text{ and }\\sum_{x\\in\\mathcal{S}} Q(x)=1 \\iff P = Q',
                  note: 'Strict concavity of log₂ forces Q(x)/P(x) to be constant on S, and normalizing ∑Q = ∑P = 1 pins that constant to c = 1.',
                },
                {
                  label: 'Step 4 — Plug in Uniform U(x) = 1 / |𝒳| to Bound H(X)',
                  tex: '0 \\le D_{\\mathrm{KL}}(P \\| U) = \\sum_{x \\in \\mathcal{X}} P(x)\\log_2\\bigl(|\\mathcal{X}|\\,P(x)\\bigr) = \\log_2|\\mathcal{X}| - H(X) \\implies H(X) \\le \\log_2|\\mathcal{X}|',
                  note: 'Equality H(X) = log₂|𝒳| holds if and only if P = U (the uniform distribution maximizes discrete entropy)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Observe how powerful this 4-step chain is: once you know <MathFormula tex="\log_2" /> is strictly
                concave, <strong>Gibbs’ Inequality</strong> proves two pillars at once:
              </p>
              <ul>
                <li>
                  No model <MathFormula tex="Q" /> can beat the true distribution <MathFormula tex="P" /> in expected
                  code length, because Cross-Entropy <MathFormula tex="H(P, Q) = H(P) + D_{\mathrm{KL}}(P \| Q) \ge H(P)" />.
                </li>
                <li>
                  On a finite alphabet <MathFormula tex="\mathcal{X}" />, the uniform distribution carries the maximum
                  possible uncertainty <MathFormula tex="\log_2 |\mathcal{X}|" /> bits/symbol.
                </li>
              </ul>
            </>
          ),
          terms: ['Gibbs’ Inequality', 'Kullback–Leibler (KL) Divergence'],
          references: [
            {
              label: 'On Information and Sufficiency',
              authors: 'Kullback, S. & Leibler, R. A.',
              venue: 'Annals of Mathematical Statistics, Vol. 22, No. 1, pp. 79–86',
              year: 1951,
            },
            {
              label: 'Elements of Information Theory (2nd ed.) — Theorems 2.6.3 & 2.6.4',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience',
              year: 2006,
            },
          ],
        },
        {
          id: 'python-jensen-gibbs-verification',
          title: 'Implementation: Verifying Jensen’s Gap & Gibbs’ Bound in Python',
          subtitle: 'Checking exact numerical correspondence between concave gap, KL divergence, and uniform ceiling',
          tag: 'Mechanism · Python Verification',
          takeaway:
            'In code, D_KL(P || Q) equals the exact vertical gap log₂(E_P[Q/P]) - E_P[log₂(Q/P)] and D_KL(P || U) equals log₂|𝒳| - H(P).',
          visual: (
            <CodeWalkthrough
              title="Verifying Jensen's Gap, Gibbs' Inequality & Max-Entropy Bound"
              filename="jensen_gibbs_check.py"
              language="python"
              code={`import math

def verify_jensen_and_gibbs(p: list[float], q: list[float]) -> dict[str, float]:
    assert abs(sum(p) - 1.0) < 1e-12 and abs(sum(q) - 1.0) < 1e-12
    ratios = [qi / pi for pi, qi in zip(p, q) if pi > 0.0]
    weights = [pi for pi in p if pi > 0.0]

    e_ratio = sum(w * z for w, z in zip(weights, ratios))
    e_log_ratio = sum(w * math.log2(z) for w, z in zip(weights, ratios))
    jensen_gap = math.log2(e_ratio) - e_log_ratio

    d_kl = sum(pi * math.log2(pi / qi) for pi, qi in zip(p, q) if pi > 0.0)
    assert jensen_gap >= -1e-12 and abs(d_kl - jensen_gap) < 1e-12

    h_p = -sum(pi * math.log2(pi) for pi in p if pi > 0.0)
    h_max = math.log2(len(p))
    u = [1.0 / len(p)] * len(p)
    kl_to_uniform = sum(pi * math.log2(pi / ui) for pi, ui in zip(p, u) if pi > 0.0)
    assert abs(kl_to_uniform - (h_max - h_p)) < 1e-12
    return {"jensen_gap": jensen_gap, "D_KL": d_kl, "H(P)": h_p, "H_max": h_max}`}
              steps={[
                {
                  title: '1. Form Ratio Random Variable Z = Q(x) / P(x)',
                  lines: [3, 4, 5, 6],
                  tag: 'Support Filter',
                  explanation:
                    'Restrict to outcomes with P(x) > 0. Note that if any active outcome had Q(x) == 0, log2(0) would yield D_KL = +∞.',
                },
                {
                  title: '2. Measure Vertical Jensen Gap on log₂',
                  lines: [8, 9, 10],
                  tag: 'Concavity Check',
                  explanation:
                    'Compare log₂(E_P[Q/P]) (which equals log₂(1) = 0 when Q shares P’s support) against E_P[log₂(Q/P)].',
                },
                {
                  title: '3. Verify D_KL(P || Q) Equals the Jensen Gap',
                  lines: [12, 13],
                  tag: "Gibbs' Identity",
                  explanation:
                    'When sum(Q over support of P) == 1, log₂(E_P[Q/P]) == 0, so D_KL(P || Q) equals the exact Jensen gap to machine precision.',
                },
                {
                  title: '4. Verify Maximum-Entropy Slack log₂|𝒳| - H(P)',
                  lines: [15, 16, 17, 18, 19],
                  tag: 'Uniform Bound',
                  explanation:
                    'Evaluating D_KL(P || U) against the uniform PMF U confirms that H(X) ≤ log₂|𝒳| with slack equal to D_KL(P || U) ≥ 0.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice an instructive edge case in line 13: what if <MathFormula tex="Q" /> places nonzero mass outside
                the support of <MathFormula tex="P" /> (e.g., <MathFormula tex="P = [1, 0], Q = [0.5, 0.5]" />)? Then{' '}
                <MathFormula tex="\mathbb{E}_P[Q/P] = 0.5 &lt; 1" />, so{' '}
                <MathFormula tex="\log_2(\mathbb{E}_P[Q/P]) = -1 &lt; 0" /> and{' '}
                <MathFormula tex="D_{\mathrm{KL}}(P \| Q) = +1\text{ bit}" /> is strictly larger than the Jensen gap
                (<MathFormula tex="0" />)—confirming Step 2 of the proof (<MathFormula tex="\log_2 \sum_{S} Q \le 0" />)!
              </p>
            </>
          ),
        },
        {
          id: 'check-jensen-gibbs',
          title: 'Diagnostic Check: Jensen’s Inequality & Maximum Entropy',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2',
          takeaway:
            'Strict concavity of log₂ forces H(X) ≤ log₂|𝒳| with equality only at the uniform distribution, and D_KL(P || Q) ≥ 0 for all PMFs.',
          visual: (
            <CheckQuestion
              scenario="A 6-sided die has unknown face probabilities P = [p₁, ..., p₆] with observed Shannon Entropy H(P) = 2.10 bits, and a candidate model Q satisfies D_KL(P || Q) = 0.35 bits."
              prompt="Which conclusion MUST hold mathematically?"
              options={[
                {
                  id: 'a',
                  label: 'D_KL(Q || P) must also equal 0.35 bits by symmetry of KL Divergence',
                  detail: 'KL Divergence is asymmetric in general: D_KL(P || Q) ≠ D_KL(Q || P).',
                },
                {
                  id: 'b',
                  label: 'H(P) could reach 3.00 bits if one face has p₁ = 0.99',
                  detail: 'Skewing toward certainty lowers H(P) toward 0; maximum for 6 faces is log₂(6) ≈ 2.585 bits.',
                },
                {
                  id: 'c',
                  label: 'Because log₂ is convex, E_P[log₂(Q/P)] ≥ log₂(E_P[Q/P]) = 0',
                  detail: 'log₂ is strictly CONCAVE, not convex, so the inequality points the opposite way (≤ 0).',
                },
                {
                  id: 'd',
                  label: 'P cannot be uniform (since H(U) = log₂ 6 ≈ 2.585 bits), and D_KL(P || U) ≈ 0.485 bits',
                  detail: 'By Step 4 of Gibbs’ proof, D_KL(P || U) = log₂(6) - H(P) ≈ 2.585 - 2.10 = 0.485 bits > 0.',
                },
              ]}
              correctId="d"
              explanation="For a 6-outcome alphabet, Maximum Entropy is log₂(6) ≈ 2.585 bits, achieved uniquely by the uniform PMF U = [1/6, ..., 1/6]. Since H(P) = 2.10 < 2.585, P is non-uniform with exact KL slack D_KL(P || U) = log₂(6) - H(P) ≈ 0.485 bits. Meanwhile D_KL(P || Q) = 0.35 > 0 does NOT force D_KL(Q || P) = 0.35 because KL divergence is asymmetric."
            />
          ),
          notes: (
            <>
              <p>
                Notice how <MathFormula tex="D_{\mathrm{KL}}(P \| U) = \log_2 |\mathcal{X}| - H(P)" /> also gives an
                exact operational meaning to &ldquo;redundancy&rdquo; in a data source: a fair 6-sided die produces{' '}
                <MathFormula tex="2.585\text{ bits}" /> per roll, so a biased die at <MathFormula tex="2.10\text{ bits}" />{' '}
                carries <MathFormula tex="0.485\text{ bits}" /> of compressible predictability per roll!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
