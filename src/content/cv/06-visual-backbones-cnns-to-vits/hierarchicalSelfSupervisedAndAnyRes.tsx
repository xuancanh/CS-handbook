import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
} from '@/primitives';
import { PatchifySwinBackboneLab } from './labs/PatchifySwinBackboneLab';

function SwinShiftedWindowSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Swin Transformer W-MSA non-overlapping windows followed by SW-MSA cyclic shift and masked batch attention"
    >
      <defs>
        <marker id="swArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Swin Transformer: Linear O(M²N) Window Attention + Cyclic-Shifted Cross-Window Mixing (Liu et al., ICCV 2021)
      </text>

      {/* Panel 1: W-MSA */}
      <rect x="24" y="44" width="220" height="178" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="134" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Layer ℓ: W-MSA (4 Equal Windows)
      </text>
      <rect x="74" y="76" width="58" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="136" y="76" width="58" height="58" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <rect x="74" y="138" width="58" height="58" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <rect x="136" y="138" width="58" height="58" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="103" y="109" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">Win A</text>
      <text x="165" y="109" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--teal)">Win B</text>
      <text x="103" y="171" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">Win C</text>
      <text x="165" y="171" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">Win D</text>
      <text x="134" y="213" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">No communication across borders!</text>

      <line x1="248" y1="133" x2="282" y2="133" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#swArr)" />
      <text x="265" y="123" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">Shift</text>

      {/* Panel 2: Shifted */}
      <rect x="286" y="44" width="234" height="178" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="403" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Naive Shift → 9 Uneven Windows
      </text>
      <rect x="343" y="76" width="120" height="120" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      {/* 3x3 uneven grid */}
      <line x1="373" y1="76" x2="373" y2="196" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="433" y1="76" x2="433" y2="196" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="343" y1="106" x2="463" y2="106" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <line x1="343" y1="166" x2="463" y2="166" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="403" y="140" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">Center M×M</text>
      <text x="403" y="213" textAnchor="middle" fontSize="7.7" fill="var(--danger)">Padding 9 boxes wastes GPU compute</text>

      <line x1="524" y1="133" x2="558" y2="133" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#swArr)" />
      <text x="541" y="123" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">Roll</text>

      {/* Panel 3: Cyclic Shift + Mask */}
      <rect x="562" y="44" width="214" height="178" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="669" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        SW-MSA: Cyclic Roll + −∞ Mask
      </text>
      <rect x="609" y="76" width="120" height="120" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="669" y1="76" x2="669" y2="196" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="609" y1="136" x2="729" y2="136" stroke="var(--ok)" strokeWidth="1.6" />
      {/* Cyclic seam inside bottom-right */}
      <line x1="699" y1="136" x2="699" y2="196" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="669" y1="166" x2="729" y2="166" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="639" y="110" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">Full Win</text>
      <text x="699" y="155" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--danger)">Masked</text>
      <text x="699" y="185" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--danger)">4 Sub-regions</text>
      <text x="669" y="213" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Still 4 batched M×M windows!</text>
    </svg>
  );
}

function Dinov2AndNavitSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="DINOv2 self-supervised student-teacher EMA with registers versus NaViT native-resolution packing"
    >
      <defs>
        <marker id="dnArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        2023–2026 Frontier ViTs: DINOv2 Self-Supervised Parts &amp; NaViT / AnyRes Dynamic Resolution
      </text>

      {/* Left: DINOv2 */}
      <rect x="24" y="44" width="372" height="178" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="210" y="64" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        DINOv2 (Oquab et al., 2023) · Self-Distillation + Registers
      </text>
      <rect x="38" y="76" width="156" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="116" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">Student ViT (Local+Global)</text>
      <text x="116" y="112" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">[CLS] + Patches + 4 [REG]</text>
      <text x="116" y="126" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Masked patches for iBOT loss</text>

      <rect x="226" y="76" width="156" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="304" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)">EMA Teacher (Global only)</text>
      <text x="304" y="112" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">θ_t ← λθ_t + (1−λ)θ_s</text>
      <text x="304" y="126" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Sinkhorn-Knopp centering</text>

      <rect x="38" y="146" width="344" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="210" y="165" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--text)">
        Dual Loss: DINO [CLS] Cross-View + iBOT Patch MIM + KoLeo Spread
      </text>
      <text x="210" y="182" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Registers absorb high-norm background outliers → clean PCA semantic part maps!
      </text>
      <text x="210" y="198" textAnchor="middle" fontSize="7.5" fill="var(--purple)">
        Zero text supervision needed for dense correspondence &amp; depth!
      </text>

      {/* Right: AnyRes / NaViT */}
      <rect x="412" y="44" width="364" height="178" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="594" y="64" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--teal)">
        AnyRes &amp; NaViT Native-Resolution Packing
      </text>

      <rect x="428" y="76" width="142" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="499" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">AnyRes (LLaVA-NeXT)</text>
      <text x="499" y="112" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Split into 336×336 tiles</text>
      <text x="499" y="126" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">+ 1 global overview tile</text>

      <rect x="582" y="76" width="180" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="672" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">NaViT / Qwen2-VL (2D RoPE)</text>
      <text x="672" y="112" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Exact native W×H grid</text>
      <text x="672" y="126" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">Pack variable images in 1 seq</text>

      <rect x="428" y="146" width="334" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="595" y="165" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--text)">
        Block-Diagonal Attention Mask + Factorized 2D RoPE
      </text>
      <text x="595" y="182" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        No 224×224 aspect squashing; preserves small OCR text &amp; chart labels
      </text>
      <text x="595" y="198" textAnchor="middle" fontSize="7.5" fill="var(--teal)">
        FlashAttention varlen (cu_seqlens) avoids padding waste!
      </text>
    </svg>
  );
}

export const hierarchicalSelfSupervisedAndAnyResTopic: Topic = {
  id: 'hierarchical-ssl-and-anyres',
  number: '6.2',
  title: 'Swin Transformer, DINOv2 & Native-Resolution Packing',
  summary:
    'Hierarchical shifted-window Swin Transformers (O(M²N) scaling + Patch Merging), DINOv2 self-supervised semantic parts & register tokens, and 2024–2026 AnyRes / NaViT native packing.',
  status: 'ready',
  sections: [
    {
      id: 'swin-shifted-window-transformer',
      number: '6.2.1',
      title: 'Shifted-Window Swin Transformer: Linear Attention & Hierarchical Pyramids',
      depth: 'mechanism',
      summary:
        'How Swin cuts ViT’s O(N²) complexity to linear O(M²N), why alternating W-MSA and SW-MSA enables cross-window interaction, and how cyclic shifting + attention masking keeps GPU batching uniform.',
      prerequisites: ['Section 6.1.2 (ViT O(N²) scaling)'],
      terms: ['Swin Transformer', 'W-MSA', 'SW-MSA', 'Cyclic Shift', 'Patch Merging', 'Relative Position Bias'],
      slides: [
        {
          id: 'swin-vocab-primer',
          title: 'Fixing ViT for Dense Vision: Swin Transformer Vocabulary Primer',
          subtitle: 'Stage 1 · Bringing CNN pyramids and linear complexity to Vision Transformers',
          tag: 'Mechanism · Section 6.2.1',
          fragments: 2,
          takeaway:
            'Swin computes self-attention strictly inside M×M local windows (linear O(M²N) in image area) and builds a 4-stage pyramid via 2×2 Patch Merging.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.87rem' }}>
                  <strong>Two Flaws of Vanilla ViT for Detection &amp; Segmentation:</strong> (1) Single coarse{' '}
                  <MathFormula tex="1/16" /> scale misses tiny objects; (2) Global attention at stride <MathFormula tex="4" />{' '}
                  costs <MathFormula tex="(56\times 56)^2 \approx 9.8\text{M}" /> dot products per head!
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">W-MSA (Window Multi-Head Self-Attention)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Partition the <MathFormula tex="H\times W" /> feature grid into non-overlapping{' '}
                    <MathFormula tex="M\times M" /> windows (default <MathFormula tex="M=7" />). Attention runs only
                    inside each window (<MathFormula tex="49\times 49" />), making total cost{' '}
                    <strong>linear</strong> in token count <MathFormula tex="N" />!
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">SW-MSA (Shifted-Window MSA)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    W-MSA alone traps information inside separate boxes. Every odd layer shifts window borders by{' '}
                    <MathFormula tex="(\lfloor M/2\rfloor, \lfloor M/2\rfloor)" /> pixels so neighboring windows bridge
                    together!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Cyclic Shift + Block Attention Mask</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of padding 9 irregular edge-clipped windows, <code>torch.roll</code> shifts top/left
                      strips around to the bottom/right—preserving uniform <MathFormula tex="M\times M" /> batches—and
                      adds <MathFormula tex="-\infty" /> to the attention mask between non-adjacent wrapped strips.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Patch Merging (Hierarchical Pyramid)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Between stages, concatenate each <MathFormula tex="2\times 2" /> group of neighboring tokens (
                      <MathFormula tex="4C" /> channels) and project linearly to <MathFormula tex="2C" /> channels—halving
                      height/width (<MathFormula tex="1/4 \to 1/8 \to 1/16 \to 1/32" />) just like ResNet!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Relative Position Bias B ∈ ℝ^(M²×M²)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Inside each window, Swin adds a learned relative offset bias <MathFormula tex="B(\Delta x, \Delta y)" />{' '}
                    directly to <MathFormula tex="QK^T / \sqrt{d}" />, encoding exact 2D relative displacement regardless of
                    image resolution.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Swin marries both worlds: within a local <MathFormula tex="7\times 7" /> window it
                keeps dynamic input-dependent attention weights (unlike CNN’s fixed kernels), while alternating W-MSA
                and SW-MSA + Patch Merging recovers translation-aware multi-scale feature maps for FPN/Mask R-CNN.
              </p>
            </>
          ),
          terms: ['Swin Transformer', 'W-MSA', 'SW-MSA', 'Cyclic Shift', 'Patch Merging', 'Relative Position Bias'],
        },
        {
          id: 'swin-diagram-walkthrough',
          title: 'Visualizing SW-MSA Cyclic Shift & Masking',
          subtitle: 'Stage 2 · Why cyclic rolling avoids padding 9 irregular windows without leaking border pixels',
          tag: 'Mechanism · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Cyclic rolling turns 9 mismatched shifted sub-windows back into 4 uniform M×M windows, while an additive −∞ mask prevents opposite image borders from attending to each other.',
          visual: <SwinShiftedWindowSvg />,
          notes: (
            <>
              <p>
                Follow the three panels left to right. In <strong>Layer ℓ (W-MSA)</strong>, the grid splits neatly into
                4 non-overlapping <MathFormula tex="M\times M" /> windows (A, B, C, D). Tokens in A never see tokens in B.
              </p>
              <p>
                In <strong>Layer ℓ+1</strong>, if you naively shift the grid by <MathFormula tex="M/2" />, the border
                pieces break into 9 uneven rectangles (middle panel)—forcing either slow variable-length kernels or
                zero-padding all 9 boxes up to <MathFormula tex="M\times M" /> (<MathFormula tex="2.25\times" /> wasted
                FLOPs!). Instead, Swin performs a <strong>cyclic roll</strong> (right panel): the top strip wraps to the
                bottom and the left strip wraps to the right, creating exactly 4 full <MathFormula tex="M\times M" />{' '}
                windows. An additive attention mask (<MathFormula tex="0" /> inside contiguous regions,{' '}
                <MathFormula tex="-\infty" /> across the dashed cyclic seam) stops the left edge of the photo from
                attending to the right edge—then an inverse roll restores original spatial alignment!
              </p>
            </>
          ),
        },
        {
          id: 'swin-complexity-worked',
          title: 'Worked Complexity: Global MSA vs. Swin W-MSA on a 56×56 Stage-1 Grid',
          subtitle: 'Stage 3 · Exact arithmetic proving the ~64× attention speedup at stride 4',
          tag: 'Mechanism · Section 6.2.1',
          fragments: 1,
          takeaway:
            'At Stage 1 (56×56 = 3,136 tokens, C=96, M=7), global attention spends 1.89B MACs in QKᵀ+AttnV alone, while W-MSA spends only 29.5M MACs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Stage-1 Feature Map: H=W=56 (N = 3,136 tokens), C = 96, Window M = 7</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Global MSA Cost: 4NC² + 2N²C</span>
                    <strong className="mono" style={{ color: 'var(--danger)' }}>
                      0.116B + 1.889B = 2.005B MACs
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Swin W-MSA Cost: 4NC² + 2M²NC (M² = 49)</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      0.116B + 0.0295B = 0.145B MACs
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Spatial Attention Speedup (2N²C / 2M²NC = N / M²)</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      3,136 / 49 = 64.0× cheaper!
                    </strong>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="SwinV2 Scaling Fix: Scaled Cosine Attention & Log-Spaced CPB">
                  In SwinV1, dot-product logits + raw relative bias tables saturated or diverged when scaling models to
                  3B parameters or fine-tuning at larger window sizes <MathFormula tex="M" />. <strong>SwinV2</strong>{' '}
                  (CVPR 2022) replaced <MathFormula tex="QK^T" /> with normalized cosine similarity{' '}
                  <MathFormula tex="\cos(q_i, k_j) / \tau" /> plus a small MLP on log-spaced relative coordinates{' '}
                  <MathFormula tex="\log(1 + |\Delta x|)" />, transferring smoothly across arbitrary window sizes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look closely at that ratio: <MathFormula tex="N / M^2 = 3136 / 49 = 64\times" />. Even better, total
              layer MACs drop from <MathFormula tex="2.005\text{B}" /> to <MathFormula tex="0.145\text{B}" /> (nearly{' '}
              <MathFormula tex="14\times" /> faster overall), making dense <MathFormula tex="1/4" />-resolution
              Transformer pyramids completely practical on standard GPUs!
            </p>
          ),
          references: [
            {
              label: 'Swin Transformer: Hierarchical Vision Transformer using Shifted Windows',
              authors: 'Liu et al.',
              venue: 'ICCV (Best Paper)',
              year: 2021,
            },
          ],
        },
        {
          id: 'swin-check',
          title: 'Retrieval Check: Swin Cyclic Shift & Attention Masking',
          subtitle: 'Diagnose why SW-MSA needs both torch.roll and an additive mask',
          tag: 'Check · Section 6.2.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An engineer implements Swin's shifted-window attention (SW-MSA) using cyclic torch.roll(-M//2, dims=(1,2)) to keep all windows at uniform M×M shape, but forgets to pass the additive attention mask."
              prompt="What bug occurs during forward and backward passes?"
              options={[
                {
                  id: 'a',
                  label: 'Shape mismatch crash because cyclic rolling changes the tensor height and width',
                  detail: 'torch.roll preserves exact tensor dimensions',
                },
                {
                  id: 'b',
                  label: 'All windows collapse back into unshifted W-MSA windows',
                  detail: 'The windows remain shifted, but wrap-around seams are unmasked',
                },
                {
                  id: 'c',
                  label: 'Tokens on opposite borders of the image (e.g., far-left and far-right edges) erroneously attend to each other inside wrapped windows',
                  detail: 'Without the −∞ mask, cyclic shift connects physically unrelated border regions',
                },
                {
                  id: 'd',
                  label: 'Patch Merging stops halving spatial resolution at stage transitions',
                  detail: 'Patch Merging is a separate layer between stages',
                },
              ]}
              correctId="c"
              explanation="Cyclic rolling moves the top and left strips of the feature map to the bottom and right solely for uniform batched M×M GPU computation. Without the additive −∞ mask separating the wrapped strips inside those border windows, unrelated opposite image borders exchange features directly."
            />
          ),
          notes: (
            <p>
              Remember: the cyclic shift is a <em>compute layout optimization</em>, not a toroidal topology assumption!
              The mask enforces true planar image boundaries.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dinov2-and-anyres-navit',
      number: '6.2.2',
      title: 'DINOv2 Self-Supervised Parts & 2024–2026 AnyRes / NaViT Packing',
      depth: 'sota',
      summary:
        'Why DINOv2 emerges semantic part segmentation without labels, how Register tokens eliminate attention artifacts, and how AnyRes & NaViT solve aspect distortion and OCR loss in modern VLMs.',
      prerequisites: ['Section 6.1.2 (ViT)', 'Self-attention and rotary position embeddings (RoPE)'],
      terms: ['DINOv2', 'iBOT', 'Register Tokens', 'AnyRes', 'NaViT', '2D RoPE'],
      slides: [
        {
          id: 'dinov2-navit-vocab',
          title: 'Self-Supervised Vision & Native Resolution: Vocabulary Primer',
          subtitle: 'Stage 1 · Moving beyond fixed 224×224 supervised classification checkpoints',
          tag: 'SOTA · Section 6.2.2',
          fragments: 1,
          takeaway:
            'DINOv2 learns dense geometry and semantic parts via multi-crop student–teacher self-distillation + register tokens, while AnyRes/NaViT handle arbitrary aspect ratios without squashing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">DINOv2 (Self-Distillation + iBOT)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Trains a Student ViT against an Exponential Moving Average (EMA) Teacher on 142M curated images
                    (<code>LVD-142M</code>) with <strong>zero text labels</strong>: combines image-level{' '}
                    <code>[CLS]</code> cross-view matching (DINO) + patch-level masked token prediction (
                    <code>iBOT</code>) + <code>KoLeo</code> entropy spreading.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Register Tokens (Darcet et al., ICLR 2024)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Large ViTs (<code>ViT-L/G</code>) spontaneously hijack uniform sky/grass background patches as
                    scratchpad memory, creating huge norm spikes (<MathFormula tex="&gt;10\times" /> normal). Appending 4
                    extra throwaway <strong>register tokens</strong> absorbs global scratchpad storage, leaving crisp
                    object attention maps!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      AnyRes (LLaVA-NeXT / Dynamic Tiling)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Wraps a frozen square encoder (like CLIP-336 or SigLIP-384) by slicing high-res documents into a
                      grid of native-scale crops plus one downsampled global thumbnail tile.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      NaViT &amp; 2D RoPE (Qwen2-VL / SigLIP-2 NaFlex)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Patch n&apos; Pack:</strong> Never resize or tile into squares! Keep each image’s exact
                      aspect grid <MathFormula tex="H_p \times W_p" />, encode coordinates with <strong>2D RoPE</strong>,
                      and pack multiple images end-to-end in one sequence using block-diagonal attention masks.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did <strong>DINOv2</strong> become the de facto frozen spatial backbone for robotics, monocular depth
                (Depth Anything V2), 3D reconstruction (VGGT/DUSt3R), and dense tracking? Because contrastive text models
                like CLIP throw away fine spatial details (the word “dog” says nothing about left paw vs. ear), whereas
                DINOv2’s patch-level <code>iBOT</code> objective forces every <MathFormula tex="14\times 14" /> patch to
                encode exact local part semantics and geometry!
              </p>
            </>
          ),
          terms: ['DINOv2', 'iBOT', 'Register Tokens', 'AnyRes', 'NaViT', '2D RoPE'],
        },
        {
          id: 'dinov2-navit-diagram',
          title: 'DINOv2 Self-Distillation & AnyRes/NaViT Packing Architecture',
          subtitle: 'Stage 2 · Guided walkthrough of teacher-student EMA + native sequence packing',
          tag: 'SOTA · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Combining EMA masked patch distillation with register tokens yields clean dense features, while NaViT sequence packing eliminates both aspect distortion and padding waste.',
          visual: <Dinov2AndNavitSvg />,
          notes: (
            <>
              <p>
                On the left, note how <strong>DINOv2</strong> avoids representation collapse (both networks outputting a
                constant vector): the Teacher applies <strong>Sinkhorn–Knopp centering</strong> across the batch, while
                the Student optimizes both global view consistency and local masked patch prediction (predicting Teacher
                embeddings at masked patch positions). Adding 4 <code>[REG]</code> tokens at input and discarding them at
                output cleans up dense PCA maps immediately.
              </p>
              <p>
                On the right, contrast <strong>AnyRes</strong> (used when retrofitting fixed-size CLIP/SigLIP encoders in
                LLaVA-NeXT/InternVL) against native <strong>NaViT / 2D RoPE</strong> encoders (used in Qwen2-VL,
                Qwen2.5-VL, Pixtral, and SigLIP-2 NaFlex). AnyRes introduces seam boundaries between tiles and padding
                overhead on odd aspect ratios; NaViT natively processes any <MathFormula tex="W\times H" /> with zero
                tiling seams!
              </p>
            </>
          ),
        },
        {
          id: 'navit-worked-example',
          title: 'Worked Example: NaViT Sequence Packing vs. Square Resize on OCR Receipts',
          subtitle: 'Stage 3 · Why 224×224 squashing destroys 12 px text while NaViT keeps exact legibility',
          tag: 'Internals · Section 6.2.2',
          fragments: 1,
          takeaway:
            'Packing a 1024×256 receipt (1,024 tokens) and a 384×768 portrait (1,152 tokens) into one 2,176-token sequence preserves 100% native glyph height with zero aspect distortion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Batch of 2 Extreme Aspect Images (Patch Size P = 16)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Img A: 1024×256 Receipt (12 px font)</th>
                      <th>Img B: 384×768 Portrait</th>
                      <th>Attention &amp; Waste</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">Square 224×224</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>14×14=196 tok · font → 2.6 px!</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>14×14=196 tok · 2× stretched</td>
                      <td className="mono">OCR unreadable</td>
                    </tr>
                    <tr>
                      <td className="mono">Pad to Max (1024×768)</td>
                      <td className="mono">64×48 = 3,072 tok (67% zeros!)</td>
                      <td className="mono">64×48 = 3,072 tok (62% zeros!)</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>18.9M wasted attn ops</td>
                    </tr>
                    <tr>
                      <td className="mono">NaViT Packing</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        64×16 = 1,024 tok (12 px font intact!)
                      </td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        24×48 = 1,152 tok (0% distortion)
                      </td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>2,176 tok total · 0% waste</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>FlashAttention Variable-Length Kernels:</strong> Using <code>flash_attn_varlen_func</code>{' '}
                    with cumulative sequence offsets <code>cu_seqlens = [0, 1024, 2176]</code> computes attention strictly
                    within each image’s block (<MathFormula tex="1024^2 + 1152^2 = 2.38\text{M}" /> ops) instead of{' '}
                    <MathFormula tex="2176^2 = 4.73\text{M}" />—saving both compute and cross-image leakage!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look closely at the middle row vs. the bottom row: simply padding every image in a batch to the largest
              height and width (<MathFormula tex="1024\times 768" />) burns <MathFormula tex="65\%" /> of GPU compute on
              empty black borders! NaViT’s sequence packing + <code>varlen</code> FlashAttention + 2D RoPE is now the
              universal standard in 2024–2026 multimodal encoders (Qwen2.5-VL, Pixtral, Gemma 3 / SigLIP-2 NaFlex).
            </p>
          ),
        },
        {
          id: 'dinov2-production-triage',
          title: '2024–2026 SOTA & Staff Production Triage for Visual Backbones',
          subtitle: 'Stage 4 · Choosing, freezing, and debugging modern encoders in production pipelines',
          tag: 'SOTA · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Frozen DINOv2 excels at geometry/parts, CLIP/SigLIP-2 excels at text-aligned semantics, and token dropping/packing caps dynamic-resolution latency spikes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="research" title="2024–2026 Backbone Convergence: DINOv2 + SigLIP-2 + Native Resolution">
                Modern systems often fuse complementary priors rather than betting on one backbone: <strong>DINOv2</strong>{' '}
                (and 2025 <code>DINOv2-with-Registers</code> / <code>RADIO</code> multi-teacher distillation) dominates
                dense correspondence, depth, and robotic manipulation; <strong>SigLIP / SigLIP-2 NaFlex</strong>{' '}
                combines sigmoid contrastive captioning + self-distillation + native aspect packing for VLMs; and{' '}
                <strong>Cambrian-1 / Eagle</strong> concatenate multi-backbone features (CLIP + DINOv2 + ConvNeXt) so
                VLMs never lose spatial precision.
              </Callout>

              <Callout kind="pitfall" title="Production Tail-Latency Trap with Dynamic Native Resolution">
                Allowing arbitrary user uploads (e.g., a 6000×4000 scan) into an uncapped NaViT encoder generates{' '}
                <MathFormula tex="375 \times 250 = 93,750" /> visual tokens—causing OOM or 10-second p99 latency spikes!
                Production deployments enforce a strict <strong>pixel-budget clamp</strong> (e.g.,{' '}
                <code>max_pixels = 1024 * 1024</code>, proportional area downscale preserving aspect ratio to multiples
                of <MathFormula tex="P\cdot 2" /> for token merging) and optional <strong>token dropout</strong> during
                training.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              One subtle engineering rule for dynamic-resolution VLMs: if your vision-to-LLM projector merges{' '}
              <MathFormula tex="2\times 2" /> adjacent ViT patches into one LLM token (as Qwen2-VL and InternVL do to cut
              LLM context length by <MathFormula tex="4\times" />), your image dimensions must be rounded to multiples of{' '}
              <MathFormula tex="2P" /> (e.g., <MathFormula tex="28\text{ px}" /> for <MathFormula tex="P=14" />) before
              encoding!
            </p>
          ),
          references: [
            {
              label: 'DINOv2: Learning Robust Visual Features without Supervision',
              authors: 'Oquab et al.',
              venue: 'TMLR',
              year: 2024,
            },
            {
              label: 'Vision Transformers Need Registers',
              authors: 'Darcet et al.',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: "NaViT: Patch n' Pack — Vision Transformers for Any Aspect Ratio and Resolution",
              authors: 'Dehghani et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
          ],
        },
        {
          id: 'dinov2-navit-check',
          title: 'Retrieval Check: DINOv2 Registers & NaViT Native Packing',
          subtitle: 'Verify why register tokens fix ViT artifacts and how NaViT avoids cross-image leakage',
          tag: 'Check · Section 6.2.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You inspect the patch attention maps of a large ViT-G/14 model on an outdoor street photo and notice 5 random sky pixels have 15× larger feature norms than any foreground car or pedestrian."
              prompt="What is happening and what architectural fix resolves it cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'The sky pixels are corrupted by JPEG artifacts; switching from LayerNorm to BatchNorm fixes it',
                  detail: 'Happens even on lossless PNGs in large ViTs',
                },
                {
                  id: 'b',
                  label: 'The large ViT repurposed redundant low-information background patches as global scratchpad registers; adding 4 learnable [REG] tokens absorbs those spikes and restores clean dense maps',
                  detail: 'Darcet et al. (ICLR 2024) showed register tokens eliminate outlier patch norms',
                },
                {
                  id: 'c',
                  label: 'Removing positional embeddings forces every patch to maintain equal norm',
                  detail: 'Removing positional embeddings destroys spatial structure',
                },
                {
                  id: 'd',
                  label: 'Increasing patch size from 14 to 64 eliminates high-norm outliers without losing detail',
                  detail: 'P=64 destroys dense localization detail',
                },
              ]}
              correctId="b"
              explanation="Darcet et al. discovered that sufficiently large/long-trained ViTs (including DINOv2 and CLIP) discard local details in uniform sky/grass tokens and hijack them to hold global image summary state. Appending 4 unused [REG] tokens gives the model dedicated scratchpad slots so spatial patch tokens stay clean."
            />
          ),
          notes: (
            <p>
              Register tokens add negligible overhead (4 extra tokens out of 256+ patches = &lt;2% FLOPs) while
              dramatically improving unsupervised object discovery, dense segmentation, and PCA visualizations.
            </p>
          ),
        },
      ],
    },
    {
      id: 'backbone-lab-section',
      number: '6.2.3',
      title: 'Interactive Lab: ViT/Swin Shifted Windows & NaViT Native Packing',
      depth: 'internals',
      summary:
        'Click patches inside Swin’s cyclic-shifted 8×8 grid to inspect attention masks, compare O(N²) vs. O(M²N) memory, and test AnyRes vs. NaViT packing on mixed-aspect batches.',
      prerequisites: ['Sections 6.1.2, 6.2.1, and 6.2.2'],
      terms: ['W-MSA', 'SW-MSA', 'NaViT', 'AnyRes'],
      slides: [
        {
          id: 'patchify-swin-lab-slide',
          title: 'Interactive Lab: Patchify, Swin Cyclic Masks & NaViT Packing',
          subtitle: 'Experiment with resolution, patch size, shifted-window masks, and aspect packing',
          tag: 'Interactive Lab · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Swin cuts stride-4 attention memory by N/M², while NaViT sequence packing preserves native OCR legibility with zero aspect distortion.',
          visual: <PatchifySwinBackboneLab />,
          notes: (
            <>
              <p>
                <strong>Tab 1 (ViT vs. Swin):</strong> Switch to <em>SW-MSA (Cyclic Shift + Mask)</em> and click patch{' '}
                <code>(5, 5)</code> vs. <code>(7, 7)</code> inside the bottom-right 4×4 window. Watch how the{' '}
                <strong style={{ color: 'var(--danger)' }}>−∞</strong> cells block attention between the original
                interior and the cyclic-wrapped border strips! Then slide Input Resolution up to <code>1024px</code> and
                compare ViT’s <MathFormula tex="N^2" /> MB vs. Swin’s linear <MathFormula tex="N M^2" /> MB.
              </p>
              <p>
                <strong>Tab 2 (AnyRes &amp; NaViT):</strong> Compare <em>Square 224×224 Squash</em> (receipt text drops
                to 22% scale!) against <em>NaViT Patch n&apos; Pack</em>, which retains 100% scale and 0% padding waste
                within the sequence budget.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
