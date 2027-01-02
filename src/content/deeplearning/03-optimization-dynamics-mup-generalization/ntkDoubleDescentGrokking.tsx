import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { OptDynamicsAndMupLab } from './labs/OptDynamicsAndMupLab';

function NtkVsFeatureSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of NTK Lazy Regime with frozen features versus μP Feature-Learning Regime with Θ(1) kernel evolution"
    >
      {/* Left: NTK Lazy Regime */}
      <rect x="12" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        A. NTK / Lazy Regime (Frozen Kernel Θ₀)
      </text>
      <text x="28" y="48" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Output scaled 1/√n, LR = Θ(1/n) ⇒ ‖ΔW‖_F / ‖W‖_F = O(n⁻¹/²) → 0
      </text>

      {/* Static feature circle */}
      <circle cx="118" cy="118" r="46" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="118" y="114" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fixed Features
      </text>
      <text x="118" y="128" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ϕ(x; θ₀) frozen
      </text>

      {/* Kernel regression box */}
      <rect x="188" y="76" width="198" height="84" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="200" y="96" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Linearized ODE:
      </text>
      <text x="200" y="114" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        df/dt = −η · Θ₀ · (f − y)
      </text>
      <text x="200" y="133" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        No hierarchical feature learning!
      </text>
      <text x="200" y="148" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Downstream task transfer fails.
      </text>

      <text x="207" y="182" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Wide SP/NTK models drift toward kernel regression
      </text>

      {/* Right: Feature-Learning Regime */}
      <rect x="418" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        B. Feature-Learning / μP Regime (Δh = Θ(1))
      </text>
      <text x="434" y="48" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        μP LR scaling ⇒ ‖ΔW‖_F / ‖W‖_F = Θ(1) at EVERY width n
      </text>

      {/* Evolving feature trajectory */}
      <circle cx="512" cy="118" r="32" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="512" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Θ₀(x,x′)
      </text>
      <line x1="546" y1="118" x2="584" y2="118" stroke="var(--ok)" strokeWidth="2.2" />
      <circle cx="622" cy="118" r="36" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="622" y="114" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Aligned Θ_t
      </text>
      <text x="622" y="128" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Task-adapted!
      </text>

      <rect x="670" y="76" width="124" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="97" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Rich Regime:
      </text>
      <text x="680" y="115" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Sparse circuits
      </text>
      <text x="680" y="131" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Pretrain→SFT
      </text>
      <text x="680" y="147" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Grokking works
      </text>

      <text x="613" y="182" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Representations rotate into low-dim task manifolds ✓
      </text>
    </svg>
  );
}

function EpochDoubleDescentSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Model-wise and epoch-wise double descent showing peak test error near the interpolation threshold and subsequent drop"
    >
      {/* Left: Model-wise */}
      <rect x="12" y="10" width="390" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. Model-Wise Double Descent (p / N)
      </text>
      <line x1="50" y1="162" x2="376" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="50" y1="48" x2="50" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="202" y1="48" x2="202" y2="162" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="202" y="45" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        p = N (σ_min → 0)
      </text>
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        points="62,76 105,118 148,128 178,104 202,56 226,104 274,132 332,142 372,145"
      />
      <circle cx="202" cy="56" r="4.2" fill="var(--danger)" />
      <circle cx="372" cy="145" r="4.2" fill="var(--ok)" />
      <text x="213" y="180" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p ≪ N: Classical U  |  p = N: Spike  |  p ≫ N: Min-norm drop
      </text>

      {/* Right: Epoch-wise */}
      <rect x="418" y="10" width="390" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="432" y="30" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        B. Epoch-Wise Double Descent (Large Model)
      </text>
      <line x1="456" y1="162" x2="782" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="456" y1="48" x2="456" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="606" y1="48" x2="606" y2="162" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="606" y="45" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        EMC(t) ≈ N (Training Peak!)
      </text>
      <polyline
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.4"
        points="468,68 512,116 556,124 584,96 606,64 634,102 688,130 742,140 778,143"
      />
      <circle cx="606" cy="64" r="4.2" fill="var(--warn)" />
      <circle cx="778" cy="143" r="4.2" fill="var(--ok)" />
      <text x="619" y="180" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Stopping early at t_crit locks peak error; training longer recovers!
      </text>
    </svg>
  );
}

export const ntkDoubleDescentGrokkingTopic: Topic = {
  id: 'ntk-double-descent-grokking',
  number: '3.2',
  title: 'Feature Learning (NTK vs. μP), Double Descent & Grokking Generalization',
  summary:
    'Neural Tangent Kernel (NTK) linearization vs. rich feature-learning regimes, model-wise and epoch-wise double descent via Effective Model Complexity, Grokking delayed phase transitions driven by weight decay, and production optimization forensics with OptDynamicsAndMupLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-ntk-vs-feature-learning',
      number: '3.2.1',
      title: 'Neural Tangent Kernel (NTK) Lazy Regime vs. Feature-Learning Regime',
      depth: 'internals',
      summary:
        'When infinite-width networks collapse to linear kernel machines with frozen features (NTK), and how μP preserves Θ(1) representation adaptation for downstream generalization.',
      prerequisites: ['Section 3.1.3 (μP width scaling)'],
      terms: [
        'Neural Tangent Kernel (NTK)',
        'Lazy Training Regime',
        'Feature-Learning (Rich) Regime',
        'Kernel Evolution',
      ],
      slides: [
        {
          id: 'ntk-linearization-intuition',
          title: 'The Neural Tangent Kernel (NTK): Linearizing Deep Networks Around θ₀',
          subtitle: 'Stage 1–2 · How infinitesimal parameter movement turns training into linear kernel regression',
          tag: 'Theory · Infinite-Width Limit',
          fragments: 2,
          takeaway:
            'When parameter updates stay tiny relative to initialization (‖θ_t − θ₀‖ / ‖θ₀‖ → 0 as width n → ∞), f(x; θ) equals its first-order Taylor expansion and evolves identically to kernel ridge regression under the frozen NTK Θ₀(x, x′) = ⟨∇_θ f(x), ∇_θ f(x′)⟩.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Key Terms (Plain English):</strong> The <strong>Neural Tangent Kernel (NTK)</strong> <MathFormula tex="\Theta_0(x, x')" /> measures how similarly two inputs push the network’s gradients—if training changes weights very little, it behaves like linear regression using that fixed similarity matrix. That frozen limit is the <strong>lazy regime</strong>. In the <strong>rich (feature-learning) regime</strong> (like μP), internal weights move meaningfully so the network builds new task-adapted features instead of coasting on random ones.
              </div>
              <NtkVsFeatureSvg />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Hand-Traceable 2-Layer Width-n Scalings (Jacot et al., 2018)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Consider <MathFormula tex="f(x; \theta) = \frac{1}{\sqrt{n}} \sum_{k=1}^n a_k \phi(w_k^\top x)" />{' '}
                    with <MathFormula tex="a_k, w_{k,j} \sim \mathcal{N}(0, 1)" />. Because of the{' '}
                    <MathFormula tex="1/\sqrt{n}" /> prefactor, each neuron’s gradient is{' '}
                    <MathFormula tex="\nabla_{w_k} f = \mathcal{O}(1/\sqrt{n})" />. Under constant SGD step{' '}
                    <MathFormula tex="\eta = \Theta(1)" />, each weight shifts by only{' '}
                    <MathFormula tex="|\Delta w_k| = \mathcal{O}(1/\sqrt{n}) \to 0" />, yet summing{' '}
                    <MathFormula tex="n" /> neurons moves the output <MathFormula tex="f(x)" /> by{' '}
                    <MathFormula tex="n \cdot (\frac{1}{\sqrt{n}})^2 = \Theta(1)" />!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Lazy Training = Frozen Features">
                  In the NTK limit, output logits change by <MathFormula tex="\Theta(1)" /> solely because{' '}
                  <MathFormula tex="n" /> microscopic <MathFormula tex="\mathcal{O}(n^{-1/2})" /> nudges add up—every
                  internal hidden neuron <MathFormula tex="\phi(w_k^\top x)" /> changes by{' '}
                  <MathFormula tex="\mathcal{O}(n^{-1/2}) \to 0" />, leaving the internal feature map completely frozen!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast the two panels carefully—they explain why “making a network infinitely wide” can yield two
                completely different machines depending on how you scale the readout. In <strong>Panel A</strong> (the
                NTK or <em>lazy</em> limit), the network uses a <MathFormula tex="1/\sqrt{n}" /> output scale. As shown
                in the numerical box, each individual neuron’s weight shifts by only{' '}
                <MathFormula tex="\mathcal{O}(1/\sqrt{n})" />, which vanishes to zero as width grows! Yet because{' '}
                <MathFormula tex="n" /> tiny nudges add together, the final output still moves by{' '}
                <MathFormula tex="\Theta(1)" /> and fits the training labels—turning the entire deep network into
                linear regression over frozen random features.
              </p>
              <p>
                In <strong>Panel B</strong> (the <em>rich</em> or μP limit from Section 3.1.3), the output uses{' '}
                <MathFormula tex="1/n" /> scaling with matched learning rates, boosting each hidden layer’s change back
                up to <MathFormula tex="\Theta(1)" />. That lets the similarity kernel <MathFormula tex="\Theta_t" />{' '}
                rotate toward the true task instead of staying stuck at its random starting snapshot{' '}
                <MathFormula tex="\Theta_0" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Neural Tangent Kernel: Convergence and Generalization in Neural Networks',
              authors: 'Jacot, Gabriel, Hongler',
              venue: 'NeurIPS',
              year: 2018,
            },
          ],
          terms: ['Neural Tangent Kernel (NTK)', 'Lazy Training Regime'],
        },
        {
          id: 'ntk-ode-derivation',
          title: 'Exact NTK Gradient Flow ODE vs. Dynamic Kernel Alignment',
          subtitle: 'Stage 2–3 · Exponential convergence along Θ₀ eigenvectors vs. kernel rotation',
          tag: 'Mechanism · Kernel Dynamics',
          fragments: 1,
          takeaway:
            'In the lazy regime, residual error r(t) = f(X; θ_t) − y decays exponentially as exp(−η Θ₀ t) along eigenmodes of the constant kernel Θ₀; in the feature-learning regime, Θ_t adapts dynamically to amplify task-relevant subspaces.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving Gradient Flow Under the Empirical NTK"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'First-Order Taylor Expansion Around θ₀',
                    tex: 'f(x; \\theta_t) \\approx f(x; \\theta_0) + \\nabla_\\theta f(x; \\theta_0)^\\top (\\theta_t - \\theta_0)',
                    note: 'Valid whenever higher-order curvature terms vanish (e.g., NTK width n → ∞ or huge output scale α → ∞).',
                  },
                  {
                    label: 'Chain Rule for Network Output Under Gradient Flow',
                    tex: '\\frac{d f(X; \\theta_t)}{dt} = \\nabla_\\theta f(X; \\theta_t)^\\top \\frac{d\\theta_t}{dt} = -\\eta\\, \\underbrace{\\nabla_\\theta f(X)^\\top \\nabla_\\theta f(X)}_{\\triangleq\\, \\Theta_t(X, X)} \\nabla_f L(f, y)',
                    note: 'The empirical NTK matrix Θ_t ∈ ℝ^{N×N} governs the instantaneous evolution of predictions across all training examples.',
                  },
                  {
                    label: 'Closed-Form Solution for Squared Loss When Θ_t ≈ Θ₀',
                    tex: 'f(X; \\theta_t) - y = e^{-\\eta \\Theta_0 t}\\big(f(X; \\theta_0) - y\\big)',
                    note: 'Top eigenmodes of Θ₀ converge rapidly while tiny eigenmodes converge slowly—equivalent to Kernel Ridge Regression with early stopping!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Chizat, Oyallon & Bach (2019): Scale Multiplier α Induces Laziness">
                  Even at finite width, multiplying any model’s output by a huge constant{' '}
                  <MathFormula tex="\alpha f(x;\theta)" /> (with <MathFormula tex="\eta \propto \alpha^{-2}" />) forces{' '}
                  <MathFormula tex="\Delta \theta = \mathcal{O}(\alpha^{-1}) \to 0" />, inducing lazy NTK dynamics—and
                  empirically hurting generalization on structured tasks!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three derivation steps to see why the kernel governs training speed. Step 1 replaces
                the neural network with its straight-line tangent plane around initialization <MathFormula tex="\theta_0" />.
                That approximation holds whenever weights barely move relative to their starting scale.
              </p>
              <p>
                Step 2 applies the chain rule to track how the vector of all training predictions moves over time: every
                output moves according to the empirical NTK matrix{' '}
                <MathFormula tex="\Theta_t = \nabla_\theta f(X)^\top \nabla_\theta f(X)" />. When{' '}
                <MathFormula tex="\Theta_t" /> stays frozen at <MathFormula tex="\Theta_0" />, Step 3 solves that
                differential equation in closed form—every error mode decays exponentially as{' '}
                <MathFormula tex="e^{-\eta \Theta_0 t}" />, exactly like kernel ridge regression with early stopping!
              </p>
              <p>
                In practice, you can test whether a run is lazy or rich by tracking <em>kernel alignment</em>{' '}
                <MathFormula tex="\langle \Theta_t, yy^\top \rangle_F / (\|\Theta_t\|_F \|y\|_2^2)" />: flat alignment
                means lazy kernel regression, whereas rising alignment proves the network is actively reshaping its
                representation to match the labels.
              </p>
            </>
          ),
          references: [
            {
              label: 'On Lazy Training in Differentiable Programming',
              authors: 'Chizat, Oyallon, Bach',
              venue: 'NeurIPS',
              year: 2019,
            },
          ],
          terms: ['Gradient Flow ODE', 'Kernel Alignment'],
        },
        {
          id: 'lazy-vs-rich-tradeoffs',
          title: 'Why LLM Pre-Training Demands Rich Feature Learning Over Lazy NTK',
          subtitle: 'Stage 4–5 · Sample-complexity separation on sparse hierarchical representations',
          tag: 'Internals · Representation Theory',
          fragments: 1,
          takeaway:
            'Fixed rotation-invariant kernels require Ω(d^k) samples to learn a sparse degree-k parity or multi-hop feature in d dimensions, whereas rich feature-learning networks (μP) rotate representations onto the k relevant coordinates in O(d) samples.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Architectural Comparison: NTK Lazy Regime vs. μP Feature-Learning Regime"
                columns={['Property', 'NTK / Lazy Limit', 'μP / Rich Feature Learning']}
                steps={[
                  {
                    label: 'Hidden Feature Shift Δh^(ℓ)',
                    status: 'normal',
                    summary: 'NTK freezes hidden representations at O(n⁻¹/²); μP maintains Θ(1) representation updates.',
                    state: {
                      'Hidden weight shift ‖ΔW‖/‖W‖': 'O(n⁻¹/²) → 0 (NTK) vs. Θ(1) (μP)',
                      'Empirical kernel Θ_t': 'Constant Θ₀ vs. Task-aligned Θ_t',
                      'Sparse k-index parity in ℝ^d': 'Ω(d^k) samples vs. O(d) samples',
                      'Pre-train → downstream transfer': 'Impossible (frozen) vs. Strong',
                    },
                  },
                  {
                    label: 'Why Pre-Training Fails if Too Lazy',
                    status: 'fault',
                    summary: 'If output initialization variance or readout scale is set too large (SP bug), hidden layers stay lazy!',
                    state: {
                      'Hidden weight shift ‖ΔW‖/‖W‖': 'Frozen near 0 in early layers',
                      'Empirical kernel Θ_t': 'Stuck near random token co-occurrence',
                      'Sparse k-index parity in ℝ^d': 'Memorizes surface tokens only',
                      'Pre-train → downstream transfer': 'Degrades severely on reasoning/SFT',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Checking Laziness in Production Foundation Models">
                  During pre-training diagnostics, track per-layer relative weight drift{' '}
                  <MathFormula tex="\|\Delta W_t^{(\ell)}\|_F / \|W_0^{(\ell)}\|_F" /> and representation CKA
                  similarity vs. step 0. If early/middle Transformer blocks show near-zero drift while only the LM head
                  moves, your readout scale or LR partitioning has drifted into the lazy regime!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two rows of the <code>StateTrace</code> together—they connect the theory of NTK directly to why
                foundation models work at all. Row 1 compares the two regimes side by side. A fixed rotation-invariant
                kernel cannot hunt for a handful of relevant inputs in high dimension: to learn a sparse degree-
                <MathFormula tex="k" /> rule in <MathFormula tex="d" /> dimensions, it needs{' '}
                <MathFormula tex="\Omega(d^k)" /> examples. A rich feature-learning network rotates its hidden neurons
                straight onto those <MathFormula tex="k" /> coordinates in just <MathFormula tex="\mathcal{O}(d)" />{' '}
                examples, creating transferable circuits that power pre-training followed by fine-tuning.
              </p>
              <p>
                Row 2 highlights a sneaky real-world failure mode. Even at finite width, if your readout initialization
                or scaling multiplier is too big, the output head fits the labels effortlessly on its own while early
                and middle blocks barely budge. Always inspect relative weight drift{' '}
                <MathFormula tex="\|\Delta W_t^{(\ell)}\|_F / \|W_0^{(\ell)}\|_F" /> and CKA similarity against step 0
                to confirm every layer is truly learning.
              </p>
            </>
          ),
          terms: ['Sample-Complexity Separation', 'Relative Weight Drift'],
        },
        {
          id: 'check-ntk-lazy',
          title: 'Diagnostic Check: Identifying Lazy NTK vs. Feature-Learning Limits',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'A wide network enters the lazy NTK regime whenever individual hidden weights move only O(n⁻¹/²) while outputs still change by Θ(1), freezing internal features.',
          visual: (
            <CheckQuestion
              scenario="A research team widens a 2-layer MLP from n = 128 to n = 16,384 using output scaling 1/√n and constant SGD learning rate η = 0.05. Training loss drops to zero, yet linear probing on the hidden layer shows zero improvement over random initialization."
              prompt="Why did linear-probe accuracy of the hidden layer fail to improve despite training loss reaching zero?"
              options={[
                {
                  id: 'a',
                  label: '16,384 neurons exceeded the interpolation threshold, forcing weights to oscillate without converging',
                  detail: 'Training loss reached zero smoothly; the issue is frozen features, not instability.',
                },
                {
                  id: 'b',
                  label: 'SGD with η = 0.05 lacked momentum, preventing hidden layers from fitting any training label structure',
                  detail: 'Momentum is not required for feature learning, and training loss already hit zero.',
                },
                {
                  id: 'c',
                  label: 'Hidden activations collapsed toward zero because the 1/√n readout scaling attenuated layer variances',
                  detail: '1/√n scales the output summation, not the hidden layer activations.',
                },
                {
                  id: 'd',
                  label: '1/√n readout with O(1) SGD LR restricts hidden shifts to O(n⁻¹/²), freezing features in the lazy NTK regime',
                  detail: 'Correct! Each weight moves only O(n⁻¹/²) ≈ 0.0078× while output moves Θ(1) across n terms, solving kernel regression on fixed random features without learning representations.',
                },
              ]}
              correctId="d"
              explanation="Under NTK parametrization (1/√n readout scaling and O(1) SGD LR), internal weight perturbations scale as O(n⁻¹/²) → 0. At n = 16,384, hidden features barely budge from random initialization, so linear probing sees random features even though the readout layer fits the training set."
            />
          ),
          notes: (
            <>
              <p>
                Compute the hidden weight step size at width <MathFormula tex="n = 16{,}384" />: with a{' '}
                <MathFormula tex="1/\sqrt{n}" /> readout prefactor, each neuron’s gradient scales as{' '}
                <MathFormula tex="1/\sqrt{16{,}384} = 1/128 \approx 0.008" />. Ask whether training loss reaching zero
                requires individual hidden neurons to change noticeably.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-double-descent-grokking',
      number: '3.2.2',
      title: 'Model-Wise & Epoch-Wise Double Descent and Grokking',
      depth: 'internals',
      summary:
        'Why test error peaks violently at the interpolation threshold p ≈ N before dropping in over-parameterized regimes, how Epoch-wise Double Descent emerges, and how weight decay drives Grokking delayed phase transitions.',
      prerequisites: ['Section 3.2.1 (Over-parameterization & implicit bias)'],
      terms: [
        'Model-Wise Double Descent',
        'Interpolation Threshold',
        'Benign Overfitting',
        'Effective Model Complexity (EMC)',
        'Grokking',
      ],
      slides: [
        {
          id: 'double-descent-classical-vs-modern',
          title: 'Model-Wise Double Descent: Breaking the Classical Bias–Variance U-Curve',
          subtitle: 'Stage 1–2 · Why p ≈ N is the worst parameter count under label noise (Belkin et al., 2019)',
          tag: 'Theory · Generalization',
          fragments: 2,
          takeaway:
            'Classical statistics warns against p ≥ N because at p = N a unique interpolator must twist violently (‖ŵ‖₂ ∝ 1/σ_min → ∞) to fit every noisy label; for p ≫ N, minimum-norm implicit bias spreads noise across orthogonal nullspace directions so test error falls again.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Key Terms (Plain English):</strong> <strong>Double descent</strong> happens when test error first falls, spikes violently right at the <strong>interpolation threshold</strong> (<MathFormula tex="p = N" />, where the model has just enough knobs to memorize every training point with zero wiggle room), and then falls a <em>second</em> time for <MathFormula tex="p \gg N" />. It recovers thanks to <strong>implicit bias</strong>: without an explicit penalty, gradient descent naturally picks the smallest-norm curve that fits the data instead of wild oscillations.
              </div>
              <EpochDoubleDescentSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Why p = N Explodes: Condition Number Peak
                    </div>
                    <MathFormula
                      tex="\hat{w} = X^+ y = V \Sigma^{-1} U^\top (y_{\text{true}} + \varepsilon), \qquad \mathbb{E}\big[\|\hat{w}_{\text{noise}}\|_2^2\big] = \sigma_\varepsilon^2 \sum_{i=1}^{\min(N,p)} \frac{1}{\sigma_i^2(X)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By Marchenko–Pastur random matrix theory, a <MathFormula tex="N \times p" /> Gaussian feature matrix
                      has smallest singular value <MathFormula tex="\sigma_{\min}(X) \propto |\sqrt{N} - \sqrt{p}|" />.
                      Right at <MathFormula tex="p = N" />, <MathFormula tex="\sigma_{\min} \to 0" />, inflating noise
                      variance <MathFormula tex="1/\sigma_{\min}^2 \to \infty" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Why p ≫ N Recovers: Benign Overfitting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Once <MathFormula tex="p \gg N" />, <MathFormula tex="\sigma_{\min}(X) \propto \sqrt{p} - \sqrt{N}" />{' '}
                      grows large again! Gradient Descent initialized at <MathFormula tex="0" /> converges to the{' '}
                      <strong>minimum-ℓ₂-norm</strong> interpolator <MathFormula tex="\hat{w} = X^\top(X X^\top)^{-1} y" />
                      , absorbing label noise smoothly across <MathFormula tex="p - N" /> extra high-frequency features
                      with shrinking per-coordinate amplitude <MathFormula tex="\mathcal{O}(1/\sqrt{p})" />.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Strong ℓ₂ Regularization Smooths Out the Peak">
                  Adding optimal ridge penalty <MathFormula tex="\lambda \|w\|_2^2" /> replaces{' '}
                  <MathFormula tex="1/\sigma_i^2" /> with <MathFormula tex="\sigma_i^2 / (\sigma_i^2 + \lambda)^2" />,
                  completely erasing the <MathFormula tex="p = N" /> spike. Double descent surfaces whenever explicit
                  regularization is weak or zero (<MathFormula tex="\lambda \to 0^+" />).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at <strong>Panel A</strong> above to see why modern deep learning overturns the textbook
                bias–variance U-curve. To the left of the red dashed line (<MathFormula tex="p \ll N" />), adding
                parameters reduces bias and gives the familiar U-shape. Right at <MathFormula tex="p = N" />, the
                solution becomes unique: there is only <em>one</em> parameter vector that passes through every noisy
                label. As the red math card shows, the matrix’s smallest singular value collapses toward zero, forcing{' '}
                <MathFormula tex="\|\hat{w}\|_2" /> to explode just to bend through every noisy point—picture fitting 10
                noisy dots with a degree-9 polynomial that whips wildly between points.
              </p>
              <p>
                Now move right past the spike into <MathFormula tex="p \gg N" />. With far more parameters than data
                points, infinitely many curves hit zero training error, and gradient descent’s implicit bias chooses the{' '}
                <em>minimum-ℓ₂-norm</em> fit. That spreads label noise thinly across many extra directions, so test
                error drops cleanly back down—often even lower than the classical sweet spot. Finally, notice the
                invariant callout: strong ridge regularization (<MathFormula tex="\lambda \|w\|_2^2" />) clips tiny
                singular values and smooths the peak away completely.
              </p>
            </>
          ),
          references: [
            {
              label: 'Reconciling modern machine-learning practice and the classical bias–variance trade-off',
              authors: 'Belkin, Hsu, Ma, Mandal',
              venue: 'PNAS',
              year: 2019,
            },
          ],
          terms: ['Model-Wise Double Descent', 'Interpolation Threshold', 'Minimum-Norm Implicit Bias'],
        },
        {
          id: 'epoch-wise-double-descent',
          title: 'Epoch-Wise Double Descent & Effective Model Complexity (EMC)',
          subtitle: 'Stage 3 · Why training longer rescues a model stuck in its mid-training error peak',
          tag: 'Mechanism · Training Horizon',
          fragments: 1,
          takeaway:
            'Effective Model Complexity EMC(T) grows monotonically with training epochs t; an over-parameterized model passes through EMC ≈ N mid-training (spiking test error when memorizing noisy labels) before converging toward a smoother minimum-norm solution at late epochs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Effective Model Complexity (Nakkiran et al., ICLR 2020)</div>
                <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Plain-English Meaning:</strong> Think of <strong>EMC</strong> as the largest noisy dataset
                  that your <em>entire training recipe</em> (architecture + optimizer + epochs + regularization) can
                  memorize to near-zero training error. Early in training, EMC is tiny; as you train longer, EMC climbs
                  steadily upward, and test error spikes whenever it passes through your actual dataset size{' '}
                  <MathFormula tex="N_{\text{train}}" />.
                </p>
                <MathFormula
                  tex="\operatorname{EMC}_{D, \varepsilon}(\mathcal{T}) \triangleq \max \Big\{ n \;\Big|\; \mathbb{E}_{S \sim D^n}\!\big[\operatorname{TrainError}_S(\mathcal{T}(S))\big] \le \varepsilon \Big\}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Rather than counting raw parameter count <MathFormula tex="p" /> alone, <strong>EMC</strong> measures
                  the largest dataset size <MathFormula tex="n" /> that training procedure{' '}
                  <MathFormula tex="\mathcal{T}" /> (architecture + optimizer + epochs <MathFormula tex="t" /> + weight
                  decay) can fit to near-zero error <MathFormula tex="\varepsilon" />. Double descent peaks universally
                  whenever <MathFormula tex="\operatorname{EMC}(\mathcal{T}) \approx N_{\text{train}}" />—whether you
                  sweep width <MathFormula tex="p" />, dataset size <MathFormula tex="N" />, or training epochs{' '}
                  <MathFormula tex="t" />!
                </p>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Early Stopping Trap Under Label Noise">
                  If your validation monitor stops training right as training loss crosses near zero under moderate
                  label noise (around <MathFormula tex="t_{\text{crit}}" /> where <MathFormula tex="\text{EMC}(t) \approx N" />),
                  you may terminate right at the <strong>worst</strong> validation peak! Either regularize strongly
                  (early stop well before memorizing noise) or continue training deep into the smooth late-epoch
                  over-parameterized basin.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Raw parameter count <MathFormula tex="p" /> never tells the whole story—a huge model stopped after 5
                gradient steps behaves much simpler than a tiny model trained for 500 epochs. That is why Nakkiran et
                al. introduced <strong>Effective Model Complexity (EMC)</strong>: it measures how many random-label
                examples the <em>entire training pipeline</em> can memorize to error <MathFormula tex="\le \varepsilon" />.
              </p>
              <p>
                This unifies every flavor of double descent under one rule: test error peaks whenever{' '}
                <MathFormula tex="\operatorname{EMC}(\mathcal{T}) \approx N_{\text{train}}" />. If you hold model size
                fixed and sweep <em>training epochs</em> (look back at Panel B on the previous slide), the model passes
                through <MathFormula tex="\text{EMC}(t) \approx N" /> right around the moment training loss drops near
                zero under label noise. Stopping early at that moment traps you at the <em>worst</em> possible
                validation error—either stop much earlier with strong regularization, or keep training past the peak
                into the smoother late-epoch basin.
              </p>
            </>
          ),
          references: [
            {
              label: 'Deep Double Descent: Where Bigger Models and More Data Hurt',
              authors: 'Nakkiran, Kaplun, Bansal, Yang, Barak, Sutskever',
              venue: 'ICLR',
              year: 2020,
            },
          ],
          terms: ['Epoch-Wise Double Descent', 'Effective Model Complexity (EMC)'],
        },
        {
          id: 'grokking-phenomenon-circuits',
          title: 'Grokking: Delayed Generalization Long After 100% Training Accuracy',
          subtitle: 'Stage 3–4 · Memorization lookup circuits vs. structured Fourier representations',
          tag: 'Internals · Mechanistic Phase Transition',
          fragments: 2,
          takeaway:
            'On algorithmic tasks like (a + b) mod p, networks first reach 100% train accuracy / ~1% val accuracy via a fast, high-norm memorization circuit, then—after thousands of zero-train-loss epochs—suddenly jump ("grok") to 99%+ val accuracy by discovering a low-norm Fourier trigonometric algorithm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong>Plain-English Meaning:</strong> <strong>Grokking</strong> is a dramatic delayed phase transition on structured, deterministic tasks: the network quickly hits 100% training accuracy while validation accuracy stays flat at random chance—and then, thousands of epochs later with training loss already at zero, validation accuracy suddenly leaps to 99%+.
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Fast Circuit: Memorization Lookup
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    To memorize <MathFormula tex="N_{\text{train}}" /> random pairs <MathFormula tex="(a,b) \mapsto (a+b)\bmod p" />{' '}
                    (e.g. 30% of <MathFormula tex="97^2" />), gradient descent rapidly allocates orthogonal hidden units
                    per example. It reaches <MathFormula tex="0" /> cross-entropy quickly, but requires parameter norm{' '}
                    <MathFormula tex="\|\theta_{\text{mem}}\|_2 = \Theta(\sqrt{N_{\text{train}}})" /> and predicts
                    random chance (<MathFormula tex="1/97 \approx 1\%" />) on held-out pairs!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Slow Circuit: Fourier Trigonometric Addition
                  </div>
                  <MathFormula
                    tex="\cos(\omega_k(a+b)) = \cos(\omega_k a)\cos(\omega_k b) - \sin(\omega_k a)\sin(\omega_k b)"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Nanda et al. (ICLR 2023) reverse-engineered grokked Transformers and proved they embed{' '}
                    <MathFormula tex="a, b" /> onto discrete Fourier frequencies{' '}
                    <MathFormula tex="\omega_k = 2\pi k / p" />, multiply via MLP nonlinearities using the angle-addition
                    identity, and decode logits via <MathFormula tex="\cos(\omega_k(a+b-c))" />—requiring only{' '}
                    <MathFormula tex="\mathcal{O}(1)" /> sparse frequencies!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Why Progress Measures Reveal Continuous Hidden Learning">
                  Even while validation accuracy sits flat at <MathFormula tex="1\%" /> during Phase 2, mechanistic{' '}
                  <strong>restricted loss</strong> (evaluating only the sparse Fourier components) drops steadily—proving
                  Grokking is <em>not</em> random wandering, but continuous steady amplification of the generalizing
                  circuit beneath the memorizing weights!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Contrast: Double Descent vs. Grokking">
                  Double descent varies capacity (<MathFormula tex="p" /> or <MathFormula tex="t" />) at fixed small/zero
                  regularization around <MathFormula tex="\text{EMC} \approx N" />. Grokking occurs deep in the{' '}
                  <MathFormula tex="p \gg N" /> over-parameterized regime on deterministic structured tasks, driven by the
                  norm competition between memorizing and algorithmic circuits.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Grokking feels magical until you compare the two competing circuits side by side. On modular addition{' '}
                <MathFormula tex="(a + b) \bmod 97" />, the red <strong>memorization lookup</strong> circuit on the left
                is fast to find: gradient descent immediately assigns orthogonal directions to memorize each seen pair,
                hitting 100% training accuracy early—at the cost of a huge parameter norm and random 1% validation
                accuracy on unseen pairs.
              </p>
              <p>
                The green <strong>Fourier circuit</strong> on the right uses trigonometry—mapping numbers onto a circle
                and combining them via the angle-addition identity. It is harder to discover at first, so it grows
                silently underneath the memorizing weights, yet it generalizes to every unseen pair using only a handful
                of frequencies and a much smaller total weight norm. As the callout highlights, mechanistic{' '}
                <em>restricted loss</em> confirms that validation progress is rising steadily all through the flat
                plateau—it only looks sudden from the outside!
              </p>
            </>
          ),
          references: [
            {
              label: 'Grokking: Generalization Beyond Overfitting on Small Algorithmic Datasets',
              authors: 'Power, Burda, Edwards, Babuschkin, Misra',
              venue: 'arXiv:2201.02177',
              year: 2022,
            },
            {
              label: 'Progress measures for grokking via mechanistic interpretability',
              authors: 'Nanda, Chan, Lieberum, Smith, Steinhardt',
              venue: 'ICLR',
              year: 2023,
            },
          ],
          terms: ['Grokking', 'Fourier Addition Circuit', 'Restricted Loss'],
        },
        {
          id: 'grokking-weight-decay-slingshot',
          title: 'Weight Decay Competition & The Three Phases of Grokking',
          subtitle: 'Stage 4–5 · Tracing train/val accuracy, ‖θ‖₂, and logit margins across epochs',
          tag: 'Internals · Phase Dynamics',
          fragments: 1,
          takeaway:
            'Because AdamW weight decay (1−ηλ)θ continually penalizes total parameter norm ‖θ‖₂ once cross-entropy gradient vanishes, it slowly erodes the high-norm memorization circuit until the lower-norm Fourier circuit wins—inducing a sharp generalization jump.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Three-Phase Grokking Dynamics on (a + b) mod 97 (30% Train Data, AdamW λ = 0.05)"
                columns={['Phase / Epoch Window', 'Optimization State', 'Circuit & Norm Balance']}
                steps={[
                  {
                    label: 'Phase 1: Memorization (t = 0 → 1.2k)',
                    status: 'normal',
                    summary: 'Cross-entropy gradient dominates; fast lookup directions overfit training pairs.',
                    state: {
                      'Train Accuracy': '1.0% → 100.0%',
                      'Validation Accuracy': '1.0% (random chance)',
                      'Parameter Norm ‖θ‖₂': 'Rapid rise (12 → 48)',
                      'Dominant Circuit': 'High-norm memorization table',
                    },
                  },
                  {
                    label: 'Phase 2: Circuit Competition (t = 1.2k → 6k)',
                    status: 'normal',
                    summary: 'Data gradient shrinks near 0; weight decay λ=0.05 shrinks memorization weights while sparse Fourier weights keep growing.',
                    state: {
                      'Train Accuracy': '100.0% (plateau)',
                      'Validation Accuracy': '1.0% → 4.5% (barely moving)',
                      'Parameter Norm ‖θ‖₂': 'Peaks (54) then starts falling (39)',
                      'Dominant Circuit': 'Coexistence (cleanup phase)',
                    },
                  },
                  {
                    label: 'Phase 3: Generalization Jump (t = 6k → 9k)',
                    status: 'ok',
                    summary: 'Memorization weights pruned below decision margin; low-norm Fourier circuit takes over globally.',
                    state: {
                      'Train Accuracy': '100.0%',
                      'Validation Accuracy': '4.5% → 99.4% (sharp phase jump!)',
                      'Parameter Norm ‖θ‖₂': 'Drops to compact minimum (21)',
                      'Dominant Circuit': 'Sparse ~5-frequency Fourier ring',
                    },
                  },
                  {
                    label: 'Failure Mode: λ = 0.00 (No Weight Decay)',
                    status: 'fault',
                    summary: 'Without norm penalty, high-norm memorization stays a stable zero-gradient attractor forever.',
                    state: {
                      'Train Accuracy': '100.0%',
                      'Validation Accuracy': 'Stuck at ~1.0% indefinitely',
                      'Parameter Norm ‖θ‖₂': 'Drifts upward monotonically (65+)',
                      'Dominant Circuit': 'Frozen memorization table',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Omnigrok &amp; Slingshot Dynamics (2022–2024)">
                  <strong>Omnigrok</strong> (Liu et al., ICLR 2023) showed that initializing weights inside the{' '}
                  <em>Goldilocks</em> low-norm zone eliminates the grokking delay almost immediately—proving grokking
                  happens when initial norm is too large, forcing weight decay to shrink it down first. Meanwhile, the{' '}
                  <strong>Slingshot mechanism</strong> (Thilak et al., 2022) explains why grokking can sometimes fire
                  even at <MathFormula tex="\lambda = 0" />: as logits saturate, Adam’s lagging second moment{' '}
                  <MathFormula tex="v_t" /> triggers cyclic alternating phases—calm plateaus followed by sudden
                  gradient-norm and weight-norm spikes (“slingshots”) that knock the model out of memorization into the
                  generalizing circuit. Decoupled weight decay (<MathFormula tex="\lambda &gt; 0" />) triggers the
                  transition far more reliably and cleanly.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four rows of the <code>StateTrace</code> to watch the tug-of-war between cross-entropy
                loss and weight decay unfold in slow motion. In <strong>Phase 1</strong>, data gradients dominate, so
                train accuracy sprints to 100% while total norm <MathFormula tex="\|\theta\|_2" /> quadruples (12 to
                48) and validation sits dead flat at random chance (1%).
              </p>
              <p>
                In <strong>Phase 2</strong>, cross-entropy loss is almost zero, so the data gradient nearly shuts off.
                Now AdamW’s decoupled decay (<MathFormula tex="\lambda = 0.05" />) runs the show: it relentlessly
                shrinks the bloated memorization weights while the compact Fourier circuit keeps gaining relative share.
                In <strong>Phase 3</strong>, total norm drops down to 21 and validation accuracy rockets from 4.5% to
                99.4% almost overnight.
              </p>
              <p>
                Contrast that with the red failure row (<MathFormula tex="\lambda = 0" />): without weight decay
                pruning away norm, memorization stays comfortable forever—unless Adam’s cyclic <em>Slingshot</em> spikes
                (defined in the callout) happen to shake it loose.
              </p>
            </>
          ),
          terms: ['Goldilocks Norm Zone', 'Circuit Cleanup Phase'],
        },
        {
          id: 'check-double-descent-grokking',
          title: 'Diagnostic Check: Double Descent Interpolation Peak vs. Grokking',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Model-wise double descent peaks at p ≈ N due to singular-value inversion 1/σ_min(X) under label noise, whereas Grokking delays generalization until weight decay prunes high-norm memorization.',
          visual: (
            <CheckQuestion
              scenario="Experiment A sweeps linear feature count p from 20 to 500 on N = 100 noisy regression samples with zero weight decay (λ = 0). Experiment B trains an over-parameterized Transformer (p = 400k) on (a + b) mod 97 with AdamW (λ = 0.05) for 10,000 epochs."
              prompt="Which pair of mechanisms explains the worst error peak in Experiment A and the sudden late-epoch validation jump in Experiment B?"
              options={[
                {
                  id: 'a',
                  label: 'Exp A peaks at p = 500 due to overfitting; Exp B jumps late because AdamW disables weight decay after epoch 5,000',
                  detail: 'Exp A peaks at p = N = 100 (not 500), and AdamW never disables weight decay.',
                },
                {
                  id: 'b',
                  label: 'Exp A spikes at p = N via σ_min(X) → 0 noise blowup; Exp B jumps once λ = 0.05 prunes lookup weights for Fourier circuits',
                  detail: 'Exact! At p = N = 100, σ_min(X) → 0 forces huge ‖ŵ‖₂ to interpolate noise, while λ = 0.05 slowly prunes the high-norm lookup circuit in favor of a lower-norm Fourier circuit.',
                },
                {
                  id: 'c',
                  label: 'Exp A peaks when η crosses 2/λ_max at p = N; Exp B jumps only after Edge of Stability oscillations flatten the loss basin',
                  detail: 'Both happen cleanly at stable learning rates well below the Edge of Stability 2/λ_max.',
                },
                {
                  id: 'd',
                  label: 'Exp A needs Newton–Schulz Muon to descend past p > N; Exp B requires Gaussian label noise before grokking can emerge',
                  detail: 'Standard GD already produces minimum-ℓ₂-norm double descent, and grokking occurs on clean deterministic modular tasks.',
                },
              ]}
              correctId="b"
              explanation="At p = N = 100 with zero regularization, a unique interpolator exists and σ_min(X) collapses, blowing up ‖ŵ‖₂ and test MSE before minimum-norm implicit bias lowers MSE for p ≫ N. Meanwhile, in Experiment B, weight decay λ = 0.05 gradually penalizes the high-norm memorizing solution until the low-norm Fourier trigonometric circuit dominates."
            />
          ),
          notes: (
            <>
              <p>
                Keep the two data regimes separate as you read the options: classical double descent needs label noise
                to make <MathFormula tex="\sigma_{\min}(X) \to 0" /> explode right at <MathFormula tex="p = N" />,
                while grokking happens on clean deterministic math deep in the <MathFormula tex="p \gg N" /> regime.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-opt-forensics-lab',
      number: '3.2.3',
      title: 'Production Optimization Forensics, μP Playbooks & Interactive Lab',
      depth: 'sota',
      summary:
        'Staff/Principal loss & gradient forensics for pre-training, interactive step-by-step exploration in OptDynamicsAndMupLab across AdamW/Muon/μP/Double Descent/Grokking, and end-to-end synthesis.',
      prerequisites: ['Topic 3.1 & Sections 3.2.1–3.2.2'],
      terms: [
        'Loss Spike Forensics',
        'Gradient Norm Clipping',
        'Weight Decay Timescale',
        'Optimizer Selection Matrix',
      ],
      slides: [
        {
          id: 'production-loss-forensics',
          title: 'Staff/Principal Production Forensics: Diagnosing Training Instabilities',
          subtitle: 'Stage 6 · Reading grad_norm, Adam v_t lag, weight norms & μP checks during live pre-training',
          tag: 'Production · Forensics Playbook',
          fragments: 2,
          takeaway:
            'Production loss spikes almost always stem from (1) Adam second-moment v_t lagging behind a sudden batch gradient spike (cured by β₂=0.95 & grad-norm clipping), (2) logit/attention entropy collapse at scale (cured by QK-Norm & μP 1/d_head), or (3) runaway weight norms (cured by decoupled decay η·λ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Live LLM Pre-Training Optimization Forensics Runbook"
                columns={['Telemetry Signature', 'Root Cause Diagnosis', 'Exact Production Mitigation']}
                steps={[
                  {
                    label: '1. Sudden Loss Spike + Recoverable Grad Spike',
                    status: 'fault',
                    summary: 'Corrupted or long-repeat batch hits stale β₂=0.999 second moment v_t, causing huge m̂_t / √v̂_t step.',
                    state: {
                      'grad_norm': 'Spikes 10× for 1–3 steps',
                      'Adam √v̂_t': 'Lags behind (β₂=0.999 too slow)',
                      'param_norm': 'Sharp single-step jump',
                      'Mitigation': 'Set β₂=0.95, clip grad_norm≤1.0, skip outlier batch',
                    },
                  },
                  {
                    label: '2. Slow Logit / Attention Entropy Collapse',
                    status: 'fault',
                    summary: 'Attention QKᵀ logits grow as Θ(d_head) or readout weights drift out of μP scale.',
                    state: {
                      'attn_max_logit': 'Drifts > 50 → softmax saturates',
                      'grad_norm': 'Drops near zero (vanishing softmax)',
                      'param_norm': 'W_q, W_k norms grow unchecked',
                      'Mitigation': 'Add QK-Norm (RMSNorm on Q,K) + μP 1/d_head scaling',
                    },
                  },
                  {
                    label: '3. Healthy μP + Hybrid Muon/AdamW Run',
                    status: 'ok',
                    summary: 'Activation updates stay Θ(1), weight norms plateau steadily, and cosine/WSD decay lands cleanly.',
                    state: {
                      'attn_max_logit': 'Bounded 8–18 across all layers',
                      'grad_norm': 'Smooth 0.25–0.45 band',
                      'param_norm': 'Equilibrates at √(η/λ) balance',
                      'Mitigation': 'Use WSD (Warmup-Stable-Decay) for flexible checkpoints',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Choosing Between AdamW, Muon+AdamW, and SAM">
                  <ul style={{ margin: '0.25rem 0 0 1.1rem', padding: 0, fontSize: '0.82rem' }}>
                    <li>
                      <strong>LLM Pre-Training (Compute-Optimal):</strong> Hybrid <strong>Muon (2D hidden) + AdamW (embed/head/1D)</strong>{' '}
                      with μP width scaling cuts optimizer memory by ~40%–45% and reaches target loss in ~15%–30% fewer
                      tokens than pure AdamW in 2024–2025 open benchmarks.
                    </li>
                    <li>
                      <strong>Default Robust Baseline:</strong> <strong>AdamW</strong> (<MathFormula tex="\beta_1=0.9, \beta_2=0.95, \lambda=0.1" />)
                      with QK-Norm and Warmup-Stable-Decay (WSD).
                    </li>
                    <li>
                      <strong>Small/Medium Vision or Overfit-Prone Fine-Tuning:</strong> <strong>SAM / ASAM</strong>{' '}
                      with <MathFormula tex="m" />-sharpness micro-batch perturbations when epoch budget is fixed and
                      label noise or distribution shift dominates.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Weight Decay Equilibrium Norm">
                  Under decoupled AdamW with constant <MathFormula tex="(\eta, \lambda)" /> on scale-invariant
                  normalized layers, rotational-equilibrium SDE analysis shows steady-state weight RMS norm scales as{' '}
                  <MathFormula tex="\|W\|_{\text{rms}} \propto \sqrt{\eta / \lambda}" /> (balancing diffusive gradient
                  steps against inward <MathFormula tex="\eta\lambda W" /> shrinkage). Keeping{' '}
                  <MathFormula tex="\eta \cdot \lambda" /> calibrated prevents silent weight norm drift during long WSD
                  plateaus.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of this <code>StateTrace</code> as an on-call debugging chart for real pre-training runs. When
                loss suddenly spikes in row 1, don’t immediately blame your architecture—check whether a bad or
                repetitive batch hit a stale <MathFormula tex="\beta_2 = 0.999" /> second moment{' '}
                <MathFormula tex="v_t" />. Lowering <MathFormula tex="\beta_2" /> to 0.95 lets Adam react faster, and
                gradient-norm clipping (<MathFormula tex="\le 1.0" />) caps single-step damage.
              </p>
              <p>
                Row 2 catches the slower, quieter killer: attention entropy collapse. If <MathFormula tex="Q" /> and{' '}
                <MathFormula tex="K" /> norms drift unchecked, <MathFormula tex="QK^\top" /> logits soar past 50,
                saturating softmax and killing gradients. Adding QK-Norm alongside μP’s{' '}
                <MathFormula tex="1/d_{\text{head}}" /> scaling locks logits inside a healthy 8–18 band.
              </p>
              <p>
                Row 3 ties everything together: combine μP width scaling, hybrid Muon/AdamW, calibrated{' '}
                <MathFormula tex="\eta \cdot \lambda" /> (keeping steady-state weight norm near{' '}
                <MathFormula tex="\sqrt{\eta/\lambda}" />), and a <strong>Warmup-Stable-Decay (WSD)</strong> schedule
                so you can branch off a short cooldown from any plateau checkpoint without restarting from scratch.
              </p>
            </>
          ),
          terms: ['Loss Spike Forensics', 'QK-Norm', 'Warmup-Stable-Decay (WSD)'],
        },
        {
          id: 'opt-dynamics-mup-lab-slide',
          title: 'Interactive Lab: Optimizer Geometry, μP Transfer, Double Descent & Grokking',
          subtitle: 'Stage 6 · Predict → Observe → Explain across 4 interactive optimization regimes',
          tag: 'Interactive Lab · OptDynamicsAndMupLab',
          fragments: 0,
          takeaway:
            'Explore how Newton–Schulz Muon collapses spectral anisotropy, how μP locks η*_base across 16× width, why p/N = 1 spikes test error, and how λ > 0 triggers Grokking.',
          visual: <OptDynamicsAndMupLab />,
          notes: (
            <>
              <p>
                Take a minute to explore all four interactive presets using the <strong>Predict → Observe → Explain</strong>{' '}
                flow: pick a hypothesis at Step 0 before advancing so you actively test your intuition rather than
                passively clicking through.
              </p>
              <p>
                In <strong>Preset 1 (AdamW vs. Muon)</strong>, watch five Newton–Schulz iterations squeeze a 64×
                singular-value gap right into the <MathFormula tex="[0.7, 1.2]" /> polar band (dropping effective{' '}
                <MathFormula tex="\kappa" /> from 64.0 to 1.29). In <strong>Preset 2 (SP vs. μP)</strong>, watch SP’s
                optimal learning rate drift leftward across 16× width while μP stays pinned cleanly at{' '}
                <MathFormula tex="10^{-3}" />. Finally, use <strong>Preset 3</strong> to inspect the exact{' '}
                <MathFormula tex="p/N = 1.0" /> double-descent spike, and <strong>Preset 4</strong> to compare{' '}
                <MathFormula tex="\lambda = 0" /> stagnation against <MathFormula tex="\lambda = 0.05" /> grokking on
                modular addition.
              </p>
            </>
          ),
          terms: ['OptDynamicsAndMupLab', 'Spectral Conditioning', 'μP Width Transfer'],
        },
        {
          id: 'check-synthesis-forensics',
          title: 'End-to-End Synthesis Check: Production Scaling & Optimization Diagnosis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          fragments: 0,
          takeaway:
            'Diagnosing large-scale runs requires combining μP scaling invariants, optimizer geometry (AdamW vs. Muon), and generalization dynamics (lazy NTK vs. feature learning, weight decay).',
          visual: (
            <CheckQuestion
              scenario="A team scales a Transformer from n = 512 to n = 4096 (8× width) using Muon on 2D hidden matrices and AdamW on embeddings/1D params. After launching the n = 4096 run, hidden layer activation updates |Δh^(ℓ)| jump 8× larger than on the n = 512 proxy, and attention logits saturate."
              prompt="Which two configuration fixes restore μP width-invariant feature updates and stable attention?"
              options={[
                {
                  id: 'a',
                  label: 'Move all 1D RMSNorm gains from AdamW onto Muon and raise β₂ from 0.95 to 0.9999 to damp logits',
                  detail: 'Running Muon on 1D norm vectors collapses them to unit vectors, and β₂=0.9999 worsens Adam lag.',
                },
                {
                  id: 'b',
                  label: 'Switch from AdamW to coupled L₂ regularization and replace 1/d_head attention scaling with 1/√d_head',
                  detail: 'Coupled L₂ breaks decay invariance, and 1/√d_head fails to bound correlated QKᵀ growth at larger d_head.',
                },
                {
                  id: 'c',
                  label: 'Apply μP width LR scaling to hidden/readout layers and use 1/d_head attention scaling (plus QK-Norm)',
                  detail: 'Correct! Restoring the missing 1/s μP width factor cancels the 8× coherent sum, and 1/d_head (plus QK-Norm if needed) bounds correlated QKᵀ attention logits.',
                },
                {
                  id: 'd',
                  label: 'Increase SAM perturbation radius ρ by 8× and stop training near the interpolation threshold EMC ≈ N',
                  detail: 'Stopping at EMC ≈ N hits the double-descent peak, and SAM does not fix missing μP width scaling.',
                },
              ]}
              correctId="c"
              explanation="An 8× jump in |Δh^(ℓ)| when width increases 8× is the textbook signature of missing μP LR scaling (Standard Parametrization coherent sum Θ(n·η)). Restoring the 1/s width factor locks Δh = Θ(1), while 1/d_head attention scaling (and optional QK-Norm) prevents QKᵀ logit saturation."
            />
          ),
          notes: (
            <>
              <p>
                Notice the two exact symptoms in the scenario: hidden activation deltas scaled up by the exact width
                factor (8×), and attention logits saturated. Match each symptom directly to the scaling rule that
                cancels linear width growth.
              </p>
            </>
          ),
        },
        {
          id: 'chapter3-summary-architecture',
          title: 'Chapter 3 Synthesis: Optimizer Capabilities & Canonical Literature',
          subtitle: 'Stage 6 · Unified mental model from Hessian ravines to 70B μP transfer',
          tag: 'Synthesis · Reference Architecture',
          fragments: 1,
          takeaway:
            'Effective deep learning optimization pairs curvature-aware updates (AdamW or Muon), width-invariant feature-learning scaling (μP), and norm regularization (decoupled λ) to navigate past interpolation peaks into compact, generalizable circuits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Relative Per-Parameter Optimizer State Memory (Bytes / Param, fp32 Master + bf16 Model)"
                defaultScale="linear"
                items={[
                  {
                    label: 'SGD + Momentum (1× state)',
                    sublabel: 'fp32 weight (4B) + bf16/fp32 mom (4B)',
                    value: 8,
                    displayValue: '8 B / param',
                    tone: 'ok',
                  },
                  {
                    label: 'Muon (2D hidden matrices)',
                    sublabel: 'fp32 weight (4B) + single bf16 M buffer (2B) + NS-5',
                    value: 6,
                    displayValue: '6 B / param (25%–50% state savings)',
                    tone: 'teal',
                  },
                  {
                    label: 'AdamW (fp32 m, v + master)',
                    sublabel: 'fp32 weight (4B) + m (4B) + v (4B)',
                    value: 12,
                    displayValue: '12 B / param',
                    tone: 'accent',
                  },
                  {
                    label: 'SAM + AdamW (2× pass compute)',
                    sublabel: 'AdamW states (12B) + temp ε̂ buffer (2–4B) + 2× FLOPs',
                    value: 16,
                    displayValue: '16 B / param + 2× step FLOPs',
                    tone: 'warn',
                  },
                ]}
                footnote="Note: Mixed-precision bf16/fp32 optimizer states exclude the 2B model weights themselves and gradients; Muon is paired with AdamW on 1D params & embeddings."
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Five Governing Invariants of Chapter 3">
                  (1) <strong>EoS:</strong> GD sharpens until <MathFormula tex="\lambda_{\max}(H) \approx 2/\eta" />;{' '}
                  (2) <strong>AdamW:</strong> decouple <MathFormula tex="(1-\eta\lambda)\theta" /> from{' '}
                  <MathFormula tex="\sqrt{\hat{v}_t}" />; (3) <strong>Muon:</strong> equalizes matrix singular values
                  via <MathFormula tex="\operatorname{msign}(M) \approx UV^\top" />; (4) <strong>μP:</strong> keeps{' '}
                  <MathFormula tex="\Delta h^{(\ell)} = \Theta(1)" /> (rich feature learning, not lazy NTK) so{' '}
                  <MathFormula tex="\eta^*_{\text{base}}" /> transfers zero-shot; (5) <strong>Generalization:</strong>{' '}
                  avoid <MathFormula tex="p \approx N" /> spikes and pair over-parameterization with weight decay to
                  enable compact algorithmic circuits.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Use the memory bar chart as a quick systems anchor for how each optimizer spends GPU HBM per parameter
                (counting fp32 master weights plus optimizer states, excluding model weights and gradients). Plain SGD
                with momentum uses 8 bytes per parameter; <strong>Muon</strong> on 2D hidden matrices drops that to 6
                bytes by keeping just a single <code>bfloat16</code> momentum buffer instead of AdamW’s 12-byte pair—a
                major win when fitting billion-parameter models in memory! SAM sits at the top (16 bytes plus 2× step
                FLOPs), reminding you to reserve it for data-constrained or shift-sensitive regimes.
              </p>
              <p>
                Pause on the five governing invariants below as your Chapter 3 mental model: Edge of Stability sets the
                curvature ceiling; AdamW decouples shrinkage from variance; Muon orthogonalizes matrix updates; μP
                preserves rich feature learning across width; and over-parameterization plus weight decay steers past{' '}
                <MathFormula tex="p \approx N" /> spikes into compact generalizing circuits. You are now ready for
                Chapter 4’s architecture deep dive.
              </p>
            </>
          ),
          references: [
            { label: 'Sharpness-Aware Minimization (SAM)', authors: 'Foret et al.', venue: 'ICLR', year: 2021 },
            { label: 'Decoupled Weight Decay Regularization (AdamW)', authors: 'Loshchilov, Hutter', venue: 'ICLR', year: 2019 },
            { label: 'Muon: An optimizer for hidden layers in neural networks', authors: 'Jordan et al.', venue: 'arXiv', year: 2024 },
            { label: 'Tensor Programs V: Tuning Large Neural Networks via Zero-Shot Hyperparameter Transfer (μP)', authors: 'Yang et al.', venue: 'NeurIPS / arXiv:2203.03466', year: 2022 },
            { label: 'Neural Tangent Kernel (NTK)', authors: 'Jacot, Gabriel, Hongler', venue: 'NeurIPS', year: 2018 },
            { label: 'Deep Double Descent', authors: 'Nakkiran et al.', venue: 'ICLR', year: 2020 },
            { label: 'Progress measures for grokking via mechanistic interpretability', authors: 'Nanda et al.', venue: 'ICLR', year: 2023 },
          ],
          terms: ['Chapter 3 Summary', 'Optimizer Memory Footprint', 'Zero-Shot μP Transfer'],
        },
      ],
    },
  ],
};
