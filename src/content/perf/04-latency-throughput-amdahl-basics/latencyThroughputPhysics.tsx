import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function LatencyVsThroughputPipeSvg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Diagram contrasting Latency (R = W_q + S per single request), Throughput (lambda completed requests per second), and Bandwidth vs Goodput across a network pipe"
    >
      <rect x="12" y="8" width="796" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Visual Map: Latency (Time per Item) vs. Throughput (Items/sec) vs. Pipe Capacity (Bytes/sec)
      </text>

      {/* Left: Single Request Latency */}
      <rect x="28" y="46" width="372" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="44" y="66" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Latency / Response Time (R = W_q + S)
      </text>
      <rect x="44" y="78" width="164" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="126" y="98" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Wait W_q = 40 ms
      </text>
      <rect x="214" y="78" width="170" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="299" y="98" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Service S = 10 ms
      </text>
      <text x="214" y="132" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Total R = 50 ms (wall clock for 1 request)
      </text>
      <text x="214" y="148" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Queue wait W_q + CPU/I/O execution S
      </text>

      {/* Right: Throughput & Goodput */}
      <rect x="420" y="46" width="372" height="114" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="436" y="66" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        2. Rate &amp; Useful Capacity (λ, Bandwidth, Goodput)
      </text>
      <rect x="436" y="78" width="162" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.2" />
      <text x="517" y="98" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Throughput λ (RPS/IOPS)
      </text>
      <rect x="606" y="78" width="170" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="691" y="98" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Goodput ≤ Bandwidth
      </text>
      <text x="606" y="132" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Goodput excludes headers, retries &amp; timeouts
      </text>
      <text x="606" y="148" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Only useful SLO-compliant work counts!
      </text>
    </svg>
  );
}

function LatencyVsThroughputSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 1 serial worker (10 ms latency, 100 RPS throughput) versus 8 parallel workers (still 10 ms per-request latency, 800 RPS throughput) versus batching (40 ms latency, 1600 RPS throughput)"
    >
      {/* Panel A: 1 Worker */}
      <rect x="14" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. 1 Serial Worker
      </text>
      <text x="28" y="48" fontSize="9.4" fill="var(--text-muted)">
        Baseline: S = 10 ms per request
      </text>
      <rect x="28" y="64" width="224" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="140" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Req 1 (10ms) → Req 2 (10ms)
      </text>
      <rect x="28" y="114" width="224" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="135" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Latency R = 10 ms
      </text>
      <text x="40" y="153" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Throughput λ = 100 RPS
      </text>
      <text x="40" y="170" fontSize="8.9" fill="var(--text-muted)">
        Only here does λ = 1 / S hold!
      </text>

      {/* Panel B: 8 Parallel Workers */}
      <rect x="284" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="298" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. 8 Parallel Workers (N = 8)
      </text>
      <text x="298" y="48" fontSize="9.4" fill="var(--text-muted)">
        8 lanes; each lane still takes 10 ms
      </text>
      {[0, 1, 2, 3].map((row) => (
        <rect
          key={row}
          x="298"
          y={60 + row * 12}
          width="108"
          height="9"
          rx="3"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2, 3].map((row) => (
        <rect
          key={row + 4}
          x="414"
          y={60 + row * 12}
          width="108"
          height="9"
          rx="3"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
          strokeWidth="1"
        />
      ))}
      <rect x="298" y="114" width="224" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="310" y="135" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Latency R = 10 ms (unchanged!)
      </text>
      <text x="310" y="153" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Throughput λ = 800 RPS (8×)
      </text>
      <text x="310" y="170" fontSize="8.9" fill="var(--text-muted)">
        λ = N / S: concurrency scales λ, not R
      </text>

      {/* Panel C: Batched I/O */}
      <rect x="554" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="568" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        C. Batching (Trade-Off)
      </text>
      <text x="568" y="48" fontSize="9.4" fill="var(--text-muted)">
        Buffer 64 items before flushing 40 ms
      </text>
      <rect x="568" y="64" width="224" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="680" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [Wait 25ms] + [Flush 15ms] = 40ms
      </text>
      <rect x="568" y="114" width="224" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="580" y="135" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Latency R = 40 ms (4× slower!)
      </text>
      <text x="580" y="153" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Throughput λ = 1,600 RPS (16×)
      </text>
      <text x="580" y="170" fontSize="8.9" fill="var(--text-muted)">
        Amortizes syscalls at cost of wait W_q
      </text>
    </svg>
  );
}

function BimodalDistributionSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="10-request latency example (9 at 5 ms plus 1 at 500 ms) yielding 54.5 ms mean and 5 ms median, alongside 100-request percentile cutoffs p50, p95, and p99"
    >
      {/* Left: 10-Request Motivating Example */}
      <rect x="14" y="10" width="440" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        10-Request Example: 9 Fast @ 5 ms + 1 Slow @ 500 ms
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        Sorted: [5, 5, 5, 5, 5, 5, 5, 5, 5, 500] ms (Mean = 545 / 10 = 54.5 ms!)
      </text>

      <line x1="42" y1="154" x2="432" y2="154" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Mode 1: 9 requests at 5 ms */}
      <rect x="56" y="72" width="76" height="82" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="94" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        9 reqs
      </text>
      <text x="94" y="112" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (90%)
      </text>
      <text x="94" y="170" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        5 ms (Fast)
      </text>

      {/* Mean line */}
      <line x1="178" y1="68" x2="178" y2="154" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="240" y="84" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Mean = 54.5 ms
      </text>
      <text x="240" y="99" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        0 requests took ~55 ms!
      </text>

      {/* Mode 2: 1 request at 500 ms */}
      <rect x="352" y="128" width="68" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="386" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 req (10%)
      </text>
      <text x="386" y="170" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        500 ms (GC)
      </text>
      <text x="234" y="188" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Mean looks 11× slower than normal AND 9× faster than the stall!
      </text>

      {/* Right: 100-Request Order Statistics Card */}
      <rect x="468" y="10" width="338" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="484" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        100-Req Sample: 90@5ms, 8@15ms, 2@500ms
      </text>

      {[
        { k: 'Mean (x̄)', v: '15.7 ms', note: 'Sits in empty gap; hides 500 ms mode', tone: 'warn', y: 44 },
        { k: 'p50 (x_(50))', v: '5.0 ms', note: '50% mark hides all 10 slower reqs', tone: 'ok', y: 82 },
        { k: 'p95 (x_(95))', v: '15.0 ms', note: '95th sorted item misses the top 2%', tone: 'accent', y: 120 },
        { k: 'p99 (x_(99))', v: '500.0 ms', note: 'Exposes the 2% 500 ms stall mode!', tone: 'danger', y: 158 },
      ].map((row) => (
        <g key={row.k}>
          <rect
            x="482"
            y={row.y}
            width="310"
            height="32"
            rx="6"
            fill={
              row.tone === 'danger'
                ? 'var(--danger-soft)'
                : row.tone === 'warn'
                ? 'var(--warn-soft)'
                : row.tone === 'ok'
                ? 'var(--ok-soft)'
                : 'var(--accent-soft)'
            }
            stroke={
              row.tone === 'danger'
                ? 'var(--danger)'
                : row.tone === 'warn'
                ? 'var(--warn)'
                : row.tone === 'ok'
                ? 'var(--ok)'
                : 'var(--accent)'
            }
            strokeWidth="1.1"
          />
          <text x="494" y={row.y + 14} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.k}: {row.v}
          </text>
          <text x="494" y={row.y + 26} fontSize="8.4" fill="var(--text-secondary)">
            {row.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

const AGGREGATION_CODE = `import math

# Anti-pattern: averaging per-host p99 values across a 3-node fleet
host_p99_ms = [12.0, 14.0, 340.0]   # Node 3 had a Garbage Collection (GC) pause!
fake_fleet_p99 = sum(host_p99_ms) / len(host_p99_ms)  # -> 122.0 ms (INVALID!)

# Correct: mergeable logarithmic/exponential bucket counts (HdrHistogram / DDSketch)
# Bucket index = floor(log(value) / log(gamma)) with relative error <= (gamma - 1)/(gamma + 1)
gamma = 1.02  # ~1% relative accuracy across microseconds to minutes
buckets = {}  # merged across all hosts by summing identical bucket keys

def record(latency_ms: float) -> None:
    idx = math.floor(math.log(max(latency_ms, 0.001)) / math.log(gamma))
    buckets[idx] = buckets.get(idx, 0) + 1

def fleet_quantile(q: float) -> float:
    total = sum(buckets.values())
    target = math.ceil(q * total)
    seen = 0
    for idx in sorted(buckets):
        seen += buckets[idx]
        if seen >= target:
            return gamma ** (idx + 0.5)
    return 0.0`;

export const latencyThroughputPhysicsTopic: Topic = {
  id: 'latency-throughput-distribution-physics',
  number: '1.1',
  title: 'Latency, Throughput, Bandwidth & Distribution Physics',
  summary:
    'Precise definitions and units for Latency (queue wait + service time), Throughput, Bandwidth/Goodput, and IOPS; why averages and medians lie on multimodal distributions; the hardware latency ladder (1 ns to 70 ms); and parallel fan-out tail amplification.',
  status: 'ready',
  sections: [
    {
      id: 'units-and-core-metrics',
      number: '1.1.1',
      title: 'Core Performance Units & Why Latency ≠ 1 / Throughput',
      depth: 'concept',
      summary:
        'Disambiguating Response Time (queueing wait + service time), Throughput (Requests Per Second / IOPS), Bandwidth vs. Goodput, and why concurrency decouples latency from throughput.',
      prerequisites: [],
      terms: [
        'Latency (Response Time R = W_q + S)',
        'Throughput (λ)',
        'Bandwidth vs. Goodput',
        'Input/Output Operations Per Second (IOPS)',
      ],
      slides: [
        {
          id: 'core-units-definitions',
          title: 'The Four Core Metrics: Latency, Throughput, Bandwidth & IOPS',
          subtitle:
            'Motivating example plus plain-English definitions for Requests Per Second (RPS), Input/Output Operations Per Second (IOPS), Bandwidth, and Goodput',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Latency is time per operation (W_q + S); Throughput is operations per second; Bandwidth is raw wire capacity; Goodput is useful payload completed within the Service Level Objective (SLO).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LatencyVsThroughputPipeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Time &amp; Rate Metrics (Requests)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Latency / Response Time (<MathFormula tex="R = W_q + S" />):</strong> Wall-clock time
                        from arrival to completion (<code className="mono">ns</code>, <code className="mono">µs</code>,{' '}
                        <code className="mono">ms</code>)—summing <em>Queueing Wait</em> (<MathFormula tex="W_q" />) plus{' '}
                        <em>Service Time</em> (<MathFormula tex="S" />).
                      </div>
                      <div>
                        <strong>Throughput (<MathFormula tex="\lambda" />):</strong> Completed operations per second—measured
                        in <strong>Requests Per Second (RPS)</strong> or{' '}
                        <strong>Input/Output Operations Per Second (IOPS)</strong> for storage.
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Pipe Capacity &amp; Useful Work (Bytes/sec)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Bandwidth (Raw Pipe Capacity):</strong> Raw bits or bytes per second transferred across a
                        network link or memory bus (<code className="mono">Gbps</code>, <code className="mono">GB/s</code>),
                        including Transmission Control Protocol (TCP) headers and retries.
                      </div>
                      <div>
                        <strong>Goodput (Useful Application Payload):</strong> Useful bytes or requests/sec delivered{' '}
                        <em>excluding</em> headers, duplicate retransmissions, and timed-out work past the{' '}
                        <strong>Service Level Objective (SLO)</strong> (your target latency/error threshold).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose an engineer opens a dashboard and sees <strong>“100 RPS and 10 ms service time”</strong>, yet
                customers still complain that checkout pages feel frozen. Why? Because the dashboard omitted{' '}
                <strong>Queueing Wait</strong> (<MathFormula tex="W_q = 40\text{ ms}" />), making actual user-perceived{' '}
                <strong>Response Time</strong> <MathFormula tex="R = 40 + 10 = 50\text{ ms}" />—and failed to separate
                raw network <strong>Bandwidth</strong> from useful <strong>Goodput</strong>.
              </p>
              <p>
                Walk through the diagram above from left to right: <strong>Panel 1</strong> shows the life of{' '}
                <em>one single request</em>, whose wall-clock Response Time <MathFormula tex="R" /> splits into time
                spent waiting in a queue (<MathFormula tex="W_q" />) plus time actively executing on a Central
                Processing Unit (CPU) or disk (<MathFormula tex="S" />). <strong>Panel 2</strong> measures the{' '}
                <em>aggregate stream</em>: how many requests finish per second (<MathFormula tex="\lambda" />) and how
                much useful work survives protocol headers, packet loss, and SLO deadlines (Goodput).
              </p>
              <Callout kind="invariant" title="Service Time vs. Response Time">
                When a system is idle, Response Time equals Service Time (<MathFormula tex="R \approx S" />). Under load,
                queueing wait <MathFormula tex="W_q" /> dominates <MathFormula tex="R = W_q + S" />—which is why a{' '}
                <code>10 ms</code> handler can exhibit a <code>500 ms</code> user response time! Note also binary unit
                prefixes: <code>1 KiB = 1,024 B</code>, <code>1 MiB = 1,024 KiB</code>, and{' '}
                <code>1 GiB = 1,024 MiB</code> (whereas network speeds like <code>10 Gbps</code> use base-10{' '}
                <MathFormula tex="10^{10}" /> bits/sec).
              </Callout>
            </>
          ),
          terms: [
            'Latency (Response Time R = W_q + S)',
            'Throughput (λ)',
            'Bandwidth vs. Goodput',
            'Input/Output Operations Per Second (IOPS)',
          ],
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd ed.)',
              authors: 'Gregg, B.',
              venue: 'Addison-Wesley',
              year: 2020,
              note: 'Chapter 2: Methodologies & core metric definitions (IOPS, throughput, latency).',
            },
          ],
        },
        {
          id: 'latency-vs-throughput-decoupling',
          title: 'Why Latency ≠ 1 / Throughput: Concurrency & Batching Trade-Offs',
          subtitle:
            'Scaling Central Processing Unit (CPU) lanes and Remote Procedure Call (RPC) batching breaks the naive reciprocal rule',
          tag: 'Concept · Worked Mechanics',
          fragments: 2,
          takeaway:
            'Throughput scales with concurrency (λ ≤ N / S), whereas batching boosts throughput by amortizing overhead at the direct expense of queueing latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LatencyVsThroughputSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Horizontal Concurrency (<MathFormula tex="\lambda = N / S" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Adding 8 parallel Central Processing Unit (CPU) workers raises throughput from <code>100 RPS</code>{' '}
                      to <code>800 RPS</code>, yet each individual Remote Procedure Call (RPC) still takes{' '}
                      <code>10 ms</code>. You cannot shrink a <code>10 ms</code> serial RPC to <code>1.25 ms</code> just
                      by adding servers!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Pipelining &amp; Batching Paradox
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Group-commit logs (PostgreSQL, Kafka) deliberately delay early arrivals in a <code>25 ms</code>{' '}
                      batch window to amortize disk <code>fsync()</code> (flush-to-disk) cost—multiplying throughput 16×
                      while <em>increasing</em> per-item latency 4×.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Beginners frequently invert latency (<MathFormula tex="1 / 10\text{ ms} = 100\text{ RPS}" />) and assume
                that is the service’s throughput—or worse, assume adding replicas reduces single-request latency. Walk
                through the three panels in the diagram above to see why latency and throughput are independent levers:
              </p>
              <ul>
                <li>
                  <strong>Panel A (1 Serial Worker):</strong> Only when concurrency <MathFormula tex="N = 1" /> and queue
                  wait <MathFormula tex="W_q = 0" /> does <MathFormula tex="\lambda = 1 / S = 1 / 0.01\text{ s} = 100\text{ RPS}" />{' '}
                  hold.
                </li>
                <li>
                  <strong>Panel B (8 Parallel Workers):</strong> Upgrading a 1-lane road to an 8-lane highway multiplies
                  cars/hour (throughput <MathFormula tex="\lambda = 8 / 0.01 = 800\text{ RPS}" />) by 8×, yet a single
                  request driving through one lane still takes the exact same <code>10 ms</code>!
                </li>
                <li>
                  <strong>Panel C (Batching Trade-Off):</strong> Like a freight train waiting to fill 64 containers before
                  departing, delaying early requests by <code>25 ms</code> to flush one <code>15 ms</code> disk write
                  moves <MathFormula tex="64 / 0.04\text{ s} = 1{,}600\text{ RPS}" /> (16× throughput), while pushing latency up to{' '}
                  <code>40 ms</code> (4× slower!).
                </li>
              </ul>
            </>
          ),
          terms: ['Concurrency vs. Latency', 'Group-Commit Batching'],
        },
        {
          id: 'worked-iops-goodput-examples',
          title: 'Worked Capacity Math: IOPS × Block Size & Bandwidth vs. Goodput',
          subtitle:
            'Hand-traceable numerical examples converting storage IOPS to MB/s and wire Gbps to useful application Goodput',
          tag: 'Concept · Worked Numbers',
          fragments: 2,
          takeaway:
            'Storage bandwidth equals IOPS × Block Size (small random I/O saturates IOPS before GB/s), and packet loss or timeouts shrink Goodput far below wire Bandwidth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Worked Trace 1: IOPS vs. Storage Bandwidth
                    </div>
                    <MathFormula tex="\text{Bandwidth} = \text{IOPS} \times \text{Block Size}" display />
                    <div className="kv-list" style={{ fontSize: '0.79rem', marginTop: '0.4rem' }}>
                      <div>
                        <strong>Random 4 KiB Reads:</strong>{' '}
                        <MathFormula tex="100{,}000\text{ IOPS} \times 4\text{ KiB} = 400{,}000\text{ KiB/s} \approx 391\text{ MiB/s}" />{' '}
                        (controller IOPS-bound!).
                      </div>
                      <div>
                        <strong>Sequential 128 KiB Reads:</strong>{' '}
                        <MathFormula tex="25{,}000\text{ IOPS} \times 128\text{ KiB} = 3{,}200{,}000\text{ KiB/s} \approx 3.05\text{ GiB/s}" />{' '}
                        (4× fewer IOPS, yet 8× more data/sec!).
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Worked Trace 2: Bandwidth vs. Goodput
                    </div>
                    <MathFormula tex="\text{Goodput} = \text{Bandwidth} \times (1 - f_{\text{hdr}}) \times (1 - f_{\text{loss}}) \times f_{\text{SLO}}" display />
                    <div className="kv-list" style={{ fontSize: '0.79rem', marginTop: '0.4rem' }}>
                      <div>
                        <strong>Raw Wire Pipe:</strong> A <code>10 Gbps</code> link moves{' '}
                        <MathFormula tex="10^{10} / 8 = 1.25\text{ GB/s}" /> raw wire bits.
                      </div>
                      <div>
                        <strong>Header + 15% Loss + Timeout Tax:</strong> 66-byte Ethernet/IP/TCP headers on 1,500 B
                        frames (<MathFormula tex="4.4\%" />) plus 15% retransmissions and 12% expired requests leave only{' '}
                        <code>~0.88 GB/s</code> of useful application <strong>Goodput</strong>!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Why Goodput Collapses Before CPU or NIC Hits 100%">
                During a brownout, a database may still complete 5,000 queries/sec (high raw throughput), yet if 90% of
                those queries finish after the caller’s <code>200 ms</code> timeout, useful <strong>Goodput</strong> is
                only <code>500 RPS</code>—meaning 90% of your cluster is burning electricity on abandoned work.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep both worked equations in your pocket for architecture reviews. In <strong>Trace 1</strong>, notice
                why quoting “our SSD does 3 GB/s” is meaningless without block size: at <code>4 KiB</code> database page
                reads, a drive capped at <code>100,000 IOPS</code> delivers less than <code>400 MiB/s</code>, leaving 87%
                of its PCIe bus idle!
              </p>
              <p>
                In <strong>Trace 2</strong>, always convert bits to bytes (<MathFormula tex="\div 8" />) before
                estimating payload rates: a <code>10 Gbps</code> Network Interface Card (NIC) caps at{' '}
                <code>1.25 GB/s</code> raw, roughly <code>1.17 GB/s</code> after TCP/IP headers, and drops precipitously
                under packet loss or client-timeout retry storms because duplicate packets consume wire bandwidth while
                delivering zero new user progress.
              </p>
            </>
          ),
          terms: ['Input/Output Operations Per Second (IOPS)', 'Bandwidth vs. Goodput'],
        },
      ],
    },
    {
      id: 'distributions-and-latency-ladder',
      number: '1.1.2',
      title: 'Distribution Physics: Why Averages Lie & The Hardware Latency Ladder',
      depth: 'mechanism',
      summary:
        'Hand-traceable bimodal cache/GC distributions proving why arithmetic means and medians lie, order-statistic percentiles (p50–p99.9) with modern mergeable sketches, and the 7-order-of-magnitude hardware latency ladder.',
      prerequisites: ['Section 1.1.1 (Core Units)'],
      terms: [
        'Multimodal Latency Distribution',
        'Percentile (p50, p95, p99, p99.9)',
        'DDSketch & OpenTelemetry Exponential Histograms',
        'Hardware Latency Ladder',
      ],
      slides: [
        {
          id: 'why-averages-and-medians-lie',
          title: 'Why Averages & Medians Lie: 9 × 5 ms + 1 × 500 ms & Percentile Math',
          subtitle:
            'Hand-traceable bimodal cache/Garbage Collection (GC) examples deriving p50, p95, and p99 order statistics from first principles',
          tag: 'Mechanism · Statistical Physics',
          fragments: 2,
          takeaway:
            'Latency is multimodal (fast cache/RAM hits + slow disk/GC/lock misses); 9 requests at 5 ms + 1 at 500 ms yields a 54.5 ms average that matches zero requests, whereas p50/p95/p99 expose the exact tail shape.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BimodalDistributionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Worked 10-Request Proof (Why Mean = 54.5 ms Lies)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Take 9 fast cache hits at <code>5 ms</code> plus 1 <strong>Garbage Collection (GC)</strong> pause
                      at <code>500 ms</code>. The arithmetic mean is{' '}
                      <MathFormula tex="(9 \times 5 + 500) / 10 = 54.5\text{ ms}" />—describing <em>zero</em> actual
                      requests! Meanwhile, sorting gives <strong>median</strong> <MathFormula tex="p_{50} = 5\text{ ms}" />,
                      erasing the <code>500 ms</code> outage completely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Deriving p50, p95 &amp; p99 Order Statistics
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Sort <MathFormula tex="n" /> latencies <MathFormula tex="x_{(1)} \le \dots \le x_{(n)}" />. The{' '}
                      <MathFormula tex="q" />-th percentile is{' '}
                      <MathFormula tex="p_q = x_{(\lceil q \cdot n / 100 \rceil)}" />. For{' '}
                      <MathFormula tex="n = 100" /> (90 at <code>5 ms</code>, 8 at <code>15 ms</code>, 2 at{' '}
                      <code>500 ms</code>): <MathFormula tex="p_{50} = x_{(50)} = 5\text{ ms}" />,{' '}
                      <MathFormula tex="p_{95} = x_{(95)} = 15\text{ ms}" />, and{' '}
                      <MathFormula tex="p_{99} = x_{(99)} = 500\text{ ms}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In a classroom Gaussian bell curve, mean equals median and 99.7% of values sit within{' '}
                <MathFormula tex="\mu \pm 3\sigma" />. Production systems are <strong>right-skewed and multimodal</strong>{' '}
                because distinct hardware/software code paths (L1 cache hit vs. DRAM vs. disk vs. Garbage Collection pause
                where the runtime freezes threads to reclaim memory) differ by 10×–10,000×.
              </p>
              <p>
                Trace both diagrams above step by step: on the left, <strong>9 requests at 5 ms + 1 at 500 ms</strong>{' '}
                places the <code>54.5 ms</code> dashed mean line inside an empty valley—11× slower than the 90% fast
                path and 9× faster than the real user pain. On the right, scaling to 100 sorted samples shows why{' '}
                <strong>order-statistic percentiles</strong> (<MathFormula tex="p_{50}, p_{95}, p_{99}" />) are mandatory:
                if 2% of requests stall at <code>500 ms</code>, <MathFormula tex="p_{50} = 5\text{ ms}" /> and{' '}
                <MathFormula tex="p_{95} = 15\text{ ms}" /> still look healthy, and only{' '}
                <MathFormula tex="p_{99} = 500\text{ ms}" /> exposes the minority cliff.
              </p>
            </>
          ),
          terms: [
            'Multimodal Latency Distribution',
            'Percentile (p50, p95, p99, p99.9)',
          ],
        },
        {
          id: 'mergeable-quantile-sketches',
          title: '2024–2026 SOTA: Why You Can’t Average Percentiles & Mergeable Sketches',
          subtitle:
            'High Dynamic Range Histogram (HdrHistogram), Datadog Quantile Sketch (DDSketch), and OpenTelemetry (OTel) Exponential Histograms',
          tag: 'Mechanism · Fleet Telemetry',
          fragments: 2,
          takeaway:
            'Percentiles are non-additive across servers; production observability stacks merge logarithmic bucket counts (HdrHistogram, DDSketch, OTel Exponential Histograms) for ≤ 1% error at any scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Why Averaging Per-Host p99 Is Mathematically Invalid
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Suppose Pod A handles <code>9,900 RPS</code> with <code>p99 = 8 ms</code>, while Pod B handles{' '}
                  <code>100 RPS</code> during a Garbage Collection (GC) pause with <code>p99 = 500 ms</code>. Taking{' '}
                  <code>(8 + 500) / 2 = 254 ms</code> treats a 1%-traffic pod equally with a 99%-traffic pod (true fleet{' '}
                  <code>p99 ≈ 8 ms</code>!). Conversely, if Pod B carried 50% of traffic, true fleet <code>p99</code>{' '}
                  would be <code>500 ms</code>, not <code>254 ms</code>.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Logarithmic Bucket Idea
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Instead of storing millions of raw timestamps, map each latency <MathFormula tex="x" /> into
                      integer bucket <MathFormula tex="k = \lfloor \log_\gamma x \rfloor" /> (for example{' '}
                      <MathFormula tex="\gamma = 1.02" /> gives <MathFormula tex="\le 1\%" /> relative error). Every
                      host uses the exact same bucket boundaries!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. HdrHistogram, DDSketch &amp; OTel Exponential
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>HdrHistogram</strong> (Ch 2) uses bit-packed integer sub-buckets for microsecond load
                      tests; <strong>DDSketch</strong> and <strong>OpenTelemetry (OTel) Exponential Histograms</strong>{' '}
                      emit sparse bucket counts across 10,000 pods so central collectors simply sum matching buckets{' '}
                      <MathFormula tex="C_{\text{fleet}}[k] = \sum_i C_i[k]" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why logarithmic bucket sketches replaced older rank-based approximations like <code>T-Digest</code>{' '}
                in modern distributed monitoring: merging uneven <code>T-Digest</code> centroids across hosts with wildly
                different latencies can lose relative accuracy at <MathFormula tex="p_{99.9}" />.
              </p>
              <Callout kind="research" title="Why DDSketch & OTel Exponential Histograms Won Fleet Observability">
                <strong>DDSketch</strong> (Masson et al., VLDB 2019) and the{' '}
                <strong>OpenTelemetry Exponential Histogram</strong> data model guarantee uniform{' '}
                <em>relative error</em> (<MathFormula tex="\le \alpha" />, e.g., 1%) from 10 microseconds to 10 minutes.
                Because bucket addition is associative and commutative (<MathFormula tex="A + B = B + A" />), any
                Kubernetes cluster can slice and aggregate true <code>p99</code> by region, availability zone, or API
                route on the fly.
              </Callout>
            </>
          ),
          terms: ['DDSketch & OpenTelemetry Exponential Histograms', 'Non-Additivity of Quantiles'],
          references: [
            {
              label: 'DDSketch: A Fast and Fully-Mergeable Quantile Sketch with Relative-Error Guarantees',
              authors: 'Masson, C., Rim, J. E., & Lee, H. K.',
              venue: 'Proceedings of the VLDB Endowment (PVLDB), Vol. 12, No. 12',
              year: 2019,
            },
            {
              label: 'OpenTelemetry Metrics Data Model: Exponential Histogram',
              authors: 'OpenTelemetry Specification',
              venue: 'opentelemetry.io/docs/specs/otel/metrics/data-model/#exponentialhistogram',
              year: 2024,
            },
          ],
        },
        {
          id: 'hardware-latency-ladder',
          title: 'Back-of-the-Envelope Hardware Latency Ladder (1 ns → 70 ms)',
          subtitle:
            'Level-1 (L1) Cache, Dynamic Random-Access Memory (DRAM), Non-Volatile Memory Express (NVMe) Solid-State Drive (SSD), Availability Zone (AZ) Round-Trip Time (RTT), and Remote Direct Memory Access (RDMA)',
          tag: 'Mechanism · Silicon & Network Physics',
          fragments: 2,
          takeaway:
            'Crossing each memory/storage/network tier jumps latency by 10×–1,000×; a single uncached cross-AZ RPC costs ~1,000,000 L1 cache hits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Hardware Latency Ladder (Toggle Log₁₀ vs. Linear to Feel the 70,000,000× Span)"
                defaultScale="log"
                items={[
                  {
                    label: 'L1 Cache Hit (CPU Core)',
                    sublabel: 'Human scale: 1 second · ~3–4 clock cycles',
                    value: 1,
                    displayValue: '1 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'L2 Cache Hit',
                    sublabel: 'Human scale: ~5 seconds · core-private SRAM',
                    value: 5,
                    displayValue: '5 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'Main Memory (DRAM) Reference',
                    sublabel: 'Human scale: 100 seconds (1.7 min) · L3 miss',
                    value: 100,
                    displayValue: '100 ns',
                    tone: 'accent',
                  },
                  {
                    label: 'RDMA / Kernel-Bypass Fabric Read',
                    sublabel: 'Human scale: 33 minutes · 2024–2026 AI/storage NICs',
                    value: 2000,
                    displayValue: '2 µs (2,000 ns)',
                    tone: 'teal',
                  },
                  {
                    label: 'NVMe SSD Random 4 KiB Read',
                    sublabel: 'Human scale: ~14 hours · PCIe Gen4/Gen5 flash',
                    value: 50000,
                    displayValue: '50 µs (50,000 ns)',
                    tone: 'warn',
                  },
                  {
                    label: 'Cross-AZ Datacenter RTT',
                    sublabel: 'Human scale: 11.6 days · fiber + kernel TCP stack',
                    value: 1000000,
                    displayValue: '1 ms (1,000,000 ns)',
                    tone: 'warn',
                  },
                  {
                    label: 'Transcontinental RTT (US-East ↔ EU)',
                    sublabel: 'Human scale: 2.2 years · speed of light in fiber!',
                    value: 70000000,
                    displayValue: '70 ms (70M ns)',
                    tone: 'danger',
                  },
                ]}
                footnote="Switch to Linear scale above: every tier below Cross-AZ RTT collapses into 1 pixel next to a 70 ms speed-of-light hop."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Back-of-the-Envelope Design Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If your SLO budget is <code>20 ms</code>, you can afford <strong>zero</strong> transcontinental
                      hops (<code>70 ms</code>), at most a handful of sequential cross-Availability Zone (AZ) Round-Trip
                      Times (RTTs, <code>1 ms</code> each), or ~400 sequential NVMe reads (<code>50 µs</code>)—making
                      in-memory caching and co-location mandatory.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2024–2026 SOTA: Closing the Microsecond Gap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Traditional <code>1 ms</code> kernel TCP + <code>50 µs</code> Solid-State Drive (SSD) stacks leave
                      a 1,000× chasm above Dynamic Random-Access Memory (DRAM). Modern fleets deploy{' '}
                      <strong>Remote Direct Memory Access (RDMA)</strong> (NIC-to-NIC direct RAM reads bypassing the OS
                      kernel), <code>io_uring</code> NVMe polling, and Peripheral Component Interconnect Express (PCIe)
                      Gen5 SSDs (<code>~15–25 µs</code>) to shrink rack-local RPCs down to single-digit microseconds.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff engineers carry Jeff Dean’s latency numbers in muscle memory because they settle architectural
                debates in 10 seconds before writing a line of code:
              </p>
              <ul>
                <li>
                  <strong>Speed-of-light floor:</strong> Refractive index of glass fiber is{' '}
                  <MathFormula tex="n \approx 1.47" />, so light travels at{' '}
                  <MathFormula tex="c / 1.47 \approx 204\text{ km/ms}" />. A <code>6,000 km</code> transcontinental
                  round trip (<MathFormula tex="12,000\text{ km}" /> total) has a hard physics floor of{' '}
                  <MathFormula tex="\approx 59\text{ ms}" /> before switches or serialization!
                </li>
                <li>
                  <strong>Human-scale intuition:</strong> Scaling <code>1 ns</code> = <code>1 second</code> turns a{' '}
                  <code>100 ns</code> DRAM miss into a 1.7-minute coffee break, a <code>50 µs</code> NVMe read into 14
                  hours, and a <code>70 ms</code> WAN round trip into <strong>2.2 years</strong>. Toggle the chart above
                  between <code>Log₁₀</code> and <code>Linear</code> to feel that 70-million-fold span visually.
                </li>
              </ul>
            </>
          ),
          terms: ['Hardware Latency Ladder', 'Speed-of-Light Fiber Floor'],
          references: [
            {
              label: 'Numbers Everyone Should Know (Latency Comparison)',
              authors: 'Dean, J., & Norvig, P.',
              venue: 'Google Systems Engineering / Stanford CS295',
              year: 2012,
            },
          ],
        },
      ],
    },
    {
      id: 'fanout-amplification-and-pitfalls',
      number: '1.1.3',
      title: 'Fan-Out Tail Amplification & Fleet Percentile Pitfalls',
      depth: 'internals',
      summary:
        'Deriving the N-way parallel fan-out tail probability 1 - (1 - p)^N, Jeff Dean & Barroso’s hedged-request mitigation, why averaging per-host percentiles fails, and diagnostic checks.',
      prerequisites: ['Section 1.1.2 (Distribution Physics & Latency Ladder)'],
      terms: [
        'Fan-Out Tail Amplification',
        'Hedged Requests',
        'Coordinated Omission (CO)',
        'Non-Additivity of Quantiles',
      ],
      slides: [
        {
          id: 'fanout-tail-amplification-derivation',
          title: 'Fan-Out Tail Amplification: Why N = 100 Shards Turns p99 Into p37',
          subtitle:
            'Derivation of P(parent slow) = 1 - (1 - p)^N and Service Level Agreement (SLA) / Hedged Request mitigations',
          tag: 'Internals · Formal Bound',
          fragments: 0,
          takeaway:
            'In an N-way scatter-gather fan-out, a 1% per-leaf tail (p99) stalls 39.5% of requests at N = 50 and 63.4% at N = 100.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving Scatter-Gather Fan-Out Tail Probability"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Per-Shard Tail Event Probability',
                    tex: 'P(\\text{shard}_i > T_{\\text{budget}}) = p \\quad (\\text{e.g., } p = 0.01 \\text{ at } p_{99})',
                    note: 'Assume each leaf service independently exceeds the Service Level Agreement (SLA) latency budget with probability p = 0.01.',
                  },
                  {
                    label: 'All N Independent Shards Finish Fast',
                    tex: 'P(\\text{all } N \\text{ shards} \\le T_{\\text{budget}}) = (1 - p)^N',
                    note: 'A scatter-gather coordinator must wait for the slowest (maximum) of N parallel responses before rendering the page.',
                  },
                  {
                    label: 'Complement: At Least One Shard Hits the Tail',
                    tex: 'P(\\max_i L_i > T_{\\text{budget}}) = 1 - (1 - p)^N',
                    note: 'Evaluates to 1 - 0.99^{10} = 9.6% (N=10), 1 - 0.99^{50} = 39.5% (N=50), and 1 - 0.99^{100} = 63.4% (N=100)!',
                  },
                  {
                    label: 'Required Leaf Percentile to Keep Parent at p99',
                    tex: '1 - (1 - p_{\\text{leaf}})^N \\le 0.01 \\implies p_{\\text{leaf}} \\approx \\frac{0.01}{N} \\quad (p_{99.99} \\text{ at } N=100)',
                    note: 'To keep overall user-facing latency at p99 across N = 100 shards, every leaf must hold p99.99!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Mitigation 1: Hedged Requests (Dean &amp; Barroso)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Wait up to the shard’s <code>p95</code> (e.g., <code>8 ms</code>); if no reply arrives, fire a
                    duplicate read to another replica and take whichever finishes first—adding &le; 5% extra traffic
                    while slashing <code>p99.9</code> by 10×!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Mitigation 2: Tied Requests &amp; Canary Cancellation
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Tag hedged replicas with each other’s IDs so the winner immediately cancels the queued duplicate on
                    the peer server, preventing retry storms during partial brownouts.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Sequential fan-out adds latencies (<MathFormula tex="\sum_{i=1}^N L_i" />), whereas parallel scatter-gather
                takes the <strong>maximum</strong> (<MathFormula tex="\max_{i=1}^N L_i" />). Even when average leaf
                latency is tiny, the maximum of 100 independent draws almost always lands in the tail!
              </p>
              <Callout kind="pitfall" title="When Hedged Requests Backfire">
                Never enable unbounded hedging when a cluster is already CPU-saturated or failing due to a poisoned
                query! Pair hedging with a <strong>token-bucket retry budget</strong> (e.g., max 5–10% extra load) so
                hedging helps isolated slow replicas without amplifying a fleet-wide overload.
              </Callout>
            </>
          ),
          terms: ['Fan-Out Tail Amplification', 'Hedged Requests'],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J., & Barroso, L. A.',
              venue: 'Communications of the ACM, Vol. 56, No. 2',
              year: 2013,
            },
          ],
        },
        {
          id: 'fleet-percentile-aggregation-and-co',
          title: 'Staff Pitfalls: Averaging Percentiles & Coordinated Omission (CO)',
          subtitle:
            'Why mean(host_p99) is mathematically broken and why Hypertext Transfer Protocol (HTTP) closed-loop benchmarks hide stalls',
          tag: 'Internals · Production Telemetry',
          fragments: 2,
          takeaway:
            'Never average percentiles across hosts or time windows (merge histogram buckets instead), and measure tail latency with open-loop pacing so stalls do not skip scheduled arrivals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Why Averaging Host p99 Fails vs. Merging Log-Bucket Sketches"
                filename="fleet_quantiles.py"
                language="python"
                code={AGGREGATION_CODE}
                steps={[
                  {
                    title: 'The Fleet Averaging Trap',
                    lines: [4, 5],
                    tag: 'Anti-Pattern',
                    explanation:
                      'Suppose Node 1 and Node 2 serve 10,000 RPS at p99 = 12–14 ms, while Node 3 receives 100 RPS during a GC pause at p99 = 340 ms. Averaging host p99s reports 122 ms—wrong both if Node 3 had 1% of traffic (true fleet p99 ≈ 14 ms) AND if Node 3 took 50% of traffic (true fleet p99 ≈ 340 ms)!',
                  },
                  {
                    title: 'Logarithmic Bucket Indexing',
                    lines: [9, 14],
                    tag: 'DDSketch / OTel',
                    explanation:
                      'Map each request latency x into integer bucket floor(log_γ(x)). Adjacent buckets differ by a fixed 2% ratio (γ = 1.02), giving uniform ≤ 1% relative accuracy from 10 µs to 10 minutes.',
                  },
                  {
                    title: 'Lossless Associative Fleet Merge',
                    lines: [16, 23],
                    tag: 'Mergeable',
                    explanation:
                      'Because every host uses the exact same γ-bucket grid, summing bucket counts across 1,000 hosts produces the true fleet empirical cumulative distribution—then scanning cumulative counts yields exact fleet p99 and p99.9.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Coordinated Omission (CO) in Benchmarks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A closed-loop load generator (<code>wrk</code>, naive thread loop) waits for reply{' '}
                      <MathFormula tex="k" /> before sending request <MathFormula tex="k+1" />. A <code>1,000 ms</code>{' '}
                      server freeze records only <strong>1 slow sample</strong> instead of the{' '}
                      <strong>1,000 Hypertext Transfer Protocol (HTTP) arrivals</strong> that would have queued up in
                      real open-loop traffic (<code>wrk2</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Non-Additive Quantile Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Count-sums and raw totals are associative/additive; percentiles, ratios, and standard deviations
                      are <strong>non-additive</strong>. Always store raw histogram counts or DDSketch/HdrHistogram
                      structures in time-series databases before computing cross-pod or cross-hour quantiles.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This code walkthrough compares the two paths side by side. In lines 4–5, averaging three host{' '}
                <code>p99</code> values produces <code>122.0 ms</code>—a phantom number that matches neither the 99%-load
                healthy nodes (<code>12–14 ms</code>) nor the struggling node (<code>340 ms</code>). In lines 9–23,
                binning every observation into fixed logarithmic buckets (<MathFormula tex="\gamma = 1.02" />) lets you
                add bucket counts across any number of servers before scanning up to <code>0.99 * total</code>.
              </p>
              <p>
                In the bottom right-hand card, Gil Tene coined <strong>Coordinated Omission (CO)</strong> to explain why
                load tests often report <code>p99 = 12 ms</code> right before a service collapses at{' '}
                <code>p99 = 2,500 ms</code> in production: when a closed-loop client politely waits during a server
                stall, the measurement harness omits the queueing wait of all the requests that <em>should</em> have
                arrived on schedule (covered deeply in Chapter 2).
              </p>
            </>
          ),
          terms: ['Coordinated Omission (CO)', 'Non-Additivity of Quantiles'],
          references: [
            {
              label: 'How NOT to Measure Latency (Coordinated Omission & HdrHistogram)',
              authors: 'Tene, G.',
              venue: 'Strange Loop / QCon',
              year: 2015,
            },
          ],
        },
        {
          id: 'check-bimodal-fanout',
          title: 'Diagnostic Check: Multimodal Percentiles & Fan-Out Amplification',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1',
          fragments: 0,
          takeaway:
            'Fan-out amplification compounds per-shard tail probabilities multiplicatively: 1 - (1 - p)^N turns tiny per-leaf tails into frequent parent SLA misses.',
          visual: (
            <CheckQuestion
              scenario="An e-commerce API gateway fans out in parallel to N = 50 stateless product microservices to render a single page. Each microservice meets its 20 ms latency target 99% of the time (p99 = 20 ms, meaning p = 0.01 chance of exceeding 20 ms independently)."
              prompt="Approximately what percentage of rendered pages will exceed the 20 ms target due to at least one slow microservice?"
              options={[
                {
                  id: 'a',
                  label: '1.0% — because parallel calls run concurrently, the parent inherits the same p99 = 1% rate',
                  detail: 'Parallel execution hides individual delays so fleet p99 matches leaf p99.',
                },
                {
                  id: 'b',
                  label: '~39.5% — because P(at least one > 20 ms) = 1 - (1 - 0.01)^50 ≈ 0.395',
                  detail: 'All 50 shards must finish within 20 ms; (0.99)^50 ≈ 0.605 leaves 39.5% slow.',
                },
                {
                  id: 'c',
                  label: '50.0% — because expected tail count is 50 × 0.01 = 0.50 directly as a probability',
                  detail: 'Independent tail events sum linearly without overlap up to 100%.',
                },
                {
                  id: 'd',
                  label: '0.02% — because dividing 1% across 50 parallel workers reduces variance by √50',
                  detail: 'Central Limit Theorem averages out independent leaf stalls in parallel.',
                },
              ]}
              correctId="b"
              explanation="For a scatter-gather parent to finish within 20 ms, ALL 50 independent shards must finish within 20 ms: (1 - 0.01)^50 = 0.99^50 ≈ 0.605. Therefore 1 - 0.605 = 39.5% of user page loads experience > 20 ms! Parallel fan-out takes the maximum of N draws, NOT the average (unlike Option D), and probabilities compound via 1 - (1 - p)^N rather than remaining flat (Option A) or summing linearly (Option C)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the math:</strong> A scatter-gather parent waits for the <em>slowest</em> of its{' '}
                <code>50</code> parallel downstream calls. Each leaf succeeds within <code>20 ms</code> with probability{' '}
                <MathFormula tex="1 - 0.01 = 0.99" />, so ALL <code>50</code> finish within <code>20 ms</code> with
                probability <MathFormula tex="0.99^{50} \approx 0.605" />—meaning{' '}
                <MathFormula tex="1 - 0.605 = 39.5\%" /> of pages miss the budget!
              </p>
              <p>
                Remember the quick Taylor approximation when <MathFormula tex="N \cdot p" /> is small:{' '}
                <MathFormula tex="1 - (1 - p)^N \approx N p" />, which matches <MathFormula tex="1\%" /> at{' '}
                <MathFormula tex="N=1" />, bends to <MathFormula tex="39.5\%" /> (below <MathFormula tex="50\%" />) at{' '}
                <MathFormula tex="N=50" />, and reaches <MathFormula tex="63.4\%" /> at <MathFormula tex="N=100" />.
                Options A, C, and D fail because parallel calls take the <em>maximum</em>, not the same rate, linear
                sum, or variance-reduced average.
              </p>
            </>
          ),
        },
        {
          id: 'check-goodput-and-percentiles',
          title: 'Diagnostic Check: Goodput vs. Bandwidth & Non-Additive Quantiles',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Topic 1.1 Synthesis',
          fragments: 0,
          takeaway:
            'Always separate raw wire capacity from useful SLO-compliant Goodput, and merge raw histogram/sketch distributions instead of averaging per-host quantiles.',
          visual: (
            <CheckQuestion
              scenario="A 4-node storage proxy fleet reports 10 Gbps wire throughput per node. Two nodes serve 9,000 RPS each with p99 = 8 ms; the other two nodes serve 1,000 RPS each with p99 = 240 ms while suffering 20% TCP retransmissions and client timeouts past 100 ms."
              prompt="Which telemetry diagnosis is mathematically sound for reporting fleet latency and effective capacity?"
              options={[
                {
                  id: 'a',
                  label: 'Average the four p99 metrics ((8 + 8 + 240 + 240) / 4 = 124 ms) and report 40 Gbps Goodput',
                  detail: 'Simple arithmetic mean weights all nodes equally and wire throughput equals Goodput.',
                },
                {
                  id: 'b',
                  label: 'Use the fleet median (p50) to ignore the two noisy nodes and measure raw NIC bytes/sec',
                  detail: 'Median filters out outliers so capacity planning stays stable.',
                },
                {
                  id: 'c',
                  label: 'Wait for closed-loop retries to drain and multiply per-node IOPS by block size for Goodput',
                  detail: 'Closed-loop retries reflect true open-loop arrival traffic under stalls.',
                },
                {
                  id: 'd',
                  label: 'Merge per-node DDSketch/HdrHistogram buckets for true fleet quantiles, and subtract retries/timeouts for Goodput',
                  detail: 'Bucket sums weight traffic volume accurately (0.1% fleet tail hits p99.9, not a fake 124 ms!) and Goodput excludes wasted work.',
                },
              ]}
              correctId="d"
              explanation="Percentiles are non-additive: you cannot average host p99 values (Option A fails because two nodes carry 90% of traffic while two carry 10%—only merging histogram/DDSketch buckets computes the exact empirical fleet quantile). Meanwhile, Goodput measures useful application payload delivered without timeouts or TCP retransmissions—so 20% retransmissions and >100 ms expired replies reduce Goodput far below the 40 Gbps raw wire Bandwidth."
            />
          ),
          notes: (
            <>
              <p>
                Notice the exact traffic-weighted arithmetic in the scenario: total cluster traffic is{' '}
                <MathFormula tex="2 \times 9{,}000 + 2 \times 1{,}000 = 20{,}000\text{ RPS}" />, and the two degraded
                nodes account for <MathFormula tex="2{,}000\text{ RPS}" /> (<MathFormula tex="10\%" /> of total traffic).
                Because <MathFormula tex="1\%" /> of those <MathFormula tex="2{,}000" /> requests (just{' '}
                <MathFormula tex="20" /> requests/s = <MathFormula tex="0.1\%" /> of fleet traffic!) exceed{' '}
                <code>240 ms</code>, true fleet <code>p99</code> comes from merging the 4 bucket histograms—not from
                the invalid average <code>(8+8+240+240)/4 = 124 ms</code>!
              </p>
              <p>
                Similarly, <strong>Goodput</strong> counts only useful application payload delivered inside SLO, so 20%
                TCP retransmissions and timed-out requests past <code>100 ms</code> must be subtracted from the raw{' '}
                <code>40 Gbps</code> NIC bandwidth.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
