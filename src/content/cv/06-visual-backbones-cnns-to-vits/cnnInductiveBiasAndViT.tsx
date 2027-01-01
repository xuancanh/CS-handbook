import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

const VIT_PATCHIFY_CODE = `import torch
import torch.nn as nn
import torch.nn.functional as F

class ViTPatchEmbed(nn.Module):
    def __init__(self, patch_size=16, in_chans=3, embed_dim=768, num_patches=196):
        super().__init__()
        # Patchify + Linear Projection is mathematically identical to stride-P Conv2d!
        self.proj = nn.Conv2d(in_chans, embed_dim, kernel_size=patch_size, stride=patch_size)
        self.cls_token = nn.Parameter(torch.zeros(1, 1, embed_dim))
        self.pos_embed = nn.Parameter(torch.randn(1, 1 + num_patches, embed_dim) * 0.02)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # x: (B, 3, 224, 224) -> (B, 768, 14, 14) -> (B, 196, 768)
        x = self.proj(x).flatten(2).transpose(1, 2)
        cls = self.cls_token.expand(x.shape[0], -1, -1)
        x = torch.cat([cls, x], dim=1) # (B, 197, 768)
        return x + interpolate_pos_embed(self.pos_embed, x.shape[1] - 1)`;

function ResNetVsConvNeXtSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between ResNet-50 bottleneck block and ConvNeXt inverted depthwise bottleneck block"
    >
      <defs>
        <marker id="bkArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        CNN Block Evolution: ResNet-50 Bottleneck vs. ConvNeXt Modernized Block (Liu et al., CVPR 2022)
      </text>

      {/* Left: ResNet-50 */}
      <rect x="24" y="44" width="366" height="178" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        ResNet-50 Bottleneck (4× Shrink → 3×3 → 4× Expand)
      </text>

      <rect x="42" y="78" width="74" height="122" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="79" y="130" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">1×1 Conv</text>
      <text x="79" y="146" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">256 → 64</text>
      <text x="79" y="162" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">BN + ReLU</text>

      <line x1="118" y1="139" x2="144" y2="139" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#bkArr)" />

      <rect x="148" y="96" width="84" height="86" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="190" y="130" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--teal)">3×3 Dense</text>
      <text x="190" y="146" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">64 → 64</text>
      <text x="190" y="162" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">BN + ReLU</text>

      <line x1="234" y1="139" x2="260" y2="139" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#bkArr)" />

      <rect x="264" y="78" width="108" height="122" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="318" y="130" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">1×1 Conv + Skip</text>
      <text x="318" y="146" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">64 → 256</text>
      <text x="318" y="162" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">BN + Add + ReLU</text>

      {/* Right: ConvNeXt */}
      <rect x="408" y="44" width="368" height="178" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="592" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        ConvNeXt Block (7×7 Depthwise → 4× Inverted MLP)
      </text>

      <rect x="424" y="88" width="88" height="102" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="468" y="124" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">7×7 DW Conv</text>
      <text x="468" y="141" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">96 → 96 (g=96)</text>
      <text x="468" y="157" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">LayerNorm only</text>

      <line x1="514" y1="139" x2="540" y2="139" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#bkArr)" />

      <rect x="544" y="76" width="102" height="126" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="595" y="122" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">1×1 Expand 4×</text>
      <text x="595" y="139" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">96 → 384</text>
      <text x="595" y="156" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">GELU (only 1 act!)</text>

      <line x1="648" y1="139" x2="674" y2="139" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#bkArr)" />

      <rect x="678" y="88" width="84" height="102" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="720" y="124" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">1×1 Project</text>
      <text x="720" y="141" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">384 → 96</text>
      <text x="720" y="157" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">LayerScale + Skip</text>
    </svg>
  );
}

function ViTAndDeiTSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Vision Transformer patch embedding, positional encoding, CLS token, and DeiT distillation token pipeline"
    >
      <defs>
        <marker id="vitArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Vision Transformer (ViT-B/16) &amp; DeiT Distillation Token Pipeline
      </text>

      {/* Image Grid */}
      <rect x="24" y="56" width="112" height="112" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      {[1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={24 + i * 28} y1="56" x2={24 + i * 28} y2="168" stroke="var(--teal)" strokeOpacity="0.45" />
          <line x1="24" y1={56 + i * 28} x2="136" y2={56 + i * 28} stroke="var(--teal)" strokeOpacity="0.45" />
        </g>
      ))}
      <text x="80" y="186" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--teal)">224×224×3 Image</text>
      <text x="80" y="200" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">14×14 = 196 patches</text>

      <line x1="140" y1="112" x2="174" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vitArr)" />

      {/* Linear Projection + Pos + Tokens */}
      <rect x="178" y="48" width="182" height="148" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="269" y="68" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--text)">Patch Projection + Tokens</text>
      <rect x="192" y="80" width="154" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="269" y="96" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">[CLS] (1 × D) · Supervised</text>
      <rect x="192" y="110" width="154" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="269" y="126" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">[DIST] (1 × D) · DeiT Teacher</text>
      <rect x="192" y="140" width="154" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="269" y="158" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">Patches 1..196 (768→D)</text>
      <text x="269" y="174" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">+ Learned 1D Pos Embed E_pos</text>

      <line x1="364" y1="122" x2="398" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vitArr)" />

      {/* Transformer Encoder */}
      <rect x="402" y="54" width="176" height="136" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="490" y="75" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">L× Transformer Blocks</text>
      <text x="490" y="98" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">z&apos; = MSA(LN(z)) + z</text>
      <text x="490" y="116" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">z_out = MLP(LN(z&apos;)) + z&apos;</text>
      <rect x="420" y="132" width="140" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="490" y="150" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--danger)">Global All-to-All MSA</text>
      <text x="490" y="166" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">Cost: O(N²·D + N·D²)</text>

      <line x1="582" y1="122" x2="616" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vitArr)" />

      {/* Heads */}
      <rect x="620" y="58" width="156" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="698" y="80" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">CE Loss ([CLS])</text>
      <text x="698" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Ground-truth class labels</text>

      <rect x="620" y="128" width="156" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="698" y="150" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">Distill Loss ([DIST])</text>
      <text x="698" y="168" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">RegNet CNN hard teacher!</text>
    </svg>
  );
}

export const cnnInductiveBiasAndViTTopic: Topic = {
  id: 'cnn-inductive-bias-and-vit',
  number: '6.1',
  title: 'Spatial Inductive Biases: ResNet/ConvNeXt vs. ViT & DeiT',
  summary:
    'Translation equivariance and hierarchical pyramids in ResNet and ConvNeXt vs. global patchified self-attention in Vision Transformers, O(N²) token scaling, and DeiT distillation.',
  status: 'ready',
  sections: [
    {
      id: 'cnn-inductive-bias-resnet-convnext',
      number: '6.1.1',
      title: 'Inductive Biases in ResNet & ConvNeXt: Equivariance & Spatial Pyramids',
      depth: 'concept',
      summary:
        'What spatial inductive bias means mathematically, how ResNet bottlenecks evolved into ConvNeXt inverted 7×7 depthwise blocks, and why CNNs excel in low-data regimes.',
      prerequisites: ['Basic 2D convolution & feature maps'],
      terms: [
        'Inductive Bias',
        'Translation Equivariance',
        'Spatial Pyramid',
        'Depthwise Convolution',
        'ConvNeXt',
        'Inverted Bottleneck',
      ],
      slides: [
        {
          id: 'cnn-bias-vocab-primer',
          title: 'What Makes CNNs Data-Efficient? Inductive Bias & Vocabulary Primer',
          subtitle: 'Stage 1 · Built-in geometric priors before seeing a single training pixel',
          tag: 'Concept · Section 6.1.1',
          fragments: 2,
          takeaway:
            'CNNs bake locality, translation equivariance, and multi-scale pyramids directly into layer wiring, drastically cutting sample complexity compared to unguided attention.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.87rem' }}>
                  <strong>Core Question:</strong> Why can a ResNet reach ~76% ImageNet accuracy from scratch on 1.2M
                  images with minimal augmentation, whereas a vanilla Vision Transformer overfits unless trained on 300M
                  images (or heavily regularized)?
                </div>
              </div>

              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">1. Translation Equivariance</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Sliding weights across space means shifting the input image by <MathFormula tex="\delta" /> shifts the
                    output feature map identically: <MathFormula tex="f(T_\delta x) = T_\delta f(x)" />. An edge filter
                    learned in the top-left automatically works in the bottom-right!
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">2. Spatial Locality</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A <MathFormula tex="3\times 3" /> or <MathFormula tex="7\times 7" /> kernel forces early layers to
                    aggregate adjacent pixels first (edges → textures → parts), matching the local statistical structure
                    of natural images.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">3. Hierarchical Spatial Pyramid</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Strided stages downsample resolution (<MathFormula tex="1/4 \to 1/8 \to 1/16 \to 1/32" />) while
                    widening channels (<MathFormula tex="96 \to 192 \to 384 \to 768" />), naturally supplying multi-scale
                    features for detectors.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Inductive Bias Trade-Off</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)' }}>
                    <strong>Strong Inductive Bias (CNNs):</strong> Fast convergence on small/medium datasets, native
                    multi-scale resolution, but finite local receptive field per layer.{' '}
                    <strong>Weak Inductive Bias (ViTs):</strong> Global interaction from Layer 1 and higher capacity at
                    100M+ scale, but must <em>learn</em> spatial adjacency from scratch.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    ConvNeXt (2022): Proving Transformers Won Mostly on Macro-Design, Not Attention!
                  </div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)' }}>
                    By borrowing Swin/Transformer design choices—a patchify <MathFormula tex="4\times 4" /> stride-4
                    stem, <MathFormula tex="7\times 7" /> depthwise spatial mixing, LayerNorm, GELU, and an inverted{' '}
                    <MathFormula tex="4\times" /> bottleneck—a pure CNN (<strong>ConvNeXt</strong>) matched Swin
                    Transformer accuracy at identical FLOPs!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the precise distinction between <strong>translation equivariance</strong> and{' '}
                <strong>translation invariance</strong>. Convolution is <em>equivariant</em>: if a cat moves 10 pixels
                right, its feature activation moves 10 pixels right (ignoring boundary padding and stride aliasing).
                Global Average Pooling at the very end converts that equivariant map into an <em>invariant</em>{' '}
                classification vector.
              </p>
              <p>
                For years, researchers attributed ViT/Swin gains solely to dynamic self-attention weights.{' '}
                <strong>ConvNeXt</strong> (Liu et al., 2022) ran a landmark ablation: starting from ResNet-50 and
                incrementally applying modern training recipes (AdamW, 300 epochs, Mixup/CutMix) + Transformer
                macro-design choices closed the gap completely without a single attention layer!
              </p>
            </>
          ),
          terms: ['Inductive Bias', 'Translation Equivariance', 'Spatial Pyramid', 'ConvNeXt'],
        },
        {
          id: 'resnet-vs-convnext-diagram',
          title: 'ResNet-50 Bottleneck vs. ConvNeXt Inverted Block',
          subtitle: 'Stage 2 · Guided walkthrough of channel width, kernel size, normalization, and activation placement',
          tag: 'Mechanism · Section 6.1.1',
          fragments: 0,
          takeaway:
            'ConvNeXt flips ResNet’s narrow-3×3 bottleneck into a wide 7×7 depthwise spatial mixer followed by a 4× inverted 1×1 MLP with fewer norms and activations.',
          visual: <ResNetVsConvNeXtSvg />,
          notes: (
            <>
              <p>
                Compare the shapes inside both blocks carefully. <strong>ResNet-50</strong> enters with 256 channels,
                squeezes down to 64 channels via <MathFormula tex="1\times 1" /> conv, runs a dense <MathFormula tex="3\times 3" />{' '}
                convolution across all <MathFormula tex="64\times 64" /> channel pairs, and expands back to 256 channels—putting
                BatchNorm + ReLU after every single layer (3 norms, 3 ReLUs).
              </p>
              <p>
                <strong>ConvNeXt</strong> mirrors a Transformer block directly: first, a <MathFormula tex="7\times 7" />{' '}
                <strong>depthwise convolution</strong> (<MathFormula tex="g = C = 96" />) mixes space per channel
                independently—acting just like a static local attention head! Next, a single <strong>LayerNorm</strong>{' '}
                normalizes across channels, and an <strong>inverted bottleneck</strong> (<MathFormula tex="96 \to 384 \to 96" />)
                with a single <strong>GELU</strong> performs cross-channel mixing—identical to a Transformer’s 4× FFN!
              </p>
            </>
          ),
          terms: ['Depthwise Convolution', 'Inverted Bottleneck'],
        },
        {
          id: 'cnn-block-arithmetic-worked',
          title: 'Worked Arithmetic: ResNet Dense 3×3 vs. ConvNeXt 7×7 Depthwise Block',
          subtitle: 'Stage 3 · Exact parameter and FLOP comparison on a 56×56 feature map',
          tag: 'Mechanism · Section 6.1.1',
          fragments: 1,
          takeaway:
            'Even with a 7×7 kernel (49 weights/channel), depthwise separation keeps spatial mixing under 3% of block FLOPs while tripling receptive field width.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">ConvNeXt Stage-1 Block (H=W=56, C=96, 4× MLP = 384)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Layer</th>
                      <th>Shape / Groups</th>
                      <th>Parameters</th>
                      <th>MACs (at 56×56 = 3,136 px)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">7×7 Depthwise Conv</td>
                      <td className="mono">96→96, g=96</td>
                      <td className="mono">96 × 49 = 4,704</td>
                      <td className="mono" style={{ color: 'var(--teal)', fontWeight: 700 }}>
                        4,704 × 3,136 = 14.7M (6.0%)
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">1×1 Expand MLP</td>
                      <td className="mono">96 → 384</td>
                      <td className="mono">96 × 384 = 36,864</td>
                      <td className="mono">36,864 × 3,136 = 115.6M (47%)</td>
                    </tr>
                    <tr>
                      <td className="mono">1×1 Project MLP</td>
                      <td className="mono">384 → 96</td>
                      <td className="mono">384 × 96 = 36,864</td>
                      <td className="mono">36,864 × 3,136 = 115.6M (47%)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.85rem' }}>
                    <strong>Key Takeaway:</strong> Total block = <strong>78,432 params</strong> and{' '}
                    <strong>245.9M MACs</strong>. Notice that upgrading the spatial kernel from <MathFormula tex="3\times 3" />{' '}
                    (864 params) to <MathFormula tex="7\times 7" /> (4,704 params) adds only 3,840 weights and 6% FLOPs,
                    whereas a <em>dense</em> <MathFormula tex="7\times 7" /> conv (<MathFormula tex="96\times 96\times 49" />)
                    would explode to 451,584 weights!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look at why ConvNeXt stopped at <MathFormula tex="7\times 7" />: depthwise conv has low arithmetic
              intensity (few FLOPs per byte loaded from SRAM/HBM), so kernels larger than <MathFormula tex="7\times 7" />{' '}
              become memory-bandwidth bound on standard GPUs without specialized Triton/CuDNN kernels (explored later in
              RepLKNet <MathFormula tex="31\times 31" />).
            </p>
          ),
        },
        {
          id: 'backbone-metric-comparison',
          title: 'Empirical Trade-Offs: ImageNet-1K Accuracy, Throughput & Scale Regime',
          subtitle: 'Stage 4 · Matching CNNs and Transformers at ~4.5G–17G FLOPs',
          tag: 'Internals · Section 6.1.1',
          fragments: 0,
          takeaway:
            'ConvNeXt-T and Swin-T hit ~81–82% on ImageNet-1K at ~4.5G FLOPs; pure ViT-B/16 needs 17.6G FLOPs and strong distillation or pretraining to stay competitive.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="ImageNet-1K Top-1 Accuracy (%) — ~28M–86M Parameter Backbones"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'ResNet-50 (25.6M, 4.1G FLOPs)', sublabel: '2015 recipe (90 ep SGD)', value: 76.1, displayValue: '76.1%', tone: 'accent' },
                  { label: 'ViT-B/16 (86M, 17.6G FLOPs)', sublabel: 'Trained from scratch on IN-1K only', value: 77.9, displayValue: '77.9%', tone: 'danger' },
                  { label: 'Swin-T (28.3M, 4.5G FLOPs)', sublabel: 'Shifted windows + pyramid', value: 81.3, displayValue: '81.3%', tone: 'teal' },
                  { label: 'DeiT-B/16 (86M, 17.6G FLOPs)', sublabel: 'Strong aug + RegNetY teacher', value: 83.4, displayValue: '83.4%', tone: 'warn' },
                  { label: 'ConvNeXt-T (28.6M, 4.5G FLOPs)', sublabel: 'Modernized pure CNN', value: 82.1, displayValue: '82.1%', tone: 'ok' },
                  { label: 'ConvNeXt-B (88.6M, 15.4G FLOPs)', sublabel: 'Pure CNN at ViT-B budget', value: 83.8, displayValue: '83.8%', tone: 'purple' },
                ]}
                footnote="Controlled comparison across ImageNet-1K (224×224) single-crop evaluation; ViT-B/16 jumps to 84.5%+ when pretrained on JFT-300M / ImageNet-21K."
              />

              <Callout kind="production" title="When to Pick ConvNeXt vs. ViT in Production">
                Choose <strong>ConvNeXt / Hybrid CNN-ViT</strong> (`FastViT`, `ConvNeXt-V2`) when running on edge NPUs/TensorRT
                at variable input aspect ratios, or when training from scratch on domain-specific medical/industrial
                datasets (&lt;500K images). Choose <strong>ViT / DINOv2 / SigLIP</strong> when leveraging massive
                web-scale pretrained weights for zero-shot transfer, VLM alignment, or global reasoning.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice the dramatic jump from vanilla <code>ViT-B/16</code> (77.9%) to <code>DeiT-B/16</code> (83.4%) with
              the exact same architecture! Because ViT lacks translation equivariance and locality priors, training it on
              only 1.28M ImageNet-1K images requires either heavy synthetic augmentation + CNN teacher distillation
              (DeiT) or 100M+ pretraining samples.
            </p>
          ),
          references: [
            {
              label: 'A ConvNet for the 2020s (ConvNeXt)',
              authors: 'Liu et al.',
              venue: 'CVPR',
              year: 2022,
            },
          ],
        },
        {
          id: 'cnn-bias-check',
          title: 'Retrieval Check: CNN Inductive Biases & ConvNeXt Design',
          subtitle: 'Verify why ConvNeXt scales kernel size safely and how translation equivariance works',
          tag: 'Check · Section 6.1.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An engineer upgrades a ConvNeXt block from 3×3 depthwise convolution to 7×7 depthwise convolution at C=128 channels, keeping the 1×1 inverted MLP (128 → 512 → 128) unchanged."
              prompt="Which statement accurately describes the architectural effect?"
              options={[
                {
                  id: 'a',
                  label: 'Parameters explode by (7/3)² ≈ 5.4× across the whole block because 7×7 dominates the MLP',
                  detail: 'Only the depthwise layer grows; the 1×1 MLP dominates total weights',
                },
                {
                  id: 'b',
                  label: 'The network loses translation equivariance because 7×7 kernels cover multiple strides',
                  detail: 'Depthwise conv with stride 1 remains strictly translation equivariant',
                },
                {
                  id: 'c',
                  label: 'LayerNorm cannot be used with 7×7 depthwise convolutions',
                  detail: 'ConvNeXt explicitly replaces BatchNorm with channel-wise LayerNorm',
                },
                {
                  id: 'd',
                  label: 'Spatial receptive field grows substantially while adding only 5,120 parameters (<4% of block weights), because depthwise weights scale as C·k² rather than C²·k²',
                  detail: '128 × (49 − 9) = 5,120 extra weights vs. 131,072 weights in the 1×1 MLP',
                },
              ]}
              correctId="d"
              explanation="Because depthwise convolution applies one k×k filter per channel independently (groups = C), going from 3×3 to 7×7 adds 128 × (49 − 9) = 5,120 weights—tiny compared to the two 1×1 MLP matrices (2 × 128 × 512 = 131,072 weights). Translation equivariance is preserved."
            />
          ),
          notes: (
            <p>
              Separating spatial mixing (depthwise <MathFormula tex="C k^2" />) from channel mixing (pointwise{' '}
              <MathFormula tex="C^2" />) is the algebraic trick shared across MobileNet, Xception, and ConvNeXt.
            </p>
          ),
        },
      ],
    },
    {
      id: 'vit-patch-embeddings-deit',
      number: '6.1.2',
      title: 'Vision Transformers (ViT): Patch Embeddings, O(N²) Scaling & DeiT',
      depth: 'mechanism',
      summary:
        'How ViT turns images into 1D token sequences via P×P patch projection, exact O(N²) attention memory derivation, bicubic positional interpolation, and DeiT CNN-teacher distillation.',
      prerequisites: ['Transformer Self-Attention QKᵀV', 'Section 6.1.1 (Inductive Bias)'],
      terms: ['Vision Transformer (ViT)', 'Patch Embedding', '[CLS] Token', 'DeiT', 'Distillation Token'],
      slides: [
        {
          id: 'vit-vocab-primer',
          title: 'Images as Token Sequences: ViT & DeiT Vocabulary Primer',
          subtitle: 'Stage 1 · Replacing convolutions with non-overlapping patch tokens and global attention',
          tag: 'Mechanism · Section 6.1.2',
          fragments: 1,
          takeaway:
            'ViT slices an H×W image into P×P patches, projects each patch linearly to dimension D, adds positional embeddings, and applies global Transformer self-attention.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Patchify &amp; Linear Projection (P = 16)</div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Split image <MathFormula tex="H \times W \times C" /> into <MathFormula tex="N = \frac{H}{P}\cdot\frac{W}{P}" />{' '}
                    non-overlapping <MathFormula tex="P\times P\times C" /> patches. Flatten each into a vector of length{' '}
                    <MathFormula tex="P^2 C = 16\cdot 16\cdot 3 = 768" /> and multiply by <MathFormula tex="E \in \mathbb{R}^{768\times D}" />.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">[CLS] Token &amp; Positional Embeddings</div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Because self-attention is <strong>permutation-equivariant</strong>, without positional embeddings a
                    shuffled jigsaw image gives the exact same output! ViT adds learned vectors{' '}
                    <MathFormula tex="\mathbf{E}_{\text{pos}} \in \mathbb{R}^{(N+1)\times D}" /> and prepends a learnable{' '}
                    <code>[CLS]</code> token to pool global semantics.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      O(N²) Quadratic Token Scaling
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Every patch attends to all <MathFormula tex="N" /> patches: attention scores form an{' '}
                      <MathFormula tex="N\times N" /> matrix. Doubling image width and height increases{' '}
                      <MathFormula tex="N" /> by <MathFormula tex="4\times" />, multiplying attention FLOPs and score
                      memory by <MathFormula tex="4^2 = 16\times" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      DeiT Distillation Token [DIST] (Touvron et al., 2021)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Adds a second learnable token <code>[DIST]</code> trained to match the hard argmax class predicted
                      by a <strong>CNN teacher (RegNetY-16GF)</strong>—transferring CNN inductive bias into a pure ViT
                      trained solely on ImageNet-1K!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                One common misconception: ViT’s patch embedding is <em>not</em> fundamentally different from a single
                convolution—it is literally a <MathFormula tex="P\times P" /> convolution with{' '}
                <MathFormula tex="\text{stride} = P" />! The real architectural break happens immediately after: there
                are no more convolutions, no spatial downsampling stages, and every token interacts directly with every
                other token across the image starting at Layer 1.
              </p>
              <p>
                In <strong>DeiT</strong>, keeping <code>[DIST]</code> separate from <code>[CLS]</code> outperformed
                distilling directly into <code>[CLS]</code>, because the cosine similarity between <code>[CLS]</code>{' '}
                and <code>[DIST]</code> converges to ~0.93—close enough to share features, yet distinct enough to learn
                complementary cues from ground-truth labels and the CNN teacher.
              </p>
            </>
          ),
          terms: ['Vision Transformer (ViT)', 'Patch Embedding', '[CLS] Token', 'DeiT', 'Distillation Token'],
        },
        {
          id: 'vit-deit-diagram',
          title: 'ViT-B/16 & DeiT Dual-Head Architecture Diagram',
          subtitle: 'Stage 2 · Guided walkthrough from 14×14 patch grid to global self-attention and dual supervision',
          tag: 'Mechanism · Section 6.1.2',
          fragments: 0,
          takeaway:
            'A standard ViT maintains a constant 1/16 spatial token grid throughout all L=12 layers, trading hierarchical multi-scale pyramids for global token-to-token routing.',
          visual: <ViTAndDeiTSvg />,
          notes: (
            <>
              <p>
                Trace the data shapes from left to right for <code>ViT-B/16</code> (<MathFormula tex="D=768" />, 12 heads,
                12 layers). A <MathFormula tex="224\times 224\times 3" /> image slices into{' '}
                <MathFormula tex="14\times 14 = 196" /> patches. Prepending <code>[CLS]</code> (and <code>[DIST]</code>{' '}
                in DeiT) yields <MathFormula tex="N = 197" /> (or <MathFormula tex="198" />) tokens of shape{' '}
                <MathFormula tex="(B, 197, 768)" />.
              </p>
              <p>
                Unlike ResNet/ConvNeXt where tensor spatial height shrinks <MathFormula tex="56 \to 28 \to 14 \to 7" />,
                every single Transformer block outputs the exact same shape <MathFormula tex="(B, 197, 768)" />. Notice
                that inside each block, <strong>Pre-LN</strong> (LayerNorm <em>before</em> MSA and MLP) is crucial for
                training stability without batch-norm collapse.
              </p>
            </>
          ),
        },
        {
          id: 'vit-scaling-derivation',
          title: 'Worked Derivation: Exact ViT Token Count & O(N²) Scaling Cliff',
          subtitle: 'Stage 3 · Computing token counts, projection dimensions, and attention FLOPs from 224px to 1024px',
          tag: 'Mechanism · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Self-attention FLOPs split into 4ND² (QKV+Out projections) + 2N²D (QKᵀ and Attn·V); beyond N ≈ 2D, the quadratic 2N²D term dominates total compute.',
          visual: (
            <Derivation
              title="ViT Token Count & Self-Attention Complexity Scaling"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Token Count N as a Function of Resolution H×W and Patch P',
                  tex: String.raw`N = \frac{H}{P}\cdot\frac{W}{P} \implies N_{224/16} = 14^2 = 196, \qquad N_{1024/16} = 64^2 = 4,096`,
                  note: 'Increasing resolution 4.57× (224 → 1024) multiplies token count by 20.9×.',
                },
                {
                  label: 'Attention FLOPs per Transformer Layer (h heads, model width D)',
                  tex: String.raw`\text{FLOPs}_{\text{MSA}} = \underbrace{4 N D^2}_{\text{Q,K,V,O projections}} + \underbrace{2 N^2 D}_{QK^T \text{ and } \text{Attn}\cdot V}`,
                  note: 'Note the crossover point: when N > 2D (e.g., N > 1,536 for ViT-B with D=768), quadratic token-to-token matmuls overtake the linear projections!',
                },
                {
                  label: 'Worked Ratio: 224×224 vs. 1024×1024 Attention Matrix (12 heads, FP16)',
                  tex: String.raw`\frac{N_{1024}^2}{N_{224}^2} = \left(\frac{4096}{196}\right)^2 \approx 436.7\times \quad (0.92\text{ MB} \to 402.7\text{ MB per layer})`,
                  note: 'With 24 layers (ViT-L) and batch size 16, storing raw attention maps exceeds 150 GB without FlashAttention tiling or windowed attention!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Keep that crossover rule (<MathFormula tex="N > 2D" />) in your engineering toolkit. At{' '}
              <MathFormula tex="224\times 224" /> (<MathFormula tex="N=196 \ll 2\cdot 768" />), ViT compute is dominated
              by dense <MathFormula tex="D\times D" /> linear layers (<MathFormula tex="4ND^2 + 8ND^2" /> FFN). The
              moment you feed high-resolution <MathFormula tex="1024\times 1024" /> object detection or medical images
              (<MathFormula tex="N=4,096" />), the <MathFormula tex="N^2" /> attention term explodes by{' '}
              <MathFormula tex="437\times" />—which is precisely why <strong>Swin</strong> and <strong>SAM</strong> use
              windowed attention!
            </p>
          ),
        },
        {
          id: 'vit-code-walkthrough',
          title: 'PyTorch Internals: Patchify Conv2d & Resolution Adaptation',
          subtitle: 'Stage 4 · How ViT implements patch projection and interpolates 2D positional embeddings',
          tag: 'Internals · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Implementing patchify as Conv2d(3, D, kernel_size=P, stride=P) runs as a fast single kernel, while 2D bicubic pos-embed interpolation enables fine-tuning at higher resolutions.',
          visual: (
            <CodeWalkthrough
              title="ViT Patch Embedding & Positional Interpolation"
              filename="vit_patch_embed.py"
              language="python"
              code={VIT_PATCHIFY_CODE}
              steps={[
                {
                  title: 'Patchify via Non-Overlapping Stride-P Conv2d',
                  lines: [7, 8, 13],
                  tag: 'Patchify',
                  explanation:
                    'Conv2d with kernel_size=16 and stride=16 extracts non-overlapping 16×16×3 patches and multiplies by the 768×D projection matrix in one fused cuDNN call.',
                },
                {
                  title: 'Prepend Learnable [CLS] Token',
                  lines: [9, 14, 15],
                  tag: 'Pooling',
                  explanation:
                    'expand() broadcasts the single (1, 1, D) parameter across batch size B without extra memory allocation before concatenating along sequence dimension 1.',
                },
                {
                  title: '2D Bicubic Interpolation of Positional Embeddings',
                  lines: [10, 16],
                  tag: 'Res Scaling',
                  explanation:
                    'When fine-tuning a 224px checkpoint (14×14 pos_embed) on 384px (24×24 patches), reshape pos_embed[1:] to (1, D, 14, 14), bicubic-interpolate to (24, 24), and re-flatten!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Wait—why does naive 1D linear interpolation of <code>pos_embed</code> break when changing image resolution?
              Because token 14 (row 1, col 0) sits directly below token 0 (row 0, col 0), even though they are 14 steps
              apart in the flattened 1D array! Reshaping <code>pos_embed[1:]</code> back into a 2D grid{' '}
              <MathFormula tex="(H_0/P, W_0/P)" /> before calling <code>F.interpolate(..., mode="bicubic")</code>{' '}
              preserves true 2D spatial geometry—or even better, modern ViTs use <strong>2D RoPE</strong> (Rotary
              Position Embedding), which generalizes across arbitrary aspect ratios without interpolation.
            </p>
          ),
          references: [
            {
              label: 'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale',
              authors: 'Dosovitskiy et al.',
              venue: 'ICLR',
              year: 2021,
            },
            {
              label: 'Training data-efficient image transformers & distillation through attention (DeiT)',
              authors: 'Touvron et al.',
              venue: 'ICML',
              year: 2021,
            },
          ],
        },
        {
          id: 'vit-check',
          title: 'Retrieval Check: ViT Patchify & Quadratic Scaling',
          subtitle: 'Calculate exact token counts and attention memory scaling',
          tag: 'Check · Section 6.1.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You switch a ViT-B backbone from patch size P = 16 (224×224 input) to finer patch size P = 8 at the exact same 224×224 input resolution to catch small defects."
              prompt="How do patch token count N and per-layer attention score matrix entries N² change?"
              options={[
                {
                  id: 'a',
                  label: 'Tokens N increase 4× (196 → 784), and attention matrix entries N² increase 16×',
                  detail: 'Halving P doubles grid width and height (2×2 = 4× tokens), so N² grows 4² = 16×',
                },
                {
                  id: 'b',
                  label: 'Tokens N increase 2× (196 → 392), and attention matrix entries increase 4×',
                  detail: 'Confuses 1D halving with 2D spatial area scaling',
                },
                {
                  id: 'c',
                  label: 'Tokens N stay at 196 while embedding dimension D shrinks 4×',
                  detail: 'D is fixed by the Transformer width (768); N depends on (H/P)(W/P)',
                },
                {
                  id: 'd',
                  label: 'Attention FLOPs stay constant because total image pixels 224×224 did not change',
                  detail: 'Self-attention scales quadratically with token count N, not pixel count',
                },
              ]}
              correctId="a"
              explanation="With P=8 on 224×224, the grid goes from 14×14 = 196 patches to 28×28 = 784 patches (4× tokens). Every token still attends to every other token, so the N×N attention map grows by 4² = 16× (38,416 → 614,656 entries per head)."
            />
          ),
          notes: (
            <p>
              This is why dense ViTs like <code>DINOv2-B/14</code> use <MathFormula tex="P=14" /> rather than{' '}
              <MathFormula tex="P=4" />: fine-grained tokens improve localization dramatically, but cost scales as{' '}
              <MathFormula tex="1/P^4" /> in pure global self-attention!
            </p>
          ),
        },
      ],
    },
  ],
};
