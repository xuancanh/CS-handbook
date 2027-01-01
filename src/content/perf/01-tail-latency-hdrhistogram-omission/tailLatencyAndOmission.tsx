import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function BimodalVsTightDistributionSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of two services with identical 12 ms mean and 10 ms median latency: Service A is tightly clustered (P99 = 24 ms) while Service B is bimodal with a 1.5 percent Garbage Collection tail (P99 = 480 ms)"
    >
      {/* Left: Service A (Tight Unimodal) */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Service A (Unimodal) — Mean 12 ms, P₅₀ 10 ms
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        99% finish under 24 ms; predictable Service Level Objective (SLO)
      </text>

      {/* Axes */}
      <line x1="40" y1="142" x2="380" y2="142" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Histogram bars */}
      {[
        { x: 54, h: 64, label: '8ms', tail: false },
        { x: 84, h: 78, label: '10ms', tail: false },
        { x: 114, h: 52, label: '14ms', tail: false },
        { x: 144, h: 28, label: '18ms', tail: false },
        { x: 174, h: 12, label: '24ms', tail: false },
      ].map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={142 - b.h}
            width="24"
            height={b.h}
            rx="3"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeWidth="1.3"
          />
          <text x={b.x + 12} y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.label}
          </text>
        </g>
      ))}
      <text x="305" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        500ms (0%)
      </text>

      <rect x="218" y="66" width="164" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="300" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P₉₉ = 24 ms ✓
      </text>
      <text x="300" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        2.0× mean · zero stalls
      </text>
      <text x="207" y="176" textAnchor="middle" fontSize="9.8" fontFamily="var(--text-muted)">
        Standard deviation σ ≈ 3 ms — Gaussian intuition holds
      </text>

      {/* Right: Service B (Bimodal Tail) */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. Service B (Bimodal) — Mean 12 ms, P₅₀ 10 ms
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Same mean &amp; median, yet 1.5% hit a 500 ms GC pause!
      </text>

      {/* Axes */}
      <line x1="446" y1="142" x2="786" y2="142" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[
        { x: 460, h: 78, label: '5ms', tail: false },
        { x: 490, h: 60, label: '10ms', tail: false },
        { x: 520, h: 20, label: '15ms', tail: false },
        { x: 734, h: 16, label: '480ms', tail: true },
      ].map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={142 - b.h}
            width="24"
            height={b.h}
            rx="3"
            fill={b.tail ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={b.tail ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="1.4"
          />
          <text
            x={b.x + 12}
            y="156"
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fill={b.tail ? 'var(--danger)' : 'var(--text-muted)'}
            fontWeight={b.tail ? '700' : '400'}
          >
            {b.label}
          </text>
        </g>
      ))}
      <text x="630" y="132" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        … long tail gap …
      </text>

      <rect x="572" y="64" width="194" height="50" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="669" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        P₉₉ = 480 ms ✗
      </text>
      <text x="669" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        40× mean · SLO violated!
      </text>
      <text x="613" y="176" textAnchor="middle" fontSize="9.8" fill="var(--danger)">
        1.5% × 480 ms adds only ~7 ms to mean (hides in noise)
      </text>
    </svg>
  );
}

function ServiceVsResponseTimeSvg() {
  return (
    <svg
      viewBox="0 0 820 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Timeline contrasting Wait Time W in a First-In First-Out queue versus Service Time S inside the CPU handler, summing to Response Time R = W + S"
    >
      <rect x="14" y="10" width="792" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Response Time (R) = Queue Wait Time (W) + Execution Service Time (S)
      </text>

      {/* Request arrives */}
      <circle cx="58" cy="90" r="6" fill="var(--accent)" />
      <text x="58" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        t_arrive
      </text>
      <text x="58" y="114" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Client sends
      </text>

      {/* Wait segment W */}
      <rect x="74" y="72" width="380" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="264" y="88" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        W = 485 ms (FIFO Queue + Socket Backlog)
      </text>
      <text x="264" y="102" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Hidden from handler timers! Stuck behind earlier work or GC pause
      </text>

      {/* Handler starts */}
      <circle cx="466" cy="90" r="6" fill="var(--teal)" />
      <text x="466" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        t_start
      </text>

      {/* Service segment S */}
      <rect x="478" y="72" width="218" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="587" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        S = 5 ms (Service Time)
      </text>
      <text x="587" y="102" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        What handler clock() sees
      </text>

      {/* Completion */}
      <circle cx="712" cy="90" r="6" fill="var(--danger)" />
      <text x="712" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        t_done
      </text>
      <text x="756" y="94" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        R = 490 ms
      </text>

      {/* Total Response Time Bracket */}
      <line x1="58" y1="136" x2="712" y2="136" stroke="var(--danger)" strokeWidth="2" />
      <line x1="58" y1="128" x2="58" y2="144" stroke="var(--danger)" strokeWidth="2" />
      <line x1="712" y1="128" x2="712" y2="144" stroke="var(--danger)" strokeWidth="2" />
      <text x="385" y="156" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        User-Observed Response Time R = W + S = 490 ms (98× higher than server-reported S = 5 ms!)
      </text>
    </svg>
  );
}

function ClosedVsOpenLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Closed-loop load generator (wrk) pausing requests whenever the server stalls versus open-loop load generator (wrk2) issuing requests on a fixed schedule"
    >
      {/* Left: Closed-Loop (wrk) */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Closed-Loop (wrk) — Coordinated Omission (CO)
      </text>
      <text x="30" y="48" fontSize="9" fill="var(--text-muted)">
        Client waits for reply before next send → locks step with stall!
      </text>

      {[0, 1, 2].map((i) => (
        <rect
          key={`cl-pre-${i}`}
          x={32 + i * 26}
          y={76}
          width="20"
          height="28"
          rx="4"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
        />
      ))}
      {/* One stalled request spanning 500 ms */}
      <rect x="112" y="76" width="168" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="196" y="94" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 stalled (500 ms)
      </text>
      <text x="196" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ✗ 49 expected arrivals NEVER SENT
      </text>
      {[0, 1, 2].map((i) => (
        <rect
          key={`cl-post-${i}`}
          x={288 + i * 26}
          y={76}
          width="20"
          height="28"
          rx="4"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
        />
      ))}

      <rect x="30" y="138" width="354" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="155" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        1 slow / 151 total = 0.66% → P₉₉ = 10 ms (LIES!)
      </text>
      <text x="207" y="169" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Load generator politely paused sending during the outage
      </text>

      {/* Right: Open-Loop (wrk2) */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Open-Loop (wrk2) — Fixed Arrival Rate (100 RPS)
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Client fires on strict 10 ms ticks, independent of stalls
      </text>

      {[0, 1, 2].map((i) => (
        <rect
          key={`op-pre-${i}`}
          x={438 + i * 26}
          y={76}
          width="20"
          height="28"
          rx="4"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={`op-q-${i}`}
          x={518 + i * 28}
          y={76}
          width="22"
          height="28"
          rx="4"
          fill="var(--danger-soft)"
          stroke="var(--danger)"
          strokeWidth="1.4"
        />
      ))}
      <text x="602" y="122" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ✓ 50 requests arrive &amp; queue (510, 500, …, 20 ms)
      </text>
      {[0, 1, 2].map((i) => (
        <rect
          key={`op-post-${i}`}
          x={694 + i * 26}
          y={76}
          width="20"
          height="28"
          rx="4"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
        />
      ))}

      <rect x="436" y="138" width="354" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="155" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        50 slow / 200 total = 25% → P₉₉ = 490 ms (TRUE!)
      </text>
      <text x="613" y="169" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Real users keep clicking during a Stop-The-World (STW) GC pause
      </text>
    </svg>
  );
}

export const tailLatencyAndOmissionTopic: Topic = {
  id: 'tail-latency-and-omission',
  number: '2.1',
  title: 'Tail Latency, Service vs. Response Time & Coordinated Omission',
  summary:
    'Understand why arithmetic averages hide severe tail regressions, why fan-out amplifies P₉₉, how queueing separates Service Time from Response Time, and how Coordinated Omission breaks closed-loop benchmarks.',
  status: 'ready',
  sections: [
    {
      id: 'why-averages-lie-tail-amplification',
      number: '2.1.1',
      title: 'Why Averages Lie: Tail Distributions & Tail Amplification',
      depth: 'concept',
      summary:
        'Contrast mean and median against P₉₉/P₉₉.₉ on bimodal latency profiles, derive fan-out tail amplification, and distinguish Service Time from Response Time.',
      prerequisites: ['perf-04-foundations-amdahl'],
      terms: [
        'Percentile (P₅₀, P₉₉, P₉₉.₉)',
        'Tail Amplification',
        'Service Level Objective (SLO)',
        'Service Time vs. Response Time',
      ],
      slides: [
        {
          id: 'why-averages-lie',
          title: 'Why Averages Lie: Bimodal Distributions & Percentile Blindness',
          subtitle:
            'Two services with identical 12 ms mean and 50th percentile (P₅₀ = 10 ms) can differ by 20× at the 99th and 99.9th percentiles (P₉₉, P₉₉.₉)',
          tag: 'Concept · Tail Distributions',
          fragments: 3,
          takeaway:
            'Latency in production systems is skewed and bimodal—not Gaussian—so arithmetic means erase the 1% Garbage Collection (GC), lock, and cache-miss tail that violates Service Level Objectives (SLOs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BimodalVsTightDistributionSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Mean Erases Outliers</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If 98.5% of calls take <code>5 ms</code> and 1.5% hit a <code>480 ms</code> Garbage Collection
                      (GC) pause, the mean is only <code>12.1 ms</code>—indistinguishable from a healthy server!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Never Average Percentiles</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Averaging per-host <MathFormula tex="P_{99}" /> across 10 shards is mathematically invalid: a
                      shard handling 10 RPS weighs equal to one handling 10,000 RPS. Always merge histograms!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Heavy Users Hit the Tail
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="P_{99}" />, 1 in 100 requests stalls. A browser page firing 50 assets or an
                      active session quickly experiences <MathFormula tex="P_{99}" /> as everyday sluggishness.
                    </p>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="Service B Percentile Explosion (Log₁₀ vs. Linear Scale)"
                defaultScale="log"
                items={[
                  { label: 'P₅₀ (Median)', sublabel: 'Half faster', value: 10, displayValue: '10 ms', tone: 'ok' },
                  { label: 'Mean (Average)', sublabel: 'Masks tail', value: 12, displayValue: '12 ms', tone: 'accent' },
                  { label: 'P₉₉ (99th %ile)', sublabel: '1 in 100', value: 480, displayValue: '480 ms', tone: 'warn' },
                  { label: 'P₉₉.₉ (99.9th)', sublabel: '1 in 1,000', value: 890, displayValue: '890 ms', tone: 'danger' },
                ]}
                footnote="Toggle Linear scale to see why 10 ms vs 12 ms looks flat while P₉₉.₉ dwarfs both."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Textbook statistics assumes measurements cluster symmetrically around a mean with small variance
                (Gaussian bell curve). Real software systems violate every piece of that assumption: CPU L3 cache misses,
                kernel page faults, lock contention, network packet retransmissions, SSD garbage collection, and JVM/Go
                runtime pauses create <strong>multimodal</strong> distributions with long right tails.
              </p>
              <Callout kind="pitfall" title="Service Level Agreement (SLA) &amp; Percentile Aggregation Bug">
                A classic monitoring failure is computing <code>avg(p99_latency)</code> across 50 Kubernetes pods in
                Grafana or Datadog. Because quantiles are non-linear order statistics, the mean of percentiles is neither
                the fleet <MathFormula tex="P_{99}" /> nor a valid bound. Fleet percentiles require merging bucketed
                sketches (like <code>HdrHistogram</code> or OpenTelemetry exponential histograms) before taking the
                quantile.
              </Callout>
            </>
          ),
          terms: ['Percentile (P₅₀, P₉₉, P₉₉.₉)', 'Service Level Objective (SLO)'],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J. & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
          ],
        },
        {
          id: 'tail-amplification-scale',
          title: 'Tail Amplification at Scale: Why Fan-Out Multiplies P₉₉',
          subtitle:
            'When a user request fans out across N parallel Remote Procedure Calls (RPCs), the slowest leaf dictates overall latency',
          tag: 'Concept · Fan-Out Math',
          fragments: 0,
          takeaway:
            'With independent leaf tail probability p = 0.01 (P₉₉) and N = 100 parallel RPCs, 1 − 0.99¹⁰⁰ ≈ 63.4% of user requests experience tail latency.',
          visual: (
            <Derivation
              title="Deriving Fan-Out Tail Amplification (Dean & Barroso, 2013)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Single-Leaf Fast Probability',
                  tex: 'P(\\text{leaf}_i \\le P_{99}) = 1 - p = 0.99 \\quad (p = 0.01)',
                  note: 'A single Remote Procedure Call (RPC) meets its 99th-percentile budget 99% of the time.',
                },
                {
                  label: 'All N Parallel Leaves Fast (Independent)',
                  tex: 'P(\\text{all } N \\text{ leaves} \\le P_{99}) = (1 - p)^N',
                  note: 'The parent gateway cannot reply until the slowest of N parallel backend calls finishes.',
                },
                {
                  label: 'Probability At Least One Leaf Hits the Tail',
                  tex: 'P(\\text{end-to-end} > P_{99,\\text{leaf}}) = 1 - (1 - p)^N',
                  note: 'At N = 100 RPCs and p = 0.01: 1 − 0.99¹⁰⁰ ≈ 0.634 (63.4% of user requests suffer!).',
                },
                {
                  label: 'Scaling Law for Hedged Requests / Per-Leaf Target',
                  tex: '1 - (1 - p)^N \\le 0.01 \\implies p \\approx \\frac{0.01}{N} = 10^{-4} \\; (P_{99.99})',
                  note: 'To keep user-visible P₉₉ intact across 100 fan-out RPCs, each leaf needs P₉₉.₉₉ stability—or hedged/canary duplicate RPCs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how fast tail probability compounds: even if a microservice achieves <code>99%</code> fast
                responses in isolation, a search or feed aggregator touching <code>100</code> partitions pushes{' '}
                <code>63.4%</code> of requests past the single-node <MathFormula tex="P_{99}" />! With <code>N = 500</code>{' '}
                shards, <MathFormula tex="1 - 0.99^{500} = 99.3\%" /> of requests hit a slow shard.
              </p>
              <Callout kind="production" title="Mitigation: Hedged Requests &amp; Tied Requests">
                Google’s <em>Tail at Scale</em> paper introduced <strong>hedged requests</strong>: if a leaf RPC has not
                replied after the expected <MathFormula tex="P_{95}" /> delay (e.g., <code>10 ms</code>), send a
                duplicate request to a second replica and take whichever returns first—cutting tail latency by{' '}
                <code>&gt;90%</code> for roughly <code>5%</code> extra load.
              </Callout>
            </>
          ),
          terms: ['Tail Amplification'],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J. & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
          ],
        },
        {
          id: 'service-time-vs-response-time',
          title: 'Service Time vs. Response Time: The Hidden Queueing Tax',
          subtitle:
            'Separating actual CPU/I/O execution Service Time (S) from First-In, First-Out (FIFO) queue Wait Time (W) inside Response Time (R = W + S)',
          tag: 'Concept · Queueing Decomposition',
          fragments: 3,
          takeaway:
            'Server-side handler timers measure Service Time S; users experience Response Time R = W + S, which explodes near saturation or during stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ServiceVsResponseTimeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Service Time (S)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Pure work duration once a worker thread picks up the request (<MathFormula tex="t_{\text{done}} - t_{\text{start}}" />).
                      Often stays flat at <code>5 ms</code> even while users time out!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Wait Time (W)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Time spent sitting in the kernel TCP accept queue, user-space thread pool, or behind a paused
                      holder (<MathFormula tex="t_{\text{start}} - t_{\text{arrive}}" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Knee at High Utilization (ρ → 1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In M/M/1 queueing, <MathFormula tex="E[R] = \frac{S}{1 - \rho}" />. At <code>90%</code> load (
                      <MathFormula tex="\rho = 0.9" />), Response Time is <code>10×</code> Service Time even with zero
                      code regressions!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every latency bug triage starts with one question: <em>did Service Time S increase, or did Wait Time W increase?</em>{' '}
                If your application middleware starts its timer inside the HTTP handler, that timer only starts{' '}
                <em>after</em> the OS kernel accepted the TCP socket, scheduled the thread, and pulled the request off the
                thread-pool queue—completely omitting <MathFormula tex="W" />.
              </p>
              <p>
                By <strong>Little’s Law</strong> (<MathFormula tex="L = \lambda R" />), average concurrency{' '}
                <MathFormula tex="L" /> equals arrival rate <MathFormula tex="\lambda" /> times Response Time{' '}
                <MathFormula tex="R" />. When <MathFormula tex="R" /> spikes due to queueing, in-flight memory buffers
                grow linearly with <MathFormula tex="R" />, risking cascading Out-Of-Memory (OOM) failures.
              </p>
            </>
          ),
          terms: ['Service Time vs. Response Time'],
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λ W',
              authors: 'Little, J. D. C.',
              venue: 'Operations Research, 9(3), pp. 383–387',
              year: 1961,
            },
          ],
        },
        {
          id: 'check-tail-and-response-time',
          title: 'Diagnostic Check: Tail Amplification & Service vs. Response Time',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Fan-out multiplies leaf tail probabilities, and server handler timers miss upstream kernel/queue wait time W.',
          visual: (
            <CheckQuestion
              scenario="An API gateway issues N = 50 independent parallel RPCs per user request. Each backend service has P₅₀ = 5 ms and P₉₉ = 100 ms. Inside each backend, handler middleware logs 5 ms Service Time even while client Response Time hits 200 ms."
              prompt="Roughly what fraction of user requests hit at least one >100 ms leaf, and why do backend handler logs still read 5 ms?"
              options={[
                {
                  id: 'a',
                  label: '1% of user requests stall; handler timers average P₉₉ across pods',
                  detail: 'Parallel fan-out keeps the single-node P₉₉ bound unchanged.',
                },
                {
                  id: 'b',
                  label: '≈ 39.5% of user requests stall; handler logs omit queue wait time W',
                  detail: '1 − 0.99⁵⁰ ≈ 0.395, and timers started inside handlers miss W.',
                },
                {
                  id: 'c',
                  label: '50% of user requests stall; Service Time includes TCP listen backlog',
                  detail: 'Fan-out adds leaf probabilities linearly (50 × 1%) and measures W + S.',
                },
                {
                  id: 'd',
                  label: '0.01% of user requests stall; independent RPCs cancel out outliers',
                  detail: 'Running 50 backends in parallel averages out individual tail spikes.',
                },
              ]}
              correctId="b"
              explanation="With 50 independent parallel RPCs each at p = 0.01 tail rate, the probability that at least one leaf exceeds 100 ms is 1 − (1 − 0.01)⁵⁰ = 1 − 0.99⁵⁰ ≈ 39.5%. Meanwhile, middleware timers placed inside the request handler only measure execution Service Time S (5 ms), missing the ~195 ms spent waiting in socket accept queues or worker-pool backlogs (W)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the math step by step:</strong> With <MathFormula tex="N = 50" /> independent
                parallel RPCs each failing their <code>100 ms</code> target with probability{' '}
                <MathFormula tex="p = 0.01" />, all 50 succeed within <code>100 ms</code> with probability{' '}
                <MathFormula tex="0.99^{50} \approx 0.605" />—so <MathFormula tex="1 - 0.605 = 39.5\%" /> of parent
                requests miss! Option C is a common trap: independent probabilities do not add linearly (
                <code>50 × 1%</code>), they compound multiplicatively via <MathFormula tex="1 - (1 - p)^N" />.
              </p>
              <p>
                Meanwhile, backend handler middleware timers start only <em>after</em> the OS kernel accepts the
                connection and a thread pulls the request off the worker queue—so they measure Service Time{' '}
                <MathFormula tex="S = 5\text{ ms}" /> while missing the <code>195 ms</code> Wait Time{' '}
                <MathFormula tex="W" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'coordinated-omission-load-generators',
      number: '2.1.2',
      title: 'Coordinated Omission: Closed-Loop vs. Open-Loop Load Testing',
      depth: 'mechanism',
      summary:
        'Expose why closed-loop tools like wrk hide 500 ms pauses, contrast them with fixed-rate open-loop wrk2, and inspect intended-start timestamping and CO back-fill.',
      prerequisites: ['Section 2.1.1 (Tail Distributions, Service vs. Response Time)'],
      terms: ['Coordinated Omission (CO)', 'Closed-Loop vs. Open-Loop', 'Intended Start Time'],
      slides: [
        {
          id: 'coordinated-omission-concept',
          title: 'What Is Coordinated Omission? (Gil Tene’s Load-Generator Trap)',
          subtitle:
            'Closed-loop benchmarks coordinate with the server to omit Requests Per Second (RPS) whenever a Stop-The-World (STW) pause occurs—creating Coordinated Omission (CO)',
          tag: 'Mechanism · Measurement Bias',
          fragments: 3,
          takeaway:
            'Whenever your measurement harness slows down its arrival rate because the system under test stalled, it systematically omits the very tail samples you are trying to measure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ClosedVsOpenLoopSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Closed-Loop Synchronization</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Tools like <code>wrk</code>, <code>ab</code>, and <code>hey</code> (without <code>-q</code>) wait
                      for reply <MathFormula tex="i" /> before sending request <MathFormula tex="i + 1" />. One slow
                      reply freezes the client!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Adding Threads Doesn’t Help</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      With 64 closed-loop connections, a global STW pause stalls all 64 in-flight requests once—while
                      still generating 64× more healthy fast samples outside the pause!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Open-Loop Decoupling (wrk2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Open-loop generators (<code>wrk2</code>, <code>vegeta</code>, <code>k6</code>{' '}
                      <code>constant-arrival-rate</code>) decouple send cadence from completion, measuring true{' '}
                      <code>t_done − t_scheduled</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Gil Tene coined the term <strong>Coordinated Omission</strong> to describe how nearly every traditional
                benchmarking tool (and even production health probes!) accidentally conspires with the server to hide
                multi-hundred-millisecond stalls.
              </p>
              <p>
                Think of real users on an e-commerce checkout page: if your database freezes for <code>500 ms</code>,
                users do <em>not</em> wait politely in lockstep before clicking "Buy." New arrivals keep hitting your
                load balancer at <code>100 RPS</code>, queuing up behind the freeze. An open-loop generator models real
                arrivals; a closed-loop generator models a single polite robot that pauses whenever the server hiccups.
              </p>
            </>
          ),
          terms: ['Coordinated Omission (CO)', 'Closed-Loop vs. Open-Loop'],
          references: [
            {
              label: 'How NOT to Measure Latency',
              authors: 'Tene, G.',
              venue: 'QCon / Cassandra Summit Keynote & Azul Systems Technical Talk',
              year: 2015,
            },
          ],
        },
        {
          id: 'wrk-vs-wrk2-pause-sequence',
          title: 'Anatomy of a 500 ms Pause: Closed-Loop wrk vs. Open-Loop wrk2',
          subtitle:
            'Step-by-step trace of a 2,000 ms run at 100 RPS (10 ms normal latency) with one 500 ms Stop-The-World pause',
          tag: 'Mechanism · Trace Comparison',
          fragments: 0,
          takeaway:
            'During a 500 ms pause at 100 RPS, closed-loop wrk records 1 slow sample out of 151 (P₉₉ = 10 ms), whereas open-loop wrk2 records 50 queued samples out of 200 (P₉₉ = 490 ms).',
          visual: (
            <SequenceDiagram
              title="500 ms Pause Trace: Closed-Loop wrk (top loop) vs. Open-Loop wrk2 (fixed schedule)"
              actors={[
                { id: 'sched', label: 'Clock Schedule', sublabel: '10 ms ticks (100 RPS)' },
                { id: 'wrk', label: 'Closed-Loop wrk', sublabel: 'Wait-for-reply client' },
                { id: 'wrk2', label: 'Open-Loop wrk2', sublabel: 'Decoupled timer' },
                { id: 'srv', label: 'Server Under Test', sublabel: 'STW pause [500..1000 ms]' },
              ]}
              steps={[
                {
                  from: 'sched',
                  to: 'srv',
                  label: 't = 0..490 ms (50 healthy requests)',
                  detail:
                    'Both wrk and wrk2 send 50 requests cleanly at 10 ms intervals; every reply returns in 10 ms.',
                  cost: '50 × 10 ms',
                  kind: 'normal',
                },
                {
                  from: 'wrk',
                  to: 'srv',
                  label: 't = 500 ms: wrk sends req #50 and BLOCKS',
                  detail:
                    'Server enters a 500 ms GC pause. Closed-loop wrk blocks waiting for req #50’s reply and skips ticks at 510, 520, …, 990 ms.',
                  cost: '49 ticks omitted',
                  kind: 'fault',
                },
                {
                  from: 'wrk2',
                  to: 'srv',
                  label: 't = 500..990 ms: wrk2 fires all 50 scheduled reqs',
                  detail:
                    'Open-loop wrk2 records intended_start = 500, 510, …, 990 ms and dispatches/queues all 50 requests into the socket/backlog.',
                  cost: '50 queued',
                  kind: 'normal',
                },
                {
                  from: 'srv',
                  to: 'wrk',
                  label: 't = 1,000 ms: wrk gets 1 single 500 ms reply',
                  detail:
                    'wrk resumes sending 100 fast requests (t = 1,000..1,990 ms). Final sample set: 150 × 10 ms + 1 × 500 ms -> 0.66% slow -> P₉₉ = 10 ms!',
                  cost: 'wrk P₉₉ = 10 ms',
                  kind: 'fault',
                },
                {
                  from: 'srv',
                  to: 'wrk2',
                  label: 't = 1,000 ms: wrk2 drains 50 replies (510..20 ms)',
                  detail:
                    'Each reply measures t_done − intended_start: 510, 500, 490, …, 20 ms! Total 200 samples: 50/200 = 25% slow -> P₉₉ = 490 ms!',
                  cost: 'wrk2 P₉₉ = 490 ms',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace this 2-second sequence diagram row by row so the arithmetic clicks cleanly. Before{' '}
                <code>t = 500 ms</code>, both clients issue 50 healthy <code>10 ms</code> requests. At{' '}
                <code>t = 500 ms</code>, the server enters a <code>500 ms</code> Stop-The-World (STW) Garbage
                Collection pause:
              </p>
              <ul>
                <li>
                  <strong>Closed-loop (<code>wrk</code>):</strong> Blocks waiting for request #50 until{' '}
                  <code>t = 1,000 ms</code>, skipping the 49 scheduled ticks at <code>510..990 ms</code>. Over 2 seconds,
                  it records only 151 samples (1 slow out of 151 = <code>0.66%</code>), so{' '}
                  <code>P₉₉ = 10 ms</code>!
                </li>
                <li>
                  <strong>Open-loop (<code>wrk2</code>):</strong> Keeps firing every <code>10 ms</code>, queuing all 50
                  arrivals behind the freeze. When the server wakes up at <code>1,000 ms</code>, those 50 requests
                  complete with response times <code>510, 500, ..., 20 ms</code> (25% of 200 samples), exposing{' '}
                  <code>P₉₉ = 490 ms</code>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'server-timers-and-intended-start',
          title: 'Fixing Coordinated Omission: Intended-Start Timestamps & CO Back-Fill',
          subtitle:
            'Always measure latency from intended schedule time—or reconstruct missed intervals via HdrHistogram correction',
          tag: 'Mechanism · Client & Histogram Code',
          fragments: 0,
          takeaway:
            'Compute latency as now() - intended_start (not now() - actual_send), and use HdrHistogram recordValueWithExpectedInterval() when analyzing closed-loop traces.',
          visual: (
            <CodeWalkthrough
              title="Open-Loop Intended-Start Measurement vs. CO Back-Fill Loop"
              filename="open_loop_bench.c"
              language="c"
              code={`uint64_t expected_ns = start_ns;
const uint64_t interval_ns = 10000000ULL; // 10 ms (100 RPS)

for (int i = 0; i < total_reqs; i++) {
    sleep_until_ns(expected_ns);          // Fixed schedule tick
    uint64_t actual_send = clock_mono_ns();
    send_and_await_reply();               // Blocks if server stalls
    uint64_t done_ns = clock_mono_ns();

    // WRONG: misses wait before send if loop slipped!
    uint64_t service_like = done_ns - actual_send;

    // RIGHT: anchors response time to intended schedule
    uint64_t true_resp = done_ns - expected_ns;
    hdr_record_value(hist, true_resp);

    // Or post-hoc CO correction for closed-loop logs:
    hdr_record_value_corrected(co_hist, service_like, interval_ns);
    expected_ns += interval_ns;
}`}
              steps={[
                {
                  title: 'Anchor Schedule at Fixed Interval',
                  tag: 'Open-Loop',
                  lines: [1, 2, 5, 19],
                  explanation:
                    'Advance expected_ns by a constant interval_ns (10 ms) rather than resetting it from clock_mono_ns() after each reply. Resetting from now() is the classic bug that turns an open-loop loop back into closed-loop!',
                },
                {
                  title: 'Trap: Measuring From actual_send',
                  tag: 'Pitfall',
                  lines: [6, 7, 10, 11],
                  explanation:
                    'If a single-threaded generator fell behind schedule during a pause, actual_send happens late—so (done_ns - actual_send) hides the schedule slip just like a server-side handler timer.',
                },
                {
                  title: 'Measure From expected_ns',
                  tag: 'True Response Time',
                  lines: [13, 14, 15],
                  explanation:
                    'done_ns - expected_ns includes both the client scheduling delay while blocked and the server execution time, faithfully capturing full Response Time.',
                },
                {
                  title: 'HdrHistogram CO Correction Loop',
                  tag: 'Back-Fill',
                  lines: [17, 18],
                  explanation:
                    'When stuck with a synchronous/closed-loop stream, hdr_record_value_corrected() records value plus synthetic samples at (value - k * interval_ns) for every missed tick k >= 1.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle bug that breaks homegrown load generators: writing{' '}
                <code>sleep(10 ms)</code> inside a sequential loop! Even though the developer intended{' '}
                <code>100 RPS</code>, a <code>500 ms</code> response pushes the next sleep <code>500 ms</code> into the
                future. Always increment <code>expected_ns += interval_ns</code> on an absolute monotonic clock (
                <code>CLOCK_MONOTONIC</code>) and anchor latency to <code>expected_ns</code>.
              </p>
            </>
          ),
          terms: ['Intended Start Time'],
        },
        {
          id: 'check-coordinated-omission',
          title: 'Diagnostic Check: Coordinated Omission & Load-Generator Design',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'Closed-loop benchmarks and `now() - actual_send` timers hide stalls; anchoring to an absolute intended-start schedule or applying CO back-fill preserves tail reality.',
          visual: (
            <CheckQuestion
              scenario="An engineer benchmarks a Go API with a script that spawns 32 goroutines. Each goroutine runs: t0 := time.Now(); callAPI(); record(time.Since(t0)); time.Sleep(10 * time.Millisecond). During a 10-second run, Go hits a 400 ms STW pause."
              prompt="Why does this script still suffer from Coordinated Omission, and which change fixes the measurement?"
              options={[
                {
                  id: 'a',
                  label: '32 goroutines are too few; raising to 512 goroutines eliminates CO',
                  detail: 'Higher concurrency prevents goroutines from pausing simultaneously.',
                },
                {
                  id: 'b',
                  label: 'time.Sleep(10ms) is inaccurate; replacing it with busy-spin fixes CO',
                  detail: 'Busy-waiting on the client prevents server GC pauses from skewing P₉₉.',
                },
                {
                  id: 'c',
                  label: 'Server timers are missing; measuring inside the Go HTTP handler fixes CO',
                  detail: 'In-process timestamps remove network jitter from the latency curve.',
                },
                {
                  id: 'd',
                  label: 'Wait-for-reply + relative sleep skips ticks; fire on fixed expected_ns',
                  detail: 'Decouple request dispatch from completion and measure done - expected_ns.',
                },
              ]}
              correctId="d"
              explanation="Each goroutine waits for callAPI() to finish before sleeping 10 ms and recording time.Since(t0), so during the 400 ms pause all 32 goroutines freeze and skip ~40 scheduled ticks each—classic Coordinated Omission. Fixing it requires an open-loop arrival schedule (dispatching independently at fixed expected_ns intervals and measuring done_ns - expected_ns) or applying HdrHistogram CO correction."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why Option D is the exact root cause and fix: inside each of the 32 goroutines,{' '}
                <code>time.Sleep(10 ms)</code> only begins <em>after</em> <code>callAPI()</code> returns. During a{' '}
                <code>400 ms</code> pause, every goroutine stops calling <code>callAPI()</code> and misses ~40 scheduled
                ticks—classic Coordinated Omission.
              </p>
              <p>
                Notice why Options A, B, and C all fail: scaling closed-loop goroutines from 32 to 512 increases healthy
                samples in the exact same proportion as stalled ones (still ~0.66% slow); busy-waiting still blocks on{' '}
                <code>callAPI()</code>; and in-handler server timers measure Service Time <MathFormula tex="S" /> while
                missing queue wait <MathFormula tex="W" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
