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

/* ------------------------------------------------------------------ */
/* SVG 16.1.1: Autoregressive vs Masked Discrete Diffusion            */
/* ------------------------------------------------------------------ */
function DiscreteMaskingVsArSvg() {
  const arSteps = [
    { t: 'step 1', tokens: ['A', 'M', 'M', 'M'] },
    { t: 'step 2', tokens: ['A', 'is', 'M', 'M'] },
    { t: 'step 3', tokens: ['A', 'is', 'parent', 'M'] },
    { t: 'step 4', tokens: ['A', 'is', 'parent', 'B'] },
  ];
  const diffSteps = [
    { t: 't = 1.0', tokens: ['M', 'M', 'M', 'M'] },
    { t: 't = 0.5', tokens: ['A', 'M', 'M', 'B'] },
    { t: 't = 0.0', tokens: ['A', 'is', 'parent', 'B'] },
  ];
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Autoregressive left-to-right decoding versus bidirectional parallel masked diffusion decoding"
    >
      <rect x="12" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="30" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Autoregressive LLM (Causal Mask, O(L) Serial Passes)
      </text>
      {arSteps.map((row, rIdx) => (
        <g key={row.t}>
          <text x="28" y={58 + rIdx * 34} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {row.t}
          </text>
          {row.tokens.map((tok, cIdx) => {
            const isMask = tok === 'M';
            return (
              <g key={cIdx}>
                <rect
                  x={92 + cIdx * 72}
                  y={42 + rIdx * 34}
                  width="64"
                  height="24"
                  rx="4"
                  fill={isMask ? 'var(--bg-subtle)' : 'var(--danger-soft)'}
                  stroke={isMask ? 'var(--border-strong)' : 'var(--danger-border)'}
                />
                <text
                  x={124 + cIdx * 72}
                  y={57 + rIdx * 34}
                  textAnchor="middle"
                  fontSize="7.6"
                  fontFamily="var(--font-mono)"
                  fill={isMask ? 'var(--text-muted)' : 'var(--text)'}
                >
                  {isMask ? '—' : tok}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="28" y="192" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 token/pass · cannot revise earlier tokens · reverse-curse asymmetric
      </text>

      <rect x="414" y="10" width="394" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="430" y="30" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Masked Diffusion dLLM (Bidirectional, Parallel Refinement)
      </text>
      {diffSteps.map((row, rIdx) => (
        <g key={row.t}>
          <text x="430" y={64 + rIdx * 42} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {row.t}
          </text>
          {row.tokens.map((tok, cIdx) => {
            const isMask = tok === 'M';
            return (
              <g key={cIdx}>
                <rect
                  x={496 + cIdx * 74}
                  y={46 + rIdx * 42}
                  width="66"
                  height="26"
                  rx="4"
                  fill={isMask ? 'var(--bg-subtle)' : 'var(--ok-soft)'}
                  stroke={isMask ? 'var(--border-strong)' : 'var(--ok-border)'}
                />
                <text
                  x={529 + cIdx * 74}
                  y={62 + rIdx * 42}
                  textAnchor="middle"
                  fontSize="7.6"
                  fontFamily="var(--font-mono)"
                  fill={isMask ? 'var(--text-muted)' : 'var(--ok)'}
                >
                  {isMask ? '[MASK]' : tok}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="430" y="192" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Multi-token unmasking · global bidirectional planning &amp; infilling
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 16.1.2: Hybrid Memory Spectrum                                 */
/* ------------------------------------------------------------------ */
function HybridMemorySpectrumSvg() {
  const tiers = [
    {
      x: 24,
      title: '1. Short-Term Attention',
      sub: 'Window / Periodic MLA',
      cost: 'O(W·d) exact KV recall',
      role: 'Precise local copy & induction',
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
      border: 'var(--accent-border)',
    },
    {
      x: 282,
      title: '2. Titans Neural Memory',
      sub: 'Test-Time MLP Updates',
      cost: 'O(1) per token (surprise ΔM)',
      role: 'Long-horizon non-linear compression',
      tone: 'var(--purple)',
      bg: 'var(--bg-subtle)',
      border: 'var(--purple-border)',
    },
    {
      x: 540,
      title: '3. Trainable Sparse NSA',
      sub: 'Compress + Top-k + Window',
      cost: 'O(L·k) block-sparse I/O',
      role: 'Exact needle lookup at 64K–1M+',
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
      border: 'var(--ok-border)',
    },
  ];
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three complementary sequence memory tiers: short-term sliding attention, Titans test-time MLP memory, and native sparse block selection"
    >
      <rect x="10" y="8" width="800" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="28" fontSize="9.6" fontWeight="700" fill="var(--text)">
        2025–2026 Memory Hierarchy: Separating Exact Recall, Compression &amp; Routing
      </text>
      {tiers.map((t) => (
        <g key={t.title}>
          <rect x={t.x} y="42" width="248" height="112" rx="8" fill={t.bg} stroke={t.border} />
          <text x={t.x + 14} y="64" fontSize="8.6" fontWeight="700" fill={t.tone}>
            {t.title}
          </text>
          <text x={t.x + 14} y="84" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
            {t.sub}
          </text>
          <text x={t.x + 14} y="106" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {t.cost}
          </text>
          <text x={t.x + 14} y="132" fontSize="7.6" fontFamily="var(--font-mono)" fill={t.tone}>
            {t.role}
          </text>
        </g>
      ))}
    </svg>
  );
}

const NSA_CODE = `def nsa_attention(q, k, v, block_size=64, top_k=16, win=512):
    B, H, T, D = q.shape
    H_kv = k.shape[1]; G = H // H_kv; scale = D ** -0.5

    # 1) Coarse-grained block compression (learned MLP phi over each block)
    k_cmp, v_cmp = compress_blocks(k, v, block_size)   # [B, H_kv, N_blk, D]
    q_grp = q.view(B, H_kv, G, T, D)
    scores = (q_grp @ k_cmp.unsqueeze(2).transpose(-1, -2)) * scale
    t_idx = torch.arange(T, device=q.device)[:, None]
    blk_end = (torch.arange(k_cmp.shape[2], device=q.device)[None, :] + 1) * block_size - 1
    causal_blk = blk_end <= t_idx                      # [T, N_blk]
    has_blk = causal_blk.any(-1, keepdim=True)         # [T, 1]
    scores = scores.masked_fill(~causal_blk, float('-inf'))
    scores = scores.masked_fill(~has_blk, 0.0)         # prevent all-(-inf) NaN grads
    p_cmp = softmax(scores, dim=-1) * has_blk          # [B, H_kv, G, T, N_blk]
    o_cmp = (p_cmp @ v_cmp.unsqueeze(2)).reshape(B, H, T, D)

    # 2) Fine-grained block selection driven by compressed attention scores
    # Sum across query-group dim G so all heads in a KV group share block loads
    block_scores = p_cmp.sum(dim=2)                    # [B, H_kv, T, N_blk]
    k_eff = min(top_k, k_cmp.shape[2])
    top_idx = topk(block_scores, k=k_eff, dim=-1).indices
    k_slc, v_slc = gather_kv_blocks(k, v, top_idx, block_size)
    o_slc = flash_sparse_attn(q, k_slc, v_slc, causal=True)

    # 3) Local sliding window + learned per-head gate fusion
    o_win = causal_window_attn(q, k, v, window_size=win)
    gates = sigmoid(gate_proj(q)).unsqueeze(-1)        # [B, H, T, 3, 1]
    g_cmp, g_slc, g_win = gates.unbind(-2)             # each [B, H, T, 1]
    return g_cmp * o_cmp + g_slc * o_slc + g_win * o_win`;

export const discreteDiffusionAndHybridMemoryTopic: Topic = {
  id: 'dl-16-1-dllms-hybrid-memory',
  number: '16.1',
  title: 'Discrete Diffusion LLMs, Hybrid Mamba–Titans & Sparse Residual Geometry',
  summary:
    'Escaping left-to-right autoregressive bottlenecks with D3PM, SEDD score entropy, Rao-Blackwellized MDLM, BD3-LM block diffusion, and 2025–2026 dLLMs (LLaDA, Dream, Mercury); followed by Hybrid SSM–Attention (Jamba/Zamba/Hymba), Titans surprise-driven test-time memory, trainable sparse attention (NSA/MoBA), and Manifold-Constrained Hyper-Connections (mHC).',
  status: 'ready',
  sections: [
    {
      id: 'dl-16-1-1-discrete-diffusion-llms',
      number: '16.1.1',
      title: 'Discrete & Masked Diffusion LLMs (D3PM, SEDD, MDLM, BD3-LM, LLaDA)',
      depth: 'sota',
      summary:
        'Why strict left-to-right autoregression hits reverse-curse and serial decode bottlenecks, continuous-time discrete diffusion via CTMC transition matrices and score entropy, Rao-Blackwellized MDLM loss, Block Diffusion (BD3-LM) KV caching, parallel unmasking pathologies, and 2025–2026 SOTA dLLMs.',
      prerequisites: ['Chapters 6 & 10 (Transformers & Continuous Diffusion / Flow Matching)'],
      terms: [
        'Discrete Diffusion LLM (dLLM)',
        'CTMC Transition Matrix',
        'Score Entropy (SEDD)',
        'Masked Diffusion (MDLM)',
        'Block Diffusion (BD3-LM)',
        'Confidence-Based Remasking',
        'Product-of-Marginals Error',
      ],
      slides: [
        {
          id: 'dllm-escaping-ar-bottlenecks',
          title: 'Escaping Left-to-Right Autoregression: Why Discrete Diffusion LLMs?',
          subtitle: 'Stage 1 · Reverse-curse asymmetry, O(L) serial ceilings, and global planning',
          tag: 'Intuition · Non-AR Generation',
          fragments: 1,
          takeaway:
            'Strict causal autoregression enforces one forward pass per emitted token and cannot revise earlier commitments; masked discrete diffusion decodes tokens in parallel across bidirectional context and resolves global constraints.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DiscreteMaskingVsArSvg />
              <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                <strong>dLLM</strong> (<em>Discrete Diffusion Large Language Model</em>): replaces continuous Gaussian noise
                with discrete <code>[MASK]</code> corruption over a finite vocabulary <MathFormula tex="\mathcal{V}" />.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Serial Decoding Ceiling
                    </div>
                    <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.45 }}>
                      Emitting <MathFormula tex="L" /> tokens takes <MathFormula tex="L" /> full memory-bandwidth-bound
                      forward passes. Speculative decoding helps only on predictable drafts.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The Reversal Curse
                    </div>
                    <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.45 }}>
                      Causal training on &quot;A is B&apos;s parent&quot; fails to generalize to &quot;B is A&apos;s
                      child&quot;. Bidirectional denoising sees both directions natively.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Global Infilling &amp; Planning
                    </div>
                    <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.45 }}>
                      Code AST (abstract syntax tree) infilling, JSON schemas, and constraint puzzles (Sudoku) require
                      conditioning middle tokens on both prefix and suffix constraints.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels in the diagram above. On the left, a standard autoregressive (AR) model uses a
                strict causal mask: to emit four tokens, it must run four sequential forward passes, locking in each
                word permanently before seeing what comes next. On the right, a masked diffusion{' '}
                <strong>dLLM</strong> (Discrete Diffusion Large Language Model) starts from an all-<code>[MASK]</code>{' '}
                canvas at noise time <MathFormula tex="t=1.0" /> and unmasks multiple tokens in parallel using full
                bidirectional attention—first committing outer anchors (&quot;A&quot; and &quot;B&quot;) at{' '}
                <MathFormula tex="t=0.5" />, then filling &quot;is parent&quot; at <MathFormula tex="t=0.0" />.
              </p>
              <p>
                Why move away from continuous Gaussian diffusion (Chapter 10)? Because text lives in a finite discrete
                vocabulary <MathFormula tex="\mathcal{V}" />; adding Gaussian noise to one-hot vectors pulls them off
                the probability simplex. Discrete diffusion corrupts tokens directly via Markov jumps between discrete
                states. Reveal the three cards below to see the exact AR bottlenecks this unlocks: serial decode
                latency, the reversal curse, and bidirectional infilling or planning.
              </p>
            </>
          ),
        },
        {
          id: 'ctmc-sedd-mdlm-derivation',
          title: 'Formal Theory: D3PM Transition Matrices, SEDD Score Entropy & MDLM',
          subtitle: 'Stage 2 · From discrete Markov corruption to a time-free Rao-Blackwellized cross-entropy',
          tag: 'Derivation · Discrete Diffusion',
          fragments: 1,
          takeaway:
            'By choosing an absorbing [MASK] state and applying Rao-Blackwellization over unmasked tokens, MDLM collapses continuous-time CTMC likelihood training into a weighted masked-language-modeling cross-entropy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="From Continuous-Time Markov Chain (CTMC) Forward Corruption to MDLM’s Exact ELBO"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'D3PM (Discrete Denoising Diffusion Probabilistic Models) Absorbing-State Marginal (Austin et al., 2021)',
                    tex: 'q(x_t \\mid x_0) = \\alpha_t\\,\\delta_{x_t, x_0} + (1 - \\alpha_t)\\,\\delta_{x_t, m}, \\quad \\alpha_0 = 1,\\; \\alpha_1 = 0',
                    note: 'Each token independently survives unchanged with probability α_t or jumps irreversibly to the absorbing [MASK] token m under a Continuous-Time Markov Chain (CTMC: a stochastic process evolving continuously over discrete token states).',
                  },
                  {
                    label: 'SEDD (Score Entropy Discrete Diffusion) Concrete Score Ratio (Lou, Meng & Ermon, ICML 2024)',
                    tex: 's_\\theta(x_t, t)_y \\approx \\frac{p_t(y)}{p_t(x_t)}, \\qquad \\mathcal{L}_{\\text{SE}} = \\sum_{y \\neq x_t} w_{xy}\\Big(s_\\theta - \\frac{p_t(y)}{p_t(x_t)}\\log s_\\theta + K\\Big)',
                    note: 'Because ∇_x log p(x) is undefined on discrete sets, SEDD estimates probability ratios p_t(y)/p_t(x_t) via a non-negative Bregman-divergence Score Entropy loss (K makes the minimum equal 0).',
                  },
                  {
                    label: 'MDLM (Masked Diffusion Language Model) SUBS Parameterization (Sahoo et al., NeurIPS 2024)',
                    tex: 'p_\\theta(x_0^i \\mid x_t) = \\begin{cases} \\delta_{x_0^i, x_t^i} & x_t^i \\neq m \\\\ \\mathrm{softmax}(f_\\theta(x_t)^i)_{[\\neq m]} & x_t^i = m \\end{cases}',
                    note: 'SUBS (substitution-based parameterization) carries unmasked tokens over verbatim and pins the [MASK] logit to −∞, ensuring clean tokens never re-corrupt in the reverse posterior.',
                  },
                  {
                    label: 'Rao-Blackwellized Continuous-Time NELBO (Negative Evidence Lower Bound)',
                    tex: '\\mathcal{L}_{\\text{MDLM}} = \\mathbb{E}_{t \\sim \\mathcal{U}(0,1),\\, x_t \\sim q_t}\\!\\left[ \\frac{\\alpha_t\'}{1 - \\alpha_t} \\sum_{i:\\, x_t^i = m} -\\log p_\\theta(x_0^i \\mid x_t) \\right]',
                    note: 'Rao-Blackwellization analytically integrates out known reverse-transition randomness to lower gradient variance, collapsing training to a weighted BERT-style cross-entropy over masked positions only.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why MDLM Needs No Time Embedding t">
                  Because the forward posterior <MathFormula tex="q(x_s \mid x_t, x_0)" /> only copies unmasked tokens or
                  samples from <MathFormula tex="x_0" /> with ratio <MathFormula tex="(\alpha_s - \alpha_t)/(1 - \alpha_t)" />,
                  the optimal denoiser <MathFormula tex="p_\theta(x_0 \mid x_t)" /> depends purely on the fraction of{' '}
                  <code>[MASK]</code> tokens already visible in <MathFormula tex="x_t" /> — eliminating explicit time-step
                  conditioning!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through this derivation slowly—each line removes one layer of friction between continuous diffusion
                and standard language model training. In step 1, <strong>D3PM</strong> defines an absorbing-state
                Continuous-Time Markov Chain (CTMC) where each token either survives unchanged with probability{' '}
                <MathFormula tex="\alpha_t" /> or jumps irreversibly into <code>[MASK]</code>.
              </p>
              <p>
                In step 2, <strong>SEDD</strong> solves the missing-gradient problem: because you cannot differentiate{' '}
                <MathFormula tex="\log p(x)" /> with respect to discrete token IDs, it learns the probability ratio{' '}
                <MathFormula tex="p_t(y)/p_t(x_t)" /> using a Bregman score-entropy loss. In steps 3 and 4,{' '}
                <strong>MDLM</strong> notices that under absorbing masking, unmasked tokens never need re-predicting
                (SUBS parameterization), and analytically averaging out the reverse jump (Rao-Blackwellization) collapses
                the continuous-time NELBO into a weighted masked cross-entropy over only the masked slots. Finally,
                reveal the invariant callout to see why explicit time embedding <MathFormula tex="t" /> disappears.
              </p>
            </>
          ),
          references: [
            {
              label: 'Structured Denoising Diffusion Models in Discrete State-Spaces (D3PM)',
              authors: 'Austin et al.',
              venue: 'NeurIPS',
              year: 2021,
            },
            {
              label: 'Discrete Diffusion Modeling by Estimating the Ratios of the Data Distribution (SEDD)',
              authors: 'Lou, Meng & Ermon',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'Simple and Effective Masked Diffusion Language Models (MDLM)',
              authors: 'Sahoo et al.',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: 'block-diffusion-bd3lm-trace',
          title: 'Core Mechanism: Block Diffusion (BD3-LM) & Confidence-Based Remasking',
          subtitle: 'Stage 3 · Restoring KV caching and arbitrary length while keeping parallel intra-block decoding',
          tag: 'Mechanism · Hybrid AR–Diffusion',
          fragments: 1,
          takeaway:
            'BD3-LM generates blocks autoregressively so past clean blocks stay KV-cached and generation length is unbounded, while running bidirectional masked diffusion with confidence-based remasking inside the active block.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="BD3-LM (Block Diffusion) Trace · Block 2 of size B′ = 4, conditioned on KV-cached Block 1 = 'def add(a,'"
                columns={['Slot / Cache', 'State Value', 'Transition']}
                steps={[
                  {
                    label: 'Init Block 2',
                    status: 'normal',
                    summary: 'Block 1 KV cache is frozen; Block 2 initializes all 4 positions to [MASK] with bidirectional intra-block attention.',
                    state: {
                      'Block 1 KV': 'CACHED ("def add(a,")',
                      'Slot 0..3': '[M, M, M, M]',
                      'Confidence': '[0.00, 0.00, 0.00, 0.00]',
                      'NFE / Action': '0 passes · init block',
                    },
                  },
                  {
                    label: 'Step 1 (Unmask top-2)',
                    status: 'normal',
                    summary: 'Single forward pass predicts all 4 marginals; remasking keeps low-confidence slots as [MASK] while confident anchors commit.',
                    state: {
                      'Block 1 KV': 'REUSED (zero recompute)',
                      'Slot 0..3': '[" b):", M, M, "b"]',
                      'Confidence': '[0.96, 0.41, 0.38, 0.91]',
                      'NFE / Action': '1 pass · commit slots 0, 3',
                    },
                  },
                  {
                    label: 'Step 2 (Refine)',
                    status: 'ok',
                    summary: 'Conditioned on " b):" and "b", slot 1 ("\\n    return a +") and slot 2 (" ") resolve coherently.',
                    state: {
                      'Block 1 KV': 'REUSED (zero recompute)',
                      'Slot 0..3': '[" b):", "\\n  return", " a +", " b"]',
                      'Confidence': '[0.99, 0.94, 0.97, 0.99]',
                      'NFE / Action': '2 passes total (2× AR speed) · commit block KV',
                    },
                  },
                ]}
              />
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong>Glossary:</strong> <strong>Remasking</strong> leaves uncertain tokens as <code>[MASK]</code>{' '}
                (or re-masks low-confidence guesses) so they are re-predicted once anchor tokens settle.{' '}
                <strong>NFE</strong> = <em>Number of Function Evaluations</em> (total Transformer forward passes).{' '}
                <strong>PPL</strong> = <em>perplexity</em> (lower is better).
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Clipped Noise Schedules Matter for BD3-LM (Arriola et al., ICLR 2025 Oral)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Training block diffusion with naive <MathFormula tex="t \sim \mathcal{U}(0,1)" /> causes huge
                    gradient variance at near-0 or near-1 masking rates inside short blocks (<MathFormula tex="B'=4..16" />).
                    Clipped noise schedules <MathFormula tex="(1 - \alpha_t) \in [\beta, \omega]" /> ensure every training
                    sample contains informative partial masks, cutting ELBO variance and setting SOTA diffusion PPL.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Full-sequence dLLMs hit two practical serving walls: you must pre-allocate a fixed output length{' '}
                <MathFormula tex="L" />, and bidirectional attention invalidates every key and value whenever any token
                changes, killing KV-cache reuse. <strong>BD3-LM</strong> (Block Diffusion) fixes both by factorizing
                generation into causal blocks <MathFormula tex="p(x) = \prod_k p(x^{B_k} \mid x^{< B_k})" />.
              </p>
              <p>
                Walk through the <code>StateTrace</code> row by row. At <em>Init Block 2</em>, Block 1&apos;s KV cache
                stays frozen while all four slots of Block 2 start masked. In <em>Step 1</em>, one forward pass (1 NFE)
                scores all four positions; <strong>confidence-based remasking</strong> commits only the two confident
                anchors (<code>0.96</code> and <code>0.91</code>) and keeps the uncertain middle slots masked. In{' '}
                <em>Step 2</em>, those anchors collapse the uncertainty of slots 1 and 2, finishing a 4-token block in
                just 2 passes—twice AR speed—before freezing Block 2 into the KV cache.
              </p>
            </>
          ),
          references: [
            {
              label: 'Block Diffusion: Interpolating Between Autoregressive and Diffusion Language Models',
              authors: 'Arriola, Gokaslan, Chiu, Yang, Qi, Han, Sahoo & Kuleshov',
              venue: 'ICLR (Oral)',
              year: 2025,
            },
          ],
        },
        {
          id: 'dllm-tradeoffs-and-pathologies',
          title: 'Deep Trade-Offs: Product-of-Marginals Error & Parallel Decoding Cliffs',
          subtitle: 'Stage 4 · Why 1-step full unmasking breaks multi-token correlations',
          tag: 'Trade-Offs · Failure Modes',
          fragments: 1,
          takeaway:
            'Parallel unmasking assumes conditional independence across simultaneously decoded positions: unmasking correlated slots in one step samples from the product of marginals rather than the joint distribution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Factorization Error Under Simultaneous Unmasking
                </div>
                <MathFormula
                  tex="D_{\mathrm{KL}}\!\left(p(x^i, x^j \mid x_t) \;\Big\|\; p_\theta(x^i \mid x_t)\,p_\theta(x^j \mid x_t)\right) = I(X^i; X^j \mid x_t) > 0"
                  display
                />
                <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                  <strong>Product-of-marginals error</strong> happens when coupled slots unmask independently in one
                  step—its exact KL penalty equals the <em>conditional mutual information</em>{' '}
                  <MathFormula tex="I(X^i; X^j \mid x_t)" /> (how tightly knowing token <MathFormula tex="i" />{' '}
                  constrains token <MathFormula tex="j" />). Suppose a prompt reads{' '}
                  <code>&quot;Capital of [MASK₁] [MASK₂] is...&quot;</code> with 0.5 mass on{' '}
                  <code>(&quot;New&quot;, &quot;York&quot;)</code> and 0.5 on{' '}
                  <code>(&quot;Los&quot;, &quot;Angeles&quot;)</code>. Independent marginal sampling outputs{' '}
                  <code>&quot;New Angeles&quot;</code> and <code>&quot;Los York&quot;</code> 50% of the time!
                </p>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Failure Modes When Tuning dLLM Inference Steps">
                  (1) <strong>Too few steps (NFE ≪ L/2):</strong> Conditional mutual information{' '}
                  <MathFormula tex="I(X^i; X^j \mid x_t)" /> explodes, causing semantic blending and syntax collisions.{' '}
                  (2) <strong>Entropy-based vs. confidence-based unmasking:</strong> Unmasking the highest-margin
                  confident token first (e.g., <code>&quot;New&quot;</code>) collapses the partner&apos;s distribution
                  on the very next step, resolving the correlation without needing <MathFormula tex="T=L" /> steps.{' '}
                  (3) <strong>Fixed-length padding waste:</strong> Full-sequence dLLMs waste compute on trailing{' '}
                  <code>[EOS]</code> tokens unless wrapped in block diffusion or adaptive length prediction.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the KL equation at the top of the slide—it is one of the cleanest laws in non-autoregressive
                generation. When a dLLM unmasks two positions <MathFormula tex="i" /> and <MathFormula tex="j" />{' '}
                simultaneously, it samples each independently from its marginal prediction rather than from the true
                joint distribution. The exact divergence you pay for that shortcut is the conditional mutual information{' '}
                <MathFormula tex="I(X^i; X^j \mid x_t)" />.
              </p>
              <p>
                Look at the city-name example to make this visceral: both <code>&quot;New&quot;</code> and{' '}
                <code>&quot;Los&quot;</code> look 50% plausible alone, so independent sampling mixes them into{' '}
                <code>&quot;New Angeles&quot;</code> half the time. For a larger set <MathFormula tex="S" /> of tokens
                unmasked together, the error grows to the total correlation{' '}
                <MathFormula tex="\sum_{i \in S} H(X^i \mid x_t) - H(X^S \mid x_t)" />. Reveal the pitfall callout to see
                why confidence-ordered unmasking breaks that coupling cleanly in far fewer than{' '}
                <MathFormula tex="L" /> steps.
              </p>
            </>
          ),
        },
        {
          id: 'sota-dllm-llada-dream-mercury',
          title: '2025–2026 SOTA dLLMs: LLaDA 8B, Dream 7B & Mercury',
          subtitle: 'Stage 5 · Scaling discrete diffusion from GPT-2 baselines to competitive 7B–8B+ and commercial speed',
          tag: 'SOTA · 2025–2026 dLLMs',
          fragments: 1,
          takeaway:
            'LLaDA (8B from scratch), Dream 7B (AR-initialized + CART noise rescheduling), and Inception Labs’ Mercury prove masked diffusion matches AR baselines on math/code while unlocking >1,000 tok/s parallel throughput and reversal-curse immunity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="2025 Discrete Diffusion Landscape: Capabilities & Decoding Throughput Profile"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'LLaDA 8B (Nie et al., 2025)',
                    sublabel: 'Large Language Diffusion Model · 2.3T tokens from scratch + SFT · beats GPT-4o on reverse poem test',
                    value: 78,
                    displayValue: 'Competitive w/ LLaMA-3 8B',
                    tone: 'accent',
                  },
                  {
                    label: 'Dream 7B (Ye et al., 2025)',
                    sublabel: 'AR-initialized · CART (Context-Adaptive Token-level Noise Rescheduling) · top Sudoku/planning',
                    value: 84,
                    displayValue: 'Matches Qwen2.5 7B + planning',
                    tone: 'purple',
                  },
                  {
                    label: 'BD3-LM (Arriola et al., ICLR 2025)',
                    sublabel: 'Block Diffusion (block AR + intra-block masked diffusion) · KV cache + arbitrary length',
                    value: 81,
                    displayValue: 'SOTA diffusion PPL + KV reuse',
                    tone: 'teal',
                  },
                  {
                    label: 'Mercury (Inception Labs, 2025)',
                    sublabel: 'Commercial coarse-to-fine dLLM · H100 parallel refinement',
                    value: 96,
                    displayValue: '1,000+ tok/s (~10× AR speed)',
                    tone: 'ok',
                  },
                ]}
                footnote="Relative bars summarize reported positioning across arXiv:2502.09992 (LLaDA), Dream 7B (2025), ICLR 2025 BD3-LM, and Inception Labs Mercury (2025). SFT = Supervised Fine-Tuning."
              />
              <Fragment index={1}>
                <Callout kind="research" title="AR-Initialization vs. From-Scratch Training">
                  <strong>LLaDA 8B</strong> trained 8B parameters from scratch using pure masked diffusion pretraining
                  and supervised fine-tuning (SFT), proving discrete diffusion has healthy scaling laws.{' '}
                  <strong>Dream 7B</strong> showed an orthogonal engineering shortcut: initializing weights from a strong
                  pretrained AR Transformer and adapting it via Context-Adaptive Token-level Noise Rescheduling (CART)
                  recovers diffusion planning much more cheaply.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the chart as a progression of proof points rather than a single leaderboard. <strong>LLaDA 8B</strong>{' '}
                (Large Language Diffusion Models) proved that pure masked diffusion scales smoothly from scratch over
                2.3T tokens to match LLaMA-3 8B on general benchmarks while defeating causal models on reversal tasks.{' '}
                <strong>Dream 7B</strong> showed you do not even have to pay the from-scratch pretraining bill: you can
                initialize from a strong AR checkpoint and adapt with CART token-level noise rescheduling.
              </p>
              <p>
                Meanwhile, <strong>BD3-LM</strong> brought back KV caching and variable generation lengths, and{' '}
                <strong>Mercury</strong> demonstrated the commercial payoff—saturating H100 tensor cores with parallel
                refinement to exceed 1,000 tokens/second instead of stalling on HBM bandwidth at batch size 1. Reveal
                the research callout to compare from-scratch pretraining against AR initialization.
              </p>
            </>
          ),
          references: [
            {
              label: 'Large Language Diffusion Models (LLaDA)',
              authors: 'Nie et al.',
              venue: 'arXiv:2502.09992',
              year: 2025,
            },
            {
              label: 'Dream 7B: Diffusion Large Language Models',
              authors: 'Ye et al.',
              venue: 'HKU & Huawei Noah’s Ark Lab',
              year: 2025,
            },
            {
              label: 'Mercury: Ultra-Fast Language Models Based on Diffusion',
              authors: 'Inception Labs',
              venue: 'arXiv / Technical Report',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-dllm-kv-and-marginals',
          title: 'Diagnostic Check: Block Diffusion & Parallel Unmasking Errors',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 16.1.1',
          fragments: 0,
          takeaway:
            'Pure bidirectional dLLMs lose KV caching and risk product-of-marginals errors when unmasking coupled tokens simultaneously; BD3-LM restores KV caching across blocks while confidence-ordered remasking resolves coupled pairs.',
          visual: (
            <CheckQuestion
              scenario="You deploy a pure full-sequence masked diffusion LLM (B′ = L) with aggressive 2-step unmasking on structured JSON/entity generation. Latency is fast, but you observe hybrid entity hallucinations ('San York') and 0% KV-cache reuse across turns."
              prompt="Which diagnosis and architectural fix correctly address both failures?"
              options={[
                {
                  id: 'a',
                  label: 'Expand the vocabulary size and replace absorbing [MASK] corruption with continuous Gaussian noise on token embeddings',
                  detail: 'Gaussian noise on embeddings does not solve KV invalidation or joint correlation errors.',
                },
                {
                  id: 'b',
                  label: 'Adopt Block Diffusion (BD3-LM) for cross-block KV caching and run multi-step confidence-ordered unmasking per block',
                  detail: 'Correct: causal cross-block attention preserves KV cache for prior turns/blocks, while confidence-ordered steps let coupled tokens condition on committed partners.',
                },
                {
                  id: 'c',
                  label: 'Remove causal and block attention masks across all turns so every denoising pass recomputes the full prompt history',
                  detail: 'Recomputing the whole prompt worsens KV reuse and leaves simultaneous unmasking errors unchanged.',
                },
                {
                  id: 'd',
                  label: 'Replace output softmax normalization with independent sigmoid gates so token probabilities need not sum to one',
                  detail: 'Logit normalization does not eliminate conditional mutual information I(X^i; X^j | x_t).',
                },
              ]}
              correctId="b"
              explanation="Full-sequence bidirectional dLLMs recompute every key/value at every denoising step and suffer product-of-marginals errors I(X^i; X^j | x_t) when correlated slots unmask together. BD3-LM caches clean past blocks via block-causal attention, and confidence-ordered iterative refinement within each block commits anchor tokens first."
            />
          ),
          notes: (
            <>
              <p>
                Combine the two mechanisms you just studied: what happens to the KV cache when attention is bidirectional
                across the entire sequence, and what happens to coupled entity pairs when too many slots unmask at once?
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-16-1-2-hybrid-ssm-titans-nsa-mhc',
      number: '16.1.2',
      title: 'Hybrid SSM–Attention, Titans Test-Time Memory, NSA/MoBA & mHC',
      depth: 'sota',
      summary:
        'Combining O(1) linear recurrence with periodic exact recall (Jamba, Zamba, Hymba), Titans surprise-driven test-time MLP memory, natively trainable block-sparse attention (DeepSeek NSA & Moonshot MoBA), and Manifold-Constrained Hyper-Connections (mHC) restoring residual identity stability.',
      prerequisites: ['Chapters 5 & 6 (Mamba-2 SSD, TTT, GQA/MLA, Residual Stability)'],
      terms: [
        'Hybrid SSM–Attention',
        'Titans Neural Long-Term Memory',
        'Surprise-Driven Gradient Update',
        'Hymba Meta-Tokens',
        'Native Sparse Attention (NSA)',
        'Mixture of Block Attention (MoBA)',
        'Manifold-Constrained Hyper-Connections (mHC)',
        'Birkhoff Polytope',
      ],
      slides: [
        {
          id: 'hybrid-ssm-titans-intuition',
          title: 'The Long-Context Memory Trilemma: Recall vs. Compression vs. Bandwidth',
          subtitle: 'Stage 1 · Why neither pure SSMs nor dense O(L²) attention suffice alone',
          tag: 'Intuition · Memory Hierarchy',
          fragments: 1,
          takeaway:
            'Linear SSMs compress history into O(1) state but drop exact distant needles; dense attention keeps every KV pair at O(L·d) memory cost. 2025–2026 architectures combine fast parametric memory, periodic/local attention, and trainable sparse selection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <HybridMemorySpectrumSvg />
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                <strong>SSM</strong> = <em>State Space Model</em> (e.g., Mamba-2) · <strong>MLA</strong> ={' '}
                <em>Multi-Head Latent Attention</em> · <strong>NSA</strong> = <em>Native Sparse Attention</em> ·{' '}
                <strong>HBM</strong> = <em>High-Bandwidth Memory</em>.
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Recalling Chapter 5 & Chapter 6 Limits">
                  From Chapter 5, any fixed-size recurrent state <MathFormula tex="h_t \in \mathbb{R}^{N \times d}" /> faces
                  a pigeonhole capacity ceiling on arbitrary associative key-value recall. From Chapter 6, full causal
                  attention solves associative recall exactly via KV lookup, but scales quadratically in prefill FLOPs
                  and linearly in decode HBM bandwidth.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three-column memory hierarchy from left to right as a division of labor modeled on human
                cognition. Box 1 (<em>Short-Term Attention</em>) uses a sliding window or periodic compressed MLA layers
                for exact local copying and induction heads at <MathFormula tex="O(W \cdot d)" /> cost. Box 2 (
                <em>Titans Neural Memory</em>) compresses long-range history into a deep MLP updated online at{' '}
                <MathFormula tex="O(1)" /> per token whenever a surprising fact arrives.
              </p>
              <p>
                Box 3 (<em>Trainable Sparse NSA</em>) bridges the gap at 64K–1M+ tokens by learning to fetch only the
                top-<MathFormula tex="k" /> contiguous KV blocks instead of scanning everything. Reveal the invariant
                callout below to connect these three tiers back to the pigeonhole ceiling of fixed-size SSM states
                (Chapter 5) and the quadratic/bandwidth wall of dense attention (Chapter 6).
              </p>
            </>
          ),
        },
        {
          id: 'titans-surprise-memory-derivation',
          title: 'Titans: Learning to Memorize at Test Time via Surprise Gradients',
          subtitle: 'Stage 2/3 · Deep MLP memory updated online with momentum and adaptive forgetting',
          tag: 'Derivation · Titans (2025)',
          fragments: 1,
          takeaway:
            'Titans treats long-term memory as a deep MLP M_t whose weights update at inference time using the gradient of an associative key-value loss (surprise), smoothed by momentum S_t and gated weight decay α_t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Titans Surprise-Driven Test-Time Weight Update (Behrouz, Zhong & Mirrokni, 2024/2025)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Associative Key-Value Memory Loss at Token t',
                    tex: '\\ell(\\mathcal{M}_{t-1}; x_t) = \\big\\|\\mathcal{M}_{t-1}(k_t) - v_t\\big\\|_2^2, \\qquad k_t = x_t W_K,\\; v_t = x_t W_V',
                    note: 'Rather than appending KV pairs, Titans trains a multi-layer perceptron M_t at test time to map keys k_t to values v_t.',
                  },
                  {
                    label: 'Surprise Metric & Momentum Accumulation',
                    tex: 'S_t = \\eta_t S_{t-1} - \\theta_t \\nabla_{\\mathcal{M}}\\ell(\\mathcal{M}_{t-1}; x_t)',
                    note: 'Unexpected tokens yield large ||∇ℓ|| (high surprise), writing strongly into M; momentum η_t retains surprising context across immediately following tokens.',
                  },
                  {
                    label: 'Adaptive Forgetting Gate (Weight Decay)',
                    tex: '\\mathcal{M}_t = (1 - \\alpha_t)\\,\\mathcal{M}_{t-1} + S_t, \\qquad \\alpha_t \\in [0, 1]',
                    note: 'When memory capacity saturates over 2M+ tokens, data-dependent α_t softly decays stale representations while keeping high-surprise facts.',
                  },
                  {
                    label: 'Three Integration Topologies: MAC, MAG, MAL',
                    tex: '\\text{MAC: } \\mathrm{Attn}([p \\;\\Vert\\; \\mathcal{M}_{t-1}(q_t) \\;\\Vert\\; x_{\\text{win}}]), \\quad \\text{MAG: } y = \\mathrm{Attn}(x) \\odot \\sigma(\\mathcal{M}(x))',
                    note: 'MAC (Memory as Context) prepends persistent tokens p and retrieved memory as context for attention; MAG (Memory as Gate) gates short-term attention with memory; MAL (Memory as Layer) stacks memory sequentially before attention.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Parallelizable Chunk Training via Matmul">
                  Like TTT-Linear (<em>Test-Time Training</em>, Chapter 5), Titans partitions sequences into chunks of
                  size <MathFormula tex="b" /> so test-time gradient steps inside a chunk reduce to batched matrix
                  multiplications on Tensor Cores, scaling to <strong>&gt;2M token</strong> needle-in-a-haystack and
                  BABILong (multi-hop long-context benchmark) contexts.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four equations of <strong>Titans</strong> as a miniature online optimizer running inside
                a single forward pass. In step 1, instead of appending key-value pairs into an ever-growing cache, the
                model maintains a deep multi-layer perceptron (MLP) <MathFormula tex="\mathcal{M}_{t-1}" /> and measures
                how poorly it predicts the current value <MathFormula tex="v_t" /> from key <MathFormula tex="k_t" />.
              </p>
              <p>
                In step 2, the <strong>surprise gradient</strong> <MathFormula tex="\nabla_{\mathcal{M}}\ell" />{' '}
                drives the write: predictable tokens produce tiny gradients and barely move the weights, whereas an
                unexpected fact yields a large gradient spike carried forward by momentum{' '}
                <MathFormula tex="S_t" />. Step 3 adds an adaptive forgetting gate <MathFormula tex="(1 - \alpha_t)" />{' '}
                so stale facts decay gracefully over 2M+ tokens. Step 4 compares the three wiring topologies (MAC, MAG,
                MAL), and the callout explains why chunking turns those inner gradient updates into fast Tensor Core
                matrix multiplies.
              </p>
            </>
          ),
          references: [
            {
              label: 'Titans: Learning to Memorize at Test Time',
              authors: 'Behrouz, Zhong & Mirrokni',
              venue: 'arXiv:2501.00663 (NeurIPS)',
              year: 2025,
            },
          ],
        },
        {
          id: 'hybrid-jamba-zamba-hymba',
          title: 'Hybrid SSM–Attention Architectures: Jamba, Zamba & Hymba',
          subtitle: 'Stage 3 · Layer interleaving vs. weight-shared attention vs. parallel hybrid heads',
          tag: 'Architecture · Hybrid Backbones',
          fragments: 1,
          takeaway:
            'Jamba interleaves Transformer and Mamba layers (1:7), Zamba shares a single periodic attention block across depth, and Hymba runs Attention and SSM heads in parallel inside the same layer with learnable meta-tokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Jamba (AI21, 2024)
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.48 }}>
                    <strong>Sequential Interleaving (1:7):</strong> 1 Attention layer per 7 Mamba layers, paired with
                    MoE (Mixture-of-Experts) FFNs. Shrinks KV cache ~8× at 256K context while keeping exact in-context
                    recall.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Zamba (Zyphra, 2024)
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.48 }}>
                    <strong>Shared Attention Block:</strong> Pure Mamba backbone with a single <em>weight-tied</em>{' '}
                    global attention block applied periodically every 6 layers, minimizing attention parameter cost.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Hymba (NVIDIA, ICLR 2025)
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.48 }}>
                    <strong>Parallel Hybrid Heads + Meta-Tokens:</strong> Attention heads (snapshot recall) &amp; Mamba
                    heads (context summary) run <em>in parallel</em> inside every layer, anchored by prepended learnable
                    meta-tokens.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Why Hymba Prepends Learnable Meta-Tokens">
                  In Chapter 12 we saw <strong>attention sinks</strong> (early tokens that absorb surplus softmax
                  probability mass when no content token matches). Hymba turns this into a feature: prepending{' '}
                  <MathFormula tex="M" /> learnable meta-tokens stores compressed domain priors and offloads sink mass
                  from content tokens, enabling cross-layer sliding-window attention without losing global grounding.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the three cards as an evolution in how tightly Attention and SSMs are fused.{' '}
                <strong>Jamba</strong> mixes them <em>across depth</em> (1 Attention layer for every 7 Mamba layers),
                slashing KV-cache memory by roughly 8× at 256K tokens. <strong>Zamba</strong> trims parameter overhead
                further by reusing a single <em>weight-tied</em> global attention block every 6 Mamba layers.
              </p>
              <p>
                <strong>Hymba</strong> goes one step deeper by fusing them <em>inside the same layer</em>: parallel
                Attention heads handle exact snapshot recall right alongside Mamba heads that maintain an{' '}
                <MathFormula tex="O(1)" /> running summary. In purely sequential hybrids, an early SSM layer can drop
                fine-grained token details before the next Attention layer ever sees them; parallel heads prevent that
                bottleneck. Reveal the callout to see how learnable meta-tokens double as domain memory and clean
                attention sinks.
              </p>
            </>
          ),
          references: [
            {
              label: 'Jamba: A Hybrid Transformer-Mamba Language Model',
              authors: 'Lieber et al. (AI21 Labs)',
              venue: 'arXiv:2403.19887',
              year: 2024,
            },
            {
              label: 'Zamba: A Compact 7B SSM Hybrid Model',
              authors: 'Glorioso et al. (Zyphra)',
              venue: 'arXiv:2405.16712',
              year: 2024,
            },
            {
              label: 'Hymba: A Hybrid-Head Architecture for Small Language Models',
              authors: 'Dong et al. (NVIDIA)',
              venue: 'ICLR',
              year: 2025,
            },
          ],
        },
        {
          id: 'nsa-moba-trainable-sparse-attention',
          title: 'Trainable Block-Sparse Attention: DeepSeek NSA & Moonshot MoBA',
          subtitle: 'Stage 3/5 · Hardware-aligned native sparsity trained end-to-end from pretraining',
          tag: 'Code & SOTA · Native Sparsity',
          fragments: 1,
          takeaway:
            'Post-hoc KV eviction hurts multi-hop reasoning; NSA (DeepSeek, 2025) and MoBA (Moonshot, 2025) train block selection natively from pretraining, aligning sparse block loads with GQA tensor cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong>NSA</strong> = <em>Native Sparse Attention</em> (three branches: <em>compress</em>,{' '}
                <em>select</em>, <em>window</em>) · <strong>GQA</strong> = <em>Grouped-Query Attention</em> (
                <code>G = H // H_kv</code> query heads share one KV head). Shapes: <code>B</code> batch,{' '}
                <code>H</code> query heads, <code>H_kv</code> KV heads, <code>T</code> seq len, <code>D</code> head dim,{' '}
                <code>N_blk</code> blocks.
              </div>
              <CodeWalkthrough
                title="DeepSeek Native Sparse Attention (NSA) Three-Branch Gated Forward"
                filename="nsa_sparse_attn.py"
                language="python"
                code={NSA_CODE}
                steps={[
                  {
                    title: 'Coarse-grained block compression with causal masking',
                    lines: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
                    explanation:
                      'Queries are reshaped to [B, H_kv, G, T, D], each contiguous KV block is compressed by MLP φ into k_cmp/v_cmp, causal_blk (blk_end <= t) hides future blocks, and has_blk guards t < block_size - 1 against all-(-inf) softmax NaN gradients.',
                    tag: 'Compression',
                  },
                  {
                    title: 'GQA-aligned top-k block selection',
                    lines: [18, 19, 20, 21, 22, 23, 24],
                    explanation:
                      'Importance scores p_cmp are summed across query-group dim G to yield [B, H_kv, T, N_blk] so all query heads sharing a KV head load the exact same top-k contiguous blocks—critical for HBM coalescing! k_eff guards short sequences.',
                    tag: 'Hardware-Aligned',
                  },
                  {
                    title: 'Sliding window + learned sigmoid gates',
                    lines: [26, 27, 28, 29, 30],
                    explanation:
                      'A local causal window handles recency without polluting block selection; learned query-conditioned gates unsqueeze to [B, H, T, 3, 1] and unbind to [B, H, T, 1] to blend the three [B, H, T, D] branch outputs.',
                    tag: 'Fusion',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="MoBA: Mixture of Block Attention (Lu et al., Moonshot AI, 2025)">
                  <strong>MoBA</strong> (Mixture of Block Attention) applies Mixture-of-Experts routing directly to KV
                  cache blocks: each query computes inner products against block mean-keys and routes only to the top-
                  <MathFormula tex="k" /> blocks plus the current block. Both NSA and MoBA prove that training Q/K
                  representations <em>with</em> sparsity prevents the retrieval collapse seen in post-hoc KV pruning.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three branches of <code>nsa_attention</code> in order—this is textbook
                hardware-algorithm co-design. Branch 1 (lines 5–16) compresses each contiguous KV block via a learned
                MLP into summary pairs <code>k_cmp, v_cmp</code>. Notice two subtle correctness details: we mask out any
                block whose end exceeds query position <code>t</code> (<code>blk_end &lt;= t_idx</code>), and we guard
                rows where <code>has_blk</code> is false so early tokens never trigger all-<code>-inf</code> softmax NaN
                gradients during backprop.
              </p>
              <p>
                Branch 2 (lines 18–24) turns those compressed scores into fine-grained block loads: summing{' '}
                <code>p_cmp</code> across the GQA group dimension <code>G</code> forces all query heads sharing a KV
                head to fetch the exact same contiguous blocks, maximizing HBM cache-line efficiency. Branch 3 (lines
                26–30) handles local recency via a sliding window, then blends all three outputs using{' '}
                <code>.unsqueeze(-1)</code> sigmoid gates. Reveal the callout to compare NSA with Moonshot&apos;s MoBA.
              </p>
            </>
          ),
          references: [
            {
              label: 'Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention',
              authors: 'Yuan et al. (DeepSeek-AI)',
              venue: 'arXiv:2502.11089 (ACL 2025)',
              year: 2025,
            },
            {
              label: 'MoBA: Mixture of Block Attention for Long-Context LLMs',
              authors: 'Lu et al. (Moonshot AI)',
              venue: 'arXiv:2502.13189',
              year: 2025,
            },
          ],
        },
        {
          id: 'mhc-birkhoff-residual-stability',
          title: 'mHC: Manifold-Constrained Hyper-Connections & Residual Stability',
          subtitle: 'Stage 4/5 · Widening residual streams without breaking the ResNet identity invariant',
          tag: 'SOTA · Residual Geometry',
          fragments: 1,
          takeaway:
            'Hyper-Connections widen the residual stream to n×d but break identity mapping, causing signal explosion at depth; mHC (DeepSeek, 2025/2026) projects residual mixing matrices onto the Birkhoff polytope via Sinkhorn–Knopp.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Unconstrained Hyper-Connections Explode
                  </div>
                  <MathFormula
                    tex="x_{l+1} = H_l^{\mathrm{res}} x_l + H_l^{\mathrm{post}\,\top} F(H_l^{\mathrm{pre}} x_l), \quad x_L \approx \Big(\prod_{l=1}^{L} H_l^{\mathrm{res}}\Big) x_0"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0 0', lineHeight: 1.48 }}>
                    <strong>Hyper-Connections (HC)</strong> replace a single residual vector with{' '}
                    <MathFormula tex="n" /> parallel streams mixed by learned <MathFormula tex="n\times n" /> matrices{' '}
                    <MathFormula tex="H_l^{\mathrm{res}}" />. Unlike ResNets (<MathFormula tex="H_l^{\mathrm{res}} = I" />),
                    unconstrained matrices can have spectral norm (largest singular value) &gt;1, compounding exponentially
                    across 60+ layers!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    mHC Fix: Birkhoff Polytope Projection
                  </div>
                  <MathFormula
                    tex="H_l^{\mathrm{res}} \in \mathcal{B}_n := \big\{ M \in \mathbb{R}_{\ge 0}^{n \times n} \mid M\mathbf{1}=\mathbf{1},\; M^\top\mathbf{1}=\mathbf{1} \big\}"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0 0', lineHeight: 1.48 }}>
                    DeepSeek&apos;s <strong>mHC</strong> applies <strong>Sinkhorn–Knopp</strong> projection (alternating
                    row and column normalization of a positive matrix) to map <MathFormula tex="H_l^{\mathrm{res}}" />{' '}
                    onto the <strong>Birkhoff polytope</strong> (doubly stochastic matrices whose rows and columns each
                    sum to 1), enforcing <MathFormula tex="\|H_l^{\mathrm{res}}\|_2 \le 1" />.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Birkhoff–von Neumann Theorem in Deep Networks">
                  Every doubly stochastic matrix <MathFormula tex="M \in \mathcal{B}_n" /> is a convex combination of
                  permutation matrices, and the product of two doubly stochastic matrices remains doubly stochastic.
                  Consequently, <MathFormula tex="\prod_{l=1}^L H_l^{\mathrm{res}}" /> preserves total stream signal
                  mass and keeps spectral norm bounded by 1 at arbitrary depth, restoring smooth scaling at 27B+ parameters.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the two side-by-side panels as the 2025–2026 sequel to He et al.&apos;s (2016) residual skip
                connection. Standard ResNets preserve signal over depth by pinning the residual transition to the
                identity matrix <MathFormula tex="I" />. <strong>Hyper-Connections (HC)</strong> widen the residual
                highway to <MathFormula tex="n=4" /> parallel streams mixed by learned matrices{' '}
                <MathFormula tex="H_l^{\mathrm{res}}" />—more expressive, but multiplying unconstrained matrices across
                64 layers explodes or collapses activations whenever the spectral norm drifts even slightly above or
                below 1.
              </p>
              <p>
                Look at the green panel for DeepSeek&apos;s fix, <strong>mHC</strong> (Manifold-Constrained
                Hyper-Connections). Alternating row and column normalization (<strong>Sinkhorn–Knopp</strong>) projects
                each mixing matrix onto the <strong>Birkhoff polytope</strong>—the set of non-negative doubly stochastic
                matrices whose rows and columns each sum to 1. Because products of doubly stochastic matrices stay
                doubly stochastic, the entire depth-axis product stays non-expansive (norm ≤ 1) automatically.
              </p>
            </>
          ),
          references: [
            {
              label: 'mHC: Manifold-Constrained Hyper-Connections',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2512.24880',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-titans-nsa-mhc',
          title: 'Diagnostic Check: Titans, Native Sparse Attention & mHC',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 16.1.2',
          fragments: 0,
          takeaway:
            'mHC projects multi-stream residual mixing matrices onto doubly stochastic matrices (the Birkhoff polytope), guaranteeing spectral norm ≤ 1 and closure under layer-wise matrix multiplication.',
          visual: (
            <CheckQuestion
              scenario="You scale a 27B hybrid model with 4 parallel residual streams (n = 4) and 64 layers. After 40K steps with unconstrained Hyper-Connections, loss spikes sharply and forward activation norms grow by 15× across layers."
              prompt="Why does switching to Manifold-Constrained Hyper-Connections (mHC) eliminate this instability while preserving multi-stream expressivity?"
              options={[
                {
                  id: 'a',
                  label: 'mHC projects H_l^res onto the Birkhoff polytope via Sinkhorn–Knopp, keeping spectral norms ≤ 1 and products doubly stochastic',
                  detail: 'Correct: doubly stochastic matrices are closed under multiplication and non-expansive, restoring the identity-preserving signal conservation of ResNets.',
                },
                {
                  id: 'b',
                  label: 'mHC hard-sets H_l^res = I at every layer and zeros off-diagonal weights, collapsing all 4 parallel streams into one ResNet path',
                  detail: 'Setting H = I removes stream mixing altogether; mHC allows rich convex combinations of permutations.',
                },
                {
                  id: 'c',
                  label: 'mHC replaces multi-stream skip connections with Titans test-time MLP surprise updates so activations bypass cross-layer products',
                  detail: 'Titans is a sequence-axis long-term memory module, not a depth-axis residual projection.',
                },
                {
                  id: 'd',
                  label: 'mHC constrains H_l^res to be skew-symmetric with imaginary eigenvalues so cross-layer activations oscillate rather than grow',
                  detail: 'mHC constrains H_l^res to non-negative doubly stochastic matrices, not skew-symmetric matrices.',
                },
              ]}
              correctId="a"
              explanation="Unconstrained Hyper-Connections break ResNet identity mapping because multiplying arbitrary n×n matrices across 64 layers amplifies or collapses norms exponentially. Projecting onto the Birkhoff polytope via Sinkhorn–Knopp guarantees ||H_l^res||_2 ≤ 1 and closure under composition."
            />
          ),
          notes: (
            <>
              <p>
                Focus on what happens mathematically when 64 unconstrained <MathFormula tex="n \times n" /> matrices are
                multiplied in sequence versus matrices constrained to remain closed and non-expansive under
                multiplication.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
