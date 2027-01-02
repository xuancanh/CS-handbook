import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { CausalDagDidSynthLab } from './labs/CausalDagDidSynthLab';

function DidAndSyntheticSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of canonical 2x2 Difference-in-Differences, Staggered TWFE negative weights bug, and Synthetic Control donor matching"
    >
      {/* Panel 1: 2x2 DID */}
      <rect x="12" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="139" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Canonical 2×2 DID
      </text>
      <text x="139" y="45" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Parallel Trends: same slope without policy
      </text>
      <line x1="36" y1="162" x2="246" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="138" y1="56" x2="138" y2="162" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="142" y="66" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">Post</text>
      {/* Control */}
      <path d="M 46 144 L 138 124 L 234 104" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      {/* Counterfactual */}
      <path d="M 138 92 L 234 72" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* Treated */}
      <path d="M 46 112 L 138 92 L 234 56" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      {/* ATT brace */}
      <line x1="234" y1="56" x2="234" y2="72" stroke="var(--ok)" strokeWidth="3" />
      <text x="218" y="68" textAnchor="end" fontSize="8.8" fontWeight="700" fill="var(--ok)">ATT</text>
      <rect x="26" y="170" width="226" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="139" y="186" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        (T_post − T_pre) − (C_post − C_pre)
      </text>

      {/* Panel 2: Staggered TWFE Trap */}
      <rect x="283" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="410" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. Staggered TWFE Trap
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Forbidden comparison: Early vs. Late
      </text>
      <line x1="306" y1="162" x2="516" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Early ramping */}
      <path d="M 314 146 L 372 134 L 444 96 L 508 58" fill="none" stroke="var(--danger)" strokeWidth="2.2" />
      {/* Late */}
      <path d="M 314 150 L 372 142 L 444 134 L 508 110" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <rect x="297" y="170" width="226" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="410" y="186" textAnchor="middle" fontSize="8.7" fontWeight="650" fill="var(--danger)">
        Callaway–Sant’Anna drops Early controls!
      </text>

      {/* Panel 3: Synthetic Control */}
      <rect x="554" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="681" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        C. Synthetic Control (w ≥ 0, ∑w=1)
      </text>
      <text x="681" y="45" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Convex donor blend matches pre-treatment
      </text>
      <line x1="576" y1="162" x2="788" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="692" y1="56" x2="692" y2="162" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="4 3" />
      {/* Donors */}
      <path d="M 584 96 L 692 84 L 780 72" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      <path d="M 584 148 L 692 136 L 780 124" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Synthetic & Treated */}
      <path d="M 584 122 L 692 110 L 780 98" fill="none" stroke="var(--teal)" strokeWidth="2.2" strokeDasharray="4 3" />
      <path d="M 584 122 L 692 110 L 780 132" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <rect x="568" y="170" width="226" height="26" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="681" y="186" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        Gap = Y_treated − ∑ w_j Y_donor,j
      </text>
    </svg>
  );
}

function RddAndIvSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sharp Regression Discontinuity jump at cutoff c and Instrumental Variables DAG Z to T to Y with unobserved U"
    >
      {/* Left: Sharp RDD */}
      <rect x="14" y="10" width="406" height="185" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Regression Discontinuity (RDD) at Cutoff c
      </text>
      <text x="30" y="46" fontSize="9.2" fill="var(--text-muted)">
        Local randomization in bandwidth [c − h, c + h]; jump = Local ATE at c
      </text>
      <line x1="42" y1="158" x2="396" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="219" y1="58" x2="219" y2="158" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="219" y="173" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Cutoff c (e.g., Score = 70)
      </text>
      {/* Bandwidth highlight */}
      <rect x="176" y="58" width="86" height="100" fill="var(--accent-soft)" fillOpacity="0.45" />
      {/* Left regression line */}
      <path d="M 52 146 L 218 118" fill="none" stroke="var(--teal)" strokeWidth="2.4" />
      {/* Right regression line */}
      <path d="M 220 82 L 386 64" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      {/* Jump marker */}
      <line x1="219" y1="82" x2="219" y2="118" stroke="var(--ok)" strokeWidth="3" />
      <rect x="232" y="88" width="96" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="280" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Jump τ_RDD
      </text>

      {/* Right: Instrumental Variables DAG */}
      <rect x="436" y="10" width="370" height="185" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="452" y="31" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Instrumental Variable (IV) &amp; LATE
      </text>
      <text x="452" y="46" fontSize="9.2" fill="var(--text-muted)">
        Z nudges T (Relevance) with NO direct Z → Y path (Exclusion)
      </text>
      <defs>
        <marker id="ivArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>
      {/* U unobserved */}
      <rect x="614" y="58" width="112" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="670" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Unobserved U
      </text>
      {/* Z, T, Y */}
      <rect x="454" y="114" width="84" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="496" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">Instrument Z</text>
      <rect x="572" y="114" width="84" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="614" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">Treatment T</text>
      <rect x="692" y="114" width="96" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="740" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">Outcome Y</text>

      <line x1="540" y1="131" x2="569" y2="131" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#ivArr)" />
      <line x1="658" y1="131" x2="689" y2="131" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#ivArr)" />
      <line x1="646" y1="92" x2="622" y2="112" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#ivArr)" />
      <line x1="696" y1="92" x2="730" y2="112" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#ivArr)" />

      <rect x="454" y="160" width="334" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="621" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Wald LATE = (E[Y|Z=1] − E[Y|Z=0]) / (E[T|Z=1] − E[T|Z=0])
      </text>
    </svg>
  );
}

export const quasiExperimentsAndLabTopic: Topic = {
  id: 'ds-05-quasi-experiments',
  number: '5.2',
  title: 'Quasi-Experiments: DID, Synthetic Control, RDD & Instrumental Variables',
  summary:
    'Difference-in-Differences (parallel trends, TWFE pitfalls, Callaway–Sant’Anna), Synthetic Control and Synthetic DID, Regression Discontinuity Design (RDD), Instrumental Variables (2SLS / LATE), and the interactive CausalDagDidSynthLab.',
  status: 'ready',
  sections: [
    {
      id: 'ds-05-did-synth-control',
      number: '5.2.1',
      title: 'Difference-in-Differences, Callaway–Sant’Anna & Synthetic Control',
      depth: 'mechanism',
      summary:
        'Recovering causal effects from panel time-series when treated and control groups differ in baseline level—covering parallel trends, staggered adoption fixes, and convex donor matching.',
      prerequisites: ['Section 5.1.1 (Selection Bias & Counterfactuals)'],
      terms: [
        'Parallel Trends Assumption',
        'Two-Way Fixed Effects (TWFE)',
        'Callaway–Sant’Anna ATT(g, t)',
        'Synthetic Control (SCM)',
        'Synthetic DID (SDID)',
      ],
      slides: [
        {
          id: 'ds-05-did-primer',
          title: 'Panel Counterfactuals: DID & Synthetic Control Vocabulary',
          subtitle:
            'How time-series before-and-after comparisons cancel fixed unobserved differences when randomization is impossible',
          tag: 'Mechanism · Primer',
          fragments: 2,
          takeaway:
            'DID removes permanent baseline gaps via Parallel Trends; Synthetic Control builds a data-driven convex combination of donors when no single control group shares the treated unit’s trend.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Regional Policy Launch Without User-Level Randomization</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Suppose California launches a delivery fee cap while Texas does not. California already had higher order
                  volume before the policy (violating conditional ignorability on level alone!). How do we separate the fee
                  cap’s true impact from California’s higher baseline and seasonal macro trends?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Difference-in-Differences (DID) Terms</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Parallel Trends:</strong> Absent treatment, Treated and Control would have followed the{' '}
                        <em>exact same slope</em> over time (<MathFormula tex="\Delta \mathbb{E}[Y(0)|T=1] = \Delta \mathbb{E}[Y(0)|T=0]" />).
                      </li>
                      <li>
                        <strong>TWFE Regression:</strong> <MathFormula tex="Y_{it} = \alpha_i + \lambda_t + \tau D_{it} + \varepsilon_{it}" /> — safe
                        only for 2 groups/2 periods or homogeneous constant effects.
                      </li>
                      <li>
                        <strong>Callaway–Sant’Anna <MathFormula tex="\text{ATT}(g,t)" />:</strong> Computes clean{' '}
                        <MathFormula tex="2\times 2" /> DID for each adoption cohort <MathFormula tex="g" /> at time{' '}
                        <MathFormula tex="t" /> using only never-treated or not-yet-treated units as controls.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Synthetic Control &amp; SDID Terms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Synthetic Control (SCM):</strong> Learns non-negative donor weights <MathFormula tex="w_j \ge 0" />{' '}
                        (<MathFormula tex="\sum w_j = 1" />) to minimize pre-treatment gap <MathFormula tex="\|Y_{\text{tr,pre}} - Y_{\text{co,pre}} w\|_2" />.
                      </li>
                      <li>
                        <strong>Pre-Treatment RMSPE:</strong> Root Mean Squared Prediction Error before intervention; measures
                        synthetic fit quality.
                      </li>
                      <li>
                        <strong>Placebo-in-Space:</strong> Re-runs SCM pretending each donor was treated to compute an exact
                        randomization-style p-value.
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
                Notice the core distinction: <strong>propensity/AIPW</strong> assumes treated and control units are comparable{' '}
                <em>in level</em> after adjusting for observed <MathFormula tex="X" />. By contrast, <strong>DID</strong> allows
                an arbitrary permanent unobserved gap between California and Texas—as long as that gap stays constant over time
                (Parallel Trends).
              </p>
              <Callout kind="pitfall" title="Functional Form Matters for Parallel Trends">
                Parallel trends cannot hold simultaneously in <em>levels</em> (<MathFormula tex="Y" />) and in <em>logs</em> (
                <MathFormula tex="\ln Y" />) whenever baseline levels differ! A constant +10% growth rate creates a larger
                absolute dollar jump for a high-baseline market than a low-baseline market. Always justify levels vs. logs on
                economic grounds.
              </Callout>
            </>
          ),
          terms: ['Parallel Trends Assumption', 'Callaway–Sant’Anna ATT(g, t)', 'Synthetic Control (SCM)'],
        },
        {
          id: 'ds-05-did-synth-visual',
          title: 'Visualizing 2×2 DID, Staggered TWFE Failure & Synthetic Control',
          subtitle:
            'Why staggered rollouts break Two-Way Fixed Effects and how Synthetic Control generalizes parallel trends',
          tag: 'Mechanism · Visual',
          takeaway:
            'In staggered rollouts with dynamic treatment effects, TWFE uses already-treated cohorts as controls—assigning negative weights that can flip the sign of ATT.',
          visual: <DidAndSyntheticSvg />,
          notes: (
            <>
              <p>
                Trace all three panels:
              </p>
              <ul>
                <li>
                  <strong>Panel A (2×2 DID):</strong> We shift the Control trajectory up to meet the Treated unit’s pre-period
                  level (the dashed gray counterfactual). The vertical green segment at Post is the ATT.
                </li>
                <li>
                  <strong>Panel B (Staggered TWFE Trap):</strong> Goodman-Bacon (2021) proved that TWFE is a weighted average of
                  all possible <MathFormula tex="2\times 2" /> DIDs—including <em>forbidden comparisons</em> where Early
                  adopters (already treated and still ramping up!) serve as the "control" for Late adopters. Because you subtract
                  Early’s growing slope, TWFE can estimate a <strong>negative</strong> average effect even when every single
                  cohort experienced a positive lift!
                </li>
                <li>
                  <strong>Panel C (Synthetic Control):</strong> Instead of unweighted state averages, SCM constructs a convex blend
                  of donors (<MathFormula tex="w_j \ge 0, \sum w_j = 1" />) so pre-treatment trajectories overlap tightly without
                  extrapolation outside the donor convex hull.
                </li>
              </ul>
            </>
          ),
          terms: ['Two-Way Fixed Effects (TWFE)'],
        },
        {
          id: 'ds-05-did-worked-math',
          title: 'Hand Calculation: 2×2 DID, Pre-Trend Placebo & 2-Donor SCM',
          subtitle:
            'Computing DID by hand, checking an event-study placebo, and solving exact convex weights for a 2-donor synthetic counterfactual',
          tag: 'Mechanism · Worked Math',
          fragments: 2,
          takeaway:
            'Always compute pre-period placebo DID before trusting post-period lift; in Synthetic Control, combining low- and high-baseline donors matches both level and slope.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">A. Tiny-Table 2×2 DID &amp; Pre-Trend Check</div>
                    <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                      <thead>
                        <tr>
                          <th>Region</th>
                          <th>t = −1</th>
                          <th>t = 0 (Pre)</th>
                          <th>t = 1 (Post)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Treated (Launch at t=1)</td>
                          <td>48</td>
                          <td>50</td>
                          <td>58</td>
                        </tr>
                        <tr>
                          <td>Control (No Launch)</td>
                          <td>28</td>
                          <td>30</td>
                          <td>33</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ margin: '0.45rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      1. <strong>Pre-Trend Placebo (<MathFormula tex="t=-1 \to 0" />):</strong>{' '}
                      <MathFormula tex="(50-48) - (30-28) = 2 - 2 = \mathbf{0.0}" /> (Clean!).<br />
                      2. <strong>Post DID (<MathFormula tex="t=0 \to 1" />):</strong>{' '}
                      <MathFormula tex="(58-50) - (33-30) = 8 - 3 = \mathbf{+5.0}" /> lift!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      B. 2-Donor Synthetic Control Weights
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Suppose California has pre-treatment sales <MathFormula tex="(100, 104)" /> and post-policy sales{' '}
                      <MathFormula tex="98" /> at <MathFormula tex="t=3" />.<br />
                      • Donor A: <MathFormula tex="(80, 84, 88)" /><br />
                      • Donor B: <MathFormula tex="(120, 124, 128)" /><br />
                      Solve <MathFormula tex="w_A(80) + (1-w_A)(120) = 100 \implies 40 w_A = 20 \implies w_A = \mathbf{0.50},\ w_B = \mathbf{0.50}" />.<br />
                      At <MathFormula tex="t=2" />: <MathFormula tex="0.5(84)+0.5(124) = 104" /> (RMSPE = 0!).<br />
                      At <MathFormula tex="t=3" /> counterfactual = <MathFormula tex="0.5(88)+0.5(128) = 108 \implies \text{Gap} = 98 - 108 = \mathbf{-10}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the pre-trend check works: if Treated and Control grew by different amounts between{' '}
                <MathFormula tex="t=-1" /> and <MathFormula tex="t=0" />, you would immediately flag a parallel-trends
                violation before looking at <MathFormula tex="t=1" />.
              </p>
              <Callout kind="research" title="2021+ SOTA: Synthetic Difference-in-Differences (SDID)">
                Arkhangelsky et al. (2021) unified DID and SCM into <strong>Synthetic DID (SDID)</strong>: it uses unit weights{' '}
                <MathFormula tex="\hat{\omega}_i" /> like SCM to match pre-trends <em>plus</em> time weights{' '}
                <MathFormula tex="\hat{\lambda}_t" /> to emphasize pre-periods closest to the post-period, while keeping an
                intercept shift like DID—achieving double robustness over unit and time fixed effects!
              </Callout>
            </>
          ),
          terms: ['Synthetic DID (SDID)'],
        },
        {
          id: 'ds-05-did-sota-check',
          title: 'Production Triage: Staggered Rollouts, Clustered SEs & Check',
          subtitle:
            'Why naive OLS standard errors severely overstate DID precision and verifying staggered DID diagnostics',
          tag: 'Internals · Inference',
          takeaway:
            'Always cluster standard errors at the unit/region level (Bertrand–Duflo–Mullainathan) or use wild cluster bootstrap when treated clusters are few (< 30).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="False Positive Rate in DID With 50 States Across 20 Years (Bertrand et al. 2004)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Naive OLS SEs (ignores serial correlation)',
                    sublabel: 'Treats 50×20 = 1,000 rows as independent',
                    value: 45,
                    displayValue: '45.0% FPR',
                    tone: 'danger',
                  },
                  {
                    label: 'Clustered SEs at State Level (G = 50)',
                    sublabel: 'Accounts for within-state AR(1) correlation',
                    value: 5.5,
                    displayValue: '5.5% FPR',
                    tone: 'ok',
                  },
                  {
                    label: 'Wild Cluster Bootstrap (G = 12 states)',
                    sublabel: 'Small-G correction when clusters < 30',
                    value: 5.1,
                    displayValue: '5.1% FPR',
                    tone: 'teal',
                  },
                ]}
                footnote="Target nominal Type I error α = 5%. Failing to cluster panel SEs by state/market inflates false positives nearly 9×!"
              />

              <CheckQuestion
                prompt="Your company rolls out a new driver incentive sequentially across 24 cities (8 cities in Month 2, 8 in Month 4, 8 never treated). Incentive efficacy doubles over the first 3 months of habit formation. You run standard TWFE regression and get ATT = −1.2% (p = 0.03), even though every cohort's event-study shows positive lifts. Why?"
                scenario="Staggered adoption across 24 cities with ramping dynamic treatment effects."
                options={[
                  {
                    id: 'a',
                    label: 'TWFE uses early-treated cities as controls for late-treated cities, placing negative weights on ramping positive effects.',
                  },
                  { id: 'b', label: 'Clustered standard errors always flip the sign of regression coefficients.' },
                  { id: 'c', label: 'Callaway–Sant’Anna requires at least 1,000 cities to avoid negative weights.' },
                  { id: 'd', label: 'Serial correlation biases the point estimate downward when months exceed 6.' },
                ]}
                correctId="a"
                explanation="Standard TWFE implicitly includes 'already-treated vs. newly-treated' 2×2 comparisons. Subtracting an already-treated city whose treatment effect is still ramping upward puts a negative weight on its dynamic lift—flipping a positive ATT negative. Switching to Callaway–Sant’Anna ATT(g, t) or Sun–Abraham eliminates forbidden comparisons."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two distinct production hazards in panel quasi-experiments:
              </p>
              <ol>
                <li>
                  <strong>Point-estimate bias from staggered TWFE:</strong> Solved by{' '}
                  <strong>Callaway–Sant’Anna (2021)</strong> or <strong>Sun–Abraham (2021)</strong> event-study estimators.
                </li>
                <li>
                  <strong>Standard-error collapse from serial correlation:</strong> If a state’s monthly revenue is autocorrelated
                  (<MathFormula tex="\rho \approx 0.9" />), 24 months of data do <em>not</em> give 24 independent shocks!
                  Bertrand, Duflo &amp; Mullainathan (2004) showed naive OLS rejects the true null <strong>45%</strong> of the time
                  at <MathFormula tex="\alpha = 0.05" />. Always cluster SEs at the assignment unit (city/state), and use{' '}
                  <strong>Wild Cluster Bootstrap</strong> or Synthetic Control permutation tests when <MathFormula tex="G < 30" />.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Difference-in-Differences with Multiple Time Periods',
              authors: 'B. Callaway & P. H. C. Sant’Anna',
              venue: 'Journal of Econometrics, 225(2): 200–230',
              year: 2021,
              note: 'Clean group-time ATT(g, t) identification and doubly robust aggregation under staggered adoption.',
            },
            {
              label: 'Synthetic Difference-in-Differences',
              authors: 'D. Arkhangelsky, S. Athey, D. A. Hirshberg, G. W. Imbens & S. Wager',
              venue: 'American Economic Review, 111(12): 4088–4118',
              year: 2021,
              note: 'Unifies unit weights (SCM) and time/level invariance (DID).',
            },
          ],
        },
      ],
    },
    {
      id: 'ds-05-rdd-iv-lab',
      number: '5.2.2',
      title: 'Regression Discontinuity (RDD), Instrumental Variables (2SLS/LATE) & Causal Lab',
      depth: 'internals',
      summary:
        'Exploiting hard score thresholds via Sharp/Fuzzy RDD, recovering Local Average Treatment Effects (LATE) via 2SLS Instrumental Variables, guarding against weak-IV F-stats, and experimenting in CausalDagDidSynthLab.',
      prerequisites: ['Section 5.1.1 (DAGs & Backdoor)', 'Section 5.2.1 (Quasi-Experiments)'],
      terms: [
        'Sharp & Fuzzy RDD',
        'McCrary Density Test',
        'Instrumental Variable (IV) & 2SLS',
        'LATE (Compliers)',
        'Weak-IV & tF Correction',
      ],
      slides: [
        {
          id: 'ds-05-rdd-iv-primer',
          title: 'Thresholds & Encouragement Designs: RDD and IV Vocabulary',
          subtitle:
            'When policy rules create sharp cutoffs or randomized nudges only shift partial compliance',
          tag: 'Internals · Primer',
          fragments: 2,
          takeaway:
            'RDD identifies a local effect right at cutoff c; IV identifies LATE specifically for Compliers—those induced to switch treatment by instrument Z.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problems: Threshold Rules &amp; Partial Compliance</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  (1) A credit platform grants instant limit increases if Credit Score <MathFormula tex="R_i \ge 700" />. Users at
                  699 and 701 are nearly identical! (2) You randomly email an onboarding nudge (<MathFormula tex="Z_i \in \{0,1\}" />),
                  but only 60% of nudged users vs. 20% of un-nudged users complete setup (<MathFormula tex="T_i" />). How do
                  you estimate the causal effect of setup itself, not just the email?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Regression Discontinuity (RDD)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Running Variable <MathFormula tex="R_i" /> &amp; Cutoff <MathFormula tex="c" />:</strong>{' '}
                        Continuous score assigning treatment at <MathFormula tex="R_i \ge c" />.
                      </li>
                      <li>
                        <strong>Sharp vs. Fuzzy RDD:</strong> Sharp jumps probability <MathFormula tex="0 \to 1" /> at{' '}
                        <MathFormula tex="c" />; Fuzzy jumps by <MathFormula tex="\Delta P(T) < 1" /> (estimated as local IV!).
                      </li>
                      <li>
                        <strong>McCrary Density Test:</strong> Checks for bunching just above <MathFormula tex="c" /> (proving
                        gaming/manipulation of scores, which invalidates RDD!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Instrumental Variables (2SLS / LATE)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>4 IV Conditions:</strong> (1) Relevance (<MathFormula tex="\text{Cov}(Z,T)\neq 0" />), (2)
                        Independence (<MathFormula tex="Z \perp U" />), (3) Exclusion Restriction (<MathFormula tex="Z" /> affects{' '}
                        <MathFormula tex="Y" /> <em>only</em> via <MathFormula tex="T" />), (4) Monotonicity (no Defiers).
                      </li>
                      <li>
                        <strong>LATE (Local ATE):</strong> Effect on <strong>Compliers</strong>—units whose{' '}
                        <MathFormula tex="T_i(Z=1)=1" /> and <MathFormula tex="T_i(Z=0)=0" /> (not Always-Takers or Never-Takers).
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
                Notice how Fuzzy RDD and IV are deeply connected: in Fuzzy RDD, crossing the threshold{' '}
                <MathFormula tex="\mathbf{1}\{R_i \ge c\}" /> acts as a local instrument <MathFormula tex="Z_i" /> inside a
                narrow bandwidth <MathFormula tex="[c-h, c+h]" />!
              </p>
              <Callout kind="pitfall" title="High-Order Global Polynomials in RDD">
                Gelman &amp; Imbens (2019) showed that fitting 4th- or 5th-degree global polynomials across all{' '}
                <MathFormula tex="R_i" /> produces noisy boundary weights and false jumps. Use <strong>local linear</strong> (or
                local quadratic) regression with MSE-optimal bandwidth <MathFormula tex="h" /> and robust bias-corrected CIs
                (Calonico–Cattaneo–Titiunik, <code>rdrobust</code>).
              </Callout>
            </>
          ),
          terms: ['Sharp & Fuzzy RDD', 'McCrary Density Test', 'Instrumental Variable (IV) & 2SLS', 'LATE (Compliers)'],
        },
        {
          id: 'ds-05-rdd-iv-visual',
          title: 'Visualizing Sharp RDD Cutoffs & the IV Exclusion Restriction',
          subtitle:
            'Local bandwidth randomization vs. the DAG structure required for valid Two-Stage Least Squares',
          tag: 'Internals · Visual',
          takeaway:
            'IV requires Z to push T strongly while having zero direct or backdoor arrow into Y; otherwise weak-IV bias collapses toward OLS.',
          visual: <RddAndIvSvg />,
          notes: (
            <>
              <p>
                Examine both panels:
              </p>
              <ul>
                <li>
                  <strong>Panel A (RDD):</strong> Within the shaded bandwidth <MathFormula tex="[c-h, c+h]" />, units just left
                  and just right of <MathFormula tex="c" /> are locally exchangeable as long as nobody can precisely manipulate{' '}
                  <MathFormula tex="R_i" />. The jump at <MathFormula tex="c" /> is <MathFormula tex="\tau_{\text{RDD}}" />, which
                  generalizes only to units near <MathFormula tex="c" />—not far away in the tails.
                </li>
                <li>
                  <strong>Panel B (IV):</strong> The dashed red arrows show unobserved confounder <MathFormula tex="U" />{' '}
                  polluting <MathFormula tex="T \to Y" />. Because <MathFormula tex="Z" /> is independent of <MathFormula tex="U" />{' '}
                  and only reaches <MathFormula tex="Y" /> through <MathFormula tex="T" />, dividing the reduced-form effect (
                  <MathFormula tex="Z \to Y" />) by the first-stage compliance jump (<MathFormula tex="Z \to T" />) recovers the
                  causal effect on Compliers!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ds-05-iv-worked-example',
          title: 'Hand Calculation: 2SLS Wald LATE & Weak-IV Failure',
          subtitle:
            'Computing Intent-to-Treat, First-Stage Compliance, and LATE by hand—and diagnosing why F < 10 explodes',
          tag: 'Internals · Worked Math',
          fragments: 2,
          takeaway:
            'Intent-to-Treat (ITT) dilutes the true treatment effect by the compliance rate; dividing ITT by first-stage compliance recovers LATE, provided F is well above 10 (or Lee et al. tF thresholds).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">A. Wald / 2SLS Hand Calculation (2,000 Users)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An experiment randomly sends an onboarding prompt (<MathFormula tex="Z=1" /> vs <MathFormula tex="Z=0" />,
                      1,000 users each) to encourage Feature Adoption (<MathFormula tex="T" />), measuring 30-day Retention (
                      <MathFormula tex="Y" />):<br />
                      • <strong>Z = 0:</strong> 20% adopt (<MathFormula tex="\bar{T}_0 = 0.20" />), Retention{' '}
                      <MathFormula tex="\bar{Y}_0 = 0.42" />.<br />
                      • <strong>Z = 1:</strong> 60% adopt (<MathFormula tex="\bar{T}_1 = 0.60" />), Retention{' '}
                      <MathFormula tex="\bar{Y}_1 = 0.50" />.<br />
                      <br />
                      1. <strong>Intent-to-Treat (ITT):</strong> <MathFormula tex="0.50 - 0.42 = \mathbf{+0.08}" /> (+8 pp).<br />
                      2. <strong>First Stage (Complier Share):</strong> <MathFormula tex="0.60 - 0.20 = \mathbf{0.40}" /> (40% Compliers).<br />
                      3. <strong>Wald LATE:</strong> <MathFormula tex="\frac{0.08}{0.40} = \mathbf{+0.20}" /> (+20 pp lift for Compliers!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      B. Weak-IV &amp; Exclusion Violation Traps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>1. Weak Instrument (<MathFormula tex="F < 10" />):</strong> If first-stage compliance were{' '}
                      <MathFormula tex="0.01" /> instead of <MathFormula tex="0.40" />, any tiny random noise <MathFormula tex="\pm 0.005" />{' '}
                      in ITT gets divided by <MathFormula tex="0.01" /> → <MathFormula tex="\pm 0.50" />! Classic Stock–Yogo rule:
                      require first-stage <MathFormula tex="F > 10" />; modern Lee et al. (2022) <strong>tF</strong> standard
                      shows <MathFormula tex="F=10" /> still needs <MathFormula tex="|t| > 3.43" /> (or <MathFormula tex="F > 104.7" />{' '}
                      to keep standard <MathFormula tex="1.96" />!).<br />
                      <strong>2. Exclusion Violation:</strong> If the email itself reminds users to log in even without adopting{' '}
                      <MathFormula tex="T" /> (<MathFormula tex="Z \to Y" />), dividing by <MathFormula tex="0.40" /> overstates{' '}
                      <MathFormula tex="T" />’s effect by <MathFormula tex="2.5\times" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two-Stage Least Squares (2SLS) generalizes the Wald ratio to include covariates <MathFormula tex="X" />: Stage 1
                regresses <MathFormula tex="T \sim Z + X" /> to obtain predicted <MathFormula tex="\hat{T}" /> (isolating only
                random variation driven by <MathFormula tex="Z" />); Stage 2 regresses <MathFormula tex="Y \sim \hat{T} + X" />.
                Always use built-in 2SLS routines (e.g., <code>linearmodels.IV2SLS</code>) rather than running two manual OLS
                calls—manual Stage 2 OLS computes wrong standard errors!
              </p>
            </>
          ),
          terms: ['Weak-IV & tF Correction'],
          references: [
            {
              label: 'Valid t-Ratio Inference for IV',
              authors: 'D. S. Lee, J. McCrary, M. J. Moreira & J. Porter',
              venue: 'American Economic Review, 112(10): 3260–3290',
              year: 2022,
              note: 'Demonstrates that F = 10 is insufficient for 1.96 critical values and introduces the tF adjustment.',
            },
          ],
        },
        {
          id: 'ds-05-interactive-lab-slide',
          title: 'Interactive Causal Inference Lab & Final Mastery Check',
          subtitle:
            'Explore DAG collider/confounder bias, staggered Callaway–Sant’Anna vs. TWFE, and Synthetic Control donor tuning',
          tag: 'Lab · Interactive',
          takeaway:
            'Causal identification comes from design and assumptions—conditioning on colliders, using already-treated TWFE controls, or forcing bad synthetic pre-fits all manufacture bias.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CausalDagDidSynthLab />

              <CheckQuestion
                prompt="A university scholarship is awarded automatically whenever an applicant's admission index R >= 80.0. You plot the histogram of R and see 42 applicants at 79.9 vs. 210 applicants at 80.0 (a massive spike right at the cutoff), because reviewers rounded borderline scores up for well-connected students. Which diagnostic fails and what does it imply?"
                scenario="Sharp RDD candidate around R = 80.0."
                options={[
                  { id: 'a', label: 'The Wald LATE denominator is negative, indicating Defiers.' },
                  { id: 'b', label: 'Parallel trends failed in logs, requiring Callaway–Sant’Anna.' },
                  { id: 'c', label: 'Positivity failed because e(x) = 0.5 at the cutoff.' },
                  {
                    id: 'd',
                    label: 'The McCrary density test fails (sorting/manipulation at the cutoff), breaking local randomization and invalidating RDD.',
                  },
                ]}
                correctId="d"
                explanation="RDD relies on units just below and just above the cutoff being comparable (no precise sorting around c). A density spike right at 80.0 fails the McCrary density continuity test, proving score manipulation and selection bias right at the threshold."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Use the three modes of the interactive lab above to lock in all of Chapter 5’s mental models:
              </p>
              <ul>
                <li>
                  <strong>DAG Bias Explorer:</strong> Watch how conditioning on a <em>Confounder</em> drops bias to 0.0, whereas
                  conditioning on a <em>Collider</em> creates −2.8 bias out of thin air.
                </li>
                <li>
                  <strong>DID &amp; Callaway–Sant’Anna:</strong> Observe how staggered adoption with ramping treatment effects
                  causes TWFE to flip sign (−1.4) while Callaway–Sant’Anna recovers +5.8.
                </li>
                <li>
                  <strong>Synthetic Control:</strong> Tune donor weights <MathFormula tex="(w_1, w_2, w_3)" /> to drive
                  Pre-Treatment RMSPE to 0.00 and reveal the true −11.5 post-policy effect.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
