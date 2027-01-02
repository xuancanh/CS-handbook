import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function SurvivalCensoringSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Customer cohort timelines showing observed churn events versus right-censored observations at study cutoff"
    >
      {/* Left: Timeline */}
      <rect x="14" y="10" width="446" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="237" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Customer Follow-Up Timelines &amp; Right Censoring
      </text>

      {/* Study cutoff line */}
      <line x1="395" y1="48" x2="395" y2="176" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="395" y="192" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Today / Analysis Cutoff
      </text>

      {/* User rows */}
      <text x="28" y="69" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">u1 (Jan)</text>
      <line x1="88" y1="65" x2="215" y2="65" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="215" cy="65" r="5" fill="var(--danger)" />
      <text x="225" y="69" fontSize="8.8" fontWeight="600" fill="var(--danger)">Churned at t=2 (d=1)</text>

      <text x="28" y="99" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">u2 (Jan)</text>
      <line x1="88" y1="95" x2="395" y2="95" stroke="var(--ok)" strokeWidth="2.5" />
      <rect x="390" y="90" width="10" height="10" fill="var(--ok)" />
      <text x="285" y="88" fontSize="8.5" fontWeight="600" fill="var(--ok)">Censored at t=5 (alive)</text>

      <text x="28" y="129" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">u3 (Mar)</text>
      <line x1="188" y1="125" x2="395" y2="125" stroke="var(--accent)" strokeWidth="2.5" />
      <rect x="390" y="120" width="10" height="10" fill="var(--accent)" />
      <text x="285" y="118" fontSize="8.5" fontWeight="600" fill="var(--accent)">Joined late -&gt; Censored t=3</text>

      <text x="28" y="159" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">u4 (Apr)</text>
      <line x1="248" y1="155" x2="310" y2="155" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="310" cy="155" r="5" fill="var(--danger)" />
      <text x="320" y="159" fontSize="8.8" fontWeight="600" fill="var(--danger)">Churned t=1</text>

      {/* Right: KM vs Cox */}
      <rect x="476" y="10" width="330" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="641" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        B. Why Censoring Breaks Binary Churn
      </text>
      <text x="494" y="60" fontSize="9.3" fill="var(--text-secondary)">
        1. Dropping censored u2, u3 throws away
      </text>
      <text x="494" y="75" fontSize="9.3" fill="var(--danger)">
        your BEST retained users (survivorship bias)!
      </text>
      <text x="494" y="103" fontSize="9.3" fill="var(--text-secondary)">
        2. Calling u3 &ldquo;not churned in 12 mo&rdquo; after only
      </text>
      <text x="494" y="118" fontSize="9.3" fill="var(--danger)">
        3 months of follow-up understates churn!
      </text>
      <text x="494" y="148" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        3. Survival Analysis tracks exact time-to-event:
      </text>
      <text x="494" y="166" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Censored units stay in risk set n_t until t_cens,
      </text>
      <text x="494" y="182" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        then exit cleanly without fake churn!
      </text>
    </svg>
  );
}

export const survivalAnalysisTopic: Topic = {
  id: 'survival-analysis-and-churn',
  number: '4.2',
  title: 'Survival Analysis: Kaplan–Meier & Cox Proportional Hazards',
  summary:
    'Time-to-event modeling under right censoring, hand-computed Kaplan–Meier step curves, Cox Proportional Hazards ratios, and immortal time bias.',
  status: 'ready',
  sections: [
    {
      id: 'censoring-and-kaplan-meier',
      number: '4.2.1',
      title: 'Right Censoring & Kaplan–Meier Survival Curves',
      depth: 'concept',
      summary:
        'Vocabulary of survival T, hazard h(t), and censoring C, plus a 6-user step-by-step Kaplan–Meier hand calculation.',
      terms: ['Survival Function S(t)', 'Hazard Function h(t)', 'Right Censoring', 'Kaplan–Meier Estimator', 'Risk Set n_i'],
      slides: [
        {
          id: 'survival-vocab-primer',
          title: 'Why "30-Day Churn Rate" Fails With Rolling Signups',
          subtitle: 'Survival function, hazard rate, and right censoring defined cleanly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Right censoring tells us a user survived AT LEAST up to time C—survival analysis uses that partial information without dropping or mislabeling them.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Dilemma:</strong> You want to model how long subscribers stay
                  before canceling. Today is March 31: some users joined Jan 1 and are still active;
                  others joined March 15 (only 16 days ago!). You cannot wait 2 years for every user
                  to cancel, and you cannot drop active users without biasing average tenure down!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Survival Function S(t)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Probability a user survives past time <MathFormula tex="t" />:{' '}
                      <MathFormula tex="S(t) = P(T > t) = 1 - F(t)" />. Starts at{' '}
                      <MathFormula tex="S(0) = 1" /> and is monotonically non-increasing.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Hazard Rate h(t)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instantaneous churn rate at time <MathFormula tex="t" />{' '}
                      <em>given survival up to t</em>:{' '}
                      <MathFormula tex="h(t) = \lim_{\Delta t \to 0} \frac{P(t \le T < t + \Delta t \mid T \ge t)}{\Delta t}" />.
                      Think: conditional churn velocity!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Right Censoring</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      We only observe <MathFormula tex="Y_i = \min(T_i, C_i)" /> and event flag{' '}
                      <MathFormula tex="\delta_i = \mathbb{I}(T_i \le C_i)" />. If{' '}
                      <MathFormula tex="\delta_i = 0" />, the user is still active at cutoff{' '}
                      <MathFormula tex="C_i" /> (true churn time <MathFormula tex="T_i > C_i" />).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Key Identity Linking Survival and Hazard">
                  <MathFormula tex="S(t) = \exp\!\big(-H(t)\big)" /> where{' '}
                  <MathFormula tex="H(t) = \int_0^t h(u)\,du" /> is the{' '}
                  <strong>cumulative hazard</strong>. Doubling hazard <MathFormula tex="h(t)" /> does
                  not cut <MathFormula tex="S(t)" /> in half—it raises <MathFormula tex="S(t)" /> to the
                  power of 2 (<MathFormula tex="S(t)^2" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why survival analysis is indispensable for subscription SaaS, marketplace
                retention, and equipment failure modeling: every real product dataset is{' '}
                <strong>right-censored</strong> at the query date.
              </p>
              <p>
                Crucial assumption: <strong>non-informative censoring</strong> (conditional on covariates,
                censoring time <MathFormula tex="C_i" /> must be independent of true churn time{' '}
                <MathFormula tex="T_i" />). Administrative censoring (study ended on March 31) satisfies
                this cleanly; users deleting accounts right before billing failure would be{' '}
                <em>informative censoring</em> (a form of MNAR!).
              </p>
            </>
          ),
        },
        {
          id: 'survival-censoring-svg',
          title: 'Visualizing Cohort Timelines & Right Censoring',
          subtitle: 'Converting calendar-date enrollments into relative tenure time t',
          tag: 'Visual Model',
          takeaway:
            'Survival models align every user at t = 0 (signup) and keep censored users in the risk set n_t only while observable.',
          visual: <SurvivalCensoringSvg />,
          notes: (
            <>
              <p>
                Look at <code>u1..u4</code> on the left diagram: we convert calendar time into{' '}
                <strong>tenure time since signup</strong>. User <code>u3</code> joined in March, so at
                today&apos;s cutoff we have observed them for 3 months without churn (<MathFormula tex="\delta=0" />
                ). Therefore <code>u3</code> contributes valid survival evidence to months 1, 2, and 3—and
                exits the denominator cleanly at month 4 rather than being deleted or misclassified!
              </p>
            </>
          ),
        },
        {
          id: 'km-worked-6users',
          title: 'Worked Example: Hand-Computing a 6-User Kaplan–Meier Curve',
          subtitle: 'Multiplying conditional survival probabilities step by step',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'S(t) only drops at observed churn times t_i—censored users shrink the future risk set n_{i+1} without dropping S(t)!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Observed Data (6 Users): t=1 (Churn), t=2 (Censored), t=3 (Churn), t=3 (Churn), t=4 (Censored), t=6 (Churn)
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Time t_i</th>
                      <th>At Risk n_i</th>
                      <th>Churned d_i</th>
                      <th>Censored c_i</th>
                      <th>Step Survival (1 - d_i / n_i)</th>
                      <th>KM Estimate S_hat(t)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">t = 0</td>
                      <td className="mono">6</td>
                      <td className="mono">0</td>
                      <td className="mono">0</td>
                      <td className="mono">1.000</td>
                      <td className="mono" style={{ fontWeight: 700 }}>1.000 (100%)</td>
                    </tr>
                    <tr>
                      <td className="mono">t = 1</td>
                      <td className="mono">6</td>
                      <td className="mono">1</td>
                      <td className="mono">0</td>
                      <td className="mono">1 - 1/6 = 5/6 (0.833)</td>
                      <td className="mono">1.000 × 0.833 = 0.833</td>
                    </tr>
                    <tr>
                      <td className="mono">t = 2</td>
                      <td className="mono">5</td>
                      <td className="mono">0</td>
                      <td className="mono" style={{ color: 'var(--accent)' }}>1</td>
                      <td className="mono">1 - 0/5 = 1.000</td>
                      <td className="mono">0.833 (flat!)</td>
                    </tr>
                    <Fragment index={1}>
                      <tr className="state-trace-row changed">
                        <td className="mono">t = 3</td>
                        <td className="mono">4 (5 - 1 cens!)</td>
                        <td className="mono">2</td>
                        <td className="mono">0</td>
                        <td className="mono">1 - 2/4 = 0.500</td>
                        <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                          0.833 × 0.500 = 0.417
                        </td>
                      </tr>
                    </Fragment>
                    <Fragment index={2}>
                      <tr>
                        <td className="mono">t = 6 (after cens at 4)</td>
                        <td className="mono">1 (4 - 2 - 1)</td>
                        <td className="mono">1</td>
                        <td className="mono">0</td>
                        <td className="mono">1 - 1/1 = 0.000</td>
                        <td className="mono">0.417 × 0 = 0.000</td>
                      </tr>
                    </Fragment>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>t = 2</code> and <code>t = 3</code> closely! At <code>t = 2</code>, one user
                is right-censored: <code>d_2 = 0</code>, so <MathFormula tex="\hat{S}(2)" /> stays flat at{' '}
                <code>0.833</code>. When we step to <code>t = 3</code>, the risk set drops by 1 (from 5
                down to 4). Two users churn at <code>t = 3</code>, giving{' '}
                <MathFormula tex="1 - 2/4 = 0.500" /> and <MathFormula tex="\hat{S}(3) = 0.417" />!
              </p>
              <p>
                Standard errors around <MathFormula tex="\hat{S}(t)" /> come from{' '}
                <strong>Greenwood&apos;s formula</strong>:{' '}
                <MathFormula tex="\widehat{\operatorname{Var}}(\hat{S}(t)) = \hat{S}(t)^2 \sum_{t_i \le t} \frac{d_i}{n_i (n_i - d_i)}" />,
                and two Kaplan–Meier curves are compared via the <strong>log-rank test</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'km-check-slide',
          title: 'Retrieval Check: Reading Kaplan–Meier Risk Sets',
          subtitle: 'Verifying censoring mechanics and Greenwood variance behavior',
          tag: 'Retrieval Check',
          takeaway:
            'Censored subjects drop out of future denominators n_t, widening tail confidence intervals.',
          visual: (
            <CheckQuestion
              prompt="At month 5, 10 users remain at risk in a Kaplan–Meier curve (S(4) = 0.60). During month 5, 4 users are right-censored (study ends for their cohort) and 0 users churn; then at month 6, 3 of the remaining users churn. What is S(6)?"
              options={[
                { id: 'a', label: '0.60 × (1 - 3/10) = 0.42' },
                { id: 'b', label: '0.60 × (1 - 7/10) = 0.18' },
                { id: 'c', label: '0.60 × (1 - 3/6) = 0.30 (the 4 censored users leave n_6, leaving n_6 = 6 at risk)' },
                { id: 'd', label: '0.60 (unchanged because censoring cancels churn)' },
              ]}
              correctId="c"
              explanation="At month 5, 0 churns means S(5) stays 0.60. Then the 4 right-censored users exit the risk set before month 6, leaving n_6 = 10 - 4 = 6 users at risk. With 3 churns out of 6, S(6) = 0.60 * (1 - 3/6) = 0.30."
            />
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>Greenwood&apos;s SE</strong> explodes in the right tail as{' '}
                <MathFormula tex="n_i" /> shrinks to 1–5 users: never interpret late-horizon Kaplan–Meier
                drops on tiny tail risk sets without plotting confidence bands or truncation horizons!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cox-proportional-hazards',
      number: '4.2.2',
      title: 'Cox Proportional Hazards & Production Pitfalls',
      depth: 'internals',
      summary:
        'Semiparametric Cox PH hazard ratios, worked partial-likelihood calculation, checking PH assumptions, and avoiding immortal time bias.',
      terms: ['Cox Proportional Hazards', 'Baseline Hazard h0(t)', 'Hazard Ratio', 'Partial Likelihood', 'Immortal Time Bias'],
      slides: [
        {
          id: 'cox-ph-equation-and-diagram',
          title: 'Cox Proportional Hazards: Covariates Without Parametric Time Shapes',
          subtitle: 'Separating baseline hazard h0(t) from covariate hazard ratios exp(Xβ)',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'Cox PH lets baseline churn hazard h0(t) take ANY shape over time while estimating multiplicative hazard ratios exp(β) via partial likelihood.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Cox Proportional Hazards Specification (1972)</div>
                <MathFormula
                  tex={String.raw`h(t \mid X_i) = h_0(t)\,\exp(\beta_1 x_{i1} + \dots + \beta_p x_{ip})`}
                  display
                />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="h_0(t)" /> is an arbitrary, unspecified{' '}
                  <strong>baseline hazard</strong> common to all users, and{' '}
                  <MathFormula tex="\text{HR}_j = e^{\beta_j}" /> is the{' '}
                  <strong>Hazard Ratio</strong> for covariate <MathFormula tex="j" /> (e.g.,{' '}
                  <MathFormula tex="\beta_1 = -0.40 \implies e^{-0.40} = 0.67" />, a 33% lower churn
                  hazard at every tenure <MathFormula tex="t" />).
                </p>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Proportional?</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For two users <MathFormula tex="A, B" />, the ratio{' '}
                      <MathFormula tex="h(t|X_A)/h(t|X_B) = \exp((X_A - X_B)\beta)" /> is{' '}
                      <strong>constant in t</strong>—<MathFormula tex="h_0(t)" /> cancels out completely!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Testing the PH Assumption</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Check <strong>Schoenfeld residuals</strong> vs. time (or crossing{' '}
                      <MathFormula tex="\ln(-\ln S(t))" /> curves). If violated (e.g., annual plans
                      only cut churn at month 1, not month 12), stratify <MathFormula tex="h_0(t)" /> or
                      add time-varying interactions <MathFormula tex="\beta(t)" />!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Immortal Time Bias in Product Churn Studies!">
                  If you label users as <code>used_feature = 1</code> whenever they try a feature{' '}
                  <em>at any time before churning</em>, users who churned on Day 2 never had time to try
                  it—making the feature look miraculously protective! Always encode post-signup adoption
                  as a <strong>time-varying covariate</strong> <MathFormula tex="x_i(t)" /> (0 before
                  first use, 1 after) or use a Day-7 landmark cohort.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Immortal Time Bias</strong> is one of the highest-impact traps in subscription
                data science. Imagine a VP asking: <em>&ldquo;Users who invite a teammate retain 4x
                better—should we force invites?&rdquo;</em> Even if invites did zero causal good, someone
                who survives 6 months has 180 days to invite a teammate, whereas someone who cancels on
                Day 1 has 1 day! Encoding adoption as a static binary column guarantees fake retention
                lift; time-varying Cox or landmarking fixes it.
              </p>
            </>
          ),
        },
        {
          id: 'cox-partial-likelihood-worked',
          title: 'Worked Cox Partial Likelihood Calculation (3 Subjects)',
          subtitle: 'How h0(t) cancels out inside Cox’s partial likelihood at each churn event',
          tag: 'Derivation & Math',
          takeaway:
            'At each churn time t_j, Cox asks: given someone in risk set R(t_j) churned, what is the probability it was subject i?',
          visual: (
            <Derivation
              title="3-Subject Cox Partial Likelihood: User A (x=1, churns t=2), User B (x=0, churns t=5), User C (x=0, cens t=6)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Partial likelihood contribution at each observed churn time',
                  tex: String.raw`\mathcal{L}(\beta) = \prod_{j:\,\delta_j=1} \frac{h_0(t_j)\,e^{\beta x_j}}{\sum_{k \in R(t_j)} h_0(t_j)\,e^{\beta x_k}} = \prod_{j:\,\delta_j=1} \frac{e^{\beta x_j}}{\sum_{k \in R(t_j)} e^{\beta x_k}}`,
                  note: 'Baseline hazard h0(t_j) appears in both numerator and denominator at time t_j and cancels identically!',
                },
                {
                  label: 'Event 1 at t = 2: User A (x=1) churns; Risk set R(2) = {A, B, C}',
                  tex: String.raw`\mathcal{L}_1(\beta) = \frac{e^{\beta \cdot 1}}{e^{\beta \cdot 1} + e^{\beta \cdot 0} + e^{\beta \cdot 0}} = \frac{e^{\beta}}{e^{\beta} + 2}`,
                  note: 'All three users were active at t=2.',
                },
                {
                  label: 'Event 2 at t = 5: User B (x=0) churns; Risk set R(5) = {B, C}',
                  tex: String.raw`\mathcal{L}_2(\beta) = \frac{e^0}{e^0 + e^0} = \frac{1}{2}, \quad \text{so } \mathcal{L}(\beta) = \frac{e^\beta}{2(e^\beta + 2)}`,
                  note: 'Notice User C (censored at t=6) contributed to both denominators without ever needing a churn date!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the risk set works in Cox partial likelihood: only{' '}
                <em>observed events</em> generate product factors, while <em>censored</em> users sit in
                every denominator up until their censoring time. Maximizing{' '}
                <MathFormula tex="\ln \mathcal{L}(\beta)" /> via Newton–Raphson gives{' '}
                <MathFormula tex="\hat{\beta}" /> and sandwich/information-matrix SEs without ever
                assuming Weibull, Exponential, or Gompertz baseline shapes!
              </p>
            </>
          ),
        },
        {
          id: 'cox-check-slide',
          title: 'Retrieval Check: Cox Hazard Ratios & Immortal Time Bias',
          subtitle: 'Interpreting exp(β) and spotting time-dependent confounding',
          tag: 'Retrieval Check',
          takeaway:
            'Never use future post-baseline milestones as static time-zero predictors in survival models.',
          visual: (
            <CheckQuestion
              prompt="You fit a Cox PH model for monthly subscription cancellation using a static indicator X = 1 if a customer EVER reached 'Power User' status at any point during their first year. You get Hazard Ratio HR = exp(beta) = 0.22 (p < 0.001). Why is 0.22 heavily biased?"
              options={[
                {
                  id: 'a',
                  label: 'Because Cox PH requires a Weibull baseline hazard',
                },
                {
                  id: 'b',
                  label: 'Because of Immortal Time Bias: users had to survive long enough to reach Power User status, artificially giving X=1 users guaranteed survival time before their milestone',
                },
                {
                  id: 'c',
                  label: 'Because HR = 0.22 means Power Users churn 22% faster than non-power users',
                },
                {
                  id: 'd',
                  label: 'Because right-censored users must be deleted before fitting Cox PH',
                },
              ]}
              correctId="b"
              explanation="Assigning X=1 at t=0 based on a future event (reaching Power User status months later) makes those users 'immortal' during the months before they hit the milestone—biasing HR strongly below 1.0 (0.22 falsely claims a 78% hazard drop). Fix this via time-varying covariates X(t) or landmarking at a fixed early window (e.g., Week-1 usage)."
            />
          ),
          notes: (
            <>
              <p>
                Notice also the interpretation check in Option C: <MathFormula tex="\text{HR} = 0.22" />{' '}
                means 0.22&times; the baseline hazard (i.e. a <strong>78% reduction</strong> in
                instantaneous churn hazard), whereas <MathFormula tex="\text{HR} = 1.22" /> would mean a
                22% higher churn hazard.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
