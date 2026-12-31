import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function MarkovVsIidSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between memoryless i.i.d. coding at 1.00 bit per symbol and Markov entropy rate at 0.469 bits per symbol on a sticky binary source and JSON telemetry"
    >
      <defs>
        <marker id="mk-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Sticky Markov Source */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Sticky 2-State Markov Source (π = [0.5, 0.5])
      </text>
      <text x="30" y="47" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Marginal P(0)=P(1)=0.50, yet P(stay)=0.90, P(flip)=0.10
      </text>

      <path d="M 94 94 C 60 54, 128 54, 114 94" fill="none" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#mk-s1-arr)" />
      <text x="98" y="63" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">0.90</text>

      <path d="M 294 94 C 260 54, 328 54, 314 94" fill="none" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#mk-s1-arr)" />
      <text x="298" y="63" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">0.90</text>

      <path d="M 126 108 Q 202 84 278 108" fill="none" stroke="var(--warn)" strokeWidth="1.7" strokeDasharray="4 2" markerEnd="url(#mk-s1-arr)" />
      <text x="202" y="92" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">flip 0.10</text>

      <path d="M 278 130 Q 202 154 126 130" fill="none" stroke="var(--warn)" strokeWidth="1.7" strokeDasharray="4 2" markerEnd="url(#mk-s1-arr)" />
      <text x="202" y="152" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">flip 0.10</text>

      <circle cx="102" cy="118" r="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="102" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>

      <circle cx="302" cy="118" r="22" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="302" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">1</text>

      <rect x="28" y="162" width="358" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="178" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stream: 000000001111111110000000 (avg run = 10 bits)
      </text>

      {/* Right: Redundancy Gap */}
      <rect x="416" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="432" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Why i.i.d. Huffman/ANS Wastes Bandwidth
      </text>
      <text x="432" y="47" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Marginal entropy H(X₁) ignores conditional dependence X_t | X_t-1
      </text>

      {/* Sticky binary comparison */}
      <text x="432" y="72" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        i.i.d. Huffman/ANS (sticky binary): 1.000 b/sym
      </text>
      <rect x="432" y="78" width="350" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="444" y="90" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        H(X₁) = H₂(0.50) = 1.000 bit/symbol (0% savings!)
      </text>

      <text x="432" y="114" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        True Markov Rate H(𝒳) = H₂(0.10): 0.469 b/sym
      </text>
      <rect x="432" y="120" width="350" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="432" y="120" width="164" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="442" y="132" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.469 b/sym (2.13× win)
      </text>

      <rect x="432" y="148" width="358" height="38" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="444" y="164" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        JSON Telemetry: {"{\"svc\":\"auth\",\"ok\":true}"}
      </text>
      <text x="444" y="179" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Marginal byte H(X₁) ≈ 4.7 b/B vs. conditional H(𝒳) &lt; 1.0 b/B!
      </text>
    </svg>
  );
}

function ErgodicAepSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Shannon-McMillan-Breiman ergodic typical set volume 2 to the nH(X) nested strictly inside i.i.d. typical set 2 to the nH(X1) and total sequence universe"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
        Shannon–McMillan–Breiman Theorem: Ergodic Asymptotic Equipartition Property (AEP)
      </text>

      {/* Outer Universe */}
      <rect x="30" y="44" width="246" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="153" y="65" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        All Sequences |𝒳|ⁿ
      </text>
      <text x="153" y="82" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Raw fixed-width: n log₂|𝒳|
      </text>
      <text x="153" y="100" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (e.g. 2ⁿ for binary)
      </text>
      <text x="153" y="156" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mostly untypical junk
      </text>

      {/* Middle: i.i.d. typical */}
      <rect x="292" y="44" width="246" height="128" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="415" y="65" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        i.i.d. Typical Set ~ 2^(n H(X₁))
      </text>
      <text x="415" y="82" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Matches marginal counts only
      </text>
      <text x="415" y="100" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Includes scrambled "010101..."
      </text>
      <text x="415" y="156" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        i.i.d. Huffman/ANS lives here
      </text>

      {/* Inner: Ergodic typical */}
      <rect x="554" y="44" width="236" height="128" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="672" y="65" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ergodic Typical ~ 2^(n H(𝒳))
      </text>
      <text x="672" y="82" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Prob ≈ 2^(−n H(𝒳)) per string
      </text>
      <text x="672" y="100" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Captures runs &amp; grammar
      </text>
      <text x="672" y="122" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        H(𝒳) ≤ H(X₁) always!
      </text>
      <text x="672" y="156" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Universal LZ / Context floor
      </text>
    </svg>
  );
}

function UniversalCodingSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between parametric two-pass coding that requires knowing distribution P versus one-pass universal coding that adapts online without knowing P"
    >
      {/* Left: Known-P Coding */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        A. Parametric Coding (Huffman / Static ANS)
      </text>
      <text x="30" y="48" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Assumes known fixed distribution P(x₁, ..., x_k)
      </text>

      <rect x="30" y="64" width="354" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="44" y="82" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Requires 2-pass scan OR hardcoded table Q
      </text>
      <text x="44" y="98" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Order-k table blows up: |Σ|^k entries + header!
      </text>

      <rect x="30" y="120" width="354" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="44" y="139" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Drift Penalty: pays D_KL(P ‖ Q) extra bits/sym
      </text>
      <text x="44" y="157" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Switching English → JSON breaks static model Q.
      </text>

      {/* Right: Universal Coding */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="31" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Universal Source Coding (Ziv–Lempel, CTW)
      </text>
      <text x="436" y="48" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Single algorithm E_n with ZERO prior knowledge of P
      </text>

      <rect x="436" y="64" width="354" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="450" y="82" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Builds dictionary / context tree strictly online
      </text>
      <text x="450" y="98" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Decoder mirrors identical updates from prefix!
      </text>

      <rect x="436" y="120" width="354" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="450" y="139" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Guarantee: limsup L̄_n ≤ H(𝒳) for EVERY ergodic P
      </text>
      <text x="450" y="157" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Automatically adapts to English, code, DNA, JSON.
      </text>
    </svg>
  );
}

export const entropyRatesAndUniversalTheoremTopic: Topic = {
  id: 'entropy-rates-and-universal-theorem',
  number: '5.1',
  title: 'Entropy Rates, Markov Sources & Ziv–Lempel Universality',
  summary:
    'Why memoryless i.i.d. Huffman/ANS leaves huge redundancy on correlated text, code, and JSON streams; formalizing Stationary & Markov Entropy Rate H(𝒳), Shannon–McMillan–Breiman AEP, and proving the Ziv–Lempel Universality Theorem via the LZ78 parsing lemma.',
  status: 'ready',
  sections: [
    {
      id: 'markov-entropy-rate-and-smb',
      number: '5.1.1',
      title: 'Correlated Streams, Markov Entropy Rate & Shannon–McMillan–Breiman',
      depth: 'concept',
      summary:
        'See why i.i.d. Huffman/ANS wastes >2× bits on correlated binary, code, and JSON telemetry streams, derive the two equivalent definitions of Entropy Rate H(𝒳), compute Markov entropy rates, and generalize AEP to stationary ergodic sources via Shannon–McMillan–Breiman.',
      prerequisites: [
        'Chapter 1 (infotheory-04-prob-log-basics: Typical Sets AEP)',
        'Chapter 2 (infotheory-01-entropy: Joint & Conditional Entropy Chain Rules)',
      ],
      terms: [
        'Entropy Rate H(𝒳)',
        'Markov Source',
        'Stationary Process',
        'Ergodic Process',
        'Shannon–McMillan–Breiman Theorem',
      ],
      slides: [
        {
          id: 'why-iid-coding-fails-correlated',
          title: 'Why i.i.d. Huffman & ANS Miss Massive Redundancy on Correlated Streams',
          subtitle: 'Memoryless coders only see symbol frequencies—ignoring sticky runs, English digrams, code syntax, and JSON keys',
          tag: 'Basics · First Principles',
          fragments: 2,
          takeaway:
            'A memoryless (i.i.d.) Huffman or ANS coder pays H(X₁) bits/symbol even when consecutive symbols are strongly predictable, leaving the entire mutual information I(Xₙ; X₁ⁿ⁻¹) on the table.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MarkovVsIidSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Hand-Traceable Sticky Telemetry Example</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Consider a binary health-check flag that flips state only{' '}
                      <MathFormula tex="10\%" /> of the time (<MathFormula tex="P(0\to 1) = P(1\to 0) = 0.10" />). Over
                      a long window, zeros and ones each appear <MathFormula tex="50\%" /> of the time, so any
                      single-symbol i.i.d. coder assigns <MathFormula tex="1\text{ bit}" /> per flag (<MathFormula tex="H(X_1) = 1.000" />).
                      Yet once you know <MathFormula tex="X_{t-1}" />, the next flag only surprises you{' '}
                      <MathFormula tex="H_2(0.10) = 0.469\text{ bits}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. English, Source Code &amp; JSON Telemetry
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Real byte streams are wildly non-i.i.d.: in English, <code>q</code> predicts <code>u</code>; in
                      Rust/TypeScript, <code>import </code> predicts module paths; in JSON logs,{' '}
                      <code>{'"region":"us-east-'}</code> predicts <code>1"</code>. Marginal byte entropy sits near{' '}
                      <MathFormula tex="4.5\text{–}5.0\text{ bits/byte}" />, while true conditional entropy drops to{' '}
                      <MathFormula tex="\approx 0.7\text{–}1.5\text{ bits/byte}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Could we fix i.i.d. Huffman simply by grouping <MathFormula tex="k" /> bytes into one giant super-symbol
                (say <MathFormula tex="k = 8" />)? Not in general! A <MathFormula tex="k" />-byte alphabet has{' '}
                <MathFormula tex="256^8 = 1.84 \times 10^{19}" /> symbols—impossible to estimate or store in a Huffman
                tree. That combinatorial explosion is exactly why we need both formal <strong>entropy rates</strong> and{' '}
                <strong>universal adaptive compressors</strong>!
              </p>
              <Callout kind="invariant" title="Conditioning Always Reduces Entropy">
                By Chapter 2’s chain rule, <MathFormula tex="H(X_n \mid X_1^{n-1}) \le H(X_n)" /> with equality if and
                only if <MathFormula tex="X_n" /> is independent of the past. Every predictable structural dependency in
                text, code, or telemetry widens the gap <MathFormula tex="H(X_1) - H(\mathcal{X}) &gt; 0" />.
              </Callout>
            </>
          ),
          terms: ['Entropy Rate H(𝒳)', 'Markov Source'],
          references: [
            {
              label: 'Prediction and Entropy of Printed English',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 30(1), pp. 50–64',
              year: 1951,
            },
          ],
        },
        {
          id: 'stationary-and-markov-entropy-rate',
          title: 'Stationary & Markov Entropy Rate: Two Equivalent Limits',
          subtitle: 'Formalizing H(𝒳) = lim (1/n) H(X₁ⁿ) = lim H(Xₙ | X₁ⁿ⁻¹) and closed-form Markov chain rates',
          tag: 'Formal Theory · Entropy Rate',
          fragments: 0,
          takeaway:
            'For any stationary stochastic process, the per-symbol block entropy (1/n) H(X₁ⁿ) and the conditional next-symbol entropy H(Xₙ | X₁ⁿ⁻¹) converge to the exact same Entropy Rate H(𝒳); for a 1st-order Markov chain, H(𝒳) = H(X₂ | X₁).',
          visual: (
            <Derivation
              title="Deriving Stationary Entropy Rate Equivalence & Markov Closed Form"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Two Candidate Definitions of Entropy Rate',
                  tex: 'H(\\mathcal{X}) = \\lim_{n\\to\\infty} \\frac{1}{n} H(X_1, X_2, \\dots, X_n), \\qquad H\'(\\mathcal{X}) = \\lim_{n\\to\\infty} H(X_n \\mid X_1, \\dots, X_{n-1})',
                  note: 'H(𝒳) measures average bits per symbol over long blocks; H′(𝒳) measures incremental uncertainty of the next symbol given the entire past.',
                },
                {
                  label: 'Monotonicity Under Stationarity (Cesàro Proof)',
                  tex: 'H(X_n \\mid X_1^{n-1}) \\le H(X_n \\mid X_2^{n-1}) = H(X_{n-1} \\mid X_1^{n-2}) \\implies H(X_n \\mid X_1^{n-1}) \\downarrow H\'(\\mathcal{X})',
                  note: 'Dropping the oldest symbol X₁ never decreases entropy, and shift-invariance (stationarity) shifts indices by 1. Hence conditional entropy decreases monotonically to a non-negative limit!',
                },
                {
                  label: 'Chain Rule + Cesàro Mean Proves H(𝒳) = H′(𝒳)',
                  tex: '\\frac{1}{n} H(X_1^n) = \\frac{1}{n}\\sum_{k=1}^n H(X_k \\mid X_1^{k-1}) \\xrightarrow{n\\to\\infty} H\'(\\mathcal{X}) = H(\\mathcal{X})',
                  note: 'By the chain rule, (1/n)H(X₁ⁿ) is the running average of a sequence converging to H′(𝒳), so Cesàro summation forces both limits to agree!',
                },
                {
                  label: 'Closed Form for a 1st-Order Stationary Markov Chain',
                  tex: 'H(\\mathcal{X}) = H(X_2 \\mid X_1) = -\\sum_{i} \\pi_i \\sum_{j} P_{ij} \\log_2 P_{ij}',
                  note: 'By the Markov property, Xₙ depends only on X_{n-1}. With stationary distribution π = πP, all conditional terms for n ≥ 2 collapse to H(X₂ | X₁).',
                },
                {
                  label: 'Worked Asymmetric Example: P = [[0.8, 0.2], [0.4, 0.6]]',
                  tex: '\\pi = \\bigl[\\tfrac{2}{3},\\; \\tfrac{1}{3}\\bigr] \\implies H(\\mathcal{X}) = \\tfrac{2}{3}H_2(0.2) + \\tfrac{1}{3}H_2(0.4) = \\tfrac{2}{3}(0.722) + \\tfrac{1}{3}(0.971) = 0.805\\text{ b/sym}',
                  note: 'Compare against marginal i.i.d. entropy H(X₁) = H₂(2/3) = 0.918 bits/symbol: conditioning saves 0.113 bits/symbol forever.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why stationarity matters for Cesàro equivalence: if a non-stationary process emits fresh random
                bits only on exponentially sparse indices <MathFormula tex="n = 2^k" />,{' '}
                <MathFormula tex="\frac{1}{n}H(X_1^n) \to 0" /> even though <MathFormula tex="H(X_n \mid X_1^{n-1})" />{' '}
                oscillates between <MathFormula tex="0" /> and <MathFormula tex="1" />! Stationarity guarantees time-translation
                invariance, making <MathFormula tex="H(\mathcal{X})" /> well-defined.
              </p>
            </>
          ),
          terms: ['Entropy Rate H(𝒳)', 'Stationary Process', 'Markov Source'],
          references: [
            {
              label: 'Elements of Information Theory (Chapter 4: Entropy Rates of a Stochastic Process)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'shannon-mcmillan-breiman-aep',
          title: 'Shannon–McMillan–Breiman Theorem: The Ergodic AEP',
          subtitle: 'Extending Chapter 1’s Asymptotic Equipartition Property from i.i.d. coins to arbitrary stationary ergodic streams',
          tag: 'Formal Theory · Ergodic AEP',
          fragments: 2,
          takeaway:
            'The Shannon–McMillan–Breiman Theorem proves that for any stationary ergodic source, −(1/n) log₂ P(X₁ⁿ) → H(𝒳) almost surely, concentrating almost all trajectories in a typical set of size ≈ 2^{n H(𝒳)}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ErgodicAepSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Formal Statement (Almost-Sure Convergence)</div>
                    <MathFormula
                      tex="-\frac{1}{n}\log_2 P(X_1, X_2, \dots, X_n) \xrightarrow{\text{a.s.}} H(\mathcal{X}) \quad (n \to \infty)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If a source is <strong>stationary</strong> (time-shift invariant) and <strong>ergodic</strong> (a
                      single infinitely long sample visits every regime with its true probability rather than getting
                      trapped in one sub-component), empirical log-probability per symbol converges with probability 1
                      to <MathFormula tex="H(\mathcal{X})" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Typical Set Volume &amp; Compression Converse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Just like Chapter 1’s i.i.d. AEP, nearly 100% of probability mass lives inside an ergodic typical
                      set <MathFormula tex="A_\epsilon^{(n)}" /> of cardinality <MathFormula tex="\approx 2^{n H(\mathcal{X})}" />{' '}
                      (each typical sequence carrying probability <MathFormula tex="\approx 2^{-n H(\mathcal{X})}" />).
                      Enumerating <MathFormula tex="A_\epsilon^{(n)}" /> needs <MathFormula tex="H(\mathcal{X})" />{' '}
                      bits/symbol—and no lossless code can beat <MathFormula tex="H(\mathcal{X})" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is <strong>ergodicity</strong> required? Suppose a coin-flipper picks Coin A (always outputs{' '}
                <code>0</code>) with probability <MathFormula tex="0.5" /> or Coin B (fair <MathFormula tex="50/50" />){' '}
                with probability <MathFormula tex="0.5" /> at time <MathFormula tex="t=0" />, then sticks with that coin
                forever. That mixture is stationary, <em>not</em> ergodic: half of realizations see sample entropy{' '}
                <MathFormula tex="0" /> and half see <MathFormula tex="1" />, so{' '}
                <MathFormula tex="-\frac{1}{n}\log_2 P(X_1^n)" /> converges to a random variable rather than a single
                constant <MathFormula tex="H(\mathcal{X})" />!
              </p>
            </>
          ),
          terms: ['Ergodic Process', 'Shannon–McMillan–Breiman Theorem'],
          references: [
            {
              label: 'The Basic Theorems of Information Theory',
              authors: 'McMillan, B.',
              venue: 'Annals of Mathematical Statistics, 24(2), pp. 196–219',
              year: 1953,
            },
            {
              label: 'The Individual Ergodic Theorem of Information Theory',
              authors: 'Breiman, L.',
              venue: 'Annals of Mathematical Statistics, 28(3), pp. 809–811',
              year: 1957,
            },
          ],
        },
        {
          id: 'check-markov-entropy-rate',
          title: 'Diagnostic Check: Markov Entropy Rate vs. i.i.d. Marginal Coding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Conditioning on Markov memory captures temporal predictability, shrinking both achievable bits/symbol and the typical set exponent from marginal H(X₁) down to H(𝒳).',
          visual: (
            <CheckQuestion
              scenario="A telemetry channel emits binary heartbeat bits from a symmetric 2-state Markov chain with P(X_t = X_{t-1}) = 0.89 and P(X_t ≠ X_{t-1}) = 0.11 (where binary entropy H₂(0.11) ≈ 0.500 bits), yielding stationary marginal P(0) = P(1) = 0.50."
              prompt="How does single-symbol i.i.d. ANS compression compare to the true Markov Entropy Rate H(𝒳) and the Shannon–McMillan–Breiman typical set size for n = 1,000 bits?"
              options={[
                {
                  id: 'a',
                  label: 'Both i.i.d. ANS and H(𝒳) equal 0.500 bits/bit, with typical set size ~ 2⁵⁰⁰',
                  detail: 'i.i.d. ANS only models the marginal P(0)=P(1)=0.50, so it spends 1.000 bit/bit.',
                },
                {
                  id: 'b',
                  label: 'i.i.d. ANS spends 1.000 bit/bit, while H(𝒳) = 0.500 bits/bit shrinks typical trajectories to ~ 2⁵⁰⁰',
                  detail: 'Marginal entropy H(X₁)=H₂(0.5)=1.000, whereas H(𝒳)=H(X₂|X₁)=H₂(0.11)=0.500 gives |A_ε^(1000)| ≈ 2⁵⁰⁰.',
                },
                {
                  id: 'c',
                  label: 'i.i.d. ANS spends 0.890 bits/bit, while H(𝒳) = 0.110 bits/bit equals the flip rate',
                  detail: 'Surprisal is logarithmic −p log₂ p − (1−p) log₂(1−p), never linear in p or 1−p.',
                },
                {
                  id: 'd',
                  label: 'Because marginal P(0)=P(1)=0.50, Shannon–McMillan–Breiman forces H(𝒳) = 1.000 bit/bit',
                  detail: 'Shannon–McMillan–Breiman converges to H(𝒳) = lim H(X_n | X₁ⁿ⁻¹) = 0.500, NOT H(X₁).',
                },
              ]}
              correctId="b"
              explanation="Because the symmetric Markov chain spends equal time in 0 and 1, its marginal distribution is (0.50, 0.50), trapping any memoryless i.i.d. Huffman/ANS encoder at H(X₁) = 1.000 bit/symbol. Conditioning on the previous bit yields H(𝒳) = H(X₂ | X₁) = 0.5·H₂(0.11) + 0.5·H₂(0.11) = 0.500 bits/symbol, so by Shannon–McMillan–Breiman almost all probability over n = 1,000 bits concentrates inside ~ 2^(1000 × 0.500) = 2⁵⁰⁰ typical sequences!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly a simple 1-bit XOR differential filter (<MathFormula tex="D_t = X_t \oplus X_{t-1}" />)
                exposes that <MathFormula tex="0.500\text{ bits/bit}" /> floor for this chain: <MathFormula tex="D_t" />{' '}
                is i.i.d. Bernoulli(<MathFormula tex="0.11" />), which ANS immediately compresses to{' '}
                <MathFormula tex="0.500\text{ bits/bit}" />! Real-world data has unknown variable-order dependencies,
                which takes us directly to Universal Source Coding in Section 5.1.2.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'universal-coding-and-lz78-theorem',
      number: '5.1.2',
      title: 'Universal Source Coding & Ziv–Lempel Universality Theorem',
      depth: 'concept',
      summary:
        'Define universal compression without knowing the source distribution P, prove the Ziv–Lempel Universality Theorem via the LZ78 distinct-phrase parsing lemma and Ziv’s inequality, and hand-trace LZ78 dictionary trie construction.',
      prerequisites: ['Section 5.1.1 (Markov Entropy Rate & Shannon–McMillan–Breiman AEP)'],
      terms: [
        'Universal Source Coding',
        'Ziv–Lempel Universality Theorem',
        'LZ78 Parsing Lemma',
        'Ziv’s Inequality',
      ],
      slides: [
        {
          id: 'what-is-universal-source-coding',
          title: 'Universal Source Coding: Achieving H(𝒳) Without Knowing Distribution P',
          subtitle: 'One fixed encoder–decoder pair learns arbitrary ergodic structure on the fly with zero prior probability tables',
          tag: 'Formal Theory · Universality',
          fragments: 2,
          takeaway:
            'A code sequence Eₙ is universal over stationary ergodic sources if limsup (1/n) E[ℓ(X₁ⁿ)] ≤ H(𝒳) for EVERY source P simultaneously—without knowing P in advance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <UniversalCodingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Static Parametric Coding Breaks</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Chapter 4’s Huffman and ANS assume you already know <MathFormula tex="P" /> (or pay a second pass
                      plus a table header). Worse, if you try to hardcode an order-<MathFormula tex="k" /> Markov table
                      for bytes (<MathFormula tex="|\Sigma| = 256" />), even <MathFormula tex="k = 4" /> needs{' '}
                      <MathFormula tex="256^4 \approx 4.3 \times 10^9" /> context buckets!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Universal Optimality Criterion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A compressor is <strong>universal</strong> if, given <em>zero</em> advance knowledge of{' '}
                      <MathFormula tex="P" />, its per-symbol redundancy vanishes asymptotically:{' '}
                      <MathFormula tex="\limsup_{n\to\infty} \frac{1}{n}\ell(X_1^n) \le H(\mathcal{X})" /> almost
                      surely for <em>every</em> stationary ergodic source <MathFormula tex="P" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle conceptual leap: <strong>universal</strong> does <em>not</em> mean compressing every
                possible string (by pigeonhole principle, no lossless bijection can shrink all <MathFormula tex="2^n" />{' '}
                strings!). It means that for <em>any</em> stationary ergodic stochastic generator <MathFormula tex="P" />,
                the single fixed compressor automatically learns <MathFormula tex="P" />’s hidden patterns fast enough
                that its learning cost per symbol goes to zero as <MathFormula tex="n \to \infty" />.
              </p>
            </>
          ),
          terms: ['Universal Source Coding'],
        },
        {
          id: 'ziv-lempel-universality-proof',
          title: 'Ziv–Lempel Universality Theorem: Proof via the LZ78 Parsing Lemma',
          subtitle: 'Why greedy distinct-phrase parsing bounds phrase count c(n) ≤ O(n / log n) and beats every finite-order Markov model asymptotically',
          tag: 'Formal Theory · Canonical Proof',
          fragments: 0,
          takeaway:
            'By forcing every parsed phrase to be distinct, LZ78 guarantees c(n) ≤ n / log₂ n (1 + o(1)) phrases; Ziv’s inequality then bounds c(n) log₂ c(n) ≤ −log₂ Q_k(x₁ⁿ) + o(n), proving limsup L̄_n ≤ H(𝒳).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Proof Sketch: Ziv–Lempel Universality Theorem (LZ78 Parsing Lemma)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Distinct-Phrase Parsing Bound (LZ78 Lemma)',
                    tex: 'c(n) \\le \\frac{n}{(1 - \\epsilon_n)\\log_2 n} = O\\!\\left(\\frac{n}{\\log_2 n}\\right)',
                    note: 'Suppose x₁ⁿ is parsed into c(n) distinct phrases. There are only 2^k distinct binary strings of length k, so packing the shortest possible distinct phrases to sum to total length n forces c(n) to grow sublinearly: at most ~n / log₂ n phrases!',
                  },
                  {
                    label: '2. LZ78 Bitstream Length in Terms of c(n)',
                    tex: '\\ell_{\\text{LZ78}}(x_1^n) \\le c(n)\\bigl(\\lceil \\log_2 c(n) \\rceil + 1\\bigr) \\approx c(n)\\log_2 c(n) + O(c(n))',
                    note: 'Each of the c(n) phrases is emitted as (parent phrase index in 1..c(n), 1 new innovation bit). Because c(n) = O(n / log n), the extra O(c(n)) term divided by n vanishes as O(1 / log n) → 0!',
                  },
                  {
                    label: '3. Ziv’s Inequality Against Any Order-k Markov Model Q_k',
                    tex: '-\\log_2 Q_k(x_1^n) \\ge c(n)\\log_2 c(n) - O\\!\\left(c(n)\\log_2 \\log_2 n\\right)',
                    note: 'Group the c(n) distinct phrases by (phrase length ℓ, k-symbol prefix context s): within each bucket, all phrases are distinct so their Markov probabilities sum to ≤ 1. By log-sum / Jensen’s inequality, the empirical Markov surprisal −log₂ Q_k(x₁ⁿ) must exceed c(n) log₂ c(n) minus a sublinear penalty!',
                  },
                  {
                    label: '4. Divide by n and Take Limits (n → ∞, then k → ∞)',
                    tex: '\\limsup_{n\\to\\infty} \\frac{\\ell_{\\text{LZ78}}(X_1^n)}{n} \\le \\lim_{n\\to\\infty} -\\frac{1}{n}\\log_2 Q_k(X_1^n) = H(X_{k+1} \\mid X_1^k) \\xrightarrow{k\\to\\infty} H(\\mathcal{X})',
                    note: 'By choosing Q_k to be the true k-th order conditional distribution of the ergodic source, Birkhoff’s ergodic theorem equates the RHS to H(X_{k+1} | X₁^k), which shrinks to H(𝒳) as k → ∞—without LZ78 ever knowing P or k!',
                  },
                ]}
              />
              <Callout kind="invariant" title="Why Distinct Phrases Alone Guarantee Sublinear Learning Overhead">
                The magic of Ziv &amp; Lempel (1978) is purely combinatorial: you cannot have <MathFormula tex="c" />{' '}
                distinct strings whose total length is <MathFormula tex="n" /> unless average phrase length grows like{' '}
                <MathFormula tex="\log_2 n" />. Longer phrases amortize both dictionary pointers and the{' '}
                <MathFormula tex="1\text{-bit}" /> innovation symbol!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Wait: look carefully at the residual error term in Step 3:{' '}
                <MathFormula tex="O\!\left(\frac{\log_2 \log_2 n}{\log_2 n}\right)" /> or{' '}
                <MathFormula tex="O(1/\log n)" />! That proves universality as <MathFormula tex="n \to \infty" />,{' '}
                <em>and</em> immediately foreshadows Stage 4’s biggest engineering pitfall: <MathFormula tex="1/\log n" />{' '}
                decays excruciatingly slowly on short packets!
              </p>
            </>
          ),
          terms: ['Ziv–Lempel Universality Theorem', 'LZ78 Parsing Lemma', 'Ziv’s Inequality'],
          references: [
            {
              label: 'Compression of Individual Sequences via Variable-Rate Coding (LZ78)',
              authors: 'Ziv, J. & Lempel, A.',
              venue: 'IEEE Transactions on Information Theory, 24(5), pp. 530–536',
              year: 1978,
            },
            {
              label: 'Elements of Information Theory (Chapter 13.4–13.5: Lempel–Ziv & Universality)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'lz78-parsing-trace',
          title: 'Hand-Tracing LZ78 Greedy Parsing & Dictionary Trie Growth',
          subtitle: 'Watch a correlated 15-bit sequence "000011110000110" parse into unique dictionary prefixes online',
          tag: 'Mechanism · LZ78 Trace',
          fragments: 0,
          takeaway:
            'LZ78 scans left-to-right, greedily matching the longest phrase already in its trie and emitting (parent_index, next_bit) to insert a phrase 1 bit longer.',
          visual: (
            <StateTrace
              title='LZ78 Online Parsing Trace on Sticky Binary String "000011110000110" (n = 15)'
              columns={['Dictionary State', 'Parsed Phrase', 'Emitted Token & Cost']}
              steps={[
                {
                  label: 'Phrase 1: "0"',
                  summary:
                    'Root ε (index 0) has no child for "0". Emit (0, "0") and insert phrase 1 = "0".',
                  status: 'ok',
                  state: {
                    'Dict Size c': '1  {1: "0"}',
                    'Input Consumed': '[0] 00011110000110',
                    'Output Token': '(idx=0, bit="0") · ⌈log₂1⌉+1 = 1 bit',
                  },
                },
                {
                  label: 'Phrase 2: "00"',
                  summary:
                    'Next unseen prefix starting from "0" (idx 1) is "00". Emit (1, "0") and insert phrase 2 = "00".',
                  status: 'ok',
                  state: {
                    'Dict Size c': '2  {1: "0", 2: "00"}',
                    'Input Consumed': '0 [00] 011110000110',
                    'Output Token': '(idx=1, bit="0") · ⌈log₂2⌉+1 = 2 bits',
                  },
                },
                {
                  label: 'Phrase 3: "01"',
                  summary:
                    'Match "0" (idx 1), next bit is "1" (unseen!). Emit (1, "1") and insert phrase 3 = "01".',
                  status: 'ok',
                  state: {
                    'Dict Size c': '3  {..., 3: "01"}',
                    'Input Consumed': '000 [01] 1110000110',
                    'Output Token': '(idx=1, bit="1") · ⌈log₂3⌉+1 = 3 bits',
                  },
                },
                {
                  label: 'Phrase 4: "1"',
                  summary:
                    'Next bit is "1", unseen at root ε (idx 0). Emit (0, "1") and insert phrase 4 = "1".',
                  status: 'ok',
                  state: {
                    'Dict Size c': '4  {..., 4: "1"}',
                    'Input Consumed': '00001 [1] 110000110',
                    'Output Token': '(idx=0, bit="1") · ⌈log₂4⌉+1 = 3 bits',
                  },
                },
                {
                  label: 'Phrase 5: "11"',
                  summary:
                    'Match "1" (idx 4), next bit "1" unseen. Emit (4, "1") and insert phrase 5 = "11".',
                  status: 'ok',
                  state: {
                    'Dict Size c': '5  {..., 5: "11"}',
                    'Input Consumed': '000011 [11] 0000110',
                    'Output Token': '(idx=4, bit="1") · ⌈log₂5⌉+1 = 4 bits',
                  },
                },
                {
                  label: 'Phrases 6 & 7: "000", "011"',
                  summary:
                    'Match "00" (idx 2) + "0" → phrase 6 ("000"); then match "01" (idx 3) + "1" → phrase 7 ("011"), leaving final trailing "0" (matched to idx 1).',
                  status: 'ok',
                  state: {
                    'Final Dict c(15)': '7 phrases {1:"0", 2:"00", 3:"01", 4:"1", 5:"11", 6:"000", 7:"011"}',
                    'Total Phrases': 'c = 7 (+ EOF "0"), average length grows from 1 → 3 bits',
                    'Why It Scales': 'At n = 10⁶, average phrase length ≈ log₂ n ≈ 18 bits!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice that on a tiny <MathFormula tex="n = 15" /> string, LZ78 actually expands the output slightly
                (<MathFormula tex="1 + 2 + 3 + 3 + 4 + 4 + 4 = 21\text{ bits}" /> vs. <MathFormula tex="15\text{ bits}" />)
                because the dictionary starts empty! Only once <MathFormula tex="n" /> grows large enough for{' '}
                <MathFormula tex="\log_2 c(n)" /> to amortize across long repeated phrases does LZ78 beat raw size and
                converge toward <MathFormula tex="H(\mathcal{X})" />.
              </p>
            </>
          ),
          terms: ['LZ78 Parsing Lemma'],
        },
        {
          id: 'check-universal-lz78',
          title: 'Diagnostic Check: Why LZ78 Parsing Achieves Universal Compression',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Because LZ78 enforces strictly distinct phrases, phrase count c(n) ≤ O(n / log n); Ziv’s inequality then bounds coded bits by −log₂ Q_k(X₁ⁿ) + o(n), forcing convergence to H(𝒳) without knowing P.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements LZ78 greedy distinct-phrase parsing on a 100 MB stream generated by an unknown stationary ergodic 5th-order Markov source with true entropy rate H(𝒳) = 1.40 bits/byte."
              prompt="Why does Ziv–Lempel’s Universality Theorem guarantee LZ78’s compression rate approaches H(𝒳) = 1.40 bits/byte asymptotically—even though LZ78 never estimates a 5th-order transition matrix?"
              options={[
                {
                  id: 'a',
                  label: 'LZ78 secretly trains a 256⁵-entry Huffman table in a hidden first pass before emitting bits',
                  detail: 'LZ78 is strictly single-pass online and stores only c(n) observed phrases, never a 256⁵ matrix.',
                },
                {
                  id: 'b',
                  label: 'LZ78 drops rare high-surprisal substrings from the dictionary so c(n) stays constant O(1)',
                  detail: 'LZ78 is lossless and never drops phrases; c(n) grows sublinearly as O(n / log n).',
                },
                {
                  id: 'c',
                  label: 'Every distinct phrase emitted costs exactly H(𝒳) bits regardless of block length n',
                  detail: 'Short prefixes cost more than H(𝒳); universality holds asymptotically as n → ∞.',
                },
                {
                  id: 'd',
                  label: 'Distinct phrases force c(n) ≤ O(n / log n), and Ziv’s inequality bounds c(n) log c(n) ≤ −log₂ Q_k(x₁ⁿ) + o(n)',
                  detail: 'Any order-k Markov model Q_k satisfies −log₂ Q_k(x₁ⁿ) ≥ c(n) log₂ c(n) − o(n), squeezing LZ78’s rate down to H(𝒳).',
                },
              ]}
              correctId="d"
              explanation="Because LZ78 never inserts the same phrase twice, the maximum number of distinct phrases packing into n bytes is bounded by c(n) ≤ O(n / log n). Ziv’s inequality compares this combinatorial phrase count against ANY k-th order Markov distribution Q_k, proving c(n) log₂ c(n) ≤ −log₂ Q_k(x₁ⁿ) + o(n). Dividing by n and letting n → ∞ then k → ∞ drives LZ78’s bit rate down to H(𝒳) = 1.40 bits/byte with zero prior knowledge of P!"
            />
          ),
          notes: (
            <>
              <p>
                Notice that Ziv–Lempel universality holds for <strong>both</strong> LZ78 and LZ77 (sliding-window
                matching)—and in Topic 4.2 we will compare their concrete data structures, hardware speeds, finite-window
                pitfalls, and modern neural/LLM descendants!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
