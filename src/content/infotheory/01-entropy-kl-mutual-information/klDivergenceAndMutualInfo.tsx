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
          <text x="42" y={r.y + 16} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.sym}
          </text>
          <text x="176" y={r.y + 16} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
            -log₂p: {r.opt}
          </text>
          <text x="258" y={r.y + 16} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--teal)">
            -log₂q: {r.mod}
          </text>
          <text x="344" y={r.y + 16} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
            {r.diff}
          </text>
        </g>
      ))}

      {/* Right Card: Stacked Bit Budget Breakdown */}
      <rect x="418" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        B. Cross-Entropy = Entropy + KL Penalty
      </text>
      <text x="434" y="49" fontSize="9.8" fill="var(--text-muted)">
        Averaged over P, under-allocating A outweighs saving on C and D
      </text>

      {/* Stacked bar */}
      <rect x="434" y="72" width="308" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="588" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(P) = 1.750 bits
      </text>
      <text x="588" y="105" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        irreducible source floor
      </text>

      <rect x="744" y="72" width="46" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="767" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        +0.25
      </text>
      <text x="767" y="105" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        KL
      </text>

      {/* Total Bracket */}
      <rect x="434" y="128" width="356" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="612" y="149" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(P, Q) = H(P) + D_KL(P || Q) = 2.000 bits
      </text>
      <text x="612" y="169" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Minimizing Cross-Entropy over Q equals minimizing D_KL(P || Q) ≥ 0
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

      {/* Circle X (cx=184, cy=114, r=68) and Circle Y (cx=282, cy=114, r=68) */}
      <circle cx="184" cy="114" r="68" fill="var(--accent-soft)" fillOpacity="0.65" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="282" cy="114" r="68" fill="var(--teal-soft)" fillOpacity="0.65" stroke="var(--teal)" strokeWidth="2" />

      {/* Top Labels clear of circles */}
      <text x="150" y="44" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(X)
      </text>
      <text x="316" y="44" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(Y)
      </text>

      {/* Inside regions */}
      <text x="150" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(X | Y)
      </text>
      <text x="150" y="126" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        unique X
      </text>

      <rect x="206" y="96" width="54" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="233" y="113" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        I(X;Y)
      </text>
      <text x="233" y="126" textAnchor="middle" fontSize="8.4" fontWeight="600" fill="var(--ok)">
        shared
      </text>

      <text x="316" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(Y | X)
      </text>
      <text x="316" y="126" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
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
  number: '1.2',
  title: 'KL Divergence, Cross-Entropy Loss & Mutual Information',
  summary:
    'Measure distribution mismatch with Kullback–Leibler (KL) divergence, prove Gibbs’ inequality via Jensen, unify Cross-Entropy loss with MLE, formalize Mutual Information & the Data Processing Inequality, and test live distributions.',
  status: 'ready',
  sections: [
    {
      id: 'kl-divergence-gibbs-crossentropy',
      number: '1.2.1',
      title: "Kullback–Leibler (KL) Divergence, Gibbs' Inequality & Cross-Entropy",
      depth: 'mechanism',
      summary:
        "Interpret KL divergence as excess compression bits, prove D_KL(P || Q) ≥ 0 via Jensen's inequality, analyze Forward vs. Reverse KL asymmetry, and stabilize Cross-Entropy loss with Log-Sum-Exp.",
      prerequisites: ['Section 1.1.2 (Joint & Conditional Entropy)'],
      terms: [
        'Kullback–Leibler (KL) Divergence',
        "Gibbs' Inequality",
        'Cross-Entropy H(P, Q)',
        'Forward vs. Reverse KL',
        'Log-Sum-Exp (LSE)',
      ],
      slides: [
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
                Kullback and Leibler (1951) introduced <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" /> (also called{' '}
                <strong>relative entropy</strong>) as the directed divergence from prior/model <MathFormula tex="Q" />{' '}
                to true distribution <MathFormula tex="P" />. Notice the double bar <MathFormula tex="P \| Q" />: order
                matters!
              </p>
              <p>
                In compression terms, if you build an optimal code for distribution <MathFormula tex="Q" /> (assigning
                code length <MathFormula tex="-\log_2 q(x)" /> bits to symbol <MathFormula tex="x" />) and feed it data
                drawn from <MathFormula tex="P" />, your average code length is <MathFormula tex="H(P, Q)" /> bits,
                wasting exactly <MathFormula tex="D_{\mathrm{KL}}(P \| Q)" /> extra bits per symbol over Shannon’s floor{' '}
                <MathFormula tex="H(P)" />.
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
                Notice how powerful Gibbs’ Inequality is as a master lemma—three foundational theorems drop out
                immediately as corollaries:
              </p>
              <ul>
                <li>
                  <strong>Cross-Entropy Floor:</strong> <MathFormula tex="H(P, Q) = H(P) + D_{\mathrm{KL}}(P \| Q) \ge H(P)" />.
                </li>
                <li>
                  <strong>Uniform Maximum Entropy:</strong> Choosing <MathFormula tex="Q = U" /> (uniform) gives{' '}
                  <MathFormula tex="D_{\mathrm{KL}}(P \| U) = \log_2 |\mathcal{X}| - H(P) \ge 0 \implies H(P) \le \log_2 |\mathcal{X}|" />.
                </li>
                <li>
                  <strong>Mutual Information Non-Negativity:</strong> Setting <MathFormula tex="P = P_{XY}" /> and{' '}
                  <MathFormula tex="Q = P_X \otimes P_Y" /> proves <MathFormula tex="I(X; Y) \ge 0" /> and therefore{' '}
                  <MathFormula tex="H(Y \mid X) \le H(Y)" />!
                </li>
              </ul>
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
                A true mathematical metric <MathFormula tex="d(P, Q)" /> must satisfy non-negativity, identity of
                indiscernibles, <strong>symmetry</strong> (<MathFormula tex="d(P, Q) = d(Q, P)" />), and the{' '}
                <strong>triangle inequality</strong>. KL divergence fails BOTH symmetry and the triangle inequality!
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
          ),
          notes: (
            <>
              <p>
                Why does every Machine Learning (ML) classifier and autoregressive Large Language Model (LLM) optimize
                Cross-Entropy loss? Suppose we observe <MathFormula tex="N" /> Independent and Identically Distributed
                (i.i.d.) training samples <MathFormula tex="(x_i, y_i)" /> from empirical distribution{' '}
                <MathFormula tex="\hat{P}" />:
              </p>
              <MathFormula
                display
                tex="\frac{1}{N}\sum_{i=1}^N -\log q_\theta(y_i \mid x_i) = H(\hat{P}, Q_\theta) = H(\hat{P}) + D_{\mathrm{KL}}(\hat{P} \| Q_\theta)"
              />
              <p>
                Minimizing empirical Cross-Entropy simultaneously: (1) maximizes the log-likelihood{' '}
                <MathFormula tex="\sum_i \log q_\theta(y_i \mid x_i)" /> (<strong>Maximum Likelihood Estimation, MLE</strong>),
                and (2) drives the Forward KL <MathFormula tex="D_{\mathrm{KL}}(\hat{P} \| Q_\theta)" /> toward zero!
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
          tag: 'Retrieval Check · Section 1.2.1',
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
                Notice why Option C is impossible by Gibbs’ Inequality: even if you try to "cheat" by assigning zero
                probability to rare symbols, your code can never beat <MathFormula tex="H(P)" />—any symbol with{' '}
                <MathFormula tex="P(x) &gt; 0" /> and <MathFormula tex="Q(x) = 0" /> causes an unencodable symbol error (
                <MathFormula tex="+\infty" /> penalty)!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mutual-information-and-dpi',
      number: '1.2.2',
      title: 'Mutual Information I(X; Y) & The Data Processing Inequality',
      depth: 'internals',
      summary:
        'Unify Mutual Information via KL divergence from independence and the Information Diagram, then prove the Data Processing Inequality (DPI) for Markov chains X → Y → Z.',
      prerequisites: ['Section 1.2.1 (KL Divergence & Gibbs’ Inequality)'],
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
                Notice the striking contrast with Pearson correlation <MathFormula tex="\rho(X, Y)" />: if{' '}
                <MathFormula tex="X \sim \text{Uniform}(\{-1, 0, +1\})" /> and <MathFormula tex="Y = X^2" />, linear
                correlation is <MathFormula tex="\rho(X, Y) = 0" />, yet <MathFormula tex="I(X; Y) = H(Y) = H_2(1/3) \approx 0.918\text{ bits} &gt; 0" />!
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
          id: 'data-processing-inequality-proof',
          title: 'The Data Processing Inequality (DPI): Post-Processing Cannot Create Bits',
          subtitle: 'Why no clever algorithm or neural layer Z = g(Y) can extract more about X than Y already holds',
          tag: 'Internals · Markov Chain Theorem',
          takeaway:
            'For any Markov chain X → Y → Z, the Data Processing Inequality (DPI) guarantees I(X; Z) ≤ I(X; Y) — post-processing can preserve or lose information, never create it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MarkovChainDpiSvg />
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
                Notice why the Data Processing Inequality (DPI) is one of the deepest practical constraints in signal
                processing, statistics, and deep learning: if <MathFormula tex="Y" /> is a noisy sensor image and{' '}
                <MathFormula tex="Z = g(Y)" /> is any deterministic filter, denoiser, or feature extractor,{' '}
                <MathFormula tex="I(X; Z) \le I(X; Y)" /> always!
              </p>
              <p>
                Wait: why do deep networks still compute representations <MathFormula tex="Z = g(Y)" /> if they cannot
                increase mutual information about label <MathFormula tex="X" />? Because raw <MathFormula tex="Y" />{' '}
                entangles <MathFormula tex="X" /> with irrelevant nuisance bits; a good representation discards nuisance
                entropy <MathFormula tex="H(Z)" /> while keeping <MathFormula tex="I(X; Z) \approx I(X; Y)" />—making{' '}
                <MathFormula tex="X" /> <em>linearly separable</em>!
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
      number: '1.2.3',
      title: 'Modern ML Applications, Interactive Lab & Synthesis Check',
      depth: 'sota',
      summary:
        'Connect entropy, KL divergence, and mutual information to Variational Autoencoders (VAE), Reinforcement Learning from Human Feedback (RLHF), Contrastive Noise-Contrastive Estimation (InfoNCE), and Bits Per Byte (BPB), then run the interactive POE lab.',
      prerequisites: ['Section 1.2.1 (KL Divergence)', 'Section 1.2.2 (Mutual Information & DPI)'],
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
            'How Variational Autoencoder (VAE) Evidence Lower Bounds (ELBO), Reinforcement Learning from Human Feedback (RLHF), Noise-Contrastive Estimation (InfoNCE), and Bits Per Byte (BPB) operationalize Chapter 1',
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
                    satisfies <MathFormula tex="I(X; Y) \ge \log K - \mathcal{L}_{\text{InfoNCE}}" />. For LLM
                    comparison across vocabularies, <strong>Bits Per Byte (BPB)</strong> converts total cross-entropy
                    nats into <MathFormula tex="\text{loss}_{\text{nats}} \cdot \frac{\text{tokens}}{\text{bytes} \cdot \ln 2}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do foundation-model evaluations report <strong>Bits Per Byte (BPB)</strong> instead of raw token
                perplexity when comparing two models with different tokenizers? Because changing a tokenizer changes{' '}
                <MathFormula tex="H(X_{\text{token}})" />: larger vocabularies pack more characters per token, inflating
                per-token cross-entropy even when compression quality is identical! Dividing total bits by UTF-8 byte
                count normalizes by a tokenizer-invariant physical unit.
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
                Work through all four presets using <strong>Predict–Observe–Explain (POE)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 (Skewed vs. Uniform):</strong> Verify numerically that{' '}
                  <MathFormula tex="H(P, Q) = 2.000 = 1.750 + 0.250\text{ bits}" />.
                </li>
                <li>
                  <strong>Preset 2 (Zero Support):</strong> Watch <MathFormula tex="Q(D) = 0" /> send{' '}
                  <MathFormula tex="D_{\mathrm{KL}}(P \| Q) \to +\infty" /> while{' '}
                  <MathFormula tex="D_{\mathrm{KL}}(Q \| P) = 0.250\text{ bits}" /> stays finite!
                </li>
                <li>
                  <strong>Preset 3 (Mode Asymmetry):</strong> Compare how Forward KL heavily penalizes starving mode{' '}
                  <MathFormula tex="D" /> (<MathFormula tex="1.003" /> vs. <MathFormula tex="0.606\text{ bits}" />).
                </li>
                <li>
                  <strong>Preset 4 (Exact Match):</strong> Confirm Gibbs’ Equality{' '}
                  <MathFormula tex="D_{\mathrm{KL}}(P \| Q) = D_{\mathrm{KL}}(Q \| P) = 0" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-mutual-info-dpi',
          title: 'Diagnostic Check: Mutual Information & Data Processing Inequality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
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
                Notice why Option D is a classic confusion: <MathFormula tex="H(Z) = 3\text{ bits}" /> measures total
                variation across the 8 clusters, which can easily come from channel noise rather than signal{' '}
                <MathFormula tex="X" />! Always bound <MathFormula tex="I(X; Z) \le \min(H(Z), I(X; Y))" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
