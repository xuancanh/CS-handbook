import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';

function TimeseriesIdiomsSvg() {
  // Spaghetti vs Small Multiples vs Horizon Chart
  const series = [
    { name: 'api-us', vals: [18, 22, 35, 62, 48, 24, 20], col: 'var(--accent)' },
    { name: 'api-eu', vals: [25, 29, 27, 30, 31, 28, 26], col: 'var(--ok)' },
    { name: 'worker', vals: [20, 44, 58, 32, 22, 18, 21], col: 'var(--purple)' },
    { name: 'search', vals: [32, 30, 26, 40, 68, 52, 30], col: 'var(--warn)' },
  ];

  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an overlapped Spaghetti Chart, a 2x2 Small Multiples grid, and a compact Horizon Chart folding positive/negative bands"
    >
      {/* 1. Spaghetti */}
      <rect x="10" y="10" width="250" height="210" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="135" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Spaghetti Chart (Overlapped)
      </text>
      <rect x="28" y="45" width="214" height="140" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      {series.map((s) => {
        const pts = s.vals.map((v, i) => `${36 + i * 33},${176 - (v / 75) * 120}`).join(' ');
        return <polyline key={s.name} points={pts} fill="none" stroke={s.col} strokeWidth="2.2" opacity="0.88" />;
      })}
      <text x="135" y="205" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Fine for ≤4 lines; unreadable hairball at 12+ series!
      </text>

      {/* 2. Small Multiples */}
      <rect x="276" y="10" width="268" height="210" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Small Multiples (Shared Y Scale)
      </text>
      {series.map((s, idx) => {
        const colIdx = idx % 2;
        const rowIdx = Math.floor(idx / 2);
        const bx = 290 + colIdx * 122;
        const by = 44 + rowIdx * 74;
        const pts = s.vals.map((v, i) => `${bx + 8 + i * 16},${by + 58 - (v / 75) * 42}`).join(' ');
        return (
          <g key={s.name}>
            <rect x={bx} y={by} width="114" height="64" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={bx + 8} y={by + 13} fontSize="8.5" fontWeight="700" fill={s.col}>{s.name}</text>
            <polyline points={pts} fill="none" stroke={s.col} strokeWidth="2" />
          </g>
        );
      })}
      <text x="410" y="205" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Eye scans identical frames cleanly at 20+ series
      </text>

      {/* 3. Horizon Chart */}
      <rect x="560" y="10" width="250" height="210" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="685" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        3. Horizon Chart (3× Band Fold)
      </text>
      {series.map((s, idx) => {
        const y0 = 50 + idx * 34;
        // Baseline 30: above = blue bands, below = red bands
        return (
          <g key={s.name}>
            <rect x="576" y={y0} width="218" height="26" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="582" y={y0 + 16} fontSize="8.2" fontWeight="700" fill="var(--text)">{s.name}</text>
            {/* Band 1 (+0..+20) */}
            <path
              d={`M 630 ${y0 + 24} L 656 ${y0 + 16} L 682 ${y0 + 4} L 708 ${y0 + 2} L 734 ${y0 + 6} L 760 ${y0 + 18} L 788 ${y0 + 24} Z`}
              fill={idx % 2 === 0 ? '#93c5fd' : '#fca5a5'}
              opacity="0.7"
            />
            {/* Folded Peak Band 2 (+20..+40) */}
            {idx !== 1 && (
              <path
                d={`M 674 ${y0 + 24} L 694 ${y0 + 6} L 716 ${y0 + 8} L 730 ${y0 + 24} Z`}
                fill={idx % 2 === 0 ? '#1d4ed8' : '#b91c1c'}
                opacity="0.88"
              />
            )}
          </g>
        );
      })}
      <text x="685" y="205" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Packs 30+ telemetry rows in 25px height each!
      </text>
    </svg>
  );
}

export const timeseriesIdiomsTopic: Topic = {
  id: 'timeseries-idioms',
  number: '2.2',
  title: 'Time-Series Idioms: Small Multiples, Horizon & Calendar Charts',
  summary:
    'Tame high-cardinality time series without spaghetti hairballs using shared-scale small multiples, compact horizon charts, and periodicity-revealing calendar heatmaps.',
  status: 'ready',
  sections: [
    {
      id: 'small-multiples-horizon-calendar',
      number: '2.2.1',
      title: 'Small Multiples vs. Spaghetti, Horizon & Calendar Time-Series Charts',
      depth: 'mechanism',
      summary:
        'Choose between overlaid multi-line charts, trellis small multiples, band-folded horizon charts, and day-of-week calendar heatmaps.',
      terms: ['spaghetti chart', 'small multiples', 'horizon chart', 'calendar heatmap', 'aspect ratio banking'],
      slides: [
        {
          id: 'timeseries-vocab-primer',
          title: 'The Spaghetti Chart Failure & Time-Series Vocabulary',
          subtitle: 'Beyond 4–5 overlaid lines, color memory breaks down and curves hide each other.',
          tag: 'Time-Series Design',
          fragments: 1,
          takeaway: 'Human short-term visual memory only tracks ~4 overlaid colored lines cleanly; above 5 series, split into small multiples or fold into horizon strips.',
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
                <strong style={{ color: 'var(--danger)' }}>The 20-Pod Grafana Spaghetti Wall:</strong> Plot CPU load
                for 20 Kubernetes pods in a single box and you get a rainbow tangle — 20 similar hues colliding, legend
                hovering required for every spike, and one noisy pod masking 19 others underneath.
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Small Multiples &amp; Horizon Charts
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Small Multiples (Trellis):</strong> Repeats the exact same mini chart (identical axes &amp; shared Y-scale) once per category, turning eye scans into parallel comparison.</li>
                      <li><strong>Horizon Chart:</strong> Splits a line chart into horizontal value bands (e.g., <code>0–20</code>, <code>20–40</code>, <code>40–60</code>), colors each band darker, and collapses them into one ultra-short strip!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Calendar Heatmaps &amp; Banking to 45°
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Calendar Heatmap:</strong> Arranges daily cells into <code>7 rows (Mon–Sun) × 52 cols (Weeks)</code> — instantly exposing weekend drops, holidays, and monthly billing spikes.</li>
                      <li><strong>Banking to 45° (Cleveland):</strong> Choose chart aspect ratio so average line slopes sit near <code>±45°</code> — too flat hides slopes; too tall creates vertical spikes.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['spaghetti chart', 'small multiples', 'horizon chart', 'calendar heatmap'],
          notes: (
            <>
              <p>
                Two complementary ideas govern time-series clarity:
              </p>
              <ul>
                <li>
                  <strong>Direct Highlighting (1 focal + muted context):</strong> If you <em>must</em> overlay 15
                  series in one frame, draw 14 in muted 15%-opacity gray and 1 focal series in bold accent color with a
                  direct end-label.
                </li>
                <li>
                  <strong>Spatial Separation (Small Multiples / Horizon):</strong> When the reader needs to compare{' '}
                  <em>all</em> series equally, give each series its own horizontal lane with a shared Y-scale.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'timeseries-diagram-walkthrough',
          title: 'Visualizing Spaghetti vs. Small Multiples vs. Horizon Strips',
          subtitle: 'How horizon folding compresses 90 px of vertical height into 26 px without losing spike detail.',
          tag: 'Visual Mechanism',
          takeaway: 'Small multiples preserve exact position alignment; Horizon charts trade position-to-color band folding to fit 3×–5× more metrics on screen.',
          visual: <TimeseriesIdiomsSvg />,
          terms: ['band folding', 'shared Y scale'],
          notes: (
            <>
              <p>
                Walk across the three visualizations above:
              </p>
              <ol>
                <li>
                  <strong>Spaghetti (Left):</strong> Even with just 4 series, <code>api-us</code> and <code>worker</code>{' '}
                  cross twice; by 12 series, individual curves become untraceable.
                </li>
                <li>
                  <strong>Small Multiples (Center):</strong> Each series owns a mini frame with identical Y-range{' '}
                  <code>[0..75]</code>. Notice how you can see <code>api-eu</code> is flat while <code>search</code>{' '}
                  peaks late in the window.
                </li>
                <li>
                  <strong>Horizon Chart (Right):</strong> Each 26 px strip represents a <code>baseline = 30</code>{' '}
                  chart. Values <code>+0..+20</code> above baseline draw light blue; values <code>+20..+40</code> wrap
                  back down to the bottom of the same 26 px box in dark navy! Negative values below baseline mirror upward
                  in red (or fold down in traditional diverging horizon variants).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'horizon-worked-example',
          title: 'Worked Construction: Folding a 3-Band Horizon Strip by Hand',
          subtitle: 'Trace exact pixel heights and band colors for a metric ranging from −30% to +60% latency delta.',
          tag: 'Worked Example',
          takeaway: 'With band height B = 20 ms inside a 24 px tall strip, a value of +52 ms fills 100% of Band 1 (light), 100% of Band 2 (medium), and 12/20 = 60% of Band 3 (darkest).',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                Worked Horizon Encoding: Band Step B = 20 ms, Strip Height = 24 px, Baseline = 0 ms
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Delta Value</th>
                    <th>Band 1 (0–20 ms)</th>
                    <th>Band 2 (20–40 ms)</th>
                    <th>Band 3 (40–60 ms)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">10:00</td>
                    <td className="mono">+14 ms</td>
                    <td>70% height (Light Blue)</td>
                    <td>0%</td>
                    <td>0%</td>
                  </tr>
                  <tr>
                    <td className="mono">10:05</td>
                    <td className="mono">+32 ms</td>
                    <td>100% (Covered)</td>
                    <td>60% height (Med Blue)</td>
                    <td>0%</td>
                  </tr>
                  <tr>
                    <td className="mono">10:10</td>
                    <td className="mono">+52 ms</td>
                    <td>100% (Covered)</td>
                    <td>100% (Covered)</td>
                    <td>60% height (Dark Navy)</td>
                  </tr>
                  <tr>
                    <td className="mono">10:15</td>
                    <td className="mono">−16 ms (faster!)</td>
                    <td>80% height (Light Red/Teal mirror)</td>
                    <td>0%</td>
                    <td>0%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          terms: ['band step', 'baseline mirror'],
          notes: (
            <>
              <p>
                Heer, Kong &amp; Agrawala (CHI 2009) tested Horizon Charts empirically and found that{' '}
                <strong>2–3 bands</strong> achieve nearly the same estimation speed and accuracy as full-height line
                charts while saving <strong>65%–75% of vertical screen space</strong>!
              </p>
              <Callout kind="production" title="When Horizon Beats Sparklines">
                A tiny 24 px sparkline crushes a 10× spike into 20 px, making small 10% fluctuations invisible. A 3-band
                horizon chart preserves <strong>3× vertical resolution</strong> inside the exact same 24 px row height!
              </Callout>
            </>
          ),
        },
        {
          id: 'timeseries-check',
          title: 'Time-Series Idiom Check',
          subtitle: 'Pick the right temporal idiom for seasonality and fleet-wide monitoring.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An SRE team monitors 48 regional edge PoPs for daily cache-hit latency over a 24-hour window, AND separately investigates whether support ticket volume drops every Tuesday/Wednesday across an entire 52-week year."
              prompt="Which pair of idioms best serves those two distinct time-series questions?"
              options={[
                { id: 'a', label: 'A 48-line spaghetti chart for PoPs and a 365-bar chart for tickets', detail: 'Tests spaghetti clutter + periodicity blindness' },
                { id: 'b', label: 'A 365-slice pie chart for tickets and radar chart for PoPs', detail: 'Tests non-temporal geometries' },
                { id: 'c', label: 'Horizon chart (or 48-panel small multiples) for the 48 PoPs, and a 7×52 Calendar Heatmap for the 52-week ticket seasonality', detail: 'Tests space-efficient fleet scan + day-of-week grid' },
                { id: 'd', label: 'A bump chart for PoP latency and a scatter plot of timestamp vs ticket ID', detail: 'Tests rank vs continuous magnitude' },
              ]}
              correctId="c"
              explanation="48 lines in one chart is an unreadable spaghetti tangle; horizon strips or small multiples let responders scan all 48 PoPs preattentively. For 52-week day-of-week rhythms, a 7-row × 52-column calendar heatmap aligns every Tuesday on the same horizontal row."
            />
          ),
          notes: (
            <>
              <p>
                Notice how a <strong>Calendar Heatmap</strong> turns a 1D timeline into a 2D periodic matrix: aligning
                days of the week vertically lets weekly patterns pop out horizontally without Fourier transforms.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
