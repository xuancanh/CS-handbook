import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function BootstrapVsPermutationSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Bootstrap resampling with replacement within groups versus Permutation shuffling without replacement across groups"
    >
      {/* Left: Bootstrap */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Empirical Bootstrap (Goal: SE &amp; Confidence Interval)
      </text>
      <text x="207" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Resample WITH replacement INSIDE each arm separately
      </text>
      <rect x="34" y="64" width="160" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="114" y="81" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text)">
        Treat [21, 26, 30]
      </text>
      <text x="114" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        -&gt; [21, 21, 30]*
      </text>
      <rect x="218" y="64" width="160" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="298" y="81" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text)">
        Ctrl [14, 18, 22]
      </text>
      <text x="298" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        -&gt; [18, 22, 22]*
      </text>
      <rect x="34" y="120" width="344" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="206" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Preserves observed difference; mimics sampling from P_hat
      </text>
      <text x="206" y="158" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Works for medians, ratios, quantiles, p99 without CLT formula!
      </text>
      <text x="206" y="175" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        95% CI = [Q_0.025(θ*), Q_0.975(θ*)] (or BCa)
      </text>

      {/* Right: Permutation */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Exact / Monte Carlo Permutation (Goal: Null p-value)
      </text>
      <text x="613" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Pool all units &amp; shuffle labels WITHOUT replacement
      </text>
      <rect x="440" y="64" width="346" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="613" y="81" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text)">
        Pooled [21, 26, 30, 14, 18, 22] -&gt; Shuffle labels T / C
      </text>
      <text x="613" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        T*=[14, 30, 18], C*=[21, 26, 22]
      </text>
      <rect x="440" y="120" width="346" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="613" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Simulates Sharp Null H0: Y_i(1) = Y_i(0) for every unit i
      </text>
      <text x="613" y="158" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Exact finite-sample Type I error control (no normality needed)
      </text>
      <text x="613" y="175" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        p = (1 + #&#123;|Δ*| &ge; |Δ_obs|&#125;) / (B + 1)
      </text>
    </svg>
  );
}

export const bootstrapPermutationTopic: Topic = {
  id: 'bootstrap-and-permutation-inference',
  number: '2.3',
  title: 'Empirical Bootstrap & Permutation Tests',
  summary:
    'Resampling-based standard errors, BCa intervals, sharp-null permutation tests, worked hand calculations, and cluster/paired bootstrap in Python.',
  status: 'ready',
  sections: [
    {
      id: 'bootstrap-permutation-mechanics',
      number: '2.3.1',
      title: 'Empirical Bootstrap & Exact Permutation Tests',
      depth: 'mechanism',
      summary:
        'When parametric t-tests fail, contrasting with-replacement bootstrap against without-replacement permutation, and concrete hand calculations.',
      terms: ['Empirical Bootstrap', 'Permutation Test', 'Sharp Null Hypothesis', 'BCa Interval', 'Cluster Bootstrap'],
      slides: [
        {
          id: 'resampling-vocab-primer',
          title: 'Inference Without Parametric Formulas: Bootstrap vs. Permutation',
          subtitle: 'Two resampling engines with completely different goals',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Bootstrap resamples WITH replacement to measure estimator uncertainty (CIs); permutation shuffles WITHOUT replacement to test H0 (p-values).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Need:</strong> Your team wants a 95% confidence interval on the{' '}
                  <strong>median checkout latency</strong> or the <strong>p95/p50 ratio</strong> across
                  a small A/B test (<MathFormula tex="n = 80" />). There is no clean textbook t-test
                  formula for complex nonlinear statistics on skewed data!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Empirical Bootstrap (Efron, 1979)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Treats the observed sample <MathFormula tex="\hat{F}_n" /> as a stand-in for the
                      true population <MathFormula tex="F" />. Draws <MathFormula tex="B" /> samples of
                      size <MathFormula tex="n" /> <strong>with replacement</strong>, recomputes{' '}
                      <MathFormula tex="\hat{\theta}^*_b" />, and reads SE or quantiles directly from
                      the <MathFormula tex="B" /> replicates.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Permutation / Randomization Test (Fisher)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Tests the <strong>Sharp Null</strong> <MathFormula tex="H_0: Y_i(1) = Y_i(0)" />{' '}
                      for every unit <MathFormula tex="i" />. Under <MathFormula tex="H_0" />, treatment
                      labels are arbitrary—so we shuffle labels <strong>without replacement</strong> to
                      get the exact null distribution!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">BCa (Bias-Corrected &amp; Accelerated) Bootstrap</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Plain percentile intervals <MathFormula tex="[Q_{0.025}, Q_{0.975}]" /> can under-cover
                    skewed ratios or medians in small samples. <strong>BCa</strong> adjusts quantile
                    endpoints using a bias factor <MathFormula tex="\hat{z}_0" /> and skewness/acceleration{' '}
                    <MathFormula tex="\hat{a}" /> (via jackknife) for second-order accuracy.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A frequent interview mistake is mixing up how Bootstrap and Permutation resample:
              </p>
              <ul>
                <li>
                  <strong>Bootstrap</strong> mimics <em>drawing new datasets from nature</em>—so it
                  samples <strong>with replacement</strong> of size <MathFormula tex="n" />{' '}
                  <em>separately</em> inside Treatment and Control, preserving any real difference.
                </li>
                <li>
                  <strong>Permutation</strong> mimics <em>re-running the coin flip under zero effect</em>—so
                  it pools Treatment + Control and shuffles assignment labels{' '}
                  <strong>without replacement</strong>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'resampling-svg-diagram',
          title: 'Visualizing With-Replacement vs. Without-Replacement Resampling',
          subtitle: 'Side-by-side mechanics and output formulas',
          tag: 'Visual Model',
          takeaway:
            'Always include the +1 Laplace correction (1 + count) / (B + 1) in Monte Carlo permutation p-values so p is never falsely 0.',
          visual: <BootstrapVsPermutationSvg />,
          notes: (
            <>
              <p>
                Notice the <code>(1 + count) / (B + 1)</code> formula on the right panel (Phipson &amp;
                Smyth, 2010). If you run 1,000 random shuffles and none exceed your observed difference,
                reporting <code>p = 0.000</code> violates exact Type I error control (especially under
                multiple-testing corrections!). Adding 1 to numerator and denominator treats the observed
                labeling itself as one valid draw from the null pool.
              </p>
            </>
          ),
        },
        {
          id: 'resampling-worked-hand',
          title: 'Worked Hand Example: 5-Value Bootstrap & Exact Permutation',
          subtitle: 'Enumerating exact permutation combinations and bootstrap replicates by hand',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'With n=2 vs n=3 observations, there are only C(5,2) = 10 total labelings—small enough to compute an exact p-value by hand!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tiny Dataset: Control = [2, 4] (mean 3.0), Treatment = [6, 8, 10] (mean 8.0)</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Observed difference: <MathFormula tex="\Delta_{\text{obs}} = 8.0 - 3.0 = +5.0" />.
                  How many ways can 5 pooled values <MathFormula tex="\{2, 4, 6, 8, 10\}" /> be split
                  into 2 Control and 3 Treatment? <MathFormula tex="\binom{5}{2} = 10" /> combinations!
                </p>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Part A: Exact Two-Sided Permutation p-value (All 10 Splits)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Control = &#123;2, 4&#125; (mean 3), Treat = &#123;6, 8, 10&#125; (mean 8):</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>Δ = +5.0 (|Δ| &ge; 5)</span>
                    </div>
                    <div className="kv-row">
                      <span>Control = &#123;8, 10&#125; (mean 9), Treat = &#123;2, 4, 6&#125; (mean 4):</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>Δ = −5.0 (|Δ| &ge; 5)</span>
                    </div>
                    <div className="kv-row">
                      <span>Other 8 splits (e.g. &#123;2,6&#125; vs &#123;4,8,10&#125; &rarr; Δ=+3.33, max remaining is ±3.33):</span>
                      <span className="mono">|Δ| &lt; 5.0</span>
                    </div>
                    <div className="kv-row">
                      <span>Exact two-sided p-value = 2 / 10:</span>
                      <span className="mono" style={{ fontWeight: 700 }}>p = 0.20 (no normality assumption!)</span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Part B: 4 Sample Bootstrap Replicates of Treatment Median (obs = 8)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Draw 1: [6, 6, 10] &rarr; median = 6; Draw 2: [6, 8, 10] &rarr; median = 8</span>
                      <span className="mono">[6, 8]</span>
                    </div>
                    <div className="kv-row">
                      <span>Draw 3: [8, 10, 10] &rarr; median = 10; Draw 4: [8, 8, 6] &rarr; median = 8</span>
                      <span className="mono">[10, 8]</span>
                    </div>
                    <div className="kv-row">
                      <span>Bootstrap SD across [6, 8, 10, 8]:</span>
                      <span className="mono">SE_boot ≈ 1.63 (for B=2000+, gives full CI)</span>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice something profound in Part A: even though Treatment <MathFormula tex="[6, 8, 10]" />{' '}
                is strictly higher than every Control point <MathFormula tex="[2, 4]" />, the minimum
                possible two-sided permutation p-value for <MathFormula tex="n_C=2, n_T=3" /> is{' '}
                <MathFormula tex="2 / \binom{5}{2} = 0.20" />! No test without parametric assumptions can
                ever reach <MathFormula tex="p < 0.05" /> with only 5 points—a great built-in guard against
                tiny-sample hallucinations.
              </p>
            </>
          ),
        },
        {
          id: 'cluster-bootstrap-python-check',
          title: 'Cluster Bootstrap, Failure Modes & Check',
          subtitle: 'Resampling users rather than clicks, plus when the bootstrap breaks',
          tag: 'Internals & Check',
          takeaway:
            'Resample at the independent unit (user_id, not event_id), and never use naive bootstrap for sample max/min or extreme heavy tails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="User-Clustered Bootstrap for Session-Level Ratio Metrics"
                filename="cluster_bootstrap.py"
                language="python"
                code={`import numpy as np

def cluster_bootstrap_ratio_ci(user_clicks, user_views, B=2000, seed=0):
    rng = np.random.default_rng(seed)
    n_users = len(user_clicks)
    # Draw B x n_users indices at the USER level (preserving correlation!)
    boot_ctrs = np.empty(B)
    for b in range(B):
        idx = rng.integers(0, n_users, size=n_users)
        boot_ctrs[b] = user_clicks[idx].sum() / user_views[idx].sum()
    return np.percentile(boot_ctrs, [2.5, 97.5])`}
                steps={[
                  {
                    title: 'Aggregate to independent cluster unit first',
                    lines: [3, 5],
                    tag: 'Unit of Randomization',
                    explanation:
                      'user_clicks[i] and user_views[i] are per-user totals. Sampling individual pageviews would break within-user correlation and wildly underestimate CI width.',
                  },
                  {
                    title: 'Resample whole users with replacement',
                    lines: [8, 10],
                    tag: 'Cluster Bootstrap',
                    explanation:
                      'Each draw samples n_users indices with replacement and computes total_clicks / total_views—capturing both numerator/denominator variance and their covariance automatically!',
                  },
                ]}
              />

              <Callout kind="pitfall" title="Three Classic Bootstrap Failure Cases">
                1. <strong>Extreme order statistics (min/max):</strong> A bootstrap draw only sees the
                observed maximum with prob <MathFormula tex="1 - e^{-1} \approx 63.2\%" />—failing
                consistency! 2. <strong>Infinite-variance Pareto tails</strong> (<MathFormula tex="\alpha \le 2" />):
                subsampling (<MathFormula tex="m \ll n" />) or m-out-of-n bootstrap is needed. 3.{' '}
                <strong>Dependent time series:</strong> shuffling single days destroys autocorrelation—use{' '}
                <em>block bootstrap</em> instead.
              </Callout>

              <CheckQuestion
                prompt="You want a 95% confidence interval for Click-Through Rate (total clicks / total impressions) from a user-randomized experiment where each user averages 18 impressions. Which bootstrap procedure is valid?"
                options={[
                  {
                    id: 'a',
                    label: 'Resample individual impression rows with replacement and recompute clicks / impressions',
                  },
                  {
                    id: 'b',
                    label: 'Cluster-bootstrap whole users (resampling pairs (user_clicks, user_impressions) with replacement) and recompute sum(clicks) / sum(impressions)',
                  },
                  {
                    id: 'c',
                    label: 'Shuffle clicks across users without replacement 2,000 times and take the 2.5th and 97.5th percentiles',
                  },
                  {
                    id: 'd',
                    label: 'Replace each user’s impressions with the global average impressions before bootstrapping',
                  },
                ]}
                correctId="b"
                explanation="Option A breaks within-user correlation across the 18 impressions (yielding intervals ~3-4x too narrow). Option C is a permutation test (produces a null distribution for a p-value, not a confidence interval around the observed CTR). Option B—cluster-bootstrapping at the user level—preserves within-user correlation and denominator covariance."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the cluster bootstrap handles ratio metrics—and in Chapter 3 we will
                derive the closed-form <strong>Delta Method</strong> variance formula that matches this
                cluster bootstrap in <MathFormula tex="\mathcal{O}(n)" /> single-pass SQL without needing
                2,000 resamples!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
