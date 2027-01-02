import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { AbSequentialTestingLab } from './labs/AbSequentialTestingLab';

function FwerInflationSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Family-Wise Error Rate inflation 1 - (1 - alpha)^m across m simultaneous hypothesis tests versus Bonferroni threshold alpha / m"
    >
      {/* Left: FWER Inflation Bars */}
      <rect x="14" y="10" width="420" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Uncorrected False-Positive Inflation: 1 − (1 − 0.05)ᵐ
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Testing m independent null metrics at α = 0.05 guarantees phantom wins!
      </text>

      {[
        { label: 'm = 1 metric', prob: '5.0%', w: 16, tone: 'var(--ok)', soft: 'var(--ok-soft)', y: 66 },
        { label: 'm = 5 metrics', prob: '22.6%', w: 72, tone: 'var(--warn)', soft: 'var(--warn-soft)', y: 100 },
        { label: 'm = 20 metrics', prob: '64.2%', w: 205, tone: 'var(--danger)', soft: 'var(--danger-soft)', y: 134 },
        { label: 'm = 50 metrics', prob: '92.3%', w: 292, tone: 'var(--danger)', soft: 'var(--danger-soft)', y: 168 },
      ].map((r) => (
        <g key={r.label}>
          <text x="30" y={r.y + 16} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.label}
          </text>
          <rect x="126" y={r.y + 2} width={r.w} height="20" rx="4" fill={r.soft} stroke={r.tone} strokeWidth="1.5" />
          <text x={132 + r.w} y={r.y + 16} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
            {r.prob}
          </text>
        </g>
      ))}

      {/* Right: Bonferroni Union Bound */}
      <rect x="448" y="10" width="358" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="464" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        B. Bonferroni Correction via Boole’s Union Bound
      </text>
      <text x="464" y="48" fontSize="9.4" fill="var(--text-muted)">
        Works for ANY dependence structure between metrics
      </text>

      <rect x="464" y="64" width="326" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="476" y="83" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Family-Wise Error Rate (FWER) = P(V ≥ 1)
      </text>
      <text x="476" y="100" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        P(⋃ᵢ &#123;pᵢ ≤ α/m&#125;) ≤ ∑ᵢ P(pᵢ ≤ α/m) = m·(α/m) = α
      </text>
      <text x="476" y="114" fontSize="8.8" fill="var(--text-muted)">
        At m = 20, α = 0.05 → per-test bar tightens to 0.0025!
      </text>

      <rect x="464" y="132" width="326" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="476" y="150" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Power Penalty of Strict FWER Control
      </text>
      <text x="476" y="166" fontSize="9" fill="var(--text-secondary)">
        For m = 1,000 genes or UI metrics, α/m = 5×10⁻⁵ requires
      </text>
      <text x="476" y="181" fontSize="9" fill="var(--text-secondary)">
        Z ≥ 4.06 (over 2× the sample size just to clear the bar!).
      </text>
    </svg>
  );
}

function BenjaminiHochbergSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Benjamini-Hochberg step-up procedure plotting sorted p-values p_(k) against the linear FDR threshold (k/m)*q"
    >
      {/* Left: BH Step-Up Plot */}
      <rect x="14" y="10" width="440" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--teal)">
        A. Benjamini–Hochberg (BH) Step-Up Rule (m = 10, q = 0.10)
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Sort p_(1) ≤ … ≤ p_(m); reject 1…k* for largest k* with p_(k*) ≤ (k*/m)·q
      </text>

      {/* Axes */}
      <line x1="60" y1="168" x2="432" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="60" y1="66" x2="60" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="52" y="72" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0.10
      </text>
      <text x="52" y="170" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>

      {/* BH line (k/m)*q */}
      <line x1="60" y1="168" x2="420" y2="74" stroke="var(--teal)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="366" y="72" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        (k/m)·q
      </text>

      {/* Bonferroni flat line q/m = 0.01 */}
      <line x1="60" y1="158" x2="420" y2="158" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 3" />
      <text x="418" y="154" textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bonferroni α/m
      </text>

      {/* Sorted p-value dots (k=1..8) */}
      {[
        { k: 1, x: 96, y: 162, sig: true },
        { k: 2, x: 132, y: 151, sig: true },
        { k: 3, x: 168, y: 147, sig: true },
        { k: 4, x: 204, y: 125, sig: true },
        { k: 5, x: 240, y: 134, sig: true },
        { k: 6, x: 276, y: 112, sig: true },
        { k: 7, x: 312, y: 84, sig: false },
        { k: 8, x: 348, y: 74, sig: false },
      ].map((pt) => (
        <g key={pt.k}>
          <circle
            cx={pt.x}
            cy={pt.y}
            r={pt.k === 6 ? 5.2 : 3.8}
            fill={pt.sig ? 'var(--ok)' : 'var(--text-faint)'}
            stroke={pt.k === 6 ? 'var(--text)' : undefined}
            strokeWidth={pt.k === 6 ? 1.5 : 0}
          />
          <text x={pt.x} y="182" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {pt.k}
          </text>
        </g>
      ))}

      <rect x="234" y="128" width="66" height="17" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="267" y="139.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k* = 6 win!
      </text>
      <text x="246" y="196" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Notice k = 4 poked above the line, yet k* = 6 passes → step-up rejects 1…6!
      </text>

      {/* Right: FWER vs FDR */}
      <rect x="468" y="10" width="338" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="484" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        B. FWER vs. False Discovery Rate (FDR)
      </text>
      <text x="484" y="48" fontSize="9.4" fill="var(--text-muted)">
        Let V = false rejections, R = total rejections
      </text>

      <rect x="484" y="64" width="306" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="496" y="82" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        FWER = P(V ≥ 1)  (Zero-Tolerance Guard)
      </text>
      <text x="496" y="98" fontSize="8.9" fill="var(--text-secondary)">
        Bounds probability of ANY single false alarm.
      </text>
      <text x="496" y="112" fontSize="8.9" fill="var(--text-secondary)">
        Use for: safety/guardrail alerts &amp; final launch gates.
      </text>

      <rect x="484" y="132" width="306" height="62" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="496" y="150" fontSize="9.6" fontWeight="700" fill="var(--teal)">
        FDR = E[ V / max(R, 1) ]  (Portfolio Quality)
      </text>
      <text x="496" y="166" fontSize="8.9" fill="var(--text-secondary)">
        Caps expected fraction of false positives among discoveries.
      </text>
      <text x="496" y="180" fontSize="8.9" fill="var(--text-secondary)">
        Use for: feature screening, genomics, &amp; 100s of metrics.
      </text>
    </svg>
  );
}

function SequentialBoundariesSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fixed-horizon z = 1.96 boundary, O'Brien-Fleming alpha-spending boundary, Mixture SPRT always-valid boundary, and Law of the Iterated Logarithm envelope"
    >
      {/* Left: Boundary Shapes */}
      <rect x="14" y="10" width="466" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Critical Boundaries |Z_t| Across Information Fraction t ∈ (0, 1]
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Under H₀, random walks cross fixed ±1.96 infinitely often (Law of Iterated Log)
      </text>

      {/* Plot area */}
      <line x1="56" y1="168" x2="460" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="56" y1="62" x2="56" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="48" y="170" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>
      <text x="48" y="128" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        1.96
      </text>
      <text x="48" y="76" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        4.5
      </text>

      {/* Fixed 1.96 */}
      <line x1="56" y1="124" x2="452" y2="124" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="452" y="137" textAnchor="end" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fixed ±1.96 (breaks if peeked!)
      </text>

      {/* O'Brien-Fleming curve */}
      <path
        d="M 78 66 Q 150 96 260 112 T 452 121"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.3"
      />
      <text x="275" y="102" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        O’Brien–Fleming (GST)
      </text>

      {/* mSPRT curve */}
      <path
        d="M 78 72 Q 160 92 260 98 T 452 100"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2.3"
      />
      <text x="450" y="92" textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        mSPRT (Anytime-Valid)
      </text>

      {/* Noisy H0 trajectory */}
      <path
        d="M 56 168 L 96 150 L 136 132 L 176 116 L 216 142 L 256 154 L 306 138 L 366 152 L 446 148"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <circle cx="176" cy="116" r="4.5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="176" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        False peek cross (blocked by OBF &amp; mSPRT!)
      </text>

      {/* Right: Ville's Martingale Inequality */}
      <rect x="494" y="10" width="312" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="510" y="32" fontSize="11.4" fontWeight="700" fill="var(--teal)">
        B. Why mSPRT Works: Ville’s Inequality
      </text>
      <text x="510" y="48" fontSize="9.4" fill="var(--text-muted)">
        Sequential generalization of Markov’s inequality
      </text>

      <rect x="510" y="64" width="280" height="62" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="522" y="82" fontSize="9.4" fontWeight="700" fill="var(--teal)">
        1. Non-Negative Martingale Λ_t
      </text>
      <text x="522" y="98" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Λ_t = ∫ L(Δ; data₁..t)/L(0; data₁..t) dH(Δ)
      </text>
      <text x="522" y="114" fontSize="8.8" fill="var(--text-secondary)">
        Under H₀: E[Λ_t | data₁..t₋₁] = Λ_{'{t-1}'}, Λ₀ = 1.
      </text>

      <rect x="510" y="136" width="280" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="522" y="154" fontSize="9.4" fontWeight="700" fill="var(--text)">
        2. Anytime-Valid Stopping Guarantee
      </text>
      <text x="522" y="170" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        P_H₀(∃ t ≥ 1 : Λ_t ≥ 1/α) ≤ α
      </text>
      <text x="522" y="185" fontSize="8.8" fill="var(--text-muted)">
        p_t = min_{'{s ≤ t}'} (1 / Λ_s) stays valid at ANY look!
      </text>
    </svg>
  );
}

export const multipleComparisonsSequentialAndAbPitfallsTopic: Topic = {
  id: 'probstat-05-multiple-sequential-ab-pitfalls',
  number: '8.2',
  title: 'Multiple Comparisons, Sequential Testing & Production A/B Pitfalls',
  summary:
    'Controlling error rates across many metrics via Bonferroni Family-Wise Error Rate (FWER) vs. Benjamini–Hochberg (BH) False Discovery Rate (FDR), stopping optional-stopping inflation via Group Sequential alpha-spending and Mixture SPRT (mSPRT), and diagnosing Sample Ratio Mismatch (SRM), Simpson’s Paradox, and Network Interference.',
  status: 'ready',
  sections: [
    {
      id: 'multiple-comparisons-fwer-fdr',
      number: '8.2.1',
      title: 'Multiple Comparisons: Bonferroni FWER vs. Benjamini–Hochberg FDR',
      depth: 'mechanism',
      summary:
        'Prevent false-positive explosions when scoring m metrics or variants simultaneously: compare strict Family-Wise Error Rate (FWER) control (Bonferroni / Holm) against higher-power False Discovery Rate (FDR) control via the Benjamini–Hochberg (BH) procedure.',
      prerequisites: [
        'Section 8.1.2 (p-Values & Type I Error)',
        'Chapter 2 (Boole’s Union Bound)',
      ],
      terms: [
        'Family-Wise Error Rate (FWER)',
        'Bonferroni & Holm–Bonferroni Corrections',
        'False Discovery Rate (FDR)',
        'Benjamini–Hochberg (BH) Procedure',
      ],
      slides: [
        {
          id: 'multiple-testing-fwer-bonferroni',
          title: 'The Multiple-Testing Explosion: Family-Wise Error Rate (FWER)',
          subtitle:
            'Why checking 20 metrics at α = 0.05 produces a 64.2% false-alarm rate — and how Bonferroni uses Boole’s Union Bound',
          tag: 'Mechanism · FWER & Bonferroni',
          fragments: 2,
          takeaway:
            'Uncorrected testing across m null metrics inflates Family-Wise Error Rate (FWER) to 1 − (1−α)ᵐ; Bonferroni sets α_adj = α/m via Boole’s Union Bound regardless of metric correlation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <FwerInflationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bonferroni Correction (Any Dependence)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Reject <MathFormula tex="H_{0,i}" /> only if <MathFormula tex="p_i \le \alpha / m" />. Because
                      Boole’s Union Bound requires <strong>zero independence assumptions</strong>,{' '}
                      <MathFormula tex="\text{FWER} = \mathbb{P}(\bigcup_{i \in \mathcal{H}_0}\{p_i \le \alpha/m\}) \le \sum \frac{\alpha}{m} \le \alpha" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Holm–Bonferroni Step-Down Improvement
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Sort <MathFormula tex="p_{(1)} \le \dots \le p_{(m)}" /> and test sequentially against{' '}
                      <MathFormula tex="\frac{\alpha}{m - k + 1}" /> (stopping at the first failure). Holm strictly
                      dominates Bonferroni with identical FWER <MathFormula tex="\le \alpha" /> and higher power!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the escalation curve in the diagram above from left (<MathFormula tex="m = 1" />) to right (
                <MathFormula tex="m = 20" />): checking 1 metric at <MathFormula tex="\alpha = 0.05" /> keeps false
                alarms at 5%. Checking 20 independent null metrics simultaneously drives the probability of{' '}
                <em>at least one</em> false alarm up to <MathFormula tex="1 - 0.95^{20} = 64.2\%" />! Inline reminder of{' '}
                <strong>Boole’s Union Bound</strong>: for any events <MathFormula tex="E_1, \dots, E_m" /> (even heavily
                correlated!), <MathFormula tex="\mathbb{P}(\bigcup_i E_i) \le \sum_i \mathbb{P}(E_i)" />—which is why
                dividing each test’s bar by <MathFormula tex="m" /> (Bonferroni) guarantees total FWER{' '}
                <MathFormula tex="\le \alpha" /> unconditionally.
              </p>
              <Callout kind="production" title="Tiered Metric Governance">
                Mature experimentation platforms split metrics into <strong>Primary OEC</strong> (Overall Evaluation
                Criterion, <MathFormula tex="m=1" />), <strong>Guardrails</strong> (strict FWER / Bonferroni), and{' '}
                <strong>Exploratory Diagnostics</strong> (Benjamini–Hochberg FDR).
              </Callout>
            </>
          ),
          terms: ['Family-Wise Error Rate (FWER)', 'Bonferroni & Holm–Bonferroni Corrections'],
          references: [
            {
              label: 'Multiple Comparisons Among Means',
              authors: 'O. J. Dunn',
              venue: 'Journal of the American Statistical Association, 56(293): 52–64',
              year: 1961,
              note: 'Formalized Bonferroni simultaneous confidence intervals.',
            },
            {
              label: 'A Simple Sequentially Rejective Multiple Test Procedure',
              authors: 'S. Holm',
              venue: 'Scandinavian Journal of Statistics, 6(2): 65–70',
              year: 1979,
              note: 'Holm–Bonferroni step-down FWER control.',
            },
          ],
        },
        {
          id: 'benjamini-hochberg-fdr',
          title: 'Benjamini–Hochberg (BH) Procedure & False Discovery Rate (FDR)',
          subtitle:
            'Trading zero-tolerance FWER for scalable False Discovery Rate (FDR) control across hundreds of features or experiments',
          tag: 'Mechanism · Benjamini–Hochberg FDR',
          fragments: 2,
          takeaway:
            'The Benjamini–Hochberg (BH) step-up rule guarantees E[V / max(R, 1)] ≤ q by comparing sorted p_(k) to (k/m)·q, dramatically boosting discovery power over Bonferroni when m is large.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <BenjaminiHochbergSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. BH Step-Up Algorithm (1995)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      1) Sort <MathFormula tex="p_{(1)} \le \dots \le p_{(m)}" />. 2) Find the <strong>largest</strong>{' '}
                      index <MathFormula tex="k^*" /> such that <MathFormula tex="p_{(k^*)} \le \frac{k^*}{m} q" />.
                      3) Reject all <MathFormula tex="H_{(1)}, \dots, H_{(k^*)}" />. Under independent (or positively
                      correlated) tests, <MathFormula tex="\text{FDR} \le \frac{m_0}{m} q \le q" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Step-Up Beats Bonferroni
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Notice that BH scales each rank <MathFormula tex="k" /> linearly up to <MathFormula tex="q" />{' '}
                      rather than pinning every test at <MathFormula tex="q/m" />! When many true signals exist,{' '}
                      <MathFormula tex="k^*" /> moves right and lifts the rejection bar for the whole discovery set.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why BH checks for the <em>largest</em> <MathFormula tex="k^*" /> from right to left (step-up),
                unlike Holm–Bonferroni which stops at the first failure from left to right (step-down). Even if{' '}
                <MathFormula tex="p_{(4)}" /> slightly exceeds <MathFormula tex="\frac{4}{m}q" />, strong subsequent
                signals at <MathFormula tex="k^*=6" /> allow rejecting <MathFormula tex="1 \dots 6" /> while keeping the{' '}
                <em>expected proportion</em> of false discoveries <MathFormula tex="\le q" />.
              </p>
              <Callout kind="invariant" title="Arbitrary Dependence: Benjamini–Yekutieli (BY)">
                Standard BH assumes independence or PRDS (positive regression dependence). For arbitrary negative
                correlations, divide <MathFormula tex="q" /> by the harmonic number{' '}
                <MathFormula tex="H_m = \sum_{i=1}^m \frac{1}{i} \approx \ln m" /> (Benjamini–Yekutieli 2001).
              </Callout>
            </>
          ),
          terms: ['False Discovery Rate (FDR)', 'Benjamini–Hochberg (BH) Procedure'],
          references: [
            {
              label: 'Controlling the False Discovery Rate: A Practical and Powerful Approach to Multiple Testing',
              authors: 'Y. Benjamini & Y. Hochberg',
              venue: 'Journal of the Royal Statistical Society: Series B, 57(1): 289–300',
              year: 1995,
              note: 'Foundational BH step-up FDR algorithm.',
            },
          ],
        },
        {
          id: 'check-fwer-vs-fdr',
          title: 'Diagnostic Check: Bonferroni FWER vs. Benjamini–Hochberg FDR',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Benjamini–Hochberg (BH) controls expected false-discovery proportion E[V/max(R,1)] ≤ q via step-up threshold (k/m)q, yielding far greater power than Bonferroni α/m on large discovery batteries.',
          visual: (
            <CheckQuestion
              scenario="You run m = 5 candidate ranking variants in an exploratory sweep and observe sorted p-values: p_(1) = 0.004, p_(2) = 0.022, p_(3) = 0.055, p_(4) = 0.140, p_(5) = 0.610. You compare Bonferroni FWER control at α = 0.05 against Benjamini–Hochberg (BH) FDR control at q = 0.10."
              prompt="Which hypotheses are rejected under Bonferroni (α = 0.05) vs. Benjamini–Hochberg (q = 0.10)?"
              options={[
                {
                  id: 'a',
                  label: 'Bonferroni rejects only k = 1 (0.004 ≤ 0.01); BH rejects k = 1, 2, and 3 because p_(3) = 0.055 ≤ (3/5)·0.10 = 0.060',
                  detail: 'Even though p_(2) = 0.022 ≤ 0.040 and p_(3) = 0.055 ≤ 0.060, Bonferroni cuts off at 0.05/5 = 0.010.',
                },
                {
                  id: 'b',
                  label: 'Bonferroni rejects k = 1 and 2; BH rejects only k = 1 because step-up stops at p_(1)',
                  detail: 'BH applies a stricter threshold than Bonferroni on rank 2.',
                },
                {
                  id: 'c',
                  label: 'Both Bonferroni and BH reject k = 1, 2, 3, and 4 because p_(4) = 0.140 is below 0.15',
                  detail: 'BH compares p_(k) directly against q = 0.10 without multiplying by k/m.',
                },
                {
                  id: 'd',
                  label: 'Bonferroni guarantees E[V/R] ≤ 0.05 while BH guarantees P(V ≥ 1) = 0',
                  detail: 'FWER bounds expected proportion while FDR eliminates all false alarms.',
                },
              ]}
              correctId="a"
              explanation="Bonferroni sets α/m = 0.05/5 = 0.010, so only p_(1) = 0.004 ≤ 0.010 survives. Benjamini–Hochberg at q = 0.10 checks thresholds (k/5)·0.10 = [0.020, 0.040, 0.060, 0.080, 0.100]: p_(4) = 0.140 > 0.080 and p_(5) = 0.610 > 0.100 fail, while p_(3) = 0.055 ≤ 0.060 passes—making k* = 3 and rejecting ranks 1, 2, and 3!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the step-up sweep works: always scan from <MathFormula tex="k = m" /> down to{' '}
                <MathFormula tex="1" /> and stop at the first index where{' '}
                <MathFormula tex="p_{(k)} \le \frac{k}{m} q" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sequential-testing-and-ab-pitfalls',
      number: '8.2.2',
      title: 'Sequential Testing, Alpha-Spending & Production A/B Pitfalls',
      depth: 'internals',
      summary:
        'Understand why optional stopping (peeking) inflates Type I error via the Law of the Iterated Logarithm (LIL), restore anytime-valid control with Group Sequential alpha-spending and Mixture SPRT (mSPRT), and diagnose Sample Ratio Mismatch (SRM), Simpson’s Paradox, and Network Interference.',
      prerequisites: [
        'Section 8.1.2 (Two-Sample z-Tests)',
        'Section 8.2.1 (Union Bounds & Multiple Testing)',
      ],
      terms: [
        'Optional Stopping (Peeking)',
        'Law of the Iterated Logarithm (LIL)',
        'Group Sequential Testing (GST) & Alpha-Spending',
        "O'Brien–Fleming (OBF) Boundary",
        'Mixture Sequential Probability Ratio Test (mSPRT)',
        'Sample Ratio Mismatch (SRM)',
        "Simpson's Paradox",
        'Network Interference (SUTVA Violation)',
      ],
      slides: [
        {
          id: 'optional-stopping-peeking-lil',
          title: 'Optional Stopping (Peeking) & Why Fixed-Horizon A/B Tests Break',
          subtitle:
            'Watching an A/B (Control A vs. Treatment B) dashboard daily and stopping on p &lt; 0.05 drives Type I error to 100% by the Law of the Iterated Logarithm (LIL)',
          tag: 'Internals · Peeking Trap',
          fragments: 2,
          takeaway:
            'Under H₀, the standardized random walk Z_n oscillates between ±√(2 ln ln n) infinitely often (Law of the Iterated Logarithm), guaranteeing any fixed ±1.96 threshold is eventually breached!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                  Why Daily Dashboard Peeking Under H₀ (Δ = 0) Ruins Fixed-Horizon p-Values
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gap: '0.5rem',
                    marginTop: '0.35rem',
                  }}
                >
                  {[
                    { looks: '1 Look (Fixed)', fpr: '5.0%', note: 'Nominal α = 0.05', tone: 'var(--ok)' },
                    { looks: '5 Looks', fpr: '~14.2%', note: 'Almost 3× inflation', tone: 'var(--warn)' },
                    { looks: '20 Looks', fpr: '~25.4%', note: '>5× false wins!', tone: 'var(--danger)' },
                    { looks: 'Continuous (n → ∞)', fpr: '100%', note: 'Crosses ±1.96 a.s.', tone: 'var(--danger)' },
                  ].map((item) => (
                    <div
                      key={item.looks}
                      style={{
                        padding: '0.45rem 0.55rem',
                        borderRadius: 6,
                        background: 'var(--bg-subtle)',
                        border: `1px solid ${item.tone}`,
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        {item.looks}
                      </div>
                      <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: item.tone }}>
                        {item.fpr}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{item.note}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Correlated Multiple Testing in Time</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every time you refresh an experiment dashboard and stop if{' '}
                      <MathFormula tex="|Z_t| \ge 1.96" />, you test{' '}
                      <MathFormula tex="\mathbb{P}(\max_{1 \le t \le K} |Z_t| \ge 1.96)" /> instead of{' '}
                      <MathFormula tex="\mathbb{P}(|Z_K| \ge 1.96)" />—and even worse, stopping early maximizes
                      Winner’s Curse effect-size exaggeration!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Law of the Iterated Logarithm (LIL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Khintchine’s Law of the Iterated Logarithm (LIL) proves that for zero-mean i.i.d. sums{' '}
                      <MathFormula tex="S_n" />,{' '}
                      <MathFormula tex="\limsup_{n\to\infty} \frac{|S_n|}{\sigma\sqrt{2n\ln\ln n}} = 1" /> almost
                      surely. Because <MathFormula tex="\sqrt{2\ln\ln n} \to \infty" />, a fixed{' '}
                      <MathFormula tex="\pm 1.96" /> bar is crossed with probability <strong>1.0</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how slowly <MathFormula tex="\sqrt{2\ln\ln n}" /> grows—yet it diverges! That is the exact
                theoretical floor explaining why any valid anytime-valid confidence bound must widen by at least{' '}
                <MathFormula tex="\Omega(\sqrt{\ln\ln n})" /> over fixed-horizon <MathFormula tex="z_{1-\alpha/2}" />.
              </p>
              <Callout kind="pitfall" title="The Illusion of 'Just Checking Early for Bugs'">
                Engineers often say "I only peek to check for crashes, and only ship early if{' '}
                <MathFormula tex="p &lt; 0.01" />." Unless your stopping rule is formally encoded in an alpha-spending or
                always-valid martingale test, conditional stopping biases both p-values and lift estimates.
              </Callout>
            </>
          ),
          terms: ['Optional Stopping (Peeking)', 'Law of the Iterated Logarithm (LIL)'],
          references: [
            {
              label: 'Repeated Significance Tests on Accumulating Data',
              authors: 'P. Armitage, C. K. McPherson & B. C. Rowe',
              venue: 'Journal of the Royal Statistical Society: Series A, 132(2): 235–244',
              year: 1969,
              note: 'Quantified Type I error inflation under repeated interim looks.',
            },
          ],
        },
        {
          id: 'alpha-spending-and-msprt',
          title: 'Always-Valid Inference: Alpha-Spending (GST) & Mixture SPRT (mSPRT)',
          subtitle:
            "Fixing peeking via Group Sequential Testing (GST) O'Brien–Fleming (OBF) schedules and Mixture Sequential Probability Ratio Tests (mSPRT)",
          tag: 'Internals · Sequential Inference',
          fragments: 3,
          takeaway:
            "Group Sequential O'Brien–Fleming (OBF) budgets α across scheduled looks, while Mixture SPRT (mSPRT) uses a non-negative martingale and Ville's inequality for unlimited continuous peeking.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SequentialBoundariesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Alpha-Spending (Lan–DeMets / OBF)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Allocates cumulative error <MathFormula tex="\alpha^*(t)" /> over information fraction{' '}
                      <MathFormula tex="t \in (0,1]" />. O’Brien–Fleming (OBF){' '}
                      <MathFormula tex="\alpha^*(t) = 2 - 2\Phi(z_{\alpha/2}/\sqrt{t})" /> sets strict bars early
                      (<MathFormula tex="\approx 4.0\sigma" /> at <MathFormula tex="t=0.25" />) so final power matches
                      fixed <MathFormula tex="\pm 1.96" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Mixture SPRT (mSPRT)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Integrates Wald’s Sequential Probability Ratio Test (SPRT) over a Gaussian mixing prior{' '}
                      <MathFormula tex="\Delta \sim \mathcal{N}(0, \tau^2)" />:{' '}
                      <MathFormula tex="\Lambda_n^{\text{mix}} = \sqrt{\frac{s_n^2}{s_n^2+\tau^2}}\exp\!\left(\frac{\tau^2 Z_n^2}{2(s_n^2+\tau^2)}\right)" />
                      .
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Always-Valid p-Values
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      By Ville’s inequality,{' '}
                      <MathFormula tex="p_t^{\text{AV}} = \min_{s \le t} \frac{1}{\Lambda_s^{\text{mix}}}" /> satisfies{' '}
                      <MathFormula tex="\mathbb{P}_{H_0}(p_\tau^{\text{AV}} \le \alpha) \le \alpha" /> at{' '}
                      <strong>any arbitrary stopping time</strong> <MathFormula tex="\tau" />—zero schedule needed!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>boundary plot above</strong> comparing the three stopping lines as data
                accumulates from left (<MathFormula tex="t=0.1" />) to right (<MathFormula tex="t=1.0" />): the flat
                dashed <MathFormula tex="\pm 1.96" /> line lets random noise poke through early, whereas{' '}
                <strong>O’Brien–Fleming (OBF)</strong> starts ultra-strict (~<MathFormula tex="\pm 4\sigma" />) and
                relaxes down to <MathFormula tex="\approx \pm 1.98" /> at the end—preserving almost full power!
                Meanwhile, <strong>Mixture SPRT (mSPRT)</strong> constructs a nonnegative martingale whose running max
                is controlled forever by <strong>Ville’s inequality</strong> (<MathFormula tex="\mathbb{P}(\exists t: \Lambda_t \ge 1/\alpha) \le \alpha" />).
              </p>
              <p>
                Compare the engineering tradeoff: <strong>Group Sequential Testing (GST)</strong> with OBF gives higher
                statistical power at a fixed maximum sample size <MathFormula tex="N_{\max}" />, but requires committing
                to <MathFormula tex="N_{\max}" /> upfront. <strong>Mixture SPRT (mSPRT)</strong> powers modern SaaS
                experimentation platforms (like Optimizely/Statsig) because stakeholders can peek continuously and extend
                traffic indefinitely without invalidating <MathFormula tex="p_t^{\text{AV}}" />.
              </p>
              <Callout kind="invariant" title="Selecting the Mixing Scale τ in mSPRT">
                In mSPRT, <MathFormula tex="\tau" /> should match the typical magnitude of true treatment effects (e.g.,{' '}
                <MathFormula tex="\tau \approx \text{MDE}" />). Setting <MathFormula tex="\tau" /> too huge wastes power
                on unrealistic lifts; setting <MathFormula tex="\tau" /> too tiny delays early stopping on big wins.
              </Callout>
            </>
          ),
          terms: [
            'Group Sequential Testing (GST) & Alpha-Spending',
            "O'Brien–Fleming (OBF) Boundary",
            'Mixture Sequential Probability Ratio Test (mSPRT)',
          ],
          references: [
            {
              label: 'Sequential Tests of Statistical Hypotheses',
              authors: 'A. Wald',
              venue: 'The Annals of Mathematical Statistics, 16(2): 117–186',
              year: 1945,
              note: 'Original SPRT likelihood-ratio stopping framework.',
            },
            {
              label: 'Discrete Sequential Boundaries When Group Sizes Are Unequal',
              authors: 'K. K. G. Lan & D. L. DeMets',
              venue: 'Biometrika, 70(3): 659–663',
              year: 1983,
              note: 'Introduced continuous alpha-spending functions α*(t).',
            },
            {
              label: 'Always Valid Inference: Continuous Monitoring of A/B Tests',
              authors: 'R. Johari, P. Koomen, L. Pekelis & D. Walsh',
              venue: 'Operations Research, 70(3): 1806–1821',
              year: 2022,
              note: 'Derived mSPRT always-valid p-values and confidence sequences for industry A/B testing.',
            },
          ],
        },
        {
          id: 'production-ab-pitfalls-srm-simpson-interference',
          title: 'Production A/B Pitfalls: SRM, Simpson’s Paradox & Network Interference',
          subtitle:
            'Why real-world randomization breaks: Sample Ratio Mismatch (SRM), Simpson’s Paradox segment shifts, and Stable Unit Treatment Value Assumption (SUTVA) network spillover',
          tag: 'Internals · Production Pitfalls',
          fragments: 3,
          takeaway:
            'Even a p = 10⁻⁶ lift is worthless if Sample Ratio Mismatch (SRM χ² test p < 0.001) reveals broken randomization, Simpson’s Paradox reverses subgroup lifts, or network interference violates SUTVA.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Sample Ratio Mismatch (SRM)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Expected <MathFormula tex="50/50" /> split yields <MathFormula tex="52/48" /> logged users. Run a
                    Chi-squared goodness-of-fit check:{' '}
                    <MathFormula tex="\chi^2 = \sum_{k \in \{A,B\}} \frac{(O_k - E_k)^2}{E_k}" /> (
                    <MathFormula tex="\text{df}=1" />). If <MathFormula tex="p_{\text{SRM}} &lt; 0.001" />,{' '}
                    <strong>halt and discard results</strong>! Root causes: Treatment redirect timeouts dropping slow
                    clients, asymmetric bot filtering, or missing trigger telemetry.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Simpson’s Paradox
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Treatment B beats Control A on <strong>both</strong> Mobile (<MathFormula tex="+2\%" />) and
                    Desktop (<MathFormula tex="+2\%" />), yet pooled aggregate B looks <em>worse</em> than A! Cause:
                    unequal traffic weights across days/segments (e.g., B ramped up on low-converting Mobile weekend
                    traffic). Fix: keep ramp ratios fixed and stratify analysis by pre-assignment segments.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Network Interference (SUTVA)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    The Stable Unit Treatment Value Assumption (SUTVA) assumes user <MathFormula tex="i" />’s outcome
                    depends only on <MathFormula tex="i" />’s assignment. In marketplaces, ride-sharing, or social feeds,
                    treating <MathFormula tex="i" /> cannibalizes shared inventory from Control user{' '}
                    <MathFormula tex="j" /> (inflating apparent lift 2×). Fix: <strong>Cluster Randomization</strong>{' '}
                    or <strong>Switchbacks</strong>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Among practitioners at Microsoft, Booking.com, and Netflix, an automated{' '}
                <strong>Sample Ratio Mismatch (SRM)</strong> detector is treated as the #1 integrity gate: roughly 6% of
                online experiments exhibit SRM due to telemetry/caching/redirect bugs, and virtually every SRM produces
                bogus "statistically significant" metric lifts!
              </p>
              <Callout kind="pitfall" title="Classic Ramp-Up Trap Producing Simpson’s Paradox">
                Never ramp Treatment from 10% → 50% mid-week and pool Monday + Friday raw counts! When baseline
                conversion differs across days, pooling mixes apples and oranges unless you analyze per-period strata or
                drop pre-ramp data.
              </Callout>
            </>
          ),
          terms: [
            'Sample Ratio Mismatch (SRM)',
            "Simpson's Paradox",
            'Network Interference (SUTVA Violation)',
          ],
          references: [
            {
              label: 'Diagnosing Sample Ratio Mismatch in Online Controlled Experiments: A Taxonomy and Rules of Thumb for Practitioners',
              authors: 'A. Fabijan, J. Gupchup, S. Gupta, J. Omhover, W. Qin, L. Vermeer & P. Dmitriev',
              venue: 'ACM KDD, pp. 2156–2164',
              year: 2019,
              note: 'Catalogs real-world SRM bugs and automated χ² diagnostics.',
            },
            {
              label: 'Graph Cluster Randomization: Network Exposure to Multiple Universes',
              authors: 'J. Ugander, B. Karrer, L. Backstrom & J. Kleinberg',
              venue: 'ACM KDD, pp. 329–337',
              year: 2013,
              note: 'Mitigating SUTVA network spillover via graph clustering.',
            },
          ],
        },
        {
          id: 'python-sequential-and-srm-audit',
          title: 'Executable Audit: Simulating Peeking Inflation, mSPRT & SRM in Python',
          subtitle:
            'Reproducing the 25% peeking trap, always-valid mSPRT martingale control, and Chi-squared SRM gating in 26 lines',
          tag: 'Internals · Python Audit',
          fragments: 0,
          takeaway:
            'A compact Monte Carlo script proves that 20-look peeking under H₀ hits ~25% false positives, mSPRT holds ≤ 5%, and SRM χ² catches a 52/48 split with p ≈ 1.5×10⁻⁸.',
          visual: (
            <CodeWalkthrough
              title="ab_sequential_and_srm_audit.py"
              language="python"
              code={`import math, random

def msprt_lambda(z, s2, tau2=0.015**2):
    return math.sqrt(s2 / (s2 + tau2)) * math.exp((tau2 * z * z) / (2.0 * (s2 + tau2)))

random.seed(42)
trials, looks, step_n = 4000, 20, 500
naive_fp, msprt_fp = 0, 0
for _ in range(trials):
    sum_diff = 0.0
    hit_naive, hit_msprt = False, False
    for k in range(1, looks + 1):
        # Null delta = 0, paired difference std = sqrt(0.18)
        sum_diff += sum(random.gauss(0.0, math.sqrt(0.18)) for _ in range(step_n))
        n = k * step_n
        s2 = 0.18 / n
        z = (sum_diff / n) / math.sqrt(s2)
        if abs(z) >= 1.96: hit_naive = True
        if msprt_lambda(z, s2) >= 20.0: hit_msprt = True  # 1 / alpha = 20
    naive_fp += hit_naive
    msprt_fp += hit_msprt

print(f"Naive 20-look FPR: {naive_fp/trials:.3f} | mSPRT FPR: {msprt_fp/trials:.3f}")
# Sample Ratio Mismatch (SRM) Chi-squared check for 50/50 split (10400 vs 9600)
chi2 = ((10400 - 10000)**2 / 10000) + ((9600 - 10000)**2 / 10000)
p_srm = math.erfc(math.sqrt(chi2 / 2.0))
print(f"SRM chi2={chi2:.1f}, p_srm={p_srm:.2e}")`}
              steps={[
                {
                  title: '1. Define Exact Mixture SPRT Likelihood Ratio',
                  lines: [3, 4],
                  tag: 'Martingale Engine',
                  explanation:
                    'Computes Λ_n^mix under Gaussian mixing prior τ = 0.015. Crossing Λ_n ≥ 1/α = 20 triggers an always-valid rejection.',
                },
                {
                  title: '2. Simulate 20 Interim Peeks Under H₀',
                  lines: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
                  tag: 'Optional Stopping',
                  explanation:
                    'Accumulates 500 paired observations per look up to n = 10,000 and tracks whether either |Z| ≥ 1.96 or Λ_n ≥ 20 fires at any look.',
                },
                {
                  title: '3. Compare Empirical False-Positive Rates',
                  lines: [22],
                  tag: 'Type I Audit',
                  explanation:
                    'Naive 20-look peeking surges to ~0.254 false positives (>5× nominal 0.05), whereas mSPRT holds strictly below 0.05 (~0.025).',
                },
                {
                  title: '4. Exact Chi-Squared SRM Gate',
                  lines: [24, 25, 26],
                  tag: 'Integrity Check',
                  explanation:
                    'Using erfc(√(χ²/2)) for df = 1 gives exact two-sided p_SRM = 1.54e-8 for (10,400 vs. 9,600) — halting analysis before reading metrics.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the two parts of <code>ab_sequential_and_srm_audit.py</code> side by side: lines 9–20 simulate
                4,000 A/A tests (zero true lift) where an impatient team peeks 20 times. Checking{' '}
                <code>abs(z) &gt;= 1.96</code> at every look fires falsely ~25.4% of the time (more than 5× the promised
                5%!), whereas checking <code>msprt_lambda(z, s2) &gt;= 20.0</code> holds false alarms well under 5%
                (~2.5%) because <MathFormula tex="\Lambda_n^{\text{mix}}" /> is a valid nonnegative martingale!
              </p>
              <p>
                Lines 24–26 then show a zero-dependency <strong>Sample Ratio Mismatch (SRM)</strong> integrity check:
                <code>math.erfc(math.sqrt(chi2 / 2.0))</code> computes the exact <MathFormula tex="\text{df}=1" />{' '}
                Chi-squared survival p-value without SciPy. On a 52/48 split (10,400 vs. 9,600 users),{' '}
                <MathFormula tex="\chi^2 = 32.0" /> yields <MathFormula tex="p_{\text{SRM}} = 1.54 \times 10^{-8}" />,
                immediately halting the experiment before anyone reads misleading lift metrics.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lab-sota-and-ab-check',
      number: '8.2.3',
      title: 'Interactive Sequential Lab, SOTA Experimentation & Diagnostic Check',
      depth: 'sota',
      summary:
        'Explore peeking inflation, mSPRT martingale bounds, O’Brien–Fleming (OBF) alpha-spending, and Sample Ratio Mismatch (SRM) in AbSequentialTestingLab, review State-of-the-Art (SOTA) confidence sequences and switchback designs, and complete the chapter synthesis check.',
      prerequisites: [
        'Section 8.2.1 (Multiple Comparisons)',
        'Section 8.2.2 (Sequential Testing & A/B Pitfalls)',
      ],
      terms: [
        'Time-Uniform Confidence Sequences',
        'Switchback Experiments',
        'Contextual Multi-Armed Bandits',
      ],
      slides: [
        {
          id: 'ab-sequential-testing-lab-slide',
          title: 'Interactive Lab: Peeking Inflation, Alpha-Spending, mSPRT & SRM',
          subtitle:
            'Predict–Observe–Explain (POE) across 4 regimes: Null Peeking, mSPRT Always-Valid Control, O’Brien–Fleming (OBF) True Lift, and Sample Ratio Mismatch (SRM)',
          tag: 'SOTA · Interactive POE Lab',
          fragments: 0,
          takeaway:
            'Fixed ±1.96 peeking inflates false positives >5× under H₀; mSPRT and OBF restore Type I error control by raising early critical boundaries; SRM χ² catches broken randomization before metrics mislead.',
          visual: <AbSequentialTestingLab />,
          notes: (
            <>
              <p>
                Step through all four presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 (Null Peeking):</strong> Watch a harmless A/A fluctuation spike to{' '}
                  <MathFormula tex="Z_7 = +2.14" /> (<MathFormula tex="p = 0.032" />), luring a peeking team into a
                  false win before fading to <MathFormula tex="Z_{20} = +0.72" />.
                </li>
                <li>
                  <strong>Preset 2 (mSPRT Always-Valid):</strong> On the exact same trajectory, mSPRT sets{' '}
                  <MathFormula tex="|Z| \ge 3.07" /> at Look 7, blocking the false alarm via Ville’s martingale inequality.
                </li>
                <li>
                  <strong>Preset 3 (OBF True Lift +1.2%):</strong> O’Brien–Fleming rejects noisy early looks, then
                  cleanly captures the true lift at Look 11 (<MathFormula tex="Z_{11} = +2.98" />), saving 45% runtime.
                </li>
                <li>
                  <strong>Preset 4 (SRM Skew 52/48%):</strong> Despite an apparent{' '}
                  <MathFormula tex="p = 0.008" /> lift, <MathFormula tex="\chi^2 = 32.0" /> (
                  <MathFormula tex="p = 1.54 \times 10^{-8}" />) proves randomization failed—abort!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-always-valid-switchbacks-bandits',
          title: 'State of the Art (SOTA): Confidence Sequences, Switchbacks & Bandits',
          subtitle:
            'Modern State-of-the-Art (SOTA) experimentation: nonparametric supermartingale Confidence Sequences, Switchback temporal randomization, and Contextual Bandits',
          tag: 'SOTA · Modern Experimentation',
          fragments: 3,
          takeaway:
            'Modern experimentation combines nonparametric Confidence Sequences (no Gaussian assumption), Switchback / Cluster designs (defeating marketplace interference), and Contextual Bandits (minimizing regret on Key Performance Indicators).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Time-Uniform Confidence Sequences</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Howard et al. (2021) replace parametric Gaussian mSPRT with nonparametric{' '}
                    <strong>sub-Gaussian / empirical-Bernstein supermartingales</strong>, producing Confidence Intervals{' '}
                    <MathFormula tex="\text{CI}_t" /> whose width shrinks as{' '}
                    <MathFormula tex="O(\sqrt{(\ln\ln t + \ln(1/\alpha))/t})" />—matching the Law of the Iterated
                    Logarithm up to constants!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Switchback &amp; Ego-Cluster Designs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When ride-sharing dispatch or ad auctions violate SUTVA via global supply competition,{' '}
                    <strong>Switchback Experiments</strong> randomize entire geographic markets across time blocks (with
                    burn-in windows for carryover effects) to measure true equilibrium lift.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Contextual Bandits vs. Fixed A/B
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When opportunity cost is high (headlines, promos), Thompson Sampling &amp; Upper Confidence Bound
                    (UCB) bandits shift traffic dynamically toward winners to optimize cumulative Key Performance
                    Indicators (KPIs)—trading uniform post-hoc inference power for lower regret.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the philosophical divide between <strong>A/B Testing</strong> (statistical inference: learning an
                unbiased ATE with narrow Confidence Intervals for long-term product strategy) and{' '}
                <strong>Multi-Armed Bandits</strong> (regret minimization: maximizing immediate clicks/revenue while
                adapting allocations). Adaptive bandit logs require Inverse Propensity Scoring (IPS) or Doubly Robust
                estimators if you want unbiased inference afterward!
              </p>
              <Callout kind="research" title="Nonparametric Betting &amp; Always-Valid Inference (2021–2026)">
                Waudby-Smith &amp; Ramdas (2024) extend martingale confidence sequences via{' '}
                <em>hedged capital betting</em>, achieving exact non-asymptotic coverage for bounded metrics without
                needing known variance <MathFormula tex="\sigma^2" /> or normality!
              </Callout>
            </>
          ),
          terms: [
            'Time-Uniform Confidence Sequences',
            'Switchback Experiments',
            'Contextual Multi-Armed Bandits',
          ],
          references: [
            {
              label: 'Time-Uniform, Nonparametric, Nonasymptotic Confidence Sequences',
              authors: 'S. R. Howard, A. Ramdas, J. McAuliffe & J. Sekhon',
              venue: 'The Annals of Statistics, 49(2): 1055–1080',
              year: 2021,
              note: 'Supermartingale confidence sequences achieving LIL-optimal O(√(ln ln t / t)) width.',
            },
            {
              label: 'Design and Analysis of Switchback Experiments',
              authors: 'I. Bojinov, D. Simchi-Levi & J. Zhao',
              venue: 'Management Science, 69(7): 3759–3777',
              year: 2023,
              note: 'Optimal block lengths and carryover inference for marketplace switchbacks.',
            },
          ],
        },
        {
          id: 'check-sequential-ab-pitfalls',
          title: 'Diagnostic Check: Sequential Inference & Production A/B Failures',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Always run an SRM χ² gate before reading lift metrics; use mSPRT or alpha-spending for interim peeking; switch to cluster/switchback randomization when SUTVA marketplace spillover exists.',
          visual: (
            <CheckQuestion
              scenario="A ride-sharing pricing team runs a 50/50 user-randomized A/B test on surge discounts. After 3 days, the dashboard shows Treatment B has +8.4% more completed rides (p = 0.002), while logged user counts are n_A = 50,120 (Control) and n_B = 47,890 (Treatment). Meanwhile, drivers in the same city accept rides from both A and B riders."
              prompt="What is the primary diagnostic conclusion about this experiment?"
              options={[
                {
                  id: 'a',
                  label: 'Ship Treatment B immediately because p = 0.002 is well below both fixed 0.05 and Bonferroni 0.01',
                  detail: 'A p-value of 0.002 guarantees the lift is real and unbiased.',
                },
                {
                  id: 'b',
                  label: 'Apply Benjamini–Hochberg (BH) across the 3 days to adjust for peeking, then extrapolate the +8.4% lift city-wide',
                  detail: 'BH corrects sequential daily looks and removes shared driver pool bias.',
                },
                {
                  id: 'c',
                  label: 'Abort and reject the +8.4% readout: both Sample Ratio Mismatch (SRM χ² ≈ 50.7, p ≪ 0.001) and SUTVA driver-pool interference invalidate user-level inference',
                  detail: 'Broken 50/50 split signals selection/logging bias, and shared drivers cannibalize Control riders (requiring a Switchback design).',
                },
                {
                  id: 'd',
                  label: 'Switch from MLE to MAP estimation with a Laplace prior to shrink the 2,230-user imbalance back to 50/50',
                  detail: 'Regularization fixes traffic allocation skew in post-processing.',
                },
              ]}
              correctId="c"
              explanation="First, expected counts are 49,005 each, giving SRM χ² = (1115²/49005)·2 ≈ 50.7 (p ≈ 10⁻¹² ≪ 0.001) — proving broken assignment/telemetry! Second, even without SRM, user-level randomization in a two-sided marketplace violates SUTVA: subsidized Treatment riders grab shared drivers away from Control riders, inflating apparent lift. A Switchback (or geo-cluster) design is required after fixing the SRM root cause."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 8! Across Chapters 1–8 you progressed from combinatorics and
                Kolmogorov axioms, Bayes’ theorem, heavy-tail distributions and CLT, exponential concentration bounds
                (Chernoff/Hoeffding), Markov chains &amp; queueing theory, martingales, renewal theory &amp; continuous
                processes, and parametric estimation theory &amp; GLMs, all the way to MLE/MAP, FDR, always-valid
                sequential testing, and trustworthy production experimentation. Next in Chapter 9, we turn to{' '}
                <strong>Bayesian Updating, MCMC, Bootstrap &amp; Regression Diagnostics</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
