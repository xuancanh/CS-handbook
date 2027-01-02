import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';

function TailLatencyPlotsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Linear Histogram crushing tail latency into 1 pixel, Log-Log CCDF revealing p99 through p99.99 straight power-law slope, and HdrHistogram log-linear sub-bucket spacing"
    >
      {/* 1. Linear Histogram failure */}
      <rect x="10" y="10" width="256" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="138" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Linear Histogram (Crushed Tail)
      </text>
      <line x1="34" y1="162" x2="246" y2="162" stroke="var(--border-strong)" />
      <rect x="38" y="48" width="14" height="114" fill="var(--accent)" />
      <rect x="54" y="148" width="14" height="14" fill="var(--accent-soft)" stroke="var(--accent)" />
      <rect x="70" y="159" width="14" height="3" fill="var(--accent-soft)" />
      {/* Tiny 1px blip at 220 */}
      <rect x="228" y="160" width="6" height="2" fill="var(--danger)" />
      <text x="230" y="148" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">p99.9?</text>
      <text x="138" y="182" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        99.9% sits in Bin #1; 5s tail invisible!
      </text>

      {/* 2. Log-Log CCDF */}
      <rect x="282" y="10" width="256" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Log-Log CCDF: P(X &gt; x) = 1 − F(x)
      </text>
      <line x1="322" y1="44" x2="322" y2="162" stroke="var(--border-strong)" />
      <line x1="322" y1="162" x2="522" y2="162" stroke="var(--border-strong)" />
      {/* Gridlines for 10^-1, 10^-2, 10^-3, 10^-4 */}
      {[
        { y: 66, lbl: 'p90 (10⁻¹)' },
        { y: 94, lbl: 'p99 (10⁻²)' },
        { y: 122, lbl: 'p99.9' },
        { y: 150, lbl: 'p99.99' },
      ].map((g) => (
        <g key={g.lbl}>
          <line x1="322" y1={g.y} x2="520" y2={g.y} stroke="var(--border)" strokeDasharray="3 2" />
          <text x="318" y={g.y + 3} textAnchor="end" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">{g.lbl}</text>
        </g>
      ))}
      <polyline points="328,50 368,66 410,94 468,122 514,150" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <polyline points="328,50 365,68 445,108 516,120" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="410" y="182" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Straight line on log-log = Pareto power-law tail!
      </text>

      {/* 3. HdrHistogram buckets */}
      <rect x="554" y="10" width="256" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="682" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        3. HdrHistogram Log-Linear Buckets
      </text>
      <text x="682" y="54" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Significant-figure precision (e.g. 3 digits = 0.1%):
      </text>
      {[
        { lbl: '1–2 ms', step: 'step 1 μs', w: 46, x: 572 },
        { lbl: '10–20 ms', step: 'step 10 μs', w: 66, x: 624 },
        { lbl: '1–2 s', step: 'step 1 ms', w: 96, x: 696 },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x={b.x} y="74" width={b.w} height="58" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x={b.x + b.w / 2} y="96" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">{b.lbl}</text>
          <text x={b.x + b.w / 2} y="114" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">{b.step}</text>
        </g>
      ))}
      <text x="682" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Constant relative error across 1 μs to 1 hour!
      </text>
      <text x="682" y="178" textAnchor="middle" fontSize="8.4" fill="var(--purple)">
        Avoids Prometheus fixed-bucket interpolation trap
      </text>
    </svg>
  );
}

export const heavyTailLatencyPlotsTopic: Topic = {
  id: 'heavy-tail-latency-plots',
  number: '3.4',
  title: 'Heavy-Tail & Telemetry Plots: Log-Log, CCDF & HdrHistogram',
  summary:
    'Visualize 4+ orders of magnitude of tail latency (p50 to p99.999) cleanly with Complementary CDFs (CCDFs) on log axes, HdrHistogram logarithmic sub-buckets, and coordinated-omission correction.',
  status: 'ready',
  sections: [
    {
      id: 'ccdf-log-log-hdrhistogram',
      number: '3.4.1',
      title: 'Log-Log, CCDF & HdrHistogram Tail-Latency Plots',
      depth: 'internals',
      summary:
        'Why linear histograms crush extreme percentiles into invisible pixels, how CCDFs expose power-law tails, and how HdrHistogram preserves uniform relative accuracy.',
      terms: ['CCDF', 'log-log plot', 'power law', 'HdrHistogram', 'coordinated omission', 'DDSketch'],
      slides: [
        {
          id: 'tail-plots-vocab-primer',
          title: 'Why Standard Histograms & ECDFs Hide p99.9 Outages',
          subtitle: 'In production systems, the most expensive 0.1% of requests span 100× the median latency.',
          tag: 'Tail-Latency Visualization',
          fragments: 1,
          takeaway: 'Linear histograms squash 99% of traffic into 1 bar; flipping ECDF upside down onto log-scaled Y gives a CCDF that allocates equal visual space to p90, p99, p99.9, and p99.99.',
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
                <strong style={{ color: 'var(--danger)' }}>The Invisible 1-Pixel Outage:</strong> Median API latency is{' '}
                <code>4 ms</code>, while 1 in 1,000 requests hits a <code>4,000 ms</code> stop-the-world GC pause. On a
                linear <code>0–4000 ms</code> histogram or ECDF, <code>p99</code> through <code>p99.9</code> all flatten
                within <strong>1 single pixel</strong> of the top or bottom axis!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      CCDF &amp; Log-Log Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>CCDF (Complementary CDF):</strong> <code>P(X &gt; x) = 1 − F(x)</code>. Answers “what fraction of requests are <em>slower</em> than x?”</li>
                      <li><strong>Log-Y (or Inverted Percentile) Scale:</strong> Maps <code>10⁻¹</code> (p90), <code>10⁻²</code> (p99), <code>10⁻³</code> (p99.9), <code>10⁻⁴</code> (p99.99) to <strong>equal vertical spacing</strong>!</li>
                      <li><strong>Log-Log Power-Law Test:</strong> Pareto/heavy-tailed distributions (<code>P(X&gt;x) ∝ x^(-α)</code>) appear as a clean straight line on log-log axes.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      HdrHistogram &amp; Sketch Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>HdrHistogram (Gil Tene):</strong> High Dynamic Range histogram splitting powers-of-2 into equal sub-buckets so relative error stays bounded (e.g., <code>≤ 0.1%</code>) from <code>1 μs</code> to <code>1 hr</code>!</li>
                      <li><strong>DDSketch / Circllhist:</strong> Mergeable log-exponential buckets guaranteeing relative quantile accuracy across distributed nodes.</li>
                      <li><strong>Coordinated Omission:</strong> Load-tester bug where stalled requests pause the generator, hiding long stalls in the plot!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['CCDF', 'HdrHistogram', 'coordinated omission'],
          notes: (
            <>
              <p>
                Notice why <strong>CCDF</strong> beats a standard ECDF for tail latency: on an ECDF, <code>p99</code> is{' '}
                <code>0.99</code> and <code>p99.9</code> is <code>0.999</code>, which cannot be separated cleanly even on
                a log axis because <code>log(0.999) ≈ 0</code>! Taking <code>1 − F(x)</code> moves the tail near zero (
                <code>0.01 → 0.001 → 0.0001</code>), where a <strong>log₁₀ Y-axis</strong> stretches every extra “nine”
                into a full vertical band!
              </p>
            </>
          ),
        },
        {
          id: 'tail-plots-diagram',
          title: 'Visualizing Linear Failure vs. Log-Log CCDF & HdrHistogram Buckets',
          subtitle: 'Give every "nine" of SLA reliability (p90, p99, p99.9, p99.99) equal screen real estate.',
          tag: 'Visual Architecture',
          takeaway: 'Log-Y CCDF plots separate exponential (curving steeply down) from heavy-tailed power-law regimes (straight diagonal) across 4+ decades.',
          visual: <TailLatencyPlotsSvg />,
          terms: ['inverted percentile axis', 'log-linear sub-buckets'],
          notes: (
            <>
              <p>
                Compare the three panels:
              </p>
              <ol>
                <li><strong>Linear Histogram (Left):</strong> Almost useless for latency — 99% of requests cram into the first bar, and the 4-second outlier is a microscopic 2 px tick.</li>
                <li><strong>Log-Log CCDF (Center):</strong> Each horizontal decade corresponds to another “nine” (<code>p90, p99, p99.9, p99.99</code>). Notice the dashed red build diverging rightward at <code>p99.9</code> — a regression that a mean or <code>p50</code> bar chart would never detect!</li>
                <li><strong>HdrHistogram (Right):</strong> Fixed Prometheus buckets like <code>[10ms, 50ms, 500ms, 5s]</code> linearly interpolate between 500 ms and 5,000 ms, creating massive p99 error. HdrHistogram’s log-linear sub-buckets keep relative precision constant (e.g., 3 significant digits) across every magnitude!</li>
              </ol>
            </>
          ),
        },
        {
          id: 'hdr-and-co-derivation',
          title: 'Worked Math: Power-Law CCDF Slope & Coordinated Omission Distortion',
          subtitle: 'See why a 5-second server freeze causes 10× more delayed requests than naive histograms report.',
          tag: 'Worked Math',
          takeaway: 'When a closed-loop benchmark stalls for 5,000 ms at 1,000 req/s, recording only 1 sample of 5,000 ms omits 4,999 queued requests — inflating apparent SLA health dramatically.',
          visual: (
            <Derivation
              title="CCDF Power-Law Slope & Coordinated Omission Math"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Log-Log CCDF Linearity for Pareto Tails',
                  tex: 'P(X > x) = \\left(\\frac{x}{x_m}\\right)^{-\\alpha} \\implies \\log_{10} P(X > x) = -\\alpha \\log_{10}(x) + \\alpha \\log_{10}(x_m)',
                  note: 'Here α is the tail index (smaller α = heavier tail). On a log-log plot, the CCDF is a straight line with slope −α.',
                },
                {
                  label: '2. HdrHistogram Memory vs. Accuracy Bound',
                  tex: '\\text{Max Relative Error } \\le 10^{-k} \\quad (k = 3 \\implies 0.1\\%\\text{ error with } \\sim 120\\text{ KB RAM})',
                  note: 'With k = 3 significant digits, a 1,000 ms request lands in a 1 ms-wide sub-bucket (error ≤ 0.1%), while a 10 μs request lands in a 10 ns-wide sub-bucket.',
                },
                {
                  label: '3. Coordinated Omission Correction (HdrHistogram RecordWithExpectedInterval)',
                  tex: 'T_{\\text{stall}} = 5000\\,\\text{ms}, \\; \\Delta t = 1\\,\\text{ms} \\implies \\text{5,000 backfilled samples } (5000, 4999, \\dots, 1\\,\\text{ms})',
                  note: 'If a server freezes for 5 seconds while expected arrival rate is 1,000 req/s (1 ms apart), recording only the single stalled response reports p99.9 = 5 ms on 10,000 samples instead of exposing 5,000 impacted requests!',
                },
              ]}
            />
          ),
          terms: ['tail index alpha', 'coordinated omission', 'HdrHistogram precision'],
          notes: (
            <>
              <p>
                Coordinated omission (coined by Gil Tene) is one of the sharpest SRE chart-forensics traps: if your plot
                looks suspiciously flat up to <code>p99.9</code> and then spikes abruptly to <code>5,000 ms</code>, verify
                whether the load generator used a closed-loop synchronous thread pool and whether your HdrHistogram plot
                shows the <em>uncorrected</em> vs. <em>co-corrected</em> CCDF curve!
              </p>
            </>
          ),
        },
        {
          id: 'tail-plots-check',
          title: 'Heavy-Tail Telemetry Check',
          subtitle: 'Diagnose percentile crushing, bucket interpolation, and CCDF interpretation.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An SRE team compares two canary releases over 100,000 requests using an ECDF with linear X (0–5000 ms) and linear Y (0–1), and notices both curves look identical."
              prompt="Which visualization upgrade best exposes whether one canary degraded p99.9 and p99.99 latency?"
              options={[
                { id: 'a', label: 'Plot a bar chart of mean latency ± 1 standard deviation', detail: 'Tests mean/SD masking of 0.1% tails' },
                { id: 'b', label: 'Switch to a 5-slice pie chart of latency quintiles', detail: 'Tests p99.9 invisibility in quintiles' },
                { id: 'c', label: 'Plot a linear histogram using Sturges rule (18 bins across 0–5000 ms)', detail: 'Tests Sturges crushing tail into 1st bin' },
                { id: 'd', label: 'Switch to a CCDF (1 − F(x)) with log₁₀ Y-axis (and log X-axis) backed by HdrHistogram / DDSketch quantiles', detail: 'Tests log-log CCDF + relative-error bucketing' },
              ]}
              correctId="d"
              explanation="On a linear ECDF, p99 (0.99), p99.9 (0.999), and p99.99 (0.9999) crowd within 1% of the top border. Flipping to CCDF 1 − F(x) on a log₁₀ Y-axis spreads every extra 'nine' across an equal vertical decade, and HdrHistogram/DDSketch avoids coarse linear bucket interpolation errors."
            />
          ),
          notes: (
            <>
              <p>
                Notice how HdrHistogram / DDSketch plots also avoid the classic Grafana Prometheus trap where coarse
                histogram bucket boundaries (<code>le=&quot;100ms&quot;</code>, <code>le=&quot;1000ms&quot;</code>) cause{' '}
                <code>histogram_quantile()</code> to report flat plateaus or wildly interpolated errors!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
