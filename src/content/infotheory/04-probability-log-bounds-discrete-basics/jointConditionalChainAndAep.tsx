import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { SurpriseJensenAndTypicalSetLab } from './labs/SurpriseJensenAndTypicalSetLab';

function TwoVarInformationVennSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-variable Information Venn Diagram decomposing Joint Entropy H(X,Y) into H(X|Y), Mutual Information I(X;Y), and H(Y|X), paired with a worked 2x2 distribution"
    >
      {/* Left Card: Venn Diagram */}
      <rect x="14" y="10" width="420" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Information Venn Diagram (2 Variables)
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        Total union = Joint Entropy H(X, Y) = H(X) + H(Y | X) = H(Y) + H(X | Y)
      </text>

      {/* Outer union label pill */}
      <rect x="140" y="58" width="168" height="20" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="224" y="72" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Union = H(X, Y) = 1.500 b
      </text>

      {/* Circles */}
      <circle cx="176" cy="136" r="58" fill="var(--accent-soft)" fillOpacity="0.55" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="272" cy="136" r="58" fill="var(--teal-soft)" fillOpacity="0.55" stroke="var(--teal)" strokeWidth="2" />

      {/* Labels inside regions */}
      <text x="142" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(X | Y)
      </text>
      <text x="142" y="144" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0.689 b
      </text>

      <text x="224" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        I(X; Y)
      </text>
      <text x="224" y="144" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0.311 b
      </text>

      <text x="306" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(Y | X)
      </text>
      <text x="306" y="144" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0.500 b
      </text>

      {/* Bottom circle captions */}
      <text x="150" y="206" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(X) = 1.000 b
      </text>
      <text x="298" y="206" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(Y) = 0.811 b
      </text>

      {/* Right Card: Worked 2x2 Joint Distribution Table */}
      <rect x="448" y="10" width="358" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="464" y="32" fontSize="11.8" fontWeight="700" fill="var(--teal)">
        B. Worked 2×2 Joint PMF Example
      </text>
      <text x="464" y="48" fontSize="9.8" fill="var(--text-muted)">
        Asymmetric rows prove H(Y | X) ≠ H(X | Y) in general
      </text>

      {/* Table */}
      <rect x="464" y="60" width="326" height="84" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="536" y="78" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Y = 0</text>
      <text x="628" y="78" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Y = 1</text>
      <text x="728" y="78" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">P(X)</text>
      <line x1="472" y1="84" x2="782" y2="84" stroke="var(--border-strong)" />

      <text x="484" y="104" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X = 0</text>
      <text x="536" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0.50</text>
      <text x="628" y="104" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.00</text>
      <text x="728" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0.50</text>

      <text x="484" y="128" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X = 1</text>
      <text x="536" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">0.25</text>
      <text x="628" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">0.25</text>
      <text x="728" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0.50</text>

      <rect x="464" y="154" width="326" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="476" y="172" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        H(Y|X=0)=0, H(Y|X=1)=1 ⇒ H(Y|X) = 0.500 bits
      </text>
      <text x="476" y="191" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        H(X,Y) = 1.500 b · H(X|Y) = 0.689 b · I(X;Y) = 0.311 b
      </text>
    </svg>
  );
}

function ThreeVarVennTrapSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-variable Information Diagram for Z = X XOR Y showing pairwise mutual informations equal 0 while the central 3-way interaction information is -1 bit"
    >
      {/* Left Card: 3-Circle I-Measure */}
      <rect x="14" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. 3-Variable Venn Trap: Z = X ⊕ Y (XOR)
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        Signed I-measure can assign NEGATIVE values to the center!
      </text>

      <circle cx="176" cy="112" r="46" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--accent)" strokeWidth="1.7" />
      <circle cx="246" cy="112" r="46" fill="var(--teal-soft)" fillOpacity="0.45" stroke="var(--teal)" strokeWidth="1.7" />
      <circle cx="211" cy="154" r="46" fill="var(--purple-soft)" fillOpacity="0.45" stroke="var(--purple)" strokeWidth="1.7" />

      <text x="146" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">X</text>
      <text x="276" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Y</text>
      <text x="211" y="188" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Z</text>

      {/* Pairwise overlaps = +1 (for conditional) vs interaction = -1 */}
      <text x="211" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        I(X;Y|Z)=+1
      </text>
      <rect x="176" y="114" width="70" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="211" y="129" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        I(X;Y;Z)=-1
      </text>

      {/* Right Card: Exact Algebraic Audit */}
      <rect x="424" y="10" width="382" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="440" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        B. Why Pairwise Venn Intuition Fails for ≥ 3 Vars
      </text>

      <rect x="440" y="48" width="350" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="452" y="66" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X, Y ~ i.i.d. Fair Coins, Z = X ⊕ Y (Exclusive OR)
      </text>
      <text x="452" y="83" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(X)=H(Y)=H(Z)=1 bit · H(X,Y,Z) = 2 bits
      </text>

      <rect x="440" y="100" width="350" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="452" y="118" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Pairwise Independent: I(X;Y) = I(X;Z) = I(Y;Z) = 0
      </text>
      <text x="452" y="135" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Yet given Z, X determines Y: I(X; Y | Z) = +1 bit!
      </text>

      <rect x="440" y="152" width="350" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="452" y="170" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Interaction Info: I(X;Y;Z) = I(X;Y) - I(X;Y|Z) = -1 bit
      </text>
      <text x="452" y="187" fontSize="9" fill="var(--text-secondary)">
        Never trust area positivity on 3+ variable Venn diagrams!
      </text>
    </svg>
  );
}

function TypicalSetConcentrationSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of total hypercube 2^n sequences versus the much smaller Typical Set of size ~2^{nH(X)} that captures at least 1 - epsilon of all probability mass"
    >
      {/* Left Card: Sequence Space vs Typical Set */}
      <rect x="14" y="10" width="420" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Sequence Space 𝒳ⁿ vs. Typical Set A_ε^(n)
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        Almost all probability mass concentrates inside an exponentially tiny shell
      </text>

      {/* Outer universe box */}
      <rect x="30" y="60" width="388" height="136" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="42" y="78" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        All sequences |𝒳ⁿ| = 2ⁿ  (e.g. 2²⁵⁶ ≈ 1.16 × 10⁷⁷)
      </text>

      {/* Mode outside typical set */}
      <rect x="42" y="92" width="122" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="103" y="110" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Mode 0ⁿ (k = 0)
      </text>
      <text x="103" y="126" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 string · mass ≈ 0
      </text>

      {/* Typical set shell */}
      <rect x="180" y="92" width="224" height="88" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="292" y="114" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Typical Set A_ε^(n)
      </text>
      <text x="292" y="133" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Size ≈ 2^(n H(X)) strings
      </text>
      <text x="292" y="151" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Mass P(A_ε^(n)) ≥ 1 - ε → 1
      </text>
      <text x="292" y="169" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Each p(xⁿ) ≈ 2^(-n H(X))
      </text>

      {/* Right Card: Fixed-Length Block Compression */}
      <rect x="448" y="10" width="358" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="464" y="32" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        B. Why AEP Unlocks Lossless Compression
      </text>
      <text x="464" y="48" fontSize="9.8" fill="var(--text-muted)">
        Indexing A_ε^(n) uses ~n H(X) bits instead of n log₂|𝒳|
      </text>

      <rect x="464" y="64" width="326" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="478" y="84" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        If xⁿ ∈ A_ε^(n) (prob ≥ 1 - ε):
      </text>
      <text x="478" y="102" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        1 flag bit + ⌈n(H(X) + ε)⌉ index bits
      </text>
      <text x="478" y="116" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bijection onto 2^(n(H+ε)) codewords
      </text>

      <rect x="464" y="132" width="326" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="478" y="151" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        If xⁿ ∉ A_ε^(n) (prob &lt; ε):
      </text>
      <text x="478" y="169" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 flag bit + raw ⌈n log₂|𝒳|⌉ literal bits
      </text>
      <text x="478" y="185" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Avg rate / symbol ≤ H(X) + ε + ε log₂|𝒳| → H(X)
      </text>
    </svg>
  );
}

export const jointConditionalChainAndAepTopic: Topic = {
  id: 'joint-conditional-chain-aep',
  number: '02',
  title: 'Discrete Joint & Conditional Entropy, Chain Rules & Typical Sets (AEP)',
  summary:
    'Decompose multi-variable uncertainty with Joint Entropy H(X,Y), Conditional Entropy H(X|Y), and Mutual Information I(X;Y); prove the general Entropy Chain Rule and Asymptotic Equipartition Property (AEP); and connect Typical Sets to 2024–2026 LLMs, engineering telemetry, and the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'joint-conditional-venn-and-traps',
      number: '2.1',
      title: 'Joint & Conditional Entropy, Venn Diagrams & the 3-Variable Trap',
      depth: 'mechanism',
      summary:
        'Map Joint Entropy H(X,Y), Conditional Entropy H(X|Y), and Mutual Information I(X;Y) onto a 2-variable Venn diagram, compute a full 2×2 joint distribution by hand, and expose why 3+ variable Venn diagrams can yield negative interaction information.',
      prerequisites: ['Topic 01 (Shannon Entropy & Gibbs’ Inequality)'],
      terms: ['Joint Entropy H(X, Y)', 'Conditional Entropy H(X | Y)', 'Mutual Information I(X; Y)', 'Interaction Information'],
      slides: [
        {
          id: 'joint-conditional-venn-diagram',
          title: 'Visualizing H(X, Y), H(X | Y) & I(X; Y) on the Information Venn Diagram',
          subtitle:
            'Decomposing a two-variable Probability Mass Function (PMF) into shared Mutual Information and private residual uncertainty',
          tag: 'Mechanism · 2-Variable Venn',
          fragments: 3,
          takeaway:
            'For any two variables (X, Y), Joint Entropy splits cleanly into H(X, Y) = H(X | Y) + I(X; Y) + H(Y | X), though H(X | Y) ≠ H(Y | X) whenever H(X) ≠ H(Y).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TwoVarInformationVennSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Joint Entropy H(X, Y)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="H(X, Y) = -\sum_{x,y} p(x,y)\log_2 p(x,y)" /> treats the pair{' '}
                      <MathFormula tex="(X, Y)" /> as a single compound symbol. In our table,{' '}
                      <MathFormula tex="0.5(1) + 0.25(2) + 0.25(2) = 1.500\text{ bits}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Conditional Entropy H(Y | X)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="H(Y \mid X) = \sum_x p(x) H(Y \mid X = x)" /> averages the residual entropy of{' '}
                      <MathFormula tex="Y" /> after observing <MathFormula tex="X" />. Here{' '}
                      <MathFormula tex="H(Y \mid X) = 0.500" /> while <MathFormula tex="H(X \mid Y) = 0.689\text{ bits}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Mutual Information I(X; Y)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The symmetric overlap <MathFormula tex="I(X; Y) = H(X) - H(X \mid Y) = H(Y) - H(Y \mid X)" />{' '}
                      equals <MathFormula tex="0.311\text{ bits}" />—the shared bits one variable tells us about the
                      other.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                With single-variable entropy and KL divergence in hand, we now ask how uncertainty behaves across{' '}
                <em>two</em> random variables <MathFormula tex="(X, Y)" /> simultaneously. Start with the 2×2 table in
                Panel B: when <MathFormula tex="X = 0" />, <MathFormula tex="Y" /> is forced to be <MathFormula tex="0" />{' '}
                with certainty (<MathFormula tex="H(Y \mid X=0) = 0" />). When <MathFormula tex="X = 1" />,{' '}
                <MathFormula tex="Y" /> behaves like a fair coin (<MathFormula tex="H(Y \mid X=1) = 1" />). Averaging
                over <MathFormula tex="P(X=0)=P(X=1)=0.5" /> gives{' '}
                <MathFormula tex="H(Y \mid X) = 0.500" /> bits.
              </p>
              <p>
                Now map those exact numbers onto the overlapping circles in Panel A. The total union is the{' '}
                <strong>Joint Entropy</strong>{' '}
                <MathFormula tex="H(X, Y) = 0.5(1) + 0.25(2) + 0.25(2) = 1.500" /> bits. Subtracting the left circle
                yields <MathFormula tex="H(Y \mid X) = 0.500" /> bits, while subtracting the right circle yields{' '}
                <MathFormula tex="H(X \mid Y) = 1.500 - 0.811 = 0.689" /> bits—proving concretely that{' '}
                <MathFormula tex="H(Y \mid X) \ne H(X \mid Y)" /> whenever <MathFormula tex="H(X) \ne H(Y)" />.
              </p>
              <p>
                The purple overlap is the <strong>Mutual Information</strong>{' '}
                <MathFormula tex="I(X; Y) = H(X) - H(X \mid Y) = H(Y) - H(Y \mid X) = 0.311" /> bits. Unlike
                conditional entropy, <MathFormula tex="I(X; Y)" /> is always symmetric and measures the exact bits of
                uncertainty removed about one variable when you observe the other. Next, we see why extending this
                circle picture to three variables hides a famous trap.
              </p>
            </>
          ),
          terms: ['Joint Entropy H(X, Y)', 'Conditional Entropy H(X | Y)', 'Mutual Information I(X; Y)'],
        },
        {
          id: 'three-variable-venn-trap',
          title: 'Caution: The 3-Variable Information Venn Diagram Trap',
          subtitle: 'Why naive Venn intuition fails for ≥ 3 independent and identically distributed (i.i.d.) / coupled variables when Exclusive OR (XOR) synergy appears',
          tag: 'Mechanism · Conceptual Trap',
          fragments: 2,
          takeaway:
            'For 2 variables every Venn atom is non-negative, but for 3+ variables the center Interaction Information I(X; Y; Z) = I(X; Y) - I(X; Y | Z) can be strictly negative (-1 bit for XOR).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ThreeVarVennTrapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Pairwise Independence vs. Conditional Coupling</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With independent and identically distributed (i.i.d.) fair coins <MathFormula tex="X, Y" /> and
                      Exclusive OR (XOR) parity <MathFormula tex="Z = X \oplus Y" />, any pair alone looks completely
                      independent (<MathFormula tex="I(X; Y) = I(X; Z) = I(Y; Z) = 0" />), yet knowing{' '}
                      <MathFormula tex="Z" /> couples <MathFormula tex="X" /> and <MathFormula tex="Y" /> completely!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Signed I-Measure (Yeung 1991)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="I(X; Y; Z) = I(X; Y) - I(X; Y \mid Z) = 0 - 1 = -1\text{ bit}" />, the
                      central 3-way intersection has <strong>negative</strong> measure—meaning conditioning on{' '}
                      <MathFormula tex="Z" /> <em>created</em> dependence (synergy) rather than explaining it away!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The 2-variable Venn diagram is so clean that nearly everyone tries drawing three circles for{' '}
                <MathFormula tex="(X, Y, Z)" /> and assuming every slice represents a non-negative number of bits. The
                Exclusive OR (XOR) counterexample in Panel A breaks that intuition completely. Take two independent fair
                coins <MathFormula tex="X" /> and <MathFormula tex="Y" />, and define{' '}
                <MathFormula tex="Z = X \oplus Y" />. Inspect any pair alone—for example, <MathFormula tex="(X, Z)" />:
                knowing <MathFormula tex="X" /> tells you <em>nothing</em> about <MathFormula tex="Z" />, so{' '}
                <MathFormula tex="I(X; Y) = I(X; Z) = I(Y; Z) = 0" />.
              </p>
              <p>
                Yet the instant you observe <MathFormula tex="Z" />, <MathFormula tex="X" /> determines{' '}
                <MathFormula tex="Y" /> completely (<MathFormula tex="I(X; Y \mid Z) = +1" /> bit). Plugging into the
                3-way interaction formula in Panel B gives{' '}
                <MathFormula tex="I(X; Y; Z) = I(X; Y) - I(X; Y \mid Z) = 0 - 1 = -1" /> bit—a <em>negative</em> center
                region representing pure synergy!
              </p>
              <Callout kind="pitfall" title="Do Not Prove 3-Variable Inequalities Using Venn Diagrams">
                A 2-variable Information Venn diagram is isomorphic to a true positive measure because{' '}
                <MathFormula tex="H(X \mid Y) \ge 0" />, <MathFormula tex="H(Y \mid X) \ge 0" />, and{' '}
                <MathFormula tex="I(X; Y) \ge 0" />. Once you draw 3 or more circles, the signed{' '}
                <MathFormula tex="I" />-measure can take negative values (synergy, e.g. XOR) as well as positive ones
                (redundancy, e.g. <MathFormula tex="X = Y = Z" />). Always prove multi-variable bounds algebraically via
                Chain Rules and non-negativity of KL Divergence!
              </Callout>
            </>
          ),
          terms: ['Interaction Information'],
          references: [
            {
              label: 'A New Outlook on Shannon’s Information Measures',
              authors: 'Yeung, R. W.',
              venue: 'IEEE Transactions on Information Theory, Vol. 37, No. 3, pp. 466–474',
              year: 1991,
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
          id: 'check-joint-venn',
          title: 'Diagnostic Check: Joint, Conditional & 3-Variable Trap',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1',
          takeaway:
            'H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y) always holds, while 3-variable interaction information I(X;Y;Z) can be negative.',
          visual: (
            <CheckQuestion
              scenario="Suppose H(X) = 1.20 bits, H(Y) = 0.90 bits, and Mutual Information I(X; Y) = 0.40 bits."
              prompt="What are H(X, Y), H(X | Y), and H(Y | X)?"
              options={[
                {
                  id: 'a',
                  label: 'H(X, Y) = 1.70 bits, H(X | Y) = 0.80 bits, H(Y | X) = 0.50 bits',
                  detail: 'Inclusion–exclusion gives 1.20 + 0.90 - 0.40 = 1.70 bits; subtracting I(X;Y) gives 0.80 and 0.50.',
                },
                {
                  id: 'b',
                  label: 'H(X, Y) = 2.10 bits, H(X | Y) = 0.80 bits, H(Y | X) = 0.50 bits',
                  detail: 'Forgets to subtract I(X; Y) once when computing H(X, Y) = H(X) + H(Y) - I(X; Y).',
                },
                {
                  id: 'c',
                  label: 'H(X, Y) = 1.70 bits, H(X | Y) = 0.50 bits, H(Y | X) = 0.80 bits',
                  detail: 'Swaps H(X | Y) and H(Y | X).',
                },
                {
                  id: 'd',
                  label: 'H(X, Y) = 2.50 bits, H(X | Y) = 1.20 bits, H(Y | X) = 0.90 bits',
                  detail: 'Adds I(X; Y) instead of subtracting and assumes independence.',
                },
              ]}
              correctId="a"
              explanation="From the 2-variable Venn identity, H(X | Y) = H(X) - I(X; Y) = 1.20 - 0.40 = 0.80 bits, H(Y | X) = H(Y) - I(X; Y) = 0.90 - 0.40 = 0.50 bits, and Joint Entropy H(X, Y) = H(X) + H(Y) - I(X; Y) = 1.20 + 0.90 - 0.40 = 1.70 bits (equivalently H(X) + H(Y | X) = 1.20 + 0.50 = 1.70 bits)."
            />
          ),
          notes: (
            <>
              <p>
                Always verify 2-variable entropy problems using inclusion–exclusion before moving on. The single most
                common error—captured by option (b)—is simply adding{' '}
                <MathFormula tex="H(X) + H(Y) = 1.20 + 0.90 = 2.10" /> bits, which double-counts the shared overlap{' '}
                <MathFormula tex="I(X; Y) = 0.40" /> bits. Subtracting that overlap once yields the true joint entropy{' '}
                <MathFormula tex="H(X, Y) = 1.70" /> bits.
              </p>
              <p>
                From there, each conditional entropy follows by subtracting the overlap from its own circle:{' '}
                <MathFormula tex="H(X \mid Y) = 1.20 - 0.40 = 0.80" /> bits and{' '}
                <MathFormula tex="H(Y \mid X) = 0.90 - 0.40 = 0.50" /> bits. Check the sum of the three disjoint pieces:{' '}
                <MathFormula tex="0.80 + 0.40 + 0.50 = 1.70 = H(X, Y)" />. Next, we scale from two variables up to
                arbitrary length-<MathFormula tex="n" /> sequences.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chain-rule-and-aep-typical-sets',
      number: '2.2',
      title: 'Entropy Chain Rules, Weak Law & Typical Sets (AEP)',
      depth: 'internals',
      summary:
        'Prove the general n-variable Entropy Chain Rule and Subadditivity, derive the Asymptotic Equipartition Property (AEP) from the Weak Law of Large Numbers (WLLN), and establish why ~2^{n H(X)} typical sequences hold almost all probability mass.',
      prerequisites: ['Section 2.1 (Joint & Conditional Entropy)'],
      terms: [
        'Entropy Chain Rule',
        'Conditioning Reduces Entropy',
        'Asymptotic Equipartition Property (AEP)',
        'Typical Set A_ε^(n)',
      ],
      slides: [
        {
          id: 'entropy-chain-rule-and-conditioning',
          title: 'The Entropy Chain Rule & "Conditioning Reduces Entropy"',
          subtitle: 'Factoring n-symbol uncertainty sequentially—and avoiding the pointwise conditioning trap',
          tag: 'Internals · Chain Rule',
          takeaway:
            'H(X₁,...,Xₙ) = Σ H(Xᵢ | X_{<i}) ≤ Σ H(Xᵢ), because conditioning never increases expected uncertainty: H(Y | X) ≤ H(Y).',
          visual: (
            <Derivation
              title="Derivation: General Entropy Chain Rule & Conditioning Reduces Entropy"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Factor Joint Probability via Product Rule',
                  tex: 'p(x_1, \\dots, x_n) = \\prod_{i=1}^{n} p(x_i \\mid x_1, \\dots, x_{i-1}) \\implies -\\log_2 p(x^n) = \\sum_{i=1}^{n} -\\log_2 p(x_i \\mid x_{<i})',
                  note: 'Turning joint probability products into sums of conditional surprisals holds for every valid sequence x^n with p(x^n) > 0.',
                },
                {
                  label: 'Step 2 — Take Joint Expectation to Prove the Chain Rule',
                  tex: 'H(X_1, \\dots, X_n) = \\mathbb{E}\\!\\left[\\sum_{i=1}^{n} -\\log_2 p(X_i \\mid X_{<i})\\right] = \\sum_{i=1}^{n} H(X_i \\mid X_1, \\dots, X_{i-1})',
                  note: 'Linearity of expectation holds even when X₁, ..., Xₙ are strongly dependent (e.g., Markov chains or natural language tokens)!',
                },
                {
                  label: 'Step 3 — Conditioning Reduces Entropy on Average',
                  tex: 'H(Y) - H(Y \\mid X) = \\sum_{x,y} p(x,y)\\log_2\\frac{p(x,y)}{p(x)p(y)} = D_{\\mathrm{KL}}(P_{XY} \\| P_X \\otimes P_Y) \\ge 0',
                  note: 'By Gibbs’ Inequality from Topic 01, H(Y | X) ≤ H(Y) with equality if and only if X and Y are independent.',
                },
                {
                  label: 'Step 4 — Independence Subadditivity Bound',
                  tex: 'H(X_1, \\dots, X_n) \\le \\sum_{i=1}^{n} H(X_i) \\quad\\text{(with equality iff } X_1,\\dots,X_n\\text{ are mutually independent)}',
                  note: 'Dropping conditioning on X_{<i} can only maintain or increase each term in the Chain Rule sum.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four steps above to see how the exact same probability product rule turns an{' '}
                <MathFormula tex="n" />-symbol sequence into a manageable sequential sum. Step 1 writes the joint
                probability of <MathFormula tex="(x_1, \dots, x_n)" /> as a chain of conditional predictions—each next
                symbol given all previous ones—and taking <MathFormula tex="-\log_2" /> turns that product into a sum
                of conditional surprisals. Step 2 takes the expectation to yield the <strong>Entropy Chain Rule</strong>,
                which holds unconditionally even for deeply correlated sources like English text or video frames.
              </p>
              <p>
                Steps 3 and 4 connect directly back to Gibbs&apos; inequality from Topic 01. Expressing{' '}
                <MathFormula tex="H(Y) - H(Y \mid X)" /> as{' '}
                <MathFormula tex="D_{\mathrm{KL}}(P_{XY} \| P_X \otimes P_Y) \ge 0" /> proves that conditioning never
                increases entropy <em>on average</em>. Consequently, dropping conditioning terms from the chain rule can
                only push the total up, giving subadditivity:{' '}
                <MathFormula tex="H(X_1, \dots, X_n) \le \sum_i H(X_i)" />.
              </p>
              <Callout kind="pitfall" title="Expected H(Y | X) ≤ H(Y) vs. Pointwise H(Y | X = x₀)">
                Conditioning reduces entropy <strong>in expectation</strong> over <MathFormula tex="X" />, NOT for
                every single realization <MathFormula tex="X = x_0" />! If <MathFormula tex="X = 0" /> occurs 99% of the
                time and guarantees <MathFormula tex="Y = 0" /> (<MathFormula tex="H(Y \mid X=0) = 0" />), then{' '}
                <MathFormula tex="H(Y) \approx 0.08\text{ bits}" />; yet in the rare 1% case <MathFormula tex="X = 1" />,{' '}
                <MathFormula tex="Y" /> can be a fair coin with <MathFormula tex="H(Y \mid X=1) = 1.00\text{ bit} \gg H(Y)" />!
              </Callout>
            </>
          ),
          terms: ['Entropy Chain Rule', 'Conditioning Reduces Entropy'],
        },
        {
          id: 'aep-derivation-wlln',
          title: 'The Asymptotic Equipartition Property (AEP) via Law of Large Numbers',
          subtitle: 'Why long independent and identically distributed (i.i.d.) sequences cluster at probability 2^{-n H(X)}',
          tag: 'Internals · AEP Proof',
          takeaway:
            'By the Weak Law of Large Numbers (WLLN), -(1/n) log₂ p(X₁,...,Xₙ) converges in probability to H(X), concentrating mass in the Typical Set A_ε^(n).',
          visual: (
            <Derivation
              title="Derivation: Asymptotic Equipartition Property (AEP) & Typical Set Definition"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Factor i.i.d. Sequence Probability',
                  tex: 'X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} p(x) \\implies p(X_1, \\dots, X_n) = \\prod_{i=1}^{n} p(X_i)',
                  note: 'Here i.i.d. stands for independent and identically distributed draws from the same discrete Probability Mass Function (PMF).',
                },
                {
                  label: 'Step 2 — Express Normalized Log-Probability as a Sample Mean',
                  tex: '-\\frac{1}{n}\\log_2 p(X_1, \\dots, X_n) = \\frac{1}{n}\\sum_{i=1}^{n} \\underbrace{\\bigl(-\\log_2 p(X_i)\\bigr)}_{I(X_i)}',
                  note: 'Each term I(X_i) is an i.i.d. random variable whose expectation equals the Shannon Entropy E[I(X_i)] = H(X).',
                },
                {
                  label: 'Step 3 — Apply the Weak Law of Large Numbers (WLLN)',
                  tex: '-\\frac{1}{n}\\log_2 p(X_1, \\dots, X_n) \\xrightarrow{P} \\mathbb{E}[-\\log_2 p(X)] = H(X) \\quad (n \\to \\infty)',
                  note: 'For any ε > 0, P(|(-1/n)log₂ p(Xⁿ) - H(X)| > ε) → 0 as n → ∞ (variance shrinks as Var(I(X))/n).',
                },
                {
                  label: 'Step 4 — Define the Typical Set A_ε^(n)',
                  tex: 'A_{\\epsilon}^{(n)} \\triangleq \\Bigl\\{ x^n \\in \\mathcal{X}^n : 2^{-n(H(X)+\\epsilon)} \\le p(x^n) \\le 2^{-n(H(X)-\\epsilon)} \\Bigr\\}',
                  note: 'Every typical sequence is nearly equiprobable at ~2^(-n H(X)) — hence "Asymptotic Equipartition Property"!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Now specialize the chain rule to <MathFormula tex="n" /> independent and identically distributed (i.i.d.)
                draws from the same distribution <MathFormula tex="p(x)" />—for instance, flipping the same biased coin{' '}
                <MathFormula tex="n" /> times. Because the draws are independent, Step 1 turns the joint probability into
                a product of single-symbol probabilities, and Step 2 rewrites the normalized negative log-probability as
                a plain sample average of <MathFormula tex="n" /> independent surprisals <MathFormula tex="I(X_i)" />.
              </p>
              <p>
                In Step 3, the <strong>Weak Law of Large Numbers</strong> (the standard fact that a sample average
                converges toward its true mean as sample size grows) forces that average surprisal to cluster tightly
                around <MathFormula tex="\mathbb{E}[I(X)] = H(X)" />. Step 4 gives a name to the winning sequences:{' '}
                the <strong>Typical Set</strong> <MathFormula tex="A_\epsilon^{(n)}" />, where every string carries
                nearly identical probability <MathFormula tex="\approx 2^{-n H(X)}" />. Next, we visualize why this
                exponentially tiny shell unlocks compression.
              </p>
            </>
          ),
          terms: ['Asymptotic Equipartition Property (AEP)', 'Typical Set A_ε^(n)'],
          references: [
            {
              label: 'A Mathematical Theory of Communication — Theorem 3 (AEP)',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, Vol. 27',
              year: 1948,
            },
            {
              label: 'Elements of Information Theory (2nd ed.) — Ch. 3 (AEP)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience',
              year: 2006,
            },
          ],
        },
        {
          id: 'typical-set-bounds-geometry',
          title: 'Typical Set Bounds: Why 2^{n H(X)} Sequences Unlock Compression',
          subtitle: 'Reconciling the paradox that the single most probable string (0ⁿ) has zero collective mass',
          tag: 'Internals · Cardinality & Mass',
          fragments: 3,
          takeaway:
            'Although |𝒳ⁿ| = 2ⁿ grows vastly larger than 2^{n H(X)}, the Typical Set A_ε^(n) has size ≤ 2^{n(H(X)+ε)} yet captures probability ≥ 1 - ε.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TypicalSetConcentrationSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. Probability Bound ≥ 1 - <span style={{ textTransform: 'none' }}>ε</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Directly from the Weak Law of Large Numbers (WLLN), for sufficiently large{' '}
                      <MathFormula tex="n" />, <MathFormula tex="\mathbb{P}(X^n \in A_\epsilon^{(n)}) &gt; 1 - \epsilon" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Size Bound ≤ <span style={{ textTransform: 'none' }}>2<sup>n(H+ε)</sup></span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Since each <MathFormula tex="x^n \in A_\epsilon^{(n)}" /> has{' '}
                      <MathFormula tex="p(x^n) \ge 2^{-n(H+\epsilon)}" /> and total probability is{' '}
                      <MathFormula tex="\le 1" />, we must have{' '}
                      <MathFormula tex="|A_\epsilon^{(n)}| \le 2^{n(H(X)+\epsilon)}" /> (and{' '}
                      <MathFormula tex="\ge (1-\epsilon)2^{n(H-\epsilon)}" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Why Mode 0ⁿ Is Atypical
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="\mathrm{Bernoulli}(0.25)" />, string <MathFormula tex="0^n" /> has the
                      highest individual probability (<MathFormula tex="0.75^n" />), yet its rate{' '}
                      <MathFormula tex="-\log_2(0.75) = 0.415 \ne 0.811" /> bits/bit and there is only{' '}
                      <MathFormula tex="1" /> such string—carrying <MathFormula tex="\approx 0" /> mass!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Study Panel A closely—it resolves one of the most surprising paradoxes in probability. For a biased coin
                with <MathFormula tex="p(1) = 0.25" />, the single string <MathFormula tex="0^n" /> (all zeros) is
                undeniably the most probable individual outcome. Yet it is <em>not</em> typical! There is only one such
                string, whereas there are roughly <MathFormula tex="2^{n H(X)}" /> strings with about{' '}
                <MathFormula tex="25\%" /> ones whose slightly smaller individual probabilities add up to nearly{' '}
                <MathFormula tex="100\%" /> of the entire probability mass.
              </p>
              <p>
                Panel B shows why that single observation immediately unlocks lossless compression. Instead of sending
                a raw <MathFormula tex="n \log_2|\mathcal{X}|" />-bit index into the whole universe, prepend a 1-bit
                header: if the block lands inside the green typical shell (almost always), send its{' '}
                <MathFormula tex="\lceil n(H(X) + \epsilon)\rceil" />-bit index; if it ever falls outside (probability{' '}
                <MathFormula tex="&lt; \epsilon" />), send the raw literal block. As <MathFormula tex="n" /> grows, the
                average bits per symbol converges straight to <MathFormula tex="H(X)" />.
              </p>
              <p>
                Next, let&apos;s verify these exact typical-set counts and probability masses numerically in Python
                using the Binomial distribution.
              </p>
            </>
          ),
        },
        {
          id: 'python-aep-verification',
          title: 'Implementation: Exact Typical-Set Concentration in Python',
          subtitle: 'Counting exact Binomial probability mass and hypercube volume ratio as blocklength n grows',
          tag: 'Internals · Python Verification',
          takeaway:
            'Summing exact Binomial coefficients around k ≈ np proves numerically how P(A_ε^(n)) climbs toward 100% while |A_ε^(n)| / 2ⁿ collapses toward 0.',
          visual: (
            <CodeWalkthrough
              title="Exact Binomial AEP Mass & Typical Set Volume Ratio"
              filename="typical_set_aep.py"
              language="python"
              code={`import math

def typical_set_stats(n: int, p: float, eps: float) -> dict[str, float]:
    h = -p * math.log2(p) - (1.0 - p) * math.log2(1.0 - p)
    typical_mass = 0.0
    typical_count = 0

    for k in range(n + 1):
        rate = -(k * math.log2(p) + (n - k) * math.log2(1.0 - p)) / n
        if abs(rate - h) <= eps:
            ways = math.comb(n, k)
            typical_count += ways
            typical_mass += ways * (p ** k) * ((1.0 - p) ** (n - k))

    volume_ratio = typical_count / (2 ** n)
    return {"H": h, "mass": typical_mass, "volume_ratio": volume_ratio}`}
              steps={[
                {
                  title: '1. Compute Source Binary Entropy H₂(p)',
                  lines: [3, 4],
                  tag: 'Target Rate',
                  explanation:
                    'For p = 0.25, H₂(0.25) ≈ 0.8113 bits/symbol is the asymptotic per-bit surprisal target.',
                },
                {
                  title: '2. Evaluate Normalized Surprisal for Hamming Weight k',
                  lines: [8, 9, 10],
                  tag: 'Typicality Band',
                  explanation:
                    'Every length-n string with k ones has identical probability p^k (1-p)^(n-k); check whether |-(1/n)log₂ p(xⁿ) - H| ≤ ε.',
                },
                {
                  title: '3. Accumulate Exact Combinatorial Mass & Count',
                  lines: [11, 12, 13],
                  tag: 'Exact Sum',
                  explanation:
                    'math.comb(n, k) counts exact strings in the shell; at n=256, p=0.25, ε=0.10, typical_mass reaches 98.3%!',
                },
                {
                  title: '4. Measure Exponentially Shrinking Volume Ratio',
                  lines: [15, 16],
                  tag: 'Concentration',
                  explanation:
                    'At n=256, volume_ratio drops below 10⁻⁹ of 2²⁵⁶ even while typical_mass exceeds 98%!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Because our biased coin is binary, every length-<MathFormula tex="n" /> string with exactly{' '}
                <MathFormula tex="k" /> ones has the exact same probability <MathFormula tex="p^k (1-p)^{n-k}" />. That
                lets lines 8–13 test the typicality band once per Hamming weight <MathFormula tex="k" /> instead of
                enumerating all <MathFormula tex="2^n" /> strings—multiplying by the Binomial coefficient{' '}
                <code>math.comb(n, k)</code> to count how many strings share that weight.
              </p>
              <p>
                Compare two concrete runs to feel how sharply concentration hits: at{' '}
                <MathFormula tex="n = 64, p = 0.25, \epsilon = 0.10" />, the typical shell captures{' '}
                <code>80.70%</code> of probability mass inside <code>0.184%</code> of the hypercube. Quadruple the
                blocklength to <MathFormula tex="n = 256" /> and the mass leaps to <code>98.30%</code> while the volume
                fraction collapses to <code>9.43e-10</code>—less than one billionth of all possible bitstrings!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-staff-apps-and-lab',
      number: '2.3',
      title: 'Finite-Blocklength SOTA, Staff Applications, Lab & Synthesis Check',
      depth: 'sota',
      summary:
        'Connect asymptotic AEP to finite-blocklength dispersion, 2024–2026 Large Language Model (LLM) Locally Typical Sampling and entropy-aware compression, Staff/Principal engineering diagnostics, the interactive POE Lab, and the final check.',
      prerequisites: ['Section 2.2 (Chain Rule & AEP)'],
      terms: ['Varentropy (Information Dispersion)', 'Locally Typical Sampling', 'Bits Per Byte (BPB)', 'Min-Entropy H_∞'],
      slides: [
        {
          id: 'sota-2024-2026-typicality-dispersion',
          title: 'Advanced Trade-Offs & 2024–2026 SOTA: Finite Blocklength & LLM Typicality',
          subtitle:
            'Moving beyond n → ∞ with Varentropy dispersion, Locally Typical Sampling in Large Language Models (LLMs), and Bits Per Byte (BPB)',
          tag: 'SOTA · 2024–2026 Frontier',
          fragments: 3,
          takeaway:
            'Finite blocks pay an O(1/√n) dispersion penalty governed by Varentropy, while modern LLM decoders and KV-cache compressors operationalize conditional typicality directly.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Finite-Blocklength Dispersion</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Real packets (<MathFormula tex="n \approx 100\text{–}1000" />) cannot wait for{' '}
                    <MathFormula tex="n \to \infty" />. Second-order asymptotics (Strassen; Polyanskiy–Poor–Verdú) show
                    rate backoff scales as <MathFormula tex="\sqrt{V(X)/n}\,\Phi^{-1}(\varepsilon)" />, where{' '}
                    <strong>Varentropy</strong> <MathFormula tex="V(X) = \mathrm{Var}(-\log_2 p(X))" /> sets typical-set
                    width!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. 2024–2026 LLM Typical Decoding
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Greedy decoding chases the global mode (like <MathFormula tex="0^n" /> outside{' '}
                    <MathFormula tex="A_\epsilon^{(n)}" />), causing repetitive text loops!{' '}
                    <strong>Locally Typical Sampling</strong> (Meister et al.) and 2024–2025 entropy-adaptive{' '}
                    <MathFormula tex="\min\text{-}p" /> samplers keep tokens near conditional entropy{' '}
                    <MathFormula tex="H(X_t \mid X_{&lt;t})" />.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Entropy-Aware KV Cache &amp; BPB
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    2024–2026 inference systems allocate Key–Value (KV) cache bit-widths per attention head using
                    residual entropy, while foundation-model benchmarks convert autoregressive chain-rule nats into
                    tokenizer-invariant <strong>Bits Per Byte (BPB)</strong>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                AEP describes the ideal limit <MathFormula tex="n \to \infty" />, yet real systems operate at finite
                lengths—a 1,500-byte network packet or a single next-token step inside a Large Language Model (LLM).
                Card 1 introduces <strong>varentropy</strong>, the variance of pointwise surprisal: just as variance
                controls how fast a sample mean converges in the Central Limit Theorem, varentropy governs the{' '}
                <MathFormula tex="O(1/\sqrt{n})" /> rate penalty needed for short packets to stay reliable.
              </p>
              <p>
                Card 2 reveals the exact same <MathFormula tex="0^n" /> paradox inside modern LLM text generation:
                greedy decoding always picks the single highest-probability token, chasing the global mode outside the
                typical shell and producing dull, repetitive loops. Locally typical sampling and entropy-adaptive{' '}
                <MathFormula tex="\min\text{-}p" /> decoding keep each chosen token near the conditional entropy{' '}
                <MathFormula tex="H(X_t \mid X_{&lt;t})" />. Card 3 applies that same conditional-entropy lens to
                hardware Key–Value (KV) cache precision and tokenizer-fair Bits Per Byte (BPB) benchmarking.
              </p>
              <Callout kind="research" title="Why Varentropy Matters in Finite-Length Coding">
                A uniform source has <MathFormula tex="V(X) = 0" /> (zero surprisal variance, so blocklength{' '}
                <MathFormula tex="n = 1" /> already hits <MathFormula tex="H(X)" />), whereas a mixture of very common
                and very rare symbols has high <MathFormula tex="V(X)" /> and needs larger <MathFormula tex="n" /> before
                the typical set tightens.
              </Callout>
            </>
          ),
          terms: ['Varentropy (Information Dispersion)', 'Locally Typical Sampling', 'Bits Per Byte (BPB)'],
          references: [
            {
              label: 'Locally Typical Sampling',
              authors: 'Meister, C., Pimentel, T., Wiher, G., & Cotterell, R.',
              venue: 'Transactions of the Association for Computational Linguistics (TACL), Vol. 11',
              year: 2023,
            },
            {
              label: 'Channel Coding Rate in the Finite Blocklength Regime',
              authors: 'Polyanskiy, Y., Poor, H. V., & Verdú, S.',
              venue: 'IEEE Transactions on Information Theory, Vol. 56, No. 5',
              year: 2010,
            },
          ],
        },
        {
          id: 'staff-principal-engineering-apps',
          title: 'Staff & Principal Engineering Playbooks: Production Information Bounds',
          subtitle: 'Applying entropy floors, chain-rule telemetry, and Min-Entropy to real storage, ML, and security systems',
          tag: 'Staff App · Production Systems',
          fragments: 3,
          takeaway:
            'Principal engineers use empirical byte entropy to gate compression CPU, chain-rule BPB to audit tokenizers, and Min-Entropy H_∞ (never Shannon H) to size cryptographic seeds.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Storage &amp; Compression Gating</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Before burning CPU on <code>zstd</code> or Parquet compression for petabyte blobs, sample a 4 KB
                    prefix to compute empirical byte entropy <MathFormula tex="\hat{H}(X)" />. If{' '}
                    <MathFormula tex="\hat{H} &gt; 7.8\text{ bits/byte}" /> (encrypted/JPEG/already compressed), skip
                    compression immediately—no algorithm can beat the Shannon floor!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Machine Learning (ML) Collapse &amp; Bits Per Byte (BPB) Auditing
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    During policy optimization or distillation, monitor{' '}
                    <MathFormula tex="H(\pi_\theta(\cdot \mid x))" /> alongside{' '}
                    <MathFormula tex="D_{\mathrm{KL}}(\pi_\theta \| \pi_{\text{ref}})" /> to catch entropy collapse
                    early, and convert total sequence nats by dividing by <MathFormula tex="\text{UTF-8 bytes} \cdot \ln 2" />{' '}
                    for apples-to-apples Bits Per Byte (BPB).
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    3. Cryptography: Min-Entropy H_∞
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Never size a Cryptographically Secure Pseudorandom Number Generator (CSPRNG) seed pool using
                    Shannon Entropy <MathFormula tex="H(X)" />! If one faulty state occurs with{' '}
                    <MathFormula tex="p_{\max} = 0.5" />, <MathFormula tex="H(X)" /> can still look large across a big
                    tail while <strong>Min-Entropy</strong>{' '}
                    <MathFormula tex="H_\infty(X) = -\log_2(\max_x p(x)) = 1\text{ bit}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                These three playbooks show how Chapter 1&apos;s basics immediately save real engineering budgets and
                prevent subtle outages. Card 1 turns the uniform entropy bound into a cheap CPU gate: sampling 4 KB of
                an incoming blob takes microseconds, and if its empirical byte entropy sits above{' '}
                <MathFormula tex="7.8" /> bits/byte, running <code>zstd</code> is provably wasted work because the data
                is already encrypted or compressed near the 8-bit uniform ceiling.
              </p>
              <p>
                Card 2 converts chain-rule training loss directly into Bits Per Byte (BPB) so teams can compare two
                models with completely different tokenizers on the same fair scale—dividing total sequence nats by UTF-8
                bytes times <MathFormula tex="\ln 2" />. Card 3 highlights the most dangerous confusion between average
                and worst-case uncertainty: in cryptography, a single attacker guess exploits the <em>most likely</em>{' '}
                state, so security engineers must always audit Min-Entropy <MathFormula tex="H_\infty" /> rather than
                Shannon entropy.
              </p>
              <Callout kind="production" title="Shannon H(X) vs. Min-Entropy H_∞(X) in Security Audits">
                Shannon Entropy <MathFormula tex="H(X)" /> governs <em>average-case</em> lossless compression over many
                independent samples. An adversary guessing a secret key once cares about the{' '}
                <em>single most likely</em> guess, governed by{' '}
                <MathFormula tex="H_\infty(X) = -\log_2(\max_x p(x)) \le H(X)" />. Always require{' '}
                <MathFormula tex="H_\infty" /> (e.g., NIST SP 800-90B) for key derivation and hardware Random Number
                Generator (RNG) health checks.
              </Callout>
            </>
          ),
          terms: ['Min-Entropy H_∞'],
        },
        {
          id: 'surprise-jensen-typical-set-lab',
          title: 'Interactive Lab: Surprise Trees, Jensen’s Gap & Binomial AEP',
          subtitle:
            'Predict at Step 0 first, then explore binary decision trees, Jensen concavity on log₂, and Typical Set concentration from n = 64 to n = 256',
          tag: 'Interactive Lab · POE Explorer',
          takeaway:
            'Optimal binary trees match -log₂ p depths, Jensen’s concave gap proves D_KL(P || Q) ≥ 0, and Binomial AEP concentrates >98% of mass in <10⁻⁶ of 2²⁵⁶ strings.',
          visual: <SurpriseJensenAndTypicalSetLab />,
          notes: (
            <>
              <p>
                Pause and predict each outcome before clicking through the lab presets—active prediction turns a passive
                animation into durable intuition. In <strong>Preset 1 (Surprise Tree)</strong>, trace how the leaf
                depths <code>[1, 2, 3, 3]</code> hit <MathFormula tex="H(P) = 1.750" /> bits (equivalently{' '}
                <MathFormula tex="1.213" /> nats), matching our 4-symbol prefix tree from Topic 01. In{' '}
                <strong>Preset 2 (Jensen&apos;s Gap)</strong>, notice the vertical drop between the curve at{' '}
                <MathFormula tex="\log_2(1) = 0" /> and the chord at <MathFormula tex="-0.277" /> bits, confirming{' '}
                <MathFormula tex="D_{\mathrm{KL}}(P \| Q) = +0.277" /> bits.
              </p>
              <p>
                Finally, toggle between <strong>Presets 3 &amp; 4</strong> to watch the Binomial distribution sharpen as{' '}
                <MathFormula tex="n" /> quadruples from <MathFormula tex="64" /> to <MathFormula tex="256" />: the
                typical mass surges from <MathFormula tex="80.7\%" /> to <MathFormula tex="98.3\%" />, the single mode{' '}
                <MathFormula tex="0^n" /> shrinks toward zero collective weight, and the volume fraction drops below one
                millionth of all <MathFormula tex="2^{256}" /> bitstrings.
              </p>
            </>
          ),
        },
        {
          id: 'check-chain-rule-aep-final',
          title: 'Synthesis Check: Chain Rules, Typical Sets & Min-Entropy',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.3',
          takeaway:
            'Typical Sets concentrate probability mass around 2^{-n H(X)} in only ~2^{n H(X)} sequences, while single-guess security depends on Min-Entropy H_∞ ≤ H(X).',
          visual: (
            <CheckQuestion
              scenario="A biased binary source produces independent and identically distributed (i.i.d.) bits with p(1) = 0.10 and p(0) = 0.90 (so H₂(0.10) ≈ 0.469 bits/bit) over blocks of length n = 1000."
              prompt="Which statement accurately describes the Typical Set A_ε^(1000) and the source's compression vs. cryptographic strength?"
              options={[
                {
                  id: 'a',
                  label: 'Most probability mass sits near the single all-zeros string 0¹⁰⁰⁰, which has the highest individual probability',
                  detail: '0.9¹⁰⁰⁰ ≈ 1.7 × 10⁻⁴⁶, so the single mode carries negligible mass compared to ~2⁴⁶⁹ typical strings.',
                },
                {
                  id: 'b',
                  label: 'The Typical Set contains roughly 2⁹⁰⁰ strings because 90% of bits are zeros',
                  detail: 'Typical set cardinality scales as 2^{n H(X)} ≈ 2⁴⁶⁹, not 2^{0.9 n}.',
                },
                {
                  id: 'c',
                  label: 'Almost all mass concentrates in ~2⁴⁶⁹ typical sequences (near k ≈ 100 ones), allowing ~469-bit compression, while per-bit Min-Entropy is only H_∞ = -log₂(0.90) ≈ 0.152 bits',
                  detail: 'AEP bounds typical cardinality at ~2^{n H} ≈ 2⁴⁶⁹, whereas single-guess predictability is governed by -log₂(max p) ≈ 0.152 bits.',
                },
                {
                  id: 'd',
                  label: 'Because H₂(0.10) ≈ 0.469 bits, 1000 draws provide 469 bits of cryptographic Min-Entropy against a single-guess attacker',
                  detail: 'Confuses Shannon Entropy H(X) (469 bits) with Min-Entropy H_∞ (152 bits for n = 1000).',
                },
              ]}
              correctId="c"
              explanation="By the Asymptotic Equipartition Property (AEP), for n = 1000 i.i.d. Bernoulli(0.10) draws, probability mass concentrates in the Typical Set around k ≈ np = 100 ones, containing ~2^{n H₂(0.10)} ≈ 2⁴⁶⁹ sequences (a vanishing fraction of 2¹⁰⁰⁰) and enabling lossless compression down to ~469 bits/block. However, an attacker guessing the likeliest bitstring (0¹⁰⁰⁰) succeeds with probability 0.90¹⁰⁰⁰ = 2⁻¹⁵²·⁰, so Min-Entropy is only 152 bits (0.152 bits/bit), not 469 bits!"
            />
          ),
          notes: (
            <>
              <p>
                This synthesis question ties together the two biggest conceptual leaps of Chapter 1. For compression,
                AEP guarantees that almost all length-1000 draws from <MathFormula tex="\mathrm{Bernoulli}(0.10)" />{' '}
                have roughly 100 ones and lie inside a typical shell of size{' '}
                <MathFormula tex="2^{n H_2(0.10)} \approx 2^{469}" />—tiny compared to <MathFormula tex="2^{1000}" />,
                yet vastly larger than the single string <MathFormula tex="0^{1000}" /> (probability{' '}
                <MathFormula tex="0.9^{1000} \approx 1.7 \times 10^{-46}" />).
              </p>
              <p>
                For cryptography, however, an attacker only needs to guess that single most likely string{' '}
                <MathFormula tex="0^{1000}" />. Its Min-Entropy is{' '}
                <MathFormula tex="H_\infty = -1000 \log_2(0.90) \approx 152" /> bits—less than one-third of the{' '}
                <MathFormula tex="469" /> bits of Shannon entropy! With these foundations solid, Chapter 2 dives deep
                into Shannon Entropy, KL Divergence, Cross-Entropy loss, and Mutual Information.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
