import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { EntropyKlDivergenceLab } from './labs/EntropyKlDivergenceLab';

function KlBinaryOnRampSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked binary example comparing true distribution P=[0.9, 0.1] and model Q=[0.5, 0.5] to show Cross-Entropy H(P,Q) and asymmetric KL divergences D_KL(P||Q)=0.531 bits versus D_KL(Q||P)=0.737 bits"
    >
      {/* Left Card: Distributions & Pointwise Bit Lengths */}
      <rect x="14" y="10" width="376" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Biased Coin P vs. Fair-Coin Guess Q
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        True PMF P = [0.90, 0.10] · Model guess Q = [0.50, 0.50]
      </text>

      {/* Heads row */}
      <rect x="30" y="64" width="344" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="44" y="84" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Heads (p = 0.90, q = 0.50)
      </text>
      <text x="44" y="102" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        -log₂p = 0.152b · -log₂q = 1.000b
      </text>
      <text x="44" y="116" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        log₂(p/q) = +0.848b · log₂(q/p) = -0.848b
      </text>

      {/* Tails row */}
      <rect x="30" y="132" width="344" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="44" y="152" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Tails (p = 0.10, q = 0.50)
      </text>
      <text x="44" y="170" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        -log₂p = 3.322b · -log₂q = 1.000b
      </text>
      <text x="44" y="184" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        log₂(p/q) = -2.322b · log₂(q/p) = +2.322b
      </text>

      {/* Right Card: Worked Arithmetic Showing Asymmetry */}
      <rect x="404" y="10" width="402" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="420" y="32" fontSize="11.6" fontWeight="700" fill="var(--warn)">
        B. Worked Bit Arithmetic: Order Matters!
      </text>
      <text x="420" y="49" fontSize="9.6" fill="var(--text-muted)">
        Weighting the same log-ratio by P vs. Q gives different numbers
      </text>

      {/* H(P) and H(P, Q) */}
      <rect x="420" y="62" width="370" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="434" y="79" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        H(P) = 0.9(0.152) + 0.1(3.322) = 0.469 bits
      </text>
      <text x="434" y="95" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(P, Q) = 0.9(1.000) + 0.1(1.000) = 1.000 bit
      </text>

      {/* Forward KL */}
      <rect x="420" y="110" width="370" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="434" y="127" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        D_KL(P || Q) = 0.9(+0.848) + 0.1(-2.322)
      </text>
      <text x="434" y="143" fontSize="9.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        = +0.763 - 0.232 = 0.531 bits (= 1.000 - 0.469)
      </text>

      {/* Reverse KL */}
      <rect x="420" y="158" width="370" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="434" y="175" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        D_KL(Q || P) = 0.5(-0.848) + 0.5(+2.322)
      </text>
      <text x="434" y="191" fontSize="9.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        = -0.424 + 1.161 = 0.737 bits ≠ 0.531 bits!
      </text>
    </svg>
  );
}

function KlCodePenaltySvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing how Cross-Entropy H(P, Q) splits into irreducible Shannon Entropy H(P) plus KL Divergence penalty D_KL(P || Q)"
    >
      {/* Left Card: Symbol-by-symbol mismatch */}
      <rect x="14" y="10" width="390" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Coding True Source P with Model Q
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        True PMF P = [0.5, 0.25, 0.125, 0.125] · Uniform guess Q = [0.25]×4
      </text>

      {[
        { sym: 'A (p=0.500)', opt: '1 bit', mod: '2 bits', diff: '+1.0b', tone: 'var(--warn)', y: 66 },
        { sym: 'B (p=0.250)', opt: '2 bits', mod: '2 bits', diff: '0.0b', tone: 'var(--ok)', y: 98 },
        { sym: 'C (p=0.125)', opt: '3 bits', mod: '2 bits', diff: '-1.0b', tone: 'var(--teal)', y: 130 },
        { sym: 'D (p=0.125)', opt: '3 bits', mod: '2 bits', diff: '-1.0b', tone: 'var(--teal)', y: 162 },
      ].map((r) => (
        <g key={r.sym}>
          <rect x="30" y={r.y} width="358" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="42" y={r.y + 16} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.sym}
          </text>
          <text x="158" y={r.y + 16} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
            -log₂p: {r.opt}
          </text>
          <text x="246" y={r.y + 16} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--teal)">
            -log₂q: {r.mod}
          </text>
          <text x="340" y={r.y + 16} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
            {r.diff}
          </text>
        </g>
      ))}

      {/* Right Card: Stacked Bit Budget Breakdown */}
      <rect x="418" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        B. Cross-Entropy = Entropy + KL Penalty
      </text>
      <text x="434" y="49" fontSize="9.6" fill="var(--text-muted)">
        0.5(+1) + 0.25(0) + 0.125(-1) + 0.125(-1) = +0.250 bits
      </text>

      {/* Stacked bar */}
      <rect x="434" y="72" width="298" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="583" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(P) = 1.750 bits
      </text>
      <text x="583" y="105" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        irreducible source floor
      </text>

      <rect x="734" y="72" width="56" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="762" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        +0.25
      </text>
      <text x="762" y="105" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        KL
      </text>

      {/* Total Bracket */}
      <rect x="434" y="128" width="356" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="612" y="149" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(P, Q) = H(P) + D_KL(P || Q) = 2.000 bits
      </text>
      <text x="612" y="169" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Note: D_KL(Q || P) = 0.250 here too (special dyadic coincidence)
      </text>
    </svg>
  );
}

function ForwardVsReverseKlSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Forward KL D_KL(P || Q) produces a wide mode-covering fit Q* over a bimodal distribution P, whereas Reverse KL D_KL(Q || P) produces a sharp mode-seeking fit Q* locked onto one peak"
    >
      {/* Left: Forward KL (Mode-Covering / Zero-Avoiding) */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Forward KL: min_Q D_KL(P || Q) — Mode-Covering
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Weights error by P(x): setting Q(x) → 0 where P(x) &gt; 0 blows up to +∞
      </text>

      <line x1="36" y1="154" x2="378" y2="154" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Bimodal P */}
      <path
        d="M 46 152 C 74 152, 86 72, 118 72 C 148 72, 166 144, 207 144 C 248 144, 266 72, 296 72 C 328 72, 340 152, 368 152"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      {/* Wide Q covering both modes */}
      <path
        d="M 46 152 C 92 146, 134 90, 207 90 C 280 90, 322 146, 368 152"
        fill="var(--accent-soft)"
        fillOpacity="0.65"
        stroke="var(--accent)"
        strokeWidth="2.5"
      />
      <text x="118" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P mode 1
      </text>
      <text x="296" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P mode 2
      </text>
      <text x="207" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Q* spans both!
      </text>

      <rect x="30" y="164" width="354" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="207" y="184" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Zero-Avoiding: spreads mass over valleys (e.g., Supervised MLE)
      </text>

      {/* Right: Reverse KL (Mode-Seeking / Zero-Forcing) */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        B. Reverse KL: min_Q D_KL(Q || P) — Mode-Seeking
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Weights error by Q(x): Q(x) → 0 escapes penalty in valleys and other modes
      </text>

      <line x1="442" y1="154" x2="784" y2="154" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Bimodal P */}
      <path
        d="M 452 152 C 480 152, 492 72, 524 72 C 554 72, 572 144, 613 144 C 654 144, 672 72, 702 72 C 734 72, 746 152, 774 152"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      {/* Sharp Q locked onto mode 1 */}
      <path
        d="M 464 152 C 488 152, 498 68, 524 68 C 550 68, 560 152, 584 152"
        fill="var(--purple-soft)"
        fillOpacity="0.75"
        stroke="var(--purple)"
        strokeWidth="2.5"
      />
      <text x="524" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Q* locks mode 1
      </text>
      <text x="702" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P mode 2 (ignored)
      </text>

      <rect x="436" y="164" width="354" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="184" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Zero-Forcing: sharp samples, risks mode drop (Variational Inference)
      </text>
    </svg>
  );
}

function MutualInformationVennSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Information diagram showing H(X), H(Y), conditional entropies H(X|Y) and H(Y|X), joint entropy H(X, Y), and Mutual Information I(X; Y)"
    >
      {/* Left: Two-variable Information Diagram */}
      <rect x="14" y="10" width="446" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11.6" fontWeight="700" fill="var(--text)">
        A. Information Diagram (2 Variables)
      </text>

      {/* Circle X and Circle Y */}
      <circle cx="176" cy="118" r="62" fill="var(--accent-soft)" fillOpacity="0.65" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="290" cy="118" r="62" fill="var(--teal-soft)" fillOpacity="0.65" stroke="var(--teal)" strokeWidth="2" />

      {/* Top Labels clear of circles */}
      <text x="150" y="48" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(X)
      </text>
      <text x="316" y="48" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(Y)
      </text>

      {/* Inside regions */}
      <text x="148" y="116" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(X | Y)
      </text>
      <text x="148" y="130" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        unique X
      </text>

      <rect x="201" y="100" width="64" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="233" y="117" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        I(X;Y)
      </text>
      <text x="233" y="130" textAnchor="middle" fontSize="8.4" fontWeight="600" fill="var(--ok)">
        shared
      </text>

      <text x="318" y="116" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(Y | X)
      </text>
      <text x="318" y="130" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        unique Y
      </text>

      <text x="233" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total Union = H(X, Y) = H(X|Y) + I(X; Y) + H(Y|X)
      </text>

      {/* Right: Core Identities */}
      <rect x="474" y="10" width="332" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="490" y="31" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Exact Equivalent Identities
      </text>

      {[
        { title: '1. Symmetric Uncertainty Reduction', eq: 'I(X; Y) = H(X) - H(X|Y) = H(Y) - H(Y|X)', tone: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)', y: 44 },
        { title: '2. Inclusion–Exclusion Form', eq: 'I(X; Y) = H(X) + H(Y) - H(X, Y)', tone: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)', y: 84 },
        { title: '3. KL Distance From Independence', eq: 'I(X; Y) = D_KL(P_XY || P_X ⊗ P_Y) ≥ 0', tone: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)', y: 124 },
        { title: '4. Self-Information Limit', eq: 'I(X; X) = H(X) (since H(X|X) = 0)', tone: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)', y: 164 },
      ].map((card) => (
        <g key={card.title}>
          <rect x="490" y={card.y} width="300" height="34" rx="6" fill={card.bg} stroke={card.bd} />
          <text x="500" y={card.y + 13} fontSize="9.1" fontWeight="700" fill={card.tone}>
            {card.title}
          </text>
          <text x="500" y={card.y + 27} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {card.eq}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BscMutualInfoWorkedSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked 4-outcome binary symmetric channel with 25 percent flip noise computing H(X), H(Y), H(Y|X), H(X,Y), and Mutual Information I(X;Y)=0.189 bits"
    >
      {/* Left Card: 2x2 Joint Table */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Noisy Binary Channel (25% Flip Rate)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        {'Fair input X ∈ {0, 1}; output Y equals X with prob 0.75'}
      </text>

      <text x="146" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y = 0
      </text>
      <text x="236" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y = 1
      </text>
      <text x="330" y="72" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        H(Y | X=x)
      </text>

      <text x="54" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X = 0
      </text>
      <rect x="106" y="82" width="80" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="146" y="103" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.375
      </text>
      <rect x="196" y="82" width="80" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="236" y="103" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        0.125
      </text>
      <text x="330" y="103" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        0.811 bits
      </text>

      <text x="54" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X = 1
      </text>
      <rect x="106" y="122" width="80" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="146" y="143" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        0.125
      </text>
      <rect x="196" y="122" width="80" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="236" y="143" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.375
      </text>
      <text x="330" y="143" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        0.811 bits
      </text>

      <rect x="30" y="164" width="354" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Independent baseline P_X ⊗ P_Y = [0.25, 0.25, 0.25, 0.25]
      </text>

      {/* Right Card: Exact Two-Way Calculation */}
      <rect x="416" y="10" width="390" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="432" y="32" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Compute I(X; Y) Two Ways (Exact Match)
      </text>

      <rect x="432" y="48" width="358" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="446" y="66" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Method 1 — Entropy Subtraction
      </text>
      <text x="446" y="83" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        H(Y) - H(Y|X) = 1.000 - 0.811 = 0.189 bits
      </text>

      <rect x="432" y="100" width="358" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="446" y="118" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Method 2 — KL Divergence From Independence
      </text>
      <text x="446" y="135" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2(0.375)log₂1.5 + 2(0.125)log₂0.5 = 0.439 - 0.250 = 0.189b
      </text>

      <rect x="432" y="152" width="358" height="40" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="611" y="169" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Extremes: 50% flip ⇒ I = 0.000 · 0% flip ⇒ I = 1.000
      </text>
      <text x="611" y="184" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Joint H(X,Y) = 1.000 + 0.811 = 1.811 bits
      </text>
    </svg>
  );
}

function MarkovChainDpiSvg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Markov chain X to Y to Z illustrating the Data Processing Inequality I(X; Z) <= I(X; Y)"
    >
      <defs>
        <marker id="dpi-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="136" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Markov Chain X → Y → Z (Z depends on X ONLY through Y)
      </text>

      {/* Node X */}
      <rect x="44" y="46" width="164" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="126" y="66" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Raw Source X
      </text>
      <text x="126" y="82" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        e.g., clean label / input
      </text>

      <line x1="208" y1="69" x2="314" y2="69" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dpi-arr)" />
      <text x="261" y="60" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p(y | x)
      </text>

      {/* Node Y */}
      <rect x="320" y="46" width="180" height="46" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="410" y="66" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Observation Y
      </text>
      <text x="410" y="82" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        noisy channel / features
      </text>

      <line x1="500" y1="69" x2="606" y2="69" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dpi-arr)" />
      <text x="553" y="60" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        g(Y) or p(z | y)
      </text>

      {/* Node Z */}
      <rect x="612" y="46" width="164" height="46" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="694" y="66" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Post-Processed Z
      </text>
      <text x="694" y="82" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        summary / quantized rep
      </text>

      {/* Bottom Invariant */}
      <rect x="44" y="104" width="732" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="123" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Data Processing Inequality (DPI): I(X; Z) ≤ I(X; Y)  (Equality iff Z is a sufficient statistic of Y for X)
      </text>
    </svg>
  );
}

export const klDivergenceAndMutualInfoTopic: Topic = {
  id: 'kl-divergence-and-mutual-info',
  number: '2.2',
  title: 'KL Divergence, Cross-Entropy Loss & Mutual Information',
  summary:
    'Measure distribution mismatch with Kullback–Leibler (KL) divergence, prove Gibbs’ inequality via Jensen, unify Cross-Entropy loss with MLE, formalize Mutual Information & the Data Processing Inequality, and test live distributions.',
  status: 'ready',
  sections: [
    {
      id: 'kl-divergence-gibbs-crossentropy',
      number: '2.2.1',
      title: "Kullback–Leibler (KL) Divergence, Gibbs' Inequality & Cross-Entropy",
      depth: 'mechanism',
      summary:
        "Interpret KL divergence as excess compression bits, prove D_KL(P || Q) ≥ 0 via Jensen's inequality, analyze Forward vs. Reverse KL asymmetry, and stabilize Cross-Entropy loss with Log-Sum-Exp.",
      prerequisites: ['Section 2.1.2 (Joint & Conditional Entropy)'],
      terms: [
        'Kullback–Leibler (KL) Divergence',
        "Gibbs' Inequality",
        'Cross-Entropy H(P, Q)',
        'Forward vs. Reverse KL',
        'Log-Sum-Exp (LSE)',
      ],
      slides: [
        {
          id: 'kl-divergence-on-ramp',
          title: 'First Principles: Comparing Two Distributions With KL Divergence',
          subtitle: 'Plain-English definition, Cross-Entropy, and a worked binary calculation proving D_KL(P || Q) ≠ D_KL(Q || P)',
          tag: 'Concept · Opening On-Ramp',
          fragments: 2,
          takeaway:
            'Kullback–Leibler (KL) divergence D_KL(P || Q) measures the average extra bits paid when true distribution P is modeled by Q. Swapping P and Q changes the weighting, so D_KL(P || Q) ≠ D_KL(Q || P) in general.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KlBinaryOnRampSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Plain-English Definitions</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Recalling Section 2.1, surprisal is <MathFormula tex="-\log_2 p(x)" /> bits and entropy{' '}
                      <MathFormula tex="H(P) = \sum_x p(x)(-\log_2 p(x))" /> is its true average.{' '}
                      <strong>Cross-Entropy</strong> <MathFormula tex="H(P, Q) = \sum_x p(x)(-\log_2 q(x))" /> averages
                      a model’s predicted bit lengths <MathFormula tex="-\log_2 q(x)" /> over true samples{' '}
                      <MathFormula tex="x \sim P" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. KL Divergence = Extra Bits &amp; Asymmetry
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>KL divergence</strong>{' '}
                      <MathFormula tex="D_{\mathrm{KL}}(P \| Q) = H(P, Q) - H(P) = \sum_x p(x)\log_2\frac{p(x)}{q(x)}" />{' '}
                      measures the wasted bits caused by assuming <MathFormula tex="Q" /> instead of{' '}
                      <MathFormula tex="P" />. Because the average weights errors by <MathFormula tex="P" /> (not{' '}
                      <MathFormula tex="Q" />), our biased coin above gives{' '}
                      <MathFormula tex="0.531 \neq 0.737\text{ bits}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Section 2.1 answered how many bits a source requires when you know its <em>exact</em> probability
                distribution <MathFormula tex="P" />. In real engineering, you almost never know <MathFormula tex="P" />:
                your compressor, forecast, or Machine Learning (ML) model uses an approximation <MathFormula tex="Q" />{' '}
                instead. To measure how costly that mistake is, we compare two quantities: <strong>Cross-Entropy</strong>{' '}
                <MathFormula tex="H(P, Q)" /> (the average bit length you actually pay under <MathFormula tex="Q" />)
                and <strong>Kullback–Leibler (KL) divergence</strong> <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" />{' '}
                (only the excess bits above the optimal floor <MathFormula tex="H(P)" />).
              </p>
              <p>
                Work through the biased-coin example in the diagram step by step. The true coin lands Heads 90% of the
                time (<MathFormula tex="P = [0.90, 0.10]" />), so its true entropy is just{' '}
                <MathFormula tex="H(P) = 0.469\text{ bits}" />. If you mistakenly treat it as a fair coin (
                <MathFormula tex="Q = [0.50, 0.50]" />), every flip is billed <MathFormula tex="1.000\text{ bit}" />,
                giving Cross-Entropy <MathFormula tex="H(P, Q) = 1.000\text{ bit}" /> and KL penalty{' '}
                <MathFormula tex="1.000 - 0.469 = 0.531\text{ bits}" />.
              </p>
              <p>
                Now flip the order in Panel B to see why KL divergence is <em>not</em> a symmetric distance. The raw
                log-ratios merely change sign (<MathFormula tex="\pm 0.848" /> and <MathFormula tex="\mp 2.322" />),
                yet weighting them by the flat distribution <MathFormula tex="Q = [0.50, 0.50]" /> gives heavy weight
                to the large <MathFormula tex="+2.322\text{ bit}" /> term on Tails, producing{' '}
                <MathFormula tex="D_{\mathrm{KL}}(Q \| P) = 0.737\text{ bits} \neq 0.531\text{ bits}" />. Next, we
                apply this exact decomposition to a 4-symbol coding problem.
              </p>
            </>
          ),
          terms: ['Kullback–Leibler (KL) Divergence', 'Cross-Entropy H(P, Q)'],
          references: [
            {
              label: 'On Information and Sufficiency',
              authors: 'Kullback, S. & Leibler, R. A.',
              venue: 'The Annals of Mathematical Statistics, 22(1), pp. 79–86',
              year: 1951,
            },
          ],
        },
        {
          id: 'kl-divergence-relative-entropy',
          title: 'Kullback–Leibler (KL) Divergence: Excess Bits From Model Mismatch',
          subtitle: 'What happens when a source follows true PMF P, but we compress or predict using model Q?',
          tag: 'Mechanism · Relative Entropy',
          fragments: 2,
          takeaway:
            'Cross-Entropy H(P, Q) = H(P) + D_KL(P || Q) splits expected bit length into the irreducible entropy H(P) plus the non-negative KL mismatch penalty D_KL(P || Q).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KlCodePenaltySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Formal Definition &amp; Support Rule</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="D_{\mathrm{KL}}(P \| Q) = \sum_{x \in \mathcal{X}} p(x) \log_2 \frac{p(x)}{q(x)}" />.
                      If <MathFormula tex="p(x) &gt; 0" /> while <MathFormula tex="q(x) = 0" />, the term is{' '}
                      <MathFormula tex="+\infty" />; if <MathFormula tex="p(x) = 0" />,{' '}
                      <MathFormula tex="0 \log_2(0 / q(x)) = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Cross-Entropy Decomposition
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Expanding <MathFormula tex="\log_2(p/q) = \log_2 p - \log_2 q" /> gives{' '}
                      <MathFormula tex="H(P, Q) \triangleq -\sum_x p(x)\log_2 q(x) = H(P) + D_{\mathrm{KL}}(P \| Q)" />.
                      Since <MathFormula tex="H(P)" /> does not depend on <MathFormula tex="Q" />, minimizing{' '}
                      <MathFormula tex="H(P, Q)" /> minimizes <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Kullback and Leibler (1951) called <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" />{' '}
                <strong>relative entropy</strong> because it measures entropy relative to a reference model{' '}
                <MathFormula tex="Q" />. Extending our binary coin example to a 4-symbol telemetry source makes the
                coding trade-off tangible. In Panel A, the true distribution{' '}
                <MathFormula tex="P = [0.50, 0.25, 0.125, 0.125]" /> warrants optimal lengths of 1, 2, 3, and 3 bits,
                while a flat uniform model <MathFormula tex="Q = [0.25, 0.25, 0.25, 0.25]" /> assigns 2 bits to every
                symbol.
              </p>
              <p>
                Look at the rightmost column: using <MathFormula tex="Q" /> wastes <MathFormula tex="+1.0\text{ bit}" />{' '}
                on the frequent symbol <code>A</code> and saves <MathFormula tex="1.0\text{ bit}" /> on each of the rare
                symbols <code>C</code> and <code>D</code>. Because <code>A</code> arrives half the time while{' '}
                <code>C</code> and <code>D</code> together arrive only a quarter of the time, the weighted average is{' '}
                <MathFormula tex="0.5(+1) + 0.25(0) + 0.125(-1) + 0.125(-1) = +0.250\text{ bits}" />. Panel B visualizes
                this exact split: <MathFormula tex="H(P, Q) = 1.750 + 0.250 = 2.000\text{ bits}" />.
              </p>
              <p>
                One subtle note on this particular example: reversing the order gives{' '}
                <MathFormula tex="D_{\mathrm{KL}}(Q \| P) = 0.250\text{ bits}" /> too, solely as an arithmetic
                coincidence of these dyadic powers of two—never assume symmetry in general! Notice also the support rule
                when <MathFormula tex="q(x) = 0" />: if <MathFormula tex="p(x) &gt; 0" />, assigning zero probability
                leaves no codeword for <MathFormula tex="x" />, driving the penalty to{' '}
                <MathFormula tex="+\infty" />. Next, we prove that <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" /> can
                never be negative.
              </p>
            </>
          ),
          terms: ['Kullback–Leibler (KL) Divergence', 'Cross-Entropy H(P, Q)'],
          references: [
            {
              label: 'On Information and Sufficiency',
              authors: 'Kullback, S. & Leibler, R. A.',
              venue: 'The Annals of Mathematical Statistics, 22(1), pp. 79–86',
              year: 1951,
            },
          ],
        },
        {
          id: 'gibbs-inequality-jensen-proof',
          title: "Gibbs' Inequality: Why D_KL(P || Q) ≥ 0 Always Holds",
          subtitle: "A three-line proof via Jensen's inequality on strictly concave log₂(·)",
          tag: 'Mechanism · Fundamental Inequality',
          takeaway:
            "Gibbs' inequality guarantees D_KL(P || Q) ≥ 0 (with equality iff P = Q everywhere), which immediately implies H(P, Q) ≥ H(P) and H(Y|X) ≤ H(Y).",
          visual: (
            <Derivation
              title="Proof of Gibbs' Inequality: D_KL(P || Q) ≥ 0 with Equality iff P = Q"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Negate D_KL(P || Q) Over Support A = {x : p(x) > 0}',
                  tex: '-D_{\\mathrm{KL}}(P \\| Q) = \\sum_{x \\in A} p(x) \\log_2 \\frac{q(x)}{p(x)} = \\mathbb{E}_{X \\sim P}\\!\\left[ \\log_2 \\frac{q(X)}{p(X)} \\right]',
                  note: 'If any x ∈ A has q(x) = 0, then D_KL(P || Q) = +∞ ≥ 0 trivially. Otherwise q(x)/p(x) > 0 on A.',
                },
                {
                  label: "Step 2 — Apply Jensen's Inequality (log₂ Is Strictly Concave)",
                  tex: '\\sum_{x \\in A} p(x) \\log_2 \\frac{q(x)}{p(x)} \\le \\log_2 \\left( \\sum_{x \\in A} p(x) \\frac{q(x)}{p(x)} \\right) = \\log_2 \\left( \\sum_{x \\in A} q(x) \\right)',
                  note: 'Since d²/du² (log₂ u) < 0, E[log₂ Z] ≤ log₂(E[Z]), with equality iff Z = q(x)/p(x) is constant on A.',
                },
                {
                  label: 'Step 3 — Bound Sum of q(x) ≤ 1 and Flip Sign',
                  tex: '\\sum_{x \\in A} q(x) \\le \\sum_{x \\in \\mathcal{X}} q(x) = 1 \\implies -D_{\\mathrm{KL}}(P \\| Q) \\le \\log_2 1 = 0 \\implies D_{\\mathrm{KL}}(P \\| Q) \\ge 0',
                  note: 'Equality requires BOTH ∑_{x∈A} q(x) = 1 AND q(x)/p(x) = c constant on A, forcing c = 1 and thus P = Q everywhere!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Could a clever model <MathFormula tex="Q" /> ever shave a few bits <em>below</em>{' '}
                <MathFormula tex="H(P)" /> by guessing slightly shorter codes for common events and longer codes for
                rare ones? <strong>Gibbs’ Inequality</strong> proves the answer is no: averaging over the true source{' '}
                <MathFormula tex="P" />, <MathFormula tex="D_{\mathrm{KL}}(P \| Q) \ge 0" /> always, with zero if and
                only if <MathFormula tex="Q = P" /> everywhere.
              </p>
              <p>
                Follow the three steps above: first flip the sign so the ratio reads{' '}
                <MathFormula tex="q(x)/p(x)" /> inside the logarithm. Next, apply <strong>Jensen’s inequality</strong>{' '}
                (recalling from Section 2.1 that because <MathFormula tex="\log_2" /> bends strictly downward, the
                average of logs never exceeds the log of the average). Finally, the <MathFormula tex="p(x)" /> terms
                cancel cleanly inside the sum, leaving <MathFormula tex="\sum_{x \in A} q(x) \le 1" /> whose base-2
                logarithm is at most <MathFormula tex="0" />. Flipping the sign back completes the proof.
              </p>
              <p>
                Three major theorems fall out immediately as one-line corollaries: Cross-Entropy obeys{' '}
                <MathFormula tex="H(P, Q) \ge H(P)" />; plugging in uniform <MathFormula tex="Q = U" /> recovers{' '}
                <MathFormula tex="H(P) \le \log_2 |\mathcal{X}|" />; and comparing a joint distribution{' '}
                <MathFormula tex="P_{XY}" /> to independent <MathFormula tex="P_X \otimes P_Y" /> proves Mutual
                Information is non-negative and conditioning reduces entropy. Next, we examine what KL’s asymmetry does
                to optimization geometry.
              </p>
            </>
          ),
          terms: ["Gibbs' Inequality"],
          references: [
            {
              label: 'Elements of Information Theory (2nd ed.) — Theorem 2.6.3',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience',
              year: 2006,
            },
          ],
        },
        {
          id: 'kl-asymmetry-forward-vs-reverse',
          title: 'Why KL Is NOT a Metric: Forward (Mode-Covering) vs. Reverse (Mode-Seeking)',
          subtitle: 'D_KL(P || Q) ≠ D_KL(Q || P) drives completely opposite failure modes when approximating complex distributions',
          tag: 'Mechanism · Optimization Geometry',
          fragments: 2,
          takeaway:
            'KL fails symmetry and the triangle inequality: minimizing Forward KL D_KL(P || Q) covers all modes of P (zero-avoiding), while Reverse KL D_KL(Q || P) locks onto a single mode (zero-forcing).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ForwardVsReverseKlSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Forward KL: Zero-Avoiding (Supervised Learning)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Expectation is over <MathFormula tex="P" />: if <MathFormula tex="P(x) &gt; 0" />,{' '}
                      <MathFormula tex="Q" /> dare not assign zero mass or loss explodes to <MathFormula tex="+\infty" />.
                      Unimodal <MathFormula tex="Q" /> stretches across both peaks—placing mass in low-density valleys.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Reverse KL: Zero-Forcing (Variational Inference)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Expectation is over <MathFormula tex="Q" />: wherever <MathFormula tex="P(x)" /> is tiny,{' '}
                      <MathFormula tex="Q(x)" /> is pushed to zero. A unimodal <MathFormula tex="Q" /> snaps tightly
                      onto one high-probability mode and ignores the rest!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Earlier we saw numerically that <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" /> and{' '}
                <MathFormula tex="D_{\mathrm{KL}}(Q \| P)" /> can disagree. A true mathematical distance metric must
                be symmetric and obey the triangle inequality, and KL divergence violates <em>both</em>. In real Machine
                Learning (ML), choosing which argument goes first completely changes what a limited model{' '}
                <MathFormula tex="Q" /> learns when fitting a complex, multi-peaked true distribution{' '}
                <MathFormula tex="P" />.
              </p>
              <p>
                Panel A shows <strong>Forward KL</strong> <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" />, which weights
                every point by <MathFormula tex="P(x)" />. Wherever the true data has mass,{' '}
                <MathFormula tex="Q(x)" /> cannot collapse to zero without blowing the loss up to{' '}
                <MathFormula tex="+\infty" />. A single-bell model therefore stretches wide to cover both modes—even if
                that puts unwanted probability mass in the empty valley between them. This is the exact objective of
                supervised Cross-Entropy training.
              </p>
              <p>
                Panel B flips the arguments to <strong>Reverse KL</strong> <MathFormula tex="D_{\mathrm{KL}}(Q \| P)" />,
                which weights errors by <MathFormula tex="Q(x)" />. Setting <MathFormula tex="Q(x) \approx 0" /> in the
                valley or on the second peak costs nothing, so the optimizer locks tightly onto one sharp mode and
                quietly drops the other. That mode-seeking trade-off powers Variational Inference and Reinforcement
                Learning from Human Feedback (RLHF). Next, we translate Cross-Entropy into numerically stable code.
              </p>
              <Callout kind="invariant" title="Symmetric Alternatives: Jensen–Shannon (JS) Divergence">
                When you need a symmetric bounded divergence, use the <strong>Jensen–Shannon (JS) Divergence</strong>:{' '}
                <MathFormula tex="D_{\mathrm{JS}}(P \| Q) = \frac{1}{2} D_{\mathrm{KL}}(P \| M) + \frac{1}{2} D_{\mathrm{KL}}(Q \| M)" />{' '}
                where <MathFormula tex="M = \frac{1}{2}(P + Q)" />. It is always symmetric, bounded in{' '}
                <MathFormula tex="[0, 1]\text{ bit}" />, never blows up on disjoint supports, and{' '}
                <MathFormula tex="\sqrt{D_{\mathrm{JS}}}" /> is a true metric!
              </Callout>
            </>
          ),
          terms: ['Forward vs. Reverse KL'],
        },
        {
          id: 'cross-entropy-mle-lse-stability',
          title: 'Cross-Entropy in ML & LLMs: Maximum Likelihood & Log-Sum-Exp Stability',
          subtitle: 'Why minimizing Cross-Entropy equals Maximum Likelihood Estimation (MLE) — and how naive Softmax overflows',
          tag: 'Mechanism · Training Loss & Numerics',
          takeaway:
            'Minimizing empirical Cross-Entropy equals Maximum Likelihood Estimation (MLE) and Forward KL minimization; production kernels fuse Log-Sum-Exp (LSE) to prevent 16-bit Floating Point (FP16) overflow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.78rem' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Quick terms:</strong> <strong>Logits</strong> (<MathFormula tex="z" />) are a neural layer’s
                  raw unnormalized scores; <strong>softmax</strong> converts logits into probabilities{' '}
                  <MathFormula tex="q_i = e^{z_i} / \sum_j e^{z_j}" />. <strong>FP16/FP32</strong> are 16-bit and 32-bit
                  IEEE-754 floating-point formats; <strong>MLE</strong> picks parameters maximizing dataset probability.
                </p>
              </div>
              <CodeWalkthrough
                title="Numerically Stable Cross-Entropy via Log-Sum-Exp (LSE) in Python"
                filename="stable_cross_entropy.py"
                language="python"
                code={`import math

def naive_cross_entropy_nats(logits: list[float], target_idx: int) -> float:
    # DANGEROUS in FP16 (max ~ 65504) if any logit > 11.09, or FP32 if > 88.72!
    exps = [math.exp(z) for z in logits]
    probs = [e / sum(exps) for e in exps]
    return -math.log(probs[target_idx])

def stable_cross_entropy_nats(logits: list[float], target_idx: int) -> float:
    # Shift by m = max(logits): softmax(z) == softmax(z - m) identically!
    m = max(logits)
    sum_exp = sum(math.exp(z - m) for z in logits)
    log_z = m + math.log(sum_exp)       # Log-Sum-Exp (LSE) normalization
    return log_z - logits[target_idx]   # -log q_theta(y | x) in nats`}
                steps={[
                  {
                    title: '1. Why Naive Softmax Explodes in Half Precision',
                    lines: [3, 4, 5, 6, 7],
                    tag: 'Overflow Pitfall',
                    explanation:
                      'In 16-bit Floating Point (FP16), exp(12) = 162,754 overflows to +inf, producing inf / inf = NaN! Even in FP32, exp(89) overflows.',
                  },
                  {
                    title: '2. Shift-Invariance Trick (z - max(z))',
                    lines: [9, 10, 11, 12],
                    tag: 'Log-Sum-Exp (LSE)',
                    explanation:
                      'Factoring out e^m ensures every exponent z - m ≤ 0, so exp(z - m) ∈ (0, 1] can NEVER overflow, and at least one term equals exp(0) = 1 so sum_exp ≥ 1 (no division by zero!).',
                  },
                  {
                    title: '3. Fused Log-Softmax Cancels exp/log Round-Trip',
                    lines: [13, 14],
                    tag: 'Production Loss',
                    explanation:
                      'Computing log_z - logits[target_idx] directly avoids underflowing small target probabilities to 0 before taking -log(0) = +inf.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why do classifiers and autoregressive Large Language Models (LLMs) universally minimize Cross-Entropy
                loss? Given <MathFormula tex="N" /> independent, identically distributed (i.i.d.) training pairs{' '}
                <MathFormula tex="(x_i, y_i)" /> drawn from empirical distribution <MathFormula tex="\hat{P}" />, the
                average negative log-likelihood equals the exact decomposition we just proved:
              </p>
              <MathFormula
                display
                tex="\frac{1}{N}\sum_{i=1}^N -\log q_\theta(y_i \mid x_i) = H(\hat{P}, Q_\theta) = H(\hat{P}) + D_{\mathrm{KL}}(\hat{P} \| Q_\theta)"
              />
              <p>
                Because the data entropy <MathFormula tex="H(\hat{P})" /> is fixed with respect to model weights{' '}
                <MathFormula tex="\theta" />, minimizing Cross-Entropy simultaneously maximizes dataset likelihood (
                <strong>Maximum Likelihood Estimation, MLE</strong>) and minimizes Forward KL{' '}
                <MathFormula tex="D_{\mathrm{KL}}(\hat{P} \| Q_\theta)" />.
              </p>
              <p>
                In actual GPU code, however, the naive formula overflows easily: in FP16,{' '}
                <MathFormula tex="e^{12} \approx 162{,}754" /> exceeds the maximum representable value (65,504),
                producing <code>inf / inf = NaN</code>. Subtracting <MathFormula tex="m = \max(z)" /> leaves softmax
                mathematically unchanged while clamping every exponent to <MathFormula tex="\le 0" />, and returning{' '}
                <code>log_z - logits[target_idx]</code> avoids underflowing small probabilities to zero before taking a
                logarithm.
              </p>
              <Callout kind="production" title="PyTorch F.cross_entropy &amp; Bits-to-Nats">
                PyTorch’s <code>F.cross_entropy(logits, target)</code> operates in <strong>nats</strong> (natural log)
                and expects raw unnormalized logits—never pass <code>softmax(logits)</code> into it, or you lose the
                fused Log-Sum-Exp guarantee and apply softmax twice! Divide nats by <MathFormula tex="\ln 2" /> to
                convert to bits.
              </Callout>
            </>
          ),
          terms: ['Log-Sum-Exp (LSE)'],
        },
        {
          id: 'check-kl-gibbs-crossentropy',
          title: "Diagnostic Check: KL Divergence, Gibbs' Inequality & Cross-Entropy",
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'Cross-Entropy H(P, Q) equals H(P) + D_KL(P || Q) ≥ H(P); assigning Q(x) = 0 where P(x) > 0 drives Forward KL to +∞ while Reverse KL may remain finite.',
          visual: (
            <CheckQuestion
              scenario="True distribution P has Shannon entropy H(P) = 1.75 bits over {A, B, C, D}, with P(D) = 0.125. Model Q assigns Q(D) = 0 while matching A and B."
              prompt="What is true about Forward KL D_KL(P || Q), Cross-Entropy H(P, Q), and Reverse KL D_KL(Q || P)?"
              options={[
                {
                  id: 'a',
                  label: 'D_KL(P || Q) = +∞ and H(P, Q) = +∞, while D_KL(Q || P) can remain finite',
                  detail: 'P(D)·log₂(P(D)/0) diverges in Forward KL, whereas Q(D)·log₂(0/P(D)) = 0 in Reverse KL.',
                },
                {
                  id: 'b',
                  label: 'D_KL(P || Q) = D_KL(Q || P) = +∞ because KL divergence is symmetric',
                  detail: 'KL divergence is strictly asymmetric; swapping P and Q changes the weighting distribution.',
                },
                {
                  id: 'c',
                  label: 'H(P, Q) < H(P) because Q saves bits by assigning zero code length to D',
                  detail: 'Violates Gibbs’ Inequality: H(P, Q) = H(P) + D_KL(P || Q) ≥ H(P) always.',
                },
                {
                  id: 'd',
                  label: 'D_KL(P || Q) = -0.125 bits because Q drops a rare symbol',
                  detail: 'Gibbs’ Inequality forbids negative KL divergence for any distributions P and Q.',
                },
              ]}
              correctId="a"
              explanation="Because P(D) = 0.125 > 0 and Q(D) = 0, Forward KL includes 0.125 · log₂(0.125 / 0) = +∞, making both D_KL(P || Q) and H(P, Q) = H(P) + D_KL(P || Q) diverge to +∞. Reverse KL D_KL(Q || P) weights terms by Q(x), so the D term is 0 · log₂(0 / 0.125) = 0 and Reverse KL stays finite (illustrating why Forward KL is zero-avoiding and Reverse KL is zero-forcing)."
            />
          ),
          notes: (
            <>
              <p>
                Trace symbol <code>D</code> directly inside both KL formulas. In Forward KL{' '}
                <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" />, the outer weight is <MathFormula tex="P(D) = 0.125" />,
                multiplying <MathFormula tex="\log_2(0.125 / 0) = +\infty" />. That single blind spot sends both Forward
                KL and Cross-Entropy <MathFormula tex="H(P, Q)" /> to <MathFormula tex="+\infty" />.
              </p>
              <p>
                By contrast, Reverse KL <MathFormula tex="D_{\mathrm{KL}}(Q \| P)" /> weights symbol <code>D</code> by{' '}
                <MathFormula tex="Q(D) = 0" />, and <MathFormula tex="0 \log_2(0 / 0.125) = 0" /> keeps Reverse KL
                finite. Options C and D are both impossible by Gibbs’ Inequality, which forbids negative KL divergence
                or Cross-Entropy below <MathFormula tex="H(P)" />. Next, Section 2.2.2 uses KL divergence to measure how
                many bits two random variables share.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mutual-information-and-dpi',
      number: '2.2.2',
      title: 'Mutual Information I(X; Y) & The Data Processing Inequality',
      depth: 'internals',
      summary:
        'Unify Mutual Information via KL divergence from independence and the Information Diagram, then prove the Data Processing Inequality (DPI) for Markov chains X → Y → Z.',
      prerequisites: ['Section 2.2.1 (KL Divergence & Gibbs’ Inequality)'],
      terms: ['Mutual Information I(X; Y)', 'Information Diagram', 'Data Processing Inequality (DPI)'],
      slides: [
        {
          id: 'mutual-information-information-diagram',
          title: 'Mutual Information I(X; Y): Shared Bits Between Random Variables',
          subtitle: 'Measuring statistical dependence as KL divergence from the independent product P_X ⊗ P_Y',
          tag: 'Internals · Dependence Measure',
          fragments: 2,
          takeaway:
            'I(X; Y) = D_KL(P_XY || P_X ⊗ P_Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) is symmetric, non-negative, and vanishes if and only if X and Y are independent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MutualInformationVennSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Independence Test via Gibbs’ Inequality</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Defining <MathFormula tex="I(X; Y) \triangleq D_{\mathrm{KL}}(P_{XY} \| P_X \otimes P_Y)" />{' '}
                      immediately proves <MathFormula tex="I(X; Y) \ge 0" />, with <MathFormula tex="I(X; Y) = 0" />{' '}
                      iff <MathFormula tex="P_{XY} = P_X \otimes P_Y" /> (<MathFormula tex="X \perp Y" />)! Unlike
                      Pearson correlation, <MathFormula tex="I(X; Y)" /> captures <em>any</em> nonlinear dependence.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Symmetry &amp; Reduction in Uncertainty
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Although <MathFormula tex="H(X \mid Y) \neq H(Y \mid X)" /> in general,{' '}
                      <MathFormula tex="I(X; Y) = I(Y; X)" /> is always symmetric: observing <MathFormula tex="Y" />{' '}
                      reduces uncertainty in <MathFormula tex="X" /> by the exact same number of bits that observing{' '}
                      <MathFormula tex="X" /> reduces uncertainty in <MathFormula tex="Y" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything we built in Sections 2.1 and 2.2.1 now clicks together into one unified measure of dependence:
                <strong>Mutual Information</strong> <MathFormula tex="I(X; Y)" />. Viewing it as{' '}
                <MathFormula tex="D_{\mathrm{KL}}(P_{XY} \| P_X \otimes P_Y)" /> compares the true joint distribution to
                what it would look like if <MathFormula tex="X" /> and <MathFormula tex="Y" /> were completely
                independent. By Gibbs’ Inequality, <MathFormula tex="I(X; Y) \ge 0" /> always, and it equals zero if and
                only if <MathFormula tex="X" /> and <MathFormula tex="Y" /> are statistically independent.
              </p>
              <p>
                Look at the overlapping Venn diagram on the left: the center lens is shared uncertainty. Subtracting it
                from <MathFormula tex="H(X)" /> leaves <MathFormula tex="H(X \mid Y)" />, and subtracting it from{' '}
                <MathFormula tex="H(Y)" /> leaves <MathFormula tex="H(Y \mid X)" />. That proves two big facts at once:
                first, conditioning reduces entropy (<MathFormula tex="H(Y) - H(Y \mid X) = I(X; Y) \ge 0" />), and
                second, <MathFormula tex="I(X; Y)" /> is strictly symmetric even when conditional entropies are not.
              </p>
              <p>
                Unlike Pearson linear correlation <MathFormula tex="\rho(X, Y)" />, Mutual Information detects any
                nonlinear relationship: if <MathFormula tex="X" /> is uniform on{' '}
                <MathFormula tex="\{-1, 0, +1\}" /> and <MathFormula tex="Y = X^2" />, linear correlation is{' '}
                <MathFormula tex="0" />, yet <MathFormula tex="I(X; Y) = H_2(1/3) \approx 0.918\text{ bits}" />. Next,
                we plug concrete numbers into a 2×2 noisy channel table to verify both formulas side by side.
              </p>
              <Callout kind="pitfall" title="3-Variable Venn Diagram Warning">
                For 2 variables, every region of the Information Diagram is non-negative. For <strong>3 or more</strong>{' '}
                variables <MathFormula tex="(X, Y, Z)" />, the center interaction term{' '}
                <MathFormula tex="I(X; Y; Z) = I(X; Y) - I(X; Y \mid Z)" /> can become <strong>negative</strong> (for
                example, XOR: <MathFormula tex="Z = X \oplus Y" /> where <MathFormula tex="X, Y" /> are independent fair
                coins gives <MathFormula tex="I(X; Y) = 0" /> yet <MathFormula tex="I(X; Y \mid Z) = 1\text{ bit}" />!).
              </Callout>
            </>
          ),
          terms: ['Mutual Information I(X; Y)', 'Information Diagram'],
          references: [
            {
              label: 'Elements of Information Theory (2nd ed.) — Sections 2.3–2.4',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience',
              year: 2006,
            },
          ],
        },
        {
          id: 'mutual-information-worked-example',
          title: 'Worked Example: Mutual Information on a Noisy Binary Channel',
          subtitle: 'Hand-verifying I(X; Y) = 0.189 bits via both entropy subtraction and KL divergence from independence',
          tag: 'Internals · Worked Calculation',
          takeaway:
            'A fair input X sent through a binary channel that flips bits 25% of the time shares exactly I(X; Y) = 0.189 bits between input and output—far below 1 bit, yet strictly above 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BscMutualInfoWorkedSvg />
              <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Check the row math:</strong> Given <MathFormula tex="X = 0" />, output probabilities are{' '}
                  <MathFormula tex="[0.375/0.50, 0.125/0.50] = [0.75, 0.25]" />. Its conditional entropy is{' '}
                  <MathFormula tex="H_2(0.25) = -0.75\log_2 0.75 - 0.25\log_2 0.25 = 0.3113 + 0.5000 = 0.811\text{ bits}" />.
                  Because the channel preserves symmetry, marginal <MathFormula tex="P_Y = [0.5, 0.5]" /> has{' '}
                  <MathFormula tex="H(Y) = 1.000\text{ bit}" />, leaving{' '}
                  <MathFormula tex="1.000 - 0.811 = 0.189\text{ bits}" /> of shared signal.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Nothing cements an identity like computing both sides by hand and watching them land on the exact same
                decimal. In Panel A, a sender transmits a fair coin <MathFormula tex="X \in \{0, 1\}" /> across a noisy
                wire that leaves the bit intact 75% of the time and flips it 25% of the time. That yields diagonal joint
                probabilities <MathFormula tex="0.5 \times 0.75 = 0.375" /> and off-diagonal error probabilities{' '}
                <MathFormula tex="0.5 \times 0.25 = 0.125" />.
              </p>
              <p>
                In Panel B, Method 1 subtracts the channel’s remaining uncertainty{' '}
                <MathFormula tex="H(Y \mid X) = H_2(0.25) = 0.811\text{ bits}" /> from the output entropy{' '}
                <MathFormula tex="H(Y) = 1.000\text{ bit}" />, yielding <MathFormula tex="0.189\text{ bits}" />.
                Method 2 plugs all four cells directly into{' '}
                <MathFormula tex="D_{\mathrm{KL}}(P_{XY} \| P_X \otimes P_Y)" /> against the independent flat baseline{' '}
                <MathFormula tex="0.25" />: the two diagonal cells add <MathFormula tex="+0.439" />, the two error cells
                subtract <MathFormula tex="-0.250" />, and their sum hits the exact same{' '}
                <MathFormula tex="0.189\text{ bits}" />.
              </p>
              <p>
                Notice how cleanly the extremes behave: at a 0% flip rate, the off-diagonals vanish and{' '}
                <MathFormula tex="I(X; Y) = 1.000\text{ bit}" />; at a 50% flip rate, every cell equals{' '}
                <MathFormula tex="0.25" /> and <MathFormula tex="I(X; Y) = 0.000\text{ bits}" />. Next, we ask whether
                any post-processing algorithm applied to <MathFormula tex="Y" /> can ever boost that{' '}
                <MathFormula tex="0.189\text{ bits}" /> back up.
              </p>
            </>
          ),
        },
        {
          id: 'data-processing-inequality-proof',
          title: 'The Data Processing Inequality (DPI): Post-Processing Cannot Create Bits',
          subtitle: 'Why no clever algorithm or neural layer Z = g(Y) can extract more about X than Y already holds',
          tag: 'Internals · Markov Chain Theorem',
          takeaway:
            'For any Markov chain X → Y → Z, the Data Processing Inequality (DPI) guarantees I(X; Z) ≤ I(X; Y) — post-processing can preserve or lose information, never create it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MarkovChainDpiSvg />
              <div className="panel-box" style={{ padding: '0.45rem 0.78rem' }}>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Key terms:</strong> A <strong>Markov chain</strong>{' '}
                  <MathFormula tex="X \to Y \to Z" /> means <MathFormula tex="Z" /> is conditionally independent of{' '}
                  <MathFormula tex="X" /> given <MathFormula tex="Y" /> (it sees only <MathFormula tex="Y" />, never{' '}
                  <MathFormula tex="X" /> directly). A <strong>sufficient statistic</strong> is a summary{' '}
                  <MathFormula tex="Z" /> that keeps every bit <MathFormula tex="Y" /> carries about{' '}
                  <MathFormula tex="X" /> (<MathFormula tex="I(X; Z) = I(X; Y)" />).
                </p>
              </div>
              <Derivation
                title="Proof of the Data Processing Inequality (DPI): X → Y → Z ⇒ I(X; Z) ≤ I(X; Y)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Step 1 — Expand I(X; Y, Z) in Two Orders via the Chain Rule',
                    tex: 'I(X; Y, Z) = I(X; Z) + I(X; Y \\mid Z) = I(X; Y) + I(X; Z \\mid Y)',
                    note: 'The Chain Rule for Mutual Information follows directly from H(X|Y,Z) and H(X|Y).',
                  },
                  {
                    label: 'Step 2 — Apply Markov Conditional Independence (X ⊥ Z | Y)',
                    tex: 'X \\to Y \\to Z \\implies p(x, z \\mid y) = p(x \\mid y)\\,p(z \\mid y) \\implies I(X; Z \\mid Y) = 0',
                    note: 'Because Z depends on X solely through Y, once Y is known, Z carries zero extra bits about X.',
                  },
                  {
                    label: 'Step 3 — Drop Non-Negative I(X; Y | Z) ≥ 0',
                    tex: 'I(X; Z) + \\underbrace{I(X; Y \\mid Z)}_{\\ge\\, 0} = I(X; Y) \\implies I(X; Z) \\le I(X; Y)',
                    note: 'Equality holds iff I(X; Y | Z) = 0 (i.e., X → Z → Y is also Markov—Z is a sufficient statistic of Y for X)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you receive the noisy output <MathFormula tex="Y" /> from the previous slide—carrying just{' '}
                <MathFormula tex="0.189\text{ bits}" /> about the true input <MathFormula tex="X" />—and pass{' '}
                <MathFormula tex="Y" /> through a clever filter, compressor, or deep neural network{' '}
                <MathFormula tex="Z = g(Y)" /> that never peeks at <MathFormula tex="X" />. Because{' '}
                <MathFormula tex="X \to Y \to Z" /> forms a Markov chain, the{' '}
                <strong>Data Processing Inequality (DPI)</strong> forbids creating information out of thin air:{' '}
                <MathFormula tex="I(X; Z) \le I(X; Y)" /> always.
              </p>
              <p>
                Walk through the proof above: the Mutual Information chain rule expands{' '}
                <MathFormula tex="I(X; Y, Z)" /> in two orders. Because <MathFormula tex="Z" /> depends on{' '}
                <MathFormula tex="X" /> only through <MathFormula tex="Y" />, knowing <MathFormula tex="Y" /> leaves{' '}
                <MathFormula tex="Z" /> with zero additional information about <MathFormula tex="X" /> (
                <MathFormula tex="I(X; Z \mid Y) = 0" />). Dropping the remaining non-negative term{' '}
                <MathFormula tex="I(X; Y \mid Z) \ge 0" /> immediately yields <MathFormula tex="I(X; Z) \le I(X; Y)" />.
              </p>
              <p>
                If deep networks cannot increase mutual information about label <MathFormula tex="X" />, why do we
                stack so many layers? Because raw inputs <MathFormula tex="Y" /> bury <MathFormula tex="X" /> inside
                irrelevant nuisance variations. Useful representations discard nuisance entropy while preserving{' '}
                <MathFormula tex="I(X; Z) \approx I(X; Y)" /> in a simpler, linearly separable geometry. Section 2.2.3
                surveys how modern AI systems exploit all three Chapter 2 metrics and puts them into your hands
                interactively.
              </p>
            </>
          ),
          terms: ['Data Processing Inequality (DPI)'],
          references: [
            {
              label: 'Elements of Information Theory (2nd ed.) — Theorem 2.8.1',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience',
              year: 2006,
            },
          ],
        },
      ],
    },
    {
      id: 'ml-sota-and-entropy-kl-lab',
      number: '2.2.3',
      title: 'Modern ML Applications, Interactive Lab & Synthesis Check',
      depth: 'sota',
      summary:
        'Connect entropy, KL divergence, and mutual information to Variational Autoencoders (VAE), Reinforcement Learning from Human Feedback (RLHF), Contrastive Noise-Contrastive Estimation (InfoNCE), and Bits Per Byte (BPB), then run the interactive POE lab.',
      prerequisites: ['Section 2.2.1 (KL Divergence)', 'Section 2.2.2 (Mutual Information & DPI)'],
      terms: [
        'Evidence Lower Bound (ELBO)',
        'Information Bottleneck',
        'InfoNCE Contrastive Bound',
        'Bits Per Byte (BPB)',
      ],
      slides: [
        {
          id: 'sota-ml-information-frontier',
          title: 'Information Theory in Modern Machine Learning (ML) & Large Language Models (LLMs)',
          subtitle:
            'How Variational Autoencoder (VAE) Evidence Lower Bounds (ELBO), Reinforcement Learning from Human Feedback (RLHF), Noise-Contrastive Estimation (InfoNCE), and Bits Per Byte (BPB) operationalize Chapter 2',
          tag: 'SOTA · ML & LLM Systems',
          fragments: 3,
          takeaway:
            'Modern AI systems balance compression, generation, and alignment through explicit KL regularizers (VAE ELBO, RLHF) and Mutual Information bounds (InfoNCE), evaluated via tokenizer-free Bits Per Byte (BPB).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. VAE ELBO &amp; Information Bottleneck</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A Variational Autoencoder (VAE) maximizes the Evidence Lower Bound (ELBO):{' '}
                    <MathFormula tex="\mathbb{E}_{q}[\log p_\theta(x \mid z)] - D_{\mathrm{KL}}(q_\phi(z \mid x) \| p(z))" />.
                    The KL term penalizes excess latent bits (rate), while the Information Bottleneck minimizes{' '}
                    <MathFormula tex="I(X; Z) - \beta I(Z; Y)" />.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. RLHF KL Penalty &amp; Mode Collapse
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Reinforcement Learning from Human Feedback (RLHF) maximizes reward minus{' '}
                    <MathFormula tex="\beta\, D_{\mathrm{KL}}(\pi_\theta \| \pi_{\text{ref}})" /> (Reverse KL!).
                    Keeping <MathFormula tex="\beta &gt; 0" /> anchors <MathFormula tex="\pi_\theta" /> to the reference
                    policy’s support so reward-model flaws don’t collapse fluency.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. InfoNCE &amp; Tokenizer-Free BPB
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Self-supervised Noise-Contrastive Estimation (InfoNCE) with <MathFormula tex="K" /> negatives
                    satisfies <MathFormula tex="I(X; Y) \ge \log K - \mathcal{L}_{\text{InfoNCE}}" /> (here{' '}
                    <MathFormula tex="\mathcal{L}_{\text{InfoNCE}}" /> is the contrastive cross-entropy loss). For LLM
                    comparison across vocabularies, <strong>Bits Per Byte (BPB)</strong> converts raw UTF-8 cross-entropy
                    nats into <MathFormula tex="\text{loss}_{\text{nats}} \cdot \frac{\text{tokens}}{\text{bytes} \cdot \ln 2}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every quantity from Chapter 2 sits directly inside the loss functions of frontier AI systems. In Card 1,
                a Variational Autoencoder (VAE) balances faithful reconstruction against a KL penalty that prices how
                many bits its latent code <MathFormula tex="z" /> uses above a simple prior <MathFormula tex="p(z)" />.
                The Information Bottleneck generalizes that exact trade-off: squeeze out irrelevant bits{' '}
                <MathFormula tex="I(X; Z)" /> while keeping predictive bits <MathFormula tex="I(Z; Y)" /> intact.
              </p>
              <p>
                In Card 2, Reinforcement Learning from Human Feedback (RLHF) adds a <em>Reverse KL</em> penalty{' '}
                <MathFormula tex="\beta D_{\mathrm{KL}}(\pi_\theta \| \pi_{\text{ref}})" /> to stop a fine-tuned Large
                Language Model (LLM) from drifting off the manifold of fluent text while gaming a noisy reward model.
                Because Reverse KL is zero-forcing, it keeps the policy firmly inside the reference model’s support.
              </p>
              <p>
                In Card 3, contrastive pretraining (InfoNCE) sidesteps estimating high-dimensional Mutual Information
                directly by turning it into a <MathFormula tex="(K+1)" />-way Cross-Entropy classification problem. And
                when comparing two LLMs with different tokenizers, raw token perplexity is apples-to-oranges because a
                bigger vocabulary packs more characters per token; dividing total bits by UTF-8 bytes yields{' '}
                <strong>Bits Per Byte (BPB)</strong>, a fair tokenizer-independent compression score. Next, test all four
                KL regimes hands-on in the interactive lab.
              </p>
              <Callout kind="research" title="Lineage: From Shannon 1948 to Modern Representation Learning">
                Tishby, Pereira, &amp; Bialek (1999) framed representation learning as the{' '}
                <strong>Information Bottleneck</strong> trade-off between compression <MathFormula tex="I(X; Z)" /> and
                predictive relevance <MathFormula tex="I(Z; Y)" />. Later, Oord, Li, &amp; Vinyals (2018) showed
                minimizing the contrastive InfoNCE loss maximizes a tractable lower bound on{' '}
                <MathFormula tex="I(X; Y)" />.
              </Callout>
            </>
          ),
          terms: [
            'Evidence Lower Bound (ELBO)',
            'Information Bottleneck',
            'InfoNCE Contrastive Bound',
            'Bits Per Byte (BPB)',
          ],
          references: [
            {
              label: 'The Information Bottleneck Method',
              authors: 'Tishby, N., Pereira, F. C., & Bialek, W.',
              venue: 'Proceedings of the 37th Annual Allerton Conference, pp. 368–377',
              year: 1999,
            },
            {
              label: 'Representation Learning with Contrastive Predictive Coding',
              authors: 'Oord, A. v. d., Li, Y., & Vinyals, O.',
              venue: 'arXiv:1807.03748',
              year: 2018,
            },
          ],
        },
        {
          id: 'entropy-kl-divergence-lab',
          title: 'Interactive Lab: Shannon Entropy, Cross-Entropy & KL Asymmetry',
          subtitle: 'Predict at Step 0 first, then reveal pointwise surprisal, Cross-Entropy, Forward KL & Reverse KL',
          tag: 'Interactive Lab · POE Explorer',
          takeaway:
            'Cross-Entropy equals H(P) + D_KL(P || Q) ≥ H(P); Forward KL blows up when Q assigns zero probability to a support point of P, while Reverse KL ignores missing modes.',
          visual: <EntropyKlDivergenceLab />,
          notes: (
            <>
              <p>
                Use this interactive lab in <strong>Predict–Observe–Explain (POE)</strong> order: pick a preset, lock
                in a prediction while the right-hand metrics remain hidden, and then advance one step at a time to watch
                pointwise surprisal, Cross-Entropy, Forward KL, and Reverse KL reveal themselves. Predicting before
                clicking forces your intuition to confront where symmetry fails.
              </p>
              <p>
                Preset 1 reproduces our 4-symbol coding example (<MathFormula tex="H(P, Q) = 2.000 = 1.750 + 0.250" />),
                and Preset 4 confirms Gibbs’ Equality when <MathFormula tex="Q = P" /> (both KL directions drop to{' '}
                <MathFormula tex="0.000\text{ bits}" />). The sharpest surprises live in the middle two presets: in
                Preset 2, setting <MathFormula tex="Q(D) = 0" /> explodes Forward KL to <MathFormula tex="+\infty" />{' '}
                while Reverse KL stays calm at <MathFormula tex="0.250\text{ bits}" />.
              </p>
              <p>
                In Preset 3, both distributions are strictly positive everywhere, yet starving mode{' '}
                <code>D</code> drives Forward KL to <MathFormula tex="1.003\text{ bits}" /> versus just{' '}
                <MathFormula tex="0.606\text{ bits}" /> for Reverse KL—a clean finite illustration of mode-covering
                versus mode-seeking pressure. Finish the chapter with one final diagnostic check on Mutual Information
                and the Data Processing Inequality.
              </p>
            </>
          ),
        },
        {
          id: 'check-mutual-info-dpi',
          title: 'Diagnostic Check: Mutual Information & Data Processing Inequality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'In any Markov chain X → Y → Z, deterministic or randomized post-processing Z = g(Y) can never satisfy I(X; Z) > I(X; Y).',
          visual: (
            <CheckQuestion
              scenario="Raw label X passes through a noisy channel to produce observation Y with I(X; Y) = 1.40 bits. An engineer applies a complex nonlinear neural network Z = f(Y) (with no access to X) to denoise and quantize Y into 8 clusters."
              prompt="Which statement about the Mutual Information I(X; Z) is mathematically guaranteed?"
              options={[
                {
                  id: 'a',
                  label: 'I(X; Z) can exceed 1.40 bits if f(Y) is trained with Cross-Entropy on external unlabeled samples',
                  detail: 'Post-processing Y alone cannot recover bits about X that Y already lost.',
                },
                {
                  id: 'b',
                  label: 'I(X; Z) must equal exactly 1.40 bits because deterministic functions are lossless',
                  detail: 'Many-to-one functions (like quantization into 8 clusters) can discard information.',
                },
                {
                  id: 'c',
                  label: 'I(X; Z) ≤ 1.40 bits by the Data Processing Inequality, since X → Y → Z is a Markov chain',
                  detail: 'Z depends on X solely through Y, so I(X; Z | Y) = 0 and I(X; Z) ≤ I(X; Y).',
                },
                {
                  id: 'd',
                  label: 'I(X; Z) = H(Z) = 3.00 bits whenever the 8 clusters are equally populated',
                  detail: 'Uniform clusters maximize H(Z) = 3 bits, not shared mutual information with X.',
                },
              ]}
              correctId="c"
              explanation="Because Z = f(Y) has no direct path to X outside Y, X → Y → Z forms a Markov chain with I(X; Z | Y) = 0. By the Data Processing Inequality (DPI), I(X; Z) ≤ I(X; Y) = 1.40 bits regardless of how expressive f(·) is. A good representation f(Y) works by making those ≤ 1.40 bits easier to decode linearly while shedding irrelevant noise in Y."
            />
          ),
          notes: (
            <>
              <p>
                Trace the dependency arrows carefully: <MathFormula tex="Z = f(Y)" /> sees only the noisy observation{' '}
                <MathFormula tex="Y" /> and never touches the true label <MathFormula tex="X" /> directly, so{' '}
                <MathFormula tex="X \to Y \to Z" /> is a Markov chain. By the Data Processing Inequality,{' '}
                <MathFormula tex="I(X; Z) \le I(X; Y) = 1.40\text{ bits}" /> holds regardless of how deep or clever{' '}
                <MathFormula tex="f" /> is.
              </p>
              <p>
                Option D exposes a common confusion between <em>output entropy</em> and <em>shared information</em>:
                making 8 clusters equally common maximizes <MathFormula tex="H(Z) = 3.00\text{ bits}" />, but random
                noise fills clusters evenly too! Always bound shared signal by{' '}
                <MathFormula tex="I(X; Z) \le \min(H(Z), I(X; Y))" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
