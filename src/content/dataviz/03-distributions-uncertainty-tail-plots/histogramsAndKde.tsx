import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function HistogramKdePitfallsSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three histogram and KDE pitfalls: Sturges over-smoothing hiding two peaks, narrow sawtooth over-binning noise, and KDE boundary leakage below zero latency"
    >
      {/* 1. Too wide */}
      <rect x="10" y="10" width="256" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="138" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Sturges / Over-Wide Bins
      </text>
      <line x1="34" y1="162" x2="246" y2="162" stroke="var(--border-strong)" />
      <rect x="46" y="74" width="60" height="88" fill="var(--danger-soft)" stroke="var(--danger)" />
      <rect x="106" y="66" width="60" height="96" fill="var(--danger-soft)" stroke="var(--danger)" />
      <rect x="166" y="96" width="60" height="66" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="138" y="180" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Assumes Gaussian; merges 2 real modes!
      </text>

      {/* 2. Freedman-Diaconis balanced */}
      <rect x="282" y="10" width="256" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Freedman–Diaconis + KDE
      </text>
      <line x1="306" y1="162" x2="518" y2="162" stroke="var(--border-strong)" />
      {[88, 112, 48, 22, 56, 98, 72, 24].map((h, i) => (
        <rect key={i} x={314 + i * 24} y={162 - h} width="22" height={h} fill="var(--ok-soft)" stroke="var(--ok)" />
      ))}
      <path
        d="M 314 156 Q 348 48 378 135 Q 408 155 438 66 Q 470 55 508 156"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.4"
      />
      <text x="410" y="180" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        h = 2·IQR·n^(-1/3) resolves both peaks
      </text>

      {/* 3. KDE boundary leakage */}
      <rect x="554" y="10" width="256" height="195" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="682" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        3. KDE Boundary Leakage (&lt; 0 ms!)
      </text>
      <line x1="628" y1="45" x2="628" y2="162" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="574" y1="162" x2="794" y2="162" stroke="var(--border-strong)" />
      <path d="M 584 162 Q 612 120 628 72 Q 648 56 688 122 Q 726 156 778 162" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2.2" />
      <text x="602" y="102" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">−ms!</text>
      <text x="630" y="175" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">0 ms</text>
      <text x="682" y="191" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Gaussian tails spill into impossible negative values!
      </text>
    </svg>
  );
}

export const histogramsAndKdeTopic: Topic = {
  id: 'histograms-and-kde',
  number: '3.1',
  title: 'Histograms & Kernel Density Estimation (KDE)',
  summary:
    'Prevent bin-width and bandwidth choices from fabricating fake spikes or erasing real multimodal latency clusters, using Freedman–Diaconis, Silverman’s rule, and boundary-aware KDEs.',
  status: 'ready',
  sections: [
    {
      id: 'bin-width-and-bandwidth',
      number: '3.1.1',
      title: 'Histogram Bin-Width Pitfalls (Freedman–Diaconis vs. Sturges) & KDE Bias',
      depth: 'mechanism',
      summary:
        'Derive Sturges vs. Freedman–Diaconis bin widths, understand the KDE bias–variance trade-off, and fix boundary spillover at zero.',
      terms: ['histogram', 'Freedman-Diaconis rule', 'Sturges rule', 'KDE', 'bandwidth', 'boundary reflection'],
      slides: [
        {
          id: 'hist-kde-vocab-primer',
          title: 'Why the Exact Same Dataset Looks Unimodal or Sawtooth',
          subtitle: 'Every histogram and density curve makes a hidden smoothing assumption.',
          tag: 'Density Estimation',
          fragments: 1,
          takeaway: 'Histograms trade resolution against noise via bin width h; Sturges’ rule under-bins skewed/multimodal data, whereas Freedman–Diaconis adapts robustly using IQR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--danger)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--danger)' }}>The Disappearing Cache-Miss Mode:</strong> Plot 1,000 API
                latencies with a default 8-bin histogram (<code>Sturges’ rule</code>) and you see one smooth bell
                curve centered around 28 ms. Halve the bin width and suddenly you discover <strong>two sharp peaks</strong>{' '}
                — 12 ms (Redis hit) and 48 ms (Postgres fallback) — with almost nothing at 28 ms!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Histogram Rules Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Bin Width (h) &amp; Phase Offset:</strong> Changing where bin edges start (e.g., <code>0, 5, 10</code> vs. <code>2.5, 7.5, 12.5</code>) can shift peaks arbitrarily!</li>
                      <li><strong>Sturges’ Rule (1926):</strong> <code>k = ⌈log₂(n)⌉ + 1</code>. Derived for small normal distributions — shrinks to too few bins when <code>n &gt; 200</code> or data is skewed/bimodal.</li>
                      <li><strong>Freedman–Diaconis (1981):</strong> <code>h = 2 · IQR · n^(-1/3)</code>. Uses Interquartile Range (Q3−Q1), immune to outliers and scales cleanly as <code>n^(1/3)</code> bins.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Kernel Density Estimation (KDE) Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Kernel K(u):</strong> A small smooth bump (usually Gaussian) centered at every single data point <code>xᵢ</code>, eliminating bin-edge phase sensitivity.</li>
                      <li><strong>Bandwidth (b):</strong> Width of each Gaussian bump. Small <code>b</code> = noisy variance spikes; large <code>b</code> = high bias that smears valleys flat.</li>
                      <li><strong>Boundary Bias:</strong> Unbounded kernels spill density past hard walls like <code>0 ms</code> or <code>100%</code> unless clipped or reflected!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Sturges rule', 'Freedman-Diaconis', 'KDE', 'bandwidth'],
          notes: (
            <>
              <p>
                Every histogram is a piecewise-constant density estimator; a KDE replaces sharp rectangular boxes with a
                sum of smooth probability bumps:
              </p>
              <MathFormula tex="\hat{f}_b(x) = \frac{1}{n \, b} \sum_{i=1}^{n} K\!\left(\frac{x - x_i}{b}\right)" display />
              <p>
                Here <MathFormula tex="n" /> is sample count, <MathFormula tex="b &gt; 0" /> is the smoothing bandwidth,
                and <MathFormula tex="K" /> is the kernel function (e.g., standard Gaussian{' '}
                <MathFormula tex="K(u) = \frac{1}{\sqrt{2\pi}} e^{-u^2/2}" />).
              </p>
            </>
          ),
        },
        {
          id: 'hist-kde-pitfalls-visual',
          title: 'Visualizing Bin Collapse, Balanced Resolution & KDE Boundary Leakage',
          subtitle: 'Spot the three failure modes of default density charts before trusting a distribution shape.',
          tag: 'Visual Failure Modes',
          takeaway: 'Use Freedman–Diaconis for initial bin width, test multiple bandwidths, and reflect/log-transform KDEs bounded at zero.',
          visual: <HistogramKdePitfallsSvg />,
          terms: ['boundary leakage', 'multimodal bias'],
          notes: (
            <>
              <p>
                Examine all three failure patterns above:
              </p>
              <ol>
                <li>
                  <strong>Sturges / Over-Wide Bins (Left):</strong> Because Sturges gives only <code>11</code> bins at{' '}
                  <code>n = 1,000</code> regardless of outliers, one single 500 ms GC pause stretches the range and
                  forces 99% of normal requests into 1 or 2 giant bars!
                </li>
                <li>
                  <strong>Freedman–Diaconis + Balanced KDE (Center):</strong> Because <code>IQR = Q₃ − Q₁</code> ignores
                  the extreme top/bottom 25%, one outlier does not ruin the bin width — cleanly resolving both peaks.
                </li>
                <li>
                  <strong>KDE Boundary Leakage (Right):</strong> When latencies sit near <code>2 ms</code> with
                  bandwidth <code>b = 4 ms</code>, a naive Gaussian kernel places density at <code>−3 ms</code>! Fix
                  this by computing KDE on <code>log(latency)</code> or reflecting points across <code>0</code> (<code>xᵢ</code>{' '}
                  and <code>−xᵢ</code>) and clipping at <code>x ≥ 0</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'fd-vs-sturges-worked',
          title: 'Worked Calculation: Freedman–Diaconis vs. Sturges on 64 Latency Samples',
          subtitle: 'Compute exact bin counts by hand when an outlier stretches Max to 300 ms.',
          tag: 'Worked Math',
          takeaway: 'When a single 300 ms outlier inflates Range while IQR stays 24 ms, Sturges creates 43 ms bins (blinding everything below 40 ms), while Freedman–Diaconis gives crisp 12 ms bins.',
          visual: (
            <Derivation
              title="Comparing Sturges vs. Freedman–Diaconis on Skewed Latencies (n = 64)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Dataset Summary (n = 64 API requests)',
                  tex: '\\min = 4\\,\\text{ms}, \\; Q_1 = 12\\,\\text{ms}, \\; Q_3 = 36\\,\\text{ms}, \\; \\max = 300\\,\\text{ms}',
                  note: 'Here IQR = Q₃ − Q₁ = 36 − 12 = 24 ms, while total Range = 300 − 4 = 296 ms because of a single 300 ms outlier.',
                },
                {
                  label: '2. Sturges’ Rule Calculation',
                  tex: 'k_{\\text{Sturges}} = \\lceil \\log_2(64) \\rceil + 1 = 6 + 1 = 7 \\text{ bins} \\implies h = \\frac{296}{7} \\approx 42.3\\,\\text{ms}',
                  note: 'Disastrous! Every request from 4 ms to 46 ms falls inside Bin #1, completely erasing the internal shape of 95% of your traffic.',
                },
                {
                  label: '3. Freedman–Diaconis Bin Width Calculation',
                  tex: 'h_{\\text{FD}} = 2 \\cdot \\text{IQR} \\cdot n^{-1/3} = 2 \\cdot 24 \\cdot 64^{-1/3} = 48 \\cdot \\frac{1}{4} = 12.0\\,\\text{ms}',
                  note: 'Because 64^(1/3) = 4, Freedman–Diaconis yields clean 12 ms bins (25 bins across the full range) regardless of the 300 ms outlier!',
                },
              ]}
            />
          ),
          terms: ['IQR', 'outlier robustness'],
          notes: (
            <>
              <p>
                Notice how cleanly <code>64^(-1/3) = 1/4</code> works out by hand! Even when <code>n</code> reaches{' '}
                <code>1,000,000</code>, <code>n^(1/3) = 100</code> so Freedman–Diaconis gives ~100–200 finely resolved
                bins, whereas Sturges caps out at just <code>21</code> bins!
              </p>
            </>
          ),
        },
        {
          id: 'hist-kde-check',
          title: 'Histogram & KDE Diagnostic Check',
          subtitle: 'Verify why Sturges fails and how KDE boundary artifacts appear.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A latency histogram for n = 512 requests uses Sturges' rule (k = 10 bins), and an overlaid Gaussian KDE reports non-zero density at latency = −5 ms."
              prompt="Which pair of fixes resolves BOTH issues accurately?"
              options={[
                { id: 'a', label: 'Switch histogram to Freedman–Diaconis (h = 2·IQR·n^{-1/3}) and transform/reflect KDE at the x = 0 boundary', detail: 'Tests IQR robustness + boundary correction' },
                { id: 'b', label: 'Increase Sturges bin count manually to 512 bins and double the KDE bandwidth', detail: 'Tests 1-sample-per-bin noise + worse boundary spillover' },
                { id: 'c', label: 'Drop all points below Q1 so the KDE shifts rightward past zero', detail: 'Tests invalid data censoring' },
                { id: 'd', label: 'Replace the histogram with a pie chart of latency deciles', detail: 'Tests invalid distribution idiom' },
              ]}
              correctId="a"
              explanation="Freedman–Diaconis scales bin width via IQR and n^{-1/3}, resisting skew and outliers far better than Sturges (which gives only 10 bins at n=512). For bounded positive variables (latency >= 0), computing the KDE on log(x) or reflecting kernels across x=0 eliminates impossible negative-latency spillover."
            />
          ),
          notes: (
            <>
              <p>
                Remember: whenever you plot a KDE of latency, file size, or income (<code>x &gt; 0</code>), always check
                whether the curve crosses <code>0</code> — if it does, switch to log-space KDE or boundary reflection!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
