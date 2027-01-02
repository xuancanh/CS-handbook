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
import { BayesPosteriorLab } from './labs/BayesPosteriorLab';

function BayesInversionSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bayes Theorem inverts the generative direction from hidden state H to evidence E, updating Prior Odds by the Likelihood Ratio to yield Posterior Odds"
    >
      <defs>
        <marker id="bayes-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bayes-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Joint Symmetry -> Bayes Formula */}
      <rect x="14" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Inverting P(E | H) → P(H | E) via Joint Symmetry
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Two expansions of the exact same intersection P(H ∩ E)
      </text>

      <rect x="30" y="62" width="164" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="112" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Forward (Generative)
      </text>
      <text x="112" y="102" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        P(H) · P(E | H)
      </text>

      <text x="208" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        =
      </text>

      <rect x="222" y="62" width="164" height="52" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="304" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Inverse (Inference)
      </text>
      <text x="304" y="102" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        P(E) · P(H | E)
      </text>

      <rect x="30" y="128" width="356" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="208" y="149" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(H | E) = P(E | H) · P(H) / P(E)
      </text>
      <text x="208" y="167" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Posterior = (Likelihood × Prior) / Marginal Evidence P(E)
      </text>

      {/* Right: Odds Pipeline */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Odds Form: Denominator P(E) Cancels Out!
      </text>
      <text x="434" y="48" fontSize="9.6" fill="var(--text-muted)">
        Compare competing hypotheses H vs. ¬H directly by ratio
      </text>

      <rect x="434" y="68" width="102" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="485" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Prior Odds
      </text>
      <text x="485" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        P(H) / P(¬H)
      </text>

      <line x1="536" y1="96" x2="554" y2="96" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bayes-arr-acc)" />

      <rect x="558" y="68" width="112" height="56" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="614" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Likelihood Ratio
      </text>
      <text x="614" y="108" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        P(E|H)/P(E|¬H)
      </text>

      <line x1="670" y1="96" x2="688" y2="96" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bayes-arr-ok)" />

      <rect x="692" y="68" width="98" height="56" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="741" y="90" textAnchor="middle" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Post. Odds
      </text>
      <text x="741" y="108" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        P(H|E)/P(¬H|E)
      </text>

      <rect x="434" y="138" width="356" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="162" textAnchor="middle" fontSize="8.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sequential updates multiply LRs (or add log-LRs)!
      </text>
    </svg>
  );
}

function BaseRateNaturalFreqSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Natural frequencies out of 100,000 requests at 0.1% prevalence with 99% TPR and 1% FPR yielding 99 True Positives versus 999 False Positives"
    >
      <defs>
        <marker id="br-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        Natural Frequencies Out of 100,000 Requests (Base Rate = 0.1%, TPR = 99%, FPR = 1%)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        True Positive Rate (TPR = 99%) and False Positive Rate (FPR = 1%) look great—until 99,900 benign events generate 999 false alarms
      </text>

      {/* Root Population */}
      <rect x="30" y="84" width="136" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="98" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        100,000
      </text>
      <text x="98" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Total Requests
      </text>

      {/* Split Arrows */}
      <line x1="166" y1="102" x2="212" y2="82" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#br-arr)" />
      <line x1="166" y1="128" x2="212" y2="148" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#br-arr)" />

      {/* Compromise Branch */}
      <rect x="218" y="60" width="166" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="301" y="81" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        100 Attacks (0.1%)
      </text>
      <text x="301" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TPR = 99% fire alert
      </text>

      {/* Benign Branch */}
      <rect x="218" y="124" width="166" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="301" y="145" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        99,900 Benign (99.9%)
      </text>
      <text x="301" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FPR = 1% false alert
      </text>

      {/* Alert Outcome Boxes */}
      <line x1="384" y1="84" x2="424" y2="84" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#br-arr)" />
      <line x1="384" y1="148" x2="424" y2="148" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#br-arr)" />

      <rect x="430" y="60" width="154" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="507" y="81" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        99 True Positives
      </text>
      <text x="507" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (1 missed attack)
      </text>

      <rect x="430" y="124" width="154" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="507" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        999 False Positives
      </text>
      <text x="507" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (98,901 quiet benign)
      </text>

      {/* PPV Verdict Box */}
      <rect x="602" y="60" width="188" height="112" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="696" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Positive Predictive Value
      </text>
      <text x="696" y="108" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        99 / 1,098 = 9.02%
      </text>
      <text x="696" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1,098 total alerts fired
      </text>
      <text x="696" y="152" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        90.98% are false alarms!
      </text>
    </svg>
  );
}

function RandomVariableExpectationSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Random variable X mapping sample outcomes to real numbers, producing a Probability Mass Function whose weighted balance point is Expectation E[X]"
    >
      <defs>
        <marker id="rv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Mapping Omega -> R */}
      <rect x="14" y="10" width="380" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Random Variable X : Ω → ℝ (A Function!)
      </text>
      <text x="30" y="48" fontSize="8.8" fill="var(--text-muted)">
        X = cache misses in 2 independent requests (miss p = 0.25)
      </text>

      {[
        { omega: '(Hit, Hit)', prob: '0.5625', xVal: 'X = 0', y: 66, tone: 'var(--ok)' },
        { omega: '(Hit, Miss)', prob: '0.1875', xVal: 'X = 1', y: 98, tone: 'var(--accent)' },
        { omega: '(Miss, Hit)', prob: '0.1875', xVal: 'X = 1', y: 130, tone: 'var(--accent)' },
        { omega: '(Miss, Miss)', prob: '0.0625', xVal: 'X = 2', y: 162, tone: 'var(--danger)' },
      ].map((r) => (
        <g key={r.omega}>
          <rect x="30" y={r.y} width="166" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="40" y={r.y + 16} fontSize="9.6" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.omega}
          </text>
          <text x="186" y={r.y + 16} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {r.prob}
          </text>
          <line x1="202" y1={r.y + 12} x2="254" y2={r.y + 12} stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#rv-arr)" />
          <rect x="262" y={r.y} width="114" height="24" rx="5" fill="var(--bg-subtle)" stroke={r.tone} />
          <text x="319" y={r.y + 16} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
            {r.xVal}
          </text>
        </g>
      ))}

      {/* Right: PMF & Center of Mass */}
      <rect x="408" y="10" width="398" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="424" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Probability Mass Function (PMF) &amp; Fulcrum E[X]
      </text>
      <text x="424" y="48" fontSize="9.0" fill="var(--text-muted)">
        Expectation E[X] = ∑ x · p_X(x) is the center of gravity
      </text>

      {/* Number line */}
      <line x1="448" y1="146" x2="770" y2="146" stroke="var(--border-strong)" strokeWidth="2" />

      {/* Bars at x=0, 1, 2 */}
      <rect x="478" y="68" width="44" height="78" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="500" y="62" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.5625
      </text>
      <text x="500" y="162" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0
      </text>

      <rect x="588" y="94" width="44" height="52" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="610" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        0.3750
      </text>
      <text x="610" y="162" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1
      </text>

      <rect x="698" y="135" width="44" height="11" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="720" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.0625
      </text>
      <text x="720" y="162" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2
      </text>

      {/* Fulcrum Triangle at x = 0.50 (midpoint between x=0 at 500 and x=1 at 610 -> 555) */}
      <polygon points="555,148 545,166 565,166" fill="var(--warn)" />
      <text x="607" y="184" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        E[X] = 0(0.5625) + 1(0.375) + 2(0.0625) = 0.50
      </text>
    </svg>
  );
}

function IndicatorDecompositionSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Indicator variable decomposition for dependent systems: random permutation fixed points sum to 1, and hash table pairwise collisions sum to m choose 2 over B"
    >
      {/* Left: Hat-Check / Permutation Fixed Points */}
      <rect x="14" y="10" width="386" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Random Permutation Fixed Points (Hat-Check)
      </text>
      <text x="30" y="48" fontSize="8.9" fill="var(--text-muted)">
        Shuffle n items; let Iᵢ = 1 if item i lands in slot i (dependent!)
      </text>

      {[
        { slot: 'Slot 1', got: 'Item 3', hit: false, x: 34 },
        { slot: 'Slot 2', got: 'Item 2 ✓', hit: true, x: 122 },
        { slot: 'Slot 3', got: 'Item 1', hit: false, x: 210 },
        { slot: 'Slot 4', got: 'Item 4 ✓', hit: true, x: 298 },
      ].map((c) => (
        <g key={c.slot}>
          <rect
            x={c.x}
            y="64"
            width="80"
            height="58"
            rx="7"
            fill={c.hit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={c.hit ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={c.hit ? 1.7 : 1.2}
          />
          <text x={c.x + 40} y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {c.slot}
          </text>
          <text x={c.x + 40} y="101" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={c.hit ? 'var(--ok)' : 'var(--text)'}>
            {c.got}
          </text>
          <text x={c.x + 40} y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            I = {c.hit ? '1' : '0'}
          </text>
        </g>
      ))}

      <rect x="30" y="136" width="354" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="207" y="156" textAnchor="middle" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        E[Iᵢ] = 1/n  ⇒  E[∑ Iᵢ] = n · (1/n) = 1
      </text>
      <text x="207" y="174" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Always 1 fixed point on average—for n = 5 or n = 5,000,000!
      </text>

      {/* Right: Hash Table Collisions */}
      <rect x="420" y="10" width="386" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Hash Table Collisions (m Keys → B Buckets)
      </text>
      <text x="436" y="48" fontSize="8.8" fill="var(--text-muted)">
        Let I_&#123;i,j&#125; = 1 if h(kᵢ)=h(kⱼ); pairs share keys (coupled!)
      </text>

      <rect x="436" y="64" width="354" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="85" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Total pairs: C(m, 2) = m(m − 1) / 2
      </text>
      <text x="613" y="106" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        Each pair collides with E[I_&#123;i,j&#125;] = 1 / B
      </text>

      <rect x="436" y="136" width="354" height="50" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="156" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        E[Collisions] = ∑ E[I_&#123;i,j&#125;] = m(m − 1) / (2B)
      </text>
      <text x="613" y="174" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Zero joint-distribution math needed—Birthday Paradox at m ≈ √(2B)!
      </text>
    </svg>
  );
}

export const bayesTheoremAndExpectationTopic: Topic = {
  id: 'bayes-theorem-and-expectation',
  number: '2.2',
  title: 'Bayes’ Theorem, Base-Rate Fallacy & Linearity of Expectation',
  summary:
    'Invert conditional probabilities with Bayes’ Theorem and Odds Ratios, diagnose the Base-Rate Fallacy in Intrusion Detection Systems (IDS) and spam filters, prove Linearity of Expectation for dependent variables, and explore BayesPosteriorLab.',
  status: 'ready',
  sections: [
    {
      id: 'bayes-theorem-and-base-rate-fallacy',
      number: '2.2.1',
      title: 'Bayes’ Theorem & The Base-Rate Fallacy in Security Alerts',
      depth: 'mechanism',
      summary:
        'Derive Bayes’ Theorem in probability and Odds-Ratio forms, expose why high-sensitivity detectors produce mostly false alarms on rare events, and implement numerically stable log-odds spam filtering.',
      prerequisites: ['Section 2.1.2 (Law of Total Probability)'],
      terms: [
        'Bayes’ Theorem',
        'Prior, Likelihood & Posterior',
        'Base-Rate Fallacy',
        'Positive Predictive Value (PPV)',
        'Likelihood Ratio & Log-Odds',
      ],
      slides: [
        {
          id: 'bayes-theorem-derivation',
          title: 'Bayes’ Theorem: Inverting Cause and Effect',
          subtitle:
            'Updating a prior belief P(H) with observed evidence E in probability form and Odds-Ratio form',
          tag: 'Mechanism · Bayesian Inversion',
          takeaway:
            'Bayes’ Theorem P(H | E) = P(E | H) P(H) / P(E) turns forward generative rates into inverse diagnostic beliefs, or equivalently multiplies Prior Odds by the Likelihood Ratio.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BayesInversionSvg />
              <Derivation
                title="Derivation of Bayes’ Theorem (Probability Form & Odds Form)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Step 1 — Expand Joint Probability P(H ∩ E) Both Ways',
                    tex: 'P(E)\\,P(H \\mid E) = P(H \\cap E) = P(H)\\,P(E \\mid H)',
                    note: 'Both expressions equal P(H ∩ E) directly from the definition of conditional probability.',
                  },
                  {
                    label: 'Step 2 — Divide by P(E) and Expand via Law of Total Probability (LOTP)',
                    tex: 'P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{P(E)} = \\frac{P(E \\mid H)\\,P(H)}{P(E \\mid H)\\,P(H) + P(E \\mid \\neg H)\\,P(\\neg H)}',
                    note: 'When P(E) > 0, the Law of Total Probability (LOTP) computes the normalizing denominator P(E).',
                  },
                  {
                    label: 'Step 3 — Divide H by ¬H to Obtain Bayes’ Odds Rule',
                    tex: '\\frac{P(H \\mid E)}{P(\\neg H \\mid E)} = \\frac{P(H)}{P(\\neg H)} \\cdot \\frac{P(E \\mid H)}{P(E \\mid \\neg H)} \\iff \\text{Post. Odds} = \\text{Prior Odds} \\times \\text{LR}',
                    note: 'The denominator P(E) cancels identically! Likelihood Ratio LR = P(E | H) / P(E | ¬H) measures the exact diagnostic strength of evidence E.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why the <strong>Odds Form</strong> is often far faster for mental sanity checks than the raw
                fraction: if a rare attack has Prior Odds <MathFormula tex="1 : 999" /> and an alert has True Positive
                Rate (TPR) <MathFormula tex="99\%" /> and False Positive Rate (FPR) <MathFormula tex="1\%" />, its
                Likelihood Ratio is <MathFormula tex="0.99 / 0.01 = 99" />. Multiplying immediately gives Posterior Odds{' '}
                <MathFormula tex="99 : 999 \approx 1 : 10.1" />, or about <MathFormula tex="9\%" />!
              </p>
              <Callout kind="invariant" title="Conditioning Never Ignores the Prior">
                Even an extraordinarily accurate test with Likelihood Ratio <MathFormula tex="99" /> only shifts the
                posterior by <MathFormula tex="99\times" /> relative to the prior odds—so if the prior odds start at{' '}
                <MathFormula tex="1 : 10{,}000" />, a positive signal still leaves the true event at less than{' '}
                <MathFormula tex="1\%" /> posterior probability!
              </Callout>
            </>
          ),
          terms: ['Bayes’ Theorem', 'Prior, Likelihood & Posterior', 'Likelihood Ratio & Log-Odds'],
          references: [
            {
              label: 'An Essay towards solving a Problem in the Doctrine of Chances',
              authors: 'Bayes, T. & Price, R.',
              venue: 'Philosophical Transactions of the Royal Society of London, 53, pp. 370–418',
              year: 1763,
            },
            {
              label: 'Introduction to Probability (2nd ed.) — Section 2.4',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'Chapman & Hall/CRC',
              year: 2019,
            },
          ],
        },
        {
          id: 'base-rate-fallacy-security-alerts',
          title: 'The Base-Rate Fallacy in Intrusion Detection Systems (IDS)',
          subtitle:
            'Why a "99% accurate" anomaly detector overwhelms security analysts with 91% false alarms when attacks are rare',
          tag: 'Mechanism · Security & Anomaly Triage',
          takeaway:
            'In low-prevalence regimes (like 0.1% network intrusions), False Positives (FP) from the huge benign majority dwarf True Positives (TP), crushing Positive Predictive Value (PPV).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BaseRateNaturalFreqSvg />
              <MetricChart
                title="Same Detector (TPR = 99%, FPR = 1%, LR = 99) Across Varying Base Rates P(Attack)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Base Rate = 0.01%',
                    sublabel: '1 in 10,000 requests',
                    value: 0.98,
                    displayValue: 'PPV = 0.98%',
                    tone: 'danger',
                  },
                  {
                    label: 'Base Rate = 0.10%',
                    sublabel: '1 in 1,000 requests',
                    value: 9.02,
                    displayValue: 'PPV = 9.02%',
                    tone: 'danger',
                  },
                  {
                    label: 'Base Rate = 1.00%',
                    sublabel: '1 in 100 requests',
                    value: 50.0,
                    displayValue: 'PPV = 50.0%',
                    tone: 'warn',
                  },
                  {
                    label: 'Base Rate = 10.0%',
                    sublabel: '1 in 10 requests',
                    value: 91.67,
                    displayValue: 'PPV = 91.7%',
                    tone: 'ok',
                  },
                  {
                    label: 'Base Rate = 50.0%',
                    sublabel: 'Balanced benchmark',
                    value: 99.0,
                    displayValue: 'PPV = 99.0%',
                    tone: 'accent',
                  },
                ]}
                footnote="Positive Predictive Value (PPV) = P(Attack | Alert) = TP / (TP + FP). Notice how a detector scoring 99% on a balanced 50/50 benchmark drops to 9.0% precision in production traffic."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Stefan Axelsson (ACM TISSEC 2000) famously identified the <strong>Base-Rate Fallacy</strong> as the
                central bottleneck of anomaly-based Intrusion Detection Systems (IDS): even if an algorithm achieves a
                seemingly tiny <MathFormula tex="\text{FPR} = 0.1\%" /> across 10 million daily HTTP requests, that
                still fires <MathFormula tex="10{,}000" /> false alarms per day! Unless the true attack count is
                comparable, human analysts suffer alert fatigue and ignore real compromises.
              </p>
              <Callout kind="production" title="How Production Systems Beat the Base-Rate Bottleneck">
                To push PPV above <MathFormula tex="90\%" /> when the base rate is <MathFormula tex="10^{-4}" />, a
                single detector cannot rely on <MathFormula tex="\text{FPR} = 1\%" />. Real pipelines either (1) lower
                FPR below <MathFormula tex="10^{-5}" /> for single-shot signatures, or (2) fuse multiple conditionally
                independent signals (host syscall + network flow + identity anomaly) so Likelihood Ratios multiply!
              </Callout>
            </>
          ),
          terms: ['Base-Rate Fallacy', 'Positive Predictive Value (PPV)'],
          references: [
            {
              label: 'The Base-Rate Fallacy and the Difficulty of Intrusion Detection',
              authors: 'Axelsson, S.',
              venue: 'ACM Transactions on Information and System Security (TISSEC), 3(3), pp. 186–205',
              year: 2000,
            },
          ],
        },
        {
          id: 'naive-bayes-spam-filter-log-odds',
          title: 'Sequential Bayesian Spam Filtering via Log-Odds & Laplace Smoothing',
          subtitle:
            'Turning Paul Graham / Sahami token likelihoods into numerically stable additive scores',
          tag: 'Mechanism · Production Algorithm',
          takeaway:
            'Working in log-odds space turns sequential Bayesian multiplications into additions, preventing floating-point underflow while Laplace smoothing blocks zero-probability crashes.',
          visual: (
            <CodeWalkthrough
              title="Numerically Stable Log-Odds Naive Bayes Spam Classifier"
              filename="bayesian_spam_filter.py"
              language="python"
              code={`import math

def predict_spam_probability(tokens, p_spam, spam_counts, ham_counts,
                             total_spam, total_ham, alpha=1.0, vocab_size=10000):
    # 1. Start from log Prior Odds: log(P(Spam) / P(Ham))
    log_odds = math.log(p_spam / (1.0 - p_spam))

    # 2. Accumulate log Likelihood Ratio per observed token (Laplace smoothed)
    for tok in tokens:
        p_tok_spam = (spam_counts.get(tok, 0) + alpha) / (total_spam + alpha * vocab_size)
        p_tok_ham  = (ham_counts.get(tok, 0)  + alpha) / (total_ham  + alpha * vocab_size)
        log_odds += math.log(p_tok_spam / p_tok_ham)

    # 3. Convert log-odds back to posterior P(Spam | tokens) via sigmoid
    if log_odds >= 0:
        return 1.0 / (1.0 + math.exp(-log_odds))
    exp_lo = math.exp(log_odds)
    return exp_lo / (1.0 + exp_lo)`}
              steps={[
                {
                  title: '1. Initialize With Log Prior Odds',
                  lines: [5, 6],
                  tag: 'Prior Anchor',
                  explanation:
                    'Instead of multiplying tiny probabilities directly (which underflows 64-bit floating point after ~200 tokens), start at log(P(Spam) / P(Ham)). If P(Spam) = 0.2, initial log_odds = ln(0.25) ≈ -1.386.',
                },
                {
                  title: '2. Laplace Smoothing & Additive Log-Likelihood Ratios',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Zero-Count Guard',
                  explanation:
                    'Adding pseudo-count alpha > 0 prevents p_tok_spam = 0 or p_tok_ham = 0 from producing log(0) = -inf or ZeroDivisionError on a brand-new unseen word. Under conditional independence given class, token Likelihood Ratios multiply—so their logarithms simply add!',
                },
                {
                  title: '3. Numerically Safe Logistic Sigmoid Inversion',
                  lines: [14, 15, 16, 17, 18],
                  tag: 'Overflow-Free Sigmoid',
                  explanation:
                    'Since log_odds = ln(P(H|E) / (1 - P(H|E))), inverting gives sigmoid(log_odds) = 1 / (1 + e^(-log_odds)). Branching on the sign of log_odds guarantees exp() always receives a non-positive argument ≤ 0, avoiding float overflow!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the deep algebraic identity revealed by Line 15: the <strong>logistic sigmoid</strong>{' '}
                <MathFormula tex="\sigma(z) = \frac{1}{1 + e^{-z}}" /> is not an arbitrary neural-network activation—it
                is literally the inverse of the log-odds transformation{' '}
                <MathFormula tex="z = \ln\!\left(\frac{P(H \mid E)}{1 - P(H \mid E)}\right)" /> from Bayes’ Theorem!
              </p>
            </>
          ),
          terms: ['Likelihood Ratio & Log-Odds', 'Bayes’ Theorem'],
          references: [
            {
              label: 'A Bayesian Approach to Filtering Junk E-Mail',
              authors: 'Sahami, M., Dumais, S., Heckerman, D., & Horvitz, E.',
              venue: 'AAAI Workshop on Learning for Text Categorization, pp. 55–62',
              year: 1998,
            },
          ],
        },
      ],
    },
    {
      id: 'random-variables-linearity-of-expectation',
      number: '2.2.2',
      title: 'Random Variables, Indicator Tricks & Linearity of Expectation',
      depth: 'internals',
      summary:
        'Define discrete Random Variables and Probability Mass Functions (PMFs), prove Linearity of Expectation E[∑ Xᵢ] = ∑ E[Xᵢ] without any independence assumption, and solve classic dependent counting problems with Indicator Random Variables.',
      prerequisites: ['Section 2.1.1 (Probability Spaces)'],
      terms: [
        'Random Variable (X)',
        'Probability Mass Function (PMF)',
        'Expectation E[X]',
        'Linearity of Expectation',
        'Indicator Random Variable (I_A)',
      ],
      slides: [
        {
          id: 'random-variables-pmf-and-expectation',
          title: 'Random Variables, Probability Mass Functions (PMFs) & Expectation',
          subtitle:
            'Mapping abstract outcomes ω ∈ Ω to numbers X(ω) ∈ ℝ and locating the distribution’s center of mass E[X]',
          tag: 'Internals · Random Variables',
          fragments: 2,
          takeaway:
            'A Random Variable X is a deterministic function X : Ω → ℝ whose Expectation E[X] = ∑ x · p_X(x) balances its Probability Mass Function (PMF) like physical weights on a lever.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RandomVariableExpectationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Probability Mass Function (PMF)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For a discrete Random Variable <MathFormula tex="X" />, its Probability Mass Function (PMF) is{' '}
                      <MathFormula tex="p_X(x) = P(X = x) = P(\{\omega \in \Omega : X(\omega) = x\})" />, satisfying{' '}
                      <MathFormula tex="p_X(x) \ge 0" /> and <MathFormula tex="\sum_x p_X(x) = 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Expectation E[X] &amp; Indicator Bridge
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="E[X] = \sum_x x\,p_X(x) = \sum_{\omega \in \Omega} X(\omega)\,P(\{\omega\})" />.
                      Crucially, for any <strong>Indicator</strong> <MathFormula tex="I_A(\omega) \in \{0, 1\}" />,{' '}
                      <MathFormula tex="E[I_A] = 1\cdot P(A) + 0\cdot P(A^c) = P(A)" /> — the Fundamental Bridge!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that <MathFormula tex="E[X]" /> does not have to be a value <MathFormula tex="X" /> can ever
                actually output (e.g., <MathFormula tex="E[\text{misses}] = 0.50" /> even though misses are integers{' '}
                <MathFormula tex="0, 1, 2" />), and two very different distributions can share the exact same{' '}
                <MathFormula tex="E[X]" /> while differing drastically in spread (Variance, Chapter 3).
              </p>
            </>
          ),
          terms: ['Random Variable (X)', 'Probability Mass Function (PMF)', 'Expectation E[X]'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Sections 3.1 & 4.1',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'Chapman & Hall/CRC',
              year: 2019,
            },
          ],
        },
        {
          id: 'linearity-of-expectation-dependent',
          title: 'Linearity of Expectation: E[∑ Xᵢ] = ∑ E[Xᵢ] Even When Dependent!',
          subtitle:
            'Why sums of expectations split unconditionally—while products E[XY] and variances Var(X+Y) do NOT',
          tag: 'Internals · Superpower Theorem',
          takeaway:
            'Linearity of Expectation E[aX + bY] = aE[X] + bE[Y] holds for ALL jointly distributed variables regardless of dependence, because marginal probabilities sum out inside the double sum.',
          visual: (
            <Derivation
              title="Proof of Linearity of Expectation Without Independence"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Definition Over Joint Sample Space / Joint PMF',
                  tex: 'E[X + Y] = \\sum_{x} \\sum_{y} (x + y)\\, P(X = x,\\, Y = y)',
                  note: 'Here P(X = x, Y = y) can encode arbitrary positive, negative, or deterministic dependence between X and Y.',
                },
                {
                  label: 'Step 2 — Split Sum and Factor x and y Out of Inner Sums',
                  tex: '= \\sum_{x} x \\left(\\sum_{y} P(X = x,\\, Y = y)\\right) + \\sum_{y} y \\left(\\sum_{x} P(X = x,\\, Y = y)\\right)',
                  note: 'Finite (or absolutely convergent) sums rearrange freely—nothing here assumes P(X=x, Y=y) = P(X=x)P(Y=y)!',
                },
                {
                  label: 'Step 3 — Collapse Inner Sums to Marginals',
                  tex: '= \\sum_{x} x\\, P(X = x) + \\sum_{y} y\\, P(Y = y) = E[X] + E[Y]',
                  note: 'By induction, E[∑_{i=1}^n a_i X_i] = ∑_{i=1}^n a_i E[X_i] unconditionally for any dependent collection!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Where Independence IS Required vs. Not Required">
                <strong>Always holds (zero independence needed):</strong>{' '}
                <MathFormula tex="E[X + Y] = E[X] + E[Y]" />.{' '}
                <strong>Fails under dependence:</strong> <MathFormula tex="E[X \cdot Y] = E[X]\,E[Y]" /> (fails unless
                uncorrelated: e.g., if <MathFormula tex="Y = X \in \{0, 1\}" /> fair coin,{' '}
                <MathFormula tex="E[X^2] = 0.5 \neq (0.5)^2 = 0.25" />!), and{' '}
                <MathFormula tex="E[1/X] \neq 1/E[X]" /> in general.
              </Callout>
            </>
          ),
          terms: ['Linearity of Expectation'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed.) — Section 4.2',
              authors: 'Blitzstein, J. K. & Hwang, J.',
              venue: 'Chapman & Hall/CRC',
              year: 2019,
            },
          ],
        },
        {
          id: 'indicator-variables-hat-check-coupons',
          title: 'Indicator Variables in Algorithms: Permutations & Hash Collisions',
          subtitle:
            'Decomposing coupled global counts into sums of 0/1 indicators whose expectations add trivially',
          tag: 'Internals · Algorithmic Pattern',
          fragments: 2,
          takeaway:
            'Writing X = ∑ Iᵢ turns intractable dependent joint distributions (like permutation fixed points or hash-table collisions) into 1-line marginals E[X] = ∑ P(Eventᵢ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IndicatorDecompositionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Dependent Indicators Still Add!</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a random permutation of <MathFormula tex="n" /> items, knowing <MathFormula tex="n-1" /> items
                      matched forces the last item to match too (<MathFormula tex="I_n" /> is strongly dependent!). Yet{' '}
                      <MathFormula tex="E[\sum I_i] = \sum (1/n) = 1" /> bypasses the <MathFormula tex="n!" /> joint
                      table completely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Coupon Collector &amp; Randomized Quicksort
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Similarly, Randomized Quicksort sets <MathFormula tex="I_{i,j} = 1" /> iff rank-<MathFormula tex="i" />{' '}
                      and rank-<MathFormula tex="j" /> elements are compared (prob <MathFormula tex="\frac{2}{j-i+1}" />),
                      yielding <MathFormula tex="E[\text{comparisons}] = 2n \ln n + O(n)" /> in 4 lines despite deep
                      recursion-tree dependence!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the 3-step recipe for Indicator Variable decomposition in CS theory and systems analysis:
              </p>
              <ol>
                <li>
                  Express the target count <MathFormula tex="X" /> as a sum of binary indicators{' '}
                  <MathFormula tex="X = \sum_{k} I_k" />.
                </li>
                <li>
                  Apply <strong>Linearity of Expectation</strong> immediately:{' '}
                  <MathFormula tex="E[X] = \sum_k E[I_k]" /> (ignoring all correlations between{' '}
                  <MathFormula tex="I_k" />!).
                </li>
                <li>
                  Use the <strong>Fundamental Bridge</strong> <MathFormula tex="E[I_k] = P(\text{Event}_k)" /> to
                  evaluate each marginal probability independently.
                </li>
              </ol>
            </>
          ),
          terms: ['Indicator Random Variable (I_A)', 'Linearity of Expectation'],
          references: [
            {
              label: 'Probability and Computing (2nd ed.) — Sections 2.2–2.4',
              authors: 'Mitzenmacher, M. & Upfal, E.',
              venue: 'Cambridge University Press',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-linearity-dependent',
          title: 'Diagnostic Check: Linearity of Expectation Under Dependence',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'Even when pairwise collision indicators share keys and are not mutually independent, E[Collisions] = C(m, 2) / B holds identically by Linearity of Expectation.',
          visual: (
            <CheckQuestion
              scenario="An in-memory hash table maps m = 100 keys uniformly and pairwise independently into B = 200 buckets (so each pair of distinct keys lands in the same bucket with probability 1/200). Notice that collision indicators I_{1,2}, I_{2,3}, and I_{1,3} are NOT mutually independent (if k1=k2 and k2=k3 then k1=k3)."
              prompt="What is the EXACT expected number of colliding key pairs E[X]?"
              options={[
                {
                  id: 'a',
                  label: 'Cannot be determined without knowing the full joint distribution of all 100 keys',
                  detail: 'Only Variance and higher moments depend on pairwise correlations; E[∑ I_{i,j}] does not.',
                },
                {
                  id: 'b',
                  label: '100 / 200 = 0.50 colliding pairs',
                  detail: 'Confuses load factor m / B with the number of key pairs C(m, 2).',
                },
                {
                  id: 'c',
                  label: '200 · (1 − (199/200)^100) ≈ 78.7 colliding pairs',
                  detail: 'Counts occupied buckets/collisions via independence rather than exact pairwise collisions.',
                },
                {
                  id: 'd',
                  label: 'C(100, 2) / 200 = 4,950 / 200 = 24.75 colliding pairs',
                  detail: 'Linearity of Expectation sums E[I_{i,j}] = 1/200 across all 4,950 pairs regardless of dependence.',
                },
              ]}
              correctId="d"
              explanation="Let X = ∑_{1 ≤ i < j ≤ 100} I_{i,j} where I_{i,j} = 1 iff key i and key j hash to the same bucket. There are C(100, 2) = 100 × 99 / 2 = 4,950 pairs, each with E[I_{i,j}] = P(h(k_i) = h(k_j)) = 1/200. By Linearity of Expectation (which holds with ZERO mutual independence assumptions!), E[X] = 4,950 / 200 = 24.75 exactly."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this explains the <strong>Birthday Paradox</strong>: once{' '}
                <MathFormula tex="\binom{m}{2} / B \ge 1" />, i.e. <MathFormula tex="m \approx \sqrt{2B}" />, the
                expected number of collisions hits <MathFormula tex="1" />! For <MathFormula tex="B = 365" /> days,{' '}
                <MathFormula tex="m = 28" /> already yields <MathFormula tex="\binom{28}{2}/365 = 378/365 &gt; 1" />{' '}
                expected shared-birthday pairs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bayesian-systems-sota-and-lab',
      number: '2.2.3',
      title: 'Production Bayesian Triage, Interactive Lab & Synthesis Check',
      depth: 'sota',
      summary:
        'Connect Bayesian conditioning and base-rate arithmetic to Security Operations Center (SOC) alert pipelines, Sequential Probability Ratio Tests (SPRT), and asymmetric decision costs, then test intuition in BayesPosteriorLab.',
      prerequisites: ['Section 2.2.1 (Bayes’ Theorem)', 'Section 2.2.2 (Linearity of Expectation)'],
      terms: [
        'Security Operations Center (SOC) Triage',
        'Sequential Probability Ratio Test (SPRT)',
        'Bayes Risk (Asymmetric Loss)',
      ],
      slides: [
        {
          id: 'sota-bayesian-production-systems',
          title: 'Bayes’ Theorem & Expectation in Modern Production Systems',
          subtitle:
            'How Security Operations Centers (SOCs), Sequential Probability Ratio Tests (SPRT), and Asymmetric Bayes Risk govern real-world decisions',
          tag: 'SOTA · Production Systems',
          fragments: 3,
          takeaway:
            'Production inference combines Likelihood Ratios across independent sensors (SPRT), weighs False Positives vs. False Negatives via Expected Loss (Bayes Risk), and tunes thresholds to live prevalence.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Multi-Stage SOC Alert Fusion</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Security Operations Center (SOC) pipelines defeat the 0.1% Base-Rate Fallacy by chaining
                    conditionally independent telemetry (Domain Name System (DNS) anomaly + endpoint process tree + identity geo-jump).
                    Multiplying three modest <MathFormula tex="15\times" /> Likelihood Ratios produces a{' '}
                    <MathFormula tex="3{,}375\times" /> posterior lift!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Sequential Probability Ratio Test (SPRT)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Wald’s Sequential Probability Ratio Test (SPRT) updates{' '}
                    <MathFormula tex="\Lambda_t = \Lambda_{t-1} + \ln\frac{P(x_t \mid H_1)}{P(x_t \mid H_0)}" /> packet
                    by packet, halting early once <MathFormula tex="\Lambda_t" /> crosses upper/lower log-odds
                    thresholds—minimizing expected samples <MathFormula tex="E[T]" /> for fixed error rates!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Asymmetric Bayes Risk (Expected Cost)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Using Linearity of Expectation, optimal decision thresholds minimize{' '}
                    <MathFormula tex="E[\text{Cost}] = C_{\text{FN}}\,P(H \mid E) \text{ vs. } C_{\text{FP}}\,P(\neg H \mid E)" />.
                    If missing ransomware costs <MathFormula tex="100\times" /> more than paging an engineer, you trigger
                    page escalation even at <MathFormula tex="P(H \mid E) = 2\%" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Topic 2.2’s two pillars—<strong>Bayes’ Theorem</strong> and{' '}
                <strong>Expectation</strong>—fuse into <em>Bayesian Decision Theory</em>:
              </p>
              <ul>
                <li>
                  Probability theory alone tells you the calibrated posterior <MathFormula tex="P(\text{Attack} \mid E)" />.
                </li>
                <li>
                  Expectation tells you the right action: page if{' '}
                  <MathFormula tex="C_{\text{FN}}\,P(H \mid E) &gt; C_{\text{FP}}\,P(\neg H \mid E)" />, i.e., when
                  Posterior Odds exceed the cost ratio <MathFormula tex="C_{\text{FP}} / C_{\text{FN}}" />!
                </li>
              </ul>
            </>
          ),
          terms: [
            'Security Operations Center (SOC) Triage',
            'Sequential Probability Ratio Test (SPRT)',
            'Bayes Risk (Asymmetric Loss)',
          ],
          references: [
            {
              label: 'Sequential Tests of Statistical Hypotheses',
              authors: 'Wald, A.',
              venue: 'The Annals of Mathematical Statistics, 16(2), pp. 117–186',
              year: 1945,
            },
          ],
        },
        {
          id: 'bayes-posterior-lab',
          title: 'Interactive Lab: Bayes’ Theorem, Base-Rate Fallacy & Sequential Evidence',
          subtitle:
            'Predict at Step 0 first, then inspect natural frequencies, Posterior P(H | E), and Likelihood-Ratio odds',
          tag: 'Interactive Lab · Predict–Observe–Explain (POE)',
          takeaway:
            'Natural frequencies make Bayes’ Theorem transparent: P(H | E) = TP / (TP + FP), where rare priors inflate FP while independent second-stage signals multiply Likelihood Ratios.',
          visual: <BayesPosteriorLab />,
          notes: (
            <>
              <p>
                Work through all four scenarios using <strong>Predict–Observe–Explain (POE)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 (Rare Intrusion 0.1%):</strong> See why 99 TP vs. 999 FP leaves{' '}
                  <MathFormula tex="P(H \mid E) = 9.02\%" />.
                </li>
                <li>
                  <strong>Preset 2 (Two-Stage Alerts):</strong> Watch multiplying Likelihood Ratios{' '}
                  <MathFormula tex="99 \times 18 = 1{,}782" /> lift the posterior to <MathFormula tex="64.08\%" />.
                </li>
                <li>
                  <strong>Preset 3 (Prior Shift 50% vs 1%):</strong> Same <MathFormula tex="20\times" /> Likelihood Ratio
                  drops from <MathFormula tex="95.24\%" /> to <MathFormula tex="16.81\%" /> purely from prevalence.
                </li>
                <li>
                  <strong>Preset 4 (Zero Lift TPR = FPR):</strong> Confirm that <MathFormula tex="\text{LR} = 1" />{' '}
                  leaves the posterior frozen at the <MathFormula tex="25\%" /> prior.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-bayes-base-rate',
          title: 'Diagnostic Check: Bayes’ Theorem & Two-Signal Updating',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'To compute a Bayesian posterior cleanly under low base rates, multiply Prior Odds by each conditionally independent Likelihood Ratio (TPR / FPR) and convert Odds / (1 + Odds).',
          visual: (
            <CheckQuestion
              scenario="A fraud engine flags transactions where true fraud occurs at base rate P(Fraud) = 0.5% (1 in 200, so Prior Odds = 1 : 199). Signal S1 has True Positive Rate (TPR) = 90% and False Positive Rate (FPR) = 1% (Likelihood Ratio LR₁ = 90). A conditionally independent Signal S2 has TPR = 80% and FPR = 20% (LR₂ = 4)."
              prompt="If a transaction triggers BOTH Signal S1 and Signal S2, what is the exact Bayesian posterior probability P(Fraud | S1, S2)?"
              options={[
                {
                  id: 'a',
                  label: '0.5% × 90% × 80% = 0.36%',
                  detail: 'Computes the joint numerator P(Fraud, S1, S2), forgetting to divide by P(S1, S2).',
                },
                {
                  id: 'b',
                  label: '90 / (90 + 199) ≈ 31.1%',
                  detail: 'That is the posterior after S1 alone before multiplying by S2’s Likelihood Ratio LR₂ = 4.',
                },
                {
                  id: 'c',
                  label: '360 / (360 + 199) = 360 / 559 ≈ 64.4%',
                  detail: 'Prior Odds (1/199) × LR₁ (90) × LR₂ (4) = 360/199 → Posterior = 360 / (360 + 199).',
                },
                {
                  id: 'd',
                  label: '90% × 80% = 72.0%',
                  detail: 'Multiplies True Positive Rates while ignoring the 0.5% prior and False Positive Rates.',
                },
              ]}
              correctId="c"
              explanation="Using Bayes Odds: Prior Odds = 0.005 / 0.995 = 1 / 199. Since S1 and S2 are conditionally independent given Fraud and given Legitimate, their Likelihood Ratios multiply: LR₁ = 0.90 / 0.01 = 90, LR₂ = 0.80 / 0.20 = 4. Posterior Odds = (1 / 199) × 90 × 4 = 360 / 199. Converting back to probability gives 360 / (360 + 199) = 360 / 559 ≈ 64.4%."
            />
          ),
          notes: (
            <>
              <p>
                Trace the odds multiplication step by step: starting at prior odds{' '}
                <MathFormula tex="0.005 / 0.995 = 1 : 199" />, Signal 1 multiplies odds by{' '}
                <MathFormula tex="\text{LR}_1 = 0.90/0.01 = 90" /> (giving <MathFormula tex="90/199 \approx 31.1\%" />),
                and Signal 2 multiplies again by <MathFormula tex="\text{LR}_2 = 0.80/0.20 = 4" /> (giving{' '}
                <MathFormula tex="360/199" />). Converting odds <MathFormula tex="a/b" /> back to probability via{' '}
                <MathFormula tex="a/(a+b)" /> yields <MathFormula tex="360/559 \approx 64.4\%" />!
              </p>
              <p>
                Notice how combining two conditionally independent signals lifts posterior confidence from below
                one-third to nearly two-thirds—without ever recomputing the denominator <MathFormula tex="P(E_1, E_2)" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
