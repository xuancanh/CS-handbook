import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { CkyViterbiCrfLab } from './labs/CkyViterbiCrfLab';

function BioViterbiSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="BIO versus BILOU NER span tagging and a Viterbi sequence trellis highlighting the globally optimal tag path"
    >
      {/* Top: BIO vs BILOU */}
      <rect x="18" y="12" width="724" height="74" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="34" y="33" fontSize="11" fontWeight="700" fill="var(--text)">
        NER Span Encoding: &ldquo;New York Times published today&rdquo;
      </text>
      {[
        { x: 34, w: 120, tok: 'New', bio: 'B-ORG', bilou: 'B-ORG', col: 'var(--accent)' },
        { x: 164, w: 120, tok: 'York', bio: 'I-ORG', bilou: 'I-ORG', col: 'var(--accent)' },
        { x: 294, w: 120, tok: 'Times', bio: 'I-ORG', bilou: 'L-ORG', col: 'var(--purple)' },
        { x: 424, w: 140, tok: 'published', bio: 'O', bilou: 'O', col: 'var(--text-muted)' },
        { x: 574, w: 148, tok: 'today (DATE)', bio: 'B-DATE', bilou: 'U-DATE', col: 'var(--ok)' },
      ].map((c) => (
        <g key={c.tok}>
          <rect x={c.x} y="42" width={c.w} height="34" rx="6" fill="var(--bg-elevated)" stroke={c.col} />
          <text x={c.x + c.w / 2} y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {c.tok}
          </text>
          <text x={c.x + c.w / 2} y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={c.col}>
            {c.bio} / {c.bilou}
          </text>
        </g>
      ))}

      {/* Bottom: Viterbi Trellis */}
      <rect x="18" y="98" width="724" height="110" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="34" y="118" fontSize="11" fontWeight="700" fill="var(--accent)">
        Viterbi DP Trellis: δ_t(s) = max_&#123;s&apos;&#125; [ δ_&#123;t-1&#125;(s&apos;) + ψ_trans(s&apos;→s) + ψ_emit(s, x_t) ]
      </text>
      {['t=1: time', 't=2: flies', 't=3: like', 't=4: arrows'].map((lbl, t) => {
        const cx = 110 + t * 175;
        return (
          <g key={lbl}>
            <text x={cx} y="198" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-secondary)">
              {lbl}
            </text>
            <circle cx={cx} cy="142" r="11" fill={t === 0 || t === 3 ? 'var(--ok)' : 'var(--bg-elevated)'} stroke="var(--ok)" strokeWidth="1.6" />
            <text x={cx} y="146" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={t === 0 || t === 3 ? '#fff' : 'var(--text)'}>N</text>
            <circle cx={cx} cy="172" r="11" fill={t === 1 ? 'var(--ok)' : 'var(--bg-elevated)'} stroke="var(--accent)" strokeWidth="1.6" />
            <text x={cx} y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={t === 1 ? '#fff' : 'var(--text)'}>V</text>
            {t === 2 && (
              <>
                <circle cx={cx} cy="172" r="11" fill="var(--ok)" stroke="var(--ok)" strokeWidth="1.6" />
                <text x={cx} y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">P</text>
              </>
            )}
          </g>
        );
      })}
      <path d="M 121 142 L 274 172 L 449 172 L 624 142" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
    </svg>
  );
}

export const sequenceLabelingViterbiCrfTopic: Topic = {
  id: 'sequence-labeling-viterbi-crf',
  number: '4.3',
  title: 'Sequence Labeling (BIO), Viterbi & Linear-Chain CRFs',
  summary:
    'Encode entity spans with BIO/BILOU schemes, decode optimal tag sequences in O(T|S|²) via Viterbi dynamic programming, defeat Label Bias using globally normalized Linear-Chain CRFs, and deploy DeBERTa-CRF in production.',
  status: 'ready',
  sections: [
    {
      id: 'bio-pos-viterbi',
      number: '4.3.1',
      title: 'POS Tagging, NER BIO/BILOU Schemes & Viterbi Decoding',
      depth: 'mechanism',
      summary:
        'Why token-independent softmax breaks span boundaries, how BIO/BILOU encodes multi-word entities, and how Viterbi finds the exact global argmax path.',
      terms: [
        'POS tagging',
        'Named Entity Recognition (NER)',
        'BIO / BILOU tagging',
        'Hidden Markov Model (HMM)',
        'Viterbi algorithm',
      ],
      slides: [
        {
          id: 'seq-motivating-vocab',
          title: 'Why Independent Per-Token Classification Breaks Entity Spans',
          subtitle: 'Adjacent labels obey strict transition constraints ("O -> I-PER" is illegal!).',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'Structured sequence prediction models joint transition + emission scores across the entire sentence rather than classifying each token in isolation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Illegal Span Transitions &amp; POS Ambiguity
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If a naive classifier predicts each word independently on <span className="mono">&ldquo;Apple CEO Tim Cook&rdquo;</span>,
                  it might emit <span className="mono">[B-ORG, O, I-PER, I-PER]</span>—starting a person entity with{' '}
                  <span className="mono">I-PER</span> directly after <span className="mono">O</span>! And in{' '}
                  <em>&ldquo;Time flies like an arrow&rdquo;</em>, deciding whether <span className="mono">flies</span>{' '}
                  is a Noun or Verb depends jointly on neighboring tags.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      BIO &amp; BILOU (BIOES) Tagging Schemes
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>BIO:</strong> <span className="mono">B-X</span> (Beginning of entity type X), <span className="mono">I-X</span> (Inside X), <span className="mono">O</span> (Outside). Multiplies tag count to <span className="mono">2K + 1</span>.</li>
                      <li><strong>BILOU / BIOES:</strong> Adds <span className="mono">L-X</span> (Last token) and <span className="mono">U-X</span> (Unit 1-token entity) → <span className="mono">4K + 1</span> tags, sharper boundary signals!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      HMM &amp; Viterbi Trellis
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>HMM:</strong> Generative joint model <span className="mono">P(x, y) = ∏ P(y_t | y_&#123;t-1&#125;) P(x_t | y_t)</span>.</li>
                      <li><strong>Viterbi DP:</strong> Finds <span className="mono">argmax_y Score(x, y)</span> across all <span className="mono">|S|^T</span> sequences in polynomial <span className="mono">O(T · |S|²)</span> time!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note why <strong>BILOU</strong> frequently beats BIO on F1 for short-entity benchmarks: learning separate
              weights for 1-word units (<span className="mono">U-ORG</span> like <span className="mono">&ldquo;Apple&rdquo;</span>)
              vs. multi-word boundaries (<span className="mono">B-ORG … L-ORG</span> like{' '}
              <span className="mono">&ldquo;New York Times&rdquo;</span>) prevents premature span termination.
            </p>
          ),
        },
        {
          id: 'bio-viterbi-diagram',
          title: 'Visualizing BIO/BILOU Spans & the Viterbi Trellis',
          subtitle: 'Keeping only the single best predecessor per cell (t, s) via optimal substructure.',
          tag: 'Mechanism',
          takeaway: 'Because first-order transitions only depend on y_{t-1}, the optimal path ending at state s at time t depends ONLY on the optimal scores at time t-1.',
          visual: <BioViterbiSvg />,
          notes: (
            <p>
              In a sequence of length <span className="mono">T = 20</span> with <span className="mono">|S| = 9</span> BIO
              tags, brute-force enumeration checks <span className="mono">9²⁰ ≈ 1.2 × 10¹⁹</span> tag paths. Viterbi
              fills a <span className="mono">20 × 9</span> table performing <span className="mono">20 × 9² = 1,620</span>{' '}
              additions—over <span className="mono">10¹⁵×</span> faster while guaranteeing the exact global optimum!
            </p>
          ),
        },
        {
          id: 'viterbi-worked-trellis',
          title: 'Worked Example: Hand-Computing a 3-Word Viterbi Trellis',
          subtitle: 'Exact log-score DP calculations and backpointer unwinding on "flies fast now".',
          tag: 'Worked Example',
          takeaway: 'Always store the winning predecessor argmax backpointer ψ_t(s) at each cell so you can trace backward from t = T to t = 1.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Tags S = &#123;N, V&#125;; Start scores: N=1.0, V=0.0; Trans: N→V=+1.5, N→N=+0.2, V→N=+1.0, V→V=-0.5</div>
              <table className="data-table" style={{ fontSize: '0.78rem', width: '100%', marginTop: '0.45rem' }}>
                <thead>
                  <tr>
                    <th>State</th>
                    <th>t=1: &ldquo;flies&rdquo; (emit N=1.2, V=1.5)</th>
                    <th>t=2: &ldquo;fast&rdquo; (emit N=0.5, V=0.8)</th>
                    <th>t=3: &ldquo;now&rdquo; (emit N=0.4, V=-1.0)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono"><strong>N</strong></td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>1.0 + 1.2 = <strong>2.2</strong> (start)</td>
                    <td className="mono">
                      max(2.2+0.2, 1.5+1.0) + 0.5 = <strong>3.0</strong> (← V)
                    </td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>
                      max(3.0+0.2, 4.5+1.0) + 0.4 = <strong>5.9</strong> (← V)
                    </td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>V</strong></td>
                    <td className="mono">0.0 + 1.5 = <strong>1.5</strong> (start)</td>
                    <td className="mono" style={{ background: 'var(--ok-soft)' }}>
                      max(2.2+1.5, 1.5-0.5) + 0.8 = <strong>4.5</strong> (← N)
                    </td>
                    <td className="mono">
                      max(3.0+1.5, 4.5-0.5) - 1.0 = <strong>3.5</strong> (← N)
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--ok)', fontWeight: 650 }}>
                Backtrack from max at t=3 (N = 5.9): t=3: N ← t=2: V ← t=1: N → Optimal sequence: [N, V, N]!
              </div>
            </div>
          ),
          notes: (
            <p>
              Look at <span className="mono">t=1</span>: locally, <span className="mono">V</span> had higher emission (1.5
              vs. 1.2) on <span className="mono">&ldquo;flies&rdquo;</span>, yet including the start prior (1.0) and
              strong <span className="mono">N → V</span> (+1.5) transition pushed <span className="mono">[N, V, N]</span>{' '}
              to score 5.9!
            </p>
          ),
        },
        {
          id: 'viterbi-check',
          title: 'Retrieval Check: BIO Constraints & Viterbi Complexity',
          subtitle: 'Verify BIO transition legality and Viterbi runtime scaling.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which transition is strictly ILLEGAL in a valid BIO named-entity tag sequence, and what is the runtime of Viterbi decoding over T tokens and |S| tags?"
              scenario="Suppose entity types are PER and ORG."
              options={[
                { id: 'a', label: 'B-PER → O is illegal; Viterbi takes O(T² |S|).', detail: '1-token entities cleanly end with B-PER -> O.' },
                { id: 'b', label: 'I-PER → B-PER is illegal; Viterbi takes O(|S|^T).', detail: 'Two adjacent people ("John Mary") validly transition I-PER -> B-PER.' },
                { id: 'c', label: 'O → B-ORG is illegal; Viterbi takes O(T |S|).', detail: 'O -> B-ORG is the normal start of an organization.' },
                {
                  id: 'd',
                  label: 'O → I-ORG and B-PER → I-ORG are illegal; Viterbi takes O(T |S|²).',
                  detail: 'Exact: an I-X tag can only follow B-X or I-X of the same type X, and DP checks |S| predecessors per state per step.',
                },
              ]}
              correctId="d"
              explanation="In BIO, an Inside tag I-ORG can ONLY follow B-ORG or I-ORG—never O or another entity type like B-PER. Because each of the T columns computes max over |S| predecessors for each of |S| current states, Viterbi runs in O(T |S|²) time."
            />
          ),
          notes: (
            <p>
              In Section 4.3.2, we replace generative HMMs with discriminative <strong>Linear-Chain CRFs</strong>—solving
              the subtle <em>Label Bias</em> problem and learning arbitrary contextual features!
            </p>
          ),
        },
      ],
    },
    {
      id: 'linear-chain-crf',
      number: '4.3.2',
      title: 'Linear-Chain Conditional Random Fields (CRF) & Global Normalization',
      depth: 'internals',
      summary:
        'Why locally normalized MEMMs suffer from Label Bias, deriving the global CRF log-partition Z(x) via Forward DP, and deploying Transformer-CRF heads.',
      terms: [
        'Linear-Chain CRF',
        'Label Bias problem',
        'global normalization',
        'partition function Z(x)',
        'Forward algorithm',
      ],
      slides: [
        {
          id: 'crf-label-bias',
          title: 'Why Locally Normalized Sequence Taggers Suffer from Label Bias',
          subtitle: 'Discriminative MEMMs normalize per step—letting low-entropy states ignore observations.',
          tag: 'Internals',
          fragments: 2,
          takeaway: 'Local step-by-step softmax normalization prevents a bad path from being downweighted later; CRFs normalize ONCE globally over the entire sequence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  The Label Bias Trap (Lafferty, McCallum &amp; Pereira 2001)
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose state <span className="mono">A</span> has 5 possible next tags (entropy spreads probability to ~0.2
                  each), whereas state <span className="mono">B</span> can ONLY transition to state <span className="mono">C</span>.
                  In a locally normalized Maximum Entropy Markov Model (MEMM), <span className="mono">P(C | B, x) = 1.0</span>{' '}
                  is <em>forced</em> to equal 1.0 regardless of how badly the observed word <span className="mono">x_t</span>{' '}
                  matches <span className="mono">C</span>!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Local Normalization (MEMM)
                    </div>
                    <MathFormula display tex="P_{\text{MEMM}}(\mathbf{y} \mid \mathbf{x}) = \prod_{t=1}^T \frac{\exp(\text{score}(y_t, y_{t-1}, \mathbf{x}, t))}{\sum_{y'_t} \exp(\text{score}(y'_t, y_{t-1}, \mathbf{x}, t))}" />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Normalizes inside every step <span className="mono">t</span> → conservation of probability traps
                      mass in low-branching states!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Global Normalization (Linear-Chain CRF)
                    </div>
                    <MathFormula display tex="P_{\text{CRF}}(\mathbf{y} \mid \mathbf{x}) = \frac{\exp(\text{Score}(\mathbf{x}, \mathbf{y}))}{\sum_{\mathbf{y}' \in \mathcal{Y}^T} \exp(\text{Score}(\mathbf{x}, \mathbf{y}'))}" />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Normalizes ONCE across all <span className="mono">|S|^T</span> full sequences → mismatched words
                      reduce total sequence mass freely!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look closely at why BIO tagging hits Label Bias hard if normalized locally: after <span className="mono">B-ORG</span>,
              if most training tokens inside a phrase continue <span className="mono">I-ORG</span>, a local classifier
              gets stuck ignoring strong evidence to switch back to <span className="mono">O</span>. Global CRF
              normalization eliminates Label Bias completely!
            </p>
          ),
        },
        {
          id: 'crf-derivation',
          title: 'Derivation: Linear-Chain CRF Score & Log-Partition Z(x) via Forward DP',
          subtitle: 'Computing an exponential sum over |S|^T tag sequences in O(T|S|²) using log-sum-exp.',
          tag: 'Derivation',
          takeaway: 'Replacing max with log-sum-exp in the exact same Viterbi trellis computes log Z(x) in O(T|S|²) for differentiable end-to-end CRF training.',
          visual: (
            <Derivation
              title="Linear-Chain CRF Training Objective & Forward Partition Function"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Global sequence score (Emission + Transition potentials)',
                  tex: String.raw`\text{Score}(\mathbf{x}, \mathbf{y}) = \sum_{t=1}^{T} \psi_{\text{emit}}(y_t, \mathbf{x}, t) + \sum_{t=1}^{T} A_{y_{t-1}, y_t}`,
                  note: 'ψ_emit comes from a BiLSTM or DeBERTa/RoBERTa linear head; A ∈ ℝ^{|S|×|S|} is a learned global transition matrix.',
                },
                {
                  label: '2. Negative Log-Likelihood (NLL) training loss',
                  tex: String.raw`\mathcal{L}_{\text{CRF}} = -\log P(\mathbf{y}^* \mid \mathbf{x}) = \log Z(\mathbf{x}) - \text{Score}(\mathbf{x}, \mathbf{y}^*)`,
                  note: 'Training pushes the gold sequence score UP while pushing the log-partition function log Z(x) over ALL competing sequences DOWN.',
                },
                {
                  label: '3. Forward DP recurrence (replacing max in Viterbi with LogSumExp)',
                  tex: String.raw`\alpha_t(s) = \psi_{\text{emit}}(s, \mathbf{x}, t) + \operatorname{LogSumExp}_{s' \in S}\!\big(\alpha_{t-1}(s') + A_{s', s}\big)`,
                  note: 'Because transitions only couple adjacent (t-1, t) states, the exponential sum factors step-by-step across the trellis in O(T|S|²) time!',
                },
                {
                  label: '4. Exact log-partition output at final column T',
                  tex: String.raw`\log Z(\mathbf{x}) = \operatorname{LogSumExp}_{s \in S}\!\big(\alpha_T(s) + A_{s, \text{END}}\big)`,
                  note: 'Every operation (+ and log-sum-exp) is smooth and differentiable—backpropagation works natively in PyTorch/JAX!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Think of the beauty of Step 3: <strong>Viterbi decoding</strong> runs the trellis in the{' '}
              <span className="mono">(max, +)</span> tropical semiring to find the single best tag path at inference,
              while <strong>Forward partitioning</strong> runs the <em>exact same trellis</em> in the{' '}
              <span className="mono">(LogSumExp, +)</span> log-semiring to compute exact <span className="mono">log Z(x)</span>{' '}
              during training!
            </p>
          ),
        },
        {
          id: 'cky-viterbi-crf-lab-slide',
          title: 'Interactive Lab: CKY Chart & Viterbi / Linear-Chain CRF',
          subtitle: 'Step through a 5×5 PP-ambiguous CKY chart and tune CRF emission/transition potentials live.',
          tag: 'Interactive Lab',
          takeaway: 'Test both tabs: inspect two simultaneous PP-attachment derivations in CKY[0,5], then see how CRF transition weights flip Viterbi paths globally.',
          visual: <CkyViterbiCrfLab />,
          notes: (
            <p>
              In Tab 2 (<em>Viterbi &amp; Linear-Chain CRF</em>), boost <span className="mono">ψ_emit(VERB, &ldquo;time&rdquo;)</span>{' '}
              above <span className="mono">2.1</span> or drag <span className="mono">ψ_trans(NOUN → VERB)</span> down to
              watch the optimal sequence flip between <span className="mono">[NOUN, VERB, PREP, NOUN]</span> (
              <em>&ldquo;Time flies like arrows&rdquo;</em>) and imperative <span className="mono">[VERB, NOUN, PREP, NOUN]</span>{' '}
              (<em>&ldquo;Time [those] flies like arrows&rdquo;</em>)!
            </p>
          ),
        },
        {
          id: 'crf-production-triage',
          title: 'Production Architecture: Transformer + Linear-Chain CRF & Span-F1',
          subtitle: 'Why DeBERTa-v3 + CRF remains standard for high-precision clinical and legal NER.',
          tag: 'Production',
          takeaway: 'Initialize impossible BIO entries in transition matrix A to -10000 and always evaluate strict Span-level F1 rather than token accuracy.',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="production" title="DeBERTa-v3 / RoBERTa + Linear-Chain CRF">
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  Even though Transformers model rich long-range context internally, adding a lightweight{' '}
                  <span className="mono">|S|×|S|</span> CRF head on top eliminates illegal <span className="mono">O → I-X</span>{' '}
                  and <span className="mono">B-X → I-Y</span> boundary artifacts and learns hard BIO transition invariants
                  from data—scoring higher exact-span F1 at &lt;0.5% extra compute!
                </p>
              </Callout>
              <Callout kind="pitfall" title="Token Accuracy vs. Exact Span-Level F1">
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  In NER, 90% of tokens are <span className="mono">O</span>. Predicting <span className="mono">O</span>{' '}
                  everywhere gives 90% token accuracy and <strong>0.00 Span-F1</strong>! Always use exact entity-span
                  evaluation (<span className="mono">seqeval</span>), where both start index, end index, and entity type
                  must match gold spans identically.
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Also watch out for subword alignment in Transformer-CRF taggers: when <span className="mono">&ldquo;Washington&rdquo;</span>{' '}
              splits into <span className="mono">[&ldquo;Wash&rdquo;, &ldquo;##ington&rdquo;]</span>, either mask out
              non-initial subword pieces from the CRF sequence or assign <span className="mono">I-LOC</span> consistently
              so subword boundaries never create broken spans.
            </p>
          ),
        },
      ],
    },
  ],
};
