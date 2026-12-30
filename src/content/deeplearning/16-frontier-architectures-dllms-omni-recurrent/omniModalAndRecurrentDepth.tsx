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

    v_pred    = patch_unet_up(h_out[is_image_mask], t_noise)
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
                Every modern omni-modal architecture tries to put text, images, and audio in one shared Transformer so
                every attention layer can fuse modalities early. The design tension is that text is discrete and causal,
                while visual fields are continuous and spatially 2D.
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
                    Images are tokenized into <MathFormula tex="32\times 32 = 1024" /> discrete codebook indices and
                    interleaved arbitrarily with text using one uniform autoregressive objective.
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
                  (1) <strong>Optimization stabilization is mandatory:</strong> Chameleon required QK-Norm inside every
                  attention block plus z-loss on the shared LM head and Swin-style norm reordering at 34B parameters.{' '}
                  (2) <strong>Quantization + raster cost:</strong> VQGAN compression loses fine high-frequency detail
                  (faces, small text), and generating one image costs 1,024 sequential AR forward passes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Meta&apos;s Chameleon report is famous for its candid stability forensics: standard LLaMA-style Pre-LN
                diverged cleanly around 20% of the way into 34B training due to soft-max logit growth across mismatched
                modalities. QK-Norm bounds query-key dot products and z-loss anchors the log-partition function{' '}
                <MathFormula tex="\log Z" /> near zero.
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
                    tex: 'f = \\sum_{k=1}^{K} \\mathrm{upsample}_{h_k \\times w_k \\to H\\times W}(r_k), \\qquad (h_k, w_k) \\in \\{(1,1),(2,2),\\dots,(16,16)\\}',
                    note: 'A multi-scale VQ-VAE encodes the feature map f as K discrete residual token maps r_1..r_K from coarse global structure to fine texture.',
                  },
                  {
                    label: 'Next-Scale Autoregressive Likelihood',
                    tex: 'p(r_1, r_2, \\dots, r_K) = \\prod_{k=1}^{K} p(r_k \\mid r_1, r_2, \\dots, r_{k-1})',
                    note: 'Block-causal masking lets all h_k × w_k tokens inside scale map r_k be predicted simultaneously in a single forward pass!',
                  },
                  {
                    label: 'Complexity Drop & Power-Law Scaling',
                    tex: '\\text{Uncached AR gen compute: } \\mathcal{O}(n^6) \\to \\mathcal{O}(n^4) \\;\\; (\\text{steps: } n^2 \\to K = \\mathcal{O}(\\log n))',
                    note: 'VAR exhibits clean Chinchilla-style power-law scaling (R² > 0.99) and surpasses Diffusion Transformers (DiT) in FID and wall-clock speed.',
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
                Notice the unifying theme across this chapter: just as BD3-LM groups text into blocks to unlock
                intra-block parallelism, VAR groups 2D image tokens into resolution scales to unlock intra-scale
                parallelism, turning 256 sequential raster steps into 10 coarse-to-fine scale steps!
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
                      'Discrete text uses a standard token embedding table; noisy continuous VAE latents x_t (perturbed with sampled eps) pass through a small spatial patchify/U-Net down-block so one shared Transformer trunk operates on unified D-dim tokens.',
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
                    lines: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27],
                    explanation:
                      'Shifted [B, L-1] next-token cross-entropy is masked by ~is_image_mask[:, 1:] so batched interleaved text-image turns train cleanly, while image positions supervise velocity/noise MSE scaled by λ_diff.',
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
                Why did Transfusion beat Chameleon on image generation fidelity at matched compute? Because continuous
                diffusion over VAE latents avoids VQ quantization loss completely, while causal-to-prefix +
                bidirectional-within-image attention respects both sequential text structure and 2D spatial field
                coupling.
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
                With omni-modal unification in place, Section 16.2.2 now tackles the final frontier axis: reasoning
                directly inside continuous latent space and selecting the right frontier architecture in production.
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
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Coconut Multi-Stage Curriculum (Hao et al., Meta, Dec 2024)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Between special delimiters <code>&lt;bot&gt; ... &lt;eot&gt;</code>, Coconut feeds{' '}
                    <MathFormula tex="e_{t+1} = h_t \in \mathbb{R}^d" /> directly back into layer 0 instead of decoding
                    a word. Training progressively replaces discrete CoT steps with <MathFormula tex="c" /> latent
                    thoughts per stage. On multi-step graph planning (ProsQA), continuous thought acts like{' '}
                    <strong>breadth-first search</strong>—holding multiple candidate frontier nodes simultaneously
                    rather than committing greedily to one serialized path!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                From Chapter 12, standard CoT breaks <MathFormula tex="\text{TC}^0" /> by unrolling depth via serial
                tokens. Yet projecting <MathFormula tex="h_t \in \mathbb{R}^d" /> onto one token ID throws away{' '}
                <MathFormula tex="d - \log_2 |V|" /> continuous degrees of freedom and forces the model to verbalize
                intermediate states in English even when geometric/graph state tracking is easier in vector space.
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
                    note: 'A 3.5B Huginn model uses ~2 prelude layers, ~4 shared core layers looped r times, and ~2 coda layers: effective depth = 2 + 4r + 2.',
                  },
                  {
                    label: 'Randomized Training Depth Distribution',
                    tex: 'r \\sim \\text{Poisson-LogNormal}(\\mu \\approx 32) \\quad \\Longrightarrow \\quad \\text{generalizes from } r=1 \\text{ to } r=64+ \\text{ at test time}',
                    note: 'Sampling random r on every training batch forces R to behave like a convergent iterative refiner rather than memorizing a fixed layer index.',
                  },
                  {
                    label: 'O(1)-Memory k-Step Truncated Backprop',
                    tex: '\\nabla_\\theta \\mathcal{L}(C(s_r)) \\approx \\nabla_\\theta \\mathcal{L}\\big(C(R^k(\\mathrm{stop\\_grad}(s_{r-k}),\\, e))\\big), \\quad k \\ll r',
                    note: 'Only the final k = 8 recurrent iterations store activations for backprop, bounding GPU memory regardless of large r.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Huginn-0125 (3.5B, 800B Tokens) Empirical Findings">
                  On GSM8K, MATH, and coding benchmarks, increasing test-time recurrence <MathFormula tex="r" /> from 1
                  to 32 smoothly improves accuracy on par with models carrying an order of magnitude more static
                  parameters—<em>without</em> needing RL or synthetic CoT datasets, and while keeping token sequence length
                  unchanged!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the clean distinction between Coconut and Huginn: Coconut expands reasoning across{' '}
                <em>sequence positions</em> (replacing CoT tokens with latent vectors), whereas Huginn expands reasoning
                across <em>layer depth</em> at every token position without emitting extra positions. The two ideas are
                orthogonal and composable!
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
                Also watch out for <em>interpretability &amp; safety monitoring</em>: unlike explicit token-space CoT
                (Chapter 12 &amp; 13), latent reasoning leaves no human-readable scratchpad, so safety classifiers must
                probe hidden states or require final-answer verification.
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
                In Staff-level architecture reviews, the winning move is recognizing that these axes compose cleanly:
                nothing stops a 2026 frontier system from pairing an <strong>mHC</strong> residual trunk with{' '}
                <strong>NSA</strong> sparse attention, <strong>Transfusion</strong> multimodal heads, and{' '}
                <strong>BD3-LM</strong> block decoding for structured outputs.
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
              <p>Explore the four presets in the lab:</p>
              <ol>
                <li>
                  <strong>dLLM &amp; BD3-LM:</strong> Compare <MathFormula tex="B'=1" /> (AR),{' '}
                  <MathFormula tex="B'=8" /> (BD3-LM), and <MathFormula tex="B'=32, T=1" /> (1-step full dLLM) on KV
                  reuse vs. product-of-marginals error.
                </li>
                <li>
                  <strong>Titans &amp; mHC:</strong> Trigger a surprise spike at <MathFormula tex="t=4" /> and contrast
                  unconstrained Hyper-Connections vs. mHC Birkhoff projection over 32 layers.
                </li>
                <li>
                  <strong>VAR &amp; Transfusion:</strong> Inspect how the attention mask shifts from causal 1D raster
                  to block-causal scales (VAR) to causal-text + bidirectional-image (Transfusion).
                </li>
                <li>
                  <strong>Huginn &amp; Coconut:</strong> Scale recurrence loops <MathFormula tex="r" /> from 1 to 32
                  and toggle input re-injection to observe state drift vs. constant KV length.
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
                This completes Chapter 16 and the Deep Learning &amp; LLMs curriculum—connecting foundations from
                Chapters 1–15 directly to the 2025–2026 frontier of non-autoregressive diffusion LLMs, hybrid test-time
                memory, native omni-modal modeling, and latent recurrent reasoning.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
