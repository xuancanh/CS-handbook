import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment } from '@/primitives';

function DistributionIdiomsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four distribution comparison idioms: ECDF step function, Q-Q plot against theoretical normal quantiles, Violin plot showing bimodal pinch missed by Boxplot, and Ridgeline plot stacking density curves"
    >
      {/* 1. ECDF */}
      <rect x="8" y="10" width="194" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="105" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">1. ECDF (Zero Bins!)</text>
      <line x1="34" y1="162" x2="184" y2="162" stroke="var(--border-strong)" />
      <line x1="34" y1="45" x2="34" y2="162" stroke="var(--border-strong)" />
      <polyline
        points="34,162 56,162 56,142 74,142 74,116 95,116 95,88 122,88 122,64 156,64 156,48 182,48"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.3"
      />
      <line x1="34" y1="105" x2="182" y2="105" stroke="var(--text-faint)" strokeDasharray="3 3" />
      <text x="40" y="101" fontSize="8.2" fill="var(--text-muted)">p50</text>
      <text x="105" y="180" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Exact quantiles; 0 hyperparams</text>

      {/* 2. Q-Q Plot */}
      <rect x="210" y="10" width="194" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="307" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">2. Q-Q Plot (Normality)</text>
      <line x1="238" y1="162" x2="386" y2="162" stroke="var(--border-strong)" />
      <line x1="238" y1="45" x2="238" y2="162" stroke="var(--border-strong)" />
      <line x1="244" y1="154" x2="378" y2="52" stroke="var(--text-faint)" strokeDasharray="4 3" strokeWidth="1.5" />
      {[
        [248, 158], [265, 138], [285, 122], [307, 104], [329, 86], [350, 68], [374, 44],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.8" fill={i === 0 || i === 6 ? 'var(--danger)' : 'var(--accent)'} />
      ))}
      <text x="307" y="180" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">S-bend ends = heavy tails!</text>

      {/* 3. Violin vs Boxplot */}
      <rect x="412" y="10" width="194" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="509" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">3. Violin vs. Boxplot Trap</text>
      {/* Boxplot */}
      <line x1="464" y1="54" x2="464" y2="156" stroke="var(--text-muted)" strokeWidth="1.6" />
      <rect x="450" y="76" width="28" height="58" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.5" />
      <line x1="450" y1="105" x2="478" y2="105" stroke="var(--danger)" strokeWidth="2" />
      {/* Violin */}
      <path
        d="M 548 52 C 566 64 574 82 553 105 C 574 128 566 146 548 158 C 530 146 522 128 543 105 C 522 82 530 64 548 52 Z"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="1.8"
      />
      <line x1="548" y1="74" x2="548" y2="136" stroke="var(--purple)" strokeWidth="3" />
      <text x="509" y="180" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Box hides bimodal pinch; violin shows it</text>

      {/* 4. Ridgeline */}
      <rect x="614" y="10" width="198" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="713" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">4. Ridgeline (Joyplot)</text>
      {[
        { y: 74, peak: 684, c: '#99f6e4' },
        { y: 102, peak: 702, c: '#5eead4' },
        { y: 130, peak: 728, c: '#2dd4bf' },
        { y: 158, peak: 748, c: '#0f766e' },
      ].map((r, i) => (
        <path
          key={i}
          d={`M 632 ${r.y} Q ${r.peak - 24} ${r.y} ${r.peak} ${r.y - 24} Q ${r.peak + 24} ${r.y} 792 ${r.y} Z`}
          fill={r.c}
          fillOpacity="0.82"
          stroke="var(--bg-elevated)"
          strokeWidth="1.4"
        />
      ))}
      <text x="713" y="180" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Compare 6–20 ordered groups</text>
    </svg>
  );
}

export const distributionComparisonsTopic: Topic = {
  id: 'distribution-comparisons',
  number: '3.2',
  title: 'Bin-Free & Multi-Group Distributions: ECDF, Q-Q, Violin & Ridgeline',
  summary:
    'Eliminate arbitrary histogram binning with Empirical CDFs (ECDFs) and Quantile–Quantile (Q-Q) plots, and compare many groups cleanly using Violin and Ridgeline plots without boxplot blindness.',
  status: 'ready',
  sections: [
    {
      id: 'ecdf-qq-violin-ridgeline',
      number: '3.2.1',
      title: 'ECDF, Q-Q Plots, Violin & Ridgeline Plots',
      depth: 'concept',
      summary:
        'Read cumulative percentiles directly from an ECDF, diagnose skewness and heavy tails from Q-Q curvature, and know when Violin/Ridgeline beat Boxplots.',
      terms: ['ECDF', 'Q-Q plot', 'violin plot', 'ridgeline plot', 'boxplot bimodal blindness', 'heavy tail'],
      slides: [
        {
          id: 'dist-comp-vocab-primer',
          title: 'Moving Beyond Boxplots & Binning Guesswork',
          subtitle: 'Boxplots hide two-peak distributions; histograms invent bin sensitivity.',
          tag: 'Distribution Idioms',
          fragments: 1,
          takeaway: 'ECDFs show every single observation with zero bin parameters; Q-Q plots test distributional shape; Violin and Ridgeline plots reveal multimodality across groups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--warn)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>The Boxplot Illusion:</strong> A uniform distribution, a
                normal bell curve, and a <em>split bimodal distribution</em> with zero values near the median can all
                produce the <strong>exact same box-and-whisker diagram</strong> (identical Q1, median, Q3)! Never rely
                on a lone boxplot when checking new telemetry.
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Bin-Free Quantile Idioms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>ECDF (Empirical Cumulative Distribution Function):</strong> Plots <code>F̂(x) = (# of samples ≤ x) / n</code>. Zero bins, zero smoothing bias, exact p50/p95/p99 lookup!</li>
                      <li><strong>Q-Q (Quantile–Quantile) Plot:</strong> Plots your sorted sample quantiles (Y) against theoretical Gaussian quantiles (X). Straight line = Normal!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Multi-Group Shape Idioms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Violin Plot:</strong> Mirrors a vertical KDE curve symmetrically around a center boxplot/quantile bar — ideal for 2–6 categories (or <em>raincloud plots</em> adding raw jittered dots).</li>
                      <li><strong>Ridgeline Plot:</strong> Stacks overlapping KDE profiles vertically across ordered cohorts (e.g., months or release versions) to show drift over time.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ECDF', 'Q-Q plot', 'violin plot', 'ridgeline plot'],
          notes: (
            <>
              <p>
                Notice why <strong>ECDFs</strong> are an engineer’s sharpest first diagnostic: unlike histograms or KDEs,
                two engineers plotting an ECDF of the exact same data get the <strong>exact same curve</strong>—no bin
                widths, no bandwidths! Furthermore, overlaying 2–4 ECDFs on the same axes lets you see cleanly whether
                Model B beat Model A at every percentile (stochastic dominance).
              </p>
            </>
          ),
        },
        {
          id: 'dist-comp-visual-gallery',
          title: 'Visual Guide: Reading ECDF Steps, Q-Q Curvature, Violins & Ridgelines',
          subtitle: 'Recognize heavy tails, bimodal pinches, and cohort shifts at a glance.',
          tag: 'Visual Gallery',
          takeaway: 'An S-shaped curve bending above the diagonal at the right of a Q-Q plot proves heavy right tails (more extreme values than a Gaussian predicts).',
          visual: <DistributionIdiomsSvg />,
          terms: ['stochastic dominance', 'heavy tail S-curve'],
          notes: (
            <>
              <p>
                Inspect each panel carefully:
              </p>
              <ol>
                <li><strong>ECDF (Panel 1):</strong> Steep vertical rises indicate dense clusters; flat plateaus indicate empty gaps; reading across <code>y = 0.50</code> gives the exact median.</li>
                <li><strong>Q-Q Plot (Panel 2):</strong> If the sample matches a Normal distribution, points hug the dashed 45° line. Notice the red upper point bending sharply <em>above</em> the line and lower point below — a classic <strong>heavy-tailed / leptokurtic</strong> signature!</li>
                <li><strong>Violin vs. Boxplot (Panel 3):</strong> Left boxplot hides the empty waist around the median; right violin shows the hourglass bimodal pinch immediately.</li>
                <li><strong>Ridgeline (Panel 4):</strong> Stacking 4 cohorts vertically reveals a steady rightward drift while keeping overlap gentle (~20%–35% overlap ceiling so peaks don’t block neighbors).</li>
              </ol>
            </>
          ),
        },
        {
          id: 'ecdf-qq-worked-example',
          title: 'Worked Example: Hand-Computing ECDF & Q-Q Ranks on 8 Latency Values',
          subtitle: 'See why plotting position (i − 0.5)/n avoids infinity at p = 1.0.',
          tag: 'Worked Example',
          takeaway: 'Using Hazen plotting positions pᵢ = (i − 0.5)/n maps n sorted observations cleanly to theoretical quantiles without exploding Φ⁻¹(1) = +∞.',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                Sorted Sample (n = 8): [10, 12, 14, 15, 16, 18, 22, 95] ms
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Rank i</th>
                    <th>Value x(i)</th>
                    <th>ECDF F̂(x) = i/8</th>
                    <th>Q-Q Rank pᵢ = (i−0.5)/8</th>
                    <th>Normal zᵢ = Φ⁻¹(pᵢ)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">1</td>
                    <td className="mono">10 ms</td>
                    <td className="mono">0.125</td>
                    <td className="mono">0.0625</td>
                    <td className="mono">−1.53</td>
                  </tr>
                  <tr>
                    <td className="mono">4</td>
                    <td className="mono">15 ms</td>
                    <td className="mono">0.500</td>
                    <td className="mono">0.4375</td>
                    <td className="mono">−0.16</td>
                  </tr>
                  <tr>
                    <td className="mono">7</td>
                    <td className="mono">22 ms</td>
                    <td className="mono">0.875</td>
                    <td className="mono">0.8125</td>
                    <td className="mono">+0.89</td>
                  </tr>
                  <tr>
                    <td className="mono">8</td>
                    <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>95 ms</td>
                    <td className="mono">1.000</td>
                    <td className="mono">0.9375</td>
                    <td className="mono">+1.53 (vs 95 ms → huge jump above line!)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          terms: ['Hazen plotting position', 'normal quantile'],
          notes: (
            <>
              <p>
                Notice why Q-Q plots use <code>(i − 0.5) / n</code> instead of <code>i / n</code>: at <code>i = n</code>,{' '}
                <code>Φ⁻¹(1.0) = +∞</code>, which cannot be plotted! With <code>p₈ = 0.9375</code>, the theoretical
                normal z-score is <code>+1.53</code>, while the actual value jumps from <code>22 ms</code> to{' '}
                <code>95 ms</code> — shooting far above the straight diagonal line to flag the heavy right tail.
              </p>
            </>
          ),
        },
        {
          id: 'dist-comp-check',
          title: 'Distribution Idiom Check',
          subtitle: 'Pick the right distribution diagnostic for bimodal detection and bin-free comparisons.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You need to compare latency distributions across two deployment builds (v1 vs v2) without risking bin-width artifacts, AND separately check whether v2's residuals follow a Gaussian bell curve or have heavy right tails."
              prompt="Which pair of plots answers both questions most directly?"
              options={[
                { id: 'a', label: 'Two side-by-side boxplots for v1 vs v2, and a Sturges histogram for normality', detail: 'Tests boxplot bimodal blindness + Sturges under-binning' },
                { id: 'b', label: 'Overlaid ECDFs for bin-free v1 vs v2 comparison, and a Normal Q-Q plot for heavy-tail checking', detail: 'Tests exact bin-free ECDF + Q-Q tail curvature' },
                { id: 'c', label: 'A 100% stacked bar chart for v1 vs v2, and a pie chart of residuals', detail: 'Tests non-distribution idioms' },
                { id: 'd', label: 'A ridgeline plot of 2 builds with 80% vertical overlap', detail: 'Tests heavy ridgeline occlusion' },
              ]}
              correctId="b"
              explanation="Overlaid ECDFs compare every percentile between v1 and v2 with zero binning hyperparameters. A Normal Q-Q plot maps sample quantiles against theoretical Gaussian quantiles, making heavy right tails visibly bend upward above the 45° reference line."
            />
          ),
          notes: (
            <>
              <p>
                In practice, pairing an <strong>ECDF</strong> (or <strong>CCDF</strong> on log scales, Topic 3.4) with a{' '}
                <strong>Q-Q plot</strong> or <strong>Raincloud plot</strong> (violin + boxplot + jittered dots) catches
                virtually every distributional pathology!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
