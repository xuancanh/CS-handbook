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
import { ConvReceptiveFieldLab } from './labs/ConvReceptiveFieldLab';

const CONV_VARIANTS_CODE = `import torch
import torch.nn as nn
import torch.nn.functional as F

# 1. Standard 2D Cross-Correlation: (B, 64, 56, 56) -> (B, 128, 56, 56)
std_conv = nn.Conv2d(64, 128, kernel_size=3, stride=1, padding=1, bias=False)
# Weight shape: (128, 64, 3, 3) -> 73,728 params

# 2. Depthwise-Separable Conv (Xception / MobileNet / ConvNeXt style)
dw_conv = nn.Conv2d(64, 64, kernel_size=3, padding=1, groups=64, bias=False) # 576 params
pw_conv = nn.Conv2d(64, 128, kernel_size=1, bias=False)                      # 8,192 params
# Combined params: 8,768 (~8.4x smaller than standard 3x3)

# 3. Dilated (Atrous) Conv: 3x3 weights spanning 5x5 effective window
atrous = nn.Conv2d(64, 64, kernel_size=3, padding=2, dilation=2, bias=False)

# 4. Avoiding Checkerboard Artifacts in Upsampling (Odena et al., 2016)
# BAD:  nn.ConvTranspose2d(128, 64, kernel_size=3, stride=2, padding=1, output_padding=1)
# GOOD: Bilinear resize followed by stride-1 3x3 Conv
def resize_conv(x: torch.Tensor, conv: nn.Conv2d) -> torch.Tensor:
    up = F.interpolate(x, scale_factor=2, mode="bilinear", align_corners=False)
    return conv(up)`;

function CrossCorrTraceSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable 2D cross-correlation of a 4x4 input matrix with a 2x2 kernel producing a 3x3 feature map"
    >
      <defs>
        <marker id="conv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="29" fontSize="10" fontWeight="700" fill="var(--text)">
        2D Cross-Correlation Trace: Input X (4×4) ⋆ Kernel W (2×2) → Feature Map Y (3×3), s=1, p=0
      </text>

      {/* 4x4 Input Grid */}
      <text x="98" y="50" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Input X (4×4)
      </text>
      {[
        [1, 2, 0, 1],
        [3, 1, 2, 0],
        [0, 4, 1, 3],
        [2, 1, 0, 2],
      ].map((row, r) =>
        row.map((val, c) => {
          const inWindow = r < 2 && c < 2;
          const x = 34 + c * 32;
          const y = 60 + r * 32;
          return (
            <g key={`in-${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width="30"
                height="30"
                rx="4"
                fill={inWindow ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
                stroke={inWindow ? 'var(--teal)' : 'var(--border)'}
                strokeWidth={inWindow ? 1.5 : 1}
              />
              <text
                x={x + 15}
                y={y + 19}
                textAnchor="middle"
                fontSize="8.2"
                fontWeight={inWindow ? '700' : '500'}
                fontFamily="var(--font-mono)"
                fill={inWindow ? 'var(--teal)' : 'var(--text)'}
              >
                {val < 0 ? `−${Math.abs(val)}` : val}
              </text>
            </g>
          );
        })
      )}

      {/* Operator ⋆ */}
      <text x="192" y="128" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        ⋆
      </text>

      {/* 2x2 Kernel Grid */}
      <text x="260" y="78" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Kernel W (2×2)
      </text>
      {[
        [1, -1],
        [2, 0],
      ].map((row, r) =>
        row.map((val, c) => {
          const x = 228 + c * 32;
          const y = 90 + r * 32;
          return (
            <g key={`k-${r}-${c}`}>
              <rect x={x} y={y} width="30" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
              <text x={x + 15} y={y + 19} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                {val > 0 ? `+${val}` : val}
              </text>
            </g>
          );
        })
      )}

      {/* Arrow */}
      <line x1="308" y1="122" x2="366" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#conv-arrow)" />
      <text x="337" y="114" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        dot
      </text>

      {/* 3x3 Output Grid */}
      <text x="430" y="58" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Output Y (3×3)
      </text>
      {[
        [5, 4, 3],
        [2, 7, 4],
        [0, 5, -2],
      ].map((row, r) =>
        row.map((val, c) => {
          const isTopLeft = r === 0 && c === 0;
          const x = 382 + c * 32;
          const y = 68 + r * 32;
          return (
            <g key={`out-${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width="30"
                height="30"
                rx="4"
                fill={isTopLeft ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={isTopLeft ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={isTopLeft ? 1.6 : 1}
              />
              <text
                x={x + 15}
                y={y + 19}
                textAnchor="middle"
                fontSize="8.2"
                fontWeight={isTopLeft ? '700' : '500'}
                fontFamily="var(--font-mono)"
                fill={isTopLeft ? 'var(--accent)' : 'var(--text)'}
              >
                {val < 0 ? `−${Math.abs(val)}` : val}
              </text>
            </g>
          );
        })
      )}

      {/* Right Computation Box */}
      <rect x="504" y="54" width="286" height="144" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="518" y="75" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Top-Left Patch Computation Y[0,0]:
      </text>
      <text x="518" y="96" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1·(+1) + 2·(−1) + 3·(+2) + 1·(0)
      </text>
      <text x="518" y="114" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        = 1 − 2 + 6 + 0 = 5
      </text>
      <line x1="518" y1="128" x2="774" y2="128" stroke="var(--border)" />
      <text x="518" y="146" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MLP dense matrix: 16 × 9 = 144 weights
      </text>
      <text x="518" y="164" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        2×2 Conv kernel: 4 shared weights (36× less!)
      </text>
      <text x="518" y="182" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Cross-corr (no flip) vs math conv (180° flip)
      </text>
    </svg>
  );
}

function ErfGaussianSvg() {
  const cols = 13;
  const center = 6;
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between uniform Theoretical Receptive Field box and Gaussian-decaying Effective Receptive Field"
    >
      <rect x="10" y="8" width="800" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="29" fontSize="10" fontWeight="700" fill="var(--text)">
        Theoretical Receptive Field (TRF) vs. Effective Receptive Field (ERF) for 6× (3×3) Layers (Luo et al., 2016)
      </text>

      {/* Left: Uniform TRF Box */}
      <rect x="28" y="44" width="236" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="146" y="62" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Naive Assumption: Uniform 13×13 Box
      </text>
      {Array.from({ length: cols }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <rect
            key={`u-${r}-${c}`}
            x={94 + c * 8}
            y={74 + r * 8}
            width="7"
            height="7"
            rx="1"
            fill="var(--accent)"
            fillOpacity="0.32"
          />
        ))
      )}
      <text x="146" y="191" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        All 169 pixels look equally reachable
      </text>

      {/* Middle: True Gaussian ERF */}
      <rect x="284" y="44" width="236" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
      <text x="402" y="62" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Actual ERF: Gaussian Decay σ = √(L·2/3)
      </text>
      {Array.from({ length: cols }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const distSq = (r - center) ** 2 + (c - center) ** 2;
          const weight = Math.exp(-distSq / (2 * 4.0));
          return (
            <rect
              key={`g-${r}-${c}`}
              x={350 + c * 8}
              y={74 + r * 8}
              width="7"
              height="7"
              rx="1"
              fill="var(--teal)"
              fillOpacity={Math.max(0.05, weight)}
            />
          );
        })
      )}
      <circle cx="402" cy="126" r="24" fill="none" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="402" y="191" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        85% 2D (92% 1D) mass inside 7×7
      </text>

      {/* Right: Path Counting Intuition */}
      <rect x="540" y="44" width="252" height="154" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="556" y="64" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Why Central Pixels Dominate:
      </text>
      <text x="556" y="86" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Corner (−6,−6): 1² = 1 DAG path
      </text>
      <text x="556" y="104" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Center (0,0): 141² = 19,881 paths
      </text>
      <line x1="556" y1="118" x2="776" y2="118" stroke="var(--border)" />
      <text x="556" y="138" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        TRF radius grows as O(L)
      </text>
      <text x="556" y="156" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        ERF radius grows only as O(√L)
      </text>
      <text x="556" y="178" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ratio ERF / TRF shrinks as 1 / √L
      </text>
    </svg>
  );
}

function AliasingDiagramSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Stride-2 MaxPool aliasing vs Zhang BlurPool anti-aliased downsampling"
    >
      <defs>
        <marker id="bp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <rect x="10" y="8" width="800" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="29" fontSize="10" fontWeight="700" fill="var(--text)">
        Downsampling Equivariance: Naive Stride-2 MaxPool vs. Zhang (ICML 2019) Anti-Aliased BlurPool
      </text>

      {/* Top row: Naive MaxPool */}
      <rect x="26" y="44" width="768" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="42" y="62" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Naive MaxPool(k=2, s=2) — Violates Nyquist Sampling
      </text>
      <rect x="42" y="72" width="166" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="125" y="92" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        x₀ = [0, 1, 0, 0, 1, 0]
      </text>
      <line x1="212" y1="88" x2="244" y2="88" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#bp-arrow)" />
      <rect x="250" y="72" width="170" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="335" y="92" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        MaxPool(s=2) → [1, 0, 1]
      </text>
      <rect x="444" y="72" width="170" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="529" y="92" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Shift +1: [0, 0, 1, 0, 0, 1]
      </text>
      <line x1="618" y1="88" x2="646" y2="88" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#bp-arrow)" />
      <rect x="652" y="72" width="128" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="716" y="92" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        → [0, 1, 1] (no gap!)
      </text>

      {/* Bottom row: BlurPool */}
      <rect x="26" y="128" width="768" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="146" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Anti-Aliased BlurPool = MaxPool(k=2, s=1) → Low-Pass Blur([1,2,1]/4) → Subsample(s=2)
      </text>
      <rect x="42" y="156" width="144" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="114" y="176" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Dense MaxPool (s=1)
      </text>
      <line x1="190" y1="172" x2="216" y2="172" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#bp-arrow)" />
      <rect x="220" y="156" width="176" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="308" y="176" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        2D Blur [1,2,1]⊗[1,2,1]/16
      </text>
      <line x1="400" y1="172" x2="426" y2="172" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#bp-arrow)" />
      <rect x="430" y="156" width="140" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="500" y="176" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        Subsample Stride 2
      </text>
      <line x1="574" y1="172" x2="600" y2="172" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#bp-arrow)" />
      <rect x="604" y="156" width="176" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="692" y="176" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Smooth shift + higher acc
      </text>
    </svg>
  );
}

export const convArithmeticAndReceptiveFieldsTopic: Topic = {
  id: 'conv-arithmetic-erf-equivariance',
  number: '4.1',
  title: 'Convolution Arithmetic, Effective Receptive Fields & Anti-Aliased Equivariance',
  summary:
    'Master 2D cross-correlation geometry, parameter/FLOPs accounting across standard, dilated, transposed, and depthwise-separable convolutions, exact Gaussian ERF decay, and Nyquist-compliant BlurPool downsampling.',
  status: 'ready',
  sections: [
    {
      id: 'conv-cross-correlation-and-variants',
      number: '4.1.1',
      title: '2D Cross-Correlation, Toeplitz Sharing & Convolution Variants',
      depth: 'concept',
      summary:
        'Contrast dense MLP layers against spatially shared cross-correlation kernels, derive exact output dimensions with stride/dilation/padding, and compare parameter/FLOPs budgets across modern factorization variants.',
      prerequisites: ['Chapter 1 (MLPs)', 'Matrix multiplication & dot products'],
      terms: [
        'Cross-Correlation',
        'Weight Sharing',
        'Toeplitz Matrix',
        'Dilated (Atrous) Convolution',
        'Depthwise-Separable Convolution',
        'Checkerboard Artifact',
      ],
      slides: [
        {
          id: 'conv-hand-trace-and-weight-sharing',
          title: 'From Dense MLPs to Spatial Weight Sharing: Hand-Tracing 2D Cross-Correlation',
          subtitle: 'Stage 1 · Concrete 4×4 input ⋆ 2×2 kernel arithmetic and parameter reduction',
          tag: 'First Principles · Section 4.1.1',
          fragments: 2,
          takeaway:
            'A 2D convolutional layer replaces an unstructured O(H²W²) dense matrix with a sparse, doubly block-Toeplitz weight matrix whose kernel parameters are reused across every spatial coordinate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong>Tensor convention (NCHW):</strong> Vision feature maps use shape{' '}
                <code className="mono">(B, C, H, W)</code> = (batch size, channels, height, width).
                Each 2D filter slides a small shared kernel over <MathFormula tex="(H, W)" /> across all{' '}
                <MathFormula tex="C_{\text{in}}" /> channels, so weights have shape{' '}
                <code className="mono">(C_out, C_in, k_H, k_W)</code> instead of a huge dense matrix.
              </div>
              <CrossCorrTraceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Exact Hand-Trace of Remaining Top-Row Outputs
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                      <div className="kv-row"><span>Y[0,0]: [1,2; 3,1] ⋆ W</span><strong>= 1−2+6+0 = 5</strong></div>
                      <div className="kv-row"><span>Y[0,1]: [2,0; 1,2] ⋆ W</span><strong>= 2−0+2+0 = 4</strong></div>
                      <div className="kv-row"><span>Y[0,2]: [0,1; 2,0] ⋆ W</span><strong>= 0−1+4+0 = 3</strong></div>
                      <div className="kv-row"><span>Y[1,0]: [3,1; 0,4] ⋆ W</span><strong>= 3−1+0+0 = 2</strong></div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Cross-Correlation vs. Mathematical Convolution
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Deep learning frameworks (PyTorch, JAX, TensorFlow) compute{' '}
                      <strong>cross-correlation</strong> <MathFormula tex="(X \star W)[i,j] = \sum_{u,v} X[i+u, j+v] W[u,v]" />{' '}
                      without flipping <MathFormula tex="W" /> by 180°. Because weights are learned, flipping only reverses index labels during optimization—except during backprop, where the VJP transpose uses the 180°-flipped kernel!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do we need convolutions instead of flattening an image into a standard MLP? A 224×224×3 RGB image
                has <MathFormula tex="d = 150{,}528" /> pixels, so even one hidden layer of 1,024 neurons burns{' '}
                <MathFormula tex="154\text{M}" /> weights and throws away 2D neighborhood structure.
              </p>
              <p>
                Follow the diagram left to right: the <MathFormula tex="2\times 2" /> kernel slides over the top-left
                patch of <MathFormula tex="X" /> to compute <MathFormula tex="Y[0,0] = 1 - 2 + 6 + 0 = 5" /> using just
                4 shared weights—a 36× reduction compared to a dense <MathFormula tex="16\times 9 = 144" /> weight
                matrix. In multi-channel layers, this dot product sums across all <MathFormula tex="C_{\text{in}}" />{' '}
                channels for each of the <MathFormula tex="C_{\text{out}}" /> filters, and note Fragment 2: PyTorch
                skips the 180° kernel flip (cross-correlation), which is equivalent up to index labels.
              </p>
            </>
          ),
          terms: ['Cross-Correlation', 'Weight Sharing'],
        },
        {
          id: 'conv-output-geometry-and-toeplitz',
          title: 'Exact Output Geometry, Stride, Dilation & Doubly Block-Toeplitz Operators',
          subtitle: 'Stage 2 · General shape formula, zero-padding boundaries, and linear operator structure',
          tag: 'Formal Theory · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Every spatial conv layer is a linear map y = T(W)x whose output extent satisfies H_out = floor((H + 2p − d(k−1) − 1) / s) + 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong>Key definitions:</strong> A <strong>Toeplitz matrix</strong> is constant along every diagonal
                (each row shifts the previous row right by stride <MathFormula tex="s" />—in 2D, <em>doubly block-Toeplitz</em>).
                A <strong>dilated (atrous) conv</strong> inserts <MathFormula tex="d-1" /> zero gaps between kernel weights
                to widen reach without adding parameters.
              </div>
              <Derivation
                title="Output Spatial Dimension & Transposed Adjoint Geometry"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Effective Kernel Span under Dilation d',
                    tex: String.raw`k_{\text{eff}} = d(k - 1) + 1`,
                    note: 'Inserting d − 1 zeros between each of the k − 1 gaps expands a 3×3 kernel with d=2 to span 2(3−1)+1 = 5 pixels while storing only 9 weights.',
                  },
                  {
                    label: '2. General Output Height & Width Formula',
                    tex: String.raw`H_{\text{out}} = \left\lfloor \frac{H_{\text{in}} + 2p - d(k - 1) - 1}{s} \right\rfloor + 1`,
                    note: 'After padding p zeros on both sides, the padded length is H_in + 2p. Subtracting the effective kernel span k_eff leaves the number of valid stride-s step offsets.',
                  },
                  {
                    label: '3. Exact "Same" Padding Condition (s = 1)',
                    tex: String.raw`H_{\text{out}} = H_{\text{in}} \iff p = \frac{d(k - 1)}{2} \quad (\text{for odd } k)`,
                    note: 'With s=1, k=3, d=1, p=1 preserves resolution. Even kernels (k=2 or k=4) require asymmetric padding because d(k−1)/2 is a half-integer.',
                  },
                  {
                    label: '4. Matrix-Vector & Transposed Adjoint View',
                    tex: String.raw`y = C x \;\;(C \in \mathbb{R}^{N_{\text{out}} \times N_{\text{in}}}), \qquad \frac{\partial L}{\partial x} = C^\top \frac{\partial L}{\partial y}`,
                    note: 'The backward pass with respect to input x multiplies by Cᵀ—which is literally a transposed convolution (fractionally strided conv) with stride s.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Representing 1D convolution as a matrix <MathFormula tex="C" /> reveals its algebraic structure: each
                row is shifted by <MathFormula tex="s" /> columns relative to the previous row. When <MathFormula tex="s=1" />,{' '}
                <MathFormula tex="C" /> is a <strong>Toeplitz matrix</strong> (constant along diagonals); in 2D,{' '}
                <MathFormula tex="C" /> is doubly block-Toeplitz.
              </p>
              <p>
                Why does the floor operator <MathFormula tex="\lfloor \cdot \rfloor" /> matter in production? If{' '}
                <MathFormula tex="H_{\text{in}} + 2p - k_{\text{eff}}" /> is not divisible by <MathFormula tex="s" />,
                the rightmost/bottommost pixels are silently dropped in the forward pass. Consequently, the backward{' '}
                <code>ConvTranspose2d</code> is ambiguous unless an explicit <code>output_padding</code> resolves the
                remainder <MathFormula tex="(H_{\text{in}} + 2p - k_{\text{eff}}) \bmod s" />.
              </p>
            </>
          ),
          terms: ['Toeplitz Matrix', 'Dilated (Atrous) Convolution'],
          references: [
            {
              label: 'A guide to convolution arithmetic for deep learning',
              authors: 'Dumoulin & Visin',
              venue: 'arXiv:1603.07285',
              year: 2016,
            },
          ],
        },
        {
          id: 'conv-params-flops-and-checkerboard',
          title: 'Params & FLOPs Accounting: Standard vs. Depthwise-Separable vs. Transposed Conv',
          subtitle: 'Stage 3 · Quantifying 8×–9× compute reductions and eliminating upsampling checkerboards',
          tag: 'Mechanisms · Section 4.1.1',
          fragments: 2,
          takeaway:
            'Depthwise-separable convolution reduces parameters and MACs by 1/C_out + 1/k² (~8.4× for 3×3 at C=256), while transposed convolution with indivisible stride/kernel causes checkerboard artifacts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Cost Comparison at 56×56 Feature Map (C_in = C_out = 256, k = 3, s = 1)"
                defaultScale="log"
                items={[
                  {
                    label: 'Standard 3×3 Conv',
                    sublabel: '9 × 256 × 256 weights',
                    value: 589824,
                    displayValue: '589.8K params · 1.85G MACs',
                    tone: 'danger',
                  },
                  {
                    label: 'Depthwise-Separable (DW + PW)',
                    sublabel: '3×3 DW (2.3K) + 1×1 PW (65.5K)',
                    value: 67840,
                    displayValue: '67.8K params · 0.21G MACs (8.7× less)',
                    tone: 'ok',
                  },
                  {
                    label: 'ResNet Bottleneck (256→64→256)',
                    sublabel: '1×1 + 3×3(64) + 1×1',
                    value: 69632,
                    displayValue: '69.6K params · 0.22G MACs (8.5× less)',
                    tone: 'teal',
                  },
                  {
                    label: 'Pointwise 1×1 Conv Only',
                    sublabel: 'Zero spatial mixing (k = 1)',
                    value: 65536,
                    displayValue: '65.5K params · 0.21G MACs',
                    tone: 'purple',
                  },
                ]}
                footnote="Note: Depthwise conv (groups=C) has low arithmetic intensity (few FLOPs per memory byte); modern hardware schedules it carefully or widens kernels (e.g., 7×7 in ConvNeXt)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Exact Depthwise-Separable Savings Ratio</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <MathFormula
                        display
                        tex="\frac{\text{MACs}_{\text{DW-Sep}}}{\text{MACs}_{\text{Std}}} = \frac{H W (k^2 C_{\text{in}} + C_{\text{in}} C_{\text{out}})}{H W k^2 C_{\text{in}} C_{\text{out}}} = \frac{1}{C_{\text{out}}} + \frac{1}{k^2}"
                      />
                      For <MathFormula tex="k=3, C_{\text{out}}=256" />, the factor is{' '}
                      <strong className="mono">1/256 + 1/9 ≈ 0.115 (8.7× reduction)</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Transposed Conv Checkerboard Artifacts">
                    When <code>ConvTranspose2d</code> uses a kernel size <MathFormula tex="k" /> not divisible by stride{' '}
                    <MathFormula tex="s" /> (e.g., <MathFormula tex="k=3, s=2" />), output pixels receive uneven overlap
                    counts (some get 2 kernel hits, neighbors get 1). Even with uniform weights, gradients amplify this
                    grid! Fix: use <strong>bilinear/nearest resize followed by stride-1 conv</strong> (Odena et al., 2016).
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Standard convolution assumes spatial correlations and cross-channel correlations must be coupled in a
                single tensor contraction. Xception (Chollet, 2017) and MobileNet (Howard et al., 2017) showed that
                factorizing them into a per-channel spatial filter (<code>groups=C</code>) followed by a{' '}
                <MathFormula tex="1\times 1" /> cross-channel projection cuts FLOPs nearly by <MathFormula tex="k^2" />.
              </p>
              <p>
                One crucial hardware nuance: while depthwise <MathFormula tex="3\times 3" /> uses tiny FLOPs, its
                arithmetic intensity (FLOPs per byte loaded from DRAM) is low compared to dense <MathFormula tex="1\times 1" />{' '}
                GEMMs. Increasing the depthwise kernel to <MathFormula tex="7\times 7" /> (as in ConvNeXt) raises spatial
                compute slightly while still representing less than 2% of total block FLOPs.
              </p>
            </>
          ),
          terms: ['Depthwise-Separable Convolution', 'Checkerboard Artifact'],
          references: [
            {
              label: 'Xception: Deep Learning with Depthwise Separable Convolutions',
              authors: 'Chollet',
              venue: 'CVPR',
              year: 2017,
            },
            {
              label: 'Deconvolution and Checkerboard Artifacts',
              authors: 'Odena, Dumoulin & Olah',
              venue: 'Distill',
              year: 2016,
            },
          ],
        },
        {
          id: 'pytorch-conv-variants-walkthrough',
          title: 'PyTorch Tensor Contractions, Grouped Convs & Im2Col Memory Layout',
          subtitle: 'Stage 3 · Tracing tensor shapes and GEMM lowering in production code',
          tag: 'Internals · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Hardware executes 2D convolution as dense GEMM via im2col (or implicit GEMM / Winograd), turning k²C_in patch elements into matrix columns.',
          visual: (
            <CodeWalkthrough
              title="Convolution Variants & Anti-Checkerboard Upsampling"
              filename="conv_variants.py"
              language="python"
              code={CONV_VARIANTS_CODE}
              steps={[
                {
                  title: 'Standard 3×3 Cross-Correlation',
                  lines: [5, 6, 7],
                  tag: 'Dense',
                  explanation:
                    'Weight shape (C_out, C_in, k, k) = (128, 64, 3, 3) couples all 64 input channels into each of 128 output filters. Setting bias=False is standard whenever BatchNorm/LayerNorm follows.',
                },
                {
                  title: 'Depthwise-Separable Factorization (groups=C)',
                  lines: [9, 10, 11, 12],
                  tag: 'Factorized',
                  explanation:
                    'groups=64 splits input and output into 64 independent 1-channel convolutions (weight shape (64, 1, 3, 3)), then a 1×1 pointwise conv mixes all 64 channels into 128.',
                },
                {
                  title: 'Atrous / Dilated Convolution',
                  lines: [14, 15],
                  tag: 'Sparse Span',
                  explanation:
                    'With k=3 and dilation=2, effective span is 5×5, so padding=2 keeps H_out = H_in without increasing parameter count.',
                },
                {
                  title: 'Resize + Conv vs. ConvTranspose2d',
                  lines: [17, 18, 19, 20, 21, 22],
                  tag: 'Upsampling',
                  explanation:
                    'Replacing stride-2 ConvTranspose2d with bilinear interpolation + stride-1 Conv2d completely eliminates periodic overlap checkerboards in decoders and diffusion UNets.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Under the hood, GPUs rarely run nested 6-deep loops for convolution. Instead, <strong>im2col</strong>{' '}
                (or implicit GEMM in cuDNN) unfolds every <MathFormula tex="C_{\text{in}} \times k \times k" /> patch into
                columns of a matrix of shape <MathFormula tex="(C_{\text{in}} k^2) \times (H_{\text{out}} W_{\text{out}})" />,
                reducing convolution to a single Tensor Core matrix multiplication against reshaped weights{' '}
                <MathFormula tex="(C_{\text{out}}, C_{\text{in}} k^2)" />.
              </p>
              <p>
                For <MathFormula tex="3\times 3" /> stride-1 convolutions specifically, <strong>Winograd F(2×2, 3×3)</strong>{' '}
                uses algebraic transform identities to reduce multiplications by 2.25× (from 36 to 16 multiplies per
                2×2 output tile) at the cost of slight numerical sensitivity in FP16.
              </p>
            </>
          ),
        },
        {
          id: 'conv-arithmetic-check',
          title: 'Retrieval Check: Convolution Output Geometry & Parameter Accounting',
          subtitle: 'Compute exact spatial dimensions and weights for dilated + grouped layers',
          tag: 'Check · Section 4.1.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Input tensor shape: (B=8, C=128, H=32, W=32). Layer: nn.Conv2d(128, 256, kernel_size=3, stride=2, padding=2, dilation=2, groups=4, bias=False)."
              prompt="What are the exact output spatial height H_out and total weight parameter count?"
              options={[
                {
                  id: 'a',
                  label: 'H_out = 16, Params = 294,912',
                  detail: 'Ignores groups=4 division on C_in',
                },
                {
                  id: 'b',
                  label: 'H_out = 16, Params = 73,728',
                  detail: 'Applies both dilation=2 span k_eff=5 and groups=4 channel partitioning',
                },
                {
                  id: 'c',
                  label: 'H_out = 17, Params = 73,728',
                  detail: 'Treats dilation=2 as effective kernel k=3 instead of k_eff=5',
                },
                {
                  id: 'd',
                  label: 'H_out = 15, Params = 18,432',
                  detail: 'Divides parameters by groups² instead of groups',
                },
              ]}
              correctId="b"
              explanation="Effective kernel span is k_eff = d(k−1)+1 = 2(3−1)+1 = 5. Then H_out = floor((32 + 2·2 − 5)/2) + 1 = floor(31/2) + 1 = 15 + 1 = 16. Weight tensor shape is (C_out, C_in/groups, k, k) = (256, 32, 3, 3) → 256 × 32 × 9 = 73,728 parameters."
            />
          ),
          notes: (
            <p>
              Verify both pieces step by step: dilation changes the spatial span <MathFormula tex="k_{\text{eff}} = 5" />{' '}
              without adding weights, while <code>groups=4</code> partitions channels into 4 isolated <MathFormula tex="32 \to 64" />{' '}
              convolutions, reducing weight count by a factor of 4 (not <MathFormula tex="4^2" />).
            </p>
          ),
        },
      ],
    },
    {
      id: 'effective-receptive-fields',
      number: '4.1.2',
      title: 'Theoretical vs. Effective Receptive Fields (ERF) & Gaussian Decay',
      depth: 'mechanism',
      summary:
        'Derive Theoretical Receptive Field (TRF) growth, prove why the Central Limit Theorem forces the true Effective Receptive Field (ERF) to decay as a Gaussian of radius O(√L), and run live experiments in ConvReceptiveFieldLab.',
      prerequisites: ['Section 4.1.1 (Conv Arithmetic)', 'Chapter 2 (Jacobians & Residual Flows)'],
      terms: [
        'Theoretical Receptive Field (TRF)',
        'Effective Receptive Field (ERF)',
        'Central Limit Theorem (CLT)',
        'Gridding Artifact',
        'Hybrid Dilated Convolution (HDC)',
      ],
      slides: [
        {
          id: 'trf-recursion-and-stacking',
          title: 'Theoretical Receptive Field (TRF) Recursion & Factorized 3×3 Stacking',
          subtitle: 'Stage 1 & 2 · Exact layer-by-layer span growth and VGG stacking efficiency',
          tag: 'Formal Theory · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Each layer expands the Theoretical Receptive Field by (k_eff − 1) times the cumulative stride product J_{ℓ−1}, allowing three 3×3 convs to match one 7×7 conv with 45% fewer weights.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong>What is the TRF?</strong> The <strong>Theoretical Receptive Field (TRF)</strong> is the total
                diameter <MathFormula tex="R_\ell" /> (in original input pixels) that can <em>algebraically</em>{' '}
                influence a single neuron in layer <MathFormula tex="\ell" /> through any path—regardless of whether
                those border pixels actually carry meaningful gradient weight.
              </div>
              <Derivation
                title="Exact Theoretical Receptive Field (TRF) Recursion"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Cumulative Jump (Effective Stride) at Layer ℓ',
                    tex: String.raw`J_0 = 1, \qquad J_{\ell} = J_{\ell-1} \cdot s_{\ell} = \prod_{i=1}^{\ell} s_i`,
                    note: 'One step in feature map ℓ shifts the center coordinate on the original input image by J_ℓ pixels.',
                  },
                  {
                    label: '2. TRF Diameter Recursion R_ℓ',
                    tex: String.raw`R_0 = 1, \qquad R_{\ell} = R_{\ell-1} + \bigl(d_{\ell}(k_{\ell} - 1)\bigr) \cdot J_{\ell-1}`,
                    note: 'Notice it scales by J_{ℓ−1} (the input stride of layer ℓ), NOT J_ℓ. A stride-1 3×3 conv after two stride-2 layers expands TRF by 2×4 = 8 pixels per step!',
                  },
                  {
                    label: '3. Three 3×3 Convs vs. One 7×7 Conv (s = 1, d = 1)',
                    tex: String.raw`R_3 = 1 + 2 + 2 + 2 = 7 \quad\text{with}\quad 3(3^2 C^2) = 27 C^2 < 49 C^2`,
                    note: 'Stacking three 3×3 layers attains the same 7×7 TRF as one 7×7 dense conv while cutting parameters by 45% and inserting 3 nonlinearities instead of 1.',
                  },
                  {
                    label: '4. Exponential TRF Growth via Exponential Dilation',
                    tex: String.raw`d_\ell = 2^{\ell - 1}, \; k = 3, \; s = 1 \implies R_L = 2^{L+1} - 1`,
                    note: 'Doubling dilation (d = 1, 2, 4, 8) grows TRF exponentially O(2^L) without downsampling spatial resolution—the core trick behind WaveNet and DeepLab ASPP.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four steps carefully—the single most common hand-calculation mistake is multiplying
                by <MathFormula tex="J_\ell" /> instead of <MathFormula tex="J_{\ell-1}" />. Start in Step 1 with the
                cumulative jump: after a stride-2 layer, neighboring feature pixels sit <MathFormula tex="J_1 = 2" />{' '}
                input pixels apart.
              </p>
              <p>
                In Step 2, a second <MathFormula tex="3\times 3" /> layer (<MathFormula tex="s=1" />) spans 3 units
                spaced by <MathFormula tex="J_1 = 2" />, adding <MathFormula tex="(3-1)\cdot 2 = 4" /> input pixels so{' '}
                <MathFormula tex="R_2 = 3 + 4 = 7" />. Step 3 shows why VGG replaced <MathFormula tex="7\times 7" />{' '}
                with three <MathFormula tex="3\times 3" /> layers: identical <MathFormula tex="7\times 7" /> reach, 45%
                fewer weights (<MathFormula tex="27C^2" /> vs. <MathFormula tex="49C^2" />), and three nonlinearities.
                Finally, Step 4 doubles dilation (<MathFormula tex="1,2,4,8" />) to grow reach exponentially without
                shrinking the spatial grid.
              </p>
            </>
          ),
          terms: ['Theoretical Receptive Field (TRF)'],
        },
        {
          id: 'erf-gaussian-decay-clt',
          title: 'The Central Limit Theorem of Convs: Why Effective Receptive Fields Decay as O(√L)',
          subtitle: 'Stage 2 & 3 · Luo et al. (NeurIPS 2016) exact impulse-response proof',
          tag: 'Formal Theory · Section 4.1.2',
          fragments: 2,
          takeaway:
            'By the Central Limit Theorem, L stacked convolutions produce a Gaussian gradient impulse response whose effective radius grows as O(√L), occupying an ever-shrinking 1/√L fraction of the O(L) TRF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ErfGaussianSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Exact Linear-Chain Gradient Distribution
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Define ERF as the partial derivative <MathFormula tex="\partial y_{0,0}^{(L)} / \partial x_{i,j}^{(0)}" />.
                      With uniform weights <MathFormula tex="w = 1/k^2" />, backpropagating a unit impulse at the top center
                      applies <MathFormula tex="L" /> repeated convolutions:
                      <MathFormula display tex="\text{ERF}_L = \underbrace{w * w * \dots * w}_{L \text{ times}} \xrightarrow{\text{CLT}} \mathcal{N}\!\left(0,\; L \sigma_k^2 I\right)" />
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Variance Scaling for k×k Kernels
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      For a uniform <MathFormula tex="k\times k" /> kernel, single-layer variance is{' '}
                      <MathFormula tex="\sigma_k^2 = \frac{k^2 - 1}{12}" />. Thus 95% ERF diameter is{' '}
                      <MathFormula tex="\approx 4 \sqrt{L \frac{k^2 - 1}{12}}" />:
                      <div className="kv-list mono" style={{ marginTop: '0.35rem', fontSize: '0.77rem' }}>
                        <div className="kv-row"><span>L=12, k=3 (TRF=25)</span><strong>ERF σ=2.83 → ~11 px (44%)</strong></div>
                        <div className="kv-row"><span>L=50, k=3 (TRF=101)</span><strong>ERF σ=5.77 → ~23 px (23%)</strong></div>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Luo et al. (NeurIPS 2016) punctured a widespread misconception: engineers assumed stacking 20{' '}
                <MathFormula tex="3\times 3" /> layers gave a detector full access to a <MathFormula tex="41\times 41" />{' '}
                context window. In reality, because peripheral pixels have exponentially fewer paths to the output center
                (Pascal's triangle / multinomial coefficients), their gradient signal decays exponentially faster than
                central pixels.
              </p>
              <p>
                Why does this explain modern architectural shifts? Notice <MathFormula tex="\sigma_{\text{ERF}} \propto \sqrt{L} \cdot k" />:
                the ERF grows <strong>linearly</strong> with kernel size <MathFormula tex="k" />, but only as the{' '}
                <strong>square root</strong> of depth <MathFormula tex="L" />! That mathematical asymmetry motivates
                large-kernel designs like ConvNeXt (<MathFormula tex="7\times 7" />) and RepLKNet (<MathFormula tex="31\times 31" />).
              </p>
            </>
          ),
          terms: ['Effective Receptive Field (ERF)', 'Central Limit Theorem (CLT)'],
          references: [
            {
              label: 'Understanding the Effective Receptive Field in Deep Convolutional Neural Networks',
              authors: 'Luo, Li, Urtasun & Zemel',
              venue: 'NeurIPS',
              year: 2016,
            },
          ],
        },
        {
          id: 'skips-dilations-and-gridding',
          title: 'How ResNet Skips, ReLU Gating & Dilations Reshape the ERF (and Gridding Pathologies)',
          subtitle: 'Stage 4 · Residual Gaussian mixtures vs. dilated checkerboard gridding holes',
          tag: 'Trade-Offs · Section 4.1.2',
          fragments: 2,
          takeaway:
            'Residual connections turn the ERF into a sharp mixture dominated by short paths, while constant-rate dilations induce blind-spot gridding artifacts solved only by Hybrid Dilated Convolutions (HDC).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="invariant" title="Residual Networks Shrink Effective Context">
                    In <MathFormula tex="x_{\ell+1} = x_\ell + F_\ell(x_\ell)" />, expanding the unrolled sum creates{' '}
                    <MathFormula tex="2^L" /> paths whose lengths follow a Binomial distribution centered at{' '}
                    <MathFormula tex="L/2" /> (Veit et al., 2016). Because shorter paths carry exponentially higher
                    gradient weight at initialization, a 50-layer ResNet exhibits an even <em>sharper</em> central ERF
                    peak than a plain chain unless trained with multi-scale losses or large kernels!
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Dilated Gridding Artifacts (Wang et al., 2018)">
                    Stacking multiple layers with identical dilation <MathFormula tex="d = 2" /> (or{' '}
                    <MathFormula tex="d = 2, 4, 8" /> without <MathFormula tex="d = 1" />) samples inputs solely on a
                    sparse lattice where adjacent pixels never interact—leaving blind spots ("gridding") in dense
                    segmentation. <strong>Fix (HDC):</strong> choose co-prime dilation cycles like{' '}
                    <code>[1, 2, 5]</code> or <code>[1, 2, 3]</code> whose max step satisfies{' '}
                    <MathFormula tex="M_i \le k" />.
                  </Callout>
                </Fragment>
              </div>
              <Callout kind="research" title="Sub-Quadratic Global Context Alternatives">
                To break the <MathFormula tex="O(\sqrt{L})" /> ERF bottleneck in dense vision tasks (segmentation,
                detection), modern architectures either (1) insert Squeeze-and-Excitation / global average pooling
                branches (ASPP), (2) use large <MathFormula tex="7\times 7" />–<MathFormula tex="31\times 31" /> depthwise
                kernels (ConvNeXt, RepLKNet), or (3) hybridize with Windowed/Global Self-Attention.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                ReLU activations introduce a second subtlety: unlike a linear network where ERF is strictly input-independent,
                ReLU gates zero out negative paths dynamically. During training, weights often adapt to widen the ERF
                compared to random initialization, yet Luo et al. demonstrated experimentally that even fully trained
                ResNets still concentrate &gt;90% of gradient sensitivity inside a tight Gaussian core.
              </p>
              <p>
                In dense prediction pipelines (semantic segmentation, depth estimation), diagnose gridding immediately by
                visualizing the feature map FFT or passing a 1-pixel impulse through the frozen decoder: periodic zero
                responses reveal missing co-prime coverage in the dilation schedule.
              </p>
            </>
          ),
          terms: ['Gridding Artifact', 'Hybrid Dilated Convolution (HDC)'],
          references: [
            {
              label: 'Understanding Convolution for Semantic Segmentation (HDC)',
              authors: 'Wang, Chen, Yuan, Liu, Huang, Hou & Cottrell',
              venue: 'WACV',
              year: 2018,
            },
          ],
        },
        {
          id: 'erf-check',
          title: 'Retrieval Check: ERF Scaling vs. Kernel Size & Depth',
          subtitle: 'Compare depth scaling O(√L) against kernel scaling O(k)',
          tag: 'Check · Section 4.1.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You need to double the Effective Receptive Field (ERF) standard deviation σ_ERF of a plain stride-1 convolutional stem using only 3×3 vs. larger kernels."
              prompt="According to Luo et al. (2016) CLT scaling σ_ERF ≈ √(L · (k² − 1) / 12), how do depth L and kernel size k differ in doubling σ_ERF?"
              options={[
                {
                  id: 'a',
                  label: 'Doubling depth L doubles σ_ERF directly, whereas doubling kernel size k quadruples σ_ERF',
                  detail: 'Confuses TRF linear scaling with ERF square-root scaling',
                },
                {
                  id: 'b',
                  label: 'Adding ResNet skip connections doubles σ_ERF automatically without changing depth L or k',
                  detail: 'Skip connections bias toward shorter paths, making the central peak sharper',
                },
                {
                  id: 'c',
                  label: 'Depth must quadruple (4L) to double σ_ERF, while widening kernel k scales it linearly',
                  detail: 'Because σ_ERF ∝ √L · k, 4× depth gives √4 = 2× while ~2× kernel gives ~2× directly',
                },
                {
                  id: 'd',
                  label: 'ReLU gating flattens the Gaussian impulse decay so the ERF spans the full TRF uniformly',
                  detail: 'Experimental ERFs remain strongly Gaussian-peaked even after training',
                },
              ]}
              correctId="c"
              explanation="Because L-fold convolution adds variances (Var_total = L · Var_kernel), standard deviation scales as √L · √((k²−1)/12) ≈ O(√L · k). Doubling ERF with fixed 3×3 kernels therefore requires 4× depth, whereas doubling k expands ERF roughly linearly—explaining ConvNeXt's 7×7 and RepLKNet's 31×31 designs."
            />
          ),
          notes: (
            <p>
              Keep this <MathFormula tex="O(\sqrt{L}\cdot k)" /> distinction sharp: TRF scales as{' '}
              <MathFormula tex="O(L \cdot k)" />, while actual gradient-weighted ERF scales only as{' '}
              <MathFormula tex="O(\sqrt{L}\cdot k)" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'equivariance-aliasing-blurpool',
      number: '4.1.3',
      title: 'Translation Equivariance, Pooling Invariance & Anti-Aliased BlurPool',
      depth: 'internals',
      summary:
        'Formalize translation equivariance vs. invariance as operator commutation, diagnose how stride-2 pooling/convs violate Nyquist sampling, and implement Zhang (ICML 2019) BlurPool plus circular padding fixes.',
      prerequisites: ['Section 4.1.1 (Conv Arithmetic)', 'Basic Fourier / Nyquist intuition'],
      terms: [
        'Translation Equivariance',
        'Translation Invariance',
        'Nyquist Sampling Theorem',
        'Subsampling Aliasing',
        'BlurPool',
        'Boundary Coordinate Leak',
      ],
      slides: [
        {
          id: 'equivariance-vs-invariance-derivation',
          title: 'Formal Operator Commutation: Translation Equivariance vs. Pooling Invariance',
          subtitle: 'Stage 2 · Distinguishing [T_Δ, f] = 0 from global invariance f(T_Δ x) = f(x)',
          tag: 'Formal Theory · Section 4.1.3',
          fragments: 0,
          takeaway:
            'Stride-1 convolution is strictly translation-equivariant (T_Δ commutes with Conv), whereas global pooling is translation-invariant; stride-s subsampling breaks equivariance for non-multiples of s.',
          visual: (
            <Derivation
              title="Translation Equivariance & Strided Subsampling Failure"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Shift Operator T_Δ on Spatial Signals',
                  tex: String.raw`(T_\Delta x)[n] = x[n - \Delta], \qquad \Delta \in \mathbb{Z}^2`,
                  note: 'Shifts every spatial coordinate by integer vector Δ (assuming circular boundary or infinite plane).',
                },
                {
                  label: '2. Stride-1 Convolution Commutes with Shifts (Equivariance)',
                  tex: String.raw`\bigl((T_\Delta x) \star w\bigr)[n] = \sum_{u} x[n - \Delta + u] w[u] = (x \star w)[n - \Delta] = T_\Delta(x \star w)[n]`,
                  note: 'Shifting the input image shifts the output feature map by the exact same Δ: f(T_Δ x) = T_Δ f(x).',
                },
                {
                  label: '3. Stride-s Subsampling Breaks Equivariance',
                  tex: String.raw`S_s(T_1 x)[m] = x[s m - 1] \neq x[s(m - \tfrac{1}{s})] \quad\text{unless } s \mid \Delta`,
                  note: 'A 1-pixel shift moves features onto a completely different subsampling coset (odd vs. even grid indices), causing sudden activation jumps!',
                },
                {
                  label: '4. Global Average Pooling (GAP) Achieves Invariance',
                  tex: String.raw`\mathrm{GAP}(T_\Delta x) = \frac{1}{HW}\sum_{n} x[n - \Delta] = \mathrm{GAP}(x)`,
                  note: 'Equivariant convolutional blocks preserve spatial pose until the final Global Average Pooling (GAP) collapses coordinates into an invariant classification vector.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Many learners mix up <strong>equivariance</strong> and <strong>invariance</strong>, so let&apos;s walk
                through the four steps together. Step 1 defines the shift operator <MathFormula tex="T_\Delta" /> that
                slides an image by <MathFormula tex="\Delta" /> pixels. Step 2 proves that stride-1 convolution is
                strictly equivariant: if a cat moves right by 20 pixels, the cat-ear feature map moves right by 20
                pixels—it preserves spatial pose, which object detectors and segmentation models depend on.
              </p>
              <p>
                Step 3 reveals the catch: subsampling with stride <MathFormula tex="s" /> breaks equivariance whenever{' '}
                <MathFormula tex="\Delta" /> is not a multiple of <MathFormula tex="s" />, snapping features onto a
                different odd/even sampling grid. Only in Step 4, when Global Average Pooling (GAP) sums across every{' '}
                <MathFormula tex="(h,w)" /> coordinate, does the final classifier vector become shift-invariant.
              </p>
            </>
          ),
          terms: ['Translation Equivariance', 'Translation Invariance'],
        },
        {
          id: 'nyquist-aliasing-blurpool-trace',
          title: 'Nyquist Aliasing in Strided Layers & Zhang (2019) Anti-Aliased BlurPool',
          subtitle: 'Stage 3 & 4 · Why stride-2 MaxPool fails 1-pixel shifts and how [1,2,1]/4 fixes it',
          tag: 'Internals · Section 4.1.3',
          fragments: 0,
          takeaway:
            'Decimating by stride 2 without pre-filtering aliases frequencies above ω = π/2; splitting MaxPool(s=2) into dense MaxPool(s=1) + low-pass BlurPool(s=2) restores shift consistency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong>Nyquist aliasing in plain English:</strong> Downsampling by stride 2 drops half the samples, so
                any wave oscillating faster than the <strong>Nyquist limit</strong> (<MathFormula tex="\omega = \pi/2" />)
                folds back as a fake low-frequency pattern (<em>aliasing</em>). <strong>BlurPool</strong> applies a gentle
                low-pass blur <em>before</em> subsampling to remove those too-fast ripples first.
              </div>
              <AliasingDiagramSvg />
              <StateTrace
                title="1D Signal Trace: 1-Pixel Shift Through MaxPool(s=2) vs. BlurPool"
                columns={['Stage / Operator', 'x₀ = [0, 1, 0, 0, 1, 0]', 'Shift vs. Base']}
                steps={[
                  {
                    label: 'Input x₀ vs. Shifted x₁',
                    summary: 'Shift a high-frequency two-spike pattern right by Δ = 1 pixel.',
                    status: 'normal',
                    state: {
                      'Base x₀': '[0, 1, 0, 0, 1, 0]',
                      'Shifted x₁ = T₁(x₀)': '[0, 0, 1, 0, 0, 1]',
                      'L1 Energy': 'Both sum to 2.0 (identical)',
                    },
                  },
                  {
                    label: 'Naive MaxPool(k=2, s=2)',
                    summary: 'Grouping pairs (0,1),(2,3),(4,5) turns x₀ into [1,0,1] vs x₁ into [0,1,1]—phase jumps erratically!',
                    status: 'fault',
                    state: {
                      'MaxPool(x₀)': '[1, 0, 1]  (sum = 2.0)',
                      'MaxPool(x₁)': '[0, 1, 1]  (adjacent spikes!)',
                      'Shift Consistency': 'Broken: gap of 1 bin vanishes',
                    },
                  },
                  {
                    label: 'Dense MaxPool(k=2, s=1)',
                    summary: 'Step 1 of BlurPool computes MaxPool at stride 1—strictly shift-equivariant!',
                    status: 'normal',
                    state: {
                      'DenseMax(x₀)': '[1, 1, 0, 1, 1, 0]',
                      'DenseMax(x₁)': '[0, 1, 1, 0, 1, 1]',
                      'Shift Consistency': 'Exact: DenseMax(x₁) = T₁(DenseMax(x₀))',
                    },
                  },
                  {
                    label: 'Blur [1,2,1]/4 + Subsample(s=2)',
                    summary: 'Low-pass binomial filter suppresses Nyquist-violating frequencies before stride-2 decimation.',
                    status: 'ok',
                    state: {
                      'BlurPool(x₀)': '[0.75, 0.50, 0.75]',
                      'BlurPool(x₁)': '[0.50, 0.75, 0.75]',
                      'Shift Consistency': 'Smooth energy preservation (ΔL2 < 5%)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                By the <strong>Nyquist–Shannon sampling theorem</strong>, subsampling a discrete signal by stride{' '}
                <MathFormula tex="s=2" /> halves the representable frequency bandwidth to <MathFormula tex="|\omega| \le \pi/2" />.
                Non-linearities like ReLU and MaxPool continually generate fresh high-frequency harmonics above{' '}
                <MathFormula tex="\pi/2" />. Without a low-pass filter before decimation, those high frequencies fold back
                into low frequencies as aliasing distortion.
              </p>
              <p>
                Richard Zhang (ICML 2019) showed that standard ResNet-50 top-1 accuracy fluctuates by several percent
                under simple 1-pixel diagonal image shifts—and dropping a <MathFormula tex="3\times 3" /> binomial filter{' '}
                <code>[1,2,1]⊗[1,2,1]/16</code> before every stride-2 MaxPool, strided Conv, and AvgPool simultaneously{' '}
                <strong>improves clean accuracy (+0.7–1.2% ImageNet)</strong> and boosts shift consistency from ~85% to
                &gt;93% with negligible overhead.
              </p>
            </>
          ),
          terms: ['Nyquist Sampling Theorem', 'Subsampling Aliasing', 'BlurPool'],
          references: [
            {
              label: 'Making Convolutional Networks Shift-Invariant Again',
              authors: 'Zhang',
              venue: 'ICML',
              year: 2019,
            },
          ],
        },
        {
          id: 'border-effects-and-coordinate-leaks',
          title: 'Zero-Padding Coordinate Leaks & Border Equivariance Failures in Production',
          subtitle: 'Stage 4 & 6 · How boundary padding breaks translation equivariance and leaks absolute position',
          tag: 'Production Forensics · Section 4.1.3',
          fragments: 2,
          takeaway:
            'Zero-padding injects a sharp zero-boundary discontinuity that CNNs exploit to encode absolute pixel coordinates—fixing equivariance requires circular/reflection padding or explicit CoordConv when position is desired.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="pitfall" title="Zero-Padding Leaks Absolute Coordinates (Islam et al., ICLR 2020)">
                    A filter trained near an image border sees deterministic zeros outside <MathFormula tex="[0, H)" />.
                    Over multiple <MathFormula tex="3\times 3" /> layers, that boundary signature propagates inward across
                    the entire feature map! CNNs silently memorize <em>"centered objects = face, corner = background"</em>,
                    failing catastrophically when deployed on crops or panoramic tiling.
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="production" title="Staff Engineering Boundary & Anti-Aliasing Checklist">
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
                      <li>
                        <strong>Panoramic / Satellite / Tile Inference:</strong> Replace <code>padding=&apos;zeros&apos;</code>{' '}
                        with <code>padding_mode=&apos;circular&apos;</code> or <code>&apos;reflect&apos;</code> (or overlap-tile valid crops).
                      </li>
                      <li>
                        <strong>Dense Prediction / Tracking:</strong> Audit all <code>stride=2</code> stems and residual
                        projections—replace <code>Conv(s=2)</code> with <code>Conv(s=1) → BlurPool(s=2)</code>.
                      </li>
                      <li>
                        <strong>When Absolute Position Matters (e.g., Diffusion UNets):</strong> Don&apos;t rely on
                        accidental zero-pad leaks—inject explicit sinusoidal or CoordConv embeddings cleanly.
                      </li>
                    </ul>
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of how a filter near the top-left corner of an image behaves when <code>padding=&apos;zeros&apos;</code>{' '}
                is enabled: half of its receptive field sees crisp black zeros, while a filter in the middle sees real
                pixels. Layer by layer, that artificial zero wall marches inward by <MathFormula tex="\lfloor k/2 \rfloor" />{' '}
                pixels per layer—so a deep CNN can quietly reconstruct exact absolute coordinates even from pure
                random noise (Islam, Jia &amp; Bruce, ICLR 2020)!
              </p>
              <p>
                Read Fragment 1 and Fragment 2 side by side as a deployment diagnostic: if a medical-imaging or factory
                defect detector misses objects near the border after center-cropped training, swap zero-padding for{' '}
                <code>reflect</code> or <code>circular</code> padding, and replace raw stride-2 layers with BlurPool.
                Whenever you genuinely <em>want</em> position cues (like diffusion UNets), inject explicit coordinate
                embeddings instead of relying on accidental edge leaks.
              </p>
            </>
          ),
          terms: ['Boundary Coordinate Leak'],
          references: [
            {
              label: 'How Much Position Information Do Convolutional Neural Networks Encode?',
              authors: 'Islam, Jia & Bruce',
              venue: 'ICLR',
              year: 2020,
            },
          ],
        },
        {
          id: 'conv-receptive-field-lab-slide',
          title: 'Interactive Lab: ERF Gaussian Decay, BlurPool Equivariance & Arithmetic',
          subtitle: 'Stage 6 · Run live discrete-convolution ERF, shift-aliasing, and block-FLOP simulations',
          tag: 'Interactive Lab · Sections 4.1.1–4.1.3',
          fragments: 0,
          takeaway:
            'Explore how depth L, kernel size k, dilation d, and residual skips reshape exact ERF decay, and verify BlurPool shift consistency interactively.',
          visual: <ConvReceptiveFieldLab />,
          notes: (
            <>
              <p>
                Use the three modes in <strong>ConvReceptiveFieldLab</strong> to test theoretical bounds directly:
              </p>
              <ol>
                <li>
                  <strong>Tab 1 (ERF Decay):</strong> Increase Depth <MathFormula tex="L" /> from 2 to 14 at{' '}
                  <MathFormula tex="k=3" />. Watch the TRF grow linearly to 29×29 while the 95% ERF amber ring shrinks
                  as a percentage of the box—then toggle <strong>k=7</strong> to see how kernel width scales ERF linearly.
                </li>
                <li>
                  <strong>Tab 2 (BlurPool Shift):</strong> Compare <em>MaxPool s=2</em> vs. <em>BlurPool</em> on a
                  1-pixel shift of a Sharp Spike or High-Freq pattern.
                </li>
                <li>
                  <strong>Tab 3 (Params &amp; FLOPs):</strong> Compare Standard 3×3 vs. Depthwise-Separable vs. ResNet
                  Bottleneck vs. ConvNeXt 7×7 inverted bottleneck.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'equivariance-blurpool-check',
          title: 'Retrieval Check: Strided Subsampling & Anti-Aliased BlurPool',
          subtitle: 'Identify why stride-2 layers alias and how BlurPool repairs shift consistency',
          tag: 'Check · Section 4.1.3',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A tracking backbone uses MaxPool(k=2, s=2) and stride-2 3×3 convolutions. On validation videos, shifting bounding-box crops by 1 pixel causes classification confidence to jitter by ±18%."
              prompt="Which root cause and fix accurately addresses this 1-pixel shift instability?"
              options={[
                {
                  id: 'a',
                  label: 'Subsampling aliases frequencies above π/2; evaluate at stride 1, apply BlurPool, then decimate',
                  detail: 'Enforces Nyquist band-limiting via low-pass [1,2,1]/4 BlurPool prior to stride-2 downsampling (Zhang, 2019)',
                },
                {
                  id: 'b',
                  label: 'Stride-1 convolution already lacks translation equivariance; replace the stem with a dense MLP',
                  detail: 'Stride-1 convolution IS strictly translation-equivariant; MLPs have zero shift equivariance',
                },
                {
                  id: 'c',
                  label: 'Replace MaxPool with unblurred stride-2 AvgPool(k=1, s=2) to eliminate nonlinear harmonics',
                  detail: 'AvgPool with k=1, s=2 is pure point subsampling with zero low-pass filtering',
                },
                {
                  id: 'd',
                  label: 'Raise BatchNorm running momentum to 0.999 so feature statistics stay frozen across 1-px shifts',
                  detail: 'BatchNorm statistics do not eliminate spatial aliasing inside strided feature maps',
                },
              ]}
              correctId="a"
              explanation="Stride-1 convolutions and stride-1 MaxPool preserve exact integer shift equivariance. Aliasing enters when subsampling by stride 2 without low-pass filtering. Splitting MaxPool(s=2) into MaxPool(s=1) → Binomial Blur [1,2,1]/4 → Subsample(s=2) attenuates high frequencies above π/2 before decimation."
            />
          ),
          notes: (
            <p>
              Remember the two-step recipe for any strided layer: evaluate densely at stride 1, apply a separable binomial
              kernel (<MathFormula tex="[1,2,1]/4" /> in 1D, <MathFormula tex="[1,2,1]^\top [1,2,1]/16" /> in 2D), and
              only then subsample by 2.
            </p>
          ),
        },
      ],
    },
  ],
};
