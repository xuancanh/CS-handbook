import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function DagThreeBlocksSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three Pearl causal DAG motifs: Chain (Mediator), Fork (Confounder), and Collider (Berkson Bias)"
    >
      <defs>
        <marker id="ch5Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="ch5ArrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ch5ArrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Panel 1: Chain */}
      <rect x="12" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="139" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Chain (Mediator): T → M → Y
      </text>
      <text x="139" y="47" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Unconditioned: OPEN | Conditioned on M: BLOCKED
      </text>
      <rect x="28" y="88" width="56" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="56" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">T</text>
      <rect x="111" y="88" width="56" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="139" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">M</text>
      <rect x="194" y="88" width="56" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="222" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Y</text>
      <line x1="86" y1="105" x2="108" y2="105" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ch5ArrOk)" />
      <line x1="169" y1="105" x2="191" y2="105" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ch5ArrOk)" />
      <rect x="26" y="148" width="226" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="139" y="166" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--accent)">
        Do NOT control for M if estimating
      </text>
      <text x="139" y="180" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Total Effect (causes over-control bias!)
      </text>

      {/* Panel 2: Fork */}
      <rect x="283" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Fork (Confounder): T ← Z → Y
      </text>
      <text x="410" y="47" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Unconditioned: OPEN | Conditioned on Z: BLOCKED
      </text>
      <rect x="382" y="60" width="56" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Z</text>
      <rect x="303" y="104" width="56" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="331" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">T</text>
      <rect x="461" y="104" width="56" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="489" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Y</text>
      <line x1="392" y1="92" x2="355" y2="106" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#ch5ArrDanger)" />
      <line x1="428" y1="92" x2="465" y2="106" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#ch5ArrDanger)" />
      <rect x="297" y="148" width="226" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="166" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--warn)">
        MUST condition on Z to block
      </text>
      <text x="410" y="180" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        spurious backdoor association
      </text>

      {/* Panel 3: Collider */}
      <rect x="554" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="681" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        3. Collider (Trap): T → C ← Y
      </text>
      <text x="681" y="47" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Unconditioned: BLOCKED | Conditioned on C: OPEN!
      </text>
      <rect x="653" y="60" width="56" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="681" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">C</text>
      <rect x="574" y="104" width="56" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="602" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">T</text>
      <rect x="732" y="104" width="56" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="760" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Y</text>
      <line x1="622" y1="106" x2="656" y2="90" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#ch5Arr)" />
      <line x1="740" y1="106" x2="706" y2="90" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#ch5Arr)" />
      <rect x="568" y="148" width="226" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="681" y="166" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--danger)">
        NEVER filter or control for collider C
      </text>
      <text x="681" y="180" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        (or its descendants) — opens bias!
      </text>
    </svg>
  );
}

function PropensityOverlapSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Propensity score overlap showing treated and control propensity distributions, positivity violation tail, and IPW reweighting"
    >
      <rect x="14" y="10" width="446" height="185" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Propensity Score e(x) = P(T = 1 | X = x) &amp; Positivity Overlap
      </text>
      <text x="30" y="47" fontSize="9.3" fill="var(--text-muted)">
        Common support requires 0 &lt; e(x) &lt; 1 everywhere; near-zero e(x) explodes 1/e(x) weights
      </text>

      <line x1="42" y1="154" x2="438" y2="154" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Control density (left-shifted) */}
      <path
        d="M 46 154 C 72 150 96 76 142 74 C 188 72 224 134 294 152 L 46 154 Z"
        fill="var(--teal-soft)"
        fillOpacity="0.65"
        stroke="var(--teal)"
        strokeWidth="2"
      />
      {/* Treated density (right-shifted) */}
      <path
        d="M 164 154 C 216 144 260 72 316 74 C 364 76 392 140 428 154 L 164 154 Z"
        fill="var(--accent-soft)"
        fillOpacity="0.55"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      {/* Danger tail */}
      <rect x="380" y="122" width="52" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="406" y="140" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">e(x)→1</text>
      <text x="135" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">Control (T=0)</text>
      <text x="320" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">Treated (T=1)</text>
      <text x="46" y="170" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">e(x) = 0</text>
      <text x="240" y="170" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Common Support Region</text>
      <text x="434" y="170" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">e(x) = 1</text>

      {/* Right panel: Doubly Robust AIPW */}
      <rect x="476" y="10" width="330" height="185" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="492" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. How Doubly Robust AIPW Combines Models
      </text>
      <rect x="492" y="52" width="298" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="641" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        1. Outcome Regression μ̂₁(x) − μ̂₀(x)
      </text>
      <text x="641" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Predicts counterfactual Y under both arms
      </text>

      <rect x="492" y="98" width="298" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="641" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        2. IPW Residual Correction via ê(x)
      </text>
      <text x="641" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Reweights residuals T(Y−μ̂₁)/ê − (1−T)(Y−μ̂₀)/(1−ê)
      </text>

      <rect x="492" y="144" width="298" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="641" y="160" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Two Chances to Be Unbiased!
      </text>
      <text x="641" y="174" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Consistent if EITHER μ̂ₜ(x) OR ê(x) is right
      </text>
    </svg>
  );
}

export const potentialOutcomesAndDagsTopic: Topic = {
  id: 'ds-05-potential-outcomes-dags',
  number: '5.1',
  title: 'Potential Outcomes, Causal DAGs & Doubly Robust Estimation',
  summary:
    'Neyman–Rubin Potential Outcomes, Pearl Structural Causal Models and DAG path tracing (Chain, Fork, Collider, Backdoor & Frontdoor criteria), Propensity Scores, Inverse Probability Weighting (IPW), and Doubly Robust Augmented IPW (AIPW) / Double Machine Learning.',
  status: 'ready',
  sections: [
    {
      id: 'ds-05-potential-outcomes-dags-sec',
      number: '5.1.1',
      title: 'Neyman–Rubin Potential Outcomes & Pearl Causal DAGs',
      depth: 'concept',
      summary:
        'Why correlation fails in observational data, how Potential Outcomes define causal estimands (ATE, ATT) and Selection Bias, and how Pearl DAGs isolate confounders while avoiding collider bias.',
      prerequisites: [
        'Chapter 3 (Simpson’s Paradox & Berkson’s Paradox)',
        'Chapter 4 (Conditional Expectation & Variance)',
      ],
      terms: [
        'Potential Outcomes (Y(1), Y(0))',
        'ATE & ATT',
        'Conditional Ignorability & Positivity',
        'SUTVA',
        'Backdoor & Frontdoor Criteria',
        'Collider Bias',
      ],
      slides: [
        {
          id: 'ds-05-po-primer',
          title: 'The Fundamental Problem of Causal Inference & Vocabulary Primer',
          subtitle:
            'Why observing a treated user means never observing their untreated counterfactual—and the vocabulary used to bridge the gap',
          tag: 'Concept · Primer',
          fragments: 2,
          takeaway:
            'Observational differences equal True ATT plus Selection Bias; causal inference specifies the exact assumptions required to make Selection Bias equal zero.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Do Push Notifications Cause Retention?</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  In observational logs, users who enabled push notifications (<MathFormula tex="T_i = 1" />) have{' '}
                  <strong>72%</strong> 30-day retention, whereas users without push (<MathFormula tex="T_i = 0" />) have{' '}
                  <strong>40%</strong> retention. Does sending push notifications cause a +32 percentage point lift, or do
                  highly engaged power users simply opt into push more often?
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Neyman–Rubin Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Potential Outcomes <MathFormula tex="Y_i(1), Y_i(0)" />:</strong> User <MathFormula tex="i" />’s
                        outcome if treated (<MathFormula tex="T=1" />) vs. untreated (<MathFormula tex="T=0" />). Only one is ever
                        observed: <MathFormula tex="Y_i = T_i Y_i(1) + (1-T_i) Y_i(0)" />.
                      </li>
                      <li>
                        <strong>ATE (<MathFormula tex="\tau_{\text{ATE}}" />):</strong> Average Treatment Effect across the whole
                        population, <MathFormula tex="\mathbb{E}[Y_i(1) - Y_i(0)]" />.
                      </li>
                      <li>
                        <strong>ATT (<MathFormula tex="\tau_{\text{ATT}}" />):</strong> Average effect specifically on those who
                        actually got treated, <MathFormula tex="\mathbb{E}[Y_i(1) - Y_i(0) \mid T_i = 1]" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Three Identification Pillars
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Conditional Ignorability (Unconfoundedness):</strong>{' '}
                        <MathFormula tex="(Y_i(1), Y_i(0)) \perp T_i \mid X_i" /> — after conditioning on covariates{' '}
                        <MathFormula tex="X_i" />, treatment is as good as random.
                      </li>
                      <li>
                        <strong>Positivity (Overlap):</strong> <MathFormula tex="0 < P(T_i = 1 \mid X_i = x) < 1" /> for every
                        covariate profile <MathFormula tex="x" />.
                      </li>
                      <li>
                        <strong>SUTVA:</strong> No cross-user interference and no hidden multiple versions of treatment.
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
                Notice the algebraic identity that explains why raw observational comparisons mislead product teams:
              </p>
              <MathFormula
                tex="\underbrace{\mathbb{E}[Y \mid T=1] - \mathbb{E}[Y \mid T=0]}_{\text{Naive difference (+32 pp)}} = \underbrace{\mathbb{E}[Y(1) - Y(0) \mid T=1]}_{\text{ATT}} + \underbrace{\bigl(\mathbb{E}[Y(0) \mid T=1] - \mathbb{E}[Y(0) \mid T=0]\bigr)}_{\text{Selection Bias}}"
                display
              />
              <p>
                In the push-notification example, users who opt into push would have retained at a much higher rate{' '}
                <em>even without receiving notifications</em> (<MathFormula tex="\mathbb{E}[Y(0) \mid T=1] > \mathbb{E}[Y(0) \mid T=0]" />
                ). Every causal method in this chapter exists to make that Selection Bias term vanish—either via explicit
                conditioning on covariates <MathFormula tex="X" /> (DAGs/IPW/AIPW) or structural designs (DID, Synthetic
                Control, RDD, IV).
              </p>
            </>
          ),
          terms: ['Potential Outcomes (Y(1), Y(0))', 'ATE & ATT', 'Conditional Ignorability & Positivity', 'SUTVA'],
        },
        {
          id: 'ds-05-pearl-dag-motifs',
          title: 'Pearl Causal DAGs: Chain, Fork, and Collider',
          subtitle:
            'Tracing information flow across directed acyclic graphs to decide which variables must be adjusted for—and which must never be touched',
          tag: 'Concept · DAGs',
          fragments: 2,
          takeaway:
            'Conditioning blocks Forks and Chains (good for confounders, bad for mediators) but OPENS Colliders, creating fake bias out of thin air.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <DagThreeBlocksSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Arrows Tell You What Regression Cannot</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A Fork (<MathFormula tex="T \leftarrow Z \rightarrow Y" />) and a Collider (<MathFormula tex="T \rightarrow C \leftarrow Y" />)
                      can generate <strong>identical joint distributions</strong> if you ignore arrow direction, yet one demands
                      conditioning on <MathFormula tex="Z" /> while the other forbids conditioning on <MathFormula tex="C" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Rule of Thumb for Kitchen-Sink Regressions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      “Throw every column in the warehouse into the regression” fails whenever any column is a{' '}
                      <strong>post-treatment mediator</strong> or a <strong>collider</strong> (e.g., conditioning on app crashes,
                      checkout completion, or survival).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three panels above from left to right:
              </p>
              <ol>
                <li>
                  <strong>Chain (<MathFormula tex="T \to M \to Y" />):</strong> Treatment causes mediator <MathFormula tex="M" />,
                  which causes <MathFormula tex="Y" /> (e.g., Search Ranking Change <MathFormula tex="\to" /> Click-Through Rate{' '}
                  <MathFormula tex="\to" /> Purchase). Conditioning on <MathFormula tex="M" /> blocks the causal effect you want
                  to measure!
                </li>
                <li>
                  <strong>Fork (<MathFormula tex="T \leftarrow Z \to Y" />):</strong> Common cause <MathFormula tex="Z" /> (e.g.,
                  user intent or disease severity) drives both <MathFormula tex="T" /> and <MathFormula tex="Y" />. The backdoor
                  path is open until you condition on <MathFormula tex="Z" />.
                </li>
                <li>
                  <strong>Collider (<MathFormula tex="T \to C \leftarrow Y" />):</strong> Both <MathFormula tex="T" /> and{' '}
                  <MathFormula tex="Y" /> cause <MathFormula tex="C" />. Unconditionally, <MathFormula tex="T" /> and{' '}
                  <MathFormula tex="Y" /> are independent (the path is blocked at the head-to-head arrows{' '}
                  <MathFormula tex="\to C \leftarrow" />). As soon as you filter or condition on <MathFormula tex="C=1" />,
                  knowing <MathFormula tex="T" /> gives information about <MathFormula tex="Y" /> (“explaining away”), inducing
                  spurious correlation!
                </li>
              </ol>
            </>
          ),
          terms: ['Backdoor & Frontdoor Criteria', 'Collider Bias'],
        },
        {
          id: 'ds-05-dag-worked-example',
          title: 'Step-by-Step Worked Example: Collider Bias & Frontdoor Adjustment',
          subtitle:
            'Hand-calculating how conditioning on a collider flips a zero causal effect negative, plus solving an unmeasured confounder via Frontdoor',
          tag: 'Mechanism · Worked Math',
          fragments: 2,
          takeaway:
            'When a confounder U is unmeasured, the Frontdoor Criterion uses a measured mediator M unaffected by U to recover P(Y | do(T)) in two exact steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">A. Tiny-Table Collider Bias (400 Applicants)</div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose Coding (<MathFormula tex="T \in \{0,1\}" />) and Product Sense (<MathFormula tex="Y \in \{0,1\}" />)
                      are <strong>independent</strong> coin flips (50% each, so 100 people in each of the 4 cells). A company
                      hires (<MathFormula tex="C=1" />) anyone with <MathFormula tex="T=1" /> OR <MathFormula tex="Y=1" /> (300 hired):
                    </p>
                    <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                      <thead>
                        <tr>
                          <th>Cell</th>
                          <th>Total</th>
                          <th>Hired (<MathFormula tex="C=1" />)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><MathFormula tex="T=1, Y=1" /></td>
                          <td>100</td>
                          <td>100</td>
                        </tr>
                        <tr>
                          <td><MathFormula tex="T=1, Y=0" /></td>
                          <td>100</td>
                          <td>100</td>
                        </tr>
                        <tr>
                          <td><MathFormula tex="T=0, Y=1" /></td>
                          <td>100</td>
                          <td>100</td>
                        </tr>
                        <tr className="state-trace-row fault">
                          <td><MathFormula tex="T=0, Y=0" /></td>
                          <td>100</td>
                          <td>0 (Rejected!)</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ margin: '0.45rem 0 0', fontSize: '0.79rem', color: 'var(--danger)' }}>
                      Among ALL 400: <MathFormula tex="P(Y=1|T=1) - P(Y=1|T=0) = 0.50 - 0.50 = 0" />.<br />
                      Among HIRED (<MathFormula tex="C=1" />): <MathFormula tex="P(Y=1|T=1,C=1) = \frac{100}{200} = 0.50" /> vs.{' '}
                      <MathFormula tex="P(Y=1|T=0,C=1) = \frac{100}{100} = 1.00 \implies \mathbf{-0.50}" />!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      B. Frontdoor Worked Math (Unmeasured U)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose DAG is <MathFormula tex="T \to M \to Y" /> with unmeasured confounder{' '}
                      <MathFormula tex="T \leftarrow U \rightarrow Y" /> (no edge <MathFormula tex="U \to M" />). Example:
                      Feature Prompt (<MathFormula tex="T" />) <MathFormula tex="\to" /> Onboarding Completed (
                      <MathFormula tex="M" />) <MathFormula tex="\to" /> Paid Conversion (<MathFormula tex="Y" />).
                    </p>
                    <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Step 1 (<MathFormula tex="T \to M" />):</strong> No backdoor into <MathFormula tex="M" /> exists
                        because <MathFormula tex="T \leftarrow U \to Y \leftarrow M" /> collides at <MathFormula tex="Y" />! So{' '}
                        <MathFormula tex="P(M=1|do(T=1)) = P(M=1|T=1) = 0.80" /> and <MathFormula tex="P(M=1|do(T=0)) = 0.30" />.
                      </li>
                      <li>
                        <strong>Step 2 (<MathFormula tex="M \to Y" />):</strong> Conditioning on <MathFormula tex="T" /> blocks the
                        backdoor <MathFormula tex="M \leftarrow T \leftarrow U \to Y" />. Suppose adjusting for <MathFormula tex="T" />{' '}
                        gives <MathFormula tex="P(Y=1|do(M=1)) = 0.50" /> and <MathFormula tex="P(Y=1|do(M=0)) = 0.10" />.
                      </li>
                      <li>
                        <strong>Combine:</strong> <MathFormula tex="P(Y=1|do(T=1)) = 0.80(0.50) + 0.20(0.10) = 0.42" />; for{' '}
                        <MathFormula tex="T=0" />: <MathFormula tex="0.30(0.50) + 0.70(0.10) = 0.22" />. True ATE ={' '}
                        <strong style={{ color: 'var(--ok)' }}>+0.20</strong>!
                      </li>
                    </ol>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Frontdoor works even when <MathFormula tex="U" /> is completely unobserved: the backdoor path from{' '}
                <MathFormula tex="T" /> to <MathFormula tex="Y" /> passes through <MathFormula tex="U" />, which has{' '}
                <em>no direct arrow into the mediator</em> <MathFormula tex="M" />. Thus we estimate the first leg{' '}
                <MathFormula tex="P(M \mid do(T))" /> directly, estimate the second leg <MathFormula tex="P(Y \mid do(M))" /> by
                controlling for <MathFormula tex="T" /> (which blocks <MathFormula tex="M \leftarrow T \leftarrow U \to Y" />), and
                chain them via the law of total probability.
              </p>
              <Callout kind="pitfall" title="Frontdoor Fragility in Practice">
                Frontdoor requires that <strong>zero</strong> unmeasured confounders affect <MathFormula tex="M" /> and{' '}
                <MathFormula tex="Y" /> simultaneously, and that <strong>100%</strong> of <MathFormula tex="T" />’s effect on{' '}
                <MathFormula tex="Y" /> flows through <MathFormula tex="M" />. Always audit whether <MathFormula tex="U \to M" />{' '}
                or a direct <MathFormula tex="T \to Y" /> bypass exists before deploying Frontdoor in production.
              </Callout>
            </>
          ),
        },
        {
          id: 'ds-05-dsep-backdoor-check',
          title: 'Formal d-Separation, Backdoor Adjustment & Retrieval Check',
          subtitle:
            'Exact do-calculus backdoor formula and verifying your intuition on collider vs. confounder adjustment',
          tag: 'Internals · d-Separation',
          takeaway:
            'A set Z satisfies the Backdoor Criterion relative to (T, Y) iff Z contains no descendants of T and blocks every path between T and Y with an arrow into T.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formal Backdoor &amp; Frontdoor Equations</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div style={{ minWidth: 0, padding: '0.6rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      Backdoor Adjustment Formula
                    </div>
                    <MathFormula tex="P(Y=y \mid do(T=t)) = \sum_z P(Y=y \mid T=t, Z=z)\,P(Z=z)" display />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Valid when <MathFormula tex="Z" /> blocks all backdoor paths and includes no descendants of <MathFormula tex="T" />.
                    </div>
                  </div>
                  <div style={{ minWidth: 0, padding: '0.6rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--teal)', marginBottom: '0.25rem' }}>
                      Frontdoor Adjustment Formula
                    </div>
                    <MathFormula tex="P(y \mid do(t)) = \sum_m P(m \mid t) \sum_{t'} P(y \mid m, t')\,P(t')" display />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Valid when <MathFormula tex="M" /> intercepts all directed <MathFormula tex="T \to Y" /> paths and has no unblocked backdoor from <MathFormula tex="T" />.
                    </div>
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="You evaluate whether a new LLM Coding Assistant (T) improves Engineer Retention (Y). On-call Burnout (U) drives both tool adoption and churn. You also measure Weekly PR Count (M), which is caused by both T and Y (wait: suppose T improves PRs, and retained engineers have higher PRs, so T -> M <- Y). Should you adjust for Weekly PR Count M?"
                scenario="DAG edges: U -> T, U -> Y, T -> M, Y -> M (U is unobserved)."
                options={[
                  { id: 'a', label: 'Yes — adjusting for M proxies U and reduces variance.' },
                  { id: 'b', label: 'No — M is a collider (T → M ← Y); adjusting for M opens a new spurious bias path.' },
                  { id: 'c', label: 'Yes — M satisfies the Frontdoor Criterion between T and Y.' },
                  { id: 'd', label: 'Only adjust for M if the regression R² increases.' },
                ]}
                correctId="b"
                explanation="Because both T and Y point INTO M (T -> M <- Y), M is a collider, NOT a mediator! Conditioning on M opens a non-causal path T -> M <- Y on top of the already open backdoor T <- U -> Y, compounding bias. Higher R² does not imply causal validity."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>d-Separation</strong> formalizes path blocking in any DAG: a path <MathFormula tex="p" /> between{' '}
                <MathFormula tex="T" /> and <MathFormula tex="Y" /> is <em>d-separated</em> (blocked) by conditioning set{' '}
                <MathFormula tex="Z" /> if and only if <MathFormula tex="p" /> contains either (1) a chain or fork whose middle node
                is in <MathFormula tex="Z" />, OR (2) a collider <MathFormula tex="A \to C \leftarrow B" /> such that neither{' '}
                <MathFormula tex="C" /> nor any descendant of <MathFormula tex="C" /> is in <MathFormula tex="Z" />.
              </p>
              <Callout kind="invariant" title="M-Bias Warning">
                Even a <em>pre-treatment</em> variable can be a collider! In an M-graph (<MathFormula tex="T \leftarrow U_1 \to M \leftarrow U_2 \to Y" />),
                conditioning on pre-treatment <MathFormula tex="M" /> opens the collider path between <MathFormula tex="U_1" /> and{' '}
                <MathFormula tex="U_2" />. Always draw the DAG before selecting adjustment covariates.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Causality: Models, Reasoning, and Inference (2nd ed.)',
              authors: 'J. Pearl',
              venue: 'Cambridge University Press',
              year: 2009,
              note: 'Foundational text on Structural Causal Models, d-separation, backdoor/frontdoor criteria, and do-calculus.',
            },
          ],
        },
      ],
    },
    {
      id: 'ds-05-ipw-aipw-dml',
      number: '5.1.2',
      title: 'Propensity Scores, IPW & Doubly Robust Estimation (AIPW)',
      depth: 'mechanism',
      summary:
        'Compressing high-dimensional confounders X into a scalar propensity score e(X), weighting pseudo-populations via IPW/Hájek weights, and achieving double robustness via AIPW and Double/Debiased ML.',
      prerequisites: ['Section 5.1.1 (Conditional Ignorability, Positivity, Backdoor Adjustment)'],
      terms: [
        'Propensity Score e(X)',
        'Inverse Probability Weighting (IPW)',
        'Hájek Stabilized Weights',
        'Doubly Robust (AIPW)',
        'Double/Debiased Machine Learning (DML)',
      ],
      slides: [
        {
          id: 'ds-05-ipw-primer',
          title: 'Why Propensity Scores? The Curse of Dimensionality & Vocabulary',
          subtitle:
            'Collapsing 50 confounding features into one scalar probability e(X) while guarding against extreme weights',
          tag: 'Mechanism · Primer',
          fragments: 2,
          takeaway:
            'By Rosenbaum–Rubin (1983), if treatment is unconfounded given X, it is also unconfounded given the 1D propensity score e(X) = P(T=1 | X).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Stratification Explodes With Features</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Suppose 20 user attributes <MathFormula tex="X" /> confound feature adoption (country, plan tier, tenure, OS,
                  historical spend…). Exact subclassification into 3 bins per feature needs{' '}
                  <MathFormula tex="3^{20} \approx 3.49 \times 10^9" /> cells—almost every cell will lack either a treated or
                  control user!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Propensity &amp; IPW Definitions</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Propensity Score <MathFormula tex="e(x)" />:</strong>{' '}
                        <MathFormula tex="P(T_i = 1 \mid X_i = x)" /> — probability of receiving treatment given covariates.
                      </li>
                      <li>
                        <strong>IPW Weight:</strong> Treated units get weight <MathFormula tex="w_i = 1/\hat{e}(X_i)" />; control
                        units get <MathFormula tex="w_i = 1/(1 - \hat{e}(X_i))" />, upweighting rare counterfactual matches.
                      </li>
                      <li>
                        <strong>Hájek (Normalized) IPW:</strong> Divides by the sum of weights <MathFormula tex="\sum w_i" /> per
                        arm so weights sum to 1, dramatically lowering finite-sample variance.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. AIPW &amp; Overlap Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Outcome Model <MathFormula tex="\hat{\mu}_t(x)" />:</strong> Regression/ML estimate of{' '}
                        <MathFormula tex="\mathbb{E}[Y \mid T=t, X=x]" />.
                      </li>
                      <li>
                        <strong>Doubly Robust (AIPW):</strong> Combines <MathFormula tex="\hat{\mu}_t(x)" /> with IPW-weighted
                        prediction residuals.
                      </li>
                      <li>
                        <strong>Positivity Trim / Overlap Weights:</strong> Dropping <MathFormula tex="\hat{e}(x) \notin [0.05, 0.95]" />{' '}
                        or using overlap weights <MathFormula tex="e(x)(1-e(x))" /> prevents variance blowup.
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
                Think of IPW as building a <strong>weighted pseudo-population</strong> where every covariate profile{' '}
                <MathFormula tex="x" /> has equal representation in Treated and Control. If a user type has{' '}
                <MathFormula tex="e(x) = 0.20" /> (only 1 in 5 gets treated), each treated user of that type represents{' '}
                <MathFormula tex="1 / 0.20 = 5" /> users in the target population.
              </p>
              <Callout kind="production" title="Calibration Matters More Than AUC for Propensity Models">
                Never judge a propensity model by ROC-AUC! A perfect AUC (<MathFormula tex="\approx 0.99" />) actually signals a{' '}
                <strong>Positivity violation</strong> (<MathFormula tex="\hat{e}(x) \to 0 \text{ or } 1" />), causing IPW weights
                to explode. Evaluate propensity models by <strong>covariate balance</strong> (Standardized Mean Difference{' '}
                <MathFormula tex="\text{SMD} < 0.1" /> after weighting) and probability calibration.
              </Callout>
            </>
          ),
          terms: ['Propensity Score e(X)', 'Inverse Probability Weighting (IPW)', 'Hájek Stabilized Weights'],
        },
        {
          id: 'ds-05-ipw-aipw-visual',
          title: 'Propensity Overlap & How AIPW Orthogonalizes Errors',
          subtitle:
            'Visualizing common support failure modes alongside the two-model Augmented IPW architecture',
          tag: 'Mechanism · Visual',
          takeaway:
            'AIPW adds IPW-weighted outcome residuals to direct regression predictions, canceling bias whenever either the propensity model or the outcome model is well-specified.',
          visual: <PropensityOverlapSvg />,
          notes: (
            <>
              <p>
                Examine both panels carefully:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Overlap):</strong> Notice the dashed red tail near <MathFormula tex="e(x) \to 1" />. Here,
                  treated units exist without comparable control units (e.g., enterprise accounts that almost always receive
                  white-glove onboarding). Trying to estimate <MathFormula tex="1/(1-e(x))" /> for a single control unit with{' '}
                  <MathFormula tex="e(x)=0.99" /> assigns it a weight of <strong>100</strong>, letting one noisy observation
                  dominate the entire ATE estimate.
                </li>
                <li>
                  <strong>Panel B (AIPW):</strong> Notice why AIPW is the gold standard in observational causal inference. It
                  starts with direct regression <MathFormula tex="\hat{\mu}_1(X_i) - \hat{\mu}_0(X_i)" /> (low variance, but
                  biased if <MathFormula tex="\hat{\mu}_t" /> omits nonlinear terms), then adds an IPW-weighted bias correction
                  over the residuals <MathFormula tex="Y_i - \hat{\mu}_t(X_i)" />. If <MathFormula tex="\hat{\mu}_t" /> is exact,
                  the residuals have mean zero; if <MathFormula tex="\hat{e}" /> is exact, the IPW correction exactly cancels the
                  outcome model’s bias!
                </li>
              </ul>
            </>
          ),
          terms: ['Doubly Robust (AIPW)'],
        },
        {
          id: 'ds-05-aipw-worked-example',
          title: 'Hand Calculation: IPW Weight Explosion vs. AIPW Stabilization',
          subtitle:
            'Computing Horvitz–Thompson IPW, Hájek IPW, and AIPW by hand on a 4-user dataset',
          tag: 'Mechanism · Worked Math',
          fragments: 2,
          takeaway:
            'Stabilized Hájek normalization fixes unnormalized weight sums in small samples, while AIPW stays accurate even when one nuisance model is misspecified.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">4-User Toy Dataset (True ATE = +2.0 across all users)</div>
                <table className="state-trace-table" style={{ fontSize: '0.79rem' }}>
                  <thead>
                    <tr>
                      <th>User</th>
                      <th><MathFormula tex="T_i" /></th>
                      <th><MathFormula tex="Y_i" /></th>
                      <th><MathFormula tex="\hat{e}(X_i)" /></th>
                      <th>IPW Weight <MathFormula tex="w_i" /></th>
                      <th>Outcome Model <MathFormula tex="\hat{\mu}_1, \hat{\mu}_0" /></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>1</td>
                      <td>12</td>
                      <td>0.50</td>
                      <td><MathFormula tex="1/0.50 = 2.0" /></td>
                      <td>12, 10</td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>1</td>
                      <td>10</td>
                      <td>0.20</td>
                      <td><MathFormula tex="1/0.20 = 5.0" /></td>
                      <td>10, 8</td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>0</td>
                      <td>8</td>
                      <td>0.20</td>
                      <td><MathFormula tex="1/0.80 = 1.25" /></td>
                      <td>10, 8</td>
                    </tr>
                    <tr>
                      <td>4</td>
                      <td>0</td>
                      <td>10</td>
                      <td>0.50</td>
                      <td><MathFormula tex="1/0.50 = 2.0" /></td>
                      <td>12, 10</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Horvitz–Thompson vs. Hájek IPW</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Unnormalized Horvitz–Thompson:</strong><br />
                      <MathFormula tex="\frac{1}{4}\bigl[(12\cdot 2 + 10\cdot 5) - (8\cdot 1.25 + 10\cdot 2)\bigr] = \frac{74 - 30}{4} = \mathbf{+11.0}" />{' '}
                      (Wildly off because <MathFormula tex="\sum w_T = 7 \neq 4" /> and <MathFormula tex="\sum w_C = 3.25 \neq 4" />!)<br />
                      <strong>Normalized Hájek IPW:</strong><br />
                      <MathFormula tex="\frac{74}{7} - \frac{30}{3.25} = 10.57 - 9.23 = \mathbf{+1.34}" /> (Much closer!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. AIPW Score Calculation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Each user’s AIPW pseudo-outcome is{' '}
                      <MathFormula tex="\hat{\Gamma}_i = \hat{\mu}_1(X_i)-\hat{\mu}_0(X_i) + \frac{T_i(Y_i-\hat{\mu}_1)}{\hat{e}} - \frac{(1-T_i)(Y_i-\hat{\mu}_0)}{1-\hat{e}}" />.<br />
                      Here residuals <MathFormula tex="Y_i - \hat{\mu}_{T_i} = 0" />, so for all 4 users{' '}
                      <MathFormula tex="\hat{\Gamma}_i = 2.0" /> and <MathFormula tex="\hat{\tau}_{\text{AIPW}} = \mathbf{+2.00}" />{' '}
                      (Exact!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how dramatic that small-sample discrepancy is! Even with perfect propensity scores <MathFormula tex="\hat{e}(X_i)" />,
                the unnormalized Horvitz–Thompson estimator produced <strong>+11.0</strong> on 4 rows simply because realized
                weights in the treated arm summed to 7 instead of <MathFormula tex="n=4" />. Dividing by the sum of weights
                (Hájek) fixes the scale immediately, and AIPW eliminates the residual variance altogether when{' '}
                <MathFormula tex="\hat{\mu}_t" /> is accurate.
              </p>
            </>
          ),
        },
        {
          id: 'ds-05-aipw-derivation-dml',
          title: 'Doubly Robust Proof & Double/Debiased Machine Learning (DML)',
          subtitle:
            'Proving AIPW unbiasedness step-by-step and extending it to flexible ML nuisance learners via cross-fitting',
          tag: 'SOTA · AIPW & DML',
          takeaway:
            'AIPW error equals the product of propensity error and outcome error; using K-fold cross-fitting (DML) achieves √n-consistency even with GBDTs or neural nets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Why AIPW Is Doubly Robust (Product-of-Errors Property)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Write the AIPW treated-arm potential outcome estimator',
                    tex: '\\hat{\\psi}_1 = \\frac{1}{n}\\sum_{i=1}^n \\left[ \\hat{\\mu}_1(X_i) + \\frac{T_i\\bigl(Y_i - \\hat{\\mu}_1(X_i)\\bigr)}{\\hat{e}(X_i)} \\right]',
                    note: 'The full AIPW ATE estimator subtracts the analogous control-arm expression ψ̂₀.',
                  },
                  {
                    label: 'Subtract true E[Y(1)] and rearrange conditional on X and T',
                    tex: '\\mathbb{E}[\\hat{\\psi}_1 - Y(1)] = \\mathbb{E}\\!\\left[ \\bigl(\\hat{\\mu}_1(X) - \\mu_1(X)\\bigr) \\left(1 - \\frac{T}{\\hat{e}(X)}\\right) \\right]',
                    note: 'Since E[T | X] = e(X) and E[T Y | X] = e(X) μ₁(X), substituting T·Y₁ pulls out the bias term cleanly.',
                  },
                  {
                    label: 'Take iterated expectation over T given X',
                    tex: '\\mathbb{E}[\\hat{\\psi}_1 - Y(1)] = \\mathbb{E}\\!\\left[ \\bigl(\\hat{\\mu}_1(X) - \\mu_1(X)\\bigr) \\cdot \\frac{\\hat{e}(X) - e(X)}{\\hat{e}(X)} \\right]',
                    note: 'Exact product of two errors! If EITHER μ̂₁(X) = μ₁(X) OR ê(X) = e(X), the product equals 0.',
                  },
                  {
                    label: 'DML Rate Advantage (Chernozhukov et al. 2018)',
                    tex: '\\text{Bias}(\\hat{\\tau}_{\\text{DML}}) = O\\!\\left(\\|\\hat{\\mu} - \\mu\\|_{L_2} \\cdot \\|\\hat{e} - e\\|_{L_2}\\right) = o(n^{-1/2}) \\text{ if both } o(n^{-1/4})',
                    note: 'With K-fold cross-fitting, ML models converging at just n⁻¹/⁴ yield a √n-consistent, asymptotically normal ATE!',
                  },
                ]}
              />

              <CheckQuestion
                prompt="You train an XGBoost propensity model ê(X) and an XGBoost outcome model μ̂(X) on the SAME dataset without sample splitting, then plug them into AIPW. Why does standard inference break—and how does Double/Debiased ML (DML) fix it?"
                scenario="n = 20,000 observational users, 40 covariates X, flexible tree models."
                options={[
                  { id: 'a', label: 'XGBoost cannot predict binary probabilities; switch to OLS.' },
                  { id: 'b', label: 'AIPW only works when propensity scores are constant across X.' },
                  {
                    id: 'c',
                    label: 'In-sample overfitting correlates residual errors with T, creating Donsker/overfitting bias; K-fold cross-fitting restores √n-consistency.',
                  },
                  { id: 'd', label: 'Cross-fitting doubles the effective sample size by reusing treated units as controls.' },
                ]}
                correctId="c"
                explanation="Flexible ML estimators like XGBoost or deep nets do not belong to low-complexity Donsker classes. Evaluating μ̂(Xᵢ) and ê(Xᵢ) on the same fold used to train them leaks overfitting error into the Neyman-orthogonal score. Out-of-fold K-fold cross-fitting (training nuisance models on K−1 folds and scoring the held-out fold) eliminates this overfitting bias."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice step 3 of the derivation: the bias is a <strong>product</strong> of the outcome error and the propensity
                error. That mathematical structure gives you two huge wins:
              </p>
              <ul>
                <li>
                  <strong>Parametric double robustness:</strong> If you use simple logistic regression for{' '}
                  <MathFormula tex="\hat{e}(X)" /> and linear regression for <MathFormula tex="\hat{\mu}_t(X)" />, you only need{' '}
                  <em>one</em> of them to have the right functional form.
                </li>
                <li>
                  <strong>Nonparametric ML speed-up (DML):</strong> Nonparametric learners like random forests or neural nets
                  typically converge slower than <MathFormula tex="n^{-1/2}" /> (often <MathFormula tex="n^{-1/4}" /> or{' '}
                  <MathFormula tex="n^{-1/3}" />). Multiplying two <MathFormula tex="o(n^{-1/4})" /> errors gives{' '}
                  <MathFormula tex="o(n^{-1/2})" />, allowing standard <MathFormula tex="\sqrt{n}" /> confidence intervals—as
                  long as you use <strong>K-fold cross-fitting</strong>!
                </li>
              </ul>
            </>
          ),
          terms: ['Double/Debiased Machine Learning (DML)'],
          references: [
            {
              label: 'Double/Debiased Machine Learning for Treatment and Structural Parameters',
              authors: 'V. Chernozhukov et al.',
              venue: 'The Econometrics Journal, 21(1): C1–C68',
              year: 2018,
              note: 'Establishes Neyman orthogonality and K-fold cross-fitting for ML nuisance estimators.',
            },
          ],
        },
      ],
    },
  ],
};
