import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { FrontierArchitectureLab } from './labs/FrontierArchitectureLab';

/* ------------------------------------------------------------------ */
/* SVG 16.2.1: Omni-Modal Architecture Paradigms                      */
/* ------------------------------------------------------------------ */
function OmniModalParadigmsSvg() {
  const boxes = [
    {
      x: 22,
      title: 'A. Late-Fusion Adapter',
      sub: 'ViT -> MLP -> Frozen LLM',
      detail: 'Understand only; no pixel gen',
      tone: 'var(--text-muted)',
      bg: 'var(--bg-subtle)',
      border: 'var(--border-strong)',
    },
    {
      x: 218,
      title: 'B. Chameleon (VQ AR)',
      sub: 'Shared BPE + 8192 VQ Vocab',
      detail: '1D raster; needs QK-Norm+z',
      tone: 'var(--warn)',
      bg: 'var(--bg-subtle)',
      border: 'var(--warn-border)',
    },
    {
      x: 414,
      title: 'C. VAR (Next-Scale)',
      sub: '1x1 -> 2x2 -> ... -> 16x16',
      detail: 'Parallel per scale; ~10 steps',
      tone: 'var(--purple)',
      bg: 'var(--bg-subtle)',
      border: 'var(--purple-border)',
    },
    {
      x: 610,
      title: 'D. Transfusion / Show-o',
      sub: 'AR Text + Diff/Flow Image',
      detail: 'Causal text + bidir img block',
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
      border: 'var(--ok-border)',
    },
  ];
  return (
    <svg
      viewBox="0 0 820 164"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of four multimodal paradigms: late-fusion adapters, Chameleon discrete VQ AR, VAR next-scale prediction, and Transfusion dual-objective AR plus diffusion"
    >
      <rect x="10" y="8" width="800" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="28" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Evolution of Multimodal Transformers: From Bolt-On Adapters to Unified Early-Fusion
      </text>
      {boxes.map((b) => (
        <g key={b.title}>
          <rect x={b.x} y="42" width="186" height="100" rx="8" fill={b.bg} stroke={b.border} />
          <text x={b.x + 12} y="62" fontSize="8.2" fontWeight="700" fill={b.tone}>
            {b.title}
          </text>
          <text x={b.x + 12} y="86" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.sub}
          </text>
          <text x={b.x + 12} y="114" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {b.detail}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 16.2.2: Discrete CoT vs Coconut vs Huginn Recurrent Depth      */
/* ------------------------------------------------------------------ */
function DiscreteCotVsLatentRecurrenceSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Discrete chain-of-thought projects through a 1-hot vocabulary bottleneck at every step, whereas Coconut passes continuous hidden states and Huginn loops a shared core block in latent depth"
    >
      <rect x="10" y="8" width="800" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="28" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Breaking the Token-Space Bottleneck: Discrete CoT vs. Coconut vs. Huginn
      </text>

      {/* Panel 1: Discrete CoT */}
      <rect x="24" y="42" width="246" height="138" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="61" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        1. Discrete CoT (Token Space)
      </text>
      <text x="38" y="84" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        h_t ∈ R^d → argmax → 1-hot ∈ V
      </text>
      <text x="38" y="106" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Collapses superpositions
      </text>
      <text x="38" y="124" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • KV cache grows O(T_cot)
      </text>
      <text x="38" y="142" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Wastes FLOPs on filler words
      </text>
      <text x="38" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Depth = L · T_cot (token bound)
      </text>

      {/* Panel 2: Coconut */}
      <rect x="286" y="42" width="246" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="300" y="61" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        2. Coconut (Continuous Thought)
      </text>
      <text x="300" y="84" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        h_t ∈ R^d ──► direct next input
      </text>
      <text x="300" y="106" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • No vocabulary projection
      </text>
      <text x="300" y="124" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Encodes BFS parallel branches
      </text>
      <text x="300" y="142" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Curriculum swaps CoT → latents
      </text>
      <text x="300" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Breadth in continuous R^d
      </text>

      {/* Panel 3: Huginn */}
      <rect x="548" y="42" width="248" height="138" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="562" y="61" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        3. Huginn (Recurrent Depth)
      </text>
      <text x="562" y="84" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        sᵢ = R(sᵢ₋₁, e) for i = 1..r
      </text>
      <text x="562" y="106" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Shared Core R looped r times
      </text>
      <text x="562" y="124" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • No CoT supervision needed
      </text>
      <text x="562" y="142" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Constant token sequence length
      </text>
      <text x="562" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Depth = L_P + r·L_R + L_C
      </text>
    </svg>
  );
}

const TRANSFUSION_CODE = `def transfusion_forward(tokens, img_latents, t_noise, is_image_mask, lambda_diff: float = 5.0):
    # tokens: [B, L] (text IDs at ~is_image_mask), img_latents: [B, N_img, C, H, W]
    eps   = torch.randn_like(img_latents)
    x_t   = sqrt_alpha(t_noise) * img_latents + sigma(t_noise) * eps
    e_txt = text_embed(tokens)                              # [B, L, D]
    e_img = patch_unet_down(x_t, t_noise)                   # [B, N_img, D]
    h     = interleave_sequence(e_txt, e_img, is_image_mask)  # [B, L, D]

    # Hybrid attention mask: causal across turns, bidirectional within image block
    attn_mask = build_transfusion_mask(is_image_mask)
    h_out = shared_transformer_trunk(h, attn_mask=attn_mask)

    # Dual modality heads & combined loss (shifted [B, L-1] for B > 1 & interleaved turns)
    logits = lm_head(h_out)                                 # [B, L, V]
    shift_logits = logits[:, :-1]                           # [B, L-1, V]
    shift_labels = tokens[:, 1:]                            # [B, L-1]
    txt_target_mask = ~is_image_mask[:, 1:]                 # mask out image targets
    loss_per_tok = cross_entropy(
        shift_logits.reshape(-1, shift_logits.size(-1)),
        shift_labels.reshape(-1),
        reduction='none',
    ).view_as(shift_labels)
    loss_lm = (loss_per_tok * txt_target_mask).sum() / txt_target_mask.sum().clamp_min(1)

    B_sz, N_img = img_latents.shape[:2]
    h_img     = h_out[is_image_mask].reshape(B_sz, N_img, -1)  # [B, N_img, D]
    v_pred    = patch_unet_up(h_img, t_noise)                  # [B, N_img, C, H, W]
    loss_diff = mse_loss(v_pred, target_velocity(img_latents, eps))
    return loss_lm + lambda_diff * loss_diff`;

export const omniModalAndRecurrentDepthTopic: Topic = {
  id: 'dl-16-2-omni-modal-recurrent-depth',
  number: '16.2',
  title: 'Unified Native Omni-Modal, Recurrent-Depth Reasoning & Frontier Architecture Selection',
  summary:
    'Early-fusion multimodal architectures (Chameleon VQ-token scaling & QK-Norm, VAR coarse-to-fine Next-Scale Prediction, dual-objective Transfusion & Show-o), latent reasoning escaping token-space CoT (Coconut continuous thought & Huginn recurrent-depth looped Transformers), Staff Architecture Selection Matrix, and FrontierArchitectureLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-16-2-1-unified-omni-modal',
      number: '16.2.1',
      title: 'Unified Native Omni-Modal Architectures (Chameleon, VAR, Transfusion, Show-o)',
      depth: 'sota',
      summary:
        'Why adapter-based VLMs hit limits on native generation and interleaved reasoning, Chameleon discrete VQ unification & QK-Norm/z-loss stabilization, VAR Next-Scale Prediction, and Transfusion / Show-o dual-objective transformers.',
      prerequisites: ['Chapters 6 & 10 (Transformers, VQ-VAEs & Flow Matching / DiT)'],
      terms: [
        'Early-Fusion Multimodal',
        'Chameleon (VQ Unification)',
        'QK-Norm & z-loss',
        'Visual Autoregressive Modeling (VAR)',
        'Next-Scale Prediction',
        'Transfusion',
        'Show-o',
        'Omni-Attention Mask',
      ],
      slides: [
        {
          id: 'omni-modal-unification-intuition',
          title: 'From Late-Fusion Adapters to Native Early-Fusion Omni-Modal Models',
          subtitle: 'Stage 1 · Why bolting a frozen ViT onto an LLM cannot unify understanding and generation',
          tag: 'Intuition · Native Omni-Modal',
          fragments: 1,
          takeaway:
            'Adapter VLMs map frozen encoder features into an LLM only for text output; native omni-modal architectures model joint distributions over interleaved text and visual representations inside a single Transformer backbone.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <OmniModalParadigmsSvg />
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                <strong>ViT</strong> = <em>Vision Transformer</em> · <strong>VLM</strong> ={' '}
                <em>Vision-Language Model</em> · <strong>VQ</strong> = <em>Vector Quantization</em> ·{' '}
                <strong>DiT</strong> = <em>Diffusion Transformer</em> · <strong>VAR</strong> ={' '}
                <em>Visual Autoregressive Modeling</em>.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Limits of Late-Fusion Adapters
                    </div>
                    <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>
                      A frozen ViT drops fine-grained spatial geometry when pooled into a handful of visual prefix
                      tokens, and an LLM bolted to a separate DiT can only pass conditioning captions—not shared
                      layer-by-layer visual reasoning.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Core Design Choice
                    </div>
                    <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>
                      Native omni-modal models split on <strong>how visual tokens are modeled</strong>: pure discrete
                      codebook AR (<code>Chameleon</code>), coarse-to-fine scale AR (<code>VAR</code>), or hybrid AR
                      text + continuous/discrete diffusion images (<code>Transfusion</code>, <code>Show-o</code>).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan the four panels of the evolution diagram from left to right. In <em>A. Late-Fusion Adapter</em>{' '}
                (classic LLaVA-style VLMs), a frozen Vision Transformer encodes an image once and hands a short MLP
                prefix to an LLM—great for captioning, weak at spatial detail, and unable to output pixels natively.
                Every paradigm to its right brings text and images into the <em>same</em> Transformer trunk for
                early-fusion attention at every layer.
              </p>
              <p>
                Notice the core tension driving designs B, C, and D: text is discrete and strictly left-to-right, while
                images are continuous 2D spatial fields. <strong>Chameleon</strong> forces images into discrete 1D VQ
                tokens; <strong>VAR</strong> restores 2D hierarchy via next-scale prediction; and{' '}
                <strong>Transfusion / Show-o</strong> keep autoregressive text while letting image blocks denoise
                bidirectionally. Reveal the cards below to contrast adapter limits against this unified design space.
              </p>
            </>
          ),
        },
        {
          id: 'chameleon-discrete-vq-stability',
          title: 'Discrete Token Unification (Chameleon) & Cross-Modal Scaling Instabilities',
          subtitle: 'Stage 2/4 · Why sharing one softmax across BPE text and VQ image tokens diverges without QK-Norm',
          tag: 'Failure Forensics · Chameleon',
          fragments: 1,
          takeaway:
            'Chameleon unifies text and VQGAN image tokens under pure cross-entropy, but competing modality logit scales trigger softmax norm divergence at scale—solved via QK-Norm, dropout, and z-loss.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Chameleon Architecture (Meta, 2024)
                  </div>
                  <MathFormula
                    tex="\mathcal{V}_{\text{joint}} = \mathcal{V}_{\text{BPE}}(65\text{K}) \;\sqcup\; \mathcal{V}_{\text{VQ}}(8192), \qquad \mathcal{L} = \sum_{t} -\log p_\theta(x_t \mid x_{<t})"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0 0', lineHeight: 1.48 }}>
                    Images are compressed via <strong>VQ</strong> (<em>Vector Quantization</em>, snapping patch features
                    to the nearest vector in an 8,192-entry codebook) into <MathFormula tex="32\times 32 = 1024" />{' '}
                    indices and interleaved with <strong>BPE</strong> (<em>Byte-Pair Encoding</em>) text subwords under
                    one AR loss.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Scaling Cliff: Softmax Logit Explosion
                  </div>
                  <MathFormula
                    tex="\text{QK-Norm: } \mathrm{softmax}\!\left(\frac{\mathrm{LN}(Q)\,\mathrm{LN}(K)^\top}{\sqrt{d_h}}\right), \qquad \mathcal{L}_z = \lambda_z \log^2\!\Big(\sum_v e^{z_v}\Big)"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0 0', lineHeight: 1.48 }}>
                    Text and VQ patches have sharply different entropy profiles. Without constraints, attention logits
                    and output logits drift apart in norm to win softmax competition, causing NaN divergence at 34B scale.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Two Hidden Bottlenecks of Pure VQ-AR Unification">
                  (1) <strong>Optimization stabilization is mandatory:</strong> Chameleon required QK-Norm (normalizing
                  Q and K before dot products), <strong>z-loss</strong> (keeping the log-partition{' '}
                  <MathFormula tex="\log Z" /> near zero), and <strong>Swin-style norm reordering</strong> (moving
                  LayerNorm after the attention/FFN residual branch, rather than standard Pre-LN, to keep stream scales
                  balanced) at 34B parameters. (2) <strong>Quantization + raster cost:</strong> VQGAN compression loses
                  fine high-frequency detail (faces, small text), and generating one image costs 1,024 sequential AR
                  forward passes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two formulas side by side to see why early-fusion discrete unification is so tricky to scale.
                On the left, <strong>Chameleon</strong> concatenates 65K BPE text subwords and 8,192 VQ (Vector
                Quantization) image codebook indices into one giant softmax, letting a single cross-entropy objective
                model interleaved documents seamlessly.
              </p>
              <p>
                On the right is the scaling cliff Meta discovered at 34B parameters: image patches and text words have
                dramatically different entropies, so their hidden-state norms fight for dominance inside the shared
                softmax until attention logits blow up into NaNs roughly 20% through training. Standard Pre-LN cannot
                stop this logit drift. Reveal the callout to see the three-part remedy—QK-Norm on queries and keys,
                z-loss anchoring <MathFormula tex="\log Z \approx 0" />, and Swin-style norm reordering—alongside the
                remaining 1,024-step raster cost.
              </p>
            </>
          ),
          references: [
            {
              label: 'Chameleon: Mixed-Modal Early-Fusion Foundation Models',
              authors: 'Chameleon Team (Meta FAIR)',
              venue: 'arXiv:2405.09818',
              year: 2024,
            },
          ],
        },
        {
          id: 'var-next-scale-prediction',
          title: 'VAR: Visual Autoregressive Modeling via Coarse-to-Fine Next-Scale Prediction',
          subtitle: 'Stage 2/3 · Replacing 1D raster patch order with hierarchical multi-scale parallelism',
          tag: 'Derivation · NeurIPS 2024 Best Paper',
          fragments: 1,
          takeaway:
            'VAR (Tian et al., NeurIPS 2024) redefines visual autoregression from next-token raster scan to next-scale residual prediction (1×1 → 2×2 → … → 16×16), cutting steps from O(n²) to O(log n) while respecting 2D spatial locality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="VAR Multi-Scale Autoregressive Factorization & Complexity Reduction"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Why 1D Raster AR Fails 2D Inductive Bias',
                    tex: 'p(x_1, \\dots, x_{n^2}) = \\prod_{i=1}^{n^2} p(x_i \\mid x_{<i}) \\quad \\text{(breaks 2D symmetry; } n^2 \\text{ serial steps)}',
                    note: 'Flattening an n×n grid into a 1D raster line forces unidirectional causal bias and requires n² sequential passes.',
                  },
                  {
                    label: 'Multi-Scale Residual VQ Decomposition',
                    tex: 'f = \\sum_{k=1}^{K} \\mathrm{upsample}_{h_k \\times w_k \\to H\\times W}(r_k), \\qquad \\text{e.g. ImageNet-256: } (1,2,3,4,5,6,8,10,13,16)',
                    note: 'A multi-scale VQ-VAE encodes feature map f into K ≈ 10 discrete residual maps r_1..r_K (coarse global structure → fine texture); dyadic grids (1, 2, 4, …, n) use log₂(n)+1 scales.',
                  },
                  {
                    label: 'Next-Scale Autoregressive Likelihood',
                    tex: 'p(r_1, r_2, \\dots, r_K) = \\prod_{k=1}^{K} p(r_k \\mid r_1, r_2, \\dots, r_{k-1})',
                    note: 'Block-causal masking lets all h_k × w_k tokens inside scale map r_k be predicted simultaneously in a single forward pass!',
                  },
                  {
                    label: 'Uncached AR Generation Complexity Drop & Power-Law Scaling',
                    tex: '\\text{Uncached gen compute: } \\sum_{i=1}^{n^2} i^2 = \\mathcal{O}(n^6) \\;\\to\\; \\sum_{k=1}^{K} s_k^4 = \\mathcal{O}(n^4) \\;\\; (\\text{steps: } n^2 \\to K \\approx 10)',
                    note: 'VAR exhibits clean Chinchilla-style power-law scaling (R² > 0.99, coefficient of determination) and surpasses DiT in FID (Fréchet Inception Distance, lower is better) and wall-clock speed.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Coarse-to-Fine Conditioning Preserves Exact AR Semantics">
                  Within a single scale <MathFormula tex="r_k" />, residuals are conditionally independent given the
                  coarser layout <MathFormula tex="(r_1, \dots, r_{k-1})" />, avoiding the severe conditional mutual
                  information collision of 1-step flat decoding while preserving exact likelihood evaluation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps to see how <strong>VAR</strong> (Visual Autoregressive Modeling)
                respects 2D spatial structure without losing exact autoregressive likelihoods. In step 1, flattening an{' '}
                <MathFormula tex="n \times n" /> grid into a 1D raster scan forces artificial top-left-to-bottom-right
                dependencies and requires <MathFormula tex="n^2" /> serial forward passes.
              </p>
              <p>
                Steps 2 and 3 replace <em>next-token</em> prediction with <em>next-scale</em> residual prediction: the
                model emits the entire <MathFormula tex="1\times 1" /> summary, then all{' '}
                <MathFormula tex="2\times 2" /> tokens in parallel, all the way up to <MathFormula tex="16\times 16" />.
                Look closely at step 4: summing uncached full-attention costs <MathFormula tex="O(i^2)" /> over{' '}
                <MathFormula tex="n^2" /> raster steps yields <MathFormula tex="O(n^6)" />, whereas VAR&apos;s geometric
                scale sums drop to <MathFormula tex="O(n^4)" /> across just <MathFormula tex="K \approx 10" />{' '}
                sequential passes (using the paper&apos;s 10-scale schedule; our interactive lab uses dyadic powers of
                two for clean comparison).
              </p>
            </>
          ),
          references: [
            {
              label: 'Visual Autoregressive Modeling: Scalable Image Generation via Next-Scale Prediction (VAR)',
              authors: 'Tian, Jiang, Yuan, Peng & Wang',
              venue: 'NeurIPS (Best Paper)',
              year: 2024,
            },
          ],
        },
        {
          id: 'transfusion-and-show-o-dual-objective',
          title: 'Transfusion & Show-o: Dual-Objective AR Text + Diffusion Images in One Trunk',
          subtitle: 'Stage 3/5 · Continuous Flow/Diffusion vs. Discrete Masked Diffusion inside a unified Transformer',
          tag: 'Code & SOTA · Dual-Objective',
          fragments: 1,
          takeaway:
            'Transfusion trains one Transformer with cross-entropy AR on text and continuous diffusion/flow loss on VAE image latents using a causal-across-turns, bidirectional-within-image attention mask; Show-o swaps continuous image diffusion for discrete masked diffusion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                <strong>Shapes &amp; terms:</strong> <code>B</code> batch, <code>L</code> interleaved seq len,{' '}
                <code>D</code> model dim, <code>V</code> vocab size, <code>N_img</code> patches per image,{' '}
                <strong>VAE</strong> = <em>Variational Autoencoder</em> continuous latents, <code>eps</code> = Gaussian
                noise <MathFormula tex="\epsilon \sim \mathcal{N}(0,I)" />, <code>lambda_diff</code> = loss weight (default{' '}
                <code>5.0</code>) balancing MSE velocity loss against LM cross-entropy.
              </div>
              <CodeWalkthrough
                title="Transfusion Dual-Objective Mixed-Modal Forward Pass (Zhou et al., 2024)"
                filename="transfusion_step.py"
                language="python"
                code={TRANSFUSION_CODE}
                steps={[
                  {
                    title: 'Separate lightweight modality interfaces',
                    lines: [2, 3, 4, 5, 6, 7],
                    explanation:
                      'Discrete text uses a standard token embedding table; noisy continuous VAE latents x_t (perturbed with sampled eps) pass through a small spatial patchify/U-Net down-block so one shared Transformer trunk operates on unified [B, L, D] tokens.',
                    tag: 'Tokenization',
                  },
                  {
                    title: 'Hybrid causal + intra-image bidirectional mask',
                    lines: [9, 10, 11],
                    explanation:
                      'Text tokens attend strictly causally. Tokens belonging to the same image block attend bidirectionally to each other while remaining causal with respect to preceding text/image turns.',
                    tag: 'Omni-Mask',
                  },
                  {
                    title: 'Joint LM + continuous diffusion/flow loss',
                    lines: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29],
                    explanation:
                      'Shifted [B, L-1] next-token cross-entropy is masked by ~is_image_mask[:, 1:] so batched interleaved text-image turns train cleanly; image hidden states reshape to [B, N_img, D] to supervise velocity MSE scaled by λ_diff = 5.0.',
                    tag: 'Dual Loss',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Show-o (Xie et al., 2024): Discrete Masked Diffusion Alternative">
                  Rather than mixing continuous MSE with discrete cross-entropy, <strong>Show-o</strong> pairs AR text
                  tokens with <strong>discrete masked diffusion</strong> over image codebook tokens inside an identical
                  omni-attention mask (causal for text, full within image), unifying both modalities under discrete
                  probabilities while still decoding image patches in parallel!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>transfusion_forward</code> line by line to see how one Transformer handles two fundamentally
                different objectives. On lines 2–7, text IDs pass through a standard embedding table while continuous VAE
                image latents get noised with <code>eps</code> and patchified into the same hidden width <code>D</code>,
                then interleaved into a unified <code>[B, L, D]</code> sequence.
              </p>
              <p>
                Lines 9–11 apply the signature omni-attention mask: causal across turns so text KV-caches cleanly, and
                bidirectional inside each image block so denoising sees all spatial neighbors. Notice the shape hygiene
                on lines 13–23: we shift <code>logits[:, :-1]</code> against <code>tokens[:, 1:]</code> and mask out
                image target slots with <code>~is_image_mask[:, 1:]</code> so batches with <code>B &gt; 1</code> never
                misalign. Finally, lines 25–29 reshape the image hidden states back to <code>[B, N_img, D]</code>,
                predict velocity, and weight the MSE diffusion term by <code>lambda_diff = 5.0</code>. Reveal the callout
                for <strong>Show-o</strong>&apos;s discrete masked-diffusion variant.
              </p>
            </>
          ),
          references: [
            {
              label: 'Transfusion: Predict the Next Token and Diffuse Images with One Multi-Modal Model',
              authors: 'Zhou et al. (Meta)',
              venue: 'arXiv:2408.11039 (ICLR 2025)',
              year: 2024,
            },
            {
              label: 'Show-o: One Single Transformer to Unify Vision-Language Understanding and Generation',
              authors: 'Xie et al.',
              venue: 'arXiv:2408.12528 (ICLR 2025)',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-omni-modal-design',
          title: 'Diagnostic Check: Omni-Modal Masking & Stabilization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 16.2.1',
          fragments: 0,
          takeaway:
            'Transfusion combines causal masking across turns with bidirectional attention inside each image block to support continuous diffusion/flow denoising without breaking autoregressive text.',
          visual: (
            <CheckQuestion
              scenario="You are designing an early-fusion omni-modal Transformer that interleaves user text prompts, generated 1024×1024 continuous VAE images, and follow-up text edits inside a single KV-cacheable context."
              prompt="Which attention mask and objective combination matches Transfusion?"
              options={[
                {
                  id: 'a',
                  label: 'Global bidirectional attention across all interleaved turns over a shared discrete VQ-VAE and BPE token vocabulary',
                  detail: 'Pure bidirectional masking breaks autoregressive text generation and discrete VQ tokens reintroduce quantization loss.',
                },
                {
                  id: 'b',
                  label: 'Strict 1D causal raster attention over every continuous VAE image patch paired with token-level MSE reconstruction loss',
                  detail: '1D causal masking inside a continuous diffusion image prevents denoising tokens from conditioning on right/bottom spatial context.',
                },
                {
                  id: 'c',
                  label: 'Causal attention across text/turns with bidirectional attention inside each image block, plus LM cross-entropy and λ·flow loss',
                  detail: 'Correct: causal inter-turn masking lets text KV-cache cleanly while intra-block bidirectional attention enables joint spatial denoising.',
                },
                {
                  id: 'd',
                  label: 'Frozen ViT visual prefix tokens mapped through a 2-layer MLP adapter into a frozen LLM backbone with text-only supervision',
                  detail: 'That is a late-fusion adapter (LLaVA-style), which cannot synthesize native continuous images.',
                },
              ]}
              correctId="c"
              explanation="Transfusion uses an omni-attention mask: causal for text and across sequential turns, and bidirectional within each image latent block. Text positions optimize cross-entropy while image positions optimize continuous diffusion/flow matching."
            />
          ),
          notes: (
            <>
              <p>
                Ask two questions simultaneously: which attention rule keeps text turns KV-cacheable, and which rule
                allows spatial denoising across an entire continuous image block without raster bias?
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-16-2-2-recurrent-depth-and-staff-matrix',
      number: '16.2.2',
      title: 'Recurrent-Depth Reasoning (Huginn, Coconut), Staff Matrix & Interactive Lab',
      depth: 'sota',
      summary:
        'Escaping the discrete token projection bottleneck of CoT with Coconut continuous thought and Huginn looped/recurrent-depth Transformers, diagnosing recurrent optimization cliffs, Staff/Principal Frontier Architecture Selection Matrix, and the interactive FrontierArchitectureLab.',
      prerequisites: ['Chapters 6, 12 & 15 (Transformers, Test-Time Compute & World Models)'],
      terms: [
        'Coconut (Chain of Continuous Thought)',
        'Recurrent-Depth Transformer',
        'Huginn',
        'Input Re-Injection',
        'Truncated BPTT',
        'Staff Architecture Selection Matrix',
      ],
      slides: [
        {
          id: 'coconut-continuous-thought-latent',
          title: 'Escaping the Discrete CoT Bottleneck: Coconut Continuous Thought',
          subtitle: 'Stage 1/2 · Why projecting hidden states to vocabulary tokens limits parallel reasoning',
          tag: 'Intuition & Theory · Latent Reasoning',
          fragments: 1,
          takeaway:
            'Standard CoT collapses a continuous d-dimensional state into a 1-hot vocabulary token at every step; Coconut feeds the continuous hidden state h_t directly as the next input embedding, preserving parallel BFS-like search paths in superposition.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DiscreteCotVsLatentRecurrenceSvg />
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                <strong>CoT</strong> = <em>Chain-of-Thought</em> · <strong>Coconut</strong> ={' '}
                <em>Chain of Continuous Thought</em> · <strong>BFS</strong> = <em>Breadth-First Search</em> ·{' '}
                <strong>ProsQA</strong> = multi-hop graph-planning benchmark.
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Coconut Multi-Stage Curriculum (Hao et al., Meta, Dec 2024)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Between special delimiters <code>&lt;bot&gt; ... &lt;eot&gt;</code> (beginning/end of thought),
                    Coconut feeds <MathFormula tex="e_{t+1} = h_t \in \mathbb{R}^d" /> directly back into layer 0
                    instead of decoding a word. Training progressively replaces discrete CoT steps with{' '}
                    <MathFormula tex="c" /> latent thoughts per stage. On multi-step graph planning (ProsQA), continuous
                    thought acts like <strong>breadth-first search</strong>—holding multiple candidate frontier nodes
                    simultaneously rather than committing greedily to one serialized path!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three columns in the diagram side by side—this is the map for the entire rest of the
                chapter. In Column 1 (<em>Discrete CoT</em>), every reasoning step collapses a rich{' '}
                <MathFormula tex="d" />-dimensional vector into a single 1-hot token ID via <code>argmax</code>, throwing
                away <MathFormula tex="d - \log_2 |V|" /> continuous degrees of freedom and paying filler-token KV costs.
              </p>
              <p>
                Column 2 (<strong>Coconut</strong>, <em>Chain of Continuous Thought</em>) skips the vocabulary head
                between <code>&lt;bot&gt;</code> and <code>&lt;eot&gt;</code>, feeding hidden state{' '}
                <MathFormula tex="h_t \in \mathbb{R}^d" /> straight back as the next input embedding. Because a vector
                can superpose multiple candidate paths at once, Coconut executes breadth-first-like exploration on
                graph tasks like ProsQA. Glance ahead at Column 3 (<strong>Huginn</strong>): instead of adding sequence
                positions, it loops a shared Transformer core across layer depth.
              </p>
            </>
          ),
          references: [
            {
              label: 'Training Large Language Models to Reason in a Continuous Latent Space (Coconut)',
              authors: 'Hao, Sukhbaatar, Su, Li, Hu, Weston & Tian (Meta FAIR)',
              venue: 'arXiv:2412.06769',
              year: 2024,
            },
          ],
        },
        {
          id: 'huginn-recurrent-depth-transformer',
          title: 'Huginn: Decoupling Effective Depth from Parameter Count via Looped Cores',
          subtitle: 'Stage 2/3/5 · Scaling latent test-time compute without specialized CoT training data',
          tag: 'Derivation & SOTA · Huginn (2025)',
          fragments: 1,
          takeaway:
            'Huginn (Geiping, Goldstein et al., 2025) wraps a weight-tied Recurrent Core block R between a Prelude and Coda and randomizes loop count r during pretraining, letting a 3.5B model scale test-time depth dynamically in latent space.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Huginn Recurrent-Depth Formulation & Constant-Memory Gradient Truncation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Three-Stage Looped Architecture (Prelude → Core^r → Coda)',
                    tex: 'e = P(x), \\qquad s_0 \\sim \\mathcal{N}(0, \\sigma^2 I), \\qquad s_i = R\\big(\\mathrm{Adapter}([s_{i-1},\\, e])\\big) \\;\\; (i = 1 \\dots r), \\qquad y = C(s_r)',
                    note: 'A 3.5B Huginn model uses ~2 prelude layers (P), ~4 weight-tied core layers (R) looped r times, and ~2 coda layers (C): effective depth = 2 + 4r + 2.',
                  },
                  {
                    label: 'Randomized Training Depth Distribution',
                    tex: 'r \\sim \\text{Poisson-LogNormal}(\\mu \\approx 32) \\quad \\Longrightarrow \\quad \\text{generalizes from } r=1 \\text{ to } r=64+ \\text{ at test time}',
                    note: 'Poisson-LogNormal is a heavy-tailed discrete count distribution; sampling random r per batch forces R to act like a convergent iterative refiner rather than memorizing a fixed step index.',
                  },
                  {
                    label: 'O(1)-Memory k-Step Truncated BPTT (Backpropagation Through Time)',
                    tex: '\\nabla_\\theta \\mathcal{L}(C(s_r)) \\approx \\nabla_\\theta \\mathcal{L}\\big(C(R^k(\\mathrm{stop\\_grad}(s_{r-k}),\\, e))\\big), \\quad k \\ll r',
                    note: 'Only the final k = 8 recurrent iterations retain activations for backprop, bounding GPU training memory regardless of large r.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Huginn-0125 (3.5B, 800B Tokens) Empirical Findings">
                  On GSM8K (grade-school math), MATH (competition math), and coding benchmarks, increasing test-time
                  recurrence <MathFormula tex="r" /> from 1 to 32 smoothly improves accuracy on par with models carrying
                  an order of magnitude more static parameters—<em>without</em> needing RL or synthetic CoT datasets, and
                  while keeping token sequence length unchanged!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast <strong>Huginn</strong> directly with Coconut from the previous slide: Coconut thinks across{' '}
                <em>extra sequence positions</em> (replacing words with latent vectors), whereas Huginn thinks across{' '}
                <em>extra layer depth</em> at the exact same token position—so the two ideas are completely orthogonal
                and composable.
              </p>
              <p>
                Step through the three equations carefully. First, Prelude <MathFormula tex="P" /> encodes the prompt
                into anchor embedding <MathFormula tex="e" />, the weight-tied 4-layer Core <MathFormula tex="R" />{' '}
                iterates <MathFormula tex="r" /> times starting from noise <MathFormula tex="s_0" /> while always
                re-injecting <MathFormula tex="e" />, and Coda <MathFormula tex="C" /> decodes logits. Second, drawing{' '}
                <MathFormula tex="r" /> randomly from a Poisson-LogNormal distribution prevents the Core from
                overfitting to one fixed loop count. Third, 8-step truncated BPTT keeps training VRAM constant even at{' '}
                <MathFormula tex="r = 32" /> or <MathFormula tex="64" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach (Huginn)',
              authors: 'Geiping, McLeish, Jain, Kirchenbauer, Singh, Bartoldson, Kailkhura, Bhatele & Goldstein',
              venue: 'arXiv:2502.05171',
              year: 2025,
            },
          ],
        },
        {
          id: 'recurrent-depth-instabilities',
          title: 'Optimization Cliffs in Recurrent-Depth & Latent Reasoning Models',
          subtitle: 'Stage 4 · State drift, depth-overfitting, and KV-cache semantics across loops',
          tag: 'Failure Modes · Recurrent Depth',
          fragments: 1,
          takeaway:
            'Iterating weight-tied Transformer blocks fails without input re-injection (state drift), randomized depth training (fixed-depth overfitting), and bounded-norm skip connections.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. State Drift Without Input Re-Injection
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.48 }}>
                    If <MathFormula tex="s_i = R(s_{i-1})" /> omits the anchored embedding <MathFormula tex="e = P(x)" />,
                    repeated updates erase original token identity after ~8–12 iterations, collapsing representations
                    toward a fixed sink state. Concatenating or gating <MathFormula tex="e" /> at every step anchors
                    the fixed point to the prompt.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Truncated BPTT vs. Depth Horizon
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.48 }}>
                    Backpropagating through only the last <MathFormula tex="k=8" /> loops saves VRAM, but biases early
                    loops (<MathFormula tex="i < r - k" />) unless paired with randomized <MathFormula tex="r" /> so
                    earlier iterations also land inside the supervised window across batches.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="KV-Cache Trade-Off: Per-Iteration vs. Shared KV">
                  In Huginn, each token computes latent states <MathFormula tex="s_1, \dots, s_r" /> across{' '}
                  <MathFormula tex="r" /> iterations. Reusing only the final <MathFormula tex="s_r" /> KV cache across
                  autoregressive generation slashes memory, while storing per-loop KV caches scales KV memory linearly
                  in <MathFormula tex="r" />—making adaptive early-exit (halting once <MathFormula tex="\|s_i - s_{i-1}\| < \epsilon" />)
                  essential for serving!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever you loop the same weights over and over, two failure modes wait just beneath the surface—walk
                through the left and right panels in order. First, <em>state drift</em>: if the Core sees only{' '}
                <MathFormula tex="s_{i-1}" /> without re-injecting the original prelude anchor{' '}
                <MathFormula tex="e = P(x)" />, every pass slightly washes out the prompt signal until representations
                collapse into a generic sink state around loop 8–12.
              </p>
              <p>
                Second, <em>truncated BPTT horizon bias</em>: differentiating only through the last{' '}
                <MathFormula tex="k=8" /> loops protects VRAM, so pairing it with randomized{' '}
                <MathFormula tex="r" /> is essential to ensure early iterations still receive gradient updates across
                batches. Reveal the KV-cache callout below to note the serving trade-off between sharing only the final
                state&apos;s KV cache versus storing all <MathFormula tex="r" /> loops—and remember that latent thoughts
                lack a human-readable CoT trace, requiring hidden-state probes or outcome verifiers for safety.
              </p>
            </>
          ),
        },
        {
          id: 'staff-frontier-architecture-matrix',
          title: 'Staff/Principal Synthesis: 2025–2026 Frontier Architecture Selection Matrix',
          subtitle: 'Stage 6 · Matching workload constraints to dLLMs, Hybrid Mamba–Titans, Omni-Modal, and Looped Models',
          tag: 'Production · Decision Matrix',
          fragments: 1,
          takeaway:
            'No single frontier architecture dominates every workload: match bottleneck geometry—parallel token throughput (BD3-LM/dLLM), ultra-long recall (Titans/Hymba/NSA), native image-text synthesis (Transfusion/VAR), or VRAM-bound depth (Huginn)—before committing training FLOPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Staff Architecture Selection Pipeline (Workload Constraint → 2025–2026 Architecture)"
                actors={[
                  { id: 'lat', label: 'Throughput / Edit', sublabel: 'Code & Schema' },
                  { id: 'ctx', label: '1M+ Context', sublabel: 'Streaming & Recall' },
                  { id: 'omni', label: 'Native Multimodal', sublabel: 'Text + Vision' },
                  { id: 'edge', label: 'Latent Compute', sublabel: 'VRAM-Constrained' },
                ]}
                steps={[
                  {
                    from: 'lat',
                    to: 'ctx',
                    label: '1. Need >1,000 tok/s, infilling, or global constraints?',
                    detail: 'Select Masked Diffusion / BD3-LM (LLaDA, Dream, Mercury): block-causal KV caching across blocks + parallel confidence-ordered refinement inside blocks.',
                    cost: 'NFE ≪ L',
                  },
                  {
                    from: 'ctx',
                    to: 'omni',
                    label: '2. 256K–2M+ context with strict KV budget?',
                    detail: 'Use Hybrid SSM–Attention (Hymba / Jamba) + Titans surprise-driven MLP memory for O(1) compression, or DeepSeek NSA / MoBA when exact sparse block lookup is required.',
                    cost: 'O(1) or O(Lk)',
                  },
                  {
                    from: 'omni',
                    to: 'edge',
                    label: '3. Interleaved text + high-fidelity image generation?',
                    detail: 'Choose Transfusion (AR text + continuous VAE flow) or Show-o (AR text + discrete diffusion); choose VAR for ultra-fast O(log G) pure-visual generation. Apply QK-Norm + z-loss + mHC.',
                    cost: 'Dual Loss',
                  },
                  {
                    from: 'edge',
                    to: 'lat',
                    label: '4. Small parameter budget needing variable reasoning depth?',
                    detail: 'Deploy Recurrent-Depth (Huginn) or Coconut latent thought + mHC Birkhoff residual stability to trade test-time loops r for effective depth without blowing KV sequence length.',
                    kind: 'return',
                    cost: 'Depth ∝ r',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Production Pre-Flight Checklist for 2026 Frontier Runs">
                  (1) <strong>Always stabilize multi-modal / wide residual trunks</strong> with QK-Norm, logit z-loss,
                  and mHC Birkhoff projection before scaling past 7B. (2) <strong>Never deploy 1-step full-seq dLLMs</strong>{' '}
                  on tightly coupled entities—enforce block diffusion + confidence remasking. (3) <strong>Bench against
                  needle-in-a-haystack + BABILong</strong> whenever replacing dense attention with SSMs or sparse routing.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four arrows in the <code>SequenceDiagram</code> as the four diagnostic questions you should ask
                before choosing a 2025–2026 backbone in a design review. Arrow 1 asks whether latency, infilling, or
                global constraints dominate—pointing to masked diffusion / <strong>BD3-LM</strong>. Arrow 2 checks
                whether 256K–2M+ context squeezes KV memory—pointing to <strong>Hymba/Jamba</strong> +{' '}
                <strong>Titans</strong> for <MathFormula tex="O(1)" /> compression or <strong>NSA/MoBA</strong> for
                exact sparse block lookup.
              </p>
              <p>
                Arrow 3 covers native interleaved multimodal synthesis (<strong>Transfusion</strong>,{' '}
                <strong>Show-o</strong>, or pure-visual <strong>VAR</strong>). Arrow 4 handles VRAM-capped models that
                need variable test-time reasoning depth (<strong>Huginn</strong> or <strong>Coconut</strong>). Remember
                that these axes compose cleanly: a single frontier stack can pair an <strong>mHC</strong> residual trunk
                with <strong>NSA</strong> sparsity, <strong>Transfusion</strong> heads, and <strong>BD3-LM</strong>{' '}
                block decoding. Check the production pre-flight callout before launching any run past 7B.
              </p>
            </>
          ),
        },
        {
          id: 'interactive-frontier-architecture-lab',
          title: 'Interactive Simulator: BD3-LM, Titans/mHC, VAR/Transfusion & Huginn',
          subtitle: 'Stage 6 · Predict → Observe → Explain across all four frontier paradigms',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'Interactively tuning BD3-LM block size, Titans surprise/mHC Birkhoff constraints, VAR/Transfusion attention masks, and Huginn recurrence depth exposes every scaling invariant in Chapter 16.',
          visual: <FrontierArchitectureLab />,
          notes: (
            <>
              <p>
                Use this interactive simulator in <strong>Predict → Observe → Explain</strong> order—commit to a
                prediction on Step 1 before advancing each preset so the visual surprise sticks:
              </p>
              <ol>
                <li>
                  <strong>dLLM &amp; BD3-LM:</strong> Sweep block size <MathFormula tex="B'" /> from <code>1 (AR)</code>{' '}
                  to <code>8 (BD3-LM)</code> to <code>32 (Full)</code> at <MathFormula tex="T=1" /> to watch KV reuse
                  drop to 0% while product-of-marginals mismatch risk spikes.
                </li>
                <li>
                  <strong>Titans &amp; mHC:</strong> Trigger a needle spike at <MathFormula tex="t=4" />, vary forgetting
                  decay <MathFormula tex="\alpha" />, and toggle between unconstrained Hyper-Connections (exploding
                  depth-32 gain) and mHC Birkhoff projection (flat near 1.0×).
                </li>
                <li>
                  <strong>VAR &amp; Transfusion:</strong> Watch the 8×8 attention mask shift from 1D causal raster
                  (Chameleon) to block-causal dyadic scales (VAR) to causal text plus bidirectional image block
                  (Transfusion).
                </li>
                <li>
                  <strong>Huginn &amp; Coconut:</strong> Sweep loops <MathFormula tex="r" /> from 1 to 32 and flip{' '}
                  <em>Input Re-Injection</em> OFF to watch state drift bend accuracy downward past{' '}
                  <MathFormula tex="r=8" /> while KV memory stays constant in <MathFormula tex="r" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-recurrent-depth-huginn-coconut',
          title: 'Diagnostic Check: Recurrent-Depth Scaling & Stability',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 16.2.2',
          fragments: 0,
          takeaway:
            'Huginn decouples test-time serial depth from parameter count via a weight-tied Core block trained with randomized depths and input re-injection, scaling reasoning compute without growing token-space KV length.',
          visual: (
            <CheckQuestion
              scenario="An edge deployment is capped at 3.5B parameters in VRAM and strict 256-token output budgets, yet needs adaptive compute on harder math queries. You test a looped Transformer (Huginn) by increasing recurrence loops r from 4 to 24 at inference."
              prompt="Which combination of training mechanisms is essential for accuracy to improve smoothly from r = 4 to r = 24 without representation collapse?"
              options={[
                {
                  id: 'a',
                  label: 'Pretrain only at fixed loop depth r = 4 while replacing residual skips with unconstrained Hyper-Connections and no input anchor',
                  detail: 'Fixed r = 4 fails to generalize to r = 24, and missing input re-injection causes state drift at higher iterations.',
                },
                {
                  id: 'b',
                  label: 'Project every intermediate latent state s_i through the vocabulary softmax head and feed the sampled 1-hot token back to layer 0',
                  detail: 'Projecting to 1-hot tokens recreates the discrete CoT bottleneck and abandons latent recurrence.',
                },
                {
                  id: 'c',
                  label: 'Replace the weight-tied recurrent core with a 1-step full-sequence masked diffusion pass so every loop executes at fixed depth r = 1',
                  detail: 'A 1-step diffusion pass fixes serial depth and loses iterative latent refinement.',
                },
                {
                  id: 'd',
                  label: 'Train with randomized recurrence depths r, k-step truncated BPTT, and continuous input re-injection e at every core iteration',
                  detail: 'Correct: randomized r teaches depth-agnostic convergence, k-step BPTT keeps training memory O(1), and re-injecting e anchors states against drift.',
                },
              ]}
              correctId="d"
              explanation="Huginn (Geiping et al., 2025) achieves smooth test-time depth scaling at fixed parameter count by sampling randomized recurrence depths during pretraining, truncating gradients to the final k steps for constant memory, and re-injecting the prelude embedding e into every iteration of the shared Core block."
            />
          ),
          notes: (
            <>
              <p>
                Check all three Huginn pillars at once: depth generalization across loop counts{' '}
                <MathFormula tex="r" />, constant-memory training gradients, and anchoring the state against drift.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
