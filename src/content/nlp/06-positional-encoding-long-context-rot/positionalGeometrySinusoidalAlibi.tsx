import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function PermutationEquivarianceSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Without positional encoding, unmasked self-attention produces identical output for permuted sentences like Dog bites man and Man bites dog"
    >
      <defs>
        <marker id="peArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="peArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: No Positions */}
      <rect x="14" y="12" width="384" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Bare Self-Attention = Set Operation (No Order!)
      </text>
      <text x="32" y="50" fontSize="9.3" fill="var(--text-muted)">
        Permuting input rows X → PX produces exact same permuted outputs PY
      </text>

      <rect x="34" y="68" width="142" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="105" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &ldquo;Dog bites man&rdquo;
      </text>
      <text x="105" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        [x₁, x₂, x₃]
      </text>

      <rect x="236" y="68" width="142" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="307" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &ldquo;Man bites dog&rdquo;
      </text>
      <text x="307" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        [x₃, x₂, x₁]
      </text>

      <line x1="105" y1="112" x2="178" y2="146" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#peArr)" />
      <line x1="307" y1="112" x2="234" y2="146" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#peArr)" />

      <rect x="64" y="148" width="284" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="206" y="167" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Identical vector for &ldquo;bites&rdquo;!
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Cannot tell WHO bit WHOM (bag-of-words symmetry)
      </text>

      {/* Right: With Positional Geometry */}
      <rect x="418" y="12" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="436" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Breaking Symmetry: Three Injection Strategies
      </text>
      <text x="436" y="50" fontSize="9.3" fill="var(--text-muted)">
        Attach coordinate signal at input X, in Q/K geometry, or in logits
      </text>

      {[
        { y: 66, title: '1. Input Addition (Sinusoidal / Learned)', desc: 'X₀ ← X + P_pos (pollutes content with position)' },
        { y: 112, title: '2. Logit Bias (T5 Buckets / ALiBi Slopes)', desc: 'Score = QKᵀ/√d + B(i − j) (relative penalty)' },
        { y: 158, title: '3. Complex Rotation (RoPE)', desc: 'Score = (R_m q)ᵀ (R_n k) = qᵀ R_{n−m} k' },
      ].map((row) => (
        <g key={row.title}>
          <rect x="436" y={row.y} width="352" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="448" y={row.y + 15} fontSize="9.8" fontWeight="700" fill="var(--ok)">
            {row.title}
          </text>
          <text x="448" y={row.y + 30} fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SinusoidalT5AlibiSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Sinusoidal absolute clock waves, T5 logarithmic relative bias buckets, and ALiBi linear distance penalty slopes"
    >
      {/* 1. Sinusoidal */}
      <rect x="14" y="12" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="140" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Sinusoidal (Vaswani 2017)
      </text>
      <text x="140" y="50" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Binary-like sin/cos clock waves added to X
      </text>
      <path d="M 32 106 Q 55 72 78 106 T 124 106 T 170 106 T 216 106 T 248 106" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
      <path d="M 32 134 Q 86 98 140 134 T 248 134" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 2" />
      <text x="140" y="168" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        + Zero extra params; linear shift exists
      </text>
      <text x="140" y="185" textAnchor="middle" fontSize="8.5" fill="var(--danger)">
        − W_Q W_K mixes position &amp; semantics
      </text>

      {/* 2. T5 Relative Bias */}
      <rect x="284" y="12" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        T5 Relative Bias (Raffel 2020)
      </text>
      <text x="410" y="50" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        32 learned scalars indexed by log(|i − j|)
      </text>
      {[
        { d: '0..7', w: 58, col: 'var(--warn)' },
        { d: '8..15', w: 46, col: 'var(--warn)' },
        { d: '16..63', w: 34, col: 'var(--warn)' },
        { d: '64..128+', w: 22, col: 'var(--text-muted)' },
      ].map((b, idx) => (
        <g key={b.d}>
          <text x="304" y={84 + idx * 24} fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            dist {b.d}
          </text>
          <rect x="386" y={73 + idx * 24} width={b.w * 2} height="13" rx="3" fill={b.col} fillOpacity="0.8" />
        </g>
      ))}
      <text x="410" y="176" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        + Sharp local buckets, coarse far buckets
      </text>
      <text x="410" y="193" textAnchor="middle" fontSize="8.5" fill="var(--danger)">
        − Far tokens ≥128 share one flat bucket!
      </text>

      {/* 3. ALiBi */}
      <rect x="554" y="12" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="680" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        ALiBi (Press et al. 2022)
      </text>
      <text x="680" y="50" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Fixed linear penalty −m_h · (i − j) on logits
      </text>
      {/* Distance vs penalty lines */}
      <line x1="582" y1="80" x2="582" y2="152" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="582" y1="80" x2="778" y2="80" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="582" y1="80" x2="665" y2="150" stroke="var(--danger)" strokeWidth="2.2" />
      <line x1="582" y1="80" x2="765" y2="122" stroke="var(--teal)" strokeWidth="2.2" />
      <text x="676" y="147" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        head 1 (steep m=0.5)
      </text>
      <text x="716" y="106" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        head 8 (gentle)
      </text>
      <text x="680" y="176" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        + Zero pos params; strong L_train → 2×L extrap
      </text>
      <text x="680" y="193" textAnchor="middle" fontSize="8.5" fill="var(--danger)">
        − Penalizes genuine long-range needles!
      </text>
    </svg>
  );
}

export const positionalGeometrySinusoidalAlibiTopic: Topic = {
  id: 'positional-geometry-sinusoidal-alibi',
  number: '6.1',
  title: 'Permutation Equivariance, Sinusoidal, T5 Bias & ALiBi',
  summary:
    'Why bare self-attention is blind to word order, how causal masking partially breaks symmetry, and the evolution from Sinusoidal waves to T5 buckets and ALiBi linear penalties.',
  status: 'ready',
  sections: [
    {
      id: 'permutation-equivariance-proof',
      number: '6.1.1',
      title: 'Why Attention Is Permutation-Equivariant Without Positions',
      depth: 'concept',
      summary:
        'Proving via permutation matrices why self-attention treats a sentence as an unordered bag of vectors, and how positional encodings inject order.',
      terms: [
        'Permutation Equivariance',
        'Permutation Matrix',
        'Causal Mask',
        'NoPE',
        'Relative Position',
      ],
      slides: [
        {
          id: 'pe-motivation-vocab',
          title: 'The Order-Blindness Paradox of Self-Attention',
          subtitle: 'Parallel all-to-all dot products delete sequence order unless we inject coordinates.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Without positional signals, unmasked self-attention is permutation-equivariant: shuffling the input tokens simply shuffles the identical output vectors.',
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
                <strong>The Problem:</strong> Unlike an RNN that consumes tokens one-by-one (<MathFormula tex="t = 1, 2, 3" />),
                a Transformer computes dot products between <em>all pairs</em> simultaneously. Without positional tags,{' '}
                <em>&ldquo;Dog bites man&rdquo;</em> and <em>&ldquo;Man bites dog&rdquo;</em> produce the exact same
                contextualized vector for <em>&ldquo;bites&rdquo;</em>!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Symmetry Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Permutation Matrix (<MathFormula tex="P" />):</strong> A binary matrix with exactly one{' '}
                        <MathFormula tex="1" /> per row/column that reorders rows of <MathFormula tex="X" />; satisfies{' '}
                        <MathFormula tex="P^\top P = I" />.
                      </li>
                      <li>
                        <strong>Permutation Equivariance:</strong> Applying <MathFormula tex="P" /> before a layer gives
                        the exact same result as applying <MathFormula tex="P" /> after:{' '}
                        <MathFormula tex="f(PX) = P f(X)" />.
                      </li>
                      <li>
                        <strong>Translation / Shift Invariance:</strong> Attention scores depend only on relative gap{' '}
                        <MathFormula tex="i - j" />, not absolute index <MathFormula tex="i" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Length Generalization Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Training Window (<MathFormula tex="L_{\text{train}}" />):</strong> Maximum sequence length
                        seen during pretraining (e.g. 4,096 tokens).
                      </li>
                      <li>
                        <strong>Length Extrapolation:</strong> Evaluating at <MathFormula tex="L > L_{\text{train}}" />{' '}
                        (e.g. 32k or 128k) without perplexity collapse.
                      </li>
                      <li>
                        <strong>NoPE (No Positional Encoding):</strong> Causal mask alone breaks full symmetry (token{' '}
                        <MathFormula tex="t" /> sees <MathFormula tex="t" /> keys), encoding position implicitly via
                        prefix variance.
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
                Recurrent networks (Chapter 5) got word order for free because their recurrence relation{' '}
                <MathFormula tex="h_t = f(h_{t-1}, x_t)" /> is inherently asymmetric in time. Transformers traded
                recurrence for <MathFormula tex="O(1)" /> parallel depth—every token directly attends to every other
                token in one matrix multiply.
              </p>
              <p>
                That global symmetry is great for sets or graphs, but fatal for language, where syntax depends on
                precedence (subject vs. object) and locality (which noun an adjective modifies).
              </p>
            </>
          ),
        },
        {
          id: 'pe-diagram-and-proof',
          title: 'Formal Proof: Why f(PX) = P f(X) Holds for Bare Attention',
          subtitle: 'Verifying row-shuffling equivariance step-by-step with a permutation matrix P.',
          tag: 'Formal Proof',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PermutationEquivarianceSvg />
              <Derivation
                title="Proof of Permutation Equivariance of Unmasked Self-Attention"
                steps={[
                  {
                    label: 'Permute input embeddings X → PX',
                    tex: 'Q\' = P X W_Q = P Q, \\quad K\' = P X W_K = P K, \\quad V\' = P X W_V = P V',
                    note: 'Because linear projections W_Q, W_K, W_V act identically on each row, row-permutation P factors out on the left.',
                  },
                  {
                    label: 'Compute permuted attention logits',
                    tex: 'Q\' (K\')^\\top = (P Q)(P K)^\\top = P (Q K^\\top) P^\\top',
                    note: 'Left-multiplying by P permutes rows and right-multiplying by P^T permutes columns identically.',
                  },
                  {
                    label: 'Softmax commutes with column permutation; V aggregates identically',
                    tex: '\\text{softmax}\\!\\left(\\frac{P Q K^\\top P^\\top}{\\sqrt{d_k}}\\right) (P V) = P \\,\\text{softmax}\\!\\left(\\frac{Q K^\\top}{\\sqrt{d_k}}\\right) P^\\top P V = P \\,\\text{Attn}(Q, K, V)',
                    note: 'Because P^T P = I, the internal permutation cancels completely! Every token receives the exact same output vector regardless of position.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three algebraic steps above. Notice the magic cancellation <MathFormula tex="P^\top P = I" />:
                row-wise softmax simply reorders weights to follow the shuffled keys, and multiplying by{' '}
                <MathFormula tex="P V" /> pairs each weight back with its original value vector!
              </p>
              <Callout kind="invariant" title="Does a Causal Mask Break Equivariance?">
                Yes—partially! A lower-triangular causal mask <MathFormula tex="M_{i,j} = -\infty \cdot \mathbf{1}[j > i]" />{' '}
                does <strong>not</strong> commute with arbitrary permutations <MathFormula tex="P" />. Even with zero
                explicit positional encodings (<strong>NoPE</strong>), token 5 attends to 5 keys while token 1 attends to
                1 key, allowing layers 2+ to infer rough absolute position from representation variance—yet explicit
                relative geometry (<code>RoPE</code>/<code>ALiBi</code>) still converges faster and handles exact offsets
                far better.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'sinusoidal-t5-alibi-evolution',
      number: '6.1.2',
      title: 'Sinusoidal, T5 Relative Bias & ALiBi Linear Penalties',
      depth: 'mechanism',
      summary:
        'Comparing additive input clocks, bucketed logit biases, and head-specific ALiBi slopes—with a worked ALiBi calculation.',
      terms: [
        'Absolute Sinusoidal',
        'T5 Relative Bias',
        'ALiBi',
        'Logit Penalty',
        'Recency Bias',
      ],
      slides: [
        {
          id: 'sinusoidal-t5-alibi-diagram',
          title: 'Three Classical Ways to Inject Sequence Coordinates',
          subtitle: 'From input-layer Sinusoidal waves to pre-softmax logit offsets in T5 and ALiBi.',
          tag: 'Comparison',
          takeaway:
            'Sinusoidal encodings pollute content vectors via W_Q/W_K; T5 and ALiBi keep Q and K purely semantic and add relative distance directly to attention logits.',
          visual: <SinusoidalT5AlibiSvg />,
          notes: (
            <>
              <p>
                <strong>1. Absolute Sinusoidal (Vaswani et al., 2017):</strong> For position <MathFormula tex="p" /> and
                channel pair <MathFormula tex="k" />, define{' '}
                <MathFormula tex="PE_{p, 2k} = \sin(p / 10000^{2k/d})" /> and{' '}
                <MathFormula tex="PE_{p, 2k+1} = \cos(p / 10000^{2k/d})" />. Why sines and cosines? Because{' '}
                <MathFormula tex="PE_{p+\Delta}" /> is a linear rotation of <MathFormula tex="PE_p" />! Yet adding{' '}
                <MathFormula tex="PE_p" /> directly onto word embeddings <MathFormula tex="X" /> forces{' '}
                <MathFormula tex="W_Q, W_K" /> to process entangled position+content terms, causing cross-terms that
                degrade rapidly past <MathFormula tex="L_{\text{train}}" />.
              </p>
              <p>
                <strong>2. T5 Relative Bias (Raffel et al., 2020):</strong> Leave <MathFormula tex="X" /> untouched and
                add a learned scalar <MathFormula tex="b_{\text{bucket}(i-j), h}" /> directly to the attention logit:
                exact buckets for distances <MathFormula tex="0..7" />, logarithmic buckets up to 128, and one shared
                bucket for <MathFormula tex="\ge 128" />. Great for short seq2seq, but blind to exact offsets beyond 128!
              </p>
              <p>
                <strong>3. ALiBi (Press et al., 2022):</strong> Subtract a fixed linear penalty{' '}
                <MathFormula tex="-m_h \cdot (i - j)" /> from every causal logit <MathFormula tex="j \le i" />. Zero
                learned parameters, pure relative distance, and strong perplexity extrapolation past{' '}
                <MathFormula tex="L_{\text{train}}" />.
              </p>
            </>
          ),
        },
        {
          id: 'alibi-worked-example',
          title: 'Worked Example: Computing ALiBi Geometric Head Slopes & Logits',
          subtitle: 'Hand-calculating how steep vs. gentle ALiBi heads balance local syntax and broad context.',
          tag: 'Worked Math',
          visual: (
            <Derivation
              title="ALiBi (Attention with Linear Biases) — 8-Head Example at Query i = 10"
              steps={[
                {
                  label: 'Geometric slope schedule for H = 8 heads',
                  tex: 'm_h = 2^{-8h / H} = 2^{-h} \\implies m_1 = \\frac{1}{2},\\; m_2 = \\frac{1}{4},\\; \\dots,\\; m_8 = \\frac{1}{256}',
                  note: 'When H=8, slopes follow powers of 1/2. For H=32 heads, ratio is 2^(-8/32) = 2^(-0.25) ≈ 0.841.',
                },
                {
                  label: 'Apply ALiBi penalty to raw logit s_{10, j} = q_{10}^T k_j / √d',
                  tex: '\\tilde{s}_{10, j}^{(h)} = \\frac{q_{10}^\\top k_j}{\\sqrt{d_k}} - m_h \\cdot (10 - j), \\quad j \\le 10',
                  note: 'Notice this adds a single causal Toeplitz bias matrix—no position embeddings in Q, K, or V!',
                },
                {
                  label: 'Numerical comparison: Key at j=9 (dist 1) vs. Key at j=0 (dist 10)',
                  tex: '\\text{Head 1 } (m_1=0.5):\\; \\Delta\\text{penalty} = -0.5(10) - (-0.5(1)) = -4.5 \\;\\;(\\text{kills dist } 10!)',
                  note: 'A 4.5-logit penalty multiplies attention weight by exp(-4.5) ≈ 0.011—Head 1 becomes strictly local.',
                },
                {
                  label: 'Gentle head retains global reach',
                  tex: '\\text{Head 8 } (m_8=\\tfrac{1}{256}):\\; \\Delta\\text{penalty} = -0.039 - (-0.004) = -0.035 \\;\\;(\\text{only } 3.4\\% \\text{ drop})',
                  note: 'Head 8 can still attend across hundreds of tokens—yet over 100,000 tokens, even 100,000/256 = 390 logits kills distant needles!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                That last calculation reveals both ALiBi&rsquo;s brilliance and its fatal flaw for modern 128k+
                retrieval! For language modeling perplexity over 2k–8k tokens (MPT-7B, BLOOM), recency bias aligns well
                with natural language predictability.
              </p>
              <Callout kind="pitfall" title="Why Frontier 128k+ Models Moved from ALiBi to RoPE">
                Look at step 4: if a needle sits 32,000 tokens back, even the gentlest ALiBi slope{' '}
                <MathFormula tex="m_{32} = 2^{-8} = 1/256" /> imposes a{' '}
                <MathFormula tex="-32{,}000 / 256 = -125" /> logit penalty (<MathFormula tex="e^{-125} \approx 0" />)!
                ALiBi structurally forbids exact long-distance needle retrieval unless slopes are flattened near zero.
                That is why Llama, Qwen, Mistral, and DeepSeek standardized on <strong>RoPE</strong> (Topic 6.2).
              </Callout>
            </>
          ),
        },
        {
          id: 'pos-enc-tradeoffs-check',
          title: 'Quick Check: Sinusoidal vs. T5 vs. ALiBi',
          subtitle: 'Identify which mechanism enforces monotonic recency vs. bucket clamping.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You need an architecture that has zero learned positional parameters and gives sharper heads a strict recency bias while still allowing gentle heads to look back ~200 tokens, without bucket clamping. Which mechanism fits?"
              options={[
                {
                  id: 'a',
                  label: 'Absolute Sinusoidal Embeddings added to token embeddings X',
                  detail: 'Sinusoidal vectors add into X rather than applying per-head recency slopes on logits.',
                },
                {
                  id: 'b',
                  label: 'T5 Relative Position Bias',
                  detail: 'T5 uses learned scalar bias parameters and clamps all distances ≥128 into a single bucket.',
                },
                {
                  id: 'c',
                  label: 'Learned Absolute Position Embeddings (GPT-2 style)',
                  detail: 'Uses a learned lookup table capped strictly at L_train.',
                },
                {
                  id: 'd',
                  label: 'ALiBi (Attention with Linear Biases)',
                  detail: 'Uses fixed geometric per-head slopes −m_h·(i−j) with zero positional parameters and no clamping.',
                },
              ]}
              correctId="d"
              explanation="ALiBi adds fixed linear penalties −m_h·(i−j) directly to attention logits with zero positional parameters. Steep slopes enforce local syntax per head, while gentle slopes span wider context without T5's bucket clamping."
            />
          ),
          notes: (
            <p>
              Keep the injection layer clear: Sinusoidal/Learned add to <MathFormula tex="X" />; T5/ALiBi add scalar
              distance terms to pre-softmax logits; RoPE rotates <MathFormula tex="Q" /> and <MathFormula tex="K" />{' '}
              directly inside each head.
            </p>
          ),
        },
      ],
    },
  ],
};
