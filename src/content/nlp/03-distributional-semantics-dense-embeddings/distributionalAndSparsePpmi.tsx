import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

function PpmiSvdPipelineSvg() {
  return (
    <svg
      viewBox="0 0 760 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Pipeline from sparse co-occurrence count matrix through PPMI reweighting and truncated SVD to dense low-dimensional word embeddings"
    >
      <defs>
        <marker id="embArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Step 1: One-hot problem */}
      <rect x="16" y="24" width="158" height="162" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="95" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. One-Hot Vectors
      </text>
      <text x="95" y="72" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        car  = [1, 0, 0, …]
      </text>
      <text x="95" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        auto = [0, 1, 0, …]
      </text>
      <text x="95" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        dot(car, auto) = 0
      </text>
      <text x="95" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Orthogonal! Zero sharing
      </text>
      <text x="95" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        for synonyms.
      </text>

      <line x1="174" y1="105" x2="198" y2="105" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#embArr)" />

      {/* Step 2: Co-occurrence */}
      <rect x="200" y="24" width="166" height="162" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="283" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        2. Window Counts C
      </text>
      <text x="283" y="72" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |V| × |V| sparse matrix
      </text>
      <text x="283" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Rows = target word w
      </text>
      <text x="283" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Cols = context word c
      </text>
      <text x="283" y="144" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--warn)">
        Problem: &ldquo;the&rdquo;, &ldquo;is&rdquo;
      </text>
      <text x="283" y="160" textAnchor="middle" fontSize="9.5" fill="var(--warn)">
        dominate raw counts!
      </text>

      <line x1="366" y1="105" x2="390" y2="105" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#embArr)" />

      {/* Step 3: PPMI */}
      <rect x="392" y="24" width="168" height="162" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="476" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        3. PPMI Reweighting
      </text>
      <text x="476" y="76" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        max(0, log₂ P(w,c)/(P(w)P(c)))
      </text>
      <text x="476" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Downweights stop-words;
      </text>
      <text x="476" y="122" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        highlights informative pairs
      </text>
      <text x="476" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        (&ldquo;drive&rdquo;, &ldquo;car&rdquo;) &gt; 0
      </text>
      <text x="476" y="162" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Clamps negatives to 0.
      </text>

      <line x1="560" y1="105" x2="584" y2="105" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#embArr)" />

      {/* Step 4: SVD */}
      <rect x="586" y="24" width="158" height="162" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="665" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        4. Truncated SVD_d
      </text>
      <text x="665" y="76" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        M ≈ U_d Σ_d V_d^T
      </text>
      <text x="665" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Dense d=300 rows W = U_d Σ_d^p
      </text>
      <text x="665" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        cos(car, auto) ≈ 0.85!
      </text>
      <text x="665" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Captures 2nd-order co-occ.
      </text>
    </svg>
  );
}

export const distributionalAndSparsePpmiTopic: Topic = {
  id: 'distributional-hypothesis-ppmi-svd',
  number: '3.1',
  title: 'Distributional Semantics & Sparse PPMI + SVD Matrices',
  summary:
    'Replace orthogonal one-hot indices with distributional context vectors, reweight raw counts using Positive Pointwise Mutual Information (PPMI), and compress via truncated SVD.',
  status: 'ready',
  sections: [
    {
      id: 'distributional-ppmi-svd',
      number: '3.1.1',
      title: 'From One-Hot Vectors to Distributional Semantics & PPMI',
      depth: 'concept',
      summary:
        'Why Firths distributional hypothesis solves synonym blindness, why raw co-occurrence fails on function words, and how PPMI + SVD builds dense semantics.',
      terms: [
        'distributional hypothesis',
        'one-hot encoding',
        'co-occurrence matrix',
        'Pointwise Mutual Information (PMI)',
        'Positive PMI (PPMI)',
        'truncated SVD',
      ],
      slides: [
        {
          id: 'dist-motivating-vocab',
          title: 'Why "Car" and "Automobile" Look Completely Unrelated as IDs',
          subtitle: 'Moving from discrete atomic word IDs to geometric meaning via shared contexts.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Words that occur in similar surrounding contexts have similar meanings—turning corpus statistics into vector geometry.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Orthogonal One-Hot Blindness
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose a classifier sees <span className="mono">&ldquo;The car broke down&rdquo;</span> in training
                  and <span className="mono">&ldquo;The automobile stalled&rdquo;</span> at test time. In a one-hot
                  representation, <span className="mono">car = e₁₂</span> and <span className="mono">automobile = e₈₄₁</span>{' '}
                  have dot product <strong>0</strong>—every word is equally distant from every other word!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Distributional Hypothesis (Firth 1957; Harris 1954)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <em>&ldquo;You shall know a word by the company it keeps.&rdquo;</em> Even if{' '}
                      <span className="mono">car</span> and <span className="mono">automobile</span> never appear in the
                      same sentence, both co-occur with <span className="mono">driver</span>,{' '}
                      <span className="mono">highway</span>, <span className="mono">engine</span>, and{' '}
                      <span className="mono">park</span>—giving them nearly identical context vectors!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      PMI → PPMI → Truncated SVD
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>PMI:</strong> Measures whether <span className="mono">(w, c)</span> co-occurs more often than independent chance <span className="mono">P(w)P(c)</span>.</li>
                      <li><strong>PPMI:</strong> Replaces unreliable negative PMI (and <span className="mono">log 0 = -∞</span>) with <span className="mono">max(0, PMI)</span>.</li>
                      <li><strong>Truncated SVD:</strong> Compresses sparse <span className="mono">|V| × |V|</span> PPMI into dense <span className="mono">d ≈ 300</span> vectors.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the difference between <strong>local</strong> (count-based) and <strong>predictive</strong> (Word2Vec)
              methods: both extract the exact same distributional signal! In fact, as we will see in Topic 3.2, Levy &amp;
              Goldberg proved mathematically that Word2Vec SGNS implicitly factorizes a shifted PMI matrix.
            </p>
          ),
        },
        {
          id: 'ppmi-svd-diagram',
          title: 'From Raw Window Counts to Dense SVD Embeddings',
          subtitle: 'Why raw co-occurrence counts fail and how PPMI + SVD fixes both frequency bias and sparsity.',
          tag: 'Mechanism',
          takeaway: 'PPMI strips out uninformative high-frequency words like "the", and SVD reduces |V|-dimensional sparsity while smoothing second-order synonyms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PpmiSvdPipelineSvg />
              <div className="panel-box">
                <MathFormula
                  display
                  tex="\text{PMI}(w, c) = \log_2 \frac{P(w, c)}{P(w)\, P(c)}, \qquad \text{PPMI}(w, c) = \max\!\big(\text{PMI}(w, c),\; 0\big)"
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Here <strong>P(w, c)</strong> = joint probability in sliding window ±L; <strong>P(w), P(c)</strong> =
                  row and column marginals. In practice, <strong>context smoothing</strong> <span className="mono">P_α(c) = C(c)^α / ∑ C(c&apos;)^α</span>{' '}
                  with <span className="mono">α = 0.75</span> prevents rare words from receiving artificially huge PMI!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why clamp negative PMI values to zero? Suppose two words <span className="mono">w</span> and{' '}
                <span className="mono">c</span> each appear 100 times in a 10M-word corpus. Under independence, their
                expected co-occurrence is <span className="mono">100 × 100 / 10⁷ = 0.001</span>—almost zero! Estimating
                whether their true joint count is <span className="mono">0.0001</span> vs. <span className="mono">0.001</span>{' '}
                (negative PMI) is pure statistical noise unless you have billions of tokens, whereas positive PMI (
                <span className="mono">PPMI &gt; 0</span>) reliably signals genuine semantic association.
              </p>
            </>
          ),
        },
        {
          id: 'ppmi-worked-matrix',
          title: 'Worked Numerical Example: Co-Occurrence Matrix → PPMI',
          subtitle: 'Computing exact marginal probabilities, PMI, and PPMI on a 4-word toy matrix.',
          tag: 'Worked Example',
          takeaway: 'High raw count ("the") yields near-zero PPMI because P(w)·P(c) is already huge, while informative pairs ("data", "computer") spike.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Total Window Pair Observations N = 20</div>
              <div className="lab-grid-2" style={{ marginTop: '0.4rem' }}>
                <div>
                  <table className="data-table" style={{ fontSize: '0.78rem', width: '100%' }}>
                    <thead>
                      <tr>
                        <th>w \ c (Count)</th>
                        <th>computer</th>
                        <th>the</th>
                        <th>Row Sum C(w)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono"><strong>data</strong></td>
                        <td className="mono">6</td>
                        <td className="mono">4</td>
                        <td className="mono">10 (P=0.50)</td>
                      </tr>
                      <tr>
                        <td className="mono"><strong>pie</strong></td>
                        <td className="mono">0</td>
                        <td className="mono">10</td>
                        <td className="mono">10 (P=0.50)</td>
                      </tr>
                      <tr>
                        <td className="mono"><strong>Col Sum C(c)</strong></td>
                        <td className="mono">6 (P=0.30)</td>
                        <td className="mono">14 (P=0.70)</td>
                        <td className="mono">N = 20</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <div>
                    <strong>1. (data, computer):</strong> <span className="mono">P(w,c) = 6/20 = 0.30</span>
                    <br />
                    <span className="mono">PMI = log₂(0.30 / (0.50 × 0.30)) = log₂(2.0) = </span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>+1.00 → PPMI = 1.00</strong>
                  </div>
                  <div style={{ marginTop: '0.35rem' }}>
                    <strong>2. (data, the):</strong> <span className="mono">P(w,c) = 4/20 = 0.20</span>
                    <br />
                    <span className="mono">PMI = log₂(0.20 / (0.50 × 0.70)) = log₂(0.571) = </span>
                    <strong className="mono" style={{ color: 'var(--danger)' }}>-0.81 → PPMI = 0.00</strong>
                  </div>
                  <div style={{ marginTop: '0.35rem' }}>
                    <strong>3. (pie, computer):</strong> <span className="mono">C = 0 → PMI = -∞ → </span>
                    <strong className="mono">PPMI = 0.00</strong>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look at <span className="mono">(pie, the)</span> too: <span className="mono">P(pie, the) = 0.50</span>, so{' '}
              <span className="mono">PMI = log₂(0.50 / (0.50 × 0.70)) = +0.51</span> here only because our toy matrix has
              2 rows; in real corpora where <span className="mono">the</span> co-occurs uniformly with every noun, its
              PMI hovers right near 0!
            </p>
          ),
        },
        {
          id: 'ppmi-check',
          title: 'Retrieval Check: PMI Bias & Context Smoothing',
          subtitle: 'Diagnose why unsmoothed PMI over-rewards ultra-rare context words.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CheckQuestion
                prompt="In a 10M-token corpus, a rare typo 'xqz' appears only ONCE, right next to 'server'. Why does raw PMI(server, xqz) beat PMI(server, database) even though 'database' co-occurs with 'server' 5,000 times?"
                scenario="Raw PMI = log₂( P(w,c) / (P(w)P(c)) )."
                options={[
                  {
                    id: 'a',
                    label: 'Because P(xqz) = 1/10⁷ sits in the denominator while P(server, xqz) = 1/10⁷ cancels it, giving PMI = log₂(1/P(server)) — the maximum possible PMI regardless of sample size!',
                    detail: 'Exact: any hapax context c that occurs once next to w achieves P(w,c)/P(c) = 1, maximizing PMI!',
                  },
                  {
                    id: 'b',
                    label: 'Because SVD automatically amplifies rare columns before PPMI is computed.',
                    detail: 'SVD runs after PPMI, not before.',
                  },
                  {
                    id: 'c',
                    label: 'Because log₂ turns negative counts into positive numbers.',
                    detail: 'Counts are non-negative integers.',
                  },
                  {
                    id: 'd',
                    label: 'Because cosine similarity ignores column denominators.',
                    detail: 'This happens inside PMI before cosine similarity.',
                  },
                ]}
                correctId="a"
                explanation="Whenever a rare word c occurs only once (C(c)=1) next to w (C(w,c)=1), P(w,c)/P(c) = 1.0, so PMI(w, c) = log₂(1 / P(w))—larger than any frequent context word! That is why Levy, Goldberg & Dagan (2015) showed context distribution smoothing P_α(c) with α = 0.75 is essential for both PPMI and Word2Vec."
              />
              <Callout kind="invariant" title="Levy–Goldberg Hyperparameter Parity">
                Raising the context probability to <span className="mono">α = 0.75</span> in PPMI matches Word2Vec&apos;s
                famous <span className="mono">U(w)^&#123;3/4&#125;</span> negative-sampling smoothing, making SVD-PPMI and
                Word2Vec perform nearly identically on word similarity benchmarks!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              With sparse PPMI and SVD clear, Topic 3.2 moves to scalable predictive dense embeddings:{' '}
              <strong>Word2Vec (SGNS)</strong>, <strong>GloVe</strong>, and the subtle geometry traps of cosine
              anisotropy.
            </p>
          ),
        },
      ],
    },
  ],
};
