import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function UpliftQuadrantsSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four Uplift Quadrants comparing Control Outcome Y(0) vs Treatment Outcome Y(1) and showing why Propensity Ranking targets Sure Things instead of Persuadables"
    >
      {/* Left: 2x2 Quadrant Grid */}
      <rect x="14" y="10" width="430" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. The 4 Uplift Quadrants (Individual Potential Outcomes)
      </text>
      <text x="30" y="45" fontSize="9" fill="var(--text-muted)">
        Only Persuadables deliver positive incremental lift τ(x) = P(Y(1)=1|x) − P(Y(0)=1|x)
      </text>

      {/* Top-Left: Persuadables */}
      <rect x="30" y="56" width="194" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="127" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        1. Persuadables (τ &gt; 0)
      </text>
      <text x="127" y="91" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Y(0) = 0, Y(1) = 1
      </text>
      <text x="127" y="106" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        TARGET! Converts only if treated
      </text>

      {/* Top-Right: Sure Things */}
      <rect x="234" y="56" width="194" height="64" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="331" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        2. Sure Things (τ ≈ 0)
      </text>
      <text x="331" y="91" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Y(0) = 1, Y(1) = 1
      </text>
      <text x="331" y="106" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        WASTE! Pays even without promo
      </text>

      {/* Bottom-Left: Lost Causes */}
      <rect x="30" y="128" width="194" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="127" y="147" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        3. Lost Causes (τ ≈ 0)
      </text>
      <text x="127" y="163" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Y(0) = 0, Y(1) = 0
      </text>
      <text x="127" y="178" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        IGNORE! Never buys regardless
      </text>

      {/* Bottom-Right: Sleeping Dogs */}
      <rect x="234" y="128" width="194" height="64" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="331" y="147" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        4. Sleeping Dogs (τ &lt; 0)
      </text>
      <text x="331" y="163" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Y(0) = 1, Y(1) = 0
      </text>
      <text x="331" y="178" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        AVOID! Promo triggers churn!
      </text>

      {/* Right: Response vs Uplift */}
      <rect x="460" y="10" width="346" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="476" y="31" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Why Predictive Churn/Response Models Fail
      </text>
      <rect x="476" y="52" width="314" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="490" y="72" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Naive Propensity Ranker: P(Y = 1 | X, T = 1)
      </text>
      <text x="490" y="88" fontSize="8.6" fill="var(--text-secondary)">
        Scores Sure Things (0.95) &gt; Persuadables (0.45)!
      </text>
      <text x="490" y="103" fontSize="8.6" fill="var(--text-secondary)">
        Burns discount budget subsidizing existing buyers.
      </text>

      <rect x="476" y="126" width="314" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="490" y="146" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        CATE Uplift Ranker: τ(x) = E[Y(1) − Y(0) | X = x]
      </text>
      <text x="490" y="162" fontSize="8.6" fill="var(--text-secondary)">
        Targets high Δ = P(Y|T=1,x) − P(Y|T=0,x) &gt; cost/value
      </text>
      <text x="490" y="177" fontSize="8.6" fill="var(--text-secondary)">
        Isolates Persuadables while excluding Sleeping Dogs.
      </text>
    </svg>
  );
}

function MetaLearnersSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of S-Learner, T-Learner, X-Learner, and R-Learner architectures for estimating CATE"
    >
      {/* S-Learner */}
      <rect x="12" y="10" width="190" height="185" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="107" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">1. S-Learner</text>
      <text x="107" y="44" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Single unified model μ(X, T)</text>
      <rect x="26" y="60" width="162" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="107" y="81" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">τ̂ = μ̂(x,1) − μ̂(x,0)</text>
      <text x="107" y="99" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">T is just one feature column</text>
      <rect x="26" y="124" width="162" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="107" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">Shrinkage Trap</text>
      <text x="107" y="157" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Trees/Lasso can drop T,</text>
      <text x="107" y="170" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">shrinking τ̂(x) toward 0!</text>

      {/* T-Learner */}
      <rect x="214" y="10" width="190" height="185" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="309" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">2. T-Learner</text>
      <text x="309" y="44" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Two separate arm models</text>
      <rect x="228" y="60" width="162" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="309" y="81" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">τ̂ = μ̂₁(x) − μ̂₀(x)</text>
      <text x="309" y="99" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">μ̂₁ on T=1, μ̂₀ on T=0</text>
      <rect x="228" y="124" width="162" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="309" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">Imbalance Trap</text>
      <text x="309" y="157" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">If T=1 is small (10%), μ̂₁</text>
      <text x="309" y="170" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">regularizes more → fake τ̂!</text>

      {/* X-Learner */}
      <rect x="416" y="10" width="190" height="185" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="511" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">3. X-Learner</text>
      <text x="511" y="44" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Cross-arm imputed effects</text>
      <rect x="430" y="60" width="162" height="52" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="511" y="80" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">D₁ = Y₁ − μ̂₀(X₁)</text>
      <text x="511" y="97" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">D₀ = μ̂₁(X₀) − Y₀</text>
      <rect x="430" y="124" width="162" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="511" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--teal)">Best for Unbalanced Arms</text>
      <text x="511" y="157" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Blends τ̂₁, τ̂₀ via propensity</text>
      <text x="511" y="170" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">g(x) = ê(x) cleanly</text>

      {/* R-Learner */}
      <rect x="618" y="10" width="190" height="185" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="713" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">4. R-Learner (DML)</text>
      <text x="713" y="44" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Robinson orthogonal loss</text>
      <rect x="632" y="60" width="162" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="713" y="80" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">min [(Y−m̂) − τ(x)(T−ê)]²</text>
      <text x="713" y="98" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Cross-fitted m̂(x), ê(x)</text>
      <rect x="632" y="124" width="162" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="713" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">Neyman-Orthogonal</text>
      <text x="713" y="157" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Isolates τ(x) directly; immune</text>
      <text x="713" y="170" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">to complex baseline μ(x)!</text>
    </svg>
  );
}

export const cateAndMetaLearnersTopic: Topic = {
  id: 'ds-07-cate-meta-learners',
  number: '7.1',
  title: 'Conditional Average Treatment Effects (CATE) & Meta-Learners',
  summary:
    'Moving beyond average treatment effects to personalized CATE τ(x) estimation: the 4 Uplift Quadrants, why response prediction fails, S/T/X/R-Learners with Robinson orthogonalization, and Causal Forests with honest splitting.',
  status: 'ready',
  sections: [
    {
      id: 'ds-07-cate-quadrants',
      number: '7.1.1',
      title: 'Estimating CATE τ(x) & Why Uplift Differs From Propensity-to-Buy',
      depth: 'concept',
      summary:
        'Formulating heterogeneous treatment effects τ(x) = E[Y(1) − Y(0) | X = x], distinguishing Persuadables, Sure Things, Lost Causes, and Sleeping Dogs, and proving why standard churn/conversion models misallocate incentives.',
      prerequisites: ['Chapter 5 (Potential Outcomes & Conditional Ignorability)'],
      terms: [
        'CATE (Conditional Average Treatment Effect)',
        'Persuadables / Sure Things / Lost Causes / Sleeping Dogs',
        'Fundamental Problem of Uplift Modeling',
      ],
      slides: [
        {
          id: 'ds-07-cate-primer',
          title: 'Personalizing Interventions: CATE & Uplift Vocabulary Primer',
          subtitle:
            'Why an average +1% A/B lift often hides +12% wins on some users and −8% harm on others',
          tag: 'Concept · Primer',
          fragments: 2,
          takeaway:
            'ATE averages over heterogeneous users; CATE τ(x) = E[Y(1) − Y(0) | X = x] isolates who actually responds positively to treatment.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Why Did Sending 20% Coupons to Everyone Lose Money?</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Suppose an A/B test of a $10 retention coupon shows a tiny overall ATE of +1.5% renewal. Shipping the coupon
                  to all 1,000,000 users burns millions on loyal customers who were going to renew anyway—and annoys enterprise
                  accounts into unsubscribing! How do we target <em>only</em> users whose behavior changes because of the coupon?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. CATE τ(x) &amp; Identification
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>CATE <MathFormula tex="\tau(x)" />:</strong>{' '}
                        <MathFormula tex="\mathbb{E}[Y_i(1) - Y_i(0) \mid X_i = x]" /> — expected causal lift for users with
                        covariate profile <MathFormula tex="x" />.
                      </li>
                      <li>
                        <strong>Under Ignorability + Overlap:</strong>{' '}
                        <MathFormula tex="\tau(x) = \mu_1(x) - \mu_0(x)" />, where{' '}
                        <MathFormula tex="\mu_t(x) = \mathbb{E}[Y \mid T=t, X=x]" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why Supervised Loss Has No Label
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      In standard ML, we observe label <MathFormula tex="y_i" /> and minimize{' '}
                      <MathFormula tex="(y_i - \hat{y}_i)^2" />. In uplift modeling, we <strong>never</strong> observe{' '}
                      <MathFormula tex="\tau_i = Y_i(1) - Y_i(0)" /> for any individual! Every learner in Section 7.1.2 is a
                      clever way to minimize error on an <em>unobserved</em> difference.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the profound difference between <strong>prediction</strong> and <strong>uplift</strong>:
                predicting "who is most likely to churn" (<MathFormula tex="P(\text{churn} \mid X)" />) does <em>not</em> tell
                you "who will be saved by a retention call"! High-risk users who are locked into switching competitors are
                Lost Causes; medium-risk users who just needed a reminder are Persuadables.
              </p>
            </>
          ),
          terms: ['CATE (Conditional Average Treatment Effect)', 'Fundamental Problem of Uplift Modeling'],
        },
        {
          id: 'ds-07-quadrants-svg',
          title: 'The Four Uplift Quadrants & Propensity-Targeting Trap',
          subtitle:
            'Visualizing Persuadables, Sure Things, Lost Causes, and Sleeping Dogs side-by-side',
          tag: 'Concept · Visual',
          takeaway:
            'Ranking by treated conversion rate P(Y=1 | X, T=1) systematically targets Sure Things first and leaves Persuadables behind.',
          visual: <UpliftQuadrantsSvg />,
          notes: (
            <>
              <p>
                Walk through Panel A and Panel B:
              </p>
              <ul>
                <li>
                  <strong>Sure Things</strong> have <MathFormula tex="Y(0)=1, Y(1)=1" /> (high <MathFormula tex="P(Y|T=1)" />{' '}
                  and high <MathFormula tex="P(Y|T=0)" />). A standard conversion model loves them because their{' '}
                  <MathFormula tex="P(Y=1|X)" /> is 90%+, yet their causal lift <MathFormula tex="\tau(x)" /> is <strong>0%</strong>!
                </li>
                <li>
                  <strong>Sleeping Dogs</strong> have <MathFormula tex="\tau(x) < 0" />—for example, sending a "20% off!" email
                  reminds dormant subscribers that they’re still paying a monthly fee, causing them to cancel immediately!
                </li>
              </ul>
            </>
          ),
          terms: ['Persuadables / Sure Things / Lost Causes / Sleeping Dogs'],
        },
        {
          id: 'ds-07-cate-worked-example',
          title: 'Hand Calculation: Response Ranking vs. CATE Ranking Under Budget',
          subtitle:
            'Comparing net profit when picking 2 out of 4 segments using P(Y=1|T=1) vs. CATE τ(x)',
          tag: 'Mechanism · Worked Math',
          fragments: 2,
          takeaway:
            'Ranking by treated response earns negative ROI (−$4) by targeting Sure Things, while ranking by CATE earns +$14 by targeting Persuadables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">4 Segments (100 Users Each; Conversion = $50, Promo Cost = $5/User → $500/Segment)</div>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Segment</th>
                      <th><MathFormula tex="P(Y=1|T=0)" /></th>
                      <th><MathFormula tex="P(Y=1|T=1)" /></th>
                      <th>True CATE <MathFormula tex="\tau(x)" /></th>
                      <th>Quadrant</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>A. Loyalists</td>
                      <td>0.80</td>
                      <td>0.82</td>
                      <td><strong>+0.02</strong> (+2 conv)</td>
                      <td>Sure Thing</td>
                    </tr>
                    <tr>
                      <td>B. Price-Sensitive</td>
                      <td>0.15</td>
                      <td>0.45</td>
                      <td><strong>+0.30</strong> (+30 conv)</td>
                      <td>Persuadable</td>
                    </tr>
                    <tr>
                      <td>C. Dormant Subscribers</td>
                      <td>0.60</td>
                      <td>0.52</td>
                      <td><strong style={{ color: 'var(--danger)' }}>−0.08</strong> (−8 conv)</td>
                      <td>Sleeping Dog</td>
                    </tr>
                    <tr>
                      <td>D. Recent Cart Drop</td>
                      <td>0.10</td>
                      <td>0.28</td>
                      <td><strong>+0.18</strong> (+18 conv)</td>
                      <td>Persuadable</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Naive Response Ranker (Top 2 by <MathFormula tex="P(Y|T=1)" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Picks <strong>A (0.82)</strong> and <strong>C (0.52)</strong>!<br />
                      Incremental conversions = <MathFormula tex="+2 + (-8) = \mathbf{-6}" />.<br />
                      Net Profit = <MathFormula tex="-6 \times \$50 - \$1{,}000 = \mathbf{-\$1{,}300}" /> (disaster!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. CATE Uplift Ranker (Top 2 by <MathFormula tex="\tau(x)" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Picks <strong>B (+0.30)</strong> and <strong>D (+0.18)</strong>!<br />
                      Incremental conversions = <MathFormula tex="+30 + 18 = \mathbf{+48}" />.<br />
                      Net Profit = <MathFormula tex="48 \times \$50 - \$1{,}000 = \mathbf{+\$1{,}400}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that Segment C (Dormant Subscribers) had a <strong>52%</strong> post-treatment renewal rate—higher than
                both Persuadable segments (45% and 28%)! A standard churn-propensity or response model ranks C #2 and causes a
                −$1,300 loss, while CATE ranking turns it into a +$1,400 profit.
              </p>
            </>
          ),
        },
        {
          id: 'ds-07-cate-check',
          title: 'Individual vs. Conditional Effects & Retrieval Check',
          subtitle:
            'Why CATE estimates group-conditional expectations rather than individual counterfactuals, plus a targeting check',
          tag: 'Concept · Check',
          takeaway:
            'Even exact CATE τ(x) is an expectation over units sharing X = x; unmodeled variation within x remains unidentifiable without further structure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Callout kind="invariant" title="CATE Is Conditional Mean, Not Individual Determinism">
                Because we never observe <MathFormula tex="Y_i(1)" /> and <MathFormula tex="Y_i(0)" /> on the same person,{' '}
                <MathFormula tex="\tau(x) = \mathbb{E}[Y(1) - Y(0) \mid X = x]" /> identifies the average treatment effect for
                the subpopulation sharing covariates <MathFormula tex="x" />—not the exact individual treatment effect{' '}
                <MathFormula tex="\tau_i" /> if unmeasured noise <MathFormula tex="\varepsilon_i" /> varies inside <MathFormula tex="x" />.
              </Callout>

              <CheckQuestion
                prompt="Your marketing team runs a randomized promo test and trains an XGBoost classifier predicting P(purchase | features, received_promo=1), then emails coupons to the top 20% highest-scoring users. Revenue barely moves while margin drops. Why?"
                scenario="Standard supervised response model deployed for promo targeting."
                options={[
                  { id: 'a', label: 'XGBoost suffers from honest splitting overfitting unless depth = 1.' },
                  {
                    id: 'b',
                    label: 'Predicting P(Y=1 | X, T=1) prioritizes Sure Things (high baseline buyers who buy anyway) instead of Persuadables with high incremental lift τ(x).',
                  },
                  { id: 'c', label: 'The test had an SRM because only 20% of users received coupons.' },
                  { id: 'd', label: 'CATE requires propensity weights even in a 50/50 randomized experiment.' },
                ]}
                correctId="b"
                explanation="High P(Y=1 | X, T=1) conflates high baseline conversion P(Y(0)=1 | X) with causal lift τ(x). Targeting high-propensity Sure Things subsidizes organic purchases and wastes budget; you must target by CATE τ(x) = P(Y(1)=1|X) − P(Y(0)=1|X)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In the next section, we study how <strong>S-, T-, X-, and R-Learners</strong> plus <strong>Causal Forests</strong>{' '}
                actually estimate <MathFormula tex="\tau(x)" /> from data without ever observing <MathFormula tex="Y_i(1) - Y_i(0)" />{' '}
                directly!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ds-07-meta-learners-causal-forests',
      number: '7.1.2',
      title: 'Meta-Learners (S, T, X, R-Learners) & Causal Forests',
      depth: 'mechanism',
      summary:
        'Comparing S-Learner, T-Learner, X-Learner, and R-Learner (Robinson orthogonalization), diagnosing regularization bias in finite samples, and understanding Causal Forests with honest sample splitting.',
      prerequisites: ['Section 7.1.1 (CATE)', 'Section 5.1.2 (DML & Cross-Fitting)'],
      terms: [
        'S-Learner & T-Learner',
        'X-Learner (Künzel et al.)',
        'R-Learner (Nie & Wager)',
        'Causal Forests & Honest Splitting',
      ],
      slides: [
        {
          id: 'ds-07-meta-primer',
          title: 'How Do We Estimate Unobserved τ(x)? Meta-Learner Vocabulary',
          subtitle:
            'Turning off-the-shelf regression/GBDT models into CATE estimators—and why simple approaches suffer regularization bias',
          tag: 'Mechanism · Primer',
          fragments: 2,
          takeaway:
            'S- and T-Learners estimate outcome surfaces μ(x,t) first, whereas X- and R-Learners isolate the treatment effect τ(x) directly using imputed or residualized targets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Complex Baseline Spend vs. Simple Treatment Lift</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Suppose user baseline spend <MathFormula tex="\mu_0(x)" /> is a highly nonlinear function of 50 features
                  (ranging $0 to $5,000), while the true treatment effect <MathFormula tex="\tau(x)" /> is a smooth, small
                  signal (+$5 to +$25). If you fit two separate models <MathFormula tex="\hat{\mu}_1(x)" /> and{' '}
                  <MathFormula tex="\hat{\mu}_0(x)" /> on imbalanced arms (90% Control, 10% Treatment), their regularization
                  errors subtract badly—creating fake heterogeneity!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. S-, T-, and X-Learners</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>S-Learner ("Single"):</strong> Fits one model <MathFormula tex="\hat{\mu}(x, t)" /> with{' '}
                        <MathFormula tex="T" /> as a feature; predicts <MathFormula tex="\hat{\mu}(x,1) - \hat{\mu}(x,0)" />.
                      </li>
                      <li>
                        <strong>T-Learner ("Two"):</strong> Fits separate <MathFormula tex="\hat{\mu}_1(x)" /> and{' '}
                        <MathFormula tex="\hat{\mu}_0(x)" />; predicts <MathFormula tex="\hat{\mu}_1(x) - \hat{\mu}_0(x)" />.
                      </li>
                      <li>
                        <strong>X-Learner (Künzel et al. 2019):</strong> Imputes pseudo-effects{' '}
                        <MathFormula tex="D_1 = Y_1 - \hat{\mu}_0(X_1)" /> and <MathFormula tex="D_0 = \hat{\mu}_1(X_0) - Y_0" />,
                        fits <MathFormula tex="\hat{\tau}_1, \hat{\tau}_0" />, and blends via propensity <MathFormula tex="\hat{e}(x)" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. R-Learner &amp; Causal Forests
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>R-Learner (Nie &amp; Wager 2021):</strong> Uses Robinson’s residualization{' '}
                        <MathFormula tex="\tilde{Y} = Y - \hat{m}(X)" />, <MathFormula tex="\tilde{T} = T - \hat{e}(X)" /> to
                        learn <MathFormula tex="\hat{\tau}(x)" /> directly without modeling <MathFormula tex="\mu_0(x)" /> inside{' '}
                        <MathFormula tex="\tau" />!
                      </li>
                      <li>
                        <strong>Causal Forest (Wager &amp; Athey 2018):</strong> Tree ensemble that splits explicitly to
                        maximize CATE heterogeneity and uses <strong>honest splitting</strong> for valid confidence intervals.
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
                Notice why <strong>X-Learner</strong> shines when treatment and control sizes are lopsided (e.g., 95% Control,
                5% Treatment): Control’s <MathFormula tex="\hat{\mu}_0(x)" /> is learned with huge precision on 95% of data,
                allowing us to impute super-clean pseudo-outcomes <MathFormula tex="D_1 = Y_1 - \hat{\mu}_0(X_1)" /> on the small
                Treated arm and focus all modeling capacity directly on the simpler function <MathFormula tex="\tau(x)" />!
              </p>
            </>
          ),
          terms: ['S-Learner & T-Learner', 'X-Learner (Künzel et al.)', 'R-Learner (Nie & Wager)'],
        },
        {
          id: 'ds-07-meta-visual',
          title: 'Visual Comparison of S / T / X / R-Learner Pipelines',
          subtitle:
            'Tracing how each meta-learner handles regularization bias, arm imbalance, and baseline complexity',
          tag: 'Mechanism · Visual',
          takeaway:
            'S-Learner under-estimates τ when regularization drops T; T-Learner hallucinates τ when μ₁ and μ₀ regularize differently; R-Learner orthogonalizes baseline μ(x) out completely.',
          visual: <MetaLearnersSvg />,
          notes: (
            <>
              <p>
                Compare the four boxes from left to right:
              </p>
              <ol>
                <li>
                  <strong>S-Learner:</strong> Because <MathFormula tex="T" /> is only 1 column among 100 features, a regularized
                  tree or L1 model may never split on <MathFormula tex="T" /> in regions where the effect is subtle—collapsing{' '}
                  <MathFormula tex="\hat{\tau}(x) = 0" />.
                </li>
                <li>
                  <strong>T-Learner:</strong> If Treated has 1,000 rows and Control has 50,000 rows, <MathFormula tex="\hat{\mu}_1" />{' '}
                  gets heavily smoothed toward the mean while <MathFormula tex="\hat{\mu}_0" /> fits sharp bends. Subtracting
                  them (<MathFormula tex="\hat{\mu}_1 - \hat{\mu}_0" />) turns the difference in smoothing into fake CATE
                  peaks!
                </li>
                <li>
                  <strong>X-Learner:</strong> Bridges arm imbalance by cross-imputing and weighting{' '}
                  <MathFormula tex="\hat{\tau}(x) = g(x)\hat{\tau}_0(x) + (1-g(x))\hat{\tau}_1(x)" /> with{' '}
                  <MathFormula tex="g(x) = \hat{e}(x)" /> (giving higher weight to the estimator trained on the larger, more
                  reliable side).
                </li>
                <li>
                  <strong>R-Learner:</strong> Strips out <MathFormula tex="m(x) = \mathbb{E}[Y \mid X=x]" /> and{' '}
                  <MathFormula tex="e(x)" /> upfront via cross-fitting, then regresses residualized outcomes on residualized
                  treatment!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ds-07-rlearner-derivation',
          title: 'Robinson Transformation & R-Learner Objective Derivation',
          subtitle:
            'Proving why regressing Y − m(X) onto T − e(X) isolates τ(X) with Neyman orthogonality',
          tag: 'Internals · Derivation',
          takeaway:
            'Robinson’s identity expresses Y − m(X) = τ(X)(T − e(X)) + ε, turning CATE estimation into weighted squared loss on residuals.',
          visual: (
            <Derivation
              title="Deriving the R-Learner (Robinson 1988 / Nie & Wager 2021)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Write the partially linear / CATE structural outcome model',
                  tex: 'Y_i = \\mu_0(X_i) + T_i\\,\\tau(X_i) + \\varepsilon_i, \\quad \\mathbb{E}[\\varepsilon_i \\mid X_i, T_i] = 0',
                  note: 'Here μ₀(X) can be arbitrarily complex, while τ(X) is our target CATE function.',
                },
                {
                  label: 'Take conditional expectation given Xᵢ (marginalizing out Tᵢ)',
                  tex: 'm(X_i) := \\mathbb{E}[Y_i \\mid X_i] = \\mu_0(X_i) + e(X_i)\\,\\tau(X_i)',
                  note: 'Since E[Tᵢ | Xᵢ] = e(Xᵢ), the conditional mean m(X) combines μ₀(X) and e(X)τ(X).',
                },
                {
                  label: 'Subtract m(Xᵢ) from Yᵢ to cancel μ₀(Xᵢ) completely',
                  tex: 'Y_i - m(X_i) = \\bigl(T_i - e(X_i)\\bigr)\\,\\tau(X_i) + \\varepsilon_i',
                  note: 'Exact cancellation! Baseline complexity μ₀(X) disappears from the equation.',
                },
                {
                  label: 'Minimize cross-fitted empirical R-Loss',
                  tex: '\\hat{\\tau}(\\cdot) = \\arg\\min_{\\tau} \\left\\{ \\frac{1}{n}\\sum_{i=1}^n \\Bigl[ \\bigl(Y_i - \\hat{m}^{(-k)}(X_i)\\bigr) - \\tau(X_i)\\bigl(T_i - \\hat{e}^{(-k)}(X_i)\\bigr) \\Bigr]^2 + \\Lambda(\\tau) \\right\\}',
                  note: 'Notice this is weighted regression with target (Y−m̂)/(T−ê) and overlap weights (T−ê)²—automatically downweighting regions with poor overlap!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look at step 4: notice how naturally the R-Learner handles propensity overlap! Expanding the square shows it
                places weight <MathFormula tex="(T_i - \hat{e}(X_i))^2" /> on each sample, whose expectation given{' '}
                <MathFormula tex="X" /> is <MathFormula tex="e(x)(1-e(x))" />—literally the <strong>overlap weights</strong>! Regions
                where everyone is treated (<MathFormula tex="e \approx 1" />) receive near-zero weight instead of blowing up
                like <MathFormula tex="1/(1-e)" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Quasi-Oracle Estimation of Heterogeneous Treatment Effects',
              authors: 'X. Nie & S. Wager',
              venue: 'Biometrika, 108(2): 299–319',
              year: 2021,
              note: 'Introduces the R-Learner and proves quasi-oracle error bounds via Neyman orthogonality.',
            },
          ],
        },
        {
          id: 'ds-07-causal-forest-honest-check',
          title: 'Causal Forests, Honest Splitting & Retrieval Check',
          subtitle:
            'How Generalized Random Forests (GRF) build valid confidence intervals around τ̂(x) via honest sample splitting',
          tag: 'SOTA · Causal Forests',
          takeaway:
            'Causal Forests split subsamples in half: one half picks tree splits maximizing τ(x) contrast, while the other half populates leaf estimates—preventing overfitting bias in CIs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">How Honest Causal Forests Work (Wager &amp; Athey 2018 / GRF)</div>
                <div className="lab-grid-2">
                  <div style={{ padding: '0.55rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      1. Orthogonalized GRF Splitting Criterion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of splitting to minimize <MathFormula tex="Y" /> variance (like standard Random Forests), each tree
                      uses local Robinson residuals <MathFormula tex="\tilde{Y}_i, \tilde{T}_i" /> and chooses splits maximizing
                      the difference in leaf treatment effects <MathFormula tex="(\hat{\tau}_L - \hat{\tau}_R)^2" />.
                    </p>
                  </div>
                  <div style={{ padding: '0.55rem', background: 'var(--teal-soft)', borderRadius: 8, border: '1px solid var(--teal-border)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)', marginBottom: '0.2rem' }}>
                      2. Honest Subsampling (<MathFormula tex="\mathcal{I}_1 \perp \mathcal{I}_2" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Each tree draws a random subsample and splits it 50/50: <MathFormula tex="\mathcal{I}_1" /> decides{' '}
                      <em>where</em> to split; <MathFormula tex="\mathcal{I}_2" /> computes the leaf CATE{' '}
                      <MathFormula tex="\hat{\tau}(x)" />. Because <MathFormula tex="\mathcal{I}_2" /> wasn’t used to search
                      splits, leaf estimates stay unbiased and asymptotically normal!
                    </p>
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="You run an experiment with 92% Control and 8% Treatment (e(x) = 0.08). User baseline revenue μ₀(x) is highly nonlinear across 60 features, while true treatment effect is constant τ(x) = +$2 everywhere. You train a T-Learner using regularized GBDTs (μ̂₁ and μ̂₀), and your validation plot claims τ̂(x) swings wildly from −$40 to +$55! Why?"
                scenario="Highly imbalanced 92/8 split + complex μ₀(x) + T-Learner separate GBDTs."
                options={[
                  { id: 'a', label: 'T-Learner violates Positivity whenever e(x) < 0.10.' },
                  { id: 'b', label: 'S-Learner would have even higher regularization discrepancy between μ̂₁ and μ̂₀.' },
                  {
                    id: 'c',
                    label: 'T-Learner fits μ̂₁ on 11× fewer rows than μ̂₀, so μ̂₁ gets heavily regularized while μ̂₀ fits sharp spikes; subtracting μ̂₁ − μ̂₀ turns asymmetric smoothing bias into fake heterogeneity. X- or R-Learner fixes this.',
                  },
                  { id: 'd', label: 'Honest splitting doubles the variance of μ̂₀, inflating leaf residuals.' },
                ]}
                correctId="c"
                explanation="This is the classic T-Learner regularization bias! Because the Treatment model sees far fewer samples (8%), its regularization penalty smooths out peaks that the Control model (92%) captures sharply. Subtracting μ̂₁(x) − μ̂₀(x) creates large spurious CATE swings equal to the baseline difference in fit! X-Learner (cross-imputation) and R-Learner (Robinson orthogonalization) avoid subtracting differently-smoothed baseline surfaces."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>honesty</strong> is essential if you need uncertainty intervals (e.g., to check whether a
                segment’s lift is statistically distinct from zero): a standard "adaptive" tree puts splits wherever noise looks
                biggest in <MathFormula tex="\mathcal{I}_1" />, biasing leaf averages upward/downward. Evaluating leaves only on
                held-out <MathFormula tex="\mathcal{I}_2" /> yields valid asymptotic normality via the infinitesimal jackknife!
              </p>
            </>
          ),
          terms: ['Causal Forests & Honest Splitting'],
          references: [
            {
              label: 'Estimation and Inference of Heterogeneous Treatment Effects using Random Forests',
              authors: 'S. Wager & S. Athey',
              venue: 'JASA, 113(523): 1228–1242',
              year: 2018,
              note: 'Proves asymptotic normality and valid CIs for honest Causal Forests.',
            },
          ],
        },
      ],
    },
  ],
};
