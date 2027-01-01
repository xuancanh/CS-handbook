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

function RateLimitWindowsSvg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Fixed Window 2x boundary burst, Sliding Window Log exact O(L) tracking, and Sliding Window Counter O(1) weighted approximation"
    >
      <defs>
        <marker id="rl-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="rl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Row 1: Fixed Window 2x Edge Burst */}
      <rect x="14" y="10" width="812" height="98" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Fixed Window Counter (Limit = 100 requests / 60s) — 2× Boundary Burst Vulnerability
      </text>

      <rect x="30" y="44" width="230" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="145" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Window [00:00 – 00:59]
      </text>
      <text x="145" y="81" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        100 reqs arrive at 00:55 (Allowed)
      </text>

      <rect x="278" y="44" width="230" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="393" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Window [01:00 – 01:59]
      </text>
      <text x="393" y="81" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        100 reqs arrive at 01:05 (Allowed)
      </text>

      <line x1="514" y1="68" x2="554" y2="68" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rl-arr-bad)" />

      <rect x="562" y="44" width="248" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="686" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        200 reqs in 10s [00:55–01:05]
      </text>
      <text x="686" y="81" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        2× limit leaks across boundary reset
      </text>

      {/* Row 2: Sliding Window Log */}
      <rect x="14" y="118" width="812" height="94" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="30" y="140" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Sliding Window Log (Redis ZSET Timestamps) — Exact, But O(L) Memory Per Tenant
      </text>

      <rect x="30" y="152" width="478" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="269" y="170" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ZREMRANGEBYSCORE key 0 (now - 60s) → ZCARD key → ZADD key now req_id
      </text>
      <text x="269" y="187" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Stores every allowed timestamp inside the rolling 60s frame
      </text>

      <rect x="526" y="152" width="284" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="668" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        0% Edge Burst · O(L) RAM Cost
      </text>
      <text x="668" y="187" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        10k RPS × 1M keys explodes Redis RAM
      </text>

      {/* Row 3: Sliding Window Counter */}
      <rect x="14" y="222" width="812" height="98" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="30" y="244" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. Sliding Window Counter (Hybrid O(1) Counter) — 2 Integers + Linear Overlap Weight
      </text>

      <rect x="30" y="256" width="220" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="140" y="276" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        prev_count = 80 (00:00)
      </text>
      <text x="140" y="293" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        curr_count = 40 (01:15)
      </text>

      <line x1="254" y1="280" x2="294" y2="280" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rl-arr-ok)" />

      <rect x="302" y="256" width="276" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="440" y="276" textAnchor="middle" fontSize="9.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        40 + 80 × (1 − 15/60) = 100
      </text>
      <text x="440" y="293" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        75% of previous window overlaps rolling 60s
      </text>

      <rect x="594" y="256" width="216" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="702" y="276" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        16 Bytes / Tenant (O(1))
      </text>
      <text x="702" y="293" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Tames 2× bursts at fixed cost
      </text>
    </svg>
  );
}

function MetastableRetryLoopSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Metastable retry storm positive feedback loop where brief latency triggers timeouts, blind retries, queue saturation, and permanent goodput collapse"
    >
      <defs>
        <marker id="meta-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="meta-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Positive Feedback Cycle */}
      <rect x="14" y="12" width="504" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="30" y="34" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Metastable Positive-Feedback Loop (No Backpressure)
      </text>

      <rect x="30" y="54" width="196" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="128" y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Brief Trigger (500 ms)
      </text>
      <text x="128" y="90" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Garbage Collection (GC) pause
      </text>

      <rect x="302" y="54" width="196" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="400" y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. Timeouts + R^D Retries
      </text>
      <text x="400" y="90" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        2 hops × 3 retries = 9× load
      </text>

      <rect x="302" y="170" width="196" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="400" y="190" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Queue Cliff (ρ &gt; 1.0)
      </text>
      <text x="400" y="206" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        CPU burns on expired calls
      </text>

      <rect x="30" y="170" width="196" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="128" y="190" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        4. Hysteresis Lock-In
      </text>
      <text x="128" y="206" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Outage persists after trigger ends
      </text>

      {/* Loop Arrows */}
      <line x1="226" y1="78" x2="296" y2="78" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#meta-arr-bad)" />
      <line x1="400" y1="102" x2="400" y2="164" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#meta-arr-bad)" />
      <line x1="302" y1="194" x2="232" y2="194" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#meta-arr-bad)" />
      <line x1="128" y1="170" x2="128" y2="108" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#meta-arr-bad)" />

      {/* Center Label */}
      <rect x="196" y="124" width="136" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="264" y="140" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Self-Sustaining Loop
      </text>

      {/* Right: Circuit Breakers + Budgets */}
      <rect x="534" y="12" width="292" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="550" y="34" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Breaking the Feedback Cycle
      </text>

      <rect x="550" y="54" width="260" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1. Full Jitter + Retry Budget
      </text>
      <text x="680" y="92" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Spread waves; cap retries ≤ 10%
      </text>

      <rect x="550" y="118" width="260" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="680" y="138" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. Adaptive Load Shedding
      </text>
      <text x="680" y="156" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Drop SHEDDABLE + expired heads early
      </text>

      <rect x="550" y="182" width="260" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="680" y="202" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Retry Only at Edge / Leaf
      </text>
      <text x="680" y="220" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Propagate deadlines; never multiply
      </text>
    </svg>
  );
}

export const rateLimitingAndOverloadProtectionTopic: Topic = {
  id: 'rate-limiting-overload-protection',
  number: '6.1',
  title: 'Rate Limiting Algorithms & Overload Protection',
  summary:
    'Bound tenant bursts with Token Bucket, Leaky Bucket, and O(1) Sliding Window Counters; implement race-free Redis Lua limiters with local fail-open fallbacks; and stop metastable retry storms via Full Jitter, AIMD/CoDel concurrency limits, and priority-based load shedding.',
  status: 'ready',
  sections: [
    {
      id: 'rate-limiting-algorithms-distributed',
      number: '6.1.1',
      title: 'Rate Limiting: Token Bucket, Sliding Windows & Distributed Redis',
      depth: 'concept',
      prerequisites: ['sysd-01-capacity', 'sysd-02-api-schemas', 'sysd-06-async-messaging'],
      summary:
        'Compare Token Bucket, Leaky Bucket, Fixed Window 2× bursts, and Sliding Window Counters, then implement atomic distributed rate limiting with fail-open resilience.',
      terms: [
        'Token Bucket',
        'Leaky Bucket / GCRA',
        'Sliding Window Counter',
        'HTTP 429 Too Many Requests',
        'Fail-Open Local Fallback',
      ],
      slides: [
        {
          id: 'rate-limiting-token-vs-leaky-bucket',
          title: 'Why Rate Limiting Exists: Token Bucket vs. Leaky Bucket',
          subtitle:
            'Protecting finite worker pools with Hypertext Transfer Protocol (HTTP) 429 Too Many Requests before queues saturate',
          tag: 'Concept · Shaping & Throttling',
          fragments: 2,
          takeaway:
            'Token Bucket allows controlled bursts up to capacity b while enforcing steady refill rate r; Leaky Bucket smooths bursts into a constant outflow rate r.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Vocabulary:</strong>{' '}
                  <strong>Hypertext Transfer Protocol (HTTP)</strong> status <code>HTTP 200 OK</code> means the request
                  is admitted; <code>HTTP 429 Too Many Requests</code> rejects excess traffic early (with a{' '}
                  <code>Retry-After</code> wait hint). <strong>RPS</strong> = Requests Per Second;{' '}
                  <MathFormula tex="b" /> = burst bucket capacity; <MathFormula tex="r" /> = steady refill/drain rate.
                </div>
              </div>
              <StateTrace
                title="Token Bucket State Machine (Capacity b = 5 tokens, Refill r = 2 tokens/sec)"
                columns={['State / Field', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: 't = 0.0 s (Idle Start)',
                    summary: 'Bucket starts full with b = 5 tokens; steady refill rate r = 2 Requests Per Second (RPS).',
                    status: 'ok',
                    state: {
                      tokens_avail: '5.0 / 5.0',
                      burst_allowance: '5 immediate calls',
                      decision: 'READY',
                    },
                  },
                  {
                    label: 't = 0.1 s (4-Call Burst)',
                    summary: 'Mobile client reconnects and sends 4 parallel calls; all 4 consume tokens immediately.',
                    status: 'ok',
                    state: {
                      tokens_avail: '1.0 / 5.0',
                      burst_allowance: '1 token remaining',
                      decision: '4 × HTTP 200 OK',
                    },
                  },
                  {
                    label: 't = 0.2 s (2 More Calls)',
                    summary: '5th call takes the final token; 6th call finds 0 tokens and gets rejected fast.',
                    status: 'fault',
                    state: {
                      tokens_avail: '0.0 / 5.0',
                      burst_allowance: '0 tokens (empty)',
                      decision: '1 × HTTP 200 OK, 1 × HTTP 429 (Retry-After: 1s)',
                    },
                  },
                  {
                    label: 't = 1.2 s (+1.0 s Refill)',
                    summary: 'Elapsed 1.0 s adds r × Δt = 2.0 tokens; bucket stays bounded at min(b, tokens + r·Δt).',
                    status: 'ok',
                    state: {
                      tokens_avail: '2.0 / 5.0',
                      burst_allowance: '2 tokens ready',
                      decision: 'REFILLING STEADILY',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Token Bucket (Burst-Friendly APIs)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Maintains two numbers per tenant: <code>tokens</code> and <code>last_refill_ts</code>. Lets
                      legitimate clients burst up to <MathFormula tex="b" /> calls on page load while bounding
                      sustained throughput to <MathFormula tex="r" />. Used by Amazon Web Services (AWS) API Gateway and
                      Stripe.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Leaky Bucket / GCRA (Constant Pacing)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Models a queue drained at a fixed rate <MathFormula tex="r" /> (or mathematically equivalent{' '}
                      <strong>Generic Cell Rate Algorithm (GCRA)</strong> timestamp check). Smooths downstream bursts
                      for legacy databases, at the cost of queueing delay or immediate drops when the bucket fills.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Without an explicit admission control gate at the edge, an overloaded backend wastes{' '}
                <strong>Central Processing Unit (CPU)</strong> and database connections on requests that will time out
                anyway. Returning <code>HTTP 429 Too Many Requests</code> with a <code>Retry-After</code> header costs
                microseconds and isolates noisy neighbors before queues hit the Chapter 2 saturation cliff.
              </p>
              <p>
                <strong>Step-by-step trace walkthrough (<MathFormula tex="b = 5,\; r = 2\text{ tokens/s}" />):</strong>
              </p>
              <ol>
                <li>
                  <strong><code>t = 0.0 s</code> (Idle Start):</strong> The bucket begins full at <code>5.0 / 5.0</code>{' '}
                  tokens, granting an immediate burst allowance of 5 calls.
                </li>
                <li>
                  <strong><code>t = 0.1 s</code> (4-Call Burst):</strong> Four parallel client calls consume 4 tokens
                  instantly, returning <code>4 × HTTP 200 OK</code> and leaving <code>1.0 / 5.0</code> token.
                </li>
                <li>
                  <strong><code>t = 0.2 s</code> (2 More Calls):</strong> The 5th call spends the remaining token (
                  <code>0.0 / 5.0</code>), so the 6th call fails admission immediately with{' '}
                  <code>HTTP 429 (Retry-After: 1s)</code> instead of queuing downstream.
                </li>
                <li>
                  <strong><code>t = 1.2 s</code> (+1.0 s Refill):</strong> After <code>Δt = 1.0 s</code> of idle time,
                  the next check lazily credits <code>r × Δt = 2 × 1.0 = 2.0</code> tokens, bounded by{' '}
                  <code>min(b, tokens + r·Δt) = 2.0 / 5.0</code>.
                </li>
              </ol>
              <Callout kind="invariant" title="Two Numbers Beat a Physical Queue">
                Neither Token Bucket nor GCRA requires a background timer thread ticking every millisecond. Both compute
                refill/leak lazily on each incoming request using elapsed wall-clock time{' '}
                <code>Δt = now - last_ts</code>, requiring only <code>O(1)</code> state per key.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Additional HTTP Status Codes (429 Too Many Requests)',
              authors: 'Nottingham, M., & Fielding, R.',
              venue: 'IETF RFC 6585',
              year: 2012,
            },
            {
              label: 'HTTP Semantics (503 Service Unavailable & Retry-After)',
              authors: 'Fielding, R., Nottingham, M., & Reschke, J.',
              venue: 'IETF RFC 9110',
              year: 2022,
            },
          ],
        },
        {
          id: 'fixed-window-2x-burst-vs-sliding-window-counter',
          title: 'Fixed Window 2× Boundary Bursts vs. Sliding Window Counter',
          subtitle:
            'Why resetting counters on the minute lets clients send double your limit—and the O(1) weighted fix',
          tag: 'Mechanism · Windowing Math',
          fragments: 0,
          takeaway:
            'Fixed Windows permit 2× capacity spikes across window edges; Sliding Window Counter eliminates 2× boundary bursts in O(1) memory using only two integer buckets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Vocabulary &amp; Math Key:</strong>{' '}
                  <strong>Sorted Set (ZSET)</strong> = Redis ordered log storing each request timestamp as a score (
                  <code>ZREMRANGEBYSCORE</code> prunes timestamps older than 60 s; <code>ZCARD</code> counts active
                  entries; <code>ZADD</code> records the new request). <strong>RAM</strong> = Random-Access Memory;{' '}
                  <strong>RPS</strong> = Requests Per Second. Symbols: <MathFormula tex="T" /> = window boundary (e.g.,{' '}
                  <code>01:00</code>), <MathFormula tex="\epsilon" /> = tiny offset around <MathFormula tex="T" /> (e.g.,{' '}
                  <code>5 s</code>), <MathFormula tex="L" /> = request limit per window (<code>100</code>),{' '}
                  <MathFormula tex="W" /> = window length (<code>60 s</code>).
                </div>
              </div>
              <RateLimitWindowsSvg />
              <Derivation
                title="Boundary Burst & Sliding Window Counter Approximation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Fixed Window 2× Edge Burst',
                    tex: 'N_{\\max}([T - \\epsilon, T + \\epsilon]) = L + L = 2L',
                    note: 'A client sending L requests at 00:59 and L more at 01:01 passes both Fixed Window checks—hitting downstream workers with 2L load inside 2 seconds.',
                  },
                  {
                    label: 'Sliding Window Log Space Cost',
                    tex: '\\text{RAM} = K_{\\text{tenants}} \\times L \\times \\text{sizeof}(\\text{timestamp})',
                    note: 'Storing exact timestamps in a Redis Sorted Set (ZSET) fixes edge bursts completely, but 10,000 requests/window across 100k keys consumes gigabytes of Random-Access Memory (RAM).',
                  },
                  {
                    label: 'Sliding Window Counter (Weighted O(1))',
                    tex: 'E(t) = C_{\\text{curr}} + C_{\\text{prev}} \\cdot \\left(1 - \\frac{t_{\\text{elapsed}}}{W}\\right)',
                    note: 'Keep only two counters (previous and current window). Multiply previous count by the rolling overlap fraction: 16 bytes per tenant and zero 2× spikes.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Diagram &amp; Derivation Walkthrough:</strong>
              </p>
              <ul>
                <li>
                  <strong>1. Fixed Window (Diagram Row 1 &amp; Derivation Step 1):</strong> Cheapest (
                  <code>INCR + EXPIRE</code>), but resetting at boundary <MathFormula tex="T = \text{01:00}" /> lets a
                  client send <MathFormula tex="L = 100" /> requests at <code>00:55</code> and another{' '}
                  <MathFormula tex="L = 100" /> at <code>01:05</code>—yielding{' '}
                  <MathFormula tex="N_{\max}([T - \epsilon, T + \epsilon]) = 2L = 200" /> requests in 10 seconds,
                  especially dangerous when synchronized cron jobs fire at top-of-minute.
                </li>
                <li>
                  <strong>2. Sliding Window Log (Diagram Row 2 &amp; Derivation Step 2):</strong> Uses a Redis Sorted
                  Set (<code>ZREMRANGEBYSCORE → ZCARD → ZADD</code>) for 0% edge burst, but{' '}
                  <MathFormula tex="\text{RAM} = K_{\text{tenants}} \times L \times \text{sizeof}(\text{timestamp})" />{' '}
                  blows up memory at high RPS—making it practical mainly for low-volume, high-value limits (e.g., 5
                  password resets per hour).
                </li>
                <li>
                  <strong>3. Sliding Window Counter (Diagram Row 3 &amp; Derivation Step 3):</strong> Keeps only two
                  integers per tenant (<code>prev_count = 80</code>, <code>curr_count = 40</code> at{' '}
                  <code>01:15</code>). Applying{' '}
                  <MathFormula tex="E(t) = C_{\text{curr}} + C_{\text{prev}} \cdot (1 - t_{\text{elapsed}}/W)" /> gives{' '}
                  <code>40 + 80 × (1 − 15/60) = 100</code> in <strong>16 bytes (<code>O(1)</code>)</strong>, taming 2×
                  spikes with negligible approximation error.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Site Reliability Engineering: Handling Overload (Ch. 21)',
              authors: 'Beyer, B., Jones, C., Petoff, J., & Murphy, N. R.',
              venue: "O'Reilly Media",
              year: 2016,
            },
          ],
        },
        {
          id: 'distributed-redis-lua-and-fail-open',
          title: 'Distributed Atomic Rate Limiting: Redis Lua & Local Fail-Open Fallback',
          subtitle:
            'Eliminating read–modify–write race conditions without turning the rate-limiter store into a Single Point of Failure (SPOF)',
          tag: 'Internals · Atomic Distributed State',
          fragments: 0,
          takeaway:
            'Execute Token Bucket refill and decrement inside a single-threaded Redis Lua script with a Time To Live (TTL), and fail open to a local in-memory bucket if Redis times out.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Terminology:</strong> <strong><code>EVAL</code> / <code>EVALSHA</code></strong>{' '}
                  execute a Lua script (or its cached SHA-1 hash) atomically on Redis’s single command thread;{' '}
                  <strong><code>HMGET</code> / <code>HSET</code></strong> read and write multiple hash fields on one key (
                  <code>HSET</code> replaces the deprecated <code>HMSET</code> command);{' '}
                  <strong>Single Point of Failure (SPOF)</strong> = any dependency whose stall takes down the entire API.
                </div>
              </div>
              <CodeWalkthrough
                title="Atomic Redis Lua Token Bucket + Local Fail-Open Fallback"
                filename="token_bucket_redis.py"
                language="python"
                code={`import time, redis

TOKEN_BUCKET_LUA = """
local key, cap, rate, now = KEYS[1], tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
local data = redis.call("HMGET", key, "tokens", "ts")
local tokens = tonumber(data[1]) or cap
local last_ts = tonumber(data[2]) or now
tokens = math.min(cap, tokens + math.max(0, now - last_ts) * rate)
local allowed = 0
if tokens >= 1 then
    tokens = tokens - 1
    allowed = 1
end
local next_ts = math.max(last_ts, now)
redis.call("HSET", key, "tokens", tokens, "ts", next_ts)
redis.call("EXPIRE", key, math.ceil(cap / rate) * 2)
return {allowed, math.floor(tokens)}
"""

def allow_request(rds: redis.Redis, script, local_bucket, tenant_id: str) -> bool:
    try:
        allowed, _ = script(keys=[f"rl:{tenant_id}"], args=[50, 10, time.time()])
        return allowed == 1
    except redis.RedisError:
        # Fail-open to per-pod in-memory bucket so Redis outage never causes total API outage
        return local_bucket.allow(tenant_id)`}
                steps={[
                  {
                    title: '1. Why Naive GET + SET Fails Under Concurrency',
                    lines: [4, 5, 6, 7],
                    tag: 'Atomic Execution',
                    explanation:
                      'If two API pods run GET then SET separately, both read 1 remaining token and both allow the request (a classic lost-update race). Running inside Redis EVAL/EVALSHA executes the entire Lua script atomically on Redis’s single command thread.',
                  },
                  {
                    title: '2. Lazy Refill, Monotonic Timestamp & Bounded Admission',
                    lines: [8, 9, 10, 11, 12, 13, 14, 15],
                    tag: 'Token Math',
                    explanation:
                      'Refills tokens proportionally to elapsed seconds (capped at capacity b = 50), clamps next_ts = math.max(last_ts, now) so clock-skewed pods never rewind "ts" backward, and writes back with HSET (replacing deprecated HMSET).',
                  },
                  {
                    title: '3. Mandatory Time To Live (TTL) Cleanup',
                    lines: [16, 17],
                    tag: 'Memory Safety',
                    explanation:
                      'Setting EXPIRE to 2× full-refill time guarantees idle tenant keys self-evict from Redis Random-Access Memory (RAM) instead of leaking forever.',
                  },
                  {
                    title: '4. Fail-Open to Per-Pod Local Bucket',
                    lines: [20, 21, 22, 23, 24, 25, 26],
                    tag: 'No SPOF',
                    explanation:
                      'A rate limiter protects availability—it must never become the outage! Catching Redis timeouts (with strict 5–10 ms socket timeouts) and falling back to an in-memory per-pod bucket keeps healthy traffic flowing.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Lua Script &amp; Fallback Walkthrough:</strong>
              </p>
              <ol>
                <li>
                  <strong>Atomic Read (Lines 4–7):</strong> Calling via Redis <code>EVAL</code>/<code>EVALSHA</code>{' '}
                  runs <code>HMGET</code> inside the single-threaded event loop, preventing two pods from reading the
                  same remaining token concurrently.
                </li>
                <li>
                  <strong>Lazy Refill &amp; Clock-Skew Guard (Lines 8–15):</strong> Adds{' '}
                  <code>max(0, now - last_ts) * rate</code> up to <code>cap</code>, decrements 1 token if available, and
                  persists <code>next_ts = math.max(last_ts, now)</code> via <code>HSET</code> so a lagging pod clock
                  never rewinds time.
                </li>
                <li>
                  <strong>Bounded Memory via TTL (Lines 16–17):</strong> <code>EXPIRE</code> deletes idle keys after{' '}
                  <code>2 × ceil(cap / rate)</code> seconds so Redis Random-Access Memory (RAM) stays bounded.
                </li>
                <li>
                  <strong>Fail-Open Fallback (Lines 20–26):</strong> Catching <code>redis.RedisError</code> on short
                  5–10 ms socket timeouts delegates to <code>local_bucket.allow(tenant_id)</code> instead of crashing
                  with HTTP 500.
                </li>
              </ol>
              <ul>
                <li>
                  <strong>Local batching for ultra-high RPS:</strong> At 500k+ Requests Per Second (RPS), even one Redis
                  round-trip per request adds latency. Gateways either shard Redis keys across a cluster or acquire
                  small token leases (e.g., 20 tokens every 50 ms) locally in RAM.
                </li>
              </ul>
              <Callout kind="pitfall" title="Never Fail Closed on Rate-Limiter Store Timeouts">
                Blocking all API traffic with HTTP 500 because the rate-limiter cache hiccupped turns a minor telemetry
                degradation into a 100% customer-facing outage. Always fail open (or degrade to local per-pod caps) for
                non-billing endpoints.
              </Callout>
            </>
          ),
          terms: ['Atomic Redis Lua', 'Time To Live (TTL)', 'Fail-Open Degradation'],
        },
        {
          id: 'check-rate-limiting-algorithms',
          title: 'Diagnostic Check: Rate Limiter Races, Edge Bursts & Failure Modes',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Use Sliding Window Counter or Token Bucket inside atomic Redis Lua scripts with TTL expiration, and fail open to local per-pod buckets if Redis stalls.',
          visual: (
            <CheckQuestion
              scenario="An API gateway uses a Fixed Window Redis counter via separate GET and INCR calls per request, omits key expiration, and returns HTTP 500 whenever Redis times out. At 01:00:00, traffic spikes 2× and a brief Redis network blip takes down the entire API."
              prompt="Which engineering fix resolves the 2× boundary burst, the multi-pod read-increment race, and the Redis-induced global outage together?"
              options={[
                {
                  id: 'a',
                  label: 'Move to an atomic Redis Lua Sliding Window Counter with TTL + local fail-open fallback',
                  detail: 'Weight overlap stops 2× spikes, Lua serializes read-update, TTL bounds RAM, fallback avoids SPOF.',
                },
                {
                  id: 'b',
                  label: 'Store full microsecond timestamp logs in Redis ZSET and fail closed on store timeouts',
                  detail: 'Eliminates boundary bursts completely, though timestamp logs add O(L) memory and strictness.',
                },
                {
                  id: 'c',
                  label: 'Keep separate GET/INCR Fixed Window calls and double Redis socket timeout to 5 seconds',
                  detail: 'Gives Redis more time to answer queries while keeping simple integer counters per minute.',
                },
                {
                  id: 'd',
                  label: 'Switch from Redis to synchronous PostgreSQL row locks for every incoming gateway call',
                  detail: 'Provides full ACID durability on rate-limit counters across all gateway instances globally.',
                },
              ]}
              correctId="a"
              explanation="Sliding Window Counter (or Token Bucket) eliminates Fixed Window 2× boundary bursts in O(1) space; executing inside Redis Lua eliminates the GET-then-INCR race condition; EXPIRE prevents unbounded RAM growth; and failing open to a local per-pod bucket prevents Redis timeouts from causing a 100% API outage."
            />
          ),
          notes: (
            <>
              <p>
                Always separate <em>correctness of admission</em> from <em>availability of the gateway</em>: rate limiters
                are guardrails, not the system of record.
              </p>
              <ul>
                <li>
                  <strong>Why (A) is correct:</strong> Sliding Window Counter eliminates 2× boundary bursts in{' '}
                  <code>O(1)</code> memory; atomic Lua eliminates the multi-pod read-increment race; TTL bounds RAM; and
                  local fail-open prevents Redis stalls from taking down the API.
                </li>
                <li>
                  <strong>Why (B) fails:</strong> Redis ZSET timestamp logs consume <code>O(L)</code> RAM per tenant at
                  high RPS, and failing closed turns any Redis hiccup into a 100% customer-facing outage.
                </li>
                <li>
                  <strong>Why (C) fails:</strong> Keeping separate <code>GET</code>/<code>INCR</code> Fixed Window calls
                  leaves both the concurrency race and the 2× edge burst intact, while a 5 s socket timeout stalls
                  gateway threads during Redis slowdowns.
                </li>
                <li>
                  <strong>Why (D) fails:</strong> Acquiring synchronous PostgreSQL row locks on every API call adds
                  millisecond disk/lock contention and turns the relational database into a massive bottleneck.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'retry-storms-overload-load-shedding',
      number: '6.1.2',
      title: 'Metastable Retry Storms, Backoff Jitter & Adaptive Load Shedding',
      depth: 'mechanism',
      prerequisites: ['rate-limiting-algorithms-distributed'],
      summary:
        'Diagnose metastable retry amplification, spread retry waves with Exponential Backoff + Full Jitter and Retry Budgets, and protect critical tiers via AIMD/CoDel adaptive concurrency and priority load shedding.',
      terms: [
        'Metastable Failure Loop',
        'Exponential Backoff + Full Jitter',
        'Retry Budget',
        'Additive Increase, Multiplicative Decrease (AIMD)',
        'Controlled Delay (CoDel)',
        'Priority-Based Load Shedding',
      ],
      slides: [
        {
          id: 'metastable-overload-motivating-primer',
          title: 'Why Systems Stay Broken After Recovery: Overload & Retry Primer',
          subtitle:
            'The real-world domino effect behind metastable failures—and plain-English definitions before diving into retry storms',
          tag: 'Primer · Motivating Problem & Vocabulary',
          fragments: 0,
          takeaway:
            'Blind retries across D service layers multiply load by R^D (e.g., 3^3 = 27×), pushing utilization ρ > 1.0 and trapping the system in hysteresis even after the initial glitch ends.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Motivating Problem: Why a 500 ms Glitch Causes a 30-Minute Outage
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Imagine a 3-hop checkout chain (<code>Edge Proxy → Order Service → Storage</code>) running smoothly at
                  normal traffic. A brief 500 ms database pause causes requests to time out. Every layer automatically
                  retries 3 times—multiplying load by <MathFormula tex="3^3 = 27\times" />. Even after the database
                  recovers 500 ms later, the flood of queued retries keeps servers 100% pinned serving already-expired
                  callers!
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Core Overload Vocabulary</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong><MathFormula tex="R^D" /> (Retry Multiplier):</strong> Amplified load when{' '}
                      <MathFormula tex="D" /> synchronous layers each retry <MathFormula tex="R" /> times.{' '}
                      <em>Worked example:</em> 3 attempts across 3 hops = <MathFormula tex="3^3 = 27\times" /> traffic.
                    </li>
                    <li>
                      <strong>Utilization (<MathFormula tex="\rho" />):</strong> Ratio of arrival rate to worker
                      capacity. Above <MathFormula tex="\rho > 1.0" />, queues grow without bound.
                    </li>
                    <li>
                      <strong>Hysteresis:</strong> System stays stuck in overloaded collapse even after user traffic
                      drops back below normal thresholds.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Resource &amp; Priority Terms
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>CPU (Central Processing Unit):</strong> Compute cycles wasted finishing work for callers
                      who already timed out and disconnected.
                    </li>
                    <li>
                      <strong><code>SHEDDABLE</code> Priority Tier:</strong> Lowest-criticality requests (e.g.,
                      analytics, recommendations) dropped first under overload so payments stay fast.
                    </li>
                    <li>
                      <strong>Goodput:</strong> Useful requests completed <em>before</em> their caller’s deadline—unlike
                      raw throughput spent on expired retries.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              In Section 6.1.1, rate limiting stopped malicious or noisy tenants at the edge. Here in Section 6.1.2,
              the threat comes from <em>your own well-intentioned retry logic</em>: when downstream latency spikes,
              uncoordinated retries across multiple microservice hops act as self-inflicted amplification fuel. Keep the
              worked <MathFormula tex="3^3 = 27\times" /> example and <MathFormula tex="\rho > 1.0" /> threshold in mind
              as we trace the feedback loop next.
            </p>
          ),
        },
        {
          id: 'metastable-retry-storms-amplification',
          title: 'Metastable Failure Loops & Exponential Retry Amplification',
          subtitle:
            'How a transient 500 ms Garbage Collection (GC) pause snowballs into a self-sustaining outage across multi-hop call graphs',
          tag: 'Concept · Cascading Overload',
          fragments: 2,
          takeaway:
            'If D synchronous service layers each retry R times, a single slow dependency amplifies load by R^D—trapping queues in a metastable failure state even after the trigger vanishes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetastableRetryLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Multiplicative Retry Amplification (R^D)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an Edge Proxy retries <MathFormula tex="R = 3" /> times, calling an Order Service that retries{' '}
                      <MathFormula tex="R = 3" /> times against Storage (<MathFormula tex="D = 3" /> hops), one failed
                      user click generates <MathFormula tex="3^3 = 27\times" /> backend requests!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Hysteresis: Why Healing Fails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even after the initial 500 ms database blip ends, the queue holds thousands of already-timed-out
                      requests. Workers burn 100% CPU serving dead callers, driving goodput near 0% until traffic is
                      drastically shed.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>metastable failure</strong> has two equilibrium states under the exact same incoming user
                traffic: a healthy low-latency state, and a collapsed high-retry state. Walk Panel A’s 4-stage loop
                clockwise:
              </p>
              <ol>
                <li>
                  <strong>Stage 1 — Brief Trigger (500 ms):</strong> A short Garbage Collection (GC) pause or minor DB
                  stall pushes tail latency past caller timeouts.
                </li>
                <li>
                  <strong>Stage 2 — Timeouts + <MathFormula tex="R^D" /> Retries:</strong> Uncoordinated layers retry
                  immediately (e.g., 2 hops × 3 retries = <MathFormula tex="9\times" /> load; 3 hops ={' '}
                  <MathFormula tex="27\times" /> load).
                </li>
                <li>
                  <strong>Stage 3 — Queue Cliff (<MathFormula tex="\rho > 1.0" />):</strong> Arrival rate exceeds
                  service capacity; workers burn 100% CPU on calls whose upstream callers already disconnected.
                </li>
                <li>
                  <strong>Stage 4 — Hysteresis Lock-In:</strong> Even after the 500 ms trigger clears, the backlog keeps
                  new arrivals timing out, locking the loop until Panel B’s defenses (Full Jitter + 10% Retry Budget,
                  Adaptive Load Shedding of <code>SHEDDABLE</code> calls, and single-layer edge/leaf retries) drain it.
                </li>
              </ol>
              <Callout kind="invariant" title="Retry at Only One Layer + Propagate Deadlines">
                Never enable automatic retries at every hop of a synchronous call tree. Prefer retrying only at the
                outermost client or edge proxy, and propagate remaining request deadlines (e.g.,{' '}
                <code>grpc-timeout</code>) so downstream workers drop expired calls immediately.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Site Reliability Engineering: Addressing Cascading Failures (Ch. 22)',
              authors: 'Beyer, B., Jones, C., Petoff, J., & Murphy, N. R.',
              venue: "O'Reilly Media",
              year: 2016,
            },
          ],
        },
        {
          id: 'exponential-backoff-full-jitter-budgets',
          title: 'Exponential Backoff, Full Jitter & Fleet-Wide Retry Budgets',
          subtitle:
            'Eliminating synchronized retry spikes and capping total retry overhead across clients',
          tag: 'Mechanism · Retry Stabilization',
          fragments: 0,
          takeaway:
            'Full Jitter spreads exponential retry delays uniformly over [0, min(cap, base · 2^k)], while a per-client Retry Budget caps retries at ≤ 10% of normal requests.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Pure exponential backoff (<MathFormula tex="t = T_{\text{base}} \cdot 2^k" />, where{' '}
                  <MathFormula tex="T_{\text{base}}" /> = initial delay e.g. <code>0.1 s</code>,{' '}
                  <MathFormula tex="T_{\text{cap}}" /> = max delay ceiling e.g. <code>8.0 s</code>, and{' '}
                  <MathFormula tex="k" /> = retry attempt <code>0, 1, 2...</code> giving{' '}
                  <code>0.1 s, 0.2 s, 0.4 s</code>) still aligns every failed caller onto discrete waves.{' '}
                  <strong>Full Jitter</strong> (Marc Brooker, 2015) draws{' '}
                  <MathFormula tex="t \sim \text{Uniform}(0, \min(T_{\text{cap}}, T_{\text{base}} \cdot 2^k))" /> (for{' '}
                  <code>k = 2</code>, anywhere in <code>[0, 0.4 s]</code>)—cutting server contention and total
                  completion time by more than 2×.
                </div>
              </div>
              <CodeWalkthrough
                title="Production Retry Policy: Full Jitter + Token-Bucket Retry Budget"
                filename="resilient_retry.py"
                language="python"
                code={`import random, threading, time

class RetryBudget:
    def __init__(self, ratio: float = 0.10, min_tokens: float = 10.0, max_tokens: float = 100.0):
        self.ratio = ratio          # Max 10% of requests may be retries
        self.max_tokens = max(min_tokens, max_tokens)
        self.tokens = min_tokens    # Allow small bursts during low traffic
        self._lock = threading.Lock()

    def record_request(self) -> None:
        with self._lock:
            self.tokens = min(self.max_tokens, self.tokens + self.ratio)

    def can_retry(self) -> bool:
        with self._lock:
            if self.tokens >= 1.0:
                self.tokens -= 1.0
                return True
            return False

def full_jitter_delay(attempt: int, base_s: float = 0.1, cap_s: float = 8.0) -> float:
    exp_ceiling = min(cap_s, base_s * (2 ** attempt))
    return random.uniform(0.0, exp_ceiling)

def call_with_budget(fn, budget: RetryBudget, max_attempts: int = 3):
    for attempt in range(max_attempts):
        budget.record_request()
        try:
            return fn()
        except TransientError:
            if attempt == max_attempts - 1 or not budget.can_retry():
                raise
            time.sleep(full_jitter_delay(attempt))`}
                steps={[
                  {
                    title: '1. Thread-Safe Retry Token Accumulation',
                    lines: [3, 4, 5, 6, 7, 8, 10, 11, 12],
                    tag: 'Retry Budget',
                    explanation:
                      'Every original request acquires self._lock and deposits 0.10 tokens up to self.max_tokens (honoring configured bursts >= min_tokens). If 1,000 normal requests pass, the client earns 100 retry tokens (10% budget).',
                  },
                  {
                    title: '2. Refuse Retries During Fleet-Wide Outages',
                    lines: [14, 15, 16, 17, 18, 19],
                    tag: 'Anti-Storm Gate',
                    explanation:
                      'When 100% of calls fail, retry tokens drain rapidly and can_retry() returns False under the lock—capping extra amplification at 1.10× instead of 3× or 9×!',
                  },
                  {
                    title: '3. Full Jitter Desynchronizes Retry Waves',
                    lines: [21, 22, 23],
                    tag: 'Full Jitter',
                    explanation:
                      'Sampling uniformly between 0 and min(cap_s, base_s * 2^attempt) spreads retrying clients smoothly across the entire interval instead of hammering the server together at exact powers of two.',
                  },
                  {
                    title: '4. Fast Fail When Budget Exhausted',
                    lines: [25, 26, 27, 28, 29, 30, 31, 32, 33],
                    tag: 'Bounded Tail',
                    explanation:
                      'Combining bounded attempts, Full Jitter, and RetryBudget prevents tail latency spirals and protects shared backends during prolonged brownouts.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Formula &amp; Code Walkthrough:</strong>
              </p>
              <ol>
                <li>
                  <strong>Why Pure Exponential Backoff Still Spikes:</strong> With{' '}
                  <MathFormula tex="t = T_{\text{base}} \cdot 2^k" /> (<MathFormula tex="T_{\text{base}} = 0.1\text{ s}" />),
                  a thousand clients that fail together at <code>t = 0</code> all wake up together at{' '}
                  <code>0.1 s</code>, <code>0.2 s</code>, and <code>0.4 s</code>, recreating synchronized bursts.
                </li>
                <li>
                  <strong>How Full Jitter Desynchronizes Waves:</strong> Sampling{' '}
                  <MathFormula tex="t \sim \text{Uniform}(0, \min(T_{\text{cap}}, T_{\text{base}} \cdot 2^k))" />{' '}
                  spreads retries smoothly across <code>[0, 0.4 s]</code> (capped at{' '}
                  <MathFormula tex="T_{\text{cap}} = 8.0\text{ s}" />). Brooker’s simulations compared <em>No Jitter</em>,{' '}
                  <em>Full Jitter</em>, <em>Equal Jitter</em> (half fixed + half random), and{' '}
                  <em>Decorrelated Jitter</em>—finding Full Jitter consistently produced the fewest server calls and
                  lowest contention.
                </li>
                <li>
                  <strong>How the 10% Retry Budget Caps Fleet Amplification:</strong> Every original request deposits{' '}
                  <code>0.10</code> token (<code>ratio = 0.10</code>, starting with <code>min_tokens = 10.0</code> for
                  low-traffic bursts), and each retry consumes <code>1.0</code> token. Across 1,000 normal requests, at
                  most 100 retries can fire—capping amplification at <code>1.10×</code> instead of <code>3×</code> or{' '}
                  <code>9×</code>.
                </li>
              </ol>
              <Callout kind="production" title="Server-Side Retry Budgets in Envoy &amp; Linkerd">
                Modern service meshes enforce retry budgets automatically at the proxy layer (for example, Envoy’s{' '}
                <code>retry_budget</code> with 20% budget + minimum concurrency), decoupling retry safety from individual
                application SDK bugs.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Exponential Backoff And Jitter',
              authors: 'Brooker, M.',
              venue: 'AWS Architecture Blog',
              year: 2015,
            },
          ],
        },
        {
          id: 'aimd-codel-and-priority-load-shedding',
          title: 'Circuit Breakers vs. Adaptive Concurrency (AIMD / CoDel) & Priority Load Shedding',
          subtitle:
            'Moving beyond brittle static error thresholds using Little’s Law concurrency limits, Additive Increase, Multiplicative Decrease (AIMD), Controlled Delay (CoDel), and criticality tiers',
          tag: 'Mechanism · Adaptive Overload Control',
          fragments: 0,
          takeaway:
            'Circuit Breakers protect callers from a dead dependency; Adaptive Concurrency (AIMD + CoDel) and Priority Load Shedding protect the server itself by keeping in-flight concurrency near Little’s Law optimum and dropping SHEDDABLE work first.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Definitions:</strong>{' '}
                  <strong>AIMD</strong> = <em>Additive Increase, Multiplicative Decrease</em> (grow concurrency limit{' '}
                  <code>w</code> by <code>+1</code> per clean Round-Trip Time, cut sharply by <code>×0.8</code> on
                  congestion); <strong>CoDel</strong> = <em>Controlled Delay</em> (evicts stale queued requests beyond a
                  sojourn target, e.g., <code>20 ms</code>); <strong>P99</strong> = 99th-percentile latency;{' '}
                  <strong>RPS</strong> = Requests Per Second. <strong>Priority Tiers:</strong>{' '}
                  <code>CRITICAL_PLUS</code> (payments/auth) &gt; <code>IMPORTANT</code> (cart/profile) &gt;{' '}
                  <code>SHEDDABLE_PLUS</code> (degradable UI) &gt; <code>SHEDDABLE</code> (analytics/logs—dropped
                  first).
                </div>
              </div>
              <StateTrace
                title="Adaptive Concurrency (AIMD + CoDel) & Priority Load Shedding Trace"
                columns={['Control Variable', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: '1. Steady State (60% Load)',
                    summary:
                      'Additive Increase, Multiplicative Decrease (AIMD) probes gently (+1 per Round-Trip Time (RTT)); queue delay stays below Controlled Delay (CoDel) 20 ms target.',
                    status: 'ok',
                    state: {
                      concurrency_limit_w: '80 in-flight',
                      in_flight_L: '48 requests',
                      queue_delay_ms: '2 ms (target < 20 ms)',
                      shed_policy: 'NONE (All 4 tiers served)',
                    },
                  },
                  {
                    label: '2. Overload Surge (1.6× Load)',
                    summary:
                      'Queue delay jumps to 34 ms (> 20 ms target). AIMD slashes window w ← 0.8w and Last-In, First-Out (LIFO) CoDel evicts stale heads.',
                    status: 'fault',
                    state: {
                      concurrency_limit_w: '64 in-flight (×0.8 cut)',
                      in_flight_L: '64 requests',
                      queue_delay_ms: '34 ms -> 18 ms (LIFO drop)',
                      shed_policy: 'SHED SHEDDABLE (HTTP 503)',
                    },
                  },
                  {
                    label: '3. Sustained 2× Surge',
                    summary:
                      'Window tightens to w = 51 near optimal Little’s Law knee; SHEDDABLE_PLUS dropped so CRITICAL_PLUS payments stay 100% fast.',
                    status: 'ok',
                    state: {
                      concurrency_limit_w: '51 in-flight (×0.8 cut)',
                      in_flight_L: '51 requests',
                      queue_delay_ms: '9 ms (CRITICAL_PLUS P99: 15 ms)',
                      shed_policy: 'SHED SHEDDABLE + SHEDDABLE_PLUS',
                    },
                  },
                  {
                    label: '4. Surge Subsides',
                    summary:
                      'Queue delay drops to 3 ms; AIMD additively grows w (+1 per clean RTT) without risking an abrupt oscillation.',
                    status: 'ok',
                    state: {
                      concurrency_limit_w: '62 in-flight (+1/RTT)',
                      in_flight_L: '40 requests',
                      queue_delay_ms: '3 ms (healthy)',
                      shed_policy: 'NONE (Recovered)',
                    },
                  },
                ]}
              />
              <MetricChart
                title="Goodput Survival During 2× Overload Surge (1,200 RPS Capacity vs. 2,400 RPS Load)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'CRITICAL_PLUS Payments (AIMD + Priority)',
                    sublabel: '600 RPS incoming → 600 RPS served at 15 ms P99',
                    value: 100,
                    displayValue: '100% served',
                    tone: 'ok',
                  },
                  {
                    label: 'IMPORTANT Cart Writes (AIMD + Priority)',
                    sublabel: '600 RPS incoming → 600 RPS served at 19 ms P99',
                    value: 100,
                    displayValue: '100% served',
                    tone: 'accent',
                  },
                  {
                    label: 'Unbounded First-In, First-Out (FIFO) Queue',
                    sublabel: 'CRITICAL_PLUS stalls behind SHEDDABLE analytics',
                    value: 14,
                    displayValue: '14% goodput (2.8 s)',
                    tone: 'danger',
                  },
                  {
                    label: 'Static Circuit Breaker (Tripped Open)',
                    sublabel: 'Coarse binary trip blocks payments + analytics alike',
                    value: 0,
                    displayValue: '0% (All-or-Nothing)',
                    tone: 'warn',
                  },
                ]}
                footnote="Priority tiers follow Google Site Reliability Engineering (SRE) criticality classification: CRITICAL_PLUS, CRITICAL, SHEDDABLE_PLUS, SHEDDABLE."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>StateTrace &amp; MetricChart Walkthrough:</strong>
              </p>
              <ul>
                <li>
                  <strong>Trace Steps 1 → 4:</strong> At 60% load, concurrency sits safely below{' '}
                  <code>w = 80</code> with <code>2 ms</code> queue delay. During a 1.6× surge, queue delay hits{' '}
                  <code>34 ms</code> (&gt; 20 ms CoDel target), so AIMD cuts <code>w ← 0.8w = 64</code>, Last-In,
                  First-Out (LIFO) CoDel drops expired heads down to <code>18 ms</code>, and <code>SHEDDABLE</code>{' '}
                  calls receive <code>HTTP 503</code>. At 2× load, <code>w</code> tightens to <code>51</code> and sheds{' '}
                  <code>SHEDDABLE_PLUS</code> so <code>CRITICAL_PLUS</code> stays at <code>15 ms P99</code>; once traffic
                  eases, AIMD probes back up slowly (<code>+1/RTT</code> to <code>62</code>) without oscillation.
                </li>
                <li>
                  <strong>Chart Comparison (2,400 RPS vs. 1,200 RPS Cap):</strong> AIMD + Priority keeps{' '}
                  <code>100%</code> of <code>CRITICAL_PLUS</code> (600 RPS @ 15 ms P99) and <code>100%</code> of{' '}
                  <code>IMPORTANT</code> (600 RPS @ 19 ms P99). By contrast, an unbounded FIFO queue collapses goodput
                  to <code>14%</code> (2.8 s latency), while a static Circuit Breaker trips open and drops{' '}
                  <code>0%</code> all-or-nothing.
                </li>
              </ul>
              <p>
                Understand the sharp architectural difference between <strong>Circuit Breakers</strong> and{' '}
                <strong>Adaptive Concurrency Limits</strong>:
              </p>
              <ul>
                <li>
                  <strong>Circuit Breaker (Client-Side):</strong> State machine (<code>Closed → Open → Half-Open</code>)
                  that stops calling a <em>broken downstream dependency</em> once error rates spike. Great for failing
                  fast on dead external APIs, but terrible as an ingress overload control because static RPS/error
                  thresholds drift whenever hardware or query mix changes.
                </li>
                <li>
                  <strong>Adaptive Concurrency (AIMD / Vegas / CoDel):</strong> Automatically discovers the server’s true
                  knee via Little’s Law (<MathFormula tex="L = \lambda W" />) by watching Round-Trip Time (RTT) or
                  sojourn queue delay—no manual static RPS guessing required!
                </li>
                <li>
                  <strong>LIFO + CoDel Queue Eviction:</strong> Under overload, <strong>Last-In, First-Out (LIFO)</strong>{' '}
                  serves the freshest arrival (whose caller hasn’t timed out yet) while <strong>Controlled Delay
                  (CoDel)</strong> drops requests sitting in queue longer than a sojourn threshold (e.g., 20 ms) with{' '}
                  <code>HTTP 503 Service Unavailable</code>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Analysis of the Increase and Decrease Algorithms for Congestion Avoidance in Computer Networks',
              authors: 'Chiu, D.-M., & Jain, R.',
              venue: 'Computer Networks and ISDN Systems, 17(1)',
              year: 1989,
            },
            {
              label: 'Controlling Queue Delay (CoDel)',
              authors: 'Nichols, K., & Jacobson, V.',
              venue: 'Communications of the ACM, 55(7) / IETF RFC 8289',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-retry-storms-overload-shedding',
          title: 'Diagnostic Check: Retry Storms, Adaptive Concurrency & Load Shedding',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Combine Full Jitter + Retry Budgets to stop R^D storms, and use AIMD/CoDel adaptive concurrency with priority-based load shedding to keep CRITICAL_PLUS traffic healthy under overload.',
          visual: (
            <CheckQuestion
              scenario="During a flash sale (2× capacity traffic), a checkout microservice enters a death spiral: analytics recommendations and payment writes share an unbounded FIFO queue, and two upstream hops retry timeouts 3 times immediately."
              prompt="Which intervention breaks the metastable death spiral AND guarantees high availability for checkout payments during the 2× surge?"
              options={[
                {
                  id: 'a',
                  label: 'Increase server request timeouts to 30 seconds and raise max retries per hop to 5',
                  detail: 'Gives queued requests extra patience to drain once the flash sale eventually subsides.',
                },
                {
                  id: 'b',
                  label: 'Add Full Jitter + 10% Retry Budget, AIMD/CoDel concurrency caps, and Priority Load Shedding',
                  detail: 'Caps R^D retry fuel, bounds in-flight queue delay, and sheds SHEDDABLE analytics first.',
                },
                {
                  id: 'c',
                  label: 'Deploy a global static Circuit Breaker that opens completely at 10% HTTP 503 rate',
                  detail: 'Protects backend CPU by rejecting 100% of incoming traffic whenever the 503 threshold trips.',
                },
                {
                  id: 'd',
                  label: 'Replace HTTP 503 load-shed responses with synchronous sleep loops inside worker threads',
                  detail: 'Paces client requests evenly at worker boundaries without returning errors to callers.',
                },
              ]}
              correctId="b"
              explanation="Full Jitter + a 10% Retry Budget eliminates synchronized R^D retry amplification; AIMD/CoDel caps in-flight concurrency at the server’s true saturation knee; and Priority Load Shedding drops SHEDDABLE analytics so CRITICAL_PLUS payments stay ~100% fast."
            />
          ),
          notes: (
            <>
              <p>
                Always combine upstream retry discipline with server-side admission control so overload degrades
                gracefully rather than collapsing indiscriminately:
              </p>
              <ul>
                <li>
                  <strong>Why (B) is correct:</strong> Full Jitter + a 10% Retry Budget prevents synchronized{' '}
                  <MathFormula tex="R^D" /> retry amplification; AIMD/CoDel caps in-flight concurrency near the true
                  saturation knee; and Priority Load Shedding drops <code>SHEDDABLE</code> analytics first so{' '}
                  <code>CRITICAL_PLUS</code> checkout writes stay ~100% healthy.
                </li>
                <li>
                  <strong>Why (A) fails:</strong> Raising timeouts to 30 s and max retries to 5 increases{' '}
                  <MathFormula tex="R^D" /> fuel (up to <code>5^2 = 25×</code>) and holds expired callers in memory longer.
                </li>
                <li>
                  <strong>Why (C) fails:</strong> An all-or-nothing static Circuit Breaker drops 100% of
                  revenue-critical payments alongside sheddable analytics once tripped.
                </li>
                <li>
                  <strong>Why (D) fails:</strong> Synchronous sleep loops inside worker threads still pin finite threads
                  and memory, starving payments instead of failing fast with <code>HTTP 503</code>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
