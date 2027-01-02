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
import { DiffusionFlowSdeLab } from './labs/DiffusionFlowSdeLab';

const RECTIFIED_FLOW_CODE = `def rectified_flow_step(v_model, x1, cond, opt):
    # x1: (B, C, H, W) data latents; x0: Gaussian noise of identical shape
    B = x1.shape[0]
    x0 = torch.randn_like(x1)
    u = torch.randn(B, device=x1.device)                 # logit-normal t (SD3)
    t = torch.sigmoid(u).view(B, 1, 1, 1)
    x_t = (1 - t) * x0 + t * x1                           # straight interpolation
    v_target = x1 - x0                                    # constant conditional velocity
    loss = F.mse_loss(v_model(x_t, t.flatten(), cond), v_target)
    opt.zero_grad(); loss.backward(); opt.step()
    return loss

@torch.no_grad()
def euler_sample(v_model, shape, cond, n_steps=28, w=1.0):
    x = torch.randn(shape)                                # t = 0: pure noise
    ts = torch.linspace(0.0, 1.0, n_steps + 1)
    for i in range(n_steps):
        t, dt = ts[i], ts[i + 1] - ts[i]
        v_c = v_model(x, t.expand(shape[0]), cond)
        v_u = v_model(x, t.expand(shape[0]), None)
        v = v_u + w * (v_c - v_u)                         # CFG on the velocity field
        x = x + dt * v                                    # Euler step along the ODE
    return x                                              # t = 1: data sample`;

const DIT_BLOCK_CODE = `class DiTBlock(nn.Module):
    def __init__(self, d, n_heads, mlp_ratio=4.0):
        super().__init__()
        self.norm1 = nn.LayerNorm(d, elementwise_affine=False, eps=1e-6)
        self.attn = Attention(d, n_heads, qk_norm=True)
        self.norm2 = nn.LayerNorm(d, elementwise_affine=False, eps=1e-6)
        self.mlp = Mlp(d, int(d * mlp_ratio))
        self.adaLN = nn.Sequential(nn.SiLU(), nn.Linear(d, 6 * d))
        nn.init.zeros_(self.adaLN[-1].weight)             # adaLN-Zero: block = identity at init
        nn.init.zeros_(self.adaLN[-1].bias)

    def forward(self, x, c):
        # x: (B, N, d) latent patch tokens, c: (B, d) timestep + class/pooled-text embedding
        sh1, sc1, g1, sh2, sc2, g2 = self.adaLN(c).unsqueeze(1).chunk(6, dim=-1)
        h = self.norm1(x) * (1 + sc1) + sh1
        x = x + g1 * self.attn(h)                         # gated residual (g1 = 0 at init)
        h = self.norm2(x) * (1 + sc2) + sh2
        x = x + g2 * self.mlp(h)
        return x`;

function FlowCrossingSvg() {
  // x ∈ [−2.5, 2.5] → y ∈ [170, 50]; t ∈ [0, 1] → panel x range
  const yOf = (v: number) => 110 - v * 24;
  const ax0 = 40;
  const ax1 = 360;
  const bx0 = 450;
  const bx1 = 770;
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two straight conditional flow-matching paths that cross at t = 1/3 versus reflowed non-crossing straight paths"
    >
      <rect x="12" y="8" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="26" y="27" fontSize="10" fontWeight="700" fill="var(--warn)">
        A. Independent coupling: straight paths CROSS
      </text>
      <line x1={ax0} y1={yOf(-1)} x2={ax1} y2={yOf(2)} stroke="var(--accent)" strokeWidth="1.8" />
      <line x1={ax0} y1={yOf(1)} x2={ax1} y2={yOf(-2)} stroke="var(--purple)" strokeWidth="1.8" />
      <circle cx={ax0 + (ax1 - ax0) / 3} cy={yOf(0)} r="4.5" fill="var(--danger)" />
      <text x="40" y="46" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        ● crossing at t = 1/3, x = 0: v̄ = ½(3) + ½(−3) = 0
      </text>
      <text x="26" y={yOf(-1) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">−1</text>
      <text x="26" y={yOf(1) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">+1</text>
      <text x={ax1 + 6} y={yOf(2) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">+2</text>
      <text x={ax1 + 6} y={yOf(-2) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">−2</text>
      <text x="26" y="184" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pair A: x₀ = −1 → x₁ = +2 (v = +3) · Pair B: +1 → −2 (v = −3)
      </text>
      <text x="26" y="198" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Marginal v(x,t) = E[x₁ − x₀ | x_t] averages ⇒ curved ODE
      </text>

      <rect x="420" y="8" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="434" y="27" fontSize="10" fontWeight="700" fill="var(--ok)">
        B. Reflowed coupling: non-crossing straight paths
      </text>
      <line x1={bx0} y1={yOf(-1)} x2={bx1} y2={yOf(-2)} stroke="var(--accent)" strokeWidth="1.8" />
      <line x1={bx0} y1={yOf(1)} x2={bx1} y2={yOf(2)} stroke="var(--purple)" strokeWidth="1.8" />
      <text x="436" y={yOf(-1) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">−1</text>
      <text x="436" y={yOf(1) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">+1</text>
      <text x={bx1 + 6} y={yOf(-2) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">−2</text>
      <text x={bx1 + 6} y={yOf(2) + 4} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">+2</text>
      <text x="434" y="184" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Re-paired by ODE endpoints: (−1 → −2), (+1 → +2), v = ∓1
      </text>
      <text x="434" y="198" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        No crossings ⇒ marginal = conditional ⇒ 1 Euler step exact
      </text>
    </svg>
  );
}

function DitMmditSvg() {
  const row1 = ['x (B,N,d)', 'LayerNorm', 'mod γ₁ β₁', 'Self-Attn', '× α₁', '⊕ resid'];
  const row2 = ['x′', 'LayerNorm', 'mod γ₂ β₂', 'MLP 4d', '× α₂', '⊕ resid'];
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DiT adaLN-Zero block dataflow and MMDiT joint text-image attention with modality-specific weights"
    >
      <rect x="12" y="8" width="462" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="26" y="27" fontSize="10" fontWeight="700" fill="var(--accent)">
        A. DiT block with adaLN-Zero (Peebles &amp; Xie, 2023)
      </text>
      {[row1, row2].map((row, r) =>
        row.map((label, i) => {
          const x = 26 + i * 74;
          const y = 42 + r * 54;
          const gate = i === 4;
          return (
            <g key={`${r}-${label}`}>
              <rect
                x={x}
                y={y}
                width="66"
                height="34"
                rx="5"
                fill={gate ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                stroke={gate ? 'var(--warn-border)' : 'var(--border-strong)'}
              />
              <text x={x + 33} y={y + 20} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={gate ? 'var(--warn)' : 'var(--text)'}>
                {label}
              </text>
              {i < 5 && <line x1={x + 66} y1={y + 17} x2={x + 74} y2={y + 17} stroke="var(--text-muted)" strokeWidth="1.2" />}
            </g>
          );
        })
      )}
      <rect x="26" y="152" width="436" height="50" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="38" y="170" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        c = emb(t) + emb(y) → SiLU → Linear(d, 6d) → (β₁, γ₁, α₁, β₂, γ₂, α₂)
      </text>
      <text x="38" y="188" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Final Linear zero-initialized ⇒ α = 0 ⇒ every block starts as identity
      </text>

      <rect x="488" y="8" width="320" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="502" y="27" fontSize="10" fontWeight="700" fill="var(--teal)">
        B. MMDiT joint attention (SD3)
      </text>
      <rect x="502" y="42" width="140" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="514" y="59" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Text tokens (T5/CLIP)</text>
      <text x="514" y="75" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">own W_qkv, MLP, adaLN</text>
      <rect x="654" y="42" width="140" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="666" y="59" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Image patches</text>
      <text x="666" y="75" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">own W_qkv, MLP, adaLN</text>
      <line x1="572" y1="86" x2="610" y2="104" stroke="var(--text-muted)" strokeWidth="1.2" />
      <line x1="724" y1="86" x2="690" y2="104" stroke="var(--text-muted)" strokeWidth="1.2" />
      <rect x="532" y="104" width="232" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="544" y="121" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">softmax over [Q_txt; Q_img][K_txt; K_img]ᵀ</text>
      <text x="544" y="137" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">one attention, bidirectional both ways</text>
      <rect x="502" y="160" width="292" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="514" y="177" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">Split outputs back to two streams;</text>
      <text x="514" y="192" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">pooled text + t drive adaLN in both</text>
    </svg>
  );
}

export const flowMatchingDistillationAndDitTopic: Topic = {
  id: 'dl-10-topic-flow-matching-dit',
  number: '10.2',
  title: 'Flow Matching, Rectified Flows, Few-Step Distillation & Latent Diffusion Transformers',
  summary:
    'Conditional Flow Matching and the straight-path v = x₁ − x₀ objective, path crossing and Rectified-Flow reflow, logit-normal timestep sampling, Progressive Distillation and Consistency Models (CD/CT, iCT, ECT, sCM) for 1–4 step sampling, 2024–2025 one-step methods (DMD2, Shortcut, MeanFlow), latent diffusion with DiT adaLN-Zero and SD3/FLUX MMDiT joint attention, production forensics, and DiffusionFlowSdeLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-10-sec-flow-matching',
      number: '10.2.1',
      title: 'Flow Matching & Rectified Flows: Straight-Line Probability Paths',
      depth: 'mechanism',
      summary:
        'Hand-traceable straight interpolation paths, the Conditional Flow Matching gradient-equivalence theorem, the Gaussian-path bridge back to scores, the rectified-flow training loop with logit-normal timesteps, and path crossing / reflow / minibatch-OT couplings.',
      prerequisites: ['Section 10.1.2 (Probability-Flow ODE)', 'Chapter 9 (Continuous Normalizing Flows)'],
      terms: [
        'Flow Matching (FM)',
        'Conditional Flow Matching (CFM)',
        'Rectified Flow',
        'Velocity Field v(x, t)',
        'Reflow',
        'Coupling π(x₀, x₁)',
        'Logit-Normal Timestep Sampling',
      ],
      slides: [
        {
          id: 'dl10-fm-straight-path-intuition',
          title: 'Straight Lines from Noise to Data: A Two-Pair Worked Example',
          subtitle: 'Stage 1 · x_t = (1 − t)x₀ + t x₁, constant target velocity v = x₁ − x₀, and where crossing appears',
          tag: 'Concept · First Principles',
          fragments: 1,
          takeaway:
            'Flow matching regresses a velocity field onto the constant slope of straight noise→data segments; each conditional path is straight, but where paths cross the network can only learn their average.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FlowCrossingSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Rectified-Flow / Linear-Interpolant Training Target (t = 0 noise, t = 1 data)
                  </div>
                  <MathFormula
                    tex="x_t = (1-t)\,x_0 + t\,x_1,\quad x_0 \sim \mathcal{N}(0,I),\ x_1 \sim p_{\text{data}} \qquad \mathcal{L}_{\text{CFM}}(\theta) = \mathbb{E}_{t,x_0,x_1}\big\|v_\theta(x_t, t) - (x_1 - x_0)\big\|^2"
                    display
                  />
                  <p style={{ fontSize: '0.79rem', margin: '0.35rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>Flow Matching (FM)</strong> trains a time-dependent velocity field <MathFormula tex="v_\theta(x,t)" /> so the ODE <MathFormula tex="dx/dt = v_\theta(x,t)" /> transports noise to data.{' '}
                    <strong>Rectified Flow</strong> picks straight linear segments <MathFormula tex="x_t = (1-t)x_0 + t x_1" /> with constant target velocity <MathFormula tex="x_1 - x_0" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at <strong>Panel A (left)</strong> of the diagram. We pair two noise points with two data points
                using straight segments: the blue path goes <MathFormula tex="x_0 = -1 \to x_1 = +2" /> (velocity{' '}
                <MathFormula tex="v = +3" />) and the purple path goes <MathFormula tex="+1 \to -2" /> (velocity{' '}
                <MathFormula tex="v = -3" />). Notice the red dot where they collide at{' '}
                <MathFormula tex="t = 1/3,\ x = 0" />. Because a deterministic ODE velocity field can output only one
                arrow at that point, the MSE-optimal network predicts the average{' '}
                <MathFormula tex="\bar v = \tfrac12(3) + \tfrac12(-3) = 0" />—bending the marginal trajectories away
                from the crossing.
              </p>
              <p>
                Now contrast <strong>Panel B (right)</strong>: reflow re-pairs each noise point with its own non-crossing
                endpoint (<MathFormula tex="-1 \to -2" /> and <MathFormula tex="+1 \to +2" />). With zero crossings, the
                marginal velocity equals the conditional velocity everywhere, so a single Euler step lands exactly on
                the data.
              </p>
            </>
          ),
          references: [
            { label: 'Flow Matching for Generative Modeling', authors: 'Lipman, Chen, Ben-Hamu, Nickel & Le', venue: 'ICLR', year: 2023 },
            { label: 'Flow Straight and Fast: Learning to Generate and Transfer Data with Rectified Flow', authors: 'Liu, Gong & Liu', venue: 'ICLR', year: 2023 },
          ],
        },
        {
          id: 'dl10-cfm-theorem',
          title: 'The Conditional Flow Matching Theorem: Why Per-Sample Targets Suffice',
          subtitle: 'Stage 2 · Marginal velocity as a posterior average and gradient equivalence of FM and CFM',
          tag: 'Foundations · Theorem',
          fragments: 1,
          takeaway:
            'The intractable marginal velocity u_t(x) = E[u_t(x|x₁) | x_t = x] generates the desired probability path, and regressing onto the tractable conditional velocity has exactly the same θ-gradient.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Flow Matching ≡ Conditional Flow Matching (Lipman et al., 2023)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Marginal Path and Marginal Velocity',
                    tex: 'p_t(x) = \\int p_t(x \\mid x_1)\\, q(x_1)\\, dx_1, \\qquad u_t(x) = \\int u_t(x \\mid x_1)\\,\\frac{p_t(x \\mid x_1)\\,q(x_1)}{p_t(x)}\\, dx_1 = \\mathbb{E}[u_t(x \\mid x_1) \\mid x_t = x]',
                    note: 'By the continuity equation (probability-mass conservation: ∂_t p_t + ∇·(p_t u_t) = 0, linear in p·u), the posterior-average velocity generates the marginal path.',
                  },
                  {
                    label: '2. Intractable FM vs. Tractable CFM Objective',
                    tex: '\\mathcal{L}_{\\text{FM}} = \\mathbb{E}_{t, p_t(x)}\\|v_\\theta(x,t) - u_t(x)\\|^2, \\qquad \\mathcal{L}_{\\text{CFM}} = \\mathbb{E}_{t, q(x_1), p_t(x|x_1)}\\|v_\\theta(x,t) - u_t(x \\mid x_1)\\|^2',
                    note: 'CFM (Conditional Flow Matching) avoids the unknown marginal u_t(x) by regressing directly onto each sample’s closed-form conditional velocity.',
                  },
                  {
                    label: '3. Expand Squares; Match the Cross Term',
                    tex: '\\mathbb{E}_{p_t(x)}\\big[v_\\theta^\\top u_t(x)\\big] = \\mathbb{E}_{q(x_1)\\,p_t(x|x_1)}\\big[v_\\theta^\\top u_t(x \\mid x_1)\\big]',
                    note: 'Direct consequence of step 1; the ‖v_θ‖² terms are identical in both losses.',
                  },
                  {
                    label: '4. Gradient Equivalence',
                    tex: '\\nabla_\\theta \\mathcal{L}_{\\text{FM}}(\\theta) = \\nabla_\\theta \\mathcal{L}_{\\text{CFM}}(\\theta) \\;\\Longrightarrow\\; v_\\theta^* = u_t(x) = \\mathbb{E}[x_1 - x_0 \\mid x_t = x] \\ \\ (\\text{linear path})',
                    note: 'Identical structure to the DSM argument in Section 10.1.2 — the irreducible variance of x₁ − x₀ given x_t keeps the loss above zero.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Bridge to Diffusion: Velocity ↔ Noise ↔ Score on the Linear Gaussian Path
                  </div>
                  <MathFormula
                    tex="v^*(x,t) = \frac{x - \mathbb{E}[x_0 \mid x_t = x]}{t} = \frac{x + (1-t)\,\nabla_x \log p_t(x)}{t}, \qquad \text{since } \mathbb{E}[x_0 \mid x_t] = -(1-t)\,\nabla_x \log p_t(x)"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                With noise at <MathFormula tex="t = 0" />, <MathFormula tex="x_1 - x_0 = (x_t - x_0)/t" />, so the
                optimal velocity is an affine function of the optimal noise predictor — itself (by Tweedie) an affine
                function of the score. <strong>Flow matching with Gaussian source and linear paths is a
                reparameterized diffusion model</strong> with a particular noise schedule (<MathFormula tex="\alpha_t = t,\ \sigma_t = 1-t" />)
                and a particular loss weighting.
              </p>
              <p>
                What FM genuinely adds: (i) freedom to pick <em>any</em> source distribution and any coupling (not just
                Gaussian noise), (ii) a simulation-free CNF objective, and (iii) an ODE-first view in which trajectory
                straightness is the explicit design goal. Albergo &amp; Vanden-Eijnden’s stochastic interpolants (ICLR
                2023) developed the same idea in parallel.
              </p>
            </>
          ),
          references: [
            { label: 'Building Normalizing Flows with Stochastic Interpolants', authors: 'Albergo & Vanden-Eijnden', venue: 'ICLR', year: 2023 },
          ],
        },
        {
          id: 'dl10-rf-code-walkthrough',
          title: 'Rectified-Flow Training & Euler Sampling with Velocity-Space CFG',
          subtitle: 'Stage 3 · Logit-normal timesteps, constant targets and the 28-step Euler loop (SD3 / FLUX style)',
          tag: 'Mechanism · Algorithm',
          fragments: 1,
          takeaway:
            'Rectified-flow training is three lines (sample t, interpolate, regress x₁ − x₀); concentrating t near the middle with a logit-normal density focuses capacity where the velocity is hardest to predict.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Rectified Flow: Training Step & Guided Euler Sampler"
                filename="rectified_flow.py"
                language="python"
                code={RECTIFIED_FLOW_CODE}
                steps={[
                  {
                    title: 'Independent Coupling of Noise and Data',
                    lines: [3, 4],
                    tag: 'Coupling',
                    explanation: 'Each data latent x₁ is paired with a fresh independent Gaussian x₀ — the “1-rectified” independent coupling that produces crossing paths.',
                  },
                  {
                    title: 'Logit-Normal Timestep Density',
                    lines: [5, 6],
                    tag: 'π(t)',
                    explanation: 't = σ(u), u ~ N(0, 1) concentrates samples near t = 0.5 where the velocity target is most ambiguous (Esser et al., 2024).',
                  },
                  {
                    title: 'Straight Interpolation & Constant Velocity Target',
                    lines: [7, 8, 9],
                    tag: 'CFM loss',
                    explanation: 'x_t is a convex combination and the regression target x₁ − x₀ is independent of t, the defining simplification of rectified flow.',
                  },
                  {
                    title: 'Guidance in Velocity Space',
                    lines: [19, 20, 21],
                    tag: 'CFG',
                    explanation: 'CFG applies identically to velocities because v is affine in ε and the score: v_u + w(v_c − v_u).',
                  },
                  {
                    title: 'Euler Integration of dx/dt = v',
                    lines: [16, 17, 18, 22],
                    tag: 'ODE solve',
                    explanation: 'Uniform t grid from noise (0) to data (1); production models usually shift the grid toward high noise at high resolution.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Logit-Normal Timestep Density (Esser et al., ICML 2024)
                  </div>
                  <MathFormula
                    tex="\pi_{\text{ln}}(t; m, s) = \frac{1}{s\sqrt{2\pi}}\,\frac{1}{t(1-t)}\,\exp\!\Big(-\frac{(\mathrm{logit}(t) - m)^2}{2s^2}\Big), \qquad (m, s) = (0, 1) \text{ performed best among tested samplers}"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Note the sign convention: this chapter (and the lab) follows Lipman et al. with{' '}
                <MathFormula tex="t = 0" /> noise and <MathFormula tex="t = 1" /> data. SD3’s paper uses the reversed
                convention (<MathFormula tex="z_t = (1-t)x_0 + t\epsilon" />, data at <MathFormula tex="t=0" />); mixing
                the two conventions silently negates the velocity — a common porting bug.
              </p>
              <p>
                Esser et al. systematically compared rectified flow against EDM, cosine and LDM-linear formulations
                across timestep samplers and found rectified flow with logit-normal sampling consistently competitive or
                best, particularly in the few-step regime — which is why SD3, FLUX.1 and Meta’s Movie Gen adopted flow
                matching.
              </p>
            </>
          ),
          references: [
            { label: 'Scaling Rectified Flow Transformers for High-Resolution Image Synthesis (SD3)', authors: 'Esser et al.', venue: 'ICML', year: 2024 },
          ],
        },
        {
          id: 'dl10-reflow-ot-coupling',
          title: 'Path Crossing, Curvature & Straightening: Reflow and Minibatch-OT Couplings',
          subtitle: 'Stage 4 · Why 1-step Euler lands on the data mean and how coupling choice controls curvature',
          tag: 'Advanced · Transport Geometry',
          fragments: 1,
          takeaway:
            'With an independent coupling, v(x₀, 0) = E[x₁] − x₀, so a single Euler step maps every noise sample to the data mean; reflow and OT couplings reduce crossing, lowering curvature and the NFE needed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Pathology: One Step Lands on the Mean
                  </div>
                  <p style={{ fontSize: '0.84rem', margin: '0 0 0.45rem 0', lineHeight: 1.5 }}>
                    At <MathFormula tex="t = 0" />, x₀ is independent of x₁, so the optimal velocity is{' '}
                    <MathFormula tex="\mathbb{E}[x_1] - x_0" />. One Euler step gives{' '}
                    <MathFormula tex="x_0 + (\mathbb{E}[x_1] - x_0) = \mathbb{E}[x_1]" /> for <em>every</em> seed —
                    exactly Lab preset 4 at N = 1.
                  </p>
                  <MathFormula tex="\text{Euler error} \propto \text{curvature} \times \Delta t" display />
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Fix: Re-Couple, Then Retrain (k-Rectified Flow)
                  </div>
                  <p style={{ fontSize: '0.84rem', margin: '0 0 0.45rem 0', lineHeight: 1.5 }}>
                    <strong>Reflow</strong> simulates the trained ODE to get pairs <MathFormula tex="(x_0, \Phi_1(x_0))" /> and retrains
                    on them (where a <em>coupling</em> <MathFormula tex="\pi(x_0, x_1)" /> is the joint pairing between noise and data). Liu et al. prove non-increasing transport cost and straighter paths.
                  </p>
                  <MathFormula tex="\pi^{k+1} = \mathrm{Law}\big(x_0,\ \mathrm{ODE}_{v^{k}}(x_0)\big), \quad x_0 \sim \mathcal{N}(0,I)" display />
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Reflow Trades Curvature for Synthetic-Data Drift">
                  Reflow trains on the previous model’s <em>generated</em> endpoints, so its quality ceiling is the
                  teacher’s sample quality and errors can compound across rounds.{' '}
                  <strong>Minibatch OT (Optimal Transport) coupling</strong> (Pooladian et al., ICML 2023; Tong et al.,
                  TMLR 2024) instead solves a minimum-cost pairing (Hungarian/Sinkhorn) between real data and noise
                  inside each batch — cheaper and data-faithful, though its gain shrinks in very high dimension with
                  small batches.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does one-step Euler fail with an independent coupling? Because at <MathFormula tex="t = 0" />, the
                noise sample <MathFormula tex="x_0" /> carries zero information about which data mode{' '}
                <MathFormula tex="x_1" /> it was paired with. The MSE-optimal velocity is therefore{' '}
                <MathFormula tex="\mathbb{E}[x_1] - x_0" />, and taking one full step gives{' '}
                <MathFormula tex="x_0 + (\mathbb{E}[x_1] - x_0) = \mathbb{E}[x_1]" />—collapsing every seed onto the
                same blurry data mean.
              </p>
              <p>
                <strong>Reflow</strong> breaks that symmetry by replacing random pairings with deterministic ODE
                endpoints, turning the 1-rectified flow into a much straighter 2-rectified flow. InstaFlow (Liu et al.,
                ICLR 2024) applied this to Stable Diffusion before distilling to one step, proving reflow works best as
                a <em>straightening preconditioner</em>. Alternatively, minibatch OT pairs nearby noise and real data
                on the fly without generating synthetic targets.
              </p>
            </>
          ),
          references: [
            { label: 'InstaFlow: One Step is Enough for High-Quality Diffusion-Based Text-to-Image Generation', authors: 'Liu et al.', venue: 'ICLR', year: 2024 },
            { label: 'Multisample Flow Matching: Straightening Flows with Minibatch Couplings', authors: 'Pooladian et al.', venue: 'ICML', year: 2023 },
            { label: 'Improving and Generalizing Flow-Based Generative Models with Minibatch Optimal Transport', authors: 'Tong et al.', venue: 'TMLR', year: 2024 },
          ],
        },
        {
          id: 'dl10-check-flow-matching',
          title: 'Diagnostic Check: Flow Matching Geometry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'Straight conditional paths do not give a straight marginal ODE; one-step accuracy requires a coupling without crossings.',
          visual: (
            <CheckQuestion
              scenario="A team trains a rectified flow (independent Gaussian–data coupling, v-target x₁ − x₀) on a bimodal dataset. With 50 Euler steps samples are excellent. A PM asks for 1-step sampling, arguing ‘every training path is a straight line, so one Euler step should be exact.’ The 1-step samples all sit between the two modes."
              prompt="Which explanation and remedy are correct?"
              options={[
                {
                  id: 'a',
                  label: 'The velocity network is underfit on straight segments; training 10× longer with lower learning rate makes 1-step Euler samples exact',
                  detail: 'Even the exact minimizer gives v(x₀, 0) = E[x₁] − x₀, so perfect training still lands on the mean.',
                },
                {
                  id: 'b',
                  label: 'Conditional paths cross so v(x₀, 0) = E[x₁] − x₀ averages targets; re-couple via reflow / minibatch-OT or distill for few-step accuracy',
                  detail: 'Correct: the optimal field is a posterior average; only couplings without crossings make the marginal flow straight.',
                },
                {
                  id: 'c',
                  label: 'First-order Euler is numerically unstable for linear flow ODEs; replacing it with a single 4th-order Runge–Kutta step at N = 1 fixes it',
                  detail: 'RK4 needs 4 NFEs and still integrates the curved marginal field; with N = 1 the issue is the field’s curvature, not solver stability.',
                },
                {
                  id: 'd',
                  label: 'Rectified flow requires t = 1 as noise and t = 0 as data; flipping the time convention eliminates path crossings for exact 1-step jumps',
                  detail: 'The time convention is arbitrary; flipping it only negates v and does not remove path crossing.',
                },
              ]}
              correctId="b"
              explanation="The CFM optimum is v*(x, t) = E[x₁ − x₀ | x_t = x]. At t = 0 noise and data are independent under the independent coupling, so v*(x₀, 0) = E[x₁] − x₀ and a unit Euler step returns E[x₁]. Reflow (or minibatch-OT pairing) produces a coupling whose paths do not cross, making the marginal field equal to the straight conditional field; distillation learns the ODE’s solution map directly."
            />
          ),
          notes: (
            <>
              <p>
                Verify in Lab preset 4: set N = 1 with the independent coupling (samples at 0), then toggle reflow.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-10-sec-consistency-distillation',
      number: '10.2.2',
      title: 'Few-Step Generation: Progressive Distillation & Consistency Models',
      depth: 'sota',
      summary:
        'Halving step counts with progressive distillation and guidance distillation, the consistency-function self-consistency property and boundary parameterization, consistency distillation vs. training, instabilities and their iCT/ECT/sCM fixes, and the 2024–2025 one-step landscape (DMD2, ADD/LADD, Shortcut, MeanFlow).',
      prerequisites: ['Sections 10.1.2 and 10.2.1 (PF-ODE trajectories)'],
      terms: [
        'Progressive Distillation',
        'Guidance Distillation',
        'Consistency Function',
        'Consistency Distillation (CD)',
        'Consistency Training (CT)',
        'Distribution Matching Distillation (DMD)',
        'Mode Collapse',
      ],
      slides: [
        {
          id: 'dl10-progressive-distillation',
          title: 'Progressive Distillation: Halving the Step Count Round by Round',
          subtitle: 'Stage 1/3 · Student’s one DDIM step regresses onto the teacher’s two DDIM steps',
          tag: 'Mechanism · Distillation',
          fragments: 1,
          takeaway:
            'Each round trains a student to reproduce two deterministic teacher steps in one; after k rounds an N-step sampler becomes N/2ᵏ steps (e.g. 1024 → 4 in 8 rounds) at modest quality loss.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                  Distillation Target (Salimans &amp; Ho, ICLR 2022) — z_t = α_t x + σ_t ε
                </div>
                <MathFormula
                  tex="z_t \xrightarrow{\text{teacher DDIM}} z_{t'} \xrightarrow{\text{teacher DDIM}} z_{t''}, \qquad \tilde x = \frac{z_{t''} - \frac{\sigma_{t''}}{\sigma_t}\,z_t}{\alpha_{t''} - \frac{\sigma_{t''}}{\sigma_t}\,\alpha_t}, \qquad \mathcal{L} = w(\lambda_t)\,\|\tilde x - \hat x_\eta(z_t)\|^2"
                  display
                />
                <p style={{ fontSize: '0.78rem', margin: '0.35rem 0 0', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                  <strong>Progressive Distillation</strong> trains a student <MathFormula tex="\hat x_\eta" /> to match two deterministic DDIM steps of the teacher in a single jump (<MathFormula tex="\alpha_t" /> = signal weight, <MathFormula tex="\sigma_t" /> = noise scale).
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Hand Trace of Step Budget</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.5 }}>
                    Round 1: 1024 → 512 · Round 2: 512 → 256 · … · Round 8: 8 → 4. Each round initializes the student
                    from the previous student, so total distillation compute is a small fraction of pre-training.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>Why v-Prediction Was Introduced Here</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.5 }}>
                    At 1–4 steps the student must act at SNR ≈ 0, where ε-prediction cannot produce x̂ (division by
                    α_t → 0). v = α_t ε − σ_t x stays well conditioned at both ends.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Guidance Distillation Removes the 2× CFG Cost">
                  Meng et al. (CVPR 2023) first distill the CFG-combined output for a range of{' '}
                  <MathFormula tex="w" /> into a single <MathFormula tex="w" />-conditioned network, then apply
                  progressive distillation. Production text-to-image models (e.g. FLUX.1-dev) ship guidance-distilled
                  weights so that one forward pass per step replaces two.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The formula at the top works backward through the deterministic DDIM update: given two consecutive
                teacher steps <MathFormula tex="z_t \to z_{t'} \to z_{t''}" />, it solves for the unique clean-data
                estimate <MathFormula tex="\tilde x" /> such that one student step from <MathFormula tex="z_t" /> lands
                directly on <MathFormula tex="z_{t''}" />. Determinism is essential here—you can regress cleanly onto an
                ODE endpoint, whereas distilling a stochastic sampler would force the student to average over random
                noise draws.
              </p>
              <p>
                Follow the two cards below: halving the budget across eight short rounds cuts 1024 steps down to 4, and
                switching to <MathFormula tex="v" />-prediction keeps gradients stable even when{' '}
                <MathFormula tex="\mathrm{SNR} \approx 0" />. Finally, <strong>guidance distillation</strong> folds the
                unconditional and conditional CFG passes into one forward pass, halving latency again.
              </p>
            </>
          ),
          references: [
            { label: 'Progressive Distillation for Fast Sampling of Diffusion Models', authors: 'Salimans & Ho', venue: 'ICLR', year: 2022 },
            { label: 'On Distillation of Guided Diffusion Models', authors: 'Meng et al.', venue: 'CVPR', year: 2023 },
          ],
        },
        {
          id: 'dl10-consistency-models-theory',
          title: 'Consistency Models: Learning the PF-ODE’s Solution Map Directly',
          subtitle: 'Stage 2 · Self-consistency, boundary parameterization and the CD / CT objectives',
          tag: 'Foundations · Consistency',
          fragments: 1,
          takeaway:
            'A consistency function maps every point on a PF-ODE trajectory to that trajectory’s origin, f(x_t, t) = x_ε for all t; enforcing agreement between adjacent timesteps yields 1-step generation and optional multistep refinement.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Consistency Function, Parameterization & Training Losses (Song et al., ICML 2023)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Self-Consistency Property',
                    tex: 'f(x_t, t) = f(x_{t\'}, t\') \\quad \\forall\\, t, t\' \\in [\\epsilon, T] \\text{ on the same PF-ODE trajectory}, \\qquad f(x_\\epsilon, \\epsilon) = x_\\epsilon',
                    note: 'The boundary condition pins the function to the identity at the smallest noise level.',
                  },
                  {
                    label: '2. Boundary-Respecting Parameterization',
                    tex: 'f_\\theta(x, t) = c_{\\text{skip}}(t)\\,x + c_{\\text{out}}(t)\\,F_\\theta(x, t), \\qquad c_{\\text{skip}}(\\epsilon) = 1,\\ c_{\\text{out}}(\\epsilon) = 0',
                    note: 'Same EDM-style preconditioning as Section 10.1.3, e.g. c_skip(t) = σ_d²/((t − ε)² + σ_d²).',
                  },
                  {
                    label: '3. Consistency Distillation (CD): One Teacher ODE Step',
                    tex: '\\mathcal{L}_{\\text{CD}} = \\mathbb{E}\\big[\\lambda(t_n)\\, d\\big(f_\\theta(x_{t_{n+1}}, t_{n+1}),\\ f_{\\theta^-}(\\hat x^{\\phi}_{t_n}, t_n)\\big)\\big]',
                    note: 'x̂^φ_{t_n} = one solver step of the pre-trained teacher φ from x_{t_{n+1}}; θ⁻ is a stop-gradient (EMA) copy.',
                  },
                  {
                    label: '4. Consistency Training (CT): No Teacher',
                    tex: 'x_{t_n} = x + t_n z,\\quad x_{t_{n+1}} = x + t_{n+1} z \\quad (\\text{shared } z) \\;\\Longrightarrow\\; \\mathcal{L}_{\\text{CT}} = \\mathbb{E}\\big[\\lambda\\, d\\big(f_\\theta(x_{t_{n+1}}, t_{n+1}),\\ f_{\\theta^-}(x_{t_n}, t_n)\\big)\\big]',
                    note: 'The data point x itself provides an unbiased single-sample score estimate, removing the need for a teacher (error vanishes as the grid refines).',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Multistep Consistency Sampling (trade NFE for quality)
                  </div>
                  <MathFormula
                    tex="\hat x \leftarrow f_\theta(x_T, T); \quad \text{for } \tau \in \{\tau_1 > \tau_2 > \dots\}: \ \ x_\tau = \hat x + \sqrt{\tau^2 - \epsilon^2}\,z, \ \ \hat x \leftarrow f_\theta(x_\tau, \tau)"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast with progressive distillation: PD learns a sequence of ever-larger <em>jumps</em> that must
                compose; a consistency model learns a single function valid at every <MathFormula tex="t" />, so 1-, 2-
                and 4-step sampling all use the same weights. Multistep sampling re-noises the 1-step estimate to an
                intermediate level and denoises again, correcting residual error.
              </p>
              <p>
                Latent Consistency Models (Luo et al., 2023) applied CD in Stable Diffusion’s latent space with
                guidance folded into the teacher ODE, and LCM-LoRA made it a plug-in adapter — the first widely deployed
                2–4 step text-to-image method.
              </p>
            </>
          ),
          references: [
            { label: 'Consistency Models', authors: 'Song, Dhariwal, Chen & Sutskever', venue: 'ICML', year: 2023 },
            { label: 'Latent Consistency Models: Synthesizing High-Resolution Images with Few-Step Inference', authors: 'Luo et al.', venue: 'arXiv:2310.04378', year: 2023 },
          ],
        },
        {
          id: 'dl10-consistency-instabilities',
          title: 'Consistency Training Instabilities & the iCT / ECT / sCM Fixes',
          subtitle: 'Stage 4/5 · EMA-teacher bias, LPIPS dependence, discretization curricula and continuous-time tangents',
          tag: 'Advanced · Optimization Cliffs',
          fragments: 1,
          takeaway:
            'Consistency objectives are self-referential (the target is the network itself), so they are prone to collapse and divergence; stable recipes control the teacher, the metric, the timestep curriculum and the gradient variance of the continuous-time limit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Consistency Training: Failure Modes → Published Fixes (EMA = exp. moving avg · LPIPS = perceptual metric · JVP = Jacobian–vector product)"
                columns={['Property', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'Original CT (2023)',
                    status: 'fault',
                    summary: 'EMA teacher θ⁻ + LPIPS metric; quality lags CD and depends on a learned perceptual network.',
                    state: {
                      Teacher: 'EMA of θ (μ ≈ 0.95+)',
                      Metric: 'LPIPS (ImageNet-trained, leaks features)',
                      'Grid N(k)': 'Hand-tuned schedule',
                      Pathology: 'Biased target, slow convergence',
                    },
                  },
                  {
                    label: 'iCT · Improved CT (Song & Dhariwal, ICLR 2024)',
                    status: 'ok',
                    summary: 'Drop EMA teacher (θ⁻ = stopgrad θ), pseudo-Huber loss, log-normal noise sampling, doubling curriculum for N.',
                    state: {
                      Teacher: 'stopgrad(θ), no EMA',
                      Metric: 'Pseudo-Huber √(‖·‖² + c²) − c',
                      'Grid N(k)': 'Exponential doubling curriculum',
                      Pathology: 'Removed LPIPS dependence',
                    },
                  },
                  {
                    label: 'ECT · Easy CT (Geng et al., ICLR 2025)',
                    status: 'ok',
                    summary: 'Initialize from a pre-trained diffusion model and tighten Δt progressively: CT as diffusion fine-tuning.',
                    state: {
                      Teacher: 'stopgrad(θ), diffusion-initialized',
                      Metric: 'Adaptive weighted L2',
                      'Grid N(k)': 'Δt → 0 continuously',
                      Pathology: 'Large reduction in training cost',
                    },
                  },
                  {
                    label: 'sCM · Scalable Continuous CM (Lu & Song, ICLR 2025)',
                    status: 'ok',
                    summary: 'Continuous-time CM under TrigFlow (cos(t)x₀ + sin(t)z) with tangent normalization and adaptive weighting; scaled to 1.5B params.',
                    state: {
                      Teacher: 'Continuous-time (Δt → 0) JVP tangents',
                      Metric: 'Normalized tangent + adaptive weight',
                      'Grid N(k)': 'None (continuous)',
                      Pathology: 'Stabilized prior continuous-time divergence',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Trivial Solution Is Always Available">
                  A constant function <MathFormula tex="f_\theta(x, t) \equiv c" /> satisfies self-consistency perfectly;
                  only the boundary condition at <MathFormula tex="t = \epsilon" /> rules it out. If{' '}
                  <MathFormula tex="c_{\text{out}}" />/<MathFormula tex="c_{\text{skip}}" /> are mis-specified or the
                  grid is too coarse early in training, the loss can drop while samples collapse — always monitor
                  1-step FID / Recall, never the consistency loss alone.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the four rows of the <code>StateTrace</code> to see why self-referential training—where the
                model chases its own output—needed three waves of fixes. Original CT (fault row) leaned on an{' '}
                <strong>EMA</strong> teacher (biased target) and <strong>LPIPS</strong> (a pretrained perceptual
                network that leaks ImageNet features). <strong>iCT</strong> dropped both in favor of{' '}
                <code>stopgrad(θ)</code>, a robust pseudo-Huber loss, and an exponential grid curriculum.{' '}
                <strong>ECT</strong> showed you can initialize from a pretrained diffusion checkpoint and shrink{' '}
                <MathFormula tex="\Delta t \to 0" /> cheaply.
              </p>
              <p>
                Finally, <strong>sCM</strong> eliminated discrete grids altogether by computing the continuous-time
                derivative <MathFormula tex="\tfrac{d}{dt} f_{\theta^-}(x_t, t)" /> via a Jacobian–vector product (
                <strong>JVP</strong>) along the PF-ODE. TrigFlow’s{' '}
                <MathFormula tex="\cos(t)x_0 + \sin(t)z" /> parameterization plus tangent normalization tamed its
                variance enough to scale cleanly to 1.5B parameters.
              </p>
            </>
          ),
          references: [
            { label: 'Improved Techniques for Training Consistency Models', authors: 'Song & Dhariwal', venue: 'ICLR', year: 2024 },
            { label: 'Consistency Models Made Easy', authors: 'Geng et al.', venue: 'ICLR', year: 2025 },
            { label: 'Simplifying, Stabilizing and Scaling Continuous-Time Consistency Models', authors: 'Lu & Song', venue: 'ICLR', year: 2025 },
          ],
        },
        {
          id: 'dl10-one-step-landscape',
          title: '2024–2025 One-Step Landscape: Distribution Matching, Adversarial, Shortcut & MeanFlow',
          subtitle: 'Stage 5 · Trajectory-matching vs. distribution-matching few-step generators',
          tag: 'SOTA · Few-Step',
          fragments: 1,
          takeaway:
            'Trajectory-matching methods (PD, CM) copy the teacher’s ODE map and inherit its mode coverage; distribution-matching methods (DMD2, ADD/LADD) only need the right output distribution, buying sharper 1–4 step samples at a risk of mode dropping.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Trajectory Matching</div>
                  <ul style={{ fontSize: '0.84rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                    <li><strong>PD / LCM / sCM</strong>: regress onto teacher ODE steps or self-consistency</li>
                    <li><strong>Shortcut models</strong> (Frans et al., ICLR 2025): condition on step size d; enforce s(x,t,2d) = ½[s(x,t,d) + s(x′,t+d,d)]</li>
                    <li><strong>MeanFlow</strong> (Geng et al., 2025): learn average velocity u(z,r,t) via u = v − (t − r)·du/dt</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Distribution Matching</div>
                  <ul style={{ fontSize: '0.84rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                    <li><strong>DMD / DMD2</strong> (Distribution Matching Distillation; Yin et al., CVPR/NeurIPS 2024): reverse-KL gradient = s_fake − s_real</li>
                    <li><strong>ADD / LADD</strong> (Adversarial / Latent Adversarial Diffusion Distillation, Ch. 9): GAN loss + score distillation</li>
                    <li>Risk: reverse-KL / adversarial objectives are mode-seeking ⇒ check Recall</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    DMD Generator Gradient (score difference of noised distributions)
                  </div>
                  <MathFormula
                    tex="\nabla_\theta D_{\mathrm{KL}}\big(p_{\text{fake}} \,\|\, p_{\text{real}}\big) \approx \mathbb{E}_{z, t}\Big[w_t\,\big(s_{\text{fake}}(x_t, t) - s_{\text{real}}(x_t, t)\big)^\top \frac{\partial G_\theta(z)}{\partial \theta}\Big], \quad x_t = \text{noised } G_\theta(z)"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                DMD uses the frozen teacher as <MathFormula tex="s_{\text{real}}" /> and continually trains a second
                diffusion model on the student’s own samples to estimate <MathFormula tex="s_{\text{fake}}" />. DMD2
                removed the costly regression loss of DMD (which needed teacher-generated noise–image pairs), added a
                GAN loss and supported multi-step students.
              </p>
              <p>
                Shortcut models and MeanFlow train one-step generators <em>from scratch</em> (no teacher) by making the
                network aware of the step size or interval it is jumping over — a 2025 trend that blurs the line
                between flow matching and consistency models.
              </p>
            </>
          ),
          references: [
            { label: 'One-step Diffusion with Distribution Matching Distillation', authors: 'Yin et al.', venue: 'CVPR', year: 2024 },
            { label: 'Improved Distribution Matching Distillation for Fast Image Synthesis (DMD2)', authors: 'Yin et al.', venue: 'NeurIPS', year: 2024 },
            { label: 'One Step Diffusion via Shortcut Models', authors: 'Frans, Hafner, Levine & Abbeel', venue: 'ICLR', year: 2025 },
            { label: 'Mean Flows for One-step Generative Modeling', authors: 'Geng et al.', venue: 'arXiv:2505.13447', year: 2025 },
          ],
        },
        {
          id: 'dl10-check-consistency',
          title: 'Diagnostic Check: Few-Step Distillation Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Mode-seeking distillation objectives raise precision but can silently drop modes; always diagnose with Recall, not just FID.',
          visual: (
            <CheckQuestion
              scenario="Two 4-step students are distilled from the same 50-step flow-matching teacher. Student P (consistency distillation) has FID 9.1, Precision 0.71, Recall 0.58. Student Q (DMD-style reverse-KL + GAN loss) has FID 7.8, Precision 0.83, Recall 0.39. The teacher has Precision 0.74, Recall 0.60."
              prompt="Which interpretation is correct?"
              options={[
                {
                  id: 'a',
                  label: 'Student Q is strictly superior on every generation axis because its lower clean-FID proves better fidelity and diversity combined',
                  detail: 'FID collapses fidelity and diversity into one number (Chapter 9); Q’s Recall drop reveals lost coverage.',
                },
                {
                  id: 'b',
                  label: 'Student P must have diverged during distillation because consistency models inherently collapse diversity below teacher Recall',
                  detail: 'P’s Recall (0.58) is close to the teacher’s 0.60; trajectory matching inherits the teacher’s coverage.',
                },
                {
                  id: 'c',
                  label: 'Q traded coverage for sharpness (reverse-KL/GAN is mode-seeking: P ↑, R ↓), while P’s trajectory matching keeps teacher mode coverage',
                  detail: 'Correct: this is the canonical distribution-matching vs. trajectory-matching trade-off (P achieves 0.58 Recall at slightly lower sharpness than Q).',
                },
                {
                  id: 'd',
                  label: 'Both 4-step students represent the same target distribution up to noise because their inference NFE budget is identical at 4 steps',
                  detail: 'Equal NFE does not imply equal distributions; the objectives differ fundamentally.',
                },
              ]}
              correctId="c"
              explanation="Reverse KL D_KL(p_fake ‖ p_real) heavily penalizes generating where the data has no mass but barely penalizes missing modes, and GAN losses are similarly mode-seeking — so Q becomes sharper (Precision ↑) yet narrower (Recall ↓), which can lower FID. Consistency distillation follows the teacher’s ODE map from every noise seed, so it inherits the teacher’s coverage."
            />
          ),
          notes: (
            <>
              <p>
                In practice teams often combine both: a trajectory or regression term anchors coverage, and a small
                adversarial/DMD term restores sharpness.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-10-sec-latent-dit-production',
      number: '10.2.3',
      title: 'Latent Diffusion Transformers (DiT, MMDiT) & Production Forensics',
      depth: 'internals',
      summary:
        'Latent compression and token-count arithmetic, the DiT adaLN-Zero block, SD3/FLUX MMDiT text–image joint attention, representation alignment and deep-compression autoencoders, production failure forensics, and the interactive DiffusionFlowSdeLab.',
      prerequisites: ['Chapter 6 (Transformer blocks, QK-Norm)', 'Chapter 9 (VAE / VQ autoencoders)'],
      terms: [
        'Latent Diffusion Model (LDM)',
        'Diffusion Transformer (DiT)',
        'adaLN-Zero',
        'MMDiT',
        'Patchification',
        'REPA',
        'Timestep Shift',
      ],
      slides: [
        {
          id: 'dl10-latent-diffusion-token-arithmetic',
          title: 'Latent Diffusion: Spending Compute on Semantics, Not Pixels',
          subtitle: 'Stage 3 · Autoencoder compression factor f, latent channels C, patch size p and the N² attention bill',
          tag: 'Mechanism · Tensor Shapes',
          fragments: 1,
          takeaway:
            'An autoencoder with downsampling f and patch size p turns an H×W image into N = HW/(fp)² tokens; because attention cost scales as N², the autoencoder’s compression is the dominant lever on diffusion-transformer cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Sequence Length N for a 1024×1024 Image (linear scale)"
                defaultScale="linear"
                items={[
                  { label: 'Pixel-space DiT, p = 16', sublabel: '1024² / 16²', value: 4096, displayValue: '4,096 tokens · 768 values/token', tone: 'danger' },
                  { label: 'SD-VAE f=8, C=4, p=2', sublabel: '128×128×4 latent → (64)²', value: 4096, displayValue: '4,096 tokens · 16 values/token', tone: 'warn' },
                  { label: 'SD3 VAE f=8, C=16, p=2', sublabel: '128×128×16 latent → (64)²', value: 4096, displayValue: '4,096 tokens · 64 values/token', tone: 'accent' },
                  { label: 'DC-AE f=32, C=32, p=1', sublabel: '32×32×32 latent (Sana)', value: 1024, displayValue: '1,024 tokens (16× cheaper attn)', tone: 'ok' },
                ]}
                footnote="Values/token = p²·C (or p²·3 in pixel space). Latent models keep N manageable while making each token a perceptually compressed, semantically dense unit."
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    LDM (Latent Diffusion Model) Objective &amp; Tensor Shape Pipeline (Rombach et al., CVPR 2022)
                  </div>
                  <MathFormula
                    tex="(B, 3, H, W) \xrightarrow{\mathcal{E}} (B, C, H/f, W/f) \xrightarrow{\text{patch } p\times p} (B, N_p, D), \qquad N_p = \frac{HW}{(fp)^2}, \qquad \text{attn FLOPs} \propto N_p^2 D"
                    display
                  />
                  <p style={{ fontSize: '0.79rem', margin: '0.35rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>Latent Diffusion</strong> runs denoising inside a frozen perceptual autoencoder’s compressed space <MathFormula tex="z_0 = \mathcal{E}(x)" /> instead of raw RGB pixels.{' '}
                    <MathFormula tex="B" /> = batch size, <MathFormula tex="C" /> = latent channels, <MathFormula tex="f" /> = spatial downsampling factor,{' '}
                    <MathFormula tex="p" /> = patch side length, <MathFormula tex="N_p" /> = patch tokens, <MathFormula tex="D" /> = Transformer width.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four linear-scale bars in the <code>MetricChart</code> from top to bottom for a 1024×1024
                image. Pixel-space DiT with <MathFormula tex="p = 16" /> (red) yields 4,096 tokens of 768 raw RGB values
                each; SD-VAE (<MathFormula tex="f=8, C=4, p=2" />, amber) keeps the same 4,096 tokens while shrinking
                each token to 16 perceptual values; SD3’s 16-channel VAE (blue) keeps 4,096 tokens but raises per-token
                capacity to 64 values for crisper text and faces.
              </p>
              <p>
                Only when compression jumps to <MathFormula tex="f = 32" /> in Sana’s Deep Compression Autoencoder
                (green, DC-AE) does sequence length drop 4× to 1,024 tokens—cutting quadratic attention FLOPs by 16× and
                making 4K generation feasible on a laptop GPU.
              </p>
            </>
          ),
          references: [
            { label: 'High-Resolution Image Synthesis with Latent Diffusion Models', authors: 'Rombach et al.', venue: 'CVPR', year: 2022 },
            { label: 'SANA: Efficient High-Resolution Image Synthesis with Linear Diffusion Transformers', authors: 'Xie et al.', venue: 'ICLR', year: 2025 },
            { label: 'Deep Compression Autoencoder for Efficient High-Resolution Diffusion Models', authors: 'Chen et al.', venue: 'ICLR', year: 2025 },
          ],
        },
        {
          id: 'dl10-dit-adaln-zero',
          title: 'DiT Block Internals: adaLN-Zero Conditioning',
          subtitle: 'Stage 3 · Regressed scale/shift/gate per block and identity initialization (Peebles & Xie, ICCV 2023)',
          tag: 'Internals · Architecture',
          fragments: 1,
          takeaway:
            'adaLN-Zero regresses per-block (shift, scale, gate) vectors from the timestep/class embedding and zero-initializes the gates, so every residual block starts as the identity — the conditioning scheme that beat cross-attention and in-context tokens for class-conditional DiT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="DiT Block with adaLN-Zero"
                filename="dit_block.py"
                language="python"
                code={DIT_BLOCK_CODE}
                steps={[
                  {
                    title: 'Parameter-Free LayerNorm',
                    lines: [4, 6],
                    tag: 'Norm',
                    explanation: 'elementwise_affine=False: the affine scale and shift are not static parameters but are predicted from the conditioning vector c.',
                  },
                  {
                    title: 'Conditioning MLP → 6·d Modulation Vector',
                    lines: [8],
                    tag: 'adaLN',
                    explanation: 'SiLU + Linear maps c ∈ ℝ^d to (shift₁, scale₁, gate₁, shift₂, scale₂, gate₂), each ∈ ℝ^d, broadcast over all N tokens.',
                  },
                  {
                    title: 'Zero Initialization ⇒ Identity Blocks',
                    lines: [9, 10],
                    tag: 'Zero',
                    explanation: 'With zero weights and bias, all gates are 0 at init, so x ← x + 0·f(x): the deep network starts as an identity map, stabilizing early training.',
                  },
                  {
                    title: 'Modulated Attention & MLP with Gated Residuals',
                    lines: [14, 15, 16, 17, 18],
                    tag: 'Forward',
                    explanation: 'h = LN(x)(1 + scale) + shift feeds attention / MLP; outputs are multiplied by learned gates before the residual add.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    adaLN-Zero Equations · DiT-XL/2: 28 blocks, d = 1152, 16 heads, p = 2, ≈ 675M params
                  </div>
                  <MathFormula
                    tex="x \leftarrow x + \alpha_1(c) \odot \mathrm{Attn}\big(\mathrm{LN}(x)\odot(1+\gamma_1(c)) + \beta_1(c)\big), \qquad x \leftarrow x + \alpha_2(c) \odot \mathrm{MLP}\big(\mathrm{LN}(x)\odot(1+\gamma_2(c)) + \beta_2(c)\big)"
                    display
                  />
                  <p style={{ fontSize: '0.78rem', margin: '0.35rem 0 0', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                    <strong>DiT (Diffusion Transformer)</strong> replaces the U-Net with a Transformer over latent patch tokens.{' '}
                    <strong>adaLN-Zero</strong> = adaptive LayerNorm whose scale <MathFormula tex="\gamma" />, shift <MathFormula tex="\beta" />, and residual gate <MathFormula tex="\alpha" /> are predicted from conditioning <MathFormula tex="c" /> with zero-initialized gates (<MathFormula tex="\alpha = 0" /> at init ⇒ identity block).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Peebles &amp; Xie compared in-context conditioning (extra tokens), cross-attention, adaLN, and adaLN-Zero:
                adaLN-Zero gave the best FID at the lowest extra compute, and FID improved steadily with Gflops across
                model sizes and patch sizes — the first clean scaling result for diffusion backbones. DiT-XL/2 reached
                FID 2.27 on class-conditional ImageNet 256×256 with CFG.
              </p>
              <p>
                <strong>REPA</strong> (Yu et al., ICLR 2025) adds a cheap auxiliary loss aligning an early DiT/SiT hidden
                layer (through a small MLP) with frozen DINOv2 features of the clean image, reporting more than an order
                of magnitude faster convergence — evidence that diffusion transformers spend much of training
                re-discovering self-supervised representations (Chapter 8).
              </p>
            </>
          ),
          references: [
            { label: 'Scalable Diffusion Models with Transformers (DiT)', authors: 'Peebles & Xie', venue: 'ICCV', year: 2023 },
            { label: 'Representation Alignment for Generation: Training Diffusion Transformers Is Easier Than You Think (REPA)', authors: 'Yu et al.', venue: 'ICLR', year: 2025 },
          ],
        },
        {
          id: 'dl10-mmdit-joint-attention',
          title: 'MMDiT: Text–Image Joint Attention with Modality-Specific Weights',
          subtitle: 'Stage 3/5 · SD3 two-stream blocks, FLUX.1 double/single-stream hybrids and QK-Norm stability',
          tag: 'SOTA · Multimodal DiT',
          fragments: 1,
          takeaway:
            'MMDiT keeps separate weights for text and image tokens but concatenates their sequences for a single bidirectional attention, letting text representations be updated by the image (unlike one-way cross-attention).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DitMmditSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Joint Attention over the Concatenated Sequence (N_txt + N_img tokens)
                  </div>
                  <MathFormula
                    tex="Q = \begin{bmatrix} \mathrm{RMSNorm}(H_{\text{txt}} W_Q^{\text{txt}}) \\ \mathrm{RMSNorm}(H_{\text{img}} W_Q^{\text{img}}) \end{bmatrix},\ \ K, V \text{ analogously}, \qquad O = \mathrm{softmax}\!\Big(\frac{QK^\top}{\sqrt{d_h}}\Big)V \ \to\ [O_{\text{txt}};\ O_{\text{img}}]"
                    display
                  />
                  <p style={{ fontSize: '0.78rem', margin: '0.35rem 0 0', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                    <strong>MMDiT (Multimodal DiT)</strong> keeps separate weights for text (T5/CLIP embeddings) and image patches, then concatenates them inside one shared bidirectional attention. <strong>QK-Norm</strong> (RMSNorm on Q and K) caps attention-logit growth in mixed precision.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both panels of the diagram. On the left, <strong>Panel A</strong> shows a single DiT block: the
                purple box at the bottom maps <MathFormula tex="\mathrm{emb}(t) + \mathrm{emb}(y)" /> into six
                modulation vectors driving scale/shift and the amber zero-initialized gates (<MathFormula tex="\alpha_1, \alpha_2" />).
                On the right, <strong>Panel B</strong> shows SD3’s <strong>MMDiT</strong>: blue text tokens
                (CLIP-L/G + T5-XXL) and green image patches use separate projections, meet inside the teal joint
                attention block for bidirectional updates, then split back into two streams.
              </p>
              <p>
                High-res mixed-precision training suffered attention-logit growth until SD3 added{' '}
                <strong>QK-Norm</strong> (RMSNorm on Q and K, Chapter 6). FLUX.1 (2024) mixes double-stream MMDiT blocks
                with shared-weight single-stream blocks, and video families like Movie Gen (2024) and Wan (2025) extend
                this exact flow-matching DiT pattern to spatiotemporal patches.
              </p>
            </>
          ),
          references: [
            { label: 'Scaling Rectified Flow Transformers for High-Resolution Image Synthesis (SD3)', authors: 'Esser et al.', venue: 'ICML', year: 2024 },
            { label: 'Movie Gen: A Cast of Media Foundation Models', authors: 'Polyak et al. (Meta)', venue: 'arXiv:2410.13720', year: 2024 },
            { label: 'Wan: Open and Advanced Large-Scale Video Generative Models', authors: 'Wan Team (Alibaba)', venue: 'arXiv:2503.20314', year: 2025 },
          ],
        },
        {
          id: 'dl10-production-forensics',
          title: 'Production Forensics: Scaling a Rectified-Flow MMDiT from 256² to 1024²',
          subtitle: 'Stage 6 · Loss curves, eval diagnostics and the fixes that a staff engineer reaches for first',
          tag: 'Production · Diagnostics',
          fragments: 1,
          takeaway:
            'Most diffusion-transformer failures are not objective failures: they are schedule/resolution mismatches, attention-logit instabilities, guidance miscalibration or mode-seeking distillation — each with a distinct signature in the eval suite.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Incident Timeline: 2B-Parameter Text-to-Image MMDiT"
                columns={['Property', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'Stage A · 256² pre-training',
                    status: 'ok',
                    summary: 'Rectified flow, logit-normal t, BF16, 16-channel VAE latents; loss plateaus as expected (irreducible CFM variance).',
                    state: {
                      Symptom: 'None — healthy',
                      'Eval Signal': 'FID ↓ steadily, CLIP-score ↑',
                      'Root Cause': '—',
                      Fix: '—',
                    },
                  },
                  {
                    label: 'Stage B · 1024² fine-tune, step 3k',
                    status: 'fault',
                    summary: 'Sudden loss spikes then NaNs; max attention logit climbs past 60.',
                    state: {
                      Symptom: 'Loss spikes / NaN',
                      'Eval Signal': 'Attention entropy collapse',
                      'Root Cause': '4× more tokens + BF16 logit growth',
                      Fix: 'QK-RMSNorm, lower LR, warm restart',
                    },
                  },
                  {
                    label: 'Stage C · 1024² samples',
                    status: 'fault',
                    summary: 'Duplicated subjects and broken global layouts, fine local texture.',
                    state: {
                      Symptom: 'Duplicated / tiled objects',
                      'Eval Signal': 'Good patch-FID, bad global FID',
                      'Root Cause': 'No resolution-dependent timestep shift',
                      Fix: 'Shift t toward high noise for larger N',
                    },
                  },
                  {
                    label: 'Stage D · 4-step DMD2 student',
                    status: 'fault',
                    summary: 'Product demo looks great; diversity reviewers flag identical faces and poses.',
                    state: {
                      Symptom: 'Same composition across seeds',
                      'Eval Signal': 'Precision 0.84, Recall 0.31',
                      'Root Cause': 'Mode-seeking reverse-KL + high-w teacher',
                      Fix: 'Guidance interval in teacher, regression anchor',
                    },
                  },
                  {
                    label: 'Stage E · Ship configuration',
                    status: 'ok',
                    summary: '28-step guided Euler for quality tier; 4-step distilled student for latency tier.',
                    state: {
                      Symptom: 'Resolved',
                      'Eval Signal': 'P/R balanced, human-pref win-rate ↑',
                      'Root Cause': '—',
                      Fix: 'Monitor P/R + logit norms per release',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Eval Suite a Principal Engineer Insists On">
                  Track FID <em>and</em> Precision/Recall (Chapter 9), prompt-alignment scores (CLIP-score / GenEval-style
                  compositional checks), human preference win-rates, per-noise-level validation loss (a fixed set of{' '}
                  <MathFormula tex="t" /> values — the aggregate loss hides regressions at specific noise levels), and
                  max attention-logit / activation-norm telemetry during every resolution or precision change.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the five incident stages of the <code>StateTrace</code> as a{' '}
                <strong>signature → root cause → fix</strong> diagnostic checklist. After healthy 256² pre-training
                (Stage A), scaling to 1024² quadruples sequence length and triggers BF16 loss spikes/NaNs as max
                attention logits pass 60 (Stage B)—cured with QK-RMSNorm. Even once stable, Stage C shows duplicated
                subjects (good patch-FID, bad global FID) because more correlated tokens raise effective SNR unless you
                apply a resolution-dependent timestep shift.
              </p>
              <p>
                Finally, Stage D’s 4-step DMD2 student looks sharp in demos yet collapses Recall from 0.60 to 0.31—the
                classic signature of mode-seeking reverse-KL plus high teacher CFG. Stage E resolves it with a
                mid-noise guidance interval and regression anchor, while shipping both quality and latency tiers.
              </p>
            </>
          ),
          references: [
            { label: 'Scaling Rectified Flow Transformers for High-Resolution Image Synthesis (SD3)', authors: 'Esser et al.', venue: 'ICML', year: 2024 },
          ],
        },
        {
          id: 'dl10-interactive-diffusion-flow-lab',
          title: 'Interactive Simulator: Forward Marginals, SDE vs. ODE, CFG & Rectified Flow',
          subtitle: 'Stage 6 · Predict → Observe → Explain on an exact 1D bimodal data distribution',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'With an analytically exact score on a 1D Gaussian mixture, every phenomenon in this chapter — Tweedie flattening, ODE vs. SDE step sensitivity, CFG overshoot and flow-path crossing — becomes directly observable.',
          visual: <DiffusionFlowSdeLab />,
          notes: (
            <>
              <p>Step through all four presets inside <code>DiffusionFlowSdeLab</code>:</p>
              <ol>
                <li>
                  <strong>Forward &amp; Tweedie:</strong> drag <MathFormula tex="t" /> from 0.02 to 1.0 and watch the
                  denoiser <MathFormula tex="\mathbb{E}[x_0 \mid x_t]" /> morph from a sharp step between{' '}
                  <MathFormula tex="\pm\mu" /> into a flat line at the data mean.
                </li>
                <li>
                  <strong>Reverse SDE vs. PF-ODE:</strong> with the exact score and <MathFormula tex="N = 4" />, compare
                  per-mode spread and valley leakage for <MathFormula tex="\eta = 0" /> vs. <MathFormula tex="\eta = 1" />;
                  then raise N to 50 and watch both converge.
                </li>
                <li>
                  <strong>CFG:</strong> raise <MathFormula tex="w" /> from 1 to 6: target-mode fraction → 100% while the
                  sample mean overshoots <MathFormula tex="+\mu" />.
                </li>
                <li>
                  <strong>Flow vs. Reflow:</strong> at <MathFormula tex="N = 1" /> independent coupling collapses to the
                  mean; reflowed straight couplings land on the modes.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dl10-check-dit-production',
          title: 'Diagnostic Check: DiT Architecture & Scaling Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.3',
          fragments: 0,
          takeaway:
            'adaLN-Zero identity initialization and QK-Norm are the two cheapest stability levers in diffusion transformers.',
          visual: (
            <CheckQuestion
              scenario="A team re-implements a 28-block DiT but initializes the adaLN modulation Linear with default Kaiming weights (not zeros) and omits QK-Norm. At 256² training is slow and noisy for the first 50k steps; after moving to 1024² (16× more tokens than 256² at the same patch size) the loss diverges within a few thousand steps."
              prompt="Which diagnosis is most accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Non-zero adaLN init stacks random gated residuals across 28 blocks, while 16× more tokens grow attention logits; fix with zero-init gates and QK-Norm',
                  detail: 'Correct: adaLN-Zero makes each block an identity at init (avoiding slow early training from random residuals across 28 blocks), and QK-Norm bounds query/key norms at 1024² (SD3).',
                },
                {
                  id: 'b',
                  label: 'DiT requires cross-attention layers for conditioning because scalar adaLN modulation cannot encode high-resolution timestep embeddings accurately',
                  detail: 'adaLN-Zero is DiT’s best-performing conditioning for timestep and class; cross-attention is optional for long text sequences.',
                },
                {
                  id: 'c',
                  label: 'Patch size p = 2 produces too many spatial tokens at 1024²; switching to p = 16 cures the attention divergence with zero loss in fine detail',
                  detail: 'Larger patches cut tokens but lose detail (DiT shows FID worsens with larger p); it would not address logit growth at the root.',
                },
                {
                  id: 'd',
                  label: 'Rectified flow velocity targets become numerically unstable at 1024²; reverting the loss to ε-prediction DDPM eliminates the logit divergence',
                  detail: 'The objective is not the cause; SD3 trains rectified flow at 1024² stably once QK-Norm is added.',
                },
              ]}
              correctId="a"
              explanation="Zero-initializing the modulation layer makes every gate α = 0 so the 28-block network begins as the identity and learns residual updates gradually; random init injects large random residuals into every block. At 1024² the sequence is 16× longer and BF16 attention logits can grow until softmax saturates and gradients explode — per-head RMSNorm on Q and K bounds the logits independent of weight-norm drift."
            />
          ),
          notes: (
            <>
              <p>
                Both fixes are architectural one-liners, which is why they appear in essentially every modern diffusion
                transformer (SD3, FLUX.1, Sana, Movie Gen).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
