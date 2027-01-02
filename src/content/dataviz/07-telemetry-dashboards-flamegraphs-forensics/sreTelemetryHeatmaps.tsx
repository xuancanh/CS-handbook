import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';
import { LatencyHeatmapLieFactorLab } from './labs/LatencyHeatmapLieFactorLab';

function BimodalHeatmapVsLineSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing a P50 and Mean line chart hiding a bimodal cache-hit versus DB-fallback split that a time-by-log-latency heatmap reveals clearly"
    >
      {/* Left: Mean & P50 line hiding bimodality */}
      <rect x="20" y="14" width="375" height="216" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="207" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Deceptive Summary: Mean &amp; P50 Lines
      </text>
      <rect x="52" y="50" width="320" height="125" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      {/* Mean line at 53 ms (empty valley) */}
      <line x1="58" y1="120" x2="366" y2="118" stroke="var(--warn)" strokeWidth="2.5" strokeDasharray="6 3" />
      <text x="362" y="110" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Mean = 53 ms (0 real hits here!)
      </text>
      {/* P50 line flat at 12 ms */}
      <line x1="58" y1="156" x2="366" y2="156" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="362" y="149" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        P50 = 12 ms (looks healthy!)
      </text>
      <text x="207" y="196" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        Hides that 18% of requests wait 240 ms on cold DB!
      </text>
      <text x="207" y="213" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Mean falls in the empty valley between modes
      </text>

      {/* Right: Log-Latency Heatmap */}
      <rect x="425" y="14" width="375" height="216" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="612" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Honest View: Time &times; Log-Latency Heatmap
      </text>
      <rect x="480" y="50" width="300" height="125" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      {/* Y-axis ticks */}
      <text x="475" y="68" textAnchor="end" fontSize="8.8" fill="var(--text-muted)">240ms</text>
      <text x="475" y="116" textAnchor="end" fontSize="8.8" fill="var(--text-muted)">50ms</text>
      <text x="475" y="162" textAnchor="end" fontSize="8.8" fill="var(--text-muted)">12ms</text>
      {/* Upper hot band (slow mode) */}
      <rect x="490" y="58" width="280" height="18" rx="3" fill="var(--danger)" fillOpacity="0.65" />
      <text x="630" y="71" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
        Slow Band: 240 ms DB Fallback (18%)
      </text>
      {/* Empty middle valley */}
      <text x="630" y="116" textAnchor="middle" fontSize="8.8" fill="var(--text-faint)">
        --- empty density valley ---
      </text>
      {/* Lower hot band (fast mode) */}
      <rect x="490" y="148" width="280" height="20" rx="3" fill="var(--accent)" fillOpacity="0.82" />
      <text x="630" y="162" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">
        Fast Band: 12 ms Cache Hit (82%)
      </text>
      <text x="612" y="196" textAnchor="middle" fontSize="9.5" fill="var(--ok)">
        Two horizontal stripes expose bimodality at a glance!
      </text>
      <text x="612" y="213" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Log y-axis preserves 10 ms and 1,000 ms resolution equally
      </text>
    </svg>
  );
}

function TraceWaterfallSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Distributed trace waterfall showing parent span, sequential auth span, parallel fan-out DB shards, and the highlighted critical path"
    >
      <text x="20" y="24" fontSize="11" fontWeight="700" fill="var(--text)">
        Trace ID: 9f4c (Total Wall Time = 200 ms) — Gantt Waterfall
      </text>
      <text x="795" y="24" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 ms &rarr; 200 ms
      </text>

      {/* Time gridlines */}
      {[210, 355, 500, 645, 790].map((gx, idx) => (
        <g key={gx}>
          <line x1={gx} y1="36" x2={gx} y2="205" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={gx} y="220" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {idx * 50}ms
          </text>
        </g>
      ))}

      {/* Row 1: API Gateway (0..200ms) */}
      <text x="20" y="56" fontSize="10" fontWeight="600" fill="var(--text)">1. api-gateway</text>
      <rect x="210" y="42" width="580" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="500" y="56" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        total=200ms (self=15ms)
      </text>

      {/* Row 2: Auth (10..50ms) - Critical */}
      <text x="32" y="88" fontSize="10" fontWeight="600" fill="var(--danger)">2. auth-svc (Critical)</text>
      <rect x="239" y="74" width="116" height="20" rx="4" fill="var(--danger)" />
      <text x="297" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="#fff">
        40ms
      </text>

      {/* Row 3: Fan-out Shard A (55..115ms) - NOT critical */}
      <text x="32" y="120" fontSize="10" fill="var(--text-secondary)">3a. shard-A (parallel)</text>
      <rect x="370" y="106" width="174" height="20" rx="4" fill="var(--teal)" opacity="0.7" />
      <text x="457" y="120" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="#fff">
        60ms
      </text>

      {/* Row 4: Fan-out Shard B (55..185ms) - Critical tail straggler! */}
      <text x="32" y="152" fontSize="10" fontWeight="700" fill="var(--danger)">3b. shard-B (Straggler!)</text>
      <rect x="370" y="138" width="377" height="20" rx="4" fill="var(--danger)" />
      <text x="558" y="152" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="#fff">
        130ms (Critical Path!)
      </text>

      {/* Row 5: Serialize (185..200ms) */}
      <text x="32" y="184" fontSize="10" fontWeight="600" fill="var(--danger)">4. json-encode</text>
      <rect x="747" y="170" width="43" height="20" rx="4" fill="var(--danger)" />

      <text x="410" y="238" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text)">
        Speeding up shard-A to 0 ms saves 0 ms total! Only red Critical Path spans reduce wall latency.
      </text>
    </svg>
  );
}

export const sreTelemetryHeatmapsTopic: Topic = {
  id: 'sre-telemetry-heatmaps',
  number: '7.1',
  title: 'SRE Golden Signals, Bimodal Heatmaps & Trace Waterfalls',
  summary:
    'Monitor services with the Four Golden Signals, uncover hidden bimodal stalls using log-latency heatmaps, and isolate critical paths in distributed trace waterfalls.',
  status: 'ready',
  sections: [
    {
      id: 'golden-signals-bimodal-heatmaps',
      number: '7.1.1',
      title: 'The Four Golden Signals & Bimodal Latency Heatmaps',
      depth: 'concept',
      summary:
        'Why SREs pair Latency, Traffic, Errors, and Saturation, and why time-by-log-latency heatmaps beat means and single percentiles.',
      terms: [
        'Four Golden Signals',
        'Bimodal Distribution',
        'Latency Heatmap',
        'Tail Latency (P99)',
        'HdrHistogram',
      ],
      slides: [
        {
          id: 'sre-signals-vocab',
          title: 'Why Dashboards With 40 Green Averages Still Page You at 3 AM',
          subtitle: 'Defining the Four Golden Signals and bimodal latency distributions on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Means and medians erase bimodal failure modes; only full-distribution heatmaps show fast cache hits and slow DB misses simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The 3 AM Mystery:</strong> Checkout complaint tickets flood in, yet your
                  main dashboard shows <strong>Median (P50) Latency = 12 ms</strong> and{' '}
                  <strong>Mean Latency = 53 ms</strong>—both under the 100 ms SLA! What happened?
                  18% of requests are timing out on a cold database shard (240 ms) while 82% still
                  hit Redis (12 ms).
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-4">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Latency</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Time to serve a request. Always separate <strong>successful</strong> vs.{' '}
                      <strong>failed</strong> latency (fast 500 errors look falsely speedy!).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. Traffic</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Demand rate (RPS, queries/sec, active streams). Provides the denominator for
                      interpreting errors and saturation.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">3. Errors</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Explicit failures (HTTP 5xx), policy violations (HTTP 200 with wrong body),
                      or SLA timeouts. Plot both rate (%) and absolute count.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">4. Saturation</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      How &ldquo;full&rdquo; the bottleneck resource is (CPU queue depth, DB
                      connection pool %, memory pressure)—signals impending non-linear collapse.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Bimodal Latency &amp; Sub-Minute Heatmaps</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A <strong>Latency Heatmap</strong> maps Time on X, <strong>log-scaled latency
                    buckets</strong> on Y (e.g., from HdrHistogram / OpenTelemetry explicit buckets),
                    and <strong>request density</strong> on color luminance—exposing dual bands
                    immediately.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the first Golden Signal warning: <strong>never lump HTTP 200 and HTTP 500
                into one latency line</strong>! When a database crashes, requests fail in 1 ms with
                &ldquo;connection refused&rdquo;—causing an unsplit P99 latency chart to{' '}
                <em>drop</em> dramatically right during an outage!
              </p>
            </>
          ),
        },
        {
          id: 'sre-heatmap-diagram',
          title: 'Visualizing Mean/P50 Blindness vs. Log-Latency Heatmaps',
          subtitle: 'Spot the two horizontal heat bands separated by an empty valley',
          tag: 'Visual Comparison',
          takeaway:
            'Use a logarithmic Y-axis on latency heatmaps so both 10 ms cache behavior and 1,000 ms tail behavior occupy legible vertical space.',
          visual: <BimodalHeatmapVsLineSvg />,
          notes: (
            <>
              <p>
                Compare the left and right panels:
              </p>
              <ul>
                <li>
                  <strong>Left:</strong> The dashed amber Mean sits at 53 ms—an imaginary number
                  where literally zero real requests live! Meanwhile P50 hugs 12 ms because 82% &gt;
                  50%.
                </li>
                <li>
                  <strong>Right:</strong> A time &times; log-latency heatmap paints two razor-sharp
                  horizontal stripes at 12 ms and 240 ms. Notice also how sub-millisecond vs.
                  multi-second latency naturally spans 3–4 orders of magnitude, making log-spaced
                  buckets essential.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'sre-worked-bimodal',
          title: 'Worked Calculation: The Ghost Mean & Percentile Aliasing',
          subtitle: 'Hand-computing why 82% fast + 18% slow hides behind P50 and Mean',
          tag: 'Worked Example',
          fragments: 1,
          takeaway:
            'With 18% slow traffic, P50 reads 12 ms and P90 reads 240 ms—meaning a dashboard showing only Mean or P50 misses the incident completely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">1,000-Request Window Calculation</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>820 requests hit Redis</span>
                    <strong className="mono">12 ms each</strong>
                  </div>
                  <div className="kv-row">
                    <span>180 requests hit cold DB</span>
                    <strong className="mono">240 ms each</strong>
                  </div>
                  <div className="kv-row">
                    <span>Arithmetic Mean</span>
                    <strong className="mono" style={{ color: 'var(--warn)' }}>
                      (820&times;12 + 180&times;240) / 1000 = 53.04 ms (empty valley!)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>P50 (500th sorted request)</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      12 ms (still inside the 820 fast requests!)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>P95 (950th sorted request)</span>
                    <strong className="mono" style={{ color: 'var(--danger)' }}>
                      240 ms (inside the 180 slow requests)
                    </strong>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why You Cannot Average P99s Across Hosts">
                  A classic dashboard bug computes <code>AVG(p99)</code> across 20 backend pods! If 1
                  pod handles 1% of traffic at 900 ms and 19 pods run at 10 ms, averaging P99s yields
                  54.5 ms instead of merging raw <strong>HdrHistogram / DDSketch</strong> buckets
                  first. Always merge histograms/sketches, never average pre-computed quantiles!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look at that Callout invariant: percentiles are <strong>non-additive</strong>. Merging
              telemetry across pods or regions requires summing histogram bucket counts (or DDSketch
              bins) before extracting P95/P99—which is another reason heatmaps built directly from
              bucket counts are both faster and mathematically honest!
            </p>
          ),
        },
        {
          id: 'sre-heatmap-lab-check',
          title: 'Interactive Lab & Check: Explore Bimodal Heatmaps',
          subtitle: 'Adjust miss share in the lab to watch Mean drift through empty space',
          tag: 'Lab & Check',
          takeaway:
            'Pair a Golden Signals overview with log-latency heatmaps linked to trace exemplars for instant root-cause triage.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <LatencyHeatmapLieFactorLab />
              <CheckQuestion
                scenario="A microservice dashboard aggregates latency across 10 servers by taking the arithmetic average of each server's reported P99 latency, and plots a single P50 line on the main SLA panel."
                prompt="Which pair of visualization and statistical errors is present on this dashboard?"
                options={[
                  {
                    id: 'a',
                    label: 'P50 uses a logarithmic y-axis and the Golden Signals omit server CPU temperature',
                    detail: 'Log y-axes are beneficial for latency, and CPU temperature is not one of the 4 Golden Signals.',
                  },
                  {
                    id: 'b',
                    label: 'Heatmaps cannot render more than 10 servers simultaneously',
                    detail: 'Heatmaps merge arbitrary server counts cleanly by summing bucket counts.',
                  },
                  {
                    id: 'c',
                    label: 'P99 is non-additive so averaging P99 across pods is statistically invalid, and plotting only P50 blinds operators to bimodal tail splits',
                    detail: 'Correct: merge histogram buckets (HdrHistogram/DDSketch) rather than averaging quantiles, and render heatmaps/P99 to reveal tail modes.',
                  },
                  {
                    id: 'd',
                    label: 'Quantiles require LTTB downsampling before they can be plotted',
                    detail: 'Aggregated quantile series are already downsampled to bucket intervals.',
                  },
                ]}
                correctId="c"
                explanation="Quantiles are not linear/additive, so AVG(P99) produces mathematically invalid numbers across uneven pods. Merging raw histogram buckets and plotting a log-latency heatmap exposes both true tail behavior and bimodal splits."
              />
            </div>
          ),
          notes: (
            <p>
              In the lab above, drag the <strong>Cache-Miss / Slow Mode Share</strong> slider from
              5% to 45% and watch how P50 stays stubbornly at 12 ms all the way up to 45%, while
              the heatmap immediately highlights the growing top stripe!
            </p>
          ),
        },
      ],
    },
    {
      id: 'distributed-trace-waterfalls',
      number: '7.1.2',
      title: 'Distributed Trace Waterfalls: Critical Path & Fan-Out',
      depth: 'mechanism',
      summary:
        'Decode Gantt trace waterfalls to separate wall-clock critical path from total work, diagnose sequential vs. parallel fan-out, and link heatmaps via exemplars.',
      terms: [
        'Trace Waterfall',
        'Critical Path',
        'Self Time vs. Total Time',
        'Parallel Fan-Out Straggler',
        'Trace Exemplar',
      ],
      slides: [
        {
          id: 'waterfall-vocab',
          title: 'Why Optimizing the Slowest-Sounding Span Saves 0 Milliseconds',
          subtitle: 'Defining spans, critical path, self time, and exemplars on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Only spans on the synchronous Critical Path contribute to end-to-end user wall latency; parallel non-critical spans and async fire-and-forget work do not.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Optimization Trap:</strong> A single user request triggers 18
                  microservice RPC spans totaling 640 ms of combined CPU/RPC work, yet the user sees
                  200 ms wall-clock latency. An engineer spends a sprint cutting a 60 ms recommendation
                  RPC down to 5 ms—and end-to-end latency drops by <strong>0 ms</strong>! Why?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Critical Path</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The longest chain of <strong>blocking, dependent work</strong> from request
                      start to final response. Shortening any span <em>off</em> the critical path
                      (running in parallel with a slower sibling) leaves wall latency unchanged!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Self Time vs. Total (Inclusive) Time</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Total Time:</strong> Duration from span start to end (includes
                      children). <strong>Self Time:</strong> Time spent inside this span excluding
                      child waits—exposing local serialization/GC overhead!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Trace Exemplars (Bridging Heatmaps &rarr; Waterfalls)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Storing 100% of traces is prohibitively expensive. An <strong>Exemplar</strong>{' '}
                    attaches 1 sample <code>trace_id</code> directly onto a heatmap cell (especially
                    high-latency outlier buckets), letting an SRE click a hot cell in the heatmap
                    and jump straight to its exact waterfall!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how the <strong>Trace Waterfall</strong> operationalizes Shneiderman&apos;s
              Mantra for observability: the Golden Signals + Latency Heatmap give you{' '}
              <em>Overview First</em>; clicking a slow outlier bucket (via an{' '}
              <strong>Exemplar</strong> link) gives you <em>Details on Demand</em> inside the trace
              waterfall!
            </p>
          ),
        },
        {
          id: 'waterfall-diagram',
          title: 'Anatomy of a Trace Waterfall & Critical Path Highlighting',
          subtitle: 'Reading sequential waterfalls, parallel fan-out stragglers, and critical-path overlay',
          tag: 'Waterfall Diagram',
          takeaway:
            'Look for staircase steps (unnecessary sequential N+1 RPCs) and parallel fan-out tails (one slow straggler blocking gather).',
          visual: <TraceWaterfallSvg />,
          notes: (
            <>
              <p>
                Inspect the four child bars beneath <code>api-gateway</code>:
              </p>
              <ul>
                <li>
                  <strong>auth-svc (40 ms):</strong> Sequential prerequisite before fan-out can
                  begin—100% on the critical path.
                </li>
                <li>
                  <strong>shard-A (60 ms) vs. shard-B (130 ms):</strong> Both run in parallel, so{' '}
                  <code>api-gateway</code> waits for the slower sibling (<code>shard-B</code>). Even
                  if you optimize <code>shard-A</code> to 0 ms, <code>shard-B</code> still takes 130
                  ms!
                </li>
                <li>
                  <strong>json-encode (15 ms):</strong> Runs after gather finishes, completing the
                  200 ms critical path (<code>5 + 40 + 5 + 130 + 15 + 5 = 200 ms</code>).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'waterfall-worked-example',
          title: 'Worked Example: Spotting N+1 Sequential Staircases vs. Fan-Out',
          subtitle: 'Computing total span sum vs. wall time vs. self time on a 4-span trace',
          tag: 'Worked Math',
          fragments: 1,
          takeaway:
            'When Sum(child spans) equals Wall Time with staircase offsets, you have sequential blocking (N+1); when Sum >> Wall Time, you have parallel fan-out.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Decomposing the 200 ms Request (Total Work = 245 ms vs. Critical Path = 200 ms)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'shard-B (Critical Straggler)',
                    sublabel: '55 ms -> 185 ms (blocks gather)',
                    value: 130,
                    displayValue: '130 ms (65% of wall)',
                    tone: 'danger',
                  },
                  {
                    label: 'shard-A (Parallel Non-Critical)',
                    sublabel: '55 ms -> 115 ms (70 ms slack)',
                    value: 60,
                    displayValue: '60 ms (0% critical!)',
                    tone: 'teal',
                  },
                  {
                    label: 'auth-svc (Sequential Gate)',
                    sublabel: '10 ms -> 50 ms',
                    value: 40,
                    displayValue: '40 ms (20% of wall)',
                    tone: 'warn',
                  },
                  {
                    label: 'api-gateway Self Time + JSON',
                    sublabel: 'Overhead outside child RPCs',
                    value: 30,
                    displayValue: '30 ms (15% of wall)',
                    tone: 'accent',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Visual Signature of an N+1 Query Bug">
                  In a trace waterfall, an <strong>N+1 database loop</strong> draws an unmistakable{' '}
                  <em>descending diagonal staircase</em> of 50+ identical tiny bars, each starting
                  only after the previous one finished. Collapsing them into 1 batched query turns a
                  500 ms staircase into a single 18 ms bar!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Modern trace UIs (Jaeger, Honeycomb, Tempo, Datadog) compute the critical path
              automatically by walking backward from the parent span&apos;s end timestamp and
              picking whichever blocking child finished last at each boundary—making stragglers like{' '}
              <code>shard-B</code> jump out visually!
            </p>
          ),
        },
        {
          id: 'waterfall-check',
          title: 'Trace Triage Check: Critical Path & Tail Sampling',
          subtitle: 'Identify which span optimization actually lowers p99 latency',
          tag: 'Concept Check',
          takeaway:
            'Target the longest span on the critical path, and use tail-based sampling so rare slow traces are captured for waterfall inspection.',
          visual: (
            <CheckQuestion
              scenario="A trace waterfall shows Request Root (0–300 ms) launching two parallel RPCs at t=20 ms: Pricing-RPC (20–90 ms) and Inventory-RPC (20–280 ms), followed by Checkout-Render (280–300 ms)."
              prompt="Which optimization reduces the Request Root wall-clock latency?"
              options={[
                {
                  id: 'a',
                  label: 'Reducing Inventory-RPC (on the critical path) from 260 ms down to 90 ms',
                  detail: 'Correct: Inventory-RPC dictates when Checkout-Render can start, dropping wall time from 300 ms to 130 ms!',
                },
                {
                  id: 'b',
                  label: 'Optimizing Pricing-RPC from 70 ms down to 10 ms',
                  detail: 'Pricing-RPC finishes at t=90 ms while Inventory-RPC still runs until t=280 ms; wall time stays 300 ms.',
                },
                {
                  id: 'c',
                  label: 'Adding more parallel replicas to Pricing-RPC without touching Inventory-RPC',
                  detail: 'Does not shorten the Inventory-RPC critical path.',
                },
                {
                  id: 'd',
                  label: 'Switching head-based trace sampling from 1% to 0.1%',
                  detail: 'Sampling rate changes observability coverage, not runtime latency.',
                },
              ]}
              correctId="a"
              explanation="Inventory-RPC (20–280 ms) sits directly on the critical path blocking Checkout-Render. Optimizing Pricing-RPC (which has 190 ms of parallel slack) saves 0 ms of end-to-end wall latency."
            />
          ),
          notes: (
            <p>
              Also note <strong>tail-based sampling</strong>: head-based 1% random sampling drops
              99% of rare outages! Tail-based collectors buffer spans briefly in memory and keep
              100% of error or high-latency traces so your heatmap exemplars always have real slow
              waterfalls attached.
            </p>
          ),
        },
      ],
    },
  ],
};
