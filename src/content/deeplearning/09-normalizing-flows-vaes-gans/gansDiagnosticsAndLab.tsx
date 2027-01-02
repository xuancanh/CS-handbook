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
import { ElboVaeGanLab } from './labs/ElboVaeGanLab';

const WGAN_GP_CODE = `def wgan_gp_critic_step(critic, opt_d, x_real: Tensor, x_fake: Tensor,
                        lam_gp: float = 10.0) -> tuple[Tensor, Tensor]:
    """WGAN-GP critic update: NO BatchNorm allowed inside critic!"""
    B = x_real.shape[0]
    x_fake = x_fake.detach()                        # freeze generator G

    # 1. Sample random interpolation points along straight coupling lines
    eps = torch.rand(B, 1, 1, 1, device=x_real.device)   # U[0, 1] per sample
    x_hat = (eps * x_real + (1.0 - eps) * x_fake).requires_grad_(True)

    # 2. Compute critic scores on interpolated samples + exact input grad
    d_hat = critic(x_hat)                           # shape: (B, 1) — unbounded!
    grads = torch.autograd.grad(
        outputs=d_hat, inputs=x_hat,
        grad_outputs=torch.ones_like(d_hat),
        create_graph=True, retain_graph=True,       # MUST keep graph for 2nd deriv!
    )[0]                                            # shape: (B, C, H, W)

    # 3. Two-sided 1-Lipschitz penalty enforcing ||grad_x f(x_hat)||_2 == 1
    grad_norm = grads.flatten(1).norm(2, dim=1)     # (B,)
    gp = ((grad_norm - 1.0) ** 2).mean()

    # 4. Kantorovich-Rubinstein dual: maximize E[f(real)] - E[f(fake)]
    wasserstein_est = critic(x_real).mean() - critic(x_fake).mean()
    loss_d = -wasserstein_est + lam_gp * gp         # negate to minimize

    opt_d.zero_grad(); loss_d.backward(); opt_d.step()
    return loss_d, wasserstein_est.detach()         # meaningful loss curve!`;

function DisjointManifoldSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Parallel Dirac distributions illustrating JS divergence saturation at log 2 versus linear Wasserstein-1 distance"
    >
      {/* Left: Parallel 1D lines */}
      <rect x="14" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="208" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        A. Disjoint Low-D Supports: P_0 = (0, y) vs P_θ = (θ, y)
      </text>
      <line x1="80" y1="145" x2="340" y2="145" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="145" y1="54" x2="145" y2="145" stroke="var(--ok)" strokeWidth="4" />
      <text x="145" y="162" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x = 0 (Real P_0)</text>

      <line x1="275" y1="54" x2="275" y2="145" stroke="var(--warn)" strokeWidth="4" />
      <text x="275" y="162" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">x = θ (Fake P_θ)</text>

      <line x1="149" y1="98" x2="271" y2="98" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="210" y="90" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">gap = |θ|</text>

      <text x="208" y="180" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        High-D images sit on measure-zero manifolds: P_0 ∩ P_θ = ∅ for θ ≠ 0!
      </text>

      {/* Right: Divergence chart */}
      <rect x="418" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="612" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        B. Divergence Values for Every Separation θ
      </text>
      <line x1="454" y1="145" x2="778" y2="145" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="616" y1="48" x2="616" y2="152" stroke="var(--border)" strokeDasharray="3 3" />

      {/* JS step function */}
      <line x1="458" y1="88" x2="610" y2="88" stroke="var(--danger)" strokeWidth="2.6" />
      <line x1="622" y1="88" x2="774" y2="88" stroke="var(--danger)" strokeWidth="2.6" />
      <circle cx="616" cy="145" r="4" fill="var(--danger)" />
      <circle cx="616" cy="88" r="3.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="462" y="81" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        D_JS = log 2 (flat! ∇=0)
      </text>

      {/* W1 V-shape */}
      <polyline points="462,56 616,145 770,56" fill="none" stroke="var(--ok)" strokeWidth="2.6" />
      <text x="770" y="51" textAnchor="end" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        W₁(P_0, P_θ) = |θ| (∇=±1!)
      </text>

      <text x="612" y="164" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        θ = 0: JS = 0, KL = 0, W₁ = 0   ·   θ ≠ 0: KL = +∞, JS = log 2, W₁ = |θ|
      </text>
      <text x="612" y="180" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        W₁ is continuous and almost everywhere differentiable even on disjoint supports!
      </text>
    </svg>
  );
}

function PrecisionRecallQuadrantSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Improved Precision and Recall k-NN manifold diagnostic matrix contrasting GAN mode collapse, VAE blur, divergence, and healthy equilibrium"
    >
      {/* Top-Left: High P, Low R (GAN Mode Collapse) */}
      <rect x="14" y="10" width="388" height="86" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="9" fontWeight="700" fill="var(--warn)">
        High Precision / Low Recall — Mode Collapse (Classic GAN)
      </text>
      {/* Real manifold: 2 circles; fake inside only 1 */}
      <circle cx="70" cy="60" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="132" cy="60" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="66" cy="56" r="3" fill="var(--accent)" />
      <circle cx="74" cy="64" r="3" fill="var(--accent)" />
      <circle cx="72" cy="54" r="3" fill="var(--accent)" />
      <text x="176" y="54" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        All fakes fall inside real support (sharp!),
      </text>
      <text x="176" y="70" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        but whole right mode is missed! (Fix: R₁/PacGAN)
      </text>

      {/* Top-Right: High P, High R (Healthy) */}
      <rect x="418" y="10" width="388" height="86" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="432" y="30" fontSize="9" fontWeight="700" fill="var(--ok)">
        High Precision / High Recall — Healthy Target (R3GAN / Flow)
      </text>
      <circle cx="474" cy="60" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="536" cy="60" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="468" cy="57" r="3" fill="var(--accent)" />
      <circle cx="479" cy="65" r="3" fill="var(--accent)" />
      <circle cx="532" cy="56" r="3" fill="var(--accent)" />
      <circle cx="542" cy="64" r="3" fill="var(--accent)" />
      <text x="580" y="54" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Fakes land strictly on real modes AND cover
      </text>
      <text x="580" y="70" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        every mode uniformly. Lowest honest FID!
      </text>

      {/* Bottom-Left: Low P, Low R (Diverged) */}
      <rect x="14" y="108" width="388" height="86" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="28" y="128" fontSize="9" fontWeight="700" fill="var(--danger)">
        Low Precision / Low Recall — Training Divergence / Bad Prior
      </text>
      <circle cx="70" cy="158" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="132" cy="158" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="42" cy="176" r="3" fill="var(--danger)" />
      <circle cx="101" cy="144" r="3" fill="var(--danger)" />
      <circle cx="158" cy="176" r="3" fill="var(--danger)" />
      <text x="176" y="152" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Artifacts outside real manifold &amp; missing modes.
      </text>
      <text x="176" y="168" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Check LR, discriminator collapse, or NaN norm.
      </text>

      {/* Bottom-Right: Low P, High R (VAE Blur / Over-smoothing) */}
      <rect x="418" y="108" width="388" height="86" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="432" y="128" fontSize="9" fontWeight="700" fill="var(--accent)">
        Low Precision / High Recall — Over-Smooth Support (Classic VAE)
      </text>
      <circle cx="474" cy="158" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="536" cy="158" r="20" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="474" cy="158" r="3" fill="var(--accent)" />
      <circle cx="505" cy="158" r="3" fill="var(--danger)" />
      <circle cx="505" cy="149" r="3" fill="var(--danger)" />
      <circle cx="536" cy="158" r="3" fill="var(--accent)" />
      <text x="574" y="152" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Covers all real modes (no collapse), but spills
      </text>
      <text x="574" y="168" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        blurry hybrids in empty valley between modes.
      </text>
    </svg>
  );
}

export const gansDiagnosticsAndLabTopic: Topic = {
  id: 'dl-09-topic-gans-diagnostics',
  number: '9.2',
  title: 'Adversarial Generative Models, Optimal Transport & Production Forensics',
  summary:
    'Minimax GAN Nash equilibrium and Jensen–Shannon divergence proof, disjoint-manifold vanishing gradients and oscillatory mode collapse, Wasserstein-1 Kantorovich–Rubinstein duality (WGAN-GP), Spectral Normalization and R3GAN/ADD/LADD (2024–2025), FID & Improved Precision–Recall diagnostics, live failure forensics, and ElboVaeGanLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-09-sec-gan-minimax',
      number: '9.2.1',
      title: 'Minimax GANs, JS-Divergence Equilibrium & Vanishing Gradients',
      depth: 'mechanism',
      summary:
        'Zero-sum game intuition, exact derivation of D*(x) and 2·D_JS − log 4 equilibrium, Arjovsky & Bottou disjoint-manifold theorem, and bilinear rotational oscillation / mode collapse.',
      prerequisites: ['Topic 9.1', 'Binary cross-entropy & KL/JS divergences'],
      terms: ['GAN', 'Minimax Game', 'Jensen–Shannon Divergence', 'Non-Saturating Loss', 'Disjoint Manifold', 'Mode Collapse', 'Reverse KL'],
      slides: [
        {
          id: 'dl09-gan-minimax-intuition',
          title: 'Zero-Sum Game Intuition & Two-Point Discriminator Trace',
          subtitle: 'Stage 1 · Hand-traceable binary discriminator D*(x) & minimax vs. non-saturating gradients',
          tag: 'Concept · Adversarial Game',
          fragments: 1,
          takeaway:
            'A GAN turns density estimation into a two-player game: D classifies real vs. generated samples while G tries to fool D — switching G from minimax to −log D(G(z)) fixes early gradient vanishing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Goodfellow et al. (2014) Minimax Value Function
                </div>
                <MathFormula
                  tex="\min_G \max_D \; V(G, D) = \mathbb{E}_{\mathbf{x}\sim p_{\text{data}}}[\log D(\mathbf{x})] + \mathbb{E}_{\mathbf{z}\sim p(\mathbf{z})}[\log(1 - D(G(\mathbf{z})))]"
                  display
                />
                <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.48 }}>
                  <strong>Minimax game:</strong> two-player zero-sum contest where the <strong>discriminator</strong>{' '}
                  <MathFormula tex="D(\mathbf{x}) = \sigma(\ell) \in (0,1)" /> (from raw score / <strong>logit</strong>{' '}
                  <MathFormula tex="\ell" />) maximizes real-vs-fake accuracy while the <strong>generator</strong>{' '}
                  <MathFormula tex="G(\mathbf{z})" /> minimizes <MathFormula tex="D" />’s ability to catch fakes.
                </p>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Hand-Traceable Two-Point Check
                  </div>
                  <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
                    <div className="kv-row">
                      <span>p_data(x=1) = 0.8,  p_g(x=1) = 0.2:</span>
                      <span>D*(1) = 0.8 / (0.8+0.2) = 0.80</span>
                    </div>
                    <div className="kv-row">
                      <span>p_data(x=0) = 0.2,  p_g(x=0) = 0.8:</span>
                      <span>D*(0) = 0.2 / (0.2+0.8) = 0.20</span>
                    </div>
                    <div className="kv-row">
                      <span>At equilibrium (p_g = p_data):</span>
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>D*(x) = 0.50 everywhere!</span>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    Early Training Gradient Trap (D(G(z)) ≈ 0.01)
                  </div>
                  <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
                    <div className="kv-row">
                      <span>Minimax: d/dD [log(1−D)] = −1/(1−D)</span>
                      <span style={{ color: 'var(--danger)', fontWeight: 700 }}>≈ −1.01 (flat w.r.t. logit!)</span>
                    </div>
                    <div className="kv-row">
                      <span>With sigmoid σ(ℓ): ∂L/∂ℓ = −D(1−D)/(1−D) = −D</span>
                      <span style={{ color: 'var(--danger)', fontWeight: 700 }}>≈ −0.01 (VANISHES!)</span>
                    </div>
                    <div className="kv-row">
                      <span>Non-Sat: d/dℓ [−log σ(ℓ)] = −(1 − D)</span>
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>≈ −0.99 (STRONG!)</span>
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Verify the Logit Derivative!">
                  Goodfellow et al. noticed that early in training <MathFormula tex="D(G(z)) = \sigma(\ell) \approx 0" />,
                  so minimizing <MathFormula tex="\log(1 - \sigma(\ell))" /> has logit gradient{' '}
                  <MathFormula tex="-\sigma(\ell) \to 0" />. Flipping to the <strong>non-saturating heuristic</strong>{' '}
                  <MathFormula tex="\min_G -\log D(G(z))" /> yields logit gradient{' '}
                  <MathFormula tex="-(1-\sigma(\ell)) \to -1" /> — though it silently changes the divergence being
                  minimized!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the minimax value function at the top: think of a counterfeiter (<MathFormula tex="G" />) and
                a detective (<MathFormula tex="D" />). The detective maximizes log-likelihood of labeling real images{' '}
                <MathFormula tex="1" /> and fake images <MathFormula tex="0" />, while the counterfeiter minimizes that
                exact score. Check the green box on the left: at <MathFormula tex="x = 1" />, real data appears{' '}
                <MathFormula tex="4\times" /> as often as fake (<MathFormula tex="0.8" /> vs <MathFormula tex="0.2" />),
                so the optimal detective outputs <MathFormula tex="D^*(1) = 0.80" />. When the generator finally matches
                the real distribution, the detective can only flip a coin (<MathFormula tex="0.50" /> everywhere).
              </p>
              <p>
                Now inspect the amber box on the right — this is a classic chain-rule surprise. Early in training, fake
                samples look terrible, so <MathFormula tex="D(G(z)) = \sigma(\ell) \approx 0.01" />. Differentiating{' '}
                <MathFormula tex="\log(1 - \sigma(\ell))" /> multiplies <MathFormula tex="-1/(1-D)" /> by the sigmoid
                derivative <MathFormula tex="D(1-D)" />, leaving <MathFormula tex="-D \approx -0.01" />: practically
                zero learning signal! Switching the generator to the <strong>non-saturating loss</strong>{' '}
                <MathFormula tex="-\log \sigma(\ell)" /> gives gradient <MathFormula tex="-(1-D) \approx -0.99" />,
                providing a strong push right when the generator needs it most.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-gan-js-proof',
          title: 'Optimal Discriminator & Jensen–Shannon Divergence Equilibrium',
          subtitle: 'Stage 2 · Calculus of variations proof + global optimality value −log 4 ≈ −1.386',
          tag: 'Theory · JS Equilibrium',
          fragments: 1,
          takeaway:
            'For any fixed generator G, substituting the optimal Bayes discriminator D*(x) reduces the minimax GAN objective identically to 2·D_JS(p_data ‖ p_g) − log 4.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                <strong>Jensen–Shannon divergence <MathFormula tex="D_{\mathrm{JS}}(P\|Q)" /></strong> is a symmetric,
                bounded (<MathFormula tex="[0, \log 2]" />) average of two KL divergences comparing{' '}
                <MathFormula tex="P" /> and <MathFormula tex="Q" /> to their midpoint mixture{' '}
                <MathFormula tex="m = \tfrac{1}{2}(P+Q)" />. <strong>Mode collapse</strong> occurs when{' '}
                <MathFormula tex="G" /> concentrates all outputs on just a few convincing examples while ignoring the
                rest of the dataset’s diversity; <strong>reverse KL</strong>{' '}
                <MathFormula tex="D_{\mathrm{KL}}(p_g \| p_{\text{data}})" /> rewards this by penalizing bad fakes
                heavily while forgiving missed real modes.
              </div>
              <Derivation
                title="Proof: GAN Minimax Game Equals Jensen–Shannon Divergence"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Pointwise Integrand Over Data Space x',
                    tex: 'V(G, D) = \\int \\left[ p_{\\text{data}}(\\mathbf{x})\\log D(\\mathbf{x}) + p_g(\\mathbf{x})\\log(1 - D(\\mathbf{x})) \\right] \\mathrm{d}\\mathbf{x}',
                    note: 'For fixed G, optimize f(y) = a log y + b log(1 − y) pointwise for each x where a = p_data(x), b = p_g(x).',
                  },
                  {
                    label: 'Solve First-Order Condition f′(y) = 0',
                    tex: '\\frac{a}{y} - \\frac{b}{1 - y} = 0 \\implies D_G^*(\\mathbf{x}) = \\frac{p_{\\text{data}}(\\mathbf{x})}{p_{\\text{data}}(\\mathbf{x}) + p_g(\\mathbf{x})}',
                    note: 'Check second derivative f″(y) = −a/y² − b/(1−y)² < 0 strictly, confirming a unique global maximum for D.',
                  },
                  {
                    label: 'Substitute D_G* Back & Introduce Mixture m = ½(p_data + p_g)',
                    tex: 'V(G, D_G^*) = \\mathbb{E}_{p_{\\text{data}}}\\!\\left[\\log \\frac{p_{\\text{data}}}{2m}\\right] + \\mathbb{E}_{p_g}\\!\\left[\\log \\frac{p_g}{2m}\\right] = -\\log 4 + D_{\\mathrm{KL}}(p_{\\text{data}}\\|m) + D_{\\mathrm{KL}}(p_g\\|m)',
                    note: 'Splitting log(1/(2m)) = −log 2 − log m twice pulls out −2 log 2 = −log 4!',
                  },
                  {
                    label: 'Global Nash Equilibrium & Unique Minimum',
                    tex: 'V(G, D_G^*) = -\\log 4 + 2\\,D_{\\mathrm{JS}}(p_{\\text{data}} \\,\\|\\, p_g) \\ge -\\log 4 \\approx -1.3863',
                    note: 'By non-negativity of JS divergence, the unique global minimum occurs iff p_g = p_data a.e., where D*(x) ≡ 0.5.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Hidden Objective of the Non-Saturating Loss (Arjovsky & Bottou, 2017)">
                  Minimizing <MathFormula tex="\mathbb{E}_z[-\log D_G^*(G(z))]" /> actually optimizes{' '}
                  <MathFormula tex="D_{\mathrm{KL}}(p_g \| p_{\text{data}}) - 2\,D_{\mathrm{JS}}(p_{\text{data}} \| p_g)" />!
                  Notice the <strong>negative JS term</strong> (rewarding distance!) plus <strong>reverse KL</strong>
                  (heavily penalizing fake samples in empty space while ignoring missed real modes) — a direct cause of
                  <strong>mode collapse</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four steps of this proof carefully — it explains what a theoretically optimal GAN is actually
                minimizing. In step 1, we pull the expectation inside an integral so we can optimize{' '}
                <MathFormula tex="D(\mathbf{x})" /> pointwise for each data point <MathFormula tex="\mathbf{x}" />{' '}
                independently. Step 2 takes the scalar derivative of{' '}
                <MathFormula tex="a\log y + b\log(1-y)" /> and sets it to zero, recovering the exact Bayes optimal ratio{' '}
                <MathFormula tex="D_G^* = p_{\text{data}} / (p_{\text{data}} + p_g)" />.
              </p>
              <p>
                In step 3, substituting <MathFormula tex="D_G^*" /> back in and writing the midpoint mixture{' '}
                <MathFormula tex="m = \frac{1}{2}(p_{\text{data}} + p_g)" /> splits out two factors of{' '}
                <MathFormula tex="\log(1/2) = -\log 2" />, giving the famous global equilibrium value{' '}
                <MathFormula tex="-\log 4 \approx -1.3863" /> plus <MathFormula tex="2D_{\mathrm{JS}}" /> in step 4.
                Keep the red callout in mind: the practical non-saturating loss breaks this clean proof by introducing
                reverse KL minus <MathFormula tex="2D_{\mathrm{JS}}" />, nudging the generator toward mode collapse.
              </p>
            </>
          ),
          references: [
            {
              label: 'Generative Adversarial Nets',
              authors: 'Goodfellow et al.',
              venue: 'NeurIPS',
              year: 2014,
            },
            {
              label: 'Towards Principled Methods for Training Generative Adversarial Networks',
              authors: 'Arjovsky & Bottou',
              venue: 'ICLR',
              year: 2017,
            },
          ],
        },
        {
          id: 'dl09-disjoint-manifold-vanishing',
          title: 'Disjoint Manifold Support: Why JS Saturates at log 2',
          subtitle: 'Stage 2/4 · Arjovsky & Bottou (2017) parallel-line proof & Wasserstein continuity fix',
          tag: 'Theory · Support Pathology',
          fragments: 1,
          takeaway:
            'Real and fake high-D image manifolds almost never intersect (measure zero); on disjoint supports, KL = +∞ and JS ≡ log 2 constant, starving G of gradients — whereas W₁ = |θ| stays smooth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DisjointManifoldSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                <strong>Disjoint manifold support</strong> means real and fake images live on separate thin surfaces
                (manifolds) inside high-dimensional pixel space that never overlap (zero shared volume, or{' '}
                <strong>measure zero</strong>). <strong>Wasserstein-1 (<MathFormula tex="W_1" />, Earth Mover’s
                Distance)</strong> measures the minimum physical work (mass × distance) needed to slide one distribution
                onto the other — giving a smooth slope even when they do not touch.
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Training D Too Well Breaks Vanilla GANs
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                      As <MathFormula tex="D" /> approaches optimality on disjoint manifolds{' '}
                      <MathFormula tex="\mathcal{M}_r, \mathcal{M}_g" />, it classifies real vs. fake with ~100%
                      accuracy (<MathFormula tex="D^*(x)=1" /> on <MathFormula tex="\mathcal{M}_r" />,{' '}
                      <MathFormula tex="0" /> on <MathFormula tex="\mathcal{M}_g" />). The loss jumps discontinuously
                      to <MathFormula tex="\log 2 \approx 0.693" /> with <strong>zero gradient</strong> w.r.t. θ!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Topological Strength of Wasserstein-1 (Earth Mover)
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                      <MathFormula tex="W_1(P_0, P_\theta) = |\theta|" /> metrizes <strong>weak convergence</strong>{' '}
                      (strictly weaker than JS, KL, and Total Variation). Even when supports never touch, moving{' '}
                      <MathFormula tex="P_\theta" /> closer decreases <MathFormula tex="W_1" /> smoothly at unit slope!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two SVG panels side by side — this parallel-lines counterexample from Arjovsky &amp; Bottou
                (2017) is the cleanest geometric explanation of why vanilla GANs stall. In <strong>Panel A</strong>,
                real data <MathFormula tex="P_0" /> sits strictly on the vertical line <MathFormula tex="x = 0" />,
                while generated data <MathFormula tex="P_\theta" /> sits strictly on the parallel line{' '}
                <MathFormula tex="x = \theta" />. No matter how close <MathFormula tex="\theta" /> gets to{' '}
                <MathFormula tex="0" />, as long as <MathFormula tex="\theta \neq 0" /> the two lines share zero
                points.
              </p>
              <p>
                Now read <strong>Panel B</strong> right next to it: for every single{' '}
                <MathFormula tex="\theta \neq 0" />, KL divergence explodes to <MathFormula tex="+\infty" />, Total
                Variation sticks at <MathFormula tex="1" />, and Jensen–Shannon divergence sits completely flat at the
                horizontal red line <MathFormula tex="\log 2 \approx 0.693" /> — giving zero gradient to tell{' '}
                <MathFormula tex="G" /> which way to move! Only when <MathFormula tex="\theta = 0" /> does JS drop
                abruptly to zero. By contrast, the green V-shaped curve{' '}
                <MathFormula tex="W_1(P_0, P_\theta) = |\theta|" /> stays continuous everywhere with crisp unit slope{' '}
                <MathFormula tex="\pm 1" />, guiding <MathFormula tex="P_\theta" /> smoothly home.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-mode-collapse-dynamics',
          title: 'Oscillatory Game Dynamics & Mode Collapse',
          subtitle: 'Stage 4 · Purely imaginary eigenvalues in simultaneous GDA + discriminator memorization',
          tag: 'Advanced · Game Dynamics',
          fragments: 1,
          takeaway:
            'Simultaneous gradient descent-ascent on zero-sum games yields rotational vector fields (purely imaginary eigenvalues ±i) that orbit instead of converging — driving cyclic mode chasing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    Toy Bilinear Zero-Sum Proof: min_x max_y (x · y)
                  </div>
                  <MathFormula
                    tex="\begin{bmatrix} \dot{x} \\ \dot{y} \end{bmatrix} = \begin{bmatrix} -\nabla_x (xy) \\ +\nabla_y (xy) \end{bmatrix} = \underbrace{\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}}_{A,\; \lambda = \pm i} \begin{bmatrix} x \\ y \end{bmatrix}"
                    display
                  />
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                    Under simultaneous <strong>gradient descent–ascent (GDA)</strong>, eigenvalues are strictly
                    imaginary (<MathFormula tex="\mathrm{Re}(\lambda) = 0" />): continuous dynamics orbit forever in
                    circles, and discrete Euler steps{' '}
                    <MathFormula tex="|1 \pm i\eta| = \sqrt{1+\eta^2} > 1" /> <strong>spiral outward and diverge</strong>!
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Mode Collapse Feedback Loop (10-Class MNIST Example)
                  </div>
                  <ol style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.15rem', lineHeight: 1.6 }}>
                    <li>Generator emits convincing digit <strong>"3"</strong> slightly more than others.</li>
                    <li>Generator pushes <em>all</em> <MathFormula tex="z" /> toward mode "3" (reverse-KL mode-seeking!).</li>
                    <li>Discriminator catches on and labels "3" fake (<MathFormula tex={'D(\\text{"3"}) \\to 0'} />).</li>
                    <li>Generator jumps wholesale to mode <strong>"7"</strong> — forgetting "3" completely!</li>
                  </ol>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Stabilizers That Tame Rotational Dynamics">
                  <strong>Two Time-Scale Update Rule (TTUR, Heusel et al. 2017)</strong> runs{' '}
                  <MathFormula tex="\eta_D > \eta_G" /> so <MathFormula tex="D" /> tracks fast enough for local Nash
                  convergence; <strong>Adam β₁ = 0.0 or 0.5</strong> cuts destabilizing momentum overshoot;{' '}
                  <strong>EMA (exponential moving average) of generator weights</strong> damps oscillations; and{' '}
                  <strong>R₁ / R₂ zero-centered gradient penalties</strong> (penalizing squared slope{' '}
                  <MathFormula tex="\|\nabla_x D(x)\|_2^2" /> on real/fake data) push eigenvalues strictly into the
                  left half-plane (<MathFormula tex="\mathrm{Re}(\lambda) < 0" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the left and right boxes as theory paired with intuition. In normal single-player minimization,
                gradient descent follows a conservative potential straight downhill. In the two-player bilinear game{' '}
                <MathFormula tex="\min_x \max_y (xy)" /> on the left, the Jacobian matrix{' '}
                <MathFormula tex="[[0,-1],[1,0]]" /> is skew-symmetric with purely imaginary eigenvalues{' '}
                <MathFormula tex="\pm i" /> — meaning the continuous vector field forms closed circular orbits around
                the saddle point <MathFormula tex="(0,0)" /> instead of converging to it, and finite step sizes actually
                spiral outward!
              </p>
              <p>
                The right box shows what that exact orbital motion looks like on real image datasets like MNIST: the
                generator finds one easy digit ("3"), dumps all probability mass there, gets caught by{' '}
                <MathFormula tex="D" />, and then jumps wholesale to another digit ("7") in an endless game of
                cat-and-mouse. The callout below lists the four standard engineering dampers — TTUR, lower Adam{' '}
                <MathFormula tex="\beta_1" />, EMA weights, and <MathFormula tex="R_1/R_2" /> penalties — that bend
                those circular orbits into stable inward spirals.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-check-gan-js',
          title: 'Diagnostic Check: JS Saturation vs. Non-Saturating Loss',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Disjoint supports lock JS at log 2 (zero gradient), while the non-saturating heuristic trades saturation for reverse-KL mode-seeking behavior.',
          visual: (
            <CheckQuestion
              scenario="On a 256×256 face dataset, a vanilla minimax GAN discriminator quickly reaches 99.8% accuracy (D(real) ≈ 0.999, D(fake) ≈ 0.001). Generator loss freezes flat near log 2 ≈ 0.693 and image quality stops improving."
              prompt="Which theoretical statement accurately explains this failure mode?"
              options={[
                {
                  id: 'a',
                  label: 'The optimal global Nash equilibrium has been reached since V(G, D*) = +log 2 indicates p_g = p_data and D*(x) = 1.0 on real face images',
                  detail: 'Global optimum is −log 4 ≈ −1.386 with D*(x) = 0.5 everywhere — NOT D(real) = 1, D(fake) = 0!',
                },
                {
                  id: 'b',
                  label: 'Adam’s default β₁ under-damps rotational dynamics; switching the generator to momentum β₁ = 0.99 breaks past the log 2 saturation ceiling',
                  detail: 'High momentum amplifies rotational overshoot in zero-sum games and does not remove JS saturation.',
                },
                {
                  id: 'c',
                  label: 'Jensen–Shannon divergence is strictly unbounded on disjoint distributions, so gradient explosion inside log(1 − D) triggers numerical NaNs',
                  detail: 'D_JS is strictly BOUNDED in [0, log 2]; it is KL divergence that explodes to +∞ on disjoint supports.',
                },
                {
                  id: 'd',
                  label: 'Disjoint real and fake manifolds saturate D_JS ≡ log 2 with ∂D_JS/∂θ = 0; WGAN-GP (W₁) or R₁/R₂ relativistic loss restores informative gradients',
                  detail: 'Correct! Disjoint supports let D separate real/fake perfectly, pinning JS flat at log 2 and killing minimax logit gradients (−D → 0).',
                },
              ]}
              correctId="d"
              explanation="Because high-dimensional real and generated manifolds are nearly disjoint, an unregularized discriminator saturates at D*(real)=1 and D*(fake)=0. That locks JS divergence flat at its maximum log 2 ≈ 0.693 (note: equilibrium is −log 4 ≈ −1.386!), crushing minimax generator gradients to zero. Replacing JS with Wasserstein-1 (WGAN-GP) or adding R₁/R₂ zero-centered penalties resolves the gradient death."
            />
          ),
          notes: (
            <>
              <p>
                Keep the two key JS constants straight before picking: global equilibrium occurs at{' '}
                <MathFormula tex="D^*(x)=0.5" /> with value <MathFormula tex="-\log 4 \approx -1.386" />, whereas
                disjoint supports pin <MathFormula tex="D_{\mathrm{JS}}" /> flat at its maximum{' '}
                <MathFormula tex="\log 2 \approx 0.693" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-09-sec-wgan-sn-r3gan',
      number: '9.2.2',
      title: 'Wasserstein GAN (WGAN-GP), Spectral Norm & R3GAN (2024)',
      depth: 'internals',
      summary:
        'Kantorovich–Rubinstein duality, weight clipping failure vs. gradient penalty (no BatchNorm!), power-iteration Spectral Normalization, R1 local convergence, and 2024–2025 R3GAN/ADD/LADD.',
      prerequisites: ['Section 9.2.1', 'Lipschitz continuity & matrix operator norms'],
      terms: ['Wasserstein-1', 'Kantorovich–Rubinstein Duality', 'WGAN-GP', '1-Lipschitz', 'Spectral Normalization', 'Power Iteration', 'R1 Penalty', 'R3GAN', 'ADD', 'LADD'],
      slides: [
        {
          id: 'dl09-wgan-kr-duality',
          title: 'Wasserstein-1 & Kantorovich–Rubinstein Duality',
          subtitle: 'Stage 2 · From intractable optimal transport coupling to a 1-Lipschitz neural critic',
          tag: 'Theory · Optimal Transport',
          fragments: 1,
          takeaway:
            'Kantorovich–Rubinstein duality turns Wasserstein-1 transport into maximizing E_real[f] − E_fake[f] over 1-Lipschitz critics f — removing the sigmoid and giving a meaningful loss curve.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Plain-English terms:</strong>{' '}
                <strong>Kantorovich–Rubinstein duality</strong> is a theorem turning the impossible search over all
                transport plans (<strong>couplings <MathFormula tex="\gamma" /></strong>) into maximizing{' '}
                <MathFormula tex="\mathbb{E}_{\text{real}}[f] - \mathbb{E}_{\text{fake}}[f]" /> over a scalar{' '}
                <strong>critic</strong> <MathFormula tex="f" /> (an unbounded score network replacing the sigmoid{' '}
                <MathFormula tex="D" />). A function is <strong>1-Lipschitz</strong> if its slope between any two
                inputs never exceeds <MathFormula tex="1" />:{' '}
                <MathFormula tex="|f(\mathbf{x})-f(\mathbf{y})| \le \|\mathbf{x}-\mathbf{y}\|_2" />.
              </div>
              <Derivation
                title="WGAN Dual Formulation & Optimal Critic Gradient Property"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Primal Earth Mover (Wasserstein-1) Distance',
                    tex: 'W_1(\\mathbb{P}_r, \\mathbb{P}_g) = \\inf_{\\gamma \\in \\Pi(\\mathbb{P}_r, \\mathbb{P}_g)} \\mathbb{E}_{(\\mathbf{x}, \\mathbf{y}) \\sim \\gamma}\\!\\left[\\|\\mathbf{x} - \\mathbf{y}\\|_2\\right]',
                    note: 'Minimum work (mass × distance) to transport pile P_g into P_r. Intractable to take the infimum over all joint couplings γ directly!',
                  },
                  {
                    label: 'Kantorovich–Rubinstein Duality (Arjovsky et al., 2017)',
                    tex: 'W_1(\\mathbb{P}_r, \\mathbb{P}_g) = \\sup_{\\|f\\|_L \\le 1} \\left( \\mathbb{E}_{\\mathbf{x}\\sim \\mathbb{P}_r}[f(\\mathbf{x})] - \\mathbb{E}_{\\tilde{\\mathbf{x}}\\sim \\mathbb{P}_g}[f(\\tilde{\\mathbf{x}})] \\right)',
                    note: 'Exact equality over 1-Lipschitz functions |f(x) − f(y)| ≤ ‖x − y‖₂. Replace D ∈ (0,1) with unbounded linear critic f_ψ(x) ∈ ℝ!',
                  },
                  {
                    label: 'Why Weight Clipping W ∈ [−c, c] Fails',
                    tex: '\\text{Clip}(W, -c, c) \\implies \\text{extremal bimodal weights } \\{-c, +c\\}',
                    note: 'Too small c causes vanishing gradients across depth; too large c explodes! Optimal critic saturates weights at boundaries, drastically cutting capacity.',
                  },
                  {
                    label: 'Gradient Norm Theorem (Gulrajani et al., 2017)',
                    tex: '\\mathbf{x}_t = t\\mathbf{x} + (1-t)\\mathbf{y} \\implies \\|\\nabla_{\\mathbf{x}} f^*(\\mathbf{x}_t)\\|_2 = 1 \\quad \\text{a.e. along optimal couplings!}',
                    note: 'Motivates the two-sided WGAN-GP penalty λ·E[(‖∇_x̂ f(x̂)‖₂ − 1)²] on straight-line interpolations x̂ between real and fake samples.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="First Time in GANs: Loss Correlates with Sample Quality!">
                  Because the WGAN critic estimates <MathFormula tex="W_1(\mathbb{P}_r, \mathbb{P}_g)" /> directly (unlike
                  JS which pins at <MathFormula tex="\log 2" />), a steadily falling critic estimate{' '}
                  <MathFormula tex="\mathbb{E}[f(x_r)] - \mathbb{E}[f(x_g)]" /> reliably tracks improving sample
                  fidelity — provided the critic is well-trained per generator step (typically{' '}
                  <MathFormula tex="n_{\text{critic}} = 5" />).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps in order. Step 1 defines the primal{' '}
                <strong>Wasserstein-1</strong> distance as the cheapest transport plan <MathFormula tex="\gamma" />{' '}
                moving dirt pile <MathFormula tex="\mathbb{P}_g" /> into <MathFormula tex="\mathbb{P}_r" />. Because
                searching over every possible joint distribution <MathFormula tex="\gamma" /> is intractable, step 2
                invokes <strong>Kantorovich–Rubinstein duality</strong>: drop the final sigmoid so{' '}
                <MathFormula tex="f_\psi" /> outputs an unbounded real score (called a <strong>critic</strong>, not a
                probability classifier), cap its slope at <MathFormula tex="1" /> (1-Lipschitz), and simply push real
                scores up while pushing fake scores down.
              </p>
              <p>
                Steps 3 and 4 explain how we actually enforce that 1-Lipschitz slope constraint. Early WGAN clipped
                weights to <MathFormula tex="[-c, c]" />, which bunched weights at the boundaries and caused gradients to
                vanish or explode. <strong>WGAN-GP</strong> replaces clipping with a soft penalty forcing{' '}
                <MathFormula tex="\|\nabla_{\hat{x}} f(\hat{x})\|_2 = 1" /> along straight lines between real and fake
                samples — a fast practical relaxation of the optimal-coupling theorem.
              </p>
            </>
          ),
          references: [
            {
              label: 'Wasserstein Generative Adversarial Networks',
              authors: 'Arjovsky, Chintala, Bottou',
              venue: 'ICML',
              year: 2017,
            },
            {
              label: 'Improved Training of Wasserstein GANs (WGAN-GP)',
              authors: 'Gulrajani, Ahmed, Arjovsky, Dumoulin, Courville',
              venue: 'NeurIPS',
              year: 2017,
            },
          ],
        },
        {
          id: 'dl09-wgan-gp-code',
          title: 'WGAN-GP Implementation & The Critical BatchNorm Bug',
          subtitle: 'Stage 3 · Exact PyTorch gradient penalty walkthrough with create_graph=True',
          tag: 'Mechanism · WGAN-GP Code',
          fragments: 1,
          takeaway:
            'Never put BatchNorm inside a WGAN-GP critic: BatchNorm maps batches → batches, breaking the per-sample 1-Lipschitz gradient penalty ‖∇_x̂ f(x̂)‖₂ = 1; use LayerNorm or InstanceNorm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Exact WGAN-GP (Wasserstein GAN with Gradient Penalty) Critic Step"
                filename="wgan_gp.py"
                language="python"
                code={WGAN_GP_CODE}
                steps={[
                  {
                    title: 'Detach fake & interpolate',
                    lines: [5, 8, 9],
                    explanation:
                      'Sample one independent ε ~ U[0,1] per batch item (shape B,1,1,1 — NOT per pixel!) so x_hat lies on the straight segment connecting x_real and x_fake.',
                    tag: 'INTERP',
                  },
                  {
                    title: 'Second-order autograd',
                    lines: [12, 13, 14, 15, 16, 17],
                    explanation:
                      'autograd.grad differentiates critic output w.r.t. input pixels x_hat. create_graph=True is MANDATORY so loss_d.backward() can differentiate through the gradient norm w.r.t. critic weights ψ!',
                    tag: '2ND DERIV',
                  },
                  {
                    title: 'Two-sided penalty (λ = 10)',
                    lines: [20, 21],
                    explanation:
                      'Flattens spatial dims per sample before L2 norm! Penalizing (||∇||₂ − 1)² enforces unit slope rather than merely ≤ 1, matching the optimal KR critic theorem.',
                    tag: 'PENALTY',
                  },
                  {
                    title: 'KR dual objective',
                    lines: [24, 25, 27, 28],
                    explanation:
                      'Critic output is strictly LINEAR (no sigmoid!). Note that if you omit BatchNorm and use LayerNorm/GroupNorm, each sample’s gradient norm is completely decoupled from the rest of the batch.',
                    tag: 'DUAL',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Silent Production Bug: BatchNorm in WGAN-GP Critic">
                  If a critic contains <code>nn.BatchNorm2d</code>, sample <MathFormula tex="f(\hat{x}_i)" /> depends
                  on every other <MathFormula tex="\hat{x}_j" /> in the minibatch via batch mean/variance! Thus{' '}
                  <code>autograd.grad</code> penalizes the norm over the <em>entire batch mapping</em> rather than
                  independent samples — destroying WGAN-GP training! Always substitute <strong>LayerNorm</strong>,{' '}
                  <strong>GroupNorm</strong>, or <strong>InstanceNorm</strong> (per-sample normalizers that never mix batch statistics).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step carefully through all four highlighted blocks of <code>wgan_gp.py</code>. In lines 5–9, notice
                that <code>eps</code> has shape <code>(B, 1, 1, 1)</code> — one uniform random scalar per image, NOT
                per pixel — so every interpolated point <code>x_hat</code> sits strictly on the straight segment
                connecting one real image to one fake image. In lines 12–17, <code>create_graph=True</code> is the line
                engineers most often forget: because the loss itself contains the input gradient{' '}
                <MathFormula tex="\nabla_{\hat{x}} f(\hat{x})" />, PyTorch must retain the backward graph so the
                subsequent <code>loss_d.backward()</code> can take a <em>second derivative</em> with respect to the
                critic weights <MathFormula tex="\psi" />.
              </p>
              <p>
                Read the red callout right below the code twice — it is one of the most famous silent GAN bugs.{' '}
                <code>nn.BatchNorm2d</code> couples every image in the batch via shared mean and variance, turning the
                critic into a batch-to-batch map and invalidating the per-sample gradient penalty. Replace it with
                LayerNorm, GroupNorm, or InstanceNorm. Also note that double backprop roughly doubles critic memory
                and compute across <MathFormula tex="n_{\text{critic}} = 5" /> steps, motivating faster alternatives
                next.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-spectral-norm-lip',
          title: 'Spectral Normalization & Zero-Centered R₁ Penalty',
          subtitle: 'Stage 3/4 · 1-step power iteration vs. weight-independent input gradient regularization',
          tag: 'Internals · Lipschitz Bounds',
          fragments: 1,
          takeaway:
            'Spectral Normalization globally caps every layer’s largest singular value σ(W) = 1 in O(mn) via one power-iteration step — cheap, deterministic, and independent of batch size.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Spectral Normalization (Miyato et al., ICLR 2018)
                  </div>
                  <MathFormula
                    tex="W_{\mathrm{SN}} \triangleq \frac{W}{\sigma(W)}, \qquad \sigma(W) = \max_{\|\mathbf{h}\|_2 = 1} \|W\mathbf{h}\|_2 = \mathbf{u}_1^\top W \mathbf{v}_1"
                    display
                  />
                  <div className="kv-list mono" style={{ fontSize: '0.75rem', marginTop: '0.35rem' }}>
                    <div className="kv-row">
                      <span>1. Update left vector:</span>
                      <span>v ← Wᵀu / ‖Wᵀu‖₂</span>
                    </div>
                    <div className="kv-row">
                      <span>2. Update right vector:</span>
                      <span>u ← Wv / ‖Wv‖₂</span>
                    </div>
                    <div className="kv-row">
                      <span>3. Spectral norm estimate:</span>
                      <span>σ(W) ≈ uᵀWv  (cost: O(mn)!)</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.77rem', color: 'var(--text-muted)', margin: '0.4rem 0 0', lineHeight: 1.5 }}>
                    Here <MathFormula tex="\sigma(W)" /> is the <strong>largest singular value</strong> (max stretch
                    factor on any unit vector), estimated cheaply by <strong>power iteration</strong> (repeated{' '}
                    <MathFormula tex="W, W^\top" /> multiplies instead of slow SVD). By submultiplicativity, the whole
                    network’s slope obeys{' '}
                    <MathFormula tex="\|f\|_L \le \prod_\ell \sigma(W_\ell)\cdot\mathrm{Lip}(\phi_\ell) \le 1" />{' '}
                    (since <MathFormula tex="\mathrm{Lip}(\mathrm{ReLU}/\mathrm{LeakyReLU}) = 1" />)!
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    R₁ / R₂ Zero-Centered Penalties (Mescheder et al., ICML 2018)
                  </div>
                  <MathFormula
                    tex="R_1(\psi) = \frac{\gamma}{2}\,\mathbb{E}_{\mathbf{x}\sim p_{\text{data}}}\!\left[\|\nabla_{\mathbf{x}} D_\psi(\mathbf{x})\|_2^2\right]"
                    display
                  />
                  <MathFormula
                    tex="R_2(\psi) = \frac{\gamma}{2}\,\mathbb{E}_{\mathbf{x}\sim p_g}\!\left[\|\nabla_{\mathbf{x}} D_\psi(\mathbf{x})\|_2^2\right]"
                    display
                  />
                  <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                    Unlike WGAN-GP (which forces norm → 1 everywhere), <MathFormula tex="R_1" /> penalizes nonzero
                    discriminator gradients <em>on the real data manifold</em> — letting <MathFormula tex="D" /> go flat
                    at equilibrium and proving <strong>local convergence</strong>!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Spectral Norm Trade-Off: Safe Bound vs. Capacity Choking">
                  Hard-dividing every layer by <MathFormula tex="\sigma(W)" /> eliminates single-layer gradient
                  explosions, but the product <MathFormula tex="\prod_\ell \sigma(W_\ell) \le 1" /> is a conservative
                  upper bound — deep residual branches can shrink effective norms unless scaled or paired with{' '}
                  <MathFormula tex="R_1" /> regularization (used in StyleGAN2/3 &amp; BigGAN).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two cards as two completely different ways to tame a discriminator’s slope. On the left,{' '}
                <strong>Spectral Normalization</strong> modifies the <em>weights</em> directly: it divides each layer’s
                weight matrix <MathFormula tex="W" /> by its largest singular value <MathFormula tex="\sigma(W)" /> —
                the maximum amount that layer can amplify any unit vector. Computing exact SVD every step would be far
                too slow, so we maintain cached vectors <MathFormula tex="(u, v)" /> and run just{' '}
                <strong>one power-iteration step</strong> per batch! Because SGD changes <MathFormula tex="W" /> only
                slightly each iteration, the previous <MathFormula tex="(u, v)" /> is already an accurate warm start,
                keeping overhead at <MathFormula tex="O(mn)" />.
              </p>
              <p>
                On the right, <strong>R₁ and R₂ penalties</strong> instead regularize the <em>input gradient</em> of{' '}
                <MathFormula tex="D" /> directly toward zero on the real data manifold (<MathFormula tex="R_1" />) or
                fake manifold (<MathFormula tex="R_2" />). Unlike WGAN-GP (which pushes slope to{' '}
                <MathFormula tex="1" /> everywhere), zero-centered penalties let <MathFormula tex="D" /> flatten out
                cleanly at the true Nash equilibrium, enabling provable local convergence without choking deep
                residual network capacity.
              </p>
            </>
          ),
          references: [
            {
              label: 'Spectral Normalization for Generative Adversarial Networks',
              authors: 'Miyato, Kataoka, Koyama, Yoshida',
              venue: 'ICLR',
              year: 2018,
            },
            {
              label: 'Which Training Methods for GANs do actually Converge?',
              authors: 'Mescheder, Geiger, Nowozin',
              venue: 'ICML',
              year: 2018,
            },
          ],
        },
        {
          id: 'dl09-r3gan-add-ladd-sota',
          title: '2024–2025 Adversarial Frontiers: R3GAN, ADD & LADD',
          subtitle: 'Stage 5 · Principled modern 1-step GANs & adversarial distillation of foundation diffusion models',
          tag: 'SOTA 2024–2025 · Modern GANs',
          fragments: 1,
          takeaway:
            'GANs did NOT vanish — R3GAN (NeurIPS 2024) proves clean relativistic RpGAN + R₁/R₂ gives local convergence with zero ad-hoc tricks, while ADD/LADD use adversarial heads to distill diffusion into 1–4 steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    R3GAN (Brown/Cornell, NeurIPS 2024, arXiv:2501.05441)
                  </div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem', lineHeight: 1.55 }}>
                    <em>“The GAN is dead; long live the GAN!”</em> (Huang et al.). Strips away decades of fragile
                    StyleGAN2 heuristics (mixing reg, path-length reg, lazy GP, minibatch stddev) using{' '}
                    <strong>RpGAN (Relativistic pairing)</strong> — scoring real minus fake rather than each alone —
                    plus joint <MathFormula tex="R_1 + R_2" />:
                  </p>
                  <MathFormula
                    tex="\mathcal{L}_{\text{RpGAN}} = -\log \sigma\!\left(D(\mathbf{x}_r) - D(\mathbf{x}_f)\right) + \frac{\gamma}{2}(R_1 + R_2)"
                    display
                  />
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)', marginTop: '0.35rem' }}>
                    Minimalist ResNet backbone + provable local convergence → beats StyleGAN2 in 1 forward pass!
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    ADD &amp; LADD (Stability AI, 2023–2024)
                  </div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem', lineHeight: 1.55 }}>
                    Diffusion models need 25–50 NFEs; pure MSE distillation yields blurry 1-step outputs.{' '}
                    <strong>Adversarial Diffusion Distillation (ADD, arXiv:2311.17042)</strong> and{' '}
                    <strong>Latent ADD (LADD, arXiv:2403.12015)</strong> fuse:
                  </p>
                  <ul style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                    <li><strong>Score distillation loss</strong> (matching a frozen teacher diffusion model to preserve mode coverage).</li>
                    <li><strong>Adversarial feature discriminator</strong> (razor-sharp textures in <strong>1–4 steps</strong>!).</li>
                  </ul>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--purple)', marginTop: '0.35rem' }}>
                    Powers real-time SDXL-Turbo &amp; SD3-Turbo synthesis!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="Why Relativistic Pairing (RpGAN) + R₁ + R₂ Kills Mode Collapse">
                  In classic GANs, <MathFormula tex="D(x_r) \to +\infty" /> independent of <MathFormula tex="x_f" />.
                  Relativistic <MathFormula tex="D(x_r) - D(x_f)" /> forces every update to judge <em>relative</em>{' '}
                  realism, while joint <MathFormula tex="R_1 + R_2" /> bounds slope on <strong>both</strong> real and
                  generated manifolds — eliminating the unregularized fake-side escape route that historically drove
                  mode dropping!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                It is a common myth that diffusion models completely replaced GANs — these two cards show where
                adversarial training thrived in 2024–2025. On the left, <strong>R3GAN</strong> strips out StyleGAN2’s
                fragile bag of heuristics and replaces them with just two clean mathematical pieces: relativistic
                pairing (<MathFormula tex="D(\mathbf{x}_r) - D(\mathbf{x}_f)" />, forcing every judgment to compare
                real directly against fake) plus symmetric <MathFormula tex="R_1 + R_2" /> penalties bounding gradients
                on <em>both</em> manifolds. The result is a minimalist ResNet GAN with provable local convergence in a
                single forward pass.
              </p>
              <p>
                On the right, <strong>ADD (Adversarial Diffusion Distillation)</strong> and <strong>LADD (Latent
                ADD)</strong> show how GAN discriminators became the secret weapon behind real-time 1–4 step image
                generators like SDXL-Turbo and SD3-Turbo. Score distillation from the frozen teacher keeps broad mode
                coverage, while the adversarial discriminator restores the razor-sharp high-frequency textures that
                pure MSE distillation smears away.
              </p>
            </>
          ),
          references: [
            {
              label: 'The GAN is dead; long live the GAN! A Modern GAN Baseline (R3GAN)',
              authors: 'Huang, Gokaslan, Kuleshov, Tompkin',
              venue: 'NeurIPS 2024 (arXiv:2501.05441)',
              year: 2024,
            },
            {
              label: 'Adversarial Diffusion Distillation (ADD)',
              authors: 'Sauer, Lorenz, Blattmann, Rombach',
              venue: 'arXiv:2311.17042',
              year: 2023,
            },
            {
              label: 'Fast High-Resolution Image Synthesis with Latent Adversarial Diffusion Distillation (LADD)',
              authors: 'Sauer et al.',
              venue: 'arXiv:2403.12015',
              year: 2024,
            },
          ],
        },
        {
          id: 'dl09-check-wgan-sn',
          title: 'Diagnostic Check: WGAN-GP Normalization & Lipschitz Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'BatchNorm couples gradients across minibatch samples, invalidating WGAN-GP’s per-sample 1-Lipschitz penalty; Spectral Norm enforces σ(W) = 1 cheaply via 1-step power iteration.',
          visual: (
            <CheckQuestion
              scenario="An engineer converts a DCGAN discriminator into a WGAN-GP critic: removes the final sigmoid, adds λ·E[(‖∇_x̂ f(x̂)‖₂ − 1)²] with create_graph=True, runs n_critic = 5 steps, yet training completely stalls with wildly oscillating critic loss."
              prompt="Which remaining legacy DCGAN component is the classic hidden bug breaking WGAN-GP?"
              options={[
                {
                  id: 'a',
                  label: 'Using LeakyReLU instead of sigmoid activations inside hidden critic layers, which breaks smoothness of the KR dual potential',
                  detail: 'LeakyReLU is 1-Lipschitz and ideal for WGAN-GP critics; sigmoid causes vanishing gradients across depth.',
                },
                {
                  id: 'b',
                  label: 'Keeping nn.BatchNorm2d inside the critic, which creates cross-sample dependencies that violate the per-sample gradient penalty',
                  detail: 'Correct! BatchNorm mixes statistics across the entire minibatch, so ∂f(x̂_i)/∂x̂_i is no longer independent of other samples; replace with LayerNorm or GroupNorm.',
                },
                {
                  id: 'c',
                  label: 'Removing the final sigmoid on the critic output layer, allowing unbounded scores f(x) ∈ ℝ to diverge without probability bounds',
                  detail: 'Removing the final sigmoid IS mandatory in WGAN/WGAN-GP because the KR dual critic must be an unbounded scalar f(x) ∈ ℝ.',
                },
                {
                  id: 'd',
                  label: 'Sampling a single scalar ε ~ U[0, 1] per sample instead of drawing independent interpolation weights per spatial pixel location',
                  detail: 'Sampling one scalar ε per sample is mandatory so x̂ lies on the straight line segment connecting x_real and x_fake!',
                },
              ]}
              correctId="b"
              explanation="WGAN-GP's theorem penalizes the gradient norm of each individual sample mapping f(x̂_i) independently. BatchNorm couples every sample in the minibatch through shared mean/variance statistics, turning f into a batch→batch function and corrupting the 1-Lipschitz penalty. Replacing BatchNorm with LayerNorm, GroupNorm, or InstanceNorm fixes it immediately."
            />
          ),
          notes: (
            <>
              <p>
                Check each legacy DCGAN layer against WGAN-GP’s per-sample 1-Lipschitz requirement: ask which layer
                mixes statistics across different images inside the same minibatch.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-09-sec-diagnostics-lab',
      number: '9.2.3',
      title: 'FID, Precision–Recall Diagnostics, Production Forensics & Lab',
      depth: 'sota',
      summary:
        'Fréchet Inception Distance closed-form Gaussian Wasserstein-2 formula and estimator traps, Improved Precision & Recall k-NN manifolds, live loss forensics, Staff/Principal model selection matrix, and interactive ElboVaeGanLab.',
      prerequisites: ['Topics 9.1 & 9.2'],
      terms: ['FID', 'Inception-v3', 'Wasserstein-2', 'Precision & Recall', 'Density & Coverage', 'Loss Forensics', 'ElboVaeGanLab'],
      slides: [
        {
          id: 'dl09-fid-math-pitfalls',
          title: 'Fréchet Inception Distance (FID): Closed-Form W₂ & Blind Spots',
          subtitle: 'Stage 3/6 · Gaussian embedding distance, finite-sample bias & why one scalar hides mode collapse',
          tag: 'Evaluation · FID Math',
          fragments: 1,
          takeaway:
            'FID is simply squared Wasserstein-2 distance between two Gaussians fit to Inception-v3 features — useful as a trend metric, dangerous if trusted blindly across sample sizes, domains, or resizing libraries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Exact FID Formula (Heusel et al., NeurIPS 2017) = Squared Wasserstein-2 on Features
                </div>
                <MathFormula
                  tex="\mathrm{FID}(\mathcal{N}_r, \mathcal{N}_g) = \|\boldsymbol{\mu}_r - \boldsymbol{\mu}_g\|_2^2 + \operatorname{tr}\!\left(\Sigma_r + \Sigma_g - 2(\Sigma_r \Sigma_g)^{1/2}\right)"
                  display
                />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                  <strong>FID (Fréchet Inception Distance)</strong> embeds <MathFormula tex="N" /> real and{' '}
                  <MathFormula tex="N" /> fake images through a pretrained ImageNet <strong>Inception-v3</strong>{' '}
                  classifier’s penultimate <code>pool3</code> layer (<MathFormula tex="\mathbb{R}^{2048}" />), fits a
                  multivariate Gaussian <MathFormula tex="(\mu, \Sigma)" /> to each cloud, and computes their squared{' '}
                  <strong>Wasserstein-2 (<MathFormula tex="W_2" />)</strong> distance (0 = identical mean &amp;
                  covariance; lower is better).
                </p>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>1. Finite-Sample Bias</div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Estimating a <MathFormula tex="2048 \times 2048" /> covariance (<MathFormula tex="\sim 2.1\text{M}" />{' '}
                      entries!) from small <MathFormula tex="N" /> severely inflates FID. Never compare{' '}
                      <code>FID-10k</code> directly against <code>FID-50k</code>!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>2. Resizing &amp; Domain Traps</div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      PIL vs. TensorFlow bilinear vs. bicubic anti-aliasing shifts FID by <strong>2–5 points</strong>!
                      Use <code>clean-fid</code>. On medical/satellite/art domains, swap Inception-v3 for{' '}
                      <strong>DINOv2 / CLIP FD</strong> (same Gaussian distance in modern vision-foundation features).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>3. Single-Scalar Blind Spot</div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      FID collapses <strong>fidelity</strong> AND <strong>diversity</strong> into one number — and
                      memorizing training images scores <code>FID = 0</code>! Always pair with Precision/Recall +
                      memorization check.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the formula inside the top box — <strong>FID (Fréchet Inception Distance)</strong> is not an
                arbitrary heuristic; it is the exact closed-form squared <strong>Wasserstein-2</strong> optimal
                transport distance between two multivariate Gaussians fit to 2048-D Inception-v3 features. The first
                term checks whether the average image looks right (mean shift), while the trace term compares the shape
                and spread of the two feature clouds (covariance mismatch).
              </p>
              <p>
                Because Gaussians only capture mean and covariance, read the three warning cards below before trusting
                any published leaderboard number. First, estimating a <MathFormula tex="2048 \times 2048" /> matrix from
                too few samples (<MathFormula tex="N" />) creates upward finite-sample bias — always compare equal{' '}
                <code>N</code> (such as FID-50k). Second, tiny image-resizing differences between PIL and TensorFlow
                shift scores by 2–5 points, so standardize with <code>clean-fid</code> (and swap Inception for DINOv2
                or CLIP on non-ImageNet domains). Third, FID blends quality and diversity into one number — and
                literally memorizing training photos scores a perfect zero!
              </p>
            </>
          ),
          references: [
            {
              label: 'GANs Trained by a Two Time-Scale Update Rule Converge to a Local Nash Equilibrium',
              authors: 'Heusel, Ramsauer, Unterthiner, Nessler, Hochreiter',
              venue: 'NeurIPS',
              year: 2017,
            },
          ],
        },
        {
          id: 'dl09-precision-recall-kynk',
          title: 'Improved Precision & Recall (k-NN Manifolds)',
          subtitle: 'Stage 4/6 · Separately diagnosing GAN mode collapse vs. VAE blurry over-smoothing',
          tag: 'Evaluation · P/R Manifolds',
          fragments: 1,
          takeaway:
            'Kynkäänniemi et al. (2019) separate fidelity (Precision: % fakes inside real k-NN manifold) from coverage (Recall: % reals inside fake k-NN manifold) — exposing pathologies FID hides.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PrecisionRecallQuadrantSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Exact k-NN Definitions (Sajjadi 2018 → Kynkäänniemi 2019)">
                  Build a hypersphere around every real feature <MathFormula tex="\phi_r" /> with radius equal to its{' '}
                  <MathFormula tex="k" />-th nearest real neighbor (typically <MathFormula tex="k=3" />).{' '}
                  <strong>Precision</strong> = fraction of generated samples falling inside at least one real sphere
                  (fidelity). <strong>Recall</strong> = fraction of real samples falling inside at least one generated
                  sphere (diversity/mode coverage). The <strong>truncation trick</strong> (<MathFormula tex="\psi < 1" />,
                  shrinking sampled noise <MathFormula tex="z" /> toward the mean) trades Recall ↓ for Precision ↑!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Use the four-quadrant SVG diagram above like a visual diagnostic chart. Each dashed green circle
                represents a real data mode, and each blue or red dot is a generated sample. In the{' '}
                <strong>top-right (green)</strong>, a healthy model puts samples strictly inside real modes and covers
                every mode evenly. In the <strong>top-left (amber)</strong>, a mode-collapsed GAN achieves high{' '}
                <strong>Precision</strong> (every fake looks sharp and realistic) but terrible <strong>Recall</strong>{' '}
                (the entire right circle is empty!).
              </p>
              <p>
                Now look diagonally opposite at the <strong>bottom-right (blue)</strong>: a classic MSE-trained VAE
                hits high <strong>Recall</strong> (covering both real modes) yet suffers low <strong>Precision</strong>{' '}
                because red dots spill blurry hybrids into the empty valley between them. Finally, the{' '}
                <strong>bottom-left (red)</strong> shows outright training divergence where outputs miss the real
                manifold completely. Remember that two models can tie on FID while sitting in completely opposite
                quadrants — always inspect Precision and Recall alongside FID!
              </p>
            </>
          ),
          references: [
            {
              label: 'Improved Precision and Recall Metric for Assessing Generative Models',
              authors: 'Kynkäänniemi, Karras, Laine, Lehtinen, Aila',
              venue: 'NeurIPS',
              year: 2019,
            },
            {
              label: 'Assessing Generative Models via Precision and Recall',
              authors: 'Sajjadi, Bachem, Lucic, Bousquet, Gelly',
              venue: 'NeurIPS',
              year: 2018,
            },
          ],
        },
        {
          id: 'dl09-loss-forensics-trace',
          title: 'Staff/Principal Forensics: Live Failure Signatures & Fixes',
          subtitle: 'Stage 6 · Rapid triage table for Flows, VAEs, VQ-VAEs & GANs in production training',
          tag: 'Production · Forensics',
          fragments: 1,
          takeaway:
            'Every generative family leaves a unique telemetry fingerprint when failing: inspect log|det J|, KL/Active Units, codebook perplexity, and D(real)/D(fake) + P/R before touching architecture.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Production Generative Training Incident Triage"
                columns={['Telemetry Signal', 'Observed Signature', 'Transition']}
                steps={[
                  {
                    label: 'Flow Jacobian NaN / Spike',
                    status: 'fault',
                    summary: 'Affine scale s blows up → exp(s) overflows BF16/FP16 → log|det J| = +∞ / NaN.',
                    state: {
                      'Primary Symptom': 'NLL jumps +1e4 then NaN at step 2k',
                      'Root Cause': 'Unclamped scale net s(x_A) on outlier input',
                      'First-Line Fix': 'scale_clamp * tanh(raw_s), zero-init final proj',
                      'Secondary Check': 'Verify dequantization noise & ActNorm init',
                    },
                  },
                  {
                    label: 'VAE Posterior Collapse',
                    status: 'fault',
                    summary: 'Decoder ignores z entirely; loss plateaus smoothly while reconstructions look like dataset mean.',
                    state: {
                      'Primary Symptom': 'D_KL(q‖p) < 0.05 nats; Active Units = 0',
                      'Root Cause': 'Strong decoder or β too high early in training',
                      'First-Line Fix': 'Cyclical KL annealing + Free Bits (τ=0.1/dim)',
                      'Secondary Check': 'Compare x̂ with z ~ p(z) vs. z = 0 outputs',
                    },
                  },
                  {
                    label: 'VQ-VAE Dead Codebook',
                    status: 'fault',
                    summary: 'Perplexity crashes well below K; quantized textures show posterization artifacts.',
                    state: {
                      'Primary Symptom': 'Active codes < 25% of K; MSE stuck high',
                      'Root Cause': 'Sparse argmin updates strand unvisited e_k',
                      'First-Line Fix': 'Switch to FSQ (K≤4K) or LFQ/BSQ (K≥64K)',
                      'Secondary Check': 'If VQ locked-in: EMA + k-means dead-code reset',
                    },
                  },
                  {
                    label: 'GAN Discriminator / Mode Collapse',
                    status: 'fault',
                    summary: 'D(real)→1, D(fake)→0 (vanishing G grad) OR sharp repeats with crashing Recall.',
                    state: {
                      'Primary Symptom': 'FID stalls; Precision high / Recall crashes',
                      'Root Cause': 'JS saturation / unregularized fake escape',
                      'First-Line Fix': 'R3GAN RpGAN + R₁/R₂ or WGAN-GP (NO BatchNorm!)',
                      'Secondary Check': 'Check TTUR lr ratio, EMA G weights, aug leakage',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Augmentation Leakage Trap (ADA / DiffAugment)">
                  Applying data augmentation to real+fake images prevents discriminator overfitting on small datasets,
                  but non-invertible augs leak directly into generated samples (e.g., randomly flipping images upside
                  down causes <MathFormula tex="G" /> to output upside-down faces!). Always use{' '}
                  <strong>adaptive probability <MathFormula tex="p < 0.8" /></strong> (Karras et al., 2020 ADA)
                  controlled by real-batch validation overfitting heuristic.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through all four incident tabs in the trace table — treat this slide as a production runbook when
                a training job goes sideways. Never guess hyperparameters blindly; match the observed telemetry to its
                exact mathematical cause. If a <strong>Flow</strong> jumps to NaN around step 2k, look immediately at
                unclamped scale outputs causing <MathFormula tex="\exp(s)" /> overflow. If a <strong>VAE</strong>{' '}
                plateaus cleanly yet outputs the blurry dataset average, check <MathFormula tex="D_{\mathrm{KL}}(q\|p)" />{' '}
                and Active Units to catch posterior collapse, then apply cyclical KL annealing or free bits.
              </p>
              <p>
                If a <strong>VQ-VAE</strong> shows posterized textures and active codes below 25%, sparse{' '}
                <code>argmin</code> updates have stranded dead centroids — swapping to FSQ or LFQ/BSQ eliminates that
                failure class completely. If a <strong>GAN</strong> stalls with <MathFormula tex="D" /> near 100%
                accuracy or crashing Recall, add <MathFormula tex="R_1/R_2" /> regularization or switch to R3GAN /
                WGAN-GP (without BatchNorm). Finally, watch the callout on adaptive augmentation so aggressive transforms
                never leak into generated images.
              </p>
            </>
          ),
        },
        {
          id: 'dl09-arch-selection-matrix',
          title: 'Architecture Selection Matrix: Flows vs. VAEs vs. GANs vs. Diffusion',
          subtitle: 'Stage 6 · Matching exact production SLAs (latency, likelihood, coverage, sharpness) to model family',
          tag: 'Production · Design Matrix',
          fragments: 1,
          takeaway:
            'No single family wins every axis: use FSQ/KL-VAE as latent tokenizers, TarFlow/STARFlow for exact BPD + continuous generation, and R3GAN/LADD whenever 1–4 step real-time latency is non-negotiable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Typical Single-Pass Sample Latency & Qualitative Trade-Off Index (Higher = Stronger Fit)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'R3GAN / LADD (1–4 NFE)', sublabel: 'Best real-time sharpness; implicit p(x)', value: 96, displayValue: '1 step (fastest)', tone: 'purple' },
                  { label: 'KL-VAE / FSQ Tokenizer', sublabel: 'Best compression & latent structure for LLMs', value: 92, displayValue: '1 pass (encoder/dec)', tone: 'accent' },
                  { label: 'TarFlow / STARFlow (2025)', sublabel: 'Exact BPD + strong samples; AR flow cost', value: 84, displayValue: 'Exact NLL + high Q', tone: 'ok' },
                  { label: 'RealNVP / Glow Coupling', sublabel: 'Exact NLL + 1-pass inverse; weaker FID', value: 70, displayValue: '1 pass (moderate FID)', tone: 'teal' },
                  { label: 'Baseline Diffusion (25–50 NFE)', sublabel: 'Best diversity/FID (see Ch 10); slower NFE', value: 55, displayValue: '25–50 ODE steps', tone: 'warn' },
                ]}
                footnote="Qualitative production selection profile bridging Chapter 9 (Flows/VAEs/GANs) directly to Chapter 10 (Score/Diffusion & Flow Matching)."
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>When Chapter 9 Families Beat Diffusion</div>
                    <ul style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                      <li><strong>Exact anomaly detection / BPD / lossless coding:</strong> Flows (TarFlow/RealNVP).</li>
                      <li><strong>Discrete visual/audio/action tokens for LLMs:</strong> FSQ / LFQ / BSQ.</li>
                      <li><strong>Continuous latent compression (8×–16× downsample):</strong> LDM KL-VAE + LPIPS + PatchGAN.</li>
                      <li><strong>Strict &lt;10 ms 1-step synthesis on edge/mobile:</strong> R3GAN or LADD-distilled generator.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Real-World Hybrid Stacks (2025–2026)</div>
                    <ul style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                      <li><strong>Video/Image AR LLM:</strong> BSQ/FSQ Tokenizer + Decoder-Only Transformer.</li>
                      <li><strong>Latent Diffusion / DiT:</strong> KL-VAE (with PatchGAN loss!) + Flow Matching (Ch 10).</li>
                      <li><strong>Real-Time Turbo Gen:</strong> Diffusion Teacher + LADD Adversarial Student.</li>
                      <li><strong>Unified Raw Multimodal:</strong> JetFormer (Jet Flow + AR Transformer).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the chart as a systems-design trade-off matrix linking every model family from Chapter 9 straight
                into Chapter 10 (Diffusion &amp; Flow Matching). Notice there is no single universal winner: baseline
                diffusion gives top-tier diversity and sample quality but spends 25–50 sequential neural evaluations per
                image. When your product demands strict single-step edge latency, <strong>R3GAN</strong> or an{' '}
                <strong>LADD-distilled</strong> generator leads the top bar; when you need compact tokens feeding a
                multimodal LLM, <strong>KL-VAEs and FSQ/LFQ/BSQ</strong> shine right below it; and when exact
                log-likelihood in bits per dimension is mandatory, <strong>TarFlow/STARFlow</strong> and coupling flows
                take over.
              </p>
              <p>
                Pay special attention to the bottom-right box, <strong>Real-World Hybrid Stacks</strong>. Frontier
                production models almost always <em>compose</em> these chapters together: for example, a modern latent
                diffusion pipeline trains its image autoencoder with a KL-VAE objective <em>plus</em> a PatchGAN
                adversarial loss, generates latents with Flow Matching (Chapter 10), and distills inference down to 1–4
                steps using LADD!
              </p>
            </>
          ),
        },
        {
          id: 'dl09-interactive-elbo-vae-gan-lab',
          title: 'Interactive Simulator: Flows, ELBO/β-VAE, VQ vs. FSQ & GAN/WGAN-GP',
          subtitle: 'Stage 6 · Predict → Observe → Explain across all four core Chapter 9 mechanisms',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'Interactively verifying mass conservation ∫p_X dx = 1, the exact identity ELBO + D_KL(q‖p(z|x)) = log p(x), VQ vs. FSQ utilization, and JS saturation vs. W₁ linearity cements every equation in Chapter 9.',
          visual: <ElboVaeGanLab />,
          notes: (
            <>
              <p>Step through all four presets inside <code>ElboVaeGanLab</code>:</p>
              <ol>
                <li>
                  <strong>Flow |det J|⁻¹:</strong> Increase log-scale <MathFormula tex="s" /> to{' '}
                  <MathFormula tex="0.69" /> (<MathFormula tex="2\times" /> stretch) and compare the exact teal PDF
                  (area = 1.000) against the naive dotted red curve (area = 2.000).
                </li>
                <li>
                  <strong>ELBO &amp; β-VAE Gap:</strong> Drag <MathFormula tex="\mu_q, \sigma_q" /> and click{' '}
                  <em>Snap to β-Optimum</em> at <MathFormula tex="\beta = 1.0" /> vs. <MathFormula tex="\beta = 4.0" />{' '}
                  to confirm <MathFormula tex="\mathrm{ELBO} + D_{\mathrm{KL}}(q\|p(z|x)) \equiv \log p(x)" /> holds
                  identically while Rate collapses.
                </li>
                <li>
                  <strong>VQ vs. FSQ Grid:</strong> Push quadrant skew to <MathFormula tex="1.5" /> and toggle between
                  learned VQ-VAE (dead red dashed codes!) and fixed FSQ rounding grid (zero auxiliary losses!).
                </li>
                <li>
                  <strong>JS vs. WGAN W₁:</strong> Drag separation <MathFormula tex="\theta" /> past{' '}
                  <MathFormula tex="1.0" /> with <MathFormula tex="\sigma = 0.14" /> and watch JS flatten at{' '}
                  <MathFormula tex="\ln 2 \approx 0.693" /> while <MathFormula tex="W_1 = |\theta|" /> stays linear!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dl09-check-fid-forensics',
          title: 'Diagnostic Check: FID Blind Spot & Family Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.3',
          fragments: 0,
          takeaway:
            'FID collapses fidelity and diversity into one Gaussian moment distance; Precision/Recall immediately separates GAN mode collapse (high P, low R) from VAE blur (low P, high R).',
          visual: (
            <CheckQuestion
              scenario="You benchmark two generative checkpoints on 50K images using clean-fid: Model X reports FID = 16.2 (Precision = 0.88, Recall = 0.14), while Model Y reports FID = 16.4 (Precision = 0.31, Recall = 0.82). A junior engineer says 'both models are tied — ship Model X because 16.2 < 16.4.'"
              prompt="What distinct pathologies do Model X and Model Y actually exhibit, and why did FID fail to warn you?"
              options={[
                {
                  id: 'a',
                  label: 'Model X is blurry and over-smoothed across modes (classic VAE pathology), while Model Y suffered severe mode collapse (classic GAN pathology)',
                  detail: 'Precision/Recall roles are swapped! High Precision = sharp samples inside real support; low Recall = missing modes (collapse).',
                },
                {
                  id: 'b',
                  label: 'Model X is strictly better on both quality and diversity since FID is lower, and Recall = 0.14 confirms low training-set memorization risk',
                  detail: 'Recall = 0.14 means 86% of the real data manifold is completely uncovered — catastrophic mode collapse!',
                },
                {
                  id: 'c',
                  label: 'Model X collapsed modes (sharp but misses 86% of real modes), while Model Y covers modes broadly with blurry samples; FID conflates both in W₂',
                  detail: 'Correct! FID fits one unimodal Gaussian (μ, Σ) and sums fidelity + diversity errors into one scalar, hiding opposite P/R failure modes.',
                },
                {
                  id: 'd',
                  label: 'Both checkpoints must share corrupted Inception-v3 features because manifold Precision and Recall must always sum to 1.0 on healthy models',
                  detail: 'Precision and Recall are independent manifold coverage fractions; a healthy model achieves BOTH high Precision and high Recall (e.g., 0.80+, 0.70+).',
                },
              ]}
              correctId="c"
              explanation="Precision measures what fraction of generated samples fall inside the real k-NN manifold (fidelity/sharpness), while Recall measures what fraction of real samples fall inside the generated manifold (diversity/mode coverage). Model X (P=0.88, R=0.14) is a textbook mode-collapsed GAN; Model Y (P=0.31, R=0.82) is a textbook blurry over-smoothed VAE. Always audit FID alongside (Precision, Recall) and memorization checks."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Model X and Model Y can score nearly identical FID despite looking completely different —
                match each checkpoint’s Precision and Recall pair directly to the four-quadrant manifold diagram from
                two slides ago.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
