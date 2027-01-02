import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { TypesSanovGeometryLab } from './labs/TypesSanovGeometryLab';

function BregmanFisherManifoldSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bregman divergence as vertical gap between strictly convex generator phi and its exact tangent line at q, alongside Fisher-Rao curved manifold contrasting Euclidean vs Natural Gradient steps"
    >
      {/* Left: Bregman Divergence (exact Bezier math: P0=(56,138), P1=(220,198), P2=(356,58)) */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        A. Bregman Divergence B_φ(p, q) = φ(p) − φ(q) − ⟨∇φ(q), p − q⟩
      </text>
      <text x="30" y="47" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        φ(p) = ½‖p‖² → Euclidean · φ(p) = ∑ pᵢ ln pᵢ → KL Divergence D_KL(p ‖ q)
      </text>

      {/* Convex curve phi */}
      <path d="M 56 138 Q 220 198 356 58" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      {/* Exact tangent line at t=0.45: q=(197.9, 151.5), slope=-0.1982 */}
      <line x1="92" y1="172.5" x2="350" y2="121.4" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 3" />

      {/* Point q on curve */}
      <circle cx="197.9" cy="151.5" r="5" fill="var(--ok)" />
      <text x="197.9" y="170" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">q</text>

      {/* Point p at t=0.85: p=(314.6, 95.5) and tangent projection (314.6, 128.4) */}
      <circle cx="314.6" cy="95.5" r="5" fill="var(--purple)" />
      <circle cx="314.6" cy="128.4" r="4" fill="var(--text-muted)" />
      <line x1="314.6" y1="95.5" x2="314.6" y2="128.4" stroke="var(--danger)" strokeWidth="2.6" />
      <text x="314.6" y="170" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">p</text>
      <text x="322" y="114" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        B_φ(p, q)
      </text>

      <rect x="30" y="175" width="356" height="16" rx="4" fill="var(--bg-subtle)" />
      <text x="208" y="186" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Strictly convex φ ⇒ B_φ(p, q) ≥ 0, generally asymmetric!
      </text>

      {/* Right: Fisher-Rao Natural Gradient */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Fisher Metric &amp; Amari Natural Gradient F(θ)⁻¹∇ℒ
      </text>
      <text x="434" y="47" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        KL ellipses warp across θ; Natural Gradient follows constant KL curvature
      </text>

      {/* Tilted KL ellipses representing Fisher metric */}
      <ellipse cx="530" cy="120" rx="54" ry="18" transform="rotate(-24 530 120)" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <ellipse cx="530" cy="120" rx="30" ry="10" transform="rotate(-24 530 120)" fill="none" stroke="var(--accent)" strokeDasharray="3 2" />

      <circle cx="530" cy="120" r="4.5" fill="var(--text)" />
      <text x="514" y="137" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">θ_t</text>

      {/* Euclidean vs Natural Gradient arrows */}
      <line x1="530" y1="120" x2="554" y2="66" stroke="var(--danger)" strokeWidth="2.1" strokeDasharray="4 2" />
      <text x="562" y="72" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −η∇ℒ (overshoots KL!)
      </text>

      <line x1="530" y1="120" x2="646" y2="88" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="652" y="92" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        −η F⁻¹∇ℒ (Natural)
      </text>

      {/* Optimal basin */}
      <circle cx="718" cy="82" r="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="718" y="104" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">θ*</text>

      <rect x="434" y="156" width="356" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="174" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        e-connection (exponential geodesic) ↔ m-connection (mixture geodesic)
      </text>
    </svg>
  );
}

export const infoGeometryAndDivergenceSotaTopic: Topic = {
  id: 'info-geometry-and-divergence-sota',
  number: '3.2',
  title: 'Information Geometry, Divergences & 2024–2026 ML/Privacy SOTA',
  summary:
    'Connect Bregman divergences, Fisher Information metric, Amari dual connections, Natural Gradient, and Information Bottleneck to Wasserstein vs. f-divergence trade-offs, Rényi Differential Privacy (RDP), RLHF/DPO mode-seeking, and TypesSanovGeometryLab.',
  status: 'ready',
  sections: [
    {
      id: 'bregman-fisher-metric-and-bottleneck',
      number: '3.2.1',
      title: 'Bregman Divergences, Fisher Metric, Amari Dual Connections & Divergences',
      depth: 'internals',
      summary:
        'Derive Fisher Information as the local Hessian of KL divergence, formulate Amari’s dual connections and Natural Gradient, express Information Bottleneck via KL projections, and contrast f-divergences against Wasserstein on disjoint support.',
      prerequisites: [
        'Section 3.1.1 (KL Divergence & MaxEnt I-Projection)',
        'Multivariable Calculus (Taylor Expansion & Hessian Matrices)',
      ],
      terms: [
        'Bregman Divergence',
        'Fisher Information Metric',
        'Natural Gradient',
        'Amari Dual Connections',
        'Information Bottleneck (IB)',
        'Wasserstein Distance',
      ],
      slides: [
        {
          id: 'bregman-and-amari-dual-connections',
          title: 'Bregman Divergences, Amari Dual Connections & Natural Gradient',
          subtitle: 'Why probability spaces are curved Riemannian manifolds where Euclidean steps warp KL trust regions',
          tag: 'Internals · Stage 3 Geometry',
          fragments: 3,
          takeaway:
            'KL divergence is the Bregman divergence of negative entropy; its second-order curvature defines the Fisher Information metric F(θ), making Amari’s Natural Gradient F(θ)⁻¹∇ℒ invariant to parameterization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BregmanFisherManifoldSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Bregman Divergence + Example</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      For strictly convex <MathFormula tex="\phi" />,{' '}
                      <MathFormula tex="B_\phi(p,q) = \phi(p)-\phi(q)-\langle \nabla\phi(q), p-q\rangle" /> measures
                      the vertical gap above the tangent line. Plug-in:{' '}
                      <MathFormula tex="\phi(x)=\tfrac{1}{2}x^2 \Rightarrow B_\phi(5,2) = 12.5 - 2 - 2(3) = 4.5" />{' '}
                      (squared error); negative entropy <MathFormula tex="\phi(p)=\sum p_i\ln p_i" /> gives KL
                      divergence (<MathFormula tex="0.0201" /> nats for <MathFormula tex="(0.6,0.4)" /> vs. uniform)!
                      Satisfies the <strong>Pythagorean identity</strong>{' '}
                      <MathFormula tex="B_\phi(p,q)=B_\phi(p,p^*)+B_\phi(p^*,q)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Amari Dual Connections (e / m)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A <strong>Riemannian manifold</strong> equips a curved space with a local inner product (here
                      Fisher metric <MathFormula tex="F" />); a <strong>geodesic</strong> is its straightest path.
                      Probability families carry two flat dual connections: the <strong>mixture (<MathFormula tex="m" />)</strong>{' '}
                      geodesic <MathFormula tex="(1-t)P_0 + tP_1" /> and the <strong>exponential (<MathFormula tex="e" />)</strong>{' '}
                      geodesic <MathFormula tex="P_0^{1-t}P_1^t / Z_t" /> (Chernoff’s tilted midpoint!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Information Bottleneck (IB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="I(X;T)" /> is mutual information (bits shared between input{' '}
                      <MathFormula tex="X" /> and compressed code <MathFormula tex="T" />). Tishby’s objective{' '}
                      <MathFormula tex="\min_{p(t\mid x)} I(X; T) - \beta I(T; Y)" /> alternates Bregman/KL projections
                      between encoder <MathFormula tex="p(t\mid x)" /> and decoder <MathFormula tex="p(y\mid t)" /> to
                      keep only bits predictive of target <MathFormula tex="Y" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                So far we have treated KL divergence purely as an algebraic mismatch score in combinatorics and
                hypothesis testing. Information geometry lifts it onto a smooth geometric canvas. Panel A draws a{' '}
                <strong>Bregman divergence</strong>: pick any strictly convex bowl <MathFormula tex="\phi" />, draw its
                tangent line at <MathFormula tex="q" />, and measure the vertical gap up to <MathFormula tex="\phi(p)" />.
                When <MathFormula tex="\phi" /> is quadratic you recover ordinary squared Euclidean distance; when{' '}
                <MathFormula tex="\phi" /> is negative Shannon entropy you recover exact KL divergence—which immediately
                explains why KL is nonnegative yet asymmetric.
              </p>
              <p>
                That geometry powers <strong>Amari’s dually flat manifolds</strong>. Under the mixture (
                <MathFormula tex="m" />) rule, taking weighted averages of distributions traces a straight line, which
                governs Forward KL <MathFormula tex="\min_Q D(P\|Q)" /> (moment matching). Under the exponential (
                <MathFormula tex="e" />) rule, interpolating log-probabilities traces a straight line—which governs
                MaxEnt I-projections, Chernoff midpoints, and Reverse KL <MathFormula tex="\min_P D(P\|Q)" />.
              </p>
              <p>
                Finally, Panel B explains why naive gradient descent struggles on probability models: tiny parameter
                nudges near <MathFormula tex="p=0" /> or <MathFormula tex="p=1" /> cause enormous jumps in KL
                divergence (tall, narrow ellipses). Next, we prove formally that the local curvature of KL divergence
                defines the <strong>Fisher Information matrix</strong> <MathFormula tex="F(\theta)" /> and derive
                Amari’s Natural Gradient.
              </p>
            </>
          ),
          terms: [
            'Bregman Divergence',
            'Amari Dual Connections',
            'Natural Gradient',
            'Information Bottleneck (IB)',
          ],
          references: [
            {
              label: 'Natural Gradient Works Efficiently in Learning',
              authors: 'Amari, S.',
              venue: 'Neural Computation, 10(2), pp. 251–276',
              year: 1998,
            },
            {
              label: 'Methods of Information Geometry',
              authors: 'Amari, S. & Nagaoka, H.',
              venue: 'AMS / Oxford University Press',
              year: 2000,
            },
          ],
        },
        {
          id: 'fisher-metric-local-kl-derivation',
          title: 'Fisher Information Metric as the Local Hessian of KL Divergence',
          subtitle: 'Exact second-order Taylor proof that D_KL(p_θ ‖ p_{θ+dθ}) ≈ ½ dθᵀ F(θ) dθ',
          tag: 'Internals · Stage 3 Derivation',
          fragments: 0,
          takeaway:
            'Because KL is minimized at dθ = 0, its zeroth and first derivatives vanish identically; the second-order Taylor term equals ½ dθᵀ F(θ) dθ, proving Fisher Information IS the Riemannian metric of KL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving Fisher Metric F(θ) from Local KL Divergence"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Zero Value & Zero Gradient at θ',
                    tex: 'D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta}) = 0,\\qquad \\nabla_{\\theta\'} D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta\'})\\big|_{\\theta\'=\\theta} = -\\mathbb{E}_{p_\\theta}[\\nabla_\\theta \\ln p_\\theta(X)] = -\\nabla_\\theta \\!\\int p_\\theta(x)\\,dx = 0',
                    note: 'Both the zeroth and first-order terms vanish because ∫ p_θ(x) dx = 1 is constant across θ; ∇ ln p_θ is called the score function.',
                  },
                  {
                    label: 'Second-Order Hessian (Curvature Matrix) of KL',
                    tex: '\\frac{\\partial^2}{\\partial \\theta_i\' \\partial \\theta_j\'} D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta\'})\\Big|_{\\theta\'=\\theta} = -\\mathbb{E}_{p_\\theta}\\!\\left[\\frac{\\partial^2 \\ln p_\\theta(X)}{\\partial \\theta_i \\partial \\theta_j}\\right] = \\mathbb{E}_{p_\\theta}\\!\\left[\\frac{\\partial \\ln p_\\theta}{\\partial \\theta_i}\\frac{\\partial \\ln p_\\theta}{\\partial \\theta_j}\\right] = F_{ij}(\\theta)',
                    note: 'Differentiating E[∂ ln p] = 0 once more proves the negative expected Hessian equals the score covariance F(θ) (also written I(θ) in 1D)!',
                  },
                  {
                    label: 'Local Riemannian Line Element',
                    tex: 'D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta + d\\theta}) = \\frac{1}{2}\\, d\\theta^\\top F(\\theta)\\, d\\theta + O(\\|d\\theta\\|^3)',
                    note: 'To second order, moving parameter θ by dθ costs ½ dθᵀ F(θ) dθ nats of KL divergence.',
                  },
                  {
                    label: 'Natural Gradient as KL Trust-Region Step',
                    tex: '\\arg\\min_{d\\theta:\\, \\frac{1}{2} d\\theta^\\top F d\\theta \\le \\epsilon} \\bigl[\\mathcal{L}(\\theta) + \\nabla\\mathcal{L}(\\theta)^\\top d\\theta\\bigr] \\propto -F(\\theta)^{-1} \\nabla_\\theta \\mathcal{L}(\\theta)',
                    note: 'Steepest descent inside a KL ball yields Amari’s Natural Gradient direction −F⁻¹∇ℒ, scaled by √(2ε / ∇ℒᵀF⁻¹∇ℒ) to hit exact radius ε.',
                  },
                ]}
              />
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Worked 2-State Bernoulli Fisher Information Example
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  For a coin <MathFormula tex="p_\theta(1) = \theta,\; p_\theta(0) = 1-\theta" />, the score{' '}
                  <MathFormula tex="\partial_\theta \ln p_\theta(x)" /> is <MathFormula tex="1/\theta" /> when{' '}
                  <MathFormula tex="x=1" /> and <MathFormula tex="-1/(1-\theta)" /> when <MathFormula tex="x=0" />.
                  Squaring and taking expectation gives:{' '}
                  <MathFormula tex="I(\theta) = \theta\bigl(\tfrac{1}{\theta}\bigr)^2 + (1-\theta)\bigl(\tfrac{-1}{1-\theta}\bigr)^2 = \frac{1}{\theta(1-\theta)}" />
                  . At <MathFormula tex="\theta = 0.50" />, <MathFormula tex="I(0.50) = 4.00" /> (flat); at{' '}
                  <MathFormula tex="\theta = 0.10" />, <MathFormula tex="I(0.10) = 11.11" /> (
                  <MathFormula tex="2.78\times" /> steeper curvature!). Thus a fixed step{' '}
                  <MathFormula tex="d\theta = 0.04" /> jumps <MathFormula tex="0.0089" /> nats at{' '}
                  <MathFormula tex="\theta=0.10" /> vs. only <MathFormula tex="0.0032" /> nats at{' '}
                  <MathFormula tex="\theta=0.50" />—unless normalized by <MathFormula tex="I(\theta)" />!
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the Taylor expansion of <MathFormula tex="D_{\mathrm{KL}}(p_\theta \| p_{\theta+d\theta})" />{' '}
                to see why Fisher Information shows up everywhere from statistics to reinforcement learning. At{' '}
                <MathFormula tex="d\theta = 0" />, the two distributions match so KL is zero, and because KL cannot go
                negative its first derivative must also vanish. Therefore the very first nonzero term in the expansion
                is the quadratic Hessian matrix—which Step 2 proves equals the covariance of the score function{' '}
                <MathFormula tex="\nabla_\theta \ln p_\theta(X)" />.
              </p>
              <p>
                The worked 2-state Bernoulli box makes that curvature tangible: at a fair coin{' '}
                <MathFormula tex="\theta = 0.50" />, changing <MathFormula tex="\theta" /> by <MathFormula tex="0.04" />{' '}
                barely alters the distribution (<MathFormula tex="0.0032" /> nats), whereas near{' '}
                <MathFormula tex="\theta = 0.10" /> the exact same Euclidean nudge shifts probabilities almost three
                times as sharply in KL. Step 4 shows that minimizing a linearized loss inside a fixed KL budget{' '}
                <MathFormula tex="\epsilon" /> gives Amari’s Natural Gradient direction{' '}
                <MathFormula tex="-F(\theta)^{-1}\nabla\mathcal{L}" />.
              </p>
              <p>
                For billion-parameter neural networks, forming and inverting the full{' '}
                <MathFormula tex="N \times N" /> Fisher matrix (<MathFormula tex="O(N^3)" /> compute) is intractable.
                Modern optimizers approximate it: <strong>K-FAC</strong> (Kronecker-Factored Approximate Curvature) and{' '}
                <strong>Shampoo</strong> factorize <MathFormula tex="F" /> per layer, while RL algorithms such as{' '}
                <strong>TRPO</strong> and <strong>PPO-KL</strong> constrain policy updates with Hessian-vector products
                or clipped probability ratios. Next, we compare KL and other bin-wise divergences against optimal
                transport.
              </p>
            </>
          ),
          terms: ['Fisher Information Metric', 'Natural Gradient'],
        },
        {
          id: 'f-divergences-vs-wasserstein-tradeoffs',
          title: 'Deep Trade-Offs: f-Divergences vs. Wasserstein on Disjoint Support & Sparse Drift',
          subtitle: 'Why KL blows up, JSD saturates, and Optimal Transport stays smooth—at higher compute cost',
          tag: 'Trade-Offs · Stage 4 Analysis',
          fragments: 2,
          takeaway:
            'All f-divergences (KL, Reverse KL, TV, JSD) compare probabilities pointwise at each bin x—ignoring metric distance between bins and failing on disjoint supports—whereas Wasserstein W₁ incorporates ground geometry at higher transport cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Disjoint Dirac Spikes δ₀ (all mass at 0) vs. δ_Δ (all mass at Δ = 3.0)"
                defaultScale="linear"
                items={[
                  {
                    label: 'KL Divergence D(P‖Q) / Reverse KL',
                    sublabel: 'Explodes to +∞ whenever supports fail to overlap; O(k) cost',
                    value: 10.0,
                    displayValue: '+∞ (Capped bar; no gradient!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Jensen–Shannon Divergence (JSD) & TV',
                    sublabel: 'Symmetrized KL ½[D(P‖M)+D(Q‖M)]; flat at 1.0 bit for ALL Δ > 0',
                    value: 1.0,
                    displayValue: '1.00 bit (Flat!)',
                    tone: 'warn',
                  },
                  {
                    label: 'Wasserstein-1 (W₁ / Earth Mover’s)',
                    sublabel: 'Tracks true metric shift |Δ| smoothly; 1D O(k log k) / LP O(k³)',
                    value: 3.0,
                    displayValue: 'W₁ = 3.00 (= |Δ|)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: the KL bar is capped visually at 10.0 to represent +∞. On disjoint or sparse high-dimensional manifolds (e.g. GANs or narrow latency buckets), f-divergences saturate or diverge while Wasserstein remains linear in |Δ|."
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. f-Divergences D_f(P‖Q) = ∑ Q(x) f(P(x)/Q(x))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      KL (<MathFormula tex="t\ln t" />), Reverse KL (<MathFormula tex="-\ln t" />), TV (
                      <MathFormula tex="\tfrac{1}{2}|t-1|" />), and Pearson <MathFormula tex="\chi^2" /> (
                      <MathFormula tex="(t-1)^2" />) are <strong>bin-wise</strong> and{' '}
                      <strong>reparameterization-invariant</strong>—great for unordered categories (like HTTP status
                      codes), yet blind to whether latency shifted from 10 ms → 11 ms vs. 10 ms → 5,000 ms if bins do
                      not overlap!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Wasserstein W₁ &amp; Sinkhorn Regularization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Wasserstein-1</strong>{' '}
                      <MathFormula tex="W_1(P,Q) = \inf_{\gamma\in\Pi(P,Q)} \mathbb{E}_{(x,y)\sim\gamma}[d(x,y)]" />{' '}
                      computes the minimum “work” (mass × ground distance <MathFormula tex="d(x,y)" />) to reshape{' '}
                      <MathFormula tex="P" /> into <MathFormula tex="Q" />. Exact linear programming costs{' '}
                      <MathFormula tex="O(k^3)" /> in <MathFormula tex="\mathbb{R}^d" />, so engineers use the 1D
                      sorted quantile / CDF-area formula (<MathFormula tex="O(k\log k)" />) or entropic{' '}
                      <strong>Sinkhorn</strong> matrix scaling (<MathFormula tex="O(k^2)" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Not every probability comparison benefits from KL divergence. Every <strong>f-divergence</strong>{' '}
                (including KL, Reverse KL, Total Variation, Pearson <MathFormula tex="\chi^2" />, and symmetrized
                Jensen–Shannon Divergence) evaluates probabilities strictly bin by bin. That property is ideal for
                unordered discrete categories—swapping the labels “200 OK” and “404 Not Found” should not change your
                divergence—but it creates a severe blind spot on ordered metric spaces like latency, prices, or image
                pixels.
              </p>
              <p>
                The chart illustrates that failure in its starkest form: compare two Dirac spikes (all probability mass
                concentrated at one point), one at <MathFormula tex="0" /> and one at <MathFormula tex="\Delta = 3.0" />.
                KL explodes to <MathFormula tex="+\infty" /> and JSD locks flat at <MathFormula tex="1.0" /> bit no
                matter whether <MathFormula tex="\Delta" /> is <MathFormula tex="0.01" /> or{' '}
                <MathFormula tex="10{,}000" />, starving gradient-based optimizers of any signal pointing toward the
                target. By coupling probability mass across a ground distance <MathFormula tex="d(x,y)" />,{' '}
                <strong>Wasserstein-1</strong> returns the exact shift <MathFormula tex="|\Delta| = 3.0" />.
              </p>
              <Callout kind="pitfall" title="Sparse Telemetry Histogram Pitfall">
                If you track 10,000 fine-grained latency buckets with raw KL divergence, a single new rare spike in an
                unseen baseline bucket makes <MathFormula tex="D(P_{\text{live}} \| P_{\text{base}}) = +\infty" />!
                Either add Laplace/Dirichlet smoothing (<MathFormula tex="Q(x) + \alpha" />) + Pinsker/Sanov tests on
                merged quantile bins, or compute 1D Wasserstein distance directly over sorted samples!
              </Callout>
            </>
          ),
          terms: ['Wasserstein Distance', 'KL Divergence'],
          references: [
            {
              label: 'Wasserstein Generative Adversarial Networks',
              authors: 'Arjovsky, M., Chintala, S. & Bottou, L.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-fisher-wasserstein',
          title: 'Diagnostic Check: Fisher Metric, Natural Gradient & Disjoint-Support Divergences',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Fisher Information F(θ) gives the local second-order curvature of KL divergence, while Wasserstein W₁ preserves smooth metric sensitivity across disjoint supports where f-divergences saturate or diverge.',
          visual: (
            <CheckQuestion
              scenario="A latency anomaly monitor tracks p99 microservice response times over disjoint narrow histograms (today’s traffic clusters around 210 ms while last week’s clustered around 45 ms with zero overlapping buckets). Meanwhile, a policy optimizer updates softmax logits θ using Amari’s Natural Gradient F(θ)⁻¹∇ℒ."
              prompt="Which statement correctly diagnoses BOTH the latency monitor’s divergence choice and the Natural Gradient optimizer?"
              options={[
                {
                  id: 'a',
                  label: 'Un-smoothed KL divergence smoothly measures 210 − 45 = 165 ms, while Natural Gradient is identical to L₂ weight decay',
                  detail: 'Un-smoothed KL explodes to +∞ on disjoint buckets regardless of whether the shift is 1 ms or 165 ms.',
                },
                {
                  id: 'b',
                  label: 'Jensen–Shannon Divergence grows linearly with |210 − 45|, while Natural Gradient maximizes local KL jump per step',
                  detail: 'JSD saturates flat at 1.0 bit (ln 2 nats) whenever two distributions have disjoint support, and Natural Gradient minimizes loss inside a bounded KL trust region.',
                },
                {
                  id: 'c',
                  label: 'Fisher Information F(θ) is the first derivative of KL divergence, and Wasserstein W₁ ignores ground distance d(x, y)',
                  detail: 'The first derivative of KL at dθ = 0 is zero; F(θ) is the second-order Hessian, and W₁ explicitly integrates ground distance d(x, y).',
                },
                {
                  id: 'd',
                  label: 'Un-smoothed KL explodes to +∞ and JSD saturates at 1 bit on disjoint bins (making 1D Wasserstein W₁ superior), while F(θ)⁻¹∇ℒ keeps steps uniform in local KL curvature ½ dθᵀF dθ',
                  detail: 'Wasserstein W₁ tracks |210 − 45| = 165 ms smoothly across non-overlapping buckets, and Natural Gradient preconditions by the KL Hessian F(θ)⁻¹.',
                },
              ]}
              correctId="d"
              explanation="Every f-divergence (KL, Reverse KL, JSD, TV) compares distributions bin-by-bin without any metric across bins—so non-overlapping latency spikes yield KL = +∞ and JSD = 1 bit whether the shift is 5 ms or 165 ms. 1D Wasserstein W₁ equals the L₁ area between CDFs (= 165 ms!). Meanwhile, D_KL(p_θ ‖ p_{θ+dθ}) ≈ ½ dθᵀF(θ)dθ explains why F(θ)⁻¹∇ℒ enforces a reparameterization-invariant KL trust region."
            />
          ),
          notes: (
            <>
              <p>
                Match the geometry directly to the question you are asking. Because the latency histograms have zero
                overlap along a continuous millisecond axis, bin-wise f-divergences either explode (KL) or flatten out
                (JSD), whereas 1D Wasserstein simply integrates the vertical area between cumulative distribution
                functions and reports the true <MathFormula tex="165" /> ms shift.
              </p>
              <p>
                On the optimization side, softmax policies share overlapping support across every action, so Fisher–Rao
                curvature is well-defined everywhere. Preconditioning the gradient by{' '}
                <MathFormula tex="F(\theta)^{-1}" /> prevents a single parameter update from wrecking the policy’s
                probability distribution—bridging us cleanly into 2024–2026 privacy accounting and LLM alignment.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'rdp-rlhf-ood-and-geometry-lab',
      number: '3.2.2',
      title: '2024–2026 SOTA: Rényi DP, RLHF/DPO Mode-Seeking, OOD Drift & Interactive Lab',
      depth: 'sota',
      summary:
        'Apply Rényi Differential Privacy (RDP) to private LLM training composition, contrast forward vs. reverse KL mode-seeking in RLHF/DPO/distillation/speculative decoding, size OOD telemetry drift alerts, and explore TypesSanovGeometryLab.',
      prerequisites: [
        'Section 3.1.2 (Chernoff–Stein & Sequential Sample Bounds)',
        'Section 3.2.1 (Bregman, Fisher Metric & f-Divergences)',
      ],
      terms: [
        'Rényi Differential Privacy (RDP)',
        'Mode-Seeking vs. Mode-Covering',
        'Direct Preference Optimization (DPO)',
        'Out-of-Distribution (OOD) Drift',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'rdp-rlhf-dpo-ood-sota',
          title: '2024–2026 SOTA: Rényi DP (RDP), RLHF/DPO Mode-Seeking & OOD Telemetry Drift',
          subtitle: 'How Rényi divergence tightens private SGD accounting, why RLHF uses Reverse KL, and how Sanov bounds OOD drift',
          tag: 'SOTA · 2024–2026 Privacy & Alignment',
          fragments: 3,
          takeaway:
            'Rényi divergence D_α gives linear privacy composition for DP-SGD; Reverse KL D(π_θ‖π_ref) in RLHF/DPO and MiniLLM distillation prevents mode-averaging hallucinations; and Sanov + Pinsker deliver distribution-free OOD drift alerts.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    1. Rényi Differential Privacy (RDP)
                  </div>
                  <MathFormula tex="D_\alpha(P \| Q) = \frac{1}{\alpha-1}\ln \mathbb{E}_Q\!\left[\left(\frac{P}{Q}\right)^\alpha\right]" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Differential Privacy</strong> <MathFormula tex="(\varepsilon,\delta)" />-DP bounds how much
                    one person’s record can change an algorithm’s output distribution. Mironov’s{' '}
                    <MathFormula tex="(\alpha,\varepsilon)" />-<strong>RDP</strong> interpolates smoothly from KL (
                    <MathFormula tex="\alpha\to 1" />) to pure DP (<MathFormula tex="\alpha\to\infty" />). In private
                    LLM training (<strong>DP-SGD</strong> / <code>Opacus</code>), <MathFormula tex="T" /> noisy steps
                    add <em>linearly</em> as <MathFormula tex="(\alpha, T\varepsilon_1)" /> before converting to tight{' '}
                    <MathFormula tex="(\varepsilon_{\mathrm{DP}},\delta)" />!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Forward vs. Reverse KL in RLHF &amp; DPO
                  </div>
                  <MathFormula tex="\max_{\pi_\theta}\; \mathbb{E}_{y\sim\pi_\theta}[R(y)] - \beta\, D_{\mathrm{KL}}(\pi_\theta \| \pi_{\mathrm{ref}})" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Supervised Fine-Tuning (<strong>SFT</strong>) uses <em>Forward KL</em>{' '}
                    <MathFormula tex="D(\pi_{\text{data}}\|\pi_\theta)" /> (<strong>mode-covering</strong>: stretches
                    across empty valleys). <strong>RLHF</strong> (Reinforcement Learning from Human Feedback),{' '}
                    <strong>DPO</strong> (Direct Preference Optimization), and <strong>MiniLLM</strong> (ICLR 2024)
                    minimize <em>Reverse KL</em> <MathFormula tex="D(\pi_\theta\|\pi_{\text{ref}})" /> (
                    <strong>mode-seeking</strong>), locking onto crisp high-reward modes!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. OOD Telemetry Drift &amp; Sanov Bounds
                  </div>
                  <MathFormula tex="\mathbb{P}\!\left(D(\hat{P}_n \| Q_{\mathrm{base}}) \ge \tau\right) \le (n+1)^{|\mathcal{X}|} 2^{-n\tau}" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    In production LLM gateways and observability streams, <strong>Out-of-Distribution (OOD) drift</strong>{' '}
                    means live traffic has shifted away from baseline <MathFormula tex="Q_{\text{base}}" />. Sanov’s
                    Theorem turns empirical KL <MathFormula tex="D(\hat{P}_n \| Q_{\text{base}})" /> into an exact
                    false-alarm ceiling, while Pinsker guarantees no hidden shift{' '}
                    <MathFormula tex="\mathrm{TV} > \sqrt{\tau\ln 2 / 2}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every major mathematical tool from this chapter now powers frontier machine learning systems. In private
                model training (<strong>DP-SGD</strong>), engineers clip gradients and inject Gaussian noise at every
                step, needing a tight way to add up privacy leakage over tens of thousands of iterations. Tracking
                privacy loss with <strong>Rényi divergence</strong> <MathFormula tex="D_\alpha" /> makes composition
                purely additive across steps—yielding far stronger accuracy at the same privacy budget than classical{' '}
                <MathFormula tex="(\varepsilon,\delta)" />-DP bounds.
              </p>
              <p>
                In post-training alignment, notice that the RLHF objective maximizes expected reward{' '}
                <MathFormula tex="R(y)" /> minus a Reverse-KL leash <MathFormula tex="\beta D_{\mathrm{KL}}(\pi_\theta\|\pi_{\mathrm{ref}})" />.
                Solving its exact optimum yields <MathFormula tex="\pi^*(y|x) \propto \pi_{\mathrm{ref}}(y|x)\exp(R(y)/\beta)" />—literally
                the same exponential-tilting I-Projection we derived in Sanov’s Theorem and MaxEnt! DPO eliminates the
                separate reward-model loop by substituting that closed-form expression straight into human preference
                likelihoods.
              </p>
              <p>
                Finally, Card 3 closes the loop back to Section 3.1.1: production gateways use Sanov’s finite-sample
                tail bound directly on windowed token or latency histograms to fire low-false-alarm OOD drift alerts.
                Next, test all four phenomena interactively inside the lab!
              </p>
              <Callout kind="research" title="Why MiniLLM (ICLR 2024) Replaced Forward KL with Reverse KL">
                When distilling a 70B teacher into a 7B student, Forward KL forces the smaller 7B student to assign
                probability mass to <em>every</em> rare teacher tail token—producing vague, flattened outputs. Gu et al.
                (ICLR 2024) showed Reverse KL <MathFormula tex="D(\pi_{\text{student}} \| \pi_{\text{teacher}})" />{' '}
                lets the 7B model concentrate on the teacher’s crisp primary modes!
              </Callout>
            </>
          ),
          terms: [
            'Rényi Differential Privacy (RDP)',
            'Mode-Seeking vs. Mode-Covering',
            'Direct Preference Optimization (DPO)',
            'Out-of-Distribution (OOD) Drift',
          ],
          references: [
            {
              label: 'Rényi Differential Privacy',
              authors: 'Mironov, I.',
              venue: 'IEEE 30th Computer Security Foundations Symposium (CSF)',
              year: 2017,
            },
            {
              label: 'Direct Preference Optimization: Your Language Model is Secretly a Reward Model',
              authors: 'Rafailov, R., Sharma, A., Mitchell, E., Manning, C. D., Ermon, S. & Finn, C.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2023,
            },
            {
              label: 'MiniLLM: Knowledge Distillation of Large Language Models',
              authors: 'Gu, Y., Dong, L., Wei, F. & Huang, M.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2024,
            },
          ],
        },
        {
          id: 'types-sanov-geometry-interactive-lab',
          title: 'Interactive Lab: Types, Sanov Exponents, Chernoff Bounds & Fisher Geometry',
          subtitle: 'Predict–Observe–Explain (POE) across Sanov tails, Chernoff–Stein vs. Chernoff midpoints, Natural Gradient steps, and Forward vs. Reverse KL',
          tag: 'Interactive Lab · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Empirical types compress exponential sequence spaces to polynomials; Sanov & Chernoff quantify exact detection sample bounds; and Fisher curvature & divergence asymmetry govern optimization and drift monitoring.',
          visual: <TypesSanovGeometryLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the <strong>Predict–Observe–Explain (POE)</strong> workflow—lock in
                your prediction at Step 1 before advancing so surprises stick in memory. In Preset 1 (
                <strong>Method of Types &amp; Sanov</strong>), drag <MathFormula tex="n" /> from{' '}
                <MathFormula tex="8" /> to <MathFormula tex="64" /> to watch the type count grow linearly as{' '}
                <MathFormula tex="n+1" /> while the rare-event boundary decays exponentially as{' '}
                <MathFormula tex="2^{-n D(P^*\|Q)}" /> dominated by I-projection <MathFormula tex="P^* = 0.50" />.
              </p>
              <p>
                In Preset 2 (<strong>Chernoff–Stein vs. Chernoff</strong>), compare asymmetric Neyman–Pearson sizing (
                <MathFormula tex="n = 26" /> at <MathFormula tex="D(P_0\|P_1) = 0.771" /> bits/sample) against symmetric
                Chernoff (<MathFormula tex="n = 95" /> at <MathFormula tex="C = 0.211" /> bits/sample) for a{' '}
                <MathFormula tex="10^{-6}" /> error target. Then switch to Preset 3 (
                <strong>Fisher &amp; Natural Gradient</strong>) and drag <MathFormula tex="p" /> toward{' '}
                <MathFormula tex="0.05" />: watch <MathFormula tex="F(p) = 1/[p(1-p)]" /> climb to{' '}
                <MathFormula tex="21.05" /> while the trust-region step <MathFormula tex="dp_{\mathrm{nat}} = 0.04\sqrt{F(0.5)/F(p)}" />{' '}
                shrinks to keep the effective KL jump locked cleanly at <MathFormula tex="0.0032" /> nats.
              </p>
              <p>
                Finally, inspect Preset 4 (<strong>Mode-Seeking &amp; Disjoint Support</strong>) to see Forward KL
                stretch across the empty valley between bimodal peaks while Reverse KL locks crisply onto one mode, and
                verify why 1D Wasserstein <MathFormula tex="W_1 = |\Delta| = 3.0" /> stays smooth across disjoint
                Dirac spikes where KL explodes and JSD saturates at <MathFormula tex="1.0" /> bit.
              </p>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Sanov’s Theorem',
            'Fisher Information Metric',
            'Mode-Seeking vs. Mode-Covering',
          ],
        },
        {
          id: 'check-rdp-rlhf-sota',
          title: 'Diagnostic Check: Rényi DP Composition & RLHF Reverse-KL I-Projection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'RDP composes Rényi divergences linearly across training steps before tightening (ε, δ)-DP, while RLHF/DPO’s Reverse-KL penalty produces the closed-form I-projection π*(y|x) ∝ π_ref(y|x) exp(R(y)/β).',
          visual: (
            <CheckQuestion
              scenario="An ML platform trains a private aligned assistant in two stages: (1) DP-SGD pretraining using Rényi Differential Privacy (RDP) accounting across T = 10,000 steps, and (2) RLHF / DPO post-training maximizing E_{y~π}[R(y)] − β·D_KL(π ‖ π_ref)."
              prompt="Which pair of information-theoretic properties explains WHY both stages work cleanly at scale?"
              options={[
                {
                  id: 'a',
                  label: 'RDP uses Wasserstein distance to compose linearly, while RLHF uses Forward KL D(π_ref ‖ π) to cover every low-reward mode',
                  detail: 'RDP uses Rényi divergence D_α (not Wasserstein), and RLHF uses Reverse KL D(π ‖ π_ref) which is mode-seeking.',
                },
                {
                  id: 'b',
                  label: 'RDP sets α = 0 for infinite privacy amplification, while RLHF requires solving a non-convex LP at every token',
                  detail: 'Rényi divergence is defined for α > 1 in RDP, and Reverse-KL RLHF has a closed-form exponential-tilting optimal policy.',
                },
                {
                  id: 'c',
                  label: 'RDP composes D_α bounds additively across T steps before converting to tight (ε, δ)-DP, and Reverse-KL RLHF has the exact I-projection optimum π*(y|x) ∝ π_ref(y|x)·exp(R(y)/β)',
                  detail: 'Linear additivity in Rényi order α avoids loose (ε, δ) composition slack, and Reverse KL yields the exponential-family I-projection that underpins DPO!',
                },
                {
                  id: 'd',
                  label: 'Reverse KL D(π ‖ π_ref) forces π to assign strictly positive mass wherever π_ref > 0, preventing mode collapse',
                  detail: 'Zero-avoiding mode-covering is Forward KL D(π_ref ‖ π); Reverse KL is zero-forcing (mode-seeking).',
                },
              ]}
              correctId="c"
              explanation="Rényi Differential Privacy (Mironov, 2017) exploits the additive composition of D_α across independent Gaussian noise mechanisms over T = 10,000 DP-SGD steps, giving dramatically tighter (ε, δ)-DP guarantees than naive composition. In alignment, Reverse-KL regularization D(π ‖ π_ref) seeks high-reward modes and yields the exact MaxEnt / I-Projection policy π*(y|x) ∝ π_ref(y|x) exp(R(y)/β)—the foundation of DPO!"
            />
          ),
          notes: (
            <>
              <p>
                Two distinctions lock in this final check: first, RDP operates on Rényi divergence{' '}
                <MathFormula tex="D_\alpha" /> with order <MathFormula tex="\alpha > 1" /> so independent Gaussian
                training steps add cleanly before converting once at the end to{' '}
                <MathFormula tex="(\varepsilon,\delta)" />-DP. Second, Reverse KL is <em>zero-forcing</em> (it pays an
                infinite penalty for putting mass where the reference assigns zero, making it mode-seeking), whereas
                Forward KL is <em>zero-avoiding</em> (mode-covering).
              </p>
              <p>
                Step back and notice the unifying thread across all of Chapter 3: the exact same exponential tilting{' '}
                <MathFormula tex="Q(x)e^{\lambda f(x)}/Z" /> appeared in Sanov’s Conditional Limit Theorem, Jaynes’s
                Maximum Entropy, Chernoff’s geodesic midpoint <MathFormula tex="P_0^\lambda P_1^{1-\lambda}/Z" />,
                Amari’s <MathFormula tex="e" />-connection, and DPO/RLHF alignment!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
