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
    causal_mask = torch.triu(torch.ones(T, T, dtype=torch.bool), diagonal=1)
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
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Recurrent networks compress an unbounded prefix <MathFormula tex="(x_1, \dots, x_t)" /> through a
                fixed-width vector <MathFormula tex="\mathbf{h}_t \in \mathbb{R}^d" />, creating a{' '}
                <MathFormula tex="O(T)" /> sequential bottleneck and exponential memory decay. Self-attention instead
                projects each token into a <strong>Query</strong> (<MathFormula tex="q_i" /> = what am I looking for?),{' '}
                <strong>Key</strong> (<MathFormula tex="k_j" /> = what do I advertise?), and <strong>Value</strong> (
                <MathFormula tex="v_j" /> = what payload do I transfer?).
              </p>
              <p>
                In the worked 3-token trace above (<MathFormula tex="d_k = 2" />), token 3 aligns twice as strongly
                with <MathFormula tex="k_3 = [1, 1]^\top" /> (<MathFormula tex="q_3^\top k_3 / \sqrt{2} = 1.414" />) as
                with <MathFormula tex="k_1, k_2" /> (<MathFormula tex="0.707" />), assigning{' '}
                <MathFormula tex="a_3 = 0.504" /> regardless of token distance.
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
                  <MathFormula tex="H(\mathbf{a}) \to 0" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what happens in <MathFormula tex="\mu\text{P}" /> (Chapter 3): when scaling model width{' '}
                <MathFormula tex="d_{\text{model}}" /> while holding head dimension <MathFormula tex="d_h" /> fixed,
                maximal-update parameterization actually recommends <MathFormula tex="1/d_h" /> attention scaling
                instead of <MathFormula tex="1/\sqrt{d_h}" /> if <MathFormula tex="W_Q, W_K" /> are trained in the
                feature-learning regime where query-key inner products correlate <MathFormula tex="\Theta(d_h)" /> rather
                than staying i.i.d. <MathFormula tex="\Theta(\sqrt{d_h})" />.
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
                    lines: [6, 7, 8],
                    tag: 'Reshape',
                    explanation:
                      'Reshapes (B, T, d_model) into (B, H, T, d_h) so each head attends over a d_h-dimensional subspace independently in parallel.',
                  },
                  {
                    title: 'Scaled Logits & Lower-Triangular Causal Mask',
                    lines: [11, 12, 13],
                    tag: 'Masking',
                    explanation:
                      'Computes QK^T / √d_h of shape (B, H, T, T) and fills future positions j > i with -∞ before softmax so token i cannot peek at future tokens.',
                  },
                  {
                    title: 'Softmax Weights & Value Aggregation',
                    lines: [16, 17],
                    tag: 'Routing',
                    explanation:
                      'Row-wise softmax produces convex combination weights (sum=1 per query), then multiplies by V to blend d_h-dimensional value vectors.',
                  },
                  {
                    title: 'Head Concatenation & Output Projection W_o',
                    lines: [20],
                    tag: 'Mix',
                    explanation:
                      'Concatenates all H heads back to (B, T, H·d_h) and mixes across head subspaces via W_o ∈ ℝ^{d_model × d_model}.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Pre-LN Decoder Residual Equations (Llama / Qwen / DeepSeek Standard)
                  </div>
                  <MathFormula
                    tex="\mathbf{h}'_l = \mathbf{h}_l + \mathrm{MHA}\!\left(\mathrm{RMSNorm}(\mathbf{h}_l)\right), \qquad \mathbf{h}_{l+1} = \mathbf{h}'_l + \mathrm{SwiGLU}\!\left(\mathrm{RMSNorm}(\mathbf{h}'_l)\right)"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Xiong et al. (ICML 2020) proved why <strong>Post-LN</strong> (<MathFormula tex="\mathrm{LN}(x + f(x))" />)
                requires learning-rate warmup: at initialization, Post-LN gradients near the output layer scale as{' '}
                <MathFormula tex="O(1)" /> while earlier layers shrink, creating severe instability without careful warmup.{' '}
                <strong>Pre-LN</strong> keeps a clean additive identity path from input embeddings to the final unembedding
                head, enabling stable training at 100+ layers.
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
                    <strong>QK-Norm</strong> (used in Gemma 2/3, OLMo 2, Qwen3) bounds{' '}
                    <MathFormula tex="\|\tilde{q}_i\|_2, \|\tilde{k}_j\|_2" /> independently of parameter scale, decoupling
                    attention sharpness from weight-norm drift; <strong>Softmax-1</strong> (<MathFormula tex="+1" /> in
                    the denominator) offers an explicit zero-dump slot to reduce attention sinks.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In production frontier runs (&gt;10B–100B+ parameters), <strong>QK-Norm</strong> is one of the highest-ROI
                stability interventions: without it, training at aggressive learning rates or BF16 precision often shows
                attention logit norms climbing past 50–100 before a loss spike. Applying per-head RMSNorm to{' '}
                <MathFormula tex="Q" /> and <MathFormula tex="K" /> right before RoPE bounds cosine-like alignment cleanly.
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
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                During autoregressive decoding of token <MathFormula tex="T+1" />, each attention layer computes a single
                query vector per head and must load every cached key and value vector from steps{' '}
                <MathFormula tex="1 \dots T" />. At <MathFormula tex="L = 64, H_q = 64, d_h = 128" />, standard MHA
                stores <MathFormula tex="2 \times 64 \times 128 = 16{,}384" /> scalars per token per layer — over{' '}
                <MathFormula tex="2.09\text{ MB}" /> per token in BF16 across the model, meaning a single{' '}
                <MathFormula tex="128\text{K}" /> context sequence consumes <MathFormula tex="268\text{ GB}" /> of KV
                state alone!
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
                  distributed serving, setting <MathFormula tex="H_{kv} \ge \text{TP}" /> avoids replicating KV heads across
                  tensor-parallel ranks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the capacity limitation of MQA and GQA: every query head inside a group must read the{' '}
                <em>identical</em> <MathFormula tex="d_h" />-dimensional key and value vector. Even with GQA-8, total KV
                rank per token is capped at <MathFormula tex="8 d_h" /> for keys and <MathFormula tex="8 d_h" /> for
                values, limiting head diversity compared to full MHA unless we instead compress via a shared{' '}
                <em>joint</em> low-rank subspace.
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
                  Unlike GQA—which forces <MathFormula tex="G" /> heads to share identical key/value vectors—MLA lets
                  every head <MathFormula tex="h \in \{1,\dots,H_q\}" /> project a distinct subspace via{' '}
                  <MathFormula tex="W_h^{UK}, W_h^{UV}" /> from the shared <MathFormula tex="512" />-D latent, achieving
                  stronger validation loss than full MHA while storing 96.5% fewer cache elements (DeepSeek-AI, 2024).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle algebraic requirement for step 3: <MathFormula tex="W_h^{UQ}" /> and{' '}
                <MathFormula tex="W_h^{UK}" /> can only be fused across <MathFormula tex="(\mathbf{q}_{t,h}^C)^\top \mathbf{k}_{j,h}^C" />{' '}
                when no position-dependent matrix sits between them! That exact observation leads directly to{' '}
                <strong>Decoupled RoPE</strong> on the next slide.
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
              <Callout kind="invariant" title="Forward Definition: What Is R_m? (Derived in Section 6.2.1)">
                Rotary Position Embeddings (RoPE) multiply 2D query/key sub-vectors at position <MathFormula tex="m" />{' '}
                by an orthogonal <MathFormula tex="2\times 2" /> block-diagonal rotation matrix{' '}
                <MathFormula tex="R_m" /> satisfying <MathFormula tex="R_t^\top R_j = R_{j-t}" />. Because{' '}
                <MathFormula tex="R_{j-t}" /> varies with relative offset <MathFormula tex="j - t" /> and does not
                commute with dense matrices <MathFormula tex="W_h^{UK}" />, it blocks static absorption into{' '}
                <MathFormula tex="W_h^{UQ}" />.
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
                Verify the arithmetic of <MathFormula tex="\text{MLA}" /> cache size: <MathFormula tex="\mathbf{c}_t^{KV}" />{' '}
                has dimension <MathFormula tex="d_c = 512" /> and is shared across all <MathFormula tex="H_q" /> heads;{' '}
                <MathFormula tex="\mathbf{k}_t^R = \mathrm{RoPE}(W^{KR}\mathbf{h}_t)" /> has dimension{' '}
                <MathFormula tex="d_h^R = 64" /> and is also shared across all heads (one rotary key vector per token per
                layer, like MQA). Total cached scalars per token per layer = <MathFormula tex="512 + 64 = 576" />!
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
