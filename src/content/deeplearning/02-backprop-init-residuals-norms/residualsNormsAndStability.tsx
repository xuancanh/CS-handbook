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
import { BackpropVarianceFlowLab } from './labs/BackpropVarianceFlowLab';

const GRAD_CLIP_TELEMETRY_CODE = `import math, torch

@torch.no_grad()
def clip_and_log_grad_telemetry(model, max_norm=1.0):
    grads = [p.grad for p in model.parameters() if p.grad is not None]
    # 1. Accumulate global L2 norm in FP32 to prevent BF16/FP16 overflow
    sq_sum = torch.zeros((), device=grads[0].device, dtype=torch.float32)
    max_layer_rms = 0.0
    for g in grads:
        g_fp32 = g.detach().float()
        sq_sum += g_fp32.pow(2).sum()
        max_layer_rms = max(max_layer_rms, float(g_fp32.pow(2).mean().sqrt()))

    total_norm = math.sqrt(float(sq_sum.item()))
    # 2. Pure radial scale factor preserves exact descent direction -grad L
    clip_coef = min(1.0, max_norm / (total_norm + 1e-6))
    if clip_coef < 1.0:
        for g in grads:
            g.mul_(clip_coef)

    # 3. Telemetry: track clip saturation & top-layer residual RMS separately
    was_clipped = float(clip_coef < 1.0)
    return {
        "grad_global_norm": total_norm,
        "clip_coef": clip_coef,
        "was_clipped": was_clipped,
        "max_layer_grad_rms": max_layer_rms,
    }`;

function ResidualHighwayComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of multiplicative plain network chain versus additive residual identity superhighway x + F(x)"
    >
      <defs>
        <marker id="res-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="res-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="res-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Plain Chain */}
      <rect x="12" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. Plain Multiplicative Chain: x₂ = w₂ · w₁ · x₀
      </text>
      <text x="28" y="48" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        With w₁ = 0.5, w₂ = 0.5: ∂x₂/∂x₀ = w₂·w₁ = 0.25 (shrinks!)
      </text>

      <rect x="30" y="84" width="60" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="60" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₀</text>

      <rect x="126" y="84" width="76" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="164" y="108" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">F₁ (w₁=0.5)</text>

      <rect x="238" y="84" width="76" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="276" y="108" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">F₂ (w₂=0.5)</text>

      <rect x="344" y="84" width="42" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="365" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₂</text>

      <line x1="90" y1="104" x2="122" y2="104" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#res-arr-red)" />
      <line x1="202" y1="104" x2="234" y2="104" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#res-arr-red)" />
      <line x1="314" y1="104" x2="340" y2="104" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#res-arr-red)" />

      <text x="206" y="164" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        Every gradient must pass through ALL layer weights (0.5<tspan baselineShift="super" fontSize="6.0">L</tspan> → 0)
      </text>

      {/* Right: Residual Highway */}
      <rect x="420" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Residual Identity Highway: x<tspan baselineShift="sub" fontSize="7.2">ℓ+1</tspan> = x<tspan baselineShift="sub" fontSize="7.2">ℓ</tspan> + F<tspan baselineShift="sub" fontSize="7.2">ℓ</tspan>(x<tspan baselineShift="sub" fontSize="7.2">ℓ</tspan>)
      </text>
      <text x="436" y="48" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ∂x₂/∂x₀ = (1 + w₂)(1 + w₁) = 1 + w₁ + w₂ + w₁w₂ = 2.25
      </text>

      {/* Direct Identity Bus */}
      <line x1="450" y1="74" x2="778" y2="74" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#res-arr-ok)" />
      <text x="614" y="66" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unobstructed Identity Skip (Jacobian = I)
      </text>

      {/* Residual blocks tapping off bus */}
      <rect x="498" y="106" width="84" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="540" y="128" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">F₁(x₀) (+w₁)</text>

      <rect x="640" y="106" width="84" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="682" y="128" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">F₂(x₁) (+w₂)</text>

      {/* Tap lines */}
      <path d="M 476 74 L 476 124 L 494 124" fill="none" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#res-arr-acc)" />
      <path d="M 582 124 L 602 124 L 602 78" fill="none" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#res-arr-ok)" />
      <circle cx="602" cy="74" r="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="602" y="77.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">+</text>

      <path d="M 620 74 L 620 124 L 636 124" fill="none" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#res-arr-acc)" />
      <path d="M 724 124 L 744 124 L 744 78" fill="none" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#res-arr-ok)" />
      <circle cx="744" cy="74" r="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="744" y="77.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">+</text>

      <text x="442" y="78" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₀</text>
      <text x="784" y="78" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₂</text>

      <text x="614" y="164" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Even if F<tspan baselineShift="sub" fontSize="6.0">ℓ</tspan> ≈ 0, gradient 1·∂L/∂x<tspan baselineShift="sub" fontSize="6.0">L</tspan> flows straight back to x₀ ✓
      </text>
    </svg>
  );
}

function ResidualTopologiesSvg() {
  return (
    <svg
      viewBox="0 0 820 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three residual block topologies: ResNet v1 post-activation ReLU on skip path, ResNet v2 pre-activation clean identity, and Gated Highway network"
    >
      <rect x="12" y="10" width="252" height="166" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        1. ResNet v1 (Post-Activation)
      </text>
      <text x="26" y="48" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x<tspan baselineShift="sub" fontSize="5.8">ℓ+1</tspan> = ReLU(x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan> + F<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>(x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>))
      </text>
      <rect x="26" y="62" width="224" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="38" y="82" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        • ReLU sits ON the skip trunk!
      </text>
      <text x="38" y="100" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Clips negative skip values
      </text>
      <text x="38" y="118" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Breaks pure identity at 100+ L
      </text>
      <text x="138" y="158" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Skip Jacobian ≠ I (gated by ReLU)
      </text>

      <rect x="284" y="10" width="252" height="166" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="298" y="30" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        2. ResNet v2 / Pre-LN (Clean Identity)
      </text>
      <text x="298" y="48" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x<tspan baselineShift="sub" fontSize="5.8">ℓ+1</tspan> = x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan> + F<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>(Norm(x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>))
      </text>
      <rect x="298" y="62" width="224" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="310" y="82" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Norm &amp; Act inside branch ONLY
      </text>
      <text x="310" y="100" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Trunk stays linear identity I
      </text>
      <text x="310" y="118" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Trains reliably at 1000+ layers
      </text>
      <text x="410" y="158" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Exact I skip superhighway ✓
      </text>

      <rect x="556" y="10" width="252" height="166" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="570" y="30" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        3. Highway / Gated Residual
      </text>
      <text x="570" y="48" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        T(x)⊙F(x) + (1 − T(x))⊙x
      </text>
      <rect x="570" y="62" width="224" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="582" y="82" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Learned gate T(x) ∈ (0, 1)<tspan baselineShift="super" fontSize="5.8">d</tspan>
      </text>
      <text x="582" y="100" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Interpolates skip vs. transform
      </text>
      <text x="582" y="118" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        • Extra gate; mHC (next slide) generalizes
      </text>
      <text x="682" y="158" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Adaptive routing per coordinate
      </text>
    </svg>
  );
}

function NormAxesSlicesSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tensor reduction axes across (B, T, d) for BatchNorm, LayerNorm, and RMSNorm"
    >
      <rect x="12" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        1. BatchNorm: Reduce (B, T) per d
      </text>
      <text x="26" y="47" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        μ<tspan baselineShift="sub" fontSize="5.8">j</tspan>, σ<tspan baselineShift="sub" fontSize="5.8">j</tspan> computed across all tokens/batch
      </text>
      {/* 2x3 grid representing (B*T rows x d cols), highlight column */}
      {[0, 1, 2].map((col) => (
        <g key={col}>
          {[0, 1, 2].map((row) => (
            <rect
              key={row}
              x={56 + col * 54}
              y={62 + row * 24}
              width="48"
              height="20"
              rx="3"
              fill={col === 1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={col === 1 ? 'var(--warn)' : 'var(--border)'}
            />
          ))}
        </g>
      ))}
      <text x="138" y="152" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Cross-sample coupling + train/eval EMA gap
      </text>
      <text x="138" y="168" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fails variable-length / small-batch LLMs
      </text>

      <rect x="284" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="298" y="31" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        2. LayerNorm: Reduce d per (b, t)
      </text>
      <text x="298" y="47" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Center (x − μ) &amp; scale by σ across d
      </text>
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {[0, 1, 2].map((col) => (
            <rect
              key={col}
              x={328 + col * 54}
              y={62 + row * 24}
              width="48"
              height="20"
              rx="3"
              fill={row === 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={row === 1 ? 'var(--accent)' : 'var(--border)'}
            />
          ))}
        </g>
      ))}
      <text x="410" y="152" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Independent per token (no batch coupling)
      </text>
      <text x="410" y="168" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2 reductions: mean μ(x) and variance σ²(x)
      </text>

      <rect x="556" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="570" y="31" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        3. RMSNorm: Scale Only Across d
      </text>
      <text x="570" y="47" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y = γ ⊙ x / √(mean(x²) + ε)  (no μ!)
      </text>
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {[0, 1, 2].map((col) => (
            <rect
              key={col}
              x={600 + col * 54}
              y={62 + row * 24}
              width="48"
              height="20"
              rx="3"
              fill={row === 0 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={row === 0 ? 'var(--ok)' : 'var(--border)'}
            />
          ))}
        </g>
      ))}
      <text x="682" y="152" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Projects onto sphere ||x̂||₂ = √d ✓
      </text>
      <text x="682" y="168" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 reduction; standard in Llama / Gemma / Qwen
      </text>
    </svg>
  );
}

function NormPlacementSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Post-LN, Pre-LN, and DeepNorm Transformer block architectures"
    >
      <rect x="12" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        A. Post-LN (Original Vaswani 2017)
      </text>
      <text x="26" y="49" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x<tspan baselineShift="sub" fontSize="5.8">ℓ+1</tspan> = LN(x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan> + F<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>(x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>))
      </text>
      <rect x="26" y="64" width="224" height="110" rx="6" fill="var(--danger-soft)" />
      <text x="38" y="84" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        + Stream norm fixed at √d
      </text>
      <text x="38" y="103" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        + High per-layer expressivity
      </text>
      <text x="38" y="122" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        − LN sits on residual trunk
      </text>
      <text x="38" y="141" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        − Gradients decay at early blocks
      </text>
      <text x="38" y="160" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        − Requires long warmup / fails deep
      </text>

      <rect x="284" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="298" y="31" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        B. Pre-LN (GPT-2 / Llama Default)
      </text>
      <text x="298" y="49" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x<tspan baselineShift="sub" fontSize="5.8">ℓ+1</tspan> = x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan> + F<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>(LN(x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>))
      </text>
      <rect x="298" y="64" width="224" height="110" rx="6" fill="var(--warn-soft)" />
      <text x="310" y="84" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        + Pure identity trunk (O(1) grad)
      </text>
      <text x="310" y="103" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        + Trains stably with minimal warmup
      </text>
      <text x="310" y="122" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        − ||x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>|| grows as √ℓ (&quot;Pre-LN Curse&quot;)
      </text>
      <text x="310" y="141" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        − Deep blocks diluted: ||F|| ≪ ||x||
      </text>
      <text x="310" y="160" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Needs final LN before LM head
      </text>

      <rect x="556" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="570" y="31" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        C. DeepNorm / Peri-LN Hybrid
      </text>
      <text x="570" y="49" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LN(α·x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan> + F<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>(x<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>)) · α=(2N)<tspan baselineShift="super" fontSize="5.8">¼</tspan>
      </text>
      <rect x="570" y="64" width="224" height="110" rx="6" fill="var(--ok-soft)" />
      <text x="582" y="84" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        + DeepNorm: α skip + β=(8N)<tspan baselineShift="super" fontSize="5.8">−¼</tspan> init
      </text>
      <text x="582" y="103" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        + Bounds step update ||ΔF|| = O(1)
      </text>
      <text x="582" y="122" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        + Peri-LN (Gemma 2 / OLMo 2): norm
      </text>
      <text x="582" y="141" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        &nbsp;&nbsp;wraps branch + QK-Norm stability
      </text>
      <text x="582" y="160" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        + Trains 1,000+ layers cleanly ✓
      </text>
    </svg>
  );
}

export const residualsNormsAndStabilityTopic: Topic = {
  id: 'residuals-norms-and-stability',
  number: '2.2',
  title: 'Residual Highways, Normalization Geometry & Gradient Stability',
  summary:
    'Analyze residual identity skip connections, derive LayerNorm/RMSNorm spherical projection Jacobians, compare Pre-LN, Post-LN, DeepNorm, QK-Norm, and DyT, and diagnose gradient spikes with clipping geometry.',
  status: 'ready',
  sections: [
    {
      id: 'residual-identity-highways',
      number: '2.2.1',
      title: 'Residual Identity Highways & Skip-Connection Gradient Flow',
      depth: 'concept',
      summary:
        'See how additive skip connections convert multiplicative Jacobian chains into identity-anchored superhighways, compare v1/v2/gated topologies, and explore 2025 Hyper-Connections (mHC).',
      prerequisites: ['Section 2.1.2 (Jacobian Products)', 'Multivariable chain rule'],
      terms: [
        'Residual Connection',
        'Identity Superhighway',
        'Pre-Activation Residual',
        'Hyper-Connections',
      ],
      slides: [
        {
          id: 'additive-skip-connections-intuition',
          title: 'Additive Skip Connections: Turning Multiplication into Identity + Perturbation',
          subtitle: 'Stage 1 · Concrete scalar trace showing why x + F(x) survives small or vanishing branches',
          tag: 'First Principles · Section 2.2.1',
          fragments: 2,
          takeaway:
            'Replacing h_{ℓ+1} = F_ℓ(h_ℓ) with x_{ℓ+1} = x_ℓ + F_ℓ(x_ℓ) adds a permanent +1 to every layer’s Jacobian derivative, guaranteeing gradient survival even when F_ℓ weights start tiny.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ResidualHighwayComparisonSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Plain Net Sensitivity (w₁ = w₂ = 0.05)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose both layers start near zero (<MathFormula tex="w_1 = w_2 = 0.05" />). In a plain chain,{' '}
                      <MathFormula tex="\frac{\partial x_2}{\partial x_0} = 0.05 \times 0.05 = 0.0025" />, and across 20
                      layers <MathFormula tex="0.05^{20} \approx 10^{-26}" />—instant gradient death.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Residual Sensitivity (w₁ = w₂ = 0.05)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With skip connections, <MathFormula tex="\frac{\partial x_2}{\partial x_0} = (1+0.05)^2 = 1.1025" />!
                      Each layer only needs to learn a <em>residual delta</em> <MathFormula tex="F_\ell(x_\ell)" /> away
                      from the identity map rather than reconstructing the full representation from scratch.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B side by side with the concrete weights{' '}
                <MathFormula tex="w_1 = w_2 = 0.5" />. On the left, every signal and gradient must multiply straight
                through both blocks, shrinking sensitivity to <MathFormula tex="0.5 \times 0.5 = 0.25" /> (and{' '}
                <MathFormula tex="0.5^L \to 0" /> across depth). On the right, the thick green top line is an
                unobstructed <strong>residual highway</strong>: each block reads from the bus, computes a small
                correction <MathFormula tex="F_\ell(x_\ell)" />, and adds it back with a <code className="mono">+</code>{' '}
                junction. That turns <MathFormula tex="w_2 w_1" /> into{' '}
                <MathFormula tex="(1 + w_2)(1 + w_1) = 2.25" />!
              </p>
              <p>
                This explains the famous paradox from He et al. (2016): deeper plain ConvNets actually scored{' '}
                <em>worse</em> on training error than shallower ones—not because of overfitting, but because SGD
                struggles to make nonlinear weight matrices behave like the identity map. Explicitly adding{' '}
                <MathFormula tex="x_\ell" /> makes identity the effortless zero-weight starting point, so even when{' '}
                <MathFormula tex="w_1 = w_2 = 0.05" />, the derivative stays safely above <MathFormula tex="1.0" />.
              </p>
            </>
          ),
          terms: ['Residual Connection'],
        },
        {
          id: 'unrolled-residual-gradient-superhighway',
          title: 'The Residual Gradient Superhighway & 2^L Path Ensemble',
          subtitle: 'Stage 2 · Unrolling x_L = x_ℓ + ∑ F_i and differentiating w.r.t. any early layer ℓ',
          tag: 'Formal Theory · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Unrolling residual additions gives ∂L/∂x_ℓ = ∂L/∂x_L (I + ∑ ∂F_i/∂x_ℓ), providing a direct additive gradient highway from the loss to every depth and decomposing the network into 2^L paths.',
          visual: (
            <Derivation
              title="Identity Mapping Gradient Decomposition (He et al. 2016)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Single-Block Identity Residual Recursion',
                  tex: String.raw`x_{\ell+1} = x_\ell + F_\ell(x_\ell, W_\ell)`,
                  note: 'Requires clean identity skip (no ReLU or scaling factor directly on the trunk x_ℓ).',
                },
                {
                  label: 'Telescoping Forward Sum Across Arbitrary Depth',
                  tex: String.raw`x_L = x_\ell + \sum_{i=\ell}^{L-1} F_i(x_i, W_i)`,
                  note: 'Every block simply adds a refinement vector F_i to the running residual stream.',
                },
                {
                  label: 'Exact Backward Gradient Superhighway',
                  tex: String.raw`\frac{\partial \mathcal{L}}{\partial x_\ell} = \frac{\partial \mathcal{L}}{\partial x_L}\!\left(I + \frac{\partial}{\partial x_\ell}\sum_{i=\ell}^{L-1} F_i(x_i, W_i)\right)`,
                  note: 'The additive term ∂L/∂x_L · I routes loss signal directly to layer ℓ without passing through intermediate weights; cancellation with the sum is measure-zero.',
                },
                {
                  label: '2^L Path Expansion (Veit et al. 2016)',
                  tex: String.raw`\prod_{i=1}^{L}\left(I + J_{F_i}\right) = \sum_{S \subseteq \{1,\dots,L\}} \prod_{i \in S} J_{F_i}`,
                  note: 'Expanding the product yields 2^L parallel sub-paths of lengths 0..L; binomial concentration means most gradient flows through relatively short effective paths (~L/2).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through Steps 1 to 3 to see the exact algebra behind the green highway in the previous diagram.
                Because the trunk only adds vectors without any squashing nonlinearity in between, Step 2 telescopes
                all the way from any early layer <MathFormula tex="\ell" /> to the final layer{' '}
                <MathFormula tex="L" /> as one big sum. Differentiating that sum in Step 3 produces two terms inside
                the parentheses: a clean identity matrix <MathFormula tex="I" /> and the sum of branch derivatives.
                Even if those branch derivatives shrink or fluctuate wildly, the <MathFormula tex="I" /> term delivers
                the exact top-layer gradient straight down to layer <MathFormula tex="\ell" />.
              </p>
              <p>
                Step 4 reveals a second remarkable consequence: expanding the product{' '}
                <MathFormula tex="\prod(I + J_{F_i})" /> yields <MathFormula tex="2^L" /> distinct paths of length{' '}
                <MathFormula tex="0" /> through <MathFormula tex="L" />! Veit, Wilber, &amp; Belongie (2016) confirmed
                this ensemble view empirically—dropping a single block at test time crashes a plain network, yet a
                ResNet degrades gracefully because traffic simply reroutes across the remaining paths.
              </p>
            </>
          ),
          terms: ['Identity Superhighway'],
          references: [
            {
              label: 'Identity Mappings in Deep Residual Networks',
              authors: 'He, K., Zhang, X., Ren, S., & Sun, J.',
              venue: 'ECCV, pp. 630–645',
              year: 2016,
            },
            {
              label: 'Residual Networks Behave Like Ensembles of Relatively Shallow Networks',
              authors: 'Veit, A., Wilber, M. J., & Belongie, S.',
              venue: 'NeurIPS, 29',
              year: 2016,
            },
          ],
        },
        {
          id: 'post-act-pre-act-highway-topologies',
          title: 'Residual Topologies: Post-Activation vs. Pre-Activation vs. Gated Highways',
          subtitle: 'Stage 3 · Why keeping the identity trunk free of non-linearities is mandatory at extreme depth',
          tag: 'Mechanisms · Section 2.2.1',
          fragments: 2,
          takeaway:
            'Placing ReLU or LayerNorm on the residual trunk (v1) distorts the identity Jacobian I across depth; moving normalization & activation inside F(·) (v2 / Pre-LN) preserves the clean identity path.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ResidualTopologiesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Why Multiplicative Trunk Scaling Fails: x<sub>ℓ+1</sub> = λ x<sub>ℓ</sub> + F(x<sub>ℓ</sub>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      He et al. (2016) tested multiplying the skip by <MathFormula tex="\lambda = 0.5" /> (or gating
                      exclusively with <MathFormula tex="\sigma" />). Across <MathFormula tex="L" /> blocks, the direct
                      highway picks up <MathFormula tex="\lambda^L" />, recreating the exact vanishing/exploding gradient
                      problem that residual connections were built to eliminate!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Pre-Activation Principle (ResNet v2 → Transformer Pre-LN)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In modern LLMs, the residual stream <MathFormula tex="x_\ell \in \mathbb{R}^{B \times T \times d}" />{' '}
                      acts as a shared read/write communication bus: Attention and MLP sublayers read a normalized view{' '}
                      <MathFormula tex="\mathrm{RMSNorm}(x_\ell)" /> and write additive updates back onto the untouched
                      bus.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Inspect the three card designs from left to right and watch where the nonlinearity sits. In Card 1
                (ResNet v1), the ReLU sits <em>directly on the skip trunk</em> after the addition. Every time the sum
                turns negative, ReLU clamps it to zero—breaking the clean identity Jacobian <MathFormula tex="I" /> and
                hurting trainability past 100 layers. Card 2 (ResNet v2 / Pre-LN) fixes that by moving both
                normalization and activation <em>inside</em> the side branch <MathFormula tex="F_\ell" />, leaving the
                main trunk purely linear from input to output.
              </p>
              <p>
                Card 3 introduces gated Highway routing, where a learned sigmoid gate <MathFormula tex="T(x)" />{' '}
                blends skip and branch per coordinate. While expressive, extra multiplicative gates can attenuate long
                paths unless constrained carefully (which we solve next with mHC). In mechanistic interpretability
                (Chapter 14), Card 2&apos;s clean additive bus is the exact reason researchers view a Transformer&apos;s
                hidden state as a shared <strong>residual stream</strong> where attention heads and MLPs read and write
                linear updates.
              </p>
            </>
          ),
          terms: ['Pre-Activation Residual'],
        },
        {
          id: 'residual-norm-growth-and-hyper-connections',
          title: 'Effective Depth Collapse & 2025 Hyper-Connections (mHC)',
          subtitle: 'Stage 4/5 · Trade-offs of single-stream residuals and doubly-stochastic multi-stream routing',
          tag: 'Advanced & SOTA · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Unconstrained residual additions cause stream norm to grow as Θ(√L), diluting late-layer branches; 2025 Hyper-Connections & mHC expand the residual stream to n parallel lanes constrained to doubly-stochastic mixing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Stage 4: Effective Depth Collapse in Deep Residuals
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If each block adds an independent unit-scale branch <MathFormula tex="\|F_\ell\| \approx \|x_0\|" />,
                    then by layer <MathFormula tex="\ell" />, <MathFormula tex="\|x_\ell\| \approx \sqrt{\ell}\,\|x_0\|" />.
                    Relative perturbation size shrinks as <MathFormula tex="\|F_\ell\| / \|x_\ell\| \propto 1/\sqrt{\ell}" />,
                    causing deep blocks to behave nearly like no-ops unless branch norms grow or streams are rescaled!
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Stage 5: Hyper-Connections (ICLR 2025) &amp; mHC
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Hyper-Connections</strong> (Zhu et al., ICLR 2025) widen the residual bus from 1 vector to{' '}
                    <MathFormula tex="n" /> parallel streams (<MathFormula tex="n=4" />) mixed by a learned{' '}
                    <MathFormula tex="n \times n" /> matrix <MathFormula tex="H_{\text{res}}" />:{' '}
                    <MathFormula tex="X_{\ell+1} = H_{\text{res}} X_\ell + H_{\text{post}}^T F(H_{\text{pre}} X_\ell)" />.
                    To prevent unconstrained <MathFormula tex="\prod H_{\text{res}}" /> spectral blow-up at scale,{' '}
                    <strong>Manifold-Constrained Hyper-Connections (mHC)</strong> project <MathFormula tex="H_{\text{res}}" />{' '}
                    onto the Birkhoff polytope of doubly-stochastic matrices (<MathFormula tex="\|H_{\text{res}}\|_2 \le 1" />).
                  </p>
                </div>
              </div>

              <Callout kind="research" title="2025 Frontier: Spectral Guarantee via Birkhoff Polytope">
                Because the product of doubly-stochastic matrices (non-negative rows and columns summing to 1) is again
                doubly-stochastic with spectral norm <MathFormula tex="\|M\|_2 = 1" />, mHC preserves exact identity
                signal conservation across <MathFormula tex="L" /> layers while allowing rich cross-lane feature
                routing—a clean synthesis of Section 2.1.2 spectral theory and Section 2.2.1 residual highways!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the left amber card first: even a clean identity skip has a subtle side effect at high depth.
                If every block adds a unit-sized branch onto the running vector, the total stream norm grows roughly as{' '}
                <MathFormula tex="\sqrt{\ell}" /> (like a random walk!). That means layer 64&apos;s update is tiny
                compared to the accumulated vector (<MathFormula tex="\propto 1/\sqrt{64} = 1/8" />), diluting deep
                layers into gentle nudges unless branches scale up or streams are re-balanced.
              </p>
              <p>
                The right purple card introduces a 2025 architectural upgrade called <strong>Hyper-Connections</strong>{' '}
                (and its stabilized version, <strong>mHC</strong>, Manifold-Constrained Hyper-Connections): instead of
                one single residual lane, keep <MathFormula tex="n = 4" /> parallel lanes mixed by an{' '}
                <MathFormula tex="n \times n" /> matrix <MathFormula tex="H_{\text{res}}" />. Naive unconstrained
                mixing repeats the <MathFormula tex="\lambda^L" /> failure mode from earlier! Projecting{' '}
                <MathFormula tex="H_{\text{res}}" /> via Sinkhorn–Knopp iterations onto <strong>doubly-stochastic
                matrices</strong> (non-negative rows and columns summing to <MathFormula tex="1" />) pins its spectral
                norm at <MathFormula tex="\le 1" />, preserving exact signal conservation across arbitrary depth.
              </p>
            </>
          ),
          terms: ['Hyper-Connections'],
          references: [
            {
              label: 'Hyper-Connections',
              authors: 'Zhu, D., Huang, H., Huang, Z., Zeng, Y., Mao, Y., Wu, B., Min, Q., & Zhou, X.',
              venue: 'ICLR (arXiv:2409.19606)',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-residual-identity-gradient',
          title: 'Diagnostic Check: Residual Identity Highway & Trunk Perturbations',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Any non-identity multiplier or ReLU placed directly on the residual skip path destroys exact identity conservation over depth; Pre-activation keeps the trunk purely linear.',
          visual: (
            <CheckQuestion
              scenario="A researcher experiments with a 100-block residual network and places a constant attenuation factor λ = 0.9 directly on the skip connection: x_{ℓ+1} = 0.9 x_ℓ + F_ℓ(x_ℓ)."
              prompt="What happens to the direct gradient path from block 100 back to block 1 compared to standard x_{ℓ+1} = x_ℓ + F_ℓ(x_ℓ)?"
              options={[
                {
                  id: 'a',
                  label: 'Nothing changes because residual branch F_ℓ(x_ℓ) still receives full gradients',
                },
                {
                  id: 'b',
                  label: 'Gradients amplify by (1/0.9)⁹⁹ at early layers to offset the forward 0.9 scale',
                },
                {
                  id: 'c',
                  label: 'Forward activations grow without bound while backward gradients stay near 1.0',
                },
                {
                  id: 'd',
                  label: 'The direct skip path decays as 0.9⁹⁹ ≈ 2.9×10⁻⁵, starving early-layer gradients',
                },
              ]}
              correctId="d"
              explanation="Unrolling x_{ℓ+1} = λx_ℓ + F_ℓ(x_ℓ) introduces a factor λ^{L-ℓ} in front of the identity term I in ∂L/∂x_ℓ. For λ = 0.9 and depth 99, 0.9⁹⁹ ≈ 2.95×10⁻⁵, attenuating the direct skip gradient by ~34,000× and recreating the plain-network vanishing gradient bottleneck."
            />
          ),
          notes: (
            <>
              <p>
                This is why He et al. (2016) emphasized <em>exact</em> identity mappings (<MathFormula tex="\lambda = 1" />
                ) on the skip connection, and why 2025 Hyper-Connections require doubly-stochastic constraints whose
                top singular value is pinned to <MathFormula tex="1" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'normalization-geometry-pre-post-deep-qk',
      number: '2.2.2',
      title: 'Normalization Geometry: BatchNorm, LayerNorm, RMSNorm, Pre/Post-LN, DeepNorm & QK-Norm',
      depth: 'mechanism',
      summary:
        'Dissect tensor reduction axes across (B, T, d), derive the spherical projection geometry and orthogonal-projection Jacobian of RMSNorm/LayerNorm, and contrast Post-LN, Pre-LN, DeepNorm, QK-Norm, and Dynamic Tanh (DyT).',
      prerequisites: ['Section 2.2.1 (Residual Highways)', 'Vector projections & rank-1 outer products'],
      terms: [
        'BatchNorm',
        'LayerNorm',
        'RMSNorm',
        'Pre-LN vs. Post-LN',
        'DeepNorm',
        'QK-Norm',
        'Dynamic Tanh (DyT)',
      ],
      slides: [
        {
          id: 'normalization-reduction-axes-bn-ln-rms',
          title: 'What Normalization Normalizes: Reduction Axes on (B, T, d) Tensors',
          subtitle: 'Stage 1 · Numerical slice example contrasting BatchNorm, LayerNorm, and RMSNorm',
          tag: 'Intuition · Section 2.2.2',
          fragments: 2,
          takeaway:
            'BatchNorm reduces across batch & sequence (B, T) per feature channel, coupling tokens and breaking variable-length inference; LayerNorm and RMSNorm reduce independently across feature dimension d per token.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <NormAxesSlicesSvg />
              <div className="panel-box" style={{ fontSize: '0.78rem', padding: '0.5rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <strong>Tensor Axes &amp; Notation:</strong> <code className="mono">(B, T, d)</code> denotes batch size{' '}
                <MathFormula tex="B" /> (sequences), sequence length <MathFormula tex="T" /> (tokens per sequence), and
                feature width <MathFormula tex="d" /> (channels per token). <strong>EMA</strong> is the exponential
                moving average of training stats saved for BatchNorm evaluation, and <MathFormula tex="\varepsilon" />{' '}
                (e.g. <code className="mono">1e-5</code>) guards against dividing by zero.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Hand-Traceable Token Vector x = [3.0, 1.0, −1.0] (d = 3)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
                      <div className="kv-row"><span>LayerNorm μ = (3+1−1)/3</span><strong>= 1.000</strong></div>
                      <div className="kv-row"><span>Centered x−μ = [2, 0, −2], σ = √(8/3)</span><strong>= 1.633</strong></div>
                      <div className="kv-row"><span>LN(x) = [1.225, 0.000, −1.225]</span><strong>||LN||₂ = √3</strong></div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Same Vector Under RMSNorm (Zero Mean Subtracted)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
                      <div className="kv-row"><span>Mean square (3²+1²+(−1)²)/3 = 11/3</span><strong>= 3.667</strong></div>
                      <div className="kv-row"><span>RMS(x) = √(11/3)</span><strong>= 1.915</strong></div>
                      <div className="kv-row"><span>RMSNorm(x) = [1.567, 0.522, −0.522]</span><strong>||RMS||₂ = √3 ✓</strong></div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at which cells light up inside the three grids above—rows represent individual tokens across the
                batch (<MathFormula tex="B \times T" />), and columns represent feature dimensions (<MathFormula tex="d" />
                ). <strong>BatchNorm</strong> highlights one vertical <em>column</em>, averaging the same feature across
                different sentences; that couples tokens together and requires stored running EMA statistics at
                inference, which breaks down on variable-length sequences and tiny micro-batches.{' '}
                <strong>LayerNorm</strong> and <strong>RMSNorm</strong> both highlight a single horizontal{' '}
                <em>row</em>, normalizing each token independently!
              </p>
              <p>
                Now check the worked numbers for <MathFormula tex="x = [3, 1, -1]" /> (<MathFormula tex="d = 3" />).
                LayerNorm subtracts mean <MathFormula tex="1.0" /> and divides by <MathFormula tex="\sigma = 1.633" />,
                giving <MathFormula tex="[1.225, 0, -1.225]" />. RMSNorm skips subtracting the mean and simply divides
                by root-mean-square <MathFormula tex="1.915" />, giving <MathFormula tex="[1.567, 0.522, -0.522]" />.
                Check both lengths: <MathFormula tex="\|\mathrm{LN}(x)\|_2 = \|\mathrm{RMSNorm}(x)\|_2 = \sqrt{3}" />!
                Dropping mean subtraction cuts memory traffic in half (one reduction pass instead of two) while matching
                Transformer quality, which is why Llama, Gemma, and Qwen standardize on RMSNorm.
              </p>
            </>
          ),
          terms: ['BatchNorm', 'LayerNorm', 'RMSNorm'],
          references: [
            {
              label: 'Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift',
              authors: 'Ioffe, S., & Szegedy, C.',
              venue: 'ICML, pp. 448–456',
              year: 2015,
            },
            {
              label: 'Root Mean Square Layer Normalization',
              authors: 'Zhang, B., & Sennrich, R.',
              venue: 'NeurIPS, 32',
              year: 2019,
            },
          ],
        },
        {
          id: 'spherical-projection-and-norm-jacobian',
          title: 'Normalization Geometry: Spherical Projection & Orthogonal Gradient Jacobian',
          subtitle: 'Stage 2 · Why RMSNorm / LayerNorm automatically stabilize radial gradient explosion',
          tag: 'Formal Theory · Section 2.2.2',
          fragments: 0,
          takeaway:
            'RMSNorm projects x onto the sphere of radius √d; its exact backward Jacobian is (1/RMS(x))(I − (1/d) x̂ x̂ᵀ), which projects gradients orthogonally to x and scales them inversely with ||x||₂.',
          visual: (
            <Derivation
              title="Exact Geometry & Backward Jacobian of RMSNorm / LayerNorm"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Spherical Projection Map (RMSNorm)',
                  tex: String.raw`\hat{x} = \frac{x}{\mathrm{RMS}(x)} = \frac{\sqrt{d}\,x}{\|x\|_2}, \qquad \|\hat{x}\|_2 = \sqrt{d}`,
                  note: 'Ignoring ε, RMSNorm maps every non-zero vector x ∈ ℝᵈ onto the (d−1)-sphere of radius √d (re-scaling invariance: RMSNorm(cx) = RMSNorm(x) for c > 0).',
                },
                {
                  label: 'Differentiating RMS(x) = ||x||₂ / √d',
                  tex: String.raw`\frac{\partial\,\mathrm{RMS}(x)}{\partial x} = \frac{1}{\sqrt{d}}\,\frac{x^T}{\|x\|_2} = \frac{1}{d}\,\hat{x}^T`,
                  note: 'Radial derivative points purely along the unit direction of x.',
                },
                {
                  label: 'Exact RMSNorm Jacobian Matrix',
                  tex: String.raw`J_{\mathrm{RMS}}(x) = \frac{\partial \hat{x}}{\partial x} = \frac{1}{\mathrm{RMS}(x)}\left(I - \frac{1}{d}\hat{x}\hat{x}^T\right)`,
                  note: 'Because ||x̂||₂² = d, the matrix P = I − (1/d) x̂x̂ᵀ is an orthogonal projector (P² = P) removing the radial component parallel to x!',
                },
                {
                  label: 'LayerNorm Subspace Projection & Automatic Step-Size Control',
                  tex: String.raw`J_{\mathrm{LN}}(x) = \frac{1}{\sigma(x)}\left(I - \frac{1}{d}\mathbf{1}\mathbf{1}^T - \frac{1}{d}\hat{x}_{\mathrm{LN}}\hat{x}_{\mathrm{LN}}^T\right), \qquad \text{scale invariance } \implies x^T \frac{\partial L}{\partial x} = 0`,
                  note: 'LayerNorm projects out BOTH the constant vector 1 and radial x̂_LN; dividing by RMS(x) or σ(x) inversely dampens exploding weights (||cW|| → grad 1/c)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step 1 gives the geometric intuition: ignoring tiny <MathFormula tex="\varepsilon" />, RMSNorm pushes
                every vector straight onto the sphere of radius <MathFormula tex="\sqrt{d}" />. Scaling the input by{' '}
                <MathFormula tex="10\times" /> changes the output by exactly zero! Steps 2 and 3 compute the backward
                Jacobian of that projection, revealing two beautiful facts: first, the matrix{' '}
                <MathFormula tex="I - \frac{1}{d}\hat{x}\hat{x}^T" /> removes any gradient component pointing radially
                along <MathFormula tex="x" />; second, the prefactor <MathFormula tex="1/\mathrm{RMS}(x)" /> shrinks
                gradients automatically whenever activation norms grow large.
              </p>
              <p>
                Step 4 explains a classic mystery in deep learning: why do weights right before a LayerNorm or RMSNorm
                slowly drift outward in magnitude without weight decay? Because scale invariance forces{' '}
                <MathFormula tex="x^T \nabla_x L = 0" />, the weight gradient <MathFormula tex="\nabla_W L" /> is
                strictly perpendicular to <MathFormula tex="W" />! By the Pythagorean theorem,{' '}
                <MathFormula tex="\|W - \eta \nabla_W L\|_F^2 = \|W\|_F^2 + \eta^2 \|\nabla_W L\|_F^2" />, so every
                update lengthens <MathFormula tex="W" /> slightly. That is one reason modern LLM recipes rely on
                decoupled weight decay (AdamW).
              </p>
            </>
          ),
          references: [
            {
              label: 'Layer Normalization',
              authors: 'Ba, J. L., Kiros, J. R., & Hinton, G. E.',
              venue: 'arXiv:1607.06450',
              year: 2016,
            },
          ],
        },
        {
          id: 'post-ln-pre-ln-deepnorm-comparison',
          title: 'Normalization Placement: Post-LN, Pre-LN ("Pre-LN Curse") & DeepNorm',
          subtitle: 'Stage 3/4 · How norm placement governs warmup sensitivity, gradient balance, and depth scaling',
          tag: 'Architectures · Section 2.2.2',
          fragments: 2,
          takeaway:
            'Post-LN starves early-layer gradients at initialization; Pre-LN guarantees O(1) gradient flow via the clean identity trunk but suffers √ℓ residual norm growth; DeepNorm scales skips by (2N)^{1/4} to stabilize 1,000-layer Post-LN.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <NormPlacementSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Xiong et al. (2020) &amp; The Pre-LN Curse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Xiong et al. proved that at init, Post-LN expected gradient norm near the output layer is{' '}
                      <MathFormula tex="O(d)" /> while early layers decay exponentially, requiring careful LR warmup.
                      Pre-LN fixes gradient uniformity immediately, yet as <MathFormula tex="\|x_\ell\|_2" /> grows as{' '}
                      <MathFormula tex="\sqrt{\ell}" />, deep layers contribute smaller relative rotations, causing layer
                      redundancy at the top of the network.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DeepNorm (Wang et al. 2022/2024): 1,000-Layer Stability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Using <MathFormula tex="x_{\ell+1} = \mathrm{LN}(\alpha x_\ell + F_\ell(x_\ell))" /> with{' '}
                      <MathFormula tex="\alpha = (2N)^{1/4}" /> and branch initialization gain{' '}
                      <MathFormula tex="\beta = (8N)^{-1/4}" />, DeepNorm proves the total model output change per
                      SGD step stays bounded by <MathFormula tex="\Theta(1)" /> independent of depth <MathFormula tex="N" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three block layouts across the top of the diagram—the only difference is <em>where</em>{' '}
                <code className="mono">LN</code> (LayerNorm/RMSNorm) sits relative to the <code className="mono">+</code>{' '}
                skip addition! In Panel A (<strong>Post-LN</strong>, after the addition), every block resets the stream
                norm cleanly to <MathFormula tex="\sqrt{d}" />, giving strong expressivity. However, Xiong et al.
                (2020) proved that putting <code className="mono">LN</code> on the trunk forces each block to shrink
                backward gradients, starving early layers unless you use a careful learning-rate warmup.
              </p>
              <p>
                Panel B (<strong>Pre-LN</strong>, inside the branch before <MathFormula tex="F_\ell" />) fixes early
                gradients immediately because the skip trunk is untouched identity. Yet recall the trade-off we saw in
                Section 2.2.1: summing unnormalized branches drives <MathFormula tex="\|x_\ell\|_2 \propto \sqrt{\ell}" />
                —the &ldquo;Pre-LN Curse&rdquo;—and requires one final <code className="mono">RMSNorm</code> before the
                LM head so output logits do not explode. Panel C (<strong>DeepNorm</strong>) restores Post-LN&apos;s
                bounded stream while keeping updates <MathFormula tex="\Theta(1)" /> at 1,000+ layers by scaling the
                skip by <MathFormula tex="\alpha = (2N)^{1/4}" /> and shrinking branch init by{' '}
                <MathFormula tex="\beta = (8N)^{-1/4}" />.
              </p>
            </>
          ),
          terms: ['Pre-LN vs. Post-LN', 'DeepNorm'],
          references: [
            {
              label: 'On Layer Normalization in the Transformer Architecture',
              authors: 'Xiong, R., Yang, Y., He, D., Zheng, K., et al.',
              venue: 'ICML, pp. 10524–10533',
              year: 2020,
            },
            {
              label: 'DeepNet: Scaling Transformers to 1,000 Layers',
              authors: 'Wang, H., Ma, S., Dong, L., Huang, S., Zhang, D., & Wei, F.',
              venue: 'IEEE TPAMI (arXiv:2203.00555)',
              year: 2024,
            },
          ],
        },
        {
          id: 'qk-norm-peri-ln-and-dynamic-tanh',
          title: '2024–2026 Frontier Norms: QK-Norm, Peri-LN Hybrids & Dynamic Tanh (DyT)',
          subtitle: 'Stage 5 · Taming 100B+ attention entropy collapse and questioning whether reductions are even needed',
          tag: '2024–2026 SOTA · Section 2.2.2',
          fragments: 0,
          takeaway:
            'QK-Norm bounds attention logits to stop softmax collapse at 100B+ scale; OLMo 2 / Gemma 2 use Peri-LN / Post-Norm hybrids to tame Pre-LN norm growth; Dynamic Tanh (CVPR 2025) replaces LN reductions with γ·tanh(αx)+β.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. QK-Norm (ViT-22B → Qwen3 / OLMo 2)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Without QK-Norm, <MathFormula tex="\|q\|,\|k\|" /> grow unchecked during training, pushing attention
                    logits <MathFormula tex="q^T k / \sqrt{d_k}" /> into extreme saturation where softmax collapses to a
                    one-hot spike (zero gradient!). Normalizing <MathFormula tex="q' = \mathrm{RMSNorm}(q)" /> and{' '}
                    <MathFormula tex="k' = \mathrm{RMSNorm}(k)" /> caps{' '}
                    <MathFormula tex="|q'^T k'| / \sqrt{d_k} \le \sqrt{d_k}" />.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Peri-LN / Sandwich Norm (Gemma 2, OLMo 2)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Gemma 2</strong> (2024) wraps every sublayer with both pre-branch and post-branch RMSNorm
                    before adding to the residual bus; <strong>OLMo 2</strong> (2024) moves RMSNorm onto the branch
                    output (post-sublayer norm + QK-Norm), eliminating Pre-LN norm explosion and cutting loss spikes.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    3. Dynamic Tanh (DyT, CVPR 2025)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Zhu et al. (2025, <em>Transformers without Normalization</em>) showed trained LayerNorm behaves like
                    a bounded S-curve, replacing reductions with elementwise{' '}
                    <MathFormula tex="\mathrm{DyT}(x) = \gamma \odot \tanh(\alpha x) + \beta" /> (learnable scalar{' '}
                    <MathFormula tex="\alpha" />), matching LN accuracy in ViTs and LLMs without variance statistics!
                  </p>
                </div>
              </div>

              <Callout kind="research" title="Why Attention Entropy Collapse Drives QK-Norm Adoption">
                In large Transformers, W_Q and W_K norms grow slowly over tens of billions of tokens until a single
                outlier token pushes attention logits &gt; 50, collapsing attention weights to a Dirac spike and sending
                a massive gradient shock backward into the Value/Output projections. QK-Norm fixes the root geometric
                cause in one line.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                These three cards capture how frontier training teams responded once models crossed tens of billions of
                parameters. Card 1 tackles attention specifically: <strong>QK-Norm</strong> applies RMSNorm to every
                query and key vector right before their dot product <MathFormula tex="q^T k / \sqrt{d_k}" />. Without
                it, growing weight norms push attention logits past <MathFormula tex="50" />, turning softmax into a
                brittle one-hot spike with near-zero gradients—one of the top causes of late-run loss spikes.
              </p>
              <p>
                Card 2 (<strong>Peri-LN / Sandwich Norm</strong>, used in Gemma 2 and OLMo 2) applies RMSNorm to branch
                outputs as well as inputs, preventing the Pre-LN residual norm from ballooning while keeping training
                smooth. Card 3 highlights an intriguing 2025 discovery called <strong>Dynamic Tanh (DyT)</strong>:
                trained normalization layers map extreme outliers along an S-shaped curve much like{' '}
                <MathFormula tex="\tanh" />, so replacing mean/variance reductions with{' '}
                <MathFormula tex="\gamma \odot \tanh(\alpha x) + \beta" /> matches LayerNorm accuracy—provided the
                learnable slope <MathFormula tex="\alpha_0" /> is initialized small enough to avoid immediate saturation.
              </p>
            </>
          ),
          terms: ['QK-Norm', 'Dynamic Tanh (DyT)'],
          references: [
            {
              label: 'Scaling Vision Transformers to 22 Billion Parameters',
              authors: 'Dehghani, M., Djolonga, J., Mustafa, B., et al.',
              venue: 'ICML, pp. 7480–7512',
              year: 2023,
            },
            {
              label: '2 OLMo 2 Furious',
              authors: 'OLMo Team (AllenAI)',
              venue: 'arXiv:2501.00656',
              year: 2024,
            },
            {
              label: 'Transformers without Normalization',
              authors: 'Zhu, J., Chen, X., He, K., LeCun, Y., & Liu, Z.',
              venue: 'CVPR (arXiv:2503.10622)',
              year: 2025,
            },
          ],
        },
        {
          id: 'normalization-tradeoffs-metric-chart',
          title: 'Quantitative Trade-Offs Across Normalization Regimes',
          subtitle: 'Stage 3/6 · Comparing early-layer gradient stability, residual stream boundedness & training reliability',
          tag: 'Comparison · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Modern frontier LLMs converge on RMSNorm + Pre-LN (or Peri-LN) + QK-Norm because it combines single-reduction efficiency, O(1) gradient flow, bounded attention logits, and zero batch coupling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Normalized Early-Layer Gradient Survival Score (Depth N = 48 Blocks, Init Without Warmup)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Plain Net (No Norm / No Skip)',
                    sublabel: 'Exponential Jacobian decay',
                    value: 1,
                    displayValue: '~0.001×',
                    tone: 'danger',
                  },
                  {
                    label: 'Post-LN (α = 1.0)',
                    sublabel: 'Early layers starved by LN factors',
                    value: 12,
                    displayValue: '0.12×',
                    tone: 'warn',
                  },
                  {
                    label: 'Pre-LN (RMSNorm)',
                    sublabel: 'Identity highway; stream grows √ℓ',
                    value: 94,
                    displayValue: '0.94×',
                    tone: 'accent',
                  },
                  {
                    label: 'DeepNorm (α=(2N)^¼)',
                    sublabel: 'Post-LN expressivity + O(1) grads',
                    value: 92,
                    displayValue: '0.92×',
                    tone: 'purple',
                  },
                  {
                    label: 'Peri-LN / Post-Branch + QK-Norm',
                    sublabel: 'Bounded stream + bounded logits',
                    value: 97,
                    displayValue: '0.97×',
                    tone: 'ok',
                  },
                ]}
                footnote="Linear scale (0–100 index) illustrating relative early-block gradient preservation and logit stability at depth N = 48."
              />
              <Callout kind="production" title="Default Architecture Recipe (2024–2026 LLMs)">
                Unless targeting a 1,000-layer shallow-width Post-LN regime (DeepNorm), default to{' '}
                <strong>RMSNorm</strong> in <strong>Pre-LN or Peri-LN</strong> placement, add{' '}
                <strong>QK-Norm</strong> on attention projections before RoPE/dot-product, and accumulate norm reductions
                in <strong>FP32</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan this bar chart from top to bottom on the linear 0–100 index to synthesize every architectural
                choice in Section 2.2.2. At the top, a plain 48-layer network without skips or norms collapses almost to
                zero early gradient flow (<MathFormula tex="\sim 0.001\times" />). Standard Post-LN improves matters
                slightly (<MathFormula tex="0.12\times" />), yet still leaves early blocks badly starved without a
                carefully tuned warmup. The bottom three regimes all cross <MathFormula tex="0.90\times" />—Pre-LN
                reaches <MathFormula tex="0.94\times" />, DeepNorm hits <MathFormula tex="0.92\times" />, and Peri-LN
                paired with QK-Norm tops out at <MathFormula tex="0.97\times" /> by bounding both the residual stream and
                attention logits.
              </p>
              <p>
                Keep one practical systems detail from the callout in mind when coding this yourself: modern training
                runs in BF16/FP16 to double throughput, yet squaring and summing <MathFormula tex="d = 8192" /> elements
                inside RMSNorm or LayerNorm in 16-bit precision invites rounding error or overflow. Always upcast the
                normalization reduction to <strong>FP32</strong>, then cast back after applying <MathFormula tex="\gamma" />.
              </p>
            </>
          ),
        },
        {
          id: 'check-norm-placement-and-qk-norm',
          title: 'Diagnostic Check: Pre-LN Curse, RMSNorm Jacobian & QK-Norm',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Pre-LN leaves the residual stream unnormalized across depth (causing √ℓ norm growth), while QK-Norm normalizes queries and keys before dot-product to prevent softmax logit explosion.',
          visual: (
            <CheckQuestion
              scenario="A 64-layer Pre-LN Transformer (using RMSNorm) trains cleanly through step 20,000 without warmup issues, but telemetry reveals two trends: (1) residual stream norm ||x_ℓ|| grows steadily from 20 at layer 1 to 160 at layer 64, and (2) max attention logits spike past 120 before loss diverges."
              prompt="Which diagnosis and architectural fix accurately explain BOTH observations?"
              options={[
                {
                  id: 'a',
                  label: 'Pre-LN shrinks residual norms toward zero while underflowing attention; switch to BatchNorm across (B,T)',
                },
                {
                  id: 'b',
                  label: 'Unbounded adds drive √ℓ stream growth while unnormalized Q/K spike logits; add post-branch norms and QK-Norm',
                },
                {
                  id: 'c',
                  label: 'RMSNorm omits mean centering across batch tokens; switching back to LayerNorm eliminates both instabilities',
                },
                {
                  id: 'd',
                  label: 'The identity skip starves early layers of curvature; switch to plain Post-LN with α=1 and remove warmup',
                },
              ]}
              correctId="b"
              explanation="In Pre-LN, branches add onto an unnormalized trunk, driving ||x_ℓ|| growth as √ℓ and diluting upper-layer branch updates; adding post-branch / Peri-LN (as in Gemma 2 / OLMo 2) bounds the residual growth. Meanwhile, softmax logit spikes stem from growing Q/K norms, which QK-Norm directly caps by projecting Q and K onto √d_k spheres prior to dot-product."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly two separate geometric mechanisms account for the two telemetry symptoms: residual
                norm growth comes from summing unnormalized branches onto the stream, while attention spikes come from
                unbounded <MathFormula tex="\|q\|\|k\|" /> inside the softmax exponent!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'gradient-clipping-and-spike-forensics',
      number: '2.2.3',
      title: 'Gradient Clipping Geometry, Loss-Spike Forensics & Interactive Flow Lab',
      depth: 'sota',
      summary:
        'Prove why global L2 clipping preserves steepest-descent direction unlike value clipping, trace LLM loss-spike telemetry step-by-step, implement FP32 clipping diagnostics, and experiment in BackpropVarianceFlowLab.',
      prerequisites: ['Section 2.2.2 (Normalization Geometry)', 'Euclidean norm & orthogonal projections'],
      terms: [
        'Global L2 Gradient Clipping',
        'Value Clipping Distortion',
        'Clip Saturation',
        'Z-Loss Regularization',
      ],
      slides: [
        {
          id: 'global-l2-clipping-vs-value-clipping',
          title: 'Gradient Clipping Geometry: Global L₂ Ball vs. Elementwise Value Box',
          subtitle: 'Stage 2/3 · Preserving steepest-descent direction across steep loss cliffs',
          tag: 'Geometry · Section 2.2.3',
          fragments: 0,
          takeaway:
            'Global L₂ clipping projects the full parameter gradient onto the Euclidean τ-ball, preserving exact descent direction and acting as a radial step-size brake; elementwise value clipping distorts the gradient angle toward hypercube corners.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ fontSize: '0.78rem', padding: '0.5rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <strong>Key Terms:</strong> <MathFormula tex="\tau" /> is the clip threshold (radius of the allowed
                Euclidean <MathFormula tex="L_2" /> ball). <MathFormula tex="L_\infty" /> box clipping clamps every
                coordinate independently to <MathFormula tex="[-\tau, +\tau]" />. <strong>Global</strong> means one
                shared norm computed across <em>every</em> parameter tensor at once.
              </div>
              <Derivation
                title="Geometric Comparison of Gradient Clipping Operators (Pascanu et al. 2013)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Global Parameter Gradient Vector',
                    tex: String.raw`g = \nabla_\theta \mathcal{L}(\theta) \in \mathbb{R}^P, \qquad \|g\|_2 = \sqrt{\sum_{p=1}^{M} \|g^{(p)}\|_2^2}`,
                    note: 'Norm MUST be computed globally across ALL parameter tensors together—clipping each tensor independently changes layer-to-layer relative scale!',
                  },
                  {
                    label: 'Global L₂ Norm Clipping (Euclidean Projection)',
                    tex: String.raw`\tilde{g}_{L_2} = \Pi_{B_2(\tau)}(g) = \min\!\left(1,\, \frac{\tau}{\|g\|_2}\right) g \implies \cos\angle(\tilde{g}_{L_2}, g) = 1`,
                    note: 'Zero angular distortion! Geometrically equivalent to temporarily reducing learning rate to η_eff = η · (τ / ||g||₂) when crossing a cliff.',
                  },
                  {
                    label: 'Elementwise Value Clipping (L∞ Hypercube Projection)',
                    tex: String.raw`\tilde{g}_{\text{val}, i} = \mathrm{clip}(g_i, -\tau, +\tau) \implies \tilde{g}_{\text{val}} \not\parallel g`,
                    note: 'Whenever |g₁| > τ > |g₂|, g₁ is shrunk more than g₂, rotating the update toward diagonal corners (±1, …, ±1) and breaking alignment with −∇L.',
                  },
                  {
                    label: 'Descent Condition Guarantee',
                    tex: String.raw`g^T \tilde{g}_{L_2} = \min\!\left(1, \frac{\tau}{\|g\|_2}\right) \|g\|_2^2 > 0 \quad \forall g \neq 0`,
                    note: 'For small steps, −η g̃_L2 remains a strict descent direction along the true negative gradient ray.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through these four steps to see why almost every optimizer pipeline picks{' '}
                <strong>Global L₂ norm clipping</strong> over elementwise value clipping. Step 1 concatenates every
                parameter tensor&apos;s gradient into one giant vector <MathFormula tex="g" /> and computes a single
                Euclidean norm. In Step 2, whenever <MathFormula tex="\|g\|_2 > \tau" />, we multiply the entire vector
                by the same positive scalar <MathFormula tex="\tau / \|g\|_2" />. Because every coordinate shrinks by
                the exact same ratio, the angle stays untouched (<MathFormula tex="\cos\theta = 1" />)—it behaves just
                like tapping the learning-rate brake on a steep cliff!
              </p>
              <p>
                Contrast that with Step 3: clamping each coordinate individually onto a square{' '}
                <MathFormula tex="L_\infty" /> box shrinks big components harder than small ones, twisting your update
                toward the diagonal corners and drifting off the true steepest-descent path. Watch out for one sneaky
                bug too: <em>per-tensor</em> norm clipping is not global clipping. If layer 1 spikes to norm{' '}
                <MathFormula tex="5" /> while layer 2 sits at <MathFormula tex="0.2" />, clipping each separately to{' '}
                <MathFormula tex="\tau = 1" /> scrambles their relative learning speeds by <MathFormula tex="5\times" />.
              </p>
            </>
          ),
          terms: ['Global L2 Gradient Clipping', 'Value Clipping Distortion'],
          references: [
            {
              label: 'On the difficulty of training Recurrent Neural Networks',
              authors: 'Pascanu, R., Mikolov, T., & Bengio, Y.',
              venue: 'ICML, pp. 1310–1318',
              year: 2013,
            },
          ],
        },
        {
          id: 'diagnosing-norm-growth-and-loss-spikes',
          title: 'Principal Forensics: Diagnosing Norm-Growth & Loss-Spike Cascades',
          subtitle: 'Stage 4/6 · Reading early warning signals before loss diverges to NaN',
          tag: 'Forensics · Section 2.2.3',
          fragments: 0,
          takeaway:
            'Training spikes follow a predictable causal chain: QK/output norm drift → attention/softmax logit spike → gradient clip saturation (clip_coef ≪ 1) → stale Adam second-moment v_t shock → loss explosion.',
          visual: (
            <StateTrace
              title="LLM Pre-Training Telemetry Trace: Anatomy of a Gradient-Explosion Spike"
              columns={['Telemetry Metric', 'Observed Value', 'Diagnostic Meaning']}
              steps={[
                {
                  label: 'Healthy Baseline (Step 14,000)',
                  summary: 'Loss decays smoothly; global gradient norm sits well below clip threshold τ = 1.0.',
                  status: 'ok',
                  state: {
                    'train_loss': '2.14',
                    'grad_global_norm (τ=1.0)': '0.42 (clip_coef = 1.00)',
                    'max_attn_logit': '18.4 (healthy entropy)',
                    'max_residual_rms (L=48)': '14.2 (bounded)',
                  },
                },
                {
                  label: 'Early Warning: Logit Drift (Step 14,180)',
                  summary: 'Loss still looks flat, but attention logits and clip fraction are quietly climbing!',
                  status: 'normal',
                  state: {
                    'train_loss': '2.13 (looks normal!)',
                    'grad_global_norm (τ=1.0)': '1.38 (clipped 65% of steps)',
                    'max_attn_logit': '46.7 (warning: drifting)',
                    'max_residual_rms (L=48)': '29.8 (2× growth)',
                  },
                },
                {
                  label: 'Catastrophic Spike (Step 14,212)',
                  summary: 'Softmax saturates / long-sequence outlier hits; grad norm hits 38.4 and Adam momentum absorbs the shock.',
                  status: 'fault',
                  state: {
                    'train_loss': '6.85 (SPIKE +4.72!)',
                    'grad_global_norm (τ=1.0)': '38.4 (clip_coef = 0.026!)',
                    'max_attn_logit': '112.5 (entropy collapse)',
                    'max_residual_rms (L=48)': '184.0 (overflow risk)',
                  },
                },
                {
                  label: 'Mitigation Playbook Applied',
                  summary: 'Rollback to step 14,150; enable QK-Norm + z-loss (1e-4 log²Z) + lower Adam β₂=0.95.',
                  status: 'ok',
                  state: {
                    'train_loss': '2.10 (smoothly resumed)',
                    'grad_global_norm (τ=1.0)': '0.39 (clip_coef = 1.00)',
                    'max_attn_logit': '16.2 (capped by QK-Norm)',
                    'max_residual_rms (L=48)': '13.8 (stable)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Adam&apos;s second moment <MathFormula tex="\beta_2 = 0.999" /></strong> can amplify
                spikes: if a single batch has an outlier gradient spike, <MathFormula tex="m_t" /> jumps immediately
                (with <MathFormula tex="\beta_1=0.9" />) while <MathFormula tex="v_t" /> lags (at{' '}
                <MathFormula tex="\beta_2=0.999" />), causing <MathFormula tex="m_t / \sqrt{v_t}" /> to overshoot for
                multiple steps! Using <MathFormula tex="\beta_2 = 0.95" /> makes <MathFormula tex="v_t" /> adapt 20×
                faster to sudden gradient bursts, and <strong>z-loss</strong> (<MathFormula tex="10^{-4}\log^2 Z" /> on
                LM head log-sum-exp) stops output logits from drifting.
              </p>
              <Callout kind="pitfall" title="Clip Saturation (100% Clipped) Means Clipping Is Masking Instability">
                If <code className="mono">was_clipped == 1.0</code> on &gt;80% of steps, <MathFormula tex="\tau = 1.0" />{' '}
                is no longer guarding against rare outliers—it is perpetually shrinking your effective learning rate and
                hiding an underlying architecture or LR instability!
              </Callout>
            </>
          ),
          terms: ['Clip Saturation', 'Z-Loss Regularization'],
        },
        {
          id: 'production-grad-clip-and-telemetry-code',
          title: 'Production Implementation: FP32 Global Clipping & Norm Telemetry',
          subtitle: 'Stage 6 · Avoiding 16-bit norm overflow and logging actionable diagnostic scalars',
          tag: 'Production · Section 2.2.3',
          fragments: 0,
          takeaway:
            'Always square and sum gradient norms in FP32 (squaring a 300-valued BF16 gradient overflows FP16 65,504), and log pre-clip global norm, clip_coef, and max per-layer RMS every step.',
          visual: (
            <CodeWalkthrough
              title="FP32 Global L₂ Norm Clipping & Per-Layer Gradient Telemetry"
              filename="grad_clip_telemetry.py"
              language="python"
              code={GRAD_CLIP_TELEMETRY_CODE}
              steps={[
                {
                  title: 'Accumulate Squared Norms in FP32',
                  lines: [6, 7, 8, 9, 10, 11, 12],
                  tag: 'Precision Guard',
                  explanation:
                    'Casting each gradient tensor to float32 before squaring avoids underflow of small gradients and overflow of large spikes in 16-bit formats, while tracking max_layer_rms pinpoints which block exploded.',
                },
                {
                  title: 'Uniform Radial Rescaling',
                  lines: [14, 16, 17, 18, 19],
                  tag: 'Geometry',
                  explanation:
                    'Applies a single scalar clip_coef = min(1, max_norm / (total_norm + 1e-6)) across all tensors so direction -grad L is strictly preserved.',
                },
                {
                  title: 'Actionable Forensic Metrics',
                  lines: [22, 23, 24, 25, 26, 27, 28],
                  tag: 'Observability',
                  explanation:
                    'Logging pre-clip total_norm alongside was_clipped exposes clip saturation immediately, even when clipped gradients keep loss smooth temporarily.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read these three short code blocks carefully—they implement the exact global clipping math safely in
                mixed-precision training. First, notice line 6: <code className="mono">sq_sum</code> is explicitly
                allocated in <code className="mono">torch.float32</code>, and each gradient is cast via{' '}
                <code className="mono">.detach().float()</code> before squaring. Why? Squaring a spike of value{' '}
                <MathFormula tex="300" /> produces <MathFormula tex="90{,}000" />, which overflows FP16&apos;s ceiling
                (<MathFormula tex="65{,}504" />) straight into <code className="mono">inf</code> and{' '}
                <code className="mono">NaN</code>. Tracking <code className="mono">max_layer_rms</code> in the same loop
                tells you immediately <em>which</em> block misbehaved.
              </p>
              <p>
                Second, line 14 computes one uniform radial factor <code className="mono">clip_coef</code> (with{' '}
                <code className="mono">1e-6</code> guarding division by zero) and multiplies every gradient in place.
                Third, notice the return dictionary logs the <em>pre-clip</em> <code className="mono">total_norm</code>{' '}
                and <code className="mono">was_clipped</code>. In PyTorch,{' '}
                <code className="mono">torch.nn.utils.clip_grad_norm_</code> already returns that pre-clip norm—always
                log it directly, because measuring the post-clip norm will always look deceptively healthy at{' '}
                <MathFormula tex="\le \tau" />!
              </p>
            </>
          ),
        },
        {
          id: 'backprop-variance-flow-interactive-lab',
          title: 'Interactive Lab: Backprop Variance Flow, Residual Highways & Norm Geometry',
          subtitle: 'Stage 6 · Live mathematical simulator across init variance, skip connections, Pre/Post/DeepNorm, and clipping geometry',
          tag: 'Interactive Lab · Section 2.2.3',
          fragments: 0,
          takeaway:
            'Use Step-0 Predict–Observe–Explain and the Depth/Gain sliders to verify Kaiming √2 balance, residual identity survival, Pre-LN √ℓ growth vs. DeepNorm, and Global L₂ clipping angle preservation.',
          visual: <BackpropVarianceFlowLab />,
          notes: (
            <>
              <p>
                Experiment across all four presets in the lab:
              </p>
              <ol>
                <li>
                  <strong>Xavier vs. Kaiming He:</strong> Slide Init Gain <MathFormula tex="g" /> across{' '}
                  <MathFormula tex="\sqrt{2} \approx 1.414" /> and watch how exponentially sensitive a 24–48 layer plain
                  ReLU network is to even a <MathFormula tex="0.1" /> gain error.
                </li>
                <li>
                  <strong>Residual Highway:</strong> Compare plain <MathFormula tex="\|J_F\|^L" /> decay against the
                  unobstructed identity highway and check <MathFormula tex="1/\sqrt{2L}" /> forward variance bounding.
                </li>
                <li>
                  <strong>Post-LN vs. Pre-LN vs. DeepNorm:</strong> Observe Post-LN early gradient decay, Pre-LN{' '}
                  <MathFormula tex="\sqrt{\ell}" /> stream growth, and DeepNorm balancing both.
                </li>
                <li>
                  <strong>Gradient Clipping Geometry:</strong> Sweep clip threshold <MathFormula tex="\tau" /> and
                  observe value clipping rotating toward <MathFormula tex="45^\circ" /> while global{' '}
                  <MathFormula tex="L_2" /> clipping stays locked onto the true gradient ray.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-global-clipping-and-spike-forensics',
          title: 'Diagnostic Check: Gradient Clipping Geometry & Spike Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          fragments: 0,
          takeaway:
            'Global L2 clipping scales all gradient coordinates by the same scalar τ / ||g||₂, preserving exact descent direction; monitoring pre-clip norm, QK logits, and clip saturation catches spikes early.',
          visual: (
            <CheckQuestion
              scenario="During a step with a sharp curvature spike, the 2D gradient is g = (6.0, 2.0) (||g||₂ = √40 ≈ 6.325). We apply Global L₂ Norm Clipping with threshold τ = 1.0 instead of elementwise value clipping [-1.0, 1.0]."
              prompt="What is the clipped gradient vector g̃_L2, and what key geometric property does it preserve?"
              options={[
                {
                  id: 'a',
                  label: 'g̃ = (1.0, 1.0), preserving equal L∞ step magnitude along every parameter axis',
                },
                {
                  id: 'b',
                  label: 'g̃ = (1.0, 0.0), zeroing smaller coordinates to focus on the dominant axis',
                },
                {
                  id: 'c',
                  label: 'g̃ ≈ (0.949, 0.316), preserving the exact 3 : 1 direction with norm ||g̃||₂ = 1.0',
                },
                {
                  id: 'd',
                  label: 'g̃ = (3.0, 1.0), halving every coordinate norm to prevent step overshooting',
                },
              ]}
              correctId="c"
              explanation="Global L₂ clipping multiplies g by τ / ||g||₂ = 1.0 / √40 ≈ 0.1581, giving (6.0 × 0.1581, 2.0 × 0.1581) ≈ (0.949, 0.316). Its Euclidean norm is √(0.949² + 0.316²) = 1.0, and the ratio 0.949 / 0.316 = 3.0 matches g₁ / g₂ = 6.0 / 2.0 = 3.0 identically—zero directional distortion."
            />
          ),
          notes: (
            <>
              <p>
                Verify the two numbers directly: <MathFormula tex="0.9487^2 + 0.3162^2 = 0.90 + 0.10 = 1.00" />, and the
                slope remains <MathFormula tex="1/3" />. Value clipping would have produced{' '}
                <MathFormula tex="(1.0, 1.0)" /> with slope <MathFormula tex="1" />, deflecting the step by{' '}
                <MathFormula tex="26.6^\circ" />!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
