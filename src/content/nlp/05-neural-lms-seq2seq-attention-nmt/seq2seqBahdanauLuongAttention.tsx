import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { AttentionAlignmentNmtLab } from './labs/AttentionAlignmentNmtLab';

function BottleneckVsAttentionSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Seq2Seq fixed-vector bottleneck versus dynamic attention context vector lookup"
    >
      <defs>
        <marker id="seqArrR" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="seqArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Sutskever Fixed Bottleneck */}
      <rect x="14" y="12" width="380" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Fixed-Vector Bottleneck (Sutskever 2014)
      </text>
      <text x="32" y="50" fontSize="9.3" fill="var(--text-muted)">
        Entire 40-word sentence crammed through ONE final vector h_T
      </text>

      {['Le', 'chat', 'noir', 'dort'].map((tok, idx) => (
        <g key={tok}>
          <rect x={28 + idx * 54} y="82" width="44" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={50 + idx * 54} y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {tok}
          </text>
        </g>
      ))}
      {/* Bottleneck pipe */}
      <rect x="248" y="80" width="44" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="270" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        h_T
      </text>
      <line x1="234" y1="98" x2="246" y2="98" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#seqArrR)" />
      <line x1="292" y1="98" x2="314" y2="98" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#seqArrR)" />

      <rect x="316" y="76" width="64" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="348" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Decoder
      </text>
      <text x="348" y="110" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        s₁, s₂, s₃...
      </text>

      <rect x="30" y="142" width="348" height="62" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="204" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Fixed-width straw: BLEU collapses as L &gt; 25 tokens!
      </text>
      <text x="204" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Early source tokens overwrite or decay before decoding finishes
      </text>

      {/* Right: Dynamic Attention */}
      <rect x="414" y="12" width="392" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="432" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Dynamic Soft Attention (Bahdanau 2015)
      </text>
      <text x="432" y="50" fontSize="9.3" fill="var(--text-muted)">
        Decoder computes a fresh weighted context c_t at EVERY step t
      </text>

      {[
        { x: 432, tok: 'Le', h: 'h₁', w: '0.02' },
        { x: 518, tok: 'chat', h: 'h₂', w: '0.11' },
        { x: 604, tok: 'noir', h: 'h₃', w: '0.84' },
        { x: 690, tok: 'dort', h: 'h₄', w: '0.03' },
      ].map((item) => (
        <g key={item.tok}>
          <rect
            x={item.x}
            y="148"
            width="68"
            height="34"
            rx="6"
            fill={item.w === '0.84' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={item.w === '0.84' ? 'var(--ok)' : 'var(--border-strong)'}
          />
          <text x={item.x + 34} y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {item.h} ({item.tok})
          </text>
          <text x={item.x + 34} y="177" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
            α = {item.w}
          </text>
          <line
            x1={item.x + 34}
            y1="148"
            x2="606"
            y2="114"
            stroke="var(--ok)"
            strokeWidth={item.w === '0.84' ? '2.6' : '1.0'}
            strokeOpacity={item.w === '0.84' ? 1 : 0.35}
            markerEnd="url(#seqArrOk)"
          />
        </g>
      ))}

      <rect x="526" y="72" width="160" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="606" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        c₂ = ∑ α₂,ᵢ hᵢ → &ldquo;black&rdquo;
      </text>
      <text x="606" y="105" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Non-monotonic random-access memory!
      </text>
    </svg>
  );
}

function BahdanauVsLuongTimingSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bahdanau additive pre-RNN attention dataflow versus Luong multiplicative post-RNN attention dataflow"
    >
      <defs>
        <marker id="blArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="blArrP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Bahdanau */}
      <rect x="14" y="12" width="384" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Bahdanau (Additive, 2015) — Attention BEFORE RNN Step
      </text>
      <text x="32" y="50" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        score: vₐᵀ tanh(W₁ hᵢ + W₂ s_{'{t-1}'})
      </text>

      <rect x="36" y="72" width="94" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="83" y="93" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        s_{'{t-1}'}, y_{'{t-1}'}
      </text>
      <line x1="130" y1="89" x2="154" y2="89" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#blArr)" />

      <rect x="156" y="68" width="110" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="211" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Additive Score
      </text>
      <text x="211" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        → αₜ → cₜ
      </text>
      <line x1="266" y1="89" x2="290" y2="89" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#blArr)" />

      <rect x="292" y="68" width="88" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="336" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        RNN Update
      </text>
      <text x="336" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        sₜ = f(..., cₜ)
      </text>

      <text x="206" y="144" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        1) Uses previous state s_{'{t-1}'} as query
      </text>
      <text x="206" y="162" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        2) Context cₜ enters INTO the RNN recurrence
      </text>
      <text x="206" y="180" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        3) Typically pairs with BiRNN encoder [h⃗ᵢ; h⃖ᵢ]
      </text>

      {/* Right: Luong */}
      <rect x="420" y="12" width="386" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="438" y="34" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Luong (Multiplicative, 2015) — Attention AFTER RNN Step
      </text>
      <text x="438" y="50" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        score: sₜᵀ hᵢ (dot) or sₜᵀ Wₐ hᵢ (general)
      </text>

      <rect x="440" y="68" width="96" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="488" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        RNN Update
      </text>
      <text x="488" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        sₜ = f(s_{'{t-1}'}, y_{'{t-1}'})
      </text>
      <line x1="536" y1="89" x2="558" y2="89" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#blArrP)" />

      <rect x="560" y="68" width="112" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="616" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Dot / Bilinear
      </text>
      <text x="616" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        → αₜ → cₜ
      </text>
      <line x1="672" y1="89" x2="694" y2="89" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#blArrP)" />

      <rect x="696" y="68" width="92" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="742" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Out Layer
      </text>
      <text x="742" y="101" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        s̃ₜ = tanh[cₜ;sₜ]
      </text>

      <text x="613" y="144" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        1) Uses CURRENT state sₜ (one step fresher!)
      </text>
      <text x="613" y="162" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        2) Faster GEMM matrix multiply (basis for QKᵀ)
      </text>
      <text x="613" y="180" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        3) Global (all T_src) vs. Local (window pₜ ± D)
      </text>
    </svg>
  );
}

export const seq2seqBahdanauLuongAttentionTopic: Topic = {
  id: 'seq2seq-bahdanau-luong-attention',
  number: '5.2',
  title: 'Seq2Seq Bottleneck, Bahdanau & Luong Attention',
  summary:
    'Breaking the fixed-vector Seq2Seq bottleneck with soft alignment, comparing additive Bahdanau vs. multiplicative Luong attention, and tracing non-monotonic alignments.',
  status: 'ready',
  sections: [
    {
      id: 'seq2seq-bottleneck-problem',
      number: '5.2.1',
      title: 'The Seq2Seq Fixed-Vector Bottleneck & Dynamic Context',
      depth: 'concept',
      summary:
        'Why encoding an arbitrary source sentence into a single vector h_T degrades translation on long sentences, and how soft attention turns encoder states into searchable memory.',
      terms: [
        'Seq2Seq',
        'Information Bottleneck',
        'Encoder–Decoder',
        'Alignment Weights',
        'Context Vector',
      ],
      slides: [
        {
          id: 'seq2seq-primer-vocab',
          title: 'Conditional Generation & The Fixed-Vector Bottleneck',
          subtitle: 'Every source word competes for space inside one fixed-width summary vector.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Attention replaces a single lossy summary vector h_T with direct random access to every source hidden state h₁...h_L.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '4px solid var(--danger)',
                  background: 'var(--danger-soft)',
                  fontSize: '0.88rem',
                }}
              >
                <strong>The Problem:</strong> Imagine translating a 45-word legal clause by reading the whole paragraph
                once, closing the book, and translating from memory alone. Classical Sutskever et al. (2014) Seq2Seq
                forces the encoder to pack all 45 tokens into a single final state <MathFormula tex="h_T \in \mathbb{R}^{512}" />.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Seq2Seq Components
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Encoder:</strong> Reads source tokens <MathFormula tex="x_1, \dots, x_L" /> and produces
                        contextual states <MathFormula tex="h_1, \dots, h_L" /> (often bidirectional{' '}
                        <MathFormula tex="[\overrightarrow{h_i}; \overleftarrow{h_i}]" />).
                      </li>
                      <li>
                        <strong>Decoder:</strong> Autoregressively generates target tokens{' '}
                        <MathFormula tex="y_1, \dots, y_M" /> conditioned on source context.
                      </li>
                      <li>
                        <strong>Bottleneck (<MathFormula tex="h_L" />):</strong> Fixed-size bridge between encoder and
                        decoder when attention is absent.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Soft Attention Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Alignment Score (<MathFormula tex="e_{t,i}" />):</strong> Scalar compatibility between
                        decoder step <MathFormula tex="t" /> and source position <MathFormula tex="i" />.
                      </li>
                      <li>
                        <strong>Attention Weights (<MathFormula tex="\alpha_{t,i}" />):</strong> Probability
                        distribution over source positions, <MathFormula tex="\sum_{i=1}^L \alpha_{t,i} = 1" />.
                      </li>
                      <li>
                        <strong>Context Vector (<MathFormula tex="c_t" />):</strong> Weighted sum{' '}
                        <MathFormula tex="\sum_{i=1}^L \alpha_{t,i} h_i" /> tailored specifically to step{' '}
                        <MathFormula tex="t" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Sutskever et al. (2014) made a clever trick work for short sentences: reversing the English source words
                so the first source words sat closer in LSTM steps to the first target words. Even so, Cho et al. (2014)
                measured that translation quality collapsed once source sentences exceeded ~25–30 tokens.
              </p>
              <p>
                Why? A fixed <MathFormula tex="d" />-dimensional vector has bounded bits of capacity, and recurrent
                updates overwrite older information. Bahdanau, Cho &amp; Bengio (2015) eliminated the bottleneck by
                keeping <em>all</em> encoder states <MathFormula tex="\{h_1, \dots, h_L\}" /> alive as a readable memory
                bank.
              </p>
            </>
          ),
        },
        {
          id: 'bottleneck-vs-attention-diagram',
          title: 'Visualizing Fixed-Vector Compression vs. Dynamic Soft Lookup',
          subtitle: 'How soft attention solves non-monotonic word swaps like French "chat noir" to English "black cat".',
          tag: 'Diagram',
          visual: <BottleneckVsAttentionSvg />,
          notes: (
            <>
              <p>
                Compare Panel A and Panel B. In Panel A, every target word <MathFormula tex="y_t" /> must extract what it
                needs from the single frozen vector <MathFormula tex="h_T" />.
              </p>
              <p>
                In Panel B, when the decoder is about to emit <em>&ldquo;black&rdquo;</em> at step <MathFormula tex="t = 2" />,
                its query aligns with <MathFormula tex="h_3" /> (<em>&ldquo;noir&rdquo;</em>) with weight{' '}
                <MathFormula tex="\alpha_{2,3} = 0.84" />, jumping right over <em>&ldquo;chat&rdquo;</em>. On the very
                next step (<MathFormula tex="t = 3" />), it jumps backward to <MathFormula tex="h_2" /> (<em>&ldquo;chat&rdquo;</em>)
                to emit <em>&ldquo;cat&rdquo;</em>. Because <MathFormula tex="\alpha_{t,i}" /> is differentiable (unlike
                a hard integer pointer), standard backpropagation learns this reordering automatically from parallel text!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bahdanau-vs-luong-math',
      number: '5.2.2',
      title: 'Bahdanau (Additive) vs. Luong (Multiplicative) Attention & Worked Trace',
      depth: 'mechanism',
      summary:
        'Deriving the exact equations, timing differences, and complexity of Bahdanau and Luong attention, followed by a hand-calculated alignment trace.',
      terms: [
        'Bahdanau Attention',
        'Additive Attention',
        'Luong Attention',
        'Multiplicative Attention',
        'Global vs. Local Attention',
      ],
      slides: [
        {
          id: 'bahdanau-vs-luong-timing',
          title: 'Two Design Choices: Scoring Function & RNN Placement',
          subtitle: 'Additive tanh-MLP before the RNN update vs. dot/bilinear product after the RNN update.',
          tag: 'Comparison',
          takeaway:
            'Bahdanau computes additive alignment from s_{t-1} before the RNN step; Luong computes multiplicative dot/general alignment from s_t after the RNN step.',
          visual: <BahdanauVsLuongTimingSvg />,
          notes: (
            <>
              <p>
                Both Bahdanau (2015) and Luong (2015) compute softmax weights{' '}
                <MathFormula tex="\alpha_{t,i} = \text{softmax}_i(e_{t,i})" /> and a weighted context{' '}
                <MathFormula tex="c_t = \sum_i \alpha_{t,i} h_i" />, yet they differ in two crucial engineering details:
              </p>
              <ol>
                <li>
                  <strong>Scoring function <MathFormula tex="e_{t,i}" />:</strong> Bahdanau uses a single-hidden-layer
                  feedforward network (<em>additive</em>):{' '}
                  <MathFormula tex="e_{t,i} = v_a^\top \tanh(W_1 h_i + W_2 s_{t-1})" />. Luong uses a matrix
                  multiplication (<em>multiplicative</em>): <MathFormula tex="e_{t,i} = s_t^\top h_i" /> (dot) or{' '}
                  <MathFormula tex="s_t^\top W_a h_i" /> (general). Multiplicative scoring maps directly to batched GEMM
                  on GPUs—which is why modern Transformers use scaled dot-product <MathFormula tex="Q K^\top / \sqrt{d_k}" />!
                </li>
                <li>
                  <strong>Dataflow order:</strong> Bahdanau queries with <MathFormula tex="s_{t-1}" /> and feeds{' '}
                  <MathFormula tex="c_t" /> into the RNN cell to produce <MathFormula tex="s_t" />. Luong runs the RNN
                  cell first to get <MathFormula tex="s_t" />, computes <MathFormula tex="c_t" /> using{' '}
                  <MathFormula tex="s_t" />, and blends them via{' '}
                  <MathFormula tex="\tilde{s}_t = \tanh(W_c [c_t; s_t])" />.
                </li>
              </ol>
              <Callout kind="production" title="Luong Global vs. Local Attention">
                Global attention attends to all <MathFormula tex="L" /> source states (<MathFormula tex="O(L \cdot M)" />).
                Luong also proposed <strong>Local attention</strong>: predict a single alignment center{' '}
                <MathFormula tex="p_t \in [0, L]" /> and apply a Gaussian window over{' '}
                <MathFormula tex="[p_t - D, p_t + D]" />, cutting decoding cost to <MathFormula tex="O(D \cdot M)" />—an
                early precursor to sliding-window attention.
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-alignment-derivation',
          title: 'Hand-Calculated Worked Example: Non-Monotonic Alignment',
          subtitle: 'Computing exact additive and dot scores for French "Le chat noir" -> English "The black cat".',
          tag: 'Worked Math',
          visual: (
            <Derivation
              title='Exact Numbers at Target Step t = 2 ("black") over Source ["Le", "chat", "noir"]'
              steps={[
                {
                  label: 'Toy 2D encoder states and decoder query',
                  tex: 'h_1(\\text{Le})=[2,0],\\; h_2(\\text{chat})=[0,2],\\; h_3(\\text{noir})=[-1,2],\\quad q_2=[-1,2]',
                  note: 'Here q_2 encodes "looking for a color modifier". Note h_3 ("noir") shares direction [-1, 2], while h_2 ("chat") shares only component 2.',
                },
                {
                  label: 'Luong scaled dot-product raw scores',
                  tex: 'e_{2,i} = \\frac{q_2^\\top h_i}{\\sqrt{2}} \\implies e_{2,1}=-1.41,\\; e_{2,2}=2.83,\\; e_{2,3}=3.54',
                  note: 'Compute inner products: (-1)(2)+0 = -2; 0+4 = 4; 1+4 = 5. Divide each by √2 ≈ 1.414.',
                },
                {
                  label: 'Softmax normalization into alignment weights',
                  tex: '\\alpha_2 = \\text{softmax}([-1.41, 2.83, 3.54]) \\approx [0.005,\\; 0.328,\\; 0.667]',
                  note: 'exp(-1.41)≈0.24, exp(2.83)≈16.95, exp(3.54)≈34.47; sum ≈ 51.66. Highest weight (66.7%) lands on "noir" (i=3)!',
                },
                {
                  label: 'Weighted context vector c_2',
                  tex: 'c_2 = 0.005[2,0] + 0.328[0,2] + 0.667[-1,2] = [-0.657,\\; 1.990]',
                  note: 'c_2 closely recovers h_3 ("noir") while retaining a 33% semantic hint from the head noun "chat" being modified.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the dot product separates <em>&ldquo;chat&rdquo;</em> (<MathFormula tex="[0,2]" />) from{' '}
                <em>&ldquo;noir&rdquo;</em> (<MathFormula tex="[-1,2]" />): the query <MathFormula tex="q_2 = [-1,2]" />{' '}
                gives raw score <MathFormula tex="3.54" /> on <em>&ldquo;noir&rdquo;</em> versus{' '}
                <MathFormula tex="2.83" /> on <em>&ldquo;chat&rdquo;</em>, giving <em>&ldquo;noir&rdquo;</em>{' '}
                <MathFormula tex="66.7\%" /> of the attention mass and pulling the context vector{' '}
                <MathFormula tex="c_2" /> cleanly to <MathFormula tex="[-0.657, 1.990]" />.
              </p>
              <p>
                In the additive Bahdanau variant, instead of multiplying <MathFormula tex="q" /> and{' '}
                <MathFormula tex="h_i" /> directly, we project both into an alignment dimension{' '}
                <MathFormula tex="d_a" /> via <MathFormula tex="W_1 h_i + W_2 s_{t-1}" />, apply{' '}
                <MathFormula tex="\tanh" />, and dot with <MathFormula tex="v_a" />. Both produce a probability simplex{' '}
                <MathFormula tex="\alpha_t" /> summing to 1.000.
              </p>
            </>
          ),
        },
        {
          id: 'seq2seq-attention-trace-seq',
          title: 'Full Encoder–Decoder Cross-Attention Call Flow',
          subtitle: 'Tracing tensor shapes and memory reuse across encoding and decoding.',
          tag: 'Execution Trace',
          visual: (
            <SequenceDiagram
              title="Bahdanau / Luong Attention Execution Per Decoding Step"
              actors={[
                { id: 'enc', label: 'Bi-Encoder', sublabel: 'Runs ONCE' },
                { id: 'mem', label: 'Key/Value Bank', sublabel: 'h₁..h_L cached' },
                { id: 'dec', label: 'Decoder RNN', sublabel: 'Step t = 1..M' },
                { id: 'proj', label: 'Vocab Head', sublabel: 'Softmax |V|' },
              ]}
              steps={[
                {
                  from: 'enc',
                  to: 'mem',
                  label: 'Encode source x₁..x_L',
                  detail: 'Bidirectional encoder runs once over source and writes L vectors h_1..h_L of width 2·d_h.',
                  cost: 'O(L)',
                },
                {
                  from: 'dec',
                  to: 'mem',
                  label: 'Score query vs. all h_i',
                  detail: 'Decoder compares current query (s_{t-1} or s_t) against all L source vectors to obtain α_{t,1..L}.',
                  cost: 'O(L · d)',
                },
                {
                  from: 'mem',
                  to: 'dec',
                  label: 'Return context c_t = ∑ α_{t,i} h_i',
                  detail: 'Weighted average pulls relevant source semantics (even non-monotonic alignments) into step t.',
                  kind: 'return',
                  cost: 'O(L · d)',
                },
                {
                  from: 'dec',
                  to: 'proj',
                  label: 'Combine [s_t; c_t] → logits',
                  detail: 'Decoder blends internal state and source context, projects to |V| logits, and predicts token y_t.',
                  cost: 'O(d · |V|)',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Because the source sentence does not change while generating target tokens, encoder states{' '}
              <MathFormula tex="h_1 \dots h_L" /> (or cross-attention <MathFormula tex="K_{\text{enc}}, V_{\text{enc}}" />{' '}
              in Transformers) are computed <strong>once</strong> at prefill and reused across every decoding step{' '}
              <MathFormula tex="t = 1 \dots M" />.
            </p>
          ),
        },
        {
          id: 'seq2seq-attention-interactive-lab',
          title: 'Interactive Lab: Fixed Bottleneck vs. Bahdanau vs. Luong Alignment',
          subtitle: 'Step through non-monotonic translations, compare additive vs. multiplicative weights, and stress-test source length L.',
          tag: 'Interactive Lab',
          visual: <AttentionAlignmentNmtLab />,
          notes: (
            <>
              <p>
                Try the following three experiments in the lab above:
              </p>
              <ol>
                <li>
                  Select <strong>FR → EN: Adjective-Noun Inversion</strong> and compare steps <code>t = 2 (black)</code>{' '}
                  and <code>t = 3 (cat)</code> under <strong>Bahdanau</strong> vs. <strong>Fixed Bottleneck</strong>.
                  Notice how the peak shifts backward from column <code>noir</code> to column <code>chat</code>.
                </li>
                <li>
                  Switch to <strong>FR → EN: Long-Range Negation Span</strong> at <code>t = 3 (not)</code> to see soft
                  attention simultaneously split mass between <code>ne</code> and <code>pas</code> across the intervening
                  verb <code>vois</code>.
                </li>
                <li>
                  Drag <strong>Source Sequence Length</strong> from 8 to 60 tokens to observe the fixed-vector BLEU
                  collapse while dynamic attention stays steady.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'attention-check',
          title: 'Quick Check: Bahdanau vs. Luong Mechanics',
          subtitle: 'Verify query timing and scoring geometry.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which statement accurately distinguishes Luong (multiplicative) attention from Bahdanau (additive) attention?"
              options={[
                {
                  id: 'a',
                  label: 'Luong uses an MLP with tanh to score alignments, whereas Bahdanau uses raw dot products',
                  detail: 'That reverses the two scoring functions.',
                },
                {
                  id: 'b',
                  label: 'Bahdanau operates only on fixed-length encoders without softmax normalization',
                  detail: 'Both use softmax normalization over variable-length source states.',
                },
                {
                  id: 'c',
                  label: 'Luong scores alignments with s_t^T (W) h_i after the decoder RNN step, while Bahdanau scores with v_a^T tanh(W_1 h_i + W_2 s_{t-1}) before the RNN step',
                  detail: 'Luong is post-RNN multiplicative; Bahdanau is pre-RNN additive.',
                },
                {
                  id: 'd',
                  label: 'Luong cannot attend non-monotonically because it restricts weights to a hard single index',
                  detail: 'Both global Luong and Bahdanau use differentiable soft attention across source positions.',
                },
              ]}
              correctId="c"
              explanation="Bahdanau (additive) computes alignment from the previous decoder hidden state s_{t-1} via a tanh MLP and feeds c_t into the RNN step. Luong (multiplicative) updates the RNN to s_t first, scores via dot/bilinear product, and combines c_t with s_t at the output layer."
            />
          ),
          notes: (
            <p>
              Luong&rsquo;s dot-product formulation is the direct ancestor of Transformer scaled dot-product attention,
              where the additive <MathFormula tex="\tanh" /> network was dropped in favor of fast batched matrix
              multiplies <MathFormula tex="Q K^\top / \sqrt{d_k}" />.
            </p>
          ),
        },
      ],
    },
  ],
};
