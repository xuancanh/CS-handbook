import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function CounterfactualRecourseSvg() {
  return (
    <svg
      viewBox="0 0 820 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Counterfactual recourse geometry comparing an infeasible path that mutates immutable age against a feasible sparse path on the data manifold"
    >
      {/* Left: Feature space plot */}
      <rect x="20" y="15" width="460" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="250" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Feature Space: DTI vs. Credit Tenure (Approval Boundary f(x) = 0.65)
      </text>

      {/* Denied / Approved regions */}
      <path d="M 45 240 L 45 55 L 330 55 L 180 240 Z" fill="var(--danger-soft)" opacity="0.55" />
      <path d="M 330 55 L 455 55 L 455 240 L 180 240 Z" fill="var(--ok-soft)" opacity="0.55" />

      {/* Decision boundary line */}
      <line x1="330" y1="55" x2="180" y2="240" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="6 3" />
      <text x="285" y="110" fontSize="9.5" fontWeight="700" fill="var(--accent)" transform="rotate(-51 285 110)">
        Decision Boundary f(x) = 0.65
      </text>

      {/* Manifold ellipse */}
      <ellipse cx="265" cy="155" rx="150" ry="62" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 4" />
      <text x="345" y="205" fontSize="9" fontWeight="600" fill="var(--teal)">
        Dense Data Manifold
      </text>

      {/* Original point x */}
      <circle cx="145" cy="175" r="7" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x="145" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        x (Denied: 0.48)
      </text>

      {/* Feasible counterfactual x'_ok */}
      <line x1="145" y1="175" x2="275" y2="142" stroke="var(--ok)" strokeWidth="2.2" />
      <circle cx="275" cy="142" r="7" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x="355" y="145" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        x&apos;_valid (On-Manifold, Actionable)
      </text>

      {/* Infeasible OOD/immutable point x'_bad */}
      <line x1="145" y1="175" x2="360" y2="75" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx="360" cy="75" r="6.5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x="360" y="65" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        x&apos;_bad (Off-Manifold / Mutates Age)
      </text>

      {/* Right: Constraint Checklist */}
      <rect x="500" y="15" width="300" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="650" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        4 Requirements of Valid Recourse
      </text>

      <rect x="516" y="54" width="268" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="528" y="72" fontSize="10" fontWeight="700" fill="var(--accent)">1. Proximity (Low Cost)</text>
      <text x="528" y="87" fontSize="9.2" fill="var(--text-secondary)">Minimize MAD-scaled L1 distance ||x&apos; − x||</text>

      <rect x="516" y="104" width="268" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="528" y="122" fontSize="10" fontWeight="700" fill="var(--ok)">2. Actionability (Immutability)</text>
      <text x="528" y="137" fontSize="9.2" fill="var(--text-secondary)">Freeze age, race, gender &amp; past defaults</text>

      <rect x="516" y="154" width="268" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="528" y="172" fontSize="10" fontWeight="700" fill="var(--purple)">3. Sparsity</text>
      <text x="528" y="187" fontSize="9.2" fill="var(--text-secondary)">Change only 1–3 features a human can track</text>

      <rect x="516" y="204" width="268" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="528" y="222" fontSize="10" fontWeight="700" fill="var(--teal)">4. Plausibility &amp; Causal Consistency</text>
      <text x="528" y="237" fontSize="9.2" fill="var(--text-secondary)">Stay inside data manifold (pay debt → +tenure)</text>
    </svg>
  );
}

function OffManifoldScaffoldingSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="How off-manifold perturbation probes allow adversarial scaffolding to hide discriminatory logic from KernelSHAP and LIME"
    >
      {/* Left: Real Data Manifold */}
      <rect x="20" y="18" width="245" height="225" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="142" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Marginal vs. Real Data
      </text>
      <line x1="50" y1="205" x2="235" y2="65" stroke="var(--ok)" strokeWidth="16" strokeLinecap="round" opacity="0.28" />
      <circle cx="95" cy="170" r="4.5" fill="var(--ok)" />
      <circle cx="135" cy="140" r="4.5" fill="var(--ok)" />
      <circle cx="180" cy="105" r="4.5" fill="var(--ok)" />
      <text x="142" y="196" textAnchor="middle" fontSize="9" fill="var(--ok)" fontWeight="600">
        Real joint support p(x_1, x_2)
      </text>
      {/* OOD sample */}
      <circle cx="85" cy="80" r="5.5" fill="var(--danger)" />
      <text x="150" y="83" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        OOD Probe (Age=22, Ret=40yr)
      </text>
      <text x="142" y="226" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Marginal SHAP swaps columns independently!
      </text>

      {/* Middle: Scaffolded Classifier */}
      <rect x="290" y="18" width="250" height="225" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="415" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. Scaffolded Model f_adv(x)
      </text>
      <rect x="308" y="56" width="214" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="415" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        OOD Gate: Is x in real manifold?
      </text>
      <text x="415" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        if OOD_detector(x) == True:
      </text>
      <rect x="308" y="114" width="214" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="415" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Branch A (Perturbed Probes)
      </text>
      <text x="415" y="150" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Use benign decoy feature (CreditScore)
      </text>
      <rect x="308" y="176" width="214" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="415" y="195" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Branch B (Real Applicants)
      </text>
      <text x="415" y="212" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Use sensitive attribute (Race / Zip)!
      </text>

      {/* Arrows */}
      <line x1="265" y1="130" x2="290" y2="130" stroke="var(--accent)" strokeWidth="2" />
      <line x1="540" y1="130" x2="565" y2="130" stroke="var(--accent)" strokeWidth="2" />

      {/* Right: Audit Outcome */}
      <rect x="565" y="18" width="235" height="225" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="682" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        3. Marginal Audit Outcome
      </text>
      <text x="682" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        KernelSHAP / LIME sees mostly
      </text>
      <text x="682" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        OOD synthetic samples →
      </text>
      <rect x="582" y="106" width="200" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="682" y="127" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Reported: CreditScore = 94%
      </text>
      <text x="682" y="145" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Protected Proxy = 3% (Looks clean!)
      </text>
      <text x="682" y="188" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Fix: On-Manifold Conditional
      </text>
      <text x="682" y="204" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Sampling + Subgroup Fairness Eval
      </text>
      <text x="682" y="220" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (Slack et al., AIES 2020)
      </text>
    </svg>
  );
}

const RECOURSE_PYTHON_CODE = `import numpy as np

def find_actionable_recourse(
    model_fn,
    x: np.ndarray,
    mutable_mask: np.ndarray,
    mad: np.ndarray,
    target_prob: float = 0.65,
    lr: float = 0.05,
    lam: float = 0.15,
    steps: int = 200,
):
    x_cf = x.copy().astype(float)
    for _ in range(steps):
        p = model_fn(x_cf)
        if p >= target_prob:
            break
        # Finite-difference gradient only along mutable features
        grad = np.zeros_like(x_cf)
        eps = 1e-4
        for j in range(len(x_cf)):
            if not mutable_mask[j]:
                continue
            x_pert = x_cf.copy()
            x_pert[j] += eps
            grad[j] = (model_fn(x_pert) - p) / eps

        # L1 proximity gradient scaled by Median Absolute Deviation (MAD)
        prox_grad = lam * np.sign(x_cf - x) / np.maximum(mad, 1e-6)
        step = (grad - prox_grad) * mutable_mask
        x_cf = x_cf + lr * step
        # Enforce domain feasibility (e.g., DTI >= 0, tenure >= x_tenure)
        x_cf[1] = np.clip(x_cf[1], 0.0, 1.0)
        x_cf[2] = max(x_cf[2], x[2])
    return x_cf, float(model_fn(x_cf))`;

export const gradientsRecourseManifoldTopic: Topic = {
  id: 'gradients-recourse-and-manifold-traps',
  number: '8.2',
  title: 'Integrated Gradients, Counterfactual Recourse & Rashomon Manipulation',
  summary:
    'Compute path-integral feature attributions with Integrated Gradients, optimize actionable counterfactual recourse under MAD constraints, and defend against off-manifold SHAP spoofing and Rashomon multiplicity.',
  status: 'ready',
  sections: [
    {
      id: 'integrated-gradients-and-counterfactual-recourse',
      number: '8.2.1',
      title: 'Integrated Gradients & Counterfactual Recourse Optimization',
      depth: 'mechanism',
      summary:
        'Why raw input gradients saturate, how Integrated Gradients satisfies Completeness, and how to optimize feasible counterfactual recourse.',
      terms: [
        'Integrated Gradients',
        'Gradient Saturation',
        'Counterfactual Recourse',
        'Actionability Constraint',
        'MAD Scaling',
      ],
      slides: [
        {
          id: 'ig-and-recourse-primer',
          title: 'Why Gradients Saturate & What Counterfactual Recourse Promises',
          subtitle: 'Moving from passive feature weights to actionable paths across a decision boundary',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Integrated Gradients fixes zero-gradient saturation by integrating along a baseline path; Counterfactual Recourse turns scores into actionable next steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Two Distinct Questions:</strong> A credit model denies an applicant at score{' '}
                  <MathFormula tex="0.48" /> (cutoff <MathFormula tex="0.65" />). First, an engineer
                  inspecting raw neural gradients <MathFormula tex="\nabla_x F(x)" /> sees{' '}
                  <strong>zero</strong> on key features because a ReLU or sigmoid saturated. Second,
                  the applicant doesn&apos;t just want blame scores—they ask:{' '}
                  <em>&ldquo;What is the smallest realistic change I can make to get approved?&rdquo;</em>
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Integrated Gradients (Sundararajan et al., 2017)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of evaluating <MathFormula tex="\nabla_x F(x)" /> only at{' '}
                      <MathFormula tex="x" />, IG accumulates gradients along the straight line from
                      a neutral baseline <MathFormula tex="x'" /> (e.g., black image or zero-risk
                      profile) to <MathFormula tex="x" />:
                    </p>
                    <MathFormula
                      tex="\text{IG}_i(x) = (x_i - x'_i) \int_{\alpha=0}^{1} \frac{\partial F(x' + \alpha(x - x'))}{\partial x_i}\,d\alpha"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Here <MathFormula tex="\alpha \in [0, 1]" /> interpolates from{' '}
                      <MathFormula tex="x'" /> to <MathFormula tex="x" />. By the Fundamental Theorem
                      of Calculus for path integrals,{' '}
                      <MathFormula tex="\sum_i \text{IG}_i(x) = F(x) - F(x')" /> (Completeness!).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Counterfactual Recourse (Wachter et al., 2017)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Finds the nearest actionable input <MathFormula tex="x'" /> inside the
                      feasible set <MathFormula tex="\mathcal{A}(x)" /> that crosses target{' '}
                      <MathFormula tex="y^*" />:
                    </p>
                    <MathFormula
                      tex="\min_{x' \in \mathcal{A}(x)} \; \text{loss}\big(F(x'), y^*\big) + \lambda \sum_{j=1}^M \frac{|x'_j - x_j|}{\text{MAD}_j}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <MathFormula tex="\text{MAD}_j = \text{median}(|X_j - \text{median}(X_j)|)" />{' '}
                      normalizes dollar, percentage, and year scales fairly, while{' '}
                      <MathFormula tex="\lambda > 0" /> trades off target crossing against human
                      effort.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Attribution vs. Recourse: Never Confuse the Two!</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Even if <em>Past Bankruptcy</em> caused <MathFormula tex="70\%" /> of a denial
                    (high negative SHAP/IG), it is <strong>immutable</strong> (cannot be undone).
                    Recourse must steer around immutable past facts and propose actionable levers
                    (e.g., pay down revolving utilization, add verified savings).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <strong>Gradient Saturation</strong> with a simple ReLU curve: suppose a
                feature &ldquo;Debt&rdquo; hits a threshold where <MathFormula tex="F(x)" /> flattens
                at <MathFormula tex="0.05" /> for any Debt above $50k. At $80k debt, the local
                derivative <MathFormula tex="\partial F / \partial \text{Debt} = 0" />, wrongly
                claiming Debt had zero effect! Integrated Gradients walks from the baseline (say $0
                debt) up to $80k, capturing the huge drop that occurred as Debt crossed the active
                slope around $20k–$50k.
              </p>
              <p>
                Meanwhile, <strong>Counterfactual Recourse</strong> solves the inverse problem:
                rather than explaining why <MathFormula tex="F(x) = 0.48" />, it searches for an
                achievable <MathFormula tex="x'" /> with <MathFormula tex="F(x') \ge 0.65" />.
              </p>
            </>
          ),
        },
        {
          id: 'counterfactual-recourse-geometry',
          title: 'Geometry of Valid Counterfactual Recourse',
          subtitle: 'Balancing proximity, immutability, sparsity, and manifold plausibility',
          tag: 'Visual Model',
          takeaway:
            'Unconstrained nearest-neighbor search often recommends illegal age mutations or impossible off-manifold feature states.',
          visual: <CounterfactualRecourseSvg />,
          notes: (
            <>
              <p>Walk through the geometry plot on the left and the checklist on the right:</p>
              <ol>
                <li>
                  <strong>Decision Boundary Crossing:</strong> Starting at the red denied point{' '}
                  <MathFormula tex="x" /> (<MathFormula tex="0.48" />), many points in the green
                  zone achieve <MathFormula tex="F(x') \ge 0.65" />.
                </li>
                <li>
                  <strong>Why Naive Optimization Fails (<MathFormula tex="x'_{\text{bad}}" />):</strong>{' '}
                  Without actionability constraints <MathFormula tex="\mathcal{A}(x)" />, gradient
                  descent pushes whichever feature has the steepest slope—often suggesting
                  &ldquo;increase age by 14 years&rdquo; or jumping outside the dashed teal data
                  manifold into regions where the model only extrapolates blindly.
                </li>
                <li>
                  <strong>Causal Consistency (Karimi et al., 2021):</strong> Real-world features are
                  causally coupled! Waiting 12 months to build credit tenure naturally increases
                  age by 1 year; changing one without propagating downstream causal descendants
                  produces physically inconsistent advice.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ig-and-recourse-worked-math',
          title: 'Worked Math: Midpoint Integrated Gradients & MAD Recourse Cost',
          subtitle: 'Calculating a 2-step IG Riemann sum and comparing two recourse candidates by hand',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'A 2-point Riemann midpoint sum recovers exact IG on quadratic curves, while MAD normalization ranks recourse candidates cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Part A — Integrated Gradients on Saturated Curve F(x) = 1 − (1 − x)² for x ∈ [0, 1]
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Setup: baseline x′ = 0 (F(0) = 0), input x = 1 (F(1) = 1):</span>
                    <span className="mono">
                      ∂F/∂x = 2(1 − x). At x = 1, raw gradient = 0 (saturated!).
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>2-step Midpoint Riemann IG (α = 0.25 and α = 0.75):</span>
                    <span className="mono">
                      IG = (1 − 0) · (1/2) · [2(1 − 0.25) + 2(1 − 0.75)] = 0.5 · [1.5 + 0.5] = <strong>1.00</strong>
                    </span>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">
                    Part B — MAD-Normalized Recourse Cost (Baseline Score = 0.48, Need +0.17 to Reach 0.65)
                  </div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Candidate Recourse</th>
                        <th>DTI (MAD = 10%)</th>
                        <th>Income (MAD = $20k)</th>
                        <th>Tenure (MAD = 24 mo)</th>
                        <th>Total MAD Cost</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="state-trace-row fault">
                        <td style={{ fontWeight: 600 }}>Plan A (Naive)</td>
                        <td className="mono">−5% (0.50)</td>
                        <td className="mono">+$40k (2.00)</td>
                        <td className="mono">+0 mo (0.00)</td>
                        <td className="mono" style={{ color: 'var(--warn)' }}>2.50 MAD</td>
                        <td className="mono">Hard ($40k raise!)</td>
                      </tr>
                      <tr className="state-trace-row changed">
                        <td style={{ fontWeight: 600 }}>Plan B (Actionable)</td>
                        <td className="mono">−14% (1.40)</td>
                        <td className="mono">+$10k (0.50)</td>
                        <td className="mono">+0 mo (0.00)</td>
                        <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>1.90 MAD</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Winner (Score 0.65)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Takeaway:</strong> Raw gradient at <span className="mono">x = 1</span>{' '}
                    saw <span className="mono">0</span>, whereas 2-point IG recovered the exact{' '}
                    <span className="mono">+1.00</span> Completeness attribution. For recourse, Plan
                    B reaches <span className="mono">0.48 + 0.14 + 0.03 = 0.65</span> at lower MAD
                    effort (<span className="mono">1.90 &lt; 2.50</span>).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fast Integrated Gradients converges in practice: production implementations
                typically use 20–50 Gauss-Legendre or Riemann steps along{' '}
                <MathFormula tex="\alpha \in [0, 1]" /> and check the Completeness residual{' '}
                <MathFormula tex="|\sum_i \text{IG}_i(x) - (F(x) - F(x'))|" /> as an automated unit
                test!
              </p>
              <Callout kind="pitfall" title="Baseline Sensitivity in Integrated Gradients">
                Just as SHAP depends on its background distribution, IG depends heavily on{' '}
                <MathFormula tex="x'" />: using an all-black image (<MathFormula tex="x' = 0" />)
                assigns zero credit to genuinely black pixels in an X-ray or dark-coat object! Teams
                often average IG over multiple baselines (Expected Gradients).
              </Callout>
            </>
          ),
        },
        {
          id: 'recourse-code-walkthrough',
          title: 'Actionable Recourse Optimizer in Python & Check',
          subtitle: 'Enforcing immutability masks, MAD scaling, and directional monotonicity',
          tag: 'Code & Check',
          takeaway:
            'Immutable masks zero out protected gradients, while domain clamps enforce unidirectional time and non-negative ratios.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Actionable Counterfactual Recourse Search"
                filename="recourse_optimizer.py"
                language="python"
                code={RECOURSE_PYTHON_CODE}
                steps={[
                  {
                    title: 'Early Exit at Target Threshold',
                    lines: [12, 13, 14],
                    tag: 'Stopping Rule',
                    explanation:
                      'Once the candidate counterfactual crosses the approval threshold (p >= 0.65), stop immediately so we do not over-perturb the applicant.',
                  },
                  {
                    title: 'Mask Out Immutable Features',
                    lines: [18, 19, 20, 21, 22],
                    tag: 'ECOA / Actionability',
                    explanation:
                      'Skip gradient evaluation whenever mutable_mask[j] is False (age, protected attributes, past bankruptcies) so no optimizer step can mutate them.',
                  },
                  {
                    title: 'MAD-Scaled L1 Proximity Penalty',
                    lines: [25, 26, 27],
                    tag: 'Proximity & Sparsity',
                    explanation:
                      'Subgradient of |x_cf - x| / MAD pulls unnecessary feature changes back toward zero, encouraging sparse, human-scale edits.',
                  },
                  {
                    title: 'Enforce Domain & Temporal Monotonicity',
                    lines: [28, 29, 30],
                    tag: 'Feasibility',
                    explanation:
                      'Clamp DTI within [0, 1] and restrict credit tenure to move forward (max(x_cf[2], x[2]))—nobody can turn back time.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="A denied mortgage applicant is told by an unconstrained counterfactual generator: 'Decrease your age by 6 years and increase your years at current employer by 8 years.' Which TWO recourse properties did this generator violate?"
                scenario="Model inputs include Age, EmployerTenure, DTI, and Savings."
                options={[
                  {
                    id: 'a',
                    label: 'Completeness and Dummy axioms',
                    detail: 'Pertains only to Shapley sums',
                  },
                  {
                    id: 'b',
                    label: 'Gradient Saturation and Symmetry',
                    detail: 'Pertains to ReLU derivatives',
                  },
                  {
                    id: 'c',
                    label: 'Actionability (immutability) and Causal/Temporal Consistency',
                    detail: 'Age cannot decrease and tenure cannot rise while age drops',
                  },
                  {
                    id: 'd',
                    label: 'Efficiency and Linearity',
                    detail: 'Pertains to cooperative game payout',
                  },
                ]}
                correctId="c"
                explanation="Age is immutable (violating actionability), and increasing employer tenure by 8 years while decreasing age by 6 years violates temporal/causal consistency."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that even with <code>mutable_mask</code>, real production recourse systems
                prefer integer/mixed-integer solvers (DiCE, Actionable Recourse MIP) or causal graph
                constraints when features include categorical variables or strict monotonicity rules.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'off-manifold-shap-and-rashomon-multiplicity',
      number: '8.2.2',
      title: 'Off-Manifold SHAP Attacks, Adversarial Scaffolding & Rashomon Multiplicity',
      depth: 'internals',
      summary:
        'Why marginal perturbations enable fairwashing attacks against SHAP/LIME, and how Rashomon model multiplicity breaks single-model recourse guarantees.',
      terms: [
        'Off-Manifold Perturbation',
        'Interventional vs. Observational SHAP',
        'Adversarial Scaffolding',
        'Fairwashing',
        'Rashomon Effect',
        'Predictive Multiplicity',
      ],
      slides: [
        {
          id: 'interventional-vs-observational-primer',
          title: 'The Hidden Vulnerability Inside Post-Hoc Explainers',
          subtitle: 'Why sampling features independently creates impossible humans that attackers exploit',
          tag: 'Motivation & Internals',
          fragments: 2,
          takeaway:
            'Marginal (interventional) SHAP evaluates models on impossible feature combinations, letting adversarial models hide bias from auditors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Fairwashing Threat:</strong> Suppose a malicious lender trains a
                  credit classifier that rejects applicants based on race/zip-code, yet wants to pass
                  a third-party SHAP/LIME bias audit. Slack et al. (2020) proved the lender can wrap
                  the biased model in <strong>adversarial scaffolding</strong> that passes SHAP
                  audits with flying colors!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Interventional (Marginal) vs. Observational SHAP</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Interventional (Marginal):</strong> Replaces missing features{' '}
                      <MathFormula tex="\bar{S}" /> by sampling from marginal{' '}
                      <MathFormula tex="P(X_{\bar{S}})" />, ignoring correlations with{' '}
                      <MathFormula tex="X_S" />. Clean causally for linear/independent inputs, but
                      generates impossible out-of-distribution (OOD) vectors!
                      <br />
                      <strong>Observational (Conditional):</strong> Samples from{' '}
                      <MathFormula tex="P(X_{\bar{S}} \mid X_S = x_S)" /> inside the true manifold.
                      Avoids OOD probes, though correlated proxies can share credit with sensitive
                      columns.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Rashomon Effect &amp; Multiplicity (Breiman / Black et al.)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Rashomon Set <MathFormula tex="\mathcal{R}_\epsilon" />:</strong> All
                      models whose accuracy/loss is within <MathFormula tex="\epsilon" /> (e.g.{' '}
                      <MathFormula tex="1\%" /> AUC) of the best model.
                      <br />
                      <strong>Procedural Arbitrariness:</strong> Two models in{' '}
                      <MathFormula tex="\mathcal{R}_\epsilon" /> with identical 88% AUC can assign
                      opposite SHAP signs and invalidate each other&apos;s recourse after a routine
                      weekly retrain!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Why This Matters to Regulators</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Recourse Invalidation:</strong> If an applicant spends 6 months paying
                    down $4,000 of debt following your counterfactual notice, and your model retrains
                    on a new random seed in the Rashomon set that flips the boundary locally, their
                    promised approval vanishes!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The fundamental tension between <strong>interventional</strong> and{' '}
                <strong>observational</strong> SHAP (Janzing et al., 2020; Chen et al., 2020) is one
                of the sharpest debates in explainability:
              </p>
              <ul>
                <li>
                  <strong>Interventional SHAP</strong> is &ldquo;true to the model&rdquo;: if a
                  model algebraically never reads feature <code>ZipCode</code>, its interventional
                  SHAP value is strictly 0, even if <code>ZipCode</code> correlates with{' '}
                  <code>Income</code>. The price is evaluating the model at off-manifold inputs.
                </li>
                <li>
                  <strong>Observational SHAP</strong> is &ldquo;true to the data&rdquo;: it never
                  queries impossible combinations, blocking OOD scaffolding attacks, but attributes
                  non-zero importance to correlated features even if the model ignores them directly.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'slack-scaffolding-diagram',
          title: 'How Adversarial Scaffolding Fools Off-Manifold Audits',
          subtitle: 'Routing OOD explanation probes to a decoy while discriminating on real applicants',
          tag: 'Attack Mechanics',
          takeaway:
            'Any classifier that behaves differently on synthetic marginal probes than on real joint-distribution records can fool LIME and KernelSHAP.',
          visual: <OffManifoldScaffoldingSvg />,
          notes: (
            <>
              <p>Trace the three stages in the diagram from left to right:</p>
              <ol>
                <li>
                  <strong>Stage 1 (Marginal Perturbation):</strong> When KernelSHAP or LIME masks out
                  Income while keeping Age = 22, replacing Income with a random background draw
                  like $280k creates an OOD point far off the green diagonal manifold.
                </li>
                <li>
                  <strong>Stage 2 (OOD Detector Gate):</strong> The adversary trains a lightweight
                  binary OOD classifier inside <MathFormula tex="f_{\text{adv}}" />. When{' '}
                  <code>OOD_detector(x) == True</code>, it routes to benign Branch A (using
                  CreditScore). On real applicants (<code>False</code>), it routes to Branch B
                  (discriminating on Race/Zip).
                </li>
                <li>
                  <strong>Stage 3 (Audit Failure):</strong> Because 80%+ of LIME/KernelSHAP
                  perturbation samples fall off-manifold, the auditor&apos;s report declares
                  CreditScore = 94% and Protected Proxy = 3%.
                </li>
              </ol>
              <Callout kind="production" title="Defense Checklist Against Fairwashing">
                Never rely solely on post-hoc SHAP/LIME to certify fairness. Combine{' '}
                <strong>on-manifold conditional perturbations</strong> with direct{' '}
                <strong>disaggregated subgroup outcome audits</strong> (Chapter 7 metrics) on held-out
                real applicants—because Branch B cannot hide on real test records!
              </Callout>
            </>
          ),
        },
        {
          id: 'rashomon-worked-example',
          title: 'Worked Rashomon Multiplicity Audit & Check',
          subtitle: 'Comparing two 88%-AUC models on the same applicant and stabilizing recourse',
          tag: 'Worked Audit & Check',
          fragments: 1,
          takeaway:
            'When models tie on AUC, recourse must be robust across the Rashomon set (or across temporal retraining windows).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Applicant #519 Evaluated Across Two ε-Equivalent Models (Both 88.0% Validation AUC)
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Model in Rashomon Set (ε = 0.2%)</th>
                      <th>Validation AUC</th>
                      <th>Score for #519</th>
                      <th>Top SHAP Driver</th>
                      <th>Recommended Recourse</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Seed A (XGBoost depth=4)</td>
                      <td className="mono">88.0%</td>
                      <td className="mono">0.61 (Denied)</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>DTI = −0.19</td>
                      <td className="mono">Pay down $4k debt (DTI −10%)</td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td style={{ fontWeight: 600 }}>Seed B (XGBoost depth=5)</td>
                      <td className="mono">87.9%</td>
                      <td className="mono">0.60 (Denied)</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>Savings = −0.21</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>
                        Wait! Seed B still denies #519 after −10% DTI (Score 0.63 &lt; 0.65)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="An auditor runs marginal KernelSHAP on a vendor's credit API and finds that Protected Proxy has 1% importance, yet real-world approval rates show a 22% disparate-impact gap between zip codes with identical income and credit scores. What is the most likely technical cause?"
                  scenario="Vendor API only exposes predictions; KernelSHAP uses independent column shuffling."
                  options={[
                    {
                      id: 'a',
                      label: 'Marginal KernelSHAP probed off-manifold synthetic inputs that triggered an OOD decoy branch or masked correlated proxy paths',
                      detail: 'Slack et al. adversarial scaffolding / off-manifold divergence',
                    },
                    {
                      id: 'b',
                      label: 'KernelSHAP violated the Efficiency axiom because 22% + 1% != 100%',
                      detail: 'Confuses disparate impact with SHAP sum',
                    },
                    {
                      id: 'c',
                      label: 'The vendor used TreeSHAP, which hides proxy correlations by design',
                      detail: 'Vendor API only exposed black-box predictions',
                    },
                    {
                      id: 'd',
                      label: 'The zip-code gap proves the vendor deployed Differential Privacy on predictions',
                      detail: 'DP adds calibrated noise, not systematic 22% disparity',
                    },
                  ]}
                  correctId="a"
                  explanation="Independent column sampling generates off-manifold probes. Either adversarial scaffolding detects OOD probes and routes them to a clean decoy, or the model routes discrimination through real joint-distribution interactions missed by marginal shuffling."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how teams stabilize recourse under Rashomon multiplicity in production (Upadhyay
                et al., 2021; Black et al., 2022):
              </p>
              <ul>
                <li>
                  <strong>Min-Max / Ensemble Recourse:</strong> Optimize <MathFormula tex="x'" /> so
                  that <MathFormula tex="\min_{f \in \mathcal{R}_\epsilon} f(x') \ge \tau + \gamma" />{' '}
                  (add a safety margin <MathFormula tex="\gamma" /> across an ensemble of{' '}
                  <MathFormula tex="K" /> retrain seeds).
                </li>
                <li>
                  <strong>Simpler Model Selection:</strong> Within the Rashomon set{' '}
                  <MathFormula tex="\mathcal{R}_\epsilon" />, prefer smoother, monotonic, or
                  intrinsic GAM models where boundaries do not jitter wildly across seeds.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
