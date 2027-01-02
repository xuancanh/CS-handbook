import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function SurprisalAxiomsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of surprisal in bits across high-probability, medium-probability, and rare events, showing additivity for independent events"
    >
      {/* Left Card: Event Surprisal Scale */}
      <rect x="14" y="10" width="446" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Surprisal I(x) = -log₂ p(x) Scales Logarithmically
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Rare events carry more information; certainty (p = 1) carries 0 bits
      </text>

      {[
        { label: 'Certain (p = 1.0)', bits: '0.00 bits', w: 6, tone: 'var(--ok)', soft: 'var(--ok-soft)', y: 66 },
        { label: 'Fair coin (p = 0.5)', bits: '1.00 bit', w: 52, tone: 'var(--accent)', soft: 'var(--accent-soft)', y: 98 },
        { label: '1-of-8 roll (p = 0.125)', bits: '3.00 bits', w: 108, tone: 'var(--teal)', soft: 'var(--teal-soft)', y: 130 },
        { label: '1-of-1024 (p = 2⁻¹⁰)', bits: '10.00 bits', w: 172, tone: 'var(--purple)', soft: 'var(--purple-soft)', y: 162 },
      ].map((row) => (
        <g key={row.label}>
          <text x="30" y={row.y + 16} fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.label}
          </text>
          <rect x="192" y={row.y + 3} width={row.w} height="18" rx="4" fill={row.soft} stroke={row.tone} strokeWidth="1.4" />
          <text
            x={192 + row.w + 8}
            y={row.y + 16}
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={row.tone}
          >
            {row.bits}
          </text>
        </g>
      ))}

      {/* Right Card: Independent Additivity */}
      <rect x="476" y="10" width="330" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="492" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Why Logarithm? Independent Additivity
      </text>
      <text x="492" y="50" fontSize="10" fill="var(--text-muted)">
        Two independent flips multiply probabilities, add bits
      </text>

      <rect x="492" y="66" width="136" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="560" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Coin 1: p₁ = 1/2
      </text>
      <text x="560" y="103" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        I(x₁) = 1 bit
      </text>

      <text x="641" y="95" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--text-muted)">
        +
      </text>

      <rect x="654" y="66" width="136" height="48" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="722" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Die 2: p₂ = 1/8
      </text>
      <text x="722" y="103" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        I(x₂) = 3 bits
      </text>

      <rect x="492" y="130" width="298" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="641" y="152" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Joint p(x₁, x₂) = (1/2)(1/8) = 1/16
      </text>
      <text x="641" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        I(x₁, x₂) = -log₂(1/16) = 1 + 3 = 4 bits
      </text>
    </svg>
  );
}

function BinaryEntropyCurveSvg() {
  // Exact curve points for H_2(p) on [0, 1] mapped to plot box x=[60..390], y=[176..52]
  const pts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const p = i / 50;
    const h = p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
    const x = 60 + p * 330;
    const y = 176 - h * 116;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Binary Shannon entropy curve H_2(p) peaking at 1 bit for p=0.5, compared with skewed vs uniform 4-symbol entropy"
    >
      {/* Left: Binary Entropy Curve */}
      <rect x="14" y="10" width="406" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Binary Entropy Function H₂(p)
      </text>

      {/* Axes */}
      <line x1="60" y1="176" x2="396" y2="176" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="60" y1="176" x2="60" y2="48" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Dashed peak guidelines */}
      <line x1="225" y1="60" x2="225" y2="176" stroke="var(--ok)" strokeDasharray="3 3" strokeWidth="1.2" />
      <line x1="60" y1="60" x2="225" y2="60" stroke="var(--ok)" strokeDasharray="3 3" strokeWidth="1.2" />

      {/* Curve */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.6"
        points={pts.join(' ')}
      />

      {/* Peak marker */}
      <circle cx="225" cy="60" r="4.5" fill="var(--ok)" />
      <rect x="234" y="45" width="166" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="317" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Max H₂(0.5) = 1.00 bit
      </text>

      {/* Axis labels */}
      <text x="52" y="64" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1.0
      </text>
      <text x="52" y="179" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0.0
      </text>
      <text x="60" y="192" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p=0
      </text>
      <text x="225" y="192" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        p=0.5
      </text>
      <text x="390" y="192" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p=1
      </text>

      {/* Right: 4-Symbol Entropy Comparison */}
      <rect x="434" y="10" width="372" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="450" y="32" fontSize="11.8" fontWeight="700" fill="var(--teal)">
        B. 4-Symbol PMF: Skewed vs. Uniform
      </text>
      <text x="450" y="49" fontSize="9.8" fill="var(--text-muted)">
        Uniform maximizes entropy at log₂|𝒳| = log₂(4) = 2.00 bits
      </text>

      {/* Skewed box */}
      <rect x="450" y="64" width="340" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="464" y="83" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Skewed PMF: P = [0.50, 0.25, 0.125, 0.125]
      </text>
      <text x="464" y="101" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        H(X) = 0.5(1) + 0.25(2) + 0.125(3) + 0.125(3)
      </text>
      <text x="464" y="116" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        = 1.75 bits / symbol
      </text>

      {/* Uniform box */}
      <rect x="450" y="136" width="340" height="62" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="464" y="155" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        Uniform PMF: U = [0.25, 0.25, 0.25, 0.25]
      </text>
      <text x="464" y="173" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        H(U) = 4 × 0.25 × (-log₂ 0.25) = 4 × 0.25 × 2
      </text>
      <text x="464" y="188" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        = 2.00 bits / symbol (maximum!)
      </text>
    </svg>
  );
}

function BinaryGuessingTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Optimal binary yes/no guessing tree for P=[0.5, 0.25, 0.125, 0.125] averaging 1.75 questions versus fixed 2 questions"
    >
      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Operational Meaning of H(X) = 1.75 bits: Minimum Average Yes/No Questions
      </text>

      {/* Root question */}
      <rect x="44" y="54" width="136" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="112" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Q1: Is X = A?
      </text>

      {/* Branch Yes -> A */}
      <line x1="180" y1="64" x2="276" y2="56" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="226" y="54" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Yes (0.50)
      </text>
      <rect x="280" y="42" width="196" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="378" y="60" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Symbol A · 1 bit (code: 0)
      </text>

      {/* Branch No -> Q2 */}
      <line x1="180" y1="80" x2="234" y2="114" stroke="var(--text-muted)" strokeWidth="1.6" />
      <text x="192" y="106" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
        No
      </text>
      <rect x="234" y="96" width="126" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="297" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Q2: Is X = B?
      </text>

      {/* Q2 Yes -> B */}
      <line x1="360" y1="106" x2="454" y2="96" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="405" y="95" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Yes (0.25)
      </text>
      <rect x="458" y="82" width="212" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="564" y="100" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Symbol B · 2 bits (code: 10)
      </text>

      {/* Q2 No -> Q3 */}
      <line x1="360" y1="122" x2="404" y2="152" stroke="var(--text-muted)" strokeWidth="1.6" />
      <rect x="404" y="136" width="126" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="467" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Q3: Is X = C?
      </text>

      {/* Q3 Yes/No -> C, D */}
      <line x1="530" y1="146" x2="594" y2="132" stroke="var(--purple)" strokeWidth="1.6" />
      <rect x="596" y="118" width="194" height="26" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="693" y="135" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        C (0.125) · 3 bits (110)
      </text>

      <line x1="530" y1="162" x2="594" y2="168" stroke="var(--purple)" strokeWidth="1.6" />
      <rect x="596" y="154" width="194" height="26" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="693" y="171" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        D (0.125) · 3 bits (111)
      </text>

      {/* Average note */}
      <rect x="30" y="142" width="320" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="190" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        E[Questions] = 0.5(1) + 0.25(2) + 0.25(3)
      </text>
      <text x="190" y="174" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        = 1.75 bits = H(X) (saves 12.5% vs fixed 2 bits)
      </text>
    </svg>
  );
}

function JointPmfGridSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 2x2 joint probability mass function tables for independent variables versus deterministically coupled variables"
    >
      {/* Left: Independent X _|_ Y */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Independent Pair: p(x, y) = p(x) p(y)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Knowing X reveals zero information about Y
      </text>

      {/* Grid headers */}
      <text x="146" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y = 0
      </text>
      <text x="236" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y = 1
      </text>
      <text x="330" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        H(Y | X=x)
      </text>

      <text x="54" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X = 0
      </text>
      <rect x="106" y="82" width="80" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="146" y="103" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0.25
      </text>
      <rect x="196" y="82" width="80" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="236" y="103" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0.25
      </text>
      <text x="330" y="103" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1.00 bit
      </text>

      <text x="54" y="144" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X = 1
      </text>
      <rect x="106" y="122" width="80" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="146" y="143" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0.25
      </text>
      <rect x="196" y="122" width="80" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="236" y="143" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0.25
      </text>
      <text x="330" y="143" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1.00 bit
      </text>

      <rect x="30" y="166" width="354" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="185" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        H(Y|X) = 1.00 = H(Y) · H(X, Y) = 1 + 1 = 2.00 bits
      </text>

      {/* Right: Coupled Y = X */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Deterministic Coupling: Y = X
      </text>
      <text x="436" y="49" fontSize="9.8" fill="var(--text-muted)">
        Knowing X eliminates all remaining uncertainty in Y
      </text>

      <text x="552" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y = 0
      </text>
      <text x="642" y="72" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y = 1
      </text>
      <text x="736" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        H(Y | X=x)
      </text>

      <text x="460" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X = 0
      </text>
      <rect x="512" y="82" width="80" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="552" y="103" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.50
      </text>
      <rect x="602" y="82" width="80" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="642" y="103" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0.00
      </text>
      <text x="736" y="103" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.00 bits
      </text>

      <text x="460" y="144" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X = 1
      </text>
      <rect x="512" y="122" width="80" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="552" y="143" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0.00
      </text>
      <rect x="602" y="122" width="80" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="642" y="143" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.50
      </text>
      <text x="736" y="143" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.00 bits
      </text>

      <rect x="436" y="166" width="354" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="185" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        H(Y|X) = 0.00 &lt; H(Y) · H(X, Y) = 1 + 0 = 1.00 bit
      </text>
    </svg>
  );
}

export const entropyAndJointChainRuleTopic: Topic = {
  id: 'entropy-and-joint-chain-rule',
  number: '2.1',
  title: 'Surprisal, Shannon Entropy & Joint Chain Rules',
  summary:
    'Quantify information content from first principles: logarithmic surprisal in bits, Shannon entropy H(X), optimal binary guessing trees, joint & conditional entropy, and the entropy chain rule.',
  status: 'ready',
  sections: [
    {
      id: 'surprisal-and-shannon-entropy',
      number: '2.1.1',
      title: 'Surprisal & Shannon Entropy: Measuring Information in Bits',
      depth: 'concept',
      summary:
        'Derive surprisal from monotonicity and independent additivity, define Shannon entropy H(X) as expected surprisal, and prove the uniform maximum-entropy bound.',
      prerequisites: ['Chapter 1 (infotheory-04-prob-log-basics: Surprisal, Jensen’s Inequality & AEP)'],
      terms: ['Surprisal (Self-Information)', 'Shannon Entropy H(X)', 'Binary Entropy Function', 'Bit vs. Nat'],
      slides: [
        {
          id: 'surprisal-axioms-bits',
          title: 'Surprisal: Why Information Is Measured as -log₂ p(x)',
          subtitle: 'Three intuitive axioms force the logarithm as the unique measure of event surprise',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Surprisal I(x) = -log₂ p(x) is the unique smooth measure where certain events carry 0 bits, rarer events carry strictly more bits, and independent events add.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SurprisalAxiomsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Monotonicity &amp; Zero-Surprise Certainty</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an event happens with probability <MathFormula tex="p(x) = 1" />, observing it tells us
                      nothing new: <MathFormula tex="I(1) = -\log_2 1 = 0\text{ bits}" />. As{' '}
                      <MathFormula tex="p(x)" /> shrinks, <MathFormula tex="I(x)" /> grows monotonically.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Independent Additivity Forces Logarithm
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For independent events with <MathFormula tex="p(x_1, x_2) = p(x_1)p(x_2)" />, information must
                      add: <MathFormula tex="I(p_1 p_2) = I(p_1) + I(p_2)" />. Only <MathFormula tex="-c \log p" />{' '}
                      satisfies this smoothly—choosing base 2 sets <MathFormula tex="I(0.5) = 1\text{ bit}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Claude Shannon’s 1948 insight begins with a deliberate simplification: if you want to measure how much
                data a wire must carry or how tightly a file can be compressed, you do not need to know what a message{' '}
                <em>means</em>. You only need to know how <strong>surprising</strong> it is to see each symbol, given
                its probability <MathFormula tex="p(x) \in [0, 1]" /> (where probabilities across all possible outcomes
                sum to <MathFormula tex="1" />).
              </p>
              <p>
                Panel A shows why surprise must decrease as probability increases: a guaranteed event (
                <MathFormula tex="p = 1" />) carries <MathFormula tex="0\text{ bits}" />, whereas a 1-in-1024 event
                carries <MathFormula tex="10\text{ bits}" />. Panel B shows why the logarithm is the unique smooth
                formula that works: independent events multiply in probability (
                <MathFormula tex="1/2 \times 1/8 = 1/16" />), yet we want their information to <strong>add</strong> (
                <MathFormula tex="1 + 3 = 4\text{ bits}" />).
              </p>
              <p>
                Choosing base 2 sets a fair coin flip (<MathFormula tex="p = 1/2" />) to exactly{' '}
                <MathFormula tex="1\text{ bit}" />. In calculus and Machine Learning (ML) training, engineers often
                switch to the natural logarithm <MathFormula tex="\ln" />, which measures the same quantity in{' '}
                <strong>nats</strong> (<MathFormula tex="1\text{ nat} = 1 / \ln 2 \approx 1.4427\text{ bits}" />). Next,
                we average this per-event surprisal across an entire distribution to define Shannon entropy.
              </p>
              <Callout kind="invariant" title="Units Conversion Invariant">
                Switching logarithm bases only rescales information by a positive constant:{' '}
                <MathFormula tex="I_2(x) = \frac{I_e(x)}{\ln 2}" />. Every inequality (non-negativity, chain rule,
                Gibbs’ inequality) holds identically in bits or nats.
              </Callout>
            </>
          ),
          terms: ['Surprisal (Self-Information)', 'Bit vs. Nat'],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(3), pp. 379–423',
              year: 1948,
            },
          ],
        },
        {
          id: 'shannon-entropy-expectation',
          title: 'Shannon Entropy H(X): Expected Surprisal in Bits/Symbol',
          subtitle: 'Averaging -log₂ p(x) over a Probability Mass Function (PMF) quantifies source unpredictability',
          tag: 'Concept · Core Definition',
          fragments: 2,
          takeaway:
            'Shannon entropy H(X) = E[-log₂ p(X)] = -∑ p(x) log₂ p(x) measures average surprise per symbol, peaking when all outcomes are equally likely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BinaryEntropyCurveSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Expectation Over a Probability Mass Function (PMF)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For discrete <MathFormula tex="X \sim P" /> over finite alphabet{' '}
                      <MathFormula tex="\mathcal{X}" />,{' '}
                      <MathFormula tex="H(X) = -\sum_{x \in \mathcal{X}} p(x) \log_2 p(x)" />, with the limit
                      convention <MathFormula tex="0 \log_2 0 \triangleq 0" /> because{' '}
                      <MathFormula tex="\lim_{p \to 0^+} p \log_2 p = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Concavity &amp; Uniform Maximum
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="-p \log_2 p" /> is strictly concave, mixing distributions strictly
                      increases entropy. Entropy vanishes (<MathFormula tex="H(X)=0" />) iff <MathFormula tex="X" /> is
                      deterministic, and peaks at <MathFormula tex="\log_2 |\mathcal{X}|" /> for a uniform PMF.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once you know the surprisal <MathFormula tex="-\log_2 p(x)" /> of each single outcome, the natural next
                question is: how many bits of surprise does a source produce <em>on average</em> per symbol? Taking the
                probability-weighted average (expectation) over a discrete Probability Mass Function (PMF) defines{' '}
                <strong>Shannon entropy</strong> <MathFormula tex="H(X)" />. Notice that <MathFormula tex="H(X)" />{' '}
                depends only on the probabilities, never on the symbol names—relabeling{' '}
                <MathFormula tex="\{A, B, C, D\}" /> as <MathFormula tex="\{1, 2, 100, -5\}" /> leaves{' '}
                <MathFormula tex="H(X)" /> untouched, unlike variance.
              </p>
              <p>
                Walk through Panel A for a two-outcome coin with probability <MathFormula tex="p" />: the binary entropy
                curve <MathFormula tex="H_2(p) = -p\log_2 p - (1-p)\log_2(1-p)" /> is symmetric around{' '}
                <MathFormula tex="p = 0.5" />, where it hits its peak of <MathFormula tex="1.00\text{ bit}" />. Because
                the curve bends steeply upward near <MathFormula tex="p = 0" />, even a 1-in-1000 rare event (
                <MathFormula tex="p = 0.001" />) already contributes{' '}
                <MathFormula tex="H_2(0.001) \approx 0.0114\text{ bits}" />.
              </p>
              <p>
                Panel B compares two 4-symbol distributions directly: the skewed source{' '}
                <MathFormula tex="[0.50, 0.25, 0.125, 0.125]" /> averages <MathFormula tex="1.75\text{ bits/symbol}" />,
                whereas the flat uniform distribution <MathFormula tex="[0.25, 0.25, 0.25, 0.25]" /> hits the ceiling of{' '}
                <MathFormula tex="\log_2 4 = 2.00\text{ bits}" />. Next, we turn that abstract number into a physical
                bound using optimal yes/no guessing trees.
              </p>
              <Callout kind="pitfall" title="Entropy Is Not Variance">
                A random variable taking values <MathFormula tex="\{-1000, +1000\}" /> with probability{' '}
                <MathFormula tex="1/2" /> each has huge variance (<MathFormula tex="10^6" />), yet exact{' '}
                <MathFormula tex="H(X) = 1\text{ bit}" />. Conversely, a continuous Gaussian has finite variance, yet
                discretizing it finely can yield arbitrarily high discrete entropy.
              </Callout>
            </>
          ),
          terms: ['Shannon Entropy H(X)', 'Binary Entropy Function'],
          references: [
            {
              label: 'Elements of Information Theory (2nd ed.)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience, Chapter 2',
              year: 2006,
            },
          ],
        },
        {
          id: 'operational-entropy-bounds',
          title: 'Operational Meaning: Optimal Binary Guessing & Entropy Bounds',
          subtitle: 'Why H(X) sets the physical floor on average yes/no questions and compression bit-rate',
          tag: 'Concept · Bounds & Intuition',
          takeaway:
            'Every discrete random variable satisfies 0 ≤ H(X) ≤ log₂|𝒳|, and H(X) equals the tight asymptotic lower bound on average yes/no questions per symbol.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BinaryGuessingTreeSvg />
              <Derivation
                title="Proof of the Shannon Entropy Bounds: 0 ≤ H(X) ≤ log₂ |𝒳|"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Lower Bound: Non-Negativity of Every Summand',
                    tex: '0 \\le p(x) \\le 1 \\implies -\\log_2 p(x) \\ge 0 \\implies H(X) = \\sum_{x} p(x)(-\\log_2 p(x)) \\ge 0',
                    note: 'Equality H(X) = 0 holds iff one outcome has p(x₀) = 1 and all others have p(x) = 0 (since 0·log₂0 = 0).',
                  },
                  {
                    label: 'Upper Bound Setup: Compare H(X) Against log₂ |𝒳|',
                    tex: 'H(X) - \\log_2 |\\mathcal{X}| = \\sum_{x:\\, p(x) > 0} p(x) \\log_2 \\frac{1}{|\\mathcal{X}| \\, p(x)}',
                    note: 'Rewrite log₂|𝒳| = ∑ p(x) log₂|𝒳| so both terms share a single expectation over p(x).',
                  },
                  {
                    label: "Apply Jensen's Inequality to Strictly Concave log₂(·)",
                    tex: '\\sum_{x} p(x) \\log_2 \\frac{1}{|\\mathcal{X}| \\, p(x)} \\le \\log_2 \\left( \\sum_{x:\\, p(x)>0} p(x) \\frac{1}{|\\mathcal{X}| \\, p(x)} \\right) \\le \\log_2(1) = 0',
                    note: 'Concavity reminder: because log₂ bends downward, the average of logs never exceeds the log of the average (E[log₂ Z] ≤ log₂ E[Z]). Equality holds iff Z = 1/(|𝒳|p(x)) is constant—i.e., p(x) = 1/|𝒳| uniform!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Up to now, entropy might look like a purely mathematical weighted average. The binary guessing tree
                above gives it an unmistakable physical meaning: each yes/no question emits one bit (
                <code>0</code> for Yes, <code>1</code> for No), so average question count equals average codeword length.
                For the skewed source <MathFormula tex="P = [0.50, 0.25, 0.125, 0.125]" />, asking about{' '}
                <MathFormula tex="A" /> first resolves half of all outcomes in 1 bit, <MathFormula tex="B" /> resolves a
                quarter in 2 bits, and <MathFormula tex="C" /> or <MathFormula tex="D" /> take 3 bits—averaging exactly{' '}
                <MathFormula tex="0.50(1) + 0.25(2) + 0.25(3) = 1.75\text{ bits} = H(X)" />.
              </p>
              <p>
                Below the tree, the three-step proof guarantees that no discrete distribution can drop below{' '}
                <MathFormula tex="0\text{ bits}" /> or rise above <MathFormula tex="\log_2 |\mathcal{X}|" />. Because{' '}
                <MathFormula tex="\log_2" /> is strictly concave (any straight chord between two points on its curve
                sits underneath the curve), Jensen’s inequality forces equality if and only if every probability is equal.
              </p>
              <p>
                In practice, fixed-width 8-bit ASCII spends 8 bits on every character even though English prose sits near{' '}
                <MathFormula tex="1.0\text{–}1.5\text{ bits/char}" />—which is why compressors like gzip and zstd
                routinely shrink logs by 4× to 6×. Before we compare two distributions, let us test your intuition on a
                quick diagnostic check and then extend entropy to pairs of variables.
              </p>
            </>
          ),
          references: [
            {
              label: 'Information Theory, Inference, and Learning Algorithms',
              authors: 'MacKay, D. J. C.',
              venue: 'Cambridge University Press, Chapters 2 & 4',
              year: 2003,
            },
          ],
        },
        {
          id: 'check-surprisal-shannon-entropy',
          title: 'Diagnostic Check: Surprisal & Shannon Entropy',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Skewed probabilities concentrate mass on short-surprisal symbols, strictly lowering H(X) below the uniform ceiling log₂|𝒳|.',
          visual: (
            <CheckQuestion
              scenario="A telemetry sensor emits 4 status codes {OK, WARN, RETRY, FAIL} with probabilities P = [0.50, 0.25, 0.125, 0.125]."
              prompt="What is the Shannon Entropy H(X) in bits/symbol, and what is the surprisal of observing FAIL?"
              options={[
                {
                  id: 'a',
                  label: 'H(X) = 2.00 bits/symbol; surprisal of FAIL = 2.00 bits',
                  detail: 'Fixed-width 2-bit encoding length ignores probability skew.',
                },
                {
                  id: 'b',
                  label: 'H(X) = 1.75 bits/symbol; surprisal of FAIL = 3.00 bits',
                  detail: '0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 1.75 bits; -log₂(1/8) = 3 bits.',
                },
                {
                  id: 'c',
                  label: 'H(X) = 1.50 bits/symbol; surprisal of FAIL = 4.00 bits',
                  detail: 'Would require FAIL probability 1/16 and much sharper skew.',
                },
                {
                  id: 'd',
                  label: 'H(X) = 1.75 bits/symbol; surprisal of FAIL = 0.375 bits',
                  detail: 'Confuses weighted contribution p(x)·(-log₂ p(x)) with pointwise surprisal.',
                },
              ]}
              correctId="b"
              explanation="Pointwise surprisal of FAIL is I(FAIL) = -log₂(0.125) = -log₂(2⁻³) = 3.00 bits. Averaging across all four symbols yields H(X) = 0.50(1) + 0.25(2) + 0.125(3) + 0.125(3) = 0.50 + 0.50 + 0.375 + 0.375 = 1.75 bits/symbol—strictly below the uniform ceiling log₂(4) = 2.00 bits."
            />
          ),
          notes: (
            <>
              <p>
                Take a moment to compute each symbol’s surprisal <em>before</em> multiplying by its probability. Observing{' '}
                <code>FAIL</code> happens with probability <MathFormula tex="0.125 = 1/8 = 2^{-3}" />, so its pointwise
                surprisal is <MathFormula tex="I(\text{FAIL}) = -\log_2(1/8) = 3.00\text{ bits}" />. Only when you take
                the expectation across all four outcomes do you multiply by <MathFormula tex="0.125" />.
              </p>
              <p>
                That distinction exposes the trap in Option D: <MathFormula tex="0.125 \times 3 = 0.375\text{ bits}" />{' '}
                is merely <code>FAIL</code>’s weighted contribution to the total average{' '}
                <MathFormula tex="H(X) = 1.75\text{ bits/symbol}" />, not its own surprise. Once single-variable
                entropy is solid, Section 2.1.2 extends the same idea to correlated pairs{' '}
                <MathFormula tex="(X, Y)" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'joint-conditional-chain-rule',
      number: '2.1.2',
      title: 'Joint Entropy, Conditional Entropy & The Chain Rule',
      depth: 'mechanism',
      summary:
        'Extend Shannon entropy to correlated pairs (X, Y), prove the Entropy Chain Rule H(X, Y) = H(X) + H(Y|X), and understand why conditioning reduces entropy on average.',
      prerequisites: ['Section 2.1.1 (Surprisal & Shannon Entropy)'],
      terms: ['Joint Entropy H(X, Y)', 'Conditional Entropy H(Y|X)', 'Entropy Chain Rule'],
      slides: [
        {
          id: 'joint-and-conditional-entropy',
          title: 'Joint Entropy H(X, Y) & Conditional Entropy H(Y | X)',
          subtitle: 'How shared structure shrinks total uncertainty below the sum of individual entropies',
          tag: 'Mechanism · Multi-Variable Entropy',
          fragments: 2,
          takeaway:
            'Joint entropy H(X, Y) measures uncertainty of the pair (X, Y), while conditional entropy H(Y|X) averages the remaining uncertainty in Y after observing X.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <JointPmfGridSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Joint Entropy H(X, Y)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Simply treat <MathFormula tex="(X, Y)" /> as a single compound variable over{' '}
                      <MathFormula tex="\mathcal{X} \times \mathcal{Y}" />:{' '}
                      <MathFormula tex="H(X, Y) = -\sum_{x, y} p(x, y) \log_2 p(x, y)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Conditional Entropy H(Y | X)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Weight each row’s conditional entropy by <MathFormula tex="p(x)" />:{' '}
                      <MathFormula tex="H(Y \mid X) = \sum_x p(x) H(Y \mid X=x) = -\sum_{x,y} p(x,y) \log_2 p(y \mid x)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Real systems rarely deal with one isolated variable: packet headers correlate with payloads, and
                consecutive words in text strongly constrain one another. To measure the uncertainty of a pair{' '}
                <MathFormula tex="(X, Y)" />, we treat the pair as a single compound symbol and compute{' '}
                <strong>joint entropy</strong> <MathFormula tex="H(X, Y)" /> over all cells in the joint probability
                table. To measure how much uncertainty remains in <MathFormula tex="Y" /> <em>after</em> observing{' '}
                <MathFormula tex="X" />, we average each row’s conditional entropy <MathFormula tex="H(Y \mid X=x)" />{' '}
                weighted by how often that row occurs (<MathFormula tex="p(x)" />).
              </p>
              <p>
                Compare the two 2×2 tables directly above. In Panel A, <MathFormula tex="X" /> and{' '}
                <MathFormula tex="Y" /> are independent fair coins, so every row still has{' '}
                <MathFormula tex="H(Y \mid X=x) = 1.00\text{ bit}" /> and joint entropy simply adds to{' '}
                <MathFormula tex="2.00\text{ bits}" />. In Panel B, <MathFormula tex="Y = X" /> deterministically: once
                you see <MathFormula tex="X" />, <MathFormula tex="Y" /> is completely known (
                <MathFormula tex="H(Y \mid X) = 0.00\text{ bits}" />), cutting total joint uncertainty in half to{' '}
                <MathFormula tex="1.00\text{ bit}" />.
              </p>
              <p>
                Keep symmetry straight as we head into the Chain Rule next: joint entropy is always symmetric (
                <MathFormula tex="H(X, Y) = H(Y, X)" />), but conditional entropy usually is not. For example, if{' '}
                <MathFormula tex="Y = X^2" /> with <MathFormula tex="X \in \{-1, +1\}" />, knowing{' '}
                <MathFormula tex="X" /> determines <MathFormula tex="Y" /> (<MathFormula tex="H(Y \mid X) = 0" />),
                whereas knowing <MathFormula tex="Y = 1" /> still leaves 1 bit of doubt about the sign of{' '}
                <MathFormula tex="X" /> (<MathFormula tex="H(X \mid Y) = 1\text{ bit}" />).
              </p>
            </>
          ),
          terms: ['Joint Entropy H(X, Y)', 'Conditional Entropy H(Y|X)'],
        },
        {
          id: 'chain-rule-conditioning-reduces',
          title: 'The Entropy Chain Rule & "Conditioning Reduces Entropy"',
          subtitle: 'Decomposing n-variable entropy step by step—and a subtle trap about pointwise conditioning',
          tag: 'Mechanism · Chain Rule Proof',
          takeaway:
            'H(X, Y) = H(X) + H(Y|X) decomposes joint uncertainty cleanly; on average, conditioning never increases entropy: H(Y|X) ≤ H(Y) with equality iff X ⊥ Y.',
          visual: (
            <Derivation
              title="Derivation: Entropy Chain Rule & Conditioning Reduces Entropy"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Factor Joint PMF via Bayes / Product Rule',
                  tex: 'p(x, y) = p(x)\\,p(y \\mid x) \\implies -\\log_2 p(x, y) = -\\log_2 p(x) - \\log_2 p(y \\mid x)',
                  note: 'Logarithm turns product of probabilities into sum of surprisals for every (x, y) with p(x, y) > 0.',
                },
                {
                  label: 'Step 2 — Take Joint Expectation to Obtain the Chain Rule',
                  tex: 'H(X, Y) = -\\sum_{x,y} p(x,y)\\log_2 p(x) - \\sum_{x,y} p(x,y)\\log_2 p(y \\mid x) = H(X) + H(Y \\mid X)',
                  note: 'Summing p(x,y) over y recovers marginal p(x) in the first term; the second term is H(Y|X) by definition.',
                },
                {
                  label: 'Step 3 — Generalize by Induction to Autoregressive Sequences',
                  tex: 'H(X_1, \\dots, X_n) = \\sum_{i=1}^{n} H(X_i \\mid X_1, \\dots, X_{i-1})',
                  note: 'Every autoregressive Large Language Model (LLM) factorizes sequence log-likelihood via this exact chain rule!',
                },
                {
                  label: 'Step 4 — Conditioning Reduces Entropy (Information Can’t Hurt on Average)',
                  tex: 'H(Y \\mid X) \\le H(Y) \\quad\\text{and}\\quad H(X, Y) \\le H(X) + H(Y)',
                  note: 'Equality holds iff X and Y are statistically independent (X ⊥ Y). Notice H(Y) - H(Y|X) = I(X; Y) ≥ 0 (Topic 2.2).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                The Entropy Chain Rule tells you that observing a pair <MathFormula tex="(X, Y)" /> yields the exact
                same expected surprise as observing <MathFormula tex="X" /> first and then observing{' '}
                <MathFormula tex="Y" /> given <MathFormula tex="X" />. Because the logarithm turns the product rule{' '}
                <MathFormula tex="p(x, y) = p(x)p(y \mid x)" /> into a sum of surprisals, taking expectations immediately
                gives <MathFormula tex="H(X, Y) = H(X) + H(Y \mid X)" />. Repeating that step by induction produces the
                autoregressive factorization in Step 3—the exact identity modern Large Language Models (LLMs) use to
                score whole token sequences one next-token prediction at a time.
              </p>
              <p>
                Step 4 states one of the most memorable laws in information theory: <em>conditioning reduces entropy</em>{' '}
                (<MathFormula tex="H(Y \mid X) \le H(Y)" />). On average, seeing an extra clue{' '}
                <MathFormula tex="X" /> can never make you <em>more</em> uncertain about <MathFormula tex="Y" />. You
                will see the cleanest three-line proof in Topic 2.2, where the gap{' '}
                <MathFormula tex="H(Y) - H(Y \mid X)" /> turns out to be a non-negative Kullback–Leibler (KL) divergence
                called Mutual Information.
              </p>
              <Callout kind="pitfall" title="Pointwise Conditioning CAN Increase Entropy!">
                While <em>expected</em> conditional entropy always satisfies{' '}
                <MathFormula tex="H(Y \mid X) \le H(Y)" />, for a <strong>specific</strong> realization{' '}
                <MathFormula tex="X = x_0" />, <MathFormula tex="H(Y \mid X = x_0)" /> can strictly exceed{' '}
                <MathFormula tex="H(Y)" />! Check the arithmetic carefully: suppose <MathFormula tex="X = 0" /> 99% of
                the time and forces <MathFormula tex="Y = 0" /> (<MathFormula tex="H(Y \mid X=0) = 0" />), while in the
                rare 1% case <MathFormula tex="X = 1" />, <MathFormula tex="Y" /> is a fair coin flip (
                <MathFormula tex="H(Y \mid X=1) = 1.00\text{ bit}" />). Then{' '}
                <MathFormula tex="P(Y=1) = 0.01 \times 0.5 = 0.005" />, so{' '}
                <MathFormula tex="H(Y) = H_2(0.005) \approx 0.045\text{ bits}" />: the rare slice{' '}
                <MathFormula tex="1.00\text{ bit}" /> is far higher than <MathFormula tex="H(Y)" />, yet the weighted
                average <MathFormula tex="H(Y \mid X) = 0.99(0) + 0.01(1) = 0.01\text{ bits}" /> is still strictly below{' '}
                <MathFormula tex="0.045\text{ bits}" />!
              </Callout>
            </>
          ),
          terms: ['Entropy Chain Rule'],
          references: [
            {
              label: 'Elements of Information Theory (2nd ed.) — Section 2.5–2.6',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience',
              year: 2006,
            },
          ],
        },
        {
          id: 'python-bigram-chain-rule-code',
          title: 'Implementation: Verifying the Chain Rule on Token Bigrams',
          subtitle: 'Computing marginal, joint, and conditional entropies safely from empirical counts',
          tag: 'Mechanism · Python Verification',
          takeaway:
            'In empirical data pipelines, guard every 0·log₂(0) term explicitly and assert H(X, Y) == H(X) + H(Y|X) as a unit-test invariant.',
          visual: (
            <CodeWalkthrough
              title="Empirical Shannon, Joint & Conditional Entropy in Python"
              filename="entropy_chain_rule.py"
              language="python"
              code={`import math
from collections import Counter, defaultdict

def entropy(counts: dict[str, int]) -> float:
    total = sum(counts.values())
    return -sum(
        (c / total) * math.log2(c / total)
        for c in counts.values() if c > 0
    )

def verify_chain_rule(pairs: list[tuple[str, str]]) -> dict[str, float]:
    n = len(pairs)
    px = Counter(x for x, _ in pairs)
    py = Counter(y for _, y in pairs)
    pxy = Counter(pairs)
    cond_y: dict[str, Counter[str]] = defaultdict(Counter)
    for x, y in pairs:
        cond_y[x][y] += 1

    h_x = entropy(px)
    h_y = entropy(py)
    h_xy = -sum((c / n) * math.log2(c / n) for c in pxy.values() if c > 0)
    h_y_given_x = sum((px[x] / n) * entropy(cond_y[x]) for x in px)

    assert abs(h_xy - (h_x + h_y_given_x)) < 1e-12
    assert h_y_given_x <= h_y + 1e-12
    return {"H(X)": h_x, "H(Y)": h_y, "H(X,Y)": h_xy, "H(Y|X)": h_y_given_x}`}
              steps={[
                {
                  title: '1. Skip Zero-Count Terms (0 log₂ 0 = 0)',
                  lines: [4, 5, 6, 7, 8, 9],
                  tag: 'Boundary Safety',
                  explanation:
                    'Filtering c > 0 avoids math.log2(0) ValueError while matching the exact analytical limit lim_{p→0+} p log₂ p = 0.',
                },
                {
                  title: '2. Accumulate Marginal & Joint Frequencies',
                  lines: [12, 13, 14, 15, 16, 17, 18],
                  tag: 'Empirical PMF',
                  explanation:
                    'Build empirical counts for X, Y, the joint pair (X, Y), and each conditional slice P(Y | X = x) in a single O(n) pass.',
                },
                {
                  title: '3. Compute Conditional Entropy as Row-Weighted Average',
                  lines: [20, 21, 22, 23],
                  tag: 'Expectation Formula',
                  explanation:
                    'Each slice entropy H(Y | X = x) is weighted by the empirical probability p(x) = px[x] / n.',
                },
                {
                  title: '4. Assert Chain Rule & Conditioning Invariant',
                  lines: [25, 26, 27],
                  tag: 'Self-Check',
                  explanation:
                    'Floating-point tolerance 1e-12 verifies H(X, Y) = H(X) + H(Y|X) and H(Y|X) ≤ H(Y) up to IEEE-754 rounding.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Whenever you implement information-theoretic metrics on real datasets, turning the Chain Rule into an
                executable assertion catches bugs immediately. In <code>entropy()</code>, filtering{' '}
                <code>if c &gt; 0</code> skips empty bins safely so Python never raises a <code>ValueError</code> on{' '}
                <code>math.log2(0)</code>, matching the analytical convention <MathFormula tex="0 \log_2 0 = 0" />.
              </p>
              <p>
                In <code>verify_chain_rule()</code>, one linear pass builds empirical count tables for{' '}
                <MathFormula tex="X" />, <MathFormula tex="Y" />, the joint pair <MathFormula tex="(X, Y)" />, and each
                conditional slice <MathFormula tex="P(Y \mid X=x)" />. Notice the weighted sum on line 23: every slice
                entropy is scaled by <MathFormula tex="p(x) = \text{px}[x] / n" /> before asserting both{' '}
                <MathFormula tex="H(X, Y) = H(X) + H(Y \mid X)" /> and <MathFormula tex="H(Y \mid X) \le H(Y)" /> within
                floating-point tolerance <code>1e-12</code>.
              </p>
              <p>
                Keep one statistical caveat in mind when running this on small samples: the naive plug-in estimator{' '}
                <MathFormula tex="\hat{H}_{\mathrm{MLE}}" /> systematically <strong>underestimates</strong> true entropy
                because rare unseen symbols get count 0 (known as the Miller–Madow bias, roughly{' '}
                <MathFormula tex="-\frac{|\mathcal{X}| - 1}{2N \ln 2}" /> bits for sample size <MathFormula tex="N" />).
                When your alphabet size is comparable to <MathFormula tex="N" />, apply Miller–Madow or Bayesian
                entropy correction before drawing conclusions.
              </p>
            </>
          ),
        },
        {
          id: 'check-conditional-chain-rule',
          title: 'Diagnostic Check: Conditional Entropy & Chain Rule',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'H(X, Y) = H(X) + H(Y|X) links joint and conditional uncertainty; H(Y|X) ≤ H(Y) holds in expectation, even if one specific slice X=x is noisier.',
          visual: (
            <CheckQuestion
              scenario="Suppose H(X) = 2.00 bits, H(Y) = 1.50 bits, and joint entropy H(X, Y) = 2.75 bits."
              prompt="What is H(Y | X), and which statement about conditioning is guaranteed to hold?"
              options={[
                {
                  id: 'a',
                  label: 'H(Y | X) = 1.50 bits; X and Y must be independent',
                  detail: 'Only holds if H(X, Y) = H(X) + H(Y) = 3.50 bits.',
                },
                {
                  id: 'b',
                  label: 'H(Y | X) = 0.75 bits; H(Y | X = x) ≤ H(Y) for EVERY single outcome x',
                  detail: 'Confuses expectation over X with pointwise conditioning at each fixed x.',
                },
                {
                  id: 'c',
                  label: 'H(Y | X) = 1.25 bits; H(X | Y) must equal H(Y | X)',
                  detail: 'Subtracts the wrong marginal and assumes conditional entropy is symmetric.',
                },
                {
                  id: 'd',
                  label: 'H(Y | X) = 0.75 bits; X and Y are dependent because H(Y | X) < H(Y)',
                  detail: 'Chain rule gives 2.75 - 2.00 = 0.75 < 1.50 bits, proving dependence.',
                },
              ]}
              correctId="d"
              explanation="By the Entropy Chain Rule, H(Y | X) = H(X, Y) - H(X) = 2.75 - 2.00 = 0.75 bits. Because H(Y | X) = 0.75 < H(Y) = 1.50, observing X removes 0.75 bits of uncertainty about Y—proving X and Y are dependent (and H(X | Y) = 2.75 - 1.50 = 1.25 bits ≠ H(Y | X)). Note that Option B is false because individual realizations H(Y | X = x) can exceed H(Y) even when the average H(Y | X) ≤ H(Y)."
            />
          ),
          notes: (
            <>
              <p>
                Apply the Chain Rule directly to eliminate the wrong choices first: subtracting{' '}
                <MathFormula tex="H(X) = 2.00" /> from <MathFormula tex="H(X, Y) = 2.75" /> immediately yields{' '}
                <MathFormula tex="H(Y \mid X) = 0.75\text{ bits}" />. Because{' '}
                <MathFormula tex="0.75 &lt; H(Y) = 1.50" />, observing <MathFormula tex="X" /> eliminates{' '}
                <MathFormula tex="0.75\text{ bits}" /> of uncertainty about <MathFormula tex="Y" />, proving dependence.
              </p>
              <p>
                Checking the reverse direction reinforces asymmetry: <MathFormula tex="H(X \mid Y) = H(X, Y) - H(Y) = 2.75 - 1.50 = 1.25\text{ bits}" />,
                which differs from <MathFormula tex="H(Y \mid X) = 0.75\text{ bits}" />. And Option B fails because the
                inequality <MathFormula tex="H(Y \mid X) \le H(Y)" /> holds only <em>on average</em>, not for every
                individual outcome <MathFormula tex="X = x" />. Next, Topic 2.2 introduces KL divergence to measure how
                badly a wrong model <MathFormula tex="Q" /> approximates a true distribution <MathFormula tex="P" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
