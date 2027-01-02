import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { UpliftQiniPolicyLab } from './labs/UpliftQiniPolicyLab';

function QiniCurveSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Qini and Cumulative Uplift Curve showing Oracle envelope, Model curve rising above random baseline, and Sleeping Dog dip at tail"
    >
      {/* Left: Qini Curve */}
      <rect x="14" y="10" width="446" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Cumulative Gain / Qini Curve (Top k% Targeted)
      </text>
      <text x="30" y="45" fontSize="9" fill="var(--text-muted)">
        G(k) = R_T(k) − R_C(k) · (N_T(k) / N_C(k)) | Qini Coefficient = Area above Random
      </text>

      <line x1="48" y1="164" x2="436" y2="164" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="48" y1="56" x2="48" y2="164" stroke="var(--border-strong)" strokeWidth="1.3" />

      {/* Random diagonal from (48,164) to (420,104) */}
      <line x1="48" y1="164" x2="420" y2="104" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="5 4" />
      <text x="275" y="142" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Random Baseline</text>

      {/* Oracle envelope */}
      <path d="M 48 164 L 185 68 L 325 68 L 420 104" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="192" y="63" fontSize="8.6" fontWeight="700" fill="var(--teal)">Oracle (if Sleeping Dogs exist)</text>

      {/* Model Qini curve */}
      <path
        d="M 48 164 Q 130 94 215 80 Q 305 74 345 80 Q 385 88 420 104"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.6"
      />
      <text x="256" y="96" fontSize="9.2" fontWeight="700" fill="var(--ok)">Uplift Model</text>

      {/* Sleeping dog downward tail */}
      <circle cx="345" cy="80" r="4" fill="var(--danger)" />
      <text x="348" y="72" fontSize="8.2" fontWeight="700" fill="var(--danger)">Cutoff before Sleeping Dogs!</text>

      <text x="48" y="179" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>
      <text x="234" y="179" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">50% Population Targeted</text>
      <text x="420" y="179" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">100%</text>

      {/* Right: Decile Uplift Bar Chart */}
      <rect x="476" y="10" width="330" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="492" y="31" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Uplift-by-Decile Calibration Check
      </text>
      <text x="492" y="45" fontSize="9" fill="var(--text-muted)">
        Observed RCT lift inside each predicted τ̂(x) decile
      </text>
      <line x1="498" y1="130" x2="788" y2="130" stroke="var(--border-strong)" strokeWidth="1.3" />
      {[
        { d: 'D1', h: 66, pos: true },
        { d: 'D2', h: 52, pos: true },
        { d: 'D3', h: 38, pos: true },
        { d: 'D4', h: 24, pos: true },
        { d: 'D5', h: 14, pos: true },
        { d: 'D6', h: 6, pos: true },
        { d: 'D7', h: 2, pos: true },
        { d: 'D8', h: 4, pos: false },
        { d: 'D9', h: 14, pos: false },
        { d: 'D10', h: 26, pos: false },
      ].map((b, i) => (
        <g key={b.d}>
          <rect
            x={504 + i * 28}
            y={b.pos ? 130 - b.h : 130}
            width="20"
            height={b.h}
            rx="2"
            fill={b.pos ? 'var(--ok-soft)' : 'var(--danger-soft)'}
            stroke={b.pos ? 'var(--ok)' : 'var(--danger)'}
            strokeWidth="1.4"
          />
          <text x={514 + i * 28} y="174" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.d}
          </text>
        </g>
      ))}
      <text x="643" y="190" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--text-secondary)">
        Monotonic descending bars = well-calibrated CATE ranking!
      </text>
    </svg>
  );
}

function PolicyPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Policy optimization pipeline from cross-fitted AIPW scores to Policytree or knapsack ROI ranking"
    >
      <defs>
        <marker id="polArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      <rect x="14" y="34" width="184" height="116" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="106" y="58" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">1. Cross-Fitted AIPW</text>
      <text x="106" y="76" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">Γ̂ᵢ = μ̂₁ − μ̂₀ + residual</text>
      <text x="106" y="96" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Doubly robust score for</text>
      <text x="106" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">reward Y and cost C</text>
      <text x="106" y="128" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">Unbiased policy gradient</text>

      <line x1="200" y1="92" x2="228" y2="92" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#polArr)" />

      <rect x="231" y="20" width="276" height="66" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="369" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">2A. Unconstrained Threshold Rule</text>
      <text x="369" y="59" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Treat iff V·τ̂(x) − cost(x) &gt; 0
      </text>
      <text x="369" y="75" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Or Policytree depth-2 rules for interpretability
      </text>

      <rect x="231" y="98" width="276" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="369" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">2B. Budget-Constrained Knapsack</text>
      <text x="369" y="137" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Rank by ROI: τ̂_reward(x) / τ̂_cost(x) &gt; λ
      </text>
      <text x="369" y="153" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Dual shadow price λ enforces global spend cap B
      </text>

      <line x1="510" y1="54" x2="544" y2="82" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#polArr)" />
      <line x1="510" y1="130" x2="544" y2="102" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#polArr)" />

      <rect x="548" y="34" width="258" height="116" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="677" y="58" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">3. Offline Policy Evaluation</text>
      <text x="677" y="77" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">V̂(π) = (1/n) ∑ π(Xᵢ) · Γ̂ᵢ</text>
      <text x="677" y="97" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Verify V̂(π) &gt; V̂(treat-none)</text>
      <text x="677" y="113" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">and V̂(π) &gt; V̂(treat-all)</text>
      <text x="677" y="131" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">Validates ROI before live launch!</text>
    </svg>
  );
}

const POLICY_CODE = `import numpy as np
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.model_selection import KFold

def r_learner_and_policy(X, T, Y, cost_per_user=5.0, value_per_conv=40.0):
    kf = KFold(n_splits=5, shuffle=True, random_state=42)
    m_hat, e_hat = np.zeros_like(Y, dtype=float), np.zeros_like(Y, dtype=float)
    for tr, va in kf.split(X):
        m_hat[va] = GradientBoostingRegressor().fit(X[tr], Y[tr]).predict(X[va])
        e_hat[va] = np.clip(GradientBoostingRegressor().fit(X[tr], T[tr]).predict(X[va]), 0.02, 0.98)

    y_res, t_res = Y - m_hat, T - e_hat
    pseudo_target = y_res / np.where(np.abs(t_res) > 1e-4, t_res, 1e-4)
    sample_w = t_res ** 2
    tau_model = GradientBoostingRegressor(max_depth=3).fit(X, pseudo_target, sample_weight=sample_w)
    tau_hat = tau_model.predict(X)

    # Optimal unconstrained net-profit policy: target iff V * tau_hat > cost
    treat_mask = (value_per_conv * tau_hat) > cost_per_user
    return tau_hat, treat_mask`;

export const upliftEvaluationAndPoliciesTopic: Topic = {
  id: 'ds-07-uplift-eval-policies',
  number: '7.2',
  title: 'Evaluating Uplift Models (Qini/AUUC) & Policy Optimization',
  summary:
    'Evaluating heterogeneous treatment rankings without counterfactual labels via Qini curves, AUUC, Uplift-by-Decile calibration, Chernozhukov BLP & RATE tests, budget-constrained knapsack/ROI policies, Policytree, and UpliftQiniPolicyLab.',
  status: 'ready',
  sections: [
    {
      id: 'ds-07-qini-auuc-eval',
      number: '7.2.1',
      title: 'Evaluating Uplift Models: Qini Curves, AUUC & Calibration Tests',
      depth: 'mechanism',
      summary:
        'Why standard accuracy and ROC-AUC cannot validate CATE models—and how Qini curves, AUUC, Uplift-by-Decile plots, and RATE / BLP tests score uplift models on held-out randomized data.',
      prerequisites: ['Section 7.1.1 (CATE)', 'Section 7.1.2 (Meta-Learners)'],
      terms: [
        'Cumulative Uplift & Qini Curve',
        'AUUC (Area Under the Uplift Curve)',
        'Qini Coefficient',
        'Transformed Outcome Loss',
        'BLP & RATE (Rank-Weighted ATE)',
      ],
      slides: [
        {
          id: 'ds-07-qini-primer',
          title: 'Evaluating a Model When Ground Truth Is Missing: Qini Vocabulary',
          subtitle:
            'How held-out randomized control trials let us measure ranking quality across groups even without individual labels',
          tag: 'Mechanism · Primer',
          fragments: 2,
          takeaway:
            'Because individual τᵢ is unobservable, uplift evaluation ranks a held-out RCT test set by τ̂(x) and compares realized Treated vs. Control lifts across cumulative prefixes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: How Do You Pick Between X-Learner and Causal Forest?</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  You trained an X-Learner and a Causal Forest on a 50/50 RCT. On a held-out test split, you cannot compute
                  RMSE <MathFormula tex="\sum (\tau_i - \hat{\tau}_i)^2" /> because <MathFormula tex="\tau_i" /> is missing!
                  How do you rigorously prove which model ranks Persuadables higher and is safe to deploy?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Ranking &amp; Curve Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Qini Curve <MathFormula tex="G(k)" />:</strong> Sort held-out RCT users descending by{' '}
                        <MathFormula tex="\hat{\tau}(X_i)" />. At top <MathFormula tex="k" /> users, compute cumulative
                        incremental conversions:{' '}
                        <MathFormula tex="G(k) = R_T(k) - R_C(k)\frac{N_T(k)}{N_C(k)}" />.
                      </li>
                      <li>
                        <strong>AUUC:</strong> Area under the cumulative uplift curve from <MathFormula tex="0\% \to 100\%" />.
                      </li>
                      <li>
                        <strong>Qini Coefficient:</strong> Area between your model’s Qini curve and the straight-line Random
                        diagonal (normalized by theoretical Oracle or total area).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Statistical Calibration Tests
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Uplift-by-Decile Plot:</strong> Checks monotonicity of observed{' '}
                        <MathFormula tex="\bar{Y}_T - \bar{Y}_C" /> across predicted <MathFormula tex="\hat{\tau}" /> deciles.
                      </li>
                      <li>
                        <strong>BLP Test (Chernozhukov et al.):</strong> Regresses residualized outcome on{' '}
                        <MathFormula tex="\hat{\tau}(x) - \bar{\tau}" />; slope <MathFormula tex="\beta_2 \approx 1" />{' '}
                        (<MathFormula tex="p < 0.05" />) proves genuine heterogeneity!
                      </li>
                      <li>
                        <strong>RATE (Yadlowsky et al. 2025):</strong> Rank-Weighted ATE giving valid confidence intervals &amp;
                        p-values for Qini/TOC prioritization rules!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why the scaling factor <MathFormula tex="N_T(k) / N_C(k)" /> inside <MathFormula tex="G(k)" /> is
                essential: even if the held-out RCT is 50/50 overall, inside the top 10% slice of <MathFormula tex="\hat{\tau}" />,
                random chance might yield 512 Treated and 488 Control users. Scaling Control’s conversions{' '}
                <MathFormula tex="R_C(k)" /> by <MathFormula tex="N_T(k)/N_C(k)" /> compares apples to apples!
              </p>
            </>
          ),
          terms: [
            'Cumulative Uplift & Qini Curve',
            'AUUC (Area Under the Uplift Curve)',
            'Qini Coefficient',
            'BLP & RATE (Rank-Weighted ATE)',
          ],
        },
        {
          id: 'ds-07-qini-svg',
          title: 'Visualizing Qini Curves, Oracle Envelopes & Decile Calibration',
          subtitle:
            'Reading the upward bow of Persuadables, the Sleeping-Dog drop at the right tail, and decile calibration bars',
          tag: 'Mechanism · Visual',
          takeaway:
            'A strong uplift model bows sharply above the random diagonal early, peaks before Sleeping Dogs begin, and displays monotonic decile lift bars.',
          visual: <QiniCurveSvg />,
          notes: (
            <>
              <p>
                Look at two visual cues in Panel A and Panel B:
              </p>
              <ul>
                <li>
                  <strong>Peak above 100% endpoint (Panel A):</strong> Unlike standard ROC curves (which end at (1,1)), a Qini
                  curve can climb <em>above</em> its 100% endpoint and then dip downward on the right! Whenever the curve slopes
                  downward, those right-tail deciles (D8–D10 in Panel B) are <strong>Sleeping Dogs</strong> with negative
                  treatment effect!
                </li>
                <li>
                  <strong>Non-monotonic deciles (Panel B):</strong> If Decile 1 has lower actual lift than Decile 4 on held-out
                  data, your meta-learner is overfitting baseline noise—switch to cross-fitted R-Learner or tune regularization.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ds-07-qini-worked-math',
          title: 'Hand Calculation: Qini Curve & Transformed Outcome Loss',
          subtitle:
            'Computing G(k) across 4 ranked quartiles by hand and checking Transformed Outcome unbiasedness',
          tag: 'Mechanism · Worked Math',
          fragments: 2,
          takeaway:
            'Transformed Outcome Y* = Y·(T − e)/(e(1−e)) satisfies E[Y* | X] = τ(X), letting any regression metric score CATE—though with higher variance than AIPW scores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">A. 4-Quartile Qini Hand Calculation (100 T, 100 C)</div>
                    <table className="state-trace-table" style={{ fontSize: '0.77rem' }}>
                      <thead>
                        <tr>
                          <th>Top %</th>
                          <th><MathFormula tex="N_T, N_C" /></th>
                          <th>Cum <MathFormula tex="R_T, R_C" /></th>
                          <th><MathFormula tex="G(k) = R_T - R_C \frac{N_T}{N_C}" /></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>25%</td>
                          <td>25, 25</td>
                          <td>15, 5</td>
                          <td><MathFormula tex="15 - 5(1) = \mathbf{+10.0}" /></td>
                        </tr>
                        <tr>
                          <td>50%</td>
                          <td>50, 50</td>
                          <td>25, 11</td>
                          <td><MathFormula tex="25 - 11(1) = \mathbf{+14.0}" /></td>
                        </tr>
                        <tr>
                          <td>75%</td>
                          <td>75, 75</td>
                          <td>30, 16</td>
                          <td><MathFormula tex="30 - 16(1) = \mathbf{+14.0}" /></td>
                        </tr>
                        <tr>
                          <td>100%</td>
                          <td>100, 100</td>
                          <td>34, 22</td>
                          <td><MathFormula tex="34 - 22(1) = \mathbf{+12.0}" /> (Sleeping dogs!)</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Random baseline at (25%, 50%, 75%, 100%) = (+3, +6, +9, +12). Model exceeds random at every intermediate
                      step (+7, +8, +5 above diagonal)!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      B. Transformed Outcome <MathFormula tex="Y^*" /> (Athey &amp; Imbens 2016)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      For a 50/50 RCT (<MathFormula tex="e = 0.5" />):<br />
                      <MathFormula tex="Y_i^* = Y_i \cdot \frac{T_i - e(X_i)}{e(X_i)(1 - e(X_i))} = \begin{cases} +2Y_i & \text{if } T_i = 1 \\ -2Y_i & \text{if } T_i = 0 \end{cases}" display />
                      Check expectation: <MathFormula tex="\mathbb{E}[Y^* \mid X] = 0.5(2\mu_1) + 0.5(-2\mu_0) = \mu_1(X) - \mu_0(X) = \tau(X)" />!<br />
                      Tip: Using cross-fitted <strong>AIPW scores <MathFormula tex="\hat{\Gamma}_i" /></strong> instead of raw{' '}
                      <MathFormula tex="Y_i^*" /> preserves the exact same unbiasedness with dramatically lower variance!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the 4-quartile table shows why stopping at 50% beats shipping to 100%: total incremental
                conversions peak at <strong>+14.0</strong> at 50% targeting and drop to <strong>+12.0</strong> by 100%!
              </p>
            </>
          ),
          terms: ['Transformed Outcome Loss'],
        },
        {
          id: 'ds-07-qini-check',
          title: 'Avoiding Uplift Evaluation Traps & Retrieval Check',
          subtitle:
            'Why observational data requires IPW/AIPW Qini weighting and verifying heterogeneity significance before deploying',
          tag: 'Mechanism · Check',
          takeaway:
            'Never compute unweighted Qini curves on confounded observational data; always evaluate on a held-out RCT split or use AIPW-weighted Qini / RATE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Callout kind="pitfall" title="Unweighted Qini on Observational Data Is Confounded">
                The standard formula <MathFormula tex="R_T(k) - R_C(k)\frac{N_T(k)}{N_C(k)}" /> assumes{' '}
                <MathFormula tex="T \perp (Y(1), Y(0))" /> inside each slice! If you run it on non-randomized logs where treated
                users were richer, Qini rewards models that predict wealth instead of causal lift. On observational splits,
                evaluate using cross-fitted AIPW scores <MathFormula tex="\hat{\Gamma}_i" /> (which is how <code>grf::rank_average_treatment_effect</code> works).
              </Callout>

              <CheckQuestion
                prompt="You evaluate a Causal Forest on a held-out 50/50 RCT. Its Qini curve stays flat right along the random diagonal, and Chernozhukov's BLP heterogeneity slope β₂ = 0.08 (p = 0.62). What should you conclude?"
                scenario="Overall ATE = +1.8% (p = 0.01), but Qini ≈ 0 and BLP heterogeneity p = 0.62."
                options={[
                  {
                    id: 'a',
                    label: 'There is no statistically detectable heterogeneity in τ(x) across observed features; ship the uniform ATE policy (or none) rather than overfitting noisy personalization.',
                  },
                  { id: 'b', label: 'Switch from Causal Forest to T-Learner without cross-fitting to make Qini steeper.' },
                  { id: 'c', label: 'Sort users by P(Y=1 | T=1) instead because Qini penalized Sure Things.' },
                  { id: 'd', label: 'Multiply all τ̂(x) predictions by 1/0.08 to recalibrate the Qini curve.' },
                ]}
                correctId="a"
                explanation="If overall ATE is +1.8% (p = 0.01) while Qini hugs the diagonal and BLP heterogeneity p = 0.62, the treatment helps roughly uniformly across X (or features lack predictive lift signal). Deploying a noisy CATE policy would target random noise rather than real Persuadables."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In practice, always test the null hypothesis of <strong>constant treatment effect</strong> (no heterogeneity)
                via BLP or RATE before shipping complex personalization infrastructure—uniform shipping is simpler, cheaper,
                and immune to CATE estimation variance when <MathFormula tex="\tau(x)" /> is nearly constant!
              </p>
            </>
          ),
          references: [
            {
              label: 'Evaluating Treatment Prioritization Rules via Rank-Weighted Average Treatment Effects (RATE)',
              authors: 'S. Yadlowsky, S. Fleming, N. Shah, E. Brunskill & S. Wager',
              venue: 'JASA',
              year: 2025,
              note: 'Provides exact asymptotic inference and confidence intervals for Qini / TOC targeting curves.',
            },
          ],
        },
      ],
    },
    {
      id: 'ds-07-policy-opt-lab',
      number: '7.2.2',
      title: 'Budget-Constrained Targeting, Policy Optimization & Uplift Lab',
      depth: 'sota',
      summary:
        'Translating CATE scores into profit-maximizing decisions: cost-aware thresholds, knapsack ROI ranking for heterogeneous costs, interpretable Policytree rules, offline policy evaluation V(π), and UpliftQiniPolicyLab.',
      prerequisites: ['Section 7.2.1 (Qini & AIPW Scores)'],
      terms: [
        'Offline Policy Evaluation V(π)',
        'Policytree (Athey & Wager)',
        'ROI Knapsack Ranking (τ_reward / τ_cost)',
        'Dual Shadow Price λ',
      ],
      slides: [
        {
          id: 'ds-07-policy-primer',
          title: 'From Scores to Decisions: Policy Optimization Vocabulary',
          subtitle:
            'Why predicting τ(x) is only half the job—and how costs, budget caps, and interpretability shape the optimal policy π(x)',
          tag: 'SOTA · Primer',
          fragments: 2,
          takeaway:
            'When both reward and cost vary by user (e.g., discount redemption cost), rank by marginal ROI τ_reward(x) / τ_cost(x) rather than τ_reward(x) alone!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Two Users With Equal Conversion Lift Can Have Opposite Costs</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  User A buys a $40 plan with a $5 coupon (<MathFormula tex="\tau_{\text{rev}} = +\$8" />,{' '}
                  <MathFormula tex="\tau_{\text{cost}} = +\$2" />). User B buys a $200 plan with a 20%-off coupon (
                  <MathFormula tex="\tau_{\text{rev}} = +\$8" />, <MathFormula tex="\tau_{\text{cost}} = +\$25" />!). Ranking
                  purely by conversion uplift puts them in a tie—yet treating User B loses money!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Unconstrained &amp; Tree Policies</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Policy Value <MathFormula tex="V(\pi)" />:</strong>{' '}
                        <MathFormula tex="\mathbb{E}[Y(\pi(X)) - c \cdot \pi(X)]" />, estimated offline via AIPW scores{' '}
                        <MathFormula tex="\hat{V}(\pi) = \frac{1}{n}\sum \pi(X_i)\hat{\Gamma}_i" />.
                      </li>
                      <li>
                        <strong>Unconstrained Bayes Optimal:</strong> Target iff{' '}
                        <MathFormula tex="\hat{\tau}_{\text{value}}(x) > \hat{\tau}_{\text{cost}}(x)" />.
                      </li>
                      <li>
                        <strong>Policytree (Athey &amp; Wager 2021):</strong> Searches exact shallow depth-2/3 decision trees
                        maximizing <MathFormula tex="\sum \pi(X_i)\hat{\Gamma}_i" /> for transparent, auditable rules!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Budget-Constrained Knapsack Policy
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Fractional Knapsack / ROI Ranking:</strong> Under budget cap{' '}
                        <MathFormula tex="\sum \pi(X_i)\hat{\tau}_{\text{cost}}(X_i) \le B" />, sort users by{' '}
                        <MathFormula tex="\frac{\hat{\tau}_{\text{reward}}(x)}{\hat{\tau}_{\text{cost}}(x)}" /> (when{' '}
                        <MathFormula tex="\tau_{\text{cost}} > 0" />).
                      </li>
                      <li>
                        <strong>Lagrangian Shadow Price <MathFormula tex="\lambda" />:</strong> Treat iff{' '}
                        <MathFormula tex="\hat{\tau}_{\text{reward}}(x) - \lambda\,\hat{\tau}_{\text{cost}}(x) > 0" />, tuning{' '}
                        <MathFormula tex="\lambda \ge 1" /> until total spend equals <MathFormula tex="B" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>multi-arm / multi-treatment</strong> uplift generalizes naturally via Lagrangian duality:
                if user <MathFormula tex="i" /> can receive Control (<MathFormula tex="0" />), 10%-off (<MathFormula tex="1" />),
                or 20%-off (<MathFormula tex="2" />), pick arm{' '}
                <MathFormula tex="t^*_i = \arg\max_t \bigl(\hat{\tau}_{\text{rev}, t}(X_i) - \lambda\,\hat{\tau}_{\text{cost}, t}(X_i)\bigr)" />!
                Platforms at Uber, Booking.com, and DoorDash solve this exact linear program across millions of users daily.
              </p>
            </>
          ),
          terms: ['Offline Policy Evaluation V(π)', 'Policytree (Athey & Wager)', 'ROI Knapsack Ranking (τ_reward / τ_cost)', 'Dual Shadow Price λ'],
        },
        {
          id: 'ds-07-policy-pipeline-svg',
          title: 'Production Policy Optimization Architecture & Code',
          subtitle:
            'Connecting cross-fitted R-Learner / AIPW scoring to threshold rules, knapsack constraints, and offline policy evaluation',
          tag: 'SOTA · Pipeline & Code',
          takeaway:
            'Always validate V̂(π) against both Treat-None and Treat-All baselines on held-out folds before online ramp.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PolicyPipelineSvg />
              <CodeWalkthrough
                title="Cross-Fitted R-Learner + Net-Profit Policy Thresholding"
                filename="cate_policy.py"
                language="python"
                code={POLICY_CODE}
                steps={[
                  {
                    title: 'K-fold cross-fitted nuisance models m̂(x) and ê(x)',
                    lines: [6, 7, 8, 9, 10],
                    explanation:
                      'Out-of-fold predictions prevent overfitting leakage; clipping ê(x) to [0.02, 0.98] prevents extreme weights.',
                  },
                  {
                    title: 'Robinson residual loss for τ̂(x)',
                    lines: [12, 13, 14, 15, 16],
                    explanation:
                      'Fits τ̂(x) on (Y−m̂)/(T−ê) weighted by (T−ê)²—directly minimizing Robinson’s orthogonal squared error.',
                  },
                  {
                    title: 'Cost-aware Bayes optimal decision rule',
                    lines: [18, 19],
                    explanation:
                      'Targets only users whose expected dollar lift (value_per_conv · τ̂) strictly exceeds offer cost.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle guardrail in offline policy evaluation <MathFormula tex="\hat{V}(\pi)" />: if you learned{' '}
                <MathFormula tex="\pi" /> on the same fold whose <MathFormula tex="\hat{\Gamma}_i" /> scores you use to
                evaluate <MathFormula tex="\hat{V}(\pi)" />, you get optimistic bias! Split data cleanly (or use nested
                cross-validation) so policy learning and policy evaluation never touch the same residuals.
              </p>
            </>
          ),
          references: [
            {
              label: 'Policy Learning with Observational Data',
              authors: 'S. Athey & S. Wager',
              venue: 'Econometrica, 89(1): 133–161',
              year: 2021,
              note: 'Proves minimax-optimal regret bounds for doubly robust tree policy learning (Policytree).',
            },
          ],
        },
        {
          id: 'ds-07-interactive-lab-slide',
          title: 'Interactive Uplift, Qini & Budget Policy Lab + Final Check',
          subtitle:
            'Compare CATE vs. Propensity vs. Random rankers across budget caps and offer costs live',
          tag: 'Lab · Interactive',
          takeaway:
            'CATE targeting isolates Persuadables first, avoids Sleeping Dogs, and stops cleanly when marginal value V·τ(x) drops below cost c.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <UpliftQiniPolicyLab />

              <CheckQuestion
                prompt="You manage retention offers under a strict $50,000 monthly budget. Each customer profile x has both an estimated incremental retention revenue τ_rev(x) AND an estimated incremental discount cost τ_cost(x) > 0 (since Sure Things who redeem coupons add cost without incremental revenue!). Which ranking maximizes total retained revenue within $50,000?"
                scenario="Heterogeneous costs τ_cost(x) > 0 and fixed budget constraint B = $50,000."
                options={[
                  { id: 'a', label: 'Rank descending by baseline churn risk P(churn | T=0, x).' },
                  { id: 'b', label: 'Rank descending by raw τ_rev(x) ignoring τ_cost(x).' },
                  { id: 'c', label: 'Target all users with τ_rev(x) > 0 uniformly until $50,000 runs out randomly.' },
                  {
                    id: 'd',
                    label: 'Rank descending by incremental ROI ratio τ_rev(x) / τ_cost(x) (Lagrangian knapsack rule) until cumulative cost hits $50,000.',
                  },
                ]}
                correctId="d"
                explanation="This is the fractional knapsack / Lagrangian optimization rule: maximizing ∑ π(x) τ_rev(x) subject to ∑ π(x) τ_cost(x) ≤ B greedily selects users with the highest bang-per-buck ratio τ_rev(x) / τ_cost(x) above the budget shadow price λ."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Try this experiment in <strong>UpliftQiniPolicyLab</strong> above:
              </p>
              <ol>
                <li>
                  Select <strong>2. Propensity P(Y|T=1) Ranker</strong> at 40% budget and $5 offer cost—notice how net profit
                  plummets because Loyal VIPs and Habit Buyers eat up the coupons!
                </li>
                <li>
                  Switch to <strong>1. CATE τ̂(x) Ranker</strong> at 40% budget—net profit jumps sharply because only
                  Persuadables are targeted!
                </li>
                <li>
                  Push Budget Cap to <strong>100%</strong> and watch the Qini curve slope downward as Sleeping Dogs wipe out
                  earlier gains.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
