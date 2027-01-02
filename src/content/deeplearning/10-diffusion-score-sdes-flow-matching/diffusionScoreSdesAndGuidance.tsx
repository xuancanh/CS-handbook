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

const DDPM_TRAIN_SAMPLE_CODE = `def ddpm_train_step(eps_model, x0, alpha_bar, opt):
    # x0: (B, C, H, W) clean data, alpha_bar: (T,) cumulative product of (1 - beta_t)
    B, T = x0.shape[0], alpha_bar.shape[0]
    t = torch.randint(0, T, (B,), device=x0.device)        # uniform timestep per sample
    eps = torch.randn_like(x0)                               # target noise ~ N(0, I)
    ab = alpha_bar[t].view(B, 1, 1, 1)
    x_t = ab.sqrt() * x0 + (1 - ab).sqrt() * eps             # closed-form q(x_t | x_0)
    loss = F.mse_loss(eps_model(x_t, t), eps)                # L_simple (Ho et al., 2020)
    opt.zero_grad(); loss.backward(); opt.step()
    return loss

@torch.no_grad()
def ddpm_ancestral_sample(eps_model, shape, betas, alpha_bar):
    x = torch.randn(shape)                                   # x_T ~ N(0, I)
    for t in reversed(range(len(betas))):
        tt = torch.full((shape[0],), t)
        eps_hat = eps_model(x, tt)
        alpha_t, ab = 1 - betas[t], alpha_bar[t]
        mean = (x - betas[t] / (1 - ab).sqrt() * eps_hat) / alpha_t.sqrt()
        if t > 0:
            ab_prev = alpha_bar[t - 1]
            var = betas[t] * (1 - ab_prev) / (1 - ab)            # posterior variance beta_tilde
            x = mean + var.sqrt() * torch.randn_like(x)
        else:
            x = mean
    return x`;

function DdpmForwardTraceSvg() {
  const cells = [
    { t: 't = 0 (data)', l1: 'ᾱ₀ = 1.000', l2: 'x₀ = 2.000', l3: 'SNR = ∞', tone: 'ok' },
    { t: 't = 1 · β₁ = 0.1', l1: 'ᾱ₁ = 0.900', l2: '0.949·2 + 0.316·0.5', l3: 'x₁ = 2.055 · SNR 9.0', tone: 'accent' },
    { t: 't = 2 · β₂ = 0.2', l1: 'ᾱ₂ = 0.9·0.8 = 0.720', l2: '0.849·2 + 0.529·0.5', l3: 'x₂ = 1.962 · SNR 2.57', tone: 'accent' },
    { t: 't = 3 · β₃ = 0.3', l1: 'ᾱ₃ = 0.72·0.7 = 0.504', l2: '0.710·2 + 0.704·0.5', l3: 'x₃ = 1.772 · SNR 1.02', tone: 'warn' },
  ];
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable three-step DDPM forward noising of scalar x0 = 2 with shared noise epsilon = 0.5"
    >
      <rect x="10" y="8" width="800" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Closed-form forward jumps x_t = √ᾱ_t · x₀ + √(1 − ᾱ_t) · ε   (x₀ = 2.0, shared ε = 0.5)
      </text>
      {cells.map((c, i) => {
        const x = 26 + i * 196;
        const stroke = `var(--${c.tone}-border)`;
        const fill = `var(--${c.tone}-soft)`;
        const color = `var(--${c.tone})`;
        return (
          <g key={c.t}>
            <rect x={x} y="44" width="180" height="86" rx="7" fill={fill} stroke={stroke} />
            <text x={x + 12} y="62" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {c.t}
            </text>
            <text x={x + 12} y="80" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.l1}
            </text>
            <text x={x + 12} y="97" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {c.l2}
            </text>
            <text x={x + 12} y="116" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {c.l3}
            </text>
            {i < 3 && (
              <line x1={x + 182} y1="87" x2={x + 194} y2="87" stroke="var(--text-muted)" strokeWidth="1.4" />
            )}
          </g>
        );
      })}
      <rect x="26" y="142" width="376" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="38" y="160" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Variance preserved: ᾱ_t·Var(x₀) + (1 − ᾱ_t) = 1 if Var(x₀) = 1
      </text>
      <text x="38" y="178" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Signal coefficient 1 → 0.949 → 0.849 → 0.710 (monotone decay)
      </text>
      <rect x="418" y="142" width="376" height="52" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="430" y="160" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Posterior q(x₂ | x₃, x₀): μ̃ = 0.513·x₀ + 0.472·x₃ = 1.863
      </text>
      <text x="430" y="178" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        β̃₃ = (1 − ᾱ₂)/(1 − ᾱ₃)·β₃ = 0.28/0.496·0.3 = 0.169
      </text>
    </svg>
  );
}

function SdeOdeTrajectorySvg() {
  const odePaths = [
    'M 60 70 C 160 72, 250 92, 330 120',
    'M 60 110 C 160 112, 250 118, 330 126',
    'M 60 150 C 160 148, 250 140, 330 134',
  ];
  const sdePaths = [
    'M 470 70 L 500 78 L 525 66 L 552 88 L 578 84 L 604 104 L 630 98 L 660 114 L 690 108 L 740 122',
    'M 470 110 L 498 104 L 522 122 L 548 112 L 574 128 L 600 116 L 628 132 L 656 120 L 690 134 L 740 128',
    'M 470 150 L 496 160 L 520 142 L 548 150 L 576 136 L 604 146 L 632 132 L 660 140 L 692 126 L 740 134',
  ];
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Schematic comparison of deterministic probability-flow ODE trajectories versus stochastic reverse SDE trajectories sharing the same marginals"
    >
      <rect x="12" y="8" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="26" y="28" fontSize="10" fontWeight="700" fill="var(--ok)">
        A. Probability-Flow ODE (deterministic, invertible)
      </text>
      {odePaths.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      ))}
      <text x="26" y="58" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">x_T ~ N(0, I)</text>
      <text x="300" y="58" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₀ ~ p_data</text>
      <text x="26" y="174" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        dx/dt = f(x,t) − ½ g(t)² ∇ₓ log p_t(x)
      </text>
      <text x="26" y="190" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Smooth paths ⇒ high-order solvers, 10–35 NFE
      </text>

      <rect x="420" y="8" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="434" y="28" fontSize="10" fontWeight="700" fill="var(--warn)">
        B. Reverse-Time SDE (stochastic, Anderson 1982)
      </text>
      {sdePaths.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--warn)" strokeWidth="1.4" />
      ))}
      <text x="434" y="58" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">x_T ~ N(0, I)</text>
      <text x="708" y="58" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₀ ~ p_data</text>
      <text x="434" y="174" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        dx = [f − g² ∇ₓ log p_t(x)] dt + g dw̄
      </text>
      <text x="434" y="190" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Same marginals p_t, noise corrects drift error
      </text>
    </svg>
  );
}

export const diffusionScoreSdesAndGuidanceTopic: Topic = {
  id: 'dl-10-topic-diffusion-score-sdes',
  number: '10.1',
  title: 'Denoising Diffusion, Score Matching, SDE/ODE Unification & Guidance',
  summary:
    'DDPM variance-preserving Markov noising and closed-form q(x_t|x_0), the ELBO → ε-prediction objective, noise-schedule pathologies (zero terminal SNR, Min-SNR), Tweedie’s formula and Denoising Score Matching, Song et al. Itô forward/reverse SDEs and the Probability-Flow ODE (DDIM, DPM-Solver, EDM Heun), and Classifier-Free Guidance with its oversaturation fixes.',
  status: 'ready',
  sections: [
    {
      id: 'dl-10-sec-ddpm-forward-elbo',
      number: '10.1.1',
      title: 'DDPM: Forward Markov Noising, Closed-Form q(x_t|x_0) & the ε-Prediction ELBO',
      depth: 'concept',
      summary:
        'From a hand-traceable 3-step scalar noising chain to the exact Gaussian closed form, the tractable posterior q(x_{t−1}|x_t,x_0), the ELBO decomposition that collapses to an ε-MSE, the reference training/sampling loop, and schedule pathologies.',
      prerequisites: ['Chapter 9 (ELBO, KL between Gaussians, reparameterization trick)', 'Gaussian sums & conditioning'],
      terms: [
        'Denoising Diffusion Probabilistic Model (DDPM)',
        'Noise Schedule β_t',
        'Cumulative Signal ᾱ_t',
        'Signal-to-Noise Ratio (SNR)',
        'ε-Prediction',
        'v-Prediction',
        'Zero Terminal SNR',
      ],
      slides: [
        {
          id: 'dl10-ddpm-forward-intuition',
          title: 'Destroying Data Slowly: A Hand-Traceable 3-Step Forward Chain',
          subtitle: 'Stage 1 · Scalar x₀ = 2 noised with β = (0.1, 0.2, 0.3) and a shared ε = 0.5',
          tag: 'Concept · First Principles',
          fragments: 1,
          takeaway:
            'The forward process is a fixed (unlearned) chain that shrinks the signal by √(1−β_t) and adds Gaussian noise; because Gaussians compose, any x_t can be sampled in ONE jump from x₀.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DdpmForwardTraceSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    One-Step Transition vs. Closed-Form Marginal (Ho, Jain &amp; Abbeel, 2020)
                  </div>
                  <MathFormula
                    tex="q(x_t \mid x_{t-1}) = \mathcal{N}\!\big(\sqrt{1-\beta_t}\,x_{t-1},\ \beta_t I\big) \quad\Longrightarrow\quad q(x_t \mid x_0) = \mathcal{N}\!\big(\sqrt{\bar\alpha_t}\,x_0,\ (1-\bar\alpha_t) I\big),\ \ \bar\alpha_t = \prod_{s=1}^{t}(1-\beta_s)"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.4rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>Key definitions:</strong> <em>Markov chain</em> = each noisy state <MathFormula tex="x_t" /> depends only on <MathFormula tex="x_{t-1}" /> (memoryless).{' '}
                    <em>Variance schedule</em> <MathFormula tex="\beta_t \in (0,1)" /> = noise variance added at step <MathFormula tex="t" />.{' '}
                    <em>Cumulative signal retention</em> <MathFormula tex="\bar\alpha_t" /> = fraction of original signal variance surviving to step <MathFormula tex="t" />.{' '}
                    <em>SNR (signal-to-noise ratio)</em> <MathFormula tex="= \bar\alpha_t / (1-\bar\alpha_t)" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the four cards in the diagram from left to right. A <strong>diffusion model</strong> learns to
                reverse a fixed, unlearned <strong>Markov chain</strong>—meaning each step depends only on the
                immediately previous state <MathFormula tex="x_{t-1}" />, multiplying it by{' '}
                <MathFormula tex="\sqrt{\alpha_t} = \sqrt{1-\beta_t}" /> and adding Gaussian noise of variance{' '}
                <MathFormula tex="\beta_t" />. With the variance schedule <MathFormula tex="\beta = (0.1, 0.2, 0.3)" />,
                the cumulative signal retention drops <MathFormula tex="\bar\alpha = 1 \to 0.900 \to 0.720 \to 0.504" />.
              </p>
              <p>
                Because Gaussians compose, we jump straight from <MathFormula tex="x_0 = 2" /> to{' '}
                <MathFormula tex="x_3 = \sqrt{0.504}\cdot 2 + \sqrt{0.496}\cdot 0.5 = 1.772" />, while the{' '}
                <strong>SNR</strong> falls <MathFormula tex="\infty \to 9.0 \to 2.57 \to 1.02" />. The bottom-left card
                verifies variance preservation (stays 1 when <MathFormula tex="\mathrm{Var}(x_0)=1" />), and the
                bottom-right purple card previews the reverse posterior mean we derive next. Real models use{' '}
                <MathFormula tex="T = 1000" /> tiny steps so <MathFormula tex="x_T" /> approaches pure{' '}
                <MathFormula tex="\mathcal{N}(0, I)" />.
              </p>
            </>
          ),
          references: [
            { label: 'Deep Unsupervised Learning using Nonequilibrium Thermodynamics', authors: 'Sohl-Dickstein et al.', venue: 'ICML', year: 2015 },
            { label: 'Denoising Diffusion Probabilistic Models', authors: 'Ho, Jain & Abbeel', venue: 'NeurIPS', year: 2020 },
          ],
        },
        {
          id: 'dl10-closed-form-posterior-derivation',
          title: 'Formal Derivation: Closed-Form q(x_t|x₀) and the Tractable Posterior q(x_{t−1}|x_t, x₀)',
          subtitle: 'Stage 2 · Induction on Gaussian reparameterization + Bayes on two Gaussians',
          tag: 'Foundations · Exact Gaussians',
          fragments: 1,
          takeaway:
            'The reverse conditional q(x_{t−1}|x_t) is intractable (it needs p_data), but conditioning on x₀ makes it an exact Gaussian with mean μ̃_t(x_t, x₀) and variance β̃_t — the regression target for the learned reverse step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Closed-Form Marginal & Posterior of the Variance-Preserving Chain"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Reparameterize Two Consecutive Steps',
                    tex: 'x_t = \\sqrt{\\alpha_t}\\,x_{t-1} + \\sqrt{1-\\alpha_t}\\,\\epsilon_t = \\sqrt{\\alpha_t\\alpha_{t-1}}\\,x_{t-2} + \\sqrt{\\alpha_t(1-\\alpha_{t-1})}\\,\\epsilon_{t-1} + \\sqrt{1-\\alpha_t}\\,\\epsilon_t',
                    note: 'Each ε is an independent standard Gaussian, so the two noise terms are a sum of independent zero-mean Gaussians.',
                  },
                  {
                    label: '2. Merge Independent Gaussian Noise',
                    tex: '\\mathrm{Var} = \\alpha_t(1-\\alpha_{t-1}) + (1-\\alpha_t) = 1 - \\alpha_t\\alpha_{t-1} \\;\\Longrightarrow\\; x_t = \\sqrt{\\alpha_t\\alpha_{t-1}}\\,x_{t-2} + \\sqrt{1-\\alpha_t\\alpha_{t-1}}\\,\\bar\\epsilon',
                    note: 'Variances of independent Gaussians add; the product of α’s accumulates multiplicatively.',
                  },
                  {
                    label: '3. Induction to x₀',
                    tex: 'x_t = \\sqrt{\\bar\\alpha_t}\\,x_0 + \\sqrt{1-\\bar\\alpha_t}\\,\\epsilon, \\qquad \\epsilon \\sim \\mathcal{N}(0, I)',
                    note: 'Training samples a random t and jumps directly — no need to simulate t sequential steps.',
                  },
                  {
                    label: '4. Bayes: q(x_{t−1}|x_t,x₀) ∝ q(x_t|x_{t−1}) q(x_{t−1}|x₀)',
                    tex: '\\tilde\\mu_t = \\frac{\\sqrt{\\bar\\alpha_{t-1}}\\,\\beta_t}{1-\\bar\\alpha_t}\\,x_0 + \\frac{\\sqrt{\\alpha_t}\\,(1-\\bar\\alpha_{t-1})}{1-\\bar\\alpha_t}\\,x_t, \\qquad \\tilde\\beta_t = \\frac{1-\\bar\\alpha_{t-1}}{1-\\bar\\alpha_t}\\,\\beta_t',
                    note: 'Completing the square in x_{t−1} of a product of two Gaussians. In the 3-step trace: μ̃₃ = 0.513·2 + 0.472·1.772 = 1.863.',
                  },
                  {
                    label: '5. Substitute x₀ = (x_t − √(1−ᾱ_t) ε)/√ᾱ_t',
                    tex: '\\tilde\\mu_t = \\frac{1}{\\sqrt{\\alpha_t}}\\Big(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar\\alpha_t}}\\,\\epsilon\\Big) \\;\\Longrightarrow\\; \\mu_\\theta(x_t,t) = \\frac{1}{\\sqrt{\\alpha_t}}\\Big(x_t - \\frac{\\beta_t}{\\sqrt{1-\\bar\\alpha_t}}\\,\\epsilon_\\theta(x_t,t)\\Big)',
                    note: 'The network only needs to predict the noise ε that was added — the ε-parameterization.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why the Reverse Step Is (Approximately) Gaussian">
                  For small <MathFormula tex="\beta_t" />, the true reverse kernel{' '}
                  <MathFormula tex="q(x_{t-1} \mid x_t)" /> is close to Gaussian (Feller / Sohl-Dickstein et al.). This
                  approximation breaks when steps are large — exactly why 1–4 step sampling needs flow straightening or
                  distillation (Topic 10.2), not just a bigger stride.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the central asymmetry that makes diffusion trainable. Computing the true reverse step{' '}
                <MathFormula tex="q(x_{t-1} \mid x_t) = \int q(x_{t-1} \mid x_t, x_0)\, q(x_0 \mid x_t)\, dx_0" /> is
                intractable because we do not know the data posterior <MathFormula tex="q(x_0 \mid x_t)" />. Yet
                conditioning on the clean sample <MathFormula tex="x_0" />—which we <em>do</em> have during training—turns
                the first factor into an exact Gaussian with mean <MathFormula tex="\tilde\mu_t" /> and variance{' '}
                <MathFormula tex="\tilde\beta_t" />.
              </p>
              <p>
                In step 5, substituting <MathFormula tex="x_0" /> in terms of <MathFormula tex="x_t" /> and{' '}
                <MathFormula tex="\epsilon" /> shows the learned reverse mean{' '}
                <MathFormula tex="\mu_\theta(x_t, t)" /> simply plugs the network’s noise prediction{' '}
                <MathFormula tex="\epsilon_\theta" /> into <MathFormula tex="\tilde\mu_t" />. Ho et al. found both{' '}
                <MathFormula tex="\sigma_t^2 = \beta_t" /> and <MathFormula tex="\sigma_t^2 = \tilde\beta_t" /> work
                well at <MathFormula tex="T = 1000" />; Improved DDPM (Nichol &amp; Dhariwal, 2021) later learned an
                interpolation between them to support fewer sampling steps.
              </p>
            </>
          ),
          references: [
            { label: 'Improved Denoising Diffusion Probabilistic Models', authors: 'Nichol & Dhariwal', venue: 'ICML', year: 2021 },
          ],
        },
        {
          id: 'dl10-elbo-to-lsimple',
          title: 'From the Variational Bound to a Weighted Denoising MSE',
          subtitle: 'Stage 2/3 · ELBO decomposition, Gaussian KL closed form & the L_simple reweighting',
          tag: 'Foundations · Objective',
          fragments: 1,
          takeaway:
            'The DDPM ELBO decomposes into per-timestep Gaussian KLs, each equal to an SNR-weighted ε-MSE; dropping the weights (L_simple) is a deliberate re-weighting toward perceptually important mid/high-noise levels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="ELBO Decomposition of the Diffusion Latent-Variable Model"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Diffusion as a Hierarchical VAE with Fixed Encoder',
                    tex: '-\\log p_\\theta(x_0) \\le \\mathbb{E}_q\\Big[\\underbrace{D_{\\mathrm{KL}}(q(x_T|x_0)\\,\\|\\,p(x_T))}_{L_T\\ \\approx\\ 0} + \\sum_{t=2}^{T}\\underbrace{D_{\\mathrm{KL}}(q(x_{t-1}|x_t,x_0)\\,\\|\\,p_\\theta(x_{t-1}|x_t))}_{L_{t-1}} \\underbrace{- \\log p_\\theta(x_0|x_1)}_{L_0}\\Big]',
                    note: 'Same ELBO as Chapter 9 with latents x_{1:T}; the "encoder" q has no parameters, so L_T is constant.',
                  },
                  {
                    label: '2. KL Between Two Gaussians with Shared Variance',
                    tex: 'L_{t-1} = \\frac{1}{2\\sigma_t^2}\\,\\big\\|\\tilde\\mu_t(x_t,x_0) - \\mu_\\theta(x_t,t)\\big\\|^2 + C',
                    note: 'With fixed variance σ_t², the KL reduces to a scaled squared distance between means.',
                  },
                  {
                    label: '3. Plug in the ε-Parameterization',
                    tex: 'L_{t-1} = \\frac{\\beta_t^2}{2\\sigma_t^2\\,\\alpha_t\\,(1-\\bar\\alpha_t)}\\;\\mathbb{E}_{x_0,\\epsilon}\\big\\|\\epsilon - \\epsilon_\\theta\\big(\\sqrt{\\bar\\alpha_t}x_0 + \\sqrt{1-\\bar\\alpha_t}\\,\\epsilon,\\ t\\big)\\big\\|^2',
                    note: 'Every term of the bound is a denoising regression with a timestep-dependent weight λ_t.',
                  },
                  {
                    label: '4. L_simple: Uniform Weights Over t',
                    tex: 'L_{\\text{simple}}(\\theta) = \\mathbb{E}_{t \\sim \\mathcal{U}\\{1..T\\},\\,x_0,\\,\\epsilon}\\big\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\big\\|^2',
                    note: 'Drops λ_t, down-weighting tiny-noise steps that dominate the bound but barely affect sample quality.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Every Diffusion Loss Is a Weighted ELBO (Kingma et al., 2021; Kingma & Gao, 2023)">
                  Writing everything in log-SNR <MathFormula tex="\lambda = \log(\bar\alpha_t/(1-\bar\alpha_t))" />, ε-,
                  x₀-, v- and flow-matching losses are the same integral{' '}
                  <MathFormula tex="\int w(\lambda)\,\mathbb{E}\|\epsilon - \hat\epsilon_\theta\|^2\, d\lambda" /> with
                  different weightings <MathFormula tex="w(\lambda)" />. Monotone weightings correspond to the ELBO under
                  Gaussian data augmentation — so “which parameterization?” is really “which noise levels matter?”.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This slide is the formal bridge from Chapter 9: a diffusion model is a{' '}
                <strong>hierarchical VAE with T latent layers</strong>, a fixed Gaussian encoder, and a shared decoder
                network across layers (conditioned on <MathFormula tex="t" />). Posterior collapse cannot happen because
                the encoder is not learned and the prior <MathFormula tex="p(x_T) = \mathcal{N}(0,I)" /> is matched by
                construction.
              </p>
              <p>
                Variational Diffusion Models (Kingma et al., NeurIPS 2021) showed the continuous-time ELBO depends only
                on the endpoints of the SNR schedule — the shape between the endpoints only changes the Monte Carlo
                variance, not the bound itself.
              </p>
            </>
          ),
          references: [
            { label: 'Variational Diffusion Models', authors: 'Kingma, Salimans, Poole & Ho', venue: 'NeurIPS', year: 2021 },
            { label: 'Understanding Diffusion Objectives as the ELBO with Simple Data Augmentation', authors: 'Kingma & Gao', venue: 'NeurIPS', year: 2023 },
          ],
        },
        {
          id: 'dl10-ddpm-code-walkthrough',
          title: 'Reference Implementation: ε-Prediction Training & Ancestral Sampling',
          subtitle: 'Stage 3 · Tensor shapes, timestep sampling and the T-step reverse loop',
          tag: 'Mechanism · Algorithm',
          fragments: 1,
          takeaway:
            'Training is embarrassingly parallel over t (one network call per sample), but ancestral sampling is strictly sequential: T network evaluations (NFE) per image — the core cost that Sections 10.1.2 and 10.2 attack.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="DDPM Training Step & Ancestral Sampler"
                filename="ddpm.py"
                language="python"
                code={DDPM_TRAIN_SAMPLE_CODE}
                steps={[
                  {
                    title: 'Uniform Timestep & Noise Sampling',
                    lines: [4, 5],
                    tag: 'Sampling',
                    explanation: 'Each minibatch element gets its own t ~ U{0..T−1} and ε ~ N(0, I) of identical shape (B, C, H, W).',
                  },
                  {
                    title: 'Closed-Form Noising in One Jump',
                    lines: [6, 7],
                    tag: 'q(x_t|x_0)',
                    explanation: 'ᾱ_t is broadcast to (B,1,1,1) so a single fused multiply-add produces x_t without simulating the chain.',
                  },
                  {
                    title: 'L_simple Regression',
                    lines: [8, 9],
                    tag: 'Loss',
                    explanation: 'The U-Net / DiT predicts ε; MSE against the true noise is an unbiased estimator of the uniformly-weighted denoising objective.',
                  },
                  {
                    title: 'Posterior Mean from Predicted Noise',
                    lines: [16, 17, 18, 19],
                    tag: 'μ_θ',
                    explanation: 'Implements μ_θ = (x_t − β_t/√(1−ᾱ_t) · ε̂)/√α_t — the ε-parameterized posterior mean derived on the previous slide.',
                  },
                  {
                    title: 'Stochastic Ancestral Step',
                    lines: [20, 21, 22, 23, 24, 25],
                    tag: 'Reverse',
                    explanation: 'Adds fresh noise with posterior variance β̃_t at every step except the last, giving T sequential NFEs (typically 1000).',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Equivalent Prediction Targets (all linear in x_t)
                  </div>
                  <MathFormula
                    tex="\hat x_0 = \frac{x_t - \sqrt{1-\bar\alpha_t}\,\hat\epsilon}{\sqrt{\bar\alpha_t}}, \qquad v \equiv \sqrt{\bar\alpha_t}\,\epsilon - \sqrt{1-\bar\alpha_t}\,x_0 \ \ (\text{Salimans \& Ho, 2022}), \qquad \nabla_x \log p_t(x_t) \approx -\frac{\hat\epsilon}{\sqrt{1-\bar\alpha_t}}"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.4rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>ε-prediction</strong> predicts the added noise <MathFormula tex="\epsilon" /> (unstable at{' '}
                    <MathFormula tex="\bar\alpha_t \to 0" /> when dividing by <MathFormula tex="\sqrt{\bar\alpha_t}" />).{' '}
                    <strong>x₀-prediction</strong> predicts the clean signal directly (hard at tiny noise).{' '}
                    <strong>v-prediction</strong> blends both into a unit-scale velocity target that stays well conditioned at every <MathFormula tex="t" />.{' '}
                    Shapes: <MathFormula tex="(B, C, H, W)" /> = (batch, channels, height, width).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the training function top to bottom: it takes a batch of clean tensors shaped{' '}
                <MathFormula tex="(B, C, H, W)" />—batch size, channels, height, width—picks an independent random
                timestep <MathFormula tex="t" /> per sample, broadcasts <MathFormula tex="\bar\alpha_t" /> to{' '}
                <MathFormula tex="(B, 1, 1, 1)" />, jumps straight to <MathFormula tex="x_t" />, and regresses the
                network’s output onto the true noise <MathFormula tex="\epsilon" />. The timestep enters every U-Net or
                DiT block via a sinusoidal embedding and MLP.
              </p>
              <p>
                By contrast, <code>ddpm_ancestral_sample</code> runs a strict sequential loop from{' '}
                <MathFormula tex="T-1" /> down to <MathFormula tex="0" />, incurring <MathFormula tex="T" /> sequential{' '}
                <strong>NFE</strong> (number of function evaluations) per image. Although{' '}
                <MathFormula tex="\epsilon" />-, <MathFormula tex="x_0" />-, and <MathFormula tex="v" />-prediction are
                algebraically interconvertible given <MathFormula tex="x_t" />, they behave very differently
                numerically: dividing by <MathFormula tex="\sqrt{\bar\alpha_t}" /> amplifies errors near pure noise,
                which is why modern samplers prefer <MathFormula tex="v" />-prediction or preconditioning.
              </p>
            </>
          ),
        },
        {
          id: 'dl10-schedule-pathologies',
          title: 'Noise-Schedule Pathologies: Terminal SNR Leaks, Wasted Steps & Loss Weighting Cliffs',
          subtitle: 'Stage 4 · Cosine schedules, zero terminal SNR, v-prediction and Min-SNR-γ weighting',
          tag: 'Advanced · Trade-Offs',
          fragments: 1,
          takeaway:
            'If ᾱ_T > 0 the model is trained on x_T that still leaks low-frequency signal (e.g. mean brightness) but sampled from pure noise — a train/test mismatch that silently caps the reachable output distribution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Pathology 1: Non-Zero Terminal SNR (Lin et al., 2024)
                  </div>
                  <p style={{ fontSize: '0.84rem', margin: '0 0 0.45rem 0', lineHeight: 1.5 }}>
                    Stable Diffusion’s scaled-linear schedule ends at <MathFormula tex="\sqrt{\bar\alpha_T} \approx 0.068" />: the
                    image mean survives into <MathFormula tex="x_T" />. At inference we start from zero-mean noise, so the
                    model can never produce very dark or very bright images.
                  </p>
                  <MathFormula tex="\text{Zero-terminal-SNR: rescale } \bar\alpha_T = 0,\ v\text{-pred, trailing } t" display />
                  <p style={{ fontSize: '0.77rem', margin: '0.35rem 0 0', lineHeight: 1.4, color: 'var(--text-muted)' }}>
                    <strong>Trailing timesteps</strong> = start sampling strictly at <MathFormula tex="t = T" /> (where <MathFormula tex="\mathrm{SNR}=0" />).
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Pathology 2: Wasted Steps &amp; Conflicting Gradients
                  </div>
                  <p style={{ fontSize: '0.84rem', margin: '0 0 0.45rem 0', lineHeight: 1.5 }}>
                    The linear β schedule destroys low-resolution images too quickly — many late steps are near-pure noise
                    (Nichol &amp; Dhariwal’s cosine schedule fixes this). Uniform ε-loss over t also lets tiny-noise steps
                    pull gradients against high-noise steps, slowing convergence.
                  </p>
                  <MathFormula tex="w_t^{\text{Min-SNR}} = \frac{\min(\mathrm{SNR}(t),\ \gamma)}{\mathrm{SNR}(t)},\ \ \gamma = 5" display />
                  <p style={{ fontSize: '0.77rem', margin: '0.35rem 0 0', lineHeight: 1.4, color: 'var(--text-muted)' }}>
                    <strong>Min-SNR-γ</strong> caps the effective loss weight at high SNR so tiny-noise steps stop dominating gradients.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Resolution Shifts the Effective SNR">
                  Neighbouring pixels are highly correlated, so at higher resolution the same per-pixel noise destroys
                  less global structure. Simple Diffusion (Hoogeboom et al., 2023) and SD3 (Esser et al., 2024) shift the
                  schedule toward more noise as resolution grows — forgetting this shift is a classic cause of
                  “high-res model generates duplicated/incoherent layouts”.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Lin et al. (WACV 2024) traced the “Stable Diffusion cannot make a pure black image” bug to the schedule:
                with <MathFormula tex="\sqrt{\bar\alpha_T} = 0.068" />, a fraction of the clean image is always present
                at training time. Their four-part fix: (1) rescale the schedule to zero terminal SNR, (2) switch to
                v-prediction (ε-prediction is undefined at SNR = 0 because <MathFormula tex="x_T = \epsilon" /> exactly),
                (3) always start sampling from the last timestep (“trailing” spacing), (4) rescale CFG to avoid
                over-exposure.
              </p>
              <p>
                Min-SNR-γ (Hang et al., ICCV 2023) treats diffusion training as multi-task learning over timesteps and
                clamps the effective weight, reporting several-fold faster convergence.
              </p>
            </>
          ),
          references: [
            { label: 'Common Diffusion Noise Schedules and Sample Steps are Flawed', authors: 'Lin, Liu, Li & Yang', venue: 'WACV', year: 2024 },
            { label: 'Efficient Diffusion Training via Min-SNR Weighting Strategy', authors: 'Hang et al.', venue: 'ICCV', year: 2023 },
            { label: 'simple diffusion: End-to-end diffusion for high resolution images', authors: 'Hoogeboom, Heek & Salimans', venue: 'ICML', year: 2023 },
          ],
        },
        {
          id: 'dl10-check-ddpm-terminal-snr',
          title: 'Diagnostic Check: Forward Process & Terminal SNR',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.1',
          fragments: 0,
          takeaway:
            'Zero terminal SNR plus v-prediction aligns the training distribution of x_T with the pure-noise sampler start.',
          visual: (
            <CheckQuestion
              scenario="A fine-tuned latent diffusion model (ε-prediction, scaled-linear schedule with √ᾱ_T ≈ 0.068, 1000 steps) cannot generate a ‘pitch-black night sky’: every output has medium average brightness, regardless of prompt or CFG scale."
              prompt="What is the most precise root cause and fix?"
              options={[
                {
                  id: 'a',
                  label: 'The VAE decoder clips extreme dark latents toward zero; retrain the autoencoder with a perceptual LPIPS loss and wider latent range',
                  detail: 'The VAE reconstructs dark images fine; the issue is which latents the diffusion model can reach from pure noise.',
                },
                {
                  id: 'b',
                  label: 'The CFG scale is too conservative; raising guidance w to 15 amplifies conditional contrast and pushes image brightness to pure black',
                  detail: 'Higher CFG causes oversaturation in color but does not fix the missing low-frequency mean mode.',
                },
                {
                  id: 'c',
                  label: 'Non-zero terminal SNR leaks image mean into x_T during training; rescale schedule to ᾱ_T = 0, switch to v-pred and use trailing timesteps',
                  detail: 'Correct: Lin et al. (2024) — sampling starts from zero-mean noise while x_T leaked the image mean; at SNR = 0 ε-prediction is degenerate (x_T = ε), hence the switch to v-prediction.',
                },
                {
                  id: 'd',
                  label: 'Increase T from 1000 to 4000 steps while keeping the same β endpoint range so the forward chain naturally reaches pure zero-mean noise',
                  detail: 'Rescaling T without fixing the endpoint still leaves a non-zero ᾱ_T unless the schedule is explicitly rescaled; it also quadruples sampling cost.',
                },
              ]}
              correctId="c"
              explanation="Training always sees x_T = 0.068·x₀ + 0.998·ε, so the model learns to read the global mean from x_T instead of generating it. At inference x_T is pure zero-mean noise, so the mean defaults to mid-gray. Zero terminal SNR removes the leak; v-prediction stays well defined at SNR = 0; trailing spacing guarantees sampling actually starts at t = T."
            />
          ),
          notes: (
            <>
              <p>
                This bug is a perfect example of a <strong>train/test distribution mismatch hidden inside the noise
                schedule</strong>: the loss curve looks healthy because the model is genuinely good at the task it was
                trained on.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-10-sec-tweedie-dsm-sdes',
      number: '10.1.2',
      title: 'Tweedie’s Formula, Denoising Score Matching & the SDE / Probability-Flow ODE Unification',
      depth: 'mechanism',
      summary:
        'Why a denoiser IS a score estimator (Tweedie), Vincent’s Denoising Score Matching identity, Song et al. variance-preserving/exploding Itô SDEs with Anderson’s reverse-time SDE, the Fokker–Planck derivation of the Probability-Flow ODE, and the DDIM / DPM-Solver / EDM-Heun sampler landscape.',
      prerequisites: ['Section 10.1.1', 'Basic Itô calculus intuition (Brownian increments dw ~ N(0, dt))'],
      terms: [
        'Score Function ∇ₓ log p(x)',
        'Tweedie’s Formula',
        'Denoising Score Matching (DSM)',
        'Itô SDE',
        'Reverse-Time SDE',
        'Probability-Flow ODE',
        'DDIM',
        'Number of Function Evaluations (NFE)',
      ],
      slides: [
        {
          id: 'dl10-tweedie-formula',
          title: 'Tweedie’s Formula: The Optimal Denoiser Is a Rescaled Score',
          subtitle: 'Stage 1/2 · Gaussian worked example (x_t = 1.772, ᾱ = 0.504) + exact proof',
          tag: 'Foundations · Empirical Bayes',
          fragments: 1,
          takeaway:
            'For x_t = √ᾱ x₀ + √(1−ᾱ) ε, the MMSE denoiser satisfies E[x₀|x_t] = (x_t + (1−ᾱ)∇log p_t(x_t))/√ᾱ — so learning to denoise at every noise level is learning the score of every noised marginal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Tweedie’s Formula for Gaussian Corruption"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Marginal as a Gaussian Convolution',
                    tex: 'p_t(x) = \\int \\mathcal{N}\\big(x;\\ \\sqrt{\\bar\\alpha}\\,x_0,\\ (1-\\bar\\alpha) I\\big)\\, p_0(x_0)\\, dx_0',
                    note: 'p_t is the data density blurred by a Gaussian kernel of variance 1 − ᾱ.',
                  },
                  {
                    label: '2. Differentiate Under the Integral',
                    tex: '\\nabla_x p_t(x) = \\int \\frac{\\sqrt{\\bar\\alpha}\\,x_0 - x}{1-\\bar\\alpha}\\, \\mathcal{N}(x; \\sqrt{\\bar\\alpha}x_0, (1-\\bar\\alpha)I)\\, p_0(x_0)\\, dx_0',
                    note: 'Uses ∇ₓ N(x; m, σ²I) = −(x − m)/σ² · N(x; m, σ²I).',
                  },
                  {
                    label: '3. Divide by p_t(x): Posterior Expectation',
                    tex: '\\nabla_x \\log p_t(x) = \\frac{\\sqrt{\\bar\\alpha}\\,\\mathbb{E}[x_0 \\mid x_t = x] - x}{1-\\bar\\alpha}',
                    note: 'Bayes turns the weighted integral into a posterior mean over x₀ given x_t.',
                  },
                  {
                    label: '4. Rearrange (Tweedie / Robbins / Efron)',
                    tex: '\\boxed{\\ \\mathbb{E}[x_0 \\mid x_t] = \\frac{x_t + (1-\\bar\\alpha)\\,\\nabla_x \\log p_t(x_t)}{\\sqrt{\\bar\\alpha}}\\ } \\qquad \\mathbb{E}[\\epsilon \\mid x_t] = -\\sqrt{1-\\bar\\alpha}\\,\\nabla_x \\log p_t(x_t)',
                    note: 'The optimal ε-predictor is exactly −√(1−ᾱ) times the score.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Hand Check: p₀ = N(0, 1) ⇒ p_t = N(0, 1), score = −x
                  </div>
                  <MathFormula
                    tex="\mathbb{E}[x_0 \mid x_t = 1.772] = \frac{1.772 + 0.496\cdot(-1.772)}{0.710} = \frac{0.893}{0.710} = 1.258 = \sqrt{0.504}\cdot 1.772 \ \ \checkmark"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.4rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>Score function</strong> <MathFormula tex="\nabla_x \log p(x)" /> = gradient vector field pointing uphill toward higher probability density (here <MathFormula tex="-x" /> pulls toward the origin).{' '}
                    <strong>Tweedie’s formula</strong> links the <em>MMSE (minimum mean-squared error)</em> denoiser <MathFormula tex="\mathbb{E}[x_0 \mid x_t]" /> directly to this score.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the <strong>score function</strong> <MathFormula tex="\nabla_x \log p_t(x)" /> as a compass
                field pointing uphill toward regions of higher probability density. <strong>Tweedie’s formula</strong>{' '}
                shows an astonishing equivalence: the best possible denoiser in squared error (the MMSE posterior mean{' '}
                <MathFormula tex="\mathbb{E}[x_0 \mid x_t]" />) is literally a rescaled copy of that score vector field.
              </p>
              <p>
                Check the concrete numbers in the bottom box for a standard normal prior where{' '}
                <MathFormula tex="\nabla_x \log p_t(x) = -x" /> and <MathFormula tex="\bar\alpha = 0.504" />: plugging in{' '}
                <MathFormula tex="x_t = 1.772" /> gives <MathFormula tex="1.258 = \sqrt{0.504}\cdot 1.772" />, matching
                the textbook Gaussian shrinkage factor <MathFormula tex="\mathrm{Cov}(x_0, x_t)/\mathrm{Var}(x_t)" />.
                For multimodal data, this posterior mean averages over every plausible clean mode—which is why a single
                denoising jump from pure noise produces a blurry average (explore this in Lab preset 1).
              </p>
            </>
          ),
          references: [
            { label: 'Tweedie’s Formula and Selection Bias', authors: 'Efron', venue: 'Journal of the American Statistical Association', year: 2011 },
          ],
        },
        {
          id: 'dl10-denoising-score-matching',
          title: 'Denoising Score Matching: Regressing an Intractable Score with a Tractable Target',
          subtitle: 'Stage 2 · Vincent (2011) equivalence and the noise-conditional score network (NCSN)',
          tag: 'Foundations · Score Matching',
          fragments: 1,
          takeaway:
            'We never observe ∇log p_t(x), but regressing onto the conditional score ∇log q(x_t|x₀) = −ε/√(1−ᾱ) has the same minimizer — the DDPM ε-loss is denoising score matching in disguise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Explicit vs. Denoising Score Matching Have Identical Gradients"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Explicit (Intractable) Objective',
                    tex: 'J_{\\mathrm{ESM}}(\\theta) = \\mathbb{E}_{p_t(x)}\\big\\| s_\\theta(x,t) - \\nabla_x \\log p_t(x) \\big\\|^2',
                    note: 'Requires the true score of the noised data marginal — unknown.',
                  },
                  {
                    label: '2. Denoising (Tractable) Objective',
                    tex: 'J_{\\mathrm{DSM}}(\\theta) = \\mathbb{E}_{p_0(x_0)\\,q(x_t|x_0)}\\big\\| s_\\theta(x_t,t) - \\nabla_{x_t} \\log q(x_t \\mid x_0) \\big\\|^2',
                    note: 'The conditional score of a Gaussian is known exactly: −(x_t − √ᾱ x₀)/(1 − ᾱ) = −ε/√(1 − ᾱ).',
                  },
                  {
                    label: '3. Cross-Term Identity',
                    tex: '\\mathbb{E}_{p_t}\\big[s_\\theta^\\top \\nabla \\log p_t\\big] = \\int s_\\theta^\\top \\nabla p_t\\,dx = \\mathbb{E}_{p_0 q}\\big[s_\\theta^\\top \\nabla_{x_t} \\log q(x_t|x_0)\\big]',
                    note: 'Because ∇p_t(x) = ∫ ∇q(x|x₀) p₀(x₀) dx₀; the ‖s_θ‖² terms coincide trivially.',
                  },
                  {
                    label: '4. Equivalence up to a θ-Independent Constant',
                    tex: 'J_{\\mathrm{DSM}}(\\theta) = J_{\\mathrm{ESM}}(\\theta) + C \\;\\Longrightarrow\\; s_\\theta^* = \\nabla_x \\log p_t, \\qquad s_\\theta = -\\frac{\\epsilon_\\theta}{\\sqrt{1-\\bar\\alpha_t}}',
                    note: 'Same minimizer; substituting the ε-parameterization recovers the DDPM loss up to weighting λ_t = 1 − ᾱ_t.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="The DSM Loss Never Reaches Zero">
                  The irreducible constant <MathFormula tex="C" /> is the conditional variance of the target given{' '}
                  <MathFormula tex="x_t" />. A diffusion training loss that plateaus well above zero is{' '}
                  <em>expected</em>, especially at high noise — comparing raw loss values across schedules or
                  parameterizations (ε vs. v vs. flow) is meaningless.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Song &amp; Ermon (NeurIPS 2019) trained a single <strong>noise-conditional score network</strong>{' '}
                <MathFormula tex="s_\theta(x, \sigma)" /> across a geometric ladder of noise levels and sampled with
                annealed Langevin dynamics. Ho et al. (2020) independently arrived at an equivalent objective through the
                variational route — Song et al. (2021) then unified both as discretizations of one SDE.
              </p>
              <p>
                Why multiple noise levels? In low-density regions the data score is poorly estimated (few samples) and
                the manifold hypothesis makes <MathFormula tex="\nabla \log p_0" /> undefined off-manifold. Noise fills
                space with support, making the score well defined everywhere.
              </p>
            </>
          ),
          references: [
            { label: 'A Connection Between Score Matching and Denoising Autoencoders', authors: 'Vincent', venue: 'Neural Computation', year: 2011 },
            { label: 'Generative Modeling by Estimating Gradients of the Data Distribution', authors: 'Song & Ermon', venue: 'NeurIPS', year: 2019 },
          ],
        },
        {
          id: 'dl10-forward-reverse-sdes',
          title: 'Unified Continuous Time: Forward Itô SDEs and Anderson’s Reverse-Time SDE',
          subtitle: 'Stage 2/3 · VP-SDE (DDPM limit) and VE-SDE (NCSN limit) under one framework',
          tag: 'Mechanism · Song et al. 2021',
          fragments: 1,
          takeaway:
            'Taking T → ∞ turns DDPM into the variance-preserving SDE dx = −½β(t)x dt + √β(t) dw; any such SDE has a reverse-time SDE whose only unknown is the score ∇log p_t(x).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SdeOdeTrajectorySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Forward / Reverse SDE Pair and the Two Canonical Instances
                  </div>
                  <MathFormula
                    tex="\underbrace{dx = f(x,t)\,dt + g(t)\,dw}_{\text{forward Itô SDE}} \qquad \underbrace{dx = \big[f(x,t) - g(t)^2\,\nabla_x \log p_t(x)\big]dt + g(t)\,d\bar w}_{\text{Anderson reverse-time SDE (}T \to 0\text{)}}"
                    display
                  />
                  <MathFormula
                    tex="\text{VP-SDE (DDPM): } f = -\tfrac12\beta(t)x,\ g = \sqrt{\beta(t)} \qquad\quad \text{VE-SDE (NCSN): } f = 0,\ g = \sqrt{d\sigma^2(t)/dt}"
                    display
                  />
                  <p style={{ fontSize: '0.79rem', margin: '0.35rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>Itô SDE:</strong> deterministic <em>drift</em> <MathFormula tex="f(x,t)\,dt" /> + random <em>diffusion</em> <MathFormula tex="g(t)\,dw" />, where{' '}
                    <strong>Brownian motion / Wiener process</strong> <MathFormula tex="dw" /> is nowhere-differentiable Gaussian jitter with <MathFormula tex="\mathrm{Var}(\Delta w) = \Delta t" /> (and <MathFormula tex="d\bar w" /> runs backward in time).{' '}
                    <strong>VP-SDE (Variance-Preserving)</strong> shrinks <MathFormula tex="x" /> to keep variance bounded;{' '}
                    <strong>VE-SDE (Variance-Exploding)</strong> has zero drift and lets noise variance <MathFormula tex="\sigma^2(t)" /> grow.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels in the schematic side by side. On the left, <strong>Panel A (green)</strong> shows
                smooth, non-crossing, deterministic trajectories of the <strong>Probability-Flow ODE</strong> starting
                from Gaussian noise <MathFormula tex="x_T \sim \mathcal{N}(0, I)" /> and gliding to data{' '}
                <MathFormula tex="x_0" /> in just 10–35 steps. On the right, <strong>Panel B (amber)</strong> shows
                jagged sample paths of <strong>Anderson’s reverse-time SDE</strong>: the same marginal densities{' '}
                <MathFormula tex="p_t" /> hold at every slice of <MathFormula tex="t" />, but the backward Brownian
                increments <MathFormula tex="d\bar w" /> inject fresh random jitter along the way.
              </p>
              <p>
                To reach this continuous limit from DDPM, write <MathFormula tex="\beta_t = \beta(t)\Delta t" /> and
                expand <MathFormula tex="\sqrt{1-\beta(t)\Delta t} \approx 1 - \tfrac12\beta(t)\Delta t" />: that yields
                the drift <MathFormula tex="-\tfrac12\beta(t)x" /> and diffusion coefficient{' '}
                <MathFormula tex="\sqrt{\beta(t)}" /> of the <strong>VP-SDE</strong>. Dropping the drift gives
                NCSN’s <strong>VE-SDE</strong>. Plugging our learned score <MathFormula tex="s_\theta" /> into
                Anderson’s reverse SDE lets any solver—such as Euler–Maruyama—generate data; the lab simulates this
                exact VP-SDE with <MathFormula tex="\beta_{\min}=0.1,\ \beta_{\max}=20" />.
              </p>
            </>
          ),
          references: [
            { label: 'Score-Based Generative Modeling through Stochastic Differential Equations', authors: 'Song, Sohl-Dickstein, Kingma, Kumar, Ermon & Poole', venue: 'ICLR', year: 2021 },
            { label: 'Reverse-Time Diffusion Equation Models', authors: 'Anderson', venue: 'Stochastic Processes and their Applications', year: 1982 },
          ],
        },
        {
          id: 'dl10-probability-flow-ode',
          title: 'The Probability-Flow ODE: Same Marginals, Zero Noise',
          subtitle: 'Stage 3 · Fokker–Planck derivation, exact likelihoods, and DDIM as its discretization',
          tag: 'Mechanism · PF-ODE',
          fragments: 1,
          takeaway:
            'Rewriting the Fokker–Planck equation as a pure transport (continuity) equation yields a deterministic ODE whose solutions have exactly the SDE’s marginals p_t — enabling invertible encoding, exact likelihood, and few-step high-order solvers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Fokker–Planck → Continuity Equation → Probability-Flow ODE"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Fokker–Planck Equation of the Forward SDE',
                    tex: '\\partial_t p_t(x) = -\\nabla \\cdot \\big(f(x,t)\\,p_t(x)\\big) + \\tfrac12 g(t)^2\\,\\Delta p_t(x)',
                    note: 'Density-conservation PDE (partial differential equation): divergence ∇· measures net outflow under drift f; Laplacian Δ = ∇² spreads density via noise g.',
                  },
                  {
                    label: '2. Absorb Diffusion into Drift via Δp = ∇·(p ∇log p)',
                    tex: '\\partial_t p_t = -\\nabla \\cdot \\Big(\\big[f(x,t) - \\tfrac12 g(t)^2\\,\\nabla_x \\log p_t(x)\\big]\\,p_t\\Big)',
                    note: 'Identity: ∇p = p ∇log p. The diffusion term becomes an extra deterministic velocity.',
                  },
                  {
                    label: '3. Continuity Equation ⇒ Deterministic Flow',
                    tex: '\\frac{dx}{dt} = \\tilde f(x,t) = f(x,t) - \\tfrac12 g(t)^2\\,\\nabla_x \\log p_t(x)',
                    note: 'Any density obeying ∂p = −∇·(ṽ p) is transported by particles following dx/dt = ṽ — the deterministic twin of the SDE with identical marginals p_t(x) and zero Brownian noise.',
                  },
                  {
                    label: '4. Exact Log-Likelihood (Instantaneous Change of Variables)',
                    tex: '\\log p_0(x_0) = \\log p_T(x_T) + \\int_0^T \\nabla \\cdot \\tilde f(x_t, t)\\, dt',
                    note: 'Same machinery as continuous normalizing flows (Chapter 9); the divergence trace is estimated via Hutchinson probes (randomized εᵀ J ε products).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="DDIM = Euler on the PF-ODE in (σ, x/√ᾱ) Coordinates">
                  <strong>DDIM (Denoising Diffusion Implicit Models)</strong> uses update{' '}
                  <MathFormula tex="x_{t-1} = \sqrt{\bar\alpha_{t-1}}\,\hat x_0 + \sqrt{1-\bar\alpha_{t-1}}\,\hat\epsilon" />, a
                  first-order deterministic (<MathFormula tex="\eta = 0" />) solve of the PF-ODE (setting <MathFormula tex="\eta = 1" /> recovers stochastic DDPM).{' '}
                  <strong>DPM-Solver(++)</strong> uses an exact exponential integrator on the linear part, and{' '}
                  <strong>EDM</strong> (Elucidating the Design Space of Diffusion Models) uses 2nd-order Heun — reaching strong quality in ~10–35 <strong>NFE</strong> (network evaluations per sample).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The PF-ODE is the conceptual hinge of this chapter: once sampling is “solve an ODE from noise to data”,
                the question becomes <strong>how curved are the trajectories?</strong> Curvature controls discretization
                error, which motivates high-order solvers (this section), straight flows (Section 10.2.1) and learning
                the ODE’s solution map directly (consistency models, Section 10.2.2).
              </p>
              <p>
                DDIM (Song, Meng &amp; Ermon, ICLR 2021) introduced a family indexed by <MathFormula tex="\eta" />:{' '}
                <MathFormula tex="\eta = 1" /> recovers ancestral DDPM, <MathFormula tex="\eta = 0" /> is deterministic.
                Because the trained network is identical, the choice is purely an inference-time decision.
              </p>
            </>
          ),
          references: [
            { label: 'Denoising Diffusion Implicit Models', authors: 'Song, Meng & Ermon', venue: 'ICLR', year: 2021 },
            { label: 'DPM-Solver: A Fast ODE Solver for Diffusion Probabilistic Model Sampling in Around 10 Steps', authors: 'Lu et al.', venue: 'NeurIPS', year: 2022 },
          ],
        },
        {
          id: 'dl10-sampler-state-trace',
          title: 'Sampler Selection Trace: Step Budget vs. Discretization Error',
          subtitle: 'Stage 4 · Same trained network, five inference-time solvers',
          tag: 'Advanced · Solver Trade-Offs',
          fragments: 1,
          takeaway:
            'Stochastic samplers need many small steps to keep injected noise from compounding; deterministic higher-order ODE solvers dominate in the 10–50 NFE regime, and below ~8 NFE every training-free solver degrades sharply.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Inference Sampler Regimes for One ε/v-Prediction Checkpoint"
                columns={['Property', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'DDPM Ancestral (η = 1), 1000 steps',
                    status: 'normal',
                    summary: 'Reference quality, but 1000 sequential NFE per sample.',
                    state: {
                      'Solver Order': '1st-order stochastic',
                      NFE: '1000',
                      'Failure at Low NFE': 'Over-dispersed, noisy samples',
                      Invertible: 'No',
                    },
                  },
                  {
                    label: 'DDIM (η = 0), 50 steps',
                    status: 'ok',
                    summary: 'Euler on the PF-ODE: ~20× fewer NFE with near-reference quality.',
                    state: {
                      'Solver Order': '1st-order deterministic',
                      NFE: '50',
                      'Failure at Low NFE': 'Blur / loss of detail',
                      Invertible: 'Yes (DDIM inversion for editing)',
                    },
                  },
                  {
                    label: 'DPM-Solver++ (2M), 20 steps',
                    status: 'ok',
                    summary: 'Exponential integrator + multistep data prediction; robust under CFG.',
                    state: {
                      'Solver Order': '2nd-order multistep',
                      NFE: '20',
                      'Failure at Low NFE': 'Mild artifacts below ~10',
                      Invertible: 'Yes',
                    },
                  },
                  {
                    label: 'EDM Heun, 18 steps',
                    status: 'ok',
                    summary: 'Karras et al. (2022): 2nd-order Heun with ρ = 7 σ-spacing; 35 NFE.',
                    state: {
                      'Solver Order': '2nd-order (2 NFE/step)',
                      NFE: '35',
                      'Failure at Low NFE': 'Each step costs 2 NFE',
                      Invertible: 'Yes',
                    },
                  },
                  {
                    label: 'Any training-free solver, 2–4 steps',
                    status: 'fault',
                    summary: 'Trajectory curvature dominates: samples collapse toward the blurry conditional mean.',
                    state: {
                      'Solver Order': 'Irrelevant — curvature too high',
                      NFE: '2–4',
                      'Failure at Low NFE': 'Mean-seeking blur (Tweedie average)',
                      Invertible: 'Yes, but useless',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Sequential Network Evaluations per Sample (log scale)"
                  defaultScale="log"
                  items={[
                    { label: 'DDPM ancestral', sublabel: 'Ho et al. 2020', value: 1000, displayValue: '1000 NFE', tone: 'danger' },
                    { label: 'DDIM η = 0', sublabel: 'Song et al. 2021', value: 50, displayValue: '50 NFE', tone: 'warn' },
                    { label: 'EDM Heun', sublabel: 'Karras et al. 2022', value: 35, displayValue: '35 NFE', tone: 'accent' },
                    { label: 'DPM-Solver++ 2M', sublabel: 'Lu et al. 2022', value: 20, displayValue: '20 NFE', tone: 'ok' },
                    { label: 'Distilled / consistency', sublabel: 'Section 10.2.2', value: 2, displayValue: '1–4 NFE', tone: 'teal' },
                  ]}
                  footnote="With classifier-free guidance, each NFE costs two forward passes (conditional + unconditional) unless guidance is distilled."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the five rows of the <code>StateTrace</code> to see how one identical checkpoint behaves
                under different inference-time solvers. Row 1 (DDPM ancestral, <MathFormula tex="\eta = 1" />) buys
                reference quality at 1000 sequential <strong>NFE</strong> (number of network evaluations), and breaks
                down if you slash steps because stochastic noise compounds. Rows 2–4 switch to deterministic PF-ODE
                solvers—DDIM (50 NFE, invertible for editing), DPM-Solver++ 2M (20 NFE), and EDM Heun (18 steps × 2
                evaluations/step = 35 NFE)—staying sharp with no retraining.
              </p>
              <p>
                Row 5 hits the fundamental wall: at 2–4 steps, trajectory curvature overwhelms <em>every</em>{' '}
                training-free solver and samples collapse into a blurry Tweedie average. On the log-scale{' '}
                <code>MetricChart</code> below, notice the three-order-of-magnitude drop from the red 1000-NFE bar down
                to the teal 1–4 NFE bar (distillation/consistency, Topic 10.2). Remember the footnote: with
                classifier-free guidance enabled, each NFE runs two passes unless guidance itself is distilled.
              </p>
            </>
          ),
          references: [
            { label: 'Elucidating the Design Space of Diffusion-Based Generative Models', authors: 'Karras, Aittala, Aila & Laine', venue: 'NeurIPS', year: 2022 },
            { label: 'DPM-Solver++: Fast Solver for Guided Sampling of Diffusion Probabilistic Models', authors: 'Lu et al.', venue: 'arXiv:2211.01095', year: 2022 },
          ],
        },
        {
          id: 'dl10-check-tweedie-pfode',
          title: 'Diagnostic Check: Tweedie, Scores & the PF-ODE',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'The PF-ODE shares marginals with the reverse SDE; the single-step Tweedie estimate is the posterior MEAN, not a sample.',
          visual: (
            <CheckQuestion
              scenario="An engineer evaluates a well-trained VP diffusion model in three ways: (i) 1000-step ancestral SDE, (ii) 30-step DDIM (η = 0), (iii) a single Tweedie jump x̂₀ = E[x₀|x_T] from pure noise. (i) and (ii) give sharp, diverse images; (iii) returns nearly identical gray-ish blurry images for every seed."
              prompt="Which statement correctly explains all three observations?"
              options={[
                {
                  id: 'a',
                  label: 'Reverse SDE and PF-ODE share the same marginals p_t so (i) and (ii) match in distribution; (iii) gives the MMSE posterior mean ≈ data mean',
                  detail: 'Correct: Tweedie gives E[x₀|x_T], the average over all images consistent with near-pure noise — a single blurry mean ≈ data mean for every seed, not a sample.',
                },
                {
                  id: 'b',
                  label: 'DDIM uses a separate objective and matches DDPM only empirically; (iii) collapses to gray because the VP score ∇log p_T vanishes at t = T',
                  detail: 'DDIM reuses the exact same network; at t = T the VP score is ≈ −x, not zero.',
                },
                {
                  id: 'c',
                  label: 'The PF-ODE transports different marginals p_t than the SDE with higher likelihood; (iii) fails because ε-prediction is undefined at t = T',
                  detail: 'Song et al. prove the PF-ODE shares all marginals p_t; ε-prediction is only degenerate at exactly zero terminal SNR.',
                },
                {
                  id: 'd',
                  label: 'Tweedie’s identity holds strictly when p₀(x) itself is Gaussian, so single-step denoising (iii) is mathematically invalid for image priors',
                  detail: 'Tweedie holds for any p₀ under Gaussian corruption — the derivation never assumed Gaussian data.',
                },
              ]}
              correctId="a"
              explanation="Fokker–Planck shows the PF-ODE velocity f − ½g²∇log p_t transports exactly the same family of marginals as the reverse SDE, so both samplers target p₀. Tweedie’s formula, valid for any data distribution under Gaussian noise, yields the conditional mean E[x₀|x_t]; at t = T this collapses toward E[x₀] — hence the blurry, seed-independent average."
            />
          ),
          notes: (
            <>
              <p>
                Confirm this interactively in Lab preset 1 (Tweedie flattening at <MathFormula tex="t \to 1" />) and
                preset 2 (SDE vs. ODE at low N).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-10-sec-guidance-edm',
      number: '10.1.3',
      title: 'Classifier-Free Guidance, Score Sharpening & EDM Preconditioning',
      depth: 'sota',
      summary:
        'Bayes-rule derivation of classifier and classifier-free guidance, why w > 1 samples a sharpened non-diffusion distribution, 2024–2025 fixes (CFG rescale, guidance intervals, Autoguidance, APG, guidance distillation), and Karras EDM network preconditioning.',
      prerequisites: ['Section 10.1.2 (scores and the PF-ODE)'],
      terms: [
        'Classifier Guidance',
        'Classifier-Free Guidance (CFG)',
        'Guidance Scale w',
        'Oversaturation',
        'Autoguidance',
        'EDM Preconditioning',
      ],
      slides: [
        {
          id: 'dl10-cfg-derivation',
          title: 'From Bayes’ Rule to Classifier-Free Guidance',
          subtitle: 'Stage 2/3 · ∇log p(x|c) = ∇log p(x) + ∇log p(c|x), implicit classifiers & label dropout',
          tag: 'Mechanism · Conditional Scores',
          fragments: 1,
          takeaway:
            'CFG extrapolates from the unconditional toward the conditional prediction, ε̃ = ε_u + w(ε_c − ε_u), which follows the score of p(x)·p(c|x)^w — one network trained with ~10% condition dropout, two forward passes per step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Guided Score Algebra"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Bayes’ Rule on Noised Marginals',
                    tex: '\\nabla_x \\log p_t(x \\mid c) = \\nabla_x \\log p_t(x) + \\nabla_x \\log p_t(c \\mid x)',
                    note: 'The normalizer p(c) does not depend on x and vanishes under ∇ₓ.',
                  },
                  {
                    label: '2. Classifier Guidance (Dhariwal & Nichol, 2021)',
                    tex: '\\tilde s(x, c) = \\nabla_x \\log p_t(x) + w\\,\\nabla_x \\log p_\\phi(c \\mid x_t)',
                    note: 'Requires a separate classifier trained on noisy x_t — expensive and prone to adversarial gradients.',
                  },
                  {
                    label: '3. Implicit Classifier from Two Score Estimates',
                    tex: '\\nabla_x \\log p_t(c \\mid x) = \\nabla_x \\log p_t(x \\mid c) - \\nabla_x \\log p_t(x) \\approx s_\\theta(x, c) - s_\\theta(x, \\varnothing)',
                    note: 'Train one network with the condition replaced by a null token ∅ with probability p_uncond ≈ 0.1.',
                  },
                  {
                    label: '4. Classifier-Free Guidance (Ho & Salimans, 2022)',
                    tex: '\\tilde\\epsilon = \\epsilon_\\theta(x,\\varnothing) + w\\,\\big(\\epsilon_\\theta(x,c) - \\epsilon_\\theta(x,\\varnothing)\\big) \\;\\Longleftrightarrow\\; \\tilde s = (1-w)\\,\\nabla \\log p_t(x) + w\\,\\nabla \\log p_t(x \\mid c)',
                    note: 'w = 0: unconditional, w = 1: conditional, w > 1: extrapolate past the conditional (typical text-to-image w ≈ 3–7).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="w > 1 Is Not the Score of Any Diffused Distribution">
                  <MathFormula tex="p_t(x)^{1-w} p_t(x \mid c)^w" /> at each <MathFormula tex="t" /> is generally{' '}
                  <em>not</em> the Gaussian-blurred version of <MathFormula tex="p_0(x)\,p_0(c \mid x)^w" />. CFG is a
                  heuristic that sharpens toward high-classifier-confidence regions; it trades diversity and calibration
                  for prompt adherence.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In the lab’s 1D mixture (preset 3), the implicit classifier <MathFormula tex="p(c = +\mu \mid x)" /> is a
                sigmoid across the valley at <MathFormula tex="x = 0" />. Its gradient points away from the decision
                boundary, so for <MathFormula tex="w > 1" /> samples are pushed past <MathFormula tex="+\mu" /> — the 1D
                analogue of oversaturated colors and hyper-contrast.
              </p>
              <p>
                Note the cost: every sampling step requires a conditional and an unconditional forward pass (batched
                together), doubling inference FLOPs. FLUX.1-dev and many production models therefore use{' '}
                <strong>guidance distillation</strong>: a student takes <MathFormula tex="w" /> as an input and
                reproduces the guided output in one pass.
              </p>
            </>
          ),
          references: [
            { label: 'Diffusion Models Beat GANs on Image Synthesis', authors: 'Dhariwal & Nichol', venue: 'NeurIPS', year: 2021 },
            { label: 'Classifier-Free Diffusion Guidance', authors: 'Ho & Salimans', venue: 'arXiv:2207.12598', year: 2022 },
          ],
        },
        {
          id: 'dl10-cfg-pathologies-fixes',
          title: 'CFG Pathologies & 2024–2025 Fixes: Rescale, Intervals, Autoguidance, APG',
          subtitle: 'Stage 4/5 · Oversaturation, mode dropping and mean drift at high w',
          tag: 'SOTA · Guidance',
          fragments: 1,
          takeaway:
            'High guidance inflates the norm of the guided prediction and collapses diversity; modern fixes restrict WHEN guidance is applied (mid-noise intervals), WHICH direction is extrapolated (orthogonal/APG), or WHAT the negative model is (Autoguidance).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Symptoms at High w
                  </div>
                  <ul style={{ fontSize: '0.84rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                    <li>Oversaturated colors, burnt highlights, plastic textures</li>
                    <li>Diversity collapse: different seeds → near-identical compositions</li>
                    <li>Precision ↑, Recall ↓ (Chapter 9 diagnostics), FID U-shaped in w</li>
                    <li>High-noise guidance fixes layout too early → mode dropping</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Fixes (verified publications)
                  </div>
                  <ul style={{ fontSize: '0.84rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                    <li><strong>CFG rescale</strong> (Lin et al., 2024): match std of guided to conditional prediction</li>
                    <li><strong>Guidance interval</strong> (Kynkäänniemi et al., 2024): apply w only at mid noise</li>
                    <li><strong>Autoguidance</strong> (Karras et al., 2024): guide with a smaller/undertrained version of the same model</li>
                    <li><strong>APG (Adaptive Projected Guidance)</strong> (Sadat et al., 2025): down-weight the component parallel to the prediction</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Autoguidance and Guidance-Interval Forms
                  </div>
                  <MathFormula
                    tex="\tilde D = D_1(x; \sigma, c) + w\,\big(D_1(x;\sigma,c) - D_0(x;\sigma,c)\big) \ \ (D_0 = \text{weaker model}), \qquad w(\sigma) = \begin{cases} w & \sigma \in (\sigma_{\text{lo}}, \sigma_{\text{hi}}] \\ 1 & \text{otherwise} \end{cases}"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does autoguidance work?</strong> Karras et al. (NeurIPS 2024) argue that CFG’s improvement
                comes partly from the unconditional model making <em>different, larger errors</em> than the conditional
                one; extrapolating away from a deliberately degraded version of the <em>same</em> conditional model
                pushes samples away from error regions without the diversity loss caused by the condition mismatch.
              </p>
              <p>
                Kynkäänniemi et al. (NeurIPS 2024) showed guidance at high noise is harmful (it collapses global
                layouts) and at low noise largely unnecessary, so limiting it to a middle interval improves both FID and
                diversity on EDM2. APG (Sadat et al., ICLR 2025) decomposes the guidance update into components
                parallel and orthogonal to the conditional prediction and attenuates the parallel part responsible for
                oversaturation.
              </p>
            </>
          ),
          references: [
            { label: 'Applying Guidance in a Limited Interval Improves Sample and Distribution Quality in Diffusion Models', authors: 'Kynkäänniemi et al.', venue: 'NeurIPS', year: 2024 },
            { label: 'Guiding a Diffusion Model with a Bad Version of Itself', authors: 'Karras et al.', venue: 'NeurIPS', year: 2024 },
            { label: 'Eliminating Oversaturation and Artifacts of High Guidance Scales in Diffusion Models', authors: 'Sadat, Hilliges & Weber', venue: 'ICLR', year: 2025 },
          ],
        },
        {
          id: 'dl10-edm-preconditioning',
          title: 'EDM: Preconditioning the Denoiser for Unit-Variance Inputs and Targets',
          subtitle: 'Stage 3/5 · c_skip, c_out, c_in, c_noise and log-normal σ training (Karras et al., 2022 → EDM2 2024)',
          tag: 'SOTA · Design Space',
          fragments: 1,
          takeaway:
            'EDM writes D_θ(x;σ) = c_skip(σ)x + c_out(σ)F_θ(c_in(σ)x; c_noise(σ)) so the raw network always sees unit-variance input and regresses a unit-variance target at every noise level.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                  EDM Preconditioning (σ_data = 0.5 for normalized images)
                </div>
                <MathFormula
                  tex="D_\theta(x;\sigma) = c_{\text{skip}}(\sigma)\,x + c_{\text{out}}(\sigma)\,F_\theta\!\big(c_{\text{in}}(\sigma)\,x;\ c_{\text{noise}}(\sigma)\big)"
                  display
                />
                <MathFormula
                  tex="c_{\text{skip}} = \frac{\sigma_d^2}{\sigma^2 + \sigma_d^2}, \quad c_{\text{out}} = \frac{\sigma\,\sigma_d}{\sqrt{\sigma^2 + \sigma_d^2}}, \quad c_{\text{in}} = \frac{1}{\sqrt{\sigma^2 + \sigma_d^2}}, \quad c_{\text{noise}} = \tfrac14 \ln \sigma, \quad \ln\sigma \sim \mathcal{N}(-1.2,\ 1.2^2)"
                  display
                />
                <p style={{ fontSize: '0.79rem', margin: '0.35rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                  <MathFormula tex="c_{\text{in}}" /> normalizes input variance to 1, <MathFormula tex="c_{\text{skip}}" /> controls the identity skip, <MathFormula tex="c_{\text{out}}" /> scales the raw network output <MathFormula tex="F_\theta" /> so its regression target has unit variance, and <MathFormula tex="c_{\text{noise}}" /> compresses <MathFormula tex="\sigma" /> for timestep conditioning.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>Low noise (σ → 0)</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.5 }}>
                    <MathFormula tex="c_{\text{skip}} \to 1,\ c_{\text{out}} \to 0" />: the denoiser passes x through and
                    the network predicts a small correction — like ε-prediction, avoiding error amplification.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>High noise (σ ≫ σ_d)</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.5 }}>
                    <MathFormula tex="c_{\text{skip}} \to 0,\ c_{\text{out}} \to \sigma_d" />: the network predicts x₀
                    directly — like x₀-prediction, avoiding the 1/√ᾱ blow-up of ε-prediction.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="EDM2: Magnitude-Preserving Networks (Karras et al., CVPR 2024)">
                  Analyzing training dynamics, EDM2 found uncontrolled growth of activation and weight magnitudes in
                  ADM-style U-Nets; magnitude-preserving layers, forced weight normalization and post-hoc EMA
                  reconstruction set new ImageNet-512 FID records with no change to the diffusion objective — a reminder
                  that architecture conditioning matters as much as the SDE.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Neural networks train best when both inputs and regression targets stay near unit variance, yet in
                diffusion the noise level <MathFormula tex="\sigma" /> spans four orders of magnitude. Karras et al.
                (EDM, NeurIPS 2022) solved this with four analytic scalars: <MathFormula tex="c_{\text{in}}" />{' '}
                rescales the noisy input, <MathFormula tex="c_{\text{skip}}" /> and <MathFormula tex="c_{\text{out}}" />{' '}
                smoothly interpolate between pure skip and pure prediction, and <MathFormula tex="c_{\text{noise}}" />{' '}
                maps <MathFormula tex="\sigma" /> to a gentle logarithmic embedding.
              </p>
              <p>
                Read the two regime cards together: at tiny noise (<MathFormula tex="\sigma \to 0" />) the network
                predicts a tiny residual like <MathFormula tex="\epsilon" />-prediction; at huge noise (
                <MathFormula tex="\sigma \gg \sigma_d" />) it predicts <MathFormula tex="x_0" /> directly without the{' '}
                <MathFormula tex="1/\sqrt{\bar\alpha}" /> blow-up. In this view, <MathFormula tex="v" />-prediction is a
                matched-weight special case. EDM2 (2024) pushed the same conditioning philosophy inside every layer of
                the network via magnitude-preserving ops and forced weight normalization.
              </p>
            </>
          ),
          references: [
            { label: 'Elucidating the Design Space of Diffusion-Based Generative Models', authors: 'Karras, Aittala, Aila & Laine', venue: 'NeurIPS', year: 2022 },
            { label: 'Analyzing and Improving the Training Dynamics of Diffusion Models', authors: 'Karras et al.', venue: 'CVPR', year: 2024 },
          ],
        },
        {
          id: 'dl10-check-cfg',
          title: 'Diagnostic Check: Guidance Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.3',
          fragments: 0,
          takeaway:
            'Restricting guidance to mid-noise levels (or guiding with a weaker model) recovers diversity without losing prompt adherence.',
          visual: (
            <CheckQuestion
              scenario="A text-to-image model sampled with DPM-Solver++ at CFG w = 9 achieves excellent prompt adherence, but product reviewers report that 8 seeds of ‘a cat on a sofa’ produce nearly identical centered compositions with oversaturated orange tones. Lowering w to 2 restores diversity but breaks prompt adherence."
              prompt="Which change best targets the root cause while keeping adherence?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from DPM-Solver++ to 1000-step ancestral DDPM sampling so fresh Langevin noise at every step restores seed diversity at w = 9',
                  detail: 'Ancestral noise does not undo the sharpened target distribution; it only multiplies cost by ~50×.',
                },
                {
                  id: 'b',
                  label: 'Increase the condition-dropout rate p_uncond to 0.5 at inference time to inject extra unconditional score diversity across seeds',
                  detail: 'p_uncond is a training-time hyperparameter; it cannot be changed at sampling, and 0.5 would harm the conditional model.',
                },
                {
                  id: 'c',
                  label: 'Drop the unconditional branch completely and sample strictly at w = 1 with a steeper cosine schedule to restore natural saturation',
                  detail: 'w = 1 typically gives poor adherence on web-scale text–image data; schedule tweaks do not replace guidance.',
                },
                {
                  id: 'd',
                  label: 'Apply guidance only in a mid-noise interval (and/or CFG rescale or APG), keeping w ≈ 1 at high noise where global layout is decided',
                  detail: 'Correct: high-noise guidance collapses layouts (diversity), while controlling the parallel component (CFG rescale / APG) removes oversaturation (Kynkäänniemi et al., 2024; Sadat et al., 2025).',
                },
              ]}
              correctId="d"
              explanation="Global composition is decided at the highest noise levels; strong guidance there pushes every seed toward the single most ‘classifiable’ layout. Guidance at mid noise still enforces semantics, and controlling the component of the guidance update parallel to the prediction (CFG rescale / APG) removes the norm inflation that shows up as oversaturation."
            />
          ),
          notes: (
            <>
              <p>
                Reproduce the mechanism in Lab preset 3: raise <MathFormula tex="w" /> from 1 to 6 and watch the
                target-mode fraction approach 100% while the per-mode spread departs from the true{' '}
                <MathFormula tex="s" /> and the mean overshoots <MathFormula tex="+\mu" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
