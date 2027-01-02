import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { LttbWebglBudgetLab } from './labs/LttbWebglBudgetLab';

function LttbTriangleGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="LTTB Largest-Triangle-Three-Buckets geometry selecting the point in Bucket i that maximizes triangle area between previous anchor A and next bucket average C"
    >
      {/* Three bucket columns */}
      <rect x="30" y="22" width="180" height="175" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="120" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
        Bucket i-1 (Chosen A)
      </text>

      <rect x="235" y="22" width="330" height="175" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="400" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Current Bucket i (Evaluate All Candidates B)
      </text>

      <rect x="590" y="22" width="200" height="175" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="690" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Bucket i+1 (Centroid C)
      </text>

      {/* Candidate triangles */}
      {/* Low candidate B1 (dashed small area) */}
      <polygon points="150,150 320,142 690,136" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 3" />
      {/* Winning spike candidate B2 (filled large triangle) */}
      <polygon points="150,150 435,66 690,136" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="2" />

      {/* Points */}
      <circle cx="150" cy="150" r="6" fill="var(--ok)" />
      <text x="150" y="172" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Anchor A (selected)
      </text>

      <circle cx="320" cy="142" r="4.5" fill="var(--text-muted)" />
      <text x="320" y="162" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        B1 (small area)
      </text>

      <circle cx="435" cy="66" r="6.5" fill="var(--danger)" />
      <text x="435" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        B2 (Max Triangle Area!)
      </text>

      <circle cx="515" cy="138" r="4.5" fill="var(--text-muted)" />

      {/* Bucket i+1 raw points + mean C */}
      <circle cx="645" cy="120" r="3.5" fill="var(--text-faint)" />
      <circle cx="685" cy="158" r="3.5" fill="var(--text-faint)" />
      <circle cx="740" cy="130" r="3.5" fill="var(--text-faint)" />
      <circle cx="690" cy="136" r="6" fill="var(--teal)" />
      <text x="690" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        Mean Point C
      </text>

      <text x="410" y="218" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        B2 maximizes triangle area(A, B, C) &rarr; B2 becomes the emitted sample AND the next Anchor A!
      </text>
    </svg>
  );
}

function M4PixelColumnSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="M4 SQL pixel-column downsampling selecting First, Min, Max, and Last samples per horizontal pixel column to guarantee exact visual bounds"
    >
      {/* Left: One Pixel Column Zoom */}
      <rect x="20" y="14" width="380" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="210" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        One Screen Pixel Column (e.g., 1,000 raw points inside x_px = 42)
      </text>
      <rect x="90" y="50" width="240" height="130" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeDasharray="4 2" />
      {/* Polyline path inside column */}
      <polyline
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.6"
        points="98,136 135,112 168,166 215,124 258,64 295,128 322,102"
      />
      {/* 4 M4 extrema points */}
      <circle cx="98" cy="136" r="5.5" fill="var(--teal)" />
      <text x="98" y="154" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--teal)">
        First
      </text>
      <circle cx="168" cy="166" r="5.5" fill="var(--purple)" />
      <text x="168" y="177" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
        Min
      </text>
      <circle cx="258" cy="64" r="5.5" fill="var(--danger)" />
      <text x="258" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Max
      </text>
      <circle cx="322" cy="102" r="5.5" fill="var(--ok)" />
      <text x="322" y="94" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Last
      </text>

      {/* Right: Why all 4 are needed */}
      <rect x="420" y="14" width="380" height="190" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="610" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Why M4 Needs All 4 Points (Jugel et al., VLDB 2014)
      </text>
      <text x="440" y="66" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        1. Min &amp; Max:
      </text>
      <text x="440" y="83" fontSize="9.3" fill="var(--text-secondary)">
        Guarantee the vertical pixel span of column k matches raw truth.
      </text>
      <text x="440" y="110" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        2. First &amp; Last:
      </text>
      <text x="440" y="127" fontSize="9.3" fill="var(--text-secondary)">
        Guarantee the connecting line segment entering from col k-1 and
      </text>
      <text x="440" y="143" fontSize="9.3" fill="var(--text-secondary)">
        exiting to col k+1 has the exact right slope &amp; entry/exit y-height!
      </text>
      <text x="440" y="174" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Total emitted points &le; 4 &times; W (for W=1000 px: &le; 4,000 pts!)
      </text>
    </svg>
  );
}

export const spikePreservingDownsamplingTopic: Topic = {
  id: 'spike-preserving-downsampling',
  number: '6.3',
  title: 'Spike-Preserving Time-Series Downsampling: LTTB & M4',
  summary:
    'Preserve rare incident spikes and visual fidelity when compressing millions of time-series points down to screen pixel budgets using LTTB and SQL M4 pixel binning.',
  status: 'ready',
  sections: [
    {
      id: 'lttb-spike-preserving',
      number: '6.3.1',
      title: 'Why Averages Erase Incidents & How LTTB Works',
      depth: 'mechanism',
      summary:
        'See why naive striding and moving averages erase outage spikes, derive the LTTB triangle-area criterion, and test it live.',
      terms: [
        'LTTB (Largest-Triangle-Three-Buckets)',
        'Naive Nth-Point Stride',
        'Visual Aliasing',
        'Bucket Anchor',
        'Spike Preservation',
      ],
      slides: [
        {
          id: 'lttb-vocab',
          title: 'The Outage Your Dashboard Averaged Away',
          subtitle: 'Defining visual aliasing, naive striding, and LTTB on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Mean-bucket aggregation smears sharp spikes flat; naive Nth-point striding skips over narrow spikes completely; LTTB selects points by perceptual triangle area.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Silent Monitoring Failure:</strong> Your API suffered a 2-second,
                  980 ms GC stall at 14:12:04 inside a 24-hour trace (86,400 points). To fit a
                  900 px chart, the backend ran <code>AVG(latency)</code> per 96-second bucket—and
                  reported a calm <strong>28 ms</strong> flatline! How do we compress 86,400 points
                  without hiding incidents?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Naive Nth-Point Stride</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Keeps every <em>k</em>-th sample. Fast, but blind: if a 2-second outage falls
                      between sample <code>96</code> and <code>192</code>, it vanishes completely
                      (<strong>aliasing</strong>).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Bucket Mean (AVG)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Averages all points per window. One 980 ms spike diluted across 95 calm 20 ms
                      samples becomes <strong>30 ms</strong>—invisible to SRE eyes!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">LTTB (Steinarsson, 2013)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Largest-Triangle-Three-Buckets:</strong> Splits data into{' '}
                      <em>M</em> buckets and picks the single real sample inside each bucket that
                      forms the largest triangle with its neighbors.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Triangle Area Preserves Shape</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A point sitting directly on the line between neighbors forms a zero-area
                    triangle (visually redundant!). A sharp peak or deep trough stretches far away
                    from the baseline chord, creating a huge triangle—so LTTB picks it automatically!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Sveinn Steinarsson introduced <strong>LTTB</strong> in his 2013 Master&apos;s
                thesis, and today it powers Grafana, Datadog client decimation, Apache ECharts, and
                countless telemetry UIs.
              </p>
              <p>
                Notice an important guarantee: LTTB always emits <strong>actual observed points</strong>{' '}
                (never synthetic interpolated averages), keeping timestamps and tooltip values
                authentic—except for the temporary lookahead centroid used internally to score
                candidates.
              </p>
            </>
          ),
        },
        {
          id: 'lttb-diagram',
          title: 'Visualizing LTTB’s Three-Bucket Triangle Rule',
          subtitle: 'How Bucket i uses Anchor A from Bucket i-1 and Centroid C from Bucket i+1',
          tag: 'Geometry Diagram',
          takeaway:
            'Always keep the first and last points fixed, then sweep buckets 1..M-2 in a single O(N) pass.',
          visual: <LttbTriangleGeometrySvg />,
          notes: (
            <>
              <p>
                Walk through the diagram left to right:
              </p>
              <ol>
                <li>
                  <strong>Bucket i-1:</strong> Already emitted point <strong>A</strong>.
                </li>
                <li>
                  <strong>Bucket i+1:</strong> Since we haven&apos;t chosen a point there yet, LTTB
                  approximates the future bucket by its simple mean point <strong>C</strong>{' '}
                  (centroid of x and y).
                </li>
                <li>
                  <strong>Current Bucket i:</strong> For every candidate point <strong>B</strong> in
                  bucket <em>i</em>, compute the area of triangle <code>(A, B, C)</code>. The
                  high spike <code>B2</code> produces a massive blue triangle, wins over{' '}
                  <code>B1</code>, gets emitted, and becomes the new anchor <strong>A</strong> for
                  bucket <code>i+1</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lttb-worked-math',
          title: 'Worked Hand Calculation: 2 Candidates in Bucket 2',
          subtitle: 'Computing exact shoelace triangle areas to pick between a calm sample and a spike',
          tag: 'Worked Calculation',
          takeaway:
            'The 2D cross-product formula computes twice the triangle area in 4 arithmetic ops without square roots or trig.',
          visual: (
            <Derivation
              title="LTTB Triangle Area Comparison (Anchor A=(1, 20), Next Mean C=(6, 22))"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Area Formula (Shoelace / 2D Cross Product)',
                  tex: '\\text{Area}(A, B, C) = \\frac{1}{2} \\left| (x_A - x_C)(y_B - y_A) - (x_A - x_B)(y_C - y_A) \\right|',
                  note: 'Here (x_A, y_A) = (1, 20) is previous anchor A, and (x_C, y_C) = (6, 22) is mean C of next bucket.',
                },
                {
                  label: 'Evaluate Calm Candidate B1 = (3, 21)',
                  tex: '\\text{Area}(A, B_1, C) = \\frac{1}{2} \\left| (1 - 6)(21 - 20) - (1 - 3)(22 - 20) \\right| = \\frac{1}{2} |{-5} - (-4)| = 0.5',
                  note: 'B1 lies almost collinearly on segment AC, so it adds almost zero geometric information.',
                },
                {
                  label: 'Evaluate Spike Candidate B2 = (4, 95)',
                  tex: '\\text{Area}(A, B_2, C) = \\frac{1}{2} \\left| (1 - 6)(95 - 20) - (1 - 4)(22 - 20) \\right| = \\frac{1}{2} |{-375} - (-6)| = 184.5',
                  note: '184.5 >> 0.5! LTTB selects spike B2 = (4, 95), emits it, and sets A <- B2.',
                },
                {
                  label: 'Time Complexity Across All N Input Points',
                  tex: 'T(N) = O(N),\\quad \\text{Memory} = O(M)',
                  note: 'Every input point is visited at most twice (once for centroid C, once as candidate B).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how clean that hand calculation is: <code>B1</code> gets area <code>0.5</code>{' '}
              because it sits right on the straight line between <code>A</code> and <code>C</code>,
              whereas <code>B2</code> jumps to area <code>184.5</code> (369&times; larger!) and is
              guaranteed to survive compression.
            </p>
          ),
        },
        {
          id: 'lttb-lab-and-check',
          title: 'Interactive Lab & Check: Test LTTB vs. M4 vs. Stride',
          subtitle: 'Adjust output budget sliders in the lab to watch naive striding drop spikes',
          tag: 'Lab & Check',
          takeaway:
            'Run LTTB when you want smooth visual shape at low point budgets; watch out for its single-point-per-bucket limit when one bucket has BOTH a peak and a trough.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <LttbWebglBudgetLab />
              <CheckQuestion
                scenario="A single LTTB bucket spanning 120 seconds contains BOTH a sharp +95 ms spike at t=15s AND a sharp drop to 2 ms at t=90s."
                prompt="What fundamental limitation of standard LTTB prevents it from preserving BOTH the +95 ms peak and the 2 ms dip inside that same bucket?"
                options={[
                  {
                    id: 'a',
                    label: 'LTTB averages the two extremes together into a 48.5 ms midpoint',
                    detail: 'LTTB never synthesizes averages for output—it picks existing points.',
                  },
                  {
                    id: 'b',
                    label: 'LTTB emits exactly ONE point per interior bucket, so picking the larger triangle forces it to drop the opposite extreme in the same bucket',
                    detail: 'Correct: if one bucket holds both a high peak and a deep trough, 1-point-per-bucket can only keep one of them!',
                  },
                  {
                    id: 'c',
                    label: 'LTTB runs in O(N^2) time and times out on buckets wider than 60 seconds',
                    detail: 'LTTB runs in linear O(N) time.',
                  },
                  {
                    id: 'd',
                    label: 'LTTB requires data to be stored in WebGL Float32 buffers first',
                    detail: 'LTTB runs on any ordered (x, y) array in JS, Python, or Rust.',
                  },
                ]}
                correctId="b"
                explanation="Because standard LTTB outputs strictly 1 sample per bucket, a bucket containing both a narrow upward spike and a narrow downward dip forces LTTB to pick whichever yields the larger triangle—dropping the other. That exact limitation motivates M4!"
              />
            </div>
          ),
          notes: (
            <p>
              In the lab above, toggle between <strong>LTTB</strong>, <strong>M4</strong>, and{' '}
              <strong>Naive Stride</strong> at budget <strong>32–48 points</strong>. Watch how
              Naive Stride misses the 98 ms spikes at lower budgets, while M4 locks onto both the
              highest peak and the 4 ms dip!
            </p>
          ),
        },
      ],
    },
    {
      id: 'm4-sql-pixel-binning',
      number: '6.3.2',
      title: 'M4 Pixel-Column Aggregation in SQL',
      depth: 'internals',
      summary:
        'Prove why M4 (First, Min, Max, Last per pixel column) guarantees zero pixel error in SQL databases and compare LTTB vs. M4 in production.',
      terms: [
        'M4 Downsampling',
        'Pixel-Exact Invariance',
        'ARG_MIN / ARG_MAX',
        '4 * W Bound',
        'LTTB vs. M4',
      ],
      slides: [
        {
          id: 'm4-vocab-diagram',
          title: 'M4: Zero-Error Time-Series Compression Inside SQL',
          subtitle: 'Why 4 specific points per horizontal pixel column match the raw 10M-point image pixel-for-pixel',
          tag: 'Motivation & Diagram',
          fragments: 2,
          takeaway:
            'M4 emits up to 4 real points per pixel column (First, Min, Max, Last), guaranteeing pixel-identical rasterization over billions of rows directly in SQL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Warehouse Problem:</strong> LTTB is sequential (each bucket depends on
                  the previous anchor <em>A</em>), which makes it awkward to parallelize inside a
                  distributed SQL warehouse like ClickHouse, Postgres, or DuckDB. How did Jugel et
                  al. (VLDB 2014) achieve <strong>pixel-exact</strong> downsampling in pure SQL?
                </span>
              </div>

              <Fragment index={1}>
                <M4PixelColumnSvg />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="M4 Pixel-Exactness Theorem">
                  When a polyline connects consecutive samples across a viewport of integer pixel
                  width <MathFormula tex="W" />, keeping the <strong>First</strong>,{' '}
                  <strong>Min</strong>, <strong>Max</strong>, and <strong>Last</strong> points
                  inside each pixel column <MathFormula tex="k \in [0, W-1]" /> renders the{' '}
                  <strong>exact same vertical span and inter-column slope</strong> as drawing all{' '}
                  <MathFormula tex="N" /> raw points—using at most <MathFormula tex="4W" /> points!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look closely at why <em>First</em> and <em>Last</em> are just as crucial as{' '}
              <em>Min</em> and <em>Max</em>: if you only keep Min and Max, the line connecting
              column <code>k</code> to column <code>k+1</code> could jump from column{' '}
              <code>k</code>&apos;s middle-of-bucket Min to column <code>k+1</code>&apos;s Max,
              drawing a fake diagonal chord! Including First and Last pins the column entry and exit
              heights exactly.
            </p>
          ),
        },
        {
          id: 'm4-worked-sql',
          title: 'Worked SQL: Implementing M4 in DuckDB / Postgres / ClickHouse',
          subtitle: 'Using ARG_MIN / ARG_MAX to retrieve exact timestamps of extremes in one scan',
          tag: 'Worked SQL',
          takeaway:
            'ARG_MIN(ts, val) and ARG_MAX(ts, val) return the authentic timestamp of the min/max sample in a single parallel GROUP BY.',
          visual: (
            <CodeWalkthrough
              title="Production M4 SQL Downsampling Query (W = 1000 screen pixels)"
              filename="m4_downsample.sql"
              language="sql"
              code={`-- Map timestamp t into integer pixel column k in [0, W-1]
WITH bucketed AS (
  SELECT
    CAST(FLOOR(999.0 * (EPOCH(ts) - :t_start) / (:t_end - :t_start)) AS INT) AS col,
    ts,
    p99_ms
  FROM metrics_raw
  WHERE ts BETWEEN TO_TIMESTAMP(:t_start) AND TO_TIMESTAMP(:t_end)
)
SELECT col,
  MIN(ts)                  AS t_first, ARG_MIN(p99_ms, ts) AS v_first,
  ARG_MIN(ts, p99_ms)      AS t_min,   MIN(p99_ms)         AS v_min,
  ARG_MAX(ts, p99_ms)      AS t_max,   MAX(p99_ms)         AS v_max,
  MAX(ts)                  AS t_last,  ARG_MAX(p99_ms, ts) AS v_last
FROM bucketed
GROUP BY col
ORDER BY col ASC;`}
              steps={[
                {
                  title: 'Pixel-Column Mapping',
                  lines: [2, 4, 8],
                  tag: 'Scan & Filter',
                  explanation:
                    'Each timestamp inside the visible window [t_start, t_end] maps directly to its integer pixel column col in [0, 999].',
                },
                {
                  title: 'Parallel Per-Column Extrema (ARG_MIN / ARG_MAX)',
                  lines: [10, 11, 12, 13, 14, 15],
                  tag: 'M4 Aggregation',
                  explanation:
                    'A single parallel GROUP BY col extracts all 4 authentic (ts, p99_ms) pairs per pixel column—no sequential cross-bucket dependency!',
                },
                {
                  title: 'Sort & Deduplicate Client-Side',
                  lines: [16],
                  tag: 'Emit <= 4W Points',
                  explanation:
                    'The client unpivots the 4 pairs per column, deduplicates identical timestamps, and sorts by ts—emitting <= 4,000 points for any N!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how nicely M4 fits SQL engines: unlike LTTB (which needs a sequential scan
              carrying anchor <em>A</em> from left to right), M4 is a pure embarassingly-parallel{' '}
              <code>GROUP BY col</code> aggregation!
            </p>
          ),
        },
        {
          id: 'm4-vs-lttb-check',
          title: 'Production Selection Guide: LTTB vs. M4',
          subtitle: 'Choose the right downsampler based on query engine, bandwidth, and visual goal',
          tag: 'Decision & Check',
          fragments: 1,
          takeaway:
            'Use LTTB for smooth vector beauty at very small budgets (M < W); use M4 in SQL/OLAP backends for parallel execution and zero extreme loss.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Choose LTTB When...</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>Data is already in memory (JS/Python/Go) and you want 100–300 points.</li>
                    <li>Smooth trend fidelity matters more than capturing both min and max inside the same coarse bucket.</li>
                  </ul>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Choose M4 When...</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>Data lives in SQL/Parquet (DuckDB, ClickHouse, TimescaleDB) with millions–billions of rows.</li>
                    <li>SLA/incident monitoring forbids missing ANY spike or drop within any pixel column.</li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  scenario="You are architecting an SRE latency chart over 500 million rows in ClickHouse for a 1,200 px wide viewport. Every 1-sample spike AND every 1-sample drop must be guaranteed visible, and the query must parallelize across CPU cores."
                  prompt="Which downsampling strategy meets both the zero-missed-extreme guarantee and parallel SQL execution?"
                  options={[
                    {
                      id: 'a',
                      label: 'SQL M4 pixel-column binning (First, Min, Max, Last per column) returning at most 4,800 points',
                      detail: 'Correct: M4 executes as a parallel GROUP BY col and guarantees zero extreme loss per pixel column.',
                    },
                    {
                      id: 'b',
                      label: 'Sequential LTTB in SQL with 300 buckets',
                      detail: 'LTTB is inherently sequential across buckets and 1-pt/bucket can drop a dip if the same bucket has a larger peak.',
                    },
                    {
                      id: 'c',
                      label: '1-minute AVG() rollups',
                      detail: 'AVG() smooths out narrow spikes completely.',
                    },
                    {
                      id: 'd',
                      label: 'Random reservoir sampling of 4,800 points',
                      detail: 'Uniform random sampling misses rare 1-sample outage spikes with high probability.',
                    },
                  ]}
                  correctId="a"
                  explanation="M4 maps timestamps directly to pixel columns 0..1199 in parallel SQL (GROUP BY col) and emits First, Min, Max, and Last per column (<= 4*1200 = 4,800 points), guaranteeing every spike and dip appears in the exact pixel column."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              With that, you now understand the complete high-volume visualization stack: downsampling
              (LTTB/M4) + columnar client OLAP (DuckDB-WASM/Mosaic) + immediate-mode rendering
              (Canvas 2D / WebGL instancing).
            </p>
          ),
        },
      ],
    },
  ],
};
