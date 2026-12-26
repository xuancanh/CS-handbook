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
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bimodal latency distribution of 100 requests: 98 fast cache hits at 1 ms and 2 slow cache misses at 450 ms, showing median 1 ms, arithmetic mean 9.98 ms, and P99 at 450 ms"
    >
      {/* Left: Multimodal Histogram */}
      <rect x="14" y="10" width="440" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        100-Request Multimodal Sample (98 Hits @ 1 ms + 2 Misses @ 450 ms)
      </text>
      <text x="28" y="48" fontSize="9.3" fill="var(--text-muted)">
        Real systems combine fast cache/RAM paths with slow disk, lock, or Garbage Collection (GC) paths
      </text>

      <line x1="42" y1="150" x2="432" y2="150" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Mode 1: 98 requests at 1 ms */}
      <rect x="58" y="64" width="64" height="86" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="90" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        98 reqs
      </text>
      <text x="90" y="166" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        1 ms (Hit)
      </text>

      {/* Gap label */}
      <text x="240" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        … empty valley (mean 9.98 ms lives here!) …
      </text>

      {/* Mode 2: 2 requests at 450 ms */}
      <rect x="358" y="128" width="54" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="385" y="120" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2 reqs
      </text>
      <text x="385" y="166" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        450 ms (Miss)
      </text>

      {/* Mean line */}
      <line x1="168" y1="62" x2="168" y2="150" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="168" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Mean = 9.98 ms (0 requests actually took ~10 ms!)
      </text>

      {/* Right: Quantile Summary Card */}
      <rect x="468" y="10" width="338" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="484" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Same Data, Four Different Stories
      </text>

      {[
        { k: 'Median (p50)', v: '1.0 ms', note: 'Hides the 2% miss mode completely', tone: 'ok', y: 46 },
        { k: 'Mean (x̄)', v: '9.98 ms', note: 'Misleading average in the empty valley', tone: 'warn', y: 82 },
        { k: 'p95', v: '1.0 ms', note: '98% hit rate -> p95 still misses the cliff', tone: 'accent', y: 118 },
        { k: 'p99 / p99.9', v: '450.0 ms', note: 'Exposes the 2% miss / GC stall mode!', tone: 'danger', y: 154 },
      ].map((row) => (
        <g key={row.k}>
          <rect
            x="482"
            y={row.y}
            width="310"
            height="30"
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
          <text x="492" y={row.y + 14} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.k}: {row.v}
          </text>
          <text x="492" y={row.y + 25} fontSize="8.6" fill="var(--text-secondary)">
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
            'Exact units for Requests Per Second (RPS), Input/Output Operations Per Second (IOPS), Transmission Control Protocol (TCP) Bandwidth, and useful Goodput',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Latency is time per operation (W_q + S); Throughput is operations per second; Bandwidth is raw wire capacity; Goodput is useful payload completed within the Service Level Objective (SLO).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Time &amp; Rate Metrics (Requests)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.4rem' }}>
                    <div>
                      <strong>Latency / Response Time (<MathFormula tex="R = W_q + S" />):</strong> Wall-clock duration
                      from request arrival to completion (<code className="mono">ns</code>, <code className="mono">µs</code>,{' '}
                      <code className="mono">ms</code>) — sums <em>Queueing Wait</em> (<MathFormula tex="W_q" />) plus{' '}
                      <em>Service Time</em> (<MathFormula tex="S" />).
                    </div>
                    <div>
                      <strong>Throughput (<MathFormula tex="\lambda" /> or <MathFormula tex="X" />):</strong> Completed
                      operations per unit time — measured in <strong>Requests Per Second (RPS)</strong>, transactions/sec,
                      or <strong>Input/Output Operations Per Second (IOPS)</strong> for block storage.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Capacity &amp; Useful Work (Bytes/sec)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.4rem' }}>
                    <div>
                      <strong>Bandwidth (Link/Bus Capacity):</strong> Raw bits or bytes per second transferred across a
                      physical link or memory bus (<code className="mono">Gbps</code>, <code className="mono">GB/s</code>),
                      including Transmission Control Protocol (TCP) / framing headers and retries.
                    </div>
                    <div>
                      <strong>Goodput (Useful Application Payload):</strong> Application-level bytes or requests/sec
                      delivered <em>excluding</em> protocol headers, duplicate retransmissions, and expired work past the{' '}
                      <strong>Service Level Objective (SLO)</strong>.
                    </div>
                  </div>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Worked Example: IOPS vs. Storage Bandwidth
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\text{Bandwidth} = \text{IOPS} \times \text{Block Size}" />. A disk doing{' '}
                      <code>100,000 IOPS</code> of <code>4 KiB</code> random reads transfers{' '}
                      <code>400 MiB/s</code>; switching to <code>128 KiB</code> sequential reads at only{' '}
                      <code>25,000 IOPS</code> saturates <code>3.2 GiB/s</code>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Worked Example: Bandwidth vs. Goodput
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <code>10 Gbps</code> link carries <code>1.25 GB/s</code> raw bits. Under 15% packet loss,
                      TCP retransmissions + 66-byte headers burn wire bandwidth while useful application{' '}
                      <strong>Goodput</strong> collapses below <code>0.85 GB/s</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every performance postmortem starts by separating <strong>how long one item takes</strong> (Latency) from{' '}
                <strong>how many items finish per second</strong> (Throughput) and <strong>how wide the pipe is</strong>{' '}
                (Bandwidth).
              </p>
              <Callout kind="invariant" title="Service Time vs. Response Time">
                When a system is idle, Response Time equals Service Time (<MathFormula tex="R \approx S" />). Under load,
                queueing wait <MathFormula tex="W_q" /> dominates <MathFormula tex="R = W_q + S" />—which is why a{' '}
                <code>2 ms</code> handler can exhibit a <code>200 ms</code> response time!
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
                      batch window to amortize <code>fsync()</code> cost—multiplying throughput 16× while{' '}
                      <em>increasing</em> per-item latency 4×.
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
                that is the service’s throughput—or worse, assume adding replicas reduces single-request latency.
              </p>
              <ul>
                <li>
                  <strong>Think of a highway vs. a sports car:</strong> Upgrading a 1-lane road to an 8-lane highway
                  multiplies cars/hour (throughput) by 8×, but a single car driving at 100 km/h still takes the exact
                  same time (latency) to cross the city.
                </li>
                <li>
                  <strong>Think of a freight train (batching):</strong> Waiting for 100 containers before departing moves
                  far more cargo/day, at the cost of extra wait latency for the first container loaded.
                </li>
              </ul>
            </>
          ),
          terms: ['Concurrency vs. Latency', 'Group-Commit Batching'],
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
          title: 'Why Averages & Medians Lie: Multimodal Cache Hits vs. Slow Tails',
          subtitle:
            'Garbage Collection (GC) pauses, OpenTelemetry (OTel) histograms, and why real systems are never Gaussian bell curves',
          tag: 'Mechanism · Statistical Physics',
          fragments: 2,
          takeaway:
            'Latency is multimodal (fast cache/RAM hits + slow disk/GC/lock misses); only high percentiles (p95/p99/p99.9) capture the minority mode that dominates user pain.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BimodalDistributionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Formal Order Statistics (<MathFormula tex="p_q" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Sort <MathFormula tex="n" /> latencies <MathFormula tex="x_{(1)} \le \dots \le x_{(n)}" />. The{' '}
                      <MathFormula tex="q" />-th percentile <MathFormula tex="p_q" /> is the smallest value{' '}
                      <MathFormula tex="x_{(\lceil q \cdot n / 100 \rceil)}" /> exceeding <MathFormula tex="q\%" /> of
                      samples. In a 100-request sample, <strong>2 slow 450 ms requests</strong> leave{' '}
                      <code>p50 = 1 ms</code> and <code>p95 = 1 ms</code> untouched—yet strike{' '}
                      <strong>p99 = 450 ms</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2024–2026 SOTA: Mergeable Relative-Error Sketches
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Production fleets avoid sorting billions of raw timestamps via{' '}
                      <strong>HdrHistogram</strong> (exact bit-packed sub-buckets) and{' '}
                      <strong>DDSketch / OpenTelemetry (OTel) Exponential Histograms</strong>—whose logarithmic bucket
                      bounds guarantee <MathFormula tex="\le 1\%" /> relative error and lossless{' '}
                      <code>O(B)</code> cluster merging.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In a Gaussian normal distribution, mean equals median and 99.7% of samples fall within{' '}
                <MathFormula tex="\mu \pm 3\sigma" />. Production latency violates every Gaussian assumption: it is{' '}
                <strong>right-skewed, heavy-tailed, and multimodal</strong> because distinct code paths (L1 hit, DRAM
                miss, NVMe read, lock wait, GC stop-the-world pause) have latencies separated by 10×–10,000×.
              </p>
              <Callout kind="research" title="Why DDSketch & OTel Exponential Histograms Won Fleet Observability">
                Unlike T-Digest (whose accuracy degrades at extreme tails under uneven merging),{' '}
                <strong>DDSketch</strong> (Masson et al., VLDB 2019) and the{' '}
                <strong>OpenTelemetry Exponential Histogram</strong> data model map each measurement{' '}
                <MathFormula tex="x" /> to bucket index{' '}
                <MathFormula tex="\lfloor \log_\gamma x \rfloor" />. Every node emits identical bucket boundaries, so a
                central collector simply sums bucket counts across 10,000 pods to compute exact fleet{' '}
                <code>p99.9</code>.
              </Callout>
            </>
          ),
          terms: [
            'Multimodal Latency Distribution',
            'Percentile (p50, p95, p99, p99.9)',
            'DDSketch & OpenTelemetry Exponential Histograms',
          ],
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
                      Traditional <code>1 ms</code> kernel TCP + <code>50 µs</code> SSD stacks leave a 1,000× chasm
                      above DRAM. Modern fleets deploy <strong>Remote Direct Memory Access (RDMA)</strong>,{' '}
                      <code>io_uring</code> NVMe polling, and PCIe Gen5 SSDs (<code>~15–25 µs</code>) to shrink
                      rack-local RPCs down to single-digit microseconds.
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
                  <strong>Human-scale intuition:</strong> Scaling <code>1 ns</code> = <code>1 second</code> turns a
                  <code>100 ns</code> DRAM miss into a 1.7-minute coffee break, a <code>50 µs</code> NVMe read into 14
                  hours, and a <code>70 ms</code> WAN round trip into <strong>2.2 years</strong>.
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
                Gil Tene coined <strong>Coordinated Omission</strong> to explain why load tests often report{' '}
                <code>p99 = 12 ms</code> right before a service collapses at <code>p99 = 2,500 ms</code> in production:
                when the client politely pauses during a server stall, the measurement harness omits the queueing wait
                of all the requests that <em>should</em> have arrived on schedule.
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
            <p>
              Remember the quick Taylor approximation when <MathFormula tex="N \cdot p" /> is small:{' '}
              <MathFormula tex="1 - (1 - p)^N \approx N p" />, which stays accurate around <MathFormula tex="1\%" />{' '}
              for <MathFormula tex="N=1" />, diverges noticeably by <MathFormula tex="N=50" /> (<MathFormula tex="39.5\%" />{' '}
              vs. <MathFormula tex="50\%" />), and approaches <MathFormula tex="63.4\%" /> at <MathFormula tex="N=100" />.
            </p>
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
            <p>
              Notice the exact arithmetic in the scenario: total traffic is <MathFormula tex="20,000\text{ RPS}" />, and
              the two degraded nodes account for <MathFormula tex="2,000\text{ RPS}" /> (<MathFormula tex="10\%" /> of
              traffic). Because <MathFormula tex="1\%" /> of those <MathFormula tex="2,000" /> requests (just{' '}
              <MathFormula tex="20" /> requests/s = <MathFormula tex="0.1\%" /> of fleet traffic!) exceed{' '}
              <code>240 ms</code>, fleet <code>p99</code> is driven by the merged bucket counts—not{' '}
              <code>(8+8+240+240)/4 = 124 ms</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
