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

const AFFINE_COUPLING_CODE = `class AffineCouplingLayer(nn.Module):
    """RealNVP bipartite affine coupling: exact O(D) Jacobian determinant."""
    def __init__(self, dim: int, hidden: int = 256, scale_clamp: float = 2.0):
        super().__init__()
        self.d_a = dim // 2                       # split: x = (x_a, x_b)
        self.scale_clamp = scale_clamp            # prevents exp(s) overflow!
        self.net = nn.Sequential(
            nn.Linear(self.d_a, hidden), nn.SiLU(),
            nn.Linear(hidden, hidden), nn.SiLU(),
            nn.Linear(hidden, 2 * (dim - self.d_a)),  # outputs (s, t)
        )
        nn.init.zeros_(self.net[-1].weight)       # init near identity bijection
        nn.init.zeros_(self.net[-1].bias)

    def forward(self, x: Tensor) -> tuple[Tensor, Tensor]:
        x_a, x_b = x.split([self.d_a, x.shape[-1] - self.d_a], dim=-1)
        raw_s, t = self.net(x_a).chunk(2, dim=-1)
        s = self.scale_clamp * torch.tanh(raw_s)  # bounded log-scale in [-2, 2]
        y_b = x_b * torch.exp(s) + t              # elementwise affine on x_b
        log_det = s.sum(dim=-1)                   # log |det J| = sum(s), shape (B,)
        return torch.cat([x_a, y_b], dim=-1), log_det

    def inverse(self, y: Tensor) -> tuple[Tensor, Tensor]:
        y_a, y_b = y.split([self.d_a, y.shape[-1] - self.d_a], dim=-1)
        raw_s, t = self.net(y_a).chunk(2, dim=-1) # y_a == x_a: NO net inversion!
        s = self.scale_clamp * torch.tanh(raw_s)
        x_b = (y_b - t) * torch.exp(-s)
        return torch.cat([y_a, x_b], dim=-1), -s.sum(dim=-1)`;

const VAE_ELBO_CODE = `def vae_elbo_loss(x: Tensor, encoder, decoder, beta: float = 1.0,
                  free_bits: float = 0.0, recon_sigma: float = 1.0):
    # 1. Amortized encoder predicts q_phi(z|x) = N(mu, diag(exp(logvar)))
    mu, logvar = encoder(x)                        # shapes: (B, d_z)
    logvar = logvar.clamp(min=-10.0, max=6.0)      # guard exp() under/overflow

    # 2. Reparameterization trick: pathwise gradient flows through mu, logvar
    std = torch.exp(0.5 * logvar)
    eps = torch.randn_like(std)                    # eps ~ N(0, I), detached noise
    z = mu + std * eps                             # differentiable in (mu, std)!

    # 3. Gaussian likelihood decoder p_theta(x|z) = N(x_hat, recon_sigma^2 * I)
    x_hat = decoder(z)                             # shape: (B, ...)
    nll_recon = 0.5 * ((x - x_hat) ** 2 / (recon_sigma ** 2)).flatten(1).sum(-1)

    # 4. Exact closed-form Gaussian KL: D_KL(q_phi(z|x) || N(0, I))
    kl_per_dim = -0.5 * (1.0 + logvar - mu.pow(2) - logvar.exp())  # (B, d_z)
    if free_bits > 0.0:                            # prevent posterior collapse
        kl_per_dim = torch.clamp(kl_per_dim, min=free_bits)
    kl = kl_per_dim.sum(dim=-1)                    # (B,)

    # Minimize negative beta-ELBO = Distortion + beta * Rate
    return (nll_recon + beta * kl).mean(), nll_recon.mean(), kl.mean()`;

const VQ_VS_FSQ_CODE = `def vq_quantize_ste(z_e: Tensor, codebook: Tensor, beta: float = 0.25):
    # z_e: (B, N, D), codebook: (K, D) — explicit learned embedding table
    dists = torch.cdist(z_e, codebook)             # (B, N, K) nearest-neighbor search
    idx = dists.argmin(dim=-1)                     # (B, N) discrete token IDs
    z_q = F.embedding(idx, codebook)               # (B, N, D)

    codebook_loss = (z_q - z_e.detach()).pow(2).mean()   # move e_k -> sg[z_e]
    commit_loss   = (z_e - z_q.detach()).pow(2).mean()   # move z_e -> sg[e_k]
    z_st = z_e + (z_q - z_e).detach()              # straight-through estimator!
    return z_st, idx, codebook_loss + beta * commit_loss

def fsq_quantize_ste(z: Tensor, levels: tuple[int, ...] = (8, 5, 5, 5)):
    # z: (B, N, d) where d = len(levels) = 4 -> implicit K = 8*5*5*5 = 1000 codes!
    # ZERO learned codebook, ZERO commitment loss, ZERO dead-code resets!
    L = torch.tensor(levels, device=z.device, dtype=z.dtype)
    half_l = (L - 1) * (1.0 - 1e-3) / 2.0
    offset = torch.where((L % 2) == 0, 0.5, 0.0)
    z_bounded = torch.tanh(z + torch.atanh(offset / half_l)) * half_l - offset
    z_rounded = torch.round(z_bounded)             # snap each axis to fixed grid
    z_st = z_bounded + (z_rounded - z_bounded).detach()  # STE gradient copy
    return z_st / ((L // 2).clamp(min=1))          # normalized in [-1, 1]^d`;

function GenerativeTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three generative modeling paradigms: Normalizing Flows, Variational Autoencoders, and GANs"
    >
      {/* Flows */}
      <rect x="14" y="10" width="256" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="142" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        1. Normalizing Flows (Exact)
      </text>
      <rect x="30" y="46" width="66" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="63" y="65" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">z ~ N(0,I)</text>
      <line x1="96" y1="62" x2="174" y2="62" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="135" y="56" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">f_θ ⇄ f_θ⁻¹</text>
      <rect x="176" y="46" width="76" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="214" y="65" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">x ∈ ℝ<tspan baselineShift="super" fontSize="5.2">D</tspan></text>

      <rect x="28" y="92" width="228" height="82" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="110" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">Objective: Exact −log p_X(x)</text>
      <text x="40" y="128" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Constraint: dim(Z) = dim(X)</text>
      <text x="40" y="146" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">+ Exact NLL, 1-pass sampling</text>
      <text x="40" y="164" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">− Bijection / Jacobian cost</text>

      {/* VAEs */}
      <rect x="282" y="10" width="256" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        2. VAEs (Variational Bound)
      </text>
      <rect x="298" y="46" width="60" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="328" y="65" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">x</text>
      <line x1="358" y1="56" x2="386" y2="56" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="372" y="51" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--accent)">q_φ</text>
      <rect x="388" y="46" width="46" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="411" y="65" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--purple)">z≪D</text>
      <line x1="434" y1="62" x2="462" y2="62" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="448" y="56" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--accent)">p_θ</text>
      <rect x="464" y="46" width="58" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="493" y="65" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">x̂</text>

      <rect x="296" y="92" width="228" height="82" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="308" y="110" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">Objective: Maximize ELBO ≤ log p</text>
      <text x="308" y="128" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Constraint: Low-D latent z</text>
      <text x="308" y="146" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">+ Fast, stable, rich latents</text>
      <text x="308" y="164" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">− Posterior gap &amp; MSE blur</text>

      {/* GANs */}
      <rect x="550" y="10" width="256" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="678" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        3. GANs (Implicit Adversarial)
      </text>
      <rect x="566" y="46" width="52" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="592" y="65" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">z</text>
      <line x1="618" y1="62" x2="646" y2="62" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="632" y="56" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--purple)">G_θ</text>
      <rect x="648" y="46" width="56" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="676" y="65" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--warn)">x_fake</text>
      <line x1="704" y1="62" x2="730" y2="62" stroke="var(--danger)" strokeWidth="1.4" />
      <rect x="732" y="46" width="60" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="762" y="65" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">D_ψ(x)</text>

      <rect x="564" y="92" width="228" height="82" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="576" y="110" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">Objective: min_G max_D V(G,D)</text>
      <text x="576" y="128" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Density: No explicit log p(x)</text>
      <text x="576" y="146" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">+ Razor-sharp 1-step samples</text>
      <text x="576" y="164" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">− Mode collapse, saddle games</text>
    </svg>
  );
}

function CouplingJacobianSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="RealNVP bipartite affine coupling circuit and its lower block-triangular Jacobian determinant"
    >
      {/* Left: Coupling Layer Diagram */}
      <rect x="14" y="10" width="440" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        A. RealNVP Affine Coupling (x_A unchanged, x_B warped)
      </text>

      <rect x="30" y="54" width="68" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="64" y="74" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x_A (d)</text>

      <rect x="30" y="120" width="68" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="64" y="140" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">x_B (D−d)</text>

      {/* Straight pass for x_A */}
      <line x1="98" y1="71" x2="362" y2="71" stroke="var(--ok)" strokeWidth="2" />
      {/* Tap down into neural net */}
      <line x1="160" y1="71" x2="160" y2="96" stroke="var(--purple)" strokeWidth="1.6" />
      <rect x="122" y="96" width="128" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="186" y="113" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">MLP(x_A) → (s, t)</text>
      <line x1="250" y1="110" x2="292" y2="110" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="292" y1="110" x2="292" y2="124" stroke="var(--purple)" strokeWidth="1.5" />

      {/* Affine transform box */}
      <line x1="98" y1="137" x2="246" y2="137" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="246" y="122" width="94" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="293" y="142" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">⊙ exp(s) + t</text>
      <line x1="340" y1="137" x2="362" y2="137" stroke="var(--accent)" strokeWidth="1.8" />

      <rect x="364" y="54" width="74" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="401" y="74" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">y_A = x_A</text>

      <rect x="364" y="120" width="74" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="401" y="140" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">y_B</text>

      <text x="234" y="178" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Inverse: x_B = (y_B − t(y_A)) ⊙ exp(−s(y_A)) · Arbitrary non-invertible MLP allowed!
      </text>

      {/* Right: Block Triangular Jacobian */}
      <rect x="470" y="10" width="336" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="638" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        B. Lower Block-Triangular Jacobian J
      </text>

      {/* 2x2 Matrix blocks */}
      <rect x="520" y="50" width="110" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="575" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">I_d</text>
      <text x="575" y="87" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">∂y_A / ∂x_A</text>

      <rect x="640" y="50" width="110" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="695" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>
      <text x="695" y="87" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">∂y_A / ∂x_B</text>

      <rect x="520" y="106" width="110" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="575" y="128" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">∂y_B / ∂x_A</text>
      <text x="575" y="143" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">ignored in det!</text>

      <rect x="640" y="106" width="110" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="695" y="127" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">diag(exp s)</text>
      <text x="695" y="143" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">∂y_B / ∂x_B</text>

      <text x="638" y="178" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        log|det J| = Σ_j s_j(x_A)   ·   O(D) vs O(D³) dense!
      </text>
    </svg>
  );
}

function ReparameterizationSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between blocked gradient flow in naive sampling versus unobstructed pathwise gradient flow via reparameterization trick"
    >
      {/* Left: Naive blocked */}
      <rect x="14" y="10" width="388" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="208" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        A. Naive Sampling (Blocked Pathwise Gradient)
      </text>
      <rect x="34" y="64" width="66" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="67" y="85" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">φ = (μ,σ)</text>
      <line x1="100" y1="82" x2="156" y2="82" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="128" y="75" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">✗</text>

      <circle cx="192" cy="82" r="32" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="192" y="79" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">z ~ N</text>
      <text x="192" y="92" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--danger)">(μ, σ²)</text>

      <line x1="224" y1="82" x2="278" y2="82" stroke="var(--text-muted)" strokeWidth="1.6" />
      <rect x="280" y="64" width="98" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="329" y="85" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">L(θ, z)</text>

      <text x="208" y="138" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stochastic node depends on φ ⇒ ∂z/∂φ undefined!
      </text>
      <text x="208" y="156" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fallback: REINFORCE E[L · ∇log q] (high variance)
      </text>

      {/* Right: Reparameterized */}
      <rect x="418" y="10" width="388" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="612" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        B. Reparameterization Trick (Deterministic Path)
      </text>
      <rect x="438" y="54" width="66" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="471" y="74" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">φ = (μ,σ)</text>
      <line x1="504" y1="71" x2="554" y2="86" stroke="var(--ok)" strokeWidth="2.1" />

      <circle cx="471" cy="126" r="24" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="471" y="123" textAnchor="middle" fontSize="7.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">ε ~ N</text>
      <text x="471" y="135" textAnchor="middle" fontSize="6.8" fontFamily="var(--font-mono)" fill="var(--purple)">(0, I)</text>
      <line x1="495" y1="120" x2="554" y2="96" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="3 2" />

      <rect x="556" y="72" width="104" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="608" y="94" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">z = μ + σ⊙ε</text>

      <line x1="660" y1="91" x2="698" y2="91" stroke="var(--ok)" strokeWidth="2.1" />
      <rect x="700" y="73" width="88" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="744" y="94" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">L(θ, z)</text>

      <text x="612" y="158" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∇_μ z = I, ∇_σ z = diag(ε) ⇒ low-var pathwise backprop!
      </text>
    </svg>
  );
}

function VqVaeArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="VQ-VAE forward argmin quantization and backward straight-through estimator gradient bypass"
    >
      <rect x="14" y="10" width="792" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        VQ-VAE Forward Lookup vs. Backward Straight-Through Estimator (STE)
      </text>

      <rect x="30" y="64" width="90" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="75" y="83" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Encoder E(x)</text>
      <text x="75" y="98" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">(B, H, W, D)</text>

      <line x1="120" y1="86" x2="178" y2="86" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <rect x="180" y="64" width="96" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="228" y="83" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">z_e(x)</text>
      <text x="228" y="98" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">continuous</text>

      <line x1="276" y1="86" x2="328" y2="86" stroke="var(--warn)" strokeWidth="1.8" />
      <rect x="330" y="56" width="152" height="60" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="406" y="76" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">argmin_k ‖z_e − e_k‖₂</text>
      <text x="406" y="92" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Codebook E ∈ ℝ<tspan baselineShift="super" fontSize="5.2">K×D</tspan></text>
      <text x="406" y="106" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--danger)">∇ argmin = 0 (blocked!)</text>

      <line x1="482" y1="86" x2="534" y2="86" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <rect x="536" y="64" width="96" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="584" y="83" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">z<tspan baselineShift="sub" fontSize="5.6">q</tspan> = e<tspan baselineShift="sub" fontSize="5.6">k*</tspan></text>
      <text x="584" y="98" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">discrete tok</text>

      <line x1="632" y1="86" x2="676" y2="86" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <rect x="678" y="64" width="108" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="732" y="83" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Decoder D(z_q)</text>
      <text x="732" y="98" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">→ x̂, L_rec</text>

      {/* Backward STE bypass arrow */}
      <path d="M 584 114 L 584 140 L 228 140 L 228 114" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <rect x="314" y="129" width="184" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="406" y="143" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        STE: copy ∂L/∂z_q → ∂L/∂z_e
      </text>

      <text x="410" y="168" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Total Loss = L_rec + ‖sg[z_e] − e_k‖₂² (codebook) + β·‖z_e − sg[e_k]‖₂² (commitment, β ≈ 0.25)
      </text>
    </svg>
  );
}

export const normalizingFlowsAndVaesTopic: Topic = {
  id: 'dl-09-topic-flows-vaes',
  number: '9.1',
  title: 'Normalizing Flows, Variational Autoencoders & Discrete Tokenizers',
  summary:
    'Exact-likelihood invertible density warping via change-of-variables, RealNVP/Glow triangular affine coupling and Neural ODE CNFs, exact ELBO derivation and reparameterization variance reduction, posterior collapse and β-VAE rate-distortion trade-offs, discrete VQ-VAE vs. FSQ/LFQ/BSQ lookup-free tokenization, and 2024–2025 autoregressive flow frontiers (TarFlow, STARFlow, JetFormer).',
  status: 'ready',
  sections: [
    {
      id: 'dl-09-sec-flows',
      number: '9.1.1',
      title: 'Exact-Likelihood Normalizing Flows: Change-of-Variables & Coupling',
      depth: 'concept',
      summary:
        'First-principles density warping, the change-of-variables theorem, block-triangular affine coupling layers (RealNVP/Glow), and Continuous Normalizing Flows (Neural ODEs/FFJORD).',
      prerequisites: ['Multivariate calculus (Jacobians)', 'Maximum likelihood estimation'],
      terms: ['Normalizing Flow', 'Change-of-Variables', 'Diffeomorphism', 'Affine Coupling', 'RealNVP', 'Glow', 'Neural ODE', 'FFJORD', 'Hutchinson Trace'],
      slides: [
        {
          id: 'dl09-gen-taxonomy-intuition',
          title: 'The Generative Trilemma & 1D Density Warping Intuition',
          subtitle: 'Stage 1 · Comparing Flows, VAEs, and GANs + hand-traceable x = 2z + 1 mass conservation',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Every probability density transformation must rescale height by the inverse local volume stretch |dx/dz|⁻¹ so total probability mass remains strictly equal to 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GenerativeTaxonomySvg />
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                A <strong>normalizing flow</strong> warps a simple Gaussian noise vector <MathFormula tex="z" /> into data{' '}
                <MathFormula tex="x" /> through invertible layers using the <strong>change-of-variables formula</strong>{' '}
                (rescaling density height by local volume stretch <MathFormula tex="|\det J|^{-1}" />, where{' '}
                <MathFormula tex="J" /> is the <strong>Jacobian</strong> matrix of partial derivatives). A{' '}
                <strong>latent variable <MathFormula tex="z" /></strong> is an unobserved low-dimensional code; a{' '}
                <strong>VAE</strong> uses a neural encoder (<strong>variational posterior <MathFormula tex="q_\phi(z|x)" /></strong>)
                to maximize the <strong>ELBO</strong> (Evidence Lower Bound) on <MathFormula tex="\log p(x)" />. A{' '}
                <strong>GAN</strong> (Generative Adversarial Network) pits a generator <MathFormula tex="G_\theta" />{' '}
                against a classifier discriminator <MathFormula tex="D_\psi" />.
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Hand-Traceable 1D Example: Stretch x = f(z) = 2z + 1, z ~ N(0, 1)
                  </div>
                  <div className="kv-list mono" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span>Base density at z = 0:</span>
                      <span>p_Z(0) = 1 / √(2π) ≈ 0.3989</span>
                    </div>
                    <div className="kv-row">
                      <span>Inverse map &amp; slope at x = 1:</span>
                      <span>z = f⁻¹(1) = 0,  |dx/dz| = 2  ⇒  |dz/dx| = 0.5</span>
                    </div>
                    <div className="kv-row">
                      <span>Exact warped density p_X(1):</span>
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        p_Z(0) · |dz/dx| = 0.3989 × 0.5 = 0.1995 (matches N(1, 2²)!)
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Conservation of Probability Mass">
                  If you omit the Jacobian factor and simply evaluate <MathFormula tex="p_Z(f^{-1}(x))" />, stretching
                  space by <MathFormula tex="2\times" /> integrates to <MathFormula tex="2.0" /> instead of{' '}
                  <MathFormula tex="1.0" />. Normalizing Flows pay explicit <MathFormula tex="\log|\det J|" />{' '}
                  accounting at every layer so maximum likelihood (MLE) remains strictly calibrated.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the three panels in the SVG diagram above: every generative model begins with easy-to-sample
                noise <MathFormula tex="z \sim \mathcal{N}(0, I)" /> and tries to produce realistic data{' '}
                <MathFormula tex="x" />. <strong>Panel 1 (Normalizing Flows)</strong> keeps the map strictly
                invertible so it can compute exact log-likelihood, paying a Jacobian cost and locking{' '}
                <MathFormula tex="\dim(z) = \dim(x)" />. <strong>Panel 2 (VAEs)</strong> compresses{' '}
                <MathFormula tex="x" /> into a smaller hidden code <MathFormula tex="z \ll D" /> via an encoder{' '}
                <MathFormula tex="q_\phi" /> and decoder <MathFormula tex="p_\theta" />, trading exact likelihood for
                a tractable lower bound (ELBO). <strong>Panel 3 (GANs)</strong> drops explicit density altogether and
                learns purely by pitting generator <MathFormula tex="G_\theta" /> against discriminator{' '}
                <MathFormula tex="D_\psi" />.
              </p>
              <p>
                Now read the hand-traceable 1D box right below it. When we stretch space with{' '}
                <MathFormula tex="x = 2z + 1" />, the interval <MathFormula tex="z \in [-0.5, 0.5]" /> doubles in width
                to <MathFormula tex="x \in [0, 2]" />. Because total probability area{' '}
                <MathFormula tex="p_X(x)\,dx = p_Z(z)\,dz" /> must stay equal, the density height at{' '}
                <MathFormula tex="x = 1" /> must be cut in half from <MathFormula tex="0.3989" /> to{' '}
                <MathFormula tex="0.1995" /> — matching <MathFormula tex="\mathcal{N}(1, 2^2)" /> exactly.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-cov-theorem-derivation',
          title: 'Change-of-Variables Theorem & Invertibility Constraints',
          subtitle: 'Stage 2 · Exact pushforward density derivation, composition additivity & topological bottleneck',
          tag: 'Theory · Pushforward Measure',
          fragments: 1,
          takeaway:
            'Composing K diffeomorphisms turns exact log-likelihood into a sum of K log-determinants, but strictly locks latent dimension dim(Z) = dim(X) and preserves topology.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                A <strong>CNF (Continuous Normalizing Flow)</strong> replaces discrete layers with a smooth trajectory
                defined by a <strong>Neural ODE</strong> (<MathFormula tex="dz/dt = f_\theta(z,t)" />, a neural net
                giving velocity at time <MathFormula tex="t" />). <strong>FFJORD</strong> scales CNFs with the{' '}
                <strong>Hutchinson trace estimator</strong>, which estimates the Jacobian's diagonal sum (trace) using
                random probes <MathFormula tex="\epsilon^\top J \epsilon" /> in one{' '}
                <strong>vector-Jacobian product (VJP)</strong>. <strong>NFE</strong> (Number of Function Evaluations)
                counts how many times the ODE solver calls <MathFormula tex="f_\theta" />.
              </div>
              <Derivation
                title="Exact Change-of-Variables Theorem for K-Layer Normalizing Flows"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Infinitesimal Probability Mass Conservation',
                    tex: 'p_X(\\mathbf{x})\\,|\\mathrm{d}\\mathbf{x}| = p_Z(\\mathbf{z})\\,|\\mathrm{d}\\mathbf{z}| \\implies p_X(\\mathbf{x}) = p_Z\\!\\left(f_\\theta^{-1}(\\mathbf{x})\\right) \\left|\\det \\frac{\\partial f_\\theta^{-1}(\\mathbf{x})}{\\partial \\mathbf{x}}\\right|',
                    note: 'Requires f_θ: ℝ^D → ℝ^D to be a C¹ diffeomorphism — a smooth, one-to-one invertible map with a smooth inverse (no tearing, merging, or collapsing dimensions).',
                  },
                  {
                    label: 'Inverse Function Theorem Dual Form',
                    tex: '\\left|\\det J_{f_\\theta^{-1}}(\\mathbf{x})\\right| = \\left|\\det J_{f_\\theta}(\\mathbf{z})\\right|^{-1} \\implies \\log p_X(\\mathbf{x}) = \\log p_Z(\\mathbf{z}) - \\sum_{k=1}^{K} \\log\\left|\\det J_{f_k}(\\mathbf{z}_{k-1})\\right|',
                    note: 'Using det(AB) = det(A)det(B) and det(A⁻¹) = det(A)⁻¹, a stack of K layers z_0 → z_1 → … → z_K = x decomposes additively!',
                  },
                  {
                    label: 'Forward Training (MLE) vs. Reverse Sampling Cost',
                    tex: '\\mathcal{L}_{\\text{NLL}}(\\theta) = -\\mathbb{E}_{\\mathbf{x}\\sim p_{\\text{data}}}\\!\\left[\\log p_Z(g_\\theta(\\mathbf{x})) + \\sum_{k=1}^{K} \\log\\left|\\det J_{g_k}(\\mathbf{h}_{k-1})\\right|\\right]',
                    note: 'Here g_θ = f_θ⁻¹ maps data → Gaussian noise during MLE training; sampling runs f_θ(z) noise → data. Note the sign flip!',
                  },
                  {
                    label: 'Topological & Dimensional Bottleneck',
                    tex: '\\dim(\\mathbf{z}) = \\dim(\\mathbf{x}) = D, \\qquad \\text{dequantization: } \\tilde{\\mathbf{x}} = \\mathbf{x} + \\mathbf{u},\\; \\mathbf{u} \\sim \\mathrm{Unif}([0,1)^D)',
                    note: 'Discrete 8-bit pixels lie on a zero-volume lattice where continuous densities spike to +∞! Adding dequantization noise lets us measure BPD (bits per dimension = −log₂ p(x̃)/D) validly.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Naive Flows Struggle on Multimodal Data & Topology">
                  A continuous bijection cannot tear a single connected Gaussian ball into disconnected rings or
                  compress a <MathFormula tex="196{,}608" />-D image into a 512-D bottleneck. Pushing separate modes
                  apart forces extreme Jacobian spikes (infinite stretching across low-density bridges), causing
                  unstable <MathFormula tex="\log|\det J|" /> gradients without noise augmentation or latent spaces.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four derivation lines slowly, paying closest attention to the{' '}
                <strong>sign flip</strong> between steps 2 and 3. In step 2, <MathFormula tex="f_k" /> pushes noise
                forward into data, so the volume-correction term appears with a <strong>minus sign</strong>:{' '}
                <MathFormula tex="\log p_Z(z) - \sum \log|\det J_{f_k}|" />. In step 3, we run the inverse map{' '}
                <MathFormula tex="g_k = f_k^{-1}" /> from data back to Gaussian noise (the normalizing direction used
                during maximum-likelihood training), and because{' '}
                <MathFormula tex="|\det J_g| = |\det J_f|^{-1}" />, the same term now carries a{' '}
                <strong>plus sign</strong>.
              </p>
              <p>
                Notice step 4 explains why image papers report <strong>BPD (bits per dimension)</strong>:{' '}
                <MathFormula tex="\mathrm{BPD} = -\log_2 p_X(\tilde{x}) / D" />. Always add uniform (or variational)
                dequantization noise <MathFormula tex="u \sim \mathrm{Unif}([0,1)^D)" /> to integer pixels first;
                otherwise a continuous flow puts infinitely sharp spikes on integer grid values and prints bogus
                negative likelihood losses.
              </p>
            </>
          ),
          references: [
            {
              label: 'Density Estimation Using Real NVP',
              authors: 'Dinh, Sohl-Dickstein, Bengio',
              venue: 'ICLR',
              year: 2017,
            },
            {
              label: 'NICE: Non-linear Independent Components Estimation',
              authors: 'Dinh, Krueger, Bengio',
              venue: 'ICLR Workshop',
              year: 2015,
            },
          ],
        },
        {
          id: 'dl09-affine-coupling-glow',
          title: 'Triangular Affine Coupling: RealNVP, Glow & MAF/IAF',
          subtitle: 'Stage 3 · O(D) determinant trick, invertible 1×1 LU convs & exact PyTorch coupling layer',
          tag: 'Mechanism · Coupling Layers',
          fragments: 1,
          takeaway:
            'Bipartite affine coupling gives a block-triangular Jacobian whose log-determinant is simply Σ s_j(x_A) in O(D), enabling fast single-pass density AND sampling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CouplingJacobianSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Coupling terms:</strong>{' '}
                A <strong>bipartite affine coupling layer</strong> splits <MathFormula tex="x" /> into two halves{' '}
                <MathFormula tex="(x_A, x_B)" />, leaves <MathFormula tex="x_A" /> unchanged, and rescales/shifts{' '}
                <MathFormula tex="x_B" /> using <MathFormula tex="(s, t)" /> predicted from <MathFormula tex="x_A" />.
                Because <MathFormula tex="y_A" /> never depends on <MathFormula tex="x_B" />, the upper-right block of
                the Jacobian is zero — forming a <strong>block-triangular Jacobian</strong> whose determinant is just
                the product of diagonal entries.
              </div>
              <Fragment index={1}>
                <CodeWalkthrough
                  title="RealNVP Affine Coupling Layer (Forward & Exact Inverse)"
                  filename="realnvp_coupling.py"
                  language="python"
                  code={AFFINE_COUPLING_CODE}
                  steps={[
                    {
                      title: 'Zero-init & scale clamping',
                      lines: [6, 12, 13],
                      explanation:
                        'Initializing the final layer to zero starts the flow as the exact identity map (log_det = 0), preventing early exploding likelihoods. Clamping raw_s with tanh bounds exp(s) to [e^-2, e^2].',
                      tag: 'STABILITY',
                    },
                    {
                      title: 'Split & affine warp',
                      lines: [16, 17, 18, 19],
                      explanation:
                        'x_A passes straight through untouched while an arbitrarily deep, non-invertible MLP predicts scale s and shift t for x_B. Alternating masks/permutations across layers mixes all dimensions.',
                      tag: 'FORWARD',
                    },
                    {
                      title: 'O(D) triangular log-det',
                      lines: [20, 21],
                      explanation:
                        'Because ∂y_A/∂x_B = 0, the full D×D Jacobian determinant equals the product of its diagonal entries 1·exp(s_j). Log-det reduces from O(D³) LU factorization to a single sum!',
                      tag: 'COST',
                    },
                    {
                      title: 'Closed-form 1-pass inverse',
                      lines: [24, 25, 26, 27, 28],
                      explanation:
                        'Since y_A == x_A, the exact inverse feeds y_A into the SAME neural net (no inversion needed!) and divides by exp(s). Unlike MAF (O(D) sequential sampling), coupling samples in O(1) passes.',
                      tag: 'INVERSE',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at Panel A and Panel B side by side: the entire trick of RealNVP is that{' '}
                <MathFormula tex="x_A" /> passes straight through untouched, so any arbitrarily deep, non-invertible
                MLP can predict scale <MathFormula tex="s" /> and shift <MathFormula tex="t" /> for{' '}
                <MathFormula tex="x_B" />. That forces the upper-right block of the Jacobian in Panel B to be strictly{' '}
                <strong>zero</strong>, so the bottom-left block cancels out of the determinant completely! You only
                sum <MathFormula tex="s_j" /> across the diagonal — <MathFormula tex="O(D)" /> instead of{' '}
                <MathFormula tex="O(D^3)" />.
              </p>
              <p>
                In the Python walkthrough, notice two crucial production details: zero-initializing the final linear
                layer starts training as the exact identity map, and bounding <MathFormula tex="s" /> with{' '}
                <MathFormula tex="\tanh" /> prevents <MathFormula tex="\exp(s)" /> overflow. Also note how{' '}
                <strong>Glow (2018)</strong> adds ActNorm and invertible <MathFormula tex="1\times 1" /> convolutions
                (via LU decomposition) so channels mix smoothly between coupling blocks — keeping both density
                evaluation and sampling <MathFormula tex="O(1)" /> passes, unlike autoregressive flows (MAF/IAF).
              </p>
            </>
          ),
          references: [
            {
              label: 'Glow: Generative Flow with Invertible 1×1 Convolutions',
              authors: 'Kingma & Dhariwal',
              venue: 'NeurIPS',
              year: 2018,
            },
            {
              label: 'Masked Autoregressive Flow for Density Estimation',
              authors: 'Papamakarios, Pavlakou, Murray',
              venue: 'NeurIPS',
              year: 2017,
            },
          ],
        },
        {
          id: 'dl09-cnf-neural-ode-ffjord',
          title: 'Continuous Normalizing Flows (Neural ODEs & FFJORD)',
          subtitle: 'Stage 3/4 · Instantaneous trace formula, Hutchinson estimator & stiffness NFE blowup',
          tag: 'Internals · Neural ODEs',
          fragments: 2,
          takeaway:
            'CNFs replace discrete bijections with an unconstrained vector field dz/dt = f_θ(z,t), trading O(D³) determinants for an O(1)-VJP Hutchinson trace — at the cost of stiff ODE solver NFEs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                A <strong>CNF (Continuous Normalizing Flow)</strong> replaces discrete layers with a smooth trajectory
                defined by a <strong>Neural ODE</strong> (<MathFormula tex="dz/dt = f_\theta(z,t)" />, a neural net
                giving velocity at time <MathFormula tex="t" />). <strong>FFJORD</strong> scales CNFs with the{' '}
                <strong>Hutchinson trace estimator</strong>, which estimates the Jacobian's diagonal sum (trace) using
                random probes <MathFormula tex="\epsilon^\top J \epsilon" /> in one{' '}
                <strong>vector-Jacobian product (VJP)</strong>. <strong>NFE</strong> (Number of Function Evaluations)
                counts how many times the ODE solver calls <MathFormula tex="f_\theta" />.
              </div>
              <Derivation
                title="Instantaneous Change-of-Variables & FFJORD Unbiased Trace"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Continuous-Time ODE Dynamics (Chen et al., 2018)',
                    tex: '\\frac{\\mathrm{d}\\mathbf{z}(t)}{\\mathrm{d}t} = f_\\theta(\\mathbf{z}(t), t), \\qquad \\mathbf{z}(0) \\sim p_0,\\quad \\mathbf{z}(1) = \\mathbf{x}',
                    note: 'Any Lipschitz vector field f_θ defines a unique diffeomorphism via Picard–Lindelöf uniqueness — NO bipartite split or invertibility constraint on f_θ!',
                  },
                  {
                    label: 'Instantaneous Change-of-Variables (Liouville / Trace Theorem)',
                    tex: '\\frac{\\partial \\log p(\\mathbf{z}(t))}{\\partial t} = -\\operatorname{tr}\\!\\left(\\frac{\\partial f_\\theta(\\mathbf{z}(t), t)}{\\partial \\mathbf{z}(t)}\\right) \\implies \\log p(\\mathbf{z}(1)) = \\log p(\\mathbf{z}(0)) - \\int_0^1 \\operatorname{tr}(J_{f_\\theta})\\,\\mathrm{d}t',
                    note: 'Determinant collapses to a TRACE because det(I + εJ) = 1 + ε·tr(J) + O(ε²) as step size ε → 0!',
                  },
                  {
                    label: 'FFJORD Hutchinson Trace Estimator (Grathwohl et al., 2019)',
                    tex: '\\operatorname{tr}(J) = \\mathbb{E}_{\\boldsymbol{\\epsilon} \\sim p(\\boldsymbol{\\epsilon})}\\!\\left[\\boldsymbol{\\epsilon}^\\top J \\boldsymbol{\\epsilon}\\right], \\qquad \\mathbb{E}[\\boldsymbol{\\epsilon}] = \\mathbf{0},\\; \\mathrm{Cov}(\\boldsymbol{\\epsilon}) = I',
                    note: 'Exact trace requires D reverse-mode passes O(D²). Using Rademacher ε ∈ {−1,+1}^D computes εᵀ(Jε) via ONE vector-Jacobian product (VJP)!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Why CNFs Were Revolutionary</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Unrestricted MLP/Conv/Attention vector fields; <MathFormula tex="O(1)" /> memory backprop via
                      the adjoint sensitivity method (solving an augmented ODE backward in time instead of storing
                      all intermediate activations).
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why Simulation-Based CNF MLE Bottlenecked</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Curved trajectories become <strong>stiff</strong>, forcing adaptive Dormand–Prince (dopri5) to
                      take <strong>100–500 NFEs</strong> per training step! That exact bottleneck later motivated{' '}
                      <strong>simulation-free Flow Matching</strong> (Lipman et al., 2023/2024; see Chapter 10).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Bridge to Flow Matching & Rectified Flows">
                  CNF maximum likelihood backpropagates <em>through</em> an ODE solver. Modern Flow Matching
                  (Lipman et al., arXiv:2412.06264) retains the exact same ODE sampling equation{' '}
                  <MathFormula tex="\dot z = v_\theta(z,t)" /> but trains <MathFormula tex="v_\theta" /> with a
                  simulation-free regression loss along straight conditional paths — eliminating ODE calls during
                  training!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three steps in the derivation: first, instead of stacking finite invertible blocks, a
                <strong>Neural ODE</strong> evolves a latent point smoothly from <MathFormula tex="t=0" /> to{' '}
                <MathFormula tex="t=1" /> along a learned velocity field <MathFormula tex="f_\theta(z,t)" />. Second,
                why does the determinant suddenly turn into a simple <strong>trace</strong> (sum of diagonal entries)?
                Think of a tiny Euler step <MathFormula tex="z_{t+\Delta t} = z_t + \Delta t f(z_t)" />: expanding{' '}
                <MathFormula tex="\log|\det(I + \Delta t J)|" /> gives{' '}
                <MathFormula tex="\Delta t\,\operatorname{tr}(J) + O(\Delta t^2)" />, so taking{' '}
                <MathFormula tex="\Delta t \to 0" /> collapses an <MathFormula tex="O(D^3)" /> determinant into an{' '}
                <MathFormula tex="O(D)" /> trace integral.
              </p>
              <p>
                Third, exact trace still costs <MathFormula tex="D" /> backward passes, so <strong>FFJORD</strong>{' '}
                uses a single random Rademacher vector <MathFormula tex="\epsilon \in \{-1, +1\}^D" /> (which has zero
                diagonal variance because <MathFormula tex="\epsilon_i^2 \equiv 1" />) to estimate it unbiasedly in one
                VJP. Finally, read the two cards below: the fatal flaw was <strong>stiffness</strong> — curved paths
                forced 100–500 ODE solver calls (NFEs) per training step, directly motivating simulation-free Flow
                Matching in Chapter 10.
              </p>
            </>
          ),
          references: [
            {
              label: 'Neural Ordinary Differential Equations',
              authors: 'Chen, Rubanova, Bettencourt, Duvenaud',
              venue: 'NeurIPS',
              year: 2018,
            },
            {
              label: 'FFJORD: Free-form Continuous Dynamics for Scalable Reversible Generative Models',
              authors: 'Grathwohl, Chen, Bettencourt, Sutskever, Duvenaud',
              venue: 'ICLR',
              year: 2019,
            },
            {
              label: 'Flow Matching Guide and Code',
              authors: 'Lipman et al.',
              venue: 'arXiv:2412.06264',
              year: 2024,
            },
          ],
        },
        {
          id: 'dl09-check-flows',
          title: 'Diagnostic Check: Coupling Determinants & Continuous Flows',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'RealNVP coupling achieves O(D) log|det J| via block-triangular structure while keeping both forward density and inverse sampling in O(1) passes.',
          visual: (
            <CheckQuestion
              scenario="A normalizing flow model encodes x ∈ ℝ^{1024} into z = g(x) ∈ ℝ^{1024} using K = 8 RealNVP affine coupling layers with bipartite splits (d = 512 each). An engineer removes the log|det J| term from the MLE loss because 'the neural net is already invertible.'"
              prompt="What happens during MLE training without log|det J|, and what is the exact computational complexity of computing log|det J| per coupling layer when kept?"
              options={[
                {
                  id: 'a',
                  label: 'Nothing breaks because bijective invertibility automatically conserves probability mass; computing log|det J| costs O(D³) via dense LU',
                  detail: 'Invertibility ensures a bijection, NOT unit volume (|det J| = 1). Scaling by 2× changes density height by 1/2×. And coupling Jacobians are triangular, not dense.',
                },
                {
                  id: 'b',
                  label: 'The flow collapses every data point x toward z = 0 to maximize log p_Z(g(x)) = −½‖z‖² + const; keeping log|det J| = Σ s_j costs O(D)',
                  detail: 'Correct! Without the Jacobian expansion penalty, shrinking s → −∞ maps all data to the Gaussian mode z = 0 with arbitrarily high fake likelihood.',
                },
                {
                  id: 'c',
                  label: 'The flow pushes every data point outward to ‖z‖ → ∞ to escape the prior; computing log|det J| costs O(D²) via Hutchinson trace estimation',
                  detail: 'Maximizing log N(z; 0, I) = −½‖z‖² pulls z toward 0, not ∞; Hutchinson trace estimation is for Neural ODE CNFs, not discrete coupling layers.',
                },
                {
                  id: 'd',
                  label: 'Training stays valid and only inverse sampling slows down by 1024×; computing log|det J| is identically zero for affine coupling layers',
                  detail: 'Only volume-preserving layers (NICE additive coupling, s=0) have log|det J| = 0; RealNVP affine coupling has nonzero diag(exp(s)).',
                },
              ]}
              correctId="b"
              explanation="Removing log|det J_g(x)| reduces the MLE objective to maximizing E[log N(g(x); 0, I)], which trivially shrinks the entire data space to z = 0 (setting scale s → −∞) and destroys probability mass conservation. In RealNVP affine coupling, ∂y_A/∂x_B = 0 makes the Jacobian lower block-triangular, so log|det J| = Σ_j s_j(x_A) is exact in O(D) time."
            />
          ),
          notes: (
            <>
              <p>
                Before clicking an option, ask what happens to the Gaussian log-density{' '}
                <MathFormula tex="-\frac{1}{2}\|z\|^2" /> if the network is no longer penalized for shrinking space.
                Also double-check which matrix shape a bipartite coupling Jacobian has before choosing its complexity.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-09-sec-vaes',
      number: '9.1.2',
      title: 'Variational Inference, ELBO Derivation & Reparameterization',
      depth: 'mechanism',
      summary:
        'Why marginal likelihood integration fails, exact ELBO derivation and KL tightness gap, reparameterization trick vs. REINFORCE variance, β-VAE rate-distortion trade-offs, and posterior collapse.',
      prerequisites: ['Section 9.1.1', 'KL divergence & expectation identities'],
      terms: ['ELBO', 'Variational Inference', 'Amortized Inference', 'Reparameterization Trick', 'Posterior Collapse', 'Free Bits', 'β-VAE', 'Active Units'],
      slides: [
        {
          id: 'dl09-vae-intuition-worked',
          title: 'Intractable Marginal Likelihood & Hand-Traceable 2-State ELBO',
          subtitle: 'Stage 1 · Concrete binary latent example z ∈ {0, 1} showing exact log p(x) vs. ELBO bound',
          tag: 'Concept · Latent Variables',
          fragments: 1,
          takeaway:
            'Marginalizing p(x) = ∫ p(x|z)p(z) dz is intractable for neural decoders; introducing an amortized encoder q_φ(z|x) lets us optimize a tight lower bound (ELBO) in one forward pass.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                The <strong>intractable marginal likelihood <MathFormula tex="p_\theta(x)" /></strong> sums the data
                probability over every possible hidden code <MathFormula tex="z" />. We introduce a tractable neural
                encoder — the <strong>variational posterior <MathFormula tex="q_\phi(z|x)" /></strong> — and compare
                distributions using <strong>KL divergence</strong>{' '}
                (<MathFormula tex="D_{\mathrm{KL}}(q\|p) = \mathbb{E}_q[\log(q/p)] \ge 0" />, zero iff{' '}
                <MathFormula tex="q = p" />). The <strong>ELBO</strong> (Evidence Lower Bound) is a computable lower
                bound on <MathFormula tex="\log p_\theta(x)" />.
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Exact MLE Breaks for Deep Latents
                  </div>
                  <MathFormula
                    tex="p_\theta(\mathbf{x}) = \int_{\mathbb{R}^{d_z}} p_\theta(\mathbf{x} \mid \mathbf{z})\,p(\mathbf{z})\,\mathrm{d}\mathbf{z}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0.4rem 0 0', lineHeight: 1.55 }}>
                    Even with <MathFormula tex="d_z = 32" />, evaluating this integral on a 10-point grid needs{' '}
                    <MathFormula tex="10^{32}" /> decoder passes! And naive Monte Carlo from prior{' '}
                    <MathFormula tex="p(z)" /> misses the tiny posterior region where{' '}
                    <MathFormula tex="p_\theta(x|z) \gg 0" />.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Hand-Traceable Example: z ∈ {'{0, 1}'}, p(z=0)=p(z=1)=0.5
                  </div>
                  <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
                    <div className="kv-row">
                      <span>Likelihoods p(x|z):</span>
                      <span>p(x|0) = 0.04,  p(x|1) = 0.36</span>
                    </div>
                    <div className="kv-row">
                      <span>Exact marginal p(x):</span>
                      <span>0.5(0.04)+0.5(0.36) = 0.20  (log = −1.609)</span>
                    </div>
                    <div className="kv-row">
                      <span>True posterior p(z|x):</span>
                      <span>[0.10, 0.90]</span>
                    </div>
                    <div className="kv-row">
                      <span>Guess q = [0.50, 0.50]:</span>
                      <span>E_q[log p(x|z)] = −2.120, KL = 0 ⇒ ELBO = −2.120</span>
                    </div>
                    <div className="kv-row">
                      <span>Gap log p(x) − ELBO:</span>
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        +0.511 = D_KL([0.5,0.5] ‖ [0.1,0.9]) EXACT!
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Amortized Inference: Sharing One Neural Encoder φ Across All x">
                  Classical variational inference optimizes a separate parameter vector{' '}
                  <MathFormula tex="\lambda_i" /> per datapoint <MathFormula tex="x_i" />. A VAE{' '}
                  <strong>amortizes</strong> this cost with a single neural network{' '}
                  <MathFormula tex="q_\phi(z \mid x) = \mathcal{N}(\mu_\phi(x), \mathrm{diag}(\sigma_\phi^2(x)))" />,
                  predicting posterior parameters in one forward pass at both train and test time.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Take a moment to walk through both boxes above — this two-state binary example removes all mystery from
                variational inference. In the left box, integrating over a continuous latent space{' '}
                <MathFormula tex="z \in \mathbb{R}^{32}" /> is completely impossible because almost all of the volume
                has near-zero likelihood under <MathFormula tex="p_\theta(x|z)" />. So instead of integrating
                everywhere, we learn a fast guess <MathFormula tex="q_\phi(z|x)" /> that aims straight at the high-likelihood
                region.
              </p>
              <p>
                Now check every number in the right box by hand: <MathFormula tex="p(x) = 0.5(0.04) + 0.5(0.36) = 0.20" />,
                so the exact target we wish we could maximize is <MathFormula tex="\ln 0.20 \approx -1.6094" />. With a
                uniform guess <MathFormula tex="q = [0.5, 0.5]" />, the expected log-likelihood is{' '}
                <MathFormula tex="0.5\ln 0.04 + 0.5\ln 0.36 = -2.1203" /> and the prior KL is <MathFormula tex="0" />,
                giving <MathFormula tex="\mathrm{ELBO} = -2.1203" />. Notice the missing gap{' '}
                <MathFormula tex="-1.6094 - (-2.1203) = +0.5108" /> equals{' '}
                <MathFormula tex="D_{\mathrm{KL}}([0.5, 0.5] \| [0.1, 0.9]) = \ln(5/3) \approx 0.5108" /> to four
                decimals! Pushing <MathFormula tex="q" /> closer to the true posterior <MathFormula tex="[0.1, 0.9]" />{' '}
                closes that gap to zero.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-elbo-exact-derivation',
          title: 'Exact ELBO Derivation & Dual Gap Decomposition',
          subtitle: 'Stage 2 · Jensen proof, exact KL tightness identity & closed-form diagonal Gaussian KL',
          tag: 'Theory · ELBO Proof',
          fragments: 1,
          takeaway:
            'log p_θ(x) = ELBO(θ,φ;x) + D_KL(q_φ(z|x) ‖ p_θ(z|x)) is an exact algebraic identity — maximizing ELBO simultaneously pushes up likelihood and shrinks the posterior approximation gap.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                A <strong>CNF (Continuous Normalizing Flow)</strong> replaces discrete layers with a smooth trajectory
                defined by a <strong>Neural ODE</strong> (<MathFormula tex="dz/dt = f_\theta(z,t)" />, a neural net
                giving velocity at time <MathFormula tex="t" />). <strong>FFJORD</strong> scales CNFs with the{' '}
                <strong>Hutchinson trace estimator</strong>, which estimates the Jacobian's diagonal sum (trace) using
                random probes <MathFormula tex="\epsilon^\top J \epsilon" /> in one{' '}
                <strong>vector-Jacobian product (VJP)</strong>. <strong>NFE</strong> (Number of Function Evaluations)
                counts how many times the ODE solver calls <MathFormula tex="f_\theta" />.
              </div>
              <Derivation
                title="Evidence Lower Bound (ELBO) — Both Jensen & Exact Gap Forms"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Importance-Weighted Log Marginal Likelihood',
                    tex: '\\log p_\\theta(\\mathbf{x}) = \\log \\int q_\\phi(\\mathbf{z}|\\mathbf{x}) \\frac{p_\\theta(\\mathbf{x}, \\mathbf{z})}{q_\\phi(\\mathbf{z}|\\mathbf{x})}\\,\\mathrm{d}\\mathbf{z} \\ge \\mathbb{E}_{q_\\phi}\\!\\left[\\log \\frac{p_\\theta(\\mathbf{x}, \\mathbf{z})}{q_\\phi(\\mathbf{z}|\\mathbf{x})}\\right] \\triangleq \\mathcal{L}_{\\text{ELBO}}',
                    note: 'By Jensen’s inequality (log is strictly concave): log E[Y] ≥ E[log Y]. Valid for ANY distribution q_φ whose support covers p_θ(z|x).',
                  },
                  {
                    label: 'Exact Identity (No Inequality Lost!)',
                    tex: '\\log p_\\theta(\\mathbf{x}) = \\underbrace{\\mathbb{E}_{q_\\phi(\\mathbf{z}|\\mathbf{x})}[\\log p_\\theta(\\mathbf{x}|\\mathbf{z})]}_{\\text{Reconstruction (−Distortion)}} - \\underbrace{D_{\\mathrm{KL}}\\!\\left(q_\\phi(\\mathbf{z}|\\mathbf{x}) \\,\\|\\, p(\\mathbf{z})\\right)}_{\\text{Prior Regularizer (Rate)}} + \\underbrace{D_{\\mathrm{KL}}\\!\\left(q_\\phi(\\mathbf{z}|\\mathbf{x}) \\,\\|\\, p_\\theta(\\mathbf{z}|\\mathbf{x})\\right)}_{\\ge\\, 0\\text{ Exact Tightness Gap}}',
                    note: 'Since log p_θ(x) does NOT depend on φ, maximizing ELBO w.r.t. φ strictly minimizes the intractable posterior divergence D_KL(q_φ(z|x) ‖ p_θ(z|x))!',
                  },
                  {
                    label: 'Exact Closed-Form Gaussian KL (Kingma & Welling, 2014)',
                    tex: 'D_{\\mathrm{KL}}\\!\\left(\\mathcal{N}(\\boldsymbol{\\mu}, \\mathrm{diag}(\\boldsymbol{\\sigma}^2)) \\,\\|\\, \\mathcal{N}(\\mathbf{0}, I)\\right) = \\frac{1}{2}\\sum_{j=1}^{d_z}\\!\\left(\\mu_j^2 + \\sigma_j^2 - \\log \\sigma_j^2 - 1\\right)',
                    note: 'Zero Monte Carlo variance! Achieves 0 iff μ_j = 0 and σ_j = 1 for all dimensions j (exact prior match).',
                  },
                  {
                    label: 'Tightness & Amortization Gap Warning',
                    tex: '\\mathcal{L}_{\\text{ELBO}} = \\log p_\\theta(\\mathbf{x}) \\iff q_\\phi(\\mathbf{z}|\\mathbf{x}) = p_\\theta(\\mathbf{z}|\\mathbf{x})\\text{ a.e.}',
                    note: 'Diagonal Gaussian q_φ cannot match correlated/multimodal true posteriors p_θ(z|x), creating a permanent approximation + amortization gap.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Notice the Reverse-KL Direction!">
                  The tightness gap is <strong>reverse KL</strong> <MathFormula tex="D_{\mathrm{KL}}(q_\phi \| p_\theta(z|x))" />:
                  it is <em>mode-seeking</em> (zero-forcing), placing zero mass wherever <MathFormula tex="p_\theta(z|x) \approx 0" />.
                  When the true posterior is bimodal, a single Gaussian <MathFormula tex="q_\phi" /> locks onto one mode
                  or stretches loosely across the valley between modes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This four-step derivation is one of the most rewarding proofs to memorize cleanly from scratch. Step 1
                reaches the ELBO via Jensen’s inequality by multiplying and dividing inside the integral by{' '}
                <MathFormula tex="q_\phi(z|x)" />. Step 2 is even better — it turns the inequality into an{' '}
                <strong>exact algebraic identity</strong>: start from{' '}
                <MathFormula tex="D_{\mathrm{KL}}(q_\phi(z|x) \| p_\theta(z|x))" />, rewrite{' '}
                <MathFormula tex="p_\theta(z|x) = p_\theta(x,z)/p_\theta(x)" />, and pull{' '}
                <MathFormula tex="\log p_\theta(x)" /> out of the expectation because it does not depend on{' '}
                <MathFormula tex="z" />.
              </p>
              <p>
                Read step 2 visually as a seesaw: for fixed decoder <MathFormula tex="\theta" />, the ceiling{' '}
                <MathFormula tex="\log p_\theta(x)" /> does not move, so lifting the ELBO by updating encoder{' '}
                <MathFormula tex="\phi" /> <em>automatically</em> squashes the posterior gap{' '}
                <MathFormula tex="D_{\mathrm{KL}}(q_\phi \| p_\theta(z|x))" /> toward zero! Step 3 shows why diagonal
                Gaussians are so convenient: the prior KL has a zero-variance closed-form formula. And keep the callout
                in mind — reverse KL is <strong>mode-seeking</strong>, so a single Gaussian{' '}
                <MathFormula tex="q_\phi" /> struggles whenever the true posterior splits into multiple modes.
              </p>
            </>
          ),
          references: [
            {
              label: 'Auto-Encoding Variational Bayes',
              authors: 'Kingma & Welling',
              venue: 'ICLR',
              year: 2014,
            },
            {
              label: 'Stochastic Backpropagation and Approximate Inference in Deep Generative Models',
              authors: 'Rezende, Mohamed, Wierstra',
              venue: 'ICML',
              year: 2014,
            },
          ],
        },
        {
          id: 'dl09-reparam-trick-variance',
          title: 'Reparameterization Trick vs. Score-Function (REINFORCE)',
          subtitle: 'Stage 3 · Unblocking stochastic gradients + exact PyTorch VAE loss walkthrough',
          tag: 'Mechanism · Pathwise Gradients',
          fragments: 1,
          takeaway:
            'Factoring z = μ + σ ⊙ ε moves randomness to parameter-free ε ~ N(0,I), enabling low-variance pathwise gradients — often 100×–1000× lower variance than REINFORCE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ReparameterizationSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                The <strong>reparameterization (pathwise) trick</strong> rewrites random sampling{' '}
                <MathFormula tex="z \sim \mathcal{N}(\mu, \sigma^2)" /> as deterministic{' '}
                <MathFormula tex="z = \mu + \sigma \odot \epsilon" /> using parameter-free noise{' '}
                <MathFormula tex="\epsilon \sim \mathcal{N}(0,I)" />, letting gradients flow through{' '}
                <MathFormula tex="\mu" /> and <MathFormula tex="\sigma" />. The{' '}
                <strong>score-function (REINFORCE) estimator</strong> instead uses{' '}
                <MathFormula tex="\mathbb{E}[L \cdot \nabla_\phi \log q_\phi]" />, which works for discrete{' '}
                <MathFormula tex="z" /> but has much higher variance. A <strong>β-VAE</strong> multiplies the KL term
                by <MathFormula tex="\beta" /> to balance reconstruction quality against latent compression.
              </div>
              <Fragment index={1}>
                <CodeWalkthrough
                  title="Production β-VAE Loss with Logvar Clamping & Free Bits"
                  filename="vae_elbo_loss.py"
                  language="python"
                  code={VAE_ELBO_CODE}
                  steps={[
                    {
                      title: 'Logvar clamping guard',
                      lines: [4, 5],
                      explanation:
                        'Predicting log σ² directly avoids positivity constraints. Clamping to [-10, 6] prevents σ → 0 (NaN log / exploding precision) or σ → ∞ (FP16/BF16 overflow in exp).',
                      tag: 'NUMERICS',
                    },
                    {
                      title: 'Pathwise reparameterization',
                      lines: [8, 9, 10],
                      explanation:
                        'ε ~ N(0, I) carries zero dependence on φ. Backprop computes ∂L/∂μ = ∂L/∂z and ∂L/∂σ = (∂L/∂z) ⊙ ε — capturing exact local slope of the decoder!',
                      tag: 'REPARAM',
                    },
                    {
                      title: 'Reconstruction NLL & blur link',
                      lines: [13, 14],
                      explanation:
                        'Assuming p_θ(x|z) = N(x_hat, σ_r² I) turns −log p_θ(x|z) into scaled MSE. Note that tuning σ_r is mathematically equivalent to scaling KL weight β = σ_r²!',
                      tag: 'LIKELIHOOD',
                    },
                    {
                      title: 'Closed-form KL & Free Bits',
                      lines: [17, 18, 19, 20, 23],
                      explanation:
                        'Per-dimension KL clamping (Kingma et al., 2016 "free bits" threshold τ ≈ 0.05–0.25 nats) stops the optimizer from collapsing inactive latent dimensions all the way to 0.0.',
                      tag: 'REGULARIZER',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B in the diagram: in <strong>Panel A (Naive Sampling)</strong>, the random
                circle <MathFormula tex="z \sim \mathcal{N}(\mu, \sigma^2)" /> swallows the encoder parameters{' '}
                <MathFormula tex="\phi = (\mu, \sigma)" />, so PyTorch’s autograd hits a red X and cannot compute{' '}
                <MathFormula tex="\partial z / \partial \phi" />. You could fall back to{' '}
                <strong>score-function / REINFORCE</strong>, which multiplies the scalar loss{' '}
                <MathFormula tex="L" /> by <MathFormula tex="\nabla_\phi \log q_\phi(z|x)" />, but because it ignores
                the decoder’s slope <MathFormula tex="\nabla_z L" />, its gradient variance blows up quickly in high
                dimensions.
              </p>
              <p>
                <strong>Panel B (Reparameterization Trick)</strong> pulls the randomness sideways into an external,
                parameter-free node <MathFormula tex="\epsilon \sim \mathcal{N}(0, I)" />. Now{' '}
                <MathFormula tex="z = \mu + \sigma \odot \epsilon" /> is just addition and multiplication, so exact
                gradients flow cleanly along the solid green path! In the Python walkthrough below, pay special
                attention to <code>logvar.clamp(-10, 6)</code> (preventing FP16 overflow/underflow) and{' '}
                <code>free_bits</code> (a per-dimension KL floor that stops inactive latent channels from dying).
              </p>
            </>
          ),
        },
        {
          id: 'dl09-elbo-state-trace',
          title: 'VAE Training Regimes: Blur, Overfitting & Latent Collapse',
          subtitle: 'Stage 4 · Stepping through 4 concrete diagnostic states + why MSE decoders look blurry',
          tag: 'Internals · Regime Forensics',
          fragments: 1,
          takeaway:
            'Factorized Gaussian decoders average equally plausible pixel modes into blurry expectations; balance β and decoder capacity to avoid deterministic overfitting or KL collapse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Diagnostic terms:</strong>{' '}
                <strong>Rate</strong> = <MathFormula tex="D_{\mathrm{KL}}(q_\phi(z|x)\|p(z))" /> (bits/nats stored in{' '}
                <MathFormula tex="z" />); <strong>Distortion</strong> = reconstruction error.{' '}
                <strong>Posterior collapse</strong> happens when <MathFormula tex="q_\phi(z|x) \to p(z)" /> so Rate
                hits 0 and the decoder ignores <MathFormula tex="z" />. <strong>Active Units</strong> counts latent
                dimensions whose posterior mean actually varies across inputs (<MathFormula tex="\mathrm{Var}_x(\mu_j) > 0.01" />).
              </div>
              <StateTrace
                title="β-VAE Diagnostic State Trace (d_z = 32, Image Reconstruction)"
                columns={['Metric / Behavior', 'Observed Value', 'Transition']}
                steps={[
                  {
                    label: 'Healthy Balanced VAE',
                    status: 'ok',
                    summary: 'β = 1.0 (or σ_r matched to noise floor): informative latent codes + valid prior samples.',
                    state: {
                      'D_KL(q‖p) (Rate)': '18.4 nats (0.58 / dim)',
                      'Active Units (Var(μ)>0.01)': '26 / 32 dims',
                      'Recon MSE (Distortion)': '0.014',
                      'Prior Sample Quality': 'Coherent, slightly soft edges',
                    },
                  },
                  {
                    label: 'Under-Regularized (β → 0.01)',
                    status: 'normal',
                    summary: 'Prior penalty vanishes: encoder memorizes points as tiny Dirac deltas (σ_q → 0).',
                    state: {
                      'D_KL(q‖p) (Rate)': '210.0 nats (6.56 / dim)',
                      'Active Units (Var(μ)>0.01)': '32 / 32 dims (memorized)',
                      'Recon MSE (Distortion)': '0.004 (sharp recon!)',
                      'Prior Sample Quality': 'Garbage — holes in prior p(z)!',
                    },
                  },
                  {
                    label: 'Posterior Collapse (β = 8.0 or AR dec)',
                    status: 'fault',
                    summary: 'q_φ(z|x) matches p(z) = N(0,I) identically; latent z carries ZERO mutual information I(X;Z) ≈ 0.',
                    state: {
                      'D_KL(q‖p) (Rate)': '0.01 nats (COLLAPSED!)',
                      'Active Units (Var(μ)>0.01)': '0 / 32 dims (dead!)',
                      'Recon MSE (Distortion)': '0.095 (mean image blur!)',
                      'Prior Sample Quality': 'Identical dataset average',
                    },
                  },
                  {
                    label: 'Gaussian Decoder Blur (High β + L2)',
                    status: 'normal',
                    summary: 'Diagonal N(x_hat, σ_r² I) assumes pixel independence; MSE optimum is conditional mean E[x|z].',
                    state: {
                      'D_KL(q‖p) (Rate)': '14.2 nats (0.44 / dim)',
                      'Active Units (Var(μ)>0.01)': '22 / 32 dims',
                      'Recon MSE (Distortion)': '0.019',
                      'Prior Sample Quality': 'Over-smoothed textures (fix: LPIPS+GAN)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="How Modern Latent Diffusion VAEs (SD/FLUX) Stay Razor-Sharp">
                  Production image autoencoders (LDM KL-f8 / FLUX AE) set tiny KL weight{' '}
                  <MathFormula tex="\beta \approx 10^{-6}" /> and add <strong>perceptual (LPIPS) + PatchGAN
                  adversarial loss</strong> to <MathFormula tex="\mathcal{L}_{\text{rec}}" />. They sacrifice exact
                  prior sampling in exchange for near-lossless, sharp latent compression (leaving prior modeling to a
                  Diffusion/Flow Transformer!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through all four states in the trace table and compare the two numbers that tell the entire story
                of a VAE: <strong>Rate</strong> (<MathFormula tex="D_{\mathrm{KL}}(q\|p)" />) and{' '}
                <strong>Reconstruction MSE</strong>. In State 1 (Healthy), 26 of 32 latent dimensions actively carry
                meaningful information and samples stay coherent. In State 2 (Under-Regularized, tiny{' '}
                <MathFormula tex="\beta" />), the encoder behaves like a deterministic lookup table: reconstructions
                are razor-sharp, yet sampling from the prior <MathFormula tex="p(z)" /> produces garbage because of
                empty holes between memorized codes.
              </p>
              <p>
                In State 3 (Posterior Collapse), the exact opposite happens: Rate collapses to{' '}
                <MathFormula tex="0.01" /> nats and Active Units hits zero, so every generated image looks like the
                blurry dataset average. Finally, State 4 isolates why pixel-MSE decoders look soft even when healthy:
                if two sharp textures are equally plausible, the unique L2-optimal output is their gray average. Modern
                latent diffusion autoencoders (like SD and FLUX) fix this by pairing tiny{' '}
                <MathFormula tex="\beta" /> with perceptual <strong>LPIPS</strong> and adversarial{' '}
                <strong>PatchGAN</strong> losses.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-posterior-collapse-beta-vae',
          title: 'Posterior Collapse Mechanics & β-VAE Rate–Distortion Curve',
          subtitle: 'Stage 4 · Why strong autoregressive decoders ignore z + KL annealing & mutual information bound',
          tag: 'Advanced · Rate-Distortion',
          fragments: 1,
          takeaway:
            'In the Rate–Distortion plane, β controls the slope of the Pareto frontier: small β memorizes (high R, low D), large β enforces disentangled factorized latents or collapses R = D_KL → 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Illustrative Rate (D_KL nats) vs. β Weight on Continuous Latent Benchmark (d_z = 32)"
                defaultScale="linear"
                items={[
                  { label: 'β = 0.05 (Autoencoder)', sublabel: 'Holes in prior; high memorization', value: 142, displayValue: '142.0 nats', tone: 'danger' },
                  { label: 'β = 1.0 (Standard ELBO)', sublabel: 'Balanced R + D Pareto point', value: 18.4, displayValue: '18.4 nats', tone: 'ok' },
                  { label: 'β = 4.0 (Disentangled β-VAE)', sublabel: 'Tight bottleneck, factorized axes', value: 6.2, displayValue: '6.2 nats', tone: 'accent' },
                  { label: 'β = 10.0 (Over-regularized)', sublabel: 'Severe blur, partial collapse', value: 0.9, displayValue: '0.9 nats', tone: 'warn' },
                  { label: 'AR Decoder Collapse (β = 1.0)', sublabel: 'Noisy z ignored; p(x_t | x_<t)', value: 0.02, displayValue: '0.02 nats', tone: 'danger' },
                ]}
                footnote="By the Information Bottleneck bound, mutual information obeys 0 ≤ I_q(X; Z) ≤ E_x[D_KL(q_φ(z|x) ‖ p(z))] = Rate (Alemi et al., 2018)."
              />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Collapse Happens</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Early in training, <MathFormula tex="z" /> is noisy. An expressive decoder (PixelCNN /
                      Transformer) gets zero immediate benefit from <MathFormula tex="z" /> and models{' '}
                      <MathFormula tex="p(x_t|x_{<t})" /> directly. Setting <MathFormula tex="q_\phi = p" /> is a
                      stable zero-KL local optimum!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Production Mitigations</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      <strong>KL annealing</strong> (cyclical ramp <MathFormula tex="\beta: 0 \to 1" />, Bowman et al.
                      2016), <strong>Free Bits</strong> (clamp KL ≥ τ/dim), <strong>word/token dropout</strong> in AR
                      decoder, and <strong>lagging inference net</strong> updates.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">
                      <span style={{ textTransform: 'none' }}>β</span>-VAE Disentanglement
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Higgins et al. (2017) showed <MathFormula tex="\beta > 1" /> forces the aggregate posterior{' '}
                      <MathFormula tex="q(z)" /> (the dataset-averaged encoder distribution) toward isotropic{' '}
                      <MathFormula tex="\mathcal{N}(0,I)" />. Caveat: Locatello et al. (2019) proved unsupervised
                      disentanglement is impossible without inductive bias!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the metric chart from top to bottom as a journey along the <strong>Rate–Distortion curve</strong>.
                At <MathFormula tex="\beta = 0.05" />, the model stores a massive 142 nats per image — practically
                memorizing inputs like a plain autoencoder. At <MathFormula tex="\beta = 1.0" />, you hit the exact
                ELBO objective at 18.4 nats. Raising <MathFormula tex="\beta" /> to <MathFormula tex="4.0" /> tightens
                the information bottleneck to 6.2 nats (encouraging factorized axes), while pushing to{' '}
                <MathFormula tex="10.0" /> squeezes out almost all useful signal.
              </p>
              <p>
                The bottom red bar is the sneakiest failure mode: even with <MathFormula tex="\beta = 1.0" />, a
                strong autoregressive decoder (like a Transformer or PixelCNN) can ignore <MathFormula tex="z" /> and
                drop Rate to <MathFormula tex="0.02" /> nats. Why does Rate bound usefulness? Because of the exact
                decomposition{' '}
                <MathFormula tex="R = I_q(X; Z) + D_{\mathrm{KL}}(q_\phi(z) \| p(z))" />: since both terms are
                non-negative, driving <MathFormula tex="R \to 0" /> mathematically forces zero mutual information{' '}
                <MathFormula tex="I_q(X; Z) \to 0" /> between data and latent code.
              </p>
            </>
          ),
          references: [
            {
              label: 'β-VAE: Learning Basic Visual Concepts with a Constrained Variational Framework',
              authors: 'Higgins et al.',
              venue: 'ICLR',
              year: 2017,
            },
            {
              label: 'Generating Sentences from a Continuous Space',
              authors: 'Bowman et al.',
              venue: 'CoNLL',
              year: 2016,
            },
          ],
        },
        {
          id: 'dl09-check-elbo-reparam',
          title: 'Diagnostic Check: ELBO Gap & Posterior Collapse',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'The gap log p_θ(x) − ELBO equals D_KL(q_φ(z|x) ‖ p_θ(z|x)); posterior collapse occurs when KL drops to 0 and the decoder ignores z.',
          visual: (
            <CheckQuestion
              scenario="You train a Transformer-decoder text VAE with β = 1.0 and Gaussian prior p(z) = N(0, I_{64}). After 5,000 steps, training NLL improves nicely, validation perplexity looks normal, D_KL(q‖p) = 0.004 nats total (down from 14.0), and changing z from N(0, I) to all zeros produces identical generated sentences."
              prompt="Which diagnosis and fix are mathematically accurate?"
              options={[
                {
                  id: 'a',
                  label: 'The ELBO tightness gap D_KL(q‖p(z|x)) has exploded to +∞ because posterior log-variance is too wide; fix by removing the reparameterization trick',
                  detail: 'When the decoder ignores z, p_θ(z|x) ≈ p(z), so q_φ(z|x) = p(z) actually makes the KL gap NEAR ZERO — the pathology is zero mutual information I(X;Z) ≈ 0.',
                },
                {
                  id: 'b',
                  label: 'The prior weight β = 1.0 is too weak to regularize the latent space; raise β to 10.0 to force the encoder to encode richer per-sentence bits',
                  detail: 'Raising β penalizes Rate = D_KL(q‖p) even harder, worsening collapse toward 0 nats!',
                },
                {
                  id: 'c',
                  label: 'Posterior collapse: decoder models p(x_t|x_<t) without z, making q_φ(z|x) ≈ p(z) optimal for KL; fix with KL annealing, free bits, or token dropout',
                  detail: 'Correct! Lowering early KL pressure (annealing), flooring per-dim KL (free bits), or weakening teacher-forced context forces the decoder to rely on z.',
                },
                {
                  id: 'd',
                  label: 'The closed-form Gaussian KL implementation must have a flipped sign bug because a converged VAE latent penalty should be strictly negative',
                  detail: 'KL divergence is strictly non-negative by Gibbs’ inequality (D_KL ≥ 0 always); values near 0 indicate q ≈ p.',
                },
              ]}
              correctId="c"
              explanation="When an autoregressive decoder can already predict x_t accurately from x_<t alone, early noisy latent codes z add distortion while incurring a positive KL penalty. Setting q_φ(z|x) = p(z) immediately saves KL with minimal NLL loss, locking the model in posterior collapse (I_q(X;Z) ≤ D_KL ≈ 0). Cyclical KL annealing, free bits, and token dropout break this symmetry."
            />
          ),
          notes: (
            <>
              <p>
                Look at the two clues together: <MathFormula tex="D_{\mathrm{KL}}(q\|p)" /> dropped nearly to zero
                while changing <MathFormula tex="z" /> has no effect on the generated text. Ask which direction of{' '}
                <MathFormula tex="\beta" /> or training modification forces the decoder to actually depend on{' '}
                <MathFormula tex="z" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-09-sec-discrete-sota',
      number: '9.1.3',
      title: 'Discrete Tokenizers (VQ-VAE, FSQ, LFQ, BSQ) & 2024–2025 Flow Frontiers',
      depth: 'sota',
      summary:
        'VQ-VAE straight-through estimation and dead-code collapse, lookup-free implicit grids (FSQ ICLR 2024, LFQ/MAGVIT-v2 ICLR 2024, BSQ ICLR 2025), and modern exact-likelihood Transformer flows (TarFlow ICML 2025, STARFlow NeurIPS 2025, JetFormer ICLR 2025).',
      prerequisites: ['Sections 9.1.1 & 9.1.2'],
      terms: ['VQ-VAE', 'Straight-Through Estimator', 'Codebook Collapse', 'FSQ', 'LFQ', 'MAGVIT-v2', 'BSQ', 'TarFlow', 'STARFlow', 'JetFormer'],
      slides: [
        {
          id: 'dl09-vqvae-ste-mechanism',
          title: 'VQ-VAE: Learned Codebooks, Commitment Loss & STE',
          subtitle: 'Stage 3 · Discrete argmin lookup, stop-gradient asymmetry & dead-code collapse pathology',
          tag: 'Mechanism · VQ-VAE',
          fragments: 1,
          takeaway:
            'VQ-VAE converts continuous encoder features into discrete token indices for autoregressive LLMs using a Straight-Through Estimator, but suffers sparse argmin updates and codebook collapse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <VqVaeArchitectureSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                <strong>VQ-VAE (Vector-Quantized VAE)</strong> maps each continuous encoder vector{' '}
                <MathFormula tex="z_e" /> to its nearest vector in a learned lookup table (<strong>codebook</strong>{' '}
                <MathFormula tex="E" /> of <MathFormula tex="K" /> embeddings).{' '}
                <strong>Stop-gradient <MathFormula tex="\mathrm{sg}[\cdot]" /></strong> (<code>.detach()</code>) freezes
                its input during backprop so the <strong>codebook loss</strong> moves only <MathFormula tex="e_{k^*}" />{' '}
                and the <strong>commitment loss</strong> pulls only <MathFormula tex="z_e" /> toward its chosen code.
                The <strong>STE (Straight-Through Estimator)</strong> copies <MathFormula tex="\partial L/\partial z_q" />{' '}
                straight back to <MathFormula tex="z_e" /> to bypass the zero-slope <code>argmin</code>.
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Three-Term Objective (van den Oord et al., 2017)
                    </div>
                    <MathFormula
                      tex="\mathcal{L} = \underbrace{\|\mathbf{x} - D(\mathbf{z}_q)\|_2^2}_{\text{Recon (STE grad)}} + \underbrace{\|\mathrm{sg}[\mathbf{z}_e] - \mathbf{e}_{k^*}\|_2^2}_{\text{Codebook (or EMA)}} + \underbrace{\beta \|\mathbf{z}_e - \mathrm{sg}[\mathbf{e}_{k^*}]\|_2^2}_{\text{Commitment } (\beta \approx 0.25)}"
                      display
                    />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      With a uniform categorical prior <MathFormula tex="p(k)=1/K" />, the KL term is a constant{' '}
                      <MathFormula tex="\log K" /> and drops out!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Explicit VQ Codebooks Collapse at Scale
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                      Only the single nearest embedding <MathFormula tex="e_{k^*}" /> gets updated per token. At{' '}
                      <MathFormula tex="K = 16{,}384+" />, unvisited codes freeze outside the encoder distribution
                      forever (<strong>dead codes</strong>). Scaling VQ requires EMA updates, k-means init, dead-code
                      re-seeding, and entropy regularization — brittle hacks!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the pipeline in the SVG from left to right. The encoder produces a continuous vector{' '}
                <MathFormula tex="z_e(x)" /> at each spatial location, and the amber box performs a hard nearest-neighbor
                lookup (<code>argmin</code>) against <MathFormula tex="K" /> learned codebook vectors{' '}
                <MathFormula tex="e_k" /> to output a discrete token <MathFormula tex="z_q = e_{k^*}" />. Because{' '}
                <code>argmin</code> is a piecewise-constant step function, its true derivative is zero everywhere —
                completely blocking backprop from the decoder back to the encoder.
              </p>
              <p>
                Follow the dashed red arrow at the bottom to see the fix: the{' '}
                <strong>Straight-Through Estimator (STE)</strong> simply copies the decoder’s incoming gradient{' '}
                <MathFormula tex="\partial L/\partial z_q" /> straight onto <MathFormula tex="z_e" />. In PyTorch that
                is one clever line: <code>z_st = z_e + (z_q - z_e).detach()</code> (exact value <MathFormula tex="z_q" />{' '}
                forward, exact identity gradient backward). Because STE gives zero gradient directly to{' '}
                <MathFormula tex="e_{k^*}" />, the three-term loss adds a codebook term and a commitment term{' '}
                <MathFormula tex="\beta \approx 0.25" /> so encoder features and table vectors stay aligned — though
                unvisited codes can still freeze and die at large <MathFormula tex="K" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Neural Discrete Representation Learning (VQ-VAE)',
              authors: 'van den Oord, Vinyals, Kavukcuoglu',
              venue: 'NeurIPS',
              year: 2017,
            },
          ],
        },
        {
          id: 'dl09-fsq-lfq-bsq-evolution',
          title: 'FSQ, LFQ (MAGVIT-v2) & BSQ: Eliminating the Explicit Codebook',
          subtitle: 'Stage 5 · Verified ICLR 2024–2025 implicit quantization + VQ vs. FSQ PyTorch side-by-side',
          tag: 'SOTA 2024–2025 · Discrete Tokens',
          fragments: 1,
          takeaway:
            'FSQ (levels [8,5,5,5] = 1,000), LFQ ({−1,+1}^d = 2^d), and BSQ (unit hypersphere + sign) replace fragile nearest-neighbor codebooks with parameter-free bounded scalar/binary grids.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Explicit VQ-VAE vs. Lookup-Free FSQ (Mentzer et al., ICLR 2024)"
                filename="vq_vs_fsq.py"
                language="python"
                code={VQ_VS_FSQ_CODE}
                steps={[
                  {
                    title: 'VQ O(N·K·D) lookup',
                    lines: [1, 2, 3, 4, 5],
                    explanation:
                      'Explicitly allocates K×D learned embeddings and runs pairwise distance lookup. At K = 262,144, cdist and sparse gradient updates explode memory and collapse.',
                    tag: 'VQ-VAE',
                  },
                  {
                    title: 'VQ auxiliary losses',
                    lines: [7, 8, 9, 10],
                    explanation:
                      'Must tune commitment weight β, EMA decay, and dead-code restarts alongside STE to keep e_k and z_e synchronized.',
                    tag: 'FRAGILE',
                  },
                  {
                    title: 'FSQ implicit grid',
                    lines: [12, 13, 14, 15, 16, 17],
                    explanation:
                      'Projects to tiny d = 4–6 dims and bounds each axis independently! Levels (8, 5, 5, 5) yield 8×5×5×5 = 1,000 implicit codes; (8, 6, 5) = 240; (7, 5, 5, 5, 5) = 4,375 — ZERO lookup table!',
                    tag: 'FSQ (ICLR 24)',
                  },
                  {
                    title: 'FSQ rounding + STE',
                    lines: [18, 19, 20, 21],
                    explanation:
                      'Simple round() + STE passes gradients cleanly across every axis simultaneously. Every grid cell is reachable with ZERO dead-code heuristics and ZERO commitment loss!',
                    tag: 'SIMPLE',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>FSQ — Finite Scalar Quantization (ICLR 2024)</div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Mentzer et al. (Google, arXiv:2309.15505). Bounded scalar rounding to{' '}
                      <MathFormula tex="\prod L_i" /> implicit codes in <MathFormula tex="d \le 8" />. Zero auxiliary
                      losses; ~100% codebook usage out of the box!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>LFQ — Lookup-Free Quantization / MAGVIT-v2 (ICLR 2024)</div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Yu et al. (arXiv:2310.05737). Binary <MathFormula tex="\mathrm{sign}(z_i) \in \{-1,+1\}^d" />{' '}
                      yields <MathFormula tex="2^{18} = 262{,}144" /> codes! Uses entropy penalty (per-sample sharp,
                      batch-average uniform) so AR LMs beat diffusion.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>BSQ — Binary Spherical Quantization (ICLR 2025)</div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Zhao et al. (UT Austin, arXiv:2406.07548). Projects onto the <strong>unit hypersphere</strong>{' '}
                      (<MathFormula tex="L_2" />-norm) before binary sign quantization — tighter quantization error
                      bounds and up to 100× video compression.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the Python comparison line by line: the top function (<code>vq_quantize_ste</code>) has to
                store an explicit <MathFormula tex="K \times D" /> matrix, compute expensive pairwise distances with{' '}
                <code>torch.cdist</code>, and juggle both codebook and commitment losses just to keep embeddings from
                drifting or dying. Now look at <code>fsq_quantize_ste</code> right below it: there is{' '}
                <strong>no embedding table at all</strong>! It projects features down to a few scalars (here{' '}
                <MathFormula tex="d = 4" />), squashes them smoothly into bounded intervals with{' '}
                <code>tanh</code>, snaps each coordinate to the nearest integer with <code>torch.round</code>, and
                applies the exact same one-line STE trick.
              </p>
              <p>
                Look at the three cards below to see the geometric progression across 2024–2025: <strong>VQ</strong>{' '}
                places learned points anywhere in <MathFormula tex="\mathbb{R}^D" /> (flexible, yet prone to collapse);{' '}
                <strong>FSQ (Finite Scalar Quantization)</strong> snaps to a tiny fixed integer grid of size{' '}
                <MathFormula tex="\prod L_i" />; <strong>LFQ (Lookup-Free Quantization)</strong> picks corners of a
                binary hypercube <MathFormula tex="\{-1,+1\}^d" />; and <strong>BSQ (Binary Spherical
                Quantization)</strong> L2-normalizes onto the unit sphere first so every code sits at equal radius with
                a tighter quantization error bound.
              </p>
            </>
          ),
          references: [
            {
              label: 'Finite Scalar Quantization: VQ-VAE Made Simple',
              authors: 'Mentzer, Minnen, Agustsson, Tschannen',
              venue: 'ICLR (arXiv:2309.15505)',
              year: 2024,
            },
            {
              label: 'Language Model Beats Diffusion — Tokenizer is Key to Visual Generation (MAGVIT-v2)',
              authors: 'Yu et al.',
              venue: 'ICLR (arXiv:2310.05737)',
              year: 2024,
            },
            {
              label: 'Image and Video Tokenization with Binary Spherical Quantization',
              authors: 'Zhao, Xiong, Krähenbühl',
              venue: 'ICLR (arXiv:2406.07548)',
              year: 2025,
            },
          ],
        },
        {
          id: 'dl09-modern-flows-tarflow-starflow',
          title: '2024–2025 Flow Revival: TarFlow, STARFlow & JetFormer',
          subtitle: 'Stage 5 · Transformer Autoregressive Flows beating classic BPD and rivaling diffusion',
          tag: 'SOTA 2025 · Exact Flows',
          fragments: 1,
          takeaway:
            'After years behind diffusion, replacing conv coupling with alternating-direction causal Transformer blocks + Gaussian noise augmentation revived exact-likelihood flows (TarFlow/STARFlow/JetFormer).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>TarFlow — Transformer Autoregressive Flow (Apple, ICML 2025)</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem', lineHeight: 1.55 }}>
                    Zhai et al. (arXiv:2412.06329). Stacks causal <strong>Transformer Masked Autoregressive Flow</strong>{' '}
                    blocks over image patches, <strong>alternating token order</strong> (forward ↔ reverse) across
                    blocks for full global context while keeping exact triangular Jacobians!
                  </p>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)' }}>
                    Key trio: Gaussian noise aug + post-training denoising + flow guidance → SOTA BPD &amp; competitive FID!
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>STARFlow — Scalable Latent TarFlow (Apple, NeurIPS 2025)</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem', lineHeight: 1.55 }}>
                    Gu et al. (arXiv:2506.06276). Scales TarFlow into continuous <strong>pretrained autoencoder
                    latent space</strong> for high-resolution image synthesis using a <strong>deep–shallow</strong>{' '}
                    Transformer block hierarchy (one heavy block + fast shallow blocks).
                  </p>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                    Proves universality of TARFlow blocks + scalable latent guidance!
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>JetFormer — Joint Flow + AR Transformer (DeepMind, ICLR 2025)</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem', lineHeight: 1.55 }}>
                    Tschannen et al. (arXiv:2411.19722). Eliminates separate pretrained VQ-VAEs by coupling a{' '}
                    <strong>Jet normalizing flow</strong> directly to a decoder-only AR Transformer — maximizing exact
                    joint likelihood over raw text and continuous image soft tokens end-to-end.
                  </p>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--purple)' }}>
                    Decaying noise curriculum + GMM output head!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="Why Did Alternating Causal Transformers Unlock Normalizing Flows?">
                  Old RealNVP/Glow coupling split image channels arbitrarily and used narrow local convs — hurting
                  global semantics and forcing huge depth. Causal self-attention naturally gives an{' '}
                  <strong>exact strictly triangular Jacobian</strong> over patches (each patch depends only on earlier
                  patches), while reversing sequence order every block restores bidirectional expressivity. Adding
                  Gaussian noise fixes the disjoint-manifold Jacobian blowup!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and appreciate how neatly this slide bridges normalizing flows and Transformers. Classic
                RealNVP/Glow models forced us to split channels in half and rely on local convolutions, leaving half
                the coordinates frozen in every layer. <strong>TarFlow (Transformer Autoregressive Flow)</strong>{' '}
                realized something remarkably simple: a <em>causal self-attention mask</em> already forces token{' '}
                <MathFormula tex="t" /> to depend strictly on earlier tokens <MathFormula tex="1 \ldots t-1" />. That
                means the Jacobian is automatically lower-triangular, so every single patch gets updated in one parallel
                pass during training with exact log-determinant <MathFormula tex="\sum_t \log|\exp(s_t)|" />!
              </p>
              <p>
                Alternating forward and reverse token orders across stacked blocks restores full global context, while
                adding small Gaussian noise fixes the sharp-manifold Jacobian spikes from Section 9.1.1.{' '}
                <strong>STARFlow</strong> scales that exact recipe into compact autoencoder latent space for
                high-resolution images, and <strong>JetFormer</strong> goes one step further by attaching a Jet flow
                directly to a multimodal text-and-image Transformer — removing the separate pretrained VQ-VAE stage
                altogether.
              </p>
            </>
          ),
          references: [
            {
              label: 'Normalizing Flows are Capable Generative Models (TarFlow)',
              authors: 'Zhai et al.',
              venue: 'ICML (arXiv:2412.06329)',
              year: 2025,
            },
            {
              label: 'STARFlow: Scaling Latent Normalizing Flows for High-resolution Image Synthesis',
              authors: 'Gu et al.',
              venue: 'NeurIPS (arXiv:2506.06276)',
              year: 2025,
            },
            {
              label: 'JetFormer: An Autoregressive Generative Model of Raw Images and Text',
              authors: 'Tschannen, Pinto, Kolesnikov',
              venue: 'ICLR (arXiv:2411.19722)',
              year: 2025,
            },
          ],
        },
        {
          id: 'dl09-flow-vae-tokenizer-metrics',
          title: 'Discrete Tokenizer Engineering: Utilization vs. Vocabulary Scaling',
          subtitle: 'Stage 5/6 · Choosing between VQ, FSQ, LFQ, and BSQ for multimodal LLMs & video',
          tag: 'Production · Tokenizers',
          fragments: 1,
          takeaway:
            'At vocabulary sizes K ≤ 4K, FSQ dominates for zero-tuning simplicity; at K = 64K–262K for multimodal/video LMs, LFQ and BSQ scale with O(d) parameter-free implicit codebooks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Typical Implicit/Active Codebook Utilization & Scaling Ceiling (Normalized Health Score)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Vanilla VQ-VAE (K=16K)', sublabel: 'Learned table, no EMA/reset', value: 28, displayValue: '~28% active', tone: 'danger' },
                  { label: 'VQ-VAE + EMA + Reset', sublabel: 'Needs commit β + heuristic restarts', value: 78, displayValue: '~78% active', tone: 'warn' },
                  { label: 'FSQ [8,5,5,5] (K=1K)', sublabel: '0 aux loss, fixed scalar grid', value: 99, displayValue: '~99% active', tone: 'ok' },
                  { label: 'LFQ Sign (K=262K)', sublabel: '2¹⁸ binary cube + entropy loss', value: 95, displayValue: '~95% active', tone: 'accent' },
                  { label: 'BSQ Hypersphere (K=262K)', sublabel: 'L₂-norm + sign, tight err bound', value: 97, displayValue: '~97% active', tone: 'purple' },
                ]}
                footnote="Qualitative engineering utilization profiles synthesized from VQ-VAE (2017), FSQ (ICLR 2024), MAGVIT-v2 LFQ (ICLR 2024), and BSQ-ViT (ICLR 2025)."
              />
              <Fragment index={1}>
                <Callout kind="production" title="Rule of Thumb for Staff/Principal Multimodal Architects">
                  Need a rock-solid tokenizer fast with <MathFormula tex="K \in [256, 4096]" /> (robotics VQ actions,
                  audio codecs, MaskGIT)? Ship <strong>FSQ</strong> first. Scaling to{' '}
                  <MathFormula tex="K \ge 65{,}536" /> for unified text+image+video AR Transformers? Prefer{' '}
                  <strong>LFQ or BSQ</strong> with entropy regularization — or skip discrete quantization via continuous{' '}
                  <strong>JetFormer / latent Flow</strong> soft tokens!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the horizontal bars in the chart as a practical engineering guide when choosing a discrete image,
                audio, or video tokenizer. A vanilla learned <strong>VQ-VAE</strong> at{' '}
                <MathFormula tex="K = 16\text{K}" /> wastes over 70% of its dictionary on dead, unvisited entries. Even
                adding EMA updates and periodic dead-code restarts typically recovers only ~78% active usage while
                introducing extra tuning knobs that can destabilize long runs.
              </p>
              <p>
                By contrast, the three lookup-free designs all sit above 95% active utilization because their codes are
                defined implicitly by geometry rather than fragile gradient-updated centroids. When choosing among
                them, follow vocabulary size: pick <strong>FSQ</strong> for simplicity up to{' '}
                <MathFormula tex="K \approx 4\text{K}" /> (zero auxiliary losses!). At giant multimodal vocabularies
                like <MathFormula tex="K = 2^{18}" />, switch to <strong>LFQ or BSQ</strong> — you also gain a huge
                bonus in the autoregressive language model head, because predicting <MathFormula tex="2^{18}" />{' '}
                classes can be factored into 18 cheap binary predictions instead of one giant softmax matrix.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-check-fsq-tarflow',
          title: 'Diagnostic Check: FSQ, LFQ & Modern Autoregressive Flows',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.3',
          fragments: 0,
          takeaway:
            'FSQ eliminates explicit learned embeddings and commitment losses by rounding bounded low-D coordinates onto a fixed Cartesian product grid.',
          visual: (
            <CheckQuestion
              scenario="Your team's VQ-VAE video tokenizer (K = 8,192, D = 256) suffers 65% dead codes during training even with commitment loss β = 0.25. A Staff engineer proposes switching to FSQ with levels [8, 8, 8, 4, 4]."
              prompt="How large is the resulting implicit FSQ codebook, and which components from VQ-VAE can be completely deleted?"
              options={[
                {
                  id: 'a',
                  label: 'K = 8×8×8×4×4 = 8,192 implicit codes in d = 5 dims; delete the learned K×D table, argmin lookup, commitment loss, EMA, and dead-code resets',
                  detail: 'Correct! FSQ bounds 5 scalar axes and rounds independently onto fixed levels, yielding 8,192 codes with zero codebook parameters or auxiliary collapse heuristics.',
                },
                {
                  id: 'b',
                  label: 'K = 8 + 8 + 8 + 4 + 4 = 32 discrete codes summed across axes; keep commitment loss β = 0.25, double EMA decay, and run periodic dead-code resets',
                  detail: 'FSQ takes the Cartesian PRODUCT of per-axis levels (8,192), not the sum (32), and completely removes commitment loss and EMA.',
                },
                {
                  id: 'c',
                  label: 'K = 2⁵ = 32 binary sign codes over five latent channels; requires running k-means clustering before every epoch to prevent codebook collapse',
                  detail: '2^d binary codes describe LFQ/BSQ with sign(), whereas FSQ allows arbitrary integer level counts L_i per axis and needs zero k-means.',
                },
                {
                  id: 'd',
                  label: 'K = 8,192 learned embedding vectors stored in a lookup table; still requires exact |det J| Jacobian determinant logging for every video frame',
                  detail: 'FSQ is a discrete autoencoder tokenizer (not a normalizing flow bijection) and has no learned codebook table or Jacobian determinant term.',
                },
              ]}
              correctId="a"
              explanation="FSQ (Mentzer et al., ICLR 2024) maps encoder features down to d = 5 scalars, bounds them smoothly (e.g., tanh), and rounds each axis to fixed discrete levels [8, 8, 8, 4, 4]. Their Cartesian product creates 8×8×8×4×4 = 8,192 implicit codes with zero learned lookup table, zero commitment loss, zero EMA decay, and zero dead-code restarts."
            />
          ),
          notes: (
            <>
              <p>
                Remember that FSQ combines per-axis quantization levels as a Cartesian <em>product</em> rather than a
                sum, and check which VQ-VAE pieces exist solely to keep a learned embedding table alive.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
