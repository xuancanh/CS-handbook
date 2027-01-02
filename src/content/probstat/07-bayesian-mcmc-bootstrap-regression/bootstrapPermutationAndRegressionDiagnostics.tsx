import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { McmcBootstrapAndRegressionLab } from './labs/McmcBootstrapAndRegressionLab';

function BootstrapVsPermutationSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Nonparametric Bootstrap resampling with replacement for p99 Confidence Intervals vs Permutation testing shuffling labels without replacement"
    >
      {/* Left: Bootstrap for p99 CI */}
      <rect x="12" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--teal)">
        A. Nonparametric Bootstrap: Estimate Uncertainty (p99 CI)
      </text>
      <text x="28" y="46" fontSize="8.3" fill="var(--text-muted)">
        Sample n units WITH replacement B = 2,000 → [q₂.₅%, q₉₇.₅%]
      </text>

      {/* Original sample box */}
      <rect x="28" y="58" width="358" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="78" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sample X = [18, 22, 24, …, 184, 210 ms]  →  θ̂ = p99(X) = 184 ms
      </text>

      {/* Resample arrows */}
      <line x1="115" y1="90" x2="115" y2="108" stroke="var(--teal)" strokeWidth="1.6" />
      <line x1="207" y1="90" x2="207" y2="108" stroke="var(--teal)" strokeWidth="1.6" />
      <line x1="299" y1="90" x2="299" y2="108" stroke="var(--teal)" strokeWidth="1.6" />

      <rect x="28" y="110" width="114" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="85" y="125" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        X*₁ (with repl.)
      </text>
      <text x="85" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        p99*₁ = 171 ms
      </text>

      <rect x="150" y="110" width="114" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="207" y="125" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        X*₂ (with repl.)
      </text>
      <text x="207" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        p99*₂ = 210 ms
      </text>

      <rect x="272" y="110" width="114" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="329" y="125" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        … X*_B (B=2000)
      </text>
      <text x="329" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        p99*_B = 192 ms
      </text>

      <rect x="28" y="156" width="358" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="172" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        95% Percentile CI = [148 ms, 238 ms] (Zero Gaussian assumption!)
      </text>
      <text x="207" y="186" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Works for any statistic: p99, median, trimmed mean, or ratio-of-sums
      </text>

      {/* Right: Permutation Test */}
      <rect x="418" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--purple)">
        B. Permutation Test: Exact Null Hypothesis p-Value
      </text>
      <text x="434" y="46" fontSize="9" fill="var(--text-muted)">
        Shuffle A/B labels WITHOUT replacement under H₀ (exchangeability)
      </text>

      <rect x="434" y="58" width="358" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="446" y="78" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Obs: Δ_obs = p99(B) − p99(A) = −24.0 ms (n_A=50, n_B=50)
      </text>

      <rect x="434" y="104" width="358" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="120" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Shuffle treatment labels across 100 units (r = 1,…,R = 10,000)
      </text>
      <text x="613" y="135" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Compute Δ*_r = p99(B*_r) − p99(A*_r) under exact null H₀
      </text>

      <rect x="434" y="156" width="358" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="172" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p = (1 + #&#123;|Δ*_r| ≥ |Δ_obs|&#125;) / (R + 1)
      </text>
      <text x="613" y="186" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Add +1 to numerator &amp; denominator to guarantee valid Type I control!
      </text>
    </svg>
  );
}

function CausalDagTriadSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three causal DAG motifs: Confounder fork X <- Z -> Y (must adjust), Mediator chain X -> M -> Y (do not adjust for total effect), and Collider X -> C <- Y (never adjust, Berksons Paradox)"
    >
      <defs>
        <marker id="dag-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="dag-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="dag-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* 1. Confounder */}
      <rect x="10" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="24" y="30" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        1. Confounder (Fork: X ← Z → Y)
      </text>
      <text x="24" y="45" fontSize="8.7" fill="var(--text-muted)">
        Backdoor bias open by default → ADJUST Z
      </text>

      <rect x="96" y="58" width="84" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="138" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        [Z] Adjust
      </text>

      <rect x="26" y="122" width="76" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="64" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Treat X
      </text>

      <rect x="174" y="122" width="76" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="212" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Outcome Y
      </text>

      <line x1="116" y1="86" x2="76" y2="120" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#dag-arr-teal)" />
      <line x1="160" y1="86" x2="200" y2="120" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#dag-arr-teal)" />
      <line x1="102" y1="136" x2="170" y2="136" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#dag-arr-teal)" />

      <text x="138" y="176" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        Conditioning on Z blocks confounding
      </text>

      {/* 2. Mediator */}
      <rect x="282" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="296" y="30" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. Mediator (Chain: X → M → Y)
      </text>
      <text x="296" y="45" fontSize="8.7" fill="var(--text-muted)">
        Part of total causal effect → DO NOT ADJUST
      </text>

      <rect x="296" y="96" width="60" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="326" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X
      </text>

      <rect x="380" y="96" width="60" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="410" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        M
      </text>

      <rect x="464" y="96" width="60" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="494" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y
      </text>

      <line x1="356" y1="110" x2="378" y2="110" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#dag-arr-warn)" />
      <line x1="440" y1="110" x2="462" y2="110" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#dag-arr-warn)" />

      <text x="410" y="176" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        Controlling for M erases X → Y effect!
      </text>

      {/* 3. Collider */}
      <rect x="554" y="10" width="256" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="568" y="30" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        3. Collider (Berkson: X → C ← Y)
      </text>
      <text x="568" y="45" fontSize="8.7" fill="var(--text-muted)">
        Blocked naturally → NEVER CONDITION ON C
      </text>

      <rect x="570" y="64" width="76" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="608" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Indep. X
      </text>

      <rect x="718" y="64" width="76" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="756" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Indep. Y
      </text>

      <rect x="634" y="124" width="96" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="682" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        [C] Collider!
      </text>

      <line x1="622" y1="92" x2="660" y2="122" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#dag-arr-danger)" />
      <line x1="742" y1="92" x2="704" y2="122" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#dag-arr-danger)" />

      <text x="682" y="176" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        Conditioning on C creates fake X ↔ Y!
      </text>
    </svg>
  );
}

export const bootstrapPermutationAndRegressionDiagnosticsTopic: Topic = {
  id: 'bootstrap-permutation-and-regression-diagnostics',
  number: '9.2',
  title: 'Nonparametric Bootstrap, Permutation Tests & Regression Diagnostics',
  summary:
    'Construct distribution-free Confidence Intervals (CIs) for tail metrics like 99th percentile (p99) latency, fix clustered/time-series resampling via Block & Cluster Bootstrap, diagnose Confounders/Colliders (Berkson’s Paradox), Multicollinearity (VIF), HC3 standard errors, and Difference-in-Differences (DiD), and complete McmcBootstrapAndRegressionLab.',
  status: 'ready',
  sections: [
    {
      id: 'bootstrap-and-permutation-tests',
      number: '9.2.1',
      title: 'Nonparametric Bootstrap, Permutation Tests & Dependent-Data Failures',
      depth: 'mechanism',
      summary:
        'Use nonparametric bootstrap resampling to build Confidence Intervals (CIs) for skewed tail percentiles like p99 latency, run exact-valid permutation tests, and diagnose when naive i.i.d. bootstrap fails on clustered sessions or autocorrelated time series.',
      prerequisites: [
        'Chapter 3 (probstat-02-distributions): Heavy-Tail & Skewed Latency Distributions',
        'Chapter 8 (probstat-05-inference-ab): Hypothesis Testing & Confidence Intervals',
      ],
      terms: [
        'Nonparametric Bootstrap',
        '99th Percentile (p99) Confidence Interval',
        'Permutation Test (Exchangeability)',
        'Block & Cluster Bootstrap',
      ],
      slides: [
        {
          id: 'bootstrap-p99-and-permutation-basics',
          title: 'Bootstrap & Permutation Tests: Distribution-Free Tail Inference',
          subtitle:
            'Why t-intervals break on skewed 99th percentile (p99) latency, and how nonparametric resampling builds valid Confidence Intervals (CIs) and p-values',
          tag: 'Mechanism · Resampling',
          fragments: 0,
          takeaway:
            'Bootstrap resamples WITH replacement to approximate the sampling distribution of arbitrary estimators (like p99 latency), while Permutation tests shuffle labels WITHOUT replacement to test exact H₀ exchangeability.',
          visual: <BootstrapVsPermutationSvg />,
          notes: (
            <>
              <p>
                Compare the two panels of the diagram above carefully: on the <strong>left (Bootstrap)</strong>, we draw{' '}
                <MathFormula tex="n" /> values <em>WITH replacement</em> from our observed sample (so some points repeat
                and ~36.8% are omitted each round) and recompute <MathFormula tex="\hat{\theta} = p_{99}" /> across{' '}
                <MathFormula tex="B = 2{,}000" /> resamples to read off the 2.5th and 97.5th percentile interval. On the{' '}
                <strong>right (Permutation Test)</strong>, we assume no difference between groups under{' '}
                <MathFormula tex="H_0" />, so we shuffle the group labels <em>WITHOUT replacement</em> to see how often
                pure chance produces a gap as extreme as what we observed!
              </p>
              <p>
                In Chapter 8 we relied on the Central Limit Theorem (CLT) for sample means. For{' '}
                <strong>99th percentile (p99) Service Level Objective (SLO) latency</strong> or ratio metrics (revenue per
                click = <MathFormula tex="\sum R_i / \sum C_i" />), closed-form analytical Standard Errors (SEs) are
                either ugly (order-statistic densities) or fragile under extreme skewness.
              </p>
              <Callout kind="invariant" title="Plug-In Principle &amp; +1 Permutation Rule">
                The <strong>Bootstrap</strong> treats the empirical cumulative distribution function{' '}
                <MathFormula tex="\hat{F}_n" /> as a plug-in surrogate for the population <MathFormula tex="F" />. For{' '}
                <strong>Permutation Tests</strong>, always compute{' '}
                <MathFormula tex="p = (1 + \#\{|\Delta_r^*| \ge |\Delta_{\text{obs}}|\}) / (R + 1)" /> so{' '}
                <MathFormula tex="p = 0" /> is impossible and Type I error <MathFormula tex="\le \alpha" /> holds
                exactly.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Bootstrap Methods: Another Look at the Jackknife',
              authors: 'B. Efron',
              venue: 'The Annals of Statistics, 7(1): 1–26',
              year: 1979,
              note: 'Foundational paper introducing the nonparametric bootstrap.',
            },
            {
              label: 'An Introduction to the Bootstrap',
              authors: 'B. Efron & R. J. Tibshirani',
              venue: 'Chapman & Hall/CRC',
              year: 1993,
              note: 'Covers percentile, BCa bias-corrected intervals, and permutation hypothesis tests.',
            },
          ],
        },
        {
          id: 'when-naive-iid-bootstrap-fails',
          title: 'When Naive i.i.d. Bootstrap Fails: Clustered Sessions, Time Series & Extrema',
          subtitle:
            'Why resampling individual requests breaks under within-session correlation or temporal autocorrelation—and how Block and Cluster Bootstrap repair Confidence Interval (CI) coverage',
          tag: 'Internals · Failure Modes',
          fragments: 3,
          takeaway:
            'Never apply an independent and identically distributed (i.i.d.) bootstrap to correlated data: resample whole independent clusters (users/sessions) or contiguous time blocks, and avoid bootstrap on non-smooth maxima.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Clustered Sessions (ρ &gt; 0)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A user triggers 10 requests over one warm Transport Layer Security (TLS) connection (<MathFormula tex="\rho = 0.65" />).
                      Resampling individual requests assumes <MathFormula tex="n = 200" /> independent draws—shrinking CI
                      width by <MathFormula tex="\approx \sqrt{1 + (m-1)\rho}" /> and dropping true 95% coverage to ~71%!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Fix: Cluster &amp; Block Bootstrap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Cluster Bootstrap:</strong> resample entire users/sessions with replacement (Cameron et
                      al., 2008). <strong>Moving Block Bootstrap:</strong> for autocorrelated time series (Queries Per
                      Second [QPS] or latency), resample contiguous blocks of length <MathFormula tex="\ell \propto n^{1/3}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Extreme Quantiles &amp; Maxima
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Standard bootstrap fails inconsistently on <MathFormula tex="\max(X_1,\dots,X_n)" /> (putting
                      probability <MathFormula tex="1 - e^{-1} \approx 63.2\%" /> on the exact sample maximum!) and needs
                      large <MathFormula tex="n \gg 1/(1-q)" /> for <MathFormula tex="p_{99}" /> or{' '}
                      <MathFormula tex="p_{99.9}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Rule of Thumb for Tail Percentile (p99) Sample Sizes">
                To get stable nonparametric <MathFormula tex="p_{99}" /> bootstrap Confidence Intervals (and avoid discrete
                staircase artifacts), aim for <MathFormula tex="n_{\text{clusters}} \ge 50" /> and at least{' '}
                <MathFormula tex="n_{\text{events}} \ge 1{,}000" /> (<MathFormula tex="\ge 10" /> tail observations above
                the 99th percentile). For <MathFormula tex="p_{99.9}" /> with sparse data, use{' '}
                <strong>Extreme Value Theory (Peaks-Over-Threshold Generalized Pareto)</strong> or{' '}
                <strong>m-out-of-n subsampling</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is a crisp hand-trace of why <MathFormula tex="n = 200" /> i.i.d. requests gives a noisy{' '}
                <MathFormula tex="p_{99}" />: only <MathFormula tex="2" /> observations sit at or above{' '}
                <MathFormula tex="p_{99}" />! In a bootstrap sample, each observation has probability{' '}
                <MathFormula tex="e^{-1} \approx 36.8\%" /> of being omitted entirely—so if the top 2 outliers are
                skipped (probability <MathFormula tex="e^{-2} \approx 13.5\%" />), <MathFormula tex="p_{99}^*" /> jumps
                down abruptly.
              </p>
            </>
          ),
          terms: ['Block & Cluster Bootstrap', 'Extreme Value Theory (Peaks-Over-Threshold)'],
          references: [
            {
              label: 'Bootstrap-Based Improvements for Inference with Clustered Errors',
              authors: 'A. C. Cameron, J. B. Gelbach & D. L. Miller',
              venue: 'Review of Economics and Statistics, 90(3): 414–427',
              year: 2008,
              note: 'Establishes pairs cluster bootstrap and wild cluster bootstrap when observations correlate within groups.',
            },
          ],
        },
        {
          id: 'check-bootstrap-failure',
          title: 'Diagnostic Check: Nonparametric Bootstrap & Dependent Data',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Resample at the independent unit (user/session cluster or temporal block), and never trust a naive i.i.d. bootstrap on clustered telemetry or sample maxima.',
          visual: (
            <CheckQuestion
              scenario="An observability engineer collects 10,000 Application Programming Interface (API) latency measurements across 40 mobile user sessions (250 requests per session, strong intra-session correlation ρ = 0.70 due to cold-start Transport Layer Security [TLS] + shared cellular towers) and wants a 95% Confidence Interval (CI) for 99th percentile (p99) latency."
              prompt="Which resampling procedure yields valid ~95% empirical coverage?"
              options={[
                {
                  id: 'a',
                  label: 'Run a standard i.i.d. bootstrap resampling 10,000 individual requests with replacement B = 5,000 times',
                  detail: 'Large B = 5,000 repairs within-session correlation.',
                },
                {
                  id: 'b',
                  label: 'Bootstrap the sample maximum max(X) instead of p99 because the maximum has smaller variance',
                  detail: 'Extreme order statistics converge cleanly under standard bootstrap.',
                },
                {
                  id: 'c',
                  label: 'Compute a standard parametric z-interval x̄ ± 1.96·(s/√10000) and shift it to p99',
                  detail: 'Central Limit Theorem (CLT) guarantees symmetric normal intervals around extreme quantiles.',
                },
                {
                  id: 'd',
                  label: 'Run a Cluster Bootstrap resampling the 40 whole user sessions with replacement (keeping all 250 requests inside each sampled session together)',
                  detail: 'Preserves the intra-session correlation structure and reflects the true effective sample of 40 independent sessions.',
                },
              ]}
              correctId="d"
              explanation="The independent observational unit is the session (40 sessions), NOT the individual request (10,000). Naive i.i.d. resampling pretends there are 10,000 independent draws, drastically underestimating standard errors and yielding severe under-coverage. Increasing B only reduces Monte Carlo simulation noise of the wrong bootstrap! Resampling whole sessions (Cluster Bootstrap) preserves intra-session correlation."
            />
          ),
          notes: (
            <>
              <p>
                Also watch out for <strong>few clusters</strong> (<MathFormula tex="G &lt; 20" />): when there are very few
                clusters in regression, <strong>Wild Cluster Bootstrap</strong> (flipping cluster residual signs with
                Rademacher weights <MathFormula tex="\pm 1" />) outperforms plain pairs cluster bootstrap.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'regression-diagnostics-causal-did',
      number: '9.2.2',
      title: 'Regression Diagnostics: Causal DAGs, VIF, HC3 & Difference-in-Differences (DiD)',
      depth: 'internals',
      summary:
        'Use Causal Directed Acyclic Graphs (DAGs) to separate Confounders, Mediators, and Colliders (Berkson’s Paradox), detect Multicollinearity via Variance Inflation Factor (VIF), apply Heteroscedasticity-Consistent (HC3) Standard Errors, and estimate causal lift via Difference-in-Differences (DiD).',
      prerequisites: [
        'Chapter 7 (probstat-08-estimation-exp-families-glms): Gauss–Markov OLS & GLMs',
        'Chapter 8 (probstat-05-inference-ab): Simpson’s Paradox & Observational Confounding',
        'Linear Algebra Basics (X⊤X Matrix Invertibility)',
      ],
      terms: [
        'Directed Acyclic Graph (DAG)',
        'Berkson’s Paradox (Collider Bias)',
        'Variance Inflation Factor (VIF)',
        'Heteroscedasticity-Consistent (HC3) Standard Errors',
        'Difference-in-Differences (DiD)',
      ],
      slides: [
        {
          id: 'causal-dags-confounders-mediators-colliders',
          title: 'Causal DAGs: Confounders, Mediators & Colliders (Berkson’s Paradox)',
          subtitle:
            'Why "throw every logged column into a Generalized Linear Model (GLM) or Ordinary Least Squares (OLS)" systematically breaks causal estimates',
          tag: 'Internals · Causal Structure',
          fragments: 0,
          takeaway:
            'Adjust for Confounders (common causes) to block backdoor bias, omit Mediators when estimating total effects, and NEVER condition on Colliders (common effects, creating Berkson’s Paradox).',
          visual: <CausalDagTriadSvg />,
          notes: (
            <>
              <p>
                Walk across the three causal triangles in the diagram above left to right: (1) a{' '}
                <strong>Confounder</strong> (<MathFormula tex="T \leftarrow Z \rightarrow Y" />) creates a fake link
                between treatment <MathFormula tex="T" /> and outcome <MathFormula tex="Y" /> unless you{' '}
                <em>condition on <MathFormula tex="Z" /></em>; (2) a <strong>Mediator</strong> (
                <MathFormula tex="T \rightarrow M \rightarrow Y" />) carries part of the real causal effect, so
                conditioning on <MathFormula tex="M" /> accidentally hides the total effect; and (3) a{' '}
                <strong>Collider</strong> (<MathFormula tex="T \rightarrow C \leftarrow Y" />) starts completely blocked—
                conditioning on <MathFormula tex="C" /> <em>opens</em> a spurious link!
              </p>
              <p>
                <strong>Berkson’s Paradox</strong> appears constantly in engineering: suppose among all services,{' '}
                <em>Code Quality</em> (<MathFormula tex="Q" />) and <em>Execution Speed</em> (<MathFormula tex="S" />)
                are independent. If a deployment gate only promotes services with <MathFormula tex="Q + S &gt; \tau" />{' '}
                (a <strong>collider</strong> <MathFormula tex="C" />), then among promoted services, slow ones must have
                high quality and buggy ones must be fast—producing a fake negative correlation!
              </p>
              <Callout kind="pitfall" title="Bad Controls in Production Regressions">
                Never condition an experiment’s regression adjustment (or CUPED covariate) on a{' '}
                <strong>post-treatment variable</strong>! Post-treatment variables are either <em>mediators</em> (blocking
                true lift) or <em>colliders</em> (introducing selection bias even in a randomized A/B test!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Causality: Models, Reasoning, and Inference (2nd ed.)',
              authors: 'J. Pearl',
              venue: 'Cambridge University Press',
              year: 2009,
              note: 'Formalizes d-separation, backdoor criterion, and collider bias in Causal DAGs.',
            },
          ],
        },
        {
          id: 'vif-multicollinearity-and-hc3-sandwich',
          title: 'Multicollinearity (VIF) & Heteroscedasticity-Robust (HC3) Standard Errors',
          subtitle:
            'Diagnosing inflated coefficient variance via Variance Inflation Factor (VIF) and fixing non-constant residual error variance in Ordinary Least Squares (OLS) with HC3 sandwich Standard Errors (SEs)',
          tag: 'Internals · Diagnostics',
          fragments: 3,
          takeaway:
            'VIF_j = 1/(1 − R_j²) flags unstable correlated predictors without invalidating predictions; HC3 sandwich standard errors weight squared residuals by (1 − h_ii)⁻² to remain valid under heteroscedasticity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Multicollinearity &amp; VIF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Regress predictor <MathFormula tex="X_j" /> on all other predictors to get{' '}
                      <MathFormula tex="R_j^2" />. Then{' '}
                      <MathFormula tex="\text{VIF}_j = \frac{1}{1 - R_j^2}" /> multiplies{' '}
                      <MathFormula tex="\text{Var}(\hat{\beta}_j)" />. If <MathFormula tex="R_j^2 = 0.90" />,{' '}
                      <MathFormula tex="\text{VIF}_j = 10" /> (SE inflates <MathFormula tex="\sqrt{10} = 3.16\times" />
                      !), flipping signs wildly while overall <MathFormula tex="R^2" /> stays high.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Classic OLS Variance Breaks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Ordinary Least Squares (OLS) assumes constant error variance (homoscedasticity):{' '}
                      <MathFormula tex="\text{Var}(\epsilon_i \mid X_i) = \sigma^2" />. In real latency or spend data,
                      variance explodes for heavy users (<MathFormula tex="\sigma_i^2 \propto X_i^2" />), making
                      homoscedastic SEs anti-conservative (fake tiny p-values!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      3. HC3 Sandwich Estimator
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      MacKinnon–White <strong>Heteroscedasticity-Consistent (HC3)</strong> covariance scales each
                      residual by leverage <MathFormula tex="h_{ii} = x_i^\top (X^\top X)^{-1}x_i" />:{' '}
                      <MathFormula tex="\hat{\Sigma}_{\text{HC3}} = (X^\top X)^{-1}\!\left(\sum_i \frac{\hat{e}_i^2}{(1-h_{ii})^2} x_i x_i^\top\right)\!(X^\top X)^{-1}" />
                      —protecting high-leverage finite samples!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Default to HC3 (or Cluster-Robust) SEs in Production GLMs">
                Classical <MathFormula tex="\hat{\sigma}^2(X^\top X)^{-1}" /> is almost never safe on observational or
                revenue data. Using <strong>HC3</strong> (the jackknife-like leverage-corrected sandwich estimator) is
                virtually free computationally and guards against both heteroscedasticity and high-leverage outliers.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Quick inline reminder of <strong>matrix invertibility</strong> for <MathFormula tex="(X^\top X)^{-1}" />:
                the columns of design matrix <MathFormula tex="X" /> must be linearly independent; when one column is
                nearly a linear combination of others (<MathFormula tex="R_j^2 \to 1" />), <MathFormula tex="X^\top X" />{' '}
                becomes nearly singular, driving its inverse entries—and <MathFormula tex="\mathrm{VIF}_j" />—skyward!
              </p>
              <p>
                Why <strong>HC3</strong> over White’s original <strong>HC0</strong>? In finite samples, OLS residuals{' '}
                <MathFormula tex="\hat{e}_i" /> at high-leverage points (<MathFormula tex="h_{ii}" /> near 1) are
                mechanically shrunk toward zero (<MathFormula tex="\text{Var}(\hat{e}_i) = (1-h_{ii})\sigma_i^2" />),
                causing HC0 to understate SEs. Dividing by <MathFormula tex="(1 - h_{ii})^2" /> closely approximates
                leave-one-out jackknife variance!
              </p>
            </>
          ),
          terms: ['Variance Inflation Factor (VIF)', 'Heteroscedasticity-Consistent (HC3) Standard Errors'],
          references: [
            {
              label: 'Some Heteroskedasticity-Consistent Covariance Matrix Estimators with Improved Finite Sample Properties',
              authors: 'J. G. MacKinnon & H. White',
              venue: 'Journal of Econometrics, 29(3): 305–325',
              year: 1985,
              note: 'Introduces HC2 and HC3 leverage-adjusted sandwich variance estimators.',
            },
          ],
        },
        {
          id: 'difference-in-differences-quasi-experiment',
          title: 'Difference-in-Differences (DiD): Causal Lift Without Randomization',
          subtitle:
            'Hand-tracing the 2×2 Difference-in-Differences (DiD) estimator and auditing the Parallel Trends identifying assumption',
          tag: 'Staff App · Quasi-Experiments',
          fragments: 0,
          takeaway:
            'Difference-in-Differences subtracts pre-existing group gaps and shared time shocks: τ̂_DiD = (Ȳ_{T,post} − Ȳ_{T,pre}) − (Ȳ_{C,post} − Ȳ_{C,pre}), valid iff Treated and Control would have evolved in parallel.',
          visual: (
            <StateTrace
              title="Worked 2×2 Difference-in-Differences (DiD): Regional Content Delivery Network (CDN) Rollout (p95 Latency, ms)"
              columns={['Metric / Term', 'Value', 'Causal Interpretation']}
              steps={[
                {
                  label: 'Pre-Period Baseline',
                  summary:
                    'Before CDN rollout: Treated Region West averages 140 ms; Control Region East averages 110 ms (a −30 ms / +30 ms baseline level difference!).',
                  state: {
                    'Treated (West) Pre': '140 ms',
                    'Control (East) Pre': '110 ms',
                    'Naive Cross-Sectional Diff': '+30 ms (Confounded by baseline!)',
                    'DiD Estimate τ̂': 'pending post-period',
                  },
                },
                {
                  label: 'Post-Period & Time Shock',
                  summary:
                    'Holiday traffic hits both regions: East (Control) slows from 110 → 125 ms (+15 ms global shock), while West (Treated) moves from 140 → 130 ms (−10 ms).',
                  state: {
                    'Treated (West) Post': '130 ms (Δ_T = −10 ms)',
                    'Control (East) Post': '125 ms (Δ_C = +15 ms)',
                    'Naive Pre–Post (West only)': '−10 ms (Misses +15 ms holiday shock!)',
                    'DiD Estimate τ̂': 'pending second difference',
                  },
                },
                {
                  label: 'Two-Way DiD Subtraction',
                  summary:
                    'Subtract Control trend (+15 ms) from Treated trend (−10 ms): τ̂_DiD = (−10) − (+15) = −25 ms true CDN latency reduction!',
                  status: 'ok',
                  state: {
                    'Treated Change (Δ_T)': '130 − 140 = −10 ms',
                    'Control Change (Δ_C)': '125 − 110 = +15 ms',
                    'Equivalent Regression': 'Y = β₀ + β₁·Treat + β₂·Post + τ_DiD·(Treat×Post)',
                    'DiD Estimate τ̂': '−25 ms (True CDN speedup!)',
                  },
                },
                {
                  label: 'Parallel Trends Violation Check',
                  summary:
                    'Falsification warning: if West was already diverging from East in pre-treatment weeks (event-study pre-trend ≠ 0), Parallel Trends fails and τ̂_DiD is biased!',
                  status: 'fault',
                  state: {
                    'Pre-Trend Placebo (t = −3..−1)': 'Diverging by −8 ms/wk → FAIL',
                    'Clustered SE Requirement': 'Cluster SEs by region/unit (Bertrand et al. 2004)',
                    'Equivalent Regression': 'Add unit & time fixed effects (TWFE)',
                    'DiD Estimate τ̂': 'Biased if pre-trends non-parallel',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Difference-in-Differences (DiD)</strong> defeats both naive baselines: comparing
                Treated vs. Control post-only fails when West is structurally slower (<MathFormula tex="+30\text{ ms}" />
                ), and comparing West Post vs. Pre fails when global holiday traffic shifts baseline latency (
                <MathFormula tex="+15\text{ ms}" />). Taking the double difference cancels both time-invariant regional
                differences and region-invariant time shocks!
              </p>
              <Callout kind="pitfall" title="Two Classic DiD Traps: Serial Correlation &amp; Staggered Rollouts">
                1) Never compute i.i.d. OLS standard errors in multi-week DiD panels—serial correlation inflates false
                positives to ~45% (Bertrand, Duflo &amp; Mullainathan 2004); cluster SEs at the treatment-unit level. 2)
                With staggered rollout dates and heterogeneous effects, standard Two-Way Fixed Effects (TWFE) can
                produce negative weights—use modern Callaway–Sant’Anna or Synthetic DiD estimators!
              </Callout>
            </>
          ),
          terms: ['Difference-in-Differences (DiD)', 'Parallel Trends Assumption'],
          references: [
            {
              label: 'Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania',
              authors: 'D. Card & A. B. Krueger',
              venue: 'American Economic Review, 84(4): 772–793',
              year: 1994,
              note: 'Landmark empirical 2×2 Difference-in-Differences study.',
            },
          ],
        },
        {
          id: 'check-regression-diagnostics',
          title: 'Diagnostic Check: Colliders, VIF, HC3 & Difference-in-Differences',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'Always map variables onto a Causal DAG before adding regression controls, check VIF for collinearity, use HC3/clustered SEs, and verify pre-trends in DiD.',
          visual: (
            <CheckQuestion
              scenario="An engineering analytics team investigates whether microservice processor utilization (U) causes Request Errors (E) using only Priority-0 (P0) Postmortem Incident tickets (I = 1). In the broader fleet, high utilization (U) and bad code deploys (D) are independent causes of incidents (U → I ← D), and D strongly drives errors (D → E). Inside the P0 incident subset, Ordinary Least Squares (OLS) regression reports a statistically significant NEGATIVE slope between utilization and errors (p = 0.004, homoscedastic Standard Errors [SEs])."
              prompt="What is the primary methodological flaw explaining this counterintuitive negative slope?"
              options={[
                {
                  id: 'a',
                  label: 'Collider Selection Bias (Berkson’s Paradox): restricting analysis to Incident tickets (I = 1) conditions on a common effect of U and D, creating a spurious negative correlation between U and D (and thus between U and E)',
                  detail: 'Among incidents, low-CPU incidents had to come from bad deploys D, which in turn raise Errors E!',
                },
                {
                  id: 'b',
                  label: 'Severe Multicollinearity: Variance Inflation Factor (VIF) > 10 between processor utilization (U) and Incident tickets guarantees a negative sign',
                  detail: 'VIF flips regression slopes even when predictors are independent.',
                },
                {
                  id: 'c',
                  label: 'Failure to use HC3 heteroscedasticity-robust standard errors flipped the positive causal slope into −0.004',
                  detail: 'Sandwich Standard Error (SE) estimators change point-estimate signs β̂.',
                },
                {
                  id: 'd',
                  label: 'Difference-in-Differences (DiD) Parallel Trends failed because CPU utilization is a mediator rather than a confounder',
                  detail: 'DiD applies to single-snapshot postmortem ticket filtering.',
                },
              ]}
              correctId="a"
              explanation="Restricting the dataset to I = 1 conditions on the collider U → I ← D. Even though U and D are independent across the fleet, conditioning on I = 1 creates a spurious negative association between U and D (if an incident occurred without high CPU, a bad deploy D was likely responsible!). Since D → E, U inherits a negative correlation with E. Note also: HC3 changes standard errors, NEVER the OLS point estimate β̂."
            />
          ),
          notes: (
            <>
              <p>
                Keep the key invariant sharp: <strong>HC3 / Cluster-Robust estimators only change the covariance matrix
                (SEs and p-values), never the OLS slope <MathFormula tex="\hat{\beta}" /></strong>! When the slope
                itself flips sign unexpectedly, check your Causal DAG (confounder omitted, or collider/mediator
                conditioned on).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lab-sota-and-synthesis-check',
      number: '9.2.3',
      title: 'Interactive Lab, 2024–2026 SOTA Causal/Resampling & Synthesis Check',
      depth: 'sota',
      summary:
        'Interact with McmcBootstrapAndRegressionLab (Step-0 POE across Beta–Binomial shrinkage, MH vs. HMC–NUTS mixing, p99 Cluster Bootstrap, and Collider bias), explore 2024–2026 State-of-the-Art (SOTA) Synthetic DiD and Double Machine Learning (DML), audit HC3 + Cluster Bootstrap in Python, and complete the chapter check.',
      prerequisites: [
        'Sections 9.1.1–9.1.3 (Bayesian Updating, MCMC & VI)',
        'Sections 9.2.1–9.2.2 (Bootstrap, Permutation & Regression Diagnostics)',
      ],
      terms: [
        'Synthetic Difference-in-Differences (SDID)',
        'Double / Debiased Machine Learning (DML)',
        'Neyman Orthogonality & Cross-Fitting',
      ],
      slides: [
        {
          id: 'mcmc-bootstrap-regression-lab-slide',
          title: 'Interactive Lab: Shrinkage, MCMC Mixing, p99 Bootstrap & Collider Bias',
          subtitle:
            'Predict–Observe–Explain (POE) across 4 computational inference challenges: Beta–Binomial CTR shrinkage, MH vs. HMC–NUTS, p99 Cluster Bootstrap, and Berkson’s Collider',
          tag: 'SOTA · Interactive POE Lab',
          fragments: 0,
          takeaway:
            'Hands-on POE confirms four pillars: priors stabilize small n; gradients cure O(d²) MCMC stalling; resampling must respect cluster independence; and conditioning on colliders fabricates causal slopes.',
          visual: <McmcBootstrapAndRegressionLab />,
          notes: (
            <>
              <p>
                Walk through all 4 presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>1. Beta–Binomial Shrinkage:</strong> Watch 1/2 (50% MLE) shrink to 13.6%, falling behind
                  150/1,000 (14.9%).
                </li>
                <li>
                  <strong>2. MH vs. HMC–NUTS:</strong> Compare <MathFormula tex="\text{ESS}=19" /> (random walk) vs.{' '}
                  <MathFormula tex="\text{ESS}=780" /> (Hamiltonian leapfrog) along a <MathFormula tex="\rho=0.95" />{' '}
                  ridge.
                </li>
                <li>
                  <strong>3. p99 Bootstrap:</strong> Observe naive i.i.d. CI <code>[166, 204]</code> ms under-covering vs.
                  Session-Cluster CI <code>[148, 238]</code> ms.
                </li>
                <li>
                  <strong>4. Collider / Berkson Bias:</strong> Watch <MathFormula tex="\hat{\beta} = +0.02" /> twist to{' '}
                  <MathFormula tex="-0.62" /> when conditioning on <MathFormula tex="C=1" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-sdid-and-double-ml',
          title: '2024–2026 State of the Art (SOTA): Synthetic DiD & Double Machine Learning (DML)',
          subtitle:
            'Modern causal & inference tooling at Staff/Principal scale: Synthetic Difference-in-Differences (SDID) and Double/Debiased Machine Learning (DML)',
          tag: 'SOTA · Modern Causal ML',
          fragments: 3,
          takeaway:
            'Synthetic DiD reweights control units and pre-periods to satisfy Parallel Trends automatically; Double Machine Learning (DML) uses cross-fitting and Neyman-orthogonal residuals to de-bias high-dimensional non-linear confounders.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Synthetic DiD (SDID)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Arkhangelsky et al. (2021) unify Synthetic Controls and{' '}
                      <strong>Difference-in-Differences (DiD)</strong>: solve for unit weights{' '}
                      <MathFormula tex="\omega_i" /> and time weights <MathFormula tex="\lambda_t" /> so weighted
                      control units match pre-treatment trajectories closely—rescuing quasi-experiments when unweighted
                      Parallel Trends fail!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Double Machine Learning (DML)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      With 500 non-linear confounders <MathFormula tex="X" />, naive ML regularization biases{' '}
                      <MathFormula tex="\hat{\theta}" />. <strong>DML</strong> (Chernozhukov et al., 2018) fits ML
                      models <MathFormula tex="\hat{m}(X)=\mathbb{E}[Y|X]" /> and{' '}
                      <MathFormula tex="\hat{e}(X)=\mathbb{E}[T|X]" /> via <strong>K-fold cross-fitting</strong>, then
                      regresses residuals <MathFormula tex="(Y - \hat{m}) \sim (T - \hat{e})" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Staff Engineering Playbook
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      1) Draw the Causal Directed Acyclic Graph (DAG) before writing queries; 2) Use Empirical Bayes /
                      Hamiltonian Monte Carlo (HMC–NUTS) for sparse hierarchies; 3) Bootstrap <em>independent</em>{' '}
                      clusters for tail Service Level Objectives (SLOs); 4) Pair <strong>DML / SDID</strong> with
                      Heteroscedasticity-Consistent (HC3) or cluster-robust inference when A/B tests are impossible.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why Cross-Fitting + Neyman Orthogonality Works">
                Because the partialling-out score <MathFormula tex="(Y - m(X)) - \theta(T - e(X))" /> is{' '}
                <strong>Neyman-orthogonal</strong>, first-stage ML estimation errors multiply as{' '}
                <MathFormula tex="O(\|\hat{m}-m\| \cdot \|\hat{e}-e\|) = O(n^{-1/2})" />—delivering{' '}
                <MathFormula tex="\sqrt{n}" />-consistent Confidence Intervals even when random forests or gradient
                boosted trees converge at <MathFormula tex="O(n^{-1/4})" />!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Double Machine Learning (DML)</strong> generalizes the Frisch–Waugh–Lovell theorem
                (partialling out covariates in linear regression) to arbitrary non-linear ML nuisance predictors, and is
                widely deployed in EconML / DoubleML libraries (2024–2026) for observational pricing, churn, and
                infrastructure capacity modeling.
              </p>
            </>
          ),
          terms: [
            'Synthetic Difference-in-Differences (SDID)',
            'Double / Debiased Machine Learning (DML)',
            'Neyman Orthogonality & Cross-Fitting',
          ],
          references: [
            {
              label: 'Synthetic Difference-in-Differences',
              authors: 'D. Arkhangelsky, S. Athey, D. A. Hirshberg, G. W. Imbens & S. Wager',
              venue: 'American Economic Review, 111(12): 4088–4118',
              year: 2021,
              note: 'Double-weighted DiD + Synthetic Control estimator with unit and time weights.',
            },
            {
              label: 'Double/Debiased Machine Learning for Treatment and Structural Parameters',
              authors: 'V. Chernozhukov, D. Chetverikov, M. Demirer, E. Duflo, C. Hansen, W. Newey & J. Robins',
              venue: 'The Econometrics Journal, 21(1): C1–C68',
              year: 2018,
              note: 'Cross-fitting and Neyman-orthogonal partialling-out for √n-consistent causal inference with ML.',
            },
          ],
        },
        {
          id: 'python-cluster-bootstrap-and-hc3',
          title: 'Executable Audit: Cluster Bootstrap p99 & OLS HC3 Sandwich SE in Python',
          subtitle:
            'Comparing naive independent and identically distributed (i.i.d.) vs. Session-Cluster Bootstrap Confidence Intervals (CIs) for 99th percentile (p99) latency and computing Ordinary Least Squares (OLS) Heteroscedasticity-Consistent (HC3) Standard Errors (SEs) in 33 lines',
          tag: 'Internals · Python Audit',
          fragments: 0,
          takeaway:
            'Resampling whole session clusters instead of raw requests widens the p99 CI honestly, and scaling squared OLS residuals by (1 − h_ii)⁻² produces exact HC3 standard errors.',
          visual: (
            <CodeWalkthrough
              title="cluster_bootstrap_and_hc3.py"
              language="python"
              code={`import random

def quantile(xs, q=0.99):
    s = sorted(xs)
    return s[min(len(s) - 1, int(q * (len(s) - 1)))]

random.seed(11)
# 30 sessions, 10 requests each sharing a per-session cold-start shock
sessions = []
for _ in range(30):
    s_shock = random.expovariate(0.02)
    sessions.append([40.0 + s_shock + random.expovariate(0.1) for _ in range(10)])
flat = [x for s in sessions for x in s]

def boot_ci(resample_fn, B=1000):
    stats = sorted(quantile(resample_fn(), 0.99) for _ in range(B))
    return stats[int(0.025 * B)], stats[int(0.975 * B)]

iid_lo, iid_hi = boot_ci(lambda: [random.choice(flat) for _ in flat])
clu_lo, clu_hi = boot_ci(lambda: [x for s in random.choices(sessions, k=len(sessions)) for x in s])
print(f"i.i.d. p99 CI: [{iid_lo:.1f}, {iid_hi:.1f}] | Cluster p99 CI: [{clu_lo:.1f}, {clu_hi:.1f}]")

# Simple 1D OLS y = a + b*x with HC3 SE (leverage h_ii = 1/n + (x_i - xbar)^2 / Sxx)
xs = [1.0, 2.0, 3.0, 4.0, 10.0]
ys = [2.1, 3.9, 6.2, 7.8, 25.0]  # High-leverage heteroscedastic point at x=10
n = len(xs)
xb, yb = sum(xs) / n, sum(ys) / n
sxx = sum((x - xb) ** 2 for x in xs)
b1 = sum((x - xb) * (y - yb) for x, y in zip(xs, ys)) / sxx
b0 = yb - b1 * xb
res = [y - (b0 + b1 * x) for x, y in zip(xs, ys)]
h = [1.0 / n + ((x - xb) ** 2) / sxx for x in xs]
hc3_se = (sum(((x - xb) * e / (1.0 - hi)) ** 2 for x, e, hi in zip(xs, res, h)) / (sxx ** 2)) ** 0.5
ols_se = (sum(e * e for e in res) / ((n - 2) * sxx)) ** 0.5
print(f"Slope b1={b1:.3f} | Naive OLS SE={ols_se:.3f} vs. HC3 SE={hc3_se:.3f}")`}
              steps={[
                {
                  title: '1. Generate Clustered Session Latency Data',
                  lines: [7, 8, 9, 10, 11, 12],
                  tag: 'Correlated Clusters',
                  explanation:
                    'Each session draws one shared s_shock across all 10 of its requests, mimicking real Transport Layer Security (TLS) / cache session correlation.',
                },
                {
                  title: '2. Compare Naive i.i.d. vs. Cluster Bootstrap',
                  lines: [14, 15, 16, 18, 19, 20],
                  tag: 'Resampling Unit',
                  explanation:
                    'Naive i.i.d. resampling gives an overly narrow p99 CI [206.3, 217.2] (width 10.8 ms), whereas Cluster Bootstrap preserves session dependence to give [153.4, 217.2] (width 63.8 ms).',
                },
                {
                  title: '3. Compute OLS Slope & Hat Leverage h_ii',
                  lines: [23, 24, 25, 26, 27, 28, 29, 30],
                  tag: 'Regression Leverage',
                  explanation:
                    'Fits y = b0 + b1·x (b1 = 2.594) and computes exact hat-matrix diagonal h_ii = 1/n + (x_i − x̄)²/S_xx for the high-leverage point x = 10.',
                },
                {
                  title: '4. HC3 vs. Naive Homoscedastic SE',
                  lines: [31, 32, 33],
                  tag: 'Sandwich Variance',
                  explanation:
                    'Dividing each residual by (1 − h_ii) before squaring yields HC3 SE = 0.660 vs. naive OLS SE = 0.128—protecting inference at high-leverage outliers.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read the two experiments inside <code>cluster_bootstrap_and_hc3.py</code> carefully. Lines 9–20 simulate
                30 user sessions of 10 requests each sharing one cold-start shock: resampling individual requests ignores
                that grouping and reports a falsely narrow 95% CI (width ~11 ms), whereas resampling <em>whole sessions</em>{' '}
                honestly widens the CI to ~64 ms!
              </p>
              <p>
                Lines 23–33 then trace the 1D <strong>leverage</strong> formula{' '}
                <MathFormula tex="h_{ii} = \frac{1}{n} + \frac{(x_i - \bar{x})^2}{S_{xx}}" /> (where{' '}
                <MathFormula tex="S_{xx} = \sum(x_i - \bar{x})^2" />). Points far from <MathFormula tex="\bar{x}" />{' '}
                (here <MathFormula tex="x = 10" />) pull the regression line toward themselves, shrinking their own raw
                residual <MathFormula tex="\hat{e}_i" />. Dividing by <MathFormula tex="(1 - h_{ii})" /> before squaring
                recovers an honest HC3 standard error (0.660 vs. naive OLS 0.128)!
              </p>
            </>
          ),
        },
        {
          id: 'check-ch7-synthesis',
          title: 'Concluding Synthesis Check: End-to-End Staff Inference Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.3',
          fragments: 0,
          takeaway:
            'Combine Empirical Bayes shrinkage for sparse entities, HMC–NUTS for calibrated hierarchical posteriors, Block/Cluster Bootstrap for dependent tail metrics, and Causal DAG + DiD/HC3 checks for observational modeling.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer is auditing four production analytics pipelines: (I) Ranking 5,000 new ad creatives where many have 0–3 impressions; (II) Sampling a 60-parameter hierarchical pricing model with strongly correlated random slopes; (III) Computing a 95% Confidence Interval (CI) for 99th percentile (p99) weekly checkout latency across autocorrelated daily traffic; (IV) Estimating the Average Treatment Effect (ATE) of a mandatory regional firewall rule deployed in Region A (not Region B) with 8 weeks of parallel pre-treatment history."
              prompt="Which end-to-end statistical toolkit selection matches ALL FOUR pipelines cleanly?"
              options={[
                {
                  id: 'a',
                  label: '(I) Raw Maximum Likelihood Estimation (MLE) ranking; (II) Random-Walk Metropolis–Hastings; (III) Naive independent and identically distributed (i.i.d.) request bootstrap; (IV) Post-only cross-sectional Ordinary Least Squares (OLS)',
                  detail: 'Simplest baseline estimators across all four workloads.',
                },
                {
                  id: 'b',
                  label: '(I) Mean-Field Variational Inference (VI) only; (II) Exact Beta–Binomial conjugacy; (III) Permutation test on sample maxima; (IV) Condition on incident colliders',
                  detail: 'Uses variational bounds and collider adjustment.',
                },
                {
                  id: 'c',
                  label: '(I) Conjugate Beta–Binomial Empirical Bayes shrinkage; (II) Hamiltonian Monte Carlo with No-U-Turn Sampler (HMC–NUTS, verified via split-R̂ ≤ 1.01 and Effective Sample Size [ESS]); (III) Moving Block / Cluster Bootstrap preserving time/session dependence; (IV) Difference-in-Differences (DiD) with Parallel Trends pre-checks and cluster-robust Standard Errors (SEs)',
                  detail: 'Matches each problem’s data-generating process, geometry, dependence structure, and causal identification.',
                },
                {
                  id: 'd',
                  label: '(I) Difference-in-Differences (DiD); (II) Mean-Field VI for guaranteed wider variance; (III) Parametric Gaussian z-interval; (IV) Heteroscedasticity-Consistent (HC3) OLS ignoring pre-period baselines',
                  detail: 'Relies on reverse Kullback–Leibler (KL) widening and homoscedastic/Gaussian assumptions.',
                },
              ]}
              correctId="c"
              explanation="Each pipeline demands the right statistical tool: (I) Conjugate Beta–Binomial shrinkage stabilizes low-impression creatives in O(1); (II) HMC–NUTS uses gradients to avoid O(d²) random-walk stalling on correlated hierarchical slopes; (III) Block/Cluster Bootstrap preserves autocorrelation when constructing distribution-free p99 CIs; (IV) Difference-in-Differences removes baseline regional gaps and shared time shocks when parallel pre-trends hold, with cluster-robust SEs handling serial correlation."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing <strong>Chapter 9: Bayesian Updating, MCMC, Bootstrap &amp; Regression
                Diagnostics</strong>! You now have the complete computational inference stack—from conjugate shrinkage
                and gradient-driven HMC–NUTS / Variational ELBO, through distribution-free Block/Cluster Bootstrap and
                Permutation testing, to Causal DAGs, VIF/HC3 diagnostics, Difference-in-Differences, and Double Machine
                Learning.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
