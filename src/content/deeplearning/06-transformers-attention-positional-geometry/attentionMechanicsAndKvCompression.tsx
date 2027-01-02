import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

const MHA_FORWARD_CODE = `def causal_mha_forward(X, W_q, W_k, W_v, W_o, n_heads):
    # X: (B, T, d_model), projections: (d_model, d_model)
    B, T, d_model = X.shape
    d_h = d_model // n_heads

    # 1. Project & reshape to (B, H, T, d_h)
    Q = (X @ W_q).view(B, T, n_heads, d_h).transpose(1, 2)
    K = (X @ W_k).view(B, T, n_heads, d_h).transpose(1, 2)
    V = (X @ W_v).view(B, T, n_heads, d_h).transpose(1, 2)

    # 2. Scaled dot-product logits: (B, H, T, T)
    scores = (Q @ K.transpose(-2, -1)) / math.sqrt(d_h)
    causal_mask = torch.triu(torch.ones(T, T, dtype=torch.bool, device=X.device), diagonal=1)
    scores = scores.masked_fill(causal_mask, float('-inf'))

    # 3. Row-wise softmax weights & value aggregation
    attn = torch.softmax(scores, dim=-1)      # (B, H, T, T)
    out = attn @ V                            # (B, H, T, d_h)

    # 4. Concatenate heads & output mix
    return out.transpose(1, 2).contiguous().view(B, T, d_model) @ W_o`;

function AttentionRoutingSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable 3-token causal scaled dot-product attention routing and lower-triangular causal mask"
    >
      {/* Left panel: 3-token numerical trace */}
      <rect x="14" y="10" width="446" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        A. Worked Query t=3 Routing (d_k = 2, 1/√2 ≈ 0.707)
      </text>

      {/* Key boxes */}
      <rect x="28" y="48" width="122" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="65" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        k₁ = [1, 0]ᵀ
      </text>
      <text x="40" y="81" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z₁=0.71 → a₁=0.248
      </text>

      <rect x="166" y="48" width="122" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="178" y="65" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        k₂ = [0, 1]ᵀ
      </text>
      <text x="178" y="81" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z₂=0.71 → a₂=0.248
      </text>

      <rect x="304" y="48" width="142" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="316" y="65" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k₃ = [1, 1]ᵀ (match!)
      </text>
      <text x="316" y="81" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        z₃=1.41 → a₃=0.504
      </text>

      {/* Weighted sum box */}
      <rect x="28" y="110" width="418" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="130" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Query q₃ = [1, 1]ᵀ  ·  Values: v₁=[2,0]ᵀ, v₂=[0,4]ᵀ, v₃=[2,2]ᵀ
      </text>
      <text x="42" y="150" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        y₃ = 0.248·[2,0]ᵀ + 0.248·[0,4]ᵀ + 0.504·[2,2]ᵀ
      </text>
      <text x="42" y="170" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        y₃ = [1.504, 2.000]ᵀ  (content-addressed blend, O(1) hops)
      </text>

      {/* Right panel: Causal Mask */}
      <rect x="476" y="10" width="330" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="492" y="30" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        B. Autoregressive Causal Mask (T = 3)
      </text>

      {/* 3x3 grid */}
      {[
        ['a₁₁=1.0', '−∞ (0)', '−∞ (0)'],
        ['a₂₁', 'a₂₂', '−∞ (0)'],
        ['0.248', '0.248', '0.504'],
      ].map((row, r) =>
        row.map((cell, c) => {
          const isMasked = c > r;
          const x = 516 + c * 88;
          const y = 52 + r * 40;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width="80"
                height="32"
                rx="5"
                fill={isMasked ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={isMasked ? 'var(--danger-border)' : 'var(--ok-border)'}
              />
              <text
                x={x + 40}
                y={y + 20}
                textAnchor="middle"
                fontSize="7.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={isMasked ? 'var(--danger)' : 'var(--ok)'}
              >
                {cell}
              </text>
            </g>
          );
        })
      )}

      <text x="492" y="72" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">q₁</text>
      <text x="492" y="112" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">q₂</text>
      <text x="492" y="152" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">q₃</text>

      <text x="641" y="190" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Upper triangle = −∞ before softmax ⇒ strictly triangular Jacobian
      </text>
    </svg>
  );
}

function KvSharingArchSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of KV head sharing across MHA, GQA, MQA, and DeepSeek MLA latent compression"
    >
      {/* MHA */}
      <rect x="14" y="12" width="186" height="184" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="107" y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        MHA (H_kv = H_q)
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`mha-${i}`}>
          <rect x={28 + i * 41} y="48" width="33" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={44.5 + i * 41} y="62" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">Q{i}</text>
          <line x1={44.5 + i * 41} y1="70" x2={44.5 + i * 41} y2="108" stroke="var(--text-muted)" strokeWidth="1.2" />
          <rect x={28 + i * 41} y="108" width="33" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x={44.5 + i * 41} y="127" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">KV{i}</text>
        </g>
      ))}
      <text x="107" y="164" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cache: 2·H_q·d_h / tok
      </text>
      <text x="107" y="180" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1.0× baseline (HBM bound)
      </text>

      {/* GQA */}
      <rect x="214" y="12" width="186" height="184" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="307" y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        GQA (Groups G = 2)
      </text>
      {[0, 1, 2, 3].map((i) => {
        const kvX = i < 2 ? 269 : 351;
        return (
          <g key={`gqa-${i}`}>
            <rect x={228 + i * 41} y="48" width="33" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
            <text x={244.5 + i * 41} y="62" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">Q{i}</text>
            <line x1={244.5 + i * 41} y1="70" x2={kvX} y2="108" stroke="var(--text-muted)" strokeWidth="1.2" />
          </g>
        );
      })}
      <rect x="242" y="108" width="54" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="269" y="127" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">KV_g0</text>
      <rect x="324" y="108" width="54" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="351" y="127" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">KV_g1</text>
      <text x="307" y="164" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cache: 2·H_kv·d_h / tok
      </text>
      <text x="307" y="180" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Llama-3 / Gemma-2 / Qwen2
      </text>

      {/* MQA */}
      <rect x="414" y="12" width="186" height="184" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="507" y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        MQA (H_kv = 1)
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`mqa-${i}`}>
          <rect x={428 + i * 41} y="48" width="33" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={444.5 + i * 41} y="62" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">Q{i}</text>
          <line x1={444.5 + i * 41} y1="70" x2="507" y2="108" stroke="var(--text-muted)" strokeWidth="1.2" />
        </g>
      ))}
      <rect x="466" y="108" width="82" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="507" y="127" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--teal)">Single KV</text>
      <text x="507" y="164" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cache: 2·d_h / tok
      </text>
      <text x="507" y="180" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fastest naive, lossy capacity
      </text>

      {/* DeepSeek MLA */}
      <rect x="614" y="12" width="192" height="184" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="710" y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        DeepSeek MLA
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`mla-${i}`}>
          <rect x={628 + i * 41} y="48" width="33" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={644.5 + i * 41} y="62" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--accent)">Q{i}</text>
          <line x1={644.5 + i * 41} y1="70" x2="710" y2="104" stroke="var(--ok)" strokeWidth="1.2" />
        </g>
      ))}
      <rect x="634" y="104" width="152" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="710" y="120" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Latent c_t^KV (d_c=512)
      </text>
      <text x="710" y="133" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + Decoupled k_t^R (64)
      </text>
      <text x="710" y="164" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cache: 576 elems / tok
      </text>
      <text x="710" y="180" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Full H_q expressivity!
      </text>
    </svg>
  );
}

export const attentionMechanicsAndKvCompressionTopic: Topic = {
  id: 'dl-06-attention-kv-compression',
  number: '6.1',
  title: 'Attention Mechanics, Stability & KV Compression',
  summary:
    'Scaled dot-product softmax attention (1/√d_k variance proof), Pre-LN residual architecture, entropy collapse & QK-Norm, and head-sharing / low-rank KV compression across MHA, MQA, GQA, and DeepSeek MLA.',
  status: 'ready',
  sections: [
    {
      id: 'dl-06-softmax-attention-theory',
      number: '6.1.1',
      title: 'Scaled Dot-Product Attention, Variance Proof & Entropy Collapse',
      depth: 'concept',
      summary:
        'From hand-traceable 3-token content-addressable routing to the 1/√d_k variance proof, Pre-LN Transformer block tensor contracts, and attention entropy collapse mitigated by QK-Norm.',
      prerequisites: ['Chapters 2–3 (LayerNorm/RMSNorm, residual gradient flow, softmax)'],
      terms: [
        'Scaled Dot-Product Attention',
        'Causal Masking',
        'Softmax Saturation',
        'Attention Sink',
        'QK-Norm',
        'Pre-LN Residual Block',
      ],
      slides: [
        {
          id: 'content-addressable-routing-intuition',
          title: 'Content-Addressable Routing: Why Attention Replaces Fixed Recurrence',
          subtitle: 'Stage 1 · Hand-traceable 3-token causal attention with exact dot products and softmax weights',
          tag: 'Concept · First Principles',
          fragments: 1,
          takeaway:
            'Attention performs soft, differentiable dictionary lookup: each query q_t compares against all causal keys k_1…k_t in O(1) path length rather than compressing history into a single hidden state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AttentionRoutingSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Matrix Form of Causal Scaled Dot-Product Attention (Vaswani et al., 2017)
                  </div>
                  <MathFormula
                    tex="\mathrm{Attn}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}} + M_{\text{causal}}\right) V, \qquad (M_{\text{causal}})_{i,j} = \begin{cases} 0 & j \le i \\ -\infty & j > i \end{cases}"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.45 }}>
                    <strong>Key symbols:</strong> <strong>Q</strong> (<em>Queries</em>, what token <MathFormula tex="i" /> seeks),{' '}
                    <strong>K</strong> (<em>Keys</em>, what token <MathFormula tex="j" /> advertises),{' '}
                    <strong>V</strong> (<em>Values</em>, payload blended into the output),{' '}
                    <MathFormula tex="d_k" /> (key/query vector width),{' '}
                    <strong>softmax</strong> (<MathFormula tex="\mathrm{softmax}(z)_j = e^{z_j}/\sum_m e^{z_m}" />, normalizing each row to probabilities summing to 1), and{' '}
                    <strong>causal mask</strong> <MathFormula tex="M_{\text{causal}}" /> (fills future slots <MathFormula tex="j > i" /> with <MathFormula tex="-\infty" /> so <MathFormula tex="e^{-\infty}=0" />).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of attention as a differentiable dictionary lookup that replaces the sequential bottleneck of
                earlier recurrent networks (Chapter 5). Instead of squeezing an entire prefix{' '}
                <MathFormula tex="(x_1,\dots,x_t)" /> through one fixed hidden state, every token simultaneously emits a{' '}
                <strong>Query</strong> (<MathFormula tex="q_i" />), <strong>Key</strong> (<MathFormula tex="k_j" />),
                and <strong>Value</strong> (<MathFormula tex="v_j" />), letting any two tokens communicate in a single{' '}
                <MathFormula tex="O(1)" /> hop.
              </p>
              <p>
                Trace <strong>Panel A</strong> from top to bottom with <MathFormula tex="d_k = 2" /> (so{' '}
                <MathFormula tex="1/\sqrt{2} \approx 0.707" />): query <MathFormula tex="q_3 = [1, 1]^\top" /> scores{' '}
                <MathFormula tex="0.71" /> against <MathFormula tex="k_1, k_2" /> and <MathFormula tex="1.41" /> against{' '}
                <MathFormula tex="k_3" />. Applying row-wise softmax turns those logits into weights{' '}
                <MathFormula tex="[0.248, 0.248, 0.504]" />, which blend <MathFormula tex="v_1, v_2, v_3" /> into{' '}
                <MathFormula tex="y_3 = [1.504, 2.000]^\top" />. Now look at <strong>Panel B</strong>: the{' '}
                <MathFormula tex="3 \times 3" /> lower-triangular causal mask sets future entries (<MathFormula tex="j > i" />)
                to <MathFormula tex="-\infty" /> before softmax so token <MathFormula tex="t" /> can never peek ahead.
              </p>
            </>
          ),
          references: [
            {
              label: 'Attention Is All You Need',
              authors: 'Vaswani et al.',
              venue: 'NeurIPS',
              year: 2017,
            },
          ],
        },
        {
          id: 'inv-sqrt-dk-variance-proof',
          title: 'Formal Proof: Why 1/√d_k Prevents Softmax Saturation',
          subtitle: 'Stage 2 · Exact variance derivation and softmax Jacobian collapse under unscaled logits',
          tag: 'Foundations · Variance Proof',
          fragments: 1,
          takeaway:
            'Under i.i.d. unit-variance queries and keys, Var(q·k) = d_k; omitting 1/√d_k inflates logit standard deviation as √d_k, collapsing softmax onto a single token where ∂a/∂z → 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Exact Variance Scaling & Softmax Jacobian Derivation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Unit-Variance Coordinate Assumption',
                    tex: 'q_i, k_i \\stackrel{\\text{i.i.d.}}{\\sim} (0, 1) \\quad \\Longrightarrow \\quad \\mathbb{E}[q_i k_i] = \\mathbb{E}[q_i]\\mathbb{E}[k_i] = 0',
                    note: 'After RMSNorm / LayerNorm and Xavier/Kaiming initialization, query and key coordinates have zero mean and unit variance.',
                  },
                  {
                    label: 'Second Moment of Single Coordinate Product',
                    tex: '\\mathrm{Var}(q_i k_i) = \\mathbb{E}[q_i^2 k_i^2] - (\\mathbb{E}[q_i k_i])^2 = \\mathbb{E}[q_i^2]\\mathbb{E}[k_i^2] - 0 = 1 \\cdot 1 = 1',
                    note: 'By independence between q_i and k_i, the variance of each coordinate product is 1.',
                  },
                  {
                    label: 'Sum Over d_k Dimensions',
                    tex: '\\mathrm{Var}(q^\\top k) = \\mathrm{Var}\\!\\left(\\sum_{i=1}^{d_k} q_i k_i\\right) = \\sum_{i=1}^{d_k} \\mathrm{Var}(q_i k_i) = d_k',
                    note: 'Uncorrelated products sum linearly in variance, so logit standard deviation grows as √d_k (e.g., √128 ≈ 11.31).',
                  },
                  {
                    label: 'Restoring Unit Logit Variance & Softmax Jacobian',
                    tex: '\\mathrm{Var}\\!\\left(\\frac{q^\\top k}{\\sqrt{d_k}}\\right) = \\frac{d_k}{(\\sqrt{d_k})^2} = 1, \\qquad \\frac{\\partial \\mathbf{a}}{\\partial \\mathbf{z}} = \\mathrm{diag}(\\mathbf{a}) - \\mathbf{a}\\mathbf{a}^\\top',
                    note: 'If unscaled z_max − z_2nd ~ √d_k ≫ 1, a → e_max (one-hot) and diag(a) − aa^T → 0, killing attention gradients.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Shift-Invariant, NOT Scale-Invariant">
                  Softmax satisfies <MathFormula tex="\mathrm{softmax}(\mathbf{z} + c\mathbf{1}) = \mathrm{softmax}(\mathbf{z})" />,
                  so uniform bias offsets cancel—but multiplying logits by <MathFormula tex="\sqrt{d_k}" /> acts as inverse
                  temperature <MathFormula tex="\beta = \sqrt{d_k}" />, driving Shannon entropy{' '}
                  <MathFormula tex="H(\mathbf{a}) = -\sum_j a_j \log a_j \to 0" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps in order. Step 1 starts from unit-variance coordinates after
                normalization and standard initialization, so each product <MathFormula tex="q_i k_i" /> has mean 0.
                Step 2 uses independence to show each product has variance 1. In Step 3, adding{' '}
                <MathFormula tex="d_k" /> uncorrelated terms multiplies variance linearly to <MathFormula tex="d_k" />—so
                at <MathFormula tex="d_k = 128" />, the standard deviation of raw dot products already hits{' '}
                <MathFormula tex="\sqrt{128} \approx 11.31" />.
              </p>
              <p>
                Step 4 restores unit variance by dividing by <MathFormula tex="\sqrt{d_k}" />. Without that factor,
                one logit easily towers over its neighbors, pushing <MathFormula tex="\mathbf{a}" /> toward a one-hot
                vector where the Jacobian <MathFormula tex="\mathrm{diag}(\mathbf{a}) - \mathbf{a}\mathbf{a}^\top" />{' '}
                vanishes and blocks learning. In the <MathFormula tex="\mu\text{P}" /> feature-learning regime
                (Chapter 3), where queries and keys correlate <MathFormula tex="\Theta(d_h)" /> instead of staying
                independent, scaling by <MathFormula tex="1/d_h" /> tightens this bound even further.
              </p>
            </>
          ),
        },
        {
          id: 'pre-ln-transformer-tensor-contract',
          title: 'Pre-LN Decoder Block & Multi-Head Tensor Shape Contract',
          subtitle: 'Stage 3 · Exact forward equations, Xiong et al. (2020) Pre-LN stability & PyTorch step trace',
          tag: 'Mechanism · Architecture',
          fragments: 1,
          takeaway:
            'Pre-LN applies RMSNorm before each sublayer while preserving an unnormalized identity residual highway x_l+1 = x_l + f(Norm(x_l)), eliminating the warmup-fragile Post-LN gradient spike.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Causal Multi-Head Attention Tensor Pipeline"
                filename="causal_mha.py"
                language="python"
                code={MHA_FORWARD_CODE}
                steps={[
                  {
                    title: 'Split d_model into H Independent Subspaces',
                    lines: [7, 8, 9],
                    tag: 'Reshape',
                    explanation:
                      'Reshapes (B, T, d_model) into (B, H, T, d_h) so each head attends over a d_h-dimensional subspace independently in parallel.',
                  },
                  {
                    title: 'Scaled Logits & Lower-Triangular Causal Mask',
                    lines: [12, 13, 14],
                    tag: 'Masking',
                    explanation:
                      'Computes QK^T / √d_h of shape (B, H, T, T) and fills future positions j > i with -∞ (matching X.device) before softmax so token i cannot peek ahead.',
                  },
                  {
                    title: 'Softmax Weights & Value Aggregation',
                    lines: [17, 18],
                    tag: 'Routing',
                    explanation:
                      'Row-wise softmax produces convex combination weights (sum=1 per query), then multiplies by V to blend d_h-dimensional value vectors.',
                  },
                  {
                    title: 'Head Concatenation & Output Projection W_o',
                    lines: [21],
                    tag: 'Mix',
                    explanation:
                      'Concatenates all H heads back to (B, T, H·d_h) and mixes across head subspaces via W_o ∈ ℝ^{d_model × d_model}.',
                  },
                ]}
              />
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)', lineHeight: 1.45 }}>
                <strong>Tensor shape legend:</strong> <code className="mono">B</code> = batch size ·{' '}
                <code className="mono">T</code> = sequence length (tokens) ·{' '}
                <code className="mono">H</code> = <code className="mono">n_heads</code> (parallel attention heads) ·{' '}
                <code className="mono">d_model</code> = residual stream width ·{' '}
                <code className="mono">d_h = d_model / H</code> = per-head key/query/value dimension ·{' '}
                <code className="mono">W_q, W_k, W_v, W_o</code> ∈ <MathFormula tex="\mathbb{R}^{d_{\text{model}} \times d_{\text{model}}}" />.
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Pre-LN Decoder Residual Equations (Llama / Qwen / DeepSeek Standard)
                  </div>
                  <MathFormula
                    tex="\mathbf{h}'_l = \mathbf{h}_l + \mathrm{MHA}\!\left(\mathrm{RMSNorm}(\mathbf{h}_l)\right), \qquad \mathbf{h}_{l+1} = \mathbf{h}'_l + \mathrm{SwiGLU}\!\left(\mathrm{RMSNorm}(\mathbf{h}'_l)\right)"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.3rem', lineHeight: 1.4 }}>
                    <strong>Pre-LN</strong> (<em>Pre-Layer Normalization</em>) normalizes inputs <em>before</em> each sublayer while keeping the residual path unnormalized.{' '}
                    <strong>RMSNorm</strong> = Root Mean Square Normalization; <strong>MHA</strong> = Multi-Head Attention; <strong>SwiGLU</strong> = Swish-Gated Linear Unit feed-forward network.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through <code>causal_mha_forward</code> line by line and watch the tensor shapes transform. Lines
                7–9 project the input <MathFormula tex="X" /> of shape <code>(B, T, d_model)</code> and transpose the
                head dimension forward to <code>(B, H, T, d_h)</code> so batched matrix multiplication runs all{' '}
                <MathFormula tex="H" /> heads in parallel. Lines 12–14 form the <code>(B, H, T, T)</code> attention logit
                matrix and allocate <code>causal_mask</code> on <code>device=X.device</code> so GPU runs never trigger a
                device mismatch. Lines 17–18 normalize rows and blend <code>V</code>, and line 21 stitches the heads
                back together through <MathFormula tex="W_o" />.
              </p>
              <p>
                Below the code, notice the Pre-LN equations: Xiong et al. (ICML 2020) showed that older{' '}
                <strong>Post-LN</strong> (<MathFormula tex="\mathrm{LN}(x + f(x))" />) creates large output-layer
                gradients that require delicate warmup, whereas Pre-LN preserves a direct additive identity highway from
                embeddings to the final logit head.
              </p>
            </>
          ),
          references: [
            {
              label: 'On Layer Normalization in the Transformer Architecture',
              authors: 'Xiong et al.',
              venue: 'ICML',
              year: 2020,
            },
          ],
        },
        {
          id: 'entropy-collapse-sinks-qknorm',
          title: 'Scaling Pathologies: Attention Entropy Collapse, Sinks & QK-Norm',
          subtitle: 'Stage 4 · Why logits explode in >10B runs, why <BOS> (Beginning-of-Sequence) acts as a no-op sink, and how QK-Norm fixes it',
          tag: 'Internals · Stability',
          fragments: 1,
          takeaway:
            'Unconstrained W_Q and W_K spectral norms grow monotonically during pre-training, causing attention entropy collapse and loss spikes; QK-Norm bounds query/key norms before the dot product.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Pathology 1: Logit Growth &amp; Entropy Collapse
                  </div>
                  <p style={{ fontSize: '0.84rem', margin: '0 0 0.45rem 0', lineHeight: 1.5 }}>
                    Even with <MathFormula tex="1/\sqrt{d_h}" />, weight norms{' '}
                    <MathFormula tex="\|W_Q\|_2, \|W_K\|_2" /> grow under AdamW when weight decay is under-tuned,
                    driving <MathFormula tex="\max_{i,j} |q_i^\top k_j / \sqrt{d_h}| \gg 10" />. Attention entropy
                    collapses toward 0, triggering sudden gradient spikes and NaN loss cascades.
                  </p>
                  <MathFormula tex="\mathbf{z}_{\max} \to +\infty \;\implies\; H(\mathbf{a}) \to 0,\;\; \text{loss spike}" display />
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Pathology 2: Attention Sinks (Xiao et al., 2024)
                  </div>
                  <p style={{ fontSize: '0.84rem', margin: '0 0 0.45rem 0', lineHeight: 1.5 }}>
                    Because softmax forces <MathFormula tex="\sum_{j \le t} a_{t,j} = 1" />, heads that want to remain
                    “inactive” (output near-zero residual delta) must dump surplus probability mass onto an early
                    token—typically the <em>Beginning-of-Sequence</em> token (<code className="mono">&lt;BOS&gt;</code>)—whose <MathFormula tex="v_0 \approx \mathbf{0}" />.
                  </p>
                  <MathFormula tex="\sum_j a_{t,j} = 1 \;\text{ & no-op desired} \implies a_{t,\mathrm{BOS}} \approx 0.7\!-\!0.95" display />
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Modern Fixes: QK-Norm (Dehghani et al., 2023) &amp; Logit Soft-Capping (Gemma 2)
                  </div>
                  <MathFormula
                    tex="\tilde{q}_i = \mathrm{RMSNorm}(q_i), \quad \tilde{k}_j = \mathrm{RMSNorm}(k_j) \qquad \text{or} \qquad z_{i,j} = c \cdot \tanh\!\left(\frac{q_i^\top k_j}{c\sqrt{d_h}}\right)"
                    display
                  />
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    <strong>QK-Norm</strong> (<em>Query–Key Normalization</em>; used in Gemma 2/3, OLMo 2, Qwen3) bounds{' '}
                    <MathFormula tex="\|\tilde{q}_i\|_2, \|\tilde{k}_j\|_2" /> independently of parameter scale, decoupling
                    attention sharpness from weight-norm drift; <strong>Softmax-1</strong> (<MathFormula tex="+1" /> in
                    the denominator) offers an explicit zero-dump slot to reduce attention sinks. Here{' '}
                    <MathFormula tex="H(\mathbf{a}) = -\sum_j a_j \log a_j" /> is Shannon entropy.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Even when you scale dot products by <MathFormula tex="1/\sqrt{d_h}" /> at step 0, long training runs can
                still fail in the two ways shown above. In the <strong>left panel</strong>, AdamW pushes weight norms{' '}
                <MathFormula tex="\|W_Q\|_2, \|W_K\|_2" /> upward over tens of thousands of steps, inflating logits far
                past 10 until Shannon entropy <MathFormula tex="H(\mathbf{a})" /> collapses and loss spikes. In the{' '}
                <strong>right panel</strong>, softmax forces weights to sum to 1, so idle heads dump leftover mass onto
                the <em>Beginning-of-Sequence</em> token (<code className="mono">&lt;BOS&gt;</code>) as a safe “no-op”
                parking slot (a behavior we also inspect mechanistically in Chapter 14).
              </p>
              <p>
                The bottom panel shows the standard frontier remedy: <strong>QK-Norm</strong> normalizes each head’s{' '}
                <MathFormula tex="Q" /> and <MathFormula tex="K" /> vectors with RMSNorm right before rotary encoding and
                dot-product scoring, capping logit growth regardless of weight scale. Soft-capping via{' '}
                <MathFormula tex="c\tanh(\cdot/c)" /> enforces a smooth hard ceiling directly on the logits.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Vision Transformers to 22 Billion Parameters (QK-Norm)',
              authors: 'Dehghani et al.',
              venue: 'ICML',
              year: 2023,
            },
            {
              label: 'Efficient Streaming Language Models with Attention Sinks',
              authors: 'Xiao et al.',
              venue: 'ICLR',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-scaled-dot-product-entropy',
          title: 'Diagnostic Check: Logit Variance & QK-Norm Stability',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Scaling by 1/√d_k normalizes variance at initialization, while QK-Norm bounds query/key vector norms against spectral growth during long training runs.',
          visual: (
            <CheckQuestion
              scenario="A 32B Transformer with head dimension d_h = 128 runs in BF16 without QK-Norm. At step 45,000, validation loss spikes sharply; telemetry shows max pre-softmax attention logits jumped from 6.5 to 48.0 while residual norms stayed normal."
              prompt="Which mathematical mechanism caused the spike, and which architectural change prevents it without distorting causal symmetry?"
              options={[
                {
                  id: 'a',
                  label: '1/√d_h centers logits at zero but doubles their variance over training; switching from Pre-LN to Post-LN eliminates logit growth',
                  detail: '1/√d_h divides variance by d_h (never doubles it), and Post-LN worsens gradient warmup instability.',
                },
                {
                  id: 'b',
                  label: 'W_Q and W_K spectral norm growth inflated qᵀk/√d_h, collapsing softmax entropy and causing Jacobian spikes; apply per-head QK-Norm',
                  detail: 'Correct: QK-Norm applies RMSNorm/LayerNorm to Q and K per head before attention, bounding ||q|| and ||k|| norms directly.',
                },
                {
                  id: 'c',
                  label: 'Softmax is scale-invariant, so logits of 48.0 keep identical entropy to 6.5; the spike came from causal masking instability',
                  detail: 'Softmax is shift-invariant, NOT scale-invariant: scaling logits by 7× sharply collapses entropy toward 0.',
                },
                {
                  id: 'd',
                  label: 'Replacing 1/√d_h with 1/d_h² at initialization eliminates attention sinks and keeps logit norms bounded during BF16 training',
                  detail: '1/d_h² would make attention nearly uniform (maximum entropy) and cripple selective token lookup.',
                },
              ]}
              correctId="b"
              explanation="At initialization, 1/√d_h holds dot-product variance near 1.0, but over tens of thousands of AdamW steps the spectral norms of W_Q and W_K can grow large, inflating qᵀk/√d_h into softmax saturation (entropy collapse). Applying per-head QK-Norm bounds query and key norms right before RoPE and dot-product scoring."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this connects initialization theory (variance preservation at step 0) with optimization
                dynamics (bounding activation/logit norms at step <MathFormula tex="50\text{K}" />).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-06-mha-gqa-mla-compression',
      number: '6.1.2',
      title: 'Head Sharing & Low-Rank KV Compression: MHA, MQA, GQA & MLA',
      depth: 'internals',
      summary:
        'Why autoregressive decoding is bottlenecked by KV-cache element count, how MQA and GQA share KV heads, and how DeepSeek Multi-Head Latent Attention (MLA) achieves 28× KV compression via low-rank matrix absorption + decoupled RoPE.',
      prerequisites: ['Section 6.1.1 (Scaled dot-product attention & tensor shapes)'],
      terms: [
        'Multi-Head Attention (MHA)',
        'Multi-Query Attention (MQA)',
        'Grouped-Query Attention (GQA)',
        'Multi-Head Latent Attention (MLA)',
        'Matrix Absorption',
        'Decoupled RoPE',
      ],
      slides: [
        {
          id: 'kv-cache-bandwidth-bottleneck',
          title: 'The Autoregressive KV Cache Scaling Law: MHA vs. GQA vs. MQA vs. MLA',
          subtitle: 'Stage 1/2 · Why per-token KV state size—not parameter count—limits long-context inference capacity',
          tag: 'Concept · Memory Geometry',
          fragments: 1,
          takeaway:
            'Every generated token must read all prior K and V tensors across all L layers; shrinking KV elements per token from 2·H_q·d_h (MHA) to d_c + d_h^R (MLA) unlocks 28× larger batch/context capacity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <KvSharingArchSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Exact Per-Token Per-Layer KV State Formula (Elements Stored)
                  </div>
                  <MathFormula
                    tex="\text{MHA: } 2 H_q d_h \quad \longrightarrow \quad \text{GQA: } 2 H_{kv} d_h \;\; (H_{kv} = H_q / G) \quad \longrightarrow \quad \text{MQA: } 2 d_h \quad \longrightarrow \quad \text{MLA: } d_c + d_h^R"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.3rem', lineHeight: 1.45 }}>
                    <strong>Acronyms:</strong> <strong>KV cache</strong> = saved Key/Value tensors from past tokens so decoding avoids recomputation ·{' '}
                    <strong>HBM</strong> = High-Bandwidth Memory · <strong>MHA</strong> = Multi-Head Attention ·{' '}
                    <strong>GQA</strong> = Grouped-Query Attention (<MathFormula tex="G" /> query heads share 1 KV head) ·{' '}
                    <strong>MQA</strong> = Multi-Query Attention · <strong>MLA</strong> = Multi-Head Latent Attention (latent dim <MathFormula tex="d_c" /> + decoupled rotary dim <MathFormula tex="d_h^R" />).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four architecture cards in the diagram from left to right. During autoregressive decoding,
                generating token <MathFormula tex="T+1" /> requires reading every cached Key and Value vector from
                steps <MathFormula tex="1 \dots T" /> across all <MathFormula tex="L" /> layers—making inference
                severely HBM-bandwidth bound rather than compute bound.
              </p>
              <p>
                Plug in realistic frontier dimensions (<MathFormula tex="L = 64, H_q = 64, d_h = 128" /> in 2-byte
                BF16): <strong>MHA</strong> keeps a separate KV pair per query head, totaling{' '}
                <MathFormula tex="2 \times 64 \times 128 = 16{,}384" /> scalars per token per layer (
                <MathFormula tex="2.10\text{ MB}" /> per token across all 64 layers, or{' '}
                <MathFormula tex="268\text{ GB}" /> for one 128K prompt!). <strong>GQA</strong> merges groups of{' '}
                <MathFormula tex="G" /> queries onto one KV pair, <strong>MQA</strong> collapses all queries onto a
                single KV pair, and <strong>MLA</strong> compresses K and V jointly into a tiny 576-element latent
                record while keeping every query head expressive.
              </p>
            </>
          ),
          references: [
            {
              label: 'Fast Transformer Decoding: One Write-Head is All You Need (MQA)',
              authors: 'Shazeer',
              venue: 'arXiv:1911.02150',
              year: 2019,
            },
            {
              label: 'GQA: Training Generalized Multi-Query Transformer Models',
              authors: 'Ainslie et al.',
              venue: 'EMNLP',
              year: 2023,
            },
          ],
        },
        {
          id: 'mha-gqa-mqa-tradeoffs',
          title: 'MQA & GQA Head-Sharing Mechanics & Cache Footprint Comparison',
          subtitle: 'Stage 3 · Broadcasting H_kv heads across G = H_q / H_kv query groups and exact memory scaling',
          tag: 'Mechanism · Head Sharing',
          fragments: 1,
          takeaway:
            'GQA partitions H_q query heads into H_kv groups (typically G = 8), preserving multi-head specialization better than MQA (H_kv = 1) while cutting KV cache and read traffic by G×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Per-Token Per-Layer KV Cache Elements (H_q = 64, d_h = 128, L = 64)"
                defaultScale="log"
                items={[
                  {
                    label: 'MHA (H_kv = 64)',
                    sublabel: '2 × 64 × 128',
                    value: 16384,
                    displayValue: '16,384 elems (1.0×)',
                    tone: 'danger',
                  },
                  {
                    label: 'GQA-8 (H_kv = 8)',
                    sublabel: '2 × 8 × 128 (Llama-3 70B style)',
                    value: 2048,
                    displayValue: '2,048 elems (8.0× smaller)',
                    tone: 'warn',
                  },
                  {
                    label: 'DeepSeek MLA',
                    sublabel: 'd_c = 512 + d_h^R = 64 (H_q = 64/128)',
                    value: 576,
                    displayValue: '576 elems (28.4× smaller)',
                    tone: 'ok',
                  },
                  {
                    label: 'MQA (H_kv = 1)',
                    sublabel: '2 × 1 × 128 (single KV head)',
                    value: 256,
                    displayValue: '256 elems (64.0× smaller)',
                    tone: 'teal',
                  },
                ]}
                footnote="Logarithmic scale highlights how MLA compresses KV state 3.56× further than GQA-8 without collapsing all query heads onto a single shared KV pair."
              />
              <Fragment index={1}>
                <Callout kind="production" title="Mean-Pooling Uptraining & Tensor-Parallel Constraint">
                  Ainslie et al. (2023) showed an existing MHA checkpoint can be uptrained into GQA by mean-pooling the{' '}
                  <MathFormula tex="G" /> key/value heads inside each group for ~5% of pre-training tokens. Note that in
                  distributed serving, setting <MathFormula tex="H_{kv} \ge \text{TP}" /> (where{' '}
                  <strong>TP</strong> = Tensor-Parallelism degree) avoids replicating KV heads across GPUs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the four bars on the logarithmic chart from top to bottom. Moving from <strong>MHA</strong>{' '}
                (16,384 scalars/token/layer) to <strong>GQA-8</strong> (2,048 scalars) slashes KV memory and HBM read
                bandwidth by <MathFormula tex="8\times" />—which is why Llama-3, Gemma-2, and Qwen2 adopted GQA-8 as
                their dense default. <strong>MQA</strong> shrinks further to just 256 scalars (<MathFormula tex="64\times" />{' '}
                smaller), but forcing all 64 query heads to share one Key and Value often degrades retrieval quality.
              </p>
              <p>
                Look at the green <strong>DeepSeek MLA</strong> bar at 576 scalars: it beats GQA-8 by another{' '}
                <MathFormula tex="3.56\times" /> without imposing head-sharing rank collapse. Why? In GQA, every head
                inside a group sees the <em>exact same</em> <MathFormula tex="d_h" />-dimensional vector, whereas MLA
                learns a joint compressed latent that each head expands into its own distinct subspace.
              </p>
            </>
          ),
        },
        {
          id: 'deepseek-mla-low-rank-derivation',
          title: 'DeepSeek Multi-Head Latent Attention (MLA): Low-Rank Absorption',
          subtitle: 'Stage 5 · Joint KV latent c_t^{KV} = W^{DKV} h_t and algebraic weight absorption at inference',
          tag: 'SOTA · DeepSeek-V2 / V3',
          fragments: 1,
          takeaway:
            'MLA caches only the compressed latent vector c_t^{KV} ∈ ℝ^{d_c} and folds up-projections W^{UK}, W^{UV} into W^{UQ} and W^O at inference, never materializing full K or V matrices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="MLA Low-Rank KV Compression & Inference Matrix Absorption"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Joint Low-Rank Compression into Latent Cache',
                    tex: '\\mathbf{c}_t^{KV} = W^{DKV} \\mathbf{h}_t \\in \\mathbb{R}^{d_c}, \\qquad \\mathbf{c}_t^{Q} = W^{DQ} \\mathbf{h}_t \\in \\mathbb{R}^{d_c\'}',
                    note: 'In DeepSeek-V2/V3, d_c = 512 (just 4·d_h) replaces storing separate K and V tensors for all 128 heads!',
                  },
                  {
                    label: '2. Training-Time Head Up-Projection',
                    tex: '\\mathbf{k}_{t,h}^C = W_h^{UK} \\mathbf{c}_t^{KV}, \\qquad \\mathbf{v}_{t,h}^C = W_h^{UV} \\mathbf{c}_t^{KV}, \\qquad \\mathbf{q}_{t,h}^C = W_h^{UQ} \\mathbf{c}_t^{Q}',
                    note: 'During prefill/training, each head h has its own full-rank effective K and V subspace projected from the shared latent c_t^{KV}.',
                  },
                  {
                    label: '3. Key Matrix Absorption (Associativity Trick)',
                    tex: '(\\mathbf{q}_{t,h}^C)^\\top \\mathbf{k}_{j,h}^C = (W_h^{UQ} \\mathbf{c}_t^Q)^\\top (W_h^{UK} \\mathbf{c}_j^{KV}) = \\underbrace{\\left((W_h^{UK})^\\top W_h^{UQ} \\mathbf{c}_t^Q\\right)^\\top}_{\\tilde{\\mathbf{q}}_{t,h}^C \\in \\mathbb{R}^{d_c}} \\mathbf{c}_j^{KV}',
                    note: 'Because matrix multiplication is associative, (W_h^{UK})^T is pre-multiplied into the query! Cached c_j^{KV} is used directly without reconstructing K.',
                  },
                  {
                    label: '4. Value Matrix Absorption into Output Projection W^O',
                    tex: '\\mathbf{o}_{t,h} = \\sum_{j \\le t} a_{t,j}^{(h)} (W_h^{UV} \\mathbf{c}_j^{KV}) = W_h^{UV} \\!\\left(\\sum_{j \\le t} a_{t,j}^{(h)} \\mathbf{c}_j^{KV}\\right) \\xrightarrow{W_h^O} (W_h^O W_h^{UV}) \\mathbf{u}_{t,h}',
                    note: 'Attention weights sum c_j^{KV} in ℝ^{d_c} first, and W_h^{UV} is folded into W_h^O—so V is never materialized in cache either!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Why MLA Beats GQA on Both Perplexity & Cache Size">
                  <strong>Matrix absorption</strong> means folding the static up-projection matrices (<MathFormula tex="W_h^{UK}, W_h^{UV}" />) into adjacent layers (<MathFormula tex="W_h^{UQ}, W_h^O" />) at inference so full K and V are never materialized in cache. Unlike GQA—which forces <MathFormula tex="G" /> heads to share identical key/value vectors—MLA lets every head <MathFormula tex="h \in \{1,\dots,H_q\}" /> project a distinct subspace from the shared <MathFormula tex="512" />-D latent <MathFormula tex="\mathbf{c}_t^{KV}" /> (projected down by <MathFormula tex="W^{DKV}" />), achieving stronger validation loss than full MHA with 96.5% fewer cache elements (DeepSeek-AI, 2024).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four algebraic steps carefully—this is one of the cleverest inference tricks in modern LLM
                engineering. In <strong>Step 1</strong>, each token’s hidden state <MathFormula tex="\mathbf{h}_t" /> is
                compressed down to a single shared low-rank latent <MathFormula tex="\mathbf{c}_t^{KV} \in \mathbb{R}^{512}" />{' '}
                (and optionally a query latent <MathFormula tex="\mathbf{c}_t^Q" /> to save activation memory during
                training). During prefill (<strong>Step 2</strong>), head-specific matrices{' '}
                <MathFormula tex="W_h^{UK}, W_h^{UV}" /> expand that latent into full per-head keys and values.
              </p>
              <p>
                At decode time, materializing full K and V for every cached token would erase the memory savings.{' '}
                <strong>Step 3</strong> avoids that via matrix associativity: we move{' '}
                <MathFormula tex="(W_h^{UK})^\top" /> onto the query side once per token, producing{' '}
                <MathFormula tex="\tilde{\mathbf{q}}_{t,h}^C" /> that dots directly against the cached{' '}
                <MathFormula tex="\mathbf{c}_j^{KV}" />. <strong>Step 4</strong> plays the mirror trick on values,
                summing <MathFormula tex="\mathbf{c}_j^{KV}" /> first and folding <MathFormula tex="W_h^{UV}" /> into{' '}
                <MathFormula tex="W_h^O" />. Notice the hidden assumption: nothing position-dependent may sit between{' '}
                <MathFormula tex="W_h^{UQ}" /> and <MathFormula tex="W_h^{UK}" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2405.04434',
              year: 2024,
            },
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
            },
          ],
        },
        {
          id: 'decoupled-rope-and-state-trace',
          title: 'Why Naive RoPE Breaks Absorption & Decoupled RoPE in MLA',
          subtitle: 'Stage 4/5 · Isolating non-commutative rotary angles into a 64D MQA-style channel + architecture trace',
          tag: 'Internals · Decoupled RoPE',
          fragments: 1,
          takeaway:
            'Putting RoPE inside W^{UK} c_j^{KV} places a position-dependent rotation R_{j−t} between W^{UQ} and W^{UK}, blocking static absorption; splitting off a 64D decoupled rotary key k_t^R restores exact absorption.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Callout kind="invariant" title="Forward Definition: RoPE 2×2 Rotation Matrix R_m (Full Derivation in 6.2.1)">
                <strong>RoPE</strong> (<em>Rotary Position Embeddings</em>) pairs adjacent query/key coordinates at
                position <MathFormula tex="m" /> and rotates each 2D pair by angle <MathFormula tex="m\theta_i" /> using
                the orthogonal <MathFormula tex="2\times 2" /> block-diagonal matrix:
                <MathFormula
                  tex="R_{m}^{(i)} = \begin{bmatrix} \cos(m\theta_i) & -\sin(m\theta_i) \\ \sin(m\theta_i) & \cos(m\theta_i) \end{bmatrix}, \qquad R_t^\top R_j = R_{j - t}"
                  display
                />
                Applying RoPE directly after up-projection gives{' '}
                <MathFormula tex="(R_t W_h^{UQ}\mathbf{c}_t^Q)^\top (R_j W_h^{UK}\mathbf{c}_j^{KV}) = (\mathbf{c}_t^Q)^\top (W_h^{UQ})^\top R_{j-t} W_h^{UK}\mathbf{c}_j^{KV}" />.
                Because dense learned <MathFormula tex="W_h^{UK}" /> does <strong>not</strong> commute with{' '}
                <MathFormula tex="R_{j-t}" /> (<MathFormula tex="R_{j-t} W_h^{UK} \neq W_h^{UK} R_{j-t}" />) and{' '}
                <MathFormula tex="R_{j-t}" /> changes for every cached key <MathFormula tex="j" />, static absorption
                into <MathFormula tex="W_h^{UQ}" /> fails!
              </Callout>
              <StateTrace
                title="KV Mechanism State Trace (H_q = 64, d_h = 128, per-token per-layer)"
                columns={['Property', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'MHA Baseline',
                    status: 'normal',
                    summary: 'Every query head owns dedicated K and V vectors of size 128.',
                    state: {
                      'Cached Tensors': 'K (64×128) + V (64×128)',
                      'KV Elems / Tok / Layer': '16,384',
                      'RoPE Compatibility': 'Standard per-head RoPE',
                      'Inference Matrix Absorption': 'N/A (already materialized)',
                    },
                  },
                  {
                    label: 'GQA-8 Sharing',
                    status: 'normal',
                    summary: '8 query heads share 1 KV head, cutting cache 8× while capping head diversity.',
                    state: {
                      'Cached Tensors': 'K (8×128) + V (8×128)',
                      'KV Elems / Tok / Layer': '2,048 (8× reduction)',
                      'RoPE Compatibility': 'Standard per-KV-head RoPE',
                      'Inference Matrix Absorption': 'N/A (broadcast across G=8)',
                    },
                  },
                  {
                    label: 'Naive MLA + RoPE (Blocked!)',
                    status: 'fault',
                    summary: 'Applying RoPE directly to W^{UK} c_j^{KV} inserts R_{j−t} between W^{UQ T} and W^{UK}, blocking absorption!',
                    state: {
                      'Cached Tensors': 'Cannot absorb W^{UK}; forced to cache K, V',
                      'KV Elems / Tok / Layer': '16,384 (Absorption broken!)',
                      'RoPE Compatibility': 'Non-commutative: W^{UQ T} R_{j-t} W^{UK}',
                      'Inference Matrix Absorption': 'FAILED (depends on t − j)',
                    },
                  },
                  {
                    label: 'MLA + Decoupled RoPE (DeepSeek)',
                    status: 'ok',
                    summary: 'Split Q/K into absorbed content dims (d_h^C=128) and shared decoupled rotary dims (d_h^R=64).',
                    state: {
                      'Cached Tensors': 'c_t^{KV} (512) + k_t^R (64, shared)',
                      'KV Elems / Tok / Layer': '576 (28.4× vs MHA, 3.56× vs GQA-8)',
                      'RoPE Compatibility': 'Decoupled: (q_{t,h}^R)^T k_j^R',
                      'Inference Matrix Absorption': 'ACTIVE: W^{UK}, W^{UV} folded!',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Exact Decoupled MLA Attention Score Equation
                  </div>
                  <MathFormula
                    tex="s_{t,j}^{(h)} = \frac{1}{\sqrt{d_h^C + d_h^R}}\!\left[\left((W_h^{UK})^\top W_h^{UQ} \mathbf{c}_t^Q\right)^\top \mathbf{c}_j^{KV} + \left(\mathrm{RoPE}(W_h^{QR} \mathbf{c}_t^Q)\right)^\top \mathrm{RoPE}(W^{KR}\mathbf{h}_j)\right]"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before reading Section 6.2.1’s full complex-plane derivation of RoPE, pause on the callout above: the
                only property you need here is that <MathFormula tex="R_m" /> is a <MathFormula tex="2\times 2" />{' '}
                rotation matrix whose transpose cancels positions into a relative shift{' '}
                <MathFormula tex="R_t^\top R_j = R_{j-t}" />. Because a dense learned matrix{' '}
                <MathFormula tex="W_h^{UK}" /> mixes coordinates across different rotation planes, it cannot swap places
                with <MathFormula tex="R_{j-t}" />, so matrix absorption breaks if RoPE touches{' '}
                <MathFormula tex="\mathbf{c}_j^{KV}" />.
              </p>
              <p>
                Walk through the four rows of the <code>StateTrace</code>: MHA keeps 16,384 scalars, GQA-8 cuts to 2,048,
                and naive MLA with RoPE (red fault row) snaps right back to 16,384 because it must materialize keys!
                DeepSeek’s green solution splits each head into a position-free content channel (absorbed against{' '}
                <MathFormula tex="\mathbf{c}_j^{KV}" />, 512 scalars) plus a single shared 64-D rotary key{' '}
                <MathFormula tex="\mathbf{k}_j^R" /> (like MQA), yielding exactly{' '}
                <MathFormula tex="512 + 64 = 576" /> cached scalars per token per layer.
              </p>
            </>
          ),
        },
        {
          id: 'check-mla-absorption-rope',
          title: 'Diagnostic Check: MLA Matrix Absorption & Decoupled RoPE',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'MLA requires decoupled RoPE because a position-dependent rotation R_{n−m} between W^{UQ} and W^{UK} prevents pre-multiplying W^{UK} into the query projection.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements DeepSeek MLA with latent dimension d_c = 512, H_q = 64 heads, and d_h = 128, but accidentally applies RoPE directly to the up-projected key W_h^{UK} c_j^{KV} instead of a separate decoupled key k_j^R."
              prompt="What breaks during autoregressive decoding, and how many elements per token per layer does proper decoupled MLA (d_c = 512, d_h^R = 64) actually store in the KV cache?"
              options={[
                {
                  id: 'a',
                  label: 'W_h^{UQ T} R_{j−t} W_h^{UK} varies with relative offset (j−t), blocking absorption and forcing full K/V cache; decoupled MLA caches 576 elems/tok/layer',
                  detail: 'Correct: because R_{j−t} varies with every key position j, you cannot absorb W_h^{UK} into W_h^{UQ}; decoupling a 64D rotary key k_j^R yields 512 + 64 = 576 cached scalars.',
                },
                {
                  id: 'b',
                  label: 'RoPE commutes with learned projections W_h^{UK}, so absorption still holds, and decoupled MLA caches 64 × (512 + 64) = 36,864 elems/tok/layer',
                  detail: 'RoPE is a 2×2 block-diagonal rotation that does NOT commute with dense learned matrices W_h^{UK}, and c_t^{KV} + k_t^R are shared across all heads (576 total, not ×64).',
                },
                {
                  id: 'c',
                  label: 'Only value absorption W_h^{UV} breaks during decoding; decoupled MLA caches 512 elems/tok/layer since k_j^R is recomputed from c_j^{KV}',
                  detail: 'k_j^R is projected from hidden state h_j via W^{KR}, not from c_j^{KV}, and it is the key dot product (where RoPE sits) that blocks absorption.',
                },
                {
                  id: 'd',
                  label: 'Absorption remains intact across all keys, while decoupled MLA caches 1,024 elems (c_t^K + c_t^V) plus 64 × 64 = 4,096 rotary scalars/tok/layer',
                  detail: 'MLA compresses K and V jointly into a single 512D latent c_t^{KV} and uses a single shared 64D rotary key k_t^R across heads.',
                },
              ]}
              correctId="a"
              explanation="In (R_t W_h^{UQ} c_t^Q)ᵀ (R_j W_h^{UK} c_j^{KV}) = (c_t^Q)ᵀ (W_h^{UQ})ᵀ R_{j−t} W_h^{UK} c_j^{KV}, the rotation matrix R_{j−t} sits strictly between W_h^{UQ} and W_h^{UK} and changes for every cached position j, preventing offline/query-side absorption. Decoupling a shared 64D rotary key k_j^R restores static absorption on the 512D latent c_j^{KV}, giving 512 + 64 = 576 cached elements per token per layer."
            />
          ),
          notes: (
            <>
              <p>
                Keep that exact number—<MathFormula tex="512 + 64 = 576" /> elements/token/layer—in mind when tuning
                long-context serving budgets in Topic 6.2 and the interactive lab.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
