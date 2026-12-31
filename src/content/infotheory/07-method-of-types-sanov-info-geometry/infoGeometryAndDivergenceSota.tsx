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
      aria-label="Bregman divergence as vertical gap between convex generator phi and its tangent hyperplane, alongside Fisher-Rao curved manifold contrasting Euclidean vs Natural Gradient steps"
    >
      {/* Left: Bregman Divergence */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        A. Bregman Divergence B_φ(p, q) = φ(p) − φ(q) − ⟨∇φ(q), p − q⟩
      </text>
      <text x="30" y="47" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        φ(p) = ½‖p‖² → Euclidean · φ(p) = ∑ pᵢ ln pᵢ → KL Divergence D_KL(p ‖ q)
      </text>

      {/* Convex curve phi */}
      <path d="M 60 144 Q 204 202 356 76" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      {/* Tangent at q */}
      <line x1="78" y1="168" x2="342" y2="122" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 3" />

      {/* Point q */}
      <circle cx="176" cy="151" r="5" fill="var(--ok)" />
      <text x="176" y="176" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">q</text>

      {/* Point p and vertical gap */}
      <circle cx="302" cy="108" r="5" fill="var(--purple)" />
      <circle cx="302" cy="129" r="4" fill="var(--text-muted)" />
      <line x1="302" y1="108" x2="302" y2="129" stroke="var(--danger)" strokeWidth="2.6" />
      <text x="302" y="176" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">p</text>
      <text x="310" y="121" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        B_φ(p, q)
      </text>

      <text x="208" y="190" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Strictly convex φ ⇒ B_φ(p, q) ≥ 0, generally asymmetric!
      </text>

      {/* Right: Fisher-Rao Natural Gradient */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. Fisher Metric &amp; Amari Natural Gradient F(θ)⁻¹∇ℒ
      </text>
      <text x="434" y="47" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        KL ellipses change aspect ratio across θ; Natural Gradient respects curvature
      </text>

      {/* Tilted KL ellipses representing Fisher metric */}
      <ellipse cx="530" cy="122" rx="54" ry="18" transform="rotate(-24 530 122)" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <ellipse cx="530" cy="122" rx="30" ry="10" transform="rotate(-24 530 122)" fill="none" stroke="var(--accent)" strokeDasharray="3 2" />

      <circle cx="530" cy="122" r="4.5" fill="var(--text)" />
      <text x="514" y="138" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">θ_t</text>

      {/* Euclidean vs Natural Gradient arrows */}
      <line x1="530" y1="122" x2="554" y2="66" stroke="var(--danger)" strokeWidth="2.1" strokeDasharray="4 2" />
      <text x="562" y="72" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −η∇ℒ (overshoots KL!)
      </text>

      <line x1="530" y1="122" x2="646" y2="90" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="652" y="94" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        −η F⁻¹∇ℒ (Natural)
      </text>

      {/* Optimal basin */}
      <circle cx="718" cy="84" r="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="718" y="106" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">θ*</text>

      <rect x="434" y="154" width="356" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="172" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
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
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bregman Generator Duality</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      For strictly convex <MathFormula tex="\phi" />,{' '}
                      <MathFormula tex="B_\phi(p,q) = \phi(p)-\phi(q)-\langle \nabla\phi(q), p-q\rangle" />. Its
                      minimizer over a set is the <strong>Pythagorean</strong> projection:{' '}
                      <MathFormula tex="B_\phi(p, q) = B_\phi(p, p^*) + B_\phi(p^*, q)" />—explaining MaxEnt &amp;
                      I-projections!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Amari Dual Connections (e / m)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Probability manifolds admit two flat affine connections: the <strong>mixture ($m$)</strong>{' '}
                      geodesic <MathFormula tex="(1-t)P_0 + tP_1" /> and the <strong>exponential ($e$)</strong> geodesic{' '}
                      <MathFormula tex="P_0^{1-t}P_1^t / Z_t" /> (which appeared in Chernoff Information!). They are dual
                      with respect to Fisher metric <MathFormula tex="F" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Information Bottleneck (IB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Tishby’s objective <MathFormula tex="\min_{p(t\mid x)} I(X; T) - \beta I(T; Y)" /> iterates
                      alternating Bregman/KL projections between encoder <MathFormula tex="p(t\mid x)" /> and predictive
                      decoder <MathFormula tex="p(y\mid t)" />, balancing compression against target sufficiency!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Amari’s <strong>dually flat geometry</strong> unifies everything in Chapters 2 and 3! Under
                the <em>mixture ($m$)</em> connection, averaging distributions is a straight line—which matches{' '}
                <em>Forward KL</em> <MathFormula tex="\min_Q D(P \| Q)" /> (moment matching). Under the{' '}
                <em>exponential ($e$)</em> connection, multiplying densities / tilting log-probabilities is a straight
                line—which matches <em>I-projection / MaxEnt / Reverse KL</em> <MathFormula tex="\min_P D(P \| Q)" />!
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
            <Derivation
              title="Deriving Fisher Metric F(θ) from Local KL Divergence"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Zero Value & Zero Gradient at θ',
                  tex: 'D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta}) = 0,\\qquad \\nabla_{\\theta\'} D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta\'})\\big|_{\\theta\'=\\theta} = -\\mathbb{E}_{p_\\theta}[\\nabla_\\theta \\ln p_\\theta(X)] = -\\nabla_\\theta \\!\\int p_\\theta(x)\\,dx = 0',
                  note: 'Both the zeroth and first-order terms vanish because ∫ p_θ(x) dx = 1 is constant across θ.',
                },
                {
                  label: 'Second-Order Hessian of KL',
                  tex: '\\frac{\\partial^2}{\\partial \\theta_i\' \\partial \\theta_j\'} D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta\'})\\Big|_{\\theta\'=\\theta} = -\\mathbb{E}_{p_\\theta}\\!\\left[\\frac{\\partial^2 \\ln p_\\theta(X)}{\\partial \\theta_i \\partial \\theta_j}\\right] = \\mathbb{E}_{p_\\theta}\\!\\left[\\frac{\\partial \\ln p_\\theta}{\\partial \\theta_i}\\frac{\\partial \\ln p_\\theta}{\\partial \\theta_j}\\right] = F_{ij}(\\theta)',
                  note: 'Differentiating E[∂ ln p] = 0 once more proves the negative expected Hessian equals the score covariance F(θ)!',
                },
                {
                  label: 'Local Riemannian Line Element',
                  tex: 'D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta + d\\theta}) = \\frac{1}{2}\\, d\\theta^\\top F(\\theta)\\, d\\theta + O(\\|d\\theta\\|^3)',
                  note: 'For Bernoulli(p), F(p) = 1/[p(1−p)]; in nats, moving dp costs ½ dp² / [p(1−p)].',
                },
                {
                  label: 'Natural Gradient as KL Trust-Region Step',
                  tex: '\\arg\\min_{d\\theta:\\, \\frac{1}{2} d\\theta^\\top F d\\theta \\le \\epsilon} \\bigl[\\mathcal{L}(\\theta) + \\nabla\\mathcal{L}(\\theta)^\\top d\\theta\\bigr] \\propto -F(\\theta)^{-1} \\nabla_\\theta \\mathcal{L}(\\theta)',
                  note: 'Steepest descent under the Fisher-Rao metric yields Amari’s Natural Gradient F⁻¹∇ℒ—powering TRPO/K-FAC!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why neural networks cannot store the exact <MathFormula tex="N \times N" /> Fisher matrix for{' '}
                <MathFormula tex="N = 10^9" /> parameters: inverting it costs <MathFormula tex="O(N^3)" />! Instead,
                systems like <strong>K-FAC</strong> (Kronecker-Factored Approximate Curvature) or{' '}
                <strong>Shampoo</strong> approximate <MathFormula tex="F(\theta)" /> via layer-wise Kronecker products,
                and RL algorithms like <strong>TRPO / PPO-KL</strong> estimate{' '}
                <MathFormula tex="F v" /> Jacobian-vector products via conjugate gradients or clip surrogate ratios to
                stay inside a small KL trust region.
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
            'All f-divergences (KL, Reverse KL, TV, JSD) compare probabilities pointwise at each bin x—ignoring metric distance between bins and failing on disjoint supports—whereas Wasserstein W₁ incorporates ground geometry at O(k² log k) transport cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Behavior on Disjoint Dirac Spikes δ₀ vs. δ_Δ (Δ = 3.0) — Sensitivity vs. Compute"
                defaultScale="linear"
                items={[
                  {
                    label: 'KL Divergence D(P‖Q) / Reverse KL',
                    sublabel: 'Explodes to +∞ whenever supports fail to overlap; O(k) cost',
                    value: 10.0,
                    displayValue: '+∞ (No gradient!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Jensen–Shannon Divergence (JSD) & TV',
                    sublabel: 'Saturates flat at 1.0 bit (ln 2 nats) for ALL Δ > 0; O(k) cost',
                    value: 1.0,
                    displayValue: '1.00 bit (Flat!)',
                    tone: 'warn',
                  },
                  {
                    label: 'Wasserstein-1 (W₁ / Earth Mover’s)',
                    sublabel: 'Tracks true metric shift |Δ| smoothly; O(k² log k) / 1D O(k log k)',
                    value: 3.0,
                    displayValue: 'W₁ = 3.00 (= |Δ|)',
                    tone: 'ok',
                  },
                ]}
                footnote="On disjoint or sparse high-dimensional manifolds (e.g. GANs or rare telemetry buckets), f-divergences saturate or diverge while Wasserstein remains linear in displacement |Δ|."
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
                      <MathFormula tex="\frac{1}{2}|t-1|" />), and <MathFormula tex="\chi^2" /> (<MathFormula tex="(t-1)^2" />)
                      are <strong>bin-wise</strong> and <strong>reparameterization-invariant</strong>—great for unordered
                      categories, yet blind to whether latency shifted from 10 ms → 11 ms vs. 10 ms → 5,000 ms if bins
                      don’t overlap!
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
                      couples mass across a ground metric <MathFormula tex="d(x,y)" />, solving disjoint support. Exact
                      LP costs <MathFormula tex="O(k^3)" /> in <MathFormula tex="\mathbb{R}^d" />, so production
                      pipelines use 1D sorted quantile formulas (<MathFormula tex="O(k\log k)" />) or entropic{' '}
                      <strong>Sinkhorn</strong> iterations (<MathFormula tex="O(k^2)" /> matrix scaling)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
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
                Notice how cleanly the two geometries complement each other: <strong>Fisher–Rao / KL geometry</strong> is
                ideal when supports overlap and you care about log-odds calibration or likelihood ratios (hypothesis
                testing, RL policy updates), while <strong>Wasserstein geometry</strong> excels when mass shifts in
                metric space across non-overlapping supports!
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
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    1. Rényi Differential Privacy (RDP)
                  </div>
                  <MathFormula tex="D_\alpha(P \| Q) = \frac{1}{\alpha-1}\ln \mathbb{E}_Q\!\left[\left(\frac{P}{Q}\right)^\alpha\right]" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Mironov’s <MathFormula tex="(\alpha, \varepsilon)" />-<strong>RDP</strong> interpolates smoothly
                    between KL (<MathFormula tex="\alpha \to 1" />) and pure DP (<MathFormula tex="\alpha \to \infty" />).
                    In 2024–2026 private LLM training (<code>Opacus</code> / DP-Adam), <MathFormula tex="T" /> noisy
                    minibatch steps compose <em>linearly</em> as <MathFormula tex="(\alpha, T\varepsilon_1)" /> before
                    converting to tight <MathFormula tex="(\varepsilon_{\mathrm{DP}}, \delta)" />—avoiding the loose{' '}
                    <MathFormula tex="\sqrt{T}" /> advanced composition slack!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Forward vs. Reverse KL in RLHF &amp; DPO
                  </div>
                  <MathFormula tex="\max_{\pi_\theta}\; \mathbb{E}_{y\sim\pi_\theta}[R(y)] - \beta\, D_{\mathrm{KL}}(\pi_\theta \| \pi_{\mathrm{ref}})" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Supervised Fine-Tuning minimizes <em>Forward KL</em> <MathFormula tex="D(\pi_{\text{data}}\|\pi_\theta)" />{' '}
                    (mode-covering: stretches across low-reward valleys). <strong>RLHF</strong>,{' '}
                    <strong>Direct Preference Optimization (DPO)</strong>, and <strong>MiniLLM</strong> (ICLR 2024)
                    optimize <em>Reverse KL</em> <MathFormula tex="D(\pi_\theta\|\pi_{\text{ref}})" /> (mode-seeking),
                    locking onto high-reward reasoning modes—while speculative decoding matches exact draft/target
                    distributions via KL acceptance ratios!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. OOD Telemetry Drift &amp; Sanov Bounds
                  </div>
                  <MathFormula tex="\mathbb{P}\!\left(D(\hat{P}_n \| Q_{\mathrm{base}}) \ge \tau\right) \le (n+1)^{|\mathcal{X}|} 2^{-n\tau}" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    In production LLM gateways and observability streams, Sanov’s Theorem turns a window’s empirical
                    KL divergence <MathFormula tex="D(\hat{P}_n \| Q_{\text{base}})" /> into an exact false-alarm bound
                    over discrete feature/token buckets—while Pinsker guarantees no undetected Total Variation shift{' '}
                    <MathFormula tex="\mathrm{TV} > \sqrt{\tau\ln 2 / 2}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>DPO (Rafailov et al.)</strong> arises directly from our Chapter 3 I-Projection math!
                Maximizing <MathFormula tex="\mathbb{E}_{\pi_\theta}[R(y)] - \beta D_{\mathrm{KL}}(\pi_\theta \| \pi_{\mathrm{ref}})" />{' '}
                has the exact closed-form MaxEnt / exponential-tilting solution{' '}
                <MathFormula tex="\pi^*(y|x) \propto \pi_{\mathrm{ref}}(y|x)\exp(R(y)/\beta)" />—literally the
                I-Projection of the reference model onto the reward-tilted exponential family!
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
                Work through all four presets using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>Method of Types &amp; Sanov:</strong> Drag <MathFormula tex="n" /> from{' '}
                  <MathFormula tex="8 \to 64" /> to watch polynomial type count <MathFormula tex="n+1" /> vs.
                  exponential decay <MathFormula tex="2^{-n D(P^*\|Q)}" /> dominated by I-projection{' '}
                  <MathFormula tex="P^* = 0.50" />.
                </li>
                <li>
                  <strong>Chernoff–Stein vs. Chernoff:</strong> Compare Stein sample sizing (
                  <MathFormula tex="n \approx 26" /> at <MathFormula tex="D(P_0\|P_1) = 0.779" />) against symmetric
                  Chernoff (<MathFormula tex="n \approx 99" /> at <MathFormula tex="C = 0.204" />).
                </li>
                <li>
                  <strong>Fisher &amp; Natural Gradient:</strong> Drag <MathFormula tex="p" /> toward{' '}
                  <MathFormula tex="0.05" /> and watch <MathFormula tex="F(p) = 1/[p(1-p)]" /> spike, shrinking Natural
                  Gradient steps so local KL shock stays uniform!
                </li>
                <li>
                  <strong>Mode-Seeking &amp; Disjoint Support:</strong> Inspect why Forward KL covers the dead valley
                  between bimodal peaks while Reverse KL locks onto one mode, and why Wasserstein{' '}
                  <MathFormula tex="W_1 = |\Delta|" /> stays smooth on disjoint spikes.
                </li>
              </ol>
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
                Look at the thread running through Chapter 3: the <em>exact same</em> exponential tilting{' '}
                <MathFormula tex="Q(x)e^{\lambda f(x)}/Z" /> appears in Sanov’s Conditional Limit Theorem, Jaynes’s
                MaxEnt, Chernoff’s geodesic midpoint <MathFormula tex="P_0^\lambda P_1^{1-\lambda}/Z" />, Amari’s{' '}
                <MathFormula tex="e" />-connection, and DPO/RLHF alignment!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
