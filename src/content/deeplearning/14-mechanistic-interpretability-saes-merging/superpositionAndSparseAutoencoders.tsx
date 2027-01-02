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
import { SuperpositionSaeLab } from './labs/SuperpositionSaeLab';

/* ------------------------------------------------------------------ */
/* SVG 1: Privileged vs Rotation-Invariant Basis                      */
/* ------------------------------------------------------------------ */
function PrivilegedBasisSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a rotation-invariant residual stream versus a privileged MLP neuron basis created by elementwise ReLU"
    >
      {/* Left panel: Rotation-invariant residual stream */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        A. Rotation-Invariant Residual Stream (x ∈ ℝ^d)
      </text>

      <rect x="30" y="46" width="160" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="64" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Basis coords: [x₁, x₂]ᵀ
      </text>
      <text x="42" y="80" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        W_down · W_up · x
      </text>

      <line x1="190" y1="68" x2="218" y2="68" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="218" y="46" width="166" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="230" y="64" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Rotate by Q ∈ O(d): Qx
      </text>
      <text x="230" y="80" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (W_down Qᵀ)(Q W_up) = same!
      </text>

      <rect x="30" y="106" width="354" height="74" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="44" y="126" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Coordinate-free representation: no preferred axes
      </text>
      <text x="44" y="144" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Inspecting raw coordinate x_i mixes arbitrary linear directions
      </text>
      <text x="44" y="162" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • RMSNorm / LayerNorm is also O(d) norm-preserving (isotropic)
      </text>

      {/* Right panel: Privileged MLP basis */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Privileged Basis via Elementwise σ(z) (MLP Neurons)
      </text>

      <rect x="436" y="46" width="160" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="448" y="64" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        z = [1.0, −1.0]ᵀ
      </text>
      <text x="448" y="80" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        ReLU(z) = [1.0, 0.0]ᵀ
      </text>

      <line x1="596" y1="68" x2="622" y2="68" stroke="var(--danger)" strokeWidth="1.6" />
      <rect x="622" y="46" width="168" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="631" y="64" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        R(+45°)z = [√2, 0]ᵀ ≈ [1.41, 0]ᵀ
      </text>
      <text x="631" y="80" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--danger)">
        Qᵀ ReLU(Qz) = [1.0, −1.0]ᵀ ≠ [1,0]ᵀ
      </text>

      <rect x="436" y="106" width="354" height="74" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="450" y="126" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Symmetry broken: elementwise ReLU/SwiGLU selects e₁..e_m
      </text>
      <text x="450" y="144" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Neurons align with features when m ≥ M (monosemantic)
      </text>
      <text x="450" y="162" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Yet when M ≫ m, even privileged neurons turn polysemantic!
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 2: Phase transitions in 2D Superposition                       */
/* ------------------------------------------------------------------ */
function SuperpositionGeometrySvg() {
  const configs = [
    {
      title: 'Dense (S = 0.2): Monosemantic',
      sub: 'Only d = 2 orthogonal features kept',
      vecs: [
        [1, 0],
        [0, 1],
        [0, 0],
      ],
      tone: 'var(--warn)',
      x: 14,
    },
    {
      title: 'Sparse (S = 0.8): M = 3 Triangle',
      sub: '120° apart · cos(120°) = −0.50 ≤ 0',
      vecs: [
        [1, 0],
        [-0.5, 0.866],
        [-0.5, -0.866],
      ],
      tone: 'var(--accent)',
      x: 282,
    },
    {
      title: 'Very Sparse (S = 0.9): M = 5 Pentagon',
      sub: '72° apart · cos(72°) = +0.31 clipped by b < 0',
      vecs: [
        [1, 0],
        [0.309, 0.951],
        [-0.809, 0.588],
        [-0.809, -0.588],
        [0.309, -0.951],
      ],
      tone: 'var(--ok)',
      x: 550,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Discrete geometric phase transitions in 2D toy superposition from orthogonal pair to triangle and pentagon as sparsity increases"
    >
      {configs.map((cfg) => {
        const cx = cfg.x + 128;
        const cy = 114;
        return (
          <g key={cfg.title}>
            <rect x={cfg.x} y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke={cfg.tone} strokeWidth="1.4" />
            <text x={cfg.x + 14} y="30" fontSize="9.2" fontWeight="700" fill={cfg.tone}>
              {cfg.title}
            </text>
            <circle cx={cx} cy={cy} r="52" fill="none" stroke="var(--border-strong)" strokeDasharray="3 3" />
            <line x1={cx - 60} y1={cy} x2={cx + 60} y2={cy} stroke="var(--border)" />
            <line x1={cx} y1={cy - 60} x2={cx} y2={cy + 60} stroke="var(--border)" />
            {cfg.vecs.map(([vx, vy], i) => {
              const px = cx + vx * 48;
              const py = cy - vy * 48;
              const zero = vx === 0 && vy === 0;
              return (
                <g key={i}>
                  <line x1={cx} y1={cy} x2={px} y2={py} stroke={zero ? 'var(--text-muted)' : cfg.tone} strokeWidth="2.1" />
                  <circle cx={px} cy={py} r={zero ? 3 : 4.2} fill={zero ? 'var(--text-muted)' : cfg.tone} />
                </g>
              );
            })}
            <text x={cx} y="185" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {cfg.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 3: SAE Dictionary Learning & Transcoder Architecture           */
/* ------------------------------------------------------------------ */
function SaeVsTranscoderSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a Sparse Autoencoder reconstructing activations at one layer versus a Transcoder approximating the nonlinear MLP input-output mapping"
    >
      {/* Left: Standard SAE */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--accent)">
        A. Sparse Autoencoder (SAE): Same-Layer Dictionary
      </text>

      <rect x="30" y="54" width="78" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="69" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x ∈ ℝ^d</text>
      <text x="69" y="88" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">(residual)</text>

      <line x1="108" y1="76" x2="136" y2="76" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="136" y="48" width="132" height="56" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="202" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        z = σ(W_enc x + b)
      </text>
      <text x="202" y="84" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        z ∈ ℝ^M, M ≫ d
      </text>
      <text x="202" y="96" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        ‖z‖₀ = k ≪ M (sparse)
      </text>

      <line x1="268" y1="76" x2="296" y2="76" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="296" y="54" width="88" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="340" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x̂ ≈ x</text>
      <text x="340" y="88" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">W_dec z + b_d</text>

      <text x="30" y="132" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Decomposes a single activation state x into monosemantic directions
      </text>
      <text x="30" y="150" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Limitation: MLP sits between x_pre and x_post (nonlinear circuit gap)
      </text>
      <text x="30" y="168" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Loss = ‖x − x̂‖₂² + sparsity penalty / TopK / JumpReLU gate
      </text>

      {/* Right: Transcoder / CLT */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="30" fontSize="10" fontWeight="700" fill="var(--ok)">
        B. Transcoder (Dunefsky et al., 2024) &amp; CLT (2025)
      </text>

      <rect x="436" y="54" width="84" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="478" y="73" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x_pre ∈ ℝ^d</text>
      <text x="478" y="88" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">MLP input</text>

      <line x1="520" y1="76" x2="546" y2="76" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="546" y="48" width="128" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="610" y="68" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        z = σ(W_enc x_pre)
      </text>
      <text x="610" y="84" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sparse MLP surrogate
      </text>
      <text x="610" y="96" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bypasses dense SwiGLU!
      </text>

      <line x1="674" y1="76" x2="700" y2="76" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="700" y="54" width="90" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="745" y="73" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">ŷ ≈ MLP(x)</text>
      <text x="745" y="88" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">W_dec z + b_d</text>

      <text x="436" y="132" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Edge weight u→v = (W_enc[v])ᵀ W_dec[u] is input-INVARIANT!
      </text>
      <text x="436" y="150" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Cross-Layer Transcoders (CLTs) read layer ℓ and write to ℓ′ ≥ ℓ
      </text>
      <text x="436" y="168" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Powers sparse attribution graphs across all Transformer layers
      </text>
    </svg>
  );
}

const SAE_VARIANTS_CODE = `import torch
import torch.nn as nn
import torch.nn.functional as F

def rect_kernel(u: torch.Tensor) -> torch.Tensor:
    return ((u > -0.5) & (u < 0.5)).to(u.dtype)  # width-1 boxcar kernel K(u)

class StepSTE(torch.autograd.Function):
    @staticmethod
    def forward(ctx, z, theta, eps):
        ctx.save_for_backward(z, theta)
        ctx.eps = eps
        return (z > theta).to(z.dtype)  # H(z - theta) for L0 count
    @staticmethod
    def backward(ctx, grad_out):
        z, theta = ctx.saved_tensors
        k = rect_kernel((z - theta) / ctx.eps)
        dims = tuple(range(z.ndim - 1))  # sum over batch (and seq) dims
        grad_theta = (-(1.0 / ctx.eps) * k * grad_out).sum(dim=dims)
        return None, grad_theta, None  # ∂L0/∂z = 0 (no amplitude shrinkage)

class JumpReLUSTE(torch.autograd.Function):
    @staticmethod
    def forward(ctx, z, theta, eps):
        ctx.save_for_backward(z, theta)
        ctx.eps = eps
        return z * (z > theta).to(z.dtype)
    @staticmethod
    def backward(ctx, grad_out):
        z, theta = ctx.saved_tensors
        k = rect_kernel((z - theta) / ctx.eps)
        dims = tuple(range(z.ndim - 1))
        grad_z = grad_out * (z > theta).to(z.dtype)  # drops δ impulse in z
        grad_theta = (-(theta / ctx.eps) * k * grad_out).sum(dim=dims)
        return grad_z, grad_theta, None

class UnifiedSAE(nn.Module):
    def __init__(self, d_model: int, n_latents: int, mode: str = "topk",
                 k: int = 32, l1_coeff: float = 1e-3, l0_coeff: float = 1e-3, eps: float = 0.01):
        super().__init__()
        self.mode, self.k = mode, k
        self.l1_coeff, self.l0_coeff, self.eps = l1_coeff, l0_coeff, eps
        self.W_enc = nn.Parameter(torch.randn(n_latents, d_model) * 0.02)   # (M, d)
        self.b_enc = nn.Parameter(torch.zeros(n_latents))                   # (M,)
        self.W_dec = nn.Parameter(F.normalize(self.W_enc.data.t().clone(), dim=0))  # (d, M)
        self.b_dec = nn.Parameter(torch.zeros(d_model))                     # (d,)
        self.log_theta = nn.Parameter(torch.full((n_latents,), -1.0))       # θ = exp(log_θ)

    def forward(self, x: torch.Tensor):  # x: (B, d) or (B, S, d)
        W_dec = F.normalize(self.W_dec, dim=0)  # unit-norm cols ||d_j||_2 = 1
        x_cent = x - self.b_dec
        pre = x_cent @ self.W_enc.t() + self.b_enc  # (..., M)
        if self.mode == "relu_l1":
            z = F.relu(pre)
            loss_sparse = self.l1_coeff * z.abs().sum(dim=-1).mean()
        elif self.mode == "topk":
            vals, idx = torch.topk(F.relu(pre), self.k, dim=-1)
            z = torch.zeros_like(pre).scatter(-1, idx, vals)
            loss_sparse = pre.new_tensor(0.0)  # L0 <= k (exact k if >=k positive), no shrinkage!
        elif self.mode == "jumprelu":
            theta = torch.exp(self.log_theta)
            z = JumpReLUSTE.apply(pre, theta, self.eps)
            loss_sparse = self.l0_coeff * StepSTE.apply(pre, theta, self.eps).sum(dim=-1).mean()
        x_hat = z @ W_dec.t() + self.b_dec
        return x_hat, z, F.mse_loss(x_hat, x) + loss_sparse`;

export const superpositionAndSparseAutoencodersTopic: Topic = {
  id: 'dl-14-superposition-saes',
  number: '14.1',
  title: 'Superposition Geometry, Sparse Autoencoders (SAEs) & Transcoders',
  summary:
    'Privileged bases vs. rotation-invariant spaces, Johnson–Lindenstrauss capacity for packing M ≫ d almost-orthogonal sparse features, Elhage et al. (2022) Toy Models of Superposition phase transitions, Sparse Autoencoders (ReLU+L₁, Gated, TopK, JumpReLU), dead-feature & shrinkage pathologies, Transcoders & Cross-Layer Transcoders, and SuperpositionSaeLab.',
  status: 'ready',
  sections: [
    /* ============================================================== */
    /* 14.1.1 Privileged Bases & Toy Models of Superposition          */
    /* ============================================================== */
    {
      id: 'dl-14-superposition-geometry',
      number: '14.1.1',
      title: 'Privileged Bases, Polysemanticity & Toy Models of Superposition',
      depth: 'concept',
      summary:
        'Why residual streams are rotation-invariant while elementwise nonlinearities create privileged bases, why polysemantic neurons emerge when concepts outnumber dimensions (M ≫ d), Johnson–Lindenstrauss almost-orthogonal packing bounds, and Elhage et al. (2022) sparsity phase transitions.',
      prerequisites: ['Chapters 1–2 (Linear Geometry & Activations)', 'Chapter 6 (Transformer Residual Stream)'],
      terms: [
        'Privileged Basis',
        'Rotation Invariance',
        'Polysemanticity',
        'Superposition',
        'Johnson–Lindenstrauss Lemma',
        'Welch Bound',
        'Phase Transition',
      ],
      slides: [
        {
          id: 'privileged-vs-rotation-invariant',
          title: 'Privileged Bases vs. Rotation-Invariant Spaces & Polysemanticity',
          subtitle: 'Stage 1 · Why individual residual coordinates carry no special meaning, yet even MLP neurons turn polysemantic',
          tag: 'Concept · Basis Symmetry',
          fragments: 1,
          takeaway:
            'Linear residual streams are rotation-invariant (x → Qx cancels inside matrix products), whereas elementwise ReLU/GELU/SwiGLU breaks rotational symmetry to create a privileged neuron basis—yet M ≫ d concepts force polysemanticity anyway.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PrivilegedBasisSvg />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                <strong>Key definitions:</strong> A <strong>privileged basis</strong> has preferred coordinate axes
                created when an elementwise nonlinearity breaks orthogonal symmetry (<MathFormula tex="Q \in O(d)" />,{' '}
                <MathFormula tex="Q^\top Q = I_d" />). A <strong>monosemantic</strong> neuron tracks one interpretable
                concept, while a <strong>polysemantic</strong> neuron fires on multiple unrelated concepts—driven by{' '}
                <strong>superposition</strong>, packing <MathFormula tex="M > d" /> (also written{' '}
                <MathFormula tex="n > d" />) features into <MathFormula tex="\mathbb{R}^d" />.
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Hand-Traceable Example: Why One Neuron Fires on Two Unrelated Concepts
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Suppose an MLP has <MathFormula tex="m = 2" /> neurons representing{' '}
                    <MathFormula tex="M = 3" /> sparse binary concepts (<em>Python syntax</em>,{' '}
                    <em>French articles</em>, <em>SQL joins</em>) via{' '}
                    <MathFormula tex="120^\circ" /> unit vectors in <MathFormula tex="\mathbb{R}^2" />: neuron 1 reads{' '}
                    <MathFormula tex="e_1 = [1, 0]^\top" /> and fires on Python (<MathFormula tex="+1.0" />) while
                    receiving <MathFormula tex="-0.5" /> from French or SQL. If neuron weights instead align at{' '}
                    <MathFormula tex="45^\circ" /> or pack <MathFormula tex="M = 5" /> concepts in{' '}
                    <MathFormula tex="\mathbb{R}^2" />, a single neuron responds positively to multiple unrelated concepts
                    — <strong>polysemanticity</strong>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram. In <strong>Panel A</strong>, the Transformer residual stream{' '}
                <MathFormula tex="x \in \mathbb{R}^d" /> is purely linear between blocks, so inserting any orthogonal
                rotation <MathFormula tex="Q \in O(d)" /> cancels cleanly as{' '}
                <MathFormula tex="(W_{\text{down}} Q^\top)(Q W_{\text{up}}) = W_{\text{down}} W_{\text{up}}" />.
                Because no axis is special, reading a single coordinate <MathFormula tex="x_i" /> just mixes arbitrary
                directions.
              </p>
              <p>
                In <strong>Panel B</strong>, an elementwise nonlinearity breaks that symmetry: start with{' '}
                <MathFormula tex="z = [1, -1]^\top" />, where <MathFormula tex="\mathrm{ReLU}(z) = [1, 0]^\top" />.
                Rotating <MathFormula tex="45^\circ" /> first gives{' '}
                <MathFormula tex="Qz = [\sqrt{2}, 0]^\top \approx [1.41, 0]^\top" />, which has no negative entry, so{' '}
                <MathFormula tex="\mathrm{ReLU}" /> does nothing and{' '}
                <MathFormula tex="Q^\top \mathrm{ReLU}(Qz) = [1, -1]^\top \ne [1, 0]^\top" />! That creates a{' '}
                <em>privileged neuron basis</em>—yet as the bottom card shows, whenever real-world concepts{' '}
                <MathFormula tex="M" /> far exceed neuron count <MathFormula tex="m" />, superposition forces even
                privileged MLP neurons to turn polysemantic.
              </p>
            </>
          ),
          references: [
            {
              label: 'Toy Models of Superposition',
              authors: 'Elhage, Hume, Olsson, Schiefer, Henighan, Kravec, Hatfield-Dodds, Lasenby, Drain, Chen, Grosse, McCandlish, Kaplan, Amodei, Wattenberg & Olah',
              venue: 'Transformer Circuits Thread (Anthropic)',
              year: 2022,
            },
          ],
        },
        {
          id: 'jl-lemma-and-almost-orthogonal',
          title: 'Johnson–Lindenstrauss Geometry: Packing M ≫ d Almost-Orthogonal Features',
          subtitle: 'Stage 2 · Why high-dimensional spaces hold exponentially many nearly perpendicular unit vectors',
          tag: 'Theory · JL & Welch Bounds',
          fragments: 1,
          takeaway:
            'In ℝ^d, you can fit only d strictly orthogonal vectors, but exponentially many exp(Ω(ε²d)) unit vectors with pairwise interference |⟨wᵢ, wⱼ⟩| ≤ ε — turning capacity from O(d) to O(exp(d)) for sparse features.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Capacity of ε-Almost-Orthogonal Packing in ℝ^d"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Strict orthogonality bottleneck',
                    tex: String.raw`\langle w_i, w_j \rangle = \delta_{ij} \implies M_{\max} = d`,
                    note: 'Exact zero interference limits a d-dimensional residual stream to at most d non-overlapping features.',
                  },
                  {
                    label: 'Relax to ε-almost-orthogonal unit vectors',
                    tex: String.raw`\|w_i\|_2 = 1,\quad |\langle w_i, w_j \rangle| \le \varepsilon \quad (\forall i \ne j)`,
                    note: 'Interference (cross-talk leakage between overlapping feature vectors) is capped at ε ∈ (0, 1), unlocking exponential packing.',
                  },
                  {
                    label: 'Johnson–Lindenstrauss (JL) / spherical concentration',
                    tex: String.raw`w_i \sim \mathrm{Unif}(\mathbb{S}^{d-1}) \implies \mathbb{P}\!\left(|\langle w_i, w_j \rangle| > \varepsilon\right) \le 2\exp\!\left(-\frac{d\varepsilon^2}{2}\right)`,
                    note: 'JL intuition: random projections preserve pairwise geometry up to ε distortion, so dot products concentrate within O(1/√d) of zero.',
                  },
                  {
                    label: 'Union bound over M(M − 1)/2 feature pairs',
                    tex: String.raw`M^2 \exp\!\left(-\frac{d\varepsilon^2}{2}\right) < 1 \implies M < \exp\!\left(\frac{d\varepsilon^2}{4}\right)`,
                    note: 'At d = 4096 and ε = 0.1, exp(0.0025 · 4096) = exp(10.24) ≈ 28,000 unit vectors fit with pairwise cosine overlap ≤ 0.1!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Welch Lower Bound on Minimum Interference">
                  The <strong>Welch bound</strong> sets the hard geometric floor on worst-case{' '}
                  <strong>interference</strong>: for any <MathFormula tex="M > d" /> unit vectors in{' '}
                  <MathFormula tex="\mathbb{R}^d" />,{' '}
                  <MathFormula tex="\max_{i \ne j} |\langle w_i, w_j \rangle| \ge \sqrt{\frac{M - d}{d(M - 1)}}" />. For
                  example, packing <MathFormula tex="M = 3" /> vectors in <MathFormula tex="d = 2" /> yields{' '}
                  <MathFormula tex="\sqrt{1/4} = 0.50" />, achieved uniquely by the equilateral triangle (<MathFormula tex="120^\circ" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four derivation lines carefully. Line 1 states the strict orthogonality ceiling: only{' '}
                <MathFormula tex="d" /> perpendicular axes fit in <MathFormula tex="\mathbb{R}^d" />. Line 2 relaxes
                zero dot product to a tiny bounded <strong>interference</strong> tolerance{' '}
                <MathFormula tex="\varepsilon" />.
              </p>
              <p>
                Lines 3 and 4 show why high dimensions feel almost magical (the{' '}
                <strong>Johnson–Lindenstrauss</strong> concentration effect): independent unit vectors on the sphere{' '}
                <MathFormula tex="\mathbb{S}^{d-1}" /> have dot-product variance <MathFormula tex="1/d" />, so the
                probability that any pair exceeds <MathFormula tex="\varepsilon" /> shrinks exponentially as{' '}
                <MathFormula tex="2\exp(-d\varepsilon^2/2)" />. Taking a union bound over all{' '}
                <MathFormula tex="M(M-1)/2" /> pairs yields <MathFormula tex="M < \exp(d\varepsilon^2/4)" />—at{' '}
                <MathFormula tex="d = 4096" /> and <MathFormula tex="\varepsilon = 0.1" />, roughly 28,000 features fit!
                Finally, the Welch bound callout reminds us there is no free lunch: pushing <MathFormula tex="M" /> past{' '}
                <MathFormula tex="d" /> always incurs a strictly positive minimum cross-talk floor.
              </p>
            </>
          ),
          references: [
            {
              label: 'Extensions of Lipschitz mappings into a Hilbert space',
              authors: 'Johnson & Lindenstrauss',
              venue: 'Contemporary Mathematics, Vol. 26',
              year: 1984,
            },
          ],
        },
        {
          id: 'elhage-toy-model-superposition',
          title: 'Toy Models of Superposition: Sparsity Phase Transitions & Negative Bias',
          subtitle: 'Stage 3 · Elhage et al. (2022) bottleneck autoencoder and why discrete polygons snap into place',
          tag: 'Mechanism · Phase Transitions',
          fragments: 1,
          takeaway:
            'In Elhage et al.’s ReLU(WᵀWx + b) toy model, sparsity S = 1 − p drives discrete geometric phase transitions (orthogonal → triangle → pentagon), while negative bias b < 0 suppresses positive interference.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SuperpositionGeometrySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Exact Toy Model Objective &amp; Interference Decomposition
                  </div>
                  <MathFormula
                    tex="\mathcal{L} = \mathbb{E}_x\!\left[\sum_{i=1}^M I_i (x_i - \hat{x}_i)^2\right], \quad \hat{x} = \mathrm{ReLU}(W^\top W x + b), \quad (W^\top W)_{ij} = \langle w_i, w_j \rangle"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Here <MathFormula tex="I_i > 0" /> is feature <MathFormula tex="i" />’s importance weight,{' '}
                    <MathFormula tex="p" /> is its active probability, and <MathFormula tex="S = 1 - p" /> is its{' '}
                    <strong>sparsity</strong>. When feature <MathFormula tex="j" /> is active (
                    <MathFormula tex="x_j > 0" />) and <MathFormula tex="i" /> is inactive (<MathFormula tex="x_i = 0" />
                    ), cross-talk <strong>interference</strong> <MathFormula tex="\langle w_i, w_j \rangle x_j" /> leaks
                    into channel <MathFormula tex="i" /> with co-occurrence rate <MathFormula tex="p^2" />. A negative
                    bias <MathFormula tex="b_i < 0" /> acts as a dead-zone filter clipping small positive interference
                    while <MathFormula tex="\|w_i\| > 1" /> compensates the threshold!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three panels of the SVG from left to right as sparsity <MathFormula tex="S = 1 - p" /> rises.
                At <MathFormula tex="S = 0.2" /> (dense), two features co-activate constantly, so the network keeps
                only <MathFormula tex="d = 2" /> perpendicular axes and drops the rest to zero—no superposition.
              </p>
              <p>
                At <MathFormula tex="S = 0.8" />, a third feature snaps cleanly into a <MathFormula tex="120^\circ" />{' '}
                triangle: pairwise dot products are <MathFormula tex="-0.5" />, which <MathFormula tex="\mathrm{ReLU}" />{' '}
                clips to zero for free! At <MathFormula tex="S = 0.9" />, five features form a regular pentagon where
                adjacent vectors overlap by <MathFormula tex="\cos 72^\circ = +0.31" />. The equation below explains
                how the model survives that positive leakage: a negative bias <MathFormula tex="b_i < 0" /> sets a
                dead-zone threshold that kills small cross-talk while keeping true active signals intact. Without{' '}
                <MathFormula tex="\mathrm{ReLU}" />, this bottleneck simply learns rank-2 PCA and never superposes.
              </p>
            </>
          ),
        },
        {
          id: 'superposition-limits-and-computation',
          title: 'Interference Floor, Dense Features & Computation in Superposition',
          subtitle: 'Stage 4 · When superposition breaks down and how MLPs compute nonlinear functions over compressed features',
          tag: 'Trade-Off · Interference & Compute',
          fragments: 1,
          takeaway:
            'If k features co-activate per token, superposition noise scales as O(√(k/d)), capping active feature density; meanwhile, MLPs compute AND/XOR gates directly on superposed directions using negative bias thresholds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Superposition Regime Matrix: Capacity, Interference & Nonlinear Computation"
                columns={['Regime', 'Geometry & Capacity', 'Failure / Trade-off']}
                steps={[
                  {
                    label: 'Dense Feature (p → 1)',
                    status: 'fault',
                    summary: 'High-frequency features (e.g., token position, syntax) co-occur almost every step.',
                    state: {
                      'Dedicated Dims / Feature': '1.0 (purely orthogonal)',
                      'Superposition Benefit': 'Zero — cross-talk p² ≈ 1 destroys signal',
                      'Typical Example': 'Primary syntax / punctuation subspaces',
                    },
                  },
                  {
                    label: 'Sparse Concept (p ≪ 1)',
                    status: 'ok',
                    summary: 'Rare concepts (e.g., "Golden Gate Bridge", specific bugs) almost never co-activate.',
                    state: {
                      'Dedicated Dims / Feature': '0.01 – 0.25 (fractional dim)',
                      'Interference Floor': '√(k_active / d) clipped by ReLU bias',
                      'Typical Example': 'Long-tail factual entities & idioms',
                    },
                  },
                  {
                    label: 'Correlated / Hierarchical',
                    status: 'normal',
                    summary: 'Mutually exclusive features (e.g., "French" vs "Japanese") pack antipodally or in simplices.',
                    state: {
                      'Dedicated Dims / Feature': '1/(K−1) in K-simplex',
                      'Cross-talk Penalty': 'Zero when mutually exclusive (p_ij = 0)',
                      'Typical Example': 'Language identity / entity type trees',
                    },
                  },
                  {
                    label: 'Computing in Superposition',
                    status: 'ok',
                    summary: 'An MLP neuron with bias b = −1 computes x₁ ∧ x₂ even when x₁, x₂ overlap with distractors.',
                    state: {
                      'Mechanism': 'ReLU(w_1·h + w_2·h − 1) > 0 only if both active',
                      'Noise Margin': 'Distractor leakage < 1 is thresholded away',
                      'Constraint': 'Requires enough neuron width for interference cancellation',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Superposition Limits Explain Polysemanticity Collapse">
                  Because interference variance when <MathFormula tex="k" /> unit-norm features co-activate scales as{' '}
                  <MathFormula tex="k / d" /> (noise std <MathFormula tex="\sqrt{k / d}" />), a network cannot keep
                  arbitrarily many features active simultaneously. Each token activates only a sparse subset{' '}
                  <MathFormula tex="k \ll M" />, which is the exact structural prior Sparse Autoencoders exploit.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the four rows of the regime matrix to see where superposition helps and where it hits a wall.
                In row 1 (dense features, <MathFormula tex="p \to 1" />), co-occurrence <MathFormula tex="p^2" />{' '}
                approaches 1, so sharing a dimension destroys the signal—the model spends a full dedicated axis per
                dense feature. In row 2 (rare concepts, <MathFormula tex="p \ll 1" />), collisions are rare enough that
                each concept occupies only a tiny fraction of a dimension, bounded by the{' '}
                <MathFormula tex="\sqrt{k_{\text{active}}/d}" /> interference floor noted in the callout.
              </p>
              <p>
                Row 3 highlights a neat geometric bonus: mutually exclusive features (<MathFormula tex="p_{ij} = 0" />,
                such as competing language IDs) never fire together, so they pack into a <MathFormula tex="K" />-simplex
                with zero cross-talk. Row 4 shows the real payoff: MLPs do not just <em>store</em> superposed features—by
                setting a negative neuron bias like <MathFormula tex="b = -1" />, they evaluate nonlinear AND gates
                directly on compressed directions while thresholding distractor leakage away.
              </p>
            </>
          ),
        },
        {
          id: 'check-superposition-geometry',
          title: 'Diagnostic Check: Superposition Geometry & Phase Transitions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 14.1.1',
          fragments: 0,
          takeaway:
            'Linear bottlenecks strictly learn top-d PCA without superposition; ReLU thresholding + low feature density p allows M ≫ d almost-orthogonal packing.',
          visual: (
            <CheckQuestion
              scenario="You train Elhage et al.’s toy autoencoder x̂ = f(WᵀW x + b) with residual dimension d = 2, M = 5 uniform-importance features, and very high sparsity (p = 0.08 active probability per feature)."
              prompt="Which pair of design choices is required for the model to represent all M = 5 features in ℝ² as a regular pentagon instead of collapsing to 2 orthogonal features?"
              options={[
                {
                  id: 'a',
                  label: 'Linear activation f(z) = z combined with L₂ weight decay on the encoder–decoder matrix W',
                  detail: 'A purely linear bottleneck WᵀW is rank-2 and strictly recovers 2D PCA—it never exhibits superposition.',
                },
                {
                  id: 'b',
                  label: 'Nonlinear ReLU thresholding with negative bias b < 0, plus low co-activation p² ≪ 1',
                  detail: 'Correct: f(z) = ReLU(z) with negative bias filters out the +0.309 cos(72°) interference from neighbors, while sparsity p = 0.08 makes pairwise collisions rare.',
                },
                {
                  id: 'c',
                  label: 'Enforcing strict column orthogonality WᵀW = I₅ across all 5 features inside ℝ²',
                  detail: 'You cannot place 5 mutually orthogonal unit vectors in ℝ²; the Welch bound forces max|cos θ| ≥ √((5−2)/(2·4)) ≈ 0.612 (in a pentagon, adjacent cos 72° = +0.309 while non-adjacent |cos 144°| = 0.809 ≥ 0.612, clipped by ReLU).',
                },
                {
                  id: 'd',
                  label: 'Increasing feature density to p = 0.90 so every feature activates on nearly all samples',
                  detail: 'High density p = 0.90 drives p² → 0.81, making interference catastrophic and collapsing the model back to d = 2 orthogonal features.',
                },
              ]}
              correctId="b"
              explanation="Superposition requires two ingredients: (1) sparsity (small p so co-activation p² is low), and (2) an elementwise nonlinearity like ReLU with negative bias b < 0 to clip positive interference noise from adjacent polygon neighbors (cos 72° = +0.309 in a 5-feature pentagon). Without ReLU, WᵀW collapses to rank-2 PCA regardless of sparsity."
            />
          ),
          notes: (
            <>
              <p>
                Before choosing an option, ask yourself two questions: how does the model prevent two rarely
                co-occurring vectors from corrupting each other when <MathFormula tex="\cos 72^\circ > 0" />, and what
                happens to a rank-2 matrix if you remove every nonlinearity?
              </p>
            </>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* 14.1.2 Sparse Autoencoders & Transcoders                       */
    /* ============================================================== */
    {
      id: 'dl-14-sae-and-transcoders',
      number: '14.1.2',
      title: 'Sparse Autoencoders (ReLU, Gated, TopK, JumpReLU) & Transcoders',
      depth: 'internals',
      summary:
        'Overcomplete sparse dictionary learning to disentangle superposed residual activations, exact formulations of ReLU+L₁, Gated, TopK, and JumpReLU (STE) SAEs, shrinkage bias and dead latents, the reconstruction-vs.-L₀ Pareto frontier, Transcoders & Cross-Layer Transcoders (CLTs), and SuperpositionSaeLab.',
      prerequisites: ['Section 14.1.1 (Superposition Geometry)'],
      terms: [
        'Sparse Autoencoder (SAE)',
        'Overcomplete Dictionary',
        'Shrinkage Bias',
        'TopK SAE',
        'JumpReLU SAE',
        'Gated SAE',
        'Dead Latents',
        'Transcoder',
        'Cross-Layer Transcoder (CLT)',
      ],
      slides: [
        {
          id: 'sae-dictionary-learning-intuition',
          title: 'Resolving Polysemanticity via Overcomplete Dictionary Learning',
          subtitle: 'Stage 1 · Inverting superposition x ≈ W_dec z with M ≫ d and L₀(z) ≪ M',
          tag: 'Concept · Dictionary Learning',
          fragments: 1,
          takeaway:
            'An SAE expands a d-dimensional activation into an overcomplete latent space z ∈ ℝ^M (M ≫ d) with an L₀-sparse activation gate so each active column of W_dec recovers one monosemantic feature.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SaeVsTranscoderSvg />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                <strong>Definitions &amp; shapes:</strong> A <strong>Sparse Autoencoder (SAE)</strong> maps activation{' '}
                <MathFormula tex="x \in \mathbb{R}^d" /> via <MathFormula tex="W_{\text{enc}} \in \mathbb{R}^{M \times d}" />{' '}
                into sparse latents <MathFormula tex="z \in \mathbb{R}^M" /> (<strong>expansion factor</strong>{' '}
                <MathFormula tex="M/d \in [8, 256]" />) and reconstructs via{' '}
                <MathFormula tex="W_{\text{dec}} \in \mathbb{R}^{d \times M}" />. <strong>L₀ sparsity</strong>{' '}
                <MathFormula tex="\|z\|_0 = \#\{j : z_j \ne 0\}" /> counts active latents (discrete);{' '}
                <strong>L₁ sparsity</strong> <MathFormula tex="\|z\|_1 = \sum_j |z_j|" /> sums magnitudes as a
                differentiable surrogate.
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Hand-Traceable Unpacking of 3 Features Packed in ℝ²
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Suppose the model packed <MathFormula tex="M = 3" /> concepts at <MathFormula tex="120^\circ" />:{' '}
                    <MathFormula tex="w_1 = [1, 0]^\top" />,{' '}
                    <MathFormula tex="w_2 = [-0.5, 0.866]^\top" />,{' '}
                    <MathFormula tex="w_3 = [-0.5, -0.866]^\top" />. When concept 2 fires with amplitude{' '}
                    <MathFormula tex="2.0" />, the residual vector is{' '}
                    <MathFormula tex="x = [-1.0, 1.732]^\top" />. An SAE with unit-norm decoder columns{' '}
                    <MathFormula tex="W_{\text{dec}} = [w_1, w_2, w_3]" />, encoder{' '}
                    <MathFormula tex="W_{\text{enc}} = W_{\text{dec}}^\top" />, and bias{' '}
                    <MathFormula tex="b_{\text{enc}} = -0.2" /> computes pre-activations{' '}
                    <MathFormula tex="[-1.2, +1.8, -1.2]^\top \xrightarrow{\mathrm{ReLU}} [0, 1.8, 0]^\top" />, isolating
                    exclusively latent <MathFormula tex="z_2" /> (notice how negative bias already shrank{' '}
                    <MathFormula tex="2.0 \to 1.8" />!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of the diagram carefully. In <strong>Panel A</strong>, a{' '}
                <strong>Sparse Autoencoder (SAE)</strong> takes a single layer’s activation{' '}
                <MathFormula tex="x \in \mathbb{R}^d" /> and tries to reconstruct that exact same vector through an
                overcomplete bottleneck <MathFormula tex="z \in \mathbb{R}^M" /> with expansion factor{' '}
                <MathFormula tex="M/d \gg 1" />. Why doesn’t PCA work? Because PCA is limited to at most{' '}
                <MathFormula tex="d" /> orthogonal axes, whereas superposition packs far more than <MathFormula tex="d" />{' '}
                non-orthogonal directions.
              </p>
              <p>
                Trace the hand-worked example below: when concept 2 fires with strength <MathFormula tex="2.0" />,
                multiplying by <MathFormula tex="W_{\text{dec}}^\top" /> produces <MathFormula tex="[-1, +2, -1]" />,
                and adding <MathFormula tex="b_{\text{enc}} = -0.2" /> followed by <MathFormula tex="\mathrm{ReLU}" />{' '}
                silences both distractor latents while shrinking <MathFormula tex="2.0" /> to <MathFormula tex="1.8" />.
                <strong>Panel B</strong> previews why <strong>Transcoders</strong> go a step further: by mapping{' '}
                <MathFormula tex="x_{\text{pre}} \mapsto \widehat{\mathrm{MLP}}(x)" />, they replace a dense nonlinear
                MLP with input-invariant feature-to-feature weights.
              </p>
            </>
          ),
          references: [
            {
              label: 'Towards Monosemanticity: Decomposing Language Models With Dictionary Learning',
              authors: 'Bricken, Templeton, Batson, Chen, Jermyn, Conerly, Turner, Anil, Denison, Askell, Lasenby, Wu, Kravec, Schiefer, Maxwell, Joseph, Hatfield-Dodds, Tamkin, Nguyen, McLean, Burke, Hume, Carter, Henighan & Olah',
              venue: 'Transformer Circuits Thread (Anthropic)',
              year: 2023,
            },
            {
              label: 'Sparse Autoencoders Find Highly Interpretable Features in Language Models',
              authors: 'Cunningham, Ewart, Riggs, Huben & Sharkey',
              venue: 'ICLR (arXiv:2309.08600)',
              year: 2024,
            },
          ],
        },
        {
          id: 'sae-architectures-relu-topk-jumprelu',
          title: 'SAE Formulations: ReLU + L₁, Gated, TopK & JumpReLU (STE)',
          subtitle: 'Stage 2/3 · Exact encoder gates, loss functions, and eliminating L₁ amplitude shrinkage',
          tag: 'Internals · SAE Architectures',
          fragments: 1,
          takeaway:
            'ReLU+L₁ couples sparsity and magnitude, shrinking true features; Gated, TopK, and JumpReLU decouple gating from amplitude estimation—and JumpReLU optimizes discrete L₀ directly via Straight-Through Estimators (STE).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="PyTorch Forward Pass: ReLU+L₁ vs. TopK vs. JumpReLU SAEs"
                filename="sae_variants.py"
                language="python"
                code={SAE_VARIANTS_CODE}
                steps={[
                  {
                    title: 'Centered residual input, shapes & unit-norm decoder',
                    lines: [43, 45, 50, 51, 52, 64, 65],
                    explanation:
                      'W_enc has shape (M, d) and W_dec has shape (d, M). Subtracting b_dec centers x; normalizing W_dec columns via F.normalize(..., dim=0) locks ||d_j||₂ = 1 so the encoder cannot cheat L₁ by shrinking z and inflating W_dec. (Note: F.mse_loss averages over d_model; production code often sums over d_model per token.)',
                  },
                  {
                    title: 'Classic ReLU + L₁ (Shrinkage Bias)',
                    lines: [53, 54, 55],
                    explanation:
                      'Penalty l1_coeff·‖z‖₁ encourages sparsity L₀, but causes shrinkage—systematically underestimating active feature amplitudes z_i downward by ≈ λ/2, forcing under-reconstructed norms.',
                  },
                  {
                    title: 'TopK SAE (Gao et al., 2024)',
                    lines: [56, 57, 58, 59],
                    explanation:
                      'Keeps only the top k positive pre-activations with zero L₁ penalty on survivors—eliminating shrinkage bias and capping sparsity at L₀ ≤ k (exact k whenever ≥ k pre-activations are positive).',
                  },
                  {
                    title: 'Straight-Through Estimator (STE) Autograd Kernels',
                    lines: [5, 6, 8, 13, 17, 19, 20, 22, 27, 31, 33, 34],
                    explanation:
                      'A Straight-Through Estimator (STE) replaces a zero/undefined discrete derivative during backprop with a smooth surrogate. Here rect_kernel (bandwidth ε) lets StepSTE and JumpReLUSTE send non-zero gradients to threshold θ while leaving active z > θ free of shrinkage.',
                  },
                  {
                    title: 'JumpReLU Forward Pass (Rajamanoharan et al., 2024b)',
                    lines: [47, 60, 61, 62, 63],
                    explanation:
                      'Learnable per-latent thresholds θ = exp(log_θ) ∈ ℝ^M gate features via z · H(z − θ) while StepSTE directly penalizes expected L₀ count with l0_coeff.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Derivation
                  title="Gated SAE & JumpReLU STE Gradients"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Gated SAE: separate gate vs. magnitude (Rajamanoharan et al., 2024a)',
                      tex: String.raw`f_{\text{gate}}(x) = \mathbf{1}\!\left(\pi_{\text{gate}}(x) > 0\right) \odot \mathrm{ReLU}\!\left(W_{\text{mag}}(x - b_{\text{dec}}) + b_{\text{mag}}\right)`,
                      note: 'Where π_gate(x) = W_gate(x − b_dec) + b_gate decides which latents fire; L₁ is applied only to π_gate, leaving W_mag free of shrinkage.',
                    },
                    {
                      label: 'JumpReLU discontinuous activation',
                      tex: String.raw`\mathrm{JumpReLU}_\theta(z) = z \cdot H(z - \theta), \quad H(u) = \mathbf{1}_{u > 0}`,
                      note: 'H(u) is the Heaviside step function: true magnitudes z > θ pass unmodified; sub-threshold interference noise z ≤ θ snaps cleanly to 0.',
                    },
                    {
                      label: 'Smoothed Straight-Through Estimator (STE) for θ',
                      tex: String.raw`\frac{\partial \widehat{\mathrm{JumpReLU}}_\theta(z)}{\partial \theta} := -\frac{\theta}{\varepsilon} K\!\left(\frac{z - \theta}{\varepsilon}\right), \quad \frac{\partial \widehat{H}(z - \theta)}{\partial \theta} := -\frac{1}{\varepsilon} K\!\left(\frac{z - \theta}{\varepsilon}\right)`,
                      note: 'Using a rectangle or Epanechnikov kernel K of bandwidth ε lets SGD jointly optimize exact L₀ sparsity and MSE.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the five highlighted regions of <code>sae_variants.py</code> to see how modern SAEs defeat{' '}
                <MathFormula tex="L_1" /> shrinkage. First, line 50 normalizes every column of{' '}
                <MathFormula tex="W_{\text{dec}}" /> to unit norm—without that constraint, a ReLU+<MathFormula tex="L_1" />{' '}
                SAE trivially cheats by shrinking <MathFormula tex="z" /> toward zero and scaling{' '}
                <MathFormula tex="W_{\text{dec}}" /> up! Second, compare the three branches inside{' '}
                <code>forward()</code>: <code>relu_l1</code> applies one penalty to both turning latents off and
                shrinking active ones, whereas <code>topk</code> drops the <MathFormula tex="L_1" /> term entirely and
                simply keeps the top <MathFormula tex="k" /> survivors.
              </p>
              <p>
                Next, inspect <code>StepSTE</code> and <code>JumpReLUSTE</code>: because a hard threshold{' '}
                <MathFormula tex="H(z - \theta)" /> has zero derivative almost everywhere, we substitute a thin
                boxcar kernel of width <MathFormula tex="\varepsilon" /> strictly during the backward pass to teach{' '}
                <MathFormula tex="\theta = \exp(\log \theta)" /> where to sit. The derivation below confirms why{' '}
                <strong>Gated SAEs</strong> achieve the same decoupling using two encoder branches, while{' '}
                <strong>JumpReLU</strong> does it with just one threshold vector per latent.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling and Evaluating Sparse Autoencoders',
              authors: 'Gao, Dupré la Tour, Tillman, Goh, Troll, Radford, Sutskever, Leike & Wu',
              venue: 'arXiv:2406.04093 (OpenAI)',
              year: 2024,
            },
            {
              label: 'Improving Dictionary Learning with Gated Sparse Autoencoders',
              authors: 'Rajamanoharan, Conmy, Smith, Lieberum, Varma, Kramár, Shah & Nanda',
              venue: 'arXiv:2404.16014 (Google DeepMind)',
              year: 2024,
            },
            {
              label: 'Jumping Ahead: Improving Reconstruction Fidelity with JumpReLU Sparse Autoencoders',
              authors: 'Rajamanoharan, Lieberum, Sonnerat, Conmy, Varma, Kramár & Nanda',
              venue: 'arXiv:2407.14435 (Google DeepMind)',
              year: 2024,
            },
          ],
        },
        {
          id: 'dead-features-shrinkage-pareto',
          title: 'Dead Latents, Feature Splitting & the Reconstruction-vs.-L₀ Pareto',
          subtitle: 'Stage 4 · Production failure modes when scaling dictionary width M from 16K to 16M',
          tag: 'Trade-Off · Failure Forensics',
          fragments: 1,
          takeaway:
            'High sparsity kills inactive latents (dead features) unless rescued by AuxK losses or ghost gradients; meanwhile, widening M triggers feature splitting and absorption, trading off MSE/CE-recovered vs. L₀.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Typical Pareto Snapshot at Matched L₀ ≈ 32 (Gemma-2 / GPT-4 Scale Qualitative Profile)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'ReLU + L₁ (Baseline)',
                    sublabel: 'Shrinkage bias degrades CE loss',
                    value: 79,
                    displayValue: '79% CE recovered · 18% dead',
                    tone: 'danger',
                  },
                  {
                    label: 'Gated SAE',
                    sublabel: 'Decoupled gate + 2× enc params',
                    value: 87,
                    displayValue: '87% CE recovered · 7% dead',
                    tone: 'warn',
                  },
                  {
                    label: 'TopK + AuxK (k=32)',
                    sublabel: 'Zero shrinkage + dead-latent AuxK',
                    value: 92,
                    displayValue: '92% CE recovered · <2% dead',
                    tone: 'accent',
                  },
                  {
                    label: 'JumpReLU (Gemma Scope)',
                    sublabel: 'Variable L₀ + STE threshold',
                    value: 93,
                    displayValue: '93% CE recovered · <3% dead',
                    tone: 'ok',
                  },
                ]}
                footnote="CE (cross-entropy loss) recovered = 1 − (CE_patched − CE_clean) / (CE_zero − CE_clean) when substituting SAE reconstruction into the model. Dead latents never fire across batches."
              />
              <Fragment index={1}>
                <StateTrace
                  title="SAE Scaling Pathologies & Diagnostics"
                  columns={['Pathology', 'Root Mechanism', 'Mitigation']}
                  steps={[
                    {
                      label: 'Dead Latents',
                      status: 'fault',
                      summary: 'Latents whose pre-activation stays ≤ 0 (or ≤ θ) on all batches receive ∂L/∂W_enc,i = 0 permanently.',
                      state: {
                        'Symptom': 'Up to 50–90% of 16M latents never fire in ReLU/TopK',
                        'Root Cause': 'Zero ReLU/TopK gradient outside active set',
                        'Fix': 'AuxK loss (auxiliary loss reconstructing residual e = x − x̂ using top-k_aux dead latents)',
                      },
                    },
                    {
                      label: 'Shrinkage Bias',
                      status: 'fault',
                      summary: 'L₁ penalty forces encoder outputs z_i < z_true, hurting downstream logit fidelity.',
                      state: {
                        'Symptom': 'Normalized MSE looks OK via rescaled W_dec, but CE loss degrades',
                        'Root Cause': 'L₁ pulls amplitudes toward zero on every step',
                        'Fix': 'TopK, JumpReLU, or Gated SAE (decouple detection from magnitude)',
                      },
                    },
                    {
                      label: 'Feature Splitting',
                      status: 'normal',
                      summary: 'Feature splitting breaks one broad latent ("math") into finer ones ("calculus", "algebra", "proofs") as M grows.',
                      state: {
                        'Symptom': 'Latents become hyper-specific as M grows 8× → 128×',
                        'Root Cause': 'Finer polytope tiling reduces average reconstruction error',
                        'Fix': 'Evaluate across multiple dictionary widths; track hierarchy',
                      },
                    },
                    {
                      label: 'Feature Absorption',
                      status: 'fault',
                      summary: 'A narrow child feature ("word starts with S") absorbs firing on "Short" so the parent latent turns OFF.',
                      state: {
                        'Symptom': 'False negatives on parent concept latents (Chanin et al., 2024)',
                        'Root Cause': 'Sparsity L₀/L₁ prefers firing 1 specific atom instead of 2 (parent + child)',
                        'Fix': 'Matryoshka SAEs (nested prefix reconstruction losses)',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the four bars of the chart at a matched average budget of{' '}
                <MathFormula tex="L_0 \approx 32" /> active latents per token. Rather than trusting raw MSE alone,
                engineers splice the SAE’s output <MathFormula tex="\hat{x}" /> back into the Transformer and measure{' '}
                <strong>cross-entropy (CE) recovered</strong>: moving from ReLU+<MathFormula tex="L_1" /> (79%) to
                TopK+<MathFormula tex="\text{AuxK}" /> (92%) or JumpReLU (93%) cuts the reconstruction damage roughly in
                half while pushing dead latents below 3%.
              </p>
              <p>
                Step through the four rows of the table below to connect each metric to its root cause.{' '}
                <strong>Dead latents</strong> happen when a neuron stops firing and loses all gradient;{' '}
                <MathFormula tex="\text{AuxK}" /> rescues them by forcing the top-<MathFormula tex="k_{\text{aux}}" />{' '}
                inactive latents to predict the leftover residual error <MathFormula tex="e = x - \hat{x}" />.{' '}
                <strong>Feature splitting</strong> is normal hierarchy as <MathFormula tex="M" /> widens, whereas{' '}
                <strong>feature absorption</strong> is a real blind spot—sparsity rewards folding a parent property into
                a narrow child atom so only 1 latent fires instead of 2.
              </p>
            </>
          ),
          references: [
            {
              label: 'A is for Absorption: Studying Feature Splitting and Absorption in Sparse Autoencoders',
              authors: 'Chanin, Wilken-Smith, Dulka, Bhatnagar & Bloom',
              venue: 'arXiv:2409.14507',
              year: 2024,
            },
          ],
        },
        {
          id: 'transcoders-clts-sota',
          title: 'Frontier Scale & Transcoders: 16M Latents, Gemma Scope & CLTs (2024–2026)',
          subtitle: 'Stage 5 · Moving from static activation snapshots to input-invariant Cross-Layer Transcoder circuits',
          tag: 'SOTA · 2024–2026 Dictionary Scale',
          fragments: 1,
          takeaway:
            '2024–2026 scaled SAEs to 16M+ latents on Claude 3 Sonnet, GPT-4, and Gemma 2, while Transcoders and Cross-Layer Transcoders (CLTs) replace opaque MLPs with sparse linear-to-linear feature wiring.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Frontier Open &amp; Closed SAE Suites (2024–2025)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Scaling Monosemanticity (Anthropic, 2024):</strong> 1M, 4M, and 34M-latent SAEs on{' '}
                      <em>Claude 3 Sonnet</em> uncovering multilingual, safety, and concrete entities (e.g., Golden Gate
                      Bridge).
                    </li>
                    <li>
                      <strong>TopK 16M-Latent SAEs (OpenAI, 2024):</strong> Trained up to <MathFormula tex="16\text{M}" />{' '}
                      latents on <em>GPT-4</em> residual streams, establishing power-law scaling laws in{' '}
                      <MathFormula tex="M" /> and compute <MathFormula tex="C" />.
                    </li>
                    <li>
                      <strong>Gemma Scope (Google DeepMind, 2024):</strong> Open JumpReLU SAE suite across every layer &amp;
                      sublayer of Gemma 2 (2B/9B/27B) at multiple <MathFormula tex="L_0" /> budgets.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why Transcoders &amp; CLTs Beat Single-Layer SAEs for Circuits
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Transcoder (Dunefsky et al., 2024):</strong> Maps{' '}
                      <MathFormula tex="x_{\ell}^{\text{pre}} \mapsto \widehat{\mathrm{MLP}}_\ell(x_{\ell}^{\text{pre}})" />.
                      Once attention patterns are frozen, downstream feature <MathFormula tex="v" /> reads upstream
                      feature <MathFormula tex="u" /> via fixed scalar weight{' '}
                      <MathFormula tex="W_{\text{enc}}[v]^\top W_{\text{dec}}[u]" />!
                    </li>
                    <li>
                      <strong>Cross-Layer Transcoder (CLT, Lindsey et al., 2025):</strong> A single sparse feature{' '}
                      <MathFormula tex="f_i^{(\ell)}" /> read at layer <MathFormula tex="\ell" /> writes simultaneously
                      to all later layers <MathFormula tex="\ell' \ge \ell" />, collapsing redundant cross-layer
                      copies into one interpretable graph node.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Scaling Law Invariant (Gao et al., 2024)">
                  Reconstruction MSE drops smoothly as a power law in dictionary size <MathFormula tex="M" /> and training
                  compute when dead latents are controlled via <MathFormula tex="\text{AuxK}" />, yet even at{' '}
                  <MathFormula tex="16\text{M}" /> latents a non-trivial residual error (<MathFormula tex="\approx 5\text{–}10\%" />{' '}
                  of CE variance, called <em>dark matter</em>—unexplained activation variance outside the sparse dictionary)
                  remains uncaptured.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The two side-by-side panels contrast the two major scaling breakthroughs from 2024–2025. On the left,
                Anthropic, OpenAI, and DeepMind pushed single-layer SAEs up to <MathFormula tex="16\text{M}–34\text{M}" />{' '}
                latents, proving that feature quality scales smoothly when dead latents are kept alive. Yet as the
                callout warns, a 5–10% slice of unexplained residual error—nicknamed <em>dark matter</em>—persists even
                at frontier scale.
              </p>
              <p>
                On the right, notice why circuit discovery pivoted to <strong>Transcoders</strong> and{' '}
                <strong>Cross-Layer Transcoders (CLTs)</strong>. Because a single-layer SAE sits at one point in the
                residual stream, the dense SwiGLU MLP between two layers breaks direct feature-to-feature math. A
                Transcoder replaces the MLP itself with <MathFormula tex="x_{\ell}^{\text{pre}} \mapsto \widehat{\mathrm{MLP}}_\ell" />,
                making the edge weight <MathFormula tex="W_{\text{enc}}[v]^\top W_{\text{dec}}[u]" /> constant for a
                fixed attention pattern. CLTs go one step further: one feature encoded at layer{' '}
                <MathFormula tex="\ell" /> can write to all later layers <MathFormula tex="\ell' \ge \ell" />, avoiding
                redundant duplicate nodes across depth.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet',
              authors: 'Templeton, Conerly, Marcus, Lindsey, Bricken, Chen, Pearce, Citro, Ameisen, Jones, Cunningham, Turner, McDougall, MacDiarmid, Freeman, Sumers, Rees, Batson, Jermyn, Carter, Olah & Henighan',
              venue: 'Transformer Circuits Thread (Anthropic)',
              year: 2024,
            },
            {
              label: 'Gemma Scope: Open Sparse Autoencoders Everywhere All At Once on Gemma 2',
              authors: 'Lieberum, Rajamanoharan, Conmy, Smith, Sonnerat, Varma, Kramár, Dragan, Shah & Nanda',
              venue: 'arXiv:2408.05147',
              year: 2024,
            },
            {
              label: 'Transcoders Find Interpretable LLM Feature Circuits',
              authors: 'Dunefsky, Chlenski & Nanda',
              venue: 'NeurIPS (arXiv:2406.11944)',
              year: 2024,
            },
            {
              label: 'Circuit Tracing: Revealing Computational Graphs in Language Models',
              authors: 'Lindsey, Gurnee, Ameisen, Chen, Pearce, Turner, Citro, Abrahams, Carter, Hosmer, Marcus, Sklar, Templeton, Bricken, McDougall, Cunningham, Henighan, Jermyn, Jones, Persic, Qi, Thompson, Zimmerman, Rivoire, Conerly, Olah & Batson',
              venue: 'Transformer Circuits Thread (Anthropic)',
              year: 2025,
            },
          ],
        },
        {
          id: 'sae-production-lab',
          title: 'Interactive Simulator: Superposition, SAE Pareto, Patching & Merging',
          subtitle: 'Stage 6 · Hands-on numerical exploration across all four core mechanisms of Chapter 14',
          tag: 'Interactive Lab · SuperpositionSaeLab',
          fragments: 0,
          takeaway:
            'Test how density p triggers superposition polygons, why TopK/JumpReLU beat ReLU+L₁ on the MSE–L₀ frontier, how patching isolates IOI mediators, and how TIES/DARE prevent destructive merge cancellation.',
          visual: <SuperpositionSaeLab />,
          notes: (
            <>
              <p>
                Use this interactive lab to test every core mechanism in Chapter 14 hands-on—make your prediction first
                before clicking <em>Next</em> through the four steps of each preset. In{' '}
                <strong>Preset 1 (Superposition Packing)</strong>, keep <MathFormula tex="M = 5" /> and drag density{' '}
                <MathFormula tex="p" /> slowly from <MathFormula tex="0.70" /> down to <MathFormula tex="0.10" />:
                watch the learned vectors snap abruptly from 2 orthogonal axes into a 5-way pentagon as average bias{' '}
                <MathFormula tex="b" /> turns negative.
              </p>
              <p>
                In <strong>Preset 2 (SAE Pareto)</strong>, switch between ReLU+<MathFormula tex="L_1" />, TopK, and
                JumpReLU at matched <MathFormula tex="L_0 \approx 3" /> and watch the magnitude-retention readout show
                shrinkage directly. Then explore <strong>Preset 3 (Patching &amp; CAA)</strong> to see how{' '}
                <MathFormula tex="\alpha > 1.8" /> inflates the residual norm ratio and spikes KL divergence, and{' '}
                <strong>Preset 4 (Model Merging)</strong> to compare naive averaging against TIES and DARE under sign
                conflicts.
              </p>
            </>
          ),
        },
        {
          id: 'check-sae-variants',
          title: 'Diagnostic Check: SAE Shrinkage, Dead Latents & Transcoders',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 14.1.2',
          fragments: 0,
          takeaway:
            'TopK and JumpReLU eliminate L₁ shrinkage bias; Transcoders approximate MLP(x_pre) rather than identity(x) to yield input-invariant circuit weights.',
          visual: (
            <CheckQuestion
              scenario="Your team trains a standard ReLU + L₁ SAE (M = 65,536) on layer-16 residual streams. Normalized MSE looks reasonable after tuning decoder norms, but patching the SAE reconstruction back into the LLM degrades downstream cross-entropy loss by +0.35 nats, and 45% of latents never fire."
              prompt="Which diagnosis and architectural upgrade directly resolves BOTH the active amplitude under-estimation and dead-latent collapse?"
              options={[
                {
                  id: 'a',
                  label: 'Increase λ by 5× on the L₁ penalty while removing decoder column norm constraints',
                  detail: 'Raising λ worsens amplitude shrinkage and kills even more latents; removing decoder norm constraints lets W_dec blow up while z shrinks to 0.',
                },
                {
                  id: 'b',
                  label: 'Replace the overcomplete SAE dictionary with rank-k PCA over the residual stream',
                  detail: 'PCA cannot recover M ≫ d superposed features and drops the vast majority of variance in a 4096-D residual stream.',
                },
                {
                  id: 'c',
                  label: 'Switch to TopK + AuxK (or JumpReLU STE) so active norms escape L₁ shrinkage bias',
                  detail: 'Correct: TopK / JumpReLU decouples sparsity gating from amplitude shrinkage so active magnitudes are unpenalized by L₁, while AuxK revives dead latents using gradient from reconstruction residuals e = x − x̂.',
                },
                {
                  id: 'd',
                  label: 'Replace the ReLU encoder with a dense linear projection without sparsity gating',
                  detail: 'A dense linear autoencoder simply recovers the top-d subspace (or identity if M ≥ d) and loses all monosemantic decomposition.',
                },
              ]}
              correctId="c"
              explanation="L₁ sparsity continuously pulls active latent magnitudes z_i toward zero (shrinkage bias), forcing downstream layers to receive attenuated feature vectors that hurt cross-entropy. TopK (with AuxK to revive dead latents) and JumpReLU (with STE threshold optimization) remove the shrinkage penalty on surviving active features, shifting the entire MSE/CE-vs-L₀ Pareto frontier."
            />
          ),
          notes: (
            <>
              <p>
                Read the two symptoms together—degraded cross-entropy despite tuned decoder norms, plus 45% inactive
                latents—and ask which single change decouples sparsity gating from amplitude shrinkage while reviving
                zero-gradient neurons.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
