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

const CONVNEXT_V2_CODE = `import torch
import torch.nn as nn

class GlobalResponseNorm(nn.Module):
    """ConvNeXt V2 (Woo et al., CVPR 2023): prevents inter-channel collapse."""
    def __init__(self, dim: int, eps: float = 1e-6):
        super().__init__()
        self.gamma = nn.Parameter(torch.zeros(1, 1, 1, dim))
        self.beta = nn.Parameter(torch.zeros(1, 1, 1, dim))
        self.eps = eps

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # x shape: (B, H, W, C) channels-last
        gx = torch.norm(x, p=2, dim=(1, 2), keepdim=True)     # spatial L2 norm
        nx = gx / (gx.mean(dim=-1, keepdim=True) + self.eps)  # divisive competition
        return self.gamma * (x * nx) + self.beta + x

class ConvNeXtV2Block(nn.Module):
    def __init__(self, dim: int, expand_ratio: int = 4):
        super().__init__()
        self.dwconv = nn.Conv2d(dim, dim, kernel_size=7, padding=3, groups=dim)
        self.norm = nn.LayerNorm(dim, eps=1e-6)
        self.pwconv1 = nn.Linear(dim, expand_ratio * dim)
        self.act = nn.GELU()
        self.grn = GlobalResponseNorm(expand_ratio * dim)
        self.pwconv2 = nn.Linear(expand_ratio * dim, dim)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        residual = x
        x = self.dwconv(x)
        x = x.permute(0, 2, 3, 1)  # (B, C, H, W) -> (B, H, W, C)
        x = self.norm(x)
        x = self.pwconv1(x)        # C -> 4C
        x = self.act(x)            # single GELU activation (not 3 ReLUs!)
        x = self.grn(x)            # inter-channel feature competition
        x = self.pwconv2(x)        # 4C -> C
        return residual + x.permute(0, 3, 1, 2)`;

function BottleneckComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ResNet standard bottleneck 256-64-256 vs ConvNeXt inverted bottleneck 96-384-96 with 7x7 depthwise conv"
    >
      <defs>
        <marker id="bn-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="29" fontSize="10" fontWeight="700" fill="var(--text)">
        Residual Block Evolution: ResNet-50 Bottleneck vs. ConvNeXt Inverted Depthwise Block
      </text>

      {/* Left: ResNet-50 Bottleneck */}
      <rect x="26" y="44" width="376" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="63" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ResNet-50 Bottleneck (He et al., 2016)
      </text>

      <rect x="42" y="82" width="64" height="72" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="74" y="114" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        1×1
      </text>
      <text x="74" y="128" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        256→64
      </text>
      <line x1="108" y1="118" x2="128" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#bn-arrow)" />

      <rect x="132" y="96" width="82" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="173" y="114" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        3×3 Dense
      </text>
      <text x="173" y="128" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        64→64
      </text>
      <line x1="216" y1="118" x2="236" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#bn-arrow)" />

      <rect x="240" y="82" width="64" height="72" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="272" y="114" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        1×1
      </text>
      <text x="272" y="128" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        64→256
      </text>
      <line x1="306" y1="118" x2="326" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#bn-arrow)" />

      <circle cx="342" cy="118" r="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="342" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        +
      </text>
      <path d="M 38 118 L 38 170 L 342 170 L 342 133" fill="none" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="4 2" markerEnd="url(#bn-arrow)" />

      <text x="42" y="191" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        3× BN + 3× ReLU · Spatial 3×3 runs at squeezed C/4=64
      </text>

      {/* Right: ConvNeXt Inverted Bottleneck */}
      <rect x="418" y="44" width="376" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="434" y="63" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ConvNeXt Block (Liu et al., CVPR 2022)
      </text>

      <rect x="434" y="92" width="76" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="472" y="114" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        7×7 DW
      </text>
      <text x="472" y="128" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        96→96 + LN
      </text>
      <line x1="512" y1="118" x2="532" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#bn-arrow)" />

      <rect x="536" y="76" width="84" height="84" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="578" y="112" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1×1 + GELU
      </text>
      <text x="578" y="127" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        96 → 384
      </text>
      <line x1="622" y1="118" x2="642" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#bn-arrow)" />

      <rect x="646" y="92" width="68" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="680" y="114" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        1×1 Proj
      </text>
      <text x="680" y="128" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        384 → 96
      </text>
      <line x1="716" y1="118" x2="736" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#bn-arrow)" />

      <circle cx="752" cy="118" r="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="752" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        +
      </text>
      <path d="M 430 118 L 430 170 L 752 170 L 752 133" fill="none" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 2" markerEnd="url(#bn-arrow)" />

      <text x="434" y="191" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1× LN + 1× GELU · 7×7 spatial mix precedes 4× MLP
      </text>
    </svg>
  );
}

function GroupEquivarianceSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="C4 rotation group lifting convolution mapping a 2D image onto 4 orientation channels in G = Z2 x C4"
    >
      <defs>
        <marker id="g-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="10" y="8" width="800" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="29" fontSize="10" fontWeight="700" fill="var(--text)">
        Group-Equivariant Lifting Convolution (C₄ = 90° Rotations): Preserving Orientation Without Weight Copies
      </text>

      {/* Left: Input image + rotated input */}
      <rect x="26" y="46" width="166" height="152" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="109" y="64" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Input Signal f on ℤ²
      </text>
      {/* 0 deg L-shape */}
      <rect x="46" y="78" width="54" height="54" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <path d="M 62 90 L 62 118 L 84 118" fill="none" stroke="var(--teal)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="73" y="144" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        x (0°)
      </text>

      {/* 90 deg rotated L-shape */}
      <rect x="118" y="78" width="54" height="54" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <path d="M 156 94 L 130 94 L 130 116" fill="none" stroke="var(--purple)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="145" y="144" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        R₉₀(x)
      </text>
      <text x="109" y="176" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 shared kernel ψ rotated 4×
      </text>

      {/* Arrow to 4 orientation channels */}
      <line x1="196" y1="122" x2="248" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#g-arrow)" />
      <text x="222" y="114" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Lift
      </text>

      {/* Middle: 4 orientation channels */}
      <rect x="254" y="46" width="290" height="152" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="399" y="64" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Lifted Tensor on ℤ² ⋊ C₄: (C_out, 4, H, W)
      </text>
      {[
        { deg: '0°', color: 'var(--teal)', activeFor0: true },
        { deg: '90°', color: 'var(--purple)', activeFor0: false },
        { deg: '180°', color: 'var(--text-muted)', activeFor0: false },
        { deg: '270°', color: 'var(--text-muted)', activeFor0: false },
      ].map((ch, idx) => {
        const cx = 270 + idx * 66;
        return (
          <g key={ch.deg}>
            <rect
              x={cx}
              y="78"
              width="58"
              height="74"
              rx="6"
              fill={idx === 0 ? 'var(--teal-soft)' : idx === 1 ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
              stroke={idx <= 1 ? ch.color : 'var(--border)'}
            />
            <text x={cx + 29} y="96" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={ch.color}>
              θ={ch.deg}
            </text>
            <text x={cx + 29} y="118" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {idx === 0 ? '★ x(0°)' : idx === 1 ? '★ R₉₀' : 'resp'}
            </text>
            <text x={cx + 29} y="138" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              ψ(R⁻¹θ)
            </text>
          </g>
        );
      })}
      <text x="399" y="171" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Rotating input +90° cyclically shifts
      </text>
      <text x="399" y="185" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        orientation channels: 0° → 90° → 180° → 270°
      </text>

      {/* Right: Invariant Pooling */}
      <line x1="548" y1="122" x2="584" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#g-arrow)" />
      <rect x="590" y="46" width="204" height="152" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="692" y="66" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Equivariance vs. Invariance
      </text>
      <text x="606" y="92" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Hidden layers: G-Conv
      </text>
      <text x="606" y="109" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        f(g·x) = L_g f(x) (pose kept)
      </text>
      <line x1="606" y1="122" x2="778" y2="122" stroke="var(--ok-border)" />
      <text x="606" y="142" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Final readout: Pool over G
      </text>
      <text x="606" y="159" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        max_g or mean_g → invariant
      </text>
      <text x="606" y="182" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 kernel ψ · 4× orientation reuse
      </text>
    </svg>
  );
}

export const modernConvnetsAndGroupEquivarianceTopic: Topic = {
  id: 'modern-convnets-and-group-equivariance',
  number: '4.2',
  title: 'Modern ConvNet Architectures (ResNet → ConvNeXt) & Group-Equivariant Steerable CNNs',
  summary:
    'Trace the architectural evolution from ResNet bottlenecks to ConvNeXt macro/micro modernization and 2023–2025 large-kernel hybrids, then derive Cohen–Welling G-CNNs and Weiler–Cesa E(2)-steerable irreducible representations.',
  status: 'ready',
  sections: [
    {
      id: 'resnet-to-convnext-modernization',
      number: '4.2.1',
      title: 'ResNet Bottlenecks to ConvNeXt Modernization & 2023–2025 Frontier ConvNets',
      depth: 'mechanism',
      summary:
        'Analyze ResNet bottleneck vs. inverted bottleneck FLOPs, trace every ConvNeXt macro/micro step (Liu et al., 2022), and examine ConvNeXt V2 GRN, RepLKNet, and Deformable Conv v3.',
      prerequisites: ['Section 4.1.1 (Depthwise-Separable Conv)', 'Section 4.1.2 (ERF Scaling)'],
      terms: [
        'ResNet Bottleneck',
        'Inverted Bottleneck',
        'ConvNeXt',
        'Global Response Normalization (GRN)',
        'Structural Re-Parameterization',
        'Deformable Convolution',
      ],
      slides: [
        {
          id: 'resnet-bottleneck-vs-inverted',
          title: 'ResNet Bottlenecks vs. Inverted Bottlenecks: Where Should Spatial Mixing Live?',
          subtitle: 'Stage 3 · Comparing channel squeeze-expand against depthwise spatial mixing + 4× MLP',
          tag: 'Architecture · Section 4.2.1',
          fragments: 2,
          takeaway:
            'ResNet compresses channels before a dense 3×3 conv to save FLOPs, whereas ConvNeXt applies a cheap 7×7 depthwise conv at the narrow stream before expanding 4× in an inverted MLP bottleneck.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong>Why not keep stacking plain 3×3 convs at C=256?</strong> A single dense 3×3 conv at 256 channels
                costs 589.8K weights (too slow at depth). ResNet fixed that by <em>squeezing</em> channels{' '}
                <MathFormula tex="256 \to 64 \to 256" /> around a dense 3×3 conv—but aggressive squeezing with ReLU can
                discard fine information. <strong>Inverting</strong> the bottleneck keeps the residual skip stream
                compact (<MathFormula tex="C=96" />), mixes space cheaply with a 7×7 depthwise conv, and expands{' '}
                <MathFormula tex="4\times" /> inside the pointwise MLP.
              </div>
              <BottleneckComparisonSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      ResNet-50 Bottleneck (256 → 64 → 256)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                      <div className="kv-row"><span>1×1 down (256→64)</span><strong>16.4K params</strong></div>
                      <div className="kv-row"><span>3×3 dense (64→64)</span><strong>36.9K params</strong></div>
                      <div className="kv-row"><span>1×1 up (64→256)</span><strong>16.4K params</strong></div>
                      <div className="kv-row"><span>Total per block</span><strong>69.6K params · 3×3 TRF</strong></div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      ConvNeXt Inverted Bottleneck (96 → 384 → 96)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                      <div className="kv-row"><span>7×7 depthwise (96)</span><strong>4.7K params (only 6%!)</strong></div>
                      <div className="kv-row"><span>1×1 expand (96→384)</span><strong>36.9K params</strong></div>
                      <div className="kv-row"><span>1×1 project (384→96)</span><strong>36.9K params</strong></div>
                      <div className="kv-row"><span>Total per block</span><strong>78.4K params · 7×7 ERF</strong></div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the profound structural parallel between ConvNeXt and a Transformer block (which we study in
                detail in Chapter 6): moving the spatial <MathFormula tex="7\times 7" /> depthwise conv <em>before</em>{' '}
                the <MathFormula tex="1\times 1" /> MLP mimics Self-Attention (spatial token mixing at narrow dimension{' '}
                <MathFormula tex="C" />) followed by a <MathFormula tex="4C" /> feed-forward network!
              </p>
              <p>
                Why did MobileNetV2 (Sandler et al., 2018) first invert the bottleneck? Non-linear activations like ReLU
                destroy information when channels are compressed to a narrow manifold; keeping the residual stream wide
                at the skip boundaries and expanding internally preserves representational capacity, while placing the
                depthwise conv on the <MathFormula tex="C" />-wide stream keeps its FLOPs minimal.
              </p>
            </>
          ),
          terms: ['ResNet Bottleneck', 'Inverted Bottleneck'],
          references: [
            {
              label: 'Deep Residual Learning for Image Recognition',
              authors: 'He, Zhang, Ren & Sun',
              venue: 'CVPR',
              year: 2016,
            },
          ],
        },
        {
          id: 'convnext-modernization-trajectory',
          title: 'ConvNeXt Modernization: Macro & Micro Design Trajectory from ResNet-50 to Swin-T',
          subtitle: 'Stage 3 & 5 · Step-by-step ablation trace from Liu et al. (CVPR 2022)',
          tag: 'Mechanisms · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Pure ConvNets match or exceed hierarchical Vision Transformers (Swin-T) when modernized with a 1:1:3:1 stage ratio, patchy 4×4 stem, 7×7 depthwise convs, LayerNorm, GELU, and sparse activations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong>Inline preview (covered in Chapter 6):</strong> A <strong>ViT</strong> (Vision Transformer) splits
                an image into patches and mixes them via global self-attention. <strong>Swin-T</strong> is a hierarchical
                ViT that runs self-attention inside shifted local windows across 4 spatial stages—serving as the
                modern Transformer benchmark that ConvNeXt-T matches at equal FLOPs (~4.5G).
              </div>
              <StateTrace
              title="Liu et al. (CVPR 2022) Modernization Trajectory (ImageNet-1K Top-1, ~4.5G FLOPs)"
              columns={['Design Change', 'Setting / Ratio', 'Empirical Effect']}
              steps={[
                {
                  label: 'ResNet-50 Baseline',
                  summary: 'Standard 2016 ResNet-50 trained with modern 300-epoch AdamW recipe jumps from 76.1% to 78.8%.',
                  status: 'normal',
                  state: {
                    'Stage Compute Ratio': '3 : 4 : 6 : 3 (4.1G FLOPs)',
                    'Stem': '7×7 s=2 + MaxPool s=2',
                    'Spatial Kernel': '3×3 dense bottleneck',
                    'Norm / Act': '3× BatchNorm + 3× ReLU',
                    'ImageNet-1K Top-1': '78.8% (modernized baseline)',
                  },
                },
                {
                  label: 'Macro: Stage Ratio & Patchify Stem',
                  summary: 'Adopt Swin-T 1:1:3:1 stage compute (3:3:9:3 blocks) and non-overlapping 4×4 stride-4 stem.',
                  status: 'normal',
                  state: {
                    'Stage Compute Ratio': '3 : 3 : 9 : 3 (heavy Stage 3)',
                    'Stem': '4×4 stride-4 Conv (patchify)',
                    'Spatial Kernel': '3×3 dense bottleneck',
                    'Norm / Act': '3× BatchNorm + 3× ReLU',
                    'ImageNet-1K Top-1': '79.5% (+0.7%)',
                  },
                },
                {
                  label: 'ResNeXt Depthwise + 7×7 Inv-Bottleneck',
                  summary: 'Replace 3×3 dense with 7×7 depthwise conv moved outside a C→4C→C inverted bottleneck.',
                  status: 'normal',
                  state: {
                    'Stage Compute Ratio': '3 : 3 : 9 : 3 (dim=96)',
                    'Stem': '4×4 stride-4 Conv',
                    'Spatial Kernel': '7×7 Depthwise (wide ERF)',
                    'Norm / Act': 'BatchNorm + ReLU',
                    'ImageNet-1K Top-1': '80.6% (+1.1%)',
                  },
                },
                {
                  label: 'Micro: Fewer Norms/GELU + LayerNorm',
                  summary: 'Strip to 1 LayerNorm + 1 GELU per block, add separate 2×2 stride-2 downsampling layers → ConvNeXt-T.',
                  status: 'ok',
                  state: {
                    'Stage Compute Ratio': '3 : 3 : 9 : 3 (4.5G FLOPs)',
                    'Stem': '4×4 s=4 + LayerNorm',
                    'Spatial Kernel': '7×7 Depthwise + 4× MLP',
                    'Norm / Act': '1× LayerNorm + 1× GELU',
                    'ImageNet-1K Top-1': '82.1% (beats Swin-T 81.3%)',
                  },
                },
              ]}
            />
            </div>
          ),
          notes: (
            <>
              <p>
                ConvNeXt proved that the 2021 performance gap between ResNets and Vision Transformers (like Swin-T) was{' '}
                <em>not</em> caused by self-attention alone—rather, ViTs benefited from a cleaner macro schedule (more
                blocks in Stage 3 at 14×14 resolution), a larger spatial receptive field (<MathFormula tex="7\times 7" />{' '}
                window), fewer normalization/activation layers per block, and modern AdamW + Mixup/RandAugment training.
              </p>
              <p>
                Notice why stripping BatchNorm down to a single LayerNorm per block mattered: excessive{' '}
                <MathFormula tex="\text{Norm} \to \text{Act}" /> pairs inside a residual branch distort small-batch
                statistics and bloat activation memory for backward caching.
              </p>
            </>
          ),
          terms: ['ConvNeXt'],
          references: [
            {
              label: 'A ConvNet for the 2020s (ConvNeXt)',
              authors: 'Liu, Mao, Wu, Feichtenhofer, Darrell & Xie',
              venue: 'CVPR',
              year: 2022,
            },
          ],
        },
        {
          id: 'modern-convnet-sota-2022-2025',
          title: '2022–2025 Frontier ConvNets: ConvNeXt V2 (GRN), RepLKNet (31×31) & InternImage',
          subtitle: 'Stage 4 & 5 · Solving feature collapse under MAE, extreme kernels, and deformable spatial sampling',
          tag: 'State of the Art · Section 4.2.1',
          fragments: 2,
          takeaway:
            'Modern frontier CNNs overcome small-kernel ERF limits and masked-pretraining channel collapse via Global Response Normalization (ConvNeXt V2), structural re-parameterization (RepLKNet), and dynamic offsets (DCNv3).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="ImageNet-1K Top-1 Accuracy Across Pure-Conv & Hybrid Backbones (~4.5G–18G FLOPs)"
                defaultScale="linear"
                items={[
                  {
                    label: 'ResNet-50 (Original 2016)',
                    sublabel: '4.1G FLOPs · 25.6M params',
                    value: 76.1,
                    displayValue: '76.1%',
                    tone: 'warn',
                  },
                  {
                    label: 'Swin-T (Hierarchical ViT)',
                    sublabel: '4.5G FLOPs · 28.3M params',
                    value: 81.3,
                    displayValue: '81.3%',
                    tone: 'purple',
                  },
                  {
                    label: 'ConvNeXt-T (CVPR 2022)',
                    sublabel: '4.5G FLOPs · 28.6M params',
                    value: 82.1,
                    displayValue: '82.1%',
                    tone: 'teal',
                  },
                  {
                    label: 'ConvNeXt V2-T (FCMAE + GRN)',
                    sublabel: '4.5G FLOPs · 28.6M params',
                    value: 83.0,
                    displayValue: '83.0%',
                    tone: 'ok',
                  },
                  {
                    label: 'InternImage-B (DCNv3, 16G)',
                    sublabel: '16.0G FLOPs · 97M params',
                    value: 84.9,
                    displayValue: '84.9%',
                    tone: 'accent',
                  },
                ]}
                footnote="Verified ImageNet-1K (224×224) benchmarks from He et al. (2016), Liu et al. (2021, 2022), Woo et al. (2023), Wang et al. (2023)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="research" title="ConvNeXt V2: Feature Collapse & GRN (Woo et al., CVPR 2023)">
                    When pre-training ConvNeXt V1 with sparse Masked Autoencoders (FCMAE), channels suffer{' '}
                    <strong>feature collapse</strong> (dead or redundant filters). Adding{' '}
                    <strong>Global Response Normalization (GRN)</strong> computes each channel&apos;s spatial{' '}
                    <MathFormula tex="L_2" /> norm <MathFormula tex="g_c = \|x_c\|_2" />, divides by the cross-channel
                    mean <MathFormula tex="n_c = g_c / \bar{g}" />, and adds <MathFormula tex="\gamma(x_c n_c) + \beta" />,
                    forcing inter-channel competition with zero extra dense matrices!
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="research" title="RepLKNet (31×31) & InternImage (DCNv3)">
                    <strong>RepLKNet (Ding et al., CVPR 2022):</strong> adds a parallel <MathFormula tex="5\times 5" />{' '}
                    shortcut branch to stabilize <MathFormula tex="31\times 31" /> depthwise training, then linearly
                    folds it into one <MathFormula tex="31\times 31" /> kernel at inference (structural
                    re-parameterization). <strong>InternImage (Wang et al., CVPR 2023):</strong> uses dynamic sparse{' '}
                    <MathFormula tex="3\times 3" /> deformable offsets + per-point attention weights (DCNv3), achieving
                    adaptive ERFs competitive with ViT-Huge.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk up the accuracy chart from bottom to top: modernizing a 2016 ResNet-50 (76.1%) with Transformer-inspired
                macro/micro design jumps ConvNeXt-T to 82.1% at 4.5G FLOPs—surpassing Swin-T (81.3%). Adding
                self-supervised FCMAE pre-training plus Global Response Normalization (GRN) lifts ConvNeXt V2-T another
                +0.9% to 83.0%, while scaling up with deformable sampling (InternImage-B, 16G FLOPs) hits 84.9%.
              </p>
              <p>
                Why did ConvNeXt V1 need a custom Masked Autoencoder? ViTs simply drop masked patch tokens from the
                sequence, whereas zeroing pixels inside a dense CNN leaks harsh zero edges into neighboring filters.
                ConvNeXt V2 fixes this with <strong>sparse submanifold convolutions</strong> during pre-training and
                GRN to keep channels diverse. Meanwhile, notice RepLKNet&apos;s trick in Fragment 2: training a{' '}
                <MathFormula tex="31\times 31" /> kernel alongside a <MathFormula tex="5\times 5" /> branch stabilizes
                gradients, and linearity lets both merge into one kernel for zero-overhead inference.
              </p>
            </>
          ),
          terms: ['Global Response Normalization (GRN)', 'Structural Re-Parameterization', 'Deformable Convolution'],
          references: [
            {
              label: 'ConvNeXt V2: Co-designing and Scaling ConvNets with Masked Autoencoders',
              authors: 'Woo, Debnath, Hu, Chen, Liu, Kweon & Xie',
              venue: 'CVPR',
              year: 2023,
            },
            {
              label: 'Scaling Up Your Kernels to 31×31: Revisiting Large Kernel Design in CNNs (RepLKNet)',
              authors: 'Ding, Zhang, Han & Ding',
              venue: 'CVPR',
              year: 2022,
            },
            {
              label: 'InternImage: Exploring Large-Scale Vision Foundation Models with Deformable Convolutions',
              authors: 'Wang, Dai, Chen, Huang, Li, Zhu et al.',
              venue: 'CVPR',
              year: 2023,
            },
          ],
        },
        {
          id: 'convnext-v2-code-walkthrough',
          title: 'PyTorch Implementation: ConvNeXt V2 Block & Global Response Normalization',
          subtitle: 'Stage 3 · Exact channels-last LayerNorm, 7×7 depthwise conv, and parameter-free GRN competition',
          tag: 'Internals · Section 4.2.1',
          fragments: 0,
          takeaway:
            'ConvNeXt V2 executes 7×7 depthwise spatial filtering in channels-first (NCHW) or optimized kernels, then runs LayerNorm, 4× MLP, and L₂-based GRN in channels-last (NHWC).',
          visual: (
            <CodeWalkthrough
              title="ConvNeXt V2 Residual Block with GRN"
              filename="convnext_v2.py"
              language="python"
              code={CONVNEXT_V2_CODE}
              steps={[
                {
                  title: 'Global Response Normalization (GRN)',
                  lines: [13, 14, 15, 16, 17],
                  tag: 'Competition',
                  explanation:
                    'Computes per-channel spatial L2 energy gx across (H, W), divides by cross-channel mean gx.mean(-1), and gates features via x * nx + residual x—eliminating redundant dead channels.',
                },
                {
                  title: '7×7 Depthwise Spatial Mixing',
                  lines: [22, 23, 31],
                  tag: 'Wide ERF',
                  explanation:
                    'groups=dim applies an independent 7×7 filter per channel, giving a 7×7 single-block ERF with only 49·dim weights.',
                },
                {
                  title: 'Channels-Last LayerNorm + 4× Inverted MLP',
                  lines: [24, 25, 26, 27, 28, 32, 33, 34, 35, 36, 37, 38],
                  tag: 'Micro Design',
                  explanation:
                    'Permuting to (B, H, W, C) lets nn.LayerNorm normalize across channels per pixel and runs 1×1 pointwise convs as fast nn.Linear GEMMs with a single GELU.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace <code>ConvNeXtV2Block.forward</code> line by line to see how spatial mixing and channel mixing
                stay cleanly separated. First, <code>dwconv</code> (line 31) applies one independent{' '}
                <MathFormula tex="7\times 7" /> filter per channel in channels-first <code>(B, C, H, W)</code> layout,
                giving every block a wide receptive field with only <MathFormula tex="49C" /> weights.
              </p>
              <p>
                Next, line 32 permutes to channels-last <code>(B, H, W, C)</code> so <code>LayerNorm</code> normalizes
                each pixel across its channels and <code>pwconv1</code>/<code>pwconv2</code> execute as fast{' '}
                <code>nn.Linear</code> GEMMs expanding <MathFormula tex="C \to 4C \to C" /> with just one{' '}
                <code>GELU</code>. Look closely at lines 13–17 inside <code>GlobalResponseNorm</code>: <code>gx</code>{' '}
                measures how strongly each channel fires over <code>(H, W)</code>, and dividing by{' '}
                <code>gx.mean(-1)</code> rewards standout channels while gently damping duplicates. Because{' '}
                <code>gamma</code> and <code>beta</code> start at zero, at step 0 the block behaves like a clean
                residual identity <MathFormula tex="x" />, guaranteeing smooth gradient flow from the very first batch.
              </p>
            </>
          ),
        },
        {
          id: 'convnext-check',
          title: 'Retrieval Check: ConvNeXt Inverted Bottlenecks & GRN',
          subtitle: 'Diagnose ConvNeXt macro/micro design choices and ConvNeXt V2 feature collapse',
          tag: 'Check · Section 4.2.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An engineer modernizes a ResNet-50 backbone for masked autoencoder (FCMAE) pre-training by switching to 7×7 depthwise convolutions, a 4× inverted bottleneck, and LayerNorm."
              prompt="Why does ConvNeXt place the 7×7 depthwise conv BEFORE the 4× expansion, and why does ConvNeXt V2 insert GRN inside the 4× expanded hidden layer?"
              options={[
                {
                  id: 'a',
                  label: '7×7 at narrow C increases FLOPs 4× for occupancy, while GRN adds spatial softmax attention',
                  detail: 'Running at C reduces depthwise FLOPs 4×, and GRN aggregates spatial L2 norms across channels (not spatial attention)',
                },
                {
                  id: 'b',
                  label: 'LayerNorm requires 4× wider input channels, while GRN replaces GELU in the hidden layer',
                  detail: 'LayerNorm has 2C parameters just like BatchNorm, and ConvNeXt V2 keeps GELU while replacing LayerScale with GRN',
                },
                {
                  id: 'c',
                  label: '7×7 before expansion preserves translation invariance, while GRN normalizes batch variance',
                  detail: '7×7 at C is purely for FLOP/memory efficiency, and GRN normalizes across channels per sample (not batch variance)',
                },
                {
                  id: 'd',
                  label: '7×7 at narrow C keeps FLOPs tiny, while GRN drives channel competition to prevent collapse',
                  detail: 'Matches Liu et al. (2022) <2% spatial FLOPs and Woo et al. (2023) GRN design under FCMAE',
                },
              ]}
              correctId="d"
              explanation="Putting the 7×7 depthwise conv on the C-wide stream costs 4× less FLOPs and memory than running it inside the 4C hidden layer (making large 7×7 kernels essentially free). Inside the 4C layer, Global Response Normalization (GRN) compares each channel's spatial L2 norm against the cross-channel average, preventing channels from collapsing to identical or dead representations under FCMAE."
            />
          ),
          notes: (
            <p>
              Keep in mind that ConvNeXt V1 also used LayerScale (<MathFormula tex="\gamma \odot x" /> initialized to{' '}
              <MathFormula tex="10^{-6}" />) on deep models, whereas ConvNeXt V2 replaces LayerScale with GRN&apos;s
              self-gating residual.
            </p>
          ),
        },
      ],
    },
    {
      id: 'group-equivariant-steerable-cnns',
      number: '4.2.2',
      title: 'Group-Equivariant & Steerable CNNs (G-CNNs & E(2)-Equivariance)',
      depth: 'sota',
      summary:
        'Extend translational symmetry to discrete rotation/reflection groups (C₄, D₄) via Cohen & Welling lifting/group convolutions, derive continuous E(2)-steerable irreducible representations (Weiler & Cesa), and synthesize a Staff-level backbone selection playbook.',
      prerequisites: ['Section 4.1.3 (Translation Equivariance)', 'Basic group & linear representation intuition'],
      terms: [
        'Group Equivariance',
        'Lifting Convolution',
        'Group Convolution (G-Conv)',
        'Semidirect Product (ℤ² ⋊ G)',
        'E(2)-Steerable CNN',
        'Irreducible Representation (Irrep)',
      ],
      slides: [
        {
          id: 'beyond-translations-c4-d4',
          title: 'Beyond Translations: Why Rotation Augmentation Fails Internal Equivariance',
          subtitle: 'Stage 1 & 2 · Group actions on 2D feature maps and the C₄ / D₄ symmetry groups',
          tag: 'First Principles · Section 4.2.2',
          fragments: 2,
          takeaway:
            'Data augmentation only encourages final-layer invariance statistically; Group-Equivariant CNNs guarantee exact algebraic equivariance at every intermediate layer via shared rotated filter banks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong>Group notation decoded:</strong> <MathFormula tex="\mathbb{Z}^2" /> is the 2D integer pixel
                grid, <MathFormula tex="C_4" /> is the group of 4 discrete 90° rotations, and <MathFormula tex="D_4" />{' '}
                adds 4 mirror reflections (8 symmetries total). The semidirect product{' '}
                <MathFormula tex="\mathbb{Z}^2 \rtimes H" /> pairs every translation with every orientation in{' '}
                <MathFormula tex="H" />.
              </div>
              <GroupEquivarianceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Standard CNN + Rotation Augmentation
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      To recognize edges at 0°, 90°, 180°, 270°, a standard CNN must burn{' '}
                      <strong>4 separate filter capacity slots</strong> learning duplicate rotated copies from scratch—yet
                      offers zero guarantee on unseen angles or intermediate feature maps.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Group-Equivariant CNN (p4 / p4m)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A <MathFormula tex="G" />-CNN stores <strong>1 canonical kernel</strong> and evaluates it across{' '}
                      <MathFormula tex="|H|" /> group orientations (<MathFormula tex="|C_4|=4" /> rotations or{' '}
                      <MathFormula tex="|D_4|=8" /> roto-reflections), multiplying effective training sample efficiency
                      by <MathFormula tex="4\times\text{–}8\times" /> in microscopy, histopathology, and satellite imagery.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left to right across the lifting diagram to build concrete intuition. On the left, we feed either
                an upright L-shape <MathFormula tex="x(0^\circ)" /> or the same L rotated 90° clockwise{' '}
                <MathFormula tex="R_{90}(x)" />. Instead of storing separate weights for each angle, the{' '}
                <strong>lifting convolution</strong> rotates one shared kernel <MathFormula tex="\psi" /> four times
                and writes the four responses into four orientation channels (<MathFormula tex="0^\circ, 90^\circ, 180^\circ, 270^\circ" />).
              </p>
              <p>
                Rotating the input simply shifts the active peak cyclically from the 0° slot into the 90° slot—so pose
                is <em>preserved</em> inside every hidden layer (equivariance). Only on the right, when the readout
                pools across the group axis, do we get exact rotation invariance. Remember the domain caveat: overhead
                satellite tiles, histopathology slides, and cryo-EM have no canonical &ldquo;up,&rdquo; making{' '}
                <MathFormula tex="D_4" /> symmetry ideal, whereas ImageNet photos rely on gravity (and digits distinguish
                6 from 9).
              </p>
            </>
          ),
          terms: ['Group Equivariance', 'Semidirect Product (ℤ² ⋊ G)'],
        },
        {
          id: 'cohen-welling-gconv-derivation',
          title: 'Formal G-CNNs: Lifting Convolutions & Group Convolutions (Cohen & Welling, 2016)',
          subtitle: 'Stage 2 · Exact proof of equivariance on the semidirect product group G = ℤ² ⋊ H',
          tag: 'Formal Theory · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Layer 1 lifts 2D images f(x) to functions on G = ℤ² ⋊ H; subsequent G-convolutions integrate over G using ψ(g⁻¹h), guaranteeing L_u(f *_G ψ) = (L_u f) *_G ψ.',
          visual: (
            <Derivation
              title="Lifting & Group Convolution Equivariance Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Group Action L_g on Functions',
                  tex: String.raw`[L_g f](x) = f(g^{-1} x), \qquad g = (t, r) \in G = \mathbb{Z}^2 \rtimes H`,
                  note: 'Here t ∈ ℤ² is a 2D translation and r ∈ H (e.g., C₄ or D₄) is a rotation/reflection. Applying g shifts and rotates the coordinate frame.',
                },
                {
                  label: '2. Layer 1 — Lifting Convolution (ℤ² → G)',
                  tex: String.raw`[f *_{\text{lift}} \psi](t, r) = \sum_{y \in \mathbb{Z}^2} f(y)\, \psi\bigl(r^{-1}(y - t)\bigr)`,
                  note: 'Correlates 2D image f with rotated filter ψ(r⁻¹·) at every position t and orientation r ∈ H, producing tensor shape (C_out, |H|, H, W).',
                },
                {
                  label: '3. Deep Layers — Regular Group Convolution (G → G)',
                  tex: String.raw`[F *_G \Psi](g) = \sum_{h \in G} F(h)\, \Psi(g^{-1} h)`,
                  note: 'Because F now lives on G (having both spatial coords and |H| orientation channels), the kernel Ψ also has |H| orientation channels and transforms via g⁻¹h.',
                },
                {
                  label: '4. Exact Equivariance Theorem (Commutation with L_u)',
                  tex: String.raw`\bigl[(L_u F) *_G \Psi\bigr](g) = \sum_{h \in G} F(u^{-1} h)\, \Psi(g^{-1} h) \stackrel{h' = u^{-1}h}{=} \sum_{h' \in G} F(h')\, \Psi\bigl((u^{-1} g)^{-1} h'\bigr) = \bigl[L_u(F *_G \Psi)\bigr](g)`,
                  note: 'Substituting h′ = u⁻¹h proves exact equivariance for ANY locally compact group G! Channel budget scales as C_std / √|H| to keep FLOPs equal.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Let&apos;s walk through the four-step proof slowly so every symbol feels transparent. Step 1 defines the
                group action <MathFormula tex="[L_g f](x) = f(g^{-1}x)" />: the inverse <MathFormula tex="g^{-1}" /> is
                there so that moving the image clockwise pulls the pixel value that <em>used to sit</em> counter-clockwise
                into slot <MathFormula tex="x" />. Step 2 writes Layer 1, the <strong>lifting convolution</strong>,
                which takes a flat 2D image on <MathFormula tex="\mathbb{Z}^2" /> and outputs a 5D tensor{' '}
                <code>(B, C_out, |H|, H, W)</code> living on <MathFormula tex="G = \mathbb{Z}^2 \rtimes H" />.
              </p>
              <p>
                In Step 3, deeper layers can no longer use plain 2D filters because inputs now carry orientation slots,
                so the kernel <MathFormula tex="\Psi" /> spans all of <MathFormula tex="G" /> and evaluates{' '}
                <MathFormula tex="\Psi(g^{-1}h)" />. Step 4 is the magic payoff: replacing{' '}
                <MathFormula tex="h' = u^{-1}h" /> re-indexes the sum cleanly, proving exact commutation for any group{' '}
                <MathFormula tex="G" />. In practice, because lifting multiplies channels by <MathFormula tex="|H|" />,
                Cohen &amp; Welling divide layer width by <MathFormula tex="\sqrt{|H|}" /> (halving channels for{' '}
                <MathFormula tex="C_4" />) to keep total parameter counts fair.
              </p>
            </>
          ),
          terms: ['Lifting Convolution', 'Group Convolution (G-Conv)'],
          references: [
            {
              label: 'Group Equivariant Convolutional Networks',
              authors: 'Cohen & Welling',
              venue: 'ICML',
              year: 2016,
            },
          ],
        },
        {
          id: 'e2-steerable-cnns-irreps',
          title: 'Continuous E(2)-Steerable CNNs & Irreducible Representations (Weiler & Cesa, 2019)',
          subtitle: 'Stage 4 & 5 · Eliminating discrete grid discretization via circular harmonics & representation theory',
          tag: 'State of the Art · Section 4.2.2',
          fragments: 2,
          takeaway:
            'Regular G-convolutions blow up memory as |H| grows; E(2)-steerable CNNs parameterize kernels in continuous circular-harmonic bases satisfying Ψ(r·x) = ρ_out(r) Ψ(x) ρ_in(r)⁻¹.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  The Steerable Kernel Constraint for Arbitrary Representations (ρ<sub>in</sub>, ρ<sub>out</sub>)
                </div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong><MathFormula tex="E(2)" />-equivariance</strong> extends symmetry to <em>all</em> continuous
                  2D translations, rotations (<MathFormula tex="\mathrm{SO}(2)" />), and reflections (<MathFormula tex="\mathrm{O}(2)" />).
                  Instead of storing <MathFormula tex="|H|" /> discrete rotated copies, a <strong>steerable filter</strong>{' '}
                  is written in a fixed harmonic basis so rotating the input simply mixes its output channels by a known
                  matrix representation <MathFormula tex="\rho(r)" /> (e.g., scalar spin-0, 2D vector spin-1, or Fourier
                  modes <MathFormula tex="e^{im\theta}" />). Exact equivariance holds <strong>if and only if</strong>:
                  <MathFormula
                    display
                    tex="\Psi(r x) = \rho_{\text{out}}(r)\, \Psi(x)\, \rho_{\text{in}}(r)^{-1} \qquad \forall\, r \in \mathrm{O}(2) \text{ or } \mathrm{SO}(2)"
                  />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <strong>Irrep (irreducible representation):</strong> the smallest &ldquo;atomic&rdquo; rotation
                    building block (like frequency-<MathFormula tex="m" /> sine/cosine pairs) that any{' '}
                    <MathFormula tex="\rho(r)" /> breaks down into.
                  </span>
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="invariant" title="Solution via Circular Harmonics (Fourier-Bessel)">
                    Decomposing <MathFormula tex="\rho_{\text{in}}, \rho_{\text{out}}" /> into irreducible
                    representations (frequencies <MathFormula tex="m, n \in \mathbb{Z}" />) restricts valid kernels to
                    products of radial functions <MathFormula tex="R(r)" /> and angular harmonics{' '}
                    <MathFormula tex="\cos((n \pm m)\theta), \sin((n \pm m)\theta)" />—evaluated analytically on the grid
                    with <strong>zero interpolation artifacts</strong>!
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="research" title="From E(2) Images to SE(3) Molecules & Point Clouds">
                    Implemented in <code>escnn</code> (Cesa, Lang &amp; Weiler, ICLR 2022), steerable bases directly
                    generalize to 3D <MathFormula tex="SE(3)" />-Transformers and Equiformer/MACE neural potentials using
                    Wigner <MathFormula tex="D" />-matrices and spherical harmonics <MathFormula tex="Y_\ell^m(\theta,\phi)" />{' '}
                    for protein folding and molecular dynamics.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can&apos;t naive regular <MathFormula tex="G" />-convolutions handle <MathFormula tex="C_{32}" /> or
                continuous <MathFormula tex="\mathrm{SO}(2)" />? First, storing 32 orientation channels per layer multiplies
                activation memory and compute by 32×. Second, rotating a <MathFormula tex="3\times 3" /> square grid by
                arbitrary angles like <MathFormula tex="22.5^\circ" /> requires bilinear interpolation that blurs high
                frequencies and breaks exact equivariance.
              </p>
              <p>
                Weiler &amp; Cesa (NeurIPS 2019) bypassed both bottlenecks by solving the linear intertwiner constraint
                analytically offline: the network only learns scalar linear combination coefficients over smooth
                circular-harmonic radial rings, while pointwise nonlinearities must preserve the representation type
                (e.g., Gated / Norm-ReLU on vector fields rather than componentwise ReLU, which would break rotational
                covariance!).
              </p>
            </>
          ),
          terms: ['E(2)-Steerable CNN', 'Irreducible Representation (Irrep)'],
          references: [
            {
              label: 'General E(2)-Equivariant Steerable CNNs',
              authors: 'Weiler & Cesa',
              venue: 'NeurIPS',
              year: 2019,
            },
            {
              label: 'A Program to Build E(N)-Equivariant Steerable CNNs (escnn)',
              authors: 'Cesa, Lang & Weiler',
              venue: 'ICLR',
              year: 2022,
            },
          ],
        },
        {
          id: 'staff-production-backbone-playbook',
          title: 'Staff Engineering Playbook: Backbone Selection & Production Loss Forensics',
          subtitle: 'Stage 6 · Architectural decision matrix and debugging spatial/equivariance bugs in production',
          tag: 'Production · Section 4.2.2',
          fragments: 2,
          takeaway:
            'Choose ConvNeXt V2 for general dense/edge vision, HDC/UNet + Resize-Conv for pixel-accurate segmentation, and E(2)-Steerable CNNs when orientation symmetry is exact and labels are scarce.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Production Architecture Selection Matrix</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span><strong>High-throughput Detection / Classification</strong></span>
                      <span className="mono">ConvNeXt V2 / InternImage (O(N) linear spatial cost)</span>
                    </div>
                    <div className="kv-row">
                      <span><strong>Dense Segmentation / Diffusion UNet</strong></span>
                      <span className="mono">Resize+Conv upsampling + HDC dilations + BlurPool</span>
                    </div>
                    <div className="kv-row">
                      <span><strong>Pathology / Satellite / Microscopy</strong></span>
                      <span className="mono">E(2)-Steerable / D₄ G-CNN (4×–8× data efficiency)</span>
                    </div>
                    <div className="kv-row">
                      <span><strong>Edge Mobile (&lt;10M params, latency SLA)</strong></span>
                      <span className="mono">Depthwise-Separable Inverted Bottleneck + RepVGG reparam</span>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="production" title="Principal Engineer Loss & Eval Forensics Checklist">
                  <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', lineHeight: 1.5 }}>
                    <li>
                      <strong>Small-batch mAP collapse in Detection?</strong> BatchNorm stats fail at batch=2/4 per GPU →
                      swap to <strong>LayerNorm (ConvNeXt)</strong>, <strong>GroupNorm</strong>, or frozen BN.
                    </li>
                    <li>
                      <strong>Validation jitter under 1-px crop shifts?</strong> Audit all strided layers → drop in{' '}
                      <code>BlurPool</code> before decimation.
                    </li>
                    <li>
                      <strong>Periodic mesh noise in generated images?</strong> Replace <code>ConvTranspose2d</code>{' '}
                      with <code>F.interpolate(..., bilinear) + Conv2d(k=3)</code>.
                    </li>
                    <li>
                      <strong>Model fails on objects near frame edges?</strong> Diagnose zero-padding coordinate bias →
                      train with random crop margins or <code>padding_mode=&apos;reflect&apos;</code>.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This final matrix ties every idea in Chapter 4 directly to real engineering choices. Walk down the
                four rows from top to bottom: use <strong>ConvNeXt V2</strong> or <strong>InternImage</strong> when you
                need linear spatial scaling on high-resolution natural photos; pair <strong>Resize+Conv</strong> with
                co-prime <strong>HDC dilations</strong> and <strong>BlurPool</strong> for pixel-accurate segmentation
                and diffusion UNets; reach for <strong>E(2)-steerable</strong> or <strong>D₄ G-CNNs</strong> whenever
                rotations are exact domain symmetries and labels are expensive; and deploy depthwise-separable inverted
                bottlenecks on strict mobile latency budgets.
              </p>
              <p>
                Keep Fragment 2 handy during incident triage—almost every &ldquo;mysterious&rdquo; vision regression maps
                straight back to a spatial mechanism we proved: tiny detection batches break BatchNorm (switch to
                LayerNorm or GroupNorm), jittery 1-pixel tracking signals Nyquist aliasing (insert BlurPool), grid noise
                exposes indivisible <code>ConvTranspose2d</code> stride, and weak edge accuracy points straight to
                zero-padding coordinate leaks.
              </p>
            </>
          ),
        },
        {
          id: 'group-equivariance-check',
          title: 'Retrieval Check: G-Convolutions & Steerable Equivariance',
          subtitle: 'Verify lifting tensor shapes, parameter sharing, and equivariance conditions',
          tag: 'Check · Section 4.2.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You build a D₄-equivariant CNN (|D₄| = 8: 4 rotations × 2 reflections) for histopathology patch classification. Layer 1 is a lifting conv with 16 output group channels on a (B, 3, 64, 64) image."
              prompt="What is the output tensor shape of Layer 1, and what happens to Layer 1 activations when the input slide is rotated by 90°?"
              options={[
                {
                  id: 'a',
                  label: 'Shape (B, 16, 64, 64); activations stay strictly rotation-invariant without orientation slots',
                  detail: 'Lifting layers are equivariant, not invariant, and explicitly index |G|=8 orientation channels',
                },
                {
                  id: 'b',
                  label: 'Shape (B, 16, 8, 64, 64); maps rotate 90° spatially and cyclically permute across 8 group slots',
                  detail: 'Matches exact semidirect action L_g F(t, r) = F(g⁻¹(t, r)) on ℤ² ⋊ D₄ (or flattened 128 channels)',
                },
                {
                  id: 'c',
                  label: 'Shape (B, 16, 8, 64, 64); requires 8× more independent learnable weights than 16 standard filters',
                  detail: 'All 8 orientations share the exact same canonical kernel ψ',
                },
                {
                  id: 'd',
                  label: 'Shape (B, 16, 8, 64, 64); componentwise ReLU preserves continuous spin-1 SO(2) irrep equivariance',
                  detail: 'Componentwise ReLU breaks SO(2) covariance on non-scalar irreps; Norm/Gated non-linearities are needed',
                },
              ]}
              correctId="b"
              explanation="The lifting convolution evaluates 16 canonical filters across all |D₄| = 8 transformations, producing 16 × 8 = 128 feature maps indexed as (B, 16, 8, 64, 64). Rotating the input by 90° rotates the spatial coordinates by 90° AND cyclically shifts the 4 rotation slots within D₄. Only final pooling over the group dimension |G| creates true invariance."
            />
          ),
          notes: (
            <p>
              Note also option (d)&apos;s distinction: pointwise ReLU preserves equivariance on <em>regular</em> discrete{' '}
              <MathFormula tex="G" />-representations (permuting channels commutes with elementwise ReLU), whereas
              continuous <MathFormula tex="\mathrm{SO}(2)" /> steerable <em>irrep</em> vector fields require Norm-ReLU or
              Gated activations!
            </p>
          ),
        },
      ],
    },
  ],
};
