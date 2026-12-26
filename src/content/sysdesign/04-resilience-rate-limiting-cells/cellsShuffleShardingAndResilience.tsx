import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { CellBlastRadiusLoadShedLab } from './labs/CellBlastRadiusLoadShedLab';

function ShuffleShardingCellsSvg() {
  return (
    <svg
      viewBox="0 0 840 326"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a Shared Fleet with 100 percent blast radius versus 8-Cell Deterministic Shuffle Sharding C(8, 2) = 28 isolating a poison pill to 3.6 percent of tenants"
    >
      <defs>
        <marker id="shuf-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="shuf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="shuf-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Shared Fleet */}
      <rect x="14" y="10" width="276" height="306" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="152" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Shared Global Fleet (No Isolation)
      </text>
      <text x="152" y="51" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        All tenants share one worker &amp; DB pool
      </text>

      <rect x="34" y="68" width="106" height="42" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="87" y="87" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Tenant A
      </text>
      <text x="87" y="102" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Poison pill query
      </text>

      <rect x="164" y="68" width="106" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="217" y="87" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tenants B..Z
      </text>
      <text x="217" y="102" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Healthy traffic
      </text>

      <line x1="87" y1="110" x2="128" y2="152" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#shuf-arr-bad)" />
      <line x1="217" y1="110" x2="176" y2="152" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#shuf-arr-bad)" />

      <rect x="34" y="158" width="236" height="96" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="152" y="186" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shared Fleet Crashes (100%)
      </text>
      <text x="152" y="206" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Poison pill starves threads or crashes
      </text>
      <text x="152" y="223" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        every worker across all zones
      </text>
      <text x="152" y="242" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Blast Radius: 100% of Tenants
      </text>

      <text x="152" y="290" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--danger)">
        Multi-AZ does NOT isolate bad payloads
      </text>

      {/* Right: 8-Cell Shuffle Sharding */}
      <rect x="306" y="10" width="520" height="306" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="566" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Deterministic Shuffle Sharding: N = 8 Cells, K = 2 Per Tenant → C(8, 2) = 28 Virtual Shards
      </text>
      <text x="566" y="51" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        SHA-256(tenant_id) assigns K = 2 cells; client fails over if 1 cell degrades
      </text>

      {/* Tenant Boxes (Left side of Panel B) */}
      <rect x="324" y="72" width="174" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="411" y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Tenant A (Poison Pill)
      </text>
      <text x="411" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hash → {'{Cell 1, Cell 5}'}
      </text>
      <text x="411" y="122" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        Both assigned cells crash
      </text>

      <rect x="324" y="144" width="174" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="411" y="164" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Tenant B (1-Cell Overlap)
      </text>
      <text x="411" y="180" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hash → {'{Cell 1, Cell 3}'}
      </text>
      <text x="411" y="194" textAnchor="middle" fontSize="8.6" fill="var(--ok)">
        Fails over cleanly to Cell 3
      </text>

      <rect x="324" y="216" width="174" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="411" y="236" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tenant C (0-Cell Overlap)
      </text>
      <text x="411" y="252" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hash → {'{Cell 2, Cell 6}'}
      </text>
      <text x="411" y="266" textAnchor="middle" fontSize="8.6" fill="var(--ok)">
        100% untouched (15/28 shards)
      </text>

      {/* 8 Physical Cells (Right side of Panel B: 2 columns x 4 rows) */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => {
        const col = Math.floor(c / 4);
        const row = c % 4;
        const x = 576 + col * 120;
        const y = 72 + row * 52;
        const poisoned = c === 1 || c === 5;
        return (
          <g key={c}>
            <rect
              x={x}
              y={y}
              width="106"
              height="42"
              rx="6"
              fill={poisoned ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={poisoned ? 'var(--danger)' : 'var(--ok)'}
              strokeWidth="1.5"
            />
            <text x={x + 53} y={y + 18} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Cell {c}
            </text>
            <text x={x + 53} y={y + 33} textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={poisoned ? 'var(--danger)' : 'var(--ok)'}>
              {poisoned ? 'POISONED' : 'HEALTHY'}
            </text>
          </g>
        );
      })}

      {/* Routing Arrows */}
      <line x1="498" y1="95" x2="570" y2="144" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#shuf-arr-bad)" />
      <line x1="498" y1="168" x2="570" y2="245" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#shuf-arr-ok)" />
      <line x1="498" y1="240" x2="570" y2="196" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#shuf-arr-ok)" />

      {/* Bottom Invariant */}
      <text x="566" y="298" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Blast Radius: 1 / C(8, 2) = 3.6% full outage · 96.4% of virtual shards remain operational
      </text>
    </svg>
  );
}

export const cellsShuffleShardingAndResilienceTopic: Topic = {
  id: 'cells-shuffle-sharding-resilience',
  number: '6.2',
  title: 'Bulkheads, Cell-Based Architecture & Shuffle Sharding',
  summary:
    'Eliminate global single-point-of-failure blast radius via share-nothing Cells and deterministic AWS Shuffle Sharding C(N, K); integrate two-tier Envoy/local fail-open rate limiting and Chaos Game Days; and verify everything in the Chapter 6 interactive POE lab.',
  status: 'ready',
  sections: [
    {
      id: 'bulkheads-cells-shuffle-sharding',
      number: '6.2.1',
      title: 'Bulkhead Isolation, Cell Architecture & AWS Shuffle Sharding',
      depth: 'internals',
      prerequisites: ['retry-storms-overload-load-shedding'],
      summary:
        'Understand why Multi-Availability-Zone (AZ) clusters still suffer global outages, size share-nothing Cells behind a thin router, and derive C(N, K) Shuffle Sharding blast-radius bounds.',
      terms: [
        'Blast Radius',
        'Bulkhead Pattern',
        'Cell-Based Architecture',
        'Shuffle Sharding',
        'Poison Pill',
      ],
      slides: [
        {
          id: 'shared-control-planes-vs-cell-bulkheads',
          title: 'From Bulkheads to Cell-Based Architecture: Containing Global Blast Radius',
          subtitle:
            'Why Multi-Availability Zone (AZ) active-active fleets still fail globally—and how bounded cells cap failure domains',
          tag: 'Internals · Fault Isolation',
          fragments: 2,
          takeaway:
            'Availability Zones isolate hardware and power failures, NOT bad config pushes, retry storms, or poison-pill payloads; Cell-Based Architectures partition state and compute into independent share-nothing units.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Worst-Case Tenant Blast Radius From a Single Poison Pill or Bad Config Push"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Shared Global Fleet (Multi-AZ Active-Active)',
                    sublabel: 'Shared control plane & database pool propagate bad requests everywhere',
                    value: 100,
                    displayValue: '100% outage',
                    tone: 'danger',
                  },
                  {
                    label: '3 Regional Silos (US / EU / APAC)',
                    sublabel: 'A bad global or regional push still hits 1/3 of customers',
                    value: 33.3,
                    displayValue: '33.3% outage',
                    tone: 'warn',
                  },
                  {
                    label: '10 Fixed Cells (Hard Partitioning)',
                    sublabel: 'Each cell is capped at 10% of fleet capacity and tenants',
                    value: 10,
                    displayValue: '10.0% outage',
                    tone: 'accent',
                  },
                  {
                    label: '8-Cell Shuffle Sharding C(8, 2)',
                    sublabel: 'Only 1/28 of virtual shards share both poisoned cells',
                    value: 3.6,
                    displayValue: '3.6% full outage',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Shared Control-Plane Trap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Spreading one logical cluster across three <strong>Availability Zones (AZs)</strong> survives a
                      datacenter power cut—but a single <strong>poison-pill request</strong> (triggering an
                      Out-of-Memory crash) or fleet-wide connection storm kills every AZ simultaneously.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Cell Anatomy &amp; Thin Stateless Router
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Like ship watertight bulkheads, each <strong>Cell</strong> owns a complete, share-nothing stack
                      (compute + storage + queue) capped at a fixed max Requests Per Second (RPS) and tenant count. Only
                      a minimal, thoroughly tested <strong>Cell Router</strong> sits above them.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A critical design principle at Amazon Web Services (AWS), Stripe, and Slack is{' '}
                <strong>constant-work / bounded-cell sizing</strong>: instead of growing one giant database and worker
                pool to 10× size, stamp out identical, small Cells (for example, each holding 1,000–5,000 tenants) and
                scale horizontally by adding more Cells.
              </p>
              <Callout kind="invariant" title="Keep the Cell Router Thin and Dumb">
                If the Cell Router parses complex request bodies, runs database queries, or shares mutable caches across
                cells, it becomes a new global Single Point of Failure. Route strictly on immutable partition keys (e.g.,
                <code>tenant_id</code> in the HTTP header or TLS SNI) using static routing tables.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Workload Isolation Using Shuffle-Sharding',
              authors: 'MacCárthaigh, C.',
              venue: "Amazon Builders' Library",
              year: 2019,
            },
          ],
        },
        {
          id: 'deterministic-shuffle-sharding-combinatorics',
          title: 'Deterministic Shuffle Sharding: C(N, K) Virtual Isolation Without N× Cost',
          subtitle:
            'Mapping every tenant deterministically via Secure Hash Algorithm 256-bit (SHA-256) to K out of N cells to contain noisy neighbors',
          tag: 'Internals · Combinatorial Isolation',
          fragments: 0,
          takeaway:
            'Assigning each tenant K cells out of N creates C(N, K) virtual shards; two tenants lose all overlap with probability 1 / C(N, K), cutting blast radius exponentially without N× hardware.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ShuffleShardingCellsSvg />
              <Derivation
                title="Shuffle Sharding C(N, K) Blast-Radius Combinatorics"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Virtual Shards Created From N Physical Cells',
                    tex: 'S = \\binom{N}{K} = \\frac{N!}{K!(N - K)!}',
                    note: 'With N = 8 cells and K = 2 cells per tenant, C(8, 2) = 28 virtual shards exist. With N = 100 and K = 4, C(100, 4) = 3,921,225 virtual shards!',
                  },
                  {
                    label: 'Full-Outage Exact Overlap Probability',
                    tex: 'P(\\text{full outage}) = \\frac{1}{\\binom{N}{K}}',
                    note: 'If Tenant A poisons all K of its assigned cells, another random tenant loses ALL K cells only if it hashed to the exact same subset: 1/28 = 3.57% for (8, 2).',
                  },
                  {
                    label: 'Zero-Overlap Untouched Probability',
                    tex: 'P(\\text{0 cells shared}) = \\frac{\\binom{N - K}{K}}{\\binom{N}{K}}',
                    note: 'For N = 8, K = 2: C(6, 2) / C(8, 2) = 15 / 28 = 53.6% of tenants experience zero degradation at all; another 42.8% fail over seamlessly to their healthy cell!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Shuffle Sharding beats fixed partitioning on both <strong>cost</strong> and{' '}
                <strong>resilience</strong>:
              </p>
              <ul>
                <li>
                  <strong>Why K &ge; 2 is mandatory:</strong> If <MathFormula tex="K = 1" />, losing 1 cell causes a 100%
                  outage for every tenant on that cell. With <MathFormula tex="K \ge 2" />, every tenant has redundancy
                  and automatically retries/fails over to its surviving cell(s).
                </li>
                <li>
                  <strong>Deterministic Hash Assignment:</strong> Compute{' '}
                  <code>SHA-256(tenant_id)</code> (or Fisher–Yates shuffle seeded by tenant hash) to select{' '}
                  <MathFormula tex="K" /> distinct cells without centralized lookup databases!
                </li>
              </ul>
              <Callout kind="production" title="AWS Route 53 &amp; Hyperplane Shuffle Sharding">
                Amazon Route 53 uses shuffle sharding across DNS name servers so a DDoS attack targeting one domain’s
                assigned name-server subset leaves virtually all other hosted domains unaffected.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Workload Isolation Using Shuffle-Sharding',
              authors: 'MacCárthaigh, C.',
              venue: "Amazon Builders' Library",
              year: 2019,
            },
          ],
        },
        {
          id: 'check-shuffle-sharding-blast-radius',
          title: 'Diagnostic Check: Cell Sizing & Shuffle Sharding Combinatorics',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Under C(N, K) Shuffle Sharding with client failover across K cells, a poison pill hitting all K cells of one tenant only causes a full outage for 1 / C(N, K) of other tenants.',
          visual: (
            <CheckQuestion
              scenario="A multi-tenant API control plane operates N = 10 independent worker cells. Using deterministic Shuffle Sharding, every customer is routed to K = 2 cells and fails over automatically if either cell returns errors."
              prompt="If Customer X triggers an Out-of-Memory crash loop on both of its assigned cells, what fraction of other customers lose BOTH cells and suffer a full outage?"
              options={[
                {
                  id: 'a',
                  label: '1 / 5 (20.0% full outage) — because 2 cells out of 10 total cells are down',
                  detail: 'Measures the raw ratio of crashed cells without accounting for dual-cell failover.',
                },
                {
                  id: 'b',
                  label: '1 / 10 (10.0% full outage) — because each cell serves one tenth of all customers',
                  detail: 'Assumes single-cell partitioning where every tenant relies on only one cell.',
                },
                {
                  id: 'c',
                  label: '1 / 45 (2.2% full outage) — matching the exact-pair overlap 1 / C(10, 2)',
                  detail: 'Only tenants sharing the identical 2-cell pair lose both cells simultaneously.',
                },
                {
                  id: 'd',
                  label: '1 / 90 (1.1% full outage) — counting ordered permutations P(10, 2) of cells',
                  detail: 'Treats {Cell 2, Cell 7} and {Cell 7, Cell 2} as completely disjoint virtual shards.',
                },
              ]}
              correctId="c"
              explanation="Choosing K = 2 cells from N = 10 yields C(10, 2) = (10 × 9) / 2 = 45 unordered pairs. Any tenant sharing 0 or 1 cell with Customer X fails over cleanly to its remaining healthy cell; only the 1/45 (2.2%) mapped to the exact same pair experience a total outage."
            />
          ),
          notes: (
            <p>
              If <MathFormula tex="N = 100" /> and <MathFormula tex="K = 4" />, <MathFormula tex="C(100, 4) \approx 3.92 \times 10^6" />—virtually
              guaranteeing zero full-outage overlap across thousands of enterprise tenants.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-fail-open-game-days-and-lab',
      number: '6.2.2',
      title: 'State of the Art: Global/Local Fallbacks, Game Days & Resilience Lab',
      depth: 'sota',
      prerequisites: ['bulkheads-cells-shuffle-sharding'],
      summary:
        'Combine Envoy two-tier rate limiting with local fail-open fallbacks, validate steady-state invariants via Chaos Engineering and Game Days, and verify overload + blast-radius defenses in the Chapter 6 interactive POE lab.',
      terms: [
        'Envoy Rate Limit Service (RLS)',
        'Chaos Engineering',
        'Steady-State Hypothesis',
        'Game Day Drill',
      ],
      slides: [
        {
          id: 'sota-envoy-ratelimit-chaos-game-days',
          title: 'State of the Art: Two-Tier Rate Limiting, Chaos Engineering & Game Days',
          subtitle:
            'Combining Envoy Global Rate Limit Service (RLS) with local fail-open buckets, and proving resilience boundaries before real incidents',
          tag: 'SOTA · Production Resilience Stack',
          fragments: 0,
          takeaway:
            'Pair a tight-timeout Global Rate Limit Service with a per-pod local Token Bucket fallback, then continuously verify overload and cell-isolation invariants with Game Days.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Two-Tier Envoy Rate Limiting: Global Quota Check + Fail-Open Local Bucket"
                actors={[
                  { id: 'client', label: 'API Client', sublabel: 'Tenant X' },
                  { id: 'envoy', label: 'Envoy Proxy', sublabel: 'Per-Pod Sidecar' },
                  { id: 'rls', label: 'Global RLS', sublabel: 'Redis Cluster' },
                  { id: 'local', label: 'Local Bucket', sublabel: 'In-Memory Cap' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'envoy',
                    label: '1. POST /v1/orders',
                    detail: 'Client sends API call to edge Envoy proxy carrying tenant_id and CRITICAL_PLUS priority header.',
                    cost: '0.2 ms',
                  },
                  {
                    from: 'envoy',
                    to: 'rls',
                    label: '2. ShouldRateLimit (5 ms timeout)',
                    detail: 'Envoy makes a fast non-blocking gRPC (Google Remote Procedure Call) quota check to the global Redis-backed Rate Limit Service (RLS).',
                    cost: '1 ms (norm)',
                  },
                  {
                    from: 'rls',
                    to: 'envoy',
                    label: '3. RLS Times Out (> 5 ms)!',
                    detail: 'Global Redis cluster experiences a transient network stall; Envoy aborts waiting at 5 ms instead of blocking workers.',
                    kind: 'fault',
                    cost: '5 ms cap',
                  },
                  {
                    from: 'envoy',
                    to: 'local',
                    label: '4. Fail-Open Local Token Bucket',
                    detail: 'Envoy falls back to its in-memory per-pod Token Bucket (e.g., 100 RPS/pod) and admits healthy Tenant X traffic.',
                    kind: 'return',
                    cost: '0.01 ms',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">1. Global + Local Defense</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Envoy</strong> enforces strict global tenant quotas via gRPC when healthy, and degrades
                    smoothly to local per-pod buckets on timeout—never failing closed.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Steady-State Hypotheses
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Chaos Engineering</strong> defines a measurable steady state (e.g., <code>CRITICAL_PLUS</code>{' '}
                    success &ge; 99.95%), injects faults (packet loss, Redis stalls), and aborts immediately if blast radius
                    exceeds bounds.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Automated Game Days
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Scheduled <strong>Game Days</strong> exercise failover, retry budgets, load shedding, and cell
                    evacuation under real load—catching unexercised config drift before customers do.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                An untested fallback or cell boundary is a broken fallback. Production teams routinely discover during
                actual outages that their fail-open flag was inverted, a secondary cell lacked warm connection pools, or
                a hidden shared logging service bypassed Shuffle Sharding.
              </p>
              <Callout kind="research" title="Principles of Chaos Engineering (Basiri et al., 2016)">
                Always minimize blast radius when running chaos experiments: start on a single canary cell or small
                percentage of traffic, automate an instant kill switch, and verify that telemetry (dashboards and
                burn-rate alerts) fires accurately alongside automated mitigation.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Chaos Engineering',
              authors: 'Basiri, A., Behnam, N., de Rooij, R., Hochstein, L., Kosewski, L., Reynolds, J., & Rosenthal, C.',
              venue: 'IEEE Software, 33(3), 35–41',
              year: 2016,
            },
            {
              label: 'Chaos Engineering: System Resiliency in Practice',
              authors: 'Rosenthal, C., & Jones, N.',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'lab-cell-blast-radius-load-shedding',
          title: 'Interactive Lab: Retry Storms, Adaptive Load Shedding & Shuffle Sharding',
          subtitle:
            'Predict → Observe → Explain (POE) across R^D amplification, Additive Increase, Multiplicative Decrease (AIMD) load shedding, and C(N, K) blast radius',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Verify quantitatively how Full Jitter + Retry Budgets prevent metastable collapse, AIMD + Priority Shedding saves CRITICAL_PLUS traffic, and Shuffle Sharding C(8, 2) isolates poison pills to 3.6%.',
          visual: <CellBlastRadiusLoadShedLab />,
          notes: (
            <>
              <p>
                Step through all three presets in <strong>Predict → Observe → Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>Metastable Retry Storm:</strong> Contrast <code>Blind 3×3 (9,000 RPS)</code> collapse against{' '}
                  <code>Full Jitter + 10% Retry Budget (1,100 RPS, 98% goodput)</code>.
                </li>
                <li>
                  <strong>AIMD &amp; Priority Shedding:</strong> Observe how unbounded FIFO collapses payments to 14% and a
                  static Circuit Breaker drops 100%, while <code>AIMD + CoDel + Priority Shedding</code> preserves 100%
                  of <code>CRITICAL_PLUS</code> checkout calls.
                </li>
                <li>
                  <strong>Shuffle Sharding C(8, 2):</strong> Inject a Tenant A poison pill and compare 100% shared-pool
                  outage against <code>3.6% (1/28)</code> exact-pair overlap under Shuffle Sharding.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-end-to-end-resilience-synthesis',
          title: 'Diagnostic Check: End-to-End Resilience & Cell Blast-Radius Synthesis',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Chapter 6 Synthesis',
          fragments: 0,
          takeaway:
            'Resilience at scale layers fail-open distributed rate limits, Full Jitter + Retry Budgets, AIMD/CoDel priority shedding, and C(N, K) Shuffle Sharding verified by Game Days.',
          visual: (
            <CheckQuestion
              scenario="During a Game Day drill, engineers inject three simultaneous faults: (1) Tenant X sends an Out-of-Memory (OOM) poison pill, (2) traffic spikes to 2× cluster capacity, and (3) the global Redis rate-limiter stalls for 100 ms."
              prompt="Which layered architecture isolates Tenant X below 5% blast radius, survives the Redis stall, and keeps CRITICAL_PLUS payments near 100%?"
              options={[
                {
                  id: 'a',
                  label: 'Multi-AZ shared fleet + fixed-threshold Circuit Breaker + fail-closed Redis limiter',
                  detail: 'Halts global traffic on Redis stalls and propagates Tenant X OOM across every zone.',
                },
                {
                  id: 'b',
                  label: '3 regional silos + unbounded FIFO worker queue + 3× blind retries across 2 hops',
                  detail: 'Loses an entire 33% region to the poison pill and locks queues in a 9× retry storm.',
                },
                {
                  id: 'c',
                  label: 'Fixed Window Redis INCR + equal-priority LIFO queue + single-cell K=1 tenant map',
                  detail: 'Permits 2× boundary bursts and causes 100% outage for every tenant on the hit cell.',
                },
                {
                  id: 'd',
                  label: 'Shuffle Sharding C(8, 2) + fail-open local buckets + AIMD/CoDel priority shedding',
                  detail: 'Bounds poison pill to 3.6%, bypasses Redis stalls, and shields CRITICAL_PLUS writes.',
                },
              ]}
              correctId="d"
              explanation="Shuffle Sharding C(8, 2) limits full-outage overlap to 1/28 (3.6%) while other tenants fail over to their healthy cell; Envoy’s 5 ms timeout + local fail-open Token Bucket absorbs the Redis stall; and AIMD/CoDel + Priority Load Shedding sheds SHEDDABLE work so CRITICAL_PLUS payments stay ~100% healthy."
            />
          ),
          notes: (
            <p>
              With Chapter 6 complete, you have finished the core building-blocks arc of System Design! Together,
              Chapters 1–6 connect design framework &amp; storage selection, capacity math &amp; tail latency, safe
              API/schema evolution &amp; idempotency, caching &amp; multi-region replication, async queues/logs &amp;
              sagas, and blast-radius resilience—preparing directly for the 8 end-to-end Staff/Principal case studies in
              Chapters 7–8.
            </p>
          ),
        },
      ],
    },
  ],
};
