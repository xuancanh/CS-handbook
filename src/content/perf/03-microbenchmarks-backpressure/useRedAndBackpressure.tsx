import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { BenchmarkAndBackpressureLab } from './labs/BenchmarkAndBackpressureLab';

function UseVsRedArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Service boundary RED metrics (Rate, Errors, Duration) paired with node hardware/OS resource USE metrics (Utilization, Saturation, Errors)"
    >
      <defs>
        <marker id="ur-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: RED Method (Service Boundary) */}
      <rect x="14" y="10" width="376" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. RED Method (Request / Service Boundary)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Tom Wilkie — Measures what callers &amp; users experience
      </text>

      {[
        { k: 'R — Rate', d: 'Requests Per Second (RPS) arriving at endpoint', y: 62, tone: 'accent' },
        { k: 'E — Errors', d: 'Failed requests/sec (HTTP 5xx, RPC timeouts)', y: 105, tone: 'danger' },
        { k: 'D — Duration', d: 'Histogram of response time (P50, P99, P99.9)', y: 148, tone: 'ok' },
      ].map((row) => (
        <g key={row.k}>
          <rect
            x="28"
            y={row.y}
            width="348"
            height="36"
            rx="6"
            fill={row.tone === 'danger' ? 'var(--danger-soft)' : row.tone === 'ok' ? 'var(--ok-soft)' : 'var(--accent-soft)'}
            stroke={row.tone === 'danger' ? 'var(--danger)' : row.tone === 'ok' ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="1.2"
          />
          <text x="40" y={row.y + 15} fontSize="10" fontWeight="700" fill="var(--text)">
            {row.k}
          </text>
          <text x="40" y={row.y + 29} fontSize="9" fill="var(--text-secondary)">
            {row.d}
          </text>
        </g>
      ))}

      {/* Arrow Connecting RED -> USE */}
      <line x1="392" y1="103" x2="424" y2="103" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ur-arr)" />

      {/* Right: USE Method (Resources) */}
      <rect x="430" y="10" width="376" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="446" y="33" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. USE Method (Every Hardware &amp; OS Resource)
      </text>
      <text x="446" y="49" fontSize="9.6" fill="var(--text-muted)">
        Brendan Gregg — Pinpoints CPU, Memory, I/O, NIC, Lock bottlenecks
      </text>

      {[
        { k: 'U — Utilization', d: '% time busy or % capacity consumed (e.g., 75% CPU)', y: 62, tone: 'teal' },
        { k: 'S — Saturation', d: 'Queued work unable to run (runq len, disk/NIC backlog)', y: 105, tone: 'warn' },
        { k: 'E — Errors', d: 'Hardware/OS fault counters (ECC, TCP drops, OOM)', y: 148, tone: 'danger' },
      ].map((row) => (
        <g key={row.k}>
          <rect
            x="444"
            y={row.y}
            width="348"
            height="36"
            rx="6"
            fill={row.tone === 'warn' ? 'var(--warn-soft)' : row.tone === 'danger' ? 'var(--danger-soft)' : 'var(--teal-soft)'}
            stroke={row.tone === 'warn' ? 'var(--warn)' : row.tone === 'danger' ? 'var(--danger)' : 'var(--teal)'}
            strokeWidth="1.2"
          />
          <text x="456" y={row.y + 15} fontSize="10" fontWeight="700" fill="var(--text)">
            {row.k}
          </text>
          <text x="456" y={row.y + 29} fontSize="9" fill="var(--text-secondary)">
            {row.d}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const useRedAndBackpressureTopic: Topic = {
  id: 'use-red-and-backpressure',
  number: '6.2',
  title: 'USE/RED Diagnostics & Little’s Law Backpressure',
  summary:
    'Pairing Utilization, Saturation, and Errors (USE) resource checklists with Rate, Errors, and Duration (RED) service metrics—then applying Little’s Law (L = λ·W) to replace unbounded queues and timeouts with bounded concurrency backpressure.',
  status: 'ready',
  sections: [
    {
      id: 'use-and-red-diagnostics',
      number: '6.2.1',
      title: 'Structured Triage: The USE Method vs. The RED Method',
      depth: 'concept',
      summary:
        'Why Utilization alone misses tail-latency cliffs until Saturation spikes, and how RED symptoms map directly onto USE resource checklists.',
      prerequisites: ['Topic 6.1 (Microbenchmark Rigor & Mechanical Sympathy)'],
      terms: [
        'USE Method (Utilization, Saturation, Errors)',
        'RED Method (Rate, Errors, Duration)',
        'Saturation Knee',
        'Service Level Objective (SLO)',
      ],
      slides: [
        {
          id: 'use-vs-red-diagnostics',
          title: 'Resource Triage (USE) vs. Service Triage (RED)',
          subtitle:
            'Combining Rate, Errors, and Duration (RED) for Hypertext Transfer Protocol / Remote Procedure Call (HTTP/RPC) services with Utilization, Saturation, and Errors (USE) for Operating System (OS) resources',
          tag: 'Concept · Observability Methodologies',
          fragments: 2,
          takeaway:
            'RED identifies which service endpoint is hurting users; USE identifies which Central Processing Unit (CPU), memory, Input/Output (I/O), Network Interface Card (NIC), or lock queue is saturated.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <UseVsRedArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Start Top-Down with RED (Symptoms)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every microservice exposes <strong>Rate</strong> (Requests Per Second, RPS), <strong>Errors</strong>{' '}
                      (HTTP 5xx), and <strong>Duration</strong> (histogram Service Level Indicator, SLI). RED tells you{' '}
                      <em>which</em> endpoint missed its SLO—never average durations!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Drill Down with USE (Root Cause)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Walk every resource (CPU, DRAM, NVMe, NIC, thread pool, mutex): check{' '}
                      <strong>Utilization</strong>, <strong>Saturation</strong> (queue depth / run-queue wait), and{' '}
                      <strong>Errors</strong>. Saturation exposes queueing cliffs even when average Utilization looks
                      healthy!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic production trap is checking <em>only</em> CPU Utilization during an incident. A 64-core host at
                12% total CPU can still suffer severe P99 latency if 8 cores are pinned to one saturated NIC receive ring
                or one contended mutex (high <strong>Saturation</strong> on a sub-resource).
              </p>
              <Callout kind="production" title="Mapping USE to Linux Tools">
                <ul>
                  <li>
                    <strong>CPU:</strong> Util = <code>mpstat -P ALL</code>; Sat = <code>runqlat</code> /{' '}
                    <code>vmstat r</code>; Err = Machine Check Exceptions (<code>dmesg</code>).
                  </li>
                  <li>
                    <strong>Memory:</strong> Util = <code>free -m</code>; Sat = <code>vmstat si/so</code>,{' '}
                    <code>/proc/pressure/memory</code>; Err = Out-Of-Memory (OOM) killer logs.
                  </li>
                  <li>
                    <strong>NIC / Disk:</strong> Util = <code>iostat -xz</code> / <code>sar -n DEV</code>; Sat ={' '}
                    <code>aqu-sz</code>, socket backlog drops; Err = <code>rx_dropped</code>, NVMe media errors.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['USE Method (Utilization, Saturation, Errors)', 'RED Method (Rate, Errors, Duration)'],
          references: [
            {
              label: 'The USE Method (Utilization, Saturation, Errors)',
              authors: 'Gregg, B.',
              venue: 'brendangregg.com/usemethod.html & USENIX ;login:',
              year: 2012,
            },
            {
              label: 'The RED Method: How to Instrument Your Services',
              authors: 'Wilkie, T.',
              venue: 'Grafana Labs / Weaveworks Engineering Blog',
              year: 2018,
            },
          ],
        },
        {
          id: 'saturation-knee-queueing',
          title: 'The Saturation Knee: Why 90% Utilization Destroys P99',
          subtitle:
            'Deriving the M/M/1 and M/G/1 non-linear queueing explosion between Utilization (ρ), Saturation (L_q), and Service Level Objective (SLO) tail latency',
          tag: 'Mechanism · Queueing Knee',
          fragments: 0,
          takeaway:
            'Response time scales as 1 / (1 - ρ): moving utilization from 80% to 95% quadruples queueing delay while giving zero headroom for traffic micro-bursts.',
          visual: (
            <Derivation
              title="Why Queue Wait Explodes Past the 70–80% Utilization Knee"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define Utilization ρ (Arrival Rate λ / Service Capacity μ)',
                  tex: '\\rho = \\frac{\\lambda}{\\mu} = \\lambda \\cdot S, \\quad 0 \\le \\rho < 1',
                  note: 'Here S = 1/μ is mean service time. When ρ reaches 1.0, arrivals match capacity with zero spare cycles.',
                },
                {
                  label: 'Mean Response Time in an M/M/1 First-Come First-Served (FCFS) Queue',
                  tex: 'R = S + W_q = \\frac{S}{1 - \\rho} \\implies W_q = S \\cdot \\frac{\\rho}{1 - \\rho}',
                  note: 'Waiting time grows by the factor ρ / (1 - ρ). Notice how non-linearly 1 / (1 - ρ) climbs past ρ = 0.75.',
                },
                {
                  label: 'Evaluate the Saturation Knee Numerically (S = 10 ms)',
                  tex: '\\rho = 0.50 \\Rightarrow R = 20\\text{ ms};\\quad \\rho = 0.80 \\Rightarrow R = 50\\text{ ms};\\quad \\rho = 0.95 \\Rightarrow R = 200\\text{ ms}',
                  note: 'A modest +15% load bump from 80% to 95% utilization multiplies latency 4x—and variance in M/G/1 amplifies P99 even faster!',
                },
                {
                  label: 'Pollaczek–Khinchine Variance Penalty (M/G/1 General Service)',
                  tex: 'W_q = \\frac{\\rho \\cdot S}{1 - \\rho} \\cdot \\left(\\frac{1 + C_v^2}{2}\\right), \\quad C_v^2 = \\frac{\\sigma_S^2}{S^2}',
                  note: 'Heavy-tailed service times (high C_v², e.g., GC pauses or slow DB queries) multiply queue delay linearly even at moderate utilization.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This mathematical knee explains why Brendan Gregg stresses <strong>Saturation</strong> in the USE method:
                by the time average Utilization crosses 85–90%, short millisecond micro-bursts push instantaneous{' '}
                <MathFormula tex="\rho(t) > 1" />, building queues that take seconds to drain.
              </p>
              <Callout kind="invariant" title="Target Headroom Rule">
                For latency-sensitive tier-1 services, capacity planning typically targets peak steady-state{' '}
                <code>&rho; &le; 0.60–0.70</code> (30–40% headroom) so N+1 failover and micro-bursts stay left of the
                saturation knee.
              </Callout>
            </>
          ),
          terms: ['Saturation Knee', 'Service Level Objective (SLO)'],
          references: [
            {
              label: 'Queueing Systems, Volume 1: Theory',
              authors: 'Kleinrock, L.',
              venue: 'Wiley-Interscience',
              year: 1975,
            },
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J., & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
          ],
        },
        {
          id: 'mg1-variance-worked-trace',
          title: 'Worked M/G/1 Trace: Why Service-Time Variance Doubles Queue Wait',
          subtitle:
            'Plugging concrete numbers into Pollaczek–Khinchine (C_v² = 0 vs. 1 vs. 9) at fixed ρ = 70% utilization before designing admission caps',
          tag: 'Mechanism · Worked Variance Math',
          fragments: 2,
          takeaway:
            'At fixed ρ = 70% utilization and S = 10 ms, shifting from deterministic service (C_v² = 0) to a heavy GC tail (C_v² = 9) multiplies queue wait 10× (11.7 ms → 116.7 ms).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Worked Comparison at Fixed ρ = 0.70 (Mean Service Time S = 10 ms)
                </div>
                <MathFormula
                  tex="W_q = S \cdot \frac{\rho}{1 - \rho} \cdot \left(\frac{1 + C_v^2}{2}\right) = 10\text{ ms} \cdot \frac{0.70}{0.30} \cdot \left(\frac{1 + C_v^2}{2}\right) = 23.33\text{ ms} \cdot \left(\frac{1 + C_v^2}{2}\right)"
                  display
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Deterministic vs. Exponential (C_v² = 0 vs. 1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>M/D/1 (constant 10 ms, <MathFormula tex="C_v^2 = 0" />):</strong>{' '}
                      <MathFormula tex="W_q = 23.33 \times 0.5 = 11.7\text{ ms}" />.{' '}
                      <strong>M/M/1 (exponential, <MathFormula tex="C_v^2 = 1" />):</strong>{' '}
                      <MathFormula tex="W_q = 23.33 \times 1.0 = 23.3\text{ ms}" /> (2× worse at identical CPU!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Bimodal GC / Lock Tail (C_v² = 9)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>M/G/1 (<MathFormula tex="C_v^2 = 9" />):</strong>{' '}
                      <MathFormula tex="W_q = 23.33 \times \frac{1 + 9}{2} = 116.7\text{ ms}" />! Even at{' '}
                      <code>70%</code> CPU, high variance explodes queue wait <code>10×</code>—making bounded concurrency
                      mandatory.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three regimes in the Pollaczek–Khinchine formula above: notice that utilization{' '}
                <MathFormula tex="\rho = 0.70" /> and mean service time <MathFormula tex="S = 10\text{ ms}" /> stay{' '}
                <em>identical</em> across all three cases! What changes is purely the squared Coefficient of Variation{' '}
                <MathFormula tex="C_v^2 = \sigma_S^2 / S^2" />: deterministic hardware work (<MathFormula tex="C_v^2 = 0" />)
                cuts queue wait in half compared to <code>M/M/1</code>, whereas a heavy tail (<MathFormula tex="C_v^2 = 9" />)
                multiplies queue wait by 5× above <code>M/M/1</code>.
              </p>
              <p>
                This explains why Chapter 4 (taming GC pauses) and Chapter 5 (taming TCP/JSON stalls) directly improve
                queue capacity in Chapter 6: lowering <MathFormula tex="C_v^2" /> lets you run higher safe utilization
                without breaching SLOs!
              </p>
            </>
          ),
          terms: ['Saturation Knee'],
        },
      ],
    },
    {
      id: 'littles-law-backpressure',
      number: '6.2.2',
      title: 'Little’s Law, Queue-Depth Backpressure vs. Unbounded Timeouts',
      depth: 'internals',
      summary:
        'Using Little’s Law (L = λ·W) to size bounded concurrency permits, why unbounded queues + generous timeouts trigger metastable collapse, and how fast-fail shedding + CoDel + AIMD protect goodput.',
      prerequisites: ['Section 6.2.1 (USE vs. RED & Saturation Knee)'],
      terms: [
        'Little’s Law',
        'Backpressure',
        'Metastable Collapse',
        'Controlled Delay (CoDel)',
        'Additive Increase, Multiplicative Decrease (AIMD)',
      ],
      slides: [
        {
          id: 'littles-law-bounded-concurrency',
          title: 'Little’s Law: L = λ · W and Bounded Queue Concurrency',
          subtitle:
            'Turning John D. C. Little’s stationary conservation law into an exact concurrency permit budget that prevents Out-Of-Memory (OOM) crashes and tail collapse',
          tag: 'Internals · Little’s Law',
          fragments: 0,
          takeaway:
            'Bounding in-flight concurrency to L_max = μ · W_max mathematically caps worst-case sojourn time W <= W_max regardless of how hard upstream clients spike λ.',
          visual: (
            <Derivation
              title="From Little’s Law (L = λ · W) to Admission Permit Sizing"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Little’s Theorem (Distribution-Free Conservation Law)',
                  tex: 'L = \\lambda \\cdot W',
                  note: 'In any stable system, mean items in system (L) = arrival rate (λ) × mean time in system (W = W_q + S). Holds for any arrival/service distribution!',
                },
                {
                  label: 'Optimal In-Flight Concurrency at Peak Healthy Throughput (μ)',
                  tex: 'L_{\\text{opt}} = \\mu \\cdot S_{\\min}',
                  note: 'Example: if a worker pool sustains μ = 2,000 RPS with S_min = 5 ms, only L_opt = 2,000 × 0.005 = 10 concurrent requests are needed to saturate 100% of capacity!',
                },
                {
                  label: 'Maximum Permit Budget for a Strict Latency SLO (W_max)',
                  tex: 'L_{\\max} = \\mu \\cdot W_{\\max} \\implies W \\le \\frac{L_{\\max}}{\\mu} = W_{\\max}',
                  note: 'For W_max = 50 ms at μ = 2,000 RPS, cap total active + queued permits at L_max = 100. Adding more queue slots cannot increase μ—it only inflates W!',
                },
                {
                  label: 'What Happens Without a Cap When λ > μ?',
                  tex: '\\lambda > \\mu \\implies \\frac{dL}{dt} = \\lambda - \\mu > 0 \\implies W(t) = \\frac{L(t)}{\\mu} \\to \\infty',
                  note: 'Unbounded queues grow linearly at (λ - μ) req/s until heap OOM or every item exceeds the client timeout.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Engineers frequently assume bigger queues help absorb bursts. Little’s Law proves the opposite for
                sustained overload (<MathFormula tex="\lambda > \mu" />
                ): if a burst lasts longer than a few hundred milliseconds, a deep queue converts a fast local overload
                into seconds of queuing latency for <em>every</em> user—and exhausts heap memory.
              </p>
              <Callout kind="invariant" title="Queue Size vs. Concurrency">
                A queue should only absorb tiny sub-second burst jitter (for example, <code>2–4x</code>{' '}
                <MathFormula tex="L_{\text{opt}}" />
                ), never tens of seconds of work. Once <MathFormula tex="L = L_{\max}" />, rejecting new arrivals in
                <code>O(1)</code> microseconds is the only way to keep <MathFormula tex="W \le W_{\max}" />.
              </Callout>
            </>
          ),
          terms: ['Little’s Law', 'Backpressure'],
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λW',
              authors: 'Little, J. D. C.',
              venue: 'Operations Research, 9(3), pp. 383–387',
              year: 1961,
            },
            {
              label: 'Little’s Law as Viewed on Its 50th Anniversary',
              authors: 'Little, J. D. C.',
              venue: 'Operations Research, 59(3), pp. 536–549',
              year: 2011,
            },
          ],
        },
        {
          id: 'unbounded-queues-vs-backpressure',
          title: 'Why Unbounded Queues & Fixed Timeouts Fail (Metastable Collapse)',
          subtitle:
            'Tracing how First-In, First-Out (FIFO) queues + long client timeouts waste 100% CPU on expired zombie requests—versus Bounded Gate + Controlled Delay (CoDel) / Last-In, First-Out (LIFO)',
          tag: 'Internals · Failure Modes',
          fragments: 0,
          takeaway:
            'Unbounded FIFO queues plus client retries create metastable collapse (0% useful goodput at 100% CPU); bounded concurrency with fast-fail 503 shedding preserves 100% of server capacity.',
          visual: (
            <SequenceDiagram
              title="Overload Trace (λ = 260 RPS > μ = 200 RPS): Unbounded Timeout Collapse vs. Bounded Shedding"
              actors={[
                { id: 'cli', label: 'Upstream Clients', sublabel: '2s timeout + retry' },
                { id: 'gate', label: 'Admission Gate', sublabel: 'FIFO vs. L<=10 Cap' },
                { id: 'pool', label: 'Worker Pool', sublabel: 'μ = 200 RPS (5ms)' },
                { id: 'db', label: 'Database (DB)', sublabel: 'Downstream' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'gate',
                  label: 'Unbounded FIFO: Burst arrives at 260 RPS',
                  detail: 'Gate accepts all 260 RPS into an unbounded FIFO queue; excess accumulates at +60 req/s.',
                  cost: 'L climbs fast',
                },
                {
                  from: 'cli',
                  to: 'cli',
                  label: 'Wait W = L/μ > 2,000 ms -> Clients Timeout & Retry!',
                  detail: 'By t=7s, queued items wait >2s. Callers abort and immediately retry, doubling arrival rate to 520 RPS!',
                  kind: 'fault',
                  cost: '2x retry storm',
                },
                {
                  from: 'gate',
                  to: 'pool',
                  label: 'FIFO dispatches 2,500 ms-old zombie request',
                  detail: 'Pool and DB burn 100% CPU processing work whose caller disconnected 500 ms ago: 0 RPS goodput!',
                  kind: 'fault',
                  cost: '0% goodput',
                },
                {
                  from: 'cli',
                  to: 'gate',
                  label: 'Bounded Gate (L_max = 10): try_acquire() caps concurrency',
                  detail: 'With Little’s Law cap L_max = 10 (W_max = 50 ms), 200 RPS enter immediately and 60 RPS surplus are rejected.',
                  cost: 'L <= 10',
                },
                {
                  from: 'gate',
                  to: 'cli',
                  label: 'Fast-Fail HTTP 503 (0.1 ms) + Retry-After Jitter',
                  detail: 'Zero zombie queue buildup! Upstream sheds or backs off cleanly while DB/Pool process 200 RPS inside SLO.',
                  kind: 'return',
                  cost: '200 RPS goodput',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Metastable Collapse:</strong> Even after external user traffic drops back below{' '}
                <MathFormula tex="\mu" />, an unbounded FIFO queue full of stale requests keeps triggering client
                timeouts and retries—trapping the cluster at 100% CPU and 0% goodput until an operator restarts pods or
                flushes traffic!
              </p>
              <Callout kind="research" title="LIFO & CoDel Sojourn Shedding">
                When a small buffer <em>is</em> required, two techniques prevent zombie work:
                <ul>
                  <li>
                    <strong>Controlled Delay (CoDel):</strong> Stamp each enqueued item with <code>t_enqueue</code>; on
                    dequeue, if <code>now - t_enqueue &gt; sojourn_budget</code>, drop it immediately instead of wasting
                    worker CPU.
                  </li>
                  <li>
                    <strong>LIFO under overload:</strong> Dispatching the <em>newest</em> arrival first guarantees at
                    least fresh callers succeed inside their timeout, while stale items expire cheaply at the tail.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Metastable Collapse', 'Controlled Delay (CoDel)'],
          references: [
            {
              label: 'Metastable Failures in Distributed Systems',
              authors: 'Bronson, N., Aghayev, A., Charapko, A., & Zhu, T.',
              venue: 'ACM HotOS XVIII, pp. 221–227',
              year: 2021,
            },
            {
              label: 'Controlling Queue Delay (CoDel)',
              authors: 'Nichols, K., & Jacobson, V.',
              venue: 'ACM Queue, 10(5)',
              year: 2012,
            },
          ],
        },
        {
          id: 'production-admission-control',
          title: 'Production Admission Control: Semaphores, CoDel & AIMD Gradient2',
          subtitle:
            'Implementing non-blocking permit caps, sojourn deadline checks, and Additive Increase, Multiplicative Decrease (AIMD) / Round-Trip Time (RTT) adaptive limits in Rust',
          tag: 'Internals · Code Pattern',
          fragments: 0,
          takeaway:
            'Combine a non-blocking semaphore (`try_acquire`) with a sojourn-time check (`now - enqueued_at > max_wait`) and AIMD/Gradient2 dynamic concurrency tuning.',
          visual: (
            <CodeWalkthrough
              title="Bounded Little’s Law Admission Gate + AIMD Limit Controller"
              filename="src/admission.rs"
              language="rust"
              code={`use std::sync::atomic::{AtomicUsize, Ordering};
use std::time::{Duration, Instant};

pub struct AdaptiveGate {
    in_flight: AtomicUsize,
    limit: AtomicUsize,        // Dynamic Little's Law cap L_max
    min_limit: usize,
    max_limit: usize,
}

impl AdaptiveGate {
    pub fn try_admit(&self, enqueued_at: Instant, max_wait: Duration) -> Result<(), u16> {
        if enqueued_at.elapsed() > max_wait {
            return Err(503); // CoDel-style sojourn drop before touching CPU
        }
        let cur = self.in_flight.fetch_add(1, Ordering::AcqRel);
        if cur >= self.limit.load(Ordering::Acquire) {
            self.in_flight.fetch_sub(1, Ordering::AcqRel);
            return Err(503); // O(1) fast-fail backpressure
        }
        Ok(())
    }

    pub fn on_complete(&self, rtt: Duration, rtt_noload: Duration, err: bool) {
        self.in_flight.fetch_sub(1, Ordering::AcqRel);
        let lim = self.limit.load(Ordering::Relaxed);
        // Gradient2 / AIMD: shrink on queue inflation (rtt >> rtt_noload) or error
        let next = if err || rtt > rtt_noload.mul_f64(2.0) {
            (lim * 3 / 4).max(self.min_limit)
        } else {
            (lim + 1).min(self.max_limit)
        };
        self.limit.store(next, Ordering::Relaxed);
    }
}`}
              steps={[
                {
                  title: 'CoDel Sojourn Check Before Execution',
                  lines: [12, 13, 14, 15],
                  tag: 'Sojourn Guard',
                  explanation:
                    'If an item already waited longer than max_wait in an upstream buffer or socket queue, drop it immediately with HTTP 503 so downstream workers never execute expired requests.',
                },
                {
                  title: 'Atomic O(1) Little’s Law Cap',
                  lines: [16, 17, 18, 19, 20, 21],
                  tag: 'Bounded L_max',
                  explanation:
                    'fetch_add + limit check enforces L <= L_max lock-free in ~10 ns. Over-limit callers get immediate 503 backpressure instead of blocking in an unbounded queue.',
                },
                {
                  title: 'AIMD / Gradient2 Dynamic Tuning',
                  lines: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
                  tag: 'Adaptive Limit',
                  explanation:
                    'Static L_max breaks if downstream DB capacity changes. Comparing measured RTT against baseline rtt_noload detects queueing buildup early and applies Multiplicative Decrease (0.75x) vs. Additive Increase (+1).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why adaptive controllers like Netflix’s <code>Gradient2</code> (inspired by Little’s Law) beat
                fixed static thread-pool sizes: when a downstream dependency slows down by <code>3x</code> (say from a
                database lock contention event), <code>rtt / rtt_noload</code> jumps immediately, shrinking{' '}
                <code>limit</code> before queues blow out memory or trigger cluster-wide timeouts.
              </p>
              <Callout kind="pitfall" title="Avoid Retry Amplification at the Client">
                Fast-fail <code>HTTP 503</code> / <code>429</code> only cures overload if clients respect exponential
                backoff with jitter and retry budgets (e.g., capping retries to &le; 10% of normal traffic)—otherwise
                instantaneous <code>503</code>s can turn into a tighter spin-retry loop!
              </Callout>
            </>
          ),
          terms: ['Additive Increase, Multiplicative Decrease (AIMD)', 'Controlled Delay (CoDel)'],
          references: [
            {
              label: 'Concurrency Limits: Adaptive Concurrency Control (Gradient2)',
              authors: 'Netflix Engineering',
              venue: 'github.com/Netflix/concurrency-limits',
              year: 2018,
            },
          ],
        },
      ],
    },
    {
      id: 'sota-lab-and-adaptive-control',
      number: '6.2.3',
      title: 'Interactive Lab, SOTA Adaptive Control & Chapter Check',
      depth: 'sota',
      summary:
        'State-of-the-Art (SOTA) statistical microbenchmark harnesses, Linux Pressure Stall Information (PSI) & Envoy adaptive concurrency, the interactive Benchmark & Backpressure Lab, and chapter retrieval checks.',
      prerequisites: [
        'Section 6.1.2 (Mechanical Sympathy)',
        'Section 6.2.2 (Little’s Law Backpressure)',
      ],
      terms: [
        'Pressure Stall Information (PSI)',
        'Envoy Adaptive Concurrency',
        'Criterion.rs / Divan',
      ],
      slides: [
        {
          id: 'sota-benchmark-and-adaptive-backpressure',
          title: 'SOTA Benchmark Harnesses & Adaptive Backpressure in Production',
          subtitle:
            'Statistical microbenchmarking (Criterion, Divan, JMH) paired with Linux Pressure Stall Information (PSI) and Transmission Control Protocol (TCP) Bottleneck Bandwidth and Round-trip propagation time (BBR)-style adaptive concurrency',
          tag: 'SOTA · Tooling & Control Loops',
          fragments: 2,
          takeaway:
            'State-of-the-Art (SOTA) engineering closes the loop: statistical harnesses guard micro-efficiency offline, while kernel PSI and RTT-gradient filters enforce Little’s Law online.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. SOTA Microbenchmark Harnesses
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Rust (Criterion.rs / Divan):</strong> Automatic warmup calibration,{' '}
                      <code>std::hint::black_box</code> guards, linear regression slope fitting across batch sizes, and
                      Mann–Whitney U regression alerts.
                    </div>
                    <div>
                      <strong>JVM (JMH):</strong> Forks isolated JVMs per trial, enforces <code>@Warmup</code> epochs
                      before <code>@Measurement</code>, and uses VM-intrinsic <code>Blackhole</code> sinks.
                    </div>
                    <div>
                      <strong>Hardware Counters:</strong> Pair timing with <code>perf stat -e cycles,instructions,dTLB-load-misses</code>{' '}
                      to verify Instructions Per Cycle (IPC) and cache alignment empirically.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. SOTA Kernel &amp; Proxy Backpressure
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Linux Pressure Stall Information (PSI):</strong> <code>/proc/pressure/&#123;cpu,memory,io&#125;</code>{' '}
                      reports exact <code>some</code> / <code>full</code> microsecond stall percentages—giving direct
                      kernel USE Saturation signals for load-shedding daemons (e.g., <code>systemd-oomd</code>).
                    </div>
                    <div>
                      <strong>Envoy Adaptive Concurrency Filter:</strong> Samples baseline <code>minRTT</code> like TCP
                      BBR, computes Little’s Law gradient, and dynamically adjusts <code>max_concurrency</code> per
                      upstream cluster with zero static magic numbers.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Chapters 2, 3, and 6 of Performance Engineering unify here: Chapter 2’s{' '}
                <code>HdrHistogram</code> and open-loop discipline measure true tail latency; Chapter 3’s Flame Graphs,
                Top-Down Microarchitecture Analysis (TMA), and <code>eBPF</code> locate hardware and kernel bottlenecks;
                and Chapter 6’s microbenchmark rigor, mechanical sympathy, USE/RED triage, and Little’s Law
                backpressure ensure code stays fast and resilient under overload.
              </p>
              <Callout kind="research" title="Reading Linux PSI Directly">
                <code>cat /proc/pressure/cpu</code> prints lines like{' '}
                <code>some avg10=12.40 avg60=8.10 avg300=2.30 total=4910234</code>—meaning tasks were runnable but
                stalled waiting for CPU for <code>12.4%</code> of the last 10 seconds. That is an exact, calibrated USE
                Saturation gauge.
              </Callout>
            </>
          ),
          terms: ['Pressure Stall Information (PSI)', 'Envoy Adaptive Concurrency', 'Criterion.rs / Divan'],
          references: [
            {
              label: 'Linux Kernel Documentation: Pressure Stall Information (PSI)',
              authors: 'Weiner, J. (Meta)',
              venue: 'docs.kernel.org/accounting/psi.html',
              year: 2018,
            },
            {
              label: 'Envoy Proxy Adaptive Concurrency Filter Architecture',
              authors: 'Envoy Proxy Authors',
              venue: 'envoyproxy.io/docs/envoy/latest/configuration/http/http_filters/adaptive_concurrency_filter',
              year: 2023,
            },
          ],
        },
        {
          id: 'benchmark-backpressure-lab-slide',
          title: 'Interactive Lab: Microbenchmark Traps & Little’s Law Backpressure',
          subtitle:
            'Predict → Observe → Explain (POE): test Dead-Code Elimination (DCE), On-Stack Replacement (OSR) + Turbo drift, unbounded queue collapse, and bounded Little’s Law shedding',
          tag: 'Interactive Lab · Benchmarks & Backpressure',
          fragments: 0,
          takeaway:
            'Empirical microbenchmarks demand black_box + pinned clocks; resilient services demand bounded concurrency (L_max = μ·W_max) + fast-fail shedding.',
          visual: <BenchmarkAndBackpressureLab />,
          notes: (
            <>
              <p>
                Walk through all 4 scenarios from Step 0 (make your prediction first, then step through Trace, Metrics,
                and Verdict):
              </p>
              <ol>
                <li>
                  <strong>Naive Loop (DCE):</strong> Unused pure hash work vanishes to <code>0.2 ns/op</code> vs.{' '}
                  <code>48.0 ns/op</code> real cost.
                </li>
                <li>
                  <strong>Cold JIT + Turbo Drift:</strong> Cold interpreter + OSR + PL2 Turbo + PL1 throttling creates a{' '}
                  <code>13x</code> span (<code>31 ns</code> to <code>410 ns</code>).
                </li>
                <li>
                  <strong>Unbounded Queue Collapse:</strong> Excess load + retries push wait past the <code>2,000 ms</code>{' '}
                  client timeout—yielding <code>100%</code> CPU Utilization and <code>0 RPS</code> useful goodput.
                </li>
                <li>
                  <strong>Bounded L &le; 10 (503 Shed):</strong> Capping concurrency via Little’s Law preserves{' '}
                  <code>200 RPS</code> goodput with accepted <code>P99 = 48 ms &le; 50 ms</code> SLO.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-littles-law-backpressure',
          title: 'Diagnostic Check: Little’s Law Concurrency Sizing',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Size concurrency caps using L_max = μ · W_max and shed excess immediately in O(1) instead of buffering seconds of zombie work.',
          visual: (
            <CheckQuestion
              scenario="A downstream payment service has steady-state capacity μ = 400 Requests Per Second (RPS) (mean service time S = 2.5 ms) and a latency SLO of W_max = 25 ms. During a flash sale, arrivals spike to λ = 600 RPS. Currently, the service uses an unbounded FIFO queue with a 2,000 ms timeout and 2x client retries, causing useful goodput to crash near 0 RPS."
              prompt="Using Little’s Law, what concurrency cap L_max and admission policy restores 400 RPS goodput while enforcing W <= 25 ms?"
              options={[
                {
                  id: 'a',
                  label: 'Increase client timeout to 10,000 ms and double the FIFO queue memory budget',
                  detail: 'Longer timeouts give queued requests enough time to drain after the flash sale.',
                },
                {
                  id: 'b',
                  label: 'Cap concurrency at L_max = 400 permits (matching μ) and block callers on a mutex until free',
                  detail: 'Setting permits equal to RPS guarantees zero dropped requests under burst load.',
                },
                {
                  id: 'c',
                  label: 'Cap in-flight concurrency at L_max = μ · W_max = 10 permits and fast-fail excess with HTTP 503',
                  detail: '400 RPS × 0.025 s = 10 permits; excess is shed in microseconds so accepted work meets W <= 25 ms.',
                },
                {
                  id: 'd',
                  label: 'Switch the queue to LIFO with no concurrency cap and 3x immediate retries',
                  detail: 'LIFO plus extra retries maximizes CPU utilization without needing admission control.',
                },
              ]}
              correctId="c"
              explanation="By Little’s Law, L_max = μ · W_max = 400 req/s × 0.025 s = 10 in-flight permits. Capping active concurrency at 10 (with fast-fail HTTP 503 / 429 shedding and client backoff) bounds queue wait to <= 25 ms, eliminates expired zombie work, and keeps useful goodput at 100% of capacity (400 RPS). Option A worsens metastable collapse, Option B yields W = 400 / 400 = 1,000 ms (40x over SLO!), and Option D amplifies overload with 3x retries."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the Little’s Law unit conversion carefully:</strong> Capacity{' '}
                <MathFormula tex="\mu = 400\text{ req/s}" /> and SLO budget{' '}
                <MathFormula tex="W_{\max} = 25\text{ ms} = 0.025\text{ s}" />, so{' '}
                <MathFormula tex="L_{\max} = 400 \times 0.025 = 10" /> dimensionless in-flight requests! Mixing
                milliseconds with seconds (computing <code>400 × 25 = 10,000</code>) is the #1 calculation slip in
                production capacity reviews.
              </p>
              <p>
                Notice why Options A, B, and D fail: longer timeouts + bigger FIFO buffers worsen zombie work (Option A);
                400 permits yields <MathFormula tex="W = 400/400 = 1{,}000\text{ ms}" /> (40× over SLO, Option B); and
                unbounded LIFO with 3× retries amplifies arrival pressure (Option D).
              </p>
            </>
          ),
        },
        {
          id: 'check-use-red-sympathy-synthesis',
          title: 'Diagnostic Check: Full-Stack Chapter 6 Synthesis',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Chapter 6 Synthesis',
          fragments: 0,
          takeaway:
            'Correlate RED Duration anomalies with USE Saturation counters, multi-core cache-line profiling, and realistic multi-threaded benchmarks.',
          visual: (
            <CheckQuestion
              scenario="On a 32-core Non-Uniform Memory Access (NUMA) server, an API’s RED Duration P99 spikes to 180 ms while node-wide CPU Utilization is only 42%. A single-threaded microbenchmark of the hot metric-increment path ran in 1.2 ns/op and showed zero regression."
              prompt="Which diagnosis explains BOTH the production P99 spike at 42% CPU and why the microbenchmark missed it?"
              options={[
                {
                  id: 'a',
                  label: 'USE Errors dropped packets, and the single-threaded benchmark suffered from Transparent Huge Pages (THP)',
                  detail: 'THP makes single-threaded microbenchmarks slower than 32-core production execution.',
                },
                {
                  id: 'b',
                  label: 'RED Rate exceeded Little’s Law by 10x, and Dead-Code Elimination inflated the microbenchmark to 1.2 ns',
                  detail: 'DCE always makes microbenchmarks report higher latency than real production calls.',
                },
                {
                  id: 'c',
                  label: 'CPU Utilization of 42% proves CPU is idle; the bottleneck must be a branchless 256-byte LUT missing L3',
                  detail: 'A 256-byte table exceeds L3 cache capacity and stalls all 32 cores simultaneously.',
                },
                {
                  id: 'd',
                  label: 'USE Saturation on a shared 64 B counter cache line caused MESI RFO contention that 1-thread tests hide',
                  detail: '32 threads bouncing one unpadded 64 B cache line stall on coherency waits while average CPU stays low.',
                },
              ]}
              correctId="d"
              explanation="32 threads incrementing an unpadded shared atomic counter trigger heavy MESI Read-For-Ownership (RFO) cache-line bouncing across NUMA sockets, stalling worker threads (high Saturation / Duration P99) even while global CPU Utilization looks mild (42%). A single-threaded microbenchmark never triggers cross-core RFO invalidations, hiding the bottleneck completely; sharding counters with #[repr(align(64))] per core eliminates the stall."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through both halves of the diagnosis:</strong> In production across 32 threads, incrementing
                an unpadded shared counter triggers continuous cross-socket <strong>MESI RFO</strong> cache-line
                invalidations—creating heavy USE Saturation and <code>180 ms</code> RED Duration P99 even though global
                CPU Utilization sits at just <code>42%</code>!
              </p>
              <p>
                Meanwhile, the 1-threaded microbenchmark never triggers cross-core cache-line bouncing, hiding the
                contention completely. Options A, B, and C invert how THP, DCE, and 256-byte L1 LUTs behave in hardware.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
