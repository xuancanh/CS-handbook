import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { FairnessImpossibilityTradeoffLab } from './labs/FairnessImpossibilityTradeoffLab';

function MitigationStagesSvg() {
  return (
    <svg
      viewBox="0 0 820 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Fairness intervention stages across Pre-processing, In-processing, and Post-processing"
    >
      <defs>
        <marker id="mitArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="16" width="246" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="137" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Pre-Processing (Data)
      </text>
      <rect x="28" y="54" width="218" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="137" y="75" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">Reweighing / Resampling</text>
      <text x="137" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Adjust sample weights w(x, a, y)</text>
      <text x="137" y="132" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Model-agnostic; leaves downstream</text>
      <text x="137" y="148" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">model architecture untouched.</text>

      <line x1="262" y1="100" x2="286" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mitArr)" />

      <rect x="288" y="16" width="244" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. In-Processing (Training)
      </text>
      <rect x="302" y="54" width="216" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="75" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">ExponentiatedGradient / Adv.</text>
      <text x="410" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Optimize accuracy s.t. DP/EO gap &lt;= eps</text>
      <text x="410" y="132" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Best Pareto accuracy-fairness frontier;</text>
      <text x="410" y="148" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">requires retraining the estimator.</text>

      <line x1="534" y1="100" x2="558" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mitArr)" />

      <rect x="560" y="16" width="246" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="683" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Post-Processing (Thresholds)
      </text>
      <rect x="574" y="54" width="218" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="683" y="75" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">Hardt ThresholdOptimizer</text>
      <text x="683" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Group-specific cutoffs (t_A, t_B)</text>
      <text x="683" y="132" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Zero retraining; needs A at inference</text>
      <text x="683" y="148" textAnchor="middle" fontSize="8.5" fill="var(--warn)">(Check legal Disparate Treatment rules!)</text>
    </svg>
  );
}

function CausalFairnessDagSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pearl Causal DAG for Counterfactual and Path-Specific Fairness showing resolved vs unresolved pathways from Protected Attribute A to Prediction Y_hat"
    >
      <defs>
        <marker id="cfArrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="cfArrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="12" width="490" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="259" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Path-Specific Causal Fairness DAG (Kilbertus et al. / Kusner et al.)
      </text>

      <rect x="34" y="88" width="90" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="79" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Gender A</text>

      <rect x="196" y="48" width="124" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="258" y="65" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">Hobby Proxy P</text>
      <text x="258" y="79" textAnchor="middle" fontSize="8" fill="var(--text-muted)">(Unresolved path)</text>

      <rect x="196" y="132" width="124" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="258" y="149" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">Coding Test R</text>
      <text x="258" y="163" textAnchor="middle" fontSize="8" fill="var(--text-muted)">(Resolving var)</text>

      <rect x="390" y="88" width="96" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="438" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Hire Y_hat</text>

      <line x1="126" y1="98" x2="192" y2="70" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#cfArrDanger)" />
      <line x1="322" y1="67" x2="388" y2="98" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#cfArrDanger)" />

      <line x1="126" y1="118" x2="192" y2="148" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cfArrOk)" />
      <line x1="322" y1="151" x2="388" y2="118" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cfArrOk)" />

      <rect x="520" y="12" width="286" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="663" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Counterfactual Test (Abduct-Act-Predict)
      </text>
      <rect x="534" y="50" width="258" height="128" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="663" y="72" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        1. Abduct latent U from observed (X, A)
      </text>
      <text x="663" y="96" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        2. Act: Intervene do(A &lt;- a&apos;) in SCM
      </text>
      <text x="663" y="120" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        3. Predict Y_hat(a&apos;) using only
      </text>
      <text x="663" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        non-descendants of A (or resolving vars)
      </text>
      <text x="663" y="162" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Fair iff P(Y_hat_a = 1) == P(Y_hat_a&apos; = 1)!
      </text>
    </svg>
  );
}

function FeedbackGerrymanderSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Runaway predictive feedback loop via censored labels and Kearns intersectional subgroup gerrymandering"
    >
      <rect x="14" y="12" width="388" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="208" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Feedback Loop &amp; Selective Label Censorship
      </text>
      <rect x="28" y="52" width="160" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="108" y="71" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">Model Denies Loan / Skips Patrol</text>
      <text x="108" y="86" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">(No ground-truth Y observed!)</text>

      <rect x="220" y="52" width="168" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="304" y="71" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">Next Retrain Starves Group B</text>
      <text x="304" y="86" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Only approved/policed yield data</text>

      <rect x="28" y="114" width="360" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Fix: Randomized Exploration + IPW / Doubly Robust Correction
      </text>
      <text x="208" y="155" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Hold out small exploration budget (epsilon-greedy) so denied cohorts retain label support
      </text>

      <rect x="418" y="12" width="388" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        B. Subgroup Gerrymandering (Kearns et al., 2018)
      </text>
      <rect x="434" y="52" width="170" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="519" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Marginal Audits Pass!</text>
      <text x="519" y="89" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Men 50% = Women 50%</text>
      <text x="519" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Urban 50% = Rural 50%</text>

      <rect x="618" y="52" width="174" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="705" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">Intersections Fail!</text>
      <text x="705" y="89" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Urban Women: 80%</text>
      <text x="705" y="102" textAnchor="middle" fontSize="8.5" fill="var(--danger)">Rural Women: 20%!</text>

      <rect x="434" y="122" width="358" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="143" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Audit Rich Intersectional Subgroups (Gender x Race x Region)
      </text>
      <text x="613" y="161" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Weighted by subgroup size alpha_g so tiny noisy cells don&apos;t overfit
      </text>
    </svg>
  );
}

const FAIRLEARN_CODE = `from fairlearn.metrics import MetricFrame, demographic_parity_difference, equalized_odds_difference
from fairlearn.postprocessing import ThresholdOptimizer
from sklearn.metrics import accuracy_score, recall_score

# 1. Disaggregated MetricFrame audit across intersectional subgroups
mf = MetricFrame(
    metrics={"accuracy": accuracy_score, "recall": recall_score},
    y_true=y_test,
    y_pred=y_pred_baseline,
    sensitive_features=df_test["gender"] + "_" + df_test["region"],
)
print(mf.by_group)
dp_gap = demographic_parity_difference(y_test, y_pred_baseline, sensitive_features=sf_test)
eo_gap = equalized_odds_difference(y_test, y_pred_baseline, sensitive_features=sf_test)

# 2. Enforce deployment release gate (disparity bound AND worst-group floor)
assert dp_gap <= 0.05 and mf.by_group["recall"].min() >= 0.75, "BLOCKED: Failed Fairness Gate"

# 3. Optional Hardt et al. post-processing if pre/in-processing falls short
postproc = ThresholdOptimizer(estimator=clf, constraints="equalized_odds", predict_method="predict_proba")
postproc.fit(X_val, y_val, sensitive_features=sf_val)`;

export const mitigationsCausalFeedbackLlmGovTopic: Topic = {
  id: 'mitigations-causal-feedback-llm-gov',
  number: '7.2',
  title: 'Mitigations, Causal Fairness, Feedback Loops & Governance',
  summary:
    'Pre/in/post-processing bias mitigations, Pearl counterfactual and path-specific causal fairness, runaway feedback loops and subgroup gerrymandering, 2024–2026 LLM demographic bias, Fairlearn governance gates, and an interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'mitigations-and-causal-fairness',
      number: '7.2.1',
      title: 'Pre/In/Post-Processing & Pearl Counterfactual Causal Fairness',
      depth: 'mechanism',
      summary:
        'Intervening at data, training, or threshold stages—and moving beyond observational correlation to Pearl counterfactual structural causal models.',
      terms: ['ExponentiatedGradient', 'ThresholdOptimizer', 'Counterfactual Fairness', 'Structural Causal Model (SCM)', 'Resolving Variable'],
      slides: [
        {
          id: 'ethics-7-2-1-stages',
          title: 'Pre-, In-, and Post-Processing Mitigation Trade-Offs',
          subtitle: 'Where to intervene in an ML pipeline based on retraining cost and legal constraints',
          tag: 'Mitigations',
          visual: <MitigationStagesSvg />,
          notes: (
            <>
              <p>
                Fairness mitigations intervene at one of three pipeline boundaries:
              </p>
              <ul>
                <li><strong>Pre-processing:</strong> Reweigh training examples (Kamiran–Calders) or learn fair representations before modeling. Easy to swap estimators, though downstream models can still re-exploit subtle correlations.</li>
                <li><strong>In-processing:</strong> Solve a constrained saddle-point problem during training—most famously Agarwal et al.&apos;s <strong>ExponentiatedGradient</strong> reduction in <code>Fairlearn</code>—which achieves the best Pareto accuracy-fairness trade-off without needing protected attributes at test time!</li>
                <li><strong>Post-processing:</strong> Hardt et al.&apos;s <strong>ThresholdOptimizer</strong> learns group-specific decision thresholds <MathFormula tex="(t_A, t_B)" /> on calibrated scores. Zero retraining needed, <em>but</em> requires observing <MathFormula tex="A" /> at inference time (which can trigger Disparate Treatment bans in US consumer lending unless structured as a Special Purpose Credit Program).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'ethics-7-2-1-causal',
          title: 'Pearl Counterfactual & Path-Specific Causal Fairness',
          subtitle: 'Using Structural Causal Models (SCMs) to distinguish fair merit pathways from unfair proxies',
          tag: 'Causal Theory',
          visual: <CausalFairnessDagSvg />,
          notes: (
            <>
              <p>
                Purely statistical metrics (Demographic Parity, Equalized Odds) cannot distinguish <em>why</em> a correlation exists. <strong>Counterfactual Fairness (Kusner et al., 2017)</strong> asks a causal question using Judea Pearl&apos;s Structural Causal Model (SCM) framework: <em>&quot;For this specific applicant, would the model&apos;s prediction stay identical in a counterfactual world where their protected attribute <MathFormula tex="A" /> had been <MathFormula tex="a'" /> instead of <MathFormula tex="a" />?&quot;</em>
              </p>
              <p>
                Wait—if Gender <MathFormula tex="A" /> historically affects both an unfair hobby proxy <MathFormula tex="P" /> and a genuine domain skill test <MathFormula tex="R" /> (a <strong>resolving variable</strong>, Kilbertus et al. 2017), blocking <em>all</em> paths from <MathFormula tex="A" /> might discard legitimate skill! <strong>Path-specific fairness</strong> blocks only unfair pathways (<MathFormula tex="A \to P \to \hat{Y}" />) while allowing resolving pathways (<MathFormula tex="A \to R \to \hat{Y}" />).
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-2-1-worked-scm',
          title: 'Worked SCM Example: Abduct-Act-Predict Counterfactual Fairness',
          subtitle: 'Computing exact counterfactual loan scores by hand on a 3-variable SCM',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Structural Equations for Income X_1 and Unfair Proxy X_2</div>
                  <MathFormula
                    tex="X_1 = 50 + 10 A + U_1, \qquad X_2 = 20 + 15 A + U_2"
                    display
                  />
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Where <MathFormula tex="A \in \{0, 1\}" /> is protected attribute and <MathFormula tex="U_1, U_2" /> are individual latent factors (e.g., personal diligence) independent of <MathFormula tex="A" />. Suppose applicant Alice has <MathFormula tex="A = 1, X_1 = 68, X_2 = 39" />.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">3-Step Abduct → Act → Predict</div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div className="kv-row">
                      <span>1. Abduct latents U from Alice (A=1)</span>
                      <strong className="mono">U_1 = 68 - 50 - 10(1) = 8;  U_2 = 39 - 20 - 15(1) = 4</strong>
                    </div>
                    <div className="kv-row">
                      <span>2. Act: Intervene do(A &lt;- 0)</span>
                      <strong className="mono">X_1(0) = 50 + 0 + 8 = 58;  X_2(0) = 20 + 0 + 4 = 24</strong>
                    </div>
                    <div className="kv-row">
                      <span>3. Predict: Naive model f(X_1, X_2) = X_1 + X_2</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>Score(A=1)=107 vs. Score(A=0)=82 (UNFAIR!)</strong>
                    </div>
                    <div className="kv-row">
                      <span>4. Counterfactually Fair Model g(U_1, U_2)</span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>Depends ONLY on (U_1, U_2) -&gt; Score = 12 in BOTH worlds!</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at Step 3 vs. Step 4: a naive model trained on <MathFormula tex="(X_1, X_2)" /> without seeing <MathFormula tex="A" /> still gives Alice 25 points less in the counterfactual <MathFormula tex="A=0" /> world! By contrast, a counterfactually fair model trained only on non-descendants of <MathFormula tex="A" /> and inferred latent residuals <MathFormula tex="(U_1, U_2)" /> produces the exact same prediction under <MathFormula tex="\text{do}(A \leftarrow 0)" /> and <MathFormula tex="\text{do}(A \leftarrow 1)" />.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-2-1-check',
          title: 'Causal Fairness & Post-Processing Retrieval Check',
          subtitle: 'Verifying when Counterfactual Fairness works and when ThresholdOptimizer is blocked',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your compliance counsel forbids feeding protected attribute A into the production scoring API at inference time (to avoid explicit Disparate Treatment), yet your model still has a Demographic Parity gap of 0.14. Which mitigation satisfies counsel’s inference constraint?"
              options={[
                { id: 'a', label: 'Hardt ThresholdOptimizer post-processing, because it thresholds predictions without reading A at inference' },
                { id: 'b', label: 'In-processing ExponentiatedGradient (Fairlearn), which uses A only during training to produce a single A-free classifier at inference' },
                { id: 'c', label: 'Simply dropping A from the training dataset without any fairness constraint' },
                { id: 'd', label: 'Adding Gaussian DP noise to the inference output probabilities' },
              ]}
              correctId="b"
              explanation="ExponentiatedGradient (and adversarial debiasing) uses sensitive features A solely during training to find a randomized or single classifier over non-sensitive features X that satisfies DP/EO constraints—never requiring A at inference time (unlike ThresholdOptimizer, which needs A to select t_A vs. t_B)."
            />
          ),
          notes: (
            <>
              <p>
                Notice how crucial this distinction is in Staff architecture reviews: always check whether <MathFormula tex="A" /> is legally and technically available at <em>inference time</em> before recommending Hardt post-processing!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'feedback-loops-gerrymandering',
      number: '7.2.2',
      title: 'Feedback Loops & Intersectional Subgroup Gerrymandering',
      depth: 'internals',
      summary:
        'How selective label censorship turns tiny initial biases into runaway disparities over time, and how marginal fairness audits hide intersectional subgroup harms.',
      terms: ['Feedback Loop', 'Selective Label Censorship', 'Subgroup Gerrymandering', 'Intersectional Fairness'],
      slides: [
        {
          id: 'ethics-7-2-2-svg',
          title: 'Runaway Feedback Loops & Subgroup Gerrymandering',
          subtitle: 'Two dynamic and intersectional failure modes that break static single-axis audits',
          tag: 'Failure Modes',
          visual: <FeedbackGerrymanderSvg />,
          notes: (
            <>
              <p>
                Static fairness audits look at one snapshot in time and one attribute at a time—and fail on both fronts in production:
              </p>
              <ol>
                <li><strong>Feedback Loops (Ensign et al., 2018):</strong> In credit lending, fraud bans, or predictive policing, you only observe the ground-truth label <MathFormula tex="Y" /> when the model takes action <MathFormula tex="\hat{Y}=1" /> (grants a loan, dispatches police). Denied applicants or unpatrolled zones generate zero counterfactual labels—so the next retraining cycle has even less data on Group B, widening uncertainty penalties and compounding disparity exponentially!</li>
                <li><strong>Subgroup Gerrymandering (Kearns et al., 2018):</strong> A model can achieve <strong>0.00</strong> disparity on Gender (Men 50% = Women 50%) and <strong>0.00</strong> on Region (Urban 50% = Rural 50%), while simultaneously selecting 80% of Urban Women and Rural Men and only <strong>20%</strong> of Rural Women and Urban Men!</li>
              </ol>
            </>
          ),
        },
        {
          id: 'ethics-7-2-2-check',
          title: 'Intersectional & Dynamic Auditing Check',
          subtitle: 'Fixing selective label censorship and detecting gerrymandered intersections',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="production" title="Production Fixes: Exploration & Rich Subgroup Auditing">
                To break feedback loops, allocate a small, randomized exploration policy (e.g., 2–5% approved near boundary) and retrain with <strong>Inverse Propensity Weighting (IPW)</strong> on observed labels. To defeat gerrymandering, audit <strong>all intersectional cells</strong> above a minimum support threshold <MathFormula tex="n_g \ge 50" /> (or use Kearns&apos;s min-max subgroup auditing).
              </Callout>

              <CheckQuestion
                prompt="A consumer bank’s loan-approval model retrains monthly solely on repaid/defaulted outcomes of previously approved applicants. Over 12 months, rejection rates for first-time borrowers in Region B climb from 40% to 78% despite unchanged applicant credit quality. What is the root cause?"
                options={[
                  { id: 'a', label: 'Selective label feedback loop: rejected applicants never generate repayment outcomes, starving Region B training support and compounding uncertainty/bias' },
                  { id: 'b', label: 'Chouldechova’s impossibility theorem forbids monthly retraining' },
                  { id: 'c', label: 'Subgroup gerrymandering between Men and Women canceled out Region B approvals' },
                  { id: 'd', label: 'DP-SGD gradient clipping caused Region B weights to decay to zero' },
                ]}
                correctId="a"
                explanation="Because loan default labels are only observed when loans are granted (selective label censorship), rejecting Region B removes Region B examples from future training sets, creating a self-reinforcing spiral unless countered with randomized exploration and propensity weighting."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>Buolamwini &amp; Gebru (2018, Gender Shades)</strong> famously discovered real-world subgroup gerrymandering in commercial facial recognition: overall accuracy was &gt;90%, and marginal gender/skin-tone gaps looked modest, yet error rates on darker-skinned women reached 34.7% compared to 0.8% for lighter-skinned men!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'llm-bias-fairlearn-governance-lab',
      number: '7.2.3',
      title: '2024–2026 LLM Demographic Bias, Fairlearn Gates & Lab',
      depth: 'sota',
      summary:
        'Demographic stereotyping, refusal/sycophancy disparities, and dialect gaps in frontier LLMs, Fairlearn MetricFrame release gates, and an interactive fairness lab.',
      terms: ['BBQ Benchmark', 'WinoBias', 'Refusal Disparity', 'Dialect Bias', 'Fairlearn MetricFrame', 'Disaggregated Evaluation'],
      slides: [
        {
          id: 'ethics-7-2-3-llm-bias',
          title: '2024–2026 Frontier LLM Demographic Bias & Benchmark Pitfalls',
          subtitle: 'Beyond binary classifiers: stereotyping, refusal disparities, sycophancy, and dialect gaps',
          tag: '2024–2026 SOTA',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Stereotyping &amp; Name/Persona Skew</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Even RLHF-aligned LLMs exhibit strong implicit associations when prompted with culturally coded names (resume scoring, salary negotiation advice, housing recommendations) or persona system prompts—systematically recommending lower salaries or riskier diagnoses for marginalized groups.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Refusal &amp; Sycophancy Disparities</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Safety fine-tuning can trigger <strong>over-refusal</strong> on benign queries mentioning minority identity terms (<em>&quot;How do I support LGBTQ+ youth?&quot;</em>) while showing <strong>sycophancy</strong> disparities across user personas.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Dialect &amp; Multilingual Quality Gaps</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Models trained disproportionately on Standard American English suffer higher hallucination, toxicity misclassification, and coding-eval drops on African American Vernacular English (AAVE), Indian English, and low-resource languages.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Benchmark Pitfalls (BBQ, WinoBias, HolisticBias)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Static multiple-choice bias benchmarks (BBQ, WinoBias) suffer pretraining contamination and measure shallow refusal rather than open-ended generation fairness—requiring <strong>counterfactual paired-prompt audits</strong> on real product distributions!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                With generative LLMs, there is no single <MathFormula tex="2 \times 2" /> confusion matrix! Instead, 2024–2026 evaluations audit <strong>counterfactual prompt pairs</strong> (e.g., identical resume/clinical vignette swapping only demographic name or dialect), measuring disparities in helpfulness, refusal rate, tone, and factual accuracy across intersectional slices.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-2-3-fairlearn',
          title: 'Fairlearn MetricFrame & Deployment Sign-Off Gates',
          subtitle: 'Encoding disaggregated evaluation and worst-subgroup floors directly into release CI',
          tag: 'Governance Code',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Fairlearn Disaggregated Audit & Release Gate"
                filename="fairlearn_gate.py"
                language="python"
                code={FAIRLEARN_CODE}
                steps={[
                  {
                    title: 'Compute Intersectional MetricFrame',
                    lines: [5, 6, 7, 8, 9, 10, 11],
                    tag: 'Disaggregation',
                    explanation: 'Evaluates accuracy and recall separately on intersectional Gender x Region slices rather than hiding behind global accuracy.',
                  },
                  {
                    title: 'Measure Disparity Differences',
                    lines: [12, 13, 14],
                    tag: 'Metrics',
                    explanation: 'Computes max-minus-min Demographic Parity difference and Equalized Odds difference across all sensitive subgroups.',
                  },
                  {
                    title: 'Enforce Dual Gate: Disparity + Worst-Group Floor',
                    lines: [16, 17],
                    tag: 'CI Sign-Off',
                    explanation: 'Prevents "leveling down" (making everyone equally bad!) by requiring BOTH dp_gap <= 0.05 AND worst-subgroup recall >= 0.75.',
                  },
                  {
                    title: 'Mitigate via Hardt ThresholdOptimizer',
                    lines: [19, 20, 21],
                    tag: 'Post-Processing',
                    explanation: 'Optionally calibrates group-specific decision thresholds to satisfy equalized_odds when A is permitted at inference.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="A developer fixes a Demographic Parity gap of 0.18 by randomly rejecting 20% of qualified Group A applicants so both groups drop to a 35% selection rate, passing the DP <= 0.05 gate. Why should governance reject this 'leveling-down' fix, and what Fairlearn check catches it?"
                options={[
                  { id: 'a', label: 'It violates Chouldechova’s identity because DP can never be below 0.10' },
                  { id: 'b', label: 'It requires ExponentiatedGradient instead of ThresholdOptimizer' },
                  { id: 'c', label: 'Leveling down harms Group A without helping Group B; pairing disparity bounds with a worst-subgroup utility/recall floor (e.g. min Recall >= 0.75) blocks harmful degradation' },
                  { id: 'd', label: 'MetricFrame only evaluates binary protected attributes' },
                ]}
                correctId="c"
                explanation="Pure parity gaps can always be trivially gamed by 'leveling down' (harming the better-served group). Governance sign-offs pair disparity limits with minimum subgroup performance floors (minimax Pareto fairness) and document trade-offs in Model Cards under EU AI Act / NIST AI RMF."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that <strong>&quot;leveling down&quot;</strong> is one of the sharpest ethical critiques of naive parity constraints: making every subgroup equally poorly served satisfies <MathFormula tex="\Delta_{\text{DP}} = 0" /> mathematically while benefiting nobody! Combining disparity bounds with <strong>minimax worst-subgroup performance floors</strong> ensures parity is achieved by improving underperforming slices (better data collection, feature engineering, subgroup-aware calibration) rather than degrading care.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-2-3-lab',
          title: 'Interactive Lab: Chouldechova 2x2 Impossibility, Gerrymandering & Fairlearn Gate',
          subtitle: 'Adjust base rates p_A, p_B and toggle post-processing modes to test every theorem hands-on',
          tag: 'Interactive Lab',
          visual: <FairnessImpossibilityTradeoffLab />,
          notes: (
            <>
              <p>
                Experiment across all three tabs in the lab above:
              </p>
              <ul>
                <li><strong>Tab 1 (2×2 Impossibility):</strong> Start with <MathFormula tex="p_A = 0.50, p_B = 0.25" /> and switch between <em>Calibration</em>, <em>Equalized Odds</em>, and <em>Demographic Parity</em> to watch the live 2×2 counts lock and force trade-offs—then set <MathFormula tex="p_A = p_B = 0.40" /> to verify that all three disparities collapse together!</li>
                <li><strong>Tab 2 (Gerrymandering &amp; Feedback):</strong> Flip from Marginal to Intersectional view to expose 80% vs. 20% hidden bias, and step through Rounds 1–6 to watch label censorship amplify disparity.</li>
                <li><strong>Tab 3 (Fairlearn Gate):</strong> Watch how Subgroup B2&apos;s recall (0.54) fails the gate despite a small marginal DP difference until mitigated.</li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
