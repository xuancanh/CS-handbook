import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function ClosedVsOpenLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Closed-Loop Virtual User load generation pausing during a server stall versus Open-Loop Constant-Arrival Rate queueing requests at full target rate"
    >
      {/* Left: Closed-Loop */}
      <rect x="14" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Closed-Loop Virtual Users (JMeter / ab default)
      </text>
      <text x="30" y="48" fontSize="9.8" fill="var(--text-muted)">
        VU sends next request ONLY after receiving prior response
      </text>

      <rect x="30" y="64" width="94" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="77" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        10 VUs
      </text>
      <text x="77" y="98" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        wait for ack
      </text>

      <line x1="124" y1="86" x2="176" y2="86" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <polygon points="176,81 184,86 176,91" fill="var(--danger)" />
      <text x="150" y="76" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        paused!
      </text>

      <rect x="186" y="64" width="196" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="284" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        200 ms STW GC Pause
      </text>
      <text x="284" y="98" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0 new requests sent while stalled
      </text>

      <rect x="30" y="124" width="352" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="206" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Coordinated Omission (CO) Bias
      </text>
      <text x="206" y="161" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Only 10 stalled samples / 1,970 total = 0.51% (below P99 cutoff!)
      </text>
      <text x="206" y="178" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Reports fake P99 = 7.2 ms · Hides 200 ms production SLO breach
      </text>

      {/* Right: Open-Loop */}
      <rect x="420" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Open-Loop Arrival Rate (k6 / wrk2)
      </text>
      <text x="436" y="48" fontSize="9.8" fill="var(--text-muted)">
        Decoupled scheduler fires λ = 200 req/s regardless of server stall
      </text>

      <rect x="436" y="64" width="108" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="490" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Timer λ=200/s
      </text>
      <text x="490" y="98" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        independent clock
      </text>

      <line x1="544" y1="86" x2="594" y2="86" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="594,81 602,86 594,91" fill="var(--accent)" />
      <text x="569" y="76" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        40 reqs
      </text>

      <rect x="604" y="64" width="184" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="696" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Socket Queue + Drain
      </text>
      <text x="696" y="98" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        40 stalled + 35 drain wave
      </text>

      <rect x="436" y="124" width="352" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        True Queueing Delay Captured
      </text>
      <text x="612" y="161" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        75 of 2,000 requests (3.75%) hit the queue → P99 = 212 ms
      </text>
      <text x="612" y="178" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Matches real independent users hitting an upstream load balancer
      </text>
    </svg>
  );
}

function WorkloadRealismSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three synthetic load-test distortions: zero think-time spin loops, uniform vs Zipfian hot-key skew, and DNS or TLS connection-pool warm-up bias"
    >
      <rect x="12" y="8" width="796" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Three Synthetic Distortions That Invalidate Staging Benchmarks
      </text>

      {/* Panel 1: Think Time */}
      <rect x="26" y="46" width="244" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="148" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Zero Think-Time Spin
      </text>
      <text x="148" y="86" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Synthetic: Z = 0 ms back-to-back
      </text>
      <text x="148" y="102" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Production: Z ≈ 2–15 s Poisson gaps
      </text>
      <rect x="40" y="116" width="216" height="64" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="148" y="135" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        L_active = λ(R + Z)
      </text>
      <text x="148" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        10,000 idle Keep-Alive sockets exhaust
      </text>
      <text x="148" y="167" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        ephemeral ports &amp; epoll memory!
      </text>

      {/* Panel 2: Zipfian Skew */}
      <rect x="288" y="46" width="244" height="148" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="410" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        2. Uniform vs. Zipfian Skew
      </text>
      <text x="410" y="86" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Uniform UUIDs hit 12.5% per shard
      </text>
      <text x="410" y="102" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Zipf α=0.99 hits 38% on Shard 0
      </text>
      <rect x="302" y="116" width="216" height="64" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="135" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        p_k = k^(-α) / Σ j^(-α)
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Hot-key mutex &amp; single-shard CPU melt
      </text>
      <text x="410" y="167" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        while cluster avg utilization = 48%
      </text>

      {/* Panel 3: DNS & Pool Warm-up */}
      <rect x="550" y="46" width="244" height="148" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="672" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        3. DNS &amp; Pool Warm-Up Skew
      </text>
      <text x="672" y="86" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Load driver caches 1st DNS A-record
      </text>
      <text x="672" y="102" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        HTTP/2 pins 1 TCP conn to 1 pod!
      </text>
      <rect x="564" y="116" width="216" height="64" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="672" y="135" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        TLS 1.3 handshake + JIT warm-up
      </text>
      <text x="672" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Discard cold 60 s ramp or re-resolve
      </text>
      <text x="672" y="167" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        DNS TTL per VU to test L7 balancing
      </text>
    </svg>
  );
}

function ShadowAndSheddingSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Envoy dark traffic mirroring flow splitting live production traffic to a shadow candidate cluster while discarding shadow responses and guarding mutations"
    >
      <rect x="12" y="8" width="796" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Production Dark Traffic Mirroring (Envoy Shadow Tap) + Safe Mutation Guard
      </text>

      {/* Client */}
      <rect x="28" y="76" width="110" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="83" y="101" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Live Clients
      </text>
      <text x="83" y="117" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        50k req/s
      </text>

      <line x1="138" y1="105" x2="188" y2="105" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="188,100 196,105 188,110" fill="var(--accent)" />

      {/* Envoy Proxy */}
      <rect x="198" y="62" width="170" height="86" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="283" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Envoy Layer-7 (L7) Proxy
      </text>
      <text x="283" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        request_mirror_policies
      </text>
      <text x="283" y="121" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        async non-blocking clone
      </text>
      <text x="283" y="135" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        x-envoy-shadow: true
      </text>

      {/* Primary path */}
      <line x1="368" y1="84" x2="460" y2="70" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="459,65 468,69 461,75" fill="var(--ok)" />
      <rect x="470" y="46" width="318" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="629" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Primary Fleet (v4.17) → Returns Response to Client
      </text>
      <text x="629" y="82" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        100% live SLA protected · zero shadow backpressure
      </text>

      {/* Shadow path */}
      <line x1="368" y1="126" x2="460" y2="144" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="5 3" />
      <polygon points="461,139 468,145 459,149" fill="var(--purple)" />
      <rect x="470" y="116" width="318" height="68" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="629" y="137" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Shadow Candidate (v4.18) · Response Discarded
      </text>
      <text x="629" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Real Zipfian keys + headers · step-up mirror % (5% → 100%)
      </text>
      <text x="629" y="170" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Guard: Strip DB writes / payments on shadow tag or dry-run!
      </text>
    </svg>
  );
}

export const loadTestingAndCapacityPlanningTopic: Topic = {
  id: 'load-testing-capacity-planning',
  number: '7.1',
  title: 'Rigorous Load Testing & Fleet Capacity Planning',
  summary:
    'Defeating Coordinated Omission with open-loop constant-arrival generators (k6, wrk2), realistic think-time and Zipfian skew, DNS/pool warm-up controls, Envoy dark traffic mirroring, adaptive LIFO load shedding, and N+2 Availability Zone (AZ) failover headroom math.',
  status: 'ready',
  sections: [
    {
      id: 'open-vs-closed-loop-omission',
      number: '7.1.1',
      title: 'Basics & Formal Theory: Open-Loop vs. Closed-Loop & Coordinated Omission',
      depth: 'concept',
      summary:
        'Why naive closed-loop Virtual User (VU) load drivers (ab, default JMeter) pause with the server during stalls—creating Coordinated Omission (CO)—and how open-loop arrival clocks (k6, wrk2) isolate true service time plus queueing delay.',
      prerequisites: ['perf-05-alloc-gc-io', 'perf-07-net-ser-causal-finops', 'perf-03-benchmarks'],
      terms: [
        'Coordinated Omission (CO)',
        'Closed-Loop Virtual User (VU)',
        'Open-Loop Constant-Arrival Rate',
        'Response Time (R = W + S)',
        'Service Level Objective (SLO)',
      ],
      slides: [
        {
          id: 'closed-vs-open-loop-omission-basics',
          title: 'Why Naive Load Generators Lie: Coordinated Omission',
          subtitle:
            'Comparing Closed-Loop Virtual Users (VUs) in ApacheBench (ab) / default JMeter against Open-Loop Constant-Arrival Rate generators in k6 and wrk2 across a Stop-The-World (STW) Garbage Collection (GC) stall affecting 99th-percentile (P99) Service Level Objectives (SLOs)',
          tag: 'Concept · Load Generation Physics',
          fragments: 2,
          takeaway:
            'Never benchmark a latency-sensitive service with unpaced closed-loop VUs: when the server stalls, a closed-loop client politely stops sending and erases the outage from your P99.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ClosedVsOpenLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="pitfall" title="The Closed-Loop Synchronization Bug">
                    In a closed-loop generator (<code>ab -c 10</code> or a basic JMeter thread group with zero pacing), each{' '}
                    <strong>Virtual User (VU)</strong> runs <code>send() &rarr; wait() &rarr; send()</code>. When the server freezes for{' '}
                    <code>200 ms</code>, all 10 VUs freeze with it and send <em>zero</em> new requests during the pause.
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="Open-Loop Arrival Independence">
                    Real users do not check if your backend is inside a Garbage Collection (GC) pause before clicking Checkout. An{' '}
                    <strong>open-loop</strong> generator (<code>wrk2 -R</code>, <code>k6 constant-arrival-rate</code>) fires requests on an independent wall-clock schedule so missed slots queue up and appear in the{' '}
                    <strong>99th percentile (P99)</strong> Service Level Objective (SLO) report.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Coordinated Omission (coined by Gil Tene) happens whenever the system under test throttles the rate at which the load generator measures it. Even a single <code>200 ms</code> Stop-The-World pause looks harmless if only the 10 stalled VUs record one slow sample each.
              </p>
              <p>
                Note the distinction: <strong>closed-loop</strong> models are valid only when the real system truly has a fixed small pool of callers (e.g., 16 batch workers reading sequentially from a queue). Public HTTP/RPC endpoints are overwhelmingly <strong>open-loop</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'How NOT to Measure Latency (Coordinated Omission)',
              authors: 'Gil Tene',
              venue: 'Strange Loop / Azul Systems',
              year: 2015,
              note: 'Originates the Coordinated Omission model and open-loop correction in HdrHistogram / wrk2.',
            },
          ],
        },
        {
          id: 'co-formal-worked-example',
          title: 'Formal Model & Worked Example: 200 ms GC Pause Math',
          subtitle:
            'Tracing exact sample counts, Little’s Law concurrency (L = λW), and Response Time (R = W + S) for 10 VUs vs. 200 Requests Per Second (RPS) open-loop arrivals',
          tag: 'Formal Theory · Worked Example',
          fragments: 0,
          takeaway:
            'In a 10-second 200 RPS run with one 200 ms stall, closed-loop records 10/1,970 = 0.51% slow samples (invisible at P99), whereas open-loop captures 75/2,000 = 3.75% stalled/queued samples (P99 = 212 ms).',
          visual: (
            <Derivation
              title="Step-by-Step Proof: Why 10 VUs Erase a 200 ms Stall Below P99"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Normal Steady-State via Little’s Law',
                  tex: 'S = 5\\text{ ms},\\quad \\lambda = 200\\text{ req/s} \\implies L = \\lambda \\cdot S = 200 \\times 0.005 = 1\\text{ active req (10 VUs idle 90\\%)}',
                  note: 'With 10 VUs cycling every 50 ms (5 ms service + 45 ms client pacing), steady throughput equals 10 / 0.05 = 200 req/s.',
                },
                {
                  label: 'Closed-Loop Behavior During a 200 ms STW Pause',
                  tex: 'N_{\\text{stalled}} = 10\\text{ VUs},\\quad N_{\\text{total}} = 200 \\times 9.8\\text{ s} + 10 = 1{,}970 \\implies \\frac{10}{1{,}970} = 0.51\\%',
                  note: 'Because 0.51% < 1.00%, all 10 slow samples sit above the 99.49th percentile—leaving reported P99 = 7.2 ms completely green!',
                },
                {
                  label: 'Open-Loop Arrival Schedule During the Same Pause',
                  tex: 'N_{\\text{arrived}} = \\lambda \\cdot \\Delta t_{\\text{pause}} = 200 \\times 0.200\\text{ s} = 40\\text{ queued requests}',
                  note: 'Real users keep arriving at 200 req/s: 40 requests pile into the listen/app queue with wait times W ∈ [5 ms, 205 ms].',
                },
                {
                  label: 'Backlog Drain & True P99 Response Time (R = W + S)',
                  tex: 'N_{\\text{affected}} \\approx 40 + 35_{\\text{drain}} = 75\\text{ of }2{,}000 = 3.75\\% \\implies P_{99} = 212\\text{ ms}',
                  note: 'Even after the 200 ms GC ends, the next ~35 arrivals queue behind the 40-request backlog; 3.75% > 1%, exposing the true 212 ms P99.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four-step derivation above with concrete numbers: in a 10-second run at{' '}
                <code>200 req/s</code> with one <code>200 ms</code> GC pause, that outage spans{' '}
                <code>200 ms / 10,000 ms = 2%</code> of total wall-clock time—meaning at least <code>2%</code> of real
                open-loop users (here <code>40</code> arriving during the pause + <code>~35</code> queued during the
                drain wave = <code>3.75%</code>) MUST experience elevated latency!
              </p>
              <p>
                In contrast, the 10 closed-loop Virtual Users freeze during the stall and record only{' '}
                <code>10 / 1,970 = 0.51%</code> slow samples, slipping cleanly under the <code>P99</code> threshold and
                reporting a deceptive <code>7.2 ms</code>. Whenever a closed-loop benchmark reports <code>P99 &lt; 10 ms</code>{' '}
                during a known <code>200 ms</code> pause, you are looking directly at Coordinated Omission.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Proof for the Queueing Formula: L = λW',
              authors: 'John D. C. Little',
              venue: 'Operations Research 9(3)',
              year: 1961,
              note: 'Governs steady-state concurrency bounds in both closed-loop VU pools and open-loop arrival queues.',
            },
          ],
        },
        {
          id: 'open-loop-cli-k6-wrk2',
          title: 'Configuring Open-Loop Generators Correctly (k6 & wrk2)',
          subtitle:
            'Avoiding hidden closed-loop Virtual User (VU) exhaustion inside k6 constant-arrival-rate and wrk2 rate-paced invocations',
          tag: 'Mechanism · CLI Practice',
          fragments: 0,
          takeaway:
            'An open-loop executor silently turns back into a closed-loop test if maxVUs (or wrk2 connection count -c) saturates during a tail spike.',
          visual: (
            <CodeWalkthrough
              title="Open-Loop Load Test Scripts: wrk2 & k6 Rate Pacing"
              filename="run_open_loop.sh"
              language="bash"
              code={`# 1. ANTI-PATTERN: ApacheBench (ab) is strictly closed-loop (-c 64 blocks on stalls)
ab -n 20000 -c 64 https://api.staging.internal/v1/checkout

# 2. OPEN-LOOP (wrk2): -R2000 pins arrival clock to 2,000 req/s; --latency prints corrected percentiles
wrk2 -t8 -c256 -d120s -R2000 --latency https://api.staging.internal/v1/checkout

# 3. OPEN-LOOP (k6): constant-arrival-rate decouples iterations from response duration
cat <<'EOF' > load_open_loop.js
import http from 'k6/http';
export const options = {
  scenarios: {
    steady_open_loop: {
      executor: 'constant-arrival-rate',
      rate: 2000,            // target 2,000 iterations/sec
      timeUnit: '1s',
      duration: '2m',
      preAllocatedVUs: 200,  // steady concurrency headroom
      maxVUs: 1500,          // MUST exceed (rate * worst_tail_latency_s)
    },
  },
};
export default function () { http.post('https://api.staging.internal/v1/checkout', '{}'); }
EOF
k6 run --discard-response-bodies load_open_loop.js`}
              steps={[
                {
                  title: 'Reject Unpaced Closed-Loop ab / JMeter',
                  lines: [1, 2],
                  tag: 'Pitfall',
                  explanation:
                    'ApacheBench (ab -c 64) keeps 64 in-flight sockets and issues the next request only upon completion. Any server stall throttles the arrival rate directly.',
                },
                {
                  title: 'Pin Wall-Clock Rate with wrk2 -R',
                  lines: [4, 5],
                  tag: 'Open-Loop',
                  explanation:
                    'wrk2 schedules arrivals at -R2000 req/s across 8 threads and 256 connections, tracking missed intervals inside an embedded HdrHistogram (--latency).',
                },
                {
                  title: 'Size k6 maxVUs Above Worst-Case Tail Backlog',
                  lines: [7, 17],
                  tag: 'Sizing Invariant',
                  explanation:
                    'By Little’s Law, if rate = 2,000 req/s and a 500 ms tail spike arrives, you need at least 2,000 × 0.5 = 1,000 concurrent VUs. If maxVUs is too small, k6 logs dropped_iterations and reverts to closed-loop throttling!',
                },
                {
                  title: 'Discard Bodies on High-Throughput Drivers',
                  lines: [20, 21],
                  tag: 'Driver Bottleneck',
                  explanation:
                    'Always monitor load-generator CPU and enable --discard-response-bodies; otherwise client-side JSON/string allocation stalls mimic backend tail latency.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps of <code>run_open_loop.sh</code>: Step 1 warns against <code>ab -c 64</code>{' '}
                (closed-loop). Step 2 uses <code>wrk2 -R2000</code> for fixed wall-clock pacing. Step 3 configures{' '}
                <code>k6</code>’s <code>constant-arrival-rate</code> executor, where sizing <code>maxVUs</code> via
                Little’s Law (<MathFormula tex="2{,}000\text{ req/s} \times 0.5\text{ s tail} = 1{,}000\text{ VUs}" />)
                prevents the generator from running out of VUs and emitting <code>dropped_iterations</code>—which
                silently turns an open-loop test right back into closed-loop Coordinated Omission!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'workload-realism-saturation-curves',
      number: '7.1.2',
      title: 'Workload Realism: Think-Time, Zipfian Skew, Warm-Up & Step-Stress Curves',
      depth: 'mechanism',
      summary:
        'Modeling realistic Think-Time (Z), Zipfian hot-key skew vs. uniform synthetic keys, DNS/TLS/connection-pool warm-up bias, and step-stress saturation curves to locate exact Knee and Crash points.',
      terms: [
        'Think-Time (Z)',
        'Zipfian Power-Law Skew',
        'Domain Name System (DNS) Pinning',
        'Transport Layer Security (TLS) Warm-Up',
        'Queueing Knee & Crash Point',
      ],
      slides: [
        {
          id: 'think-time-zipf-dns-skew',
          title: 'Realistic Think-Time, Zipfian Hot-Key Skew & DNS/Pool Warm-Up',
          subtitle:
            'Why uniform Universally Unique Identifiers (UUIDs), zero think-time (Z = 0), and cached Domain Name System (DNS) / Transport Layer Security (TLS) / Transmission Control Protocol (TCP) pools hide Level-1 (L1) / single-shard lock contention, DNS Time-To-Live (TTL) pinning, Just-In-Time (JIT) warm-up, and Layer-7 (L7) load-balancer imbalance',
          tag: 'Mechanism · Workload Fidelity',
          fragments: 2,
          takeaway:
            'Throughput alone is meaningless: realistic load tests match production inter-arrival think-times, Zipfian key skew (α ≈ 0.99), DNS Time-To-Live (TTL) refresh, and cold-start TLS/JIT warm-up.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <WorkloadRealismSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="production" title="Zipfian Skew & Cache-Hit Illusion">
                    Random uniform keys artificially lower Level-1 (L1) / Redis hit rates (forcing worst-case database misses) OR evenly spread writes across all shards, hiding hot-key mutex contention where the top 1% of keys draw 35–45% of calls.
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="HTTP/2 Connection Pinning & DNS Caching">
                    A long-lived HTTP/2 client multiplexes thousands of streams onto a single Transmission Control Protocol (TCP) socket pinned to one backend pod, bypassing L7 round-robin DNS. Re-resolve DNS at the real TTL and rotate connection pools during tests.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Real user sessions also have <strong>Think-Time (Z)</strong>: a mobile client stays connected over HTTP Keep-Alive for 10 seconds between clicks, holding socket file descriptors and TLS session state in kernel memory even at modest RPS.
              </p>
              <p>
                Equally important: discard the first 30–60 seconds of a test as a <strong>warm-up window</strong> (JIT compilation, TCP slow-start, connection pool establishment, CPU frequency scaling), OR explicitly measure cold-start autoscaling separately. Never average cold warm-up with steady state.
              </p>
            </>
          ),
        },
        {
          id: 'step-stress-knee-crash-curves',
          title: 'Step-Stress Saturation Curves: Finding Exact Knee & Crash Points',
          subtitle:
            'Ramping open-loop Requests Per Second (RPS) arrival rates in controlled plateaus to observe the M/M/1 queueing knee (ρ ≈ 0.70) before retry storms, Gunther Universal Scalability Law (USL) retrograde collapse, and Out-Of-Memory (OOM) thread-pool exhaustion trigger a Crash',
          tag: 'Mechanism · Saturation Physics',
          fragments: 1,
          takeaway:
            'Never jump straight to peak load: step-stress plateaus locate the exact Knee (where P99 slopes upward at ~70% utilization) and Crash point (where throughput drops backward under thrashing).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Step-Stress Saturation Trajectory (1-Pod 100-Core Cluster Ceiling = 10,000 RPS)"
                columns={['Stress Plateau', 'Observed Telemetry', 'Delta']}
                steps={[
                  {
                    label: '30% Load',
                    status: 'ok',
                    summary: 'Linear scaling zone: ample idle cores, zero queue wait W.',
                    state: {
                      'Target Rate (λ)': '3,000 req/s (ρ = 0.30)',
                      'Goodput': '3,000 req/s (0% errors)',
                      'P50 / P99 Latency': '4.0 ms / 7.5 ms',
                      'Queue Depth (L)': '12 in-flight requests',
                    },
                  },
                  {
                    label: '70% Knee',
                    status: 'normal',
                    summary: 'Queueing Knee (ρ = 0.70): M/M/1 wait factor ρ/(1−ρ) = 2.33×; safe operating ceiling.',
                    state: {
                      'Target Rate (λ)': '7,000 req/s (ρ = 0.70)',
                      'Goodput': '7,000 req/s (0% errors)',
                      'P50 / P99 Latency': '7.0 ms / 24 ms',
                      'Queue Depth (L)': '98 in-flight requests',
                    },
                  },
                  {
                    label: '88% Cliff',
                    status: 'fault',
                    summary: 'Past the Knee (ρ = 0.88): wait explodes 7.3×; client timeouts begin triggering retries!',
                    state: {
                      'Target Rate (λ)': '8,800 req/s (ρ = 0.88)',
                      'Goodput': '8,150 req/s (7.4% timeout)',
                      'P50 / P99 Latency': '29 ms / 185 ms',
                      'Queue Depth (L)': '740 queued (backlog growing)',
                    },
                  },
                  {
                    label: 'Crash (100%+)',
                    status: 'fault',
                    summary: 'Retrograde Crash Zone (Gunther USL + retry storm): goodput collapses below 30% plateau!',
                    state: {
                      'Target Rate (λ)': '10,500 req/s (+ 3× retries)',
                      'Goodput': '2,400 req/s (77% HTTP 503/timeout)',
                      'P50 / P99 Latency': '410 ms / 2,800 ms',
                      'Queue Depth (L)': 'OOM / Socket listen drop',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Goodput (req/s) Across Step-Stress Plateaus (Showing Retrograde Crash)"
                  defaultScale="linear"
                  items={[
                    { label: '30% Plateau (ρ=0.30)', sublabel: 'P99 = 7.5 ms', value: 3000, displayValue: '3,000 RPS', tone: 'ok' },
                    { label: '70% Knee (ρ=0.70)', sublabel: 'P99 = 24 ms (Max Safe Fleet Target)', value: 7000, displayValue: '7,000 RPS', tone: 'accent' },
                    { label: '88% Over-Knee (ρ=0.88)', sublabel: 'P99 = 185 ms · 7.4% timeouts', value: 8150, displayValue: '8,150 RPS', tone: 'warn' },
                    { label: 'Crash Zone (Retry Storm)', sublabel: 'P99 = 2,800 ms · Retrograde collapse', value: 2400, displayValue: '2,400 RPS', tone: 'danger' },
                  ]}
                  footnote="Notice goodput peaks near 8,150 RPS then collapses to 2,400 RPS during thrashing—matching Gunther’s Universal Scalability Law (USL) retrograde curve."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 4 plateaus in the StateTrace and MetricChart above: from <code>30%</code> to{' '}
                <code>70%</code> load, goodput scales linearly and P99 stays at <code>24 ms</code>. Crossing to{' '}
                <code>88%</code> enters the M/M/1 cliff (P99 jumps <code>7.7×</code> to <code>185 ms</code> and timeouts
                start). Pushing past <code>100%</code> triggers retry storms and retrograde collapse—goodput crashes from{' '}
                <code>8,150 RPS</code> down to <code>2,400 RPS</code>!
              </p>
              <p>
                A step-stress test holds each RPS plateau for 3–5 minutes (longer than GC cycles and TCP TIME_WAIT
                windows) so you verify steady-state stability, not transient buffer absorption. Always wire an automatic
                abort circuit-breaker if error rate exceeds <code>2%</code> so you identify the Crash threshold cleanly.
              </p>
            </>
          ),
          references: [
            {
              label: 'Guerrilla Capacity Planning: A Tactical Approach to Planning for Highly Scalable Applications and Services',
              authors: 'Neil J. Gunther',
              venue: 'Springer',
              year: 2007,
              note: 'Defines the Universal Scalability Law (USL) contention/coherence bounds and retrograde crash curves.',
            },
          ],
        },
        {
          id: 'check-load-test-omission-zipf',
          title: 'Diagnostic Check: Open-Loop Pacing & Zipfian Skew',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Passing a closed-loop uniform-key staging benchmark validates neither tail latency under stalls nor single-shard capacity under Zipfian traffic.',
          visual: (
            <CheckQuestion
              scenario="An engineering team certifies a checkout API in staging using ApacheBench (ab -c 32) with randomly generated UUID product keys at 12,000 RPS (P99 = 9 ms). Two days after launch at 12,000 RPS, production suffers 340 ms P99 spikes during 150 ms JVM GC pauses and Shard 0 Redis CPU hits 100% while Shards 1–7 sit at 30%."
              prompt="Which pair of load-testing flaws explains why staging missed BOTH the GC tail cliff and the Redis shard meltdown?"
              options={[
                {
                  id: 'a',
                  label: 'ApacheBench lacked HTTP/2 multiplexing, and random UUIDs exceeded TLS 1.3 key limits',
                  detail: 'HTTP/1.1 Keep-Alive over-utilizes shards symmetrically.',
                },
                {
                  id: 'b',
                  label: 'Closed-loop ab -c 32 hid the 150 ms GC pauses via Coordinated Omission, and uniform UUID keys hid production Zipfian hot-key skew on Shard 0',
                  detail: 'Closed-loop VUs paused during GC stalls, while uniform keys distributed load 12.5% per shard instead of Zipfian hotspot concentration.',
                },
                {
                  id: 'c',
                  label: 'Staging needed zero Think-Time (Z = 0) so the JVM Just-In-Time (JIT) compiler stayed warm',
                  detail: 'Increasing think-time reduces shard contention on Shard 0.',
                },
                {
                  id: 'd',
                  label: 'DNS TTL pinning forced all 32 ApacheBench threads onto Shard 0 in staging only',
                  detail: 'If staging hit Shard 0 exclusively, staging would have failed rather than passed.',
                },
              ]}
              correctId="b"
              explanation="ApacheBench (-c 32) is a closed-loop VU generator: during a 150 ms JVM GC pause, all 32 connections block and stop sending, hiding the stall under Coordinated Omission. Simultaneously, uniform UUID keys spread traffic evenly (12.5%/shard) in staging, masking the production Zipfian power-law skew that overloads Shard 0."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through how two independent flaws masked two separate outages:</strong> First,{' '}
                <code>ab -c 32</code> is closed-loop—every VU pauses during a <code>150 ms</code> GC stop-the-world
                event, hiding the tail cliff via Coordinated Omission. Second, uniform random UUIDs spread keys evenly (
                <code>12.5%</code> per Redis shard), masking real-world Zipfian hot keys that overload Shard 0.
              </p>
              <p>
                Open-loop pacing (<code>k6 constant-arrival-rate</code> or <code>wrk2</code>) catches the GC queue wave,
                while Zipfian key sampling catches Shard 0 saturation.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'shadow-replay-shedding-n2-az',
      number: '7.1.3',
      title: 'Staff Production Patterns: Dark Traffic Mirroring, Load Shedding & N+2 AZ Sizing',
      depth: 'internals',
      summary:
        'Validating real production traffic safely via Envoy dark traffic mirroring, verifying adaptive LIFO/CoDel load shedding under overload, and sizing fleet headroom for N+2 Availability Zone (AZ) failover plus concurrent rolling deploys.',
      terms: [
        'Dark Traffic Mirroring',
        'Adaptive Load Shedding (LIFO / CoDel)',
        'N+2 Availability Zone (AZ) Sizing',
        'Failover Headroom',
      ],
      slides: [
        {
          id: 'dark-traffic-mirroring-envoy',
          title: 'Production Shadowing: Dark Traffic Mirroring (Envoy & GoReplay)',
          subtitle:
            'Replaying live Request/Response Remote Procedure Calls (RPCs) and Application Programming Interface (API) traffic asynchronously to validate candidate capacity without touching live Service Level Agreements (SLAs) or Database (DB) state',
          tag: 'Internals · Production Shadowing',
          fragments: 1,
          takeaway:
            'Dark traffic mirroring captures real Zipfian skew, payload distributions, and header quirks at zero SLA risk—provided shadow responses are discarded and non-idempotent writes are fenced.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ShadowAndSheddingSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Envoy L7 Mirror Policy & Safe Shadow Guard Verification"
                  filename="envoy_mirror_verify.sh"
                  language="bash"
                  code={`# Envoy route config excerpt (YAML conceptually):
#   request_mirror_policies:
#     - cluster: checkout_v418_shadow
#       runtime_fraction: { default_value: { numerator: 10, denominator: HUNDRED } }

# 1. Ramp shadow percentage cleanly (10% -> 50% -> 100%) without restarting Envoy
curl -s -X POST "http://127.0.0.1:9901/runtime_modify?routing.shadow_pct=100"

# 2. Verify shadow pods reject/stub external side-effects (DB writes, Stripe charges)
kubectl logs -l app=checkout,track=shadow --tail=200 | grep -E "x-envoy-shadow|DRY_RUN_WRITE"

# 3. Compare live vs. shadow CPU & P99 saturation without affecting client responses
promql 'histogram_quantile(0.99, rate(http_request_duration_seconds_bucket{track="shadow"}[1m]))'`}
                  steps={[
                    {
                      title: 'Non-Blocking Async Fire-and-Forget Tap',
                      lines: [1, 4],
                      tag: 'Envoy Mirror',
                      explanation:
                        'Envoy duplicates the inbound request asynchronously to checkout_v418_shadow and ignores the shadow response, preventing slow candidate pods from stalling live clients.',
                    },
                    {
                      title: 'Step-Up Traffic via Runtime Fraction',
                      lines: [6, 7],
                      tag: 'Safe Ramp',
                      explanation:
                        'Adjust mirror percentage dynamically (10% → 50% → 100%, or 200% with duplicate replay) to map the candidate’s exact Knee curve under genuine Zipfian production traffic.',
                    },
                    {
                      title: 'Fence Non-Idempotent Mutations',
                      lines: [9, 10],
                      tag: 'Safety Guard',
                      explanation:
                        'Shadow requests carry a dedicated header (or Envoy shadow-host suffix). Downstream services MUST inspect it to dry-run database mutations, Kafka emits, and third-party billing calls!',
                    },
                    {
                      title: 'Track Candidate P99 & CPU Saturation',
                      lines: [12, 13],
                      tag: 'Observability',
                      explanation:
                        'Compare shadow P99 and CPU per request against primary pods at identical traffic shape—without synthetic load-generator bias.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep in mind two shadow-replay edge cases: (1) if shadow pods execute read-only queries against the <em>same</em> shared primary Database, shadowing 100% of traffic doubles read load on your shared DB! Isolate shadow read replicas or cache layers first; (2) TLS connection handshakes terminate at Envoy, so Envoy mirroring tests backend compute/memory—not edge TLS termination capacity.
              </p>
            </>
          ),
        },
        {
          id: 'load-shedding-and-n2-az-sizing',
          title: 'Adaptive Load Shedding & N+2 Availability Zone (AZ) Failover Sizing',
          subtitle:
            'Testing Last-In First-Out (LIFO) / Controlled Delay (CoDel) HTTP 429/503 fail-fast shedding and sizing fleet capacity for 1 AZ loss PLUS concurrent rolling maintenance',
          tag: 'Staff App · Capacity & Survival Math',
          fragments: 2,
          takeaway:
            'N+1 survives a single-AZ failure only if zero deploys or traffic spikes happen simultaneously; N+2 sizing guarantees ρ_failover+deploy ≤ 0.70 while LIFO/CoDel shedding keeps goodput flat under extreme overload.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Staff Capacity Proof: Why N+1 Collapses and N+2 Preserves the 70% Queueing Knee"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Safe Operating Knee & Single-AZ Capacity',
                    tex: 'u_{\\text{knee}} = 0.70,\\quad \\text{Peak Load } \\Lambda = 60{,}000\\text{ RPS},\\quad C_{\\text{AZ}} = 40{,}000\\text{ RPS (at 100\\%)}',
                    note: 'Each Availability Zone (AZ) physically tops out at 40k RPS, so its safe 70% knee capacity is 28k RPS.',
                  },
                  {
                    label: 'Naive N+1 Sizing (3 AZs) Under 1 AZ Loss + 12% Rolling Deploy',
                    tex: '\\rho_{N+1} = \\frac{60{,}000}{(3 - 1) \\times 40{,}000 \\times (1 - 0.12)} = \\frac{60{,}000}{70{,}400} = 85.2\\% \\;\\; (> 70\\%\\text{ knee!})',
                    note: 'At ρ = 85.2%, queueing delay explodes ~6×! Worse, if traffic spikes +10% during failover, ρ hits 93.7% and triggers cascading retries.',
                  },
                  {
                    label: 'N+2 Sizing (4 AZs) Under 1 AZ Loss + 12% Rolling Deploy',
                    tex: '\\rho_{N+2} = \\frac{60{,}000}{(4 - 1) \\times 40{,}000 \\times (1 - 0.12)} = \\frac{60{,}000}{105{,}600} = 56.8\\% \\;\\; (< 70\\%\\text{ knee})',
                    note: 'With 4 AZs (N+2), surviving 1 entire AZ outage AND a 12% rolling deploy simultaneously keeps utilization at 56.8%—well below the 70% knee.',
                  },
                  {
                    label: 'Required Fleet Size Formula for Arbitrary Drain d & Knee u_knee',
                    tex: 'N_{\\text{total}} = \\left\\lceil \\frac{\\Lambda}{C_{\\text{AZ}} \\cdot u_{\\text{knee}} \\cdot (1 - d)} \\right\\rceil + 1_{\\text{AZ failover}}',
                    note: 'Always validate this exact failover scenario via Chaos / AZ-blackhole load tests, ensuring adaptive LIFO shedding rejects excess load with HTTP 503/429 in <1 ms.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="production" title="Why LIFO + CoDel Beats FIFO Under Overload">
                    In a <strong>First-In First-Out (FIFO)</strong> queue during a spike, every request waits past the client timeout—so you burn 100% CPU serving already-abandoned callers (0% goodput!). Switching to <strong>Last-In First-Out (LIFO)</strong> with <strong>Controlled Delay (CoDel)</strong> timeout-at-head serves fresh callers in &lt;20 ms and sheds stale queue entries with HTTP <code>503</code>/<code>429</code>.
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="Test Load Shedding Explicitly in Staging">
                    Push step-stress tests to <code>150%</code> of Knee RPS and verify that <strong>goodput stays near 100% of Knee capacity</strong> while excess requests fail fast in <code>&lt; 2 ms</code> with <code>Retry-After</code> jitter (zero OOM kills, zero thread-pool deadlock).
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>N+2</code> also covers “1 AZ down + 1 noisy-neighbor/thermal-throttled host group” or “1 AZ down + 15% diurnal spike.” In practice, cloud providers experience multi-minute AZ brownouts more often than clean AZ blackouts; brownouts are harder because partial packet loss triggers client retries unless health checks and load shedding trip cleanly.
              </p>
            </>
          ),
          references: [
            {
              label: 'Controlled Delay Active Queue Management (CoDel)',
              authors: 'Kathleen Nichols, Van Jacobson',
              venue: 'ACM Queue 10(5)',
              year: 2012,
              note: 'Measures minimum sojourn time in queue to shed excess backlog without static queue-length tuning.',
            },
            {
              label: 'Site Reliability Engineering: Handling Overload & Cascading Failures',
              authors: 'Beyer, Jones, Petoff, Murphy',
              venue: "O'Reilly Media (Google SRE)",
              year: 2016,
              note: 'Establishes N+2 provisioning, LIFO queue shedding, and retry budgets for multi-AZ services.',
            },
          ],
        },
        {
          id: 'check-n2-az-shedding',
          title: 'Diagnostic Check: N+2 AZ Failover & Load Shedding Sizing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Calculate surviving capacity after subtracting BOTH a full AZ loss and concurrent deploy/maintenance drain against your safe 70% knee ceiling—not 100% theoretical CPU.',
          visual: (
            <CheckQuestion
              scenario="A payment gateway must sustain 70,000 RPS peak load while keeping surviving utilization ρ ≤ 0.70 (the queueing knee) even if 1 full Availability Zone (AZ) goes offline during a 10% rolling deployment. Each AZ has 100% maximum capacity = 40,000 RPS."
              prompt="What is the minimum number of AZs required, and what happens if overload traffic hits 130% of capacity with a naive FIFO queue?"
              options={[
                {
                  id: 'a',
                  label: '3 AZs (80,000 RPS surviving capacity); a FIFO queue preserves 100% goodput by processing requests in arrival order',
                  detail: '3 AZs gives 2 surviving AZs × 40k × 0.90 = 72k RPS (ρ = 97.2%!).',
                },
                {
                  id: 'b',
                  label: '4 AZs (120,000 RPS raw surviving); a FIFO queue drops only excess requests after 100 ms without hurting fresh callers',
                  detail: 'In FIFO, fresh callers wait behind all stale requests, starving goodput.',
                },
                {
                  id: 'c',
                  label: '3 AZs is sufficient if Envoy mirrors 50% of traffic to a dry-run cluster',
                  detail: 'Traffic mirroring duplicates load; it does not add surviving primary capacity.',
                },
                {
                  id: 'd',
                  label: '4 AZs (3 surviving × 40k × 0.90 = 108k raw → ρ = 64.8% ≤ 70% knee); FIFO collapses goodput under overload whereas LIFO + CoDel sheds stale tails and preserves throughput',
                  detail: '3 surviving AZs × 40,000 × 0.90 = 108,000 RPS raw → 70,000 / 108,000 = 64.8% (≤ 70% knee!); FIFO wastes CPU on timed-out callers whereas LIFO + CoDel sheds stale tails.',
                },
              ]}
              correctId="d"
              explanation="With 4 AZs, losing 1 AZ leaves 3 surviving AZs. Subtracting a 10% rolling deploy leaves 3 × 40,000 × 0.90 = 108,000 RPS raw capacity, so 70,000 / 108,000 = 64.8% utilization—safely below the 70% queueing knee (with 3 AZs, 70,000 / (2 × 40,000 × 0.90) = 97.2%, causing collapse!). Under 130% overload, FIFO queues force every caller to time out (0% goodput), whereas LIFO + CoDel serves fresh requests and sheds stale excess in <2 ms."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Verify the exact N+2 sizing arithmetic:</strong> With <code>3 AZs</code>, losing 1 AZ leaves{' '}
                <code>2</code> surviving zones; subtracting a <code>10%</code> rolling deploy leaves{' '}
                <MathFormula tex="2 \times 40{,}000 \times 0.90 = 72{,}000\text{ RPS}" /> raw capacity, pushing{' '}
                <code>70,000 / 72,000 = 97.2%</code> utilization—deep inside the M/M/1 crash zone!
              </p>
              <p>
                With <code>4 AZs</code> (<code>N+2</code>), losing 1 AZ leaves <code>3</code> surviving zones (
                <code>3 × 40,000 × 0.90 = 108,000 RPS</code>), holding utilization at{' '}
                <code>70,000 / 108,000 = 64.8%</code> safely below the 70% knee. And under 130% overload, LIFO + CoDel
                protects fresh requests while FIFO turns all CPU into stale timeout waste.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
